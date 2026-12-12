// Chương 1 (Phần 2): Bài 5 – Bài 7 + Chuyên đề Op-Amp | Công thức chuẩn, Hình minh họa SVG & 80 câu hỏi (20 câu/bài)
(function () {
  const M = window.MathFmt;
  window.KNOWLEDGE_MODULES = window.KNOWLEDGE_MODULES || [];

  window.KNOWLEDGE_MODULES.push(
    // ==================== BÀI 5 ====================
    {
      id: 'ch1-b5',
      chapter: 1,
      chapterTitle: 'Chương 1: Linh kiện & Mạch điện tử',
      code: 'Bài 5',
      title: 'Transistor Trường (JFET & MOSFET)',
      sourceFile: 'Lecture 5 - Electronic Devices and Circuits - cont^.pdf (L5)',
      duration: '35 phút',
      summary: 'Điều khiển bằng điện áp V_GS, JFET/D-MOSFET (thường dẫn) vs E-MOSFET (thường ngắt), phương trình dòng vùng bão hòa/Ohmic, g_m & r_o = 1/(λI_D), tổn hao dẫn I_D²R_DS(on), Miller plateau, Cầu H & Open-Drain.',
      sections: [
        {
          heading: '1. So sánh 3 Họ FET (JFET, D-MOSFET, E-MOSFET) & Đặc tuyến truyền đạt',
          ref: 'Trang 3–25 - L5 & Baitap_CD1 (Trang 14)',
          html: `
            <div class="diagram-slot" data-svg="fetFamiliesCurves"></div>
            <p>Khác với BJT (điều khiển bằng dòng I<sub>B</sub>), <strong>FET (Field-Effect Transistor)</strong> là linh kiện điều khiển bằng <strong>điện áp V<sub>GS</sub></strong> tạo điện trường điều biến độ rộng kênh dẫn. Dòng cực cổng <strong>I<sub>G</sub> ≈ 0</strong> nên trở kháng vào cực lớn (JFET cỡ 10<sup>9</sup> Ω, MOSFET cỡ 10<sup>12</sup>–10<sup>15</sup> Ω).</p>
            <div class="key-concept-grid">
              <div class="concept-box">
                <div class="c-title">JFET &amp; Depletion MOSFET (Kênh nghèo)</div>
                <strong>Thường dẫn (Normally ON)</strong> ngay tại V<sub>GS</sub> = 0 (I<sub>D</sub> = I<sub>DSS</sub>). Với kênh N, đặt V<sub>GS</sub> âm làm hẹp kênh; ngắt hẳn khi V<sub>GS</sub> ≤ V<sub>GS(off)</sub> = V<sub>P</sub>. D-MOSFET còn cho phép V<sub>GS</sub> &gt; 0 để dẫn mạnh hơn I<sub>DSS</sub>.
              </div>
              <div class="concept-box">
                <div class="c-title">Enhancement MOSFET (Kênh giàu — Phổ biến nhất)</div>
                <strong>Thường ngắt (Normally OFF)</strong> tại V<sub>GS</sub> = 0 (an toàn khi bật nguồn!). Chỉ tạo kênh dẫn khi <strong>V<sub>GS</sub> &gt; V<sub>GS(th)</sub></strong> (ngưỡng ~1–4 V).<br>
                • <em>Vùng Ohmic (Khóa ĐÓNG):</em> V<sub>DS</sub> &lt; V<sub>GS</sub> − V<sub>GS(th)</sub><br>
                • <em>Vùng Bão hòa (Khuếch đại):</em> V<sub>DS</sub> ≥ V<sub>GS</sub> − V<sub>GS(th)</sub>.
              </div>
            </div>
            <div class="formula-visual">
              <div class="fv-head">
                <span class="fv-title">Phương trình Dòng I<sub>D</sub> &amp; Thông số Tín hiệu nhỏ (g<sub>m</sub>, r<sub>o</sub>)</span>
                <span class="fv-badge">JFET (Shockley) vs. E-MOSFET</span>
              </div>
              <div class="fv-eq">
                <div class="math-expr">JFET / D-MOS: I<sub>D</sub> = I<sub>DSS</sub> (1 − ${M.frac('V<sub>GS</sub>', 'V<sub>GS(off)</sub>')})<sup>2</sup> &nbsp;|&nbsp; g<sub>m</sub> = g<sub>m0</sub> ${M.sqrt(M.frac('I<sub>D</sub>', 'I<sub>DSS</sub>'))}</div>
                <div class="math-expr">E-MOSFET: I<sub>D</sub> = K<sub>n</sub>(V<sub>GS</sub> − V<sub>GS(th)</sub>)<sup>2</sup> &nbsp;|&nbsp; g<sub>m</sub> = 2${M.sqrt('K<sub>n</sub> I<sub>D</sub>')} &nbsp;|&nbsp; r<sub>o</sub> ≈ ${M.frac('1', 'λ I<sub>D</sub>')} = ${M.frac('|V<sub>A</sub>|', 'I<sub>D</sub>')}</div>
              </div>
              <div class="fv-vars">
                <span class="var-chip"><strong>g<sub>m0</sub> = |2I<sub>DSS</sub> / V<sub>GS(off)</sub>|</strong></span>
                <span class="var-chip"><strong>K<sub>n</sub> = (1/2)k'<sub>n</sub>(W/L)</strong> [mA/V<sup>2</sup>]</span>
                <span class="var-chip"><strong>λ = 1/|V<sub>A</sub>|</strong>: điều biến chiều dài kênh</span>
                <span class="var-chip"><strong>R<sub>DS</sub> = 1/g<sub>m</sub></strong></span>
              </div>
            </div>`
        },
        {
          heading: '2. Chi tiết 4 Cách Phân cực DC cho FET & Mạch đóng cắt PWM Công suất',
          ref: 'Trang 26–39 - L5 & Baitap_CD1 (Câu 19–28)',
          html: `
            <p>Do dòng cực cổng <strong>I<sub>G</sub> = 0</strong> nên các mạch phân cực FET đơn giản hơn BJT ở nhánh Gate, nhưng phương trình tìm điểm tĩnh Q là phương trình <strong>bậc 2</strong> theo V<sub>GS</sub> (luôn phải chọn nghiệm hợp lệ thỏa điều kiện dẫn!).</p>
            <div class="diagram-slot" data-svg="jfetSelfBias"></div>
            <div class="diagram-slot" data-svg="mosfetDividerBias"></div>
            <div class="diagram-slot" data-svg="mosfetDrainFeedback"></div>
            <table class="data-table">
              <thead><tr><th>Kiểu phân cực FET</th><th>Phương trình đặc trưng</th><th>Ưu điểm &amp; Đặc tính</th><th>Ứng dụng điển hình</th></tr></thead>
              <tbody>
                <tr>
                  <td><strong>1. Tự phân cực JFET (Self-Bias)</strong></td>
                  <td>V<sub>G</sub> = 0 ; <strong>V<sub>GS</sub> = −I<sub>D</sub>·R<sub>S</sub></strong> (giải giao với Shockley)</td>
                  <td>Chỉ cần 1 nguồn dương V<sub>DD</sub>, R<sub>S</sub> tạo hồi tiếp âm ổn định Q.</td>
                  <td>Tầng tiền khuếch đại tín hiệu yếu, micro tụ, đầu dò trở kháng siêu cao.</td>
                </tr>
                <tr>
                  <td><strong>2. Cầu phân áp (E-MOSFET / JFET)</strong></td>
                  <td>V<sub>G</sub> = V<sub>DD</sub>${M.frac('R<sub>2</sub>', 'R<sub>1</sub>+R<sub>2</sub>')} ; V<sub>GS</sub> = V<sub>G</sub> − I<sub>D</sub>R<sub>S</sub></td>
                  <td>Thiết lập V<sub>G</sub> chính xác độc lập (do I<sub>G</sub> = 0 không tải cầu R<sub>1</sub>–R<sub>2</sub>!).</td>
                  <td>Tầng khuếch đại Common-Source tuyến tính ổn định nhất cho E-MOSFET.</td>
                </tr>
                <tr>
                  <td><strong>3. Hồi tiếp cực Máng (Drain-Feedback)</strong></td>
                  <td>I<sub>G</sub> = 0 ⇒ <strong>V<sub>GS</sub> = V<sub>DS</sub> = V<sub>DD</sub> − I<sub>D</sub>R<sub>D</sub></strong></td>
                  <td>Luôn đảm bảo V<sub>DS</sub> &gt; V<sub>GS</sub> − V<sub>GS(th)</sub> ⇒ <strong>chắc chắn nằm vùng Bão hòa</strong>!</td>
                  <td>Mạch khuếch đại tích hợp gọn nhẹ, tự bù sai lệch V<sub>GS(th)</sub>.</td>
                </tr>
                <tr>
                  <td><strong>4. Đóng cắt PWM (Gate Driver + R<sub>G</sub> + R<sub>GS</sub>)</strong></td>
                  <td>V<sub>GS</sub> = 10÷12 V (ON sâu vùng Ohmic) hoặc 0 V (OFF)</td>
                  <td>R<sub>G</sub> (10–100 Ω) hạn dòng xung nạp tụ cổng &amp; chống rung; R<sub>GS</sub> (10 kΩ) kéo tắt chắc khi MCU reset.</td>
                  <td>Mạch băm xung Buck/Boost, Cầu H động cơ DC, đóng cắt tải dòng lớn.</td>
                </tr>
              </tbody>
            </table>
            <div class="worked-example">
              <div class="we-head">🧪 Ví dụ minh họa — Giải điểm tĩnh Q mạch E-MOSFET Hồi tiếp cực Máng (BT CĐ1 Câu 28)</div>
              <div class="we-problem">Mạch NMOS hồi tiếp cực máng có V<sub>DD</sub> = 15 V, R<sub>D</sub> = 1.4 kΩ, R<sub>G</sub> = 510 kΩ, K = 0.25 mA/V<sup>2</sup>, V<sub>GS(th)</sub> = 2.5 V. Tính I<sub>D</sub> và V<sub>DS</sub>.</div>
              <ol class="we-steps">
                <li>Vì I<sub>G</sub> = 0 nên không có sụt áp trên R<sub>G</sub> ⇒ <strong>V<sub>GS</sub> = V<sub>DS</sub> = 15 − 1.4·I<sub>D</sub></strong> (với I<sub>D</sub> tính theo mA).</li>
                <li>Thay vào phương trình bão hòa: I<sub>D</sub> = 0.25(15 − 1.4I<sub>D</sub> − 2.5)<sup>2</sup> = 0.25(12.5 − 1.4I<sub>D</sub>)<sup>2</sup>.</li>
                <li>Khai triển phương trình bậc 2: 0.49 I<sub>D</sub><sup>2</sup> − 9.75 I<sub>D</sub> + 39.0625 = 0 ⇒ 2 nghiệm I<sub>D1</sub> = 14.34 mA (loại vì V<sub>GS</sub> = −5.08 V &lt; 2.5 V) và <strong>I<sub>D2</sub> = 5.56 mA</strong> (nhận!).</li>
                <li>Suy ra V<sub>DS</sub> = V<sub>GS</sub> = 15 − 1.4 × 5.56 = <strong>7.22 V</strong>.</li>
              </ol>
              <div class="we-ans">Kết quả: I<sub>D</sub> = 5.56 mA • V<sub>DS</sub> = V<sub>GS</sub> = 7.22 V (Vùng Bão hòa)</div>
            </div>`
        },
        {
          heading: '3. Tổn hao dẫn MOSFET, Miller Plateau, Open-Drain, ESD & Ứng dụng Thực tế',
          ref: 'Trang 40–45 - L5',
          html: `
            <div class="formula-visual">
              <div class="fv-head">
                <span class="fv-title">Tổn hao Công suất Đóng cắt, Khuếch đại CS &amp; Gương dòng</span>
                <span class="fv-badge">Thiết kế công suất &amp; IC tương tự</span>
              </div>
              <div class="fv-eq">
                <div class="math-expr">P<sub>cond</sub> = I<sub>D</sub><sup>2</sup> · R<sub>DS(on)</sub> &nbsp;&nbsp;|&nbsp;&nbsp; A<sub>v(CS)</sub> ≈ −g<sub>m</sub> · R<sub>D</sub> &nbsp;&nbsp;|&nbsp;&nbsp; A<sub>v(SF)</sub> = ${M.frac('R<sub>S</sub>', 'R<sub>S</sub> + 1/g<sub>m</sub>')} &nbsp;&nbsp;|&nbsp;&nbsp; I<sub>D1</sub> = ${M.frac('(W/L)<sub>1</sub>', '(W/L)<sub>REF</sub>')} I<sub>REF</sub></div>
              </div>
              <div class="fv-vars">
                <span class="var-chip"><strong>R<sub>DS(on)</sub>:</strong> điện trở kênh khi ON (vài mΩ)</span>
                <span class="var-chip"><strong>Miller Plateau:</strong> đoạn V<sub>GS</sub> đi ngang do nạp tụ ký sinh C<sub>gd</sub></span>
                <span class="var-chip"><strong>ESD:</strong> lớp oxit SiO<sub>2</sub> cực mỏng rất dễ thủng do tĩnh điện!</span>
              </div>
            </div>
            <div class="app-strip">
              <div class="app-strip-title">⚙ Ứng dụng thực tế nổi bật của họ FET</div>
              <div class="app-list">
                <div class="app-item"><strong>Nguồn xung SMPS &amp; Buck/Boost</strong>Power MOSFET (IRF540, IRFZ44N) đóng cắt 20–500 kHz cực nhanh, R<sub>DS(on)</sub> cỡ vài mΩ, tổn hao thấp.</div>
                <div class="app-item"><strong>Giao tiếp I²C &amp; Dịch mức áp (Open-Drain)</strong>Ngõ ra NMOS kéo LOW kết hợp trở Pull-up tạo Wired-AND cho bus I²C và dịch mức 3.3 V ↔ 5 V.</div>
                <div class="app-item"><strong>Cầu H &amp; Chống ngược cực không sụt áp</strong>MOSFET kênh P mắc ngược đầu nguồn làm mạch chống cắm ngược cực pin tổn hao gần bằng 0 (tốt hơn Diode 0.7 V!).</div>
              </div>
            </div>`
        }
      ],
      quiz: [
        // 10 Lý thuyết
        { type: 'theory', q: 'Điểm khác biệt cơ bản giữa Enhancement MOSFET (kênh giàu) và JFET / Depletion MOSFET (kênh nghèo) tại V_GS = 0 V là:', options: ['E-MOSFET thường ngắt (Normally OFF), còn JFET / D-MOSFET thường dẫn (Normally ON)', 'E-MOSFET điều khiển bằng dòng cực Gate lớn', 'JFET có lớp oxit SiO2 nên nhạy ESD hơn MOSFET', 'E-MOSFET không hoạt động ở vùng Ohmic'], ans: 0, exp: 'E-MOSFET chỉ tạo kênh dẫn khi V_GS vượt ngưỡng V_GS(th) nên an toàn khi khởi động mạch công suất (Trang 5, 21 - L5).' },
        { type: 'theory', q: 'Hiện tượng "Miller Plateau" trong dạng sóng điện áp cổng V_GS khi đóng cắt MOSFET tải cảm do đâu gây ra?', options: ['Điện trở tải quá nhỏ', 'Quá trình nạp/xả điện tích Q_gd vào điện dung ký sinh C_gd giữa Gate và Drain khi V_DS chuyển đổi', 'Đứt chân cực Source', 'Hiệu ứng nhiệt độ'], ans: 1, exp: 'Dòng Gate bị tiêu thụ để nạp/xả tụ Miller C_gd khiến V_GS đi ngang tạm thời (Trang 41 - L5).' },
        { type: 'theory', q: 'Tại sao ngõ ra cực máng hở (Open-Drain) bắt buộc phải mắc thêm điện trở kéo lên (Pull-up)?', options: ['Để giảm tốc độ chuyển mạch', 'Vì tầng ra chỉ có NMOS kéo xuống GND (tạo mức 0), không có khóa kéo lên V_DD nên cần Pull-up tạo mức 1', 'Để biến MOSFET thành BJT', 'Để tạo dòng rò lớn'], ans: 1, exp: 'Open-Drain chỉ chủ động kéo LOW; mức HIGH nhờ điện trở Pull-up (Trang 42 - L5).' },
        { type: 'theory', q: 'Điều kiện để Enhancement N-MOSFET hoạt động trong vùng Bão hòa (tích cực / khuếch đại) là:', options: ['V_GS > V_GS(th) và V_DS ≥ V_GS − V_GS(th)', 'V_GS < V_GS(th)', 'V_DS = 0 V', 'V_GS > V_GS(th) và V_DS < V_GS − V_GS(th)'], ans: 0, exp: 'Ranh giới bão hòa là V_DS(sat) = V_GS − V_GS(th) (Baitap_CD1 Trang 14 & Trang 29 - L5).' },
        { type: 'theory', q: 'Hiệu ứng thân (Body Effect) xảy ra trên MOSFET khi nào và gây ảnh hưởng gì?', options: ['Khi cực Body và Source có điện thế khác nhau (V_BS ≠ 0), làm thay đổi điện áp ngưỡng V_GS(th)', 'Khi dòng I_G tăng vọt', 'Khi tần số bằng 0 Hz', 'Chỉ xảy ra ở JFET'], ans: 0, exp: 'V_BS ≠ 0 làm thay đổi độ rộng vùng nghèo dưới kênh dẫn, dịch chuyển V_GS(th) (Trang 43 - L5).' },
        { type: 'theory', q: 'So sánh trở kháng vào Z_in và độ nhạy tĩnh điện (ESD) giữa JFET và MOSFET:', options: ['MOSFET có Z_in cực lớn (lớp cách điện SiO2) nhưng nhạy hư hại do ESD hơn JFET', 'JFET có lớp SiO2 nên Z_in cao hơn MOSFET', 'Cả hai đều có Z_in thấp hơn BJT', 'MOSFET hoàn toàn miễn nhiễm với ESD'], ans: 0, exp: 'MOSFET dùng cổng cách điện SiO2 nên I_G ≈ 0 nhưng dễ thủng oxit bởi tĩnh điện ESD (Trang 21, 44 - L5).' },
        { type: 'theory', q: 'Khi dùng Enhancement N-MOSFET làm khóa đóng cắt công suất (chế độ ON), ta muốn MOSFET nằm sâu trong vùng nào để điện trở dẫn R_DS(on) nhỏ nhất?', options: ['Vùng Ngưng dẫn (Cutoff)', 'Vùng Ohmic / Triode (V_GS ≫ V_GS(th), V_DS rất nhỏ)', 'Vùng Đánh thủng (Breakdown)', 'Vùng Bão hòa (V_DS rất lớn)'], ans: 1, exp: 'Khi làm khóa đóng ON, MOSFET hoạt động ở vùng Ohmic (Triode) như một điện trở nhỏ R_DS(on) để giảm tổn hao P = I_D²·R_DS(on) (Trang 5, 45 - L5).' },
        { type: 'theory', q: 'Trong bảng quy ước ký hiệu (BT Chủ đề 1 Trang 14), mối quan hệ giữa điện áp Early |V_A| và hệ số điều biến chiều dài kênh λ của MOSFET là:', options: ['|V_A| = 1 / λ', '|V_A| = λ', '|V_A| = λ²', '|V_A| = 2λ'], ans: 0, exp: '|V_A| = 1 / λ và điện trở ngõ ra r_o ≈ 1/(λI_D) = |V_A|/I_D (Baitap_CD1 Trang 14).' },
        { type: 'theory', q: 'Trong mạch MOSFET hồi tiếp cực máng nối R_G từ Drain về Gate (không có dòng vào cực Gate I_G = 0), quan hệ điện áp nào LUÔN ĐÚNG?', options: ['V_GS = V_DS (nên MOSFET luôn đảm bảo nằm trong vùng Bão hòa khi dẫn)', 'V_GS = 0 V', 'V_DS = V_DD', 'I_D = 0'], ans: 0, exp: 'Vì I_G = 0 nên không có sụt áp trên R_G ⇒ V_G = V_D ⇒ V_GS = V_DS > V_GS − V_GS(th) ⇒ luôn ở vùng Bão hòa! (Baitap_CD1 Câu 28).' },
        { type: 'theory', q: 'Cấu trúc tầng khuếch đại FET nào có độ lợi điện áp dương nhưng nhỏ hơn 1 (dùng làm tầng đệm trở kháng vào cao)?', options: ['Common-Source (CS)', 'Source Follower (Common-Drain)', 'Common-Gate (CG)', 'Cầu H'], ans: 1, exp: 'Source Follower có Gain = R_S / (R_S + 1/g_m) < 1, cùng pha, Z_in rất lớn (Trang 17 - L5).' },
        // 10 Bài tập (có hình SVG!)
        { type: 'exercise', svg: { fn: 'examFig3MOSFET', args: { vdd: 10, caption: 'Hình 17 (BT CĐ1 - Câu 20): R₁=32 kΩ, R₂=18 kΩ, R_D=4 kΩ, R_S=2 kΩ' } }, q: '[BT Chủ đề 1 - Câu 20] Quan sát mạch NMOS cầu phân áp trên (V_DD = 10 V, R_1 = 32 kΩ, R_2 = 18 kΩ, R_D = 4 kΩ, R_S = 2 kΩ, V_GS(th) = 0.8 V, K_n = 0.5 mA/V²). Giá trị V_G, I_D và V_DS xấp xỉ:', options: ['V_G = 3.6 V ; I_D ≈ 0.78 mA ; V_DS ≈ 5.34 V', 'V_G = 5.0 V ; I_D = 2.00 mA ; V_DS = 2.00 V', 'V_G = 6.4 V ; I_D = 1.50 mA ; V_DS = 1.00 V', 'V_G = 3.6 V ; I_D = 2.52 mA ; V_DS = 0.50 V'], ans: 0, exp: 'V_G = 10×18/50 = 3.6 V; giải I_D = 0.5(2.8 − 2I_D)² ⇒ I_D ≈ 0.78 mA ⇒ V_DS = 10 − (4+2)×0.78 = 5.34 V (Baitap_CD1 Câu 20).' },
        { type: 'exercise', svg: { fn: 'mosfetDrainFeedback', args: { vdd: '15 V', rd: '1.4 kΩ', rg: '510 kΩ', caption: 'Hình 25 (BT CĐ1 - Câu 28): K = 0.25 mA/V², V_GS(th) = 2.5 V' } }, q: '[BT Chủ đề 1 - Câu 28] Quan sát mạch NMOS hồi tiếp cực máng trên (V_DD = 15 V, R_D = 1.4 kΩ, K = 0.25 mA/V², V_GS(th) = 2.5 V). Dòng máng I_D và V_DS xấp xỉ:', options: ['I_D ≈ 5.56 mA ; V_DS ≈ 7.22 V', 'I_D ≈ 3.85 mA ; V_DS ≈ 9.61 V', 'I_D ≈ 2.50 mA ; V_DS = 11.5 V', 'I_D ≈ 8.00 mA ; V_DS = 3.80 V'], ans: 0, exp: 'V_GS = V_DS = 15 − 1.4I_D. Giải I_D = 0.25(12.5 − 1.4I_D)² ⇒ 0.49I_D² − 9.75I_D + 39.0625 = 0 ⇒ I_D ≈ 5.56 mA ⇒ V_DS ≈ 7.22 V (Baitap_CD1 Câu 28).' },
        { type: 'exercise', q: '[BT Chủ đề 1 - Câu 19] NMOS tăng cường có V_GS(th) = 1.2 V, K_n = 0.20 mA/V², λ = 0.01 V^-1. Điện áp Early |V_A| và điện trở ngõ ra r_o tại V_GS = 2.0 V là:', options: ['|V_A| = 100 V ; r_o ≈ 781.25 kΩ', '|V_A| = 10 V ; r_o = 50 kΩ', '|V_A| = 100 V ; r_o = 125 kΩ', '|V_A| = 200 V ; r_o = 500 kΩ'], ans: 0, exp: '|V_A| = 1/0.01 = 100 V; I_D = 0.20(2.0 − 1.2)² = 0.128 mA ⇒ r_o = 100 / 0.128 mA = 781.25 kΩ (Baitap_CD1 Câu 19).' },
        { type: 'exercise', q: '[BT Chủ đề 1 - Câu 19 (ý 2)] Với cùng NMOS ở trên (V_GS(th) = 1.2 V, K_n = 0.20 mA/V², λ = 0.01 V^-1), tại V_GS = 4.0 V thì dòng I_D và điện trở r_o bằng:', options: ['I_D = 1.568 mA ; r_o ≈ 63.78 kΩ', 'I_D = 0.56 mA ; r_o = 178.6 kΩ', 'I_D = 3.20 mA ; r_o = 31.25 kΩ', 'I_D = 1.568 mA ; r_o = 781.25 kΩ'], ans: 0, exp: 'I_D = 0.20 × (4.0 − 1.2)² = 0.20 × 7.84 = 1.568 mA ⇒ r_o = 100 / 1.568 mA ≈ 63.78 kΩ (Baitap_CD1 Câu 19).' },
        { type: 'exercise', q: '[Ví dụ Slide Trang 10–11 - L5] Một n-JFET có I_DSS = 12 mA và V_GS(off) = −4 V phân cực tại V_GS = −2 V (vùng bão hòa). Dòng I_D, độ hỗ dẫn g_m và R_DS bằng:', options: ['I_D = 3 mA ; g_m = 3 mS ; R_DS ≈ 333 Ω', 'I_D = 6 mA ; g_m = 6 mS ; R_DS = 167 Ω', 'I_D = 3 mA ; g_m = 6 mS ; R_DS = 167 Ω', 'I_D = 12 mA ; g_m = 3 mS ; R_DS = 333 Ω'], ans: 0, exp: 'I_D = 12(1 − (−2)/(−4))² = 3 mA; g_m0 = |2×12/(−4)| = 6 mS ⇒ g_m = 6√(3/12) = 3 mS; R_DS = 1/3 mS ≈ 333 Ω (Trang 10–11 - L5).' },
        { type: 'exercise', q: '[Ví dụ Slide Trang 8–9 - L5] Mạch n-JFET tự phân cực (cực Gate nối đất, V_GS = −I_D·R_S) có I_DSS = 8 mA, V_GS(off) = −4 V, R_S = 1 kΩ. Điểm tĩnh (V_GS, I_D) là:', options: ['V_GS = −2 V ; I_D = 2 mA', 'V_GS = −4 V ; I_D = 4 mA', 'V_GS = −1 V ; I_D = 1 mA', 'V_GS = −8 V ; I_D = 8 mA'], ans: 0, exp: '−V_GS/1k = 8(1 + V_GS/4)² ⇒ V_GS² + 10V_GS + 16 = 0 ⇒ chọn nghiệm V_GS = −2 V (loại −8 V < −4 V) ⇒ I_D = 2 mA (Trang 8–9 - L5).' },
        { type: 'exercise', q: '[Ví dụ Slide Trang 33–35 - L5] Mạch khuếch đại Common-Source dùng Enhancement NMOS có K = 1 mA/V², V_DD = 20 V, V_GS(th) = 2 V, V_GS = 5 V, thiết kế V_D = 10 V. Giá trị I_D, R_D và A_v bằng:', options: ['I_D = 9 mA ; R_D ≈ 1.11 kΩ ; A_v ≈ −6.67', 'I_D = 3 mA ; R_D = 3.33 kΩ ; A_v = −10', 'I_D = 9 mA ; R_D = 2.22 kΩ ; A_v = −13.3', 'I_D = 25 mA ; R_D = 400 Ω ; A_v = −4'], ans: 0, exp: 'I_D = 1×(5−2)² = 9 mA; R_D = (20−10)/9 mA ≈ 1.11 kΩ; g_m = 2√(1×9) = 6 mS ⇒ A_v ≈ −g_m R_D = −6.67 (Trang 33–35 - L5).' },
        { type: 'exercise', q: '[BT Chủ đề 1 - Câu 25] Mạch NMOS đóng cắt LED từ nguồn +5 V: LED có V_F = 1.6 V, yêu cầu I_D = 12 mA và V_DS = 0.15 V (vùng Ohmic). Điện trở nối tiếp hạn dòng R_D cần thiết kế bằng:', options: ['270.8 Ω (chọn chuẩn 270 Ω)', '416.7 Ω', '283.3 Ω', '133.3 Ω'], ans: 0, exp: 'R_D = (V_DD − V_F − V_DS) / I_D = (5 − 1.6 − 0.15) / 0.012 = 3.25 / 0.012 ≈ 270.8 Ω (Baitap_CD1 Câu 25).' },
        { type: 'exercise', q: 'Một MOSFET công suất có R_DS(on) = 0.04 Ω dẫn dòng tải liên tục I_D = 15 A. Công suất tổn hao dẫn P_cond trên MOSFET bằng:', options: ['9.0 W', '0.6 W', '6.0 W', '36.0 W'], ans: 0, exp: 'P_cond = I_D² · R_DS(on) = 15² × 0.04 = 225 × 0.04 = 9.0 W (Trang 45 - L5).' },
        { type: 'exercise', q: '[Ví dụ Slide Trang 26–27 - L5] Mạch khuếch đại CS dùng Depletion NMOS (I_DSS = 10 mA, V_GS(off) = −4 V, V_GS = 0 V, R_D = 1 kΩ, V_DD = 20 V). Giá trị I_D, V_D và độ lợi áp A_v là:', options: ['I_D = 10 mA ; V_D = 10 V ; A_v = −5', 'I_D = 5 mA ; V_D = 15 V ; A_v = −2.5', 'I_D = 10 mA ; V_D = 10 V ; A_v = −10', 'I_D = 0 mA ; V_D = 20 V ; A_v = 0'], ans: 0, exp: 'Tại V_GS = 0 V: I_D = I_DSS = 10 mA; V_D = 20 − 10×1 = 10 V; g_m = g_m0 = |2×10/(−4)| = 5 mS ⇒ A_v = −g_m R_D = −5 (Trang 26–27 - L5).' }
      ]
    },

    // ==================== BÀI 6 ====================
    {
      id: 'ch1-b6',
      chapter: 1,
      chapterTitle: 'Chương 1: Linh kiện & Mạch điện tử',
      code: 'Bài 6',
      title: 'IGBT, UJT & Họ Thyristor (SCR, SCS, DIAC, TRIAC)',
      sourceFile: 'Lecture 6 - Electronic Devices and Circuits.pdf (L6)',
      duration: '35 phút',
      summary: 'Cấu trúc lai & tổn hao IGBT (Current Tail), so sánh MOSFET vs IGBT, dao động tích thoát UJT & PUT, nguyên lý tự chốt SCR / Diode 4 lớp / SCS, DIAC & mạch Dimmer TRIAC có Snubber RC.',
      sections: [
        {
          heading: '1. IGBT — Cấu trúc lai MOSFET–BJT, So sánh Khóa công suất & Tính Tổn hao',
          ref: 'Trang 3–12 - L6 & Baitap_CD1 (P2 Câu 9, 10, 12)',
          html: `
            <div class="diagram-slot" data-svg="igbtStructureWave"></div>
            <p><strong>IGBT (Insulated-Gate Bipolar Transistor)</strong> kết hợp 2 ưu điểm đắt giá: <strong>cổng điều khiển bằng điện áp V<sub>GE</sub></strong> trở kháng siêu cao của MOSFET (mạch lái nhẹ) và <strong>tầng dẫn dòng chịu áp cao, sụt áp bão hòa thấp</strong> của BJT PNP.</p>
            <table class="data-table">
              <thead><tr><th>Tiêu chí so sánh</th><th>Power BJT</th><th>Power MOSFET</th><th>IGBT (Xương sống Biến tần VFD)</th></tr></thead>
              <tbody>
                <tr><td>Đại lượng điều khiển</td><td>Dòng điện I<sub>B</sub> (công suất lái lớn)</td><td>Điện áp V<sub>GS</sub> (công suất lái nhỏ)</td><td>Điện áp V<sub>GE</sub> (+15 V bật / −5÷0 V tắt)</td></tr>
                <tr><td>Tần số chuyển mạch tối ưu</td><td>Thấp (&lt; 10 kHz)</td><td><strong>Rất cao (50 kHz – vài MHz)</strong></td><td>Trung bình (<strong>4 – 25 kHz</strong>, giới hạn bởi đuôi dòng)</td></tr>
                <tr><td>Dải áp / công suất thế mạnh</td><td>Trung bình</td><td>Áp thấp–trung bình (&lt; 600 V)</td><td><strong>Áp cao (600 – 3300 V), dòng rất lớn (kW–MW)</strong></td></tr>
                <tr><td>Đặc trưng tổn hao dẫn</td><td>V<sub>CE(sat)</sub> · I<sub>C</sub></td><td>I<sub>D</sub><sup>2</sup> · R<sub>DS(on)</sub> (tăng mạnh ở áp cao)</td><td><strong>V<sub>CE(sat)</sub> · I<sub>C</sub></strong> (~1.5–2.5 V, thấp ở dòng lớn!)</td></tr>
              </tbody>
            </table>
            <div class="formula-visual">
              <div class="fv-head">
                <span class="fv-title">Công thức Tổn hao Dẫn, Tổn hao Đóng cắt &amp; Nhiệt độ tiếp giáp IGBT</span>
                <span class="fv-badge">Trọng tâm BT Chủ đề 1 (Phần 2)</span>
              </div>
              <div class="fv-eq">
                <div class="math-expr">P<sub>cond</sub> ≈ V<sub>CE(sat)</sub> · I<sub>C</sub> · D &nbsp;&nbsp;|&nbsp;&nbsp; P<sub>sw</sub> = f<sub>s</sub> · (J<sub>on</sub> + J<sub>off</sub>) &nbsp;&nbsp;|&nbsp;&nbsp; P<sub>total</sub> = P<sub>cond</sub> + P<sub>sw</sub></div>
              </div>
              <div class="fv-vars">
                <span class="var-chip"><strong>D:</strong> hệ số chu kỳ Duty Cycle (0÷1)</span>
                <span class="var-chip"><strong>f<sub>s</sub>:</strong> tần số PWM [Hz]</span>
                <span class="var-chip"><strong>J<sub>on</sub>, J<sub>off</sub>:</strong> năng lượng mỗi lần bật/tắt [J hoặc mJ]</span>
                <span class="var-chip"><strong>Current Tail:</strong> đuôi dòng lúc ngắt làm tăng J<sub>off</sub></span>
              </div>
              <div class="fv-tip">💡 <strong>Bài học thiết kế Biến tần:</strong> Tăng f<sub>s</sub> từ 10 kHz → 20 kHz giúp giảm tiếng rít động cơ nhưng làm <strong>P<sub>sw</sub> tăng gấp đôi</strong>, bắt buộc tăng diện tích tản nhiệt (Heatsink)!</div>
            </div>`
        },
        {
          heading: '2. Mạch Tạo xung kích UJT & PUT lập trình (Dao động tích thoát)',
          ref: 'Trang 13–22 - L6 & Baitap_CD1 (P2 Câu 7, 15, 16)',
          html: `
            <div class="diagram-slot" data-svg="ujtPutOscillator"></div>
            <p><strong>UJT (Unijunction Transistor)</strong> và <strong>PUT (Programmable Unijunction Transistor — 2N6027)</strong> có vùng <strong>điện trở âm</strong> trên đặc tuyến, chuyên dùng nạp tụ R<sub>E</sub>C<sub>E</sub> rồi phóng xung dòng sắc nét để kích mở SCR đúng thời điểm.</p>
            <div class="formula-visual">
              <div class="fv-head">
                <span class="fv-title">Điện áp kích đỉnh &amp; Tần số dao động UJT / PUT</span>
                <span class="fv-badge">Mạch phát xung răng cưa kích Thyristor</span>
              </div>
              <div class="fv-eq">
                <div class="math-expr">UJT: V<sub>P</sub> = V<sub>D</sub> + η·V<sub>BB</sub> &nbsp;|&nbsp; f = ${M.frac('1', `R<sub>E</sub>C<sub>E</sub> · ln(${M.frac('1', '1 − η')})`)} &nbsp;&nbsp;•&nbsp;&nbsp; PUT: V<sub>G</sub> = V<sub>+</sub>${M.frac('R<sub>2</sub>', 'R<sub>1</sub>+R<sub>2</sub>')} ; V<sub>A</sub> = V<sub>G</sub> + 0.7 V</div>
              </div>
              <div class="fv-vars">
                <span class="var-chip"><strong>η = R<sub>B1</sub>/(R<sub>B1</sub>+R<sub>B2</sub>):</strong> hệ số nội phân áp (0.5÷0.85, rất ổn định theo nhiệt độ)</span>
                <span class="var-chip"><strong>PUT ưu việt hơn UJT:</strong> tự lập trình ngưỡng kích V<sub>G</sub> bằng 2 điện trở ngoài R<sub>1</sub>, R<sub>2</sub>!</span>
              </div>
            </div>`
        },
        {
          heading: '3. Họ Thyristor (SCR, SCS, DIAC, TRIAC), Điều khiển pha & Cách ly quang SSR',
          ref: 'Trang 23–39 - L6 & Baitap_CD1 (P2 Câu 2–17, 20)',
          html: `
            <div class="diagram-slot" data-svg="scrPhaseOptoTriac"></div>
            <div class="diagram-slot" data-svg="triacDimmerDiagram"></div>
            <table class="data-table">
              <thead><tr><th>Linh kiện</th><th>Cấu tạo &amp; Nguyên lý phân cực / kích mở</th><th>Cách ngắt (Turn-OFF) &amp; Công thức</th></tr></thead>
              <tbody>
                <tr><td><strong>SCR (Thyristor 1 chiều)</strong></td><td>4 lớp P–N–P–N, 3 cực (A, K, G). Khi V<sub>AK</sub> &gt; 0, chỉ cần 1 xung dương vào G là <strong>tự chốt dẫn</strong> (kể cả khi bỏ xung G!).</td><td>Chỉ ngắt khi giảm I<sub>A</sub> &lt; I<sub>H</sub> (hoặc AC đảo bán kỳ): V<sub>A(tắt)</sub> = V<sub>AK</sub> + I<sub>H</sub>R. Bảo vệ di/dt: <strong>L<sub>min</sub> = V<sub>s</sub> / (di/dt)<sub>max</sub></strong>.</td></tr>
                <tr><td><strong>SCS (4 cực)</strong></td><td>Giống SCR nhưng có thêm cổng thứ 2 (G<sub>1</sub>, G<sub>2</sub>).</td><td>Cho phép <strong>chủ động ngắt nhanh (1–10 µs)</strong> bằng xung cổng (chỉ dùng công suất nhỏ).</td></tr>
                <tr><td><strong>DIAC (2 cực)</strong></td><td>Không có cực Gate, đặc tuyến đánh thủng đối xứng 2 chiều AC tại ±V<sub>BO</sub> (~32 V).</td><td>Tạo xung kích sắc nét, đối xứng cả 2 bán kỳ cho TRIAC (τ = RC, v<sub>C</sub>(t) = V<sub>m</sub>(1−e<sup>−t/τ</sup>)).</td></tr>
                <tr><td><strong>TRIAC (NTE5600)</strong></td><td>Tương đương 2 SCR mắc song song ngược (MT<sub>1</sub>, MT<sub>2</sub>, G), dẫn cả 2 chiều AC.</td><td>Tự tắt mỗi khi dòng AC qua 0 (I &lt; I<sub>H</sub>). Với tải cảm <strong>bắt buộc dùng Snubber R<sub>2</sub>–C<sub>2</sub></strong> chống dv/dt kích mở sai!</td></tr>
              </tbody>
            </table>
            <div class="app-strip">
              <div class="app-strip-title">⚙ Ứng dụng thực tế của IGBT &amp; Họ Thyristor</div>
              <div class="app-list">
                <div class="app-item"><strong>IGBT (600–1200 V)</strong>Tầng nghịch lưu SPWM trong Biến tần VFD 3 pha, máy hàn Inverter, bếp từ công nghiệp, bộ truyền động xe điện EV.</div>
                <div class="app-item"><strong>SCR &amp; Bộ khởi động mềm (Soft-Starter)</strong>Cắt góc pha α tăng dần điện áp khởi động động cơ 3 pha; mạch bảo vệ quá áp Crowbar; chỉnh lưu nạp ắc-quy công nghiệp.</div>
                <div class="app-item"><strong>TRIAC + DIAC / Opto-Triac (MOC3021, MOC3041)</strong>Chiết áp Dimmer đèn, điều tốc quạt/máy khoan cầm tay, Rơ-le bán dẫn SSR (Zero-Crossing) điều khiển lò sấy nhiệt không gây tia lửa!</div>
              </div>
            </div>`
        }
      ],
      quiz: [
        // 10 Lý thuyết
        { type: 'theory', q: 'Hiện tượng "Current Tail" (đuôi dòng) trên IGBT xảy ra lúc nào và gây ra hệ quả gì?', options: ['Lúc bật (Turn-ON), làm giảm dòng đỉnh', 'Lúc ngắt (Turn-OFF) do hạt tải thiểu số tích trữ, làm tăng tổn hao E_off và giới hạn tần số chuyển mạch', 'Lúc quá tải cực Gate', 'Chỉ xảy ra ở MOSFET'], ans: 1, exp: 'Hạt tải thiểu số trong tầng PNP của IGBT cần thời gian tái hợp gây đuôi dòng khi tắt (Trang 3–5 - L6).' },
        { type: 'theory', q: 'Nguyên tắc lựa chọn giữa Power MOSFET và IGBT trong hệ truyền động điện là:', options: ['MOSFET tối ưu cho áp thấp/trung bình & tần số cao; IGBT tối ưu cho áp cao (600–1200 V+), dòng lớn & tần số trung bình', 'IGBT luôn đóng cắt nhanh hơn MOSFET', 'MOSFET chỉ dùng từ 1200 V trở lên', 'IGBT cần dòng cổng liên tục hàng chục Ampe'], ans: 0, exp: 'MOSFET nhanh nhưng R_DS(on) tăng mạnh ở áp cao; IGBT sụt áp thấp ở 600–1200 V+ (Trang 4–5 - L6).' },
        { type: 'theory', svg: { fn: 'triacDimmerDiagram' }, q: '[BT CĐ1 - P2 Câu 11b] Quan sát mạch Dimmer động cơ AC dùng TRIAC + DIAC trên. Khi TĂNG giá trị biến trở R_1 thì thời gian nạp tụ C_1 và tốc độ động cơ thay đổi thế nào?', options: ['Tụ C_1 nạp chậm hơn → góc kích α lớn hơn → điện áp hiệu dụng giảm → động cơ quay CHẬM hơn', 'Tụ C_1 nạp nhanh hơn → động cơ quay nhanh hơn', 'Động cơ đảo chiều quay', 'Tốc độ không thay đổi'], ans: 0, exp: 'Tăng R_1 làm tăng τ = R_1 C_1 → trễ thời điểm tụ đạt V_BO của DIAC → góc dẫn nhỏ lại → giảm tốc (Trang 38–39 - L6).' },
        { type: 'theory', svg: { fn: 'triacDimmerDiagram' }, q: '[BT CĐ1 - P2 Câu 11c] Trong mạch Dimmer AC trên, vai trò của nhánh R_2 – C_2 mắc song song với tải động cơ/TRIAC là gì?', options: ['Tạo nguồn DC cho DIAC', 'Mạch Snubber RC dập xung quá áp và giới hạn dv/dt do tải cảm, tránh kích mở sai TRIAC', 'Tăng tần số nguồn lên 100 Hz', 'Đo tốc độ động cơ'], ans: 1, exp: 'Nhánh R_2–C_2 là Snubber RC bảo vệ TRIAC trước dv/dt cao của tải cảm (Trang 39 - L6).' },
        { type: 'theory', q: 'Sau khi SCR đã mở bằng một xung dương ở cực Gate (G) và ta ngắt xung Gate đó, trạng thái của SCR là:', options: ['Lập tức ngắt ngay', 'Vẫn duy trì trạng thái dẫn (tự chốt) đến khi dòng Anode giảm dưới dòng duy trì I_H hoặc đảo cực A–K', 'Chuyển sang khuếch đại tuyến tính', 'Chuyển thành tụ điện'], ans: 1, exp: 'SCR là khóa điều khiển bán phần có cơ chế hồi tiếp dương tự chốt (Trang 23–25 - L6).' },
        { type: 'theory', q: '[BT CĐ1 - P2 Câu 7c] Vì sao nhà sản xuất thường đặc trưng linh kiện UJT bằng hệ số η thay vì công bố riêng từng điện trở R_B1 và R_B2?', options: ['Vì R_B1 và R_B2 biến thiên mạnh theo nhiệt độ/sản xuất nhưng tỉ số η = R_B1/(R_B1+R_B2) rất ổn định và quyết định trực tiếp ngưỡng kích V_P', 'Vì R_B1 luôn bằng 0 Ω', 'Vì UJT không có điện trở nội', 'Vì η luôn bằng 1'], ans: 0, exp: 'η ổn định hơn nhiều so với trị tuyệt đối của R_B1, R_B2 (Trang 14 - L6).' },
        { type: 'theory', q: 'Khác biệt quan trọng nhất giữa SCS (Silicon-Controlled Switch — 4 cực) và SCR (3 cực) là gì?', options: ['SCS có thêm cực cổng thứ 2 cho phép vừa kích mở vừa cưỡng bức NGẮT bằng xung cổng (tắt nhanh 1–10 µs), nhưng công suất nhỏ hơn SCR', 'SCS chịu dòng hàng chục nghìn Ampe', 'SCS không có cực Anode', 'SCS chỉ chạy bằng điện xoay chiều'], ans: 0, exp: 'SCS có 2 cực Gate (G1, G2) giúp chủ động bật/tắt bằng xung điều khiển ở công suất nhỏ (Trang 30–31 - L6).' },
        { type: 'theory', q: 'Vai trò của linh kiện DIAC trong mạch điều khiển pha dùng TRIAC là:', options: ['Chỉnh lưu AC thành DC', 'Tạo xung kích sắc nét và đối xứng ở cả hai bán kỳ dương và âm của sóng AC', 'Giảm dòng tải xuống 1 mA', 'Thay thế tụ điện C_1'], ans: 1, exp: 'DIAC có đặc tuyến đánh thủng đối xứng 2 chiều giúp kích TRIAC đều ở hai nửa chu kỳ (Trang 32–33 - L6).' },
        { type: 'theory', q: 'Mạch bảo vệ giới hạn tốc độ tăng dòng (di/dt) khi SCR mới bật sử dụng phần tử nào mắc nối tiếp với SCR?', options: ['Tụ điện nối tiếp', 'Cuộn cảm nối tiếp L_min', 'Diode Zener song song', 'Biến trở công suất nhỏ'], ans: 1, exp: 'Cuộn cảm nối tiếp L chống biến thiên đột ngột dòng điện theo v = L(di/dt) ⇒ L_min = V_s / (di/dt)_max (Baitap_CD1 P2 Câu 20).' },
        { type: 'theory', q: 'Nếu tăng tần số đóng cắt PWM của IGBT trong biến tần từ 10 kHz lên 20 kHz để giảm tiếng ồn động cơ, kỹ sư cần đặc biệt lưu ý điều gì?', options: ['Tổn hao đóng cắt P_sw tăng gấp đôi nên phải tính toán nâng cấp hệ thống tản nhiệt (heatsink/quạt) để không vượt T_J(max)', 'Tổng tổn hao giảm đi một nửa', 'Tổn hao dẫn P_cond tăng gấp 4 lần', 'Không cần tản nhiệt nữa'], ans: 0, exp: 'P_sw = f_s(J_on + J_off) tỉ lệ thuận với f_s (Baitap_CD1 P2 Câu 9c).' },
        // 10 Bài tập (có hình SVG!)
        { type: 'exercise', svg: { fn: 'igbtStructureWave' }, q: '[BT CĐ1 - P2 Câu 9] Một IGBT có I_C = 30 A, V_CE(sat) = 1.8 V, D = 0.5, f_s = 10 kHz, J_on = 2 mJ, J_off = 3 mJ. Tổn hao P_cond, P_sw và P_total bằng:', options: ['P_cond = 27 W ; P_sw = 50 W ; P_total = 77 W', 'P_cond = 54 W ; P_sw = 50 W ; P_total = 104 W', 'P_cond = 27 W ; P_sw = 75 W ; P_total = 102 W', 'P_cond = 18 W ; P_sw = 30 W ; P_total = 48 W'], ans: 0, exp: 'P_cond = 1.8×30×0.5 = 27 W; P_sw = 10,000×(2+3)×10^-3 = 50 W ⇒ P_total = 77 W (Baitap_CD1 P2 Câu 9 & Trang 7 - L6).' },
        { type: 'exercise', q: '[BT CĐ1 - P2 Câu 12] Cũng với IGBT trên (I_C = 30 A, V_CE(sat) = 1.8 V, D = 0.5, J_on = 2 mJ, J_off = 3 mJ) nhưng tăng tần số lên f_s = 15 kHz. Tổng tổn hao P_total bằng:', options: ['102 W', '77 W', '127 W', '90 W'], ans: 0, exp: 'P_cond = 27 W; P_sw = 15,000 × 5×10^-3 = 75 W ⇒ P_total = 27 + 75 = 102 W (Baitap_CD1 P2 Câu 12).' },
        { type: 'exercise', q: '[BT CĐ1 - P2 Câu 2] Một SCR đang dẫn có sụt áp V_AK = 1 V, dòng duy trì I_H = 2 mA mắc nối tiếp điện trở R = 50 Ω với nguồn DC V_A. Cần giảm V_A xuống dưới giá trị nào để SCR tắt?', options: ['V_A < 1.1 V', 'V_A < 1.0 V', 'V_A < 2.0 V', 'V_A < 0.5 V'], ans: 0, exp: 'I_A = (V_A − V_AK)/R < I_H = 2 mA ⇒ V_A < 1 + 0.002 × 50 = 1.1 V (Baitap_CD1 P2 Câu 2).' },
        { type: 'exercise', svg: { fn: 'ujtPutOscillator', args: { vbb: '10 V', re: '100 kΩ', ce: '0.1 µF', dev: 'UJT' } }, q: '[BT CĐ1 - P2 Câu 15] Quan sát mạch dao động UJT trên (V_BB = 10 V, R_E = 100 kΩ, C_E = 0.1 µF, η = 0.63, V_F = 0.7 V). Điện áp đỉnh kích V_P và tần số dao động f xấp xỉ:', options: ['V_P = 7.0 V ; f ≈ 100.6 Hz', 'V_P = 6.3 V ; f ≈ 50 Hz', 'V_P = 7.0 V ; f ≈ 200 Hz', 'V_P = 3.7 V ; f ≈ 100 Hz'], ans: 0, exp: 'V_P = 0.7 + 0.63×10 = 7.0 V; f = 1 / [10^5 × 10^-7 × ln(1/0.37)] ≈ 100.6 Hz (Baitap_CD1 P2 Câu 15).' },
        { type: 'exercise', svg: { fn: 'ujtPutOscillator', args: { vbb: '10 V', re: '100 kΩ', ce: 'C_E\' = ?', dev: 'UJT' } }, q: '[BT CĐ1 - P2 Câu 15c] Trong mạch dao động UJT trên (C_E = 0.1 µF), muốn tăng tần số dao động lên GẤP ĐÔI (f\' = 2f) mà giữ nguyên R_E và η, cần đổi tụ C_E\' thành:', options: ['0.05 µF (50 nF)', '0.20 µF', '0.40 µF', '0.01 µF'], ans: 0, exp: 'Vì f tỉ lệ nghịch với C_E nên để tăng f lên 2 lần cần giảm C_E xuống một nửa: C_E\' = 0.1/2 = 0.05 µF (Baitap_CD1 P2 Câu 15c).' },
        { type: 'exercise', svg: { fn: 'ujtPutOscillator', args: { vbb: '20 V', re: 'R₄=1 MΩ', ce: 'C₁=1 µF', dev: 'PUT 2N6027' } }, q: '[BT CĐ1 - P2 Câu 16] Mạch dao động PUT 2N6027 nguồn V+ = 20 V, cầu phân áp R_1 = 22 kΩ (trên), R_2 = 33 kΩ (dưới). Điện áp Gate V_G và điện áp kích Anode V_A = V_G + 0.7 V bằng:', options: ['V_G = 12.0 V ; V_A = 12.7 V', 'V_G = 8.0 V ; V_A = 8.7 V', 'V_G = 10.0 V ; V_A = 10.7 V', 'V_G = 15.0 V ; V_A = 15.7 V'], ans: 0, exp: 'V_G = 20 × 33/(22+33) = 12.0 V ⇒ V_A = 12.0 + 0.7 = 12.7 V (Baitap_CD1 P2 Câu 16).' },
        { type: 'exercise', q: '[BT CĐ1 - P2 Câu 13] Mạch Dimmer dùng TRIAC NTE5600 (I_T(RMS),max = 4.0 A, I_H = 30 mA) cấp nguồn 120 V_rms cho tải có Z_L = 40 Ω. Dòng hiệu dụng tải I_L,rms là bao nhiêu và khi dòng tức thời cuối bán kỳ giảm còn 20 mA thì TRIAC ra sao?', options: ['I_L,rms = 3.0 A (an toàn < 4 A) ; TRIAC TẮT vì 20 mA < I_H (30 mA)', 'I_L,rms = 3.0 A ; TRIAC vẫn dẫn', 'I_L,rms = 4.8 A (quá dòng)', 'I_L,rms = 0.3 A ; TRIAC tắt'], ans: 0, exp: 'I_L,rms = 120/40 = 3.0 A ≤ 4.0 A (an toàn); vì 20 mA < I_H = 30 mA nên TRIAC ngắt dẫn (Baitap_CD1 P2 Câu 13).' },
        { type: 'exercise', q: '[BT CĐ1 - P2 Câu 17] Diode 4 lớp (V_BO = 50 V, I_H = 10 mA, V_T = 1.5 V) nối tiếp tải R_L = 500 Ω. Khi V_in = 55 V thì dòng I_L bằng bao nhiêu và sau đó phải giảm V_in xuống dưới bao nhiêu thì diode tắt?', options: ['I_L = 107 mA ; tắt khi V_in < 6.5 V', 'I_L = 110 mA ; tắt khi V_in < 50 V', 'I_L = 0 mA ; tắt khi V_in < 1.5 V', 'I_L = 50 mA ; tắt khi V_in < 5.0 V'], ans: 0, exp: 'I_L = (55 − 1.5)/500 = 107 mA; tắt khi V_in < V_T + I_H·R_L = 1.5 + 0.01×500 = 6.5 V (Baitap_CD1 P2 Câu 17).' },
        { type: 'exercise', q: '[BT CĐ1 - P2 Câu 14] Mạch tạo xung DIAC (V_BO = 32 V) dùng nhánh nạp R = 100 kΩ, C = 0.1 µF từ nguồn xấp xỉ V_m = 169.7 V. Hằng số thời gian τ và thời gian t để tụ đạt 32 V xấp xỉ:', options: ['τ = 10 ms ; t ≈ 2.09 ms', 'τ = 100 ms ; t ≈ 20.9 ms', 'τ = 1 ms ; t ≈ 0.5 ms', 'τ = 10 ms ; t ≈ 5.0 ms'], ans: 0, exp: 'τ = 10^5 × 10^-7 = 10 ms; 32 = 169.7(1 − e^(-t/τ)) ⇒ t = −10 ln(1 − 32/169.7) ≈ 2.09 ms (Baitap_CD1 P2 Câu 14).' },
        { type: 'exercise', q: '[BT CĐ1 - P2 Câu 20a] Một SCR có giới hạn (di/dt)_max = 50 A/µs làm việc với nguồn DC V_s = 200 V. Điện cảm nối tiếp tối thiểu L_min để giới hạn tốc độ tăng dòng là:', options: ['4 µH', '40 µH', '0.25 µH', '10 mH'], ans: 0, exp: 'L_min = V_s / (di/dt)_max = 200 / (50 A/µs) = 4 µH (Baitap_CD1 P2 Câu 20a).' }
      ]
    },

    // ==================== BÀI 7 ====================
    {
      id: 'ch1-b7',
      chapter: 1,
      chapterTitle: 'Chương 1: Linh kiện & Mạch điện tử',
      code: 'Bài 7',
      title: 'Mạch Công suất & Truyền động Điện tử',
      sourceFile: 'Lecture 7 - Electronic Devices and Circuits - Copy.pdf (L7)',
      duration: '40 phút',
      summary: 'Tổn hao khóa phi lý tưởng, dập xung MOV/RC/Flyback, PWM IC 555, Chỉnh lưu có điều khiển 1φ/3φ, Điều áp AC & Cycloconverter, Chopper Buck/Boost/Buck-Boost/Ćuk/Flyback, Nghịch lưu VSI/CSI/SPWM, Cầu H & Hãm động cơ DC.',
      sections: [
        {
          heading: '1. Tổn hao Khóa công suất, 3 Mạch dập xung quá áp & PWM IC 555',
          ref: 'Trang 3–25 - L7 & Baitap_CD1 (P2 Câu 1, 18–22)',
          html: `
            <div class="diagram-slot" data-svg="examFig1PWM555"></div>
            <div class="formula-visual">
              <div class="fv-head">
                <span class="fv-title">Tổn hao Khóa phi lý tưởng &amp; Thiết kế Xung PWM bằng IC 555</span>
                <span class="fv-badge">Trọng tâm BT Chủ đề 1 (P2 Câu 18–22)</span>
              </div>
              <div class="fv-eq">
                <div class="math-expr">J<sub>on</sub> = ${M.frac('1', '6')} VIt<sub>on</sub> + ${M.frac('1', '3')} V<sub>f</sub>It<sub>on</sub> &nbsp;&nbsp;|&nbsp;&nbsp; J<sub>off</sub> = ${M.frac('1', '6')} VIt<sub>off</sub> + ${M.frac('1', '3')} V<sub>f</sub>It<sub>off</sub> &nbsp;&nbsp;|&nbsp;&nbsp; P<sub>peak</sub> ≈ ${M.frac('V·I', '4')}</div>
                <div class="math-expr">IC 555: T<sub>H</sub> = 0.693(R<sub>A</sub>+R<sub>B</sub>)C &nbsp;|&nbsp; T<sub>L</sub> = 0.693 R<sub>B</sub>C &nbsp;|&nbsp; f ≈ ${M.frac('1.44', '(R<sub>A</sub>+2R<sub>B</sub>)C')} &nbsp;|&nbsp; D = ${M.frac('R<sub>A</sub>+R<sub>B</sub>', 'R<sub>A</sub>+2R<sub>B</sub>')}</div>
              </div>
              <div class="fv-vars">
                <span class="var-chip"><strong>P<sub>sw</sub> = f·(J<sub>on</sub> + J<sub>off</sub>)</strong></span>
                <span class="var-chip"><strong>P<sub>cond</sub> ≈ D·V<sub>f</sub>·I</strong></span>
                <span class="var-chip"><strong>Chỉnh D từ ~0–100% giữ f cố định:</strong> gắn 2 Diode tách nhánh nạp/xả!</span>
              </div>
            </div>
            <table class="data-table">
              <thead><tr><th>Mạch dập xung tải cảm</th><th>Dùng cho AC / DC</th><th>Thời gian nhả cuộn dây</th><th>Ưu / Nhược điểm chính</th></tr></thead>
              <tbody>
                <tr><td><strong>Flyback Diode</strong></td><td><strong>CHỈ dùng DC</strong> (AC gây ngắn mạch!)</td><td>Chậm nhất (50–200 ms)</td><td>Rẻ nhất, kẹp áp chặt ở ~0.7 V, không có tia lửa.</td></tr>
                <tr><td><strong>RC Snubber</strong></td><td>Dùng được cả AC &amp; DC</td><td>Nhanh (5–15 ms)</td><td>Hấp thụ dao động cao tần dv/dt rất tốt (bảo vệ Triac/Contactor).</td></tr>
                <tr><td><strong>Varistor (MOV) / TVS</strong></td><td>Dùng được cả AC &amp; DC</td><td>Rất nhanh (1–5 ms)</td><td>Cắt gai áp cực cao (sét lan truyền/đóng cắt), nhưng MOV bị lão hóa theo thời gian.</td></tr>
              </tbody>
            </table>`
        },
        {
          heading: '2. Chỉnh lưu có điều khiển, AC–AC, Chopper DC–DC & Nguồn xung SMPS',
          ref: 'Trang 26–68 - L7 & Baitap_CD1 (P2 Câu 23–29)',
          html: `
            <div class="diagram-slot" data-svg="buckBoostDiagram"></div>
            <p>Các bộ biến đổi <strong>DC–DC (Chopper)</strong> hoạt động theo nguyên lý cân bằng Volt-giây trên cuộn cảm L trong chế độ dòng liên tục (CCM), giúp nâng áp, hạ áp hoặc đảo cực với hiệu suất 85–97% (vượt xa ổn áp tuyến tính 78xx!).</p>
            <table class="data-table">
              <thead><tr><th>Bộ biến đổi công suất</th><th>Công thức điện áp ngõ ra chuẩn</th><th>Bản chất &amp; Ứng dụng thực tế</th></tr></thead>
              <tbody>
                <tr><td><strong>Chỉnh lưu có điều khiển (SCR)</strong></td><td>1φ toàn phần: ${M.frac('2V<sub>m</sub>', 'π')} cos α &nbsp;|&nbsp; 3φ toàn phần: ${M.frac('3' + M.sqrt('3'), 'π')} V<sub>m</sub> cos α</td><td>0°&lt;α&lt;90°: Chỉnh lưu; <strong>90°&lt;α&lt;180°: Nghịch lưu hãm tái sinh</strong>!</td></tr>
                <tr><td><strong>Điều áp AC vs. Cycloconverter</strong></td><td>Nguyên chu kỳ: V<sub>o,rms</sub> = V<sub>s</sub>${M.sqrt(M.frac('n', 'N'))}</td><td>AC Controller giữ nguyên tần số f; <strong>Cycloconverter đổi thẳng sang f<sub>o</sub> &lt; f<sub>i</sub></strong>.</td></tr>
                <tr><td><strong>Buck (Hạ áp) / Boost (Tăng áp)</strong></td><td>Buck: <strong>V<sub>o</sub> = D·V<sub>s</sub></strong> &nbsp;|&nbsp; Boost: <strong>V<sub>o</sub> = ${M.frac('V<sub>s</sub>', '1 − D')}</strong></td><td>Buck: nguồn 24 V→5 V, điều tốc DC; Boost: năng lượng mặt trời, hãm tái sinh.</td></tr>
                <tr><td><strong>Buck–Boost / Ćuk</strong></td><td>V<sub>o</sub> = −${M.frac('D·V<sub>s</sub>', '1 − D')} (đảo cực tính!)</td><td><strong>Ćuk vượt trội</strong> vì có 2 cuộn cảm → <em>cả dòng vào &amp; dòng ra đều liên tục</em>, cực ít nhiễu EMI.</td></tr>
                <tr><td><strong>Flyback cách ly (SMPS)</strong></td><td>${M.frac('V<sub>o</sub>', 'V<sub>s</sub>')} = (${M.frac('N<sub>s</sub>', 'N<sub>p</sub>')}) · ${M.frac('D', '1 − D')}</td><td>Sạc laptop/điện thoại, nguồn tổ ong 24 V công nghiệp (&lt; 150 W).</td></tr>
              </tbody>
            </table>
            <div class="worked-example">
              <div class="we-head">🧪 Ví dụ minh họa — Tính toán Bộ Buck, Boost &amp; Flyback (BT CĐ1 P2 Câu 27 &amp; 29)</div>
              <div class="we-problem">1) Với nguồn V<sub>s</sub> = 24 V: tính V<sub>o</sub> của bộ Buck khi D = 0.35 và tìm D của bộ Boost để đạt V<sub>o</sub> = 60 V. 2) Bộ Flyback CCM có N<sub>s</sub>/N<sub>p</sub> = 0.2, V<sub>s</sub> = 150 V, D = 0.4. Tính V<sub>o</sub>.</div>
              <ol class="we-steps">
                <li><strong>Bộ Buck:</strong> V<sub>o</sub> = D·V<sub>s</sub> = 0.35 × 24 = <strong>8.4 V</strong>.</li>
                <li><strong>Bộ Boost:</strong> 60 = 24 / (1 − D) ⇒ 1 − D = 0.4 ⇒ <strong>D = 0.60</strong> (60%).</li>
                <li><strong>Bộ Flyback:</strong> V<sub>o</sub> = 150 × 0.2 × [0.4 / (1 − 0.4)] = 30 × (2/3) = <strong>20 V</strong>.</li>
              </ol>
              <div class="we-ans">Kết quả: V<sub>o(Buck)</sub> = 8.4 V • D<sub>(Boost)</sub> = 0.60 • V<sub>o(Flyback)</sub> = 20 V</div>
            </div>`
        },
        {
          heading: '3. Nghịch lưu (VSI/CSI/SPWM), Cầu H 4 góc phần tư & 3 Chế độ Hãm Động cơ DC',
          ref: 'Trang 69–107 - L7 & Baitap_CD1 (P2 Câu 30–38)',
          html: `
            <div class="svg-pair-grid">
              <div class="diagram-slot" data-svg="hBridgeDiagram"></div>
              <div class="diagram-slot" data-svg="dcBrakingDiagram"></div>
            </div>
            <div class="formula-visual">
              <div class="fv-head">
                <span class="fv-title">Nghịch lưu SPWM, Tốc độ Động cơ DC &amp; Hãm Động năng / Tái sinh</span>
                <span class="fv-badge">Truyền động 4 góc phần tư</span>
              </div>
              <div class="fv-eq">
                <div class="math-expr">V<sub>o1,rms(vuông)</sub> = ${M.frac('2' + M.sqrt('2'), 'π')} V<sub>dc</sub> ≈ 0.90 V<sub>dc</sub> &nbsp;|&nbsp; V<sub>o1,peak(SPWM)</sub> = m<sub>a</sub>·V<sub>dc</sub></div>
                <div class="math-expr">ω<sub>m</sub> = ${M.frac('D·V<sub>dc</sub> − I<sub>a</sub>R<sub>a</sub>', 'K<sub>e</sub>Φ')} &nbsp;|&nbsp; Hãm động năng: I<sub>br,0</sub> = ${M.frac('E<sub>b</sub>', 'R<sub>a</sub> + R<sub>b</sub>')} &nbsp;|&nbsp; Tái sinh: V<sub>dc</sub> = ${M.frac('E<sub>b</sub> − I<sub>a</sub>R<sub>a</sub>', '1 − D')}</div>
              </div>
              <div class="fv-vars">
                <span class="var-chip"><strong>VSI:</strong> tụ DC-link lớn (cấm ngắn mạch nhánh cầu)</span>
                <span class="var-chip"><strong>CSI:</strong> cuộn cảm DC-link lớn (cấm hở tải)</span>
                <span class="var-chip"><strong>Cầu H:</strong> cấm trùng dẫn Shoot-through → chèn Dead-Time!</span>
              </div>
            </div>
            <div class="app-strip">
              <div class="app-strip-title">⚙ So sánh 3 chế độ Hãm Động cơ DC &amp; Lựa chọn IC Cầu H</div>
              <div class="app-list">
                <div class="app-item"><strong>Hãm tái sinh (Regenerative)</strong>Hiệu quả năng lượng nhất — trả điện năng về pin/DC Bus (xe điện EV, cầu trục hạ tải).</div>
                <div class="app-item"><strong>Hãm động năng vs. Hãm ngược</strong>Hãm động năng xả trên R<sub>b</sub> (êm, an toàn); Hãm ngược (Plugging) dừng gấp nhất nhưng <strong>tỏa nhiệt &amp; dòng lớn nhất</strong>!</div>
                <div class="app-item"><strong>IC Cầu H: L298N vs. TB6612 / DRV8871</strong>L298N dùng BJT sụt áp 2–4 V rất nóng; TB6612FNG / DRV8833 / DRV8871 dùng MOSFET mát và hiệu suất cao hơn hẳn!</div>
              </div>
            </div>`
        }
      ],
      quiz: [
        // 10 Lý thuyết
        { type: 'theory', q: '[BT CĐ1 - P2 Câu 24] Điểm khác biệt cốt lõi giữa Cycloconverter và Bộ điều chỉnh điện áp AC (AC Voltage Controller) là gì?', options: ['AC Voltage Controller giữ nguyên tần số ngõ ra bằng tần số lưới, còn Cycloconverter biến đổi trực tiếp sang tần số ngõ ra khác (thường f_o < f_i)', 'Cycloconverter chỉ chạy nguồn DC', 'AC Voltage Controller nâng tần số lên 500 Hz', 'Cả hai hoàn toàn giống nhau'], ans: 0, exp: 'Cycloconverter đổi trực tiếp tần số AC không qua khâu DC trung gian (Trang 36–45 - L7).' },
        { type: 'theory', q: '[BT CĐ1 - P2 Câu 26] Ưu điểm nổi bật của bộ biến đổi DC–DC cấu hình Ćuk so với cấu hình Buck–Boost là gì?', options: ['Không đảo cực tính điện áp ngõ ra', 'Cả dòng điện ngõ vào và ngõ ra đều liên tục nhờ 2 cuộn cảm, giảm mạnh độ gợn và nhiễu EMI', 'Không cần tụ điện nào', 'Chỉ có thể hạ áp'], ans: 1, exp: 'Cấu hình Ćuk duy trì dòng liên tục ở cả đầu vào lẫn đầu ra (Trang 64–65 - L7).' },
        { type: 'theory', svg: { fn: 'hBridgeDiagram' }, q: '[BT CĐ1 - P2 Câu 31c] Trong mạch Cầu H điều khiển động cơ DC trên, trạng thái "Shoot-through" là gì và vì sao bị cấm tuyệt đối?', options: ['Cả 4 van tắt để thả trôi động cơ', 'Hai van trên và dưới cùng một nhánh cầu dẫn đồng thời, gây ngắn mạch trực tiếp nguồn +V_dc xuống GND phá hủy van', 'Hai van chéo nhau dẫn để quay thuận', 'Hai van dưới dẫn để phanh ngắn mạch'], ans: 1, exp: 'Trùng dẫn gây dòng ngắn mạch cực lớn → bắt buộc chèn Dead Time (Trang 95–96 - L7).' },
        { type: 'theory', q: '[BT CĐ1 - P2 Câu 21c] Trong mạch PWM dùng IC 555 Astable cơ bản, để điều chỉnh D từ ~0% đến 100% mà tần số gần như không đổi cần thêm linh kiện nào?', options: ['Hai Diode lái dòng tách riêng nhánh nạp và nhánh xả tụ qua chiết áp', 'Tháo bỏ tụ điện C', 'Mắc thêm cuộn cảm nối tiếp chân 3', 'Dùng biến trở 1 Ω'], ans: 0, exp: '2 Diode lái dòng giữ tổng (R_nạp + R_xả) không đổi nên chu kỳ T cố định (Trang 23–25 - L7).' },
        { type: 'theory', q: '[BT CĐ1 - P2 Câu 19] So sánh 3 phương pháp dập xung tải cảm (MOV, RC Snubber, Flyback Diode): phương pháp nào KHÔNG dùng được cho mạch AC và phương pháp nào làm chậm thời gian nhả cuộn dây nhiều nhất (50–200 ms)?', options: ['Cả hai đều là Flyback Diode', 'MOV không dùng cho AC; RC Snubber nhả chậm nhất', 'RC Snubber không dùng cho AC', 'Flyback dùng tốt cho cả AC và DC'], ans: 0, exp: 'Flyback Diode chỉ dùng cho DC (nếu cấp AC sẽ ngắn mạch nửa chu kỳ) và gây trễ nhả lớn nhất 50–200 ms (Trang 15–17 - L7).' },
        { type: 'theory', q: '[BT CĐ1 - P2 Câu 28] Bốn họ cấu hình bộ nguồn xung cách ly (Isolated SMPS) phổ biến dùng biến áp xung tần số cao là:', options: ['Flyback, Forward, Push-Pull và Half/Full-Bridge', 'Buck, Boost, Buck–Boost và Ćuk', '7805, 7812, 7905 và LM317', 'Chỉnh lưu nửa sóng, cầu, điểm giữa và Zener'], ans: 0, exp: '4 họ SMPS cách ly kinh điển dùng biến áp xung vừa cách ly an toàn vừa biến đổi tỉ số áp (Trang 66–67 - L7).' },
        { type: 'theory', q: 'Sự khác biệt cốt lõi giữa Nghịch lưu nguồn áp (VSI) và Nghịch lưu nguồn dòng (CSI) là:', options: ['VSI dùng tụ DC-link lớn (cấm ngắn mạch nhánh cầu); CSI dùng cuộn cảm DC-link lớn (cấm hở mạch dòng tải)', 'VSI cấm hở mạch; CSI cấm ngắn mạch', 'VSI chỉ chạy 1 pha', 'CSI không cần khóa bán dẫn'], ans: 0, exp: 'Tính đối ngẫu VSI (nguồn áp cứng — tụ) vs CSI (nguồn dòng cứng — cuộn cảm) (Trang 69–70 - L7).' },
        { type: 'theory', q: 'Mạch chỉnh lưu cầu 1 pha điều khiển toàn phần (4 SCR) chuyển sang chế độ nghịch lưu (trả năng lượng về lưới) khi góc kích α nằm trong khoảng:', options: ['0° < α < 90°', '90° < α < 180° (làm cos α < 0 ⇒ V_DC âm)', 'α = 0°', 'Không bao giờ nghịch lưu được'], ans: 1, exp: 'V_DC = (2V_m/π)cosα đảo dấu âm khi α > 90° (Trang 29 - L7).' },
        { type: 'theory', q: 'Trong các IC Cầu H điều khiển động cơ DC phổ biến, cặp IC nào dùng công nghệ MOSFET (sụt áp nhỏ, hiệu suất cao hơn hẳn L298N dùng BJT)?', options: ['TB6612FNG và DRV8833 / DRV8871', 'L293D và L298N', 'LM741 và LM358', 'NE555 và ULN2003A'], ans: 0, exp: 'L298N/L293D dùng BJT sụt áp 2–4 V rất nóng; TB6612FNG/DRV8833/DRV8871 dùng MOSFET hiệu suất cao (Trang 97 - L7).' },
        { type: 'theory', q: '[BT CĐ1 - P2 Câu 35] Trong 3 phương pháp hãm động cơ DC (hãm ngược, hãm động năng, hãm tái sinh), phương pháp nào thu hồi năng lượng về nguồn và phương pháp nào tỏa nhiệt lớn nhất?', options: ['Thu hồi: Hãm tái sinh; Tỏa nhiệt lớn nhất: Hãm ngược (Plugging)', 'Thu hồi: Hãm động năng; Nhiệt lớn nhất: Hãm tái sinh', 'Cả ba đều thu hồi năng lượng', 'Hãm ngược không tỏa nhiệt'], ans: 0, exp: 'Hãm tái sinh nạp năng lượng về nguồn; hãm ngược đảo cực áp cộng E_b gây dòng và tổn hao nhiệt lớn nhất (Trang 92–94 - L7).' },
        // 10 Bài tập (có hình SVG từ Baitap_CD1 P2!)
        { type: 'exercise', svg: { fn: 'buckBoostDiagram' }, q: '[BT CĐ1 - P2 Câu 27] Cho nguồn DC V_s = 24 V. Điện áp ra bộ Buck (D = 0.35) và hệ số chu kỳ D cần đặt của bộ Boost để tạo V_o = 60 V lần lượt là:', options: ['V_o(Buck) = 8.4 V ; D(Boost) = 0.60', 'V_o(Buck) = 15.6 V ; D(Boost) = 0.40', 'V_o(Buck) = 8.4 V ; D(Boost) = 0.40', 'V_o(Buck) = 12.0 V ; D(Boost) = 0.75'], ans: 0, exp: 'Buck: V_o = 0.35×24 = 8.4 V. Boost: 60 = 24/(1−D) ⇒ D = 0.60 (Baitap_CD1 P2 Câu 27).' },
        { type: 'exercise', q: '[BT CĐ1 - P2 Câu 29] Bộ biến đổi Flyback cách ly (CCM) có tỉ số vòng dây N_s/N_p = 0.2, V_s = 150 V và D = 0.4. Điện áp ngõ ra V_o bằng:', options: ['20 V', '12 V', '30 V', '45 V'], ans: 0, exp: 'V_o = V_s · (N_s/N_p) · [D/(1−D)] = 150 × 0.2 × (0.4/0.6) = 20 V (Baitap_CD1 P2 Câu 29).' },
        { type: 'exercise', q: '[BT CĐ1 - P2 Câu 22] Thiết kế mạch PWM IC 555 Astable có f = 10 kHz, D = 0.75 và tụ C = 10 nF. Chu kỳ T, thời gian mức cao T_H và điện trở R_B xấp xỉ:', options: ['T = 100 µs ; T_H = 75 µs ; R_B ≈ 3.61 kΩ (R_A ≈ 7.22 kΩ)', 'T = 10 µs ; T_H = 7.5 µs ; R_B = 10 kΩ', 'T = 100 µs ; T_H = 25 µs ; R_B = 10.8 kΩ', 'T = 1 ms ; T_H = 750 µs ; R_B = 36 kΩ'], ans: 0, exp: 'T = 1/10k = 100 µs; T_H = 75 µs; T_L = 25 µs = 0.693 R_B C ⇒ R_B = 25 µs/(0.693×10 nF) ≈ 3.61 kΩ; R_A = (75−25)/(0.693×10) ≈ 7.22 kΩ (Baitap_CD1 P2 Câu 22).' },
        { type: 'exercise', q: '[BT CĐ1 - P2 Câu 23] Nguồn AC 220 V_rms (V_m ≈ 311.13 V). Điện áp V_DC ngõ ra bộ chỉnh lưu cầu 1 pha toàn phần (α = 45°) và cầu 3 pha toàn phần (α = 30°) lần lượt xấp xỉ:', options: ['140.06 V (1 pha) và 445.80 V (3 pha)', '198.07 V (1 pha) và 514.76 V (3 pha)', '99.04 V (1 pha) và 257.38 V (3 pha)', '220.0 V (1 pha) và 380.0 V (3 pha)'], ans: 0, exp: '1φ: (2×311.13/π)cos45° ≈ 140.06 V; 3φ: (3√3/π)×311.13×cos30° ≈ 445.80 V (Baitap_CD1 P2 Câu 23).' },
        { type: 'exercise', q: '[BT CĐ1 - P2 Câu 25] Bộ điều áp AC nguyên chu kỳ (V_s = 220 V_rms, R = 10 Ω) cấp điện n = 5 chu kỳ trong tổng N = 20 chu kỳ. Điện áp hiệu dụng V_o,rms và công suất P_o trên tải là:', options: ['V_o,rms = 110 V ; P_o = 1210 W', 'V_o,rms = 55 V ; P_o = 302.5 W', 'V_o,rms = 220 V ; P_o = 4840 W', 'V_o,rms = 155.6 V ; P_o = 2420 W'], ans: 0, exp: 'V_o,rms = 220√(5/20) = 220 × 0.5 = 110 V ⇒ P_o = 110² / 10 = 1210 W (Baitap_CD1 P2 Câu 25).' },
        { type: 'exercise', q: '[BT CĐ1 - P2 Câu 30] Nghịch lưu cầu toàn phần 1 pha cấp từ V_dc = 300 V. Điện áp hài cơ bản V_o1,rms (sóng vuông) và biên độ đỉnh V_o1,peak (SPWM với m_a = 0.85) là:', options: ['V_o1,rms ≈ 270.1 V ; V_o1,peak = 255 V', 'V_o1,rms = 300 V ; V_o1,peak = 300 V', 'V_o1,rms = 135 V ; V_o1,peak = 127.5 V', 'V_o1,rms = 212 V ; V_o1,peak = 255 V'], ans: 0, exp: 'V_o1,rms = (2√2/π)×300 ≈ 270.09 V; V_o1,peak = 0.85×300 = 255 V (Baitap_CD1 P2 Câu 30).' },
        { type: 'exercise', svg: { fn: 'examFig1PWM555', args: { vdc: '120 V' } }, q: '[BT CĐ1 - P2 Câu 32] Động cơ DC kích từ độc lập (R_a = 0.5 Ω, K_eΦ = 0.1 V/(rad/s), I_a = 20 A) cấp qua Chopper V_dc = 120 V với D = 0.8. Điện áp V_a và tốc độ góc ω_m bằng:', options: ['V_a = 96 V ; ω_m = 860 rad/s (≈ 8212 rpm)', 'V_a = 96 V ; ω_m = 960 rad/s', 'V_a = 120 V ; ω_m = 1100 rad/s', 'V_a = 80 V ; ω_m = 700 rad/s'], ans: 0, exp: 'V_a = 0.8×120 = 96 V; ω_m = (96 − 20×0.5)/0.1 = 860 rad/s (Baitap_CD1 P2 Câu 32).' },
        { type: 'exercise', svg: { fn: 'dcBrakingDiagram', args: { va: '220 V', ra: '0.2 Ω', rb: 'R_b = ?' } }, q: '[BT CĐ1 - P2 Câu 36] Quan sát mạch hãm động năng DC trên (V_a = 220 V, I_a = 50 A, R_a = 0.2 Ω, E_b = 210 V, K_TΦ = 1.34 N·m/A). Để dòng hãm ban đầu I_br,0 ≤ 2.5·I_a (= 125 A), giá trị R_b và mô-men hãm T_hb là:', options: ['R_b = 1.48 Ω ; T_hb = 167.5 N·m', 'R_b = 1.68 Ω ; T_hb = 167.5 N·m', 'R_b = 1.48 Ω ; T_hb = 67.0 N·m', 'R_b = 2.00 Ω ; T_hb = 134.0 N·m'], ans: 0, exp: 'R_b = 210/125 − 0.2 = 1.48 Ω; T_hb = 1.34 × 125 = 167.5 N·m (Baitap_CD1 P2 Câu 36).' },
        { type: 'exercise', svg: { fn: 'dcBrakingDiagram', args: { va: '220 V', ra: '0.25 Ω', rb: 'R_b = ?' } }, q: '[BT CĐ1 - P2 Câu 37] Động cơ DC (V_a = 220 V, I_a = 40 A, R_a = 0.25 Ω) hãm động năng với I_br,0 = 2·I_a (= 80 A). Sức điện động E_b, điện trở R_b và công suất tức thời trên R_b là:', options: ['E_b = 210 V ; R_b = 2.375 Ω ; P_Rb = 15.2 kW', 'E_b = 220 V ; R_b = 2.50 Ω ; P_Rb = 16.0 kW', 'E_b = 210 V ; R_b = 2.625 Ω ; P_Rb = 16.8 kW', 'E_b = 200 V ; R_b = 2.25 Ω ; P_Rb = 14.4 kW'], ans: 0, exp: 'E_b = 220 − 40×0.25 = 210 V; R_b = 210/80 − 0.25 = 2.375 Ω; P_Rb = 80² × 2.375 = 15,200 W = 15.2 kW (Baitap_CD1 P2 Câu 37).' },
        { type: 'exercise', q: '[BT CĐ1 - P2 Câu 18] Khóa MOSFET đóng cắt V = 200 V, I = 20 A, V_f = 1.5 V, f = 20 kHz, D = 0.4, t_on = 0.2 µs, t_off = 0.3 µs. Năng lượng tổn hao chuyển mạch J_sw (có xét V_f) và P_sw bằng:', options: ['J_sw ≈ 0.338 mJ ; P_sw ≈ 6.77 W', 'J_sw = 1.00 mJ ; P_sw = 20.0 W', 'J_sw = 0.167 mJ ; P_sw = 3.33 W', 'J_sw = 0.50 mJ ; P_sw = 10.0 W'], ans: 0, exp: 't_on+t_off = 0.5 µs ⇒ J_sw = (1/6)(200)(20)(0.5µ) + (1/3)(1.5)(20)(0.5µ) = 0.3333 mJ + 0.005 mJ = 0.3383 mJ ⇒ P_sw = 20k × 0.3383 mJ ≈ 6.77 W (Baitap_CD1 P2 Câu 18).' }
      ]
    },

    // ==================== CHUYÊN ĐỀ OP-AMP ====================
    {
      id: 'ch1-opamp',
      chapter: 1,
      chapterTitle: 'Chương 1: Linh kiện & Mạch điện tử',
      code: 'Chuyên đề Op-Amp',
      title: 'Khuếch đại Thuật toán (Op-Amp) & IC Thực tế',
      sourceFile: 'OpAmp/ (lm741.pdf, LM358-D.PDF, lf356-mil.pdf, sboa092b.pdf)',
      duration: '35 phút',
      summary: 'Op-Amp lý tưởng, 2 quy tắc điểm cộng, các mạch Đảo/Không đảo/Cộng/Vi sai/Tích phân/Vi phân/PI/PD/Chỉnh lưu chính xác, chế độ Comparator & bảng so sánh LM741, LM358, LF356.',
      sections: [
        {
          heading: '1. Mô hình Op-Amp Lý tưởng, 2 Quy tắc Vàng & 6 Mạch Khuếch đại Kinh điển',
          ref: 'Trang 7–28 - OpAmp (sboa092b)',
          html: `
            <div class="diagram-slot" data-svg="opampBasicDiagram"></div>
            <p>Khi có <strong>hồi tiếp âm</strong> từ ngõ ra về cực đảo (−), độ lợi vòng hở cực đại (A<sub>OL</sub> → ∞) tự ép điện áp 2 cực ngõ vào bằng nhau. Mọi mạch Op-Amp tuyến tính (kể cả <strong>Câu 2 Đề thi 251</strong>) đều giải gọn chỉ bằng <strong>2 quy tắc vàng + định luật KCL</strong>!</p>
            <div class="formula-visual">
              <div class="fv-head">
                <span class="fv-title">2 Quy tắc Vàng (Hồi tiếp âm) vs. Chế độ So sánh (Vòng hở)</span>
                <span class="fv-badge">Chìa khóa ăn trọn điểm Câu 2 &amp; Hình 1 Đề 251</span>
              </div>
              <div class="fv-eq">
                <div class="math-expr">Hồi tiếp âm: <strong>i<sub>+</sub> = i<sub>−</sub> = 0</strong> &amp; <strong>V<sub>i+</sub> = V<sub>i−</sub></strong> &nbsp;&nbsp;|&nbsp;&nbsp; Vòng hở (Comparator): V<sub>i+</sub> &gt; V<sub>i−</sub> ⇒ V<sub>o</sub> = V<sub>sat+</sub></div>
              </div>
              <div class="fv-vars">
                <span class="var-chip"><strong>Lý tưởng:</strong> A<sub>OL</sub> = ∞, Z<sub>in</sub> = ∞, Z<sub>out</sub> = 0</span>
                <span class="var-chip"><strong>Đất ảo (Virtual Ground):</strong> cực (−) = 0 V khi cực (+) nối mass</span>
                <span class="var-chip"><strong>Comparator Hình 1 Đề 251:</strong> không có hồi tiếp, V<sub>sat+</sub> ≈ 0.8 V<sub>CC</sub></span>
              </div>
            </div>
            <table class="data-table">
              <thead><tr><th>Cấu hình mạch Op-Amp</th><th>Công thức V<sub>o</sub> chuẩn</th><th>Trở kháng vào &amp; Ứng dụng</th></tr></thead>
              <tbody>
                <tr><td><strong>Đệm áp (Voltage Follower)</strong></td><td>V<sub>o</sub> = V<sub>i</sub></td><td>Z<sub>in</sub> ≈ ∞, Z<sub>out</sub> ≈ 0 → cách ly tải cho cảm biến áp yếu.</td></tr>
                <tr><td><strong>Khuếch đại Đảo (Inverting)</strong></td><td>V<sub>o</sub> = −${M.frac('R<sub>f</sub>', 'R<sub>i</sub>')} · V<sub>i</sub></td><td>Z<sub>in</sub> = R<sub>i</sub>; dễ tạo mạch cộng tín hiệu, đảo pha 180°.</td></tr>
                <tr><td><strong>Khuếch đại Không đảo</strong></td><td>V<sub>o</sub> = (1 + ${M.frac('R<sub>f</sub>', 'R<sub>i</sub>')}) · V<sub>i</sub></td><td>Z<sub>in</sub> cực lớn, cùng pha ngõ vào → khuếch đại trực tiếp cầu cảm biến.</td></tr>
                <tr><td><strong>Mạch Cộng đảo (Summing)</strong></td><td>V<sub>o</sub> = −R<sub>f</sub> · ${M.sigma()} ${M.frac('V<sub>k</sub>', 'R<sub>k</sub>')}</td><td>Trộn tín hiệu âm thanh, tạo bộ DAC trọng số nhị phân, cộng bù offset.</td></tr>
                <tr><td><strong>Khuếch đại Vi sai (Differential)</strong></td><td>V<sub>o</sub> = ${M.frac('R<sub>f</sub>', 'R<sub>i</sub>')} (V<sub>2</sub> − V<sub>1</sub>)</td><td>Khi R<sub>1</sub>=R<sub>2</sub>=R<sub>i</sub>, R<sub>3</sub>=R<sub>4</sub>=R<sub>f</sub> → đo hiệu áp cầu Wheatstone, điện trở Shunt!</td></tr>
                <tr><td><strong>Tích phân / Vi phân</strong></td><td>V<sub>o</sub> = −${M.frac('1', 'R<sub>i</sub>C<sub>f</sub>')} ∫ V<sub>i</sub> dt &nbsp;|&nbsp; −R<sub>f</sub>C<sub>i</sub> ${M.frac('dV<sub>i</sub>', 'dt')}</td><td>Ghép thêm trở nối tiếp tụ tạo <strong>bộ điều khiển PID tương tự</strong>!</td></tr>
              </tbody>
            </table>
            <div class="worked-example">
              <div class="we-head">🧪 Ví dụ minh họa — Giải mạch Op-Amp chuẩn Câu 2 Đề thi 251</div>
              <div class="we-problem">Mạch Op-Amp Hình 2 Đề 251 có R<sub>1</sub> = R<sub>2</sub> = R<sub>3</sub> = R<sub>4</sub> = 1 kΩ, nguồn nhánh R<sub>1</sub> là V<sub>1</sub> = 2 V (vào cực −), cầu phân áp R<sub>2</sub>–R<sub>4</sub> nối nguồn V<sub>2</sub> = 5 V vào cực (+), hồi tiếp R<sub>3</sub> từ V<sub>o</sub> về cực (−). Tính V<sub>i−</sub>, i<sub>1</sub> và V<sub>o</sub>.</div>
              <ol class="we-steps">
                <li><strong>Tính V<sub>i+</sub> (vì i<sub>+</sub> = 0):</strong> Cầu phân áp R<sub>2</sub>–R<sub>4</sub> ⇒ V<sub>i+</sub> = 5 × R<sub>4</sub>/(R<sub>2</sub>+R<sub>4</sub>) = 5 × 1/2 = <strong>2.50 V</strong>.</li>
                <li><strong>Áp dụng quy tắc điểm cộng:</strong> V<sub>i−</sub> = V<sub>i+</sub> = <strong>2.50 V</strong>.</li>
                <li><strong>Tính dòng i<sub>1</sub> qua R<sub>1</sub>:</strong> i<sub>1</sub> = (V<sub>1</sub> − V<sub>i−</sub>) / R<sub>1</sub> = (2 − 2.5) / 1 kΩ = <strong>−0.50 mA</strong>.</li>
                <li><strong>KCL tại cực (−) (vì i<sub>−</sub> = 0):</strong> Dòng hồi tiếp i<sub>3</sub> = −i<sub>1</sub> = +0.50 mA (đi từ V<sub>o</sub> về nút −) ⇒ V<sub>o</sub> = V<sub>i−</sub> + i<sub>3</sub>·R<sub>3</sub> = 2.5 + 0.5×1 = <strong>3.00 V</strong>!</li>
              </ol>
              <div class="we-ans">Kết quả: V<sub>i−</sub> = 2.50 V • i<sub>1</sub> = −0.50 mA • V<sub>o</sub> = 3.00 V</div>
            </div>`
        },
        {
          heading: '2. Các Mạch Ứng dụng Nâng cao: Schmitt Trigger, Chỉnh lưu Chính xác & PID',
          ref: 'Trang 45–90 - OpAmp (sboa092b)',
          html: `
            <div class="diagram-slot" data-svg="opampSixCircuits"></div>
            <div class="app-strip">
              <div class="app-strip-title">⚙ Tại sao 4 mạch Op-Amp nâng cao này tối quan trọng trong công nghiệp?</div>
              <div class="app-list">
                <div class="app-item"><strong>Schmitt Trigger (Hồi tiếp dương)</strong>Tạo 2 ngưỡng chuyển trạng thái V<sub>T+</sub> và V<sub>T−</sub> (dải trễ ΔV<sub>H</sub>) → triệt tiêu hiện tượng rơ-le đóng/ngắt liên tục (chattering) khi tín hiệu cảm biến LDR/NTC bị nhiễu!</div>
                <div class="app-item"><strong>Chỉnh lưu chính xác (Precision Rectifier)</strong>Đặt Diode vào trong vòng hồi tiếp âm để độ lợi Op-Amp tự bù hoàn toàn sụt áp 0.7 V → đo chính xác tín hiệu AC biên độ nhỏ cỡ mV.</div>
                <div class="app-item"><strong>Mạch Vi phân có "Stop Resistor"</strong>Thêm điện trở nhỏ R<sub>i</sub> nối tiếp tụ C<sub>i</sub> giới hạn tần số cắt F<sub>o</sub> = 1/(2π R<sub>i</sub>·C<sub>i</sub>), chống khuếch đại nhiễu cao tần và tránh tự kích dao động.</div>
                <div class="app-item"><strong>Cân bằng dòng định thiên I<sub>B</sub></strong>Mắc thêm điện trở R<sub>2</sub> = R<sub>i</sub> ∥ R<sub>f</sub> ở cực (+) giúp triệt tiêu sai số điện áp lệch DC do I<sub>B</sub> gây ra.</div>
              </div>
            </div>`
        },
        {
          heading: '3. Đặc tính thực tế (Slew Rate, Bode) & So sánh 3 IC: LM741 – LM358 – LF356',
          ref: 'Trang 29–44 - OpAmp (sboa092b) & Datasheet LM741 / LM358 / LF356',
          html: `
            <div class="formula-visual">
              <div class="fv-head">
                <span class="fv-title">Giới hạn Tốc độ Biến thiên (Slew Rate) &amp; Hồi tiếp âm Loop Gain</span>
                <span class="fv-badge">Tránh méo dạng sóng tam giác ở tần cao</span>
              </div>
              <div class="fv-eq">
                <div class="math-expr">f<sub>max</sub> = ${M.frac('SR', '2π · V<sub>p</sub>')} &nbsp;&nbsp;|&nbsp;&nbsp; Z<sub>CL,out</sub> = ${M.frac('Z<sub>out</sub>', 'Loop Gain')} &nbsp;&nbsp;|&nbsp;&nbsp; R<sub>2(cân bằng)</sub> = R<sub>i</sub> ∥ R<sub>f</sub></div>
              </div>
              <div class="fv-vars">
                <span class="var-chip"><strong>SR:</strong> Slew Rate [V/µs]</span>
                <span class="var-chip"><strong>V<sub>p</sub>:</strong> biên độ đỉnh sóng sin ngõ ra [V]</span>
                <span class="var-chip"><strong>Bode ổn định:</strong> tốc độ khép góc giữa A<sub>OL</sub> và A<sub>CL</sub> không vượt 40 dB/decade!</span>
              </div>
            </div>
            <table class="data-table">
              <thead><tr><th>Thông số Datasheet</th><th>LM741 (TI)</th><th>LM358 (onsemi)</th><th>LF356-MIL (TI)</th></tr></thead>
              <tbody>
                <tr><td>Số kênh / Công nghệ ngõ vào</td><td>1 kênh / BJT NPN</td><td><strong>2 kênh (Dual)</strong> / PNP Darlington</td><td>1 kênh / <strong>JFET (BI-FET™)</strong></td></tr>
                <tr><td>Nguồn cấp khuyến nghị</td><td>Nguồn đôi ±10 V đến ±18 V (±15 V)</td><td><strong>Nguồn đơn 3–32 V</strong> hoặc ±1.5–±16 V</td><td>Nguồn đôi ±15 V (Max ±18 V)</td></tr>
                <tr><td>Dòng định thiên I<sub>B</sub> (25°C)</td><td>80 nA (typ)</td><td>−45 nA (typ)</td><td><strong>30 pA (typ)</strong> — siêu nhỏ!</td></tr>
                <tr><td>Trở kháng vào R<sub>IN</sub></td><td>2 MΩ</td><td>Cao (Darlington)</td><td><strong>10<sup>12</sup> Ω (1 TΩ)</strong></td></tr>
                <tr><td>Slew Rate / Băng thông GBW</td><td>0.5 V/µs &nbsp;|&nbsp; ~1 MHz</td><td>~0.3–0.5 V/µs &nbsp;|&nbsp; ~1 MHz</td><td><strong>12 V/µs</strong> &nbsp;|&nbsp; <strong>5 MHz</strong></td></tr>
                <tr><td>Ứng dụng chọn IC thực tế</td><td>Giảng dạy, mạch nguồn đôi có chân Offset-Null (1, 5); không chạm 0 V</td><td><strong>Mạch nguồn đơn +5 V/+12 V</strong> (ngõ ra sát 0 V: V<sub>OL</sub> ≈ 5 mV, siêu tiết kiệm 0.7 mA)</td><td>Tích phân chính xác, Sample &amp; Hold, tốc độ cao, lái tải dung 5000 pF</td></tr>
              </tbody>
            </table>`
        }
      ],
      quiz: [
        // 10 Lý thuyết
        { type: 'theory', q: 'Hai quy tắc vàng (Summing Point Restraints) khi phân tích mạch Op-Amp lý tưởng có hồi tiếp âm tuyến tính là:', options: ['i_+ = i_− = 0 và V_i+ = V_i−', 'V_o luôn bằng 0 V và i_+ = ∞', 'i_+ = I_out và V_i+ > V_i−', 'Z_in = 0 và Z_out = ∞'], ans: 0, exp: 'Z_in = ∞ ⇒ i_+ = i_− = 0; độ lợi vòng hở vô hạn có hồi tiếp âm ⇒ V_i+ = V_i− (Trang 15 - OpAmp sboa092b).' },
        { type: 'theory', q: 'Giữa 3 IC LM741, LM358 và LF356, IC nào lý tưởng nhất cho mạch dùng nguồn ĐƠN +5 V cần điện áp ngõ ra xuống sát 0 V (GND)?', options: ['LM741', 'LM358', 'LF356-MIL', 'Không IC nào chạy được nguồn đơn'], ans: 1, exp: 'LM358 hỗ trợ nguồn đơn 3–32 V với dải ngõ vào/ra xuống sát 0 V (V_OL ≈ 5 mV) (Datasheet LM358-D.PDF).' },
        { type: 'theory', q: 'IC Op-Amp nào sử dụng tầng vào JFET (BI-FET™) đạt trở kháng vào 10^12 Ω, I_B = 30 pA và Slew Rate nhanh 12 V/µs?', options: ['LM741', 'LM358', 'LF356-MIL', 'NE555'], ans: 2, exp: 'LF356-MIL có tầng vào JFET siêu trở kháng 1 TΩ và Slew Rate 12 V/µs (Datasheet lf356-mil.pdf).' },
        { type: 'theory', q: 'Để triệt tiêu sai số điện áp lệch do dòng định thiên ngõ vào (I_B) trong mạch khuếch đại đảo (R_i, R_f), điện trở cân bằng R_2 ở chân (+) nên chọn bằng:', options: ['R_2 = R_i + R_f', 'R_2 = R_i ∥ R_f', 'R_2 = 0 Ω', 'R_2 = 10·R_f'], ans: 1, exp: 'Chọn R_2 = R_i ∥ R_f cân bằng trở kháng DC ở cả 2 cực vào (Trang 40 - OpAmp sboa092b).' },
        { type: 'theory', q: 'Trong mạch vi phân thực tế dùng Op-Amp, vì sao phải mắc thêm điện trở nhỏ R_i nối tiếp với tụ ngõ vào C_i ("Stop resistor")?', options: ['Để tăng độ lợi vô hạn ở tần cao', 'Để giới hạn độ lợi ở tần số cao, chống khuếch đại nhiễu và tránh tự kích dao động', 'Để biến thành mạch so sánh', 'Để cách ly quang'], ans: 1, exp: 'Điện trở Stop giới hạn tần số cắt F_o = 1/(2π R_i·C_i) giúp mạch ổn định (Trang 61 - OpAmp sboa092b).' },
        { type: 'theory', q: 'Khi Op-Amp mắc KHÔNG có mạch hồi tiếp (vòng hở) như Hình 1 Đề 251, nó hoạt động ở chế độ nào?', options: ['Khuếch đại đảo', 'Khuếch đại không đảo', 'Chế độ so sánh (Comparator — ngõ ra bão hòa V_sat+ hoặc V_sat−)', 'Mạch đệm áp'], ans: 2, exp: 'Vòng hở có A_OL rất lớn nên mọi chênh lệch nhỏ đẩy ngõ ra lên V_sat+ hoặc xuống V_sat− (Trang 46 - OpAmp sboa092b).' },
        { type: 'theory', q: 'Hồi tiếp âm với độ lợi vòng (Loop Gain = A_OL / A_CL) ảnh hưởng như thế nào đến trở kháng ra Z_out của mạch Op-Amp?', options: ['Làm GIẢM trở kháng ra kín đi Loop Gain lần (Z_CL,out = Z_out / Loop Gain)', 'Làm tăng Z_out lên gấp đôi', 'Không ảnh hưởng Z_out', 'Làm triệt tiêu hoàn toàn nhiễu đầu vào'], ans: 0, exp: 'Hồi tiếp âm giảm Z_out và tăng Z_in (không đảo) theo hệ số Loop Gain (Trang 37 - OpAmp sboa092b).' },
        { type: 'theory', q: 'Trong mạch chỉnh lưu chính xác (Precision Rectifier) dùng Op-Amp, vì sao mạch chỉnh lưu được cả tín hiệu nhỏ 50 mV mà không bị mất áp 0.7 V của Diode?', options: ['Vì đặt Diode nằm bên trong vòng hồi tiếp âm nên độ lợi vòng hở lớn của Op-Amp tự bù sụt áp 0.7 V', 'Vì dùng Diode không có sụt áp', 'Vì khuếch đại lên 1000 V trước', 'Vì mạch không dùng Diode'], ans: 0, exp: 'Op-Amp tự nâng áp ngõ ra lên +0.7 V để kéo nút phản hồi bám chính xác tín hiệu vào (Trang 88 - OpAmp sboa092b).' },
        { type: 'theory', q: 'Trong sổ tay TI (sboa092b), tiêu chuẩn ổn định Bode cảnh báo mạch hồi tiếp âm có nguy cơ mất ổn định (tự kích dao động) khi tốc độ khép góc giữa đường A_OL và A_CL lớn hơn:', options: ['40 dB/decade', '10 dB/decade', '0 dB/decade', '5 dB/decade'], ans: 0, exp: 'Rate of closure > 40 dB/decade tương ứng độ dự trữ pha gần 0° dễ gây dao động (Trang 33–35 - OpAmp sboa092b).' },
        { type: 'theory', q: 'Trong mạch khuếch đại đảo chuẩn (cực (+) nối mass), điện trở ngõ vào Z_in nhìn từ nguồn tín hiệu V_i vào mạch bằng bao nhiêu?', options: ['Bằng vô cùng (∞)', 'Bằng chính giá trị điện trở R_i (do cực (−) là đất ảo 0 V)', 'Bằng R_f', 'Bằng R_i + R_f'], ans: 1, exp: 'Vì cực (−) ở mức 0 V (Virtual Ground) nên dòng vào I_i = V_i / R_i ⇒ Z_in = R_i (Trang 18 - OpAmp sboa092b).' },
        // 10 Bài tập (có hình SVG!)
        { type: 'exercise', svg: { fn: 'opampBasicDiagram', args: { mode: 'noninv', ri: '2 kΩ', rf: '8 kΩ', vi: '1.5 V' } }, q: 'Quan sát mạch khuếch đại không đảo trên (R_i = 2 kΩ, R_f = 8 kΩ, V_i = 1.5 V). Điện áp ngõ ra V_o bằng:', options: ['7.5 V', '6.0 V', '−6.0 V', '3.0 V'], ans: 0, exp: 'V_o = (1 + R_f/R_i)·V_i = (1 + 8/2) × 1.5 = 7.5 V (Trang 17 - OpAmp sboa092b).' },
        { type: 'exercise', svg: { fn: 'opampBasicDiagram', args: { mode: 'inv', ri: '4 kΩ', rf: '20 kΩ', vi: '1.2 V' } }, q: 'Quan sát mạch khuếch đại đảo trên (R_i = 4 kΩ, R_f = 20 kΩ, V_i = 1.2 V). Điện áp ngõ ra V_o và dòng điện qua R_f bằng:', options: ['V_o = −6.0 V ; i_f = 0.30 mA', 'V_o = +6.0 V ; i_f = 0.30 mA', 'V_o = −7.2 V ; i_f = 0.36 mA', 'V_o = −2.4 V ; i_f = 0.12 mA'], ans: 0, exp: 'V_o = −(20/4)×1.2 = −6.0 V; i_f = i_i = V_i/R_i = 1.2/4 kΩ = 0.30 mA (Trang 18 - OpAmp sboa092b).' },
        { type: 'exercise', svg: { fn: 'examFig2Summing', args: { v1: 2, v2: 3, caption: 'Mạch cộng đảo: R₁=5 kΩ, R₂=10 kΩ, R_f=10 kΩ' } }, q: 'Quan sát mạch cộng đảo trên với V_1 = 2 V (R_1 = 5 kΩ), V_2 = 3 V (R_2 = 10 kΩ) và R_f = 10 kΩ. Điện áp ngõ ra V_o bằng:', options: ['−7.0 V', '+7.0 V', '−5.0 V', '−3.5 V'], ans: 0, exp: 'V_o = −R_f(V_1/R_1 + V_2/R_2) = −10(2/5 + 3/10) = −7.0 V (Trang 23 - OpAmp sboa092b).' },
        { type: 'exercise', svg: { fn: 'examFig2Diff', args: { v1: 2, v2: 3.5, caption: 'Mạch khuếch đại vi sai: R₁=R₂=10 kΩ, R₃=R₄=30 kΩ' } }, q: 'Quan sát mạch khuếch đại vi sai trên với R_1 = R_2 = 10 kΩ, R_3 = R_4 = 30 kΩ, V_1 = 2 V, V_2 = 3.5 V. Điện áp ngõ ra V_o bằng:', options: ['4.5 V', '−4.5 V', '1.5 V', '16.5 V'], ans: 0, exp: 'V_o = (R_3/R_1)(V_2 − V_1) = 3 × (3.5 − 2) = 4.5 V (Trang 24 - OpAmp sboa092b).' },
        { type: 'exercise', svg: { fn: 'examFig2OpAmp', args: { v1: 2, v2: 5, caption: 'Mạch Op-Amp Hình 2 Đề 251: R₁=R₂=R₃=R₄=1 kΩ' } }, q: '[Đề thi 251 - Câu 2] Quan sát mạch Op-Amp trên (R_1 = R_2 = R_3 = R_4 = 1 kΩ, nguồn 2 V và 5 V). Điện áp V_i−, dòng i_1 và ngõ ra V_o là:', options: ['V_i− = 2.5 V ; i_1 = −0.5 mA ; V_o = 3.0 V', 'V_i− = 2.5 V ; i_1 = +0.5 mA ; V_o = 2.0 V', 'V_i− = 5.0 V ; i_1 = −3.0 mA ; V_o = 8.0 V', 'V_i− = 1.0 V ; i_1 = 1.0 mA ; V_o = 0 V'], ans: 0, exp: 'V_i− = 5/(1+1/1) = 2.5 V = V_i+; i_1 = (2−2.5)/1k = −0.5 mA ⇒ i_3 = +0.5 mA ⇒ V_o = 2.5 + 0.5×1 = 3.0 V (Đề 251 Câu 2).' },
        { type: 'exercise', svg: { fn: 'examFig2OpAmp', args: { v1: 3, v2: 8, caption: 'Mạch Op-Amp Hình 2: R₁=R₂=R₃=R₄=2 kΩ' } }, q: 'Cho mạch Op-Amp trên với nguồn 3 V (nhánh R_1), nguồn 8 V (nhánh R_2) và R_1 = R_2 = R_3 = R_4 = 2 kΩ. Giá trị V_i− và V_o bằng:', options: ['V_i− = 4.0 V ; V_o = 5.0 V', 'V_i− = 4.0 V ; V_o = 3.0 V', 'V_i− = 2.0 V ; V_o = 1.0 V', 'V_i− = 4.0 V ; V_o = 6.0 V'], ans: 0, exp: 'V_i− = 8/2 = 4.0 V = V_i+; i_1 = (3−4)/2k = −0.5 mA ⇒ i_3 = +0.5 mA ⇒ V_o = 4 + 0.5×2 = 5.0 V.' },
        { type: 'exercise', q: 'Op-Amp LM741 có Slew Rate SR = 0.5 V/µs cần khuếch đại sóng sin biên độ đỉnh V_p = 10 V không bị méo dạng tam giác. Tần số tối đa f_max = SR / (2πV_p) xấp xỉ:', options: ['7.96 kHz', '50 kHz', '1 MHz', '500 Hz'], ans: 0, exp: 'f_max = 0.5×10^6 / (2π × 10) ≈ 7958 Hz ≈ 7.96 kHz (Datasheet lm741.pdf).' },
        { type: 'exercise', q: 'Nếu thay LM741 bằng LF356-MIL (SR = 12 V/µs) cho cùng sóng sin biên độ đỉnh V_p = 10 V, tần số tối đa không méo Slew Rate tăng lên xấp xỉ:', options: ['191 kHz', '7.96 kHz', '12 MHz', '50 kHz'], ans: 0, exp: 'f_max = 12×10^6 / (2π × 10) ≈ 190.99 kHz ≈ 191 kHz (gấp 24 lần LM741!) (Datasheet lf356-mil.pdf).' },
        { type: 'exercise', q: 'Mạch tích phân Op-Amp lý tưởng có R_i = 10 kΩ, C_f = 10 µF. Khi đặt điện áp DC không đổi V_i = +2 V vào ngõ vào trong thời gian Δt = 0.2 s (tụ đầu rỗng), V_o tại t = 0.2 s bằng:', options: ['−4.0 V', '+4.0 V', '−0.4 V', '−2.0 V'], ans: 0, exp: 'V_o = −[1/(R_i C_f)] · V_i · Δt = −[1/(10^4 × 10^-5)] × 2 × 0.2 = −10 × 0.4 = −4.0 V (Trang 21 - OpAmp sboa092b).' },
        { type: 'exercise', q: 'Mạch khuếch đại đảo có R_i = 10 kΩ và R_f = 40 kΩ. Để cân bằng sụt áp do dòng bias I_B, giá trị điện trở R_2 mắc ở chân (+) nên chọn là:', options: ['8 kΩ', '50 kΩ', '25 kΩ', '40 kΩ'], ans: 0, exp: 'R_2 = R_i ∥ R_f = (10 × 40)/(10 + 40) = 400 / 50 = 8 kΩ (Trang 40 - OpAmp sboa092b).' }
      ]
    }
  );
})();
