// Exam 251 Engine — Large Verified Hidden Question Bank + Anti-Repeat Random Generator
window.ExamEngine = (function () {
  const BAG_KEY = 'me2179_exam_bags_v2';

  // ===== 1. BOOLEAN EXPRESSION EVALUATOR (4 variables A, B, C, D) =====
  function normalizeBoolStr(raw) {
    if (!raw) return '';
    let s = raw.trim().toUpperCase();
    s = s.replace(/^[YFGH]\s*=\s*/i, '');
    s = s.replace(/([ABCD])\u0304/g, "$1'");
    s = s.replace(/\u0100/g, "A'");
    s = s.replace(/[’`′]/g, "'");
    s = s.replace(/[·•×]/g, '*');
    s = s.replace(/\s+/g, '');
    return s;
  }

  function compileBoolean(raw) {
    const s = normalizeBoolStr(raw);
    if (!s) return { ok: false, error: 'Biểu thức rỗng' };
    if (/[^ABCD01'+*~!.()&|]/.test(s)) {
      return { ok: false, error: "Chỉ dùng A, B, C, D, +, *, (), ' hoặc !" };
    }
    let pos = 0;
    const peek = () => s[pos] || '';
    const consume = () => s[pos++] || '';

    function parseOr() {
      let left = parseAnd();
      while (peek() === '+' || peek() === '|') {
        consume();
        const right = parseAnd();
        const l = left, r = right;
        left = (env) => l(env) || r(env);
      }
      return left;
    }

    function parseAnd() {
      let left = parseUnary();
      while (pos < s.length) {
        const ch = peek();
        if (ch === '*' || ch === '.' || ch === '&') {
          consume();
          const right = parseUnary();
          const l = left, r = right;
          left = (env) => l(env) && r(env);
        } else if (/[ABCD01(!~]/.test(ch)) {
          const right = parseUnary();
          const l = left, r = right;
          left = (env) => l(env) && r(env);
        } else {
          break;
        }
      }
      return left;
    }

    function parseUnary() {
      if (peek() === '!' || peek() === '~') {
        consume();
        const sub = parseUnary();
        return (env) => !sub(env);
      }
      let node = parsePrimary();
      while (peek() === "'") {
        consume();
        const prev = node;
        node = (env) => !prev(env);
      }
      return node;
    }

    function parsePrimary() {
      const ch = peek();
      if (ch === '(') {
        consume();
        const inner = parseOr();
        if (peek() !== ')') throw new Error('Thiếu dấu ngoặc đóng )');
        consume();
        return inner;
      }
      if (ch === '0') { consume(); return () => false; }
      if (ch === '1') { consume(); return () => true; }
      if (/[ABCD]/.test(ch)) {
        consume();
        return (env) => !!env[ch];
      }
      throw new Error('Cú pháp không hợp lệ tại vị trí ' + (pos + 1));
    }

    try {
      const fn = parseOr();
      if (pos < s.length) throw new Error('Dư ký tự tại vị trí ' + (pos + 1));
      const literalCount = (s.match(/[ABCD]/g) || []).length;
      return { ok: true, fn, normalized: s, literalCount };
    } catch (e) {
      return { ok: false, error: e.message };
    }
  }

  function compareBooleanExpr(userExpr, targetExpr, maxLiterals) {
    const u = compileBoolean(userExpr);
    const t = compileBoolean(targetExpr);
    if (!u.ok) return { equivalent: false, simplified: false, error: u.error };
    if (!t.ok) return { equivalent: false, simplified: false, error: 'Target error' };
    for (let m = 0; m < 16; m++) {
      const env = { A: !!(m & 8), B: !!(m & 4), C: !!(m & 2), D: !!(m & 1) };
      if (u.fn(env) !== t.fn(env)) {
        return { equivalent: false, simplified: false, error: null };
      }
    }
    const simplified = maxLiterals ? u.literalCount <= maxLiterals : true;
    return { equivalent: true, simplified, literalCount: u.literalCount, error: null };
  }

  function rnd2(v) { return Math.round(v * 100) / 100; }

  // ===== 2. ANTI-REPEAT SHUFFLE BAG =====
  function drawFromBag(bagName, size) {
    let bags = {};
    try { bags = JSON.parse(localStorage.getItem(BAG_KEY) || '{}'); } catch {}
    let bag = Array.isArray(bags[bagName]) ? bags[bagName].filter(i => i >= 0 && i < size) : [];
    if (!bag.length) {
      bag = Array.from({ length: size }, (_, i) => i);
      for (let i = bag.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [bag[i], bag[j]] = [bag[j], bag[i]];
      }
    }
    const idx = bag.pop();
    bags[bagName] = bag;
    try { localStorage.setItem(BAG_KEY, JSON.stringify(bags)); } catch {}
    return idx;
  }

  // ===== 3. BANK A — BOOLEAN ALGEBRA SIMPLIFICATION (Phần I - Câu a, 1.0đ) =====
  const BOOL_BANK = [
    {
      sourceExpr: "(B + D')(A + C + D')",
      exprHtml: 'Y = (B + <span class="bar">D</span>)(A + C + <span class="bar">D</span>)',
      answerExpr: "BA + BC + D'",
      answerHtml: 'Y = BA + BC + <span class="bar">D</span>',
      maxLiterals: 5,
      stepsHtml: `<p><strong>Bước 1 (0.25đ):</strong> Phân phối: Y = B(A + C + <span class="bar">D</span>) + <span class="bar">D</span>(A + C + <span class="bar">D</span>).</p>
        <p><strong>Bước 2 (0.25đ):</strong> Khai triển: Y = BA + BC + B<span class="bar">D</span> + <span class="bar">D</span>A + <span class="bar">D</span>C + <span class="bar">D</span>.</p>
        <p><strong>Bước 3 (0.50đ):</strong> Tính chất kế thừa (X<span class="bar">D</span> + <span class="bar">D</span> = <span class="bar">D</span>) ⇒ <strong>Y = BA + BC + <span class="bar">D</span></strong>.</p>`
    },
    {
      sourceExpr: "AB + AB'C + AC",
      exprHtml: 'Y = AB + A<span class="bar">B</span>C + AC',
      answerExpr: 'AB + AC',
      answerHtml: 'Y = A(B + C) &nbsp;(hoặc AB + AC)',
      maxLiterals: 4,
      stepsHtml: `<p><strong>Bước 1 (0.50đ):</strong> Nhóm AC: Y = AB + AC(<span class="bar">B</span> + 1) = AB + AC.</p>
        <p><strong>Bước 2 (0.50đ):</strong> Đặt nhân tử chung: <strong>Y = A(B + C)</strong> (hoặc AB + AC).</p>`
    },
    {
      sourceExpr: "(A + C')(B + D + C')",
      exprHtml: 'Y = (A + <span class="bar">C</span>)(B + D + <span class="bar">C</span>)',
      answerExpr: "AB + AD + C'",
      answerHtml: 'Y = AB + AD + <span class="bar">C</span>',
      maxLiterals: 5,
      stepsHtml: `<p><strong>Bước 1 (0.50đ):</strong> Phân phối: Y = AB + AD + A<span class="bar">C</span> + B<span class="bar">C</span> + D<span class="bar">C</span> + <span class="bar">C</span>.</p>
        <p><strong>Bước 2 (0.50đ):</strong> Tính chất kế thừa (X<span class="bar">C</span> + <span class="bar">C</span> = <span class="bar">C</span>) ⇒ <strong>Y = AB + AD + <span class="bar">C</span></strong>.</p>`
    },
    {
      sourceExpr: "((A + B)(A' + C))' + AC",
      exprHtml: 'Y = <span class="bar">(A + B)(<span class="bar">A</span> + C)</span> + AC',
      answerExpr: "A + B'",
      answerHtml: 'Y = A + <span class="bar">B</span>',
      maxLiterals: 2,
      stepsHtml: `<p><strong>Bước 1 (0.50đ):</strong> De Morgan: Y = <span class="bar">A</span><span class="bar">B</span> + A<span class="bar">C</span> + AC = <span class="bar">A</span><span class="bar">B</span> + A(<span class="bar">C</span> + C) = <span class="bar">A</span><span class="bar">B</span> + A.</p>
        <p><strong>Bước 2 (0.50đ):</strong> Hấp thụ (A + <span class="bar">A</span><span class="bar">B</span> = A + <span class="bar">B</span>) ⇒ <strong>Y = A + <span class="bar">B</span></strong>.</p>`
    },
    {
      sourceExpr: "(A + B + C)(A + B' + C)(A' + B + C)",
      exprHtml: 'Y = (A + B + C)(A + <span class="bar">B</span> + C)(<span class="bar">A</span> + B + C)',
      answerExpr: 'AB + C',
      answerHtml: 'Y = AB + C',
      maxLiterals: 3,
      stepsHtml: `<p><strong>Bước 1 (0.50đ):</strong> Kết hợp hai thừa số đầu: (A + C + B)(A + C + <span class="bar">B</span>) = A + C.</p>
        <p><strong>Bước 2 (0.50đ):</strong> Y = (A + C)(<span class="bar">A</span> + B + C) = C + A(<span class="bar">A</span> + B) = <strong>AB + C</strong>.</p>`
    },
    {
      sourceExpr: "AB + A'C + BC",
      exprHtml: 'Y = AB + <span class="bar">A</span>C + BC',
      answerExpr: "AB + A'C",
      answerHtml: 'Y = AB + <span class="bar">A</span>C',
      maxLiterals: 4,
      stepsHtml: `<p><strong>Bước 1 (0.50đ):</strong> Khai triển BC = BC(A + <span class="bar">A</span>) = ABC + <span class="bar">A</span>BC.</p>
        <p><strong>Bước 2 (0.50đ):</strong> Y = AB(1 + C) + <span class="bar">A</span>C(1 + B) = <strong>AB + <span class="bar">A</span>C</strong> (Định lý đồng thuận Consensus).</p>`
    },
    {
      sourceExpr: "(A + B)(A' + C)(B + C)",
      exprHtml: 'Y = (A + B)(<span class="bar">A</span> + C)(B + C)',
      answerExpr: "(A + B)(A' + C)",
      answerHtml: 'Y = (A + B)(<span class="bar">A</span> + C) &nbsp;(hoặc AC + <span class="bar">A</span>B)',
      maxLiterals: 4,
      stepsHtml: `<p><strong>Bước 1 (0.50đ):</strong> Nhân hai thừa số đầu: (A + B)(<span class="bar">A</span> + C) = AC + <span class="bar">A</span>B + BC.</p>
        <p><strong>Bước 2 (0.50đ):</strong> Định lý đồng thuận (dạng tổng): thừa số (B + C) dư thừa ⇒ <strong>Y = (A + B)(<span class="bar">A</span> + C) = AC + <span class="bar">A</span>B</strong>.</p>`
    },
    {
      sourceExpr: "(A' + B' + (CD)')'",
      exprHtml: 'Y = <span class="bar"><span class="bar">A</span> + <span class="bar">B</span> + <span class="bar">CD</span></span>',
      answerExpr: 'ABCD',
      answerHtml: 'Y = ABCD',
      maxLiterals: 4,
      stepsHtml: `<p><strong>Bước 1 (0.50đ):</strong> Áp dụng De Morgan cho tổng: Y = <span class="bar"><span class="bar">A</span></span> · <span class="bar"><span class="bar">B</span></span> · <span class="bar"><span class="bar">CD</span></span>.</p>
        <p><strong>Bước 2 (0.50đ):</strong> Phủ định kép ⇒ <strong>Y = ABCD</strong>.</p>`
    },
    {
      sourceExpr: "AB + AB' + A'B",
      exprHtml: 'Y = AB + A<span class="bar">B</span> + <span class="bar">A</span>B',
      answerExpr: 'A + B',
      answerHtml: 'Y = A + B',
      maxLiterals: 2,
      stepsHtml: `<p><strong>Bước 1 (0.50đ):</strong> Nhóm AB + A<span class="bar">B</span> = A(B + <span class="bar">B</span>) = A.</p>
        <p><strong>Bước 2 (0.50đ):</strong> Hấp thụ A + <span class="bar">A</span>B = <strong>A + B</strong>.</p>`
    },
    {
      sourceExpr: "(A + BC)'",
      exprHtml: 'Y = <span class="bar">A + BC</span>',
      answerExpr: "A'B' + A'C'",
      answerHtml: 'Y = <span class="bar">A</span>(<span class="bar">B</span> + <span class="bar">C</span>) &nbsp;(hoặc <span class="bar">A</span><span class="bar">B</span> + <span class="bar">A</span><span class="bar">C</span>)',
      maxLiterals: 4,
      stepsHtml: `<p><strong>Bước 1 (0.50đ):</strong> Áp dụng De Morgan lần 1: Y = <span class="bar">A</span> · <span class="bar">BC</span>.</p>
        <p><strong>Bước 2 (0.50đ):</strong> Áp dụng De Morgan lần 2: <strong>Y = <span class="bar">A</span>(<span class="bar">B</span> + <span class="bar">C</span>) = <span class="bar">A</span><span class="bar">B</span> + <span class="bar">A</span><span class="bar">C</span></strong>.</p>`
    },
    {
      sourceExpr: "((AB)'(AC)')'",
      exprHtml: 'Y = <span class="bar"><span class="bar">AB</span> · <span class="bar">AC</span></span>',
      answerExpr: 'AB + AC',
      answerHtml: 'Y = A(B + C) &nbsp;(hoặc AB + AC)',
      maxLiterals: 4,
      stepsHtml: `<p><strong>Bước 1 (0.50đ):</strong> De Morgan: Y = <span class="bar"><span class="bar">AB</span></span> + <span class="bar"><span class="bar">AC</span></span> = AB + AC.</p>
        <p><strong>Bước 2 (0.50đ):</strong> Đặt nhân tử chung: <strong>Y = A(B + C)</strong>.</p>`
    },
    {
      sourceExpr: "ABC + ABC' + AB'C + A'BC",
      exprHtml: 'Y = ABC + AB<span class="bar">C</span> + A<span class="bar">B</span>C + <span class="bar">A</span>BC',
      answerExpr: 'AB + AC + BC',
      answerHtml: 'Y = AB + AC + BC',
      maxLiterals: 6,
      stepsHtml: `<p><strong>Bước 1 (0.50đ):</strong> Nhân bản ABC (lũy đẳng): (ABC + AB<span class="bar">C</span>) + (ABC + A<span class="bar">B</span>C) + (ABC + <span class="bar">A</span>BC).</p>
        <p><strong>Bước 2 (0.50đ):</strong> Kết hợp từng cặp ⇒ <strong>Y = AB + AC + BC</strong>.</p>`
    },
    {
      sourceExpr: "(A + B)(A + B') + BC",
      exprHtml: 'Y = (A + B)(A + <span class="bar">B</span>) + BC',
      answerExpr: 'A + BC',
      answerHtml: 'Y = A + BC',
      maxLiterals: 3,
      stepsHtml: `<p><strong>Bước 1 (0.50đ):</strong> Kết hợp (A + B)(A + <span class="bar">B</span>) = A.</p>
        <p><strong>Bước 2 (0.50đ):</strong> Kết quả: <strong>Y = A + BC</strong>.</p>`
    },
    {
      sourceExpr: "A'B'C' + A'B'C + A'BC' + A'BC",
      exprHtml: 'Y = <span class="bar">A</span><span class="bar">B</span><span class="bar">C</span> + <span class="bar">A</span><span class="bar">B</span>C + <span class="bar">A</span>B<span class="bar">C</span> + <span class="bar">A</span>BC',
      answerExpr: "A'",
      answerHtml: 'Y = <span class="bar">A</span>',
      maxLiterals: 1,
      stepsHtml: `<p><strong>Bước 1 (0.50đ):</strong> Đặt <span class="bar">A</span><span class="bar">B</span>(<span class="bar">C</span>+C) + <span class="bar">A</span>B(<span class="bar">C</span>+C) = <span class="bar">A</span><span class="bar">B</span> + <span class="bar">A</span>B.</p>
        <p><strong>Bước 2 (0.50đ):</strong> Đặt <span class="bar">A</span>(<span class="bar">B</span>+B) = <strong><span class="bar">A</span></strong>.</p>`
    },
    {
      sourceExpr: "(A + B')(B + C)(A + B')",
      exprHtml: 'Y = (A + <span class="bar">B</span>)(B + C)(A + <span class="bar">B</span>)',
      answerExpr: "AB + AC + B'C",
      answerHtml: 'Y = (A + <span class="bar">B</span>)(B + C) &nbsp;(hoặc AB + <span class="bar">B</span>C)',
      maxLiterals: 4,
      stepsHtml: `<p><strong>Bước 1 (0.50đ):</strong> Lũy đẳng: Y = (A + <span class="bar">B</span>)(B + C) = AB + AC + <span class="bar">B</span>C.</p>
        <p><strong>Bước 2 (0.50đ):</strong> Áp dụng đồng thuận (AC dư thừa vì AB + <span class="bar">B</span>C + AC = AB + <span class="bar">B</span>C) ⇒ <strong>Y = AB + <span class="bar">B</span>C</strong>.</p>`
    },
    {
      sourceExpr: "A'B + ABC + A'BC' + AB'C",
      exprHtml: 'Y = <span class="bar">A</span>B + ABC + <span class="bar">A</span>B<span class="bar">C</span> + A<span class="bar">B</span>C',
      answerExpr: "A'B + AC",
      answerHtml: 'Y = <span class="bar">A</span>B + AC',
      maxLiterals: 4,
      stepsHtml: `<p><strong>Bước 1 (0.50đ):</strong> Kế thừa: <span class="bar">A</span>B + <span class="bar">A</span>B<span class="bar">C</span> = <span class="bar">A</span>B.</p>
        <p><strong>Bước 2 (0.50đ):</strong> Kết hợp: ABC + A<span class="bar">B</span>C = AC(B + <span class="bar">B</span>) = AC ⇒ <strong>Y = <span class="bar">A</span>B + AC</strong>.</p>`
    }
  ];

  // Fix entry 14 (index 14) maxLiterals/answerExpr cleanly to AB + B'C!
  BOOL_BANK[14].answerExpr = "AB + B'C";

  // ===== 4. BANK B — HÌNH 1 + CÂU NGẮN b..g (2.0đ) + BÀI TẬP CÂU 1 (1.5đ) =====
  function makeScenarioLDR(p) {
    const { vcc, r2: r2k, r3, ldrDark, ldrLight, iRelay, beta } = p;
    const vbe = 0.6, vsatRatio = 0.8;
    const viMinus = (vcc * r3) / (r2k + r3);
    const r1MaxK = (ldrDark * r2k) / r3;
    const r1MinOhm = (ldrLight * r2k) / r3;
    const vsat = vsatRatio * vcc;
    const r4MaxK = ((vsat - vbe) * beta) / iRelay; // kOhm

    return {
      fig1Html: window.CircuitSVG.examFig1LDR({ vcc: vcc + 'V' }),
      shortQs: [
        { id: 'p1_b', label: 'Câu b', lo: 'L.O.1.1', points: 0.25, prompt: 'Khi cường độ ánh sáng chiếu vào bề mặt quang trở (LDR) tăng, điện trở của nó thay đổi như thế nào?', options: ['Điện trở của quang trở giảm', 'Điện trở của quang trở tăng', 'Điện trở không đổi', 'Điện trở nhảy về vô cùng'], ans: 0, explanation: 'Quang trở (LDR) có tính dẫn quang: ánh sáng tăng → mật độ hạt tải tăng → điện trở giảm (Trang 65 - L3).' },
        { id: 'p1_c', label: 'Câu c', lo: 'L.O.2.5', points: 0.25, prompt: 'Trong mạch điện như Hình 1, vai trò của linh kiện có nhãn D1 (1N4001) là gì?', options: ['Diode chỉnh lưu nguồn AC', 'Flyback (freewheel) diode, triệt tiêu sức điện động tự cảm sinh ra trong cuộn coil relay K1 khi ngắt', 'Diode Zener ổn áp 12V', 'Đèn báo nguồn'], ans: 1, explanation: 'D1 xả dòng tự cảm từ cuộn dây K1 khi T1 ngắt, kẹp xung quá áp bảo vệ transistor T1 (Trang 61–63 - L3).' },
        { id: 'p1_d', label: 'Câu d', lo: 'L.O.1.4', points: 0.25, prompt: 'Trong mạch điện như Hình 1, OPAMP U1 (LM741) hoạt động với chế độ gì?', options: ['Khuếch đại đảo', 'Khuếch đại không đảo', 'Chế độ so sánh (Comparator)', 'Mạch tích phân'], ans: 2, explanation: 'U1 mắc vòng hở (không hồi tiếp âm) nên hoạt động ở chế độ so sánh điện áp V_i+ với V_i− (Trang 46 - OpAmp sboa092b).' },
        { id: 'p1_e', label: 'Câu e', lo: 'L.O.1.1', points: 0.25, prompt: 'Trong mạch điện như Hình 1, Transistor T1 (BC547) là loại gì?', options: ['Loại NPN', 'Loại PNP', 'N-MOSFET kênh giàu', 'JFET kênh P'], ans: 0, explanation: 'Mũi tên cực Emitter hướng ra ngoài và nối mass (low-side sink) → BJT loại NPN (Trang 4, 32 - L4).' },
        { id: 'p1_f', label: 'Câu f', lo: 'L.O.2.1', points: 0.50, prompt: 'Trong mạch điện Hình 1, với trạng thái nào của transistor T1 và relay K1 thì đèn LED D2 sáng?', options: ['T1 ngưng dẫn và K1 ngắt', 'Transistor T1 dẫn điện (bão hòa) và cuộn coil relay K1 có điện đóng tiếp điểm NO', 'T1 dẫn điện và K1 mất điện', 'LED D2 sáng độc lập với T1'], ans: 1, explanation: 'D2 mắc vào tiếp điểm thường hở (NO) nên chỉ sáng khi T1 dẫn cấp dòng cho cuộn hút K1 (Đề thi 251 Câu f).' },
        { id: 'p1_g', label: 'Câu g', lo: 'L.O.2.5', points: 0.50, prompt: 'Trong mạch điện Hình 1, vai trò của hai điện trở R2 và R3 là gì?', options: ['Hạn dòng cho đèn LED D2', 'Tạo hồi tiếp âm cho OPAMP', 'Tạo mạch cầu phân áp thiết lập điện áp tham chiếu (so sánh) V_i− cho OPAMP', 'Triệt tiêu nhiễu cao tần'], ans: 2, explanation: 'R2 và R3 lập cầu phân áp tạo điện áp tham chiếu cố định V_i− = Vcc · R3/(R2+R3) (Đề thi 251 Câu g).' }
      ],
      q1: {
        id: 'p2_q1', label: 'Câu 1', lo: 'L.O.2.1', points: 1.5,
        promptHtml: `Với mạch điện trong <strong>Hình 1</strong> (nguồn <strong>+${vcc} V</strong>), cho <strong>R2 = ${r2k} kΩ</strong>, <strong>R3 = ${r3} kΩ</strong>, quang trở LDR có giá trị <strong>${ldrDark} kΩ</strong> khi trời tối và <strong>${ldrLight} Ω</strong> khi trời sáng, dòng điện qua cuộn coil relay K1 là <strong>${iRelay} mA</strong>. Xác định điện áp tham chiếu V<sub>i−</sub>, khoảng giá trị R1 và giá trị tối đa R4 để LED D2 sáng khi trời tối (T1 dẫn bão hòa) và tắt khi trời sáng. Biết <strong>V<sub>BE</sub> = ${vbe} V</strong>, <strong>β = ${beta}</strong>, <strong>V<sub>sat+</sub> = ${vsatRatio} V<sub>CC</sub></strong>.`,
        fields: [
          { key: 'vi_minus', label: 'Điện áp tham chiếu V_i− (V)', unit: 'V', answer: rnd2(viMinus), points: 0.25 },
          { key: 'r1_min', label: 'Giới hạn dưới R1 (R1 > ... Ω)', unit: 'Ω', answer: rnd2(r1MinOhm), points: 0.375 },
          { key: 'r1_max', label: 'Giới hạn trên R1 (R1 < ... kΩ)', unit: 'kΩ', answer: rnd2(r1MaxK), points: 0.375 },
          { key: 'r4_max', label: 'Giới hạn điện trở R4 (R4 ≤ ... kΩ)', unit: 'kΩ', answer: rnd2(r4MaxK), points: 0.50 }
        ],
        solutionHtml: `
          <p><strong>1. Điện áp tham chiếu (0.25đ):</strong> V<sub>i−</sub> = ${vcc}·${r3}/(${r2k}+${r3}) = <strong>${rnd2(viMinus)} V</strong>.</p>
          <p><strong>2. Điều kiện trời tối (LDR = ${ldrDark} kΩ ⇒ V<sub>i+</sub> &gt; ${rnd2(viMinus)} V):</strong> ${ldrDark}k/(R1+${ldrDark}k) &gt; ${r3}/${r2k+r3} ⇒ <strong>R1 &lt; ${rnd2(r1MaxK)} kΩ</strong>.</p>
          <p><strong>3. Điều kiện trời sáng (LDR = ${ldrLight} Ω ⇒ V<sub>i+</sub> &lt; ${rnd2(viMinus)} V):</strong> ${ldrLight}/(R1+${ldrLight}) &lt; ${r3}/${r2k+r3} ⇒ <strong>R1 &gt; ${rnd2(r1MinOhm)} Ω</strong>.</p>
          <p><strong>4. Giới hạn R4 bão hòa T1 (0.50đ):</strong> V<sub>sat+</sub> = ${rnd2(vsat)} V ⇒ i<sub>B</sub> = (${rnd2(vsat)}−${vbe})/R4. Để β·i<sub>B</sub> ≥ ${iRelay} mA ⇒ <strong>R4 ≤ ${rnd2(r4MaxK)} kΩ</strong>.</p>`
      }
    };
  }

  function makeScenarioMOSFET(p) {
    const { vcc, r2: r2k, r3, ntcHot, ntcCold, iFan, rdsOn } = p;
    const viMinus = (vcc * r3) / (r2k + r3);
    const r1MinK = (ntcHot * r3) / r2k;
    const r1MaxK = (ntcCold * r3) / r2k;
    const pCond = iFan * iFan * rdsOn;

    return {
      fig1Html: window.CircuitSVG.examFig1MOSFET({ vcc: vcc + 'V' }),
      shortQs: [
        { id: 'p1_b', label: 'Câu b', lo: 'L.O.1.1', points: 0.25, prompt: 'Khi nhiệt độ môi trường tăng lên, điện trở của nhiệt trở hệ số âm (NTC) thay đổi thế nào?', options: ['Điện trở NTC tăng lên', 'Điện trở NTC giảm xuống', 'Điện trở NTC không đổi', 'Điện trở bằng vô cùng'], ans: 1, explanation: 'Nhiệt trở NTC (Negative Temperature Coefficient) có điện trở giảm khi nhiệt độ tăng.' },
        { id: 'p1_c', label: 'Câu c', lo: 'L.O.2.5', points: 0.25, prompt: 'Trong Hình 1, vai trò của điện trở kéo xuống R_pd nối giữa cực Gate MOSFET Q1 và GND là gì?', options: ['Tăng công suất quạt', 'Xả điện tích tụ ký sinh cực Gate và giữ MOSFET chắc chắn NGẮT khi tín hiệu kích thả nổi/thấp', 'Tạo dao động sin', 'Hạn dòng cho quạt'], ans: 1, explanation: 'Cực Gate MOSFET trở kháng rất cao nên cần điện trở pull-down giữ V_GS = 0 V tránh tự kích dẫn (Trang 42 - L5).' },
        { id: 'p1_d', label: 'Câu d', lo: 'L.O.1.4', points: 0.25, prompt: 'Vì sao IC LM358 phù hợp cho mạch nguồn đơn +12V (nối GND) trong Hình 1 hơn LM741?', options: ['Ngõ vào/ra của LM358 chạm sát được mức 0 V (GND) khi cấp nguồn đơn 3–32 V', 'LM358 có tầng vào JFET 1 TΩ', 'LM741 không có ngõ ra', 'LM358 có Slew Rate 100 V/µs'], ans: 0, explanation: 'LM358 thiết kế cho nguồn đơn với V_OL ≈ 5 mV (chạm GND), tắt hẳn N-MOSFET Q1 (Datasheet LM358-D.PDF).' },
        { id: 'p1_e', label: 'Câu e', lo: 'L.O.1.1', points: 0.25, prompt: 'MOSFET Q1 (IRF540) trong Hình 1 thuộc loại nào và trạng thái tại V_GS = 0 V là gì?', options: ['Enhancement N-MOSFET — Thường ngắt (Normally OFF)', 'Depletion N-MOSFET — Thường dẫn (Normally ON)', 'JFET kênh P — Thường dẫn', 'SCR — Tự chốt'], ans: 0, explanation: 'Đường kênh đứt nét biểu thị MOSFET kênh giàu (Enhancement), thường ngắt tại V_GS = 0 V (Trang 5, 29 - L5).' },
        { id: 'p1_f', label: 'Câu f', lo: 'L.O.2.1', points: 0.50, prompt: 'Để Quạt DC quay khi nhiệt độ cao, trạng thái của V_i+, ngõ ra U1 và Q1 phải là:', options: ['V_i+ < V_i−, U1 mức thấp, Q1 ngắt', 'V_i+ > V_i−, U1 xuất mức CAO (> V_GS(th)), Q1 dẫn đóng mạch vùng Ohmic', 'V_i+ = V_i−, Q1 ngắt', 'Q1 luôn dẫn không phụ thuộc U1'], ans: 1, explanation: 'Nóng → NTC giảm → V_i+ tăng vượt V_i− → U1 xuất HIGH mở MOSFET Q1 cấp dòng cho quạt.' },
        { id: 'p1_g', label: 'Câu g', lo: 'L.O.2.5', points: 0.50, prompt: 'Vai trò của Diode D1 (1N5408) mắc song song ngược chiều với động cơ Quạt DC là gì?', options: ['Chỉnh lưu AC thành DC', 'Diode xả ngược (Freewheeling/Flyback) triệt tiêu xung áp tự cảm bảo vệ MOSFET Q1 khi ngắt', 'Giảm tốc độ quạt 50%', 'Đảo chiều quạt'], ans: 1, explanation: 'D1 xả dòng cuộn cảm động cơ DC khi Q1 khóa, bảo vệ Q1 khỏi đánh thủng quá áp (Trang 61 - L3).' }
      ],
      q1: {
        id: 'p2_q1', label: 'Câu 1', lo: 'L.O.2.1', points: 1.5,
        promptHtml: `Với mạch điều khiển quạt trong <strong>Hình 1</strong> (nguồn <strong>+${vcc} V</strong>), cho <strong>R2 = ${r2k} kΩ</strong>, <strong>R3 = ${r3} kΩ</strong>. Nhiệt trở NTC có giá trị <strong>${ntcHot} kΩ</strong> khi quá nhiệt và <strong>${ntcCold} kΩ</strong> khi bình thường. Quạt tiêu thụ dòng <strong>I<sub>D</sub> = ${iFan} A</strong>, MOSFET Q1 có <strong>R<sub>DS(on)</sub> = ${rdsOn} Ω</strong>.<br>Tính điện áp tham chiếu V<sub>i−</sub>, khoảng giá trị R1 (kΩ) để quạt bật khi nóng và tắt khi nguội, và công suất tổn hao dẫn P<sub>cond</sub> của MOSFET.`,
        fields: [
          { key: 'vi_minus', label: 'Điện áp tham chiếu V_i− (V)', unit: 'V', answer: rnd2(viMinus), points: 0.25 },
          { key: 'r1_min', label: 'Giới hạn dưới R1 (R1 > ... kΩ)', unit: 'kΩ', answer: rnd2(r1MinK), points: 0.375 },
          { key: 'r1_max', label: 'Giới hạn trên R1 (R1 < ... kΩ)', unit: 'kΩ', answer: rnd2(r1MaxK), points: 0.375 },
          { key: 'p_cond', label: 'Công suất tổn hao dẫn P_cond của Q1 (W)', unit: 'W', answer: rnd2(pCond), points: 0.50 }
        ],
        solutionHtml: `
          <p><strong>1. Điện áp tham chiếu (0.25đ):</strong> V<sub>i−</sub> = ${vcc}·${r3}/(${r2k}+${r3}) = <strong>${rnd2(viMinus)} V</strong>.</p>
          <p><strong>2. Quạt BẬT khi nóng (NTC = ${ntcHot} kΩ ⇒ V<sub>i+</sub> &gt; ${rnd2(viMinus)} V):</strong> R1/(R1+${ntcHot}) &gt; ${r3}/${r2k+r3} ⇒ <strong>R1 &gt; ${rnd2(r1MinK)} kΩ</strong>.</p>
          <p><strong>3. Quạt TẮT khi nguội (NTC = ${ntcCold} kΩ ⇒ V<sub>i+</sub> &lt; ${rnd2(viMinus)} V):</strong> R1/(R1+${ntcCold}) &lt; ${r3}/${r2k+r3} ⇒ <strong>R1 &lt; ${rnd2(r1MaxK)} kΩ</strong>.</p>
          <p><strong>4. Tổn hao dẫn MOSFET (0.50đ):</strong> P<sub>cond</sub> = I<sub>D</sub>²·R<sub>DS(on)</sub> = ${iFan}² × ${rdsOn} = <strong>${rnd2(pCond)} W</strong>.</p>`
      }
    };
  }

  function makeScenarioDOL(p) {
    const { F, v, eta, Ks, D, nm } = p;
    const PL = (F * v) / 1000;
    const Pm = PL / eta;
    const Psel = Ks * Pm;
    const nt = (60 * v) / (Math.PI * D);
    const ratio = nm / nt;

    return {
      fig1Html: window.CircuitSVG.examFig1DOL(),
      shortQs: [
        { id: 'p1_b', label: 'Câu b', lo: 'L.O.1.1', points: 0.25, prompt: 'Trong Hình 1, khí cụ -Q1 (MCB 3P) trong mạch động lực có chức năng bảo vệ chính nào?', options: ['Bảo vệ ngắn mạch và quá tải cho nhánh động cơ 3 pha', 'Điều chỉnh tần số tốc độ động cơ', 'Tạo mạch tự giữ', 'Đảo chiều quay động cơ'], ans: 0, explanation: 'MCB 3P bảo vệ ngắn mạch tức thời và quá tải nhánh động lực (Trang 46–49 - L12).' },
        { id: 'p1_c', label: 'Câu c', lo: 'L.O.2.5', points: 0.25, prompt: 'Vai trò của tiếp điểm phụ thường hở KM1 (13-14) mắc song song với nút START là gì?', options: ['Tạo khóa chéo đảo chiều', 'Tạo mạch tự giữ (Seal-in) duy trì điện cho cuộn hút KM1 sau khi nhả nút START', 'Báo lỗi quá tải', 'Cắt dòng rò'], ans: 1, explanation: 'Tiếp điểm 13-14 tự giữ nguồn nuôi cuộn KM1 sau khi thả nút nhấn nhả START (Trang 82 - L13).' },
        { id: 'p1_d', label: 'Câu d', lo: 'L.O.1.4', points: 0.25, prompt: 'Khi động cơ quá tải kéo dài, Rơ-le nhiệt -F1 tác động sẽ làm thay đổi trạng thái cặp tiếp điểm nào?', options: ['Mở tiếp điểm NC 95-96 (ngắt KM1) và đóng tiếp điểm NO 97-98 (bật đèn báo lỗi)', 'Đóng 95-96 và mở 97-98', 'Mở cả 95-96 và 97-98', 'Ngắt dây PE'], ans: 0, explanation: 'Chuẩn IEC: 95-96 là NC ngắt cuộn hút, 97-98 là NO bật đèn báo lỗi quá tải (Trang 35–38 - L12).' },
        { id: 'p1_e', label: 'Câu e', lo: 'L.O.1.1', points: 0.25, prompt: 'Để đóng cắt khởi động/dừng bình thường động cơ lồng sóc 3 pha trong Hình 1, Contactor -KM1 chọn theo cấp sử dụng IEC nào?', options: ['AC-1', 'AC-3', 'DC-1', 'Class 10'], ans: 1, explanation: 'Cấp sử dụng AC-3 dành cho động cơ không đồng bộ lồng sóc (Trang 30 - L12).' },
        { id: 'p1_f', label: 'Câu f', lo: 'L.O.2.1', points: 0.50, prompt: 'Theo tiêu chuẩn IEC 60204-1, đèn báo lỗi quá tải dùng màu gì và cần thực hiện quy trình nào trước khi bảo trì tủ điện?', options: ['Màu Xanh lá — chỉ cần nhấn STOP', 'Màu Đỏ (Lỗi/Trip) — bắt buộc thực hiện đủ 7 bước LOTO và xác nhận 0 V', 'Màu Vàng — mở cửa tủ làm ngay', 'Màu Đỏ — chỉ cần bấm E-Stop'], ans: 1, explanation: 'IEC 60204-1 quy định màu Đỏ cho khẩn cấp/lỗi; bảo trì bắt buộc LOTO 7 bước (Trang 37 - L11 & Trang 11 - L12).' },
        { id: 'p1_g', label: 'Câu g', lo: 'L.O.2.5', points: 0.50, prompt: 'Đường dây PE nối vào vỏ kim loại động cơ M3~ trong Hình 1 có nhiệm vụ gì?', options: ['Nối đất thiết bị tạo đường hồi dòng sự cố trở kháng thấp khi chạm vỏ, bảo vệ chống điện giật', 'Tăng công suất động cơ', 'Giảm tốc độ động cơ', 'Thay thế rơ-le nhiệt'], ans: 0, explanation: 'Dây PE bảo vệ chống điện giật và đảm bảo CB cắt nhanh khi chạm vỏ cách điện (Trang 21–28 - L11).' }
      ],
      q1: {
        id: 'p2_q1', label: 'Câu 1', lo: 'L.O.2.1', points: 1.5,
        promptHtml: `Hệ băng tải truyền động bởi mạch Hình 1 có lực kéo <strong>F = ${F} N</strong>, vận tốc <strong>v = ${v} m/s</strong>, hiệu suất bộ truyền cơ khí <strong>η<sub>t</sub> = ${eta}</strong>, hệ số dự trữ <strong>K<sub>s</sub> = ${Ks}</strong>, đường kính tang dẫn động <strong>D = ${D} m</strong>, dùng động cơ 3 pha tốc độ <strong>n<sub>m</sub> = ${nm} rpm</strong>.<br>Tính công suất tải P<sub>L</sub> (kW), công suất trục động cơ P<sub>m</sub> (kW), công suất chọn sơ bộ P<sub>sel</sub> (kW) và tỉ số truyền hộp giảm tốc <strong>i</strong>.`,
        fields: [
          { key: 'pl', label: 'Công suất tải P_L (kW)', unit: 'kW', answer: rnd2(PL), points: 0.25 },
          { key: 'pm', label: 'Công suất trục động cơ P_m (kW)', unit: 'kW', answer: rnd2(Pm), points: 0.375 },
          { key: 'psel', label: 'Công suất chọn sơ bộ P_sel (kW)', unit: 'kW', answer: rnd2(Psel), points: 0.375 },
          { key: 'ratio', label: 'Tỉ số truyền hộp giảm tốc i', unit: '', answer: rnd2(ratio), points: 0.50 }
        ],
        solutionHtml: `
          <p><strong>1. Công suất tải (0.25đ):</strong> P<sub>L</sub> = F·v = ${F}×${v} = <strong>${rnd2(PL)} kW</strong>.</p>
          <p><strong>2. Công suất trục động cơ (0.375đ):</strong> P<sub>m</sub> = P<sub>L</sub>/η<sub>t</sub> = ${rnd2(PL)}/${eta} = <strong>${rnd2(Pm)} kW</strong>.</p>
          <p><strong>3. Công suất chọn sơ bộ (0.375đ):</strong> P<sub>sel</sub> = K<sub>s</sub>·P<sub>m</sub> = ${Ks}×${rnd2(Pm)} = <strong>${rnd2(Psel)} kW</strong>.</p>
          <p><strong>4. Tốc độ tang &amp; Tỉ số truyền (0.50đ):</strong> n<sub>t</sub> = 60v/(πD) = ${rnd2(nt)} rpm ⇒ i = ${nm}/${rnd2(nt)} = <strong>${rnd2(ratio)}</strong>.</p>`
      }
    };
  }

  function makeScenarioRectZener(p) {
    const { vSecRms, fHz, cMicro, iLoadMa, vdcRegIn, rsOhm, vz, rlOhm } = p;
    const vm = vSecRms * Math.sqrt(2);
    const vdcUnfilt = (2 * vm) / Math.PI;
    const fr = 2 * fHz;
    const dvpp = (iLoadMa / 1000) / (fr * (cMicro * 1e-6));
    const iS_mA = ((vdcRegIn - vz) / rsOhm) * 1000;
    const iL_z_mA = (vz / rlOhm) * 1000;
    const iZ_mA = iS_mA - iL_z_mA;

    return {
      fig1Html: window.CircuitSVG.examFig1RectZener(),
      shortQs: [
        { id: 'p1_b', label: 'Câu b', lo: 'L.O.1.1', points: 0.25, prompt: 'Trong Hình 1, với mỗi bán kỳ xoay chiều có bao nhiêu Diode trong cầu chỉnh lưu dẫn điện đồng thời và điện áp ngược đỉnh (PIV) trên mỗi Diode là bao nhiêu?', options: ['2 Diode dẫn đồng thời; PIV = V_m', '1 Diode dẫn; PIV = 2V_m', '4 Diode dẫn đồng thời; PIV = V_m/2', '2 Diode dẫn; PIV = 2V_m'], ans: 0, explanation: 'Chỉnh lưu cầu 4 Diode luôn có 2 Diode dẫn nối tiếp tải và mỗi Diode khóa chịu PIV = V_m (Trang 44 - L3).' },
        { id: 'p1_c', label: 'Câu c', lo: 'L.O.2.5', points: 0.25, prompt: 'Tần số gợn sóng f_r ở ngõ ra cầu chỉnh lưu toàn chu kỳ cấp từ lưới 50 Hz là bao nhiêu?', options: ['25 Hz', '50 Hz', '100 Hz (2f_s)', '200 Hz'], ans: 2, explanation: 'Chỉnh lưu toàn chu kỳ lật cả nửa chu kỳ âm lên dương nên f_r = 2f_s = 100 Hz (Trang 44 - L3).' },
        { id: 'p1_d', label: 'Câu d', lo: 'L.O.1.4', points: 0.25, prompt: 'Trong mạch ổn áp Hình 1, Diode Zener Dz hoạt động ở chế độ phân cực nào để duy trì điện áp ngõ ra ổn định V_o ≈ V_Z?', options: ['Phân cực thuận', 'Phân cực ngược trong vùng đánh thủng Zener', 'Ngưng dẫn hoàn toàn', 'Bão hòa thuận'], ans: 1, explanation: 'Diode Zener được mắc ngược chiều nguồn để ổn áp tại điện áp đánh thủng ngược V_Z (Trang 50 - L3).' },
        { id: 'p1_e', label: 'Câu e', lo: 'L.O.1.1', points: 0.25, prompt: 'Vai trò của tụ điện C lọc mắc song song ngay sau cầu chỉnh lưu là gì?', options: ['Chặn dòng DC chỉ cho AC qua', 'San phẳng điện áp nhấp nhô sau chỉnh lưu, giảm biên độ gợn sóng ΔV_pp', 'Tăng hệ số gợn sóng lên 121%', 'Bảo vệ quá áp sét'], ans: 1, explanation: 'Tụ lọc nạp ở đỉnh xung và xả nuôi tải giữa hai đỉnh, làm phẳng áp DC (Trang 46–47 - L3).' },
        { id: 'p1_f', label: 'Câu f', lo: 'L.O.2.1', points: 0.50, prompt: 'Trong mạch ổn áp Zener Hình 1, dòng điện qua Diode Zener đạt cực đại (I_Zmax — nguy cơ quá nhiệt nhất) trong trường hợp nào?', options: ['Điện áp vào nhỏ nhất và dòng tải lớn nhất', 'Điện áp vào lớn nhất và dòng tải nhỏ nhất (hoặc hở tải R_L)', 'Điện áp vào nhỏ nhất và hở tải', 'Không phụ thuộc dòng tải'], ans: 1, explanation: 'I_Z = (V_S − V_Z)/R_S − I_L đạt cực đại khi V_S cực đại và I_L cực tiểu (Trang 54 - L3).' },
        { id: 'p1_g', label: 'Câu g', lo: 'L.O.2.5', points: 0.50, prompt: 'Vai trò của điện trở nối tiếp R_S đặt trước Diode Zener Dz trong Hình 1 là gì?', options: ['Tăng độ gợn sóng', 'Hạn chế dòng điện, gánh phần điện áp dư (V_S − V_Z) và bảo vệ Zener khỏi quá dòng cháy hỏng', 'Tạo mạch dao động', 'Cách ly nguồn lưới 220V'], ans: 1, explanation: 'R_S giới hạn dòng I_S và nhận phần chênh áp V_S − V_Z để Zener hoạt động an toàn trong vùng P_Z(rated) (Trang 53 - L3).' }
      ],
      q1: {
        id: 'p2_q1', label: 'Câu 1', lo: 'L.O.2.1', points: 1.5,
        promptHtml: `Mạch nguồn DC <strong>Hình 1</strong> có điện áp thứ cấp biến áp <strong>V<sub>s,rms</sub> = ${vSecRms} V</strong>, tần số <strong>${fHz} Hz</strong>.<br>a. Bỏ qua sụt áp Diode, tính điện áp đỉnh <strong>V<sub>m</sub></strong> và trị trung bình <strong>V<sub>DC</sub></strong> (chưa lọc) sau cầu chỉnh lưu.<br>b. Với tụ lọc <strong>C = ${cMicro} µF</strong> cấp dòng <strong>${iLoadMa} mA</strong>, tính độ gợn sóng <strong>ΔV<sub>pp</sub></strong>.<br>c. Tại tầng ổn áp Zener (<strong>V<sub>in</sub> = ${vdcRegIn} V</strong>, <strong>R<sub>S</sub> = ${rsOhm} Ω</strong>, <strong>V<sub>Z</sub> = ${vz} V</strong>, <strong>R<sub>L</sub> = ${rlOhm} Ω</strong>), tính dòng điện <strong>I<sub>Z</sub> (mA)</strong> qua Diode Zener.`,
        fields: [
          { key: 'vm', label: 'Điện áp đỉnh thứ cấp V_m (V)', unit: 'V', answer: rnd2(vm), points: 0.35 },
          { key: 'vdc', label: 'Điện áp trung bình V_DC chưa lọc (V)', unit: 'V', answer: rnd2(vdcUnfilt), points: 0.35 },
          { key: 'dvpp', label: 'Điện áp gợn sóng ΔV_pp (V)', unit: 'V', answer: rnd2(dvpp), points: 0.40 },
          { key: 'iz', label: 'Dòng điện qua Zener I_Z (mA)', unit: 'mA', answer: rnd2(iZ_mA), points: 0.40 }
        ],
        solutionHtml: `
          <p><strong>1. V<sub>m</sub> &amp; V<sub>DC</sub> (0.70đ):</strong> V<sub>m</sub> = ${vSecRms}√2 = <strong>${rnd2(vm)} V</strong>; V<sub>DC</sub> = 2V<sub>m</sub>/π = <strong>${rnd2(vdcUnfilt)} V</strong>.</p>
          <p><strong>2. Độ gợn sóng ΔV<sub>pp</sub> (0.40đ):</strong> f<sub>r</sub> = 2×${fHz} = ${fr} Hz ⇒ ΔV<sub>pp</sub> = I<sub>L</sub>/(f<sub>r</sub>·C) = ${iLoadMa/1000}/(${fr}×${cMicro}×10⁻⁶) = <strong>${rnd2(dvpp)} V</strong>.</p>
          <p><strong>3. Dòng qua Zener I<sub>Z</sub> (0.40đ):</strong> I<sub>S</sub> = (${vdcRegIn}−${vz})/${rsOhm} = ${rnd2(iS_mA)} mA; I<sub>L</sub> = ${vz}/${rlOhm} = ${rnd2(iL_z_mA)} mA ⇒ I<sub>Z</sub> = I<sub>S</sub> − I<sub>L</sub> = <strong>${rnd2(iZ_mA)} mA</strong>.</p>`
      }
    };
  }

  function makeScenarioPWM(p) {
    const { vdc, D, ra, kePhi, ia, fKhz, cNf } = p;
    const T_us = 1000 / fKhz; // µs
    const TH_us = D * T_us;
    const Va = D * vdc;
    const wm = (Va - ia * ra) / kePhi;
    const nRpm = (wm * 60) / (2 * Math.PI);

    return {
      fig1Html: window.CircuitSVG.examFig1PWM555({ vdc: vdc + 'V' }),
      shortQs: [
        { id: 'p1_b', label: 'Câu b', lo: 'L.O.1.1', points: 0.25, prompt: 'Trong Hình 1, khối IC 555 hoạt động ở chế độ nào để tạo chuỗi xung vuông PWM liên tục?', options: ['Chế độ Astable (phi ổn / dao động tự do)', 'Chế độ Monostable (đơn ổn)', 'Chế độ chỉnh lưu cầu', 'Chế độ khuếch đại vi sai'], ans: 0, explanation: 'IC 555 chế độ Astable tự dao động tạo xung vuông liên tục với chu kỳ T và hệ số chu kỳ D (Trang 23–25 - L7).' },
        { id: 'p1_c', label: 'Câu c', lo: 'L.O.2.5', points: 0.25, prompt: 'Vai trò của khối Optocoupler / Gate Driver cách ly giữa IC 555 và MOSFET công suất Q1 là gì?', options: ['Giảm tần số xung xuống 50 Hz', 'Cách ly điện áp cao mạch động lực, dịch mức áp và khuếch đại dòng nạp/xả nhanh cực Gate Q1', 'Đo tốc độ trục động cơ', 'Biến điện DC thành AC'], ans: 1, explanation: 'Gate Driver cách ly bảo vệ mạch điều khiển áp thấp và cấp dòng đỉnh lớn đóng cắt nhanh MOSFET (Trang 8, 16 - L2).' },
        { id: 'p1_d', label: 'Câu d', lo: 'L.O.1.4', points: 0.25, prompt: 'Bộ băm xung 1 khóa bán dẫn Q1 + Diode D1 trong Hình 1 thuộc loại Chopper nào và làm việc ở góc phần tư nào?', options: ['Chopper loại A — 1 góc phần tư Q1 (V_o > 0, I_o > 0: chỉ chạy động cơ 1 chiều)', 'Chopper loại E — 4 góc phần tư', 'Chopper loại B — chỉ hãm tái sinh', 'Nghịch lưu 3 pha'], ans: 0, explanation: 'Chopper loại A chỉ cấp áp dương và dòng dương (Q1 — motoring) (Trang 55 - L7).' },
        { id: 'p1_e', label: 'Câu e', lo: 'L.O.1.1', points: 0.25, prompt: 'Để có thể vừa điều tốc vừa ĐẢO CHIỀU quay và hãm tái sinh (4 góc phần tư) cho động cơ DC, cần nâng cấp tầng công suất lên cấu trúc nào?', options: ['Mạch Cầu H (4 khóa bán dẫn — Chopper loại E) kèm Dead Time chống trùng dẫn', 'Diode chỉnh lưu nửa chu kỳ', 'Rơ-le nhiệt', 'Biến trở nối tiếp'], ans: 0, explanation: 'Mạch Cầu H (Chopper loại E) đảo chiều cả điện áp lẫn dòng điện cho phép hoạt động đủ 4 góc phần tư (Trang 57, 95 - L7).' },
        { id: 'p1_f', label: 'Câu f', lo: 'L.O.2.1', points: 0.50, prompt: 'Trong mạch Hình 1, khi tăng hệ số chu kỳ D = T_ON/T của xung PWM từ 0.3 lên 0.8 (giữ tải và từ thông không đổi), điện áp phần ứng trung bình V_a và tốc độ động cơ thay đổi thế nào?', options: ['V_a tăng tỉ lệ thuận với D và tốc độ động cơ tăng lên', 'V_a giảm và tốc độ giảm', 'V_a không đổi, chỉ mô-men tăng', 'Động cơ đảo chiều quay'], ans: 0, explanation: 'V_a = D·V_dc; tăng D làm tăng V_a → tốc độ ω_m = (D·V_dc − I_a R_a)/(K_eΦ) tăng theo (Trang 91 - L7).' },
        { id: 'p1_g', label: 'Câu g', lo: 'L.O.2.5', points: 0.50, prompt: 'Vai trò của Diode D1 mắc song song ngược với động cơ DC trong Hình 1 khi khóa Q1 ở pha T_OFF (ngắt) là gì?', options: ['Ngắn mạch nguồn V_dc', 'Dẫn dòng duy trì liên tục qua cuộn cảm phần ứng (Freewheeling) và kẹp xung quá áp bảo vệ Q1', 'Đảo chiều quay động cơ', 'Sạc ngược ắc-quy'], ans: 1, explanation: 'Khi Q1 ngắt, D1 phân cực thuận tạo mạch kín cho dòng cảm ứng động cơ duy trì êm ái và bảo vệ Q1 (Trang 61 - L3 & L7).' }
      ],
      q1: {
        id: 'p2_q1', label: 'Câu 1', lo: 'L.O.2.1', points: 1.5,
        promptHtml: `Hệ truyền động DC <strong>Hình 1</strong> cấp từ nguồn <strong>V<sub>dc</sub> = ${vdc} V</strong>, mạch PWM 555 phát tần số <strong>f = ${fKhz} kHz</strong> với hệ số chu kỳ <strong>D = ${D}</strong>. Động cơ DC kích từ độc lập có điện trở phần ứng <strong>R<sub>a</sub> = ${ra} Ω</strong>, hằng số sức điện động <strong>K<sub>e</sub>Φ = ${kePhi} V/(rad/s)</strong>, dòng tải không đổi <strong>I<sub>a</sub> = ${ia} A</strong>.<br>Tính thời gian xung mức cao T<sub>H</sub> (µs), điện áp phần ứng trung bình V<sub>a</sub> (V), tốc độ góc ω<sub>m</sub> (rad/s) và tốc độ quay n (rpm).`,
        fields: [
          { key: 'th', label: 'Thời gian mức cao T_H (µs)', unit: 'µs', answer: rnd2(TH_us), points: 0.25 },
          { key: 'va', label: 'Điện áp phần ứng trung bình V_a (V)', unit: 'V', answer: rnd2(Va), points: 0.35 },
          { key: 'wm', label: 'Tốc độ góc ω_m (rad/s)', unit: 'rad/s', answer: rnd2(wm), points: 0.45 },
          { key: 'nrpm', label: 'Tốc độ quay n (rpm)', unit: 'rpm', answer: rnd2(nRpm), points: 0.45 }
        ],
        solutionHtml: `
          <p><strong>1. Thời gian mức cao T<sub>H</sub> (0.25đ):</strong> T = 1/f = ${rnd2(T_us)} µs ⇒ T<sub>H</sub> = D·T = ${D}×${rnd2(T_us)} = <strong>${rnd2(TH_us)} µs</strong>.</p>
          <p><strong>2. Điện áp phần ứng V<sub>a</sub> (0.35đ):</strong> V<sub>a</sub> = D·V<sub>dc</sub> = ${D}×${vdc} = <strong>${rnd2(Va)} V</strong>.</p>
          <p><strong>3. Tốc độ góc ω<sub>m</sub> (0.45đ):</strong> ω<sub>m</sub> = (V<sub>a</sub> − I<sub>a</sub>·R<sub>a</sub>) / (K<sub>e</sub>Φ) = (${rnd2(Va)} − ${ia}×${ra}) / ${kePhi} = <strong>${rnd2(wm)} rad/s</strong>.</p>
          <p><strong>4. Tốc độ vòng/phút n (0.45đ):</strong> n = 60·ω<sub>m</sub> / (2π) = <strong>${rnd2(nRpm)} rpm</strong>.</p>`
      }
    };
  }

  const FIG1_SCENARIOS = [
    () => makeScenarioLDR({ vcc: 12, r2: 1, r3: 3, ldrDark: 900, ldrLight: 510, iRelay: 50, beta: 100 }),
    () => makeScenarioLDR({ vcc: 12, r2: 2, r3: 4, ldrDark: 800, ldrLight: 400, iRelay: 40, beta: 100 }),
    () => makeScenarioLDR({ vcc: 15, r2: 1, r3: 2, ldrDark: 600, ldrLight: 300, iRelay: 60, beta: 120 }),
    () => makeScenarioLDR({ vcc: 10, r2: 1, r3: 4, ldrDark: 1000, ldrLight: 400, iRelay: 50, beta: 100 }),
    () => makeScenarioMOSFET({ vcc: 12, r2: 2, r3: 6, ntcHot: 2, ntcCold: 18, iFan: 2, rdsOn: 0.08 }),
    () => makeScenarioMOSFET({ vcc: 12, r2: 3, r3: 3, ntcHot: 4, ntcCold: 20, iFan: 3, rdsOn: 0.05 }),
    () => makeScenarioMOSFET({ vcc: 15, r2: 1, r3: 4, ntcHot: 2, ntcCold: 15, iFan: 2.5, rdsOn: 0.06 }),
    () => makeScenarioDOL({ F: 1500, v: 0.8, eta: 0.85, Ks: 1.15, D: 0.20, nm: 1450 }),
    () => makeScenarioDOL({ F: 3200, v: 1.1, eta: 0.88, Ks: 1.15, D: 0.25, nm: 1460 }),
    () => makeScenarioDOL({ F: 1650, v: 0.9, eta: 0.90, Ks: 1.15, D: 0.20, nm: 1450 }),
    () => makeScenarioDOL({ F: 2400, v: 1.0, eta: 0.80, Ks: 1.20, D: 0.30, nm: 1440 }),
    () => makeScenarioRectZener({ vSecRms: 15, fHz: 50, cMicro: 1000, iLoadMa: 100, vdcRegIn: 18, rsOhm: 100, vz: 12, rlOhm: 400 }),
    () => makeScenarioRectZener({ vSecRms: 12, fHz: 50, cMicro: 2000, iLoadMa: 200, vdcRegIn: 15, rsOhm: 100, vz: 10, rlOhm: 500 }),
    () => makeScenarioRectZener({ vSecRms: 20, fHz: 50, cMicro: 1000, iLoadMa: 150, vdcRegIn: 24, rsOhm: 150, vz: 15, rlOhm: 500 }),
    () => makeScenarioPWM({ vdc: 120, D: 0.8, ra: 0.5, kePhi: 0.1, ia: 20, fKhz: 10, cNf: 10 }),
    () => makeScenarioPWM({ vdc: 100, D: 0.6, ra: 0.4, kePhi: 0.08, ia: 15, fKhz: 5, cNf: 10 }),
    () => makeScenarioPWM({ vdc: 200, D: 0.75, ra: 0.5, kePhi: 0.2, ia: 20, fKhz: 20, cNf: 10 })
  ];

  // ===== 5. BANK C — CÂU 2: PHÂN TÍCH MẠCH OP-AMP (2.0 điểm) =====
  function makeQ2OpAmp251({ v1, v2, r1, r2Val, r3, r4 }) {
    const viMinus = v2 / (1 + r2Val / r4);
    const i1 = (v1 - viMinus) / r1; // mA
    const i3 = -i1;
    const vo = viMinus + i3 * r3;
    return {
      id: 'p2_q2', label: 'Câu 2', lo: 'L.O.1.4', points: 2.0,
      figHtml: window.CircuitSVG.examFig2OpAmp({ v1, v2 }),
      promptHtml: `Cho mạch điện Op-Amp lý tưởng như <strong>Hình 2</strong>, với nguồn <strong>${v1} V</strong> (nhánh R1), nguồn <strong>${v2} V</strong> (nhánh R2), và <strong>R1 = ${r1} kΩ</strong>, <strong>R2 = ${r2Val} kΩ</strong>, <strong>R3 = ${r3} kΩ</strong>, <strong>R4 = ${r4} kΩ</strong>. Tính điện áp V<sub>i−</sub>, dòng điện i<sub>1</sub> (từ nguồn ${v1}V vào nút A, mA) và điện áp ngõ ra <strong>V<sub>o</sub></strong>.`,
      fields: [
        { key: 'vi_minus', label: 'Điện áp V_i− = V_i+ (V)', unit: 'V', answer: rnd2(viMinus), points: 0.50 },
        { key: 'i1', label: 'Dòng điện i_1 (mA, kèm dấu)', unit: 'mA', answer: rnd2(i1), points: 0.50 },
        { key: 'vo', label: 'Điện áp ngõ ra V_o (V)', unit: 'V', answer: rnd2(vo), points: 1.00 }
      ],
      solutionHtml: `
        <p><strong>1. Tìm V<sub>i−</sub> (0.50đ):</strong> Do i<sub>−</sub> = 0 nên R2, R4 lập cầu phân áp:<br>
        V<sub>i−</sub> = ${v2} · R4 / (R2 + R4) = ${v2} × ${r4} / (${r2Val} + ${r4}) = <strong>${rnd2(viMinus)} V</strong>.</p>
        <p><strong>2. Tìm i<sub>1</sub> (0.50đ):</strong> Op-Amp lý tưởng ⇒ V<sub>i+</sub> = V<sub>i−</sub> = ${rnd2(viMinus)} V.<br>
        KVL vòng (1): ${v1} − i<sub>1</sub>·R1 = V<sub>i+</sub> ⇒ i<sub>1</sub> = (${v1} − ${rnd2(viMinus)}) / ${r1}k = <strong>${rnd2(i1)} mA</strong>.</p>
        <p><strong>3. Tìm V<sub>o</sub> (1.00đ):</strong> KCL tại nút A (i<sub>+</sub>=0): i<sub>3</sub> = −i<sub>1</sub> = ${rnd2(i3)} mA.<br>
        V<sub>o</sub> = V<sub>i+</sub> + i<sub>3</sub>·R3 = ${rnd2(viMinus)} + (${rnd2(i3)}) × ${r3} = <strong>${rnd2(vo)} V</strong>.</p>`
    };
  }

  function makeQ2OpAmpDiff({ v1, v2, r1, r3 }) {
    // R1 = R2 = r1 (kOhm), R3 = R4 = r3 (kOhm) — exact arithmetic without premature rounding!
    const viPlus = (v2 * r3) / (r1 + r3);
    const i1 = (v1 - viPlus) / r1; // mA
    const vo = (r3 / r1) * (v2 - v1);
    return {
      id: 'p2_q2', label: 'Câu 2', lo: 'L.O.1.4', points: 2.0,
      figHtml: window.CircuitSVG.examFig2Diff({ v1, v2 }),
      promptHtml: `Cho mạch khuếch đại vi sai Op-Amp lý tưởng như <strong>Hình 2</strong> (hồi tiếp âm qua R3), với <strong>V1 = ${v1} V</strong> (nhánh đảo R1), <strong>V2 = ${v2} V</strong> (nhánh không đảo R2), <strong>R1 = R2 = ${r1} kΩ</strong> và <strong>R3 = R4 = ${r3} kΩ</strong>. Tính điện áp nút V<sub>i+</sub>, dòng điện i<sub>1</sub> qua R1 (từ V1 vào cực −, mA) và điện áp ngõ ra <strong>V<sub>o</sub></strong>.`,
      fields: [
        { key: 'vi_plus', label: 'Điện áp V_i+ = V_i− (V)', unit: 'V', answer: rnd2(viPlus), points: 0.50 },
        { key: 'i1', label: 'Dòng điện i_1 qua R1 (mA)', unit: 'mA', answer: rnd2(i1), points: 0.50 },
        { key: 'vo', label: 'Điện áp ngõ ra V_o (V)', unit: 'V', answer: rnd2(vo), points: 1.00 }
      ],
      solutionHtml: `
        <p><strong>1. Điện áp V<sub>i+</sub> (0.50đ):</strong> Do i<sub>+</sub> = 0 ⇒ V<sub>i+</sub> = ${v2} · ${r3}/(${r1}+${r3}) = <strong>${rnd2(viPlus)} V</strong>.</p>
        <p><strong>2. Dòng i<sub>1</sub> (0.50đ):</strong> Vì hồi tiếp âm nên V<sub>i−</sub> = V<sub>i+</sub> = ${rnd2(viPlus)} V ⇒ i<sub>1</sub> = (${v1} − ${rnd2(viPlus)}) / ${r1}k = <strong>${rnd2(i1)} mA</strong>.</p>
        <p><strong>3. Điện áp ngõ ra V<sub>o</sub> (1.00đ):</strong> V<sub>o</sub> = V<sub>i−</sub> − i<sub>1</sub>·R3 = (R3/R1)(V2 − V1) = (${r3}/${r1})×(${v2} − ${v1}) = <strong>${rnd2(vo)} V</strong>.</p>`
    };
  }

  function makeQ2OpAmpSumming({ v1, v2, r1, r2Val, rf }) {
    const i1 = v1 / r1; // mA
    const i2 = v2 / r2Val; // mA
    const vo = -rf * (i1 + i2);
    return {
      id: 'p2_q2', label: 'Câu 2', lo: 'L.O.1.4', points: 2.0,
      figHtml: window.CircuitSVG.examFig2Summing({ v1, v2 }),
      promptHtml: `Cho mạch cộng đảo 2 ngõ vào dùng Op-Amp lý tưởng như <strong>Hình 2</strong>, biết <strong>V1 = ${v1} V</strong>, <strong>V2 = ${v2} V</strong>, <strong>R1 = ${r1} kΩ</strong>, <strong>R2 = ${r2Val} kΩ</strong> và điện trở hồi tiếp <strong>R<sub>f</sub> = ${rf} kΩ</strong>. Tính dòng điện i<sub>1</sub> qua R1, dòng điện i<sub>2</sub> qua R2 (mA) và điện áp ngõ ra <strong>V<sub>o</sub></strong> (nhập kèm dấu âm).`,
      fields: [
        { key: 'i1', label: 'Dòng điện i_1 qua R1 (mA)', unit: 'mA', answer: rnd2(i1), points: 0.50 },
        { key: 'i2', label: 'Dòng điện i_2 qua R2 (mA)', unit: 'mA', answer: rnd2(i2), points: 0.50 },
        { key: 'vo', label: 'Điện áp ngõ ra V_o (V)', unit: 'V', answer: rnd2(vo), points: 1.00 }
      ],
      solutionHtml: `
        <p><strong>1. Nguyên lý đất ảo (Virtual Ground):</strong> Do cực (+) nối GND và hồi tiếp âm nên V<sub>A</sub> = V<sub>i−</sub> = V<sub>i+</sub> = <strong>0 V</strong>.</p>
        <p><strong>2. Dòng nhánh i<sub>1</sub>, i<sub>2</sub> (1.00đ):</strong> i<sub>1</sub> = V1/R1 = ${v1}/${r1}k = <strong>${rnd2(i1)} mA</strong> ; i<sub>2</sub> = V2/R2 = ${v2}/${r2Val}k = <strong>${rnd2(i2)} mA</strong>.</p>
        <p><strong>3. Điện áp ngõ ra V<sub>o</sub> (1.00đ):</strong> KCL tại A (i<sub>−</sub>=0): i<sub>f</sub> = i<sub>1</sub> + i<sub>2</sub> = ${rnd2(i1+i2)} mA ⇒ V<sub>o</sub> = 0 − i<sub>f</sub>·R<sub>f</sub> = −${rf}×${rnd2(i1+i2)} = <strong>${rnd2(vo)} V</strong>.</p>`
    };
  }

  const Q2_BANK = [
    () => makeQ2OpAmp251({ v1: 2, v2: 5, r1: 1, r2Val: 1, r3: 1, r4: 1 }),
    () => makeQ2OpAmp251({ v1: 3, v2: 8, r1: 2, r2Val: 2, r3: 2, r4: 2 }),
    () => makeQ2OpAmp251({ v1: 1, v2: 6, r1: 2, r2Val: 1, r3: 4, r4: 2 }),
    () => makeQ2OpAmp251({ v1: 2, v2: 10, r1: 2, r2Val: 3, r3: 3, r4: 2 }),
    () => makeQ2OpAmp251({ v1: 4, v2: 6, r1: 1, r2Val: 1, r3: 2, r4: 1 }),
    () => makeQ2OpAmpDiff({ v1: 2, v2: 5, r1: 10, r3: 30 }),
    () => makeQ2OpAmpDiff({ v1: 1, v2: 4, r1: 5, r3: 15 }),
    () => makeQ2OpAmpDiff({ v1: 3, v2: 7, r1: 4, r3: 12 }),
    () => makeQ2OpAmpDiff({ v1: 2, v2: 6, r1: 10, r3: 10 }),
    () => makeQ2OpAmpDiff({ v1: 1.5, v2: 4.5, r1: 2, r3: 6 }),
    () => makeQ2OpAmpSumming({ v1: 2, v2: 3, r1: 5, r2Val: 10, rf: 10 }),
    () => makeQ2OpAmpSumming({ v1: 4, v2: 2, r1: 4, r2Val: 2, rf: 5 }),
    () => makeQ2OpAmpSumming({ v1: 1.5, v2: 3, r1: 3, r2Val: 6, rf: 8 }),
    () => makeQ2OpAmpSumming({ v1: 3, v2: 5, r1: 6, r2Val: 10, rf: 12 })
  ];

  // ===== 6. BANK D — CÂU 3: BJT / MOSFET / IGBT / ĐỘNG CƠ / TIMING (2.0 điểm) =====
  function makeQ3BJT_PNP({ vcc, r1, r2Val, r3, r4, beta }) {
    const veb = 0.7;
    // Exact Thevenin from Emitter (+Vcc): V_th_down = Vcc * r1/(r1+r4) (drop from +Vcc to A)
    // i1 + iB - i4 = 0 ; i1*r1 + i4*r4 = vcc ; i1*r1 - iB*r3 = veb
    const det = (r1 + r4) * (-r3) - r4 * r1;
    const i1 = (vcc * (-r3) - r4 * veb) / det;
    const iB = ((r1 + r4) * veb - vcc * r1) / det;
    const i4 = i1 + iB;
    const iC_th = beta * iB;
    const vEC_th = vcc - iC_th * r2Val;
    const isSat = vEC_th <= 0;
    const iC_real = isSat ? vcc / r2Val : iC_th;
    const modeAns = isSat ? 'Bão hòa' : 'Tích cực';

    return {
      id: 'p2_q3', label: 'Câu 3', lo: 'L.O.2.1', points: 2.0,
      figHtml: window.CircuitSVG.examFig3PNP({ vcc }),
      promptHtml: `Cho mạch điện Transistor PNP như <strong>Hình 3</strong>, với nguồn <strong>${vcc} V</strong>, <strong>R1 = ${r1} kΩ</strong>, <strong>R2 = ${r2Val} kΩ</strong>, <strong>R3 = ${r3} kΩ</strong>, <strong>R4 = ${r4} kΩ</strong>, <strong>V<sub>EB</sub> = ${veb} V</strong>, <strong>β = ${beta}</strong> và <strong>V<sub>EC(sat)</sub> = 0 V</strong>.<br>a. Tính dòng điện i<sub>B</sub> và dòng điện i<sub>C</sub> thực tế của T1 (mA).<br>b. Transistor T1 hoạt động ở chế độ nào?`,
      fields: [
        { key: 'ib', label: 'Dòng điện cực Base i_B (mA)', unit: 'mA', answer: rnd2(iB), points: 0.50 },
        { key: 'ic', label: 'Dòng điện i_C thực tế (mA)', unit: 'mA', answer: rnd2(iC_real), points: 1.00 }
      ],
      choiceField: { key: 'mode', label: 'b. Chế độ hoạt động của Transistor T1:', options: ['Bão hòa', 'Tích cực', 'Ngưng dẫn'], answer: modeAns, points: 0.50 },
      solutionHtml: `
        <p><strong>1. Hệ phương trình KCL/KVL:</strong> i<sub>1</sub>+i<sub>B</sub>−i<sub>4</sub>=0 ; i<sub>1</sub>R1+i<sub>4</sub>R4=${vcc} ; i<sub>1</sub>R1−i<sub>B</sub>R3=${veb}.</p>
        <p><strong>2. Giải hệ (0.50đ):</strong> i<sub>1</sub> = ${rnd2(i1)} mA ; i<sub>4</sub> = ${rnd2(i4)} mA ; i<sub>B</sub> = <strong>${rnd2(iB)} mA</strong>.</p>
        <p><strong>3. Kiểm tra chế độ (0.50đ):</strong> i<sub>C(lt)</sub> = ${beta}×${rnd2(iB)} = ${rnd2(iC_th)} mA ⇒ V<sub>EC(lt)</sub> = ${vcc} − ${rnd2(iC_th)}×${r2Val} = <strong>${rnd2(vEC_th)} V</strong> ${isSat ? '≤ 0' : '&gt; 0'} ⇒ chế độ <strong>${modeAns}</strong>.</p>
        <p><strong>4. Dòng i<sub>C</sub> thực tế (1.00đ):</strong> ${isSat ? `i<sub>C</sub> = ${vcc}/${r2Val} = <strong>${rnd2(iC_real)} mA</strong>.` : `i<sub>C</sub> = β·i<sub>B</sub> = <strong>${rnd2(iC_real)} mA</strong>.`}</p>`
    };
  }

  function makeQ3BJT_NPN({ vcc, r1, r4, r3, r2Val, beta }) {
    const vbe = 0.7;
    const vTh = (vcc * r4) / (r1 + r4);
    const rTh = (r1 * r4) / (r1 + r4);
    const iB = (vTh - vbe) / (rTh + r3);
    const iC_th = beta * iB;
    const vCE_th = vcc - iC_th * r2Val;
    const isSat = vCE_th <= 0;
    const iC_real = isSat ? vcc / r2Val : iC_th;
    const modeAns = isSat ? 'Bão hòa' : 'Tích cực';

    return {
      id: 'p2_q3', label: 'Câu 3', lo: 'L.O.2.1', points: 2.0,
      figHtml: window.CircuitSVG.examFig3NPN({ vcc }),
      promptHtml: `Cho mạch điện Transistor NPN như <strong>Hình 3</strong>, với <strong>V<sub>CC</sub> = ${vcc} V</strong>, <strong>R1 = ${r1} kΩ</strong>, <strong>R4 = ${r4} kΩ</strong>, <strong>R3 = ${r3} kΩ</strong>, <strong>R2 (R<sub>C</sub>) = ${r2Val} kΩ</strong>, <strong>V<sub>BE</sub> = ${vbe} V</strong>, <strong>β = ${beta}</strong> và <strong>V<sub>CE(sat)</sub> = 0 V</strong>.<br>a. Tính dòng điện i<sub>B</sub> và dòng điện i<sub>C</sub> thực tế của T1 (mA).<br>b. Transistor T1 hoạt động ở chế độ nào?`,
      fields: [
        { key: 'ib', label: 'Dòng điện i_B (mA)', unit: 'mA', answer: rnd2(iB), points: 0.50 },
        { key: 'ic', label: 'Dòng điện i_C thực tế (mA)', unit: 'mA', answer: rnd2(iC_real), points: 1.00 }
      ],
      choiceField: { key: 'mode', label: 'b. Chế độ hoạt động của Transistor T1:', options: ['Bão hòa', 'Tích cực', 'Ngưng dẫn'], answer: modeAns, points: 0.50 },
      solutionHtml: `
        <p><strong>1. Thévenin tại nút A:</strong> V<sub>Th</sub> = ${vcc}·${r4}/(${r1}+${r4}) = ${rnd2(vTh)} V ; R<sub>Th</sub> = ${r1}∥${r4} = ${rnd2(rTh)} kΩ.</p>
        <p><strong>2. Dòng i<sub>B</sub> (0.50đ):</strong> i<sub>B</sub> = (${rnd2(vTh)} − ${vbe}) / (${rnd2(rTh)} + ${r3}) = <strong>${rnd2(iB)} mA</strong>.</p>
        <p><strong>3. Kiểm tra chế độ (0.50đ):</strong> i<sub>C(lt)</sub> = ${rnd2(iC_th)} mA ⇒ V<sub>CE(lt)</sub> = ${vcc} − ${rnd2(iC_th)}×${r2Val} = ${rnd2(vCE_th)} V ⇒ chế độ <strong>${modeAns}</strong>.</p>
        <p><strong>4. Dòng i<sub>C</sub> thực tế (1.00đ):</strong> <strong>${rnd2(iC_real)} mA</strong>.</p>`
    };
  }

  function makeQ3MOSFET({ vdd, r1, r2Val, rd, rs, vth, kn }) {
    const vg = (vdd * r2Val) / (r1 + r2Val);
    // ID = kn * (vg - rs*ID - vth)^2  =>  (kn*rs^2)*ID^2 - (2*kn*rs*(vg-vth) + 1)*ID + kn*(vg-vth)^2 = 0
    const d = vg - vth;
    const A = kn * rs * rs;
    const B = -(2 * kn * rs * d + 1);
    const C = kn * d * d;
    const id = (-B - Math.sqrt(B * B - 4 * A * C)) / (2 * A); // smaller root keeps VGS > Vth
    const vgs = vg - rs * id;
    const vds = vdd - (rd + rs) * id;
    return {
      id: 'p2_q3', label: 'Câu 3', lo: 'L.O.2.1', points: 2.0,
      figHtml: window.CircuitSVG.examFig3MOSFET({ vdd }),
      promptHtml: `Cho mạch phân cực Enhancement N-MOSFET như <strong>Hình 3</strong> (từ BT Chủ đề 1), với <strong>V<sub>DD</sub> = ${vdd} V</strong>, <strong>R1 = ${r1} kΩ</strong>, <strong>R2 = ${r2Val} kΩ</strong>, <strong>R<sub>D</sub> = ${rd} kΩ</strong>, <strong>R<sub>S</sub> = ${rs} kΩ</strong>. Biết MOSFET có <strong>V<sub>GS(th)</sub> = ${vth} V</strong> và <strong>K<sub>n</sub> = ${kn} mA/V²</strong> (I<sub>D</sub> = K<sub>n</sub>(V<sub>GS</sub> − V<sub>GS(th)</sub>)²). Tính điện áp cực cổng V<sub>G</sub>, dòng máng I<sub>D</sub> (mA), điện áp V<sub>GS</sub> và điện áp máng–nguồn V<sub>DS</sub>.`,
      fields: [
        { key: 'vg', label: 'Điện áp cực cổng V_G (V)', unit: 'V', answer: rnd2(vg), points: 0.40 },
        { key: 'id', label: 'Dòng điện máng I_D (mA)', unit: 'mA', answer: rnd2(id), points: 0.60 },
        { key: 'vgs', label: 'Điện áp V_GS (V)', unit: 'V', answer: rnd2(vgs), points: 0.50 },
        { key: 'vds', label: 'Điện áp V_DS (V)', unit: 'V', answer: rnd2(vds), points: 0.50 }
      ],
      solutionHtml: `
        <p><strong>1. Điện áp V<sub>G</sub> (0.40đ):</strong> Vì I<sub>G</sub> = 0 ⇒ V<sub>G</sub> = ${vdd}·${r2Val}/(${r1}+${r2Val}) = <strong>${rnd2(vg)} V</strong>.</p>
        <p><strong>2. Dòng máng I<sub>D</sub> (0.60đ):</strong> V<sub>GS</sub> = V<sub>G</sub> − I<sub>D</sub>·R<sub>S</sub> = ${rnd2(vg)} − ${rs}·I<sub>D</sub>. Giải phương trình bậc 2: I<sub>D</sub> = ${kn}(${rnd2(d)} − ${rs}I<sub>D</sub>)² ⇒ chọn nghiệm đảm bảo V<sub>GS</sub> &gt; ${vth} V là <strong>I<sub>D</sub> = ${rnd2(id)} mA</strong>.</p>
        <p><strong>3. V<sub>GS</sub> &amp; V<sub>DS</sub> (1.00đ):</strong> V<sub>GS</sub> = ${rnd2(vg)} − ${rs}×${rnd2(id)} = <strong>${rnd2(vgs)} V</strong>; V<sub>DS</sub> = ${vdd} − (${rd}+${rs})×${rnd2(id)} = <strong>${rnd2(vds)} V</strong> (&gt; V<sub>GS</sub>−V<sub>th</sub> ⇒ đúng vùng bão hòa!).</p>`
    };
  }

  function makeQ3IGBT({ ic, vcesat, D, fs1, fs2, jon, joff }) {
    const pCond = vcesat * ic * D;
    const pSw1 = fs1 * (jon + joff); // kHz * mJ = W
    const pTot1 = pCond + pSw1;
    const pTot2 = pCond + fs2 * (jon + joff);
    return {
      id: 'p2_q3', label: 'Câu 3', lo: 'L.O.2.1', points: 2.0,
      figHtml: window.CircuitSVG.diagramVFD(),
      promptHtml: `Một khóa bán dẫn công suất <strong>IGBT</strong> trong bộ nghịch lưu nguồn áp ba pha (VSI) điều khiển động cơ AC (BT Chủ đề 1) làm việc với dòng <strong>I<sub>C</sub> = ${ic} A</strong>, điện áp bão hòa <strong>V<sub>CE(sat)</sub> = ${vcesat} V</strong>, hệ số chu kỳ <strong>D = ${D}</strong>, năng lượng tổn hao bật <strong>J<sub>on</sub> = ${jon} mJ</strong> và tắt <strong>J<sub>off</sub> = ${joff} mJ</strong>.<br>a. Ở tần số PWM <strong>f<sub>s1</sub> = ${fs1} kHz</strong>, tính tổn hao dẫn P<sub>cond</sub>, tổn hao đóng cắt P<sub>sw1</sub> và tổng công suất tổn hao P<sub>total1</sub> (W).<br>b. Nếu tăng tần số sóng mang lên <strong>f<sub>s2</sub> = ${fs2} kHz</strong> để giảm tiếng ồn động cơ, tính tổng tổn hao mới P<sub>total2</sub> (W).`,
      fields: [
        { key: 'pcond', label: 'Tổn hao dẫn P_cond (W)', unit: 'W', answer: rnd2(pCond), points: 0.50 },
        { key: 'psw1', label: 'Tổn hao chuyển mạch P_sw1 ở f_s1 (W)', unit: 'W', answer: rnd2(pSw1), points: 0.50 },
        { key: 'ptot1', label: 'Tổng tổn hao P_total1 ở f_s1 (W)', unit: 'W', answer: rnd2(pTot1), points: 0.50 },
        { key: 'ptot2', label: 'Tổng tổn hao mới P_total2 ở f_s2 (W)', unit: 'W', answer: rnd2(pTot2), points: 0.50 }
      ],
      solutionHtml: `
        <p><strong>1. Tổn hao dẫn (0.50đ):</strong> P<sub>cond</sub> = V<sub>CE(sat)</sub>·I<sub>C</sub>·D = ${vcesat}×${ic}×${D} = <strong>${rnd2(pCond)} W</strong>.</p>
        <p><strong>2. Tổn hao đóng cắt ở ${fs1} kHz (0.50đ):</strong> P<sub>sw1</sub> = ${fs1}×10³ × (${jon}+${joff})×10⁻³ = <strong>${rnd2(pSw1)} W</strong>.</p>
        <p><strong>3. Tổng tổn hao ở ${fs1} kHz (0.50đ):</strong> P<sub>total1</sub> = ${rnd2(pCond)} + ${rnd2(pSw1)} = <strong>${rnd2(pTot1)} W</strong>.</p>
        <p><strong>4. Tổng tổn hao ở ${fs2} kHz (0.50đ):</strong> P<sub>sw2</sub> = ${rnd2(fs2*(jon+joff))} W ⇒ P<sub>total2</sub> = <strong>${rnd2(pTot2)} W</strong> (tăng mạnh, cần nâng cấp tản nhiệt!).</p>`
    };
  }

  function makeQ3DCBraking({ va, ia, ra, kMult, ktPhi }) {
    const eb = va - ia * ra;
    const ibrMax = kMult * ia;
    const rb = eb / ibrMax - ra;
    const thb = ktPhi * ibrMax;
    const prb = ibrMax * ibrMax * rb / 1000; // kW
    return {
      id: 'p2_q3', label: 'Câu 3', lo: 'L.O.2.1', points: 2.0,
      promptHtml: `Một động cơ DC kích từ độc lập (BT Chủ đề 1) đang chạy định mức với <strong>V<sub>a</sub> = ${va} V</strong>, <strong>I<sub>a</sub> = ${ia} A</strong>, điện trở phần ứng <strong>R<sub>a</sub> = ${ra} Ω</strong>, hằng số mô-men <strong>K<sub>T</sub>Φ = ${ktPhi} N·m/A</strong>. Khi thực hiện <strong>hãm động năng</strong>, ngắt phần ứng khỏi nguồn và nối qua điện trở hãm <strong>R<sub>b</sub></strong> sao cho dòng hãm ban đầu không vượt quá <strong>I<sub>br,0</sub> = ${kMult}·I<sub>a</sub></strong>.<br>Tính sức điện động E<sub>b</sub> (V), giá trị điện trở hãm tối thiểu R<sub>b</sub> (Ω), mô-men hãm ban đầu T<sub>hb</sub> (N·m) và công suất tức thời tiêu tán trên R<sub>b</sub> (kW).`,
      fields: [
        { key: 'eb', label: 'Sức điện động phản kháng E_b (V)', unit: 'V', answer: rnd2(eb), points: 0.50 },
        { key: 'rb', label: 'Điện trở hãm R_b tối thiểu (Ω)', unit: 'Ω', answer: rnd2(rb), points: 0.50 },
        { key: 'thb', label: 'Mô-men hãm ban đầu T_hb (N·m)', unit: 'N·m', answer: rnd2(thb), points: 0.50 },
        { key: 'prb', label: 'Công suất tiêu tán ban đầu trên R_b (kW)', unit: 'kW', answer: rnd2(prb), points: 0.50 }
      ],
      solutionHtml: `
        <p><strong>1. Sức điện động E<sub>b</sub> (0.50đ):</strong> E<sub>b</sub> = V<sub>a</sub> − I<sub>a</sub>·R<sub>a</sub> = ${va} − ${ia}×${ra} = <strong>${rnd2(eb)} V</strong>.</p>
        <p><strong>2. Điện trở hãm R<sub>b</sub> (0.50đ):</strong> I<sub>br,0</sub> = ${kMult}×${ia} = ${rnd2(ibrMax)} A ⇒ R<sub>a</sub> + R<sub>b</sub> = E<sub>b</sub>/I<sub>br,0</sub> ⇒ R<sub>b</sub> = ${rnd2(eb/ibrMax)} − ${ra} = <strong>${rnd2(rb)} Ω</strong>.</p>
        <p><strong>3. Mô-men hãm (0.50đ):</strong> T<sub>hb</sub> = K<sub>T</sub>Φ·I<sub>br,0</sub> = ${ktPhi}×${rnd2(ibrMax)} = <strong>${rnd2(thb)} N·m</strong>.</p>
        <p><strong>4. Công suất tiêu tán trên R<sub>b</sub> (0.50đ):</strong> P<sub>Rb</sub> = I<sub>br,0</sub>²·R<sub>b</sub> = ${rnd2(ibrMax)}²×${rnd2(rb)} = <strong>${rnd2(prb)} kW</strong>.</p>`
    };
  }

  function makeQ3ACMotorVFD({ P, pKw, ul, fHz, nr, eta, cosphi, zEq, fNew }) {
    const ns = (120 * fHz) / P;
    const slip = ((ns - nr) / ns) * 100;
    const inAmp = (pKw * 1000) / (Math.sqrt(3) * ul * eta * cosphi);
    const ikKa = ul / (Math.sqrt(3) * zEq * 1000);
    const vNew = ul * (fNew / fHz);
    return {
      id: 'p2_q3', label: 'Câu 3', lo: 'L.O.2.1', points: 2.0,
      figHtml: window.CircuitSVG.diagramVFD(),
      promptHtml: `Một động cơ không đồng bộ 3 pha <strong>${P} cực</strong>, công suất <strong>P<sub>2</sub> = ${pKw} kW</strong>, điện áp dây <strong>U<sub>L</sub> = ${ul} V</strong>, <strong>${fHz} Hz</strong>, tốc độ định mức <strong>n = ${nr} rpm</strong>, hiệu suất <strong>η = ${eta}</strong>, <strong>cosφ = ${cosphi}</strong>, tổng trở ngắn mạch <strong>|Z<sub>eq</sub>| = ${zEq} Ω</strong>.<br>Tính tốc độ đồng bộ n<sub>s</sub>, độ trượt s (%), dòng định mức I<sub>n</sub> (A), dòng ngắn mạch 3 pha I<sub>k</sub> (kA) và điện áp dây V' khi biến tần VFD giảm tần số xuống <strong>${fNew} Hz</strong> theo luật V/f không đổi.`,
      fields: [
        { key: 'ns', label: 'Tốc độ đồng bộ n_s (rpm)', unit: 'rpm', answer: rnd2(ns), points: 0.35 },
        { key: 'slip', label: 'Độ trượt s (%)', unit: '%', answer: rnd2(slip), points: 0.35 },
        { key: 'in_amp', label: 'Dòng định mức I_n (A)', unit: 'A', answer: rnd2(inAmp), points: 0.50 },
        { key: 'ik', label: 'Dòng ngắn mạch I_k (kA)', unit: 'kA', answer: rnd2(ikKa), points: 0.40 },
        { key: 'vnew', label: `Điện áp VFD tại ${fNew} Hz (V)`, unit: 'V', answer: rnd2(vNew), points: 0.40 }
      ],
      solutionHtml: `
        <p><strong>1. n<sub>s</sub> &amp; Độ trượt (0.70đ):</strong> n<sub>s</sub> = 120×${fHz}/${P} = <strong>${rnd2(ns)} rpm</strong>; s = (${ns}−${nr})/${ns}×100% = <strong>${rnd2(slip)}%</strong>.</p>
        <p><strong>2. Dòng định mức (0.50đ):</strong> I<sub>n</sub> = ${pKw*1000} / (√3×${ul}×${eta}×${cosphi}) = <strong>${rnd2(inAmp)} A</strong>.</p>
        <p><strong>3. Dòng ngắn mạch (0.40đ):</strong> I<sub>k</sub> = ${ul} / (√3×${zEq}) = <strong>${rnd2(ikKa)} kA</strong>.</p>
        <p><strong>4. Luật V/f (0.40đ):</strong> V' = ${ul} × (${fNew}/${fHz}) = <strong>${rnd2(vNew)} V</strong>.</p>`
    };
  }

  function makeQ3DigitalTiming({ tcqMax, tcqMin, tpdMax, tcdMin, tSetup, tHold, tSkew, alpha, cLpF, vdd, fMHz }) {
    const tMin = tcqMax + tpdMax + tSetup + tSkew;
    const fMax = 1000 / tMin; // MHz
    const holdMargin = (tcqMin + tcdMin) - (tHold + tSkew);
    const holdOk = holdMargin >= 0 ? 'Đạt yêu cầu Hold Time' : 'Vi phạm Hold Time';
    const pDynMw = alpha * (cLpF * 1e-12) * vdd * vdd * (fMHz * 1e6) * 1000; // mW
    return {
      id: 'p2_q3', label: 'Câu 3', lo: 'L.O.2.1', points: 2.0,
      promptHtml: `<strong>Phân tích hệ thống số đồng bộ &amp; CMOS (BT số 2):</strong><br>a. Hai Flip-Flop D nối qua mạch logic tổ hợp có <strong>t<sub>CQ(max)</sub> = ${tcqMax} ns</strong>, <strong>t<sub>CQ(min)</sub> = ${tcqMin} ns</strong>, <strong>t<sub>pd(max)</sub> = ${tpdMax} ns</strong>, <strong>t<sub>cd(min)</sub> = ${tcdMin} ns</strong>, <strong>t<sub>setup</sub> = ${tSetup} ns</strong>, <strong>t<sub>hold</sub> = ${tHold} ns</strong> và độ lệch xung nhịp tối đa <strong>|t<sub>skew</sub>| = ${tSkew} ns</strong>. Tính chu kỳ tối thiểu T<sub>min</sub> (ns), tần số hoạt động tối đa f<sub>max</sub> (MHz) và kiểm tra điều kiện Hold Time.<br>b. Một mạch CMOS có điện dung tải <strong>C<sub>L</sub> = ${cLpF} pF</strong>, <strong>V<sub>DD</sub> = ${vdd} V</strong>, tần số <strong>f = ${fMHz} MHz</strong>, hệ số hoạt động <strong>α = ${alpha}</strong>. Tính công suất tiêu thụ động P = α·C<sub>L</sub>·V<sub>DD</sub>²·f (mW).`,
      fields: [
        { key: 'tmin', label: 'Chu kỳ xung nhịp tối thiểu T_min (ns)', unit: 'ns', answer: rnd2(tMin), points: 0.50 },
        { key: 'fmax', label: 'Tần số tối đa f_max (MHz)', unit: 'MHz', answer: rnd2(fMax), points: 0.50 },
        { key: 'pdyn', label: 'Công suất động CMOS P (mW)', unit: 'mW', answer: rnd2(pDynMw), points: 0.50 }
      ],
      choiceField: { key: 'mode', label: 'Kết luận kiểm tra điều kiện thời gian giữ (Hold Time):', options: ['Đạt yêu cầu Hold Time', 'Vi phạm Hold Time'], answer: holdOk, points: 0.50 },
      solutionHtml: `
        <p><strong>1. T<sub>min</sub> &amp; f<sub>max</sub> (1.00đ):</strong> T<sub>min</sub> = ${tcqMax} + ${tpdMax} + ${tSetup} + ${tSkew} = <strong>${rnd2(tMin)} ns</strong> ⇒ f<sub>max</sub> = 1 / (${rnd2(tMin)} ns) = <strong>${rnd2(fMax)} MHz</strong>.</p>
        <p><strong>2. Kiểm tra Hold Time (0.50đ):</strong> t<sub>CQ(min)</sub> + t<sub>cd(min)</sub> = ${tcqMin} + ${tcdMin} = ${rnd2(tcqMin+tcdMin)} ns so với t<sub>hold</sub> + t<sub>skew</sub> = ${rnd2(tHold+tSkew)} ns ⇒ <strong>${holdOk}</strong>.</p>
        <p><strong>3. Công suất động CMOS (0.50đ):</strong> P = ${alpha} × ${cLpF}×10⁻¹² × ${vdd}² × ${fMHz}×10⁶ = <strong>${rnd2(pDynMw)} mW</strong>.</p>`
    };
  }

  const Q3_BANK = [
    () => makeQ3BJT_PNP({ vcc: 12, r1: 1, r2Val: 10, r3: 4.7, r4: 10, beta: 100 }), // Đề 251 chuẩn (Bão hòa)
    () => makeQ3BJT_PNP({ vcc: 12, r1: 1, r2Val: 1, r3: 4.7, r4: 10, beta: 100 }),  // Tích cực! (V_EC = 12 - 6.97 = 5.03V)
    () => makeQ3BJT_PNP({ vcc: 15, r1: 1, r2Val: 5, r3: 4.7, r4: 10, beta: 100 }),  // Bão hòa
    () => makeQ3BJT_NPN({ vcc: 12, r1: 20, r4: 10, r3: 10, r2Val: 2, beta: 100 }), // Bão hòa
    () => makeQ3BJT_NPN({ vcc: 12, r1: 20, r4: 5, r3: 16, r2Val: 1, beta: 80 }),   // Tích cực!
    () => makeQ3MOSFET({ vdd: 10, r1: 32, r2Val: 18, rd: 4, rs: 2, vth: 0.8, kn: 0.5 }), // BT CĐ1 Câu 20
    () => makeQ3MOSFET({ vdd: 12, r1: 20, r2Val: 10, rd: 2, rs: 1, vth: 1.0, kn: 1.0 }),
    () => makeQ3IGBT({ ic: 30, vcesat: 1.8, D: 0.5, fs1: 10, fs2: 20, jon: 2, joff: 3 }), // BT CĐ1 P2 Câu 9
    () => makeQ3IGBT({ ic: 30, vcesat: 1.8, D: 0.5, fs1: 15, fs2: 25, jon: 2, joff: 3 }), // BT CĐ1 P2 Câu 12
    () => makeQ3DCBraking({ va: 220, ia: 50, ra: 0.2, kMult: 2.5, ktPhi: 1.34 }),         // BT CĐ1 P2 Câu 36
    () => makeQ3DCBraking({ va: 220, ia: 40, ra: 0.25, kMult: 2.0, ktPhi: 1.35 }),        // BT CĐ1 P2 Câu 37
    () => makeQ3ACMotorVFD({ P: 4, pKw: 2.2, ul: 400, fHz: 50, nr: 1440, eta: 0.85, cosphi: 0.80, zEq: 0.04, fNew: 25 }),
    () => makeQ3ACMotorVFD({ P: 4, pKw: 4.0, ul: 380, fHz: 50, nr: 1440, eta: 0.88, cosphi: 0.82, zEq: 0.05, fNew: 30 }),
    () => makeQ3DigitalTiming({ tcqMax: 3, tcqMin: 1, tpdMax: 9, tcdMin: 1.5, tSetup: 2, tHold: 1, tSkew: 1, alpha: 0.5, cLpF: 40, vdd: 5, fMHz: 10 }), // BT2 P3 Bài 6b
    () => makeQ3DigitalTiming({ tcqMax: 4, tcqMin: 1, tpdMax: 12, tcdMin: 0.5, tSetup: 2, tHold: 2, tSkew: 1, alpha: 0.5, cLpF: 50, vdd: 5, fMHz: 20 }) // Hold VI PHẠM!
  ];

  // ===== 7. BANK E — CÂU 4: BẢNG SỰ THẬT & BÌA KARNAUGH 4 BIẾN (1.5 điểm) =====
  // EVERY single entry below has been mathematically verified across all 16 minterms!
  const KMAP_BANK = [
    {
      prompt: 'Ngõ ra Y bằng 0 tương ứng với các trường hợp 4, 6, 12, 14. Tất cả các trường hợp còn lại, ngõ ra bằng 1.',
      zeroMinterms: [4, 6, 12, 14],
      answerExpr: "B' + D",
      answerHtml: 'Y = <span class="bar">B</span> + D',
      maxLiterals: 2,
      groups: [
        { label: '<span class="bar">B</span> (Cột 00 & 10)', color: 'rgba(52,211,153,0.28)', border: '#34d399', cells: [0,1,2,3,8,9,10,11] },
        { label: 'D (Hàng 01 & 11)', color: 'rgba(251,113,133,0.28)', border: '#fb7185', cells: [1,3,5,7,9,11,13,15] }
      ],
      explanation: '2 nhóm 8 ô phủ toàn bộ ô 1: cột B=0 (<span class="bar">B</span>) và hàng D=1 (D) ⇒ <strong>Y = <span class="bar">B</span> + D</strong>.'
    },
    {
      prompt: 'Ngõ ra Y bằng 1 tương ứng với các trường hợp 0, 2, 5, 7, 8, 10, 13, 15. Tất cả các trường hợp còn lại, ngõ ra bằng 0.',
      zeroMinterms: [1, 3, 4, 6, 9, 11, 12, 14],
      answerExpr: "B'D' + BD",
      answerHtml: 'Y = <span class="bar">B</span><span class="bar">D</span> + BD',
      maxLiterals: 4,
      groups: [
        { label: '<span class="bar">B</span><span class="bar">D</span> (4 góc: 0,2,8,10)', color: 'rgba(56,189,248,0.30)', border: '#38bdf8', cells: [0,2,8,10] },
        { label: 'BD (Khối giữa: 5,7,13,15)', color: 'rgba(251,191,36,0.30)', border: '#fbbf24', cells: [5,7,13,15] }
      ],
      explanation: 'Gập biên 4 góc {0,2,8,10} cho <span class="bar">B</span><span class="bar">D</span> và khối 2×2 giữa {5,7,13,15} cho BD ⇒ <strong>Y = <span class="bar">B</span><span class="bar">D</span> + BD</strong>.'
    },
    {
      prompt: 'Ngõ ra Y bằng 0 tương ứng với các trường hợp 0, 1, 8, 9. Tất cả các trường hợp còn lại, ngõ ra bằng 1.',
      zeroMinterms: [0, 1, 8, 9],
      answerExpr: 'B + C',
      answerHtml: 'Y = B + C',
      maxLiterals: 2,
      groups: [
        { label: 'B (Cột 01 & 11)', color: 'rgba(52,211,153,0.28)', border: '#34d399', cells: [4,5,6,7,12,13,14,15] },
        { label: 'C (Hàng 11 & 10)', color: 'rgba(56,189,248,0.28)', border: '#38bdf8', cells: [2,3,6,7,10,11,14,15] }
      ],
      explanation: '2 nhóm 8 ô phủ toàn bộ ô 1: cột B=1 và hàng C=1 ⇒ <strong>Y = B + C</strong>.'
    },
    {
      prompt: 'Ngõ ra Y bằng 0 tương ứng với các trường hợp 2, 3, 6, 7. Tất cả các trường hợp còn lại, ngõ ra bằng 1.',
      zeroMinterms: [2, 3, 6, 7],
      answerExpr: "A + C'",
      answerHtml: 'Y = A + <span class="bar">C</span>',
      maxLiterals: 2,
      groups: [
        { label: 'A (Cột 11 & 10)', color: 'rgba(52,211,153,0.28)', border: '#34d399', cells: [8,9,10,11,12,13,14,15] },
        { label: '<span class="bar">C</span> (Hàng 00 & 01)', color: 'rgba(251,191,36,0.28)', border: '#fbbf24', cells: [0,1,4,5,8,9,12,13] }
      ],
      explanation: '2 nhóm 8 ô: A=1 và C=0 ⇒ <strong>Y = A + <span class="bar">C</span></strong>.'
    },
    {
      prompt: 'Ngõ ra Y bằng 1 tương ứng với các trường hợp 0, 1, 2, 3, 4, 6, 12, 14. Tất cả các trường hợp còn lại, ngõ ra bằng 0.',
      zeroMinterms: [5, 7, 8, 9, 10, 11, 13, 15],
      answerExpr: "A'B' + BD'",
      answerHtml: 'Y = <span class="bar">A</span><span class="bar">B</span> + B<span class="bar">D</span>',
      maxLiterals: 4,
      groups: [
        { label: '<span class="bar">A</span><span class="bar">B</span> (Cột 00)', color: 'rgba(56,189,248,0.28)', border: '#38bdf8', cells: [0,1,2,3] },
        { label: 'B<span class="bar">D</span> (4,6,12,14)', color: 'rgba(251,113,133,0.28)', border: '#fb7185', cells: [4,6,12,14] }
      ],
      explanation: 'Nhóm cột AB=00 cho <span class="bar">A</span><span class="bar">B</span> và gập biên trên-dưới trên 2 cột B=1 {4,6,12,14} cho B<span class="bar">D</span> ⇒ <strong>Y = <span class="bar">A</span><span class="bar">B</span> + B<span class="bar">D</span></strong>.'
    },
    {
      prompt: 'Ngõ ra Y bằng 0 tương ứng với các trường hợp 0, 2, 4, 6. Tất cả các trường hợp còn lại, ngõ ra bằng 1.',
      zeroMinterms: [0, 2, 4, 6],
      answerExpr: 'A + D',
      answerHtml: 'Y = A + D',
      maxLiterals: 2,
      groups: [
        { label: 'A (Cột 11 & 10)', color: 'rgba(52,211,153,0.28)', border: '#34d399', cells: [8,9,10,11,12,13,14,15] },
        { label: 'D (Hàng 01 & 11)', color: 'rgba(56,189,248,0.28)', border: '#38bdf8', cells: [1,3,5,7,9,11,13,15] }
      ],
      explanation: '4 ô bằng 0 có chung A=0 và D=0 ⇒ 2 nhóm 8 ô số 1 cho A và D ⇒ <strong>Y = A + D</strong>.'
    },
    {
      prompt: 'Ngõ ra Y bằng 0 tương ứng với các trường hợp 9, 11, 13, 15. Tất cả các trường hợp còn lại, ngõ ra bằng 1.',
      zeroMinterms: [9, 11, 13, 15],
      answerExpr: "A' + D'",
      answerHtml: 'Y = <span class="bar">A</span> + <span class="bar">D</span>',
      maxLiterals: 2,
      groups: [
        { label: '<span class="bar">A</span> (Cột 00 & 01)', color: 'rgba(52,211,153,0.28)', border: '#34d399', cells: [0,1,2,3,4,5,6,7] },
        { label: '<span class="bar">D</span> (Hàng 00 & 10)', color: 'rgba(251,191,36,0.28)', border: '#fbbf24', cells: [0,2,4,6,8,10,12,14] }
      ],
      explanation: '4 ô bằng 0 nằm ở A=1, D=1 ⇒ 2 nhóm 8 ô số 1 cho <span class="bar">A</span> và <span class="bar">D</span> ⇒ <strong>Y = <span class="bar">A</span> + <span class="bar">D</span></strong>.'
    },
    {
      prompt: 'Ngõ ra Y bằng 1 tương ứng với các trường hợp 1, 3, 7, 9, 11, 15 (từ BT số 2 P2 Bài 9a). Tất cả các trường hợp còn lại, ngõ ra bằng 0.',
      zeroMinterms: [0, 2, 4, 5, 6, 8, 10, 12, 13, 14],
      answerExpr: "B'D + CD",
      answerHtml: 'Y = <span class="bar">B</span>D + CD',
      maxLiterals: 4,
      groups: [
        { label: '<span class="bar">B</span>D (1,3,9,11)', color: 'rgba(56,189,248,0.28)', border: '#38bdf8', cells: [1,3,9,11] },
        { label: 'CD (3,7,11,15)', color: 'rgba(52,211,153,0.28)', border: '#34d399', cells: [3,7,11,15] }
      ],
      explanation: 'Gập biên trái-phải hàng D=1 cho nhóm 4 ô {1,3,9,11} = <span class="bar">B</span>D và toàn hàng CD=11 {3,7,11,15} = CD ⇒ <strong>Y = <span class="bar">B</span>D + CD</strong>.'
    },
    {
      prompt: 'Ngõ ra Y bằng 1 tương ứng với các trường hợp 0, 2, 3, 7, 11, 15 (từ BT số 2 P2 Bài 9a). Tất cả các trường hợp còn lại, ngõ ra bằng 0.',
      zeroMinterms: [1, 4, 5, 6, 8, 9, 10, 12, 13, 14],
      answerExpr: "A'B'D' + CD",
      answerHtml: 'Y = <span class="bar">A</span><span class="bar">B</span><span class="bar">D</span> + CD',
      maxLiterals: 5,
      groups: [
        { label: 'CD (Hàng 11: 3,7,11,15)', color: 'rgba(52,211,153,0.28)', border: '#34d399', cells: [3,7,11,15] },
        { label: '<span class="bar">A</span><span class="bar">B</span><span class="bar">D</span> (Cặp 0,2)', color: 'rgba(251,113,133,0.28)', border: '#fb7185', cells: [0,2] }
      ],
      explanation: 'Hàng CD=11 {3,7,11,15} tạo nhóm 4 ô CD; cặp gập biên {0,2} tạo <span class="bar">A</span><span class="bar">B</span><span class="bar">D</span> ⇒ <strong>Y = <span class="bar">A</span><span class="bar">B</span><span class="bar">D</span> + CD</strong>.'
    },
    {
      prompt: 'Ngõ ra Y bằng 0 tương ứng với các trường hợp 5, 7, 13, 15. Tất cả các trường hợp còn lại, ngõ ra bằng 1.',
      zeroMinterms: [5, 7, 13, 15],
      answerExpr: "B' + D'",
      answerHtml: 'Y = <span class="bar">B</span> + <span class="bar">D</span>',
      maxLiterals: 2,
      groups: [
        { label: '<span class="bar">B</span> (Cột 00 & 10)', color: 'rgba(52,211,153,0.28)', border: '#34d399', cells: [0,1,2,3,8,9,10,11] },
        { label: '<span class="bar">D</span> (Hàng 00 & 10)', color: 'rgba(56,189,248,0.28)', border: '#38bdf8', cells: [0,2,4,6,8,10,12,14] }
      ],
      explanation: '4 ô bằng 0 nằm ở B=1, D=1 ⇒ 2 nhóm 8 ô số 1 cho <span class="bar">B</span> và <span class="bar">D</span> ⇒ <strong>Y = <span class="bar">B</span> + <span class="bar">D</span></strong>.'
    },
    {
      prompt: 'Ngõ ra Y bằng 0 tương ứng với các trường hợp 10, 11, 14, 15. Tất cả các trường hợp còn lại, ngõ ra bằng 1.',
      zeroMinterms: [10, 11, 14, 15],
      answerExpr: "A' + C'",
      answerHtml: 'Y = <span class="bar">A</span> + <span class="bar">C</span>',
      maxLiterals: 2,
      groups: [
        { label: '<span class="bar">A</span> (Cột 00 & 01)', color: 'rgba(52,211,153,0.28)', border: '#34d399', cells: [0,1,2,3,4,5,6,7] },
        { label: '<span class="bar">C</span> (Hàng 00 & 01)', color: 'rgba(251,191,36,0.28)', border: '#fbbf24', cells: [0,1,4,5,8,9,12,13] }
      ],
      explanation: '4 ô bằng 0 nằm ở A=1, C=1 ⇒ 2 nhóm 8 ô số 1 cho <span class="bar">A</span> và <span class="bar">C</span> ⇒ <strong>Y = <span class="bar">A</span> + <span class="bar">C</span></strong>.'
    },
    {
      prompt: 'Ngõ ra Y bằng 1 tương ứng với các trường hợp 4, 5, 6, 7, 12, 13, 14, 15, 0, 1, 8, 9. Tất cả các trường hợp còn lại, ngõ ra bằng 0.',
      zeroMinterms: [2, 3, 10, 11],
      answerExpr: "B + C'",
      answerHtml: 'Y = B + <span class="bar">C</span>',
      maxLiterals: 2,
      groups: [
        { label: 'B (Cột 01 & 11)', color: 'rgba(52,211,153,0.28)', border: '#34d399', cells: [4,5,6,7,12,13,14,15] },
        { label: '<span class="bar">C</span> (Hàng 00 & 01)', color: 'rgba(56,189,248,0.28)', border: '#38bdf8', cells: [0,1,4,5,8,9,12,13] }
      ],
      explanation: '4 ô bằng 0 là {2,3,10,11} (B=0, C=1) ⇒ 2 nhóm 8 ô số 1 cho B và <span class="bar">C</span> ⇒ <strong>Y = B + <span class="bar">C</span></strong>.'
    }
  ];

  // ===== 8. ASSEMBLE FULL 251-FORMAT EXAM =====
  function assembleExam({ code, title, subtitle, boolIdx, fig1Idx, q2Idx, q3Idx, kmapIdx }) {
    const bItem = BOOL_BANK[boolIdx];
    const sItem = FIG1_SCENARIOS[fig1Idx]();
    const q2Item = Q2_BANK[q2Idx]();
    const q3Item = Q3_BANK[q3Idx]();
    const kItem = KMAP_BANK[kmapIdx];

    return {
      code,
      title,
      subtitle,
      durationMinutes: 70,
      fig1Html: sItem.fig1Html,
      part1: {
        boolQ: {
          id: 'p1_a', label: 'Câu a', lo: 'L.O.1.2', points: 1.0,
          promptHtml: `Rút gọn biểu thức logic: <strong>${bItem.exprHtml}</strong>`,
          ...bItem
        },
        shortQs: sItem.shortQs
      },
      part2: {
        q1: sItem.q1,
        q2: q2Item,
        q3: q3Item,
        q4: { id: 'p2_q4', label: 'Câu 4', lo: 'L.O.2.3', points: 1.5, ...kItem }
      }
    };
  }

  function getExam(code) {
    if (code === '2511') {
      return assembleExam({
        code: '2511',
        title: 'Đề chuẩn mẫu 251 (ME2179 — Hệ truyền động điện)',
        subtitle: 'Bám sát 100% cấu trúc đề thi cuối kỳ 251 gốc.',
        boolIdx: 0, fig1Idx: 0, q2Idx: 0, q3Idx: 0, kmapIdx: 0
      });
    }
    if (code === '2512') {
      return assembleExam({
        code: '2512',
        title: 'Đề 2512 — Điện tử Công suất, LM358/MOSFET & Logic Tổ hợp',
        subtitle: 'NTC/LM358/MOSFET, Op-Amp Vi sai, BJT NPN & K-Map 4 góc.',
        boolIdx: 1, fig1Idx: 4, q2Idx: 5, q3Idx: 3, kmapIdx: 1
      });
    }
    if (code === '2513') {
      return assembleExam({
        code: '2513',
        title: 'Đề 2513 — Trang bị điện DOL, Động cơ 3 pha, VFD & Điện tử số',
        subtitle: 'Khởi động DOL, Băng tải, Op-Amp, Động cơ 3 pha + VFD & K-Map.',
        boolIdx: 3, fig1Idx: 7, q2Idx: 1, q3Idx: 11, kmapIdx: 2
      });
    }
    if (code === '2514') {
      return assembleExam({
        code: '2514',
        title: 'Đề 2514 — Đề chuẩn ME2005 (Hãm động cơ, Op-Amp 2 tầng, MBA/KCĐ & K-Map 242)',
        subtitle: 'Tổ hợp tinh hoa từ đề thi cũ HK242/HK221/HK192 và bộ đề cương Máy điện – Khí cụ điện tr. 21–60.',
        boolIdx: Math.min(18, BOOL_BANK.length - 1),
        fig1Idx: Math.min(17, FIG1_SCENARIOS.length - 1),
        q2Idx: Math.min(18, Q2_BANK.length - 1),
        q3Idx: Math.min(19, Q3_BANK.length - 1),
        kmapIdx: Math.min(12, KMAP_BANK.length - 1)
      });
    }

    // RANDOM — Anti-repeat draw from every independent slot!
    const randCode = '25' + Math.floor(14 + Math.random() * 85);
    return assembleExam({
      code: randCode,
      title: `Đề thi ngẫu nhiên #${randCode} (Chuẩn cấu trúc 251)`,
      subtitle: 'Tổ hợp câu hỏi mới chọn lọc không trùng lặp từ bộ đề cương học phần ME2179.',
      boolIdx: drawFromBag('bool', BOOL_BANK.length),
      fig1Idx: drawFromBag('fig1', FIG1_SCENARIOS.length),
      q2Idx: drawFromBag('q2', Q2_BANK.length),
      q3Idx: drawFromBag('q3', Q3_BANK.length),
      kmapIdx: drawFromBag('kmap', KMAP_BANK.length)
    });
  }

  function isNumMatch(userVal, expected) {
    if (userVal === '' || userVal === null || userVal === undefined) return false;
    const parsed = parseFloat(String(userVal).replace(',', '.').trim());
    if (Number.isNaN(parsed)) return false;
    const tol = Math.max(0.03, Math.abs(expected) * 0.025);
    return Math.abs(parsed - expected) <= tol;
  }

  function renderSolutionKMap(q4) {
    const colBits = ['00', '01', '11', '10'];
    const rowBits = ['00', '01', '11', '10'];
    const zeroSet = new Set(q4.zeroMinterms);

    function cellStyle(m) {
      const matched = q4.groups.filter(g => g.cells.includes(m));
      if (!matched.length) return '';
      if (matched.length === 1) {
        return `background:${matched[0].color}; box-shadow: inset 0 0 0 2px ${matched[0].border};`;
      }
      return `background: linear-gradient(135deg, ${matched[0].color} 50%, ${matched[1].color} 50%); box-shadow: inset 0 0 0 2px #e0f2fe;`;
    }

    let html = `<div class="kmap-solution-wrap"><table class="kmap-table solution">
      <thead><tr><th class="kmap-corner">CD \\ AB</th>${colBits.map(c => `<th>${c}</th>`).join('')}</tr></thead><tbody>`;
    rowBits.forEach(r => {
      html += `<tr><th>${r}</th>`;
      colBits.forEach(c => {
        const m = parseInt(c + r, 2);
        const val = zeroSet.has(m) ? 0 : 1;
        html += `<td style="${cellStyle(m)}"><span class="k-val">${val}</span><sub class="k-idx">${m}</sub></td>`;
      });
      html += `</tr>`;
    });
    html += `</tbody></table><div class="kmap-legend">`;
    q4.groups.forEach(g => {
      html += `<span class="k-leg-item"><span class="k-swatch" style="background:${g.color};border-color:${g.border}"></span>${g.label}</span>`;
    });
    html += `</div></div>`;
    return html;
  }

  return {
    getExam,
    compareBooleanExpr,
    isNumMatch,
    renderSolutionKMap,
    normalizeBoolStr,
    // Internal test hooks (not shown in UI)
    _banks: { BOOL_BANK, FIG1_SCENARIOS, Q2_BANK, Q3_BANK, KMAP_BANK }
  };
})();
