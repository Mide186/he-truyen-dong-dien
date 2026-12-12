// Chương 1 (Phần 1): Bài 1 – Bài 4 | Lý thuyết rõ ràng, Công thức chuẩn phân số/căn, Hình minh họa SVG & 80 câu hỏi (20 câu/bài)
(function () {
  const M = window.MathFmt;
  window.KNOWLEDGE_MODULES = window.KNOWLEDGE_MODULES || [];

  window.KNOWLEDGE_MODULES.push(
    // ==================== BÀI 1 ====================
    {
      id: 'ch1-b1',
      chapter: 1,
      chapterTitle: 'Chương 1: Linh kiện & Mạch điện tử',
      code: 'Bài 1',
      title: 'Ôn tập Phân tích Mạch điện',
      sourceFile: 'Chapter 1 - Electronic Devices and Circuits_1.pdf (L1)',
      duration: '30 phút',
      summary: 'Nguồn độc lập/phụ thuộc, trị trung bình (AVG) & hiệu dụng (RMS), phần tử R–L–C, cỡ dây AWG, nối đất & đo lường, định lý KVL/KCL, Xếp chồng, Thévenin–Norton, Mạng 2 cửa & Hệ thống 3 pha.',
      sections: [
        {
          heading: '1. Nguồn tín hiệu, Trị trung bình (AVG) & Trị hiệu dụng (RMS)',
          ref: 'Trang 7–14 - L1',
          html: `
            <div class="diagram-slot" data-svg="sineWaveDiagram"></div>
            <p>Trong phân tích mạch điện – điện tử công nghiệp, bước đầu tiên là hiểu rõ bản chất tín hiệu một chiều (DC), xoay chiều (AC) và phân biệt <strong>nguồn độc lập</strong> với <strong>nguồn phụ thuộc</strong> (dùng để mô hình hóa BJT, FET, Op-Amp).</p>
            <div class="key-concept-grid">
              <div class="concept-box">
                <div class="c-title">Phân loại nguồn điện trong mô hình mạch</div>
                • <strong>Nguồn độc lập (vòng tròn):</strong> Giữ điện áp V<sub>S</sub> hoặc dòng I<sub>S</sub> cố định bất kể tải.<br>
                • <strong>4 nguồn phụ thuộc tuyến tính (hình thoi):</strong><br>
                &nbsp;&nbsp;– <strong>VCVS (VDVS):</strong> v = μv<sub>x</sub> (mô hình Op-Amp)<br>
                &nbsp;&nbsp;– <strong>CCCS (CDCS):</strong> i = βi<sub>x</sub> (mô hình BJT: I<sub>C</sub> = βI<sub>B</sub>)<br>
                &nbsp;&nbsp;– <strong>VCCS (VDCS):</strong> i = g<sub>m</sub>v<sub>x</sub> (mô hình FET / Hybrid-π)<br>
                &nbsp;&nbsp;– <strong>CCVS (CDVS):</strong> v = r<sub>m</sub>i<sub>x</sub> (bộ khuếch đại trở kháng truyền).
              </div>
              <div class="concept-box">
                <div class="c-title">Ý nghĩa vật lý của AVG vs. RMS</div>
                • <strong>Trị trung bình (AVG):</strong> Biểu diễn <em>thành phần DC</em> (tỷ lệ với tổng điện tích truyền qua trong 1 chu kỳ → quyết định khả năng nạp ắc-quy, mạ điện, giá trị DC sau chỉnh lưu).<br>
                • <strong>Trị hiệu dụng (RMS):</strong> Mức điện áp/dòng DC tương đương sinh ra <em>cùng công suất tỏa nhiệt trung bình</em> trên cùng tải điện trở R. Mọi thông số lưới điện (220 V, 380 V) đều là <strong>trị hiệu dụng RMS</strong>!
              </div>
            </div>
            <div class="formula-visual">
              <div class="fv-head">
                <span class="fv-title">Công thức Trị trung bình (AVG) &amp; Trị hiệu dụng (RMS)</span>
                <span class="fv-badge">Sóng tuần hoàn chu kỳ T</span>
              </div>
              <div class="fv-eq">
                <div class="math-expr">V<sub>avg</sub> = ${M.frac('1', 'T')} ${M.integral('0', 'T')} v(t) dt &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp; V<sub>RMS</sub> = ${M.sqrt(`${M.frac('1', 'T')} ${M.integral('0', 'T')} v<sup>2</sup>(t) dt`)}</div>
              </div>
              <div class="fv-vars">
                <span class="var-chip"><strong>T = 1/f</strong>: chu kỳ sóng [s]</span>
                <span class="var-chip"><strong>V<sub>m</sub></strong>: biên độ đỉnh (Peak) [V]</span>
                <span class="var-chip"><strong>Sóng sin thuần:</strong> V<sub>avg</sub> = 0 ; V<sub>RMS</sub> = V<sub>m</sub> / √2 ≈ 0.707 V<sub>m</sub></span>
                <span class="var-chip"><strong>Nửa chu kỳ dương:</strong> I<sub>avg</sub> = (2/π)I<sub>m</sub> ≈ 0.637 I<sub>m</sub></span>
              </div>
              <div class="fv-tip">💡 <strong>Mẹo giải nhanh sóng sin có dịch mức DC:</strong> Nếu v(t) = V<sub>DC</sub> + V<sub>m</sub> sin(ωt) thì <strong>V<sub>avg</sub> = V<sub>DC</sub></strong> và <strong>V<sub>RMS</sub> = ${M.sqrt(`V<sub>DC</sub><sup>2</sup> + ${M.frac('V<sub>m</sub><sup>2</sup>', '2')}`)}</strong>. Công suất nhiệt trên tải R luôn tính theo RMS: P = V<sub>RMS</sub><sup>2</sup> / R = I<sub>RMS</sub><sup>2</sup>·R.</div>
            </div>
            <div class="worked-example">
              <div class="we-head">🧪 Ví dụ minh họa — Tính V<sub>avg</sub>, V<sub>RMS</sub> và Công suất tải</div>
              <div class="we-problem">Đặt điện áp v(t) = 6 + 8√2·sin(100πt) (V) lên tải điện trở R = 10 Ω. Tính V<sub>avg</sub>, V<sub>RMS</sub> và công suất trung bình P.</div>
              <ol class="we-steps">
                <li>Nhận dạng: thành phần DC là V<sub>DC</sub> = 6 V; thành phần AC có biên độ đỉnh V<sub>m</sub> = 8√2 V ⇒ V<sub>AC,RMS</sub> = V<sub>m</sub>/√2 = 8 V.</li>
                <li>Trị trung bình: V<sub>avg</sub> = V<sub>DC</sub> = <strong>6 V</strong> (vì trung bình của hàm sin trên 1 chu kỳ bằng 0).</li>
                <li>Trị hiệu dụng tổng hợp: V<sub>RMS</sub> = ${M.sqrt('6<sup>2</sup> + 8<sup>2</sup>')} = ${M.sqrt('100')} = <strong>10 V</strong>.</li>
                <li>Công suất nhiệt trung bình: P = V<sub>RMS</sub><sup>2</sup> / R = 10<sup>2</sup> / 10 = <strong>10 W</strong>.</li>
              </ol>
              <div class="we-ans">Kết quả: V<sub>avg</sub> = 6 V • V<sub>RMS</sub> = 10 V • P = 10 W</div>
            </div>`
        },
        {
          heading: '2. Phần tử R–L–C, Mạch lọc RC, Cầu phân áp, Cầu Wheatstone & Đo lường',
          ref: 'Trang 15–42 - L1',
          html: `
            <div class="diagram-slot" data-svg="rcFilterWheatstone"></div>
            <table class="data-table">
              <thead><tr><th>Phần tử</th><th>Quan hệ thời gian V – I</th><th>Tổng trở phức Z(jω)</th><th>Hành vi ở DC (f = 0) &amp; Tần cao (f → ∞)</th></tr></thead>
              <tbody>
                <tr><td><strong>Điện trở (R, Ω)</strong></td><td>v = iR ; G = ${M.frac('1', 'R')} [S]</td><td>Z<sub>R</sub> = R (góc 0°)</td><td>Không đổi theo tần số; tiêu tán năng lượng thành nhiệt p = i<sup>2</sup>R.</td></tr>
                <tr><td><strong>Tụ điện (C, F)</strong></td><td>i = C ${M.frac('dv', 'dt')} ; W = ${M.frac('1', '2')}Cv<sup>2</sup></td><td>Z<sub>C</sub> = ${M.frac('1', 'jωC')} = ${M.frac('−j', '2πfC')}</td><td><strong>DC: hở mạch</strong> (chặn DC); <strong>Tần cao: nối tắt</strong> (cho AC đi qua → tụ ghép/tụ lọc).</td></tr>
                <tr><td><strong>Cuộn cảm (L, H)</strong></td><td>v = L ${M.frac('di', 'dt')} ; W = ${M.frac('1', '2')}Li<sup>2</sup></td><td>Z<sub>L</sub> = jωL = j2πfL</td><td><strong>DC: nối tắt</strong> (R dây ≈ 0); <strong>Tần cao: hở mạch</strong> (chặn dòng gợn/nhiễu cao tần).</td></tr>
              </tbody>
            </table>
            <div class="formula-visual">
              <div class="fv-head">
                <span class="fv-title">Cầu phân áp, Mạch lọc RC &amp; Cầu Wheatstone</span>
                <span class="fv-badge">3 mạch nền tảng Chương 1</span>
              </div>
              <div class="fv-eq">
                <div class="math-expr">V<sub>out</sub> = V<sub>in</sub> · ${M.frac('R<sub>2</sub>', 'R<sub>1</sub> + R<sub>2</sub>')} &nbsp;&nbsp;|&nbsp;&nbsp; f<sub>c</sub> = ${M.frac('1', '2π R C')} &nbsp;&nbsp;|&nbsp;&nbsp; R<sub>x</sub> = R<sub>3</sub> · ${M.frac('R<sub>2</sub>', 'R<sub>1</sub>')}</div>
              </div>
              <div class="fv-vars">
                <span class="var-chip"><strong>f<sub>c</sub></strong>: tần số cắt −3 dB [Hz]</span>
                <span class="var-chip"><strong>τ = R·C</strong>: hằng số thời gian [s]</span>
                <span class="var-chip"><strong>Cầu cân bằng:</strong> V<sub>AB</sub> = 0 khi tích chéo bằng nhau</span>
              </div>
              <div class="fv-tip">💡 <strong>Lưu ý ảnh hưởng tải khi đo (Loading Effect):</strong> Khi mắc Vôn kế nội trở R<sub>in</sub> song song với R<sub>2</sub>, điện trở tương đương giảm thành R<sub>2</sub>∥R<sub>in</sub> làm điện áp đo được <strong>luôn nhỏ hơn</strong> lý thuyết!</div>
            </div>
            <div class="diagram-slot" data-svg="exVoltmeterDivider"></div>
            <div class="key-concept-grid">
              <div class="concept-box">
                <div class="c-title">Cỡ dây AWG &amp; Nguyên tắc Nối đất</div>
                • Chỉ số <strong>AWG càng nhỏ</strong> → đường kính đồng càng lớn → R càng nhỏ → chịu dòng càng cao (14 AWG ≈ 15 A; 12 AWG ≈ 20 A; 10 AWG ≈ 30 A; 8 AWG ≈ 40 A).<br>
                • <strong>Chống vòng lặp đất (Ground Loop):</strong> Nối đất 1 điểm (Single-Point / Star Ground) hoặc Bus Bar để dòng công suất không tạo sụt áp nhiễu lên dây mass tín hiệu.
              </div>
              <div class="concept-box warn">
                <div class="c-title">Quy tắc Đo lường Bắt buộc bằng VOM</div>
                • <strong>Vôn kế:</strong> Mắc <strong>song song</strong> với phần tử (R<sub>in</sub> lý tưởng = ∞).<br>
                • <strong>Ampe kế:</strong> Mắc <strong>nối tiếp</strong> trong nhánh (R<sub>in</sub> lý tưởng = 0).<br>
                • <strong>Ohm kế:</strong> <strong>CẤM tuyệt đối đo điện trở trên mạch đang có điện!</strong><br>
                • Nguồn DC phòng thí nghiệm: cần nối cầu (jumper) giữa cực (−) và cọc Earth nếu muốn lấy Earth làm mốc 0 V.
              </div>
            </div>`
        },
        {
          heading: '3. Định lý Mạch điện (KVL/KCL, Xếp chồng, Thévenin–Norton), Mạng 2 cửa & 3 pha',
          ref: 'Trang 43–59 - L1',
          html: `
            <div class="diagram-slot" data-svg="theveninNortonDiagram"></div>
            <div class="step-flow">
              <div class="step-node"><span class="step-num">BƯỚC 1</span><strong>Định luật Kirchhoff</strong>KCL tại nút: ${M.sigma()} i = 0.<br>KVL quanh vòng kín: ${M.sigma()} v = 0.</div>
              <div class="step-node"><span class="step-num">BƯỚC 2</span><strong>Xếp chồng (Superposition)</strong>Tắt nguồn áp → nối tắt; tắt nguồn dòng → hở mạch. <strong>Giữ nguyên nguồn phụ thuộc!</strong> Không cộng trực tiếp công suất.</div>
              <div class="step-node"><span class="step-num">BƯỚC 3</span><strong>Thévenin – Norton</strong>V<sub>Th</sub> = V<sub>oc</sub> (hở mạch); I<sub>N</sub> = I<sub>sc</sub> (ngắn mạch); Z<sub>Th</sub> = V<sub>oc</sub> / I<sub>sc</sub>. Có nguồn phụ thuộc dùng nguồn thử V<sub>dp</sub>/I<sub>dp</sub>.</div>
              <div class="step-node"><span class="step-num">BƯỚC 4</span><strong>Phối hợp trở kháng</strong>Truyền điện áp: chọn <strong>Z<sub>in</sub> &gt; 10·Z<sub>out</sub></strong>. Truyền công suất cực đại: Z<sub>L</sub> = Z<sub>Th</sub><sup>*</sup>.</div>
            </div>
            <div class="formula-visual">
              <div class="fv-head">
                <span class="fv-title">Mạng 2 cửa (Tham số h) &amp; Hệ thống Điện 3 pha đối xứng</span>
                <span class="fv-badge">Liên hệ trực tiếp BJT &amp; Động cơ 3 pha</span>
              </div>
              <div class="fv-eq">
                <div class="math-expr">V<sub>1</sub> = h<sub>11</sub>I<sub>1</sub> + h<sub>12</sub>V<sub>2</sub> &nbsp;|&nbsp; I<sub>2</sub> = h<sub>21</sub>I<sub>1</sub> + h<sub>22</sub>V<sub>2</sub> &nbsp;&nbsp;&nbsp;•&nbsp;&nbsp;&nbsp; V<sub>dây (Y)</sub> = ${M.sqrt('3')} · V<sub>pha</sub></div>
              </div>
              <div class="fv-vars">
                <span class="var-chip"><strong>h<sub>21</sub> = h<sub>FE</sub> = β</strong>: hệ số khuếch đại dòng BJT</span>
                <span class="var-chip"><strong>h<sub>11</sub> = h<sub>ie</sub></strong>: trở kháng vào</span>
                <span class="var-chip"><strong>Hệ 3 pha Y:</strong> V<sub>dây</sub> sớm pha 30° so với V<sub>pha</sub> (220 V → 380 V)</span>
              </div>
            </div>
            <div class="app-strip">
              <div class="app-strip-title">⚙ Ứng dụng thực tế của Bài 1 trong Hệ truyền động điện</div>
              <div class="app-list">
                <div class="app-item"><strong>Cầu phân áp &amp; Cầu Wheatstone</strong>Đọc cảm biến nhiệt NTC/RTD, quang trở LDR (Đề 251 Hình 1), cảm biến lực Loadcell/Strain Gauge.</div>
                <div class="app-item"><strong>Mạch lọc thông thấp RC</strong>Khử nhiễu đóng cắt PWM trên đường đọc dòng/áp về ADC của vi điều khiển &amp; PLC.</div>
                <div class="app-item"><strong>Biến đổi Thévenin</strong>Rút gọn mạch cầu phân áp ở cực Base BJT (Bài 4) để giải điểm tĩnh Q chỉ trong 2 dòng!</div>
              </div>
            </div>`
        }
      ],
      quiz: [
        // 10 Lý thuyết
        { type: 'theory', q: 'Phát biểu nào ĐÚNG về Định lý Xếp chồng (Superposition) trong phân tích mạch tuyến tính?', options: ['Áp dụng trực tiếp để cộng công suất tiêu thụ trên điện trở', 'Khi tắt nguồn dòng độc lập thì nối tắt hai đầu nguồn', 'Không áp dụng trực tiếp cho công suất và KHÔNG được tắt các nguồn phụ thuộc', 'Chỉ áp dụng cho mạch chứa Diode và Transistor'], ans: 2, exp: 'Công suất P = I²R là hàm bậc 2 (phi tuyến) nên không cộng xếp chồng trực tiếp; nguồn phụ thuộc phải luôn giữ nguyên (Trang 46–47 - L1).' },
        { type: 'theory', q: 'So sánh hai loại dây đồng theo chuẩn American Wire Gauge (AWG): dây 10 AWG và dây 14 AWG:', options: ['10 AWG nhỏ hơn và chịu dòng thấp hơn 14 AWG', '10 AWG có tiết diện lớn hơn, điện trở nhỏ hơn và chịu dòng cao hơn 14 AWG', 'Cả hai có cùng tiết diện', '14 AWG chịu dòng 100 A'], ans: 1, exp: 'Chỉ số AWG càng nhỏ thì đường kính dây đồng càng lớn, điện trở trên mỗi km càng nhỏ và chịu dòng càng cao (Trang 20–22 - L1).' },
        { type: 'theory', q: 'Quy tắc an toàn BẮT BUỘC khi đo điện trở bằng đồng hồ VOM (Ohmmeter) là gì?', options: ['Đo song song khi mạch đang cấp điện', 'Tuyệt đối không đo điện trở trên mạch đang có nguồn điện', 'Mắc nối tiếp với tải đang hoạt động', 'Chỉ đo khi mạch đang ngắn mạch'], ans: 1, exp: 'Ohmmeter phát nguồn dòng/áp chuẩn nội bộ; đo trên mạch có điện gây sai kết quả và hỏng đồng hồ (Trang 40 - L1).' },
        { type: 'theory', q: 'Để truyền tín hiệu điện áp giữa tầng phát (Z_out) và tầng thu (Z_in) không bị suy hao (sụt áp tải), quy tắc thiết kế là:', options: ['Z_in < Z_out / 10', 'Z_in = Z_out', 'Z_in > 10 · Z_out', 'Z_out > 10 · Z_in'], ans: 2, exp: 'Trở kháng vào lớn hơn ít nhất 10 lần trở kháng ra giúp dòng tải rất nhỏ, giữ nguyên biên độ tín hiệu (Trang 55–56 - L1).' },
        { type: 'theory', q: 'Khi tìm tổng trở tương đương Thévenin Z_Th cho mạch có chứa nguồn phụ thuộc tuyến tính, phương pháp đúng là:', options: ['Tắt tất cả các nguồn kể cả nguồn phụ thuộc', 'Tắt các nguồn độc lập, giữ nguyên nguồn phụ thuộc rồi đặt nguồn thử tìm Z_Th = V_dp / I_dp (hoặc dùng V_oc / I_sc)', 'Bỏ qua nguồn phụ thuộc', 'Z_Th luôn bằng 0 Ω'], ans: 1, exp: 'Không bao giờ được triệt tiêu nguồn phụ thuộc khi tìm Z_Th (Trang 49–51 - L1).' },
        { type: 'theory', q: 'Trị hiệu dụng (RMS) của một dòng điện xoay chiều có ý nghĩa vật lý là gì?', options: ['Giá trị trung bình đại số trong 1 chu kỳ', 'Giá trị dòng điện một chiều (DC) tương đương sinh ra cùng một công suất tỏa nhiệt trung bình trên cùng điện trở tải', 'Giá trị đỉnh cực đại của sóng sin', 'Giá trị đo được ở thời điểm t = 0'], ans: 1, exp: 'RMS (Root Mean Square) quy đổi về mức DC tương đương về mặt công suất nhiệt P = I_RMS² · R (Trang 11 - L1).' },
        { type: 'theory', q: 'Trong sơ đồ mạch điện, Vôn kế lý tưởng và Ampe kế lý tưởng có nội trở lần lượt bằng:', options: ['Vôn kế: R_in = 0 Ω ; Ampe kế: R_in = ∞', 'Vôn kế: R_in = ∞ ; Ampe kế: R_in = 0 Ω', 'Cả hai đều có R_in = 1 kΩ', 'Cả hai đều có R_in = 0 Ω'], ans: 1, exp: 'Vôn kế mắc song song cần R_in = ∞ để không hút dòng rẽ; Ampe kế mắc nối tiếp cần R_in = 0 để không gây sụt áp (Trang 40 - L1).' },
        { type: 'theory', q: 'Lỗi nối đất phổ biến nào ở bộ nguồn DC phòng thí nghiệm khiến dòng điện qua tải bằng 0 dù nguồn đang bật 12 V?', options: ['Nối tải giữa cực (+) và cọc Earth Ground nhưng quên gắn dây nối cầu (jumper) từ cực (−) sang Earth Ground', 'Nối tải giữa cực (+) và cực (−)', 'Dùng dây 12 AWG', 'Bật nguồn ở chế độ DC'], ans: 0, exp: 'Cực (−) đang nổi (floating) không nối với Earth nên không khép kín mạch dòng điện (Trang 38 - L1).' },
        { type: 'theory', q: 'Trong mạng hai cửa (Two-Port Network), các tham số lai h (h_11, h_12, h_21, h_22) biểu diễn mối quan hệ giữa cặp biến nào?', options: ['V_1 và I_2 theo I_1 và V_2', 'V_1 và V_2 theo I_1 và I_2', 'I_1 và I_2 theo V_1 và V_2', 'Chỉ dùng cho điện trở thuần'], ans: 0, exp: 'V_1 = h_11·I_1 + h_12·V_2 và I_2 = h_21·I_1 + h_22·V_2 (h_21 = h_FE là hệ số khuếch đại dòng của BJT!) (Trang 58 - L1).' },
        { type: 'theory', q: 'Trong hệ thống điện 3 pha đối xứng đấu hình Sao (Y), điện áp dây so với điện áp pha có đặc điểm:', options: ['Bằng nhau về biên độ và cùng pha', 'Lớn gấp √3 lần về biên độ và sớm pha hơn 30°', 'Nhỏ hơn √3 lần và trễ pha 90°', 'Lớn gấp 3 lần và ngược pha 180°'], ans: 1, exp: 'Hệ 3 pha hình sao (Y) có V_dây = √3 · V_pha và lệch sớm pha 30° (Trang 59 - L1).' },
        // 10 Bài tập (có hình SVG minh họa!)
        { type: 'exercise', svg: { fn: 'sineWaveDiagram', args: { vm: '3√2 V (dịch +4 V)', vrms: 'Tính V_RMS', caption: 'Tín hiệu v(t) = 4 + 3√2·sin(100πt) V' } }, q: 'Cho tín hiệu điện áp v(t) = 4 + 3√2·sin(100πt) (V). Giá trị trung bình V_avg và trị hiệu dụng V_RMS lần lượt là:', options: ['V_avg = 4 V ; V_RMS = 5 V', 'V_avg = 0 V ; V_RMS = 7 V', 'V_avg = 4 V ; V_RMS = 7 V', 'V_avg = 3 V ; V_RMS = 4.24 V'], ans: 0, exp: 'V_avg = A_DC = 4 V; V_RMS = √(A_DC² + A_m²/2) = √(16 + 18/2) = √25 = 5 V (Trang 13 - L1).' },
        { type: 'exercise', svg: { fn: 'sineWaveDiagram', args: { vm: '311.13 V', vrms: '220 V (50 Hz)', caption: 'Lưới điện xoay chiều 1 pha 220 V RMS' } }, q: 'Lưới điện 1 pha Việt Nam 220 V (RMS), 50 Hz cấp cho tải điện trở sưởi R = 10 Ω. Biên độ đỉnh V_m và công suất tỏa nhiệt P là:', options: ['V_m ≈ 311.13 V ; P = 4840 W', 'V_m = 220 V ; P = 2200 W', 'V_m ≈ 155.5 V ; P = 2420 W', 'V_m ≈ 311.13 V ; P = 9680 W'], ans: 0, exp: 'V_m = 220√2 ≈ 311.13 V; P = V_RMS² / R = 220² / 10 = 4840 W (Trang 12–15 - L1).' },
        { type: 'exercise', svg: { fn: 'theveninNortonDiagram', args: { vth: 'V_Th = 8 V', zth: 'Z_Th = 5 Ω', inor: 'I_N = ?', caption: 'Chuyển đổi mạng tuyến tính 1 cửa' } }, q: 'Một mạch tuyến tính 1 cửa đo được điện áp hở mạch V_oc = 8 V và dòng ngắn mạch I_sc = 1.6 A. Tổng trở Z_Th và dẫn nạp Norton Y_N bằng:', options: ['Z_Th = 5 Ω ; Y_N = 0.2 S', 'Z_Th = 12.8 Ω ; Y_N = 0.08 S', 'Z_Th = 0.2 Ω ; Y_N = 5 S', 'Z_Th = 10 Ω ; Y_N = 0.1 S'], ans: 0, exp: 'Z_Th = V_oc / I_sc = 8 / 1.6 = 5 Ω; Y_N = 1 / Z_Th = 0.2 S (Trang 50–54 - L1).' },
        { type: 'exercise', svg: { fn: 'exVoltmeterDivider', args: { vb: '6 V', r1: '10 kΩ', r2: '5 kΩ', rin: '100 kΩ' } }, q: 'Quan sát sơ đồ cầu phân áp trên (V_B = 6 V, R_1 = 10 kΩ, R_2 = 5 kΩ). Dùng Vôn kế nội trở R_in = 100 kΩ đo trên R_2 thì điện áp lý thuyết và giá trị đồng hồ chỉ xấp xỉ:', options: ['Lý thuyết 2.00 V ; đo được 1.94 V', 'Lý thuyết 4.00 V ; đo được 3.90 V', 'Lý thuyết 3.00 V ; đo được 3.00 V', 'Lý thuyết 2.00 V ; đo được 2.50 V'], ans: 0, exp: 'Lý thuyết: 6 × 5/(10+5) = 2.00 V. Khi mắc Vôn kế: R_2∥R_in = 5k∥100k = 4.762 kΩ ⇒ V_đo = 6 × 4.762/(10+4.762) ≈ 1.94 V (Trang 40 - L1).' },
        { type: 'exercise', svg: { fn: 'exVoltmeterDivider', args: { vb: '12 V', r1: '2 kΩ', r2: '6 kΩ', rin: '∞ (lý tưởng)' } }, q: 'Cho cầu phân áp trên với nguồn 12 V, R_1 = 2 kΩ, R_2 = 6 kΩ, Vôn kế lý tưởng. Số chỉ của Vôn kế và dòng điện qua R_1 bằng:', options: ['V = 9 V ; I = 1.5 mA', 'V = 3 V ; I = 1.5 mA', 'V = 9 V ; I = 6 mA', 'V = 6 V ; I = 2 mA'], ans: 0, exp: 'I = 12 / (2k + 6k) = 1.5 mA ⇒ V_R2 = 1.5 mA × 6 kΩ = 9 V.' },
        { type: 'exercise', q: 'Tính trị trung bình của dòng điện hình sin chỉnh lưu nửa chu kỳ i(t) = I_m·sin(ωt) trong nửa chu kỳ dương (từ 0 đến π) biết I_m = 10 A:', options: ['6.37 A', '7.07 A', '5.00 A', '3.18 A'], ans: 0, exp: 'I_avg(nửa chu kỳ) = (2/π)·I_m = (2/3.1416)×10 ≈ 6.37 A (Trang 14 - L1).' },
        { type: 'exercise', q: 'Một Ampe kế có nội trở R_in = 0.2 Ω được mắc nối tiếp để đo dòng qua tải R_1 = 10 Ω nối với pin 1.5 V. Dòng điện thực tế (chưa gắn đồng hồ) và dòng đo được lần lượt là:', options: ['Thực tế 0.150 A ; đo được 0.147 A', 'Thực tế 0.150 A ; đo được 0.150 A', 'Thực tế 0.147 A ; đo được 0.150 A', 'Thực tế 0.300 A ; đo được 0.250 A'], ans: 0, exp: 'I_thực = 1.5/10 = 0.150 A; I_đo = 1.5/(10 + 0.2) ≈ 0.147 A (sai số 2%) (Trang 40 - L1).' },
        { type: 'exercise', q: 'Một tụ điện C = 100 µF nối vào nguồn sin tần số f = 50 Hz. Độ lớn dung kháng |Z_C| = 1 / (2πfC) xấp xỉ:', options: ['31.83 Ω', '318.3 Ω', '3.18 Ω', '159.2 Ω'], ans: 0, exp: '|Z_C| = 1 / (2π × 50 × 100×10^-6) = 1 / 0.031416 ≈ 31.83 Ω (Trang 16 - L1).' },
        { type: 'exercise', q: 'Một cuộn cảm L = 20 mH làm việc ở tần số 50 Hz. Cảm kháng X_L = 2πfL bằng:', options: ['6.28 Ω', '0.628 Ω', '62.8 Ω', '3.14 Ω'], ans: 0, exp: 'X_L = 2π × 50 × 20×10^-3 = 2π ≈ 6.28 Ω (Trang 17 - L1).' },
        { type: 'exercise', q: 'Hệ thống điện 3 pha đối xứng đấu hình Sao (Y) có điện áp pha hiệu dụng V_pha = 220 V. Điện áp dây hiệu dụng V_dây xấp xỉ:', options: ['381 V (lưới 380/400 V)', '220 V', '311 V', '660 V'], ans: 0, exp: 'V_dây = √3 · V_pha = 1.732 × 220 ≈ 381 V (Trang 59 - L1).' }
      ]
    },

    // ==================== BÀI 2 ====================
    {
      id: 'ch1-b2',
      chapter: 1,
      chapterTitle: 'Chương 1: Linh kiện & Mạch điện tử',
      code: 'Bài 2',
      title: 'Tổng quan Hệ truyền động điện',
      sourceFile: 'Lecture 2 - Electronic Devices and Circuits - cont^.pdf (L2)',
      duration: '25 phút',
      summary: 'Cấu trúc 2 nhánh Động lực & Điều khiển, vai trò Gate Driver, 11 chức năng điều khiển cốt lõi, cách ly điện (Galvanic Isolation), lưới điện & DC Nano-grid và yêu cầu bộ biến đổi công suất.',
      sections: [
        {
          heading: '1. Kiến trúc 2 nhánh Động lực – Điều khiển & Vai trò Gate Driver',
          ref: 'Trang 3–10 - L2',
          html: `
            <div class="diagram-slot" data-svg="diagramDriveSystem"></div>
            <p>Mọi hệ truyền động điện hiện đại (từ robot, máy CNC, băng tải cho tới xe điện EV) đều tổ chức thành <strong>2 nhánh tách biệt</strong> nhằm tối ưu hiệu suất năng lượng đồng thời bảo vệ phần xử lý thông tin áp thấp.</p>
            <div class="key-concept-grid">
              <div class="concept-box">
                <div class="c-title">Nhánh Động lực (Power Path — Xử lý Năng lượng)</div>
                <strong>Nguồn điện</strong> (Lưới AC 220/380 V, Pin/DC Bus) → <strong>Bộ biến đổi công suất</strong> (Chỉnh lưu AC–DC, Băm xung DC–DC, Nghịch lưu DC–AC, Biến đổi AC–AC) → <strong>Động cơ</strong> (DC, KĐB 3 pha, Servo, Stepper) → <strong>Cơ cấu chấp hành / Tải cơ khí</strong>.
              </div>
              <div class="concept-box">
                <div class="c-title">Nhánh Điều khiển (Control Path — Xử lý Thông tin)</div>
                <strong>Nguồn phụ cách ly</strong> cấp cho <strong>Bộ điều khiển</strong> (MCU/DSP/PLC) nhận <em>Lệnh đặt (Reference)</em> + <em>Phản hồi cảm biến</em> (Encoder, Hall, Shunt dòng) → qua <strong>Gate Driver</strong> đóng cắt các khóa bán dẫn công suất.
              </div>
            </div>
            <div class="callout-box">
              <strong>Bản chất hay thi về Gate Driver / Motor Driver:</strong> Nằm ở <strong>nhánh điều khiển / giao tiếp</strong> (KHÔNG gánh dòng tải động cơ), thực hiện 5 nhiệm vụ cốt lõi: (1) Dịch mức điện áp (Level Shifting); (2) Cách ly điện (Galvanic Isolation); (3) Khuếch đại dòng nạp/xả cực cổng Gate; (4) Chèn thời gian chết (Dead-Time) tránh ngắn mạch nhánh cầu; (5) Bảo vệ ngắn mạch/quá dòng (DESAT/UVLO).
            </div>
            <ul class="bullet-list" style="margin-top:10px;">
              <li><strong>Phân cấp lưới điện:</strong> Nhà máy phát (3–36 kV) → Truyền tải cao áp (<strong>110–380 kV</strong> để giảm tổn hao I<sup>2</sup>R) → Phân phối trung áp (3–30 kV) → Hạ áp tiêu dùng (125–220 V / 380 V).</li>
              <li><strong>Hệ DC Nano-grid an toàn:</strong> Vận hành dưới <strong>60 V DC</strong> (Safe, Plug &amp; Play), không gây nguy hiểm điện giật khi chạm trực tiếp.</li>
            </ul>`
        },
        {
          heading: '2. Quá độ R–C, Tải cảm R–L & Mạch bảo vệ Diode Flyback',
          ref: 'Trang 6–14 - L2 & L1',
          html: `
            <div class="diagram-slot" data-svg="rcTransientFlyback"></div>
            <p>Trong hệ truyền động, tụ điện DC Bus, cuộn dây động cơ và cuộn hút Relay luôn tạo ra <strong>quá trình quá độ (Transient)</strong> mỗi khi đóng/ngắt. Hiểu hằng số thời gian τ giúp thiết kế mạch lọc, mạch tạo trễ và bảo vệ khóa bán dẫn khỏi bị đánh thủng.</p>
            <div class="formula-visual">
              <div class="fv-head">
                <span class="fv-title">Phương trình quá độ RC &amp; Sức điện động tự cảm cuộn dây RL</span>
                <span class="fv-badge">Nền tảng đóng cắt tải cảm</span>
              </div>
              <div class="fv-eq">
                <div class="math-expr">v<sub>C</sub>(t) = V<sub>S</sub> (1 − e<sup>−t / τ</sup>) &nbsp;&nbsp;|&nbsp;&nbsp; τ<sub>RC</sub> = R·C &nbsp;&nbsp;|&nbsp;&nbsp; τ<sub>RL</sub> = ${M.frac('L', 'R')} &nbsp;&nbsp;|&nbsp;&nbsp; e<sub>L</sub> = −L ${M.frac('di', 'dt')}</div>
              </div>
              <div class="fv-vars">
                <span class="var-chip"><strong>t = 1τ:</strong> nạp đạt 63.2% V<sub>S</sub></span>
                <span class="var-chip"><strong>t = 3τ:</strong> đạt 95.0% V<sub>S</sub></span>
                <span class="var-chip"><strong>t = 5τ:</strong> coi như xác lập (99.3%)</span>
                <span class="var-chip"><strong>di/dt cực lớn khi ngắt:</strong> sinh gai áp hàng trăm V!</span>
              </div>
              <div class="fv-tip">💡 <strong>Quy tắc sống còn với tải cảm:</strong> Mọi cuộn hút Relay, van điện từ Solenoid, động cơ DC khi đóng cắt bằng BJT/MOSFET đều <strong>BẮT BUỘC</strong> mắc song song ngược 1 Diode Flyback (1N4007 / Schottky) để khép vòng xả năng lượng từ W = ${M.frac('1', '2')}LI<sup>2</sup>.</div>
            </div>`
        },
        {
          heading: '3. Mô hình Bộ khuếch đại 2 cửa, Hiệu ứng tải & 6 Lý do Cách ly điện',
          ref: 'Trang 11–19 - L2',
          html: `
            <div class="diagram-slot" data-svg="ampTwoPortModel"></div>
            <div class="formula-visual">
              <div class="fv-head">
                <span class="fv-title">Độ lợi tổng thể &amp; Hiệu suất Hệ truyền động</span>
                <span class="fv-badge">Đánh giá chất lượng truyền tín hiệu &amp; năng lượng</span>
              </div>
              <div class="fv-eq">
                <div class="math-expr">A<sub>v(tổng)</sub> = ${M.frac('V<sub>out</sub>', 'V<sub>s</sub>')} = ${M.frac('R<sub>in</sub>', 'R<sub>s</sub> + R<sub>in</sub>')} · A<sub>v0</sub> · ${M.frac('R<sub>L</sub>', 'R<sub>out</sub> + R<sub>L</sub>')} &nbsp;&nbsp;|&nbsp;&nbsp; η = ${M.frac('P<sub>ra (cơ)</sub>', 'P<sub>vào (điện)</sub>')} × 100%</div>
              </div>
              <div class="fv-vars">
                <span class="var-chip"><strong>R<sub>in</sub> ≫ R<sub>s</sub>:</strong> chống suy hao ở ngõ vào</span>
                <span class="var-chip"><strong>R<sub>out</sub> ≪ R<sub>L</sub>:</strong> chống sụt áp khi mang tải</span>
                <span class="var-chip"><strong>η:</strong> hiệu suất tổng thể hệ truyền động</span>
              </div>
            </div>
            <div class="tag-grid" style="margin:10px 0;">
              <span class="pill">1. Khởi động / Dừng</span><span class="pill">2. Hãm (Cơ/Điện/Tái sinh)</span>
              <span class="pill">3. Điều khiển vị trí</span><span class="pill">4. Đảo chiều quay</span>
              <span class="pill">5. Điều khiển tốc độ</span><span class="pill">6. Điều khiển mô-men</span>
              <span class="pill">7. Tăng/Giảm tốc mềm</span><span class="pill">8. Điều khiển dòng công suất</span>
              <span class="pill">9. Phản hồi &amp; Ổn định</span><span class="pill">10. Khử nhiễu tải</span>
              <span class="pill">11. Giám sát &amp; Bảo vệ</span>
            </div>
            <table class="data-table">
              <thead><tr><th>Tiêu chí</th><th>Mạch Động lực (Xử lý Năng lượng)</th><th>Mạch Điều khiển (Xử lý Thông tin)</th></tr></thead>
              <tbody>
                <tr><td>Điện áp / Dòng / Công suất</td><td>Cao (hàng trăm V – kV; hàng chục – trăm A)</td><td>Thấp (3.3 V, 5 V, 12 V, 24 V; dòng mA)</td></tr>
                <tr><td>Linh kiện đặc trưng</td><td>Power Diode, SCR, Triac, Power MOSFET, IGBT</td><td>Op-Amp, Cảm biến, MCU/PLC, Gate Driver, Cổng logic</td></tr>
                <tr><td>Yêu cầu thiết kế hàng đầu</td><td>Hiệu suất cao, tổn hao thấp, tản nhiệt, chịu ngắn mạch</td><td>Độ chính xác, miễn nhiễm nhiễu EMI, đáp ứng nhanh</td></tr>
              </tbody>
            </table>
            <div class="app-strip">
              <div class="app-strip-title">🛡 6 Lý do Bắt buộc Cách ly điện (Galvanic Isolation) &amp; Linh kiện thực hiện</div>
              <div class="app-list">
                <div class="app-item"><strong>An toàn &amp; Bảo vệ MCU</strong>Ngăn điện áp 220–600 V lan sang người vận hành và cháy vi điều khiển khi van công suất hỏng.</div>
                <div class="app-item"><strong>Chống nhiễu &amp; Khác mốc đất</strong>Cắt vòng lặp mass công suất; cho phép kích van phía cao (High-side) thả nổi trên DC Bus.</div>
                <div class="app-item"><strong>Linh kiện cách ly chuẩn</strong>Optocoupler (PC817, 4N35, 6N137), Biến áp xung, Isolated DC–DC (LTM8047), Isolated Gate Driver.</div>
              </div>
            </div>`
        }
      ],
      quiz: [
        // 10 Lý thuyết
        { type: 'theory', q: 'Trong cấu trúc hệ truyền động điện, khối Gate Driver / Motor Driver thuộc nhánh nào và có vai trò gì?', options: ['Nhánh động lực chính, gánh dòng tải động cơ', 'Nhánh điều khiển/giao tiếp: dịch mức áp, cách ly, khuếch đại dòng kích cổng, tạo dead time và bảo vệ', 'Cảm biến đo mô-men tải', 'Nguồn cấp điện lưới 3 pha'], ans: 1, exp: 'Gate Driver nằm ở giao diện điều khiển để chuyển lệnh công suất thấp thành xung kích mạnh cho van công suất (Trang 3, 8 - L2).' },
        { type: 'theory', q: 'Phát biểu nào mô tả chính xác nhất triết lý phân chia Mạch động lực và Mạch điều khiển?', options: ['Mạch động lực xử lý năng lượng; mạch điều khiển xử lý thông tin', 'Mạch động lực xử lý thông tin; mạch điều khiển xử lý năng lượng', 'Mạch điều khiển luôn chạy điện áp 380 V', 'Hai mạch bắt buộc nối tắt mass với nhau'], ans: 0, exp: '“Power circuit processes energy; control circuit processes information” (Trang 14 - L2).' },
        { type: 'theory', q: 'Thiết bị nào sau đây KHÔNG tạo cách ly điện (Galvanic Isolation) giữa mạch điều khiển và mạch công suất?', options: ['Optocoupler PC817 / 4N35', 'Biến áp cách ly', 'Isolated DC–DC Converter (LTM8047)', 'Dây nối mass chung trực tiếp (Common Ground)'], ans: 3, exp: 'Common Ground nối dẫn điện trực tiếp nên không có cách ly điện (Trang 15–16 - L2).' },
        { type: 'theory', q: 'Vì sao việc kích khóa bán dẫn phía cao (High-side switch) trong mạch nghịch lưu yêu cầu cách ly hoặc dịch mức?', options: ['Vì cực Source/Emitter của khóa phía cao thả nổi ở điện thế thay đổi mạnh so với GND điều khiển', 'Vì khóa phía cao không cần tín hiệu kích', 'Vì khóa phía cao chỉ chạy ở 0 V', 'Để tăng dòng rò xuống đất'], ans: 0, exp: 'Cực tham chiếu của khóa phía cao dao động theo điện áp ngõ ra nên phải cách ly hoặc bootstrap/level-shifting (Trang 17 - L2).' },
        { type: 'theory', q: 'Chức năng "Power-Flow Control" trong 11 chức năng hệ truyền động phân biệt hai chế độ vận hành nào?', options: ['Chế độ chỉ chạy động cơ (motoring-only) và chế độ hãm tái sinh trả năng lượng (regenerative)', 'Chế độ 1 pha và 3 pha', 'Chế độ tay và tự động', 'Chế độ AC và DC'], ans: 0, exp: 'Power-Flow Control quản lý dòng năng lượng 1 chiều hay 2 chiều trả ngược về nguồn (Trang 12 - L2).' },
        { type: 'theory', q: 'Nhược điểm lớn nhất của cấu trúc nối mass chung (Common Reference) giữa mạch điều khiển và mạch công suất là gì?', options: ['Chi phí quá cao', 'Dòng đóng cắt công suất lớn và sụt áp đường mass gây nhiễu tín hiệu điều khiển, đồng thời sự cố công suất dễ lan sang phá hỏng MCU', 'Không thể truyền tín hiệu DC', 'Chỉ dùng được cho động cơ 3 pha 6 kV'], ans: 1, exp: 'Common Ground rẻ và đơn giản nhưng dễ nhiễm nhiễu chuyển mạch và không bảo vệ khi có sự cố áp cao (Trang 15 - L2).' },
        { type: 'theory', q: 'Trong hệ thống điện lưới truyền tải, cấp điện áp truyền tải cao áp đường dài thường nằm trong khoảng nào để giảm tổn hao trên dây?', options: ['125–220 V', '3–30 kV', '110–380 kV', '12–24 V'], ans: 2, exp: 'Phát điện 3–36 kV → nâng áp truyền tải 110–380 kV → phân phối trung áp 3–30 kV → hạ áp 125–220 V (Trang 4 - L2).' },
        { type: 'theory', q: 'Mục đích chính của chức năng điều khiển gia tốc (Acceleration & Deceleration Control) là:', options: ['Tăng dòng khởi động lên cực đại', 'Giảm sốc cơ khí cho cơ cấu truyền động và hạn chế dòng điện quá độ quá lớn', 'Loại bỏ hoàn toàn cảm biến', 'Ngắt nguồn phụ điều khiển'], ans: 1, exp: 'Tăng/giảm tốc theo đường dốc (ramp) bảo vệ cơ khí và hạn dòng (Trang 12 - L2).' },
        { type: 'theory', q: 'Chức năng "Disturbance Rejection" (Khử nhiễu tải) trong hệ truyền động vòng kín nhằm mục đích gì?', options: ['Duy trì tốc độ/vị trí ổn định bất chấp sự thay đổi đột ngột của tải cơ khí, nguồn điện hoặc môi trường', 'Tắt động cơ ngay khi tải tăng', 'Ngắt tín hiệu phản hồi Encoder', 'Chỉ chạy ở chế độ vòng hở'], ans: 0, exp: 'Vòng phản hồi tự động bù mô-men để chống lại nhiễu loạn bên ngoài (Trang 13 - L2).' },
        { type: 'theory', q: 'Trong các yêu cầu cơ bản của Bộ biến đổi công suất cho truyền động (Drive Power Converter), bộ biến đổi KHÔNG cần có đặc tính nào sau đây?', options: ['Đáp ứng định mức V/I/P và hiệu suất cao', 'Độ gợn sóng và méo dạng chấp nhận được', 'Tốc độ chuyển mạch và đáp ứng động phù hợp', 'Luôn tiêu tán công suất nhiệt tối đa trên khóa bán dẫn'], ans: 3, exp: 'Bộ biến đổi phải tối ưu hiệu suất và giảm tối đa tổn hao nhiệt (Trang 19 - L2).' },
        // 10 Bài tập tình huống / ứng dụng
        { type: 'exercise', svg: { fn: 'diagramDriveSystem' }, q: 'Quan sát sơ đồ khối Hệ truyền động điện trên. Trong một máy CNC dùng Động cơ Servo AC + Driver Servo + PLC + Encoder, khối nào đóng vai trò "Bộ biến đổi công suất"?', options: ['PLC', 'Encoder gắn đuôi trục', 'Tầng công suất (Chỉnh lưu + Nghịch lưu IGBT) bên trong Driver Servo', 'Trục vít me bi'], ans: 2, exp: 'Tầng công suất trong Driver Servo biến đổi điện lưới thành điện áp/tần số điều khiển động cơ Servo (Trang 3, 9 - L2).' },
        { type: 'exercise', q: 'Một hệ DC Nano-grid gia đình sử dụng bus DC an toàn chạm trực tiếp thường hoạt động ở mức điện áp bao nhiêu?', options: ['Dưới 60 V DC', '400 V DC', '1500 V DC', '22 kV DC'], ans: 0, exp: 'Hệ DC Nano-grid an toàn (Safe, Plug & Play) vận hành dưới 60 V DC (Trang 5 - L2).' },
        { type: 'exercise', svg: { fn: 'diagramDriveSystem' }, q: 'Một băng tải dùng biến tần 3 pha điều khiển động cơ 5.5 kW. Tín hiệu 0–10 V từ biến trở đặt tốc độ của người vận hành tương ứng với khối nào trong sơ đồ hệ truyền động?', options: ['Lệnh đặt (Reference / Command)', 'Tải cơ khí (Mechanical Load)', 'Cảm biến phản hồi (Feedback)', 'Bộ biến đổi công suất'], ans: 0, exp: 'Tín hiệu tốc độ mong muốn từ người vận hành/PLC là khối Reference/Command (Trang 3, 7 - L2).' },
        { type: 'exercise', q: 'Một kỹ sư muốn truyền xung PWM 5 V từ vi điều khiển sang mạch kích IGBT ở DC Bus 600 V một cách an toàn. Thiết bị giao tiếp nào phù hợp nhất?', options: ['Điện trở 1 kΩ nối trực tiếp', 'Isolated Gate Driver hoặc Optocoupler tốc độ cao (kết hợp nguồn phụ cách ly)', 'Công tắc cơ khí bật tay', 'Cầu chì thủy tinh'], ans: 1, exp: 'Cần cách ly điện áp cao 600 V và khuếch đại dòng kích cổng IGBT (Trang 8, 16 - L2).' },
        { type: 'exercise', q: 'Để biến đổi điện áp lưới xoay chiều 220 V / 50 Hz thành điện áp một chiều có thể thay đổi từ 0 đến 180 V cấp cho động cơ DC, cần loại bộ biến đổi nào?', options: ['AC–DC (Chỉnh lưu có điều khiển hoặc Chỉnh lưu + DC–DC Chopper)', 'DC–AC (Nghịch lưu)', 'Biến áp cách ly thuần túy', 'Chỉ dùng tụ điện'], ans: 0, exp: 'Chuyển từ lưới AC sang DC điều chỉnh được thuộc nhóm biến đổi AC–DC (Trang 6, 19 - L2).' },
        { type: 'exercise', q: 'Để điều khiển tốc độ động cơ không đồng bộ 3 pha bằng cách thay đổi đồng thời điện áp và tần số từ nguồn lưới 3 pha 50 Hz, bộ biến đổi thực hiện chuỗi biến đổi nào?', options: ['AC–DC (Chỉnh lưu) → DC Link → DC–AC (Nghịch lưu PWM)', 'DC–DC thuần túy', 'Chỉ chỉnh lưu nửa chu kỳ', 'Chỉ dùng điện trở nối tiếp'], ans: 0, exp: 'Biến tần VFD thực hiện AC–DC rồi DC–AC với tần số và biên độ thay đổi (Trang 9, 19 - L2).' },
        { type: 'exercise', q: 'Một động cơ DC 24 V điều khiển bằng Cầu H từ MCU 3.3 V cần chạy thuận, chạy nghịch và hãm. Dạng bộ biến đổi của Cầu H là:', options: ['DC–DC 4 góc phần tư (hai chiều áp và dòng)', 'AC–AC cố định tần số', 'Chỉnh lưu không điều khiển', 'Mạch lọc thông thấp'], ans: 0, exp: 'Cầu H cấp nguồn DC 2 chiều điện áp và 2 chiều dòng cho động cơ DC (Trang 9, 19 - L2).' },
        { type: 'exercise', q: 'Trong ứng dụng cánh tay robot công nghiệp cần định vị chính xác từng 0.01°, cảm biến phản hồi gắn trên trục động cơ phù hợp nhất là:', options: ['Rotary Encoder (Bộ mã hóa vòng quay độ phân giải cao)', 'Cầu chì nhiệt', 'Công tắc phao mực nước', 'Ampe kế kìm'], ans: 0, exp: 'Rotary Encoder cung cấp phản hồi chính xác vị trí góc và tốc độ quay (Trang 10 - L2).' },
        { type: 'exercise', q: 'Một máy nâng hạ cầu trục khi hạ tải nặng cần trả bớt năng lượng thế năng về lưới điện thay vì đốt nóng trên điện trở. Hệ truyền động cần có tính năng nào?', options: ['Truyền động tái sinh 4 góc phần tư (Regenerative Bidirectional Power Flow)', 'Truyền động 1 góc phần tư (Motoring-only)', 'Khởi động trực tiếp DOL', 'Vòng hở không phản hồi'], ans: 0, exp: 'Hạ tải thế năng biến động cơ thành máy phát nên cần bộ biến đổi dòng công suất 2 chiều tái sinh (Trang 12, 19 - L2).' },
        { type: 'exercise', q: 'Hệ truyền động công suất 10 kW có công suất điện đầu vào 11.5 kW và công suất cơ đầu ra trên trục tải là 9.2 kW. Hiệu suất tổng thể của hệ truyền động là:', options: ['80.0%', '87.0%', '92.0%', '75.0%'], ans: 0, exp: 'Hiệu suất η = P_ra / P_vào = 9.2 / 11.5 = 0.80 = 80.0%.' }
      ]
    },

    // ==================== BÀI 3 ====================
    {
      id: 'ch1-b3',
      chapter: 1,
      chapterTitle: 'Chương 1: Linh kiện & Mạch điện tử',
      code: 'Bài 3',
      title: 'Diode & Các Mạch Ứng dụng',
      sourceFile: 'Lecture 3 - Electronic Devices and Circuits - cont^.pdf (L3)',
      duration: '35 phút',
      summary: 'Đặc tuyến Shockley, đường tải Q-point, điện trở động r_d, mạch xén/ghim/bắt đỉnh, chỉnh lưu nửa/toàn chu kỳ/cầu & lọc tụ, ổn áp Zener & IC 78xx/LM317, Flyback diode, thời gian phục hồi ngược t_rr & Quang điện tử.',
      sections: [
        {
          heading: '1. Vật lý Tiếp giáp P–N, Phân cực Diode, Phương trình Shockley & Đường tải Q',
          ref: 'Trang 3–26 - L3',
          html: `
            <div class="diagram-slot" data-svg="diodeLoadLine"></div>
            <p>Diode bán dẫn được tạo từ tiếp giáp <strong>P–N</strong> (Anode nối vùng P giàu lỗ trống, Cathode nối vùng N giàu điện tử). Hoạt động của Diode phụ thuộc hoàn toàn vào <strong>cách phân cực điện áp</strong> đặt lên 2 đầu A–K:</p>
            <div class="key-concept-grid">
              <div class="concept-box">
                <div class="c-title">Phân cực Thuận (Forward Bias — Dẫn ON)</div>
                Đặt <strong>V<sub>A</sub> &gt; V<sub>K</sub></strong>: điện trường ngoài ngược chiều điện trường tiếp xúc → vùng nghèo thu hẹp → khi vượt ngưỡng <strong>V<sub>F</sub> ≈ 0.7 V (Si)</strong> hoặc 0.3 V (Ge), dòng thuận tăng rất nhanh theo hàm mũ.<br>
                <em>Ảnh hưởng nhiệt độ:</em> Nhiệt độ tăng làm V<sub>F</sub> giảm khoảng −2 mV/°C.
              </div>
              <div class="concept-box warn">
                <div class="c-title">Phân cực Ngược (Reverse Bias — Khóa OFF)</div>
                Đặt <strong>V<sub>A</sub> &lt; V<sub>K</sub></strong>: vùng nghèo mở rộng → gần như chặn dòng (chỉ có dòng rò ngược I<sub>R</sub> cỡ nA–µA, nhưng tăng gấp đôi mỗi +10°C). Nếu vượt điện áp đánh thủng <strong>V<sub>BR</sub> (PIV)</strong>, Diode thường sẽ bị phá hủy!
              </div>
            </div>
            <div class="formula-visual">
              <div class="fv-head">
                <span class="fv-title">Phương trình Shockley, Đường tải DC &amp; Điện trở động tín hiệu nhỏ</span>
                <span class="fv-badge">4 mô hình phân tích Diode</span>
              </div>
              <div class="fv-eq">
                <div class="math-expr">i<sub>D</sub> = I<sub>o</sub> (e<sup>v<sub>D</sub> / (ηV<sub>T</sub>)</sup> − 1) &nbsp;&nbsp;|&nbsp;&nbsp; i<sub>D</sub> = −${M.frac('1', 'R')} v<sub>D</sub> + ${M.frac('V<sub>S</sub>', 'R')} &nbsp;&nbsp;|&nbsp;&nbsp; r<sub>d</sub> ≈ ${M.frac('V<sub>T</sub>', 'I<sub>DQ</sub>')}</div>
              </div>
              <div class="fv-vars">
                <span class="var-chip"><strong>V<sub>T</sub> = kT/q ≈ 26 mV</strong> (ở 25–27°C)</span>
                <span class="var-chip"><strong>η:</strong> hệ số lý tưởng (1 với Ge, 1÷2 với Si)</span>
                <span class="var-chip"><strong>CVD chuẩn giải tay:</strong> V<sub>F</sub> = 0.7 V</span>
                <span class="var-chip"><strong>r<sub>d</sub>:</strong> điện trở động AC quanh điểm tĩnh Q</span>
              </div>
              <div class="fv-tip">💡 <strong>Cách dùng 4 mô hình khi giải bài:</strong> (1) Lý tưởng: V<sub>F</sub> = 0; (2) <strong>Sụt áp hằng CVD (phổ biến nhất):</strong> thay Diode dẫn bằng nguồn 0.7 V; (3) Tuyến tính từng đoạn PWL: v<sub>D</sub> = V<sub>F</sub> + i<sub>D</sub>r<sub>F</sub>; (4) Tín hiệu nhỏ: giải DC tìm I<sub>DQ</sub> → tính r<sub>d</sub> = V<sub>T</sub>/I<sub>DQ</sub> → giải mạch AC.</div>
            </div>
            <div class="worked-example">
              <div class="we-head">🧪 Ví dụ minh họa — Tìm điểm tĩnh Q &amp; Điện trở động r<sub>d</sub> của Diode Si</div>
              <div class="we-problem">Mạch nối tiếp gồm nguồn V<sub>S</sub> = 5 V, điện trở R = 430 Ω và 1 Diode Silicon (V<sub>F</sub> = 0.7 V, V<sub>T</sub> = 26 mV). Tính I<sub>DQ</sub> và r<sub>d</sub>.</div>
              <ol class="we-steps">
                <li>Áp dụng KVL vòng kín (mô hình CVD): V<sub>S</sub> − I<sub>DQ</sub>·R − V<sub>F</sub> = 0 ⇒ I<sub>DQ</sub> = (5 − 0.7) / 430 = <strong>10.0 mA</strong>.</li>
                <li>Điện trở động tín hiệu nhỏ tại Q: r<sub>d</sub> = V<sub>T</sub> / I<sub>DQ</sub> = 26 mV / 10 mA = <strong>2.6 Ω</strong>.</li>
              </ol>
              <div class="we-ans">Kết quả: Điểm Q (V<sub>DQ</sub> = 0.7 V, I<sub>DQ</sub> = 10 mA) • r<sub>d</sub> = 2.6 Ω</div>
            </div>`
        },
        {
          heading: '2. Mạch Chỉnh lưu (Nửa chu kỳ, Điểm giữa, Cầu 4 Diode) & Tụ lọc nguồn DC',
          ref: 'Trang 38–49 - L3',
          html: `
            <div class="diagram-slot" data-svg="bridgeRectifierFilter"></div>
            <p>Mạch chỉnh lưu chuyển đổi điện xoay chiều AC từ biến áp thành điện một chiều DC. Để điện áp DC phẳng hơn (giảm gợn sóng ΔV<sub>pp</sub>), ta mắc song song tụ lọc C cỡ lớn ngay sau cầu Diode.</p>
            <div class="formula-visual">
              <div class="fv-head">
                <span class="fv-title">Công thức Chỉnh lưu Cầu 4 Diode &amp; Độ gợn sóng tụ lọc</span>
                <span class="fv-badge">Thiết kế bộ nguồn DC tuyến tính</span>
              </div>
              <div class="fv-eq">
                <div class="math-expr">V<sub>p(out)</sub> = V<sub>m</sub> − 2V<sub>F</sub> = ${M.sqrt('2')}V<sub>s,rms</sub> − 1.4 V &nbsp;&nbsp;|&nbsp;&nbsp; ΔV<sub>pp</sub> ≈ ${M.frac('I<sub>L</sub>', 'f<sub>r</sub> · C')}</div>
              </div>
              <div class="fv-vars">
                <span class="var-chip"><strong>f<sub>r</sub> = 2f<sub>s</sub> = 100 Hz</strong> (toàn chu kỳ)</span>
                <span class="var-chip"><strong>f<sub>r</sub> = f<sub>s</sub> = 50 Hz</strong> (nửa chu kỳ)</span>
                <span class="var-chip"><strong>I<sub>L</sub>:</strong> dòng tải DC [A]</span>
                <span class="var-chip"><strong>V<sub>DC</sub> sau lọc ≈ V<sub>p(out)</sub> − ΔV<sub>pp</sub>/2</strong></span>
              </div>
            </div>
            <table class="data-table">
              <thead><tr><th>Thông số so sánh</th><th>Nửa chu kỳ (1D)</th><th>Toàn chu kỳ điểm giữa (2D)</th><th>Toàn chu kỳ cầu (4D — Phổ biến nhất)</th></tr></thead>
              <tbody>
                <tr><td>Số Diode dẫn / Sụt áp mỗi bán kỳ</td><td>1 / 0.7 V</td><td>1 / 0.7 V</td><td>2 nối tiếp / <strong>1.4 V</strong></td></tr>
                <tr><td><strong>Điện áp ngược đỉnh (PIV)</strong></td><td>V<sub>m</sub></td><td><strong>2 V<sub>m</sub></strong> (tốn áp chịu ngược!)</td><td><strong>V<sub>m</sub></strong></td></tr>
                <tr><td><strong>V<sub>DC</sub> (chưa lọc) / V<sub>rms</sub></strong></td><td>${M.frac('V<sub>m</sub>', 'π')} &nbsp;|&nbsp; ${M.frac('V<sub>m</sub>', '2')}</td><td>${M.frac('2V<sub>m</sub>', 'π')} &nbsp;|&nbsp; ${M.frac('V<sub>m</sub>', M.sqrt('2'))}</td><td>${M.frac('2V<sub>m</sub>', 'π')} &nbsp;|&nbsp; ${M.frac('V<sub>m</sub>', M.sqrt('2'))}</td></tr>
                <tr><td><strong>Tần số gợn f<sub>r</sub> / Hệ số gợn r</strong></td><td>f<sub>s</sub> &nbsp;|&nbsp; 1.21</td><td>2f<sub>s</sub> &nbsp;|&nbsp; 0.48</td><td>2f<sub>s</sub> &nbsp;|&nbsp; 0.48</td></tr>
                <tr><td><strong>Hiệu suất η / Hệ số biến áp TUF</strong></td><td>40.53% &nbsp;|&nbsp; 0.287</td><td>81.06% &nbsp;|&nbsp; 0.692</td><td><strong>81.06%</strong> &nbsp;|&nbsp; <strong>0.811</strong> (cao nhất!)</td></tr>
              </tbody>
            </table>`
        },
        {
          heading: '3. Mạch Xén đỉnh (Clipper) & Mạch Kẹp áp (Clamper)',
          ref: 'Trang 27–37 - L3',
          html: `
            <div class="diagram-slot" data-svg="diodeClipperClamper"></div>
            <div class="key-concept-grid">
              <div class="concept-box">
                <div class="c-title">Mạch Xén đỉnh (Clipper / Limiter)</div>
                • <strong>Nguyên lý:</strong> Dùng Diode (có thể nối tiếp nguồn V<sub>bias</sub>) để cắt bỏ phần tín hiệu vượt ngưỡng dương/âm (tại mức ±0.7 V hoặc V<sub>bias</sub> ± 0.7 V).<br>
                • <strong>Ứng dụng thực tế:</strong> Bảo vệ chân ngõ vào ADC/vi điều khiển (kẹp trong dải 0–3.3 V hoặc 0–5 V), cắt xung nhiễu quá áp, tạo sóng vuông từ sóng sin.
              </div>
              <div class="concept-box">
                <div class="c-title">Mạch Kẹp áp (Clamper / DC Restorer)</div>
                • <strong>Nguyên lý:</strong> Dùng tụ C + Diode + R để <strong>dịch toàn bộ mức DC</strong> của sóng lên trên hoặc xuống dưới mốc 0 V mà <strong>giữ nguyên biên độ đỉnh–đỉnh V<sub>pp</sub></strong>.<br>
                • <strong>Điều kiện bắt buộc:</strong> Hằng số thời gian <strong>τ = RC ≫ T</strong> (≥ 10T). Nếu RC quá nhỏ, tụ phóng nhanh làm méo sóng và mạch trở thành mạch lọc thông cao RC!
              </div>
            </div>`
        },
        {
          heading: '4. Phân cực ngược Ổn áp Zener, IC 78xx/LM317 & Các Diode chuyên dụng',
          ref: 'Trang 50–69 - L3',
          html: `
            <div class="diagram-slot" data-svg="zenerRegulatorDiagram"></div>
            <p>Khác với Diode chỉnh lưu, <strong>Diode Zener</strong> được thiết kế đặc biệt để làm việc an toàn trong <strong>vùng đánh thủng ngược</strong> (nối Cathode lên nguồn dương qua điện trở hạn dòng R<sub>S</sub>), giúp ghim điện áp tải V<sub>L</sub> = V<sub>Z</sub> gần như không đổi bất chấp nguồn V<sub>S</sub> hay tải R<sub>L</sub> dao động.</p>
            <div class="formula-visual">
              <div class="fv-head">
                <span class="fv-title">Thiết kế Mạch ổn áp Zener &amp; Điều kiện an toàn cực trị</span>
                <span class="fv-badge">Trọng tâm giải bài tập nguồn DC</span>
              </div>
              <div class="fv-eq">
                <div class="math-expr">I<sub>S</sub> = ${M.frac('V<sub>S</sub> − V<sub>Z</sub>', 'R<sub>S</sub>')} = I<sub>Z</sub> + I<sub>L</sub> &nbsp;&nbsp;|&nbsp;&nbsp; R<sub>S(min)</sub> = ${M.frac('V<sub>S(max)</sub> − V<sub>Z</sub>', 'I<sub>Z(max)</sub> + I<sub>L(min)</sub>')} &nbsp;&nbsp;|&nbsp;&nbsp; R<sub>S(max)</sub> = ${M.frac('V<sub>S(min)</sub> − V<sub>Z</sub>', 'I<sub>Z(min)</sub> + I<sub>L(max)</sub>')}</div>
              </div>
              <div class="fv-vars">
                <span class="var-chip"><strong>v<sub>Z</sub> = V<sub>Z</sub> + i<sub>Z</sub>·R<sub>Z</sub></strong> (có nội trở Zener)</span>
                <span class="var-chip"><strong>P<sub>Z(max)</sub> = V<sub>Z</sub> · I<sub>Z(max)</sub></strong> (khi hở tải I<sub>L</sub> = 0 &amp; V<sub>S</sub> max)</span>
                <span class="var-chip"><strong>IC 78xx / LM317:</strong> cần V<sub>in</sub> ≥ V<sub>out</sub> + 2.5÷3.1 V</span>
              </div>
            </div>
            <div class="worked-example">
              <div class="we-head">🧪 Ví dụ minh họa — Kiểm tra mạch ổn áp Zener khi có tải &amp; hở tải</div>
              <div class="we-problem">Mạch ổn áp Zener có V<sub>S</sub> = 15 V, R<sub>S</sub> = 100 Ω, V<sub>Z</sub> = 10 V (P<sub>Z,max</sub> = 1 W), tải R<sub>L</sub> = 500 Ω. Tính I<sub>Z</sub>, P<sub>Z</sub> khi có tải và khi đột ngột ngắt tải.</div>
              <ol class="we-steps">
                <li>Dòng tổng qua R<sub>S</sub>: I<sub>S</sub> = (15 − 10) / 100 = <strong>50 mA</strong>.</li>
                <li>Khi có tải R<sub>L</sub> = 500 Ω: I<sub>L</sub> = 10 / 500 = 20 mA ⇒ I<sub>Z</sub> = 50 − 20 = <strong>30 mA</strong> ⇒ P<sub>Z</sub> = 10 × 0.03 = <strong>0.30 W</strong> (an toàn).</li>
                <li>Khi hở tải (I<sub>L</sub> = 0): toàn bộ I<sub>S</sub> dồn vào Zener ⇒ I<sub>Z(max)</sub> = <strong>50 mA</strong> ⇒ P<sub>Z(max)</sub> = 10 × 0.05 = <strong>0.50 W</strong> &lt; 1 W (vẫn an toàn!).</li>
              </ol>
              <div class="we-ans">Kết quả: Có tải I<sub>Z</sub> = 30 mA (0.3 W) • Hở tải I<sub>Z</sub> = 50 mA (0.5 W)</div>
            </div>
            <div class="app-strip">
              <div class="app-strip-title">⚙ Bảng tra cứu Ứng dụng của các loại Diode &amp; Linh kiện Quang điện tử</div>
              <div class="app-list">
                <div class="app-item"><strong>Schottky &amp; Fast-Recovery</strong>V<sub>F</sub> thấp (0.2–0.4 V), t<sub>rr</sub> siêu nhỏ → chuyên dùng trong nguồn xung Buck/Boost (20–500 kHz).</div>
                <div class="app-item"><strong>Flyback Diode (1N4007)</strong>Mắc song song ngược với cuộn Relay/Solenoid (Hình 1 Đề 251) để xả dòng tự cảm, bảo vệ BJT/FET.</div>
                <div class="app-item"><strong>LED &amp; Optocoupler (PC817)</strong>LED hiển thị (luôn cần trở hạn dòng R = (V<sub>S</sub>−V<sub>F</sub>)/I<sub>F</sub>); Optocoupler cách ly quang tín hiệu điều khiển.</div>
                <div class="app-item"><strong>LDR, Photodiode &amp; Varactor</strong>LDR: cảm biến ánh sáng (sáng tăng → R giảm); Photodiode: tốc độ cao; Varactor: tụ biến dung bằng áp ngược V<sub>R</sub>.</div>
              </div>
            </div>`
        }
      ],
      quiz: [
        // 10 Lý thuyết
        { type: 'theory', q: 'Trong mạch điều khiển cuộn hút Relay K1 bằng Transistor, vai trò của Diode D1 (1N4001) mắc song song ngược chiều với cuộn coil K1 là gì?', options: ['Chỉnh lưu nguồn xoay chiều AC', 'Flyback (Freewheeling) diode để xả dòng và triệt tiêu xung sức điện động tự cảm bảo vệ Transistor khi ngắt', 'Tăng tốc độ nhả tiếp điểm Relay', 'Ổn áp 5 V cho mạch'], ans: 1, exp: 'Flyback diode khép vòng xả dòng cuộn cảm khi Transistor ngắt, chống quá áp đánh thủng (Trang 61–63 - L3 & Đề 251).' },
        { type: 'theory', q: 'Khi cường độ ánh sáng chiếu vào bề mặt quang trở (LDR) tăng lên, điện trở của nó thay đổi thế nào?', options: ['Tăng mạnh', 'Không đổi', 'Giảm xuống', 'Bằng vô cùng'], ans: 2, exp: 'Quang trở (LDR) dẫn quang: ánh sáng tăng → nhiều hạt tải tự do → điện trở giảm (Trang 65 - L3 & Đề 251).' },
        { type: 'theory', q: 'Trong mạch ghim mức (Clamper), điều gì xảy ra nếu hằng số thời gian RC quá nhỏ so với chu kỳ tín hiệu T (RC ≪ T)?', options: ['Mức ghim càng chính xác', 'Tụ phóng nhanh làm trôi mức ghim, méo sóng và mạch hoạt động như bộ lọc thông cao RC', 'Diode tự chuyển sang Zener', 'Biên độ đỉnh-đỉnh tăng gấp đôi'], ans: 1, exp: 'Điều kiện hoạt động chuẩn của Clamper là τ = RC ≫ T (Trang 33 - L3).' },
        { type: 'theory', q: 'So sánh chỉnh lưu toàn chu kỳ điểm giữa (2 Diode) và chỉnh lưu cầu (4 Diode) với cùng điện áp đỉnh thứ cấp V_m:', options: ['Chỉnh lưu cầu có PIV = 2V_m', 'Điểm giữa chịu PIV = 2V_m; chỉnh lưu cầu chỉ chịu PIV = V_m và hệ số sử dụng biến áp TUF cao hơn (0.811)', 'Chỉnh lưu cầu có tần số gợn bằng f_s', 'Hiệu suất chỉnh lưu cầu là 40.53%'], ans: 1, exp: 'Chỉnh lưu cầu không cần biến áp điểm giữa, chịu PIV = V_m và đạt TUF = 0.811 (Trang 44 - L3).' },
        { type: 'theory', q: 'Tại sao Diode chỉnh lưu thông thường (50/60 Hz) KHÔNG phù hợp dùng trong bộ nguồn xung tần số cao (20–100 kHz)?', options: ['Vì không chịu được dòng 1 chiều', 'Vì thời gian phục hồi ngược t_rr lớn gây tổn hao đóng cắt nặng, xung dòng ngược và nhiễu EMI', 'Vì sụt áp V_F = 0 V', 'Vì chỉ dẫn chiều ngược'], ans: 1, exp: 'Chuyển mạch tần cao bắt buộc dùng Fast-Recovery hoặc Schottky để giảm t_rr (Trang 59–60 - L3).' },
        { type: 'theory', q: 'Trong mạch ổn áp Zener nối tiếp R_S, dòng qua Diode Zener đạt CỰC ĐẠI (I_Z(max)) khi nào?', options: ['V_S nhỏ nhất và I_L lớn nhất', 'V_S lớn nhất và I_L nhỏ nhất (hoặc hở tải R_L)', 'V_S lớn nhất và I_L lớn nhất', 'V_S nhỏ nhất và hở tải'], ans: 1, exp: 'I_Z = (V_S − V_Z)/R_S − I_L cực đại khi V_S cực đại và I_L cực tiểu (Trang 54 - L3).' },
        { type: 'theory', q: 'So sánh Bộ ổn áp tuyến tính (78xx/LM317) với Bộ ổn áp xung (Switching Regulator):', options: ['Ổn áp tuyến tính cực ít nhiễu/gợn, mạch đơn giản nhưng hiệu suất thấp và tỏa nhiệt nhiều', 'Ổn áp tuyến tính có hiệu suất 98% và không cần tản nhiệt', 'Ổn áp xung không bao giờ có nhiễu EMI', '78xx có thể tăng áp từ 5 V lên 12 V'], ans: 0, exp: 'Ổn áp tuyến tính đốt phần điện áp dư thành nhiệt nên hiệu suất thấp nhưng nguồn siêu sạch (Trang 56 - L3).' },
        { type: 'theory', q: 'Diode biến dung (Varactor Diode) hoạt động ở chế độ phân cực nào và điện dung C_J thay đổi ra sao khi tăng điện áp ngược V_R?', options: ['Phân cực thuận; C_J tăng', 'Phân cực ngược; tăng V_R làm rộng vùng nghèo nên điện dung C_J GIẢM', 'Phân cực ngược; C_J không đổi', 'Chỉ dẫn khi đánh thủng'], ans: 1, exp: 'Vùng nghèo đóng vai trò lớp điện môi dày d; V_R tăng → d tăng → C_J = εA/d giảm (Trang 67 - L3).' },
        { type: 'theory', q: 'Nhược điểm thực tế cần đánh đổi khi gắn Flyback Diode song song cuộn hút Relay DC là gì?', options: ['Làm cháy Transistor', 'Kéo dài nhẹ thời gian suy giảm dòng cuộn dây dẫn đến chậm thời gian nhả tiếp điểm Relay', 'Làm tăng xung quá áp lên gấp 10 lần', 'Không cho Relay đóng được'], ans: 1, exp: 'Điện áp rơi trên Flyback nhỏ (~0.7 V) nên năng lượng từ xả êm hơn → nhả chậm hơn so với không có diode (Trang 62 - L3).' },
        { type: 'theory', q: 'Diode Schottky được cấu tạo từ tiếp giáp nào và có ưu điểm nổi bật gì?', options: ['Tiếp giáp Kim loại – Bán dẫn loại N; sụt áp thuận V_F thấp và chuyển mạch cực nhanh (t_rr rất nhỏ)', 'Tiếp giáp P–N–P–N; tự chốt dòng', 'Hai lớp bán dẫn P', 'Chỉ dùng chỉnh lưu 50 Hz'], ans: 0, exp: 'Schottky dẫn bằng hạt đa số nên không có trễ tái hợp thiểu số → cực nhanh, V_F ≈ 0.2–0.4 V (Trang 59 - L3).' },
        // 10 Bài tập (có hình SVG!)
        { type: 'exercise', svg: { fn: 'examFig1RectZener', args: { caption: 'Cầu chỉnh lưu 4 Diode (50 Hz) + Tụ lọc C = 1000 µF, I_L = 100 mA' } }, q: 'Mạch chỉnh lưu cầu 50 Hz cấp dòng tải I_L = 100 mA qua tụ lọc C = 1000 µF. Điện áp gợn sóng đỉnh-đỉnh ΔV_pp xấp xỉ:', options: ['1.0 V', '2.0 V', '0.5 V', '0.1 V'], ans: 0, exp: 'Chỉnh lưu toàn chu kỳ có f_r = 2f_s = 100 Hz ⇒ ΔV_pp ≈ I_L / (f_r · C) = 0.1 / (100 × 10^-3) = 1.0 V (Trang 47 - L3).' },
        { type: 'exercise', svg: { fn: 'zenerRegulatorDiagram', args: { vs: '15 V', rs: '100 Ω', vz: '10 V', rl: '500 Ω' } }, q: 'Quan sát mạch ổn áp Zener trên (V_S = 15 V, R_S = 100 Ω, V_Z = 10 V, R_L = 500 Ω). Dòng qua Zener I_Z và công suất tiêu tán P_Z bằng:', options: ['I_Z = 30 mA ; P_Z = 0.30 W', 'I_Z = 50 mA ; P_Z = 0.50 W', 'I_Z = 20 mA ; P_Z = 0.20 W', 'I_Z = 70 mA ; P_Z = 0.70 W'], ans: 0, exp: 'I_S = (15−10)/100 = 50 mA; I_L = 10/500 = 20 mA ⇒ I_Z = 50 − 20 = 30 mA; P_Z = 10 × 0.03 = 0.30 W (Trang 53–54 - L3).' },
        { type: 'exercise', svg: { fn: 'zenerRegulatorDiagram', args: { vs: '20 V', rs: '200 Ω', vz: '12 V', rl: 'Hở tải (∞)' } }, q: 'Trong mạch ổn áp Zener trên (V_S = 20 V, R_S = 200 Ω, V_Z = 12 V), nếu ngắt tải R_L (hở tải, I_L = 0), dòng I_Z(max) và công suất P_Z(max) trên Zener là:', options: ['I_Z(max) = 40 mA ; P_Z(max) = 0.48 W', 'I_Z(max) = 60 mA ; P_Z(max) = 0.72 W', 'I_Z(max) = 0 mA ; P_Z(max) = 0 W', 'I_Z(max) = 100 mA ; P_Z(max) = 1.20 W'], ans: 0, exp: 'Khi hở tải toàn bộ dòng I_S đi qua Zener: I_Z(max) = (20 − 12)/200 = 40 mA ⇒ P_Z(max) = 12 × 0.04 = 0.48 W (Trang 54 - L3).' },
        { type: 'exercise', q: 'Một Diode Zener có V_Z = 5.6 V, R_Z = 10 Ω, dòng định mức 25 mA đang dẫn i_Z = 10 mA. Điện áp thực tế v_Z trên Diode bằng:', options: ['5.7 V', '5.6 V', '6.6 V', '5.5 V'], ans: 0, exp: 'v_Z = V_Z + i_Z·R_Z = 5.6 + 0.01 × 10 = 5.7 V (Trang 52 - L3).' },
        { type: 'exercise', svg: { fn: 'diodeLoadLine' }, q: 'Mạch phân cực Diode Silicon (mô hình sụt áp hằng V_F = 0.7 V) có nguồn V_S = 5 V nối tiếp điện trở R = 430 Ω. Dòng điện tĩnh I_DQ bằng:', options: ['10.0 mA', '11.6 mA', '5.0 mA', '1.6 mA'], ans: 0, exp: 'I_DQ = (V_S − V_F)/R = (5 − 0.7)/430 = 4.3 / 430 = 0.010 A = 10.0 mA (Trang 14 - L3).' },
        { type: 'exercise', q: 'Diode phân cực tại điểm tĩnh I_DQ = 2.6 mA ở nhiệt độ phòng (V_T = 26 mV). Điện trở động tín hiệu nhỏ r_d của Diode là:', options: ['10 Ω', '26 Ω', '100 Ω', '1 Ω'], ans: 0, exp: 'r_d ≈ V_T / I_DQ = 26 mV / 2.6 mA = 10 Ω (Trang 23–25 - L3).' },
        { type: 'exercise', q: 'Mạch chỉnh lưu cầu 4 Diode Silicon (mỗi Diode V_F = 0.7 V) cấp từ biến áp thứ cấp V_s,rms = 12 V. Điện áp đỉnh thực tế V_o(peak) trên tải (chưa lọc) xấp xỉ:', options: ['15.57 V', '16.97 V', '16.27 V', '10.60 V'], ans: 0, exp: 'V_m = 12√2 ≈ 16.97 V. Mỗi bán kỳ có 2 Diode dẫn nối tiếp ⇒ V_o(peak) = 16.97 − 2(0.7) = 15.57 V (Trang 42 - L3).' },
        { type: 'exercise', q: 'Một mạch chỉnh lưu nửa chu kỳ (1 Diode lý tưởng) cấp từ thứ cấp biên độ đỉnh V_m = 31.4 V. Điện áp trung bình V_DC và điện áp hiệu dụng V_rms trên tải thuần trở bằng:', options: ['V_DC = 10.0 V ; V_rms = 15.7 V', 'V_DC = 20.0 V ; V_rms = 22.2 V', 'V_DC = 15.7 V ; V_rms = 10.0 V', 'V_DC = 31.4 V ; V_rms = 31.4 V'], ans: 0, exp: 'Chỉnh lưu nửa chu kỳ: V_DC = V_m/π = 31.4/3.14 = 10.0 V; V_rms = V_m/2 = 15.7 V (Trang 44 - L3).' },
        { type: 'exercise', q: 'Cần mắc nối tiếp một điện trở hạn dòng R cho đèn LED đỏ (V_F = 2.0 V, dòng hoạt động I_F = 20 mA) dùng nguồn 12 V DC. Giá trị R cần chọn là:', options: ['500 Ω (chọn chuẩn 510 Ω)', '600 Ω', '100 Ω', '1 kΩ'], ans: 0, exp: 'R = (V_S − V_F) / I_F = (12 − 2.0) / 0.02 = 500 Ω (Trang 64 - L3).' },
        { type: 'exercise', q: 'Để IC ổn áp tuyến tính 7812 (+12 V) ổn áp tốt không bị sụt áp dropout, điện áp DC tối thiểu ở ngõ vào V_in(min) theo bảng thông số bài giảng là:', options: ['14.6 V (cao hơn V_out khoảng 2.3–3.1 V)', '12.0 V', '12.5 V', '9.0 V'], ans: 0, exp: '7812 yêu cầu điện áp vào tối thiểu 14.6 V (Trang 57 - L3).' }
      ]
    },

    // ==================== BÀI 4 ====================
    {
      id: 'ch1-b4',
      chapter: 1,
      chapterTitle: 'Chương 1: Linh kiện & Mạch điện tử',
      code: 'Bài 4',
      title: 'Transistor Lưỡng cực (BJT) & Ứng dụng',
      sourceFile: 'Lecture 4 - Electronic Devices and Circuits - cont^.pdf (L4)',
      duration: '35 phút',
      summary: 'Cấu tạo NPN/PNP, 3 chế độ Ngưng dẫn – Tích cực – Bão hòa, dòng rò I_CEO, 4 kiểu phân cực, mô hình tín hiệu nhỏ Hybrid-π (g_m, r_π, r_o), BJT đóng cắt với β_forced, Darlington/ULN2003A, Push-Pull & SOA.',
      sections: [
        {
          heading: '1. Cấu tạo NPN/PNP, Đường tải DC & 3 Vùng làm việc của BJT',
          ref: 'Trang 3–14 - L4',
          html: `
            <div class="diagram-slot" data-svg="bjtLoadLineRegions"></div>
            <p><strong>BJT (Bipolar Junction Transistor)</strong> là linh kiện điều khiển bằng <strong>dòng điện</strong> (dòng nhỏ I<sub>B</sub> ở cực Base điều khiển dòng lớn I<sub>C</sub> = β·I<sub>B</sub> ở cực Collector). Tùy theo chiều phân cực 2 tiếp giáp E–B và C–B, BJT làm việc ở 1 trong 3 chế độ:</p>
            <table class="data-table">
              <thead><tr><th>Chế độ hoạt động</th><th>Tiếp giáp E–B</th><th>Tiếp giáp C–B</th><th>Phương trình đặc trưng</th><th>Ứng dụng chính</th></tr></thead>
              <tbody>
                <tr><td><strong>Ngưng dẫn (Cut-off)</strong></td><td>Ngược</td><td>Ngược</td><td>I<sub>B</sub> = 0, I<sub>C</sub> = 0, V<sub>CE</sub> = V<sub>CC</sub></td><td><strong>Khóa điện tử MỞ (OFF)</strong></td></tr>
                <tr><td><strong>Tích cực (Active)</strong></td><td>Thuận (0.7 V)</td><td>Ngược</td><td>I<sub>C</sub> = β·I<sub>B</sub> ; V<sub>CE</sub> &gt; V<sub>CE(sat)</sub></td><td><strong>Khuếch đại tín hiệu tuyến tính</strong> (đặt điểm Q giữa đường tải)</td></tr>
                <tr><td><strong>Bão hòa (Saturation)</strong></td><td>Thuận (0.7 V)</td><td>Thuận</td><td>V<sub>CE</sub> = V<sub>CE(sat)</sub> ≈ 0.2 V ; I<sub>C</sub> &lt; β·I<sub>B</sub></td><td><strong>Khóa điện tử ĐÓNG (ON)</strong> (tổn hao thấp nhất)</td></tr>
              </tbody>
            </table>
            <div class="formula-visual">
              <div class="fv-head">
                <span class="fv-title">Quan hệ dòng điện, Hệ số β – α &amp; Dòng rò nhiệt I<sub>CEO</sub></span>
                <span class="fv-badge">Công thức cốt lõi BJT</span>
              </div>
              <div class="fv-eq">
                <div class="math-expr">I<sub>E</sub> = I<sub>C</sub> + I<sub>B</sub> = (1 + β)I<sub>B</sub> &nbsp;&nbsp;|&nbsp;&nbsp; α = ${M.frac('β', 'β + 1')} &nbsp;&nbsp;|&nbsp;&nbsp; β = ${M.frac('α', '1 − α')} &nbsp;&nbsp;|&nbsp;&nbsp; I<sub>CEO</sub> = (1 + β)I<sub>CBO</sub></div>
              </div>
              <div class="fv-vars">
                <span class="var-chip"><strong>β (h<sub>FE</sub>):</strong> hệ số khuếch đại dòng (50÷300)</span>
                <span class="var-chip"><strong>I<sub>CBO</sub>:</strong> tăng gấp đôi mỗi +10°C</span>
                <span class="var-chip"><strong>NPN dẫn:</strong> V<sub>B</sub> &gt; V<sub>E</sub> (+0.7 V)</span>
                <span class="var-chip"><strong>PNP dẫn:</strong> V<sub>E</sub> &gt; V<sub>B</sub> (+0.7 V)</span>
              </div>
            </div>
            <div class="step-flow">
              <div class="step-node"><span class="step-num">BƯỚC 1</span><strong>Giả sử Tích cực</strong>Đặt V<sub>BE</sub> = 0.7 V (hoặc V<sub>EB</sub> = 0.7 V với PNP), giải KVL vòng Base → tìm I<sub>B</sub>.</div>
              <div class="step-node"><span class="step-num">BƯỚC 2</span><strong>Tính dòng I<sub>C(lt)</sub></strong>Nếu I<sub>B</sub> ≤ 0 ⇒ <strong>Ngưng dẫn</strong>. Nếu I<sub>B</sub> &gt; 0 ⇒ tính I<sub>C(lt)</sub> = β·I<sub>B</sub>.</div>
              <div class="step-node"><span class="step-num">BƯỚC 3</span><strong>Kiểm tra V<sub>CE</sub></strong>Tính V<sub>CE</sub> từ vòng Collector. Nếu V<sub>CE</sub> &gt; V<sub>CE(sat)</sub> ⇒ đúng vùng <strong>Tích cực</strong>!</div>
              <div class="step-node"><span class="step-num">BƯỚC 4</span><strong>Nếu V<sub>CE</sub> ≤ V<sub>CE(sat)</sub></strong>Kết luận <strong>BÃO HÒA!</strong> Đặt V<sub>CE</sub> = V<sub>CE(sat)</sub> và tính lại I<sub>C(thực)</sub> từ vòng ngoài (Đề 251 Câu 3!).</div>
            </div>`
        },
        {
          heading: '2. Chi tiết 4 Cách Phân cực DC kinh điển cho BJT & So sánh Ưu/Nhược điểm',
          ref: 'Trang 15–27 - L4 & Baitap_CD1 (Câu 1–10)',
          html: `
            <p>Mục đích của mạch phân cực DC là thiết lập <strong>điểm làm việc tĩnh Q (I<sub>CQ</sub>, V<sub>CEQ</sub>)</strong> ổn định dù hệ số β giữa các con BJT cùng mã có thể chênh 2–3 lần hoặc trôi mạnh khi nhiệt độ thay đổi.</p>
            <div class="svg-pair-grid">
              <div class="diagram-slot" data-svg="bjtFixedBias"></div>
              <div class="diagram-slot" data-svg="bjtEmitterBias"></div>
            </div>
            <div class="svg-pair-grid">
              <div class="diagram-slot" data-svg="bjtDividerBias"></div>
              <div class="diagram-slot" data-svg="bjtCollectorFeedback"></div>
            </div>
            <table class="data-table">
              <thead><tr><th>Kiểu phân cực</th><th>Công thức tính I<sub>B</sub> &amp; V<sub>CE</sub></th><th>Độ ổn định điểm Q</th><th>Ứng dụng thực tế</th></tr></thead>
              <tbody>
                <tr>
                  <td><strong>1. Cố định (Fixed Bias)</strong></td>
                  <td>I<sub>B</sub> = ${M.frac('V<sub>CC</sub> − V<sub>BE</sub>', 'R<sub>B</sub>')} ; V<sub>CE</sub> = V<sub>CC</sub> − I<sub>C</sub>R<sub>C</sub></td>
                  <td><span class="warn-inline">Kém nhất</span> (I<sub>C</sub> tỷ lệ thẳng theo β → dễ trôi nhiệt!)</td>
                  <td>Chỉ dùng cho mạch <strong>đóng cắt ON/OFF</strong> (khóa bão hòa) hoặc mạch đơn giản không cần tuyến tính.</td>
                </tr>
                <tr>
                  <td><strong>2. Ổn định Emitter (Có R<sub>E</sub>)</strong></td>
                  <td>I<sub>B</sub> = ${M.frac('V<sub>CC</sub> − V<sub>BE</sub>', 'R<sub>B</sub> + (β+1)R<sub>E</sub>')} ; V<sub>CE</sub> = V<sub>CC</sub> − I<sub>C</sub>(R<sub>C</sub>+R<sub>E</sub>)</td>
                  <td><strong>Khá tốt</strong> (I<sub>E</sub> tăng → V<sub>E</sub> tăng → tự kéo I<sub>B</sub> giảm lại)</td>
                  <td>Tầng khuếch đại tín hiệu đơn giản ít linh kiện (gắn thêm tụ bypass C<sub>E</sub> song song R<sub>E</sub> để giữ độ lợi AC cao).</td>
                </tr>
                <tr>
                  <td><strong>3. Cầu phân áp (Voltage-Divider)</strong></td>
                  <td>V<sub>Th</sub> = V<sub>CC</sub>${M.frac('R<sub>2</sub>', 'R<sub>1</sub>+R<sub>2</sub>')} ; R<sub>Th</sub> = R<sub>1</sub>∥R<sub>2</sub><br>I<sub>B</sub> = ${M.frac('V<sub>Th</sub> − V<sub>BE</sub>', 'R<sub>Th</sub> + (β+1)R<sub>E</sub>')}</td>
                  <td><strong>TỐT NHẤT!</strong> Khi <strong>βR<sub>E</sub> ≥ 10R<sub>2</sub></strong> thì I<sub>CQ</sub> ≈ (V<sub>Th</sub>−0.7)/R<sub>E</sub> gần như độc lập hoàn toàn với β!</td>
                  <td><strong>Chuẩn công nghiệp</strong> cho mọi tầng khuếch đại âm tần, tiền khuếch đại cảm biến tuyến tính.</td>
                </tr>
                <tr>
                  <td><strong>4. Hồi tiếp Collector</strong></td>
                  <td>I<sub>B</sub> = ${M.frac('V<sub>CC</sub> − V<sub>BE</sub>', 'R<sub>B</sub> + β(R<sub>C</sub> + R<sub>E</sub>)')}</td>
                  <td><strong>Tốt</strong> (I<sub>C</sub> tăng → V<sub>C</sub> tụt → tự giảm I<sub>B</sub>; chỉ cần 2 điện trở!)</td>
                  <td>Mạch khuếch đại gọn nhẹ tiết kiệm linh kiện, tự giữ BJT không bao giờ bị bão hòa sâu.</td>
                </tr>
              </tbody>
            </table>
            <div class="worked-example">
              <div class="we-head">🧪 Ví dụ minh họa — Giải mạch BJT Phân cực Cầu phân áp (Chuẩn BT Chủ đề 1)</div>
              <div class="we-problem">Cho mạch phân cực cầu phân áp có V<sub>CC</sub> = 12 V, R<sub>1</sub> = 30 kΩ, R<sub>2</sub> = 10 kΩ, R<sub>C</sub> = 2 kΩ, R<sub>E</sub> = 1 kΩ, β = 100, V<sub>BE</sub> = 0.7 V. Tìm điểm tĩnh Q (I<sub>CQ</sub>, V<sub>CEQ</sub>).</div>
              <ol class="we-steps">
                <li><strong>Biến đổi Thévenin tại Base:</strong> V<sub>Th</sub> = 12 × 10 / (30 + 10) = <strong>3.00 V</strong>; R<sub>Th</sub> = 30 ∥ 10 = <strong>7.50 kΩ</strong>.</li>
                <li><strong>Tính I<sub>B</sub> (chính xác):</strong> I<sub>B</sub> = (3.00 − 0.7) / [7.5 kΩ + 101 × 1 kΩ] = 2.3 / 108.5 kΩ ≈ <strong>21.2 µA</strong>.</li>
                <li><strong>Tính I<sub>CQ</sub> và V<sub>CEQ</sub>:</strong> I<sub>CQ</sub> = 100 × 21.2 µA = <strong>2.12 mA</strong>; I<sub>E</sub> = 2.14 mA ⇒ V<sub>CEQ</sub> = 12 − 2.12×2 − 2.14×1 = <strong>5.62 V</strong> (&gt; 0.2 V → Tích cực, nằm đẹp gần giữa V<sub>CC</sub>/2 = 6 V!).</li>
              </ol>
              <div class="we-ans">Điểm tĩnh Q: I<sub>CQ</sub> = 2.12 mA • V<sub>CEQ</sub> = 5.62 V (Khuếch đại tối ưu!)</div>
            </div>`
        },
        {
          heading: '3. 3 Cấu hình Khuếch đại (CE – CB – CC) & Mô hình Tín hiệu nhỏ Hybrid-π',
          ref: 'Trang 28–33 - L4 & Baitap_CD1 (Câu 13–18)',
          html: `
            <table class="data-table">
              <thead><tr><th>Cấu hình</th><th>Độ lợi áp A<sub>v</sub></th><th>Độ lợi dòng A<sub>i</sub></th><th>Trở kháng vào / ra</th><th>Đảo pha?</th><th>Ứng dụng thực tế</th></tr></thead>
              <tbody>
                <tr><td><strong>Emitter chung (CE)</strong></td><td>Lớn (vài chục – trăm)</td><td>Lớn (~β)</td><td>Trung bình / Trung bình</td><td><strong>Có (180°)</strong></td><td>Tầng khuếch đại chính đa năng nhất</td></tr>
                <tr><td><strong>Collector chung (CC / Emitter Follower)</strong></td><td>≈ 1 (không khuếch đại áp)</td><td>Lớn (~β+1)</td><td><strong>Rất lớn / Rất nhỏ</strong></td><td>Không (0°)</td><td><strong>Tầng đệm dòng (Buffer)</strong> phối hợp trở kháng tải nặng</td></tr>
                <tr><td><strong>Base chung (CB)</strong></td><td>Lớn</td><td>≈ 1 (α)</td><td>Rất nhỏ / Rất lớn</td><td>Không (0°)</td><td>Khuếch đại cao tần RF, mạch Cascode</td></tr>
              </tbody>
            </table>
            <div class="formula-visual">
              <div class="fv-head">
                <span class="fv-title">Thông số Tín hiệu nhỏ Hybrid-π (Từ điểm tĩnh I<sub>CQ</sub>)</span>
                <span class="fv-badge">Quy tắc lập mạch AC: +V<sub>CC</sub> → Mass, Tụ → Nối tắt</span>
              </div>
              <div class="fv-eq">
                <div class="math-expr">g<sub>m</sub> = ${M.frac('I<sub>CQ</sub>', 'V<sub>T</sub>')} &nbsp;&nbsp;|&nbsp;&nbsp; r<sub>π</sub> = ${M.frac('β', 'g<sub>m</sub>')} = ${M.frac('β · V<sub>T</sub>', 'I<sub>CQ</sub>')} &nbsp;&nbsp;|&nbsp;&nbsp; r<sub>o</sub> = ${M.frac('V<sub>A</sub>', 'I<sub>CQ</sub>')} &nbsp;&nbsp;|&nbsp;&nbsp; A<sub>v(CE)</sub> = −g<sub>m</sub> (R<sub>C</sub> ∥ R<sub>L</sub> ∥ r<sub>o</sub>)</div>
              </div>
              <div class="fv-vars">
                <span class="var-chip"><strong>g<sub>m</sub>:</strong> độ hỗ dẫn [S hoặc mA/V]</span>
                <span class="var-chip"><strong>r<sub>π</sub>:</strong> điện trở vào B–E [Ω]</span>
                <span class="var-chip"><strong>V<sub>A</sub>:</strong> điện áp Early [V]</span>
                <span class="var-chip"><strong>V<sub>T</sub> ≈ 26 mV</strong></span>
              </div>
            </div>`
        },
        {
          heading: '4. Ứng dụng BJT Đóng cắt (β_forced), Darlington/ULN2003A, Sziklai, Push-Pull & SOA',
          ref: 'Trang 34–55 - L4',
          html: `
            <div class="formula-visual">
              <div class="fv-head">
                <span class="fv-title">Thiết kế BJT làm Khóa Đóng cắt Tải (Relay / LED / Solenoid)</span>
                <span class="fv-badge">Bão hòa cưỡng bức β<sub>forced</sub> ≈ 10</span>
              </div>
              <div class="fv-eq">
                <div class="math-expr">I<sub>B(sat)</sub> = ${M.frac('I<sub>C(tải)</sub>', 'β<sub>forced</sub>')} &nbsp;&nbsp;⇒&nbsp;&nbsp; R<sub>B</sub> = ${M.frac('V<sub>in</sub> − V<sub>BE(sat)</sub>', 'I<sub>B(sat)</sub>')} &nbsp;&nbsp;|&nbsp;&nbsp; P<sub>Q</sub> = V<sub>CE</sub> · I<sub>C</sub> ≤ P<sub>D(max)</sub></div>
              </div>
              <div class="fv-vars">
                <span class="var-chip"><strong>β<sub>forced</sub> ≈ 10:</strong> cấp dư dòng Base (Overdrive) chắc chắn bão hòa</span>
                <span class="var-chip"><strong>NPN Low-side (Sink):</strong> kích HIGH để bật tải</span>
                <span class="var-chip"><strong>PNP High-side (Source):</strong> kích LOW để bật tải</span>
              </div>
              <div class="fv-tip">💡 <strong>Cảnh báo vùng an toàn SOA:</strong> Tổn hao nhiệt P<sub>Q</sub> = V<sub>CE</sub>·I<sub>C</sub> đạt <strong>cực đại ở vùng Tích cực</strong> (cả áp và dòng đều lớn). Do đó khi đóng cắt tải công suất, bắt buộc chuyển cực nhanh giữa Ngưng dẫn và Bão hòa!</div>
            </div>
            <div class="app-strip">
              <div class="app-strip-title">⚙ Ứng dụng thực tế của các cấu trúc BJT ghép trong công nghiệp</div>
              <div class="app-list">
                <div class="app-item"><strong>Lái Relay / Đèn báo (Hình 1 Đề 251)</strong>Op-Amp so sánh kích BJT BC547 (NPN) bão hòa đóng cuộn hút Relay K1 (có Diode 1N4001 xả ngược).</div>
                <div class="app-item"><strong>Cặp Darlington &amp; IC ULN2003A</strong>Ghép 2 NPN: β<sub>tổng</sub> ≈ β<sub>1</sub>β<sub>2</sub> (vài nghìn), V<sub>BE</sub> ≈ 1.4 V. IC ULN2003A tích hợp sẵn 7 kênh + Flyback diode chuyên lái Relay/Stepper.</div>
                <div class="app-item"><strong>Cặp Sziklai (NPN + PNP)</strong>Độ lợi lớn ~β<sup>2</sup> như Darlington nhưng chỉ sụt <strong>1 lần V<sub>BE</sub> (~0.7 V)</strong> → hiệu quả hơn ở điện áp thấp.</div>
                <div class="app-item"><strong>Tầng đẩy–kéo Push-Pull (Class AB)</strong>NPN đẩy dòng nửa dương + PNP kéo dòng nửa âm → dùng trong mạch lái loa âm thanh và mạch kích Gate Driver!</div>
              </div>
            </div>`
        }
      ],
      quiz: [
        // 10 Lý thuyết
        { type: 'theory', q: 'Để một BJT hoạt động ở chế độ Bão hòa (khóa đóng ON), hai tiếp giáp E–B và C–B phải phân cực thế nào?', options: ['E–B ngược, C–B ngược', 'E–B thuận, C–B ngược', 'E–B thuận, C–B thuận', 'E–B ngược, C–B thuận'], ans: 2, exp: 'Ở chế độ bão hòa cả 2 tiếp giáp E–B và C–B đều phân cực thuận (Trang 5–7 - L4).' },
        { type: 'theory', q: 'Trong 4 cấu hình phân cực DC cho mạch CE, cấu hình nào ổn định điểm làm việc tĩnh Q ít phụ thuộc vào sự thay đổi của β và nhiệt độ nhất?', options: ['Phân cực cố định (Fixed Bias)', 'Phân cực cầu phân áp có điện trở R_E', 'Không cần điện trở phân cực', 'Hở mạch cực Base'], ans: 1, exp: 'Cầu phân áp + hồi tiếp âm qua R_E giữ I_CQ ổn định nhất (Trang 24 - L4).' },
        { type: 'theory', q: 'Ưu điểm của cặp Sziklai (NPN + PNP) so với cặp Darlington (NPN + NPN) là gì?', options: ['Chỉ sụt áp 1 lần V_BE (~0.7 V) thay vì 2 lần V_BE (~1.4 V) trong khi vẫn giữ hệ số khuếch đại rất lớn ~β²', 'Không cần nguồn cấp', 'Hệ số khuếch đại bằng 1', 'Không dùng cho dòng DC'], ans: 0, exp: 'Sziklai giảm điện áp mở đầu vào xuống còn 1 V_BE (Trang 36–38 - L4).' },
        { type: 'theory', q: 'Ở vùng hoạt động nào BJT tiêu tán công suất nhiệt P_Q = V_CE · I_C có thể cao nhất gây nguy cơ vượt vùng an toàn SOA?', options: ['Ngưng dẫn (I_C ≈ 0)', 'Bão hòa (V_CE rất nhỏ)', 'Vùng Tích cực (đồng thời cả V_CE và I_C đều lớn)', 'Khi cắt nguồn V_CC'], ans: 2, exp: 'Ở vùng tích cực tích V_CE · I_C lớn nhất → tổn hao nhiệt cao nhất (Trang 44–45 - L4).' },
        { type: 'theory', q: 'Khi kiểm tra BJT NPN còn tốt bằng đồng hồ VOM ở thang đo Diode:', options: ['Que đỏ (+) ở Base đo sang E và C đều lên ~0.6–0.7 V; đảo que hiển thị OL', 'Que đen (−) ở Base đo sang E và C lên ~0.6–0.7 V', 'Đo giữa C và E thông mạch 0 V', 'Đo cặp chân nào cũng hiển thị OL'], ans: 0, exp: 'NPN tương đương 2 diode chung Anode tại cực Base (Trang 14 - L4).' },
        { type: 'theory', q: 'IC công nghiệp ULN2003A thường dùng lái Relay / Động cơ bước có cấu trúc bên trong là gì?', options: ['7 bộ Op-Amp LM741', '7 kênh BJT Darlington NPN có sẵn điện trở cực Base 2.7 kΩ và Diode Flyback xả ngược', '4 MOSFET cầu H', 'Bộ ổn áp 5 V'], ans: 1, exp: 'ULN2003A là mảng 7 cặp Darlington NPN low-side sink chuyên lái tải cảm (Trang 37 - L4).' },
        { type: 'theory', q: 'Vì sao khi thiết kế BJT làm khóa đóng cắt ta chọn hệ số β_forced ≈ 10 thay vì dùng β_max = 100?', options: ['Để giảm công suất tải', 'Để đưa BJT vào vùng tích cực', 'Để cấp dư dòng Base (overdrive) bảo đảm BJT chắc chắn bão hòa dù β thay đổi theo dòng và nhiệt độ', 'Để tăng V_CE lên cực đại'], ans: 2, exp: 'β thực tế biến thiên lớn; β_forced = 10 đảm bảo bão hòa sâu, giảm V_CE(sat) (Trang 34–35 - L4).' },
        { type: 'theory', q: 'Khi lập mạch tương đương tín hiệu nhỏ AC (tần trung bình) của tầng khuếch đại CE có tụ ghép và tụ bypass C_E, các phần tử nguồn DC (+V_CC) và tụ điện được thay thế thế nào?', options: ['+V_CC nối mass (AC ground); các tụ ghép và tụ bypass nối tắt (short circuit)', '+V_CC hở mạch; các tụ hở mạch', '+V_CC giữ nguyên 12 V; các tụ hở mạch', 'Bỏ luôn điện trở R_C'], ans: 0, exp: 'Ở tần số tín hiệu AC trung bình, nguồn DC lý tưởng có trở kháng AC = 0 (nối mass) và tụ lớn có Z_C ≈ 0 (nối tắt) (Trang 29 - L4).' },
        { type: 'theory', q: 'Cấu hình mắc Transistor nào có đặc trưng trở kháng vào lớn, trở kháng ra nhỏ, độ lợi áp xấp xỉ 1 (dùng làm tầng đệm dòng)?', options: ['Emitter chung (CE)', 'Base chung (CB)', 'Collector chung (CC / Emitter Follower)', 'Không cấu hình nào'], ans: 2, exp: 'Common Collector (Emitter Follower) dùng làm mạch đệm dòng (buffer) (Trang 16–18 - L4).' },
        { type: 'theory', q: 'Dòng rò collector-base ngược I_CBO của BJT Silicon thay đổi theo nhiệt độ như thế nào?', options: ['Không đổi theo nhiệt độ', 'Tăng xấp xỉ gấp đôi sau mỗi mức tăng nhiệt độ khoảng 10°C', 'Giảm một nửa khi tăng 10°C', 'Bằng 0 ở trên 50°C'], ans: 1, exp: 'Quy tắc kinh nghiệm: I_CBO tăng gấp đôi mỗi +10°C, và I_CEO = (1+β)I_CBO gây trôi điểm Q (Trang 12 - L4).' },
        // 10 Bài tập (có hình SVG từ Baitap_CD1 & L4!)
        { type: 'exercise', svg: { fn: 'bjtFixedBias', args: { vcc: '5 V', rc: '4 kΩ', rb: '200 kΩ', vi: 'Vᵢ', caption: 'Hình 1 (BT CĐ1 - Câu 1): BJT NPN β = 120, R_E = 0' } }, q: '[BT Chủ đề 1 - Câu 1a] Quan sát mạch BJT trên (β = 120, V_BE = 0.7 V, R_E = 0). Xác định điện áp ngõ vào V_I để điện áp ngõ ra V_O = 4 V:', options: ['V_I ≈ 1.12 V', 'V_I ≈ 2.50 V', 'V_I ≈ 0.70 V', 'V_I ≈ 3.20 V'], ans: 0, exp: 'I_C = (5 − 4)/4 kΩ = 0.25 mA ⇒ I_B = 0.25 mA / 120 = 2.083 µA ⇒ V_I = 0.7 + 2.083 µA × 200 kΩ ≈ 1.12 V (Baitap_CD1 Câu 1a).' },
        { type: 'exercise', svg: { fn: 'bjtFixedBias', args: { vcc: '5 V', rc: '4 kΩ', rb: '200 kΩ', vi: 'Vᵢ', re: '1 kΩ', caption: 'Hình 1 (BT CĐ1 - Câu 1a(ii)): Có thêm R_E = 1 kΩ' } }, q: '[BT Chủ đề 1 - Câu 1a(ii)] Cũng với mạch trên nhưng thêm R_E = 1 kΩ (β = 120, V_BE = 0.7 V). Để V_O = 4 V thì V_I cần đặt bằng bao nhiêu?', options: ['V_I ≈ 1.37 V', 'V_I ≈ 1.12 V', 'V_I ≈ 2.00 V', 'V_I ≈ 0.95 V'], ans: 0, exp: 'I_C = 0.25 mA ⇒ I_B = 2.083 µA ⇒ I_E = 0.252 mA ⇒ V_E = 0.252 V ⇒ V_I = V_E + V_BE + I_B·R_B = 0.252 + 0.7 + 0.417 ≈ 1.37 V (Baitap_CD1 Câu 1a).' },
        { type: 'exercise', svg: { fn: 'bjtFixedBias', args: { vcc: '5 V', rc: 'R_C', rb: 'R_B', vi: '+5 V', caption: 'Hình 6 (BT CĐ1 - Câu 6): Thiết kế I_CQ = 0.5 mA, V_CEQ = 2.5 V' } }, q: '[BT Chủ đề 1 - Câu 6] Mạch phân cực cố định trên (V_CC = 5 V, β = 120, V_BE = 0.7 V) cần thiết kế I_CQ = 0.5 mA và V_CEQ = 2.5 V. Giá trị R_C và R_B là:', options: ['R_C = 5 kΩ ; R_B ≈ 1.03 MΩ', 'R_C = 10 kΩ ; R_B = 500 kΩ', 'R_C = 2.5 kΩ ; R_B = 200 kΩ', 'R_C = 5 kΩ ; R_B = 100 kΩ'], ans: 0, exp: 'R_C = (5 − 2.5)/0.5 mA = 5 kΩ; I_B = 0.5 mA/120 = 4.167 µA ⇒ R_B = (5 − 0.7)/4.167 µA ≈ 1.032 MΩ (Baitap_CD1 Câu 6).' },
        { type: 'exercise', svg: { fn: 'bjtDividerBias', args: { vcc: '24 V', r1: '58 kΩ', r2: '42 kΩ', rc: '0 Ω (nối V_CC)', re: '10 kΩ', caption: 'Hình 3 (BT CĐ1 - Câu 3): Cầu phân áp β = 125' } }, q: '[BT Chủ đề 1 - Câu 3] Cho mạch BJT cầu phân áp như hình (V_CC = 24 V, R_1 = 58 kΩ, R_2 = 42 kΩ, R_E = 10 kΩ, R_C = 0, β = 125, V_BE = 0.7 V). Giá trị V_Th và I_CQ xấp xỉ:', options: ['V_Th = 10.08 V ; I_CQ ≈ 0.91 mA', 'V_Th = 12.00 V ; I_CQ = 1.13 mA', 'V_Th = 10.08 V ; I_CQ = 2.40 mA', 'V_Th = 13.92 V ; I_CQ = 1.32 mA'], ans: 0, exp: 'V_Th = 24×42/100 = 10.08 V; R_Th = 58∥42 = 24.36 kΩ ⇒ I_B = (10.08−0.7)/(24.36 + 126×10) = 7.303 µA ⇒ I_CQ = 125×7.303 µA ≈ 0.91 mA (Baitap_CD1 Câu 3).' },
        { type: 'exercise', q: '[BT Chủ đề 1 - Câu 13] Tính thông số tín hiệu nhỏ g_m, r_π và r_o của BJT có β = 180, V_A = 150 V tại điểm tĩnh I_CQ = 0.5 mA (V_T = 26 mV):', options: ['g_m ≈ 19.23 mS ; r_π ≈ 9.36 kΩ ; r_o = 300 kΩ', 'g_m = 50 mS ; r_π = 3.6 kΩ ; r_o = 150 kΩ', 'g_m = 10 mS ; r_π = 18 kΩ ; r_o = 75 kΩ', 'g_m = 38.5 mS ; r_π = 4.68 kΩ ; r_o = 300 kΩ'], ans: 0, exp: 'g_m = 0.5mA/26mV ≈ 19.23 mS; r_π = 180/0.01923 ≈ 9.36 kΩ; r_o = 150/0.5mA = 300 kΩ (Baitap_CD1 Câu 13).' },
        { type: 'exercise', q: '[BT Chủ đề 1 - Câu 13b] Lặp lại tính g_m, r_π và r_o với β = 80, V_A = 100 V tại I_CQ = 0.25 mA (V_T = 26 mV):', options: ['g_m ≈ 9.62 mS ; r_π ≈ 8.32 kΩ ; r_o = 400 kΩ', 'g_m = 25 mS ; r_π = 3.2 kΩ ; r_o = 200 kΩ', 'g_m = 9.62 mS ; r_π = 4.16 kΩ ; r_o = 100 kΩ', 'g_m = 19.2 mS ; r_π = 8.32 kΩ ; r_o = 400 kΩ'], ans: 0, exp: 'g_m = 0.25/26 ≈ 9.62 mS; r_π = 80 / 0.009615 ≈ 8.32 kΩ; r_o = 100 / 0.25 mA = 400 kΩ (Baitap_CD1 Câu 13b).' },
        { type: 'exercise', svg: { fn: 'bjtFixedBias', args: { vcc: '12 V', rc: '2 kΩ', rb: 'R_B', vi: 'V_in', caption: 'Mạch khóa BJT NPN kiểm tra chế độ Bão hòa / Tích cực' } }, q: 'Cho mạch BJT NPN trên (V_CC = 12 V, R_C = 2 kΩ, β = 100, V_CE(sat) = 0 V). Biết dòng Base I_B = 0.1 mA. Dòng I_C thực tế và chế độ hoạt động là:', options: ['I_C = 6 mA ; Bão hòa', 'I_C = 10 mA ; Tích cực', 'I_C = 0 mA ; Ngưng dẫn', 'I_C = 12 mA ; Bão hòa'], ans: 0, exp: 'I_C(lt) = 100×0.1 = 10 mA ⇒ V_CE(lt) = 12 − 10×2 = −8 V < 0 ⇒ Bão hòa! I_C(thực) = 12/2 kΩ = 6 mA (Trang 7 - L4).' },
        { type: 'exercise', q: 'Thiết kế khóa BJT NPN đóng cắt tải I_C = 100 mA từ tín hiệu V_in = 5 V với β_forced = 10 và V_BE(sat) = 0.8 V. Giá trị R_B cần tính là:', options: ['420 Ω (chọn chuẩn 390 Ω)', '4.2 kΩ', '42 Ω', '10 kΩ'], ans: 0, exp: 'I_B = 100 mA / 10 = 10 mA ⇒ R_B = (5 − 0.8)/10 mA = 420 Ω (Trang 35 - L4).' },
        { type: 'exercise', q: '[Ví dụ Slide Trang 8 - L4] Một BJT có dòng Emitter I_E = 8.4 mA, trong đó 0.8% hạt tải tái hợp ở vùng Base. Giá trị I_B, I_C và hệ số β là:', options: ['I_B = 67.2 µA ; I_C = 8.333 mA ; β = 124', 'I_B = 0.8 mA ; I_C = 7.6 mA ; β = 9.5', 'I_B = 67.2 µA ; I_C = 8.4 mA ; β = 100', 'I_B = 168 µA ; I_C = 8.23 mA ; β = 49'], ans: 0, exp: 'I_B = 0.008 × 8.4 mA = 67.2 µA ⇒ I_C = 8.4 − 0.0672 = 8.3328 mA ⇒ β = I_C/I_B = 124 (Trang 8 - L4).' },
        { type: 'exercise', q: '[Ví dụ Slide Trang 13 - L4] BJT có β = 100, dòng rò I_CBO = 5 µA, đo được dòng collector I_C = 1 mA. Giá trị dòng rò I_CEO và dòng nền I_B thực tế xấp xỉ:', options: ['I_CEO = 0.505 mA ; I_B ≈ 4.95 µA', 'I_CEO = 5 µA ; I_B = 10 µA', 'I_CEO = 0.500 mA ; I_B = 10 µA', 'I_CEO = 1.0 mA ; I_B = 0 µA'], ans: 0, exp: 'I_CEO = (1+β)I_CBO = 101 × 5 µA = 505 µA = 0.505 mA ⇒ I_B = (I_C − I_CEO)/β = (1 − 0.505)/100 = 4.95 µA (Trang 13 - L4).' }
      ]
    }
  );
})();
