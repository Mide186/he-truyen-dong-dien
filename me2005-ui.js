// Controller for View 3: Ôn Đề ME2005 (Past Exams & Practice Question Bank)
(function () {
  const STORE_KEY = 'me2005_practice_v1';
  const fmt = (s) => (window.MathFmt ? window.MathFmt.format(s) : (s ?? ''));

  function loadState() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {}
    return { mcqAnswers: {}, writtenDone: {}, writtenNotes: {}, examGraded: {} };
  }

  let state = loadState();
  function saveState() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch {}
  }

  const exams = window.ME2005_EXAMS || [];
  let activeExamId = exams.length ? exams[0].id : null;
  let filterMode = 'all'; // 'all' | 'has_img' | 'todo' | 'wrong' | 'done'
  let searchQuery = '';
  let instantCheck = true; // true = show answer immediately when clicking MCQ option
  let revealAll = {}; // examId -> boolean
  let openSolutions = {}; // qId -> boolean

  // ===== LIGHTBOX MODAL =====
  const lightbox = document.getElementById('imgLightbox');
  const lbImg = document.getElementById('imgLightboxImg');
  const lbCap = document.getElementById('imgLightboxCap');
  const lbClose = document.getElementById('imgLightboxClose');

  function openLightbox(src, caption) {
    if (!lightbox || !lbImg) return;
    lbImg.src = src;
    lbCap.textContent = caption || '';
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
  }

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  // ===== STATS HELPERS =====
  function getExamStats(exam) {
    const total = exam.questions.length;
    if (exam.mode === 'written') {
      const done = exam.questions.filter((q) => !!state.writtenDone[q.id]).length;
      const imgCount = exam.questions.filter((q) => q.images && q.images.length).length;
      return { total, done, correct: done, imgCount };
    } else {
      let answered = 0;
      let correct = 0;
      let imgCount = 0;
      exam.questions.forEach((q) => {
        if (q.images && q.images.length) imgCount++;
        const ans = state.mcqAnswers[q.id];
        if (ans !== undefined && ans !== null) {
          answered++;
          if (ans === q.answer) correct++;
        }
      });
      return { total, done: answered, correct, imgCount };
    }
  }

  function getGlobalStats() {
    let total = 0;
    let done = 0;
    let correct = 0;
    exams.forEach((ex) => {
      const s = getExamStats(ex);
      total += s.total;
      done += s.done;
      correct += s.correct;
    });
    return { total, done, correct };
  }

  function updateNavBadge() {
    const badge = document.getElementById('navMe2005Badge');
    if (!badge) return;
    const g = getGlobalStats();
    badge.textContent = g.done > 0 ? `${g.done}/${g.total}` : `${g.total} câu`;
  }

  function escAttr(str) {
    return String(str ?? '').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  }

  function renderFiguresHTML(images) {
    if (!images || !images.length) return '';
    return `
      <div class="me-fig-grid">
        ${images
          .map(
            (img) => `
          <div class="me-fig-card" data-zoom-src="${escAttr(img.src)}" data-zoom-cap="${escAttr(img.caption || '')}" title="Nhấn để phóng to hình">
            <img src="${escAttr(img.src)}" alt="${escAttr(img.caption || 'Hình minh họa đề thi')}" loading="lazy" />
            <div class="me-fig-cap">
              <span>${fmt(img.caption || '')}</span>
              <span class="me-zoom-hint">🔍 Phóng to</span>
            </div>
          </div>`
          )
          .join('')}
      </div>`;
  }

  // ===== MAIN RENDER =====
  function render() {
    const root = document.getElementById('me2005Root');
    if (!root || !exams.length) return;
    updateNavBadge();

    const exam = exams.find((e) => e.id === activeExamId) || exams[0];
    const gStats = getGlobalStats();
    const gPct = gStats.total ? Math.round((gStats.done / gStats.total) * 100) : 0;
    const eStats = getExamStats(exam);
    const isReveal = !!revealAll[exam.id];
    const isExamGraded = !!state.examGraded[exam.id];

    // Filter questions
    const qLower = searchQuery.trim().toLowerCase();
    const filteredQs = exam.questions.filter((q) => {
      if (filterMode === 'has_img' && !(q.images && q.images.length)) return false;
      if (exam.mode === 'mcq') {
        const picked = state.mcqAnswers[q.id];
        if (filterMode === 'todo' && picked !== undefined) return false;
        if (filterMode === 'wrong' && (picked === undefined || picked === q.answer)) return false;
      } else {
        const done = !!state.writtenDone[q.id];
        if (filterMode === 'todo' && done) return false;
        if (filterMode === 'done' && !done) return false;
      }
      if (!qLower) return true;
      const blob = [
        q.q || '',
        q.label || '',
        q.lo || '',
        q.section || '',
        ...(q.options || []),
        ...((q.images || []).map((i) => i.caption || '')),
      ]
        .join(' ')
        .toLowerCase();
      return blob.includes(qLower);
    });

    const letters = ['a', 'b', 'c', 'd'];

    // Build exam tabs
    const tabsHtml = exams
      .map((ex) => {
        const st = getExamStats(ex);
        const isAct = ex.id === exam.id;
        const modeLabel = ex.mode === 'written' ? 'Tự luận' : 'Trắc nghiệm';
        const progLabel =
          ex.mode === 'written'
            ? `Đã nắm: ${st.done}/${st.total}`
            : `Đã làm: ${st.done}/${st.total}${st.done ? ` • Đúng ${st.correct}` : ''}`;
        return `
          <button type="button" class="me-exam-tab ${isAct ? 'active' : ''}" data-me-exam="${ex.id}">
            <div class="me-tab-top">
              <span class="me-tab-mode ${ex.mode === 'written' ? 'written' : ''}">${modeLabel}</span>
              <span class="me-tab-prog">${progLabel}</span>
            </div>
            <div class="me-tab-title">${ex.shortName}</div>
            <div class="me-tab-sub">${st.total} câu${st.imgCount ? ` • ${st.imgCount} câu có hình` : ' • Lý thuyết trọng tâm'}</div>
          </button>`;
      })
      .join('');

    // Build score banner for MCQ exams
    let scoreBannerHtml = '';
    if (exam.mode === 'mcq' && (isExamGraded || (instantCheck && eStats.done > 0))) {
      const score10 = ((eStats.correct / eStats.total) * 10).toFixed(2);
      const acc = eStats.done ? Math.round((eStats.correct / eStats.done) * 100) : 0;
      scoreBannerHtml = `
        <div class="me-score-banner">
          <div>
            <strong style="color:#fff;font-size:1rem;">Kết quả ${exam.shortName}:</strong>
            <span style="margin-left:10px;color:var(--emerald);font-family:var(--font-mono);font-weight:800;">
              Đúng ${eStats.correct} / ${eStats.total} câu (${score10} / 10 điểm)
            </span>
            <span style="margin-left:10px;color:var(--text-soft);font-size:0.84rem;">
              Đã chọn: ${eStats.done}/${eStats.total} • Độ chính xác câu đã làm: ${acc}%
            </span>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${eStats.done - eStats.correct > 0 ? `<button type="button" class="btn btn-sm" id="meJumpWrong">Xem ${eStats.done - eStats.correct} câu sai</button>` : ''}
            <button type="button" class="btn btn-sm" id="meResetExamInline">Làm lại đề này</button>
          </div>
        </div>`;
    }

    // Build question cards
    let lastSection = null;
    const questionsHtml = filteredQs.length
      ? filteredQs
          .map((q) => {
            let secBanner = '';
            if (q.section && q.section !== lastSection) {
              lastSection = q.section;
              secBanner = `
                <div class="exam-section-banner">
                  <h2>${fmt(q.section)}</h2>
                </div>`;
            }

            const hasImg = q.images && q.images.length > 0;
            const imgsHtml = renderFiguresHTML(q.images);

            if (exam.mode === 'written') {
              const isMastered = !!state.writtenDone[q.id];
              const isOpen = isReveal || !!openSolutions[q.id];
              const noteVal = state.writtenNotes[q.id] || '';
              return `
                ${secBanner}
                <div class="glass-panel me-q-card ${isMastered ? 'mastered' : ''}" data-qid="${q.id}">
                  <div class="me-q-head">
                    <div class="me-q-badges">
                      <span class="q-badge">${fmt(q.label)}</span>
                      <span class="me-lo-pill">${q.lo}</span>
                      ${hasImg ? `<span class="me-has-img-pill">🖼 ${q.images.length} hình đề thi</span>` : ''}
                    </div>
                    <button type="button" class="btn btn-sm ${isMastered ? 'btn-emerald' : ''}" data-toggle-master="${q.id}">
                      ${isMastered ? '✓ Đã nắm vững' : '○ Đánh dấu đã nắm vững'}
                    </button>
                  </div>
                  <div class="me-q-text">${fmt(q.q)}</div>
                  ${imgsHtml}
                  <textarea class="me-notes-input" data-note-qid="${q.id}" placeholder="Ghi nháp công thức, kết quả tự tính của bạn tại đây trước khi mở lời giải...">${escAttr(noteVal)}</textarea>
                  <div class="me-q-actions">
                    <button type="button" class="btn btn-sm btn-primary" data-toggle-sol="${q.id}">
                      ${isOpen ? '▲ Ẩn đáp án & lời giải' : '▼ Xem đáp án & lời giải chi tiết'}
                    </button>
                    <span style="font-size:0.78rem;color:var(--text-muted);">Nguồn: ${exam.sourceFile}</span>
                  </div>
                  ${
                    isOpen
                      ? `
                    <div class="solution-box">
                      <div class="me-ans-summary"><strong>Đáp số chốt:</strong> ${fmt(q.answer)}</div>
                      <h4>Lời giải chi tiết từng bước:</h4>
                      <div>${fmt(q.solution)}</div>
                    </div>`
                      : ''
                  }
                </div>`;
            } else {
              const picked = state.mcqAnswers[q.id];
              const hasPicked = picked !== undefined && picked !== null;
              const showFeedback = isReveal || isExamGraded || (instantCheck && hasPicked);
              const isCorrect = hasPicked && picked === q.answer;
              const statusPill = showFeedback
                ? hasPicked
                  ? isCorrect
                    ? '<span class="q-points earned-full">✓ Chính xác</span>'
                    : '<span class="q-points earned-zero">✗ Chưa đúng</span>'
                  : '<span class="q-points">Đang xem đáp án</span>'
                : hasPicked
                ? '<span class="q-points">Đã chọn</span>'
                : '';

              return `
                ${secBanner}
                <div class="glass-panel me-q-card ${showFeedback && isCorrect ? 'mastered' : ''}" data-qid="${q.id}">
                  <div class="me-q-head">
                    <div class="me-q-badges">
                      <span class="q-badge">Câu ${q.num}</span>
                      <span class="me-lo-pill">${q.lo}</span>
                      ${hasImg ? `<span class="me-has-img-pill">🖼 ${q.images.length} hình đề thi</span>` : ''}
                    </div>
                    ${statusPill}
                  </div>
                  <div class="me-q-text">${fmt(q.q)}</div>
                  ${imgsHtml}
                  <div class="quiz-options">
                    ${q.options
                      .map((opt, idx) => {
                        let cls = 'opt-label';
                        if (showFeedback) {
                          if (idx === q.answer) cls += ' correct';
                          else if (idx === picked && picked !== q.answer) cls += ' wrong';
                        } else if (idx === picked) {
                          cls += ' selected';
                        }
                        return `
                          <label class="${cls}" data-me-opt="${q.id}" data-opt-idx="${idx}">
                            <input type="radio" name="me_${q.id}" value="${idx}" ${idx === picked ? 'checked' : ''} />
                            <span><strong>${letters[idx]}.</strong> ${fmt(opt)}</span>
                          </label>`;
                      })
                      .join('')}
                  </div>
                  ${
                    showFeedback
                      ? `
                    <div class="exp-box ${hasPicked ? (isCorrect ? 'ok' : 'bad') : ''}">
                      <strong>Đáp án đúng: ${letters[q.answer].toUpperCase()}.</strong> ${fmt(q.explanation)}
                    </div>`
                      : ''
                  }
                </div>`;
            }
          })
          .join('')
      : `<div class="glass-panel" style="padding:36px;text-align:center;color:var(--text-soft);">Không có câu hỏi nào khớp với bộ lọc hiện tại. Hãy chọn <strong>Tất cả</strong> hoặc xóa từ khóa tìm kiếm.</div>`;

    root.innerHTML = `
      <!-- Hero Summary -->
      <div class="glass-panel me-hero">
        <div style="max-width:640px;">
          <div class="meta-tag" style="display:inline-block;margin-bottom:8px;">NGÂN HÀNG ĐỀ THI CŨ KHOA CƠ KHÍ • ME2005 / ME2179</div>
          <h1 class="hero-title">Ôn Luyện Trọn Bộ Đề Thi Cuối Kỳ ME2005 (${gStats.total} Câu)</h1>
          <p class="hero-desc" style="margin-top:6px;">
            Tổng hợp đầy đủ 4 đề thi thật <strong>HK251, HK242, HK221, HK192 (2020)</strong> cùng <strong>trọn bộ 272 câu hỏi từ trang 21 đến trang 60</strong> của file <em>Tổng hợp Đề ôn thi ME2005</em> (46 câu Trang bị điện + 151 câu Máy điện &amp; Khí cụ điện Ch.1–7 + 75 câu Trắc nghiệm TBD). Mọi câu hỏi có sơ đồ mạch, nhãn động cơ, khí cụ điện đều kèm <strong>ảnh gốc cắt sắc nét</strong> (nhấn vào hình để phóng to).
          </p>
        </div>
        <div class="me-hero-stats">
          <div class="stat-chip">
            <div class="s-val">${gStats.done}/${gStats.total}</div>
            <div class="s-lbl">Đã luyện (${gPct}%)</div>
          </div>
          <div class="stat-chip">
            <div class="s-val" style="color:var(--emerald);">${gStats.correct}</div>
            <div class="s-lbl">Đúng / Đã nắm</div>
          </div>
          <button type="button" class="btn btn-sm" id="meResetAllBtn" title="Xóa toàn bộ tiến độ ôn tập ME2005">Đặt lại tất cả</button>
        </div>
      </div>

      <!-- 5 Exam Selector Tabs -->
      <div class="me-exam-tabs">${tabsHtml}</div>

      <!-- Active Exam Toolbar -->
      <div class="glass-panel me-toolbar">
        <div class="me-toolbar-header">
          <div>
            <h2 style="margin:0 0 4px;font-size:1.15rem;color:#fff;">${exam.title}</h2>
            <div style="font-size:0.82rem;color:var(--cyan-bright);font-family:var(--font-mono);margin-bottom:6px;">${exam.meta}</div>
            <div style="font-size:0.86rem;color:var(--text-soft);line-height:1.5;">${fmt(exam.description)}</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            ${
              exam.mode === 'mcq'
                ? `
              <button type="button" class="btn btn-sm ${instantCheck ? 'btn-primary' : ''}" id="meToggleInstant" title="Bật để xem đáp án ngay khi chọn từng câu">
                ${instantCheck ? '⚡ Chấm ngay từng câu: BẬT' : '📝 Chế độ làm cả đề rồi nộp'}
              </button>
              ${!instantCheck ? `<button type="button" class="btn btn-sm btn-emerald" id="meGradeExam">✓ Chấm điểm toàn đề</button>` : ''}
              <button type="button" class="btn btn-sm" id="meToggleReveal">${isReveal ? '🙈 Ẩn đáp án' : '👁 Hiện tất cả đáp án'}</button>
              <button type="button" class="btn btn-sm" id="meResetExam">↺ Làm lại đề</button>`
                : `
              <button type="button" class="btn btn-sm btn-primary" id="meToggleReveal">${isReveal ? '▲ Ẩn tất cả lời giải' : '▼ Hiện tất cả lời giải'}</button>
              <button type="button" class="btn btn-sm" id="meResetExam">↺ Đặt lại đề này</button>`
            }
          </div>
        </div>

        <div class="me-toolbar-controls">
          <div class="me-filter-group">
            <button type="button" class="filter-pill ${filterMode === 'all' ? 'active' : ''}" data-me-filter="all">Tất cả (${eStats.total})</button>
            ${
              eStats.imgCount > 0
                ? `<button type="button" class="filter-pill ${filterMode === 'has_img' ? 'active' : ''}" data-me-filter="has_img">🖼 Có hình vẽ (${eStats.imgCount})</button>`
                : ''
            }
            ${
              exam.mode === 'mcq'
                ? `
              <button type="button" class="filter-pill ${filterMode === 'todo' ? 'active' : ''}" data-me-filter="todo">Chưa làm (${eStats.total - eStats.done})</button>
              <button type="button" class="filter-pill ${filterMode === 'wrong' ? 'active' : ''}" data-me-filter="wrong">Làm sai (${Math.max(0, eStats.done - eStats.correct)})</button>`
                : `
              <button type="button" class="filter-pill ${filterMode === 'todo' ? 'active' : ''}" data-me-filter="todo">Chưa nắm vững (${eStats.total - eStats.done})</button>
              <button type="button" class="filter-pill ${filterMode === 'done' ? 'active' : ''}" data-me-filter="done">Đã nắm vững (${eStats.done})</button>`
            }
          </div>
          <input type="text" class="me-search" id="meSearchInput" value="${escAttr(searchQuery)}" placeholder="🔍 Tìm câu hỏi, Hình, Op-Amp..." />
        </div>
      </div>

      ${scoreBannerHtml}

      <!-- Question List -->
      <div id="meQuestionsWrap">${questionsHtml}</div>
    `;

    bindEvents(exam);
  }

  function bindEvents(exam) {
    // Switch exam tab
    document.querySelectorAll('[data-me-exam]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeExamId = btn.dataset.meExam;
        filterMode = 'all';
        searchQuery = '';
        render();
      });
    });

    // Filters
    document.querySelectorAll('[data-me-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        filterMode = btn.dataset.meFilter;
        render();
      });
    });

    // Search
    const searchEl = document.getElementById('meSearchInput');
    if (searchEl) {
      searchEl.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        const pos = searchEl.selectionStart;
        render();
        const nextEl = document.getElementById('meSearchInput');
        if (nextEl) {
          nextEl.focus();
          nextEl.setSelectionRange(pos, pos);
        }
      });
    }

    // Instant check toggle
    const instantBtn = document.getElementById('meToggleInstant');
    if (instantBtn) {
      instantBtn.addEventListener('click', () => {
        instantCheck = !instantCheck;
        render();
      });
    }

    // Grade full MCQ exam
    const gradeBtn = document.getElementById('meGradeExam');
    if (gradeBtn) {
      gradeBtn.addEventListener('click', () => {
        state.examGraded[exam.id] = true;
        saveState();
        render();
      });
    }

    // Reveal all toggle
    const revBtn = document.getElementById('meToggleReveal');
    if (revBtn) {
      revBtn.addEventListener('click', () => {
        revealAll[exam.id] = !revealAll[exam.id];
        render();
      });
    }

    // Reset current exam
    const resetCurrent = () => {
      exam.questions.forEach((q) => {
        delete state.mcqAnswers[q.id];
        delete state.writtenDone[q.id];
        delete openSolutions[q.id];
      });
      delete state.examGraded[exam.id];
      revealAll[exam.id] = false;
      filterMode = 'all';
      saveState();
      render();
    };
    const rBtn = document.getElementById('meResetExam');
    if (rBtn) rBtn.addEventListener('click', resetCurrent);
    const rInline = document.getElementById('meResetExamInline');
    if (rInline) rInline.addEventListener('click', resetCurrent);

    const jumpWrong = document.getElementById('meJumpWrong');
    if (jumpWrong) {
      jumpWrong.addEventListener('click', () => {
        filterMode = 'wrong';
        render();
      });
    }

    // Reset all ME2005 progress
    const resetAllBtn = document.getElementById('meResetAllBtn');
    if (resetAllBtn) {
      resetAllBtn.addEventListener('click', () => {
        if (!confirm('Đặt lại toàn bộ tiến độ ôn tập của 5 bộ đề ME2005?')) return;
        state = { mcqAnswers: {}, writtenDone: {}, writtenNotes: {}, examGraded: {} };
        revealAll = {};
        openSolutions = {};
        filterMode = 'all';
        saveState();
        render();
      });
    }

    // MCQ option clicks
    document.querySelectorAll('[data-me-opt]').forEach((lbl) => {
      lbl.addEventListener('click', (e) => {
        e.preventDefault();
        const qid = lbl.dataset.meOpt;
        const idx = parseInt(lbl.dataset.optIdx, 10);
        state.mcqAnswers[qid] = idx;
        saveState();
        render();
      });
    });

    // Written toggles
    document.querySelectorAll('[data-toggle-sol]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qid = btn.dataset.toggleSol;
        openSolutions[qid] = !openSolutions[qid];
        render();
      });
    });

    document.querySelectorAll('[data-toggle-master]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qid = btn.dataset.toggleMaster;
        state.writtenDone[qid] = !state.writtenDone[qid];
        saveState();
        render();
      });
    });

    document.querySelectorAll('[data-note-qid]').forEach((ta) => {
      ta.addEventListener('input', () => {
        state.writtenNotes[ta.dataset.noteQid] = ta.value;
        saveState();
      });
    });

    // Figure click-to-zoom lightbox
    document.querySelectorAll('[data-zoom-src]').forEach((card) => {
      card.addEventListener('click', () => {
        openLightbox(card.dataset.zoomSrc, card.dataset.zoomCap);
      });
    });
  }

  window.Me2005UI = {
    render,
    onShow: render,
  };

  // Initial render & nav badge sync
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', render);
  } else {
    render();
  }
})();
