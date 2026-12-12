// Chương 3: Trang bị điện - điện tử (Bài 11–14) | Lý thuyết rõ ràng, Công thức chuẩn, Hình minh họa SVG & 80 câu hỏi (20 câu/bài)
(function () {
  const M = window.MathFmt;
  window.KNOWLEDGE_MODULES = window.KNOWLEDGE_MODULES || [];

  window.KNOWLEDGE_MODULES.push(
    // ==================== BÀI 11 ====================
    {
      id: 'ch3-b11',
      chapter: 3,
      chapterTitle: 'Chương 3: Trang bị điện - điện tử',
      code: 'Bài 11',
      title: 'An toàn điện, LOTO, Tiêu chuẩn & Bản vẽ IEC',
      sourceFile: 'Lecture 11-Electrical Equipment.pdf (L11)',
      duration: '30 phút',
      summary: '6 mối nguy điện, Tháp kiểm soát 5 tầng, Điện giật & Hồ quang (NFPA 70E), Nối đất PE & Đẳng thế, RCD/RCCB/RCBO/GFCI, Quy trình LOTO 7 bước, QCVN/TCVN/IEC & Bản vẽ IEC 61082-1.',
      sections: [
        {
          heading: '1. 6 Mối nguy điện, Tháp kiểm soát 5 tầng, Điện giật & Hồ quang (NFPA 70E)',
          ref: 'Trang 4–19 - L11',
          html: `
            <div class="diagram-slot" data-svg="safetyPyramidRcd"></div>
            <p>An toàn điện công nghiệp tuân theo <strong>Tháp kiểm soát 5 tầng</strong>: ưu tiên cao nhất là <strong>Loại bỏ mối nguy (Cắt điện + LOTO)</strong> và phương án bảo vệ cuối cùng mới là đồ bảo hộ cá nhân <strong>PPE</strong>.</p>
            <div class="key-concept-grid">
              <div class="concept-box">
                <div class="c-title">6 Nhóm Mối nguy &amp; Ngưỡng Điện giật AC 50/60 Hz</div>
                (1) Điện giật, (2) Tia hồ quang (~80% tai nạn điện), (3) Nổ hồ quang, (4) Cháy do điện, (5) Tự khởi động bất ngờ, (6) Năng lượng tích trữ (tụ DC-Link VFD, lò xo, tải treo).<br>
                • <strong>1 mA:</strong> cảm nhận tê nhẹ → <strong>5 mA:</strong> ngưỡng cắt GFCI → <strong>10–20 mA:</strong> co cứng cơ không buông được → <strong>100–200 mA:</strong> rung thất tim (tử vong)!<br>
                • <em>Định luật Ohm qua người:</em> I = U / R (220 V: da khô 10 kΩ → 22 mA; da ướt 1 kΩ → 220 mA!).
              </div>
              <div class="concept-box warn">
                <div class="c-title">Sự cố Hồ quang (Arc Flash) &amp; Ranh giới Tiếp cận</div>
                • Dòng sự cố hồ quang (<em>Arcing Fault</em>) nhỏ hơn ngắn mạch cứng (<em>Bolted Fault</em>) → CB cắt chậm hơn → <strong>tổng năng lượng nhiệt (cal/cm<sup>2</sup>) có thể cao hơn rất nhiều!</strong><br>
                • <strong>NFPA 70E (400 V AC, cố định):</strong> Limited Approach = <strong>1.0 m</strong>; Restricted Approach = <strong>0.3 m</strong>.<br>
                • <strong>EN 50110-1:2023 (≤ 1 kV):</strong> Vùng lân cận D<sub>V</sub> = <strong>0.30 m</strong>.
              </div>
            </div>`
        },
        {
          heading: '2. Sơ đồ Nối đất TT/TN/IT, RCD/RCCB/RCBO, Quy trình LOTO 7 bước & Tiêu chuẩn IEC',
          ref: 'Trang 20–66 - L11',
          html: `
            <div class="diagram-slot" data-svg="earthingSystemsDiagram"></div>
            <div class="formula-visual">
              <div class="fv-head">
                <span class="fv-title">Nguyên lý Bảo vệ Chống dòng rò (RCD / RCCB / RCBO / GFCI)</span>
                <span class="fv-badge">Biến dòng tổng ZCT phát hiện dòng rò xuống đất</span>
              </div>
              <div class="fv-eq">
                <div class="math-expr">I<sub>Δ</sub> = |I<sub>L</sub> − I<sub>N</sub>| ≥ I<sub>Δn</sub> &nbsp;⇒&nbsp; CẮT MẠCH NGAY (&lt; 30–40 ms)</div>
              </div>
              <div class="fv-vars">
                <span class="var-chip"><strong>RCCB:</strong> chỉ chống dòng rò (30 mA bảo vệ người; 300 mA chống cháy)</span>
                <span class="var-chip"><strong>RCBO = RCCB + MCB:</strong> tích hợp rò + quá tải + ngắn mạch</span>
                <span class="var-chip"><strong>GFCI (Bắc Mỹ):</strong> ngưỡng siêu nhạy ~5 mA</span>
              </div>
              <div class="fv-tip">💡 <strong>Cấm dùng riêng đất tự nhiên làm đường hồi dòng sự cố:</strong> Trở kháng đất quá cao khiến CB không cắt kịp! Luôn phải có dây nối đất bảo vệ PE/EGC trở kháng thấp và liên kết đẳng thế.</div>
            </div>
            <div class="step-flow">
              <div class="step-node"><span class="step-num">LOTO 1–3</span><strong>Chuẩn bị – Dừng – Cô lập</strong>Thông báo, dừng máy bình thường, cắt cầu dao/CB tổng (STOP/E-STOP KHÔNG thay thế LOTO!).</div>
              <div class="step-node"><span class="step-num">LOTO 4–5</span><strong>Khóa thẻ &amp; Xả năng lượng</strong>Gắn ổ khóa cá nhân + thẻ; xả tụ DC-Link VFD (5–10 phút), xả khí nén, chèn tải treo.</div>
              <div class="step-node"><span class="step-num">LOTO 6–7</span><strong>Đo 0 V (Live–Dead–Live)</strong>Đo kiểm xác nhận 0 V mới được làm việc; hoàn tất mới tháo khóa. Reset E-STOP cấm tự chạy lại!</div>
            </div>
            <ul class="bullet-list">
              <li><strong>Pháp lý &amp; Tiêu chuẩn IEC:</strong> <strong>QCVN</strong> (bắt buộc) vs. <strong>TCVN</strong> (tự nguyện trừ khi viện dẫn). <strong>IEC 60204-1</strong> (An toàn điện máy móc), <strong>IEC 60364</strong> (Lắp đặt hạ áp), <strong>IEC 60529</strong> (Cấp IP), <strong>IEC 60947</strong> (Khí cụ đóng cắt), <strong>IEC 60034</strong> (Động cơ quay), <strong>IEC 61800</strong> (VFD), <strong>IEC 61082-1</strong> (Bản vẽ: Nguyên lý <em>Schematic</em> vs. Đấu dây <em>Wiring/Connection</em>).</li>
            </ul>`
        }
      ],
      quiz: [
        // 10 Lý thuyết
        { type: 'theory', svg: { fn: 'safetyPyramidRcd' }, q: 'Trong Tháp kiểm soát mối nguy an toàn điện, biện pháp nào có hiệu quả CAO NHẤT và biện pháp nào là phương án CUỐI CÙNG?', options: ['Cao nhất: Loại bỏ (Elimination / cắt điện & LOTO) — Cuối cùng: Bảo hộ cá nhân (PPE)', 'Cao nhất: PPE — Cuối cùng: Loại bỏ', 'Cao nhất: Cảnh báo hành chính — Cuối cùng: Cách điện', 'Tất cả ngang nhau'], ans: 0, exp: 'Thứ tự: Loại bỏ → Thay thế → Kỹ thuật → Hành chính → PPE (Trang 5 - L11).' },
        { type: 'theory', q: 'Tại sao sự cố hồ quang (Arcing Fault) có thể gây năng lượng nhiệt (Incident Energy) NGUY HIỂM HƠN sự cố ngắn mạch cứng (Bolted Fault)?', options: ['Vì dòng hồ quang thường nhỏ hơn dòng ngắn mạch cứng khiến thiết bị bảo vệ cắt chậm hơn, kéo dài thời gian cháy hồ quang', 'Vì dòng hồ quang luôn bằng vô cùng', 'Vì CB cắt nhanh gấp 10 lần khi có hồ quang', 'Vì hồ quang không sinh nhiệt'], ans: 0, exp: 'Thời gian tồn tại hồ quang t kéo dài làm tổng năng lượng ∫P dt tăng vọt (Trang 10–12 - L11).' },
        { type: 'theory', q: 'Sự khác biệt cơ bản giữa RCCB và RCBO là:', options: ['RCCB chỉ bảo vệ dòng rò (phải ghép thêm MCB/MCCB); RCBO tích hợp cả chống dòng rò, quá tải và ngắn mạch', 'RCBO chỉ chống dòng rò', 'RCCB cắt ở 5 mA còn RCBO cắt ở 500 A', 'Không khác nhau'], ans: 0, exp: 'RCBO = RCCB + MCB trong một thiết bị duy nhất (Trang 30–32 - L11).' },
        { type: 'theory', q: 'Vì sao đất tự nhiên KHÔNG được phép dùng làm đường hồi dòng sự cố chạm đất duy nhất?', options: ['Vì trở kháng đất quá cao khiến dòng sự cố không đủ lớn để cắt nhanh CB/cầu chì, duy trì điện áp nguy hiểm trên vỏ máy', 'Vì đất dẫn điện quá mạnh', 'Vì đất chỉ dẫn dòng DC', 'Vì không đóng cọc tiếp địa được'], ans: 0, exp: 'Phải có dây PE/EGC trở kháng thấp hồi về trung tính nguồn (Trang 26–28 - L11).' },
        { type: 'theory', q: 'Tiêu chuẩn quốc tế nào quy định về "An toàn máy móc — Trang bị điện của máy" và tiêu chuẩn nào quy định về "Hệ truyền động tốc độ điều chỉnh (VFD)"?', options: ['IEC 60204-1 và IEC 61800', 'IEC 60529 và IEEE 754', 'IEC 60034 và IEC 60079', 'NFPA 70E và QCVN'], ans: 0, exp: 'IEC 60204-1 = An toàn điện máy móc; IEC 61800 = VFD (Trang 50–51 - L11).' },
        { type: 'theory', q: 'Sự khác nhau về tính pháp lý giữa QCVN và TCVN tại Việt Nam là:', options: ['QCVN (Quy chuẩn kỹ thuật) có tính bắt buộc áp dụng; TCVN (Tiêu chuẩn) tự nguyện áp dụng trừ khi được viện dẫn bắt buộc', 'TCVN bắt buộc còn QCVN tự nguyện', 'Cả hai đều chỉ mang tính tham khảo', 'Chỉ áp dụng cho điện áp trên 110 kV'], ans: 0, exp: 'QCVN mang tính bắt buộc pháp lý; TCVN là tiêu chuẩn kỹ thuật (Trang 47 - L11).' },
        { type: 'theory', q: 'Theo quy chuẩn an toàn máy móc, sau khi nhấn nút Dừng khẩn cấp (E-Stop) và sau đó vặn trả (reset) nút E-Stop về vị trí ban đầu, máy phải phản ứng thế nào?', options: ['KHÔNG được tự động khởi động lại; người vận hành phải chủ động nhấn lại lệnh START', 'Tự động chạy lại ngay lập tức', 'Ngắt toàn bộ nguồn biến áp tổng', 'Tự xả tụ DC-link trong 0.1 s'], ans: 0, exp: 'Reset E-Stop tuyệt đối không được gây tự khởi động ngoài ý muốn (Trang 40 - L11).' },
        { type: 'theory', q: 'Trong 6 mối nguy điện công nghiệp, đâu là ví dụ điển hình của mối nguy "Năng lượng tích trữ (Stored Energy)" trong tủ biến tần đã tắt nguồn?', options: ['Điện áp cao vẫn tích trữ trong dàn tụ điện DC-Link của biến tần trong nhiều phút sau khi cắt CB', 'Đèn LED báo nguồn bị cháy', 'Cửa tủ mở rộng', 'Tiếng ồn quạt làm mát'], ans: 0, exp: 'Tụ DC-Link của biến tần có thể giữ 540–700 V DC sau khi cắt nguồn → phải chờ xả và đo xác nhận 0 V (Trang 36 - L11).' },
        { type: 'theory', q: 'Phân biệt Bản vẽ Nguyên lý (Schematic Diagram) và Bản vẽ Đấu dây (Wiring / Connection Diagram):', options: ['Bản vẽ Nguyên lý thể hiện logic điều khiển & quan hệ chức năng; Bản vẽ Đấu dây thể hiện vị trí vật lý dây nối và số đầu cốt/terminal', 'Bản vẽ Nguyên lý chỉ dùng cho cơ khí', 'Hai bản vẽ giống hệt nhau', 'Bản vẽ Đấu dây không ghi số chân terminal'], ans: 0, exp: 'Schematic nhấn mạnh logic mạch; Wiring nhấn mạnh thi công kết nối thực tế (Trang 55–56 - L11).' },
        { type: 'theory', q: 'Thiết bị chống dòng rò GFCI (chuẩn Bắc Mỹ) cắt mạch bảo vệ người ở ngưỡng dòng rò khoảng bao nhiêu?', options: ['≈ 5 mA', '300 mA', '100 mA', '16 A'], ans: 0, exp: 'GFCI tác động ở ngưỡng ~5 mA (trước ngưỡng co cứng cơ 10–20 mA) (Trang 8, 32 - L11).' },
        // 10 Bài tập tình huống / tính toán
        { type: 'exercise', q: '[Ví dụ Slide Trang 7 - L11] Một người chạm trực tiếp nguồn 220 V AC. Khi da khô (R = 10,000 Ω) và khi da ướt (R = 1,000 Ω), dòng điện qua người lần lượt là:', options: ['22 mA (co cơ không buông được) và 220 mA (rung thất tim, tử vong)', '2.2 mA và 22 mA', '220 mA và 2.2 A', '0.22 mA và 2.2 mA'], ans: 0, exp: 'I_khô = 220/10,000 = 22 mA; I_ướt = 220/1,000 = 220 mA (Trang 7–8 - L11).' },
        { type: 'exercise', q: 'Theo bảng NFPA 70E (2024), tủ điều khiển động cơ 400 V AC (dải 151–750 V, phần mang điện cố định) có ranh giới Limited Approach và Restricted Approach là:', options: ['Limited = 1.0 m ; Restricted = 0.3 m', 'Limited = 3.0 m ; Restricted = 1.5 m', 'Limited = 0.3 m ; Restricted = 0.1 m', 'Không quy định ranh giới'], ans: 0, exp: 'Dải 151–750 V AC (cố định): Limited = 1.0 m, Restricted = 0.3 m tính từ phần mang điện hở (Trang 15 - L11).' },
        { type: 'exercise', svg: { fn: 'safetyPyramidRcd' }, q: 'Một mạch 1 pha qua RCBO có I_Δn = 30 mA đang mang dòng dây pha I_L = 10.04 A và dòng dây trung tính về I_N = 10.00 A. Dòng dư I_Δ bằng bao nhiêu và RCBO xử lý thế nào?', options: ['I_Δ = 40 mA > 30 mA ⇒ RCBO tác động CẮT MẠCH', 'I_Δ = 40 mA < 10 A ⇒ không cắt', 'I_Δ = 4 mA ⇒ không cắt', 'Chỉ cắt khi I_L > 16 A'], ans: 0, exp: 'I_Δ = |10.04 − 10.00| = 0.04 A = 40 mA > 30 mA ⇒ RCBO cắt bảo vệ người (Trang 33 - L11).' },
        { type: 'exercise', q: 'Trong mạch 1 pha có rò điện xuống vỏ máy 15 mA (I_L = 8.015 A, I_N = 8.000 A), thiết bị nào sau đây chắc chắn CẮT MẠCH để bảo vệ người chạm vỏ?', options: ['GFCI (ngưỡng 5 mA)', 'MCB 16 A thông thường', 'RCCB chống cháy 300 mA', 'Cầu chì 20 A'], ans: 0, exp: '15 mA vượt ngưỡng 5 mA của GFCI nhưng quá nhỏ đối với MCB 16 A hay RCCB 300 mA (Trang 29–33 - L11).' },
        { type: 'exercise', q: 'Khi bảo trì thay Contactor trong tủ MCC 400 V, theo thứ tự ưu tiên của Tháp kiểm soát, bước xử lý ĐÚNG NHẤT là:', options: ['Cắt nguồn, thực hiện đủ 7 bước LOTO và đo kiểm xác nhận 0 V trước khi thao tác (Loại bỏ mối nguy)', 'Đeo găng tay cao su và thay trực tiếp khi tủ đang có điện', 'Chỉ cần bấm nút STOP trên mặt tủ rồi tháo dây', 'Cử thêm 1 người đứng quan sát trong khi làm sống'], ans: 0, exp: 'Luôn ưu tiên Loại bỏ (cắt điện + LOTO + xác nhận 0 V) thay vì dựa vào PPE làm sống (Trang 5, 37 - L11).' },
        { type: 'exercise', q: 'Trong quy trình LOTO 7 bước cho tủ biến tần VFD 400 V, bước 5 (ngay sau khóa/treo thẻ và trước khi đo kiểm 0 V) là gì?', options: ['Xả toàn bộ năng lượng tích trữ (chờ xả tụ DC-link biến tần, xả khí nén/lò xo/chặn tải treo)', 'Nhấn nút START kiểm tra', 'Tháo dây tiếp địa PE', 'Bật lại CB tổng'], ans: 0, exp: 'Bước 5 là Release of Stored Energy (Trang 36–37 - L11).' },
        { type: 'exercise', q: 'Một người làm việc trong môi trường ẩm ướt (R_cơ thể ≈ 1000 Ω) chạm vào nguồn DC 48 V an toàn (Nano-grid < 60 V). Dòng điện qua cơ thể xấp xỉ:', options: ['48 mA (nhưng ở da khô ~100 kΩ chỉ 0.48 mA — an toàn hơn rất nhiều so với 220 V)', '4.8 A', '480 mA', '0.048 mA'], ans: 0, exp: 'I = U/R = 48 / 1000 = 0.048 A = 48 mA (vì vậy môi trường ướt càng cần điện áp cực thấp SELV & cách ly) (Trang 6–7 - L11).' },
        { type: 'exercise', q: 'Kỹ thuật viên đang kiểm tra cháy tủ điện đang mang điện 400 V. Bước phản ứng nào sau đây là SAI NGUY HIỂM?', options: ['Dùng nước hoặc bình bọt dẫn điện xịt thẳng vào tủ điện đang có điện', 'Bấm chuông báo cháy và sơ tán người', 'Cô lập nguồn điện từ xa nếu an toàn', 'Dùng bình CO₂/bột khô phù hợp khi đã được huấn luyện'], ans: 0, exp: 'Tuyệt đối không dùng chất chữa cháy dẫn điện (nước, bọt) trên thiết bị đang mang điện (Trang 45 - L11).' },
        { type: 'exercise', q: 'Theo chuẩn EN 50110-1:2023 (Châu Âu), ở cấp điện áp ≤ 1 kV AC, khoảng cách ranh giới vùng lân cận (Vicinity Limit D_V) bằng bao nhiêu?', options: ['0.30 m', '1.12 m', '1.38 m', '3.00 m'], ans: 0, exp: 'Bảng EN 50110-1:2023 cho ≤ 1 kV: D_L = không tiếp xúc, D_V = 0.30 m (Trang 17 - L11).' },
        { type: 'exercise', q: 'Trên bản vẽ tủ điện công nghiệp, kỹ thuật viên thấy các ký hiệu chuẩn IEC: `-Q1`, `-KM1`, `-F1` và các chân `1/L1–6/T3`, `95-96`. Tài liệu nào hướng dẫn chính xác từng dây đấu vào chân này?', options: ['Bản vẽ Đấu dây (Connection / Wiring Diagram — IEC 61082-1 mục 7.5)', 'Sơ đồ khối (Overview Diagram)', 'Bản vẽ bố trí mặt bằng nhà máy', 'Biểu đồ chuỗi thời gian'], ans: 0, exp: 'Wiring/Connection Diagram chỉ rõ kết nối vật lý và số terminal (Trang 55, 63–66 - L11).' }
      ]
    },

    // ==================== BÀI 12 ====================
    {
      id: 'ch3-b12',
      chapter: 3,
      chapterTitle: 'Chương 3: Trang bị điện - điện tử',
      code: 'Bài 12',
      title: 'Khí cụ Đóng ngắt, Bảo vệ & Tính chọn Hệ thống',
      sourceFile: 'Lecture 12-Electrical Equipment - Cont.pdf (L12)',
      duration: '35 phút',
      summary: 'Công tắc, Nút nhấn, Đèn báo IEC, Rơ-le/SSR/Timer TON-TOF, Contactor AC/DC (vòng ngắn mạch, AC-1/AC-3/AC-4), Rơ-le nhiệt Class 10/20/30, MCB B/C/D, Chế độ IEC S1–S10, Dải công suất chuẩn & Tính chọn động cơ – bảo vệ.',
      sections: [
        {
          heading: '1. Khí cụ Điều khiển, Rơ-le, Timer TON/TOF, Contactor AC/DC & Aptomat',
          ref: 'Trang 4–41 & 46–49 - L12',
          html: `
            <div class="key-concept-grid">
              <div class="concept-box">
                <div class="c-title">Contactor AC vs. DC &amp; Cấp sử dụng IEC</div>
                • Lõi từ AC ghép <strong>lá thép mỏng</strong> (giảm dòng xoáy Foucault) + có <strong>vòng ngắn mạch (Shading Coil)</strong> chống rung ù 100 Hz; lõi DC bằng thép đặc. Dải áp cuộn hút tin cậy: <strong>85%–110% U<sub>đm</sub></strong>. <strong>Không giũa lớp oxit bạc</strong> trên tiếp điểm!<br>
                • Cấp sử dụng: <strong>AC-1</strong> (tải trở thuần), <strong>AC-3</strong> (động cơ lồng sóc, I<sub>kđ</sub> = 5–8 I<sub>n</sub>), <strong>AC-4</strong> (nhấp nhả/hãm ngược cực nặng).
              </div>
              <div class="concept-box">
                <div class="c-title">Rơ-le quá tải (OL) &amp; Đường đặc tuyến cắt từ MCB</div>
                • Lớp cắt OL (tại 600% FLA): <strong>Class 10</strong> (≤ 10 s), <strong>Class 20</strong> (≤ 20 s), <strong>Class 30</strong> (≤ 30 s — quạt/máy nghiền quán tính lớn).<br>
                • MCB cắt tức thời: <strong>Curve B</strong> (3–5 I<sub>n</sub> — tải trở), <strong>Curve C</strong> (5–10 I<sub>n</sub> — thông dụng), <strong>Curve D</strong> (10–20 I<sub>n</sub> — động cơ lớn, máy hàn, biến áp).
              </div>
            </div>
            <ul class="bullet-list">
              <li><strong>Định mức AC luôn cao hơn DC:</strong> Dòng AC qua 0 hai lần/chu kỳ giúp dễ dập hồ quang hơn dòng DC liên tục.</li>
              <li><strong>Đèn báo IEC 60204-1:</strong> <strong>ĐỎ = Khẩn cấp / Lỗi Trip</strong>; <strong>XANH LÁ = Bình thường / Đang chạy</strong>.</li>
              <li><strong>Timer &amp; MPCB:</strong> <strong>TON</strong> (trễ đóng, nhả ngay); <strong>TOF</strong> (đóng ngay, trễ nhả). <strong>MPCB</strong> tích hợp ngắn mạch + quá tải + bảo vệ mất pha chuyên cho động cơ.</li>
            </ul>`
        },
        {
          heading: '2. Chế độ làm việc IEC (S1–S10) & Quy trình Tính chọn Động cơ – Bảo vệ',
          ref: 'Trang 42–55 - L12 & Bài tập số 3 (Bài 1 & Bài 6)',
          html: `
            <div class="diagram-slot" data-svg="conveyorMotorDiagram"></div>
            <div class="formula-visual">
              <div class="fv-head">
                <span class="fv-title">Chuỗi Công thức Tính chọn Công suất Động cơ, Tỉ số truyền &amp; Bảo vệ Nhánh</span>
                <span class="fv-badge">Trọng tâm L12 &amp; Bài tập số 3 (Bài 6)</span>
              </div>
              <div class="fv-eq">
                <div class="math-expr">P<sub>L</sub> = F · v &nbsp;⇒&nbsp; P<sub>m</sub> = ${M.frac('P<sub>L</sub>', 'η<sub>t</sub>')} &nbsp;⇒&nbsp; P<sub>sel</sub> = K<sub>s</sub> · P<sub>m</sub> &nbsp;&nbsp;|&nbsp;&nbsp; T = ${M.frac('9550 · P<sub>kW</sub>', 'n')} [N·m]</div>
                <div class="math-expr">I<sub>n</sub> = ${M.frac('P<sub>2</sub>', M.sqrt('3') + ' · U<sub>L</sub> · η<sub>m</sub> · cosφ')} &nbsp;|&nbsp; I<sub>k</sub> ≈ ${M.frac('U<sub>L</sub>', M.sqrt('3') + ' · |Z<sub>eq</sub>|')} &nbsp;|&nbsp; I<sub>B</sub> ≤ I<sub>n</sub> ≤ I<sub>Z</sub> &nbsp;|&nbsp; I<sup>2</sup>t ≤ k<sup>2</sup>S<sup>2</sup></div>
              </div>
              <div class="fv-vars">
                <span class="var-chip"><strong>Dải IEC chuẩn (kW):</strong> 0.37 – 0.55 – 0.75 – 1.1 – 1.5 – 2.2 – 3.0 – 4.0 – 5.5 – 7.5 – 11 – 15...</span>
                <span class="var-chip"><strong>Tốc độ tang:</strong> n<sub>t</sub> = 60v / (πD) ; tỉ số truyền i = n<sub>m</sub> / n<sub>t</sub></span>
                <span class="var-chip"><strong>Chế độ IEC:</strong> S1 (Liên tục), S2 (Ngắn hạn), S3 (Ngắn hạn lặp lại CDF%)</span>
              </div>
            </div>
            <div class="worked-example">
              <div class="we-head">🧪 Ví dụ minh họa — Tính chọn Động cơ Băng tải &amp; Bảo vệ ngắn mạch (Slide 44–51 L12)</div>
              <div class="we-problem">Băng tải lực cản F = 1500 N, tốc độ v = 0.8 m/s, hiệu suất truyền η<sub>t</sub> = 0.85, hệ số dự phòng K<sub>s</sub> = 1.15, tang D = 0.20 m, động cơ 4 cực n<sub>m</sub> = 1450 rpm (400 V, η<sub>m</sub> = 0.85, cosφ = 0.80, |Z<sub>eq</sub>| = 0.04 Ω). Chọn động cơ, tỉ số truyền và kiểm tra I<sub>k</sub>.</div>
              <ol class="we-steps">
                <li><strong>Công suất tải &amp; động cơ:</strong> P<sub>L</sub> = 1500 × 0.8 = 1.20 kW ⇒ P<sub>m</sub> = 1.20 / 0.85 = 1.412 kW ⇒ P<sub>sel</sub> = 1.15 × 1.412 = 1.624 kW → <strong>chọn động cơ chuẩn 2.2 kW</strong>.</li>
                <li><strong>Tốc độ tang &amp; tỉ số truyền:</strong> n<sub>t</sub> = 60×0.8 / (π×0.20) ≈ 76.4 rpm ⇒ i = 1450 / 76.4 ≈ <strong>19 : 1</strong>; Mô-men T<sub>n</sub> = 9550×2.2 / 1450 ≈ <strong>14.49 N·m</strong>.</li>
                <li><strong>Dòng định mức &amp; ngắn mạch:</strong> I<sub>n</sub> = 2200 / (√3 × 400 × 0.85 × 0.80) ≈ <strong>4.67 A</strong>; I<sub>k</sub> = 400 / (√3 × 0.04) ≈ <strong>5.77 kA</strong> → chọn CB có I<sub>cu</sub> ≥ 10 kA!</li>
              </ol>
              <div class="we-ans">Kết quả: Động cơ 2.2 kW • i ≈ 19:1 • I<sub>n</sub> = 4.67 A • I<sub>k</sub> = 5.77 kA</div>
            </div>`
        }
      ],
      quiz: [
        // 10 Lý thuyết
        { type: 'theory', q: 'Tại sao trên cùng một công tắc ở cùng điện áp, định mức dòng xoay chiều (AC) luôn cao hơn dòng một chiều (DC)?', options: ['Vì dòng AC đi qua điểm 0 hai lần mỗi chu kỳ giúp dễ dập hồ quang khi mở tiếp điểm', 'Vì dòng DC có tần số cao hơn', 'Vì tiếp điểm hợp kim bạc chỉ dẫn AC', 'Vì tải AC không có điện cảm'], ans: 0, exp: 'Dòng DC liên tục + tải cảm tạo hồ quang rất khó dập tắt (Trang 5, 28 - L12).' },
        { type: 'theory', q: 'Vòng ngắn mạch (Shading Coil) trên mặt cực từ Contactor AC có nhiệm vụ gì?', options: ['Tạo từ thông lệch pha giữ chặt phần ứng khi dòng AC qua 0, chống rung và tiếng kêu ù', 'Dập hồ quang tiếp điểm động lực', 'Tăng khả năng cắt ngắn mạch', 'Đo dòng quá tải'], ans: 0, exp: 'Shading Coil duy trì lực hút liên tục tránh rung 100 Hz (Trang 26 - L12).' },
        { type: 'theory', q: '[BT số 3 - Bài 1] Theo tiêu chuẩn IEC 60034-1, chế độ làm việc S1 và S3 của động cơ điện lần lượt là:', options: ['S1: Liên tục (Continuous) ; S3: Ngắn hạn lặp lại (Intermittent periodic)', 'S1: Ngắn hạn ; S3: Liên tục', 'S1: Hãm tái sinh ; S3: Khởi động Sao', 'S1: Chạy không tải ; S3: Quá tải'], ans: 0, exp: 'S1 là liên tục đạt cân bằng nhiệt; S2 ngắn hạn; S3 ngắn hạn lặp lại theo hệ số tiếp điện CDF% (BT3 Bài 1).' },
        { type: 'theory', q: 'Cấp sử dụng IEC của Contactor dùng cho tải điện trở lò sưởi và khởi động/dừng bình thường động cơ lồng sóc 3 pha lần lượt là:', options: ['AC-1 và AC-3', 'AC-3 và AC-1', 'AC-4 và DC-1', 'DC-3 và AC-1'], ans: 0, exp: 'AC-1 cho tải thuần trở; AC-3 cho khởi động/dừng động cơ lồng sóc (Trang 30 - L12).' },
        { type: 'theory', q: 'Phân biệt nguyên lý hoạt động của Rơ-le thời gian TON (ON-Delay) và TOF (OFF-Delay):', options: ['TON trễ thời gian T rồi mới đóng ngõ ra (nhả ngay khi mất nguồn); TOF đóng ngay khi cấp tín hiệu và giữ thêm T giây mới nhả sau khi mất tín hiệu', 'TON đóng ngay, TOF trễ đóng', 'Cả hai giống hệt nhau', 'TON chỉ dùng cho DC'], ans: 0, exp: 'TON = trễ đóng; TOF = trễ nhả (Trang 22 - L12).' },
        { type: 'theory', q: 'Tại sao KHÔNG ĐƯỢC dùng giũa kim loại mài phẳng lớp oxit màu đen bám trên tiếp điểm hợp kim bạc của Contactor?', options: ['Vì lớp oxit bạc vẫn dẫn điện rất tốt; giũa sẽ làm mất lớp mạ hợp kim bạc quý và hư tiếp điểm', 'Vì lớp oxit bạc cứng hơn kim cương', 'Vì tiếp điểm làm bằng nhựa', 'Vì sẽ làm tăng dòng định mức quá cao'], ans: 0, exp: 'Oxit bạc dẫn điện tốt nên chỉ cần vệ sinh nhẹ, không giũa tiếp điểm (Trang 25 - L12).' },
        { type: 'theory', q: 'Tại sao Rơ-le quá tải (Overload Relay) Class 30 được chọn cho quạt công nghiệp cánh quán tính lớn thay vì Class 10?', options: ['Vì Class 30 cho phép thời gian khởi động kéo dài tới ≤ 30 giây ở 600% FLA mà không cắt nhầm', 'Vì Class 30 cắt nhanh hơn Class 10', 'Vì Class 30 chịu điện áp 30 kV', 'Vì Class 10 không bảo vệ quá tải'], ans: 0, exp: 'Tải quán tính lớn cần thời gian tăng tốc dài nên dùng Class 20 hoặc Class 30 (Trang 36 - L12).' },
        { type: 'theory', q: 'Đường đặc tuyến cắt từ Curve D trên MCB có ngưỡng cắt tức thời là bao nhiêu và thích hợp cho loại tải nào?', options: ['10–20 I_n — tải có dòng khởi động rất lớn (động cơ lớn, máy hàn, biến áp, tụ bù)', '3–5 I_n — chiếu sáng và tải trở', '5–10 I_n — tải dân dụng thông thường', '1.1–1.45 I_n — chống dòng rò'], ans: 0, exp: 'Curve B: 3–5 I_n; Curve C: 5–10 I_n; Curve D: 10–20 I_n (Trang 49 - L12).' },
        { type: 'theory', q: 'Theo quy ước màu đèn báo hiện đại IEC 60204-1 / IEC 60073, màu ĐỎ và màu XANH LÁ biểu thị trạng thái gì?', options: ['Đỏ: Khẩn cấp / Nguy hiểm / Lỗi Trip ; Xanh lá: Bình thường / Sẵn sàng / Đang chạy', 'Đỏ: Đang chạy bình thường ; Xanh lá: Dừng an toàn', 'Đỏ: Chế độ Auto ; Xanh lá: Mất pha', 'Tùy ý nhà sản xuất chọn'], ans: 0, exp: 'Chuẩn IEC 60204-1 hiện đại dành riêng màu Đỏ cho khẩn cấp/lỗi (Trang 11 - L12).' },
        { type: 'theory', q: 'Dải điện áp làm việc tin cậy của cuộn hút Contactor theo tiêu chuẩn thường nằm trong khoảng nào so với điện áp định mức U_đm?', options: ['85% đến 110% U_đm', '50% đến 150% U_đm', '99% đến 101% U_đm', '10% đến 90% U_đm'], ans: 0, exp: 'Cuộn hút Contactor thiết kế vận hành ổn định trong khoảng 85%–110% U_đm (Trang 25 - L12).' },
        // 10 Bài tập (có hình SVG từ L12 & Bài tập số 3!)
        { type: 'exercise', svg: { fn: 'conveyorMotorDiagram', args: { f: '1500 N', v: '0.8 m/s', eta: '0.85', d: '0.20 m' } }, q: '[Slide Trang 44–45 - L12] Quan sát hệ băng tải trên (F = 1500 N, v = 0.8 m/s, η_t = 0.85, K_s = 1.15, D = 0.20 m, n_m = 1450 rpm). Công suất chọn sơ bộ P_sel và động cơ chuẩn nên chọn là:', options: ['P_sel = 1.624 kW → chọn động cơ chuẩn 2.2 kW', 'P_sel = 1.20 kW → chọn 1.5 kW', 'P_sel = 2.50 kW → chọn 3.0 kW', 'P_sel = 0.95 kW → chọn 1.1 kW'], ans: 0, exp: 'P_L = 1.20 kW ⇒ P_m = 1.20/0.85 = 1.412 kW ⇒ P_sel = 1.15×1.412 = 1.624 kW → chọn chuẩn 2.2 kW (Trang 44–45 - L12).' },
        { type: 'exercise', svg: { fn: 'conveyorMotorDiagram', args: { f: '1500 N', v: '0.8 m/s', eta: '0.85', d: '0.20 m' } }, q: '[Slide Trang 45 - L12] Với cùng hệ băng tải trên (v = 0.8 m/s, đường kính tang D = 0.20 m, tốc độ động cơ n_m = 1450 rpm), tốc độ quay tang n_t và tỉ số truyền hộp giảm tốc i xấp xỉ:', options: ['n_t ≈ 76.4 rpm ; i ≈ 19.0', 'n_t ≈ 152.8 rpm ; i ≈ 9.5', 'n_t ≈ 38.2 rpm ; i ≈ 38.0', 'n_t ≈ 100 rpm ; i = 14.5'], ans: 0, exp: 'n_t = 60×0.8 / (π×0.20) ≈ 76.39 rpm ⇒ i = 1450 / 76.39 ≈ 18.98 (≈ 19:1) (Trang 45 - L12).' },
        { type: 'exercise', svg: { fn: 'conveyorMotorDiagram', args: { f: '3200 N', v: '1.1 m/s', eta: '0.88', d: 'Tang 1' } }, q: '[BT số 3 - Bài 6 (Băng tải 1)] Băng tải dăm gỗ 1 có F_c1 = 3200 N, v = 1.1 m/s, η_1 = 0.88. Công suất tải P_L1, công suất trục P_m1 và động cơ chuẩn nên chọn (với K_s = 1.15) là:', options: ['P_L1 = 3.52 kW ; P_m1 = 4.00 kW → chọn động cơ chuẩn 5.5 kW', 'P_L1 = 3.52 kW ; P_m1 = 3.10 kW → chọn 4.0 kW', 'P_L1 = 2.91 kW ; P_m1 = 3.31 kW → chọn 4.0 kW', 'P_L1 = 4.00 kW ; P_m1 = 4.55 kW → chọn 7.5 kW'], ans: 0, exp: 'P_L1 = 3200×1.1 = 3.52 kW ⇒ P_m1 = 3.52/0.88 = 4.00 kW ⇒ P_sel = 1.15×4.0 = 4.60 kW → chọn chuẩn 5.5 kW (BT3 Bài 6).' },
        { type: 'exercise', svg: { fn: 'conveyorMotorDiagram', args: { f: '1650 N', v: '0.9 m/s', eta: '0.90', d: 'Tang 2' } }, q: '[BT số 3 - Bài 6 (Băng tải 2)] Băng tải dăm gỗ 2 có F_c2 = 1650 N, v = 0.9 m/s, η_2 = 0.90. Công suất trục P_m2 và động cơ chuẩn nên chọn (K_s = 1.15) là:', options: ['P_m2 = 1.65 kW ; P_sel ≈ 1.90 kW → chọn động cơ chuẩn 2.2 kW', 'P_m2 = 1.485 kW → chọn 1.5 kW', 'P_m2 = 2.50 kW → chọn 3.0 kW', 'P_m2 = 1.00 kW → chọn 1.1 kW'], ans: 0, exp: 'P_L2 = 1650×0.9 = 1.485 kW ⇒ P_m2 = 1.485/0.90 = 1.65 kW ⇒ P_sel = 1.898 kW → chọn 2.2 kW (BT3 Bài 6).' },
        { type: 'exercise', q: '[Slide Trang 45 - L12] Động cơ 2.2 kW chạy ở tốc độ định mức n = 1450 rpm. Mô-men định mức T_n trên trục động cơ xấp xỉ:', options: ['14.49 N·m', '9.30 N·m', '21.00 N·m', '7.25 N·m'], ans: 0, exp: 'T_n = 9550 × 2.2 / 1450 ≈ 14.49 N·m (Trang 45 - L12).' },
        { type: 'exercise', q: '[Slide Trang 51 - L12] Nhánh động cơ 400 V có I_n = 4.67 A, bội số khởi động k_start = 6, tổng trở ngắn mạch |Z_eq| = 0.04 Ω. Dòng khởi động I_start và dòng ngắn mạch 3 pha I_k xấp xỉ:', options: ['I_start ≈ 28.0 A ; I_k ≈ 5.77 kA (chọn CB có I_cu ≥ 10 kA)', 'I_start = 4.67 A ; I_k = 10 kA', 'I_start = 14.0 A ; I_k = 2.89 kA', 'I_start = 56.0 A ; I_k = 1.0 kA'], ans: 0, exp: 'I_start = 6×4.67 ≈ 28.0 A; I_k = 400 / (√3 × 0.04) ≈ 5.77 kA (Trang 50–52 - L12).' },
        { type: 'exercise', q: 'Tính dòng điện định mức I_n của động cơ 3 pha 5.5 kW, lưới U_L = 380 V, hiệu suất η_m = 0.87, cosφ = 0.85:', options: ['11.30 A', '14.50 A', '8.35 A', '19.57 A'], ans: 0, exp: 'I_n = 5500 / (√3 × 380 × 0.87 × 0.85) = 5500 / 486.7 ≈ 11.30 A (Trang 43 - L12).' },
        { type: 'exercise', q: '[Slide Trang 32 - L12] Chọn Contactor chuẩn NEMA (AC 60 Hz, 600 V max) cho tải điện trở sưởi 480 V, dòng liên tục 80 A (Size 2 = 45 A, Size 3 = 90 A, Size 4 = 135 A):', options: ['NEMA Size 3 (90 A)', 'NEMA Size 2 (45 A)', 'NEMA Size 1 (27 A)', 'NEMA Size 0 (18 A)'], ans: 0, exp: '80 A lớn hơn Size 2 (45 A) và nhỏ hơn Size 3 (90 A) ⇒ chọn NEMA Size 3 (Trang 32 - L12).' },
        { type: 'exercise', q: 'Một động cơ làm việc theo chu kỳ nhiệt: mô-men 20 N·m trong 10 s và 10 N·m trong 30 s. Mô-men hiệu dụng T_RMS kiểm tra phát nóng bằng:', options: ['≈ 13.23 N·m', '15.00 N·m', '12.50 N·m', '17.32 N·m'], ans: 0, exp: 'T_RMS = √[(20²×10 + 10²×30)/(10+30)] = √[(4000+3000)/40] = √175 ≈ 13.23 N·m (Trang 43 - L12).' },
        { type: 'exercise', q: 'Một nhánh tải có dòng làm việc I_B = 18 A, dây dẫn chịu dòng cho phép I_Z = 27 A. Dòng định mức MCB I_n chọn theo quy tắc I_B < I_n ≤ I_Z (I_n ≈ 1.15–1.25 I_B) phù hợp nhất là:', options: ['20 A hoặc 25 A', '16 A', '32 A', '40 A'], ans: 0, exp: '18 < I_n ≤ 27 A ⇒ chọn MCB 20 A hoặc 25 A (Trang 49–50 - L12).' }
      ]
    },

    // ==================== BÀI 13 ====================
    {
      id: 'ch3-b13',
      chapter: 3,
      chapterTitle: 'Chương 3: Trang bị điện - điện tử',
      code: 'Bài 13',
      title: 'Động cơ Điện, Khởi động, Đảo chiều & Nhấp nhả',
      sourceFile: 'Lecture 13-Electrical Equipment - Cont.pdf (L13)',
      duration: '35 phút',
      summary: 'Động cơ DC (Series/Shunt/Compound, CEMF), Động cơ AC 1 pha & 3 pha (Tốc độ đồng bộ, Độ trượt, NEMA Design, Cấp cách điện A/B/F/H), 7 phương pháp khởi động (DOL, Y–Δ, Tự ngẫu, Soft Starter), Đảo chiều khóa chéo, Màn chiếu & Bàn máy XY Jogging.',
      sections: [
        {
          heading: '1. Động cơ DC, Động cơ AC 1 pha/3 pha & Đặc tính cơ Mô-men – Tốc độ T(n)',
          ref: 'Trang 4–77 - L13',
          html: `
            <div class="diagram-slot" data-svg="motorTorqueSpeedCurve"></div>
            <div class="formula-visual">
              <div class="fv-head">
                <span class="fv-title">Sức phản điện động DC (CEMF), Tốc độ Đồng bộ &amp; Độ trượt Động cơ 3 pha</span>
                <span class="fv-badge">Công thức cốt lõi phân tích Động cơ điện</span>
              </div>
              <div class="fv-eq">
                <div class="math-expr">DC: I<sub>A</sub> = ${M.frac('V<sub>MTR</sub> − CEMF', 'R<sub>A</sub>')} &nbsp;&nbsp;|&nbsp;&nbsp; AC 3φ: S = ${M.frac('120 · f', 'P')} [rpm] &nbsp;|&nbsp; s(%) = ${M.frac('S − n', 'S')} × 100%</div>
              </div>
              <div class="fv-vars">
                <span class="var-chip"><strong>1 HP = 746 W</strong></span>
                <span class="var-chip"><strong>Cấp cách điện NEMA:</strong> A (105°C), B (130°C), F (155°C), H (180°C)</span>
                <span class="var-chip"><strong>Dung sai áp NEMA:</strong> ±10% U<sub>đm</sub></span>
                <span class="var-chip"><strong>Động cơ Đồng bộ (s = 0):</strong> quá kích từ tạo PF sớm pha bù lưới</span>
              </div>
            </div>
            <div class="key-concept-grid">
              <div class="concept-box">
                <div class="c-title">Phân loại Động cơ DC &amp; Đảo chiều</div>
                • <strong>Series DC:</strong> mô-men khởi động cực lớn nhưng <strong>CẤM chạy không tải</strong> (Φ → 0 gây lồng tốc!).<br>
                • <strong>Shunt DC:</strong> tốc độ ổn định; khử phản ứng phần ứng bằng cực từ phụ (Interpoles).<br>
                • <strong>Đảo chiều DC:</strong> chỉ đảo chiều <strong>dòng phần ứng</strong> (ít hồ quang hơn đảo cuộn kích từ; đảo cả 2 thì không đổi chiều!).
              </div>
              <div class="concept-box warn">
                <div class="c-title">Động cơ AC 1 pha &amp; Sự cố Mất pha 3 pha</div>
                • <strong>1 pha Tụ đề (Capacitor-Start):</strong> công tắc ly tâm tự ngắt tụ khởi động ở ~75% tốc độ định mức tránh nổ tụ.<br>
                • <strong>Mất 1 pha trên động cơ 3 pha:</strong> dòng 2 pha còn lại tăng ~2 lần dễ cháy cuộn dây; và không tự khởi động lại được từ đứng yên!
              </div>
            </div>`
        },
        {
          heading: '2. Mạch DOL, 7 Phương pháp Khởi động AC 3 pha, Đảo chiều khóa chéo & Jogging',
          ref: 'Trang 78–121 - L13 & Bài tập số 3 (Bài 3, 4, 5)',
          html: `
            <div class="diagram-slot" data-svg="starDeltaRevDiagram"></div>
            <table class="data-table">
              <thead><tr><th>Phương pháp khởi động</th><th>Áp đầu cực</th><th>Dòng dây (% FLC)</th><th>Mô-men kđ (% FLT)</th><th>Đặc điểm &amp; Ứng dụng thực tế</th></tr></thead>
              <tbody>
                <tr><td><strong>Trực tiếp (DOL)</strong></td><td>100%</td><td>600%</td><td>180%</td><td>Rẻ nhất (&lt; 7.5 kW). Nhiều trạm: <strong>START song song, STOP nối tiếp</strong>.</td></tr>
                <tr><td><strong>Biến áp tự ngẫu (80/65/50%)</strong></td><td>80 / 65 / 50%</td><td>307 / 164 / 75%</td><td>115 / 76 / 45%</td><td>Giảm dòng lưới mạnh nhất trên mỗi đơn vị mô-men (tải nặng).</td></tr>
                <tr><td><strong>Sao – Tam giác (Y–Δ)</strong></td><td>100%</td><td><strong>~198% (≈ 1/3)</strong></td><td><strong>~60% (≈ 1/3)</strong></td><td>Động cơ 6 đầu dây; dùng Timer TON + <strong>khóa chéo điện &amp; cơ Y ↔ Δ</strong>.</td></tr>
                <tr><td><strong>Khởi động mềm (Soft Starter)</strong></td><td>0–100%</td><td>0–600%</td><td>0–180%</td><td>Tăng/giảm áp êm bằng SCR, giữ nguyên 50 Hz (<strong>KHÔNG phải VFD!</strong>).</td></tr>
              </tbody>
            </table>
            <div class="app-strip">
              <div class="app-strip-title">⚙ Quy tắc thiết kế Mạch Đảo chiều, Hành trình &amp; Nhấp nhả (BT số 3)</div>
              <div class="app-list">
                <div class="app-item"><strong>Đảo chiều 3 pha (F/R)</strong>Đảo 2 trong 3 pha (L<sub>1</sub> ↔ L<sub>3</sub>). Bắt buộc khóa chéo cả điện (NC phụ) lẫn cơ giữa F và R.</div>
                <div class="app-item"><strong>Màn chiếu / Cổng tự động</strong>Tiếp điểm NC của công tắc hành trình giới hạn trên mắc nối tiếp nhánh cuộn hút kéo LÊN để tự cắt an toàn.</div>
                <div class="app-item"><strong>Jogging 2 trục XY chạy chéo</strong>Khóa chéo X+ ↔ X− và Y+ ↔ Y− riêng từng trục để cho phép bấm đồng thời 1 nút X và 1 nút Y.</div>
              </div>
            </div>`
        }
      ],
      quiz: [
        // 10 Lý thuyết
        { type: 'theory', q: 'Loại động cơ một chiều (DC) nào TUYỆT ĐỐI KHÔNG được phép chạy không tải (No-Load) vì nguy cơ lồng tốc phá hủy cơ khí?', options: ['Động cơ DC kích từ nối tiếp (Series)', 'Động cơ DC kích từ song song (Shunt)', 'Động cơ PMDC', 'Động cơ bước Hybrid'], ans: 0, exp: 'Khi không tải I_a → 0 ⇒ Φ → 0 ⇒ tốc độ ω tăng vọt vô hạn (Trang 9–11 - L13).' },
        { type: 'theory', svg: { fn: 'starDeltaRevDiagram' }, q: 'Khởi động Sao – Tam giác (Y–Δ) làm giảm dòng điện dây khởi động và mô-men khởi động xuống khoảng bao nhiêu so với DOL đấu Tam giác?', options: ['Còn 1/3 (≈ 33%)', 'Còn 1/2', 'Còn 1/√3', 'Không thay đổi'], ans: 0, exp: 'Áp pha giảm √3 lần ⇒ dòng dây và mô-men (tỉ lệ V²) giảm 3 lần (Trang 93, 100 - L13).' },
        { type: 'theory', q: 'Trong mạch điều khiển động cơ có nhiều trạm nút nhấn START/STOP, quy tắc đấu dây đúng là:', options: ['Các nút START (NO) mắc song song ; các nút STOP (NC) mắc nối tiếp', 'START nối tiếp ; STOP song song', 'Tất cả song song', 'Tất cả nối tiếp'], ans: 0, exp: 'Nhấn bất kỳ START nào cũng chạy, nhấn bất kỳ STOP nào cũng dừng ngay (Trang 83 - L13).' },
        { type: 'theory', q: '[BT số 3 - Bài 5] Thiết kế mạch chạy Jog bàn máy 2 trục XY (4 nút X+, X−, Y+, Y−) cho phép chạy đồng thời theo ĐƯỜNG CHÉO (1 nút X + 1 nút Y). Cách khóa chéo đúng là:', options: ['Khóa chéo giữa X+ với X−, và khóa chéo giữa Y+ với Y− (trục X và Y độc lập nhau)', 'Khóa chéo tất cả 4 nút với nhau', 'Không cần khóa chéo nào', 'Mắc nối tiếp cả 4 cuộn hút'], ans: 0, exp: 'Trường hợp chạy chéo chỉ khóa chéo 2 chiều ngược trên cùng một trục (BT3 Bài 5).' },
        { type: 'theory', q: '[BT số 3 - Bài 4] Trong mạch điều khiển màn chiếu máy chiếu (Lên / Xuống / Dừng + 2 công tắc hành trình giới hạn trên/dưới), tiếp điểm công tắc hành trình giới hạn trên phải mắc thế nào?', options: ['Mắc tiếp điểm thường đóng (NC) nối tiếp trong nhánh cuộn hút kéo LÊN để tự ngắt khi màn lên hết hành trình', 'Mắc tiếp điểm NO song song nút Dừng', 'Mắc trong nhánh kéo XUỐNG', 'Không cần khóa chéo Lên/Xuống'], ans: 0, exp: 'Khi màn chạm hành trình trên, tiếp điểm NC mở ra ngắt mạch kéo Lên an toàn (BT3 Bài 4 & Trang 113 - L13).' },
        { type: 'theory', q: 'Động cơ đồng bộ 3 pha khi được điều chỉnh QUÁ KÍCH TỪ (Overexcitation) sẽ làm việc với hệ số công suất (PF) như thế nào?', options: ['Hệ số công suất sớm pha (Leading PF) — giúp bù công suất phản kháng cho nhà máy', 'Hệ số công suất trễ pha sâu', 'Tự đảo chiều quay', 'Độ trượt tăng lên 10%'], ans: 0, exp: 'Quá kích từ tạo PF sớm pha dùng bù hệ số công suất lưới (Trang 65 - L13).' },
        { type: 'theory', q: 'Khi đảo chiều quay động cơ DC kích từ song song/độc lập, kỹ sư ưu tiên đảo chiều dòng ở cuộn dây nào và vì sao?', options: ['Ưu tiên đảo chiều dòng PHẦN ỨNG vì điện cảm nhỏ hơn cuộn kích từ rất nhiều nên ít phát sinh hồ quang', 'Ưu tiên đảo đồng thời cả phần ứng và kích từ', 'Đảo cuộn kích từ để tăng hồ quang', 'Không thể đảo chiều động cơ DC'], ans: 0, exp: 'Đảo đồng thời cả 2 cuộn không đổi chiều quay; đảo phần ứng ít hồ quang hơn đảo kích từ (Trang 117 - L13).' },
        { type: 'theory', q: 'Trong động cơ AC 1 pha tụ khởi động (Capacitor-Start), công tắc ly tâm (Centrifugal Switch) có nhiệm vụ gì?', options: ['Ngắt tụ điện khởi động và cuộn dây phụ ra khỏi mạch khi động cơ đạt khoảng 75% tốc độ định mức', 'Đảo chiều quay động cơ', 'Cấp điện 3 pha cho stator', 'Giữ tụ khởi động chạy liên tục 24/7'], ans: 0, exp: 'Tụ đề điện phân chỉ chịu làm việc ngắn hạn, phải ngắt sau khởi động tránh nổ tụ (Trang 24–28 - L13).' },
        { type: 'theory', q: 'Phát biểu nào ĐÚNG về Khởi động mềm (Soft Starter)?', options: ['Soft Starter dùng bán dẫn tăng áp êm khi khởi động/dừng nhưng KHÔNG đổi tần số lưới — nó không phải Biến tần VFD', 'Soft Starter là tên gọi khác của Biến tần VFD', 'Soft Starter tăng mô-men khởi động gấp 3 lần DOL', 'Chỉ dùng cho động cơ DC'], ans: 0, exp: '“Khởi động mềm không phải biến tần” (Trang 98–99 - L13).' },
        { type: 'theory', q: 'Điều gì xảy ra nếu một động cơ không đồng bộ 3 pha bị MẤT 1 PHA khi đang chạy mang tải?', options: ['Tiếp tục chạy 1 pha nhưng dòng ở 2 pha còn lại tăng gấp ~2 lần gây quá nhiệt cháy cuộn dây; và không tự khởi động lại được từ đứng yên', 'Tự dừng êm ái không nóng máy', 'Tốc độ tăng gấp đôi', 'Dòng điện giảm về 0 ngay'], ans: 0, exp: 'Mất pha gây quá dòng nặng trên 2 pha còn lại, cần rơ-le bảo vệ mất pha (Trang 47 - L13).' },
        // 10 Bài tập
        { type: 'exercise', q: '[Slide Trang 40 & 48 - L13] Động cơ không đồng bộ 3 pha 4 cực chạy ở lưới 60 Hz đo được tốc độ trục n = 1750 rpm. Tốc độ đồng bộ S và độ trượt s(%) là:', options: ['S = 1800 rpm ; s ≈ 2.78%', 'S = 1500 rpm ; s = 16.7%', 'S = 3600 rpm ; s = 51.4%', 'S = 1800 rpm ; s = 5.0%'], ans: 0, exp: 'S = 120×60/4 = 1800 rpm; s = (1800−1750)/1800 × 100% ≈ 2.78% (Trang 40, 48 - L13).' },
        { type: 'exercise', q: 'Một động cơ KĐB 3 pha 6 cực chạy ở lưới Việt Nam 50 Hz có độ trượt định mức s = 4%. Tốc độ đồng bộ S và tốc độ quay rotor n là:', options: ['S = 1000 rpm ; n = 960 rpm', 'S = 1500 rpm ; n = 1440 rpm', 'S = 1200 rpm ; n = 1152 rpm', 'S = 750 rpm ; n = 720 rpm'], ans: 0, exp: 'S = 120×50/6 = 1000 rpm ⇒ n = 1000×(1 − 0.04) = 960 rpm (Trang 40, 48 - L13).' },
        { type: 'exercise', q: 'Động cơ DC 220 V có điện trở phần ứng R_A = 0.5 Ω đang chạy với I_A = 20 A. Sức phản điện động (CEMF) và dòng khởi động trực tiếp lúc đứng yên (CEMF = 0) bằng:', options: ['CEMF = 210 V ; I_kđ = 440 A', 'CEMF = 220 V ; I_kđ = 20 A', 'CEMF = 110 V ; I_kđ = 220 A', 'CEMF = 200 V ; I_kđ = 400 A'], ans: 0, exp: 'CEMF = 220 − 20×0.5 = 210 V; I_kđ = 220/0.5 = 440 A (Trang 17–18 - L13).' },
        { type: 'exercise', q: 'Động cơ 3 pha có dòng đầy tải FLC = 20 A (DOL = 600% FLC = 120 A). Khi khởi động bằng Biến áp tự ngẫu nấc 65% (dòng dây 164% FLC) và Sao–Tam giác (198% FLC), dòng dây khởi động xấp xỉ:', options: ['32.8 A (Tự ngẫu 65%) và 39.6 A (Sao–Tam giác)', '120 A và 60 A', '78 A và 100 A', '20 A và 40 A'], ans: 0, exp: 'Tra bảng Slide 100 - L13: 1.64×20 = 32.8 A; 1.98×20 = 39.6 A (Trang 100 - L13).' },
        { type: 'exercise', q: 'Nhãn động cơ ghi công suất 5 HP và cấp cách điện NEMA Class F. Công suất tương đương theo kW và nhiệt độ giới hạn cách điện là:', options: ['3.73 kW và 155°C', '5.00 kW và 130°C', '3.73 kW và 180°C', '2.50 kW và 105°C'], ans: 0, exp: '5 × 746 W = 3.73 kW; NEMA Class F = 155°C (Trang 71, 73 - L13).' },
        { type: 'exercise', q: 'Nhãn động cơ ghi điện áp định mức 460 V (chuẩn NEMA dung sai ±10%). Dải điện áp nguồn cho phép vận hành an toàn là:', options: ['414 V đến 506 V', '450 V đến 470 V', '380 V đến 480 V', '400 V đến 520 V'], ans: 0, exp: '460 ± 46 V = 414 V đến 506 V (Trang 67 - L13).' },
        { type: 'exercise', q: 'Một động cơ 3 pha có công suất biểu kiến S = 10 kVA và công suất tác dụng P = 8 kW. Hệ số công suất PF (cosφ) bằng:', options: ['0.80', '1.25', '0.60', '0.90'], ans: 0, exp: 'PF = P / S = 8 / 10 = 0.80 (Trang 50 - L13).' },
        { type: 'exercise', svg: { fn: 'starDeltaRevDiagram' }, q: '[BT số 3 - Bài 3] Trong hệ khởi động Y–Δ cho 2 động cơ 3 pha mà Động cơ 1 chạy trước Động cơ 2 đúng 15 giây, cần dùng loại Timer nào để tự động khởi động Động cơ 2?', options: ['Timer trễ đóng ON-Delay (TON) cài đặt T = 15 s', 'Timer trễ ngắt OFF-Delay (TOF)', 'Công tắc tốc độ 0', 'Rơ-le nhiệt Class 10'], ans: 0, exp: 'Khởi động tuần tự trễ 15 s dùng Timer TON (BT3 Bài 3 & Trang 84 - L13).' },
        { type: 'exercise', q: 'Một động cơ 2 tốc độ kiểu Consequent-Pole (1 cuộn dây, 6 đầu dây) có tốc độ cao 1800 rpm (4 cực ở 60 Hz). Tốc độ thấp của động cơ này bằng bao nhiêu?', options: ['900 rpm (tỉ lệ tốc độ luôn 2:1)', '1200 rpm', '600 rpm', '1500 rpm'], ans: 0, exp: 'Động cơ Consequent-Pole đấu lại cực từ luôn cho tỉ số tốc độ đúng 2:1 (Trang 53 - L13).' },
        { type: 'exercise', q: 'Động cơ điện áp kép 115/230 V công suất 1/2 HP có dòng định mức 7.4 A ở 115 V. Khi đấu lại cuộn dây nối tiếp để chạy ở 230 V, dòng điện định mức bằng:', options: ['3.7 A (giảm một nửa)', '7.4 A', '14.8 A', '1.85 A'], ans: 0, exp: 'Cùng công suất, tăng áp gấp đôi thì dòng giảm một nửa: 7.4/2 = 3.7 A (Trang 68 - L13).' }
      ]
    },

    // ==================== BÀI 14 ====================
    {
      id: 'ch3-b14',
      chapter: 3,
      chapterTitle: 'Chương 3: Trang bị điện - điện tử',
      code: 'Bài 14',
      title: 'Hãm động cơ, Biến tần VFD, Truyền động DC & Động cơ Bước',
      sourceFile: 'Lecture 14-Electrical Equipment - Cont.pdf (L14)',
      duration: '35 phút',
      summary: 'Phân biệt Hãm & Dừng, 4 phương pháp hãm, Biến tần VFD 4 khối (PWM, luật V/f, sóng mang, V/f vs Vector), Truyền động DC 2 vùng tốc độ & 4 góc phần tư (Dual Converter) & Động cơ bước (Vi bước A4988/DM542).',
      sections: [
        {
          heading: '1. Phân biệt Hãm & Dừng — So sánh 4 Phương pháp Hãm Động cơ',
          ref: 'Trang 4–18 - L14 & Bài tập số 3 (Bài 2)',
          html: `
            <p><strong>Dừng (Stopping)</strong> = đưa tốc độ về 0 và giữ đứng yên; <strong>Hãm (Braking)</strong> = tạo mô-men ngược chiều quay để giảm tốc nhanh hoặc kìm tốc độ chống tải thế năng (cầu trục hạ hàng). Mọi phương pháp hãm điện đều có mô-men hãm bằng 0 khi tốc độ bằng 0!</p>
            <table class="data-table">
              <thead><tr><th>Phương pháp hãm</th><th>Nguyên lý &amp; Khí cụ bắt buộc</th><th>Nơi tiêu tán năng lượng</th><th>Giữ tải tại n = 0?</th></tr></thead>
              <tbody>
                <tr><td><strong>Hãm ngược (Plugging)</strong></td><td>Đảo 2 pha khi đang chạy; cần <em>Zero-Speed Switch</em> cắt đúng lúc n → 0 tránh quay ngược</td><td>Trong động cơ (<strong>rất nóng!</strong>)</td><td>Không</td></tr>
                <tr><td><strong>Hãm động năng (DC)</strong></td><td>Ngắt phần ứng khỏi nguồn (giữ kích từ), đóng nối tiếp <strong>điện trở hãm R<sub>b</sub></strong></td><td>Điện trở hãm ngoài R<sub>b</sub></td><td>Không</td></tr>
                <tr><td><strong>Hãm bơm DC (AC 3φ)</strong></td><td>Ngắt AC, bơm DC vào 2 pha stator qua <strong>Timer TOF</strong> (<strong>khóa chéo M ↔ B!</strong>)</td><td>Chủ yếu trong rotor</td><td>Không</td></tr>
                <tr><td><strong>Ma sát điện từ (Friction)</strong></td><td>Lò xo ép má phanh khi mất điện, cuộn hút nhả phanh khi có điện (<strong>Fail-Safe</strong>)</td><td>Má phanh (mòn cơ khí)</td><td><strong>CÓ (duy nhất!)</strong></td></tr>
              </tbody>
            </table>`
        },
        {
          heading: '2. Kiến trúc 3 tầng Biến tần VFD, Luật V/f, Truyền động DC 4G & Động cơ Bước',
          ref: 'Trang 19–70 - L14',
          html: `
            <div class="diagram-slot" data-svg="vfdArchitectureDiagram"></div>
            <div class="diagram-slot" data-svg="dcDriveRegionsDiagram"></div>
            <div class="formula-visual">
              <div class="fv-head">
                <span class="fv-title">Luật Điều tốc Biến tần V/f = const &amp; Công thức Động cơ Bước (Stepper)</span>
                <span class="fv-badge">Trọng tâm điều khiển tốc độ &amp; vị trí</span>
              </div>
              <div class="fv-eq">
                <div class="math-expr">VFD: ${M.frac('V', 'f')} = const (giữ từ thông Φ không đổi) &nbsp;&nbsp;|&nbsp;&nbsp; Stepper: N<sub>s</sub> = ${M.frac('360°', 'α')} ; θ = N·α ; n = ${M.frac('60 · f<sub>p</sub>', 'N<sub>s</sub>')} [rpm]</div>
              </div>
              <div class="fv-vars">
                <span class="var-chip"><strong>Sóng mang f<sub>c</sub> (2–16 kHz):</strong> tăng f<sub>c</sub> → chạy êm hơn nhưng IGBT nóng hơn!</span>
                <span class="var-chip"><strong>Đo áp ra VFD:</strong> bắt buộc dùng đồng hồ <strong>True RMS</strong></span>
                <span class="var-chip"><strong>Truyền động DC 4G:</strong> Dual Converter 3 pha dùng 12 SCR (2 cầu 6-SCR)</span>
                <span class="var-chip"><strong>Field Weakening:</strong> trên n<sub>cơ bản</sub> phải có bảo vệ mất kích từ (Field Loss)!</span>
              </div>
            </div>
            <div class="app-strip">
              <div class="app-strip-title">⚙ Chọn Chế độ Biến tần VFD &amp; Động cơ Bước thực tế</div>
              <div class="app-list">
                <div class="app-item"><strong>V/f vs. Sensorless Vector vs. Closed-Loop Vector</strong>V/f rẻ cho bơm/quạt; Vector tách dòng từ thông &amp; mô-men; <strong>Closed-Loop Vector (có Encoder)</strong> giữ 100% mô-men ở tốc độ siêu thấp!</div>
                <div class="app-item"><strong>Động cơ Bước: VR vs. PM vs. Hybrid (1.8°/0.9°)</strong>VR không có nam châm (không có detent torque). <strong>Bipolar (4 dây, Cầu H)</strong> mạnh hơn Unipolar (5–6 dây).</div>
                <div class="app-item"><strong>Vi bước (Microstepping A4988 / DM542)</strong>Giúp chạy siêu êm, chống rung cộng hưởng nhưng <strong>không tăng tương ứng độ chính xác tuyệt đối</strong> (cần Stepper Servo nếu cấm mất bước).</div>
              </div>
            </div>`
        }
      ],
      quiz: [
        // 10 Lý thuyết
        { type: 'theory', q: '[BT số 3 - Bài 2] Trong 4 phương pháp hãm (Hãm ngược, Hãm động năng, Hãm bơm DC, Hãm ma sát điện từ), phương pháp nào DUY NHẤT giữ được tải đứng yên cố định ở tốc độ bằng 0?', options: ['Hãm ma sát điện từ (Fail-Safe Friction Brake)', 'Hãm ngược (Plugging)', 'Hãm động năng', 'Hãm bơm dòng DC'], ans: 0, exp: 'Mọi phương pháp hãm điện đều có mô-men hãm = 0 khi n = 0; chỉ phanh cơ lò xo giữ được tải đứng yên (Trang 15–18 - L14).' },
        { type: 'theory', q: 'Trong mạch hãm bơm dòng DC (DC Injection Braking) cho động cơ AC 3 pha, vì sao Contactor chính M và Contactor hãm B bắt buộc khóa chéo nghiêm ngặt cả điện lẫn cơ?', options: ['Vì TUYỆT ĐỐI không được cấp đồng thời AC 400 V và nguồn DC vào stator (gây ngắn mạch cháy chỉnh lưu/động cơ)', 'Để động cơ quay nhanh hơn', 'Để tăng thời gian của Timer TOF', 'Để tiết kiệm dây nối'], ans: 0, exp: 'Cấp đồng thời AC và DC phá hủy mạch chỉnh lưu hãm tức thì (Trang 12–14 - L14).' },
        { type: 'theory', q: 'Khi tăng tần số sóng mang (Carrier Frequency) của biến tần VFD từ 4 kHz lên 16 kHz, điều gì xảy ra?', options: ['Dòng động cơ mịn gần hình sin hơn, chạy êm hơn nhưng tổn hao đóng cắt và nhiệt độ IGBT tăng lên', 'Tốc độ động cơ tăng gấp 4 lần', 'IGBT mát hơn và hiệu suất tăng cao', 'Động cơ không cần giữ tỉ số V/f'], ans: 0, exp: 'Tăng f_carrier giảm ồn & méo dòng nhưng tăng tổn hao đóng cắt P_sw trên 6 IGBT (Trang 33 - L14).' },
        { type: 'theory', svg: { fn: 'dcDriveRegionsDiagram' }, q: 'Quan sát biểu đồ 2 vùng điều tốc động cơ DC trên. Ở vùng TRÊN tốc độ cơ bản (Field Weakening), đặc tính điều khiển và yêu cầu bảo vệ bắt buộc là gì?', options: ['Giữ V_a định mức, giảm kích từ I_f → Công suất không đổi (P = const); bắt buộc có bảo vệ mất kích từ (Field Loss Protection)', 'Điều chỉnh V_a → Mô-men không đổi', 'Tăng V_a lên gấp đôi định mức', 'Chỉ dùng cho động cơ bước'], ans: 0, exp: 'Trên tốc độ cơ bản giảm Φ cho P = const; mất kích từ gây lồng tốc nên phải có Field Loss Protection (Trang 45–47 - L14).' },
        { type: 'theory', q: 'So sánh 3 chế độ điều khiển của Biến tần VFD (V/f, Sensorless Vector, Closed-Loop Vector):', options: ['Closed-Loop Vector dùng Encoder phản hồi tốc độ cho độ chính xác tốc độ/mô-men cao nhất kể cả ở tốc độ rất thấp', 'V/f cần gắn Encoder độ phân giải cao', 'Sensorless Vector không tách được dòng từ thông và dòng mô-men', 'Cả 3 cho chất lượng tốc độ thấp như nhau'], ans: 0, exp: 'Vector tách riêng dòng từ thông (Flux) và dòng mô-men (Torque); Closed-Loop thêm Encoder chính xác nhất (Trang 35–36 - L14).' },
        { type: 'theory', q: 'Để đo chính xác giá trị điện áp ngõ ra dạng xung PWM từ Biến tần VFD, kỹ thuật viên cần dùng loại đồng hồ đo nào?', options: ['Đồng hồ VOM có chức năng True RMS (và bộ lọc thông thấp nếu cần)', 'Đồng hồ chỉ kim chỉnh lưu trung bình rẻ tiền', 'Ohmmeter', 'Bút thử điện'], ans: 0, exp: 'Sóng PWM không phải hình sin thuần nên bắt buộc dùng đồng hồ True RMS (Trang 32 - L14).' },
        { type: 'theory', q: 'So sánh động cơ bước Unipolar (5–6 dây) và Bipolar (4 dây):', options: ['Bipolar cần mạch Cầu H đảo chiều dòng nhưng tận dụng 100% cuộn dây cho mô-men lớn hơn; Unipolar dễ lái nhưng chỉ dùng nửa cuộn mỗi bước', 'Unipolar cần Cầu H còn Bipolar chỉ cần 1 công tắc', 'Bipolar không chạy được vi bước', 'Unipolar luôn mạnh gấp đôi Bipolar'], ans: 0, exp: 'Bipolar tận dụng toàn bộ cuộn dây mỗi pha tạo mô-men mạnh hơn (Trang 58 - L14).' },
        { type: 'theory', q: 'Lưu ý quan trọng về chế độ Vi bước (Microstepping 1/16, 1/32) trên động cơ bước là gì?', options: ['Giúp động cơ chạy êm, giảm rung cộng hưởng và tăng độ phân giải điều khiển nhưng KHÔNG làm tăng tương ứng độ chính xác vị trí tuyệt đối', 'Làm tăng mô-men giữ lên gấp 32 lần', 'Loại bỏ hoàn toàn khả năng mất bước mà không cần Encoder', 'Giảm số xung cần thiết cho 1 vòng'], ans: 0, exp: 'Vi bước giúp chạy mượt, giảm rung; muốn chống mất bước tuyệt đối phải dùng Stepper Servo có Encoder (Trang 65, 70 - L14).' },
        { type: 'theory', q: 'Trong 3 loại động cơ bước (VR — Từ trở biến đổi, PM — Nam châm vĩnh cửu, Hybrid — Lai), loại nào KHÔNG có mô-men hãm tự nhiên (detent torque) khi mất điện?', options: ['Loại Từ trở biến đổi (VR — rotor bằng sắt từ không có nam châm)', 'Loại Nam châm vĩnh cửu (PM)', 'Loại Lai (Hybrid)', 'Cả 3 đều có detent torque lớn'], ans: 0, exp: 'Rotor của VR không chứa nam châm vĩnh cửu nên không có detent torque khi ngắt điện (Trang 57 - L14).' },
        { type: 'theory', q: 'Mạch hãm bơm dòng DC cho động cơ AC 3 pha dùng loại rơ-le thời gian nào để tự động cắt dòng DC hãm sau khi động cơ đã dừng hẳn (tránh quá nhiệt stator)?', options: ['Timer trễ ngắt OFF-Delay (TOF)', 'Timer trễ đóng TON', 'Công tắc hành trình', 'Cầu chì nhiệt'], ans: 0, exp: 'Timer TOF giữ contactor hãm B đóng trong vài giây sau khi bấm STOP rồi tự ngắt dòng DC (Trang 13–14 - L14).' },
        // 10 Bài tập
        { type: 'exercise', svg: { fn: 'diagramVFD' }, q: '[BT CĐ1 - P2 Câu 34] Động cơ KĐB 3 pha 4 cực định mức 380 V / 50 Hz, độ trượt s = 0.04. Tốc độ rotor n_r ở 50 Hz và điện áp dây V\' cần cấp khi biến tần giảm tần số xuống 30 Hz theo luật V/f = const là:', options: ['n_r = 1440 rpm ; V\' = 228 V', 'n_r = 1500 rpm ; V\' = 228 V', 'n_r = 1440 rpm ; V\' = 380 V', 'n_r = 900 rpm ; V\' = 190 V'], ans: 0, exp: 'n_s = 1500 rpm ⇒ n_r = 1440 rpm; V\' = 380 × (30/50) = 228 V (Baitap_CD1 P2 Câu 34).' },
        { type: 'exercise', q: '[BT CĐ1 - P2 Câu 38] Xe điện động cơ DC (R_a=0.1 Ω, K_eΦ=0.08 V/(rad/s), ắc-quy V_dc=120 V) hãm tái sinh qua Boost Chopper ở ω_m = 180 rad/s, I_a = 30 A. Giá trị E_b, V_a và hệ số chu kỳ D (V_dc = V_a/(1−D)) là:', options: ['E_b = 14.4 V ; V_a = 11.4 V ; D = 0.905', 'E_b = 14.4 V ; V_a = 17.4 V ; D = 0.855', 'E_b = 24.0 V ; V_a = 21.0 V ; D = 0.825', 'E_b = 14.4 V ; V_a = 14.4 V ; D = 0.880'], ans: 0, exp: 'E_b = 0.08×180 = 14.4 V; V_a = E_b − I_a R_a = 14.4 − 3 = 11.4 V; D = 1 − 11.4/120 = 0.905 (Baitap_CD1 P2 Câu 38).' },
        { type: 'exercise', q: '[BT CĐ1 - P2 Câu 38d] Trong bài toán xe điện hãm tái sinh trên (V_a = 11.4 V, I_a = 30 A, bỏ qua tổn hao bộ băm), công suất điện thu hồi nạp về ắc-quy bằng:', options: ['342 W', '432 W', '3600 W', '90 W'], ans: 0, exp: 'P_thu hồi = V_a · I_a = 11.4 × 30 = 342 W (tổn hao đồng trên R_a = 30²×0.1 = 90 W; tổng cơ năng E_b·I_a = 432 W) (Baitap_CD1 P2 Câu 38d).' },
        { type: 'exercise', q: 'Động cơ bước Hybrid góc cơ bản 1.8° cài đặt vi bước 1/8 trên driver A4988 (MS1=1, MS2=1, MS3=0). Số xung/vòng N_s và tốc độ quay khi cấp f_p = 3200 Hz là:', options: ['N_s = 1600 xung/vòng ; n = 120 rpm', 'N_s = 200 xung/vòng ; n = 960 rpm', 'N_s = 800 xung/vòng ; n = 240 rpm', 'N_s = 3200 xung/vòng ; n = 60 rpm'], ans: 0, exp: 'α = 1.8°/8 = 0.225° ⇒ N_s = 360/0.225 = 1600 xung/vòng ⇒ n = 60×3200/1600 = 120 rpm (Trang 60–68 - L14).' },
        { type: 'exercise', q: 'Động cơ bước 1.8° chạy chế độ Half-Step (0.9°/xung). Để trục quay chính xác một góc θ = 270°, bộ điều khiển cần phát ra bao nhiêu xung STEP?', options: ['300 xung', '150 xung', '400 xung', '600 xung'], ans: 0, exp: 'N = θ / α = 270° / 0.9° = 300 xung (Trang 60 - L14).' },
        { type: 'exercise', q: 'Động cơ bước 1.8° cài đặt vi bước 1/16 trên driver A4988. Tổ hợp chân chọn (MS1, MS2, MS3) và số xung để quay hết 1 vòng là:', options: ['MS1=1, MS2=1, MS3=1 ; 3200 xung/vòng', 'MS1=0, MS2=0, MS3=0 ; 200 xung/vòng', 'MS1=1, MS2=0, MS3=0 ; 400 xung/vòng', 'MS1=0, MS2=1, MS3=0 ; 800 xung/vòng'], ans: 0, exp: 'Bảng A4988 Slide 68 - L14: 111 = vi bước 1/16 ⇒ 200 × 16 = 3200 xung/vòng (Trang 65, 68 - L14).' },
        { type: 'exercise', q: 'Hệ truyền động DC 4 góc phần tư dùng bộ biến đổi kép (Dual Converter) 3 pha để đảo chiều và hãm tái sinh cầu trục sử dụng tổng cộng bao nhiêu SCR?', options: ['12 SCR (2 cầu 6-SCR mắc song song ngược)', '6 SCR', '4 SCR', '3 SCR'], ans: 0, exp: '1 cầu 6-SCR thuận + 1 cầu 6-SCR nghịch = 12 SCR (Trang 51 - L14).' },
        { type: 'exercise', q: 'Trên biến tần VFD 3 pha có tỉ số V/f định mức 400 V / 50 Hz (= 8 V/Hz). Nếu cần chạy động cơ ở tốc độ tương ứng tần số f = 15 Hz, điện áp đặt lý thuyết là:', options: ['120 V', '200 V', '400 V', '60 V'], ans: 0, exp: 'V = 8 × 15 = 120 V (Trang 33 - L14).' },
        { type: 'exercise', q: 'Một động cơ bước Hybrid 0.9° (400 bước đủ/vòng) chạy ở chế độ Full-Step cần quay với tốc độ n = 300 rpm. Tần số xung STEP f_p cần cấp là:', options: ['2000 Hz (2 kHz)', '1000 Hz', '4000 Hz', '500 Hz'], ans: 0, exp: 'f_p = n · N_s / 60 = 300 × 400 / 60 = 2000 Hz (Trang 60 - L14).' },
        { type: 'exercise', q: 'Một hệ truyền động DC 4 góc phần tư đang hãm hạ tải (tốc độ dương n > 0 nhưng mô-men hãm ngược chiều M < 0 ⇒ công suất P < 0). Hệ đang làm việc ở góc phần tư nào?', options: ['Góc phần tư II (Q II — Hãm tái sinh chiều thuận)', 'Góc phần tư I (Q I — Động cơ chiều thuận)', 'Góc phần tư III (Q III — Động cơ chiều nghịch)', 'Góc phần tư IV (Q IV — Hãm chiều nghịch)'], ans: 0, exp: 'Q I: n>0, M>0; Q II: n>0, M<0 (hãm); Q III: n<0, M<0; Q IV: n<0, M>0 (Trang 49–50 - L14).' }
      ]
    }
  );
})();
