// Main Application Controller — ME2179 Electric Drive System Study & Exam 251
(function () {
  const STORAGE_KEY = 'me2179_progress_v1';
  const HISTORY_KEY = 'me2179_exam_history_v1';
  const fmt = (s) => (window.MathFmt ? window.MathFmt.format(s) : (s ?? ''));

  // ===== STATE =====
  let progress = loadJSON(STORAGE_KEY, { completed: {}, quizScores: {} });
  let examHistory = loadJSON(HISTORY_KEY, []);

  let currentView = 'knowledge';
  let activeTopicId = window.KNOWLEDGE_MODULES[0].id;
  let topicMode = 'study'; // 'study' | 'quiz'
  let chapterFilter = 'all';
  let searchQuery = '';
  let currentQuizAnswers = {};
  let currentQuizGraded = false;
  let quizTypeFilter = 'all'; // 'all' | 'theory' | 'exercise'

  // Exam state
  let selectedExamCode = '2511';
  let activeExam = null;
  let examSubmitted = false;
  let examTimerInterval = null;
  let examSecondsLeft = 70 * 60;
  let examTotalSeconds = 70 * 60;
  let examAnswers = {}; // holds all user responses for active exam

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch { return fallback; }
  }

  function saveProgress() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); } catch {}
  }

  function saveHistory() {
    try { localStorage.setItem(HISTORY_KEY, JSON.stringify(examHistory.slice(0, 12))); } catch {}
  }

  // ===== NAVIGATION =====
  function switchView(viewName) {
    currentView = viewName;
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.getElementById('view-' + viewName).classList.add('active');
    document.querySelectorAll('.nav-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.view === viewName);
    });
    if (viewName === 'exam' && !activeExam) {
      renderExamHistory();
    } else if (viewName === 'me2005' && window.Me2005UI) {
      window.Me2005UI.onShow();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  document.getElementById('brandHome').addEventListener('click', () => switchView('knowledge'));
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });

  // ===== KNOWLEDGE HUB RENDERING =====
  function updateProgressUI() {
    const total = window.KNOWLEDGE_MODULES.length;
    const completedCount = window.KNOWLEDGE_MODULES.filter(m => progress.completed[m.id]).length;
    const pct = Math.round((completedCount / total) * 100);

    const quizVals = Object.values(progress.quizScores);
    const passedQuizzes = quizVals.filter(s => s >= 70).length;
    const avgQuiz = quizVals.length ? Math.round(quizVals.reduce((a, b) => a + b, 0) / quizVals.length) + '%' : '—';

    document.getElementById('navProgressBadge').textContent = pct + '%';
    document.getElementById('heroPercentText').textContent = pct + '%';
    document.getElementById('heroProgressFill').style.width = pct + '%';
    document.getElementById('heroProgressDetail').textContent =
      `${completedCount} / ${total} chuyên đề đã hoàn thành • ${passedQuizzes} / ${total} bài kiểm tra đạt ≥ 70%`;
    document.getElementById('statCompleted').textContent = `${completedCount}/${total}`;
    document.getElementById('statQuizAvg').textContent = avgQuiz;
  }

  function renderTopicList() {
    const container = document.getElementById('topicList');
    const q = searchQuery.trim().toLowerCase();
    const filtered = window.KNOWLEDGE_MODULES.filter(m => {
      if (chapterFilter !== 'all' && String(m.chapter) !== chapterFilter) return false;
      if (!q) return true;
      return (
        m.title.toLowerCase().includes(q) ||
        m.summary.toLowerCase().includes(q) ||
        m.code.toLowerCase().includes(q) ||
        m.sourceFile.toLowerCase().includes(q)
      );
    });

    if (!filtered.length) {
      container.innerHTML = `<div style="padding:18px;text-align:center;color:var(--text-muted);font-size:0.86rem;">Không tìm thấy chuyên đề phù hợp.</div>`;
      return;
    }

    let html = '';
    let lastChapter = null;
    filtered.forEach(m => {
      if (m.chapter !== lastChapter) {
        lastChapter = m.chapter;
        html += `<div class="chapter-group-title">${m.chapterTitle}</div>`;
      }
      const isDone = !!progress.completed[m.id];
      const best = progress.quizScores[m.id];
      const badgeText = isDone ? (best != null ? `✓ ${best}%` : '✓ Xong') : (best != null ? `${best}%` : 'Chưa');
      html += `
        <button class="topic-item ${m.id === activeTopicId ? 'active' : ''}" data-topic-id="${m.id}">
          <div>
            <div class="topic-code">${m.code}</div>
            <div class="topic-name">${m.title}</div>
          </div>
          <span class="topic-status ${isDone ? 'done' : 'todo'}">${badgeText}</span>
        </button>`;
    });

    container.innerHTML = html;
    container.querySelectorAll('.topic-item').forEach(btn => {
      btn.addEventListener('click', () => {
        activeTopicId = btn.dataset.topicId;
        topicMode = 'study';
        quizTypeFilter = 'all';
        currentQuizAnswers = {};
        currentQuizGraded = false;
        renderTopicList();
        renderStudyPane();
      });
    });
  }

  function renderStudyPane() {
    const pane = document.getElementById('studyPane');
    const idx = window.KNOWLEDGE_MODULES.findIndex(m => m.id === activeTopicId);
    const mod = window.KNOWLEDGE_MODULES[idx] || window.KNOWLEDGE_MODULES[0];
    const isDone = !!progress.completed[mod.id];
    const best = progress.quizScores[mod.id];

    const headerHtml = `
      <div class="study-header">
        <div>
          <div class="study-meta-row">
            <span class="meta-tag">${mod.chapterTitle}</span>
            <span class="meta-tag">${mod.code}</span>
            <span class="meta-tag">⏱ ${mod.duration}</span>
            <span class="meta-tag" title="Tài liệu gốc">📄 ${mod.sourceFile}</span>
          </div>
          <h2 class="study-title">${fmt(mod.title)}</h2>
          <p class="study-summary">${fmt(mod.summary)}</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn ${isDone ? 'btn-emerald' : ''}" id="btnToggleDone">
            ${isDone ? '✓ Đã hoàn thành' : '○ Đánh dấu đã học xong'}
          </button>
        </div>
      </div>

      <div class="mode-switch">
        <button class="mode-tab ${topicMode === 'study' ? 'active' : ''}" id="tabModeStudy">📘 Kiến thức trọng tâm</button>
        <button class="mode-tab ${topicMode === 'quiz' ? 'active' : ''}" id="tabModeQuiz">
          🧪 Kiểm tra chuyên đề (${mod.quiz.length} câu)${best != null ? ` • Cao nhất: ${best}%` : ''}
        </button>
      </div>
    `;

    let bodyHtml = '';
    if (topicMode === 'study') {
      mod.sections.forEach(sec => {
        const refBadge = sec.ref ? `<div class="section-ref"><span class="ref-pill">📍 Nguồn: ${fmt(sec.ref)}</span></div>` : '';
        bodyHtml += `<div class="study-section"><h3>${fmt(sec.heading)}</h3>${fmt(sec.html)}${refBadge}</div>`;
      });
      bodyHtml += `
        <div class="callout-box" style="display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;">
          <div>
            <strong>Học xong lý thuyết ${mod.code}?</strong> Hãy làm bộ kiểm tra <strong>${mod.quiz.length} câu (Lý thuyết &amp; Bài tập)</strong> để củng cố kiến thức (đạt ≥ 70% tự động đánh dấu hoàn thành chuyên đề!).
          </div>
          <button class="btn btn-primary" id="btnGoToQuiz">Làm kiểm tra chuyên đề →</button>
        </div>`;
    } else {
      bodyHtml += renderTopicQuizHtml(mod);
    }

    const prevMod = idx > 0 ? window.KNOWLEDGE_MODULES[idx - 1] : null;
    const nextMod = idx < window.KNOWLEDGE_MODULES.length - 1 ? window.KNOWLEDGE_MODULES[idx + 1] : null;
    const footerHtml = `
      <div class="study-footer-nav">
        <div>${prevMod ? `<button class="btn" id="btnPrevTopic">← ${prevMod.code}: ${prevMod.title}</button>` : ''}</div>
        <div>${nextMod ? `<button class="btn btn-primary" id="btnNextTopic">${nextMod.code}: ${nextMod.title} →</button>` : ''}</div>
      </div>`;

    pane.innerHTML = headerHtml + bodyHtml + footerHtml;

    // Inject SVG diagrams if any slot exists
    pane.querySelectorAll('.diagram-slot').forEach(slot => {
      const fnName = slot.dataset.svg;
      if (window.CircuitSVG && typeof window.CircuitSVG[fnName] === 'function') {
        let args;
        if (slot.dataset.args) {
          try { args = JSON.parse(slot.dataset.args); } catch {}
        }
        slot.innerHTML = args !== undefined ? window.CircuitSVG[fnName](args) : window.CircuitSVG[fnName]();
      }
    });

    // Event Listeners
    document.getElementById('btnToggleDone').addEventListener('click', () => {
      progress.completed[mod.id] = !progress.completed[mod.id];
      saveProgress();
      updateProgressUI();
      renderTopicList();
      renderStudyPane();
    });

    document.getElementById('tabModeStudy').addEventListener('click', () => {
      topicMode = 'study';
      renderStudyPane();
    });
    document.getElementById('tabModeQuiz').addEventListener('click', () => {
      topicMode = 'quiz';
      renderStudyPane();
    });

    const goQuiz = document.getElementById('btnGoToQuiz');
    if (goQuiz) goQuiz.addEventListener('click', () => { topicMode = 'quiz'; renderStudyPane(); });

    const prevBtn = document.getElementById('btnPrevTopic');
    if (prevBtn) prevBtn.addEventListener('click', () => {
      activeTopicId = prevMod.id; topicMode = 'study'; quizTypeFilter = 'all'; currentQuizAnswers = {}; currentQuizGraded = false;
      renderTopicList(); renderStudyPane(); window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    const nextBtn = document.getElementById('btnNextTopic');
    if (nextBtn) nextBtn.addEventListener('click', () => {
      activeTopicId = nextMod.id; topicMode = 'study'; quizTypeFilter = 'all'; currentQuizAnswers = {}; currentQuizGraded = false;
      renderTopicList(); renderStudyPane(); window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    if (topicMode === 'quiz') attachTopicQuizEvents(mod);
  }

  function renderTopicQuizHtml(mod) {
    const theoryCount = mod.quiz.filter(q => q.type === 'theory').length;
    const exerciseCount = mod.quiz.filter(q => q.type === 'exercise').length;
    const visibleIndices = mod.quiz
      .map((item, i) => ({ item, i }))
      .filter(({ item }) => quizTypeFilter === 'all' || item.type === quizTypeFilter);

    let html = `
      <div class="quiz-filter-bar">
        <div class="chapter-filters" style="margin-bottom:0;" id="quizTypeFilters">
          <button class="filter-pill ${quizTypeFilter === 'all' ? 'active' : ''}" data-qtype="all">Tất cả (${mod.quiz.length})</button>
          <button class="filter-pill ${quizTypeFilter === 'theory' ? 'active' : ''}" data-qtype="theory">Lý thuyết (${theoryCount})</button>
          <button class="filter-pill ${quizTypeFilter === 'exercise' ? 'active' : ''}" data-qtype="exercise">Bài tập (${exerciseCount})</button>
        </div>
        <span id="quizAnsweredTop" style="font-size:0.8rem;color:var(--text-muted);">Đã trả lời: ${Object.keys(currentQuizAnswers).length}/${mod.quiz.length} câu</span>
      </div>`;

    if (currentQuizGraded) {
      let correct = 0;
      mod.quiz.forEach((item, i) => { if (currentQuizAnswers[i] === item.ans) correct++; });
      const pct = Math.round((correct / mod.quiz.length) * 100);
      const passed = pct >= 70;
      html += `
        <div class="callout-box" style="margin-bottom:16px; border-color:${passed ? 'var(--emerald)' : 'var(--amber)'}; background:${passed ? 'rgba(52,211,153,0.12)' : 'rgba(251,191,36,0.1)'}; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
          <div>
            <strong style="font-size:1.05rem; color:${passed ? 'var(--emerald)' : 'var(--amber)'};">
              Kết quả: ${correct}/${mod.quiz.length} câu đúng (${pct}%) — ${passed ? 'ĐẠT! Đã cập nhật tiến độ ✓' : 'Chưa đạt 70%, hãy xem giải thích và thử lại!'}
            </strong>
          </div>
          <button class="btn btn-sm" id="btnRetryTopicQuiz">Làm lại bài kiểm tra</button>
        </div>`;
    }

    visibleIndices.forEach(({ item, i }) => {
      const userChoice = currentQuizAnswers[i];
      const typeTag = item.type === 'exercise'
        ? '<span class="q-type-tag q-type-exercise">Bài tập</span>'
        : '<span class="q-type-tag q-type-theory">Lý thuyết</span>';
      let svgHtml = '';
      if (item.svg && window.CircuitSVG && typeof window.CircuitSVG[item.svg.fn] === 'function') {
        svgHtml = `<div class="quiz-svg-wrap">${window.CircuitSVG[item.svg.fn](item.svg.args || {})}</div>`;
      }
      html += `<div class="quiz-card">
        <div class="quiz-q-title">${typeTag}Câu ${i + 1}: ${fmt(item.q)}</div>
        ${svgHtml}
        <div class="quiz-options">`;
      item.options.forEach((opt, oi) => {
        let cls = 'opt-label';
        if (currentQuizGraded) {
          if (oi === item.ans) cls += ' correct';
          else if (oi === userChoice && oi !== item.ans) cls += ' wrong';
        } else if (oi === userChoice) {
          cls += ' selected';
        }
        html += `<label class="${cls}">
          <input type="radio" name="tq_${i}" value="${oi}" ${userChoice === oi ? 'checked' : ''} ${currentQuizGraded ? 'disabled' : ''} />
          <span><strong>${String.fromCharCode(65 + oi)}.</strong> ${fmt(opt)}</span>
        </label>`;
      });
      html += `</div>`;
      if (currentQuizGraded) {
        const isOk = userChoice === item.ans;
        html += `<div class="exp-box ${isOk ? 'ok' : 'bad'}">
          <strong>${isOk ? '✓ Chính xác!' : '✗ Chưa đúng.'}</strong> ${fmt(item.exp)}
        </div>`;
      }
      html += `</div>`;
    });

    if (!currentQuizGraded) {
      html += `<div style="display:flex;gap:12px;align-items:center;">
        <button class="btn btn-primary" id="btnGradeTopicQuiz">Chấm điểm chuyên đề</button>
        <span id="quizAnsweredBottom" style="font-size:0.83rem;color:var(--text-muted);">Đã chọn ${Object.keys(currentQuizAnswers).length}/${mod.quiz.length} câu</span>
      </div>`;
    }
    return html;
  }

  function attachTopicQuizEvents(mod) {
    const qf = document.getElementById('quizTypeFilters');
    if (qf) {
      qf.addEventListener('click', (e) => {
        const btn = e.target.closest('.filter-pill');
        if (!btn) return;
        quizTypeFilter = btn.dataset.qtype;
        renderStudyPane();
      });
    }

    document.querySelectorAll('#studyPane input[type="radio"]').forEach(radio => {
      radio.addEventListener('change', (e) => {
        const idx = parseInt(e.target.name.split('_')[1], 10);
        currentQuizAnswers[idx] = parseInt(e.target.value, 10);
        document.querySelectorAll(`#studyPane input[name="${e.target.name}"]`).forEach(r => {
          r.closest('.opt-label').classList.toggle('selected', r.checked);
        });
        const answeredCount = Object.keys(currentQuizAnswers).length;
        const topEl = document.getElementById('quizAnsweredTop');
        const botEl = document.getElementById('quizAnsweredBottom');
        if (topEl) topEl.textContent = `Đã trả lời: ${answeredCount}/${mod.quiz.length} câu`;
        if (botEl) botEl.textContent = `Đã chọn ${answeredCount}/${mod.quiz.length} câu`;
      });
    });

    const btnGrade = document.getElementById('btnGradeTopicQuiz');
    if (btnGrade) {
      btnGrade.addEventListener('click', () => {
        currentQuizGraded = true;
        let correct = 0;
        mod.quiz.forEach((item, i) => { if (currentQuizAnswers[i] === item.ans) correct++; });
        const pct = Math.round((correct / mod.quiz.length) * 100);
        if (progress.quizScores[mod.id] == null || pct > progress.quizScores[mod.id]) {
          progress.quizScores[mod.id] = pct;
        }
        if (pct >= 70) progress.completed[mod.id] = true;
        saveProgress();
        updateProgressUI();
        renderTopicList();
        renderStudyPane();
      });
    }

    const btnRetry = document.getElementById('btnRetryTopicQuiz');
    if (btnRetry) {
      btnRetry.addEventListener('click', () => {
        currentQuizAnswers = {};
        currentQuizGraded = false;
        renderStudyPane();
      });
    }
  }

  // Search & Chapter Filter
  document.getElementById('topicSearch').addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderTopicList();
  });

  document.getElementById('chapterFilters').addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-pill');
    if (!btn) return;
    chapterFilter = btn.dataset.chapter;
    document.querySelectorAll('.filter-pill').forEach(p => p.classList.toggle('active', p === btn));
    renderTopicList();
  });

  document.getElementById('btnResetProgress').addEventListener('click', () => {
    if (!confirm('Bạn có chắc muốn đặt lại toàn bộ tiến độ học tập và điểm kiểm tra chuyên đề?')) return;
    progress = { completed: {}, quizScores: {} };
    saveProgress();
    updateProgressUI();
    renderTopicList();
    renderStudyPane();
  });

  // =========================================================================
  // ===== EXAM 251 ENGINE (70 MINUTES TIMER + AUTO GRADING + EXPLANATION) ===
  // =========================================================================
  document.querySelectorAll('.preset-card').forEach(card => {
    card.addEventListener('click', () => {
      selectedExamCode = card.dataset.code;
      document.querySelectorAll('.preset-card').forEach(c => c.classList.toggle('selected', c === card));
    });
  });

  document.getElementById('btnStartExam').addEventListener('click', () => {
    startExam(selectedExamCode);
  });

  function formatTime(sec) {
    const m = Math.floor(Math.max(0, sec) / 60);
    const s = Math.max(0, sec) % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function updateTimerDisplays() {
    const txt = formatTime(examSecondsLeft);
    const globalPill = document.getElementById('globalTimerPill');
    const globalText = document.getElementById('globalTimerText');
    const hudTimer = document.getElementById('hudTimerText');
    const hudWrap = document.getElementById('hudTimerWrap');

    globalText.textContent = txt;
    if (hudTimer) hudTimer.textContent = txt;

    const isDanger = examSecondsLeft <= 180;
    const isWarn = !isDanger && examSecondsLeft <= 600;

    globalPill.classList.toggle('warn', isWarn);
    globalPill.classList.toggle('danger', isDanger);
    if (hudWrap) {
      hudWrap.classList.toggle('warn', isWarn);
      hudWrap.classList.toggle('danger', isDanger);
    }
  }

  function stopExamTimer() {
    if (examTimerInterval) {
      clearInterval(examTimerInterval);
      examTimerInterval = null;
    }
    document.getElementById('globalTimerPill').classList.remove('show', 'warn', 'danger');
  }

  function startExam(code) {
    stopExamTimer();
    activeExam = window.ExamEngine.getExam(code);
    examSubmitted = false;
    examTotalSeconds = activeExam.durationMinutes * 60; // 70 * 60 = 4200s
    examSecondsLeft = examTotalSeconds;

    // Initialize clean empty answer state
    examAnswers = {
      p1_a: '',
      short: {},
      q1: {},
      q2: {},
      q3: {},
      q3_choice: '',
      q4_tt: Array(16).fill(null), // 0, 1, or null
      q4_kmap: Array(16).fill(null), // indexed by minterm 0..15
      q4_expr: ''
    };

    document.getElementById('examLobby').style.display = 'none';
    document.getElementById('examStage').style.display = 'block';
    document.getElementById('globalTimerPill').classList.add('show');

    renderExamStage();
    updateTimerDisplays();

    // Start 70-minute countdown immediately from click!
    examTimerInterval = setInterval(() => {
      examSecondsLeft--;
      updateTimerDisplays();
      if (examSecondsLeft <= 0) {
        stopExamTimer();
        submitExam(true);
      }
    }, 1000);

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderExamHistory() {
    const panel = document.getElementById('examHistoryPanel');
    if (!examHistory.length) {
      panel.innerHTML = `<h3 style="margin:0 0 6px;color:var(--cyan-bright);font-size:0.96rem;">Lịch sử thi thử</h3>
        <p style="margin:0;font-size:0.86rem;color:var(--text-muted);">Chưa có lượt thi nào. Chọn một mã đề phía trên và bấm <strong>Bắt đầu làm bài</strong> để thử sức trong 70 phút!</p>`;
      return;
    }
    let rows = examHistory.map(h => `
      <tr>
        <td><strong>${h.code}</strong></td>
        <td>${h.date}</td>
        <td>${h.timeUsed} / 70:00</td>
        <td>${h.p1.toFixed(2)} / 3.00</td>
        <td>${h.p2.toFixed(2)} / 7.00</td>
        <td><strong style="color:${h.total >= 8 ? 'var(--emerald)' : h.total >= 5 ? 'var(--cyan-bright)' : 'var(--rose)'};">${h.total.toFixed(2)} / 10.00</strong></td>
      </tr>`).join('');

    panel.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <h3 style="margin:0;color:var(--cyan-bright);font-size:0.98rem;">Lịch sử các lần thi thử gần đây</h3>
        <button class="btn btn-sm" id="btnClearHistory">Xóa lịch sử</button>
      </div>
      <table class="data-table">
        <thead><tr><th>Mã đề</th><th>Thời điểm</th><th>Thời gian làm</th><th>Phần I</th><th>Phần II</th><th>Tổng điểm</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>`;

    document.getElementById('btnClearHistory').addEventListener('click', () => {
      examHistory = [];
      saveHistory();
      renderExamHistory();
    });
  }

  function renderExamStage(gradeResult = null) {
    const stage = document.getElementById('examStage');
    const ex = activeExam;
    const isGraded = !!gradeResult;

    // Top HUD or Score Summary
    let topHtml = '';
    if (!isGraded) {
      topHtml = `
        <div class="exam-hud">
          <div style="display:flex;align-items:center;gap:16px;flex-wrap:wrap;">
            <div class="hud-timer" id="hudTimerWrap">
              <span>⏱</span><span id="hudTimerText">${formatTime(examSecondsLeft)}</span>
            </div>
            <div style="font-size:0.84rem;color:var(--text-soft);">
              Mã đề <strong style="color:#fff;">${ex.code}</strong> • 70 phút
            </div>
          </div>
          <div class="hud-jumps">
            <button class="jump-btn" data-jump="sec-p1">Phần I</button>
            <button class="jump-btn" data-jump="sec-q1">Câu 1</button>
            <button class="jump-btn" data-jump="sec-q2">Câu 2</button>
            <button class="jump-btn" data-jump="sec-q3">Câu 3</button>
            <button class="jump-btn" data-jump="sec-q4">Câu 4</button>
          </div>
          <div style="display:flex;gap:10px;">
            <button class="btn btn-danger btn-sm" id="btnCancelExam">Thoát đề</button>
            <button class="btn btn-primary" id="btnSubmitExam">✓ Nộp bài thi</button>
          </div>
        </div>`;
    } else {
      const rank = gradeResult.total >= 8.5 ? 'Xuất sắc' : gradeResult.total >= 7.0 ? 'Khá – Giỏi' : gradeResult.total >= 5.0 ? 'Đạt yêu cầu' : 'Cần ôn tập thêm';
      const rankColor = gradeResult.total >= 7.0 ? 'var(--emerald)' : gradeResult.total >= 5.0 ? 'var(--amber)' : 'var(--rose)';
      topHtml = `
        <div class="glass-panel result-dashboard">
          <div class="score-circle">
            <div class="score-big">${gradeResult.total.toFixed(2)}</div>
            <div class="score-den">/ 10.00 Đ</div>
          </div>
          <div>
            <div class="meta-tag" style="display:inline-block;margin-bottom:8px;border-color:${rankColor};color:${rankColor};">
              ${gradeResult.autoTimedOut ? 'HẾT GIỜ — TỰ ĐỘNG NỘP BÀI • ' : ''}XẾP LOẠI: ${rank.toUpperCase()}
            </div>
            <h2 style="margin:0 0 6px;color:#fff;font-size:1.35rem;">Kết quả Bài thi Mã đề ${ex.code}</h2>
            <p style="margin:0;color:var(--text-soft);font-size:0.9rem;">
              Phần I (Trả lời ngắn): <strong style="color:#fff;">${gradeResult.p1Score.toFixed(2)} / 3.00đ</strong> &nbsp;|&nbsp;
              Phần II (Bài tập): <strong style="color:#fff;">${gradeResult.p2Score.toFixed(2)} / 7.00đ</strong> &nbsp;|&nbsp;
              Thời gian làm bài: <strong style="color:var(--cyan-bright);">${gradeResult.timeUsed} / 70:00</strong>
            </p>
            <p style="margin:6px 0 0;font-size:0.84rem;color:var(--text-muted);">
              Cuộn xuống bên dưới để xem chi tiết điểm từng ý và lời giải chuẩn từng bước cho toàn bộ đề thi.
            </p>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;min-width:170px;">
            <button class="btn btn-primary" id="btnNewRandomExam">⚡ Tạo đề mới (Ngẫu nhiên)</button>
            <button class="btn" id="btnRetrySameExam">↻ Thi lại mã đề ${ex.code}</button>
            <button class="btn btn-sm" id="btnBackToLobby">← Về màn hình chọn đề</button>
          </div>
        </div>`;
    }

    // Authentic Exam Header
    const paperHeaderHtml = `
      <div class="exam-paper-header">
        <div>
          <strong style="color:var(--cyan-bright);">TRƯỜNG ĐH BÁCH KHOA – ĐHQG-HCM</strong><br>
          <span>KHOA CƠ KHÍ</span><br>
          <span style="color:var(--text-muted);font-size:0.78rem;">Ghi chú: Được sử dụng tài liệu • Mô phỏng chuẩn đề 251</span>
        </div>
        <div style="text-align:center;">
          <strong style="font-size:1.05rem;color:#fff;">THI CUỐI KỲ</strong><br>
          <span>Môn học: <strong>Hệ truyền động điện</strong></span><br>
          <span>Mã môn học: <strong style="color:var(--cyan);">ME2179</strong></span>
        </div>
        <div>
          <span>Thời lượng: <strong style="color:var(--amber);">70 phút</strong></span><br>
          <span>Mã đề: <strong style="color:var(--cyan-bright);font-family:var(--font-mono);">${ex.code}</strong></span><br>
          <span style="font-size:0.78rem;color:var(--text-muted);">${ex.title}</span>
        </div>
      </div>`;

    // ===== PART I =====
    const bq = ex.part1.boolQ;
    const p1aGrade = isGraded ? gradeResult.details.p1_a : null;
    let p1Html = `
      <div class="exam-section-banner" id="sec-p1">
        <h2>I – TRẢ LỜI NGẮN (3.0 điểm)</h2>
        <span style="font-size:0.82rem;color:var(--cyan-bright);">Gồm Câu a (1.0đ) + 6 câu hỏi ngắn dựa theo Hình 1 (2.0đ)</span>
      </div>
      ${ex.fig1Html}

      <!-- Câu a: Boolean Simplification -->
      <div class="glass-panel exam-q-card">
        <div class="q-header">
          <span class="q-badge">${bq.label} (${bq.lo})</span>
          <span class="q-points ${p1aGrade ? p1aGrade.badgeClass : ''}">
            ${p1aGrade ? `${p1aGrade.earned.toFixed(2)} / ${bq.points.toFixed(2)} điểm` : `${bq.points.toFixed(2)} điểm`}
          </span>
        </div>
        <div style="font-size:0.96rem;">${fmt(bq.promptHtml)}</div>
        <div class="bool-input-wrap">
          <label style="font-size:0.82rem;color:var(--text-soft);display:block;margin-bottom:6px;">
            Nhập biểu thức rút gọn (dùng dấu <code>'</code> sau chữ cái để viết đảo, VD: <code>BA + BC + D'</code>):
          </label>
          <input type="text" class="text-input" id="input_p1_a" value="${escapeAttr(examAnswers.p1_a)}" placeholder="Ví dụ: BA + BC + D'" ${isGraded ? 'disabled' : ''} />
          <div id="syntax_p1_a" style="font-size:0.78rem;margin-top:5px;color:var(--text-muted);"></div>
          ${!isGraded ? renderBoolKeypad('input_p1_a') : ''}
        </div>
        ${p1aGrade ? `<div class="solution-box">
          <h4>${p1aGrade.statusText} — Đáp án chuẩn: ${fmt(bq.answerHtml)}</h4>
          ${fmt(bq.stepsHtml)}
        </div>` : ''}
      </div>`;

    // Câu b..g
    ex.part1.shortQs.forEach(sq => {
      const g = isGraded ? gradeResult.details[sq.id] : null;
      const chosen = examAnswers.short[sq.id];
      p1Html += `
        <div class="glass-panel exam-q-card">
          <div class="q-header">
            <span class="q-badge">${sq.label} (${sq.lo})</span>
            <span class="q-points ${g ? g.badgeClass : ''}">
              ${g ? `${g.earned.toFixed(2)} / ${sq.points.toFixed(2)} điểm` : `${sq.points.toFixed(2)} điểm`}
            </span>
          </div>
          <div style="font-size:0.95rem;margin-bottom:12px;">${fmt(sq.prompt)}</div>
          <div class="quiz-options">
            ${sq.options.map((opt, oi) => {
              let cls = 'opt-label';
              if (isGraded) {
                if (oi === sq.ans) cls += ' correct';
                else if (oi === chosen && oi !== sq.ans) cls += ' wrong';
              } else if (oi === chosen) cls += ' selected';
              return `<label class="${cls}">
                <input type="radio" name="ex_${sq.id}" value="${oi}" ${chosen === oi ? 'checked' : ''} ${isGraded ? 'disabled' : ''} />
                <span>${fmt(opt)}</span>
              </label>`;
            }).join('')}
          </div>
          ${g ? `<div class="exp-box ${g.earned > 0 ? 'ok' : 'bad'}"><strong>Giải thích:</strong> ${fmt(sq.explanation)}</div>` : ''}
        </div>`;
    });

    // ===== PART II =====
    let p2Html = `
      <div class="exam-section-banner">
        <h2>II – BÀI TẬP TÍNH TOÁN &amp; THIẾT KẾ (7.0 điểm)</h2>
        <span style="font-size:0.82rem;color:var(--cyan-bright);">Lưu ý: Làm tròn các giá trị tính toán đến 2 chữ số thập phân</span>
      </div>`;

    // Helper for numeric problem cards (Câu 1, 2, 3)
    [
      { key: 'q1', obj: ex.part2.q1, anchor: 'sec-q1' },
      { key: 'q2', obj: ex.part2.q2, anchor: 'sec-q2' },
      { key: 'q3', obj: ex.part2.q3, anchor: 'sec-q3' }
    ].forEach(({ key, obj, anchor }) => {
      const g = isGraded ? gradeResult.details[key] : null;
      p2Html += `
        <div class="glass-panel exam-q-card" id="${anchor}">
          <div class="q-header">
            <span class="q-badge">${obj.label} (${obj.lo})</span>
            <span class="q-points ${g ? g.badgeClass : ''}">
              ${g ? `${g.earned.toFixed(2)} / ${obj.points.toFixed(2)} điểm` : `${obj.points.toFixed(2)} điểm`}
            </span>
          </div>
          ${obj.figHtml || ''}
          <div style="font-size:0.95rem;line-height:1.65;">${fmt(obj.promptHtml)}</div>
          <div class="fields-grid">
            ${obj.fields.map(f => {
              const val = examAnswers[key][f.key] ?? '';
              const fg = g ? g.fieldResults[f.key] : null;
              const borderStyle = fg ? (fg.ok ? 'border-color:var(--emerald);' : 'border-color:var(--rose);') : '';
              return `<div class="field-item" style="${borderStyle}">
                <label>${fmt(f.label)} <span style="color:var(--text-muted);">(${f.points}đ)</span></label>
                <div class="input-unit-row">
                  <input type="text" class="num-input ex-num-input" data-q="${key}" data-field="${f.key}" value="${escapeAttr(val)}" placeholder="Nhập số..." ${isGraded ? 'disabled' : ''} />
                  ${f.unit ? `<span class="unit-tag">${fmt(f.unit)}</span>` : ''}
                </div>
                ${fg ? `<div style="margin-top:6px;font-size:0.8rem;color:${fg.ok ? 'var(--emerald)' : 'var(--rose)'};">
                  ${fg.ok ? '✓ Đúng' : `✗ Đáp án chuẩn: <strong>${f.answer} ${fmt(f.unit)}</strong>`}
                </div>` : ''}
              </div>`;
            }).join('')}
          </div>
          ${obj.choiceField ? renderChoiceSubField(obj.choiceField, isGraded, g ? g.choiceResult : null) : ''}
          ${g ? `<div class="solution-box"><h4>Lời giải chi tiết ${obj.label}:</h4>${fmt(obj.solutionHtml)}</div>` : ''}
        </div>`;
    });

    // Câu 4: Interactive Truth Table + K-Map 4 variables
    const q4 = ex.part2.q4;
    const g4 = isGraded ? gradeResult.details.q4 : null;
    p2Html += `
      <div class="glass-panel exam-q-card" id="sec-q4">
        <div class="q-header">
          <span class="q-badge">${q4.label} (${q4.lo})</span>
          <span class="q-points ${g4 ? g4.badgeClass : ''}">
            ${g4 ? `${g4.earned.toFixed(2)} / ${q4.points.toFixed(2)} điểm` : `${q4.points.toFixed(2)} điểm`}
          </span>
        </div>
        <div style="font-size:0.95rem;">
          Cho mạch logic gồm 4 ngõ vào và 1 ngõ ra ký hiệu lần lượt là <strong>A, B, C, D</strong> và <strong>Y</strong> (A là bit có trọng số lớn nhất MSB). Các ngõ vào A, B, C, D tạo thành số nhị phân 4-bit từ 0 – 15.<br>
          <strong>${fmt(q4.prompt)}</strong><br>
          a. Lập bảng sự thật (0.50đ) &nbsp;|&nbsp; b. Điền bìa Karnaugh 4×4 (0.50đ) &amp; Rút gọn phương trình logic (0.50đ).
        </div>

        <div class="q4-grid">
          <!-- Truth Table -->
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:6px;">
              <strong style="color:var(--cyan-bright);font-size:0.88rem;">a. Bảng sự thật (Click cột Y để đổi 0 / 1)</strong>
              ${!isGraded ? `<div style="display:flex;gap:5px;">
                <button class="btn btn-sm" id="btnTTAll1">Đặt hết = 1</button>
                <button class="btn btn-sm" id="btnTTAll0">Đặt hết = 0</button>
              </div>` : `<span style="font-size:0.8rem;color:${g4.ttOk ? 'var(--emerald)' : 'var(--rose)'};">${g4.ttEarned.toFixed(2)}/0.50đ</span>`}
            </div>
            ${renderInteractiveTruthTable(q4, isGraded)}
          </div>

          <!-- K-Map + Simplified Equation -->
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:6px;">
              <strong style="color:var(--cyan-bright);font-size:0.88rem;">b. Bìa Karnaugh 4×4 (Click từng ô điền 0 / 1)</strong>
              ${!isGraded ? `<button class="btn btn-sm" id="btnSyncTTtoKMap">⇄ Đồng bộ từ Bảng</button>` : `<span style="font-size:0.8rem;color:${g4.kmOk ? 'var(--emerald)' : 'var(--rose)'};">${g4.kmEarned.toFixed(2)}/0.50đ</span>`}
            </div>
            ${renderInteractiveKMap(q4, isGraded)}

            <div class="bool-input-wrap" style="margin-top:16px;">
              <label style="font-size:0.86rem;font-weight:600;color:var(--cyan-bright);display:block;margin-bottom:6px;">
                Phương trình rút gọn tối giản (0.50đ) — VD: <code>B' + D</code>:
              </label>
              <input type="text" class="text-input" id="input_q4_expr" value="${escapeAttr(examAnswers.q4_expr)}" placeholder="Nhập biểu thức Y rút gọn..." ${isGraded ? 'disabled' : ''} />
              <div id="syntax_q4_expr" style="font-size:0.78rem;margin-top:5px;color:var(--text-muted);"></div>
              ${!isGraded ? renderBoolKeypad('input_q4_expr') : ''}
            </div>
          </div>
        </div>

        ${g4 ? `<div class="solution-box">
          <h4>Lời giải chuẩn Câu 4 — ${g4.exprStatus} (Đáp án: ${fmt(q4.answerHtml)})</h4>
          <p>${fmt(q4.explanation)}</p>
          <div style="margin-top:10px;"><strong style="color:var(--cyan-bright);">Bìa Karnaugh khoanh nhóm đáp án:</strong></div>
          ${window.ExamEngine.renderSolutionKMap(q4)}
        </div>` : ''}
      </div>`;

    const bottomSubmit = !isGraded ? `
      <div style="text-align:center;margin-top:26px;">
        <button class="btn btn-primary" id="btnSubmitExamBottom" style="padding:14px 36px;font-size:1.05rem;">
          ✓ Hoàn thành &amp; Nộp bài thi
        </button>
      </div>` : '';

    stage.innerHTML = topHtml + paperHeaderHtml + p1Html + p2Html + bottomSubmit;
    attachExamStageEvents(isGraded);
  }

  function renderChoiceSubField(cf, isGraded, res) {
    const val = examAnswers.q3_choice;
    return `
      <div style="margin-top:14px;">
        <div style="font-size:0.88rem;font-weight:600;color:var(--cyan-bright);margin-bottom:8px;">${fmt(cf.label)} (${cf.points}đ)</div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          ${cf.options.map(opt => {
            let cls = 'opt-label';
            if (isGraded) {
              if (opt === cf.answer) cls += ' correct';
              else if (opt === val && opt !== cf.answer) cls += ' wrong';
            } else if (opt === val) cls += ' selected';
            return `<label class="${cls}" style="flex:1;min-width:130px;">
              <input type="radio" name="ex_q3_choice" value="${escapeAttr(opt)}" ${val === opt ? 'checked' : ''} ${isGraded ? 'disabled' : ''} />
              <span>${fmt(opt)}</span>
            </label>`;
          }).join('')}
        </div>
      </div>`;
  }

  function renderBoolKeypad(targetId) {
    const keys = ['A', 'B', 'C', 'D', "'", '+', '(', ')'];
    return `<div class="keypad">
      ${keys.map(k => `<button type="button" class="key-btn" data-target="${targetId}" data-key="${k}">${k === "'" ? "Đảo (')" : k}</button>`).join('')}
      <button type="button" class="key-btn" data-target="${targetId}" data-key="CLEAR" style="color:var(--rose);">Xóa</button>
    </div>`;
  }

  function renderInteractiveTruthTable(q4, isGraded) {
    const zeroSet = new Set(q4.zeroMinterms);
    let rows = '';
    for (let m = 0; m < 16; m++) {
      const a = (m >> 3) & 1, b = (m >> 2) & 1, c = (m >> 1) & 1, d = m & 1;
      const expected = zeroSet.has(m) ? 0 : 1;
      const uVal = examAnswers.q4_tt[m];
      const valCls = uVal === 1 ? 'val-1' : uVal === 0 ? 'val-0' : 'val-empty';
      const mark = isGraded ? (uVal === expected ? ' ✓' : ` (→${expected})`) : '';
      rows += `<tr>
        <td>${a}</td><td>${b}</td><td>${c}</td><td>${d}</td>
        <td style="color:var(--text-muted);">${m}</td>
        <td>
          <button type="button" class="tt-toggle ${valCls}" data-tt-m="${m}" ${isGraded ? 'disabled' : ''}>
            ${uVal === null ? '—' : uVal}${mark}
          </button>
        </td>
      </tr>`;
    }
    return `<table class="tt-table">
      <thead><tr><th>A</th><th>B</th><th>C</th><th>D</th><th>m</th><th>Y</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>`;
  }

  function renderInteractiveKMap(q4, isGraded) {
    const colBits = ['00', '01', '11', '10'];
    const rowBits = ['00', '01', '11', '10'];
    const zeroSet = new Set(q4.zeroMinterms);

    let body = '';
    rowBits.forEach(r => {
      body += `<tr><th>${r}</th>`;
      colBits.forEach(c => {
        const m = parseInt(c + r, 2);
        const expected = zeroSet.has(m) ? 0 : 1;
        const uVal = examAnswers.q4_kmap[m];
        const valCls = uVal === 1 ? 'val-1' : uVal === 0 ? 'val-0' : 'val-empty';
        const wrongStyle = isGraded && uVal !== expected ? 'box-shadow:inset 0 0 0 2px var(--rose);' : '';
        body += `<td>
          <button type="button" class="kmap-cell-btn ${valCls}" style="${wrongStyle}" data-km-m="${m}" ${isGraded ? 'disabled' : ''}>
            <span class="k-val">${uVal === null ? '—' : uVal}</span>
            <span class="k-idx">m${m}${isGraded && uVal !== expected ? `→${expected}` : ''}</span>
          </button>
        </td>`;
      });
      body += `</tr>`;
    });

    return `<table class="kmap-table">
      <thead><tr><th>CD \\ AB</th>${colBits.map(c => `<th>${c}</th>`).join('')}</tr></thead>
      <tbody>${body}</tbody>
    </table>`;
  }

  function updateBoolSyntaxHint(inputId, hintId) {
    const inp = document.getElementById(inputId);
    const hint = document.getElementById(hintId);
    if (!inp || !hint) return;
    const val = inp.value.trim();
    if (!val) { hint.textContent = ''; return; }
    const check = window.ExamEngine.compareBooleanExpr(val, 'A');
    if (check.error) {
      hint.style.color = 'var(--rose)';
      hint.textContent = '⚠ Cú pháp: ' + check.error;
    } else {
      hint.style.color = 'var(--emerald)';
      hint.textContent = '✓ Cú pháp Boolean hợp lệ (' + window.ExamEngine.normalizeBoolStr(val) + ')';
    }
  }

  function attachExamStageEvents(isGraded) {
    // Jump buttons
    document.querySelectorAll('.jump-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const el = document.getElementById(btn.dataset.jump);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    if (isGraded) {
      document.getElementById('btnNewRandomExam').addEventListener('click', () => startExam('RANDOM'));
      document.getElementById('btnRetrySameExam').addEventListener('click', () => startExam(activeExam.code));
      document.getElementById('btnBackToLobby').addEventListener('click', backToExamLobby);
      return;
    }

    // Cancel & Submit
    document.getElementById('btnCancelExam').addEventListener('click', () => {
      if (confirm('Bạn có chắc muốn thoát bài thi hiện tại? Dữ liệu chưa nộp sẽ bị hủy.')) backToExamLobby();
    });
    document.getElementById('btnSubmitExam').addEventListener('click', () => confirmAndSubmit());
    document.getElementById('btnSubmitExamBottom').addEventListener('click', () => confirmAndSubmit());

    // Boolean inputs
    const inpP1a = document.getElementById('input_p1_a');
    inpP1a.addEventListener('input', (e) => {
      examAnswers.p1_a = e.target.value;
      updateBoolSyntaxHint('input_p1_a', 'syntax_p1_a');
    });
    updateBoolSyntaxHint('input_p1_a', 'syntax_p1_a');

    const inpQ4 = document.getElementById('input_q4_expr');
    inpQ4.addEventListener('input', (e) => {
      examAnswers.q4_expr = e.target.value;
      updateBoolSyntaxHint('input_q4_expr', 'syntax_q4_expr');
    });
    updateBoolSyntaxHint('input_q4_expr', 'syntax_q4_expr');

    // Quick Boolean keypads
    document.querySelectorAll('.key-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = document.getElementById(btn.dataset.target);
        const key = btn.dataset.key;
        if (!target) return;
        if (key === 'CLEAR') target.value = '';
        else target.value += (key === '+' ? ' + ' : key);
        target.dispatchEvent(new Event('input'));
        target.focus();
      });
    });

    // Short MCQ radios (Part I b..g)
    activeExam.part1.shortQs.forEach(sq => {
      document.querySelectorAll(`input[name="ex_${sq.id}"]`).forEach(radio => {
        radio.addEventListener('change', (e) => {
          examAnswers.short[sq.id] = parseInt(e.target.value, 10);
          document.querySelectorAll(`input[name="ex_${sq.id}"]`).forEach(r => {
            r.closest('.opt-label').classList.toggle('selected', r.checked);
          });
        });
      });
    });

    // Numeric fields (Part II Q1, Q2, Q3)
    document.querySelectorAll('.ex-num-input').forEach(inp => {
      inp.addEventListener('input', (e) => {
        examAnswers[e.target.dataset.q][e.target.dataset.field] = e.target.value;
      });
    });

    // Q3 Choice (Active/Saturation/Cutoff)
    document.querySelectorAll('input[name="ex_q3_choice"]').forEach(radio => {
      radio.addEventListener('change', (e) => {
        examAnswers.q3_choice = e.target.value;
        document.querySelectorAll('input[name="ex_q3_choice"]').forEach(r => {
          r.closest('.opt-label').classList.toggle('selected', r.checked);
        });
      });
    });

    // Interactive Truth Table toggles
    document.querySelectorAll('.tt-toggle').forEach(btn => {
      btn.addEventListener('click', () => {
        const m = parseInt(btn.dataset.ttM, 10);
        const cur = examAnswers.q4_tt[m];
        const next = cur === null ? 1 : (cur === 1 ? 0 : 1);
        examAnswers.q4_tt[m] = next;
        btn.textContent = next;
        btn.className = 'tt-toggle ' + (next === 1 ? 'val-1' : 'val-0');
      });
    });

    document.getElementById('btnTTAll1').addEventListener('click', () => {
      examAnswers.q4_tt = Array(16).fill(1);
      refreshQ4Buttons();
    });
    document.getElementById('btnTTAll0').addEventListener('click', () => {
      examAnswers.q4_tt = Array(16).fill(0);
      refreshQ4Buttons();
    });
    document.getElementById('btnSyncTTtoKMap').addEventListener('click', () => {
      examAnswers.q4_kmap = [...examAnswers.q4_tt];
      refreshQ4Buttons();
    });

    // Interactive K-Map toggles
    document.querySelectorAll('.kmap-cell-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const m = parseInt(btn.dataset.kmM, 10);
        const cur = examAnswers.q4_kmap[m];
        const next = cur === null ? 1 : (cur === 1 ? 0 : 1);
        examAnswers.q4_kmap[m] = next;
        btn.querySelector('.k-val').textContent = next;
        btn.className = 'kmap-cell-btn ' + (next === 1 ? 'val-1' : 'val-0');
      });
    });
  }

  function refreshQ4Buttons() {
    document.querySelectorAll('.tt-toggle').forEach(btn => {
      const m = parseInt(btn.dataset.ttM, 10);
      const v = examAnswers.q4_tt[m];
      btn.textContent = v === null ? '—' : v;
      btn.className = 'tt-toggle ' + (v === 1 ? 'val-1' : v === 0 ? 'val-0' : 'val-empty');
    });
    document.querySelectorAll('.kmap-cell-btn').forEach(btn => {
      const m = parseInt(btn.dataset.kmM, 10);
      const v = examAnswers.q4_kmap[m];
      btn.querySelector('.k-val').textContent = v === null ? '—' : v;
      btn.className = 'kmap-cell-btn ' + (v === 1 ? 'val-1' : v === 0 ? 'val-0' : 'val-empty');
    });
  }

  function confirmAndSubmit() {
    if (!confirm('Bạn có chắc chắn muốn nộp bài thi ngay bây giờ để chấm điểm và xem giải thích chi tiết?')) return;
    submitExam(false);
  }

  function submitExam(autoTimedOut) {
    if (examSubmitted) return;
    examSubmitted = true;
    stopExamTimer();

    const ex = activeExam;
    const details = {};
    let p1Score = 0;
    let p2Score = 0;

    // 1. Grade Part I - Câu a (Boolean Simplification, 1.0đ)
    const bq = ex.part1.boolQ;
    const cmpA = window.ExamEngine.compareBooleanExpr(examAnswers.p1_a, bq.answerExpr, bq.maxLiterals);
    let earnedA = 0;
    let statusA = '✗ Chưa đúng';
    if (cmpA.equivalent && cmpA.simplified) {
      earnedA = bq.points;
      statusA = '✓ Rút gọn chính xác và tối giản!';
    } else if (cmpA.equivalent) {
      earnedA = bq.points * 0.5;
      statusA = '△ Biểu thức tương đương logic nhưng chưa tối giản hoàn toàn (+0.50đ)';
    } else if (!examAnswers.p1_a.trim()) {
      statusA = '○ Bạn chưa nhập đáp án';
    }
    p1Score += earnedA;
    details.p1_a = {
      earned: earnedA,
      statusText: statusA,
      badgeClass: earnedA === bq.points ? 'earned-full' : earnedA > 0 ? 'earned-part' : 'earned-zero'
    };

    // 2. Grade Part I - Câu b..g
    ex.part1.shortQs.forEach(sq => {
      const ok = examAnswers.short[sq.id] === sq.ans;
      const earned = ok ? sq.points : 0;
      p1Score += earned;
      details[sq.id] = { earned, badgeClass: ok ? 'earned-full' : 'earned-zero' };
    });

    // 3. Grade Part II - Q1, Q2, Q3
    ['q1', 'q2', 'q3'].forEach(k => {
      const qObj = ex.part2[k];
      let earned = 0;
      const fieldResults = {};
      qObj.fields.forEach(f => {
        const ok = window.ExamEngine.isNumMatch(examAnswers[k][f.key], f.answer);
        if (ok) earned += f.points;
        fieldResults[f.key] = { ok };
      });
      let choiceResult = null;
      if (qObj.choiceField) {
        const okC = examAnswers.q3_choice === qObj.choiceField.answer;
        if (okC) earned += qObj.choiceField.points;
        choiceResult = { ok: okC };
      }
      p2Score += earned;
      details[k] = {
        earned,
        fieldResults,
        choiceResult,
        badgeClass: earned >= qObj.points - 0.01 ? 'earned-full' : earned > 0 ? 'earned-part' : 'earned-zero'
      };
    });

    // 4. Grade Part II - Q4 (Truth Table 0.5 + K-Map 0.5 + Equation 0.5)
    const q4 = ex.part2.q4;
    const zeroSet = new Set(q4.zeroMinterms);
    let ttCorrect = 0, kmCorrect = 0;
    for (let m = 0; m < 16; m++) {
      const exp = zeroSet.has(m) ? 0 : 1;
      if (examAnswers.q4_tt[m] === exp) ttCorrect++;
      if (examAnswers.q4_kmap[m] === exp) kmCorrect++;
    }
    const ttEarned = ttCorrect === 16 ? 0.5 : ttCorrect >= 14 ? 0.25 : 0;
    const kmEarned = kmCorrect === 16 ? 0.5 : kmCorrect >= 14 ? 0.25 : 0;

    const cmp4 = window.ExamEngine.compareBooleanExpr(examAnswers.q4_expr, q4.answerExpr, q4.maxLiterals);
    let exprEarned = 0;
    let exprStatus = 'Phương trình rút gọn chưa đúng';
    if (cmp4.equivalent && cmp4.simplified) {
      exprEarned = 0.5;
      exprStatus = '✓ Phương trình rút gọn chính xác & tối giản (+0.50đ)';
    } else if (cmp4.equivalent) {
      exprEarned = 0.25;
      exprStatus = '△ Biểu thức tương đương nhưng chưa rút gọn tối giản (+0.25đ)';
    }
    const q4Earned = ttEarned + kmEarned + exprEarned;
    p2Score += q4Earned;
    details.q4 = {
      earned: q4Earned,
      ttOk: ttCorrect === 16,
      kmOk: kmCorrect === 16,
      ttEarned,
      kmEarned,
      exprEarned,
      exprStatus,
      badgeClass: q4Earned >= 1.49 ? 'earned-full' : q4Earned > 0 ? 'earned-part' : 'earned-zero'
    };

    const total = Math.min(10, Math.round((p1Score + p2Score) * 100) / 100);
    const usedSec = examTotalSeconds - examSecondsLeft;
    const timeUsed = formatTime(usedSec);

    // Save to history
    examHistory.unshift({
      code: ex.code,
      date: new Date().toLocaleString('vi-VN'),
      timeUsed,
      p1: p1Score,
      p2: p2Score,
      total
    });
    saveHistory();

    renderExamStage({
      autoTimedOut,
      p1Score,
      p2Score,
      total,
      timeUsed,
      details
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function backToExamLobby() {
    stopExamTimer();
    activeExam = null;
    examSubmitted = false;
    document.getElementById('examStage').style.display = 'none';
    document.getElementById('examLobby').style.display = 'block';
    renderExamHistory();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function escapeAttr(str) {
    return String(str ?? '').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  }

  // ===== INITIALIZE =====
  updateProgressUI();
  renderTopicList();
  renderStudyPane();
  renderExamHistory();
})();
