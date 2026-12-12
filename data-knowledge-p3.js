// Chương 2: Điện tử số (Bài 8, 9, 10) | Lý thuyết rõ ràng, Công thức chuẩn, Hình minh họa SVG & 60 câu hỏi (20 câu/bài)
(function () {
  const M = window.MathFmt;
  window.KNOWLEDGE_MODULES = window.KNOWLEDGE_MODULES || [];

  window.KNOWLEDGE_MODULES.push(
    // ==================== BÀI 8 ====================
    {
      id: 'ch2-b8',
      chapter: 2,
      chapterTitle: 'Chương 2: Điện tử số',
      code: 'Bài 8',
      title: 'Cơ sở Điện tử số, Hệ đếm & Mã hóa',
      sourceFile: 'Lecture 8 - Digital Electronics.pdf (L8)',
      duration: '35 phút',
      summary: 'Mức logic TTL/CMOS, Lề nhiễu, Trễ truyền, Công suất động CMOS, Push-Pull/Open-Drain/Tri-State, Hệ đếm, Bù 2 & Tràn số, IEEE 754, Mã BCD/Excess-3/Gray/ASCII & Hamming(7,4).',
      sections: [
        {
          heading: '1. Đặc tính điện Mạch số: Lề nhiễu, Fan-out, Trễ truyền & Công suất CMOS',
          ref: 'Trang 4–14 - L8 & Bài tập số 2 (Phần I Bài 5)',
          html: `
            <div class="diagram-slot" data-svg="noiseMarginDiagram"></div>
            <p>Trong hệ thống nhúng/PLC công nghiệp, sự tương thích điện áp giữa các họ IC (TTL 5 V, CMOS 5 V, MCU 3.3 V) và khả năng chịu nhiễu được đánh giá bằng <strong>Lề nhiễu (Noise Margin)</strong> và <strong>Hệ số tải (Fan-out)</strong>.</p>
            <div class="formula-visual">
              <div class="fv-head">
                <span class="fv-title">Lề nhiễu (NM<sub>H</sub>, NM<sub>L</sub>), Fan-out, Trễ truyền &amp; Công suất động CMOS</span>
                <span class="fv-badge">Trọng tâm Bài tập số 2 (Phần I Bài 5)</span>
              </div>
              <div class="fv-eq">
                <div class="math-expr">NM<sub>H</sub> = V<sub>OH</sub> − V<sub>IH</sub> &nbsp;|&nbsp; NM<sub>L</sub> = V<sub>IL</sub> − V<sub>OL</sub> &nbsp;|&nbsp; Fan-out = min(${M.frac('|I<sub>OH</sub>|', '|I<sub>IH</sub>|')}, ${M.frac('|I<sub>OL</sub>|', '|I<sub>IL</sub>|')})</div>
                <div class="math-expr">t<sub>pd</sub> = ${M.frac('t<sub>PLH</sub> + t<sub>PHL</sub>', '2')} &nbsp;|&nbsp; t<sub>r(10–90%)</sub> ≈ 2.2 · R · C<sub>L</sub> &nbsp;|&nbsp; P<sub>dynamic</sub> = α · C<sub>L</sub> · V<sub>DD</sub><sup>2</sup> · f</div>
              </div>
              <div class="fv-vars">
                <span class="var-chip"><strong>Điều kiện tương thích:</strong> V<sub>OH(phát)</sub> ≥ V<sub>IH(nhận)</sub> &amp; V<sub>OL(phát)</sub> ≤ V<sub>IL(nhận)</sub></span>
                <span class="var-chip"><strong>TTL (V<sub>OH</sub>=2.4 V) → 5V CMOS (V<sub>IH</sub>=3.15 V):</strong> KHÔNG tương thích trực tiếp!</span>
                <span class="var-chip"><strong>N tầng nối tiếp:</strong> t<sub>tổng</sub> = N · t<sub>pd</sub></span>
              </div>
            </div>
            <div class="worked-example">
              <div class="we-head">🧪 Ví dụ minh họa — Tính Lề nhiễu, Fan-out &amp; Công suất động CMOS (BT số 2 P1 Bài 5)</div>
              <div class="we-problem">Cổng CMOS có V<sub>OH</sub> = 4.4 V, V<sub>OL</sub> = 0.4 V, V<sub>IH</sub> = 3.5 V, V<sub>IL</sub> = 1.5 V; I<sub>OH</sub> = 4 mA, I<sub>OL</sub> = 8 mA, I<sub>IH</sub> = 40 µA, I<sub>IL</sub> = 0.4 mA; tải C<sub>L</sub> = 40 pF, V<sub>DD</sub> = 5 V, f = 10 MHz, α = 0.5. Tính NM<sub>H</sub>, NM<sub>L</sub>, Fan-out và P<sub>dynamic</sub>.</div>
              <ol class="we-steps">
                <li><strong>Lề nhiễu:</strong> NM<sub>H</sub> = 4.4 − 3.5 = <strong>0.9 V</strong>; NM<sub>L</sub> = 1.5 − 0.4 = <strong>1.1 V</strong>.</li>
                <li><strong>Fan-out:</strong> N<sub>H</sub> = 4 mA / 40 µA = 100; N<sub>L</sub> = 8 mA / 0.4 mA = 20 ⇒ Fan-out = min(100, 20) = <strong>20 cổng</strong>.</li>
                <li><strong>Công suất động:</strong> P<sub>dynamic</sub> = 0.5 × 40×10<sup>−12</sup> × 5<sup>2</sup> × 10×10<sup>6</sup> = <strong>5.0 mW</strong>.</li>
              </ol>
              <div class="we-ans">Kết quả: NM<sub>H</sub> = 0.9 V • NM<sub>L</sub> = 1.1 V • Fan-out = 20 • P = 5.0 mW</div>
            </div>`
        },
        {
          heading: '2. Mạch Kéo lên (Pull-up), Kéo xuống (Pull-down), Chân thả nổi & 3 Kiểu đầu ra số',
          ref: 'Trang 9–14 - L8 & Bài tập số 2 (Phần I Bài 5d, 6)',
          html: `
            <div class="diagram-slot" data-svg="pullUpDownDiagram"></div>
            <p>Ngõ vào của IC số CMOS có trở kháng vào cực lớn (≈ 10<sup>12</sup> Ω). Nếu nối nút nhấn cơ khí vào chân MCU mà <strong>bỏ trống không gắn điện trở kéo</strong> (khi nút nhả chân bị hở mạch — gọi là <strong>Floating Input</strong>), đoạn dây đồng sẽ hoạt động như ăng-ten hút nhiễu điện từ khiến mức logic nhảy 0/1 hỗn loạn! Do đó <strong>bắt buộc phải dùng mạch Pull-up hoặc Pull-down</strong>:</p>
            <div class="key-concept-grid">
              <div class="concept-box">
                <div class="c-title">Mạch Kéo lên (Pull-up — Active-LOW)</div>
                • Điện trở R<sub>PU</sub> nối từ <strong>+V<sub>CC</sub></strong> xuống chân IN; nút nhấn nối từ IN xuống <strong>GND</strong>.<br>
                • Khi <strong>nhả nút</strong>: dòng vào MCU ≈ 0 nên V<sub>IN</sub> = +V<sub>CC</sub> (mức <strong>1</strong>).<br>
                • Khi <strong>nhấn nút</strong>: IN nối thẳng GND ⇒ V<sub>IN</sub> = 0 V (mức <strong>0</strong>), dòng qua trở I = V<sub>CC</sub> / R<sub>PU</sub>.<br>
                • <em>Ưu chuộng nhất trong công nghiệp</em> (dây nút nhấn kéo xa chỉ mang GND, an toàn hơn nếu chạm vỏ máy!).
              </div>
              <div class="concept-box">
                <div class="c-title">Mạch Kéo xuống (Pull-down — Active-HIGH)</div>
                • Nút nhấn nối từ <strong>+V<sub>CC</sub></strong> xuống chân IN; điện trở R<sub>PD</sub> nối từ IN xuống <strong>GND</strong>.<br>
                • Khi <strong>nhả nút</strong>: R<sub>PD</sub> kéo chắc chân IN về 0 V (mức <strong>0</strong>).<br>
                • Khi <strong>nhấn nút</strong>: IN nối thẳng +V<sub>CC</sub> ⇒ mức <strong>1</strong>.<br>
                • <em>Chọn giá trị R<sub>PU</sub>/R<sub>PD</sub>:</em> thường <strong>4.7 kΩ – 10 kΩ</strong> (quá nhỏ → tốn dòng/nóng khi nhấn; quá lớn → dễ nhiễm nhiễu và tăng trễ cạnh t<sub>r</sub> = 2.2·R·C<sub>L</sub>!).
              </div>
            </div>
            <table class="data-table">
              <thead><tr><th>Kiểu đầu ra số</th><th>Cấu tạo tầng ra</th><th>Quy tắc đấu nối &amp; Ứng dụng thực tế</th></tr></thead>
              <tbody>
                <tr><td><strong>Push-Pull (Đẩy–Kéo)</strong></td><td>PMOS kéo lên + NMOS kéo xuống</td><td><strong>CẤM nối trực tiếp 2 ngõ ra với nhau</strong> (gây ngắn mạch dòng lớn V<sub>DD</sub>–GND khi 1 đầu = 1, 1 đầu = 0!).</td></tr>
                <tr><td><strong>Open-Drain / Open-Collector</strong></td><td>Chỉ có NMOS/NPN kéo xuống GND</td><td><strong>Bắt buộc mắc điện trở Pull-up ngoài</strong>; hỗ trợ nối chung Wired-AND (bus <strong>I²C</strong>, chân báo lỗi chung, dịch mức 3.3 V ↔ 5 V).</td></tr>
                <tr><td><strong>Tri-State (0, 1, Z)</strong></td><td>Thêm trạng thái tổng trở cao Z</td><td>Cô lập thiết bị khi không phát → chia sẻ chung đường <strong>Bus dữ liệu CPU / RAM</strong>.</td></tr>
              </tbody>
            </table>
            <div class="worked-example">
              <div class="we-head">🧪 Ví dụ minh họa — Tính dòng &amp; Thời gian tăng của mạch Open-Drain có Pull-up (BT số 2 P1 Bài 5d)</div>
              <div class="we-problem">Một ngõ ra Open-Drain kéo đường tín hiệu (điện dung ký sinh C<sub>L</sub> = 50 pF) dùng điện trở Pull-up R<sub>PU</sub> = 3 kΩ lên nguồn V<sub>DD</sub> = 5 V, điện áp mức thấp V<sub>OL</sub> = 0.2 V. Tính dòng qua điện trở khi MOSFET dẫn (mức 0) và thời gian tăng cạnh t<sub>r(10–90%)</sub> khi MOSFET ngắt (lên mức 1).</div>
              <ol class="we-steps">
                <li><strong>Khi MOSFET dẫn (mức 0):</strong> Dòng đổ từ V<sub>DD</sub> qua R<sub>PU</sub> vào cực máng: I<sub>OL</sub> = (V<sub>DD</sub> − V<sub>OL</sub>) / R<sub>PU</sub> = (5 − 0.2) / 3 kΩ = <strong>1.60 mA</strong>.</li>
                <li><strong>Khi MOSFET ngắt (lên mức 1):</strong> Tụ C<sub>L</sub> nạp qua R<sub>PU</sub> ⇒ t<sub>r</sub> ≈ 2.2 · R<sub>PU</sub> · C<sub>L</sub> = 2.2 × 3000 × 50×10<sup>−12</sup> = <strong>330 ns</strong>.</li>
              </ol>
              <div class="we-ans">Kết quả: I<sub>OL</sub> = 1.60 mA • t<sub>r</sub> = 330 ns (muốn nhanh hơn phải giảm R<sub>PU</sub>, đánh đổi tăng dòng!)</div>
            </div>`
        },
        {
          heading: '3. Hệ đếm, Số có dấu Bù 2, Tràn số (Overflow) & Chuẩn IEEE 754',
          ref: 'Trang 15–39 - L8 & Bài tập số 2 (Phần I Bài 1–3)',
          html: `
            <div class="key-concept-grid">
              <div class="concept-box">
                <div class="c-title">Chuyển đổi cơ số nhanh</div>
                • <strong>Nhị phân ↔ Bát phân (Oct):</strong> gom từng nhóm <strong>3 bit</strong> từ dấu phẩy.<br>
                • <strong>Nhị phân ↔ Thập lục phân (Hex):</strong> gom từng nhóm <strong>4 bit</strong>.<br>
                • <strong>Phần nguyên → cơ số r:</strong> chia liên tiếp cho r, lấy dư từ dưới lên.<br>
                • <strong>Phần phân số → cơ số r:</strong> nhân liên tiếp với r, lấy phần nguyên từ trên xuống.
              </div>
              <div class="concept-box warn">
                <div class="c-title">Số nguyên có dấu Bù 2 (n-bit) &amp; Tràn số</div>
                • Dải biểu diễn: <strong>[−2<sup>n−1</sup>, +2<sup>n−1</sup> − 1]</strong> (8-bit: −128 đến +127). Chỉ có duy nhất một số 0!<br>
                • Đổi dấu (tìm −X): <strong>đảo toàn bộ bit rồi cộng 1</strong>.<br>
                • <strong>Overflow (Tràn bù 2):</strong> xảy ra khi cộng 2 số <strong>CÙNG DẤU</strong> nhưng tổng có <strong>DẤU NGƯỢC LẠI</strong>!
              </div>
            </div>
            <div class="formula-visual">
              <div class="fv-head">
                <span class="fv-title">Chuẩn Số thực Dấu phẩy động IEEE 754 (32-bit &amp; 64-bit)</span>
                <span class="fv-badge">1 bit dấu (S) | Trường mũ (E) | Phần định trị (M)</span>
              </div>
              <div class="fv-eq">
                <div class="math-expr">x = (−1)<sup>S</sup> × (1.M)<sub>2</sub> × 2<sup>E − Bias</sup></div>
              </div>
              <div class="fv-vars">
                <span class="var-chip"><strong>binary32 (float):</strong> 1S | 8E (Bias=127) | 23M</span>
                <span class="var-chip"><strong>binary64 (double):</strong> 1S | 11E (Bias=1023) | 52M</span>
                <span class="var-chip"><strong>E toàn 1, M = 0:</strong> ±∞</span>
                <span class="var-chip"><strong>E toàn 1, M ≠ 0:</strong> NaN</span>
              </div>
            </div>
            <div class="worked-example">
              <div class="we-head">🧪 Ví dụ minh họa — Giải mã số thực IEEE 754 32-bit (BT số 2 P1 Bài 3e)</div>
              <div class="we-problem">Giải mã chuỗi 32-bit: <code>0 10000010 01001000000000000000000</code> sang số thập phân.</div>
              <ol class="we-steps">
                <li><strong>Bit dấu S = 0</strong> ⇒ số dương (+).</li>
                <li><strong>Trường mũ E = 10000010<sub>2</sub> = 130</strong> ⇒ số mũ thực e = E − 127 = <strong>+3</strong>.</li>
                <li><strong>Phần định trị (1.M)<sub>2</sub>:</strong> 1.01001<sub>2</sub> × 2<sup>3</sup> = 1010.01<sub>2</sub> = 8 + 2 + 0.25 = <strong>+10.25</strong>!</li>
              </ol>
              <div class="we-ans">Kết quả: +10.25</div>
            </div>`
        },
        {
          heading: '4. Mã BCD, Excess-3, Mã Gray (Encoder), Khoảng cách Hamming & Hamming(7,4)',
          ref: 'Trang 40–68 - L8 & Bài tập số 2 (Phần I Bài 4)',
          html: `
            <table class="data-table">
              <thead><tr><th>Loại mã số</th><th>Quy tắc mã hóa &amp; Công thức</th><th>Ứng dụng thực tế</th></tr></thead>
              <tbody>
                <tr><td><strong>BCD 8421</strong></td><td>Mỗi chữ số 0–9 dùng 4 bit (<code>1010–1111</code> cấm). Cộng &gt; 9 phải <strong>cộng bù +6 (0110)</strong>.</td><td>Hiển thị LED 7 đoạn, đồng hồ số, PLC.</td></tr>
                <tr><td><strong>Excess-3 (XS-3)</strong></td><td>Cộng thêm 3 vào mỗi chữ số thập phân (tự bù 9).</td><td>Mạch tính toán thập phân cổ điển.</td></tr>
                <tr><td><strong>Mã Gray</strong></td><td>2 trạng thái kề nhau chỉ khác đúng <strong>1 bit</strong> (G<sub>i</sub> = B<sub>i+1</sub> ⊕ B<sub>i</sub>; ngược lại B<sub>i</sub> = B<sub>i+1</sub> ⊕ G<sub>i</sub>).</td><td><strong>Đĩa Encoder quang học</strong> chống lỗi đọc biên &amp; trục Bìa Karnaugh!</td></tr>
                <tr><td><strong>Hamming(7,4)</strong></td><td>Phát hiện d lỗi: <strong>d<sub>min</sub> ≥ d+1</strong>; sửa c lỗi: <strong>d<sub>min</sub> ≥ 2c+1</strong>. Bit P ở vị trí 1, 2, 4.</td><td>Tự phát hiện &amp; sửa 1 bit lỗi theo hội chứng <code>(P<sub>4</sub>P<sub>2</sub>P<sub>1</sub>)<sub>2</sub></code> trong RAM ECC.</td></tr>
              </tbody>
            </table>`
        }
      ],
      quiz: [
        // 10 Lý thuyết
        { type: 'theory', q: '[BT số 2 - P1 Bài 6e] Tại sao cấu trúc đầu ra Ba trạng thái (Tri-State: 0, 1, Z) được dùng cho các thiết bị nối chung đường Bus?', options: ['Tăng điện áp lên 3 mức', 'Trạng thái tổng trở cao (Z) cô lập thiết bị không hoạt động khỏi Bus, tránh xung đột ngắn mạch', 'Giảm số lượng dây nguồn', 'Thay thế Flip-Flop'], ans: 1, exp: 'Trạng thái Z (High-Impedance) ngắt điện ngõ ra khỏi Bus để chỉ 1 thiết bị phát tại một thời điểm (Bài tập số 2 P1 Bài 6e).' },
        { type: 'theory', q: '[BT số 2 - P1 Bài 6f] Điều gì xảy ra nếu nối trực tiếp hai đầu ra đẩy–kéo (Push-Pull) với nhau khi một đầu xuất mức 1 và đầu kia xuất mức 0?', options: ['Tạo thành cổng AND tự động', 'Xảy ra xung đột ngắn mạch dòng lớn giữa V_DD và GND qua PMOS (bên 1) và NMOS (bên 0), dễ gây hỏng IC', 'Ngõ ra ổn định ở 2.5 V an toàn', 'Không có dòng điện nào chảy qua'], ans: 1, exp: 'Phải thay bằng ngõ ra Open-Drain (có Pull-up) hoặc Tri-State (chỉ 1 đầu Enable) (Bài tập số 2 P1 Bài 6f).' },
        { type: 'theory', q: 'Trong chuẩn IEEE 754, tổ hợp trường số mũ E toàn bit 1 và trường phần phân số M khác 0 biểu diễn giá trị gì?', options: ['Số không (±0)', 'Vô cùng (±Infinity)', 'NaN (Not a Number)', 'Số dưới chuẩn (Subnormal)'], ans: 2, exp: 'E toàn 1 & M=0 là ±∞; E toàn 1 & M≠0 là NaN (Trang 36 - L8).' },
        { type: 'theory', q: 'Khi cộng hai số nguyên có dấu 8-bit theo mã bù 2, hiện tượng tràn số (Overflow) xảy ra khi:', options: ['Cộng hai số CÙNG DẤU nhưng kết quả nhận được có DẤU NGƯỢC LẠI', 'Luôn xảy ra khi có bit nhớ thoát ra MSB', 'Cộng hai số trái dấu', 'Kết quả bằng 0'], ans: 0, exp: 'Tràn bù 2 chỉ xảy ra khi (+)+(+)=(−) hoặc (−)+(−)=(+) (Trang 26, 30 - L8).' },
        { type: 'theory', q: 'Theo định lý Khoảng cách Hamming, để một bộ mã SỬA ĐƯỢC tối đa c = 2 bit lỗi, khoảng cách Hamming tối thiểu d_min phải bằng:', options: ['d_min ≥ 2', 'd_min ≥ 3', 'd_min ≥ 4', 'd_min ≥ 5'], ans: 3, exp: 'Sửa c lỗi yêu cầu d_min ≥ 2c + 1 = 5 (Trang 59 - L8).' },
        { type: 'theory', q: '[BT số 2 - P1 Bài 4g] Trong các chuỗi 12-bit sau, chuỗi nào KHÔNG HỢP LỆ theo chuẩn mã BCD 8421?', options: ['1001 0101 0011', '0111 1010 0010', '0010 1000 0001', '0000 1001 0100'], ans: 1, exp: 'Nhóm giữa 1010 = 10 > 9 không hợp lệ trong mã BCD 8421 (Bài tập số 2 P1 Bài 4g).' },
        { type: 'theory', q: 'Vì sao đầu ra chuẩn 5V TTL (V_OH = 2.4 V) KHÔNG tương thích khi nối trực tiếp vào ngõ vào 5V CMOS (V_IH = 3.15 V)?', options: ['Vì V_OH(TTL) = 2.4 V < V_IH(CMOS) = 3.15 V nên không đảm bảo nhận đúng mức logic 1', 'Vì TTL dùng nguồn âm', 'Vì CMOS không có ngưỡng V_IH', 'Vì dòng vào CMOS quá lớn'], ans: 0, exp: 'Điều kiện tương thích mức HIGH bắt buộc V_OH(driver) ≥ V_IH(receiver) (Trang 12 - L8).' },
        { type: 'theory', q: 'Ưu điểm lớn nhất của mã Bù 2 (2\'s Complement) so với Dấu–lượng và Bù 1 trong máy tính số là gì?', options: ['Chỉ có duy nhất một biểu diễn cho số 0 và phép trừ thực hiện trực tiếp bằng bộ cộng nhị phân', 'Biểu diễn được số thực dấu phẩy động', 'Không bao giờ bị tràn số', 'Chỉ dùng cho số dương'], ans: 0, exp: 'Bù 2 loại bỏ số −0 dư thừa và thống nhất phần cứng cộng/trừ (Trang 30–31 - L8).' },
        { type: 'theory', q: 'Ưu điểm của Mã Gray trong đĩa mã hóa góc (Rotary Optical Encoder) là gì?', options: ['Giữa hai vạch liền kề chỉ có đúng 1 bit thay đổi, loại trừ sai số đọc trạng thái trung gian tại biên', 'Tiết kiệm một nửa số bit', 'Dễ làm phép nhân hơn nhị phân', 'Phát hiện được 3 lỗi bit'], ans: 0, exp: 'Mã Gray là mã thay đổi tối thiểu (1 bit mỗi bước) (Trang 50–51 - L8).' },
        { type: 'theory', q: 'Mạch Schmitt Trigger khác cổng logic thông thường ở điểm cốt lõi nào giúp chống nhiễu tốt trên tín hiệu vào biến thiên chậm?', options: ['Có hai ngưỡng chuyển trạng thái khác nhau (độ trễ Hysteresis V_T+ và V_T−)', 'Không cần nguồn V_DD', 'Có 3 trạng thái đầu ra Z', 'Chỉ hoạt động ở tần số 50 Hz'], ans: 0, exp: 'Vòng trễ Hysteresis giữa V_T+ và V_T− loại bỏ dao động nhiều lần do nhiễu (Trang 11 - L8).' },
        // 10 Bài tập (từ Bài tập số 2 Phần I & L8!)
        { type: 'exercise', svg: { fn: 'noiseMarginDiagram', args: { voh: '4.4 V', vih: '3.5 V', vil: '1.5 V', vol: '0.4 V' } }, q: '[BT số 2 - P1 Bài 5a, c] Quan sát biểu đồ mức áp trên (V_OH=4.4 V, V_OL=0.4 V, V_IH=3.5 V, V_IL=1.5 V) và I_OH=4 mA, I_OL=8 mA, I_IH=40 µA, I_IL=0.4 mA. Giá trị NM_H, NM_L và Fan-out là:', options: ['NM_H = 0.9 V ; NM_L = 1.1 V ; Fan-out = 20', 'NM_H = 1.1 V ; NM_L = 0.9 V ; Fan-out = 100', 'NM_H = 2.9 V ; NM_L = 0.9 V ; Fan-out = 20', 'NM_H = 0.9 V ; NM_L = 1.1 V ; Fan-out = 10'], ans: 0, exp: 'NM_H = 4.4−3.5 = 0.9 V; NM_L = 1.5−0.4 = 1.1 V; Fan-out = min(4mA/40µA=100, 8mA/0.4mA=20) = 20 (BT2 P1 Bài 5a,c).' },
        { type: 'exercise', q: '[BT số 2 - P1 Bài 1c] Chuyển đổi số nhị phân (101101.101)_2 sang hệ thập phân ta được:', options: ['45.625', '43.5', '45.375', '53.625'], ans: 0, exp: '32 + 8 + 4 + 1 + 0.5 + 0.125 = 45.625 (BT2 P1 Bài 1c).' },
        { type: 'exercise', q: '[BT số 2 - P1 Bài 1e] Thực hiện phép trừ trực tiếp trong hệ thập lục phân: (A7F)_16 − (3B8)_16 bằng:', options: ['(6C7)_16', '(7C7)_16', '(6B7)_16', '(6D7)_16'], ans: 0, exp: 'F−8=7; 7−B (mượn 16): 23−11=12(C); (A−1)−3 = 9−3 = 6 ⇒ (6C7)_16 (BT2 P1 Bài 1e).' },
        { type: 'exercise', q: '[BT số 2 - P1 Bài 2c] Số nhị phân 8-bit 11010110 biểu diễn theo (Không dấu / Bù 2) lần lượt có giá trị thập phân là:', options: ['214 / −42', '214 / −86', '172 / −42', '214 / −41'], ans: 0, exp: 'Không dấu = 214; Bù 2 = 214 − 256 = −42 (BT2 P1 Bài 2c).' },
        { type: 'exercise', q: '[BT số 2 - P1 Bài 3e] Giải mã chuỗi IEEE 754 binary32: 0100 0001 0010 0100 0000 0000 0000 0000 sang thập phân:', options: ['10.25', '12.5', '−10.25', '5.125'], ans: 0, exp: 'S=0, E=130 ⇒ mũ 3; 1.M = 1.01001_2 ⇒ 1010.01_2 = 10.25 (BT2 P1 Bài 3e).' },
        { type: 'exercise', q: '[BT số 2 - P1 Bài 4d] Chuyển đổi chuỗi mã Gray 8-bit 11010110 sang nhị phân thông thường và thập phân:', options: ['10011011_2 = 155', '11010110_2 = 214', '10110100_2 = 180', '10011010_2 = 154'], ans: 0, exp: 'B_7=1; B_6=0; B_5=0; B_4=1; B_3=1; B_2=0; B_1=1; B_0=1 ⇒ 10011011_2 = 155 (BT2 P1 Bài 4d).' },
        { type: 'exercise', q: '[BT số 2 - P1 Bài 5b] Một cổng logic có t_PLH = 14 ns, t_PHL = 7 ns. Thời gian trễ trung bình t_pd của 1 cổng và tổng trễ khi tín hiệu đi qua 4 tầng cổng giống nhau là:', options: ['t_pd = 10.5 ns ; tổng 4 tầng = 42.0 ns', 't_pd = 21.0 ns ; tổng 4 tầng = 84.0 ns', 't_pd = 7.0 ns ; tổng 4 tầng = 28.0 ns', 't_pd = 14.0 ns ; tổng 4 tầng = 56.0 ns'], ans: 0, exp: 't_pd = (14 + 7)/2 = 10.5 ns ⇒ qua 4 tầng: 4 × 10.5 = 42.0 ns (BT2 P1 Bài 5b).' },
        { type: 'exercise', q: '[BT số 2 - P1 Bài 5d] Một ngõ ra cực máng hở (Open-Drain) dùng trở kéo lên R = 3 kΩ lên V_DD = 5 V, điện áp mức thấp V_OL = 0.2 V. Dòng điện qua điện trở khi transistor dẫn là:', options: ['1.60 mA', '1.67 mA', '0.60 mA', '2.40 mA'], ans: 0, exp: 'I = (V_DD − V_OL) / R = (5 − 0.2) / 3 kΩ = 4.8 / 3 = 1.60 mA (BT2 P1 Bài 5d).' },
        { type: 'exercise', q: '[BT số 2 - P1 Bài 5f] Một mạch CMOS có C_L = 40 pF, V_DD = 5 V, tần số f = 10 MHz, hệ số hoạt động α = 0.5. Công suất tiêu thụ động P = α · C_L · V_DD^2 · f bằng:', options: ['5.0 mW', '10.0 mW', '2.5 mW', '20.0 mW'], ans: 0, exp: 'P = 0.5 × 40×10^-12 × 25 × 10×10^6 = 5×10^-3 W = 5.0 mW (BT2 P1 Bài 5f).' },
        { type: 'exercise', q: 'Trong mã sửa lỗi Hamming(7,4) kiểm tra chẵn, khi giải mã thấy nhóm P_1 sai (1), P_2 đúng (0), P_4 sai (1). Bit bị lỗi nằm ở vị trí thứ mấy?', options: ['Vị trí 5 (bit dữ liệu D_5)', 'Vị trí 3', 'Vị trí 6', 'Vị trí 7'], ans: 0, exp: 'Vị trí lỗi = (P_4 P_2 P_1)_2 = (101)_2 = 5 (Trang 68 - L8).' }
      ]
    },

    // ==================== BÀI 9 ====================
    {
      id: 'ch2-b9',
      chapter: 2,
      chapterTitle: 'Chương 2: Điện tử số',
      code: 'Bài 9',
      title: 'Mạch Logic Tổ hợp, Đại số Boolean & Bìa Karnaugh',
      sourceFile: 'Lecture 9 - Digital Electronics - Cont.pdf (L9)',
      duration: '35 phút',
      summary: 'Thiết kế cổng CMOS NAND/NOR, Đại số Boolean & De Morgan, SOP/POS chuẩn tắc, Bìa Karnaugh 2–4 biến & Don\'t care, Mạch toàn NAND/NOR, MUX/DEMUX, Priority Encoder, Decoder, Bộ cộng/trừ 4-bit & PLA.',
      sections: [
        {
          heading: '1. Cấu tạo Cổng CMOS (Pull-up PMOS / Pull-down NMOS) & 12 Định luật Boolean',
          ref: 'Trang 3–25 - L9 & Bài tập số 2 (Phần II Bài 1–2)',
          html: `
            <div class="diagram-slot" data-svg="cmosGateDiagram"></div>
            <p>Cổng logic CMOS k ngõ vào luôn gồm <strong>2k MOSFET</strong> đối ngẫu (k PMOS kéo lên + k NMOS kéo xuống): với <strong>NAND</strong> thì PMOS song song, NMOS nối tiếp; với <strong>NOR</strong> thì PMOS nối tiếp, NMOS song song. Vì không có nhánh nối thẳng V<sub>DD</sub>–GND ở trạng thái tĩnh, công suất tĩnh gần như bằng 0!</p>
            <table class="data-table">
              <thead><tr><th>Định lý Boolean cốt lõi</th><th>Dạng Tích (AND)</th><th>Dạng Tổng (OR)</th></tr></thead>
              <tbody>
                <tr><td>Đồng nhất / Phần tử 0</td><td>A·1 = A ; A·0 = 0</td><td>A + 0 = A ; A + 1 = 1</td></tr>
                <tr><td>Lũy đẳng &amp; Bù</td><td>A·A = A ; A·${M.bar('A')} = 0</td><td>A + A = A ; A + ${M.bar('A')} = 1</td></tr>
                <tr><td>Phân phối</td><td>A(B + C) = AB + AC</td><td>(A + B)(A + C) = A + BC</td></tr>
                <tr><td><strong>Kế thừa / Hấp thụ (Rất hay thi!)</strong></td><td>A(A + B) = A</td><td><strong>A + AB = A</strong> ; <strong>A + ${M.bar('A')}B = A + B</strong></td></tr>
                <tr><td><strong>Kết hợp &amp; Đồng thuận (Consensus)</strong></td><td>AB + A${M.bar('B')} = A ; <strong>AB + ${M.bar('A')}C + BC = AB + ${M.bar('A')}C</strong></td><td>(A+B)(A+${M.bar('B')}) = A</td></tr>
                <tr><td><strong>Định lý De Morgan</strong></td><td>${M.bar('A · B')} = ${M.bar('A')} + ${M.bar('B')}</td><td>${M.bar('A + B')} = ${M.bar('A')} · ${M.bar('B')}</td></tr>
              </tbody>
            </table>
            <div class="worked-example">
              <div class="we-head">🧪 Ví dụ minh họa — Rút gọn biểu thức Boolean chuẩn Câu a Đề thi 251</div>
              <div class="we-problem">Rút gọn biểu thức: Y = (B + ${M.bar('D')})(A + C + ${M.bar('D')}).</div>
              <ol class="we-steps">
                <li><strong>Cách 1 (Phân phối tổng — siêu nhanh!):</strong> Áp dụng luật (X + Z)(Y + Z) = XY + Z với Z = ${M.bar('D')}, X = B, Y = (A + C) ⇒ Y = B(A + C) + ${M.bar('D')} = <strong>BA + BC + ${M.bar('D')}</strong>!</li>
                <li><strong>Cách 2 (Nhân tung &amp; hấp thụ):</strong> Y = BA + BC + B${M.bar('D')} + A${M.bar('D')} + C${M.bar('D')} + ${M.bar('D')} = BA + BC + ${M.bar('D')}(B + A + C + 1) = <strong>BA + BC + ${M.bar('D')}</strong>.</li>
              </ol>
              <div class="we-ans">Kết quả tối giản: Y = BA + BC + ${M.bar('D')}</div>
            </div>`
        },
        {
          heading: '2. Bìa Karnaugh 4 biến (Gập biên/4 góc) & Chuyển mạch Toàn NAND / Toàn NOR',
          ref: 'Trang 26–38 - L9 & Bài tập số 2 (Phần II Bài 3–5)',
          html: `
            <div class="diagram-slot" data-svg="kmapGroupingGuide"></div>
            <div class="step-flow">
              <div class="step-node"><span class="step-num">BƯỚC 1</span><strong>Lập Bảng sự thật</strong>16 hàng m<sub>0</sub>..m<sub>15</sub> với <strong>A là MSB</strong> (trọng số 8).</div>
              <div class="step-node"><span class="step-num">BƯỚC 2</span><strong>Điền Bìa K 4×4</strong>Cột AB &amp; hàng CD theo đúng mã <strong>Gray (00–01–11–10)</strong>!</div>
              <div class="step-node"><span class="step-num">BƯỚC 3</span><strong>Khoanh nhóm lớn nhất</strong>Cỡ 2<sup>k</sup> (8→4→2→1). Luôn kiểm tra <strong>gập biên &amp; 4 góc</strong> + tận dụng Don't care (X).</div>
              <div class="step-node"><span class="step-num">BƯỚC 4</span><strong>Đọc hàm &amp; Mạch NAND</strong>Giữ biến không đổi trong nhóm. Mạch 2 tầng <strong>SOP (AND–OR)</strong> đổi thẳng thành <strong>toàn NAND</strong>!</div>
            </div>`
        },
        {
          heading: '3. Bộ Dồn kênh (MUX) & Bộ Chia kênh (DEMUX) — Nguyên lý & Ví dụ thiết kế',
          ref: 'Trang 39–46 - L9 & Bài tập số 2 (Phần II Bài 6)',
          html: `
            <div class="diagram-slot" data-svg="muxDemuxDiagram"></div>
            <div class="key-concept-grid">
              <div class="concept-box">
                <div class="c-title">Bộ Dồn kênh — Multiplexer (MUX 2<sup>n</sup> : 1)</div>
                Hoạt động như <strong>công tắc chọn số</strong>: có <strong>2<sup>n</sup> ngõ vào dữ liệu</strong> (I<sub>0</sub>..I<sub>2<sup>n</sup>−1</sub>), <strong>n chân chọn</strong> (S<sub>n−1</sub>..S<sub>0</sub>) và <strong>1 ngõ ra duy nhất Y</strong>. Tại mỗi mã nhị phân của S, MUX nối đúng 1 kênh I<sub>k</sub> ra Y!
              </div>
              <div class="concept-box">
                <div class="c-title">Bộ Chia kênh — Demultiplexer (DEMUX 1 : 2<sup>n</sup>)</div>
                Hoạt động <strong>ngược lại với MUX</strong>: nhận <strong>1 tín hiệu vào duy nhất D<sub>in</sub></strong> và phân phối ra đúng <strong>1 trong 2<sup>n</sup> ngõ ra Y<sub>k</sub></strong> được chỉ định bởi n chân chọn (các ngõ ra còn lại bằng 0). <em>Mẹo:</em> Một bộ Decoder có chân Enable (EN) chính là DEMUX khi đưa D<sub>in</sub> vào EN!
              </div>
            </div>
            <div class="formula-visual">
              <div class="fv-head">
                <span class="fv-title">Phương trình Logic của MUX 4:1 &amp; DEMUX 1:4</span>
                <span class="fv-badge">Thiết kế hàm logic đa năng bằng MUX</span>
              </div>
              <div class="fv-eq">
                <div class="math-expr">MUX 4:1: Y = ${M.bar('S')}<sub>1</sub>${M.bar('S')}<sub>0</sub>I<sub>0</sub> + ${M.bar('S')}<sub>1</sub>S<sub>0</sub>I<sub>1</sub> + S<sub>1</sub>${M.bar('S')}<sub>0</sub>I<sub>2</sub> + S<sub>1</sub>S<sub>0</sub>I<sub>3</sub></div>
                <div class="math-expr">DEMUX 1:4: Y<sub>0</sub> = ${M.bar('S')}<sub>1</sub>${M.bar('S')}<sub>0</sub>D<sub>in</sub> ; Y<sub>1</sub> = ${M.bar('S')}<sub>1</sub>S<sub>0</sub>D<sub>in</sub> ; Y<sub>2</sub> = S<sub>1</sub>${M.bar('S')}<sub>0</sub>D<sub>in</sub> ; Y<sub>3</sub> = S<sub>1</sub>S<sub>0</sub>D<sub>in</sub></div>
              </div>
              <div class="fv-tip">💡 <strong>Quy tắc dùng MUX 2<sup>n−1</sup>:1 thực hiện hàm n biến:</strong> Nối n−1 biến đầu vào các chân chọn S; với mỗi tổ hợp của chân chọn, xét 2 hàng ứng với biến cuối (D = 0 và D = 1) để gán ngõ vào I<sub>k</sub> ∈ {<strong>0, 1, D, ${M.bar('D')}</strong>}!</div>
            </div>
            <div class="worked-example">
              <div class="we-head">🧪 Ví dụ minh họa — Thực hiện hàm 4 biến bằng MUX 8:1 (BT số 2 P2 Bài 6b)</div>
              <div class="we-problem">Cho hàm F(A, B, C, D) = ∑m(0, 2, 5, 7, 8, 10, 13, 15). Nối 3 biến A, B, C vào chân chọn S<sub>2</sub>, S<sub>1</sub>, S<sub>0</sub> của MUX 8:1. Xác định các ngõ vào dữ liệu I<sub>0</sub>..I<sub>7</sub>.</div>
              <ol class="we-steps">
                <li><strong>I<sub>0</sub> (ABC = 000 → m<sub>0</sub>, m<sub>1</sub>):</strong> D=0 ⇒ m<sub>0</sub>=1; D=1 ⇒ m<sub>1</sub>=0 ⇒ <strong>I<sub>0</sub> = ${M.bar('D')}</strong>.</li>
                <li><strong>I<sub>1</sub> (ABC = 001 → m<sub>2</sub>, m<sub>3</sub>):</strong> D=0 ⇒ m<sub>2</sub>=1; D=1 ⇒ m<sub>3</sub>=0 ⇒ <strong>I<sub>1</sub> = ${M.bar('D')}</strong>.</li>
                <li><strong>I<sub>2</sub> (ABC = 010 → m<sub>4</sub>, m<sub>5</sub>):</strong> D=0 ⇒ m<sub>4</sub>=0; D=1 ⇒ m<sub>5</sub>=1 ⇒ <strong>I<sub>2</sub> = D</strong>.</li>
                <li><strong>I<sub>3</sub> (011 → m<sub>6</sub>=0, m<sub>7</sub>=1) ⇒ I<sub>3</sub> = D</strong>; tương tự <strong>I<sub>4</sub> = ${M.bar('D')}, I<sub>5</sub> = ${M.bar('D')}, I<sub>6</sub> = D, I<sub>7</sub> = D</strong>!</li>
              </ol>
              <div class="we-ans">Kết quả: I<sub>0</sub>=I<sub>1</sub>=I<sub>4</sub>=I<sub>5</sub>=${M.bar('D')} • I<sub>2</sub>=I<sub>3</sub>=I<sub>6</sub>=I<sub>7</sub>=D</div>
            </div>`
        },
        {
          heading: '4. Bộ Giải mã (Decoder), Bộ Mã hóa Ưu tiên (Priority Encoder), Bộ cộng & PLA',
          ref: 'Trang 47–55 - L9 & Bài tập số 2 (Phần II Bài 7–9)',
          html: `
            <div class="diagram-slot" data-svg="decoderEncoderDiagram"></div>
            <table class="data-table">
              <thead><tr><th>Khối tổ hợp MSI</th><th>Chức năng &amp; Cách hoạt động</th><th>Ứng dụng thực tế</th></tr></thead>
              <tbody>
                <tr><td><strong>Decoder n → 2<sup>n</sup></strong></td><td>Biến mã nhị phân n bit thành <strong>đúng 1 ngõ ra tích cực</strong> trong 2<sup>n</sup> ngõ ra (chính là tất cả các minterm m<sub>0</sub>..m<sub>2<sup>n</sup>−1</sub>!).</td><td>Giải mã địa chỉ RAM/ROM, mạch lái LED 7 đoạn (7447/4511), tạo bất kỳ hàm SOP nào bằng <strong>Decoder + cổng OR</strong>!</td></tr>
                <tr><td><strong>Encoder 2<sup>n</sup> → n</strong></td><td>Ngược lại Decoder: 2<sup>n</sup> ngõ vào → xuất mã nhị phân n bit. <em>Hạn chế:</em> sai nếu bật 2 ngõ vào cùng lúc!</td><td>Bàn phím đơn giản (chỉ nhấn 1 phím).</td></tr>
                <tr><td><strong>Priority Encoder</strong></td><td>Gán thứ tự ưu tiên (I<sub>3</sub> &gt; I<sub>2</sub> &gt; I<sub>1</sub> &gt; I<sub>0</sub>): khi nhiều ngõ vào = 1, chỉ mã hóa ngõ có <strong>ưu tiên cao nhất</strong>; thêm cờ <strong>Valid (V = 1)</strong> để phân biệt I<sub>0</sub> = 1 với trường hợp tất cả = 0!</td><td>Bộ điều khiển ngắt CPU (Interrupt Controller), hệ thống cảnh báo lỗi công nghiệp theo mức độ nguy cấp.</td></tr>
                <tr><td><strong>Full Adder &amp; Cộng/Trừ 4-bit</strong></td><td>S = A ⊕ B ⊕ C<sub>in</sub> ; C<sub>out</sub> = AB + AC<sub>in</sub> + BC<sub>in</sub>. Đưa chân <strong>SUB</strong> vào C<sub>in0</sub> và cổng XOR với từng bit B để trừ bằng <strong>Bù 2</strong>! CLA nhanh hơn RCA.</td><td>Khối tính toán ALU trong vi điều khiển &amp; CPU.</td></tr>
                <tr><td><strong>PLA (Mảng Logic)</strong></td><td>Mảng AND lập trình được + Mảng OR lập trình được → <strong>chia sẻ chung</strong> các tích (product terms) cho nhiều hàm cùng lúc.</td><td>Tối ưu diện tích chip khi thiết kế hệ nhiều ngõ ra.</td></tr>
              </tbody>
            </table>
            <div class="worked-example">
              <div class="we-head">🧪 Ví dụ minh họa — Dùng Decoder 3→8 tạo hàm logic &amp; Kiểm tra Priority Encoder 4→2</div>
              <div class="we-problem">1) Thực hiện F(A, B, C) = ∑m(1, 2, 5, 7) bằng Decoder 3→8 và 1 cổng OR. 2) Với Priority Encoder 4→2 (I<sub>3</sub> ưu tiên cao nhất), xác định (Y<sub>1</sub>Y<sub>0</sub>, V) khi I<sub>3</sub>I<sub>2</sub>I<sub>1</sub>I<sub>0</sub> = 1010 và khi = 0000.</div>
              <ol class="we-steps">
                <li><strong>Decoder 3→8 + OR:</strong> Vì 8 ngõ ra Y<sub>0</sub>..Y<sub>7</sub> của Decoder chính là m<sub>0</sub>..m<sub>7</sub>, chỉ cần nối 4 chân <strong>Y<sub>1</sub>, Y<sub>2</sub>, Y<sub>5</sub>, Y<sub>7</sub></strong> vào một cổng <strong>OR 4 ngõ vào</strong> ⇒ F = Y<sub>1</sub> + Y<sub>2</sub> + Y<sub>5</sub> + Y<sub>7</sub>!</li>
                <li><strong>Priority Encoder:</strong> Khi I<sub>3</sub>I<sub>2</sub>I<sub>1</sub>I<sub>0</sub> = 1010, do I<sub>3</sub> = 1 có quyền ưu tiên cao nhất (bỏ qua I<sub>1</sub>) ⇒ <strong>Y<sub>1</sub>Y<sub>0</sub> = 11, V = 1</strong>. Khi 0000 (không có yêu cầu nào) ⇒ <strong>V = 0</strong> (Y<sub>1</sub>Y<sub>0</sub> là Don't care XX).</li>
              </ol>
              <div class="we-ans">Kết quả: F = OR(Y<sub>1</sub>, Y<sub>2</sub>, Y<sub>5</sub>, Y<sub>7</sub>) • Priority Enc: (11, V=1) và (XX, V=0)</div>
            </div>`
        }
      ],
      quiz: [
        // 10 Lý thuyết
        { type: 'theory', svg: { fn: 'cmosGateDiagram' }, q: '[BT số 2 - P2 Bài 1d] Cổng NAND 3 đầu vào bằng công nghệ CMOS cần bao nhiêu transistor và mắc thế nào?', options: ['6 transistor: 3 PMOS song song (pull-up) và 3 NMOS nối tiếp (pull-down)', '6 transistor: 3 PMOS nối tiếp và 3 NMOS song song', '3 transistor', '4 transistor'], ans: 0, exp: 'NAND k đầu vào cần 2k transistor: k PMOS song song + k NMOS nối tiếp (Trang 9 - L9 & BT2 P2 Bài 1d).' },
        { type: 'theory', q: '[BT số 2 - P2 Bài 2d] Theo định lý Đồng thuận (Consensus), biểu thức F = AB + ĀC + BC rút gọn thành:', options: ['AB + ĀC', 'AB + BC', 'A + B + C', 'ABC'], ans: 0, exp: 'Số hạng BC là số hạng đồng thuận dư thừa (Trang 21 - L9).' },
        { type: 'theory', q: 'Để chuyển mạch tổ hợp 2 tầng SOP (AND–OR) sang mạch CHỈ dùng cổng NAND 2 đầu vào, ta thực hiện:', options: ['Thay trực tiếp cả cổng AND và cổng OR bằng cổng NAND (nhờ De Morgan 2 lần)', 'Thay tất cả bằng cổng NOR', 'Không thể làm bằng cổng NAND', 'Đổi AND thành XOR'], ans: 0, exp: 'AB + CD = ((AB)̄ · (CD)̄)̄ → 2 tầng NAND–NAND (Trang 24, 34 - L9).' },
        { type: 'theory', q: '[BT số 2 - P2 Bài 8b] Trong mạch Cộng/Trừ nhị phân 4-bit dùng Full Adder với tín hiệu SUB (0 = cộng, 1 = trừ A − B), tín hiệu SUB nối vào đâu?', options: ['Nối SUB vào C_in của tầng LSB và qua cổng XOR với từng bit của B để tạo bù 2 khi SUB = 1', 'Nối SUB vào từng bit của A', 'Chỉ nối vào C_out', 'Nối qua cổng AND với B'], ans: 0, exp: 'SUB = 1 ⇒ B ⊕ 1 = B̄ và cộng C_in = 1 ⇒ tạo −B theo bù 2 (BT2 P2 Bài 8b).' },
        { type: 'theory', q: 'Ưu điểm lớn nhất của PLA (Programmable Logic Array) khi thực hiện đồng thời nhiều hàm logic là:', options: ['Chia sẻ chung các tích (product terms) trong mảng AND lập trình được', 'Không cần cổng OR', 'Chỉ thực hiện được 1 hàm', 'Không dùng nguồn điện'], ans: 0, exp: 'PLA tối ưu chia sẻ các implicant dùng chung giữa nhiều ngõ ra (Trang 53–55 - L9).' },
        { type: 'theory', q: 'Khi nào viết hàm logic ở dạng POS (Product of Sums) cho biểu thức chuẩn tắc ngắn gọn hơn dạng SOP (Sum of Products)?', options: ['Khi cột ngõ ra trong bảng chân trị có ít giá trị 0 hơn số giá trị 1', 'Khi có ít giá trị 1 hơn số giá trị 0', 'Luôn luôn ngắn hơn SOP', 'Chỉ khi có 2 biến'], ans: 0, exp: 'Mỗi hàng 0 ứng với 1 maxterm; ít hàng 0 thì POS chuẩn tắc ngắn hơn (Trang 17 - L9).' },
        { type: 'theory', q: 'Trên bìa Karnaugh 4 biến (A, B, C, D), một nhóm hình chữ nhật hợp lệ gồm 8 ô số 1 sẽ cho ra số hạng tích có mấy biến?', options: ['1 biến (loại bỏ 3 biến)', '2 biến', '3 biến', '4 biến'], ans: 0, exp: 'Nhóm 2^k ô triệt tiêu k biến; 8 = 2^3 ⇒ loại 3 biến, còn 4 − 3 = 1 biến (Trang 27 - L9).' },
        { type: 'theory', q: 'So sánh Bộ cộng nối tiếp (RCA — Ripple-Carry Adder) và Bộ cộng nhìn trước bit nhớ (CLA — Carry-Lookahead Adder):', options: ['CLA tính song song bit nhớ nhờ tín hiệu Generate (G_i) và Propagate (P_i) nên nhanh hơn RCA nhiều', 'RCA nhanh hơn CLA', 'CLA không cần cổng logic', 'Cả hai có tốc độ bằng nhau'], ans: 0, exp: 'CLA khắc phục độ trễ lan truyền bit nhớ nối tiếp của RCA (Trang 52 - L9).' },
        { type: 'theory', q: 'Một mạch Decoder n-to-2^n (ví dụ 3:8) tạo ra tập tín hiệu gì ở 2^n ngõ ra của nó?', options: ['Toàn bộ 2^n minterm của n biến ngõ vào (chỉ cần thêm cổng OR để thực hiện bất kỳ hàm SOP nào)', 'Mã Gray 3 bit', 'Tín hiệu đồng hồ CLK', 'Điện áp tương tự'], ans: 0, exp: 'Mỗi ngõ ra của Decoder ứng với 1 minterm duy nhất (Trang 50 - L9).' },
        { type: 'theory', q: 'Mạch đèn cầu thang bật/tắt bằng 2 công tắc độc lập A và B (bật bất kỳ công tắc nào cũng đảo trạng thái đèn) tương ứng với cổng logic nào?', options: ['Cổng XOR (Y = A ⊕ B)', 'Cổng AND (Y = AB)', 'Cổng OR (Y = A + B)', 'Cổng NAND'], ans: 0, exp: 'Đèn sáng khi A ≠ B → hàm XOR (Trang 11 - L9).' },
        // 10 Bài tập (từ Đề 251, BT số 2 Phần II & L9!)
        { type: 'exercise', q: '[Đề 251 - Câu a] Rút gọn biểu thức đại số Boolean: Y = (B + D̄)(A + C + D̄):', options: ['Y = BA + BC + D̄', 'Y = A + B + C + D̄', 'Y = B·D̄ + AC', 'Y = ABC + D̄'], ans: 0, exp: 'Phân phối ra BA + BC + BD̄ + D̄A + D̄C + D̄; dùng kế thừa XD̄ + D̄ = D̄ ⇒ Y = BA + BC + D̄ (Đề 251 Câu a).' },
        { type: 'exercise', q: '[BT số 2 - P2 Bài 2b] Áp dụng De Morgan rút gọn F_4 = (Ā + B̄ + (CD)̄)̄ ta được:', options: ['A·B·C·D', 'A + B + C + D', 'Ā·B̄·C·D', 'AB + CD'], ans: 0, exp: 'De Morgan + phủ định kép ⇒ A·B·C·D (BT2 P2 Bài 2b).' },
        { type: 'exercise', q: '[BT số 2 - P2 Bài 4c] Tối giản hàm H(A,B,C,D) = ∑m(1,3,5,7,9,11) + d(0,2,4) bằng bìa Karnaugh:', options: ['H = Ā·D + B̄·D', 'H = D', 'H = Ā + B̄', 'H = B·D'], ans: 0, exp: 'Nhóm {1,3,5,7}=ĀD và nhóm {1,3,9,11}=B̄D ⇒ H = ĀD + B̄D (BT2 P2 Bài 4c).' },
        { type: 'exercise', q: '[BT số 2 - P2 Bài 6b] Thực hiện F(A,B,C,D) = ∑m(0,2,5,7,8,10,13,15) bằng MUX 8:1 với chân chọn ABC. Ngõ vào dữ liệu I_0 (ABC=000) và I_2 (ABC=010) là:', options: ['I_0 = D̄ ; I_2 = D', 'I_0 = 1 ; I_2 = 0', 'I_0 = D ; I_2 = D̄', 'I_0 = 0 ; I_2 = 1'], ans: 0, exp: 'ABC=000 (m0=1, m1=0) ⇒ I_0 = D̄; ABC=010 (m4=0, m5=1) ⇒ I_2 = D (BT2 P2 Bài 6b).' },
        { type: 'exercise', q: '[BT số 2 - P2 Bài 4a] Hàm F(A,B,C,D) = ∑m(0,1,2,3,8,9,10,14) có phương trình tối giản K-Map là:', options: ['F = ĀB̄ + B̄C̄ + B̄D̄ + ACD̄', 'F = B̄ + ACD̄', 'F = ĀB̄ + AD̄', 'F = B̄C̄ + CD̄'], ans: 0, exp: '4 nhóm phủ hết ô 1 (m11=0 nên không lấy được cột B̄): ĀB̄ + B̄C̄ + B̄D̄ + ACD̄ (BT2 P2 Bài 4a).' },
        { type: 'exercise', q: '[BT số 2 - P2 Bài 10b] Hệ kiểm soát truy cập: mở cửa (Y=1) khi có yêu cầu (R=1) VÀ (mã hợp lệ V=1 HOẶC quyền quản trị A=1), nhưng khi khóa bảo vệ bật (L=1) thì không mở. Biểu thức đúng là:', options: ['Y = R · (V + A) · L̄', 'Y = R + V + A + L̄', 'Y = R · V · A · L', 'Y = (R + V) · A · L̄'], ans: 0, exp: 'R=1 AND (V=1 OR A=1) AND L=0 ⇒ Y = R(V + A)L̄ (BT2 P2 Bài 10b).' },
        { type: 'exercise', q: '[BT số 2 - P2 Bài 10a] Phòng thí nghiệm phải NGẮT thiết bị (S = 1) khi có khói (K = 1) HOẶC khi đồng thời có nhiệt độ cao (T = 1) VÀ cửa mở (C = 1). Biểu thức logic ngắt thiết bị là:', options: ['S = K + T·C', 'S = K·T·C', 'S = (K + T)·C', 'S = K̄ + T·C'], ans: 0, exp: 'S = K OR (T AND C) = K + TC (BT2 P2 Bài 10a).' },
        { type: 'exercise', q: '[BT số 2 - P2 Bài 9a] Tối giản hàm F_1(A,B,C,D) = ∑m(1,3,7,9,11,15) bằng bìa Karnaugh ta được:', options: ['F_1 = B̄D + CD', 'F_1 = D', 'F_1 = ĀD + BD', 'F_1 = BC + D'], ans: 0, exp: 'Nhóm {1,3,9,11}=B̄D và nhóm {3,7,11,15}=CD ⇒ F_1 = B̄D + CD (BT2 P2 Bài 9a).' },
        { type: 'exercise', q: '[BT số 2 - P2 Bài 7a] Trong bộ mã hóa ưu tiên 4:2 (I_3 ưu tiên cao nhất, ngõ ra Y_1 Y_0 và bit Valid), khi đồng thời có I_3 = 1, I_1 = 1 và I_2 = I_0 = 0 thì ngõ ra (Y_1 Y_0, Valid) bằng:', options: ['(11, Valid = 1)', '(01, Valid = 1)', '(10, Valid = 1)', '(00, Valid = 0)'], ans: 0, exp: 'I_3 có mức ưu tiên cao nhất nên mã ra là 3 = 11_2 bất kể I_1 = 1 (BT2 P2 Bài 7a).' },
        { type: 'exercise', q: '[Slide Trang 22 - L9] Rút gọn biểu thức đại số Boolean Y = AB + A·B̄·C + AC:', options: ['Y = A(B + C)', 'Y = A + B + C', 'Y = ABC', 'Y = B + C'], ans: 0, exp: 'Y = AB + AC(B̄ + 1) = AB + AC = A(B + C) (Trang 22 - L9).' }
      ]
    },

    // ==================== BÀI 10 ====================
    {
      id: 'ch2-b10',
      chapter: 2,
      chapterTitle: 'Chương 2: Điện tử số',
      code: 'Bài 10',
      title: 'Mạch Logic Tuần tự, Flip-Flop, Bộ đếm, Timing & FSM',
      sourceFile: 'Lecture 10 - Digital Electronics - Cont.pdf (L10)',
      duration: '35 phút',
      summary: 'Chốt SR/D & Chống dội phím, Flip-Flop D/JK/T & Bảng kích thích, Bộ đếm Ripple/Synchronous/MOD-m, Bộ chia tần, Thanh ghi dịch, Ràng buộc Setup/Hold/Clock Skew & Máy trạng thái Moore/Mealy.',
      sections: [
        {
          heading: '1. Định nghĩa rõ Flip-Flop, Phân biệt Latch vs. Flip-Flop & 4 Loại Flip-Flop',
          ref: 'Trang 3–24 - L10 & Bài tập số 2 (Phần III Bài 1–3)',
          html: `
            <div class="diagram-slot" data-svg="latchVsFlipFlopDiagram"></div>
            <p><strong>Mạch logic tuần tự (Sequential Circuit)</strong> là mạch <em>có trí nhớ</em>: ngõ ra không chỉ phụ thuộc ngõ vào hiện tại mà còn phụ thuộc trạng thái đã lưu trước đó nhờ các phần tử nhớ 1-bit là <strong>Latch (Chốt)</strong> và <strong>Flip-Flop (Mạch lật)</strong>:</p>
            <div class="key-concept-grid">
              <div class="concept-box">
                <div class="c-title">Chốt (Latch) là gì? — Nhạy theo MỨC (Level-Sensitive)</div>
                • Cấu tạo cơ bản nhất là <strong>SR Latch</strong> (2 cổng NOR hoặc NAND nối chéo hồi tiếp) có 2 trạng thái bền vững lưu được đúng <strong>1 bit (0 hoặc 1)</strong>.<br>
                • Với <strong>D Latch</strong> có chân cho phép E (Enable): suốt thời gian <strong>E = 1</strong>, ngõ ra Q bám tức thì theo mọi thay đổi của D (gọi là <em>trong suốt</em>); khi E = 0 thì chốt giữ giá trị cuối.<br>
                • <em>Ứng dụng hay dùng:</em> <strong>Chống dội phím cơ khí (Switch Debouncing)</strong> và mạch START/STOP ưu tiên STOP (S = START·${M.bar('STOP')}, R = STOP).
              </div>
              <div class="concept-box">
                <div class="c-title">Flip-Flop là gì? — Nhạy theo CẠNH (Edge-Triggered)</div>
                • Là phần tử nhớ 1-bit được tạo bằng cách ghép nối tiếp <strong>2 tầng Latch (Master – Slave)</strong> ngược pha xung nhịp.<br>
                • Nhờ đó Flip-Flop <strong>CHỈ chụp giá trị ngõ vào tại đúng khoảnh khắc cạnh lên (↑) hoặc cạnh xuống (↓) của xung CLK</strong> (ký hiệu hình tam giác <code>&gt;</code>), rồi khóa chặt Q suốt cả chu kỳ — loại bỏ hoàn toàn sai số nhiễu giữa chu kỳ!<br>
                • <strong>Chân bất đồng bộ PRE (Preset) &amp; CLR (Clear):</strong> quyền ưu tiên <strong>cao hơn cả D và CLK</strong>, lập tức ép Q = 1 hoặc Q = 0 ngay khi kích hoạt (VD: IC 74HC74).
              </div>
            </div>
            <table class="data-table">
              <thead><tr><th>Loại Flip-Flop</th><th>Hoạt động cụ thể khi có cạnh CLK</th><th>Phương trình đặc trưng Q<sub>n+1</sub></th><th>Bảng kích thích (0→0 / 0→1 / 1→0 / 1→1)</th></tr></thead>
              <tbody>
                <tr><td><strong>D Flip-Flop</strong></td><td>D = 0 → Q = 0; D = 1 → Q = 1 (sao chép D)</td><td><strong>Q<sub>n+1</sub> = D</strong></td><td>D = <code>0 / 1 / 0 / 1</code></td></tr>
                <tr><td><strong>JK Flip-Flop</strong></td><td>(0,0) Giữ; (0,1) Reset 0; (1,0) Set 1; <strong>(1,1) Đảo (Toggle)</strong></td><td><strong>Q<sub>n+1</sub> = J${M.bar('Q')}<sub>n</sub> + ${M.bar('K')}Q<sub>n</sub></strong></td><td>(J,K) = <code>(0,X) / (1,X) / (X,1) / (X,0)</code></td></tr>
                <tr><td><strong>T Flip-Flop</strong></td><td>T = 0 → Giữ nguyên Q; <strong>T = 1 → Đảo trạng thái ${M.bar('Q')}</strong></td><td><strong>Q<sub>n+1</sub> = T ⊕ Q<sub>n</sub></strong></td><td>T = <code>0 / 1 / 1 / 0</code></td></tr>
                <tr><td><strong>SR Flip-Flop</strong></td><td>(0,0) Giữ; (0,1) Reset; (1,0) Set; <strong>(1,1) CẤM!</strong></td><td>Q<sub>n+1</sub> = S + ${M.bar('R')}Q<sub>n</sub> (SR = 0)</td><td>(S,R) = <code>(0,X) / (1,0) / (0,1) / (X,0)</code></td></tr>
              </tbody>
            </table>
            <div class="worked-example">
              <div class="we-head">🧪 Ví dụ minh họa — Truy vết ngõ ra Q của JK Flip-Flop &amp; T Flip-Flop (BT số 2 P3 Bài 2a)</div>
              <div class="we-problem">1) JK-FF cạnh lên có Q<sub>0</sub> = 0; tại 4 cạnh CLK đầu tiên, (J,K) lần lượt là (1,0), (1,1), (0,1), (1,1). Tìm dãy Q. 2) Làm sao biến D-FF thành mạch bật/tắt đèn mỗi lần nhấn nút?</div>
              <ol class="we-steps">
                <li><strong>Cạnh 1:</strong> (J,K) = (1,0) → Set ⇒ <strong>Q = 1</strong>. &nbsp;|&nbsp; <strong>Cạnh 2:</strong> (1,1) → Toggle (đảo từ 1) ⇒ <strong>Q = 0</strong>.</li>
                <li><strong>Cạnh 3:</strong> (0,1) → Reset ⇒ <strong>Q = 0</strong>. &nbsp;|&nbsp; <strong>Cạnh 4:</strong> (1,1) → Toggle (đảo từ 0) ⇒ <strong>Q = 1</strong> ⇒ Dãy Q: <strong>1, 0, 0, 1</strong>!</li>
                <li><strong>Mạch công tắc nhấn bật/tắt bằng D-FF:</strong> Nối ngõ ra đảo <strong>${M.bar('Q')} hồi tiếp về ngõ vào D</strong>, đưa xung nút nhấn (đã khử dội) vào chân CLK ⇒ mỗi lần nhấn Q<sub>n+1</sub> = ${M.bar('Q')}<sub>n</sub> (tạo thành T-FF với T = 1)!</li>
              </ol>
              <div class="we-ans">Kết quả: Dãy Q (JK-FF) = 1, 0, 0, 1 • Công tắc đảo trạng thái: nối D = ${M.bar('Q')}</div>
            </div>`
        },
        {
          heading: '2. Các Mạch Tuần tự Kinh điển: Bộ đếm (Ripple / Đồng bộ / MOD-m), Chia tần & Thanh ghi dịch',
          ref: 'Trang 25–56 - L10 & Bài tập số 2 (Phần III Bài 4–5)',
          html: `
            <div class="diagram-slot" data-svg="countersShiftRegDiagram"></div>
            <div class="formula-visual">
              <div class="fv-head">
                <span class="fv-title">Công thức Bộ chia tần 2<sup>N</sup>, Số Flip-Flop cho Bộ đếm MOD-m &amp; Ring / Johnson</span>
                <span class="fv-badge">Trọng tâm thiết kế Bộ đếm &amp; Thanh ghi dịch</span>
              </div>
              <div class="fv-eq">
                <div class="math-expr">Chia tần N tầng: f<sub>out</sub> = ${M.frac('f<sub>in</sub>', '2<sup>N</sup>')} &nbsp;|&nbsp; Bộ đếm MOD-m: n = ⌈log<sub>2</sub> m⌉ &nbsp;|&nbsp; Ring = N ; Johnson = 2N</div>
              </div>
              <div class="fv-vars">
                <span class="var-chip"><strong>Ripple (Bất đồng bộ):</strong> Q tầng trước kích CLK tầng sau → trễ tích lũy N·t<sub>CQ</sub>, gây glitch!</span>
                <span class="var-chip"><strong>Synchronous (Đồng bộ):</strong> mọi FF dùng chung 1 System CLK → sạch nhiễu, tốc độ cao</span>
                <span class="var-chip"><strong>Thanh ghi dịch (Shift Register):</strong> 4 kiểu SISO, SIPO (nối tiếp→song song), PISO, PIPO</span>
              </div>
              <div class="fv-tip">💡 <strong>Quy tắc chống nhiễu công nghiệp (Slide 31 L10):</strong> Tuyệt đối không nối thẳng cảm biến cơ khí vào chân CLK của bộ đếm; hãy đồng bộ hóa tín hiệu cảm biến vào chân cho phép đếm <strong>EN</strong> chạy theo System CLK chung!</div>
            </div>
            <div class="worked-example">
              <div class="we-head">🧪 Ví dụ minh họa — Chia tần 3 tầng &amp; Truy vết Thanh ghi dịch Johnson 4-bit</div>
              <div class="we-problem">1) Đưa xung CLK f = 1 MHz vào 3 tầng T-FF (T=1) chia tần; tính f<sub>3</sub> và chu kỳ T<sub>3</sub>. 2) Thanh ghi dịch 4-bit Johnson (${M.bar('Q')}<sub>3</sub> → D<sub>0</sub>) bắt đầu ở trạng thái 0000; viết 5 trạng thái tiếp theo sau mỗi cạnh CLK.</div>
              <ol class="we-steps">
                <li><strong>Bộ chia tần 3 tầng:</strong> f<sub>3</sub> = 1 MHz / 2<sup>3</sup> = 1000 / 8 = <strong>125 kHz</strong> ⇒ chu kỳ T<sub>3</sub> = 1 / 125 kHz = <strong>8 µs</strong>.</li>
                <li><strong>Truy vết Johnson 4-bit (Q<sub>0</sub>Q<sub>1</sub>Q<sub>2</sub>Q<sub>3</sub>, dịch phải &amp; đưa ${M.bar('Q')}<sub>3</sub> vào D<sub>0</sub>):</strong><br>
                Đầu <code>0000</code> (Q<sub>3</sub>=0 ⇒ D<sub>0</sub>=1) → CLK1: <code>1000</code> → CLK2: <code>1100</code> → CLK3: <code>1110</code> → CLK4: <code>1111</code> (lúc này Q<sub>3</sub>=1 ⇒ D<sub>0</sub>=0!) → CLK5: <code>0111</code> → ... tổng cộng đủ <strong>2N = 8 trạng thái</strong> (mỗi bước chỉ đổi 1 bit không glitch!).</li>
              </ol>
              <div class="we-ans">Kết quả: f<sub>3</sub> = 125 kHz (T<sub>3</sub> = 8 µs) • Johnson 4-bit: 0000 → 1000 → 1100 → 1110 → 1111 → 0111</div>
            </div>`
        },
        {
          heading: '3. Ràng buộc Thời gian (Setup Time, Hold Time, Clock Skew) & Tính f_max',
          ref: 'Trang 57–67 - L10 & Bài tập số 2 (Phần III Bài 6)',
          html: `
            <div class="diagram-slot" data-svg="timingSetupHold"></div>
            <div class="formula-visual">
              <div class="fv-head">
                <span class="fv-title">Hai Điều kiện Timing Sống còn của Mạch Tuần tự Đồng bộ</span>
                <span class="fv-badge">Trọng tâm Bài tập số 2 (Phần III Bài 6)</span>
              </div>
              <div class="fv-eq">
                <div class="math-expr">Setup (Tốc độ tối đa): T<sub>CLK</sub> ≥ t<sub>CQ(max)</sub> + t<sub>pd(max)</sub> + t<sub>setup</sub> + t<sub>skew</sub> &nbsp;⇒&nbsp; f<sub>max</sub> = ${M.frac('1', 'T<sub>CLK(min)</sub>')}</div>
                <div class="math-expr">Hold (Chống đè dữ liệu): t<sub>CQ(min)</sub> + t<sub>cd(min)</sub> ≥ t<sub>hold</sub> + t<sub>skew</sub></div>
              </div>
              <div class="fv-vars">
                <span class="var-chip"><strong>Cửa sổ cấm quanh cạnh CLK:</strong> [t<sub>CLK</sub> − t<sub>setup</sub> , t<sub>CLK</sub> + t<sub>hold</sub>]</span>
                <span class="var-chip"><strong>Sửa lỗi Setup:</strong> giảm tần số f<sub>CLK</sub> hoặc rút gọn logic tổ hợp</span>
                <span class="var-chip"><strong>Sửa lỗi Hold:</strong> KHÔNG sửa bằng giảm f<sub>CLK</sub>! Phải chèn Buffer tăng t<sub>cd(min)</sub></span>
              </div>
            </div>
            <div class="worked-example">
              <div class="we-head">🧪 Ví dụ minh họa — Kiểm tra Timing Setup/Hold giữa 2 D-FF (BT số 2 P3 Bài 6b)</div>
              <div class="we-problem">Cho 2 D-FF nối qua mạch tổ hợp có t<sub>CQ(max)</sub> = 3 ns, t<sub>CQ(min)</sub> = 1 ns, t<sub>pd(max)</sub> = 9 ns, t<sub>cd(min)</sub> = 1.5 ns, t<sub>setup</sub> = 2 ns, t<sub>hold</sub> = 1 ns, |t<sub>skew</sub>| ≤ 1 ns. Tính T<sub>min</sub>, f<sub>max</sub> và kiểm tra Hold Time.</div>
              <ol class="we-steps">
                <li><strong>Chu kỳ tối thiểu (Setup):</strong> T<sub>min</sub> = 3 + 9 + 2 + 1 = <strong>15 ns</strong> ⇒ f<sub>max</sub> = 1 / (15 × 10<sup>−9</sup>) ≈ <strong>66.67 MHz</strong>.</li>
                <li><strong>Kiểm tra Hold Time:</strong> Đường ngắn nhất t<sub>CQ(min)</sub> + t<sub>cd(min)</sub> = 1 + 1.5 = <strong>2.5 ns</strong> ≥ t<sub>hold</sub> + t<sub>skew</sub> = 1 + 1 = <strong>2.0 ns</strong> ⇒ <strong>ĐẠT!</strong></li>
              </ol>
              <div class="we-ans">Kết quả: T<sub>min</sub> = 15 ns • f<sub>max</sub> = 66.67 MHz • Hold Time ĐẠT (dư 0.5 ns)</div>
            </div>`
        },
        {
          heading: '4. Máy trạng thái Hữu hạn (FSM — Moore vs. Mealy) & Ví dụ Truy vết Hệ tuần tự',
          ref: 'Trang 68–73 - L10 & Bài tập số 2 (Phần III Bài 5b, 7)',
          html: `
            <div class="diagram-slot" data-svg="fsmMooreMealyDiagram"></div>
            <div class="worked-example">
              <div class="we-head">🧪 Ví dụ minh họa — Phân tích Hệ tuần tự 2 D-FF theo phương trình (BT số 2 P3 Bài 5b)</div>
              <div class="we-problem">Một mạch tuần tự gồm 2 Flip-Flop D (Q<sub>1</sub>, Q<sub>0</sub>), ngõ vào X và ngõ ra Y có phương trình: D<sub>1</sub> = Q<sub>1</sub> ⊕ X, D<sub>0</sub> = Q<sub>0</sub> ⊕ Q<sub>1</sub>, Y = Q<sub>1</sub> · Q<sub>0</sub>. Biết trạng thái đầu Q<sub>1</sub>Q<sub>0</sub> = 00 và chuỗi ngõ vào X = 1, 0, 1. Hãy truy vết trạng thái Q<sub>1</sub>Q<sub>0</sub> và ngõ ra Y sau 3 xung CLK (và xác định đây là Moore hay Mealy).</div>
              <ol class="we-steps">
                <li><strong>Nhận dạng mô hình:</strong> Ngõ ra Y = Q<sub>1</sub>·Q<sub>0</sub> chỉ phụ thuộc trạng thái hiện tại (không chứa X) ⇒ đây là máy <strong>Moore</strong>!</li>
                <li><strong>Xung CLK 1 (Q<sub>1</sub>Q<sub>0</sub> = 00, X = 1):</strong> D<sub>1</sub> = 0 ⊕ 1 = 1; D<sub>0</sub> = 0 ⊕ 0 = 0 ⇒ trạng thái mới <strong>10</strong> (Y = 0).</li>
                <li><strong>Xung CLK 2 (Q<sub>1</sub>Q<sub>0</sub> = 10, X = 0):</strong> D<sub>1</sub> = 1 ⊕ 0 = 1; D<sub>0</sub> = 0 ⊕ 1 = 1 ⇒ trạng thái mới <strong>11</strong> (<strong>Y = 1</strong>!).</li>
                <li><strong>Xung CLK 3 (Q<sub>1</sub>Q<sub>0</sub> = 11, X = 1):</strong> D<sub>1</sub> = 1 ⊕ 1 = 0; D<sub>0</sub> = 1 ⊕ 1 = 0 ⇒ trạng thái mới <strong>00</strong> (Y = 0).</li>
              </ol>
              <div class="we-ans">Kết quả: Chuỗi trạng thái 00 → 10 → 11 (Y=1) → 00 • Mô hình Moore</div>
            </div>`
        }
      ],
      quiz: [
        // 10 Lý thuyết
        { type: 'theory', q: '[BT số 2 - P3 Bài 3a] Mạch START/STOP động cơ dùng SR Latch (NOR, active-HIGH) ưu tiên STOP khi nhấn đồng thời cả 2 nút (tránh cấm S=R=1) có biểu thức S, R đúng là:', options: ['S = START · STOP̄ ; R = STOP', 'S = START ; R = STOP', 'S = START + STOP ; R = STOP̄', 'S = STOP ; R = START'], ans: 0, exp: 'Khi STOP = 1 ⇒ S = 0, R = 1 (Reset an toàn) (BT2 P3 Bài 3a).' },
        { type: 'theory', q: 'Khác biệt cốt lõi giữa Chốt D (D Latch) và Flip-Flop D (D Flip-Flop) là gì?', options: ['D Latch nhạy theo MỨC (trong suốt khi E = 1), còn D Flip-Flop chỉ lấy mẫu D tại đúng CẠNH lên/xuống của CLK', 'D Latch có 2 trạng thái cấm', 'D Flip-Flop không cần CLK', 'D Latch không lưu được bit 0'], ans: 0, exp: 'Latch là level-sensitive, Flip-Flop là edge-triggered (Trang 13–19 - L10).' },
        { type: 'theory', q: 'Khi hệ tuần tự đồng bộ vi phạm thời gian giữ (Hold Time Violation), cách xử lý kỹ thuật ĐÚNG là:', options: ['Giảm tần số xung nhịp CLK', 'Chèn thêm cổng đệm (buffer) tăng trễ tối thiểu t_cd(min) trên đường dữ liệu hoặc giảm t_skew', 'Tăng tần số CLK lên gấp đôi', 'Thay Flip-Flop bằng cổng OR'], ans: 1, exp: 'Điều kiện Hold độc lập với T_CLK nên giảm tần số không khắc phục được (Trang 63–67 - L10).' },
        { type: 'theory', q: '[BT số 2 - P3 Bài 7a] Thiết kế FSM phát hiện chuỗi 1011 (cho phép chồng lấp). Số trạng thái tối thiểu của mô hình Mealy và mô hình Moore lần lượt là:', options: ['Mealy: 4 trạng thái ; Moore: 5 trạng thái', 'Mealy: 5 trạng thái ; Moore: 4 trạng thái', 'Cả hai đều 2 trạng thái', 'Cả hai đều 8 trạng thái'], ans: 0, exp: 'Mealy xuất Z=1 trên cung chuyển từ trạng thái "101" khi X=1; Moore cần thêm trạng thái riêng "1011" (BT2 P3 Bài 7a).' },
        { type: 'theory', q: 'Một mạch đếm vòng xoắn Johnson Counter gồm 4 Flip-Flop D (nối Q̄_3 về D_0) tạo được bao nhiêu trạng thái trong một chu kỳ?', options: ['8 trạng thái (2N)', '4 trạng thái', '16 trạng thái', '10 trạng thái'], ans: 0, exp: 'Johnson Counter N-bit có 2N = 8 trạng thái (Trang 50–51 - L10).' },
        { type: 'theory', q: 'Nhược điểm lớn nhất của Bộ đếm Bất đồng bộ (Ripple Counter) so với Bộ đếm Đồng bộ (Synchronous Counter) là gì?', options: ['Độ trễ truyền cộng dồn qua từng tầng Flip-Flop gây xung nhiễu glitch và giới hạn tần số f_max', 'Tốn nhiều cổng logic hơn', 'Không đếm nhị phân được', 'Phải dùng nguồn 24 V'], ans: 0, exp: 'Ripple Counter kích nối tiếp từ tầng trước sang tầng sau nên trễ tích lũy N·t_CQ (Trang 26–28 - L10).' },
        { type: 'theory', q: 'Trong Flip-Flop 74HC74, hai chân điều khiển bất đồng bộ Preset (PRE) và Clear (CLR) có độ ưu tiên thế nào so với ngõ vào D và CLK?', options: ['Cao hơn cả D và CLK — lập tức ép Q = 1 (Preset) hoặc Q = 0 (Clear) không cần chờ cạnh CLK', 'Thấp hơn CLK', 'Chỉ có tác dụng khi D = 1', 'Không ảnh hưởng đến Q'], ans: 0, exp: 'Preset/Clear bất đồng bộ ghi đè ngay lập tức trạng thái Q (Trang 24 - L10).' },
        { type: 'theory', q: 'Vì sao trong thực tế (Bài giảng 10 Trang 31) không nên nối trực tiếp tín hiệu cảm biến cơ khí nhiễu vào chân CLK của bộ đếm?', options: ['Vì nhiễu/dội tiếp điểm tạo nhiều cạnh xung giả gây đếm sai; cần đồng bộ qua mạch tạo 1 xung theo System CLK đưa vào chân EN', 'Vì cảm biến không có điện áp', 'Vì bộ đếm chỉ nhận xung sin', 'Vì chân CLK không dùng để đếm'], ans: 0, exp: 'Đồng bộ hóa tín hiệu cảm biến vào hệ đồng hồ chung tránh sai số do dội và glitch (Trang 31 - L10).' },
        { type: 'theory', q: '[BT số 2 - P3 Bài 3c] Mạch công tắc đèn nhấn bật/tắt (mỗi lần nhấn nút đã khử dội sẽ đảo trạng thái đèn) thiết kế bằng Flip-Flop D như thế nào?', options: ['Nối ngõ ra đảo Q̄ phản hồi ngược về ngõ vào D, đưa xung nút nhấn vào chân CLK', 'Nối D = 1 cố định', 'Nối D = 0 cố định', 'Nối Q trực tiếp về D'], ans: 0, exp: 'Khi D = Q̄ thì mỗi cạnh lên CLK ta có Q<sub>n+1</sub> = Q̄_n (chuyển D-FF thành T-FF với T=1!) (BT2 P3 Bài 3c).' },
        { type: 'theory', q: 'Phát biểu nào ĐÚNG về sự khác nhau giữa Máy trạng thái Moore và Mealy?', options: ['Ngõ ra Moore chỉ phụ thuộc trạng thái hiện tại Y = f(S); ngõ ra Mealy phụ thuộc cả trạng thái và ngõ vào Y = f(S, X)', 'Moore phản ứng tức thì trước cạnh CLK', 'Mealy không cần thanh ghi trạng thái', 'Moore luôn có ít trạng thái hơn Mealy'], ans: 0, exp: 'Moore: Y = f(S) sạch glitch; Mealy: Y = f(S, X) phản ứng nhanh (Trang 71–72 - L10).' },
        // 10 Bài tập (từ Bài tập số 2 Phần III & L10!)
        { type: 'exercise', svg: { fn: 'timingSetupHold', args: { tcq: '3 ns', tpd: '9 ns', tsu: '2 ns', th: '1 ns', tsk: '1 ns' } }, q: '[BT số 2 - P3 Bài 6b] Quan sát đường truyền 2 D-FF trên (t_CQ(max)=3 ns, t_CQ(min)=1 ns, t_pd(max)=9 ns, t_cd(min)=1.5 ns, t_setup=2 ns, t_hold=1 ns, |t_skew|≤1 ns). Giá trị T_min, f_max và kết luận Hold Time là:', options: ['T_min = 15 ns ; f_max ≈ 66.67 MHz ; Hold ĐẠT (2.5 ≥ 2.0 ns)', 'T_min = 14 ns ; f_max = 71.43 MHz ; Hold VI PHẠM', 'T_min = 12 ns ; f_max = 83.33 MHz ; Hold ĐẠT', 'T_min = 16 ns ; f_max = 62.5 MHz ; Hold VI PHẠM'], ans: 0, exp: 'T_min = 3+9+2+1 = 15 ns ⇒ f_max = 66.67 MHz. Hold: 1+1.5 = 2.5 ns ≥ 1+1 = 2.0 ns ⇒ ĐẠT (BT2 P3 Bài 6b).' },
        { type: 'exercise', q: '[BT số 2 - P3 Bài 6a] D-FF có t_setup = 2 ns, t_hold = 1 ns. CLK có cạnh lên tại 10 ns, 20 ns, 30 ns. Tín hiệu D đổi tại 7 ns, 18.5 ns và 30.5 ns. Những cạnh CLK nào bị vi phạm?', options: ['Cạnh 20 ns (vi phạm Setup) và cạnh 30 ns (vi phạm Hold); cạnh 10 ns an toàn', 'Chỉ cạnh 10 ns vi phạm', 'Cả 3 cạnh đều an toàn', 'Chỉ cạnh 20 ns vi phạm Hold'], ans: 0, exp: 'Cửa sổ cấm: [8,11]ns (7ns OK); [18,21]ns (18.5ns lỗi Setup); [28,31]ns (30.5ns lỗi Hold) (BT2 P3 Bài 6a).' },
        { type: 'exercise', q: '[BT số 2 - P3 Bài 2a] Một JK Flip-Flop cạnh lên có trạng thái đầu Q = 0. Tại 4 cạnh lên đầu tiên, (J,K) lần lượt là (1,0), (1,1), (0,1), (1,1). Dãy trạng thái Q sau 4 cạnh là:', options: ['1, 0, 0, 1', '1, 1, 0, 1', '0, 1, 0, 1', '1, 0, 1, 0'], ans: 0, exp: 'Set→1; Toggle→0; Reset→0; Toggle→1 ⇒ 1, 0, 0, 1 (BT2 P3 Bài 2a).' },
        { type: 'exercise', q: '[BT số 2 - P3 Bài 2a (T-FF)] Một T Flip-Flop cạnh lên có trạng thái đầu Q = 0. Tại 6 cạnh lên, tín hiệu T lần lượt là 1, 0, 1, 1, 0, 1. Dãy trạng thái Q sau 6 cạnh là:', options: ['1, 1, 0, 1, 1, 0', '1, 0, 1, 1, 0, 1', '0, 0, 1, 0, 0, 1', '1, 1, 1, 0, 0, 1'], ans: 0, exp: 'T=1 đảo, T=0 giữ: 0→(1)1→(0)1→(1)0→(1)1→(0)1→(1)0 (BT2 P3 Bài 2a).' },
        { type: 'exercise', q: '[BT số 2 - P3 Bài 4c] Đưa xung CLK f = 1 MHz vào mạch chia tần gồm 3 tầng T-FF (T = 1) nối tiếp. Tần số và chu kỳ ở ngõ ra tầng thứ 3 là:', options: ['125 kHz và T = 8 µs', '250 kHz và T = 4 µs', '500 kHz và T = 2 µs', '62.5 kHz và T = 16 µs'], ans: 0, exp: 'f_3 = 1 MHz / 2^3 = 125 kHz ⇒ T_3 = 8 µs (BT2 P3 Bài 4c).' },
        { type: 'exercise', q: '[BT số 2 - P3 Bài 5a] Một mạch tuần tự gồm 3 Flip-Flop D (Q_2 Q_1 Q_0) chỉ sử dụng 6 trạng thái (MOD-6). Tổng số trạng thái tối đa và số trạng thái không sử dụng lần lượt là:', options: ['8 trạng thái tối đa ; 2 trạng thái không sử dụng (110 và 111)', '6 trạng thái tối đa ; 0 không sử dụng', '16 tối đa ; 10 không sử dụng', '9 tối đa ; 3 không sử dụng'], ans: 0, exp: '3 FF tạo 2^3 = 8 trạng thái; dùng 6 trạng thái (000–101) → còn 2 trạng thái dư (110, 111) (BT2 P3 Bài 5a).' },
        { type: 'exercise', q: '[BT số 2 - P3 Bài 5b] Hệ tuần tự 2 D-FF có D_1 = Q_1 ⊕ X, D_0 = Q_0 ⊕ Q_1, Y = Q_1·Q_0. Từ trạng thái đầu 00 với 3 bit đầu X = 1, 0, 1 thì dãy trạng thái Q_1 Q_0 là:', options: ['10 → 11 → 00', '01 → 11 → 10', '10 → 01 → 11', '11 → 10 → 01'], ans: 0, exp: '(00,X=1)→10; (10,X=0)→11; (11,X=1)→00 (BT2 P3 Bài 5b).' },
        { type: 'exercise', q: '[BT số 2 - P3 Bài 1b] Chốt D (D Latch, E tác động mức cao, Q đầu = 0). Trong 4 khoảng đầu: (D,E) = (1,0), (1,1), (0,1), (1,0). Trạng thái Q ở cuối mỗi khoảng lần lượt là:', options: ['0, 1, 0, 0', '1, 1, 0, 1', '0, 1, 1, 1', '0, 0, 0, 1'], ans: 0, exp: 'E=0 giữ nguyên; E=1 thì Q=D: (1,0)→giữ 0; (1,1)→1; (0,1)→0; (1,0)→giữ 0 (BT2 P3 Bài 1b).' },
        { type: 'exercise', q: '[BT số 2 - P3 Bài 2c] Dùng bảng kích thích JK Flip-Flop để tạo chuyển trạng thái Q từ 0 → 1 và từ 1 → 0. Cặp ngõ vào (J, K) tương ứng (có don\'t care X) là:', options: ['(0→1): (1, X) ; (1→0): (X, 1)', '(0→1): (0, X) ; (1→0): (X, 0)', '(0→1): (X, 1) ; (1→0): (1, X)', '(0→1): (1, 1) ; (1→0): (0, 0)'], ans: 0, exp: '0→1 cần Set(1,0) hoặc Toggle(1,1) ⇒ (1, X); 1→0 cần Reset(0,1) hoặc Toggle(1,1) ⇒ (X, 1) (BT2 P3 Bài 2c).' },
        { type: 'exercise', q: 'Để thiết kế bộ đếm đóng gói đếm theo chu kỳ Modulo-12 (0 đến 11), số lượng Flip-Flop tối thiểu cần dùng là:', options: ['4 Flip-Flop', '3 Flip-Flop', '5 Flip-Flop', '12 Flip-Flop'], ans: 0, exp: 'n = ⌈log_2(12)⌉ = 4 vì 2^3 = 8 < 12 ≤ 2^4 = 16 (Trang 32 - L10).' }
      ]
    }
  );
})();
