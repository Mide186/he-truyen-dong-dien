// Mở rộng Ngân hàng Đề Thi 251 (data-exam.js) bằng các câu hỏi từ Đề HK242, HK221, HK192 và File Tổng hợp ME2005 (tr. 21–60)
(function () {
  if (!window.ExamEngine || !window.ExamEngine._banks) return;
  const { BOOL_BANK, FIG1_SCENARIOS, Q2_BANK, Q3_BANK, KMAP_BANK } = window.ExamEngine._banks;
  const rnd2 = (v) => Math.round(v * 100) / 100;

  // =========================================================================
  // 1. MỞ RỘNG BOOL_BANK (+8 câu từ Đề HK242, HK221, HK192 & Tổng hợp)
  // =========================================================================
  BOOL_BANK.push(
    {
      sourceExpr: "(A + B)(A + C)",
      exprHtml: 'Y = (A + B)(A + C)',
      answerExpr: 'A + BC',
      answerHtml: 'Y = A + BC',
      maxLiterals: 3,
      stepsHtml: `<p><strong>Bước 1 (0.50đ):</strong> Khai triển phân phối: Y = AA + AC + AB + BC = A(1 + B + C) + BC.</p>
        <p><strong>Bước 2 (0.50đ):</strong> Vì 1 + B + C = 1 ⇒ <strong>Y = A + BC</strong> (Đề HK221 Câu 5).</p>`,
    },
    {
      sourceExpr: "A(A + C) + B(A + C)",
      exprHtml: 'Y = A(A + C) + B(A + C)',
      answerExpr: 'A + BC',
      answerHtml: 'Y = A + BC',
      maxLiterals: 3,
      stepsHtml: `<p><strong>Bước 1 (0.50đ):</strong> Đặt nhân tử chung (A + C): Y = (A + B)(A + C).</p>
        <p><strong>Bước 2 (0.50đ):</strong> Phân phối cộng: <strong>Y = A + BC</strong> (chỉ cần 2 cổng 2 ngõ vào — Đề HK221 Câu 15).</p>`,
    },
    {
      sourceExpr: "A'BC + AB'C + ABC + A'BC' + A'B'C",
      exprHtml: 'Y = <span class="bar">A</span>BC + A<span class="bar">B</span>C + ABC + <span class="bar">A</span>B<span class="bar">C</span> + <span class="bar">A</span><span class="bar">B</span>C',
      answerExpr: "A'B + C",
      answerHtml: 'Y = <span class="bar">A</span>B + C',
      maxLiterals: 3,
      stepsHtml: `<p><strong>Bước 1 (0.50đ):</strong> Gom các số hạng chứa C: C(<span class="bar">A</span>B + A<span class="bar">B</span> + AB + <span class="bar">A</span><span class="bar">B</span>) = C·1 = C.</p>
        <p><strong>Bước 2 (0.50đ):</strong> Dùng hấp thụ: Y = C + <span class="bar">A</span>B<span class="bar">C</span> = <strong><span class="bar">A</span>B + C</strong> (Đề HK221 Câu 16/25).</p>`,
    },
    {
      sourceExpr: "(A' + B')' + (A' + C')'",
      exprHtml: 'Y = <span class="bar"><span class="bar">A</span> + <span class="bar">B</span></span> + <span class="bar"><span class="bar">A</span> + <span class="bar">C</span></span>',
      answerExpr: 'AB + AC',
      answerHtml: 'Y = A(B + C) &nbsp;(hoặc AB + AC)',
      maxLiterals: 4,
      stepsHtml: `<p><strong>Bước 1 (0.50đ):</strong> Áp dụng De Morgan từng cụm (như Đề HK242 Câu e): <span class="bar"><span class="bar">A</span> + <span class="bar">B</span></span> = AB và <span class="bar"><span class="bar">A</span> + <span class="bar">C</span></span> = AC.</p>
        <p><strong>Bước 2 (0.50đ):</strong> Đặt nhân tử chung: <strong>Y = A(B + C) = AB + AC</strong>.</p>`,
    },
    {
      sourceExpr: "AB + A(B + C) + B(B + C)",
      exprHtml: 'Y = AB + A(B + C) + B(B + C)',
      answerExpr: 'B + AC',
      answerHtml: 'Y = B + AC',
      maxLiterals: 3,
      stepsHtml: `<p><strong>Bước 1 (0.50đ):</strong> Khai triển (mạch Đề HK192 Hình 7): Y = AB + AB + AC + B + BC.</p>
        <p><strong>Bước 2 (0.50đ):</strong> Hấp thụ mọi số hạng chứa B (B + AB + BC = B) ⇒ <strong>Y = B + AC</strong>.</p>`,
    },
    {
      sourceExpr: "(A + B + C)(A + B' + C)(A' + B + C)",
      exprHtml: 'Y = (A + B + C)(A + <span class="bar">B</span> + C)(<span class="bar">A</span> + B + C)',
      answerExpr: 'AB + C',
      answerHtml: 'Y = (A + C)(B + C) &nbsp;(hoặc AB + C)',
      maxLiterals: 4,
      stepsHtml: `<p><strong>Bước 1 (0.50đ):</strong> Biểu thức là ∏M(0,2,4) (Đề HK221 Câu 36). Ghép hai thừa số đầu: (A + C).</p>
        <p><strong>Bước 2 (0.50đ):</strong> Y = (A + C)(<span class="bar">A</span> + B + C) = <strong>(A + C)(B + C) = AB + C</strong>.</p>`,
    },
    {
      sourceExpr: "A'B'C'D + A'B'CD' + A'BCD' + A'BC'D + AB'C'D + ABC'D + AB'CD' + ABCD'",
      exprHtml: 'Y = <span class="bar">A</span><span class="bar">B</span><span class="bar">C</span>D + <span class="bar">A</span><span class="bar">B</span>C<span class="bar">D</span> + <span class="bar">A</span>BC<span class="bar">D</span> + <span class="bar">A</span>B<span class="bar">C</span>D + A<span class="bar">B</span><span class="bar">C</span>D + AB<span class="bar">C</span>D + A<span class="bar">B</span>C<span class="bar">D</span> + ABC<span class="bar">D</span>',
      answerExpr: "C'D + CD'",
      answerHtml: 'Y = <span class="bar">C</span>D + C<span class="bar">D</span> &nbsp;(tức C ⊕ D)',
      maxLiterals: 4,
      stepsHtml: `<p><strong>Bước 1 (0.50đ):</strong> Gom 4 số hạng chứa <span class="bar">C</span>D và 4 số hạng chứa C<span class="bar">D</span>; phần nhân tử (A, B) quét đủ 4 tổ hợp bằng 1.</p>
        <p><strong>Bước 2 (0.50đ):</strong> Kết quả: <strong>Y = <span class="bar">C</span>D + C<span class="bar">D</span></strong> (Đề HK221 Câu 35).</p>`,
    },
    {
      sourceExpr: "(A + B)(B + C)(A + C)",
      exprHtml: 'Y = (A + B)(B + C)(A + C)',
      answerExpr: 'AB + AC + BC',
      answerHtml: 'Y = AB + AC + BC',
      maxLiterals: 6,
      stepsHtml: `<p><strong>Bước 1 (0.50đ):</strong> Nhân (A + B)(A + C) = A + BC.</p>
        <p><strong>Bước 2 (0.50đ):</strong> Y = (A + BC)(B + C) = AB + AC + BC + BC = <strong>AB + AC + BC</strong>.</p>`,
    }
  );

  // =========================================================================
  // 2. MỞ RỘNG FIG1_SCENARIOS (+6 tình huống từ ME2005 HK242/HK221/HK192 & tr. 21–60)
  // =========================================================================
  function figImgBox(src, caption) {
    return `<div style="background:#ffffff;border:1.5px solid rgba(56,189,248,0.55);border-radius:12px;padding:12px;margin:12px auto;max-width:580px;text-align:center;">
      <img src="${src}" alt="${caption}" style="max-width:100%;max-height:330px;display:block;margin:0 auto;border-radius:6px;" />
      <div style="margin-top:8px;padding-top:6px;border-top:1px solid #e2e8f0;color:#0f172a;font-size:0.8rem;font-weight:700;">${caption}</div>
    </div>`;
  }

  // Family 6: Sơ đồ Hãm động năng / Hãm ngược (HK192 Hình 13–14) + Mạch AC R-L & Khí cụ điện (tr. 28–60)
  function makeScenarioBrakingME2005(p) {
    const { vAc, fHz, rOhm, lMh, K_ops } = p;
    const xl = 2 * Math.PI * fHz * (lMh / 1000);
    const Z = Math.sqrt(rOhm * rOhm + xl * xl);
    const I = vAc / Z;
    const cosphi = rOhm / Z;
    const tck = 3600 / K_ops;
    const imgSrc = p.brakingType === 'plug' ? 'assets/me2005/hk192_h14.png' : 'assets/me2005/hk192_h13.png';
    const imgCap = p.brakingType === 'plug'
      ? 'Hình 1 — Sơ đồ điều khiển khởi động & hãm ngược động cơ KĐB 3 pha (Trích đề ME2005 HK192)'
      : 'Hình 1 — Sơ đồ điều khiển đảo chiều & hãm động năng động cơ KĐB 3 pha (Trích đề ME2005 HK192)';

    return {
      fig1Html: figImgBox(imgSrc, imgCap),
      shortQs: [
        {
          id: 'p1_b', label: 'Câu b', lo: 'L.O.1.7', points: 0.25,
          prompt: 'Trong Hình 1, chức năng của phần tử RN mắc ở mạch động lực và tiếp điểm thường đóng RN trên mạch điều khiển là gì?',
          options: ['Rơ-le nhiệt bảo vệ quá tải dài hạn cho động cơ', 'Rơ-le thời gian tạo trễ', 'Cầu chì cắt ngắn mạch', 'Biến tần điều tốc'],
          ans: 0,
          explanation: 'RN là Rơ-le nhiệt (bảo vệ quá tải dài hạn ~1,2–1,4 I_đm); động cơ 3 pha dùng loại 3 sợi đốt (Đề HK192 Câu 29 & Tổng hợp Ch.6).',
        },
        {
          id: 'p1_c', label: 'Câu c', lo: 'L.O.4.2', points: 0.25,
          prompt: 'Trong Hình 1, tiếp điểm RTZ trên nhánh cuộn hút H thuộc loại tiếp điểm nào của rơ-le thời gian?',
          options: ['Tiếp điểm đóng chậm khi cấp điện', 'Tiếp điểm thường đóng mở chậm khi cấp điện (ngắt mạch hãm sau thời gian đặt)', 'Tiếp điểm chính contactor', 'Tiếp điểm nút nhấn khẩn cấp'],
          ans: 1,
          explanation: 'Khi nhấn D, cuộn H và RTZ cùng có điện; tiếp điểm NC mở chậm RTZ giữ dòng hãm rồi tự mở cắt H khi động cơ dừng (Đề HK192 Câu 26).',
        },
        {
          id: 'p1_d', label: 'Câu d', lo: 'L.O.3.2', points: 0.25,
          prompt: p.brakingType === 'plug'
            ? 'Khi nhấn nút D trên Hình 1, contactor H đóng đảo 2 pha A và C vào stator. Đây là phương pháp hãm nào?'
            : 'Khi nhấn nút D trên Hình 1, động cơ cắt khỏi lưới AC và nhận nguồn DC từ biến áp BA – chỉnh lưu CL qua contactor H. Đây là phương pháp hãm nào?',
          options: ['Hãm động năng', 'Hãm ngược', 'Hãm tái sinh', 'Hãm cơ khí'],
          ans: p.brakingType === 'plug' ? 1 : 0,
          explanation: p.brakingType === 'plug'
            ? 'Đảo 2 pha khi rotor đang quay tạo mô-men ngược chiều quay là Hãm ngược (Đề HK192 Câu 28).'
            : 'Cắt lưới AC và cấp dòng DC tạo từ trường đứng yên biến động năng thành nhiệt trên rotor là Hãm động năng (Đề HK192 Câu 15, 27).',
        },
        {
          id: 'p1_e', label: 'Câu e', lo: 'L.O.1.9', points: 0.25,
          prompt: 'Về cấu tạo cơ cấu điện từ, cuộn hút xoay chiều (AC) của contactor khác cuộn hút một chiều (DC) ở điểm cơ bản nào?',
          options: ['Mạch từ AC làm bằng thép lá ghép cách điện và có thêm vòng ngắn mạch chống rung ở mặt cực', 'Mạch từ AC làm bằng thép khối đúc đặc, cuộn dây nhỏ và cao', 'Cuộn hút DC có thể mắc trực tiếp vào nguồn AC cùng điện áp', 'Không có điểm gì khác nhau'],
          ans: 0,
          explanation: 'Cơ cấu điện từ AC dùng lõi thép lá giảm dòng xoáy Foucault và có vòng đồng ngắn mạch chống rung (Tổng hợp Ch.5 Câu 2 & Ch.7 Câu 22).',
        },
        {
          id: 'p1_f', label: 'Câu f', lo: 'L.O.2.7', points: 0.50,
          prompt: 'Nếu một Contactor trong tủ điều khiển Hình 1 bị thiếu tiếp điểm CHÍNH (mạch động lực) và một Contactor khác thiếu tiếp điểm PHỤ (mạch điều khiển), cách khắc phục đúng kỹ thuật nhất lần lượt là:',
          options: [
            'Thiếu tiếp điểm chính → mắc song song thêm Contactor cùng chủng loại; thiếu tiếp điểm phụ → mắc song song thêm Rơ-le trung gian',
            'Cả hai trường hợp đều dùng Rơ-le trung gian thay thế',
            'Mắc nối tiếp 2 cuộn hút contactor vào cùng một nguồn',
            'Dùng cầu chì thay thế tiếp điểm phụ',
          ],
          ans: 0,
          explanation: 'Tiếp điểm rơ-le trung gian không chịu được dòng lớn và không có buồng dập hồ quang nên chỉ thay được tiếp điểm phụ, không được thay tiếp điểm chính (Tổng hợp Ch.7 Câu 11, 12, 24, 25).',
        },
        {
          id: 'p1_g', label: 'Câu g', lo: 'L.O.3.2', points: 0.50,
          prompt: 'Tính ổn định lực điện động và tính ổn định nhiệt của Contactor được định nghĩa đúng như thế nào?',
          options: [
            'Ổn định lực điện động: chịu dòng xung kích ≈ 10 I_đm không tách tiếp điểm; Ổn định nhiệt: khi có dòng ngắn mạch trong thời gian cho phép, tiếp điểm không nóng chảy và không bị hàn dính',
            'Ổn định lực điện động chỉ xét ở 2 I_đm; ổn định nhiệt cho phép tiếp điểm hàn dính nhẹ',
            'Tuổi thọ Contactor tính theo số lần cắt dòng ngắn mạch',
            'Tần số thao tác Contactor tính bằng số lần đóng cắt trong 1 phút',
          ],
          ans: 0,
          explanation: 'Theo giáo trình Khí cụ điện (Tổng hợp tr. 55 Câu 57–60): lực điện động ≈ 10 I_đm, ổn định nhiệt không chảy & không hàn dính, tuổi thọ tính bằng số lần đóng mở, tần số thao tác tính theo lần/giờ.',
        },
      ],
      q1: {
        id: 'p2_q1', label: 'Câu 1', lo: 'L.O.2.2', points: 1.5,
        promptHtml: `Một nhánh tải xoay chiều R–L nối tiếp (dạng Đề ME2005 HK221 Hình 8) cấp nguồn <strong>U = ${vAc} V, f = ${fHz} Hz</strong>, gồm <strong>R = ${rOhm} Ω</strong> và <strong>L = ${lMh} mH</strong>. Contactor đóng cắt mạch có tần số thao tác <strong>K = ${K_ops} lần/giờ</strong>.<br>Hãy tính cảm kháng X<sub>L</sub> (Ω), cường độ dòng điện hiệu dụng I (A), hệ số công suất cos φ và thời gian một chu kỳ đóng cắt t<sub>ck</sub> (s).`,
        fields: [
          { key: 'xl', label: 'Cảm kháng X_L (Ω)', unit: 'Ω', answer: rnd2(xl), points: 0.35 },
          { key: 'i_ac', label: 'Dòng điện hiệu dụng I (A)', unit: 'A', answer: rnd2(I), points: 0.45 },
          { key: 'cosphi', label: 'Hệ số công suất cos φ', unit: '', answer: rnd2(cosphi), points: 0.35 },
          { key: 'tck', label: 'Thời gian 1 chu kỳ t_ck (s)', unit: 's', answer: rnd2(tck), points: 0.35 },
        ],
        solutionHtml: `
          <p><strong>1. Cảm kháng X<sub>L</sub> (0.35đ):</strong> X<sub>L</sub> = 2πfL = 2π×${fHz}×${lMh/1000} = <strong>${rnd2(xl)} Ω</strong>.</p>
          <p><strong>2. Tổng trở &amp; Dòng điện I (0.45đ):</strong> Z = √(R² + X<sub>L</sub>²) = √(${rOhm}² + ${rnd2(xl)}²) = ${rnd2(Z)} Ω ⇒ I = ${vAc}/${rnd2(Z)} = <strong>${rnd2(I)} A</strong>.</p>
          <p><strong>3. Hệ số công suất cos φ (0.35đ):</strong> cos φ = R/Z = ${rOhm}/${rnd2(Z)} = <strong>${rnd2(cosphi)}</strong>.</p>
          <p><strong>4. Thời gian 1 chu kỳ (0.35đ):</strong> t<sub>ck</sub> = 3600 / K = 3600 / ${K_ops} = <strong>${rnd2(tck)} s</strong> (Tổng hợp tr. 52 Câu 41).</p>`,
      },
    };
  }

  // Family 7: Thiết bị đóng cắt & bảo vệ ME2005 (HK221 Hình 6, 7) + Mạch DC 2 nguồn HK242 Hình 1
  function makeScenarioEquipME2005(p) {
    const { v1, v2, r1, r2Val, r3, r4 } = p; // R in kOhm -> currents in mA
    const i1 = v1 / r1;
    // KCL at B: (vB - v1)/r2Val + (vB - v2)/r3 + vB/r4 = 0
    const gSum = 1 / r2Val + 1 / r3 + 1 / r4;
    const vB = (v1 / r2Val + v2 / r3) / gSum;
    const i2 = (v1 - vB) / r2Val;
    const i3 = (vB - v2) / r3;
    const i4 = vB / r4;
    const iTot = i1 + i2;
    const pR4_mW = i4 * i4 * r4; // (mA)^2 * kOhm = mW!
    const vR3 = i3 * r3;

    return {
      fig1Html: figImgBox('assets/me2005/hk242_h1.png', 'Hình 1 — Mạch điện DC 2 nguồn đa nhánh (Trích Đề thi cuối kỳ ME2005 HK242)'),
      shortQs: [
        {
          id: 'p1_b', label: 'Câu b', lo: 'L.O.1.8', points: 0.25,
          prompt: 'Trong máy biến dòng điện (BI) và máy biến điện áp (BU), quy tắc an toàn tuyệt đối KHÔNG được vi phạm ở mạch thứ cấp là gì?',
          options: [
            'BI không được hở mạch thứ cấp; BU không được ngắn mạch thứ cấp',
            'BI không được ngắn mạch thứ cấp; BU không được hở mạch thứ cấp',
            'Cả BI và BU đều không được hở mạch thứ cấp',
            'Cả BI và BU đều không được ngắn mạch thứ cấp',
          ],
          ans: 0,
          explanation: 'Hở thứ cấp BI sinh áp rất cao nguy hiểm tính mạng; ngắn mạch thứ cấp BU gây cháy cuộn dây (Tổng hợp Ch.1 Câu 2, 3).',
        },
        {
          id: 'p1_c', label: 'Câu c', lo: 'L.O.4.1', points: 0.25,
          prompt: 'Trên Contactor 3 pha (như LS MC-65a) và Rơ-le nhiệt (như Siemens SIRIUS 3RU), các cực đấu nguồn động lực vào và cặp tiếp điểm thường đóng (NC) của rơ-le nhiệt lần lượt là:',
          options: ['Chân 1–3–5 và chân 95–96', 'Chân 1–2–3 và chân 97–98', 'Chân 13–14–15 và chân 95–98', 'Chân 2–4–6 và chân 96–97'],
          ans: 0,
          explanation: 'Nguồn động lực vào 1/L1 – 3/L2 – 5/L3; tiếp điểm thường đóng NC rơ-le nhiệt là 95–96 (Đề HK221 Câu 19, 38).',
        },
        {
          id: 'p1_d', label: 'Câu d', lo: 'L.O.4.4', points: 0.25,
          prompt: 'Trên lưới điện 3 pha Việt Nam có điện áp pha 220 V (điện áp dây 380 V), động cơ nào dưới đây có thể áp dụng khởi động đổi nối Y/Δ?',
          options: ['Động cơ nhãn Y/Δ – 660/380 V (khởi động Y, chạy định mức Δ)', 'Động cơ nhãn Y/Δ – 380/220 V', 'Động cơ nhãn Δ/Y – 110/220 V', 'Mọi động cơ 3 pha đều đổi nối Y/Δ được trên lưới 380 V'],
          ans: 0,
          explanation: 'Động cơ phải chịu được 380 V ở chế độ Δ mới đổi nối Y/Δ trên lưới 380 V được (Tổng hợp Ch.2 Câu 24).',
        },
        {
          id: 'p1_e', label: 'Câu e', lo: 'L.O.2.7', points: 0.25,
          prompt: 'Khi khởi động động cơ KĐB 3 pha bằng đổi nối Y–Δ, so với khi nối Δ thì dòng điện PHA, dòng điện DÂY và mô-men khởi động khi nối Y giảm đi lần lượt:',
          options: ['Dòng pha giảm √3 lần; dòng dây giảm 3 lần; mô-men giảm 3 lần', 'Cả ba đại lượng đều giảm √3 lần', 'Cả ba đại lượng đều giảm 3 lần', 'Dòng dây giảm √3 lần; mô-men giảm 9 lần'],
          ans: 0,
          explanation: 'U_p(Y) = U_d/√3 ⇒ I_p giảm √3 lần, I_d giảm 3 lần và M_kđ ∝ U_p^2 giảm 3 lần (Tổng hợp Ch.2 Câu 3, 28 & HK192 Câu 14).',
        },
        {
          id: 'p1_f', label: 'Câu f', lo: 'L.O.4.3', points: 0.50,
          prompt: 'Một relay cơ khí trong tủ điện bị dính chập tiếp điểm do đóng cắt liên tục ở tần số 1 Hz. Đồng thời vỏ tủ điện bị rò điện (chưa có ELCB) nhưng cần máy tiếp tục chạy an toàn. Hai giải pháp tối ưu lần lượt là:',
          options: [
            'Thay bằng Solid-State Relay (SSR) và nối đất bảo vệ (PE) vỏ tủ điện',
            'Thay bằng MCCB và nối vỏ tủ với dây trung tính',
            'Thay bằng relay cơ khí cùng loại và dán giấy cảnh báo',
            'Thay bằng cầu chì và chỉ lắp ELCB',
          ],
          ans: 0,
          explanation: 'SSR không có tiếp điểm cơ khí nên bền ở tần số đóng cắt cao 1 Hz; nối đất bảo vệ kéo điện thế vỏ về ~0 V đảm bảo an toàn khi máy vẫn chạy (Đề HK221 Câu 28, 29).',
        },
        {
          id: 'p1_g', label: 'Câu g', lo: 'L.O.1.7', points: 0.50,
          prompt: 'Khi khởi động động cơ điện 1 chiều kích từ độc lập và động cơ 1 chiều kích từ nối tiếp, nguyên tắc an toàn bắt buộc là gì?',
          options: [
            'Động cơ kích từ độc lập: cấp nguồn kích từ trước rồi mới cấp nguồn phần ứng; Động cơ kích từ nối tiếp: cấm chạy không tải (tránh lồng tốc)',
            'Cấp nguồn phần ứng trước kích từ; động cơ nối tiếp chạy không tải thoải mái',
            'Nối tiếp điện trở phụ vào mạch kích từ để giảm tốc độ',
            'Dùng 1 cầu chì riêng ngắt mạch kích từ khi quá tải',
          ],
          ans: 0,
          explanation: 'Cấp kích từ trước để đảm bảo Φ ≠ 0; động cơ DC kích từ nối tiếp không tải có I_u → 0 ⇒ Φ → 0 ⇒ ω → ∞ gây lồng tốc (Tổng hợp Ch.4 Câu 1, 10).',
        },
      ],
      q1: {
        id: 'p2_q1', label: 'Câu 1', lo: 'L.O.2.1', points: 1.5,
        promptHtml: `Cho mạch điện DC như <strong>Hình 1</strong> (thay giá trị nguồn trái bằng <strong>${v1} V</strong>, nguồn nhánh giữa cực dương ở trên bằng <strong>${v2} V</strong>), với <strong>R1 = ${r1} kΩ</strong>, <strong>R2 = ${r2Val} kΩ</strong>, <strong>R3 = ${r3} kΩ</strong>, <strong>R4 = ${r4} kΩ</strong>.<br>Tính điện thế nút B (so với dây đáy 0 V), dòng điện tổng <strong>i</strong> (mA), điện áp rơi <strong>V<sub>R3</sub></strong> (V) và công suất tiêu thụ trên R4 <strong>P<sub>R4</sub></strong> (mW).`,
        fields: [
          { key: 'vb', label: 'Điện thế tại nút B (V)', unit: 'V', answer: rnd2(vB), points: 0.40 },
          { key: 'itot', label: 'Dòng điện tổng i = i_1 + i_2 (mA)', unit: 'mA', answer: rnd2(iTot), points: 0.40 },
          { key: 'vr3', label: 'Điện áp rơi trên R3: V_R3 (V)', unit: 'V', answer: rnd2(vR3), points: 0.35 },
          { key: 'pr4', label: 'Công suất tiêu thụ P_R4 (mW)', unit: 'mW', answer: rnd2(pR4_mW), points: 0.35 },
        ],
        solutionHtml: `
          <p><strong>1. Điện thế nút B (0.40đ):</strong> V<sub>A</sub> = ${v1} V ⇒ i<sub>1</sub> = ${v1}/${r1}k = ${rnd2(i1)} mA. KCL tại B: (V<sub>B</sub>−${v1})/${r2Val} + (V<sub>B</sub>−${v2})/${r3} + V<sub>B</sub>/${r4} = 0 ⇒ <strong>V<sub>B</sub> = ${rnd2(vB)} V</strong>.</p>
          <p><strong>2. Các dòng nhánh &amp; dòng tổng (0.40đ):</strong> i<sub>2</sub> = (${v1}−${rnd2(vB)})/${r2Val} = ${rnd2(i2)} mA; i<sub>3</sub> = (${rnd2(vB)}−${v2})/${r3} = ${rnd2(i3)} mA; i<sub>4</sub> = ${rnd2(vB)}/${r4} = ${rnd2(i4)} mA ⇒ i = i<sub>1</sub> + i<sub>2</sub> = <strong>${rnd2(iTot)} mA</strong>.</p>
          <p><strong>3. Điện áp V<sub>R3</sub> (0.35đ):</strong> V<sub>R3</sub> = i<sub>3</sub>·R3 = ${rnd2(i3)}×${r3} = <strong>${rnd2(vR3)} V</strong>.</p>
          <p><strong>4. Công suất P<sub>R4</sub> (0.35đ):</strong> P<sub>R4</sub> = i<sub>4</sub>²·R4 = ${rnd2(i4)}²×${r4} = <strong>${rnd2(pR4_mW)} mW</strong> (${rnd2(pR4_mW/1000)} W).</p>`,
      },
    };
  }

  FIG1_SCENARIOS.push(
    () => makeScenarioBrakingME2005({ brakingType: 'dyn', vAc: 220, fHz: 50, rOhm: 100, lMh: 330, K_ops: 360 }),
    () => makeScenarioBrakingME2005({ brakingType: 'plug', vAc: 220, fHz: 50, rOhm: 60, lMh: 255, K_ops: 600 }),
    () => makeScenarioBrakingME2005({ brakingType: 'dyn', vAc: 110, fHz: 50, rOhm: 40, lMh: 100, K_ops: 180 }),
    () => makeScenarioEquipME2005({ v1: 9, v2: 2, r1: 3, r2Val: 1, r3: 2, r4: 1 }),     // Đúng số liệu Đề HK242 Hình 1!
    () => makeScenarioEquipME2005({ v1: 12, v2: 3, r1: 4, r2Val: 2, r3: 3, r4: 2 }),
    () => makeScenarioEquipME2005({ v1: 15, v2: 5, r1: 5, r2Val: 2, r3: 2, r4: 4 })
  );

  // =========================================================================
  // 3. MỞ RỘNG Q2_BANK (+6 bài Op-Amp từ Đề HK242 Hình 3 & Đề HK192 Hình 3, 5)
  // =========================================================================
  function makeQ2NonInv242({ vin, r1, r2Val, r3 }) {
    const av = 1 + r3 / r2Val;
    const vo = av * vin;
    const i3 = (vo - vin) / r3; // mA
    return {
      id: 'p2_q2', label: 'Câu 2', lo: 'L.O.2.4', points: 2.0,
      figHtml: figImgBox('assets/me2005/hk242_h3.png', 'Hình 2 — Mạch khuếch đại không đảo dùng Op-Amp (Trích Đề ME2005 HK242)'),
      promptHtml: `Cho mạch điện Op-Amp lý tưởng như <strong>Hình 2</strong> (thay nguồn ngõ vào bằng <strong>V<sub>in</sub> = ${vin} V</strong>), với <strong>R1 = ${r1} kΩ</strong>, <strong>R2 = ${r2Val} kΩ</strong>, <strong>R3 = ${r3} kΩ</strong>.<br>Tính hệ số khuếch đại điện áp A<sub>v</sub>, dòng điện hồi tiếp i<sub>R3</sub> qua R3 (mA) và điện áp ngõ ra <strong>V<sub>o</sub></strong> (V).`,
      fields: [
        { key: 'av', label: 'Hệ số khuếch đại A_v', unit: '', answer: rnd2(av), points: 0.75 },
        { key: 'ir3', label: 'Dòng điện qua R3 (mA)', unit: 'mA', answer: rnd2(i3), points: 0.50 },
        { key: 'vo', label: 'Điện áp ngõ ra V_o (V)', unit: 'V', answer: rnd2(vo), points: 0.75 },
      ],
      solutionHtml: `
        <p><strong>1. Hệ số khuếch đại (0.75đ):</strong> Do i<sub>+</sub> = 0 ⇒ V<sub>+</sub> = V<sub>in</sub> = ${vin} V; V<sub>−</sub> = V<sub>o</sub>·R2/(R2+R3) = V<sub>+</sub> ⇒ A<sub>v</sub> = 1 + R3/R2 = 1 + ${r3}/${r2Val} = <strong>${rnd2(av)}</strong>.</p>
        <p><strong>2. Điện áp ngõ ra (0.75đ):</strong> V<sub>o</sub> = A<sub>v</sub>·V<sub>in</sub> = ${rnd2(av)}×${vin} = <strong>${rnd2(vo)} V</strong>.</p>
        <p><strong>3. Dòng qua R3 (0.50đ):</strong> i<sub>R3</sub> = V<sub>−</sub>/R2 = ${vin}/${r2Val}k = <strong>${rnd2(i3)} mA</strong>.</p>`,
    };
  }

  function makeQ2SumNonInv192({ uv1, uv2, r1, r2Val, r3, r4, rn }) {
    // uv1, uv2 in Volts; R in kOhm
    const gPlus = 1 / r2Val + 1 / r3 + 1 / r4;
    const vPlus = (uv1 / r2Val + uv2 / r3) / gPlus;
    const av = 1 + rn / r1;
    const ura = vPlus * av;
    return {
      id: 'p2_q2', label: 'Câu 2', lo: 'L.O.2.4', points: 2.0,
      figHtml: figImgBox('assets/me2005/hk192_h3.png', 'Hình 2 — Mạch cộng không đảo dùng Op-Amp (Trích Đề ME2005 HK192)'),
      promptHtml: `Cho mạch khuếch đại thuật toán như <strong>Hình 2</strong>, biết <strong>U<sub>V1</sub> = ${uv1 * 1000} mV</strong>, <strong>U<sub>V2</sub> = ${uv2 * 1000} mV</strong>, <strong>R1 = ${r1} kΩ</strong>, <strong>R2 = ${r2Val} kΩ</strong>, <strong>R3 = ${r3} kΩ</strong>, <strong>R4 = ${r4} kΩ</strong>, <strong>R<sub>N</sub> = ${rn} kΩ</strong>.<br>Tính điện áp tại ngõ vào không đảo V<sub>+</sub> (V), hệ số khuếch đại không đảo A<sub>v</sub> và điện áp ngõ ra <strong>U<sub>ra</sub></strong> (V).`,
      fields: [
        { key: 'vp', label: 'Điện áp V<sub>+</sub> (V)', unit: 'V', answer: rnd2(vPlus), points: 0.70 },
        { key: 'av', label: 'Hệ số khuếch đại A_v = 1 + R_N/R_1', unit: '', answer: rnd2(av), points: 0.50 },
        { key: 'ura', label: 'Điện áp ngõ ra U_ra (V)', unit: 'V', answer: rnd2(ura), points: 0.80 },
      ],
      solutionHtml: `
        <p><strong>1. Điện áp V<sub>+</sub> (0.70đ):</strong> KCL tại (+): (V<sub>+</sub>−${uv1})/${r2Val} + (V<sub>+</sub>−${uv2})/${r3} + V<sub>+</sub>/${r4} = 0 ⇒ <strong>V<sub>+</sub> = ${rnd2(vPlus)} V</strong>.</p>
        <p><strong>2. Hệ số khuếch đại (0.50đ):</strong> A<sub>v</sub> = 1 + R<sub>N</sub>/R1 = 1 + ${rn}/${r1} = <strong>${rnd2(av)}</strong>.</p>
        <p><strong>3. Điện áp ngõ ra (0.80đ):</strong> U<sub>ra</sub> = A<sub>v</sub>·V<sub>+</sub> = ${rnd2(av)}×${rnd2(vPlus)} = <strong>${rnd2(ura)} V</strong>.</p>`,
    };
  }

  function makeQ2TwoStage192({ uv, r1, r2Val, r3, r4, r5 }) {
    const vp2 = uv * (r2Val / (r2Val + r3));
    const av2 = 1 + r4 / r5;
    const ura = vp2 * av2;
    return {
      id: 'p2_q2', label: 'Câu 2', lo: 'L.O.2.4', points: 2.0,
      figHtml: figImgBox('assets/me2005/hk192_h5.png', 'Hình 2 — Mạch Op-Amp 2 tầng đệm + phân áp + không đảo (Trích Đề ME2005 HK192)'),
      promptHtml: `Cho mạch khuếch đại thuật toán 2 tầng như <strong>Hình 2</strong>, biết <strong>U<sub>V</sub> = ${uv} V</strong>, <strong>R1 = ${r1} kΩ</strong>, <strong>R2 = ${r2Val} kΩ</strong>, <strong>R3 = ${r3} kΩ</strong>, <strong>R4 = ${r4} kΩ</strong>, <strong>R5 = ${r5} kΩ</strong>.<br>Tính điện áp tại chân (+) của IC<sub>2</sub> (V<sub>+2</sub>), hệ số khuếch đại tầng 2 (A<sub>v2</sub>) và điện áp ngõ ra <strong>U<sub>ra</sub></strong> (V).`,
      fields: [
        { key: 'vp2', label: 'Điện áp V<sub>+2</sub> tại chân (+) IC_2 (V)', unit: 'V', answer: rnd2(vp2), points: 0.70 },
        { key: 'av2', label: 'Hệ số khuếch đại tầng 2: A_v2', unit: '', answer: rnd2(av2), points: 0.50 },
        { key: 'ura', label: 'Điện áp ngõ ra U_ra (V)', unit: 'V', answer: rnd2(ura), points: 0.80 },
      ],
      solutionHtml: `
        <p><strong>1. Tầng 1 (IC<sub>1</sub>):</strong> Là mạch đệm (voltage follower) nên V<sub>o1</sub> = U<sub>V</sub> = ${uv} V.</p>
        <p><strong>2. Cầu phân áp R3–R2 (0.70đ):</strong> V<sub>+2</sub> = ${uv}·${r2Val}/(${r2Val}+${r3}) = <strong>${rnd2(vp2)} V</strong>.</p>
        <p><strong>3. Tầng 2 (IC<sub>2</sub>) (1.30đ):</strong> A<sub>v2</sub> = 1 + R4/R5 = 1 + ${r4}/${r5} = <strong>${rnd2(av2)}</strong> ⇒ U<sub>ra</sub> = ${rnd2(vp2)}×${rnd2(av2)} = <strong>${rnd2(ura)} V</strong>.</p>`,
    };
  }

  Q2_BANK.push(
    () => makeQ2NonInv242({ vin: 2, r1: 1, r2Val: 2, r3: 2 }),     // Đúng số liệu Đề HK242 Hình 3!
    () => makeQ2NonInv242({ vin: 1.5, r1: 2, r2Val: 3, r3: 9 }),
    () => makeQ2SumNonInv192({ uv1: 0.4, uv2: 0.5, r1: 20, r2Val: 20, r3: 10, r4: 30, rn: 500 }), // Đề HK192 Hình 3!
    () => makeQ2SumNonInv192({ uv1: 0.6, uv2: 0.3, r1: 10, r2Val: 20, r3: 20, r4: 10, rn: 100 }),
    () => makeQ2TwoStage192({ uv: 0.5, r1: 20, r2Val: 20, r3: 30, r4: 250, r5: 10 }), // Đề HK192 Hình 5!
    () => makeQ2TwoStage192({ uv: 1.2, r1: 10, r2Val: 10, r3: 20, r4: 90, r5: 10 })
  );

  // =========================================================================
  // 4. MỞ RỘNG Q3_BANK (+7 bài từ HK242 Hình 2, HK221 Hình 12, và Máy biến áp + Lực điện động Ch.1 & tr. 24–60)
  // =========================================================================
  function makeQ3PNP_HK242({ vcc, r1, r2Val, r3, r4, ic, veb }) {
    const vB = vcc - veb;
    const vTh = (vcc * r4) / (r1 + r4);
    const rTh = (r1 * r4) / (r1 + r4);
    const iB = (vB - vTh) / (r3 + rTh);
    const iE = ic + iB;
    const vR2 = ic * r2Val;
    const vR4 = vTh + iB * rTh;
    return {
      id: 'p2_q3', label: 'Câu 3', lo: 'L.O.2.4', points: 2.0,
      figHtml: figImgBox('assets/me2005/hk242_h2.png', 'Hình 3 — Mạch Transistor PNP nguồn DC (Trích Đề ME2005 HK242)'),
      promptHtml: `Cho mạch Transistor PNP như <strong>Hình 3</strong> (nguồn <strong>${vcc} V</strong>), với <strong>R1 = ${r1} kΩ</strong>, <strong>R2 = ${r2Val} kΩ</strong>, <strong>R3 = ${r3} kΩ</strong>, <strong>R4 = ${r4} kΩ</strong>, biết <strong>i<sub>C</sub> = ${ic} mA</strong> và <strong>V<sub>EB</sub> = ${veb} V</strong>.<br>Tính dòng điện cực nền i<sub>B</sub> (mA), dòng cực phát i<sub>E</sub> (mA), điện áp rơi V<sub>R2</sub> (V) và V<sub>R4</sub> (V).`,
      fields: [
        { key: 'ib', label: 'Dòng cực nền i_B (mA)', unit: 'mA', answer: rnd2(iB), points: 0.60 },
        { key: 'ie', label: 'Dòng cực phát i_E (mA)', unit: 'mA', answer: rnd2(iE), points: 0.40 },
        { key: 'vr2', label: 'Điện áp rơi V_R2 (V)', unit: 'V', answer: rnd2(vR2), points: 0.50 },
        { key: 'vr4', label: 'Điện áp rơi V_R4 (V)', unit: 'V', answer: rnd2(vR4), points: 0.50 },
      ],
      solutionHtml: `
        <p><strong>1. Thévenin tại nút giữa R1–R4:</strong> V<sub>Th</sub> = ${vcc}·${r4}/(${r1}+${r4}) = ${rnd2(vTh)} V ; R<sub>Th</sub> = ${r1}∥${r4} = ${rnd2(rTh)} kΩ ; V<sub>B</sub> = ${vcc} − ${veb} = ${rnd2(vB)} V.</p>
        <p><strong>2. Dòng i<sub>B</sub> &amp; i<sub>E</sub> (1.00đ):</strong> i<sub>B</sub> = (${rnd2(vB)} − ${rnd2(vTh)}) / (${r3} + ${rnd2(rTh)}) = <strong>${rnd2(iB)} mA</strong> ; i<sub>E</sub> = i<sub>C</sub> + i<sub>B</sub> = <strong>${rnd2(iE)} mA</strong>.</p>
        <p><strong>3. Điện áp V<sub>R2</sub> &amp; V<sub>R4</sub> (1.00đ):</strong> V<sub>R2</sub> = i<sub>C</sub>·R2 = <strong>${rnd2(vR2)} V</strong> ; V<sub>R4</sub> = V<sub>Th</sub> + i<sub>B</sub>·R<sub>Th</sub> = <strong>${rnd2(vR4)} V</strong>.</p>`,
    };
  }

  function makeQ3PNP_HK221({ vcc, r1Ohm, r2Ohm, veb, beta }) {
    const iB_mA = ((vcc - veb) / (r1Ohm + (beta + 1) * r2Ohm)) * 1000;
    const iE_mA = (beta + 1) * iB_mA;
    const vEC = vcc - (iE_mA / 1000) * r2Ohm;
    const modeAns = vEC > 0.2 ? 'Tích cực' : 'Bão hòa';
    return {
      id: 'p2_q3', label: 'Câu 3', lo: 'L.O.2.4', points: 2.0,
      figHtml: figImgBox('assets/me2005/hk221_h12.png', 'Hình 3 — Mạch Transistor PNP có điện trở cực phát R2 (Trích Đề ME2005 HK221)'),
      promptHtml: `Cho mạch điện Transistor PNP như <strong>Hình 3</strong> (nguồn <strong>${vcc} V</strong>), với <strong>R1 = ${r1Ohm} Ω</strong>, <strong>R2 = ${r2Ohm} Ω</strong>, biết <strong>V<sub>EB</sub> = ${veb} V</strong> và <strong>β = ${beta}</strong>.<br>Tính dòng cực nền I<sub>B</sub> (mA), dòng cực phát I<sub>E</sub> (mA), điện áp V<sub>EC</sub> (V) và xác định chế độ làm việc.`,
      fields: [
        { key: 'ib', label: 'Dòng cực nền I_B (mA)', unit: 'mA', answer: rnd2(iB_mA), points: 0.50 },
        { key: 'ie', label: 'Dòng cực phát I_E (mA)', unit: 'mA', answer: rnd2(iE_mA), points: 0.50 },
        { key: 'vec', label: 'Điện áp V_EC (V)', unit: 'V', answer: rnd2(vEC), points: 0.50 },
      ],
      choiceField: { key: 'mode', label: 'Chế độ làm việc của Transistor Q1:', options: ['Tích cực', 'Bão hòa', 'Ngưng dẫn'], answer: modeAns, points: 0.50 },
      solutionHtml: `
        <p><strong>1. KVL vòng E–B–R1 (0.50đ):</strong> ${vcc} = (β+1)I<sub>B</sub>·R2 + V<sub>EB</sub> + I<sub>B</sub>·R1 ⇒ I<sub>B</sub> = (${vcc}−${veb}) / (${r1Ohm} + ${beta+1}×${r2Ohm}) = <strong>${rnd2(iB_mA)} mA</strong>.</p>
        <p><strong>2. Dòng I<sub>E</sub> (0.50đ):</strong> I<sub>E</sub> = (${beta}+1)·I<sub>B</sub> = <strong>${rnd2(iE_mA)} mA</strong>.</p>
        <p><strong>3. Điện áp V<sub>EC</sub> &amp; Chế độ (1.00đ):</strong> V<sub>C</sub> = 0 V ⇒ V<sub>EC</sub> = ${vcc} − I<sub>E</sub>·R2 = <strong>${rnd2(vEC)} V</strong> ⇒ Chế độ <strong>${modeAns}</strong>.</p>`,
    };
  }

  function makeQ3TransformerKCD({ sKva, pKw, u1Kv, i0Pct, p0Kw, conn, iScKa, distM, lenM }) {
    const cosphi = pKw / sKva;
    const i1f = conn === 'Y' ? sKva / (Math.sqrt(3) * u1Kv) : sKva / (3 * u1Kv);
    const i0f_mA = i1f * (i0Pct / 100) * 1000;
    const rmKohm = conn === 'Y' ? (u1Kv * u1Kv) / p0Kw : (3 * u1Kv * u1Kv) / p0Kw;
    const fEd = 2e-7 * ((iScKa * 1000) * (iScKa * 1000) / distM) * lenM;
    return {
      id: 'p2_q3', label: 'Câu 3', lo: 'L.O.2.1', points: 2.0,
      promptHtml: `<strong>Bài toán Máy biến áp 3 pha &amp; Lực điện động thanh dẫn (Tổng hợp ME2005 Ch.1 &amp; tr. 56):</strong><br>a. Một máy biến áp 3 pha sơ cấp đấu <strong>${conn}</strong> có <strong>S<sub>đm</sub> = ${sKva} kVA</strong>, <strong>P<sub>đm</sub> = ${pKw} kW</strong>, <strong>U<sub>1đm</sub> = ${u1Kv} kV</strong>, <strong>i<sub>0</sub>% = ${i0Pct}%</strong>, tổn hao không tải <strong>P<sub>0</sub> = ${p0Kw} kW</strong>. Tính hệ số công suất định mức cos φ<sub>đm</sub>, dòng pha không tải I<sub>0f</sub> (mA) và điện trở nhánh từ hóa R<sub>m</sub> (kΩ).<br>b. Hai thanh dẫn song song dài đặt cách nhau <strong>a = ${distM} m</strong> chịu dòng ngắn mạch <strong>I<sub>1</sub> = I<sub>2</sub> = ${iScKa} kA</strong>. Tính lực điện động F (N) trên đoạn dài <strong>L = ${lenM} m</strong>.`,
      fields: [
        { key: 'cosphi', label: 'Hệ số công suất định mức cos φ_đm', unit: '', answer: rnd2(cosphi), points: 0.40 },
        { key: 'i0f', label: 'Dòng pha không tải I_0f (mA)', unit: 'mA', answer: rnd2(i0f_mA), points: 0.55 },
        { key: 'rm', label: 'Điện trở nhánh từ hóa R_m (kΩ)', unit: 'kΩ', answer: rnd2(rmKohm), points: 0.55 },
        { key: 'fed', label: 'Lực điện động trên đoạn L: F (N)', unit: 'N', answer: rnd2(fEd), points: 0.50 },
      ],
      solutionHtml: `
        <p><strong>1. Hệ số công suất (0.40đ):</strong> cos φ<sub>đm</sub> = P<sub>đm</sub>/S<sub>đm</sub> = ${pKw}/${sKva} = <strong>${rnd2(cosphi)}</strong>.</p>
        <p><strong>2. Dòng pha không tải I<sub>0f</sub> (0.55đ):</strong> Sơ cấp nối ${conn} ⇒ I<sub>1f</sub> = ${conn === 'Y' ? `${sKva}/(√3×${u1Kv})` : `${sKva}/(3×${u1Kv})`} = ${rnd2(i1f)} A ⇒ I<sub>0f</sub> = I<sub>1f</sub>×${i0Pct}% = <strong>${rnd2(i0f_mA)} mA</strong>.</p>
        <p><strong>3. Điện trở từ hóa R<sub>m</sub> (0.55đ):</strong> R<sub>m</sub> = ${conn === 'Y' ? 'U<sub>1đm</sub>²/P<sub>0</sub>' : '3·U<sub>1đm</sub>²/P<sub>0</sub>'} = <strong>${rnd2(rmKohm)} kΩ</strong>.</p>
        <p><strong>4. Lực điện động (0.50đ):</strong> F = 2×10⁻⁷ · (I<sub>1</sub>·I<sub>2</sub> / a) · L = 2×10⁻⁷ × ((${iScKa}×10³)² / ${distM}) × ${lenM} = <strong>${rnd2(fEd)} N</strong>.</p>`,
    };
  }

  Q3_BANK.push(
    () => makeQ3PNP_HK242({ vcc: 12, r1: 10, r2Val: 2.2, r3: 47, r4: 10, ic: 5.4, veb: 0.82 }), // Đúng số liệu Đề HK242!
    () => makeQ3PNP_HK242({ vcc: 15, r1: 10, r2Val: 2, r3: 25, r4: 10, ic: 6.0, veb: 0.7 }),
    () => makeQ3PNP_HK221({ vcc: 15, r1Ohm: 1000, r2Ohm: 470, veb: 0.84, beta: 100 }),           // Đúng số liệu Đề HK221!
    () => makeQ3PNP_HK221({ vcc: 12, r1Ohm: 2000, r2Ohm: 330, veb: 0.7, beta: 100 }),
    () => makeQ3TransformerKCD({ sKva: 86, pKw: 64.5, u1Kv: 47, i0Pct: 7.56, p0Kw: 86, conn: 'Y', iScKa: 15, distM: 0.5, lenM: 5 }),
    () => makeQ3TransformerKCD({ sKva: 25, pKw: 18.75, u1Kv: 35, i0Pct: 4.68, p0Kw: 50, conn: 'Δ', iScKa: 10, distM: 0.4, lenM: 4 }),
    () => makeQ3TransformerKCD({ sKva: 256, pKw: 175, u1Kv: 22, i0Pct: 5.0, p0Kw: 40, conn: 'Y', iScKa: 20, distM: 0.5, lenM: 2.5 })
  );

  // =========================================================================
  // 5. MỞ RỘNG KMAP_BANK (+4 bìa K-Map 4 biến từ Đề HK242 & HK221)
  // =========================================================================
  KMAP_BANK.push(
    {
      prompt: 'Ngõ ra Y bằng 0 tương ứng với các trường hợp 4, 5, 6, 12, 14 (Đề ME2005 HK242 Câu 4). Tất cả các trường hợp còn lại, ngõ ra bằng 1.',
      zeroMinterms: [4, 5, 6, 12, 14],
      answerExpr: "B' + AD + CD",
      answerHtml: 'Y = <span class="bar">B</span> + AD + CD',
      maxLiterals: 5,
      groups: [
        { label: '<span class="bar">B</span> (Cột 00 & 10)', color: 'rgba(52,211,153,0.28)', border: '#34d399', cells: [0,1,2,3,8,9,10,11] },
        { label: 'AD (9,11,13,15)', color: 'rgba(56,189,248,0.28)', border: '#38bdf8', cells: [9,11,13,15] },
        { label: 'CD (3,7,11,15)', color: 'rgba(251,191,36,0.28)', border: '#fbbf24', cells: [3,7,11,15] },
      ],
      explanation: 'Nhóm 8 ô B=0 (<span class="bar">B</span>), nhóm 4 ô AD {9,11,13,15} và nhóm 4 ô CD {3,7,11,15} ⇒ <strong>Y = <span class="bar">B</span> + AD + CD</strong>.',
    },
    {
      prompt: 'Ngõ ra Y bằng 1 tương ứng với các trường hợp 1, 2, 5, 6, 9, 10, 13, 14 (Đề ME2005 HK221 Câu 35). Tất cả các trường hợp còn lại, ngõ ra bằng 0.',
      zeroMinterms: [0, 3, 4, 7, 8, 11, 12, 15],
      answerExpr: "C'D + CD'",
      answerHtml: 'Y = <span class="bar">C</span>D + C<span class="bar">D</span>',
      maxLiterals: 4,
      groups: [
        { label: '<span class="bar">C</span>D (Hàng 01: 1,5,9,13)', color: 'rgba(56,189,248,0.28)', border: '#38bdf8', cells: [1,5,9,13] },
        { label: 'C<span class="bar">D</span> (Hàng 10: 2,6,10,14)', color: 'rgba(251,113,133,0.28)', border: '#fb7185', cells: [2,6,10,14] },
      ],
      explanation: 'Hai hàng ngang CD=01 (<span class="bar">C</span>D) và CD=10 (C<span class="bar">D</span>) ⇒ <strong>Y = <span class="bar">C</span>D + C<span class="bar">D</span> = C ⊕ D</strong>.',
    },
    {
      prompt: 'Ngõ ra Y bằng 0 tương ứng với các trường hợp 0, 2, 8, 10. Tất cả các trường hợp còn lại, ngõ ra bằng 1.',
      zeroMinterms: [0, 2, 8, 10],
      answerExpr: 'B + D',
      answerHtml: 'Y = B + D',
      maxLiterals: 2,
      groups: [
        { label: 'B (Cột 01 & 11)', color: 'rgba(52,211,153,0.28)', border: '#34d399', cells: [4,5,6,7,12,13,14,15] },
        { label: 'D (Hàng 01 & 11)', color: 'rgba(56,189,248,0.28)', border: '#38bdf8', cells: [1,3,5,7,9,11,13,15] },
      ],
      explanation: '4 ô bằng 0 nằm ở 4 góc có B=0, D=0 ⇒ 2 nhóm 8 ô số 1 cho B và D ⇒ <strong>Y = B + D</strong>.',
    },
    {
      prompt: 'Ngõ ra Y bằng 0 tương ứng với các trường hợp 1, 3, 5, 7. Tất cả các trường hợp còn lại, ngõ ra bằng 1.',
      zeroMinterms: [1, 3, 5, 7],
      answerExpr: "A + D'",
      answerHtml: 'Y = A + <span class="bar">D</span>',
      maxLiterals: 2,
      groups: [
        { label: 'A (Cột 11 & 10)', color: 'rgba(52,211,153,0.28)', border: '#34d399', cells: [8,9,10,11,12,13,14,15] },
        { label: '<span class="bar">D</span> (Hàng 00 & 10)', color: 'rgba(251,191,36,0.28)', border: '#fbbf24', cells: [0,2,4,6,8,10,12,14] },
      ],
      explanation: '4 ô bằng 0 có A=0, D=1 ⇒ 2 nhóm 8 ô số 1 cho A và <span class="bar">D</span> ⇒ <strong>Y = A + <span class="bar">D</span></strong>.',
    }
  );
})();
