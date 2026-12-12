// Bộ Ngân Hàng Ôn Đề Thi Cuối Kỳ ME2005 / ME2179 — Phần 1 (HK251, HK242, HK221)
(function () {
  const M = window.MathFmt || {
    frac: (a, b) => `(${a})/(${b})`,
    sqrt: (x) => `√(${x})`,
    bar: (x) => `${x}\u0304`,
    block: (x) => x,
  };

  window.ME2005_EXAMS = window.ME2005_EXAMS || [];

  // =========================================================================
  // ĐỀ 1: HK251 — MÃ ĐỀ 2511 (24/12/2025 — ME2179 Hệ Truyền Động Điện)
  // =========================================================================
  window.ME2005_EXAMS.push({
    id: 'hk251',
    shortName: 'Đề HK251 (2511)',
    title: 'Đề Thi Cuối Kỳ HK1 2025–2026 — Mã đề 2511 (ME2179)',
    meta: '24/12/2025 • 80 phút • Tự luận & Trả lời ngắn • Kèm Đáp án chính thức',
    sourceFile: 'đề_thi_251.pdf',
    mode: 'written',
    description:
      'Đề thi mới nhất học kỳ 251 của môn Hệ truyền động điện (ME2179), gồm Phần I – Trả lời ngắn (3 điểm, phân tích mạch cảm biến ánh sáng LDR + LM741 + BC547 + Relay) và Phần II – Bài tập (7 điểm: định cỡ R_1/R_4, mạch Op-Amp, mạch BJT PNP và rút gọn Bìa Karnaugh 4 biến).',
    questions: [
      {
        id: '251_Ia',
        label: 'Phần I – Câu a (1.0đ)',
        lo: 'L.O.1.2',
        section: 'Phần I – Trả lời ngắn (3 điểm)',
        q: `Rút gọn biểu thức logic: Y = (B + ${M.bar('D')})(A + C + ${M.bar('D')}).`,
        answer: `Y = BA + BC + ${M.bar('D')}`,
        solution: `
          <p><strong>Bước 1 — Áp dụng tính chất phân phối (0.25đ):</strong></p>
          <p class="math-expr">Y = B(A + C + ${M.bar('D')}) + ${M.bar('D')}(A + C + ${M.bar('D')})</p>
          <p><strong>Bước 2 — Khai triển phân phối (0.25đ):</strong></p>
          <p class="math-expr">Y = BA + BC + B${M.bar('D')} + ${M.bar('D')}A + ${M.bar('D')}C + ${M.bar('D')}·${M.bar('D')}</p>
          <p><strong>Bước 3 — Dùng tính chất lũy đẳng (${M.bar('D')}·${M.bar('D')} = ${M.bar('D')}) và hấp thụ (X·${M.bar('D')} + ${M.bar('D')} = ${M.bar('D')}) (0.25đ):</strong></p>
          <p>Ta có: B${M.bar('D')} + ${M.bar('D')} = ${M.bar('D')}, A${M.bar('D')} + ${M.bar('D')} = ${M.bar('D')}, C${M.bar('D')} + ${M.bar('D')} = ${M.bar('D')}.</p>
          <p><strong>Kết quả rút gọn (0.25đ):</strong> <strong>Y = BA + BC + ${M.bar('D')}</strong> (có thể kiểm chứng nhanh bằng công thức phân phối cộng: (X + Z)(W + Z) = XW + Z với Z = ${M.bar('D')}, X = B, W = A + C).</p>
        `,
      },
      {
        id: '251_Ib',
        label: 'Phần I – Câu b (0.25đ)',
        lo: 'L.O.1.1',
        section: 'Phần I – Trả lời ngắn (3 điểm)',
        images: [{ src: 'assets/me2005/hk251_h1.png', caption: 'Hình 1 — Mạch cảm biến ánh sáng dùng LDR, LM741, BC547 và Relay K1' }],
        q: 'Khi cường độ ánh sáng chiếu vào bề mặt quang trở (LDR) tăng, thì điện trở của nó thay đổi như thế nào?',
        answer: 'Điện trở của quang trở giảm.',
        solution:
          '<p>Quang trở (LDR — Light Dependent Resistor) làm từ vật liệu bán dẫn quang dẫn (như CdS). Khi cường độ ánh sáng chiếu vào tăng, năng lượng photon giải phóng thêm nhiều cặp điện tử – lỗ trống làm tăng độ dẫn điện, do đó <strong>điện trở của quang trở giảm mạnh</strong> (từ cỡ MΩ lúc tối xuống vài trăm Ω lúc sáng).</p>',
      },
      {
        id: '251_Ic',
        label: 'Phần I – Câu c (0.25đ)',
        lo: 'L.O.2.5',
        section: 'Phần I – Trả lời ngắn (3 điểm)',
        images: [{ src: 'assets/me2005/hk251_h1.png', caption: 'Hình 1 — Diode D1 (1N4001) mắc song song ngược với cuộn dây Relay K1' }],
        q: 'Trong mạch điện như Hình 1, vai trò của linh kiện có nhãn D_1 là gì?',
        answer: 'Diode D_1 là flyback (freewheel) diode, dập xung sức điện động tự cảm sinh ra trong cuộn dây relay K_1 khi ngắt dòng, bảo vệ transistor T_1.',
        solution:
          '<p>Khi transistor T_1 đột ngột khóa (ngắt dòng qua cuộn cảm relay K_1), cuộn dây sinh ra sức điện động tự cảm e_L = −L · di/dt có chiều chống lại sự giảm dòng, tạo xung áp rất lớn dễ đánh thủng tiếp giáp CE của T_1. Diode D_1 (1N4001) mắc song song ngược đóng vai trò <strong>flyback / freewheel diode</strong> tạo vòng kín xả năng lượng từ trường cuộn dây, kẹp điện áp trên cực C không vượt quá V_CC + 0.7 V.</p>',
      },
      {
        id: '251_Id',
        label: 'Phần I – Câu d (0.25đ)',
        lo: 'L.O.1.4',
        section: 'Phần I – Trả lời ngắn (3 điểm)',
        images: [{ src: 'assets/me2005/hk251_h1.png', caption: 'Hình 1 — OPAMP U1 (LM741) mắc vòng hở không có hồi tiếp âm' }],
        q: 'Trong mạch điện như Hình 1, OPAMP hoạt động với chế độ gì?',
        answer: 'OPAMP hoạt động ở chế độ so sánh (Comparator).',
        solution:
          '<p>OPAMP U_1 (LM741) không có đường hồi tiếp âm từ ngõ ra về ngõ vào đảo (vòng hở, hệ số khuếch đại A_OL ≈ 10^5). Do đó U_1 hoạt động ở <strong>chế độ so sánh (Comparator)</strong>: nếu V_i+ &gt; V_i− thì ngõ ra bão hòa dương V_sat+; nếu V_i+ &lt; V_i− thì ngõ ra bão hòa âm V_sat− (≈ 0 V trong mạch nguồn đơn).</p>',
      },
      {
        id: '251_Ie',
        label: 'Phần I – Câu e (0.25đ)',
        lo: 'L.O.1.1',
        section: 'Phần I – Trả lời ngắn (3 điểm)',
        images: [{ src: 'assets/me2005/hk251_h1.png', caption: 'Hình 1 — Transistor T1 (BC547)' }],
        q: 'Trong mạch điện như Hình 1, Transistor T_1 là loại gì?',
        answer: 'Transistor BJT loại NPN (BC547).',
        solution:
          '<p>Quan sát ký hiệu T_1 trên Hình 1: mũi tên ở cực phát (Emitter) <strong>hướng ra ngoài</strong> (đi xuống mass GND), đồng thời mã linh kiện BC547 là transistor thông dụng loại <strong>NPN</strong>.</p>',
      },
      {
        id: '251_If',
        label: 'Phần I – Câu f (0.5đ)',
        lo: 'L.O.2.1',
        section: 'Phần I – Trả lời ngắn (3 điểm)',
        images: [{ src: 'assets/me2005/hk251_h1.png', caption: 'Hình 1 — Đường cấp nguồn LED D2 qua tiếp điểm NO của Relay K1' }],
        q: 'Trong mạch điện như Hình 1, với trạng thái nào của transistor T_1 và relay K_1 thì đèn LED D_2 sáng?',
        answer: 'Transistor T_1 dẫn (bão hòa) và cuộn dây relay K_1 có điện (kích hút tiếp điểm COM sang NO).',
        solution:
          '<p>Đèn LED D_2 và điện trở hạn dòng R_5 (1 kΩ) được nối với tiếp điểm thường mở <strong>NO</strong> của relay K_1. Khi T_1 dẫn điện (bão hòa), dòng điện chạy qua cuộn hút K_1 làm tiếp điểm chung COM chuyển từ NC sang đóng vào NO → cấp nguồn 12 V qua D_2 và R_5 xuống GND → đèn LED D_2 sáng.</p>',
      },
      {
        id: '251_Ig',
        label: 'Phần I – Câu g (0.5đ)',
        lo: 'L.O.2.5',
        section: 'Phần I – Trả lời ngắn (3 điểm)',
        images: [{ src: 'assets/me2005/hk251_h1.png', caption: 'Hình 1 — Nhánh cầu phân áp R2 – R3 nối vào chân (−) của LM741' }],
        q: 'Trong mạch điện như Hình 1, vai trò của hai điện trở R_2 và R_3 là gì?',
        answer: 'R_2 và R_3 tạo mạch cầu phân áp để thiết lập điện áp tham chiếu (ngưỡng so sánh V_ref) đưa vào ngõ vào đảo (−) của OPAMP.',
        solution:
          `<p>Cặp R_2 – R_3 mắc nối tiếp giữa 12 V và GND tạo thành <strong>mạch cầu phân áp</strong>, cung cấp điện áp chuẩn cố định V_i− = 12 · ${M.frac('R_3', 'R_2 + R_3')} vào ngõ vào đảo (−) của LM741 để so sánh với điện áp thay đổi theo ánh sáng từ nhánh R_1 – LDR.</p>`,
      },
      {
        id: '251_II1',
        label: 'Phần II – Câu 1 (1.5đ)',
        lo: 'L.O.2.1',
        section: 'Phần II – Bài tập (7 điểm)',
        images: [{ src: 'assets/me2005/hk251_h1.png', caption: 'Hình 1 — Xác định khoảng giá trị R1 và R4' }],
        q: 'Với mạch điện trong Hình 1, cho điện trở R_2 = 1 kΩ, R_3 = 3 kΩ, quang trở LDR có giá trị 1 MΩ khi trời tối và 500 Ω khi trời sáng, dòng điện qua cuộn coil relay K_1 là 50 mA. Hãy xác định khoảng giá trị của điện trở R_1 và R_4 để đèn LED D_2 sáng khi trời tối với transistor T_1 dẫn bão hòa, và đèn LED D_2 tắt khi trời sáng. Biết rằng với transistor có V_BE = 0.6 V, β = 100, và với OPAMP có V_sat+ = 0.8 V_CC.',
        answer: 'Theo số liệu đề: 166.67 Ω &lt; R_1 &lt; 333.33 kΩ (Đáp án PDF gốc thay nhầm 510 Ω &amp; 9·10^5 Ω cho 170 Ω &lt; R_1 &lt; 300 kΩ); R_4 ≤ 18 kΩ.',
        solution: `
          <p><strong>1. Tính điện áp tham chiếu V_i− (0.25đ):</strong></p>
          <p class="math-expr">V_i− = 12 · ${M.frac('R_3', 'R_2 + R_3')} = 12 · ${M.frac('3', '1 + 3')} = 9 V</p>
          <p><strong>2. Điều kiện ngõ ra OPAMP mức cao khi trời tối (LED sáng) (0.25đ):</strong></p>
          <p>Cần V_i+ &gt; V_i− = 9 V:</p>
          <p class="math-expr">12 · ${M.frac('R_LDR(tối)', 'R_1 + R_LDR(tối)')} &gt; 9 ⇒ ${M.frac('R_LDR(tối)', 'R_1 + R_LDR(tối)')} &gt; ${M.frac('3', '4')} ⇒ R_1 &lt; ${M.frac('R_LDR(tối)', '3')}</p>
          <p>Với R_LDR(tối) = 1 MΩ = 10^6 Ω ⇒ <strong>R_1 &lt; 333.33 kΩ</strong>. <em>(Lưu ý: file đáp án gốc của giảng viên gõ nhầm 9·10^5 Ω nên ra R_1 &lt; 300 kΩ.)</em></p>
          <p><strong>3. Điều kiện ngõ ra OPAMP mức thấp khi trời sáng (LED tắt) (0.25đ):</strong></p>
          <p>Cần V_i+ &lt; V_i− = 9 V:</p>
          <p class="math-expr">12 · ${M.frac('R_LDR(sáng)', 'R_1 + R_LDR(sáng)')} &lt; 9 ⇒ R_1 &gt; ${M.frac('R_LDR(sáng)', '3')}</p>
          <p>Với R_LDR(sáng) = 500 Ω ⇒ <strong>R_1 &gt; 166.67 Ω</strong>. <em>(Đáp án gốc gõ nhầm 510 Ω nên ra R_1 &gt; 170 Ω.)</em></p>
          <p>⇒ Khoảng giá trị: <strong>166.67 Ω &lt; R_1 &lt; 333.33 kΩ</strong> (đáp án gốc: 170 Ω &lt; R_1 &lt; 300 kΩ).</p>
          <p><strong>4. Tính giới hạn điện trở R_4 để T_1 dẫn bão hòa (0.5đ):</strong></p>
          <p>Khi OPAMP ở mức cao: V_sat+ = 0.8 · 12 = 9.6 V.</p>
          <p class="math-expr">i_B = ${M.frac('V_sat+ − V_BE', 'R_4')} = ${M.frac('9.6 − 0.6', 'R_4')} = ${M.frac('9', 'R_4')}</p>
          <p>Điều kiện bão hòa với I_C = I_K1 = 50 mA:</p>
          <p class="math-expr">β · i_B ≥ I_C ⇒ 100 · ${M.frac('9', 'R_4')} ≥ 50 mA = 0.05 A ⇒ R_4 ≤ ${M.frac('900', '0.05')} = <strong>18 kΩ</strong>.</p>
        `,
      },
      {
        id: '251_II2',
        label: 'Phần II – Câu 2 (2.0đ)',
        lo: 'L.O.1.4',
        section: 'Phần II – Bài tập (7 điểm)',
        images: [
          { src: 'assets/me2005/hk251_h2.png', caption: 'Hình 2 (Đề bài gốc ghi 1 V, nhưng đáp án giải với 5 V)' },
          { src: 'assets/me2005/hk251_h2_sol.png', caption: 'Sơ đồ vòng dòng điện & nút giải Câu 2 trong đáp án chính thức' },
        ],
        q: 'Cho mạch điện như Hình 2, với R_1 = 1 kΩ, R_2 = 1 kΩ, R_3 = 1 kΩ, R_4 = 1 kΩ. Tính giá trị điện áp ngõ ra V_o.',
        answer: 'Theo hình đáp án (nguồn 5 V): V_o = 3 V. (Nếu tính theo Hình 2 đề bài nguồn 1 V: V_o = −1 V).',
        solution: `
          <p><em>Lưu ý quan trọng về đề gốc:</em> Hình 2 trên đề bài ghi nguồn thứ hai là <strong>1 V</strong>, còn hình minh họa trong phần Đáp án chính thức lại ghi <strong>5 V</strong>. Dưới đây trình bày đầy đủ phương pháp giải theo Đáp án chính thức (5 V) và đối chiếu trường hợp 1 V:</p>
          <p><strong>Bước 1 — KCL tại nút A (chân +) và nút B (chân −) với OPAMP lý tưởng (i_+ = i_− = 0):</strong></p>
          <p class="math-expr">i_1 + i_3 = 0  (1) ;   i_2 = i_4 = ${M.frac('V_i−', 'R_4')}  (2)</p>
          <p><strong>Bước 2 — KVL cho 3 vòng mạch kín:</strong></p>
          <p class="math-expr">Vòng (1): 2 − i_1 R_1 = V_i+  (3) ;   Vòng (2): V_2 − i_2 R_2 = V_i−  (4) ;   Vòng (3): V_i+ + i_3 R_3 = V_o  (5)</p>
          <p><strong>Bước 3 — Tính V_i− từ (2) và (4) (với V_2 = 5 V theo đáp án gốc):</strong></p>
          <p class="math-expr">V_i− = ${M.frac('5', '1 + R_2/R_4')} = ${M.frac('5', '1 + 1/1')} = 2.5 V</p>
          <p><strong>Bước 4 — Tính i_1, i_3 và V_o (dùng V_i+ = V_i− = 2.5 V):</strong></p>
          <p class="math-expr">2 − i_1 · 1 kΩ = 2.5 ⇒ i_1 = −0.5 mA ⇒ i_3 = −i_1 = +0.5 mA</p>
          <p class="math-expr">V_o = V_i+ + i_3 R_3 = 2.5 + 0.5 · 1 = <strong>3 V</strong>.</p>
          <p><em>(Đối chiếu nếu lấy đúng nguồn V_2 = 1 V ghi trên Hình 2 đề bài: V_i− = 0.5 V ⇒ i_1 = (2 − 0.5)/1k = 1.5 mA ⇒ i_3 = −1.5 mA ⇒ V_o = 0.5 − 1.5 = −1 V. Lưu ý: hình vẽ nối hồi tiếp về chân (+) là hồi tiếp dương, tuy nhiên bài giải chính thức của môn vẫn áp dụng giả thiết cân bằng V_i+ = V_i−.)</em></p>
        `,
      },
      {
        id: '251_II3',
        label: 'Phần II – Câu 3 (2.0đ)',
        lo: 'L.O.2.1',
        section: 'Phần II – Bài tập (7 điểm)',
        images: [{ src: 'assets/me2005/hk251_h3.png', caption: 'Hình 3 — Mạch phân cực Transistor PNP T1 nguồn 12 V' }],
        q: 'Cho mạch điện như Hình 3, với R_1 = 1 kΩ, R_2 = 10 kΩ, R_3 = 4.7 kΩ, R_4 = 10 kΩ, V_EB = 0.7 V và hệ số khuếch đại β = 100. Biết rằng V_EC(sat) = 0 V.\na. Dòng điện i_C của transistor T_1 là bao nhiêu mA?\nb. Transistor T_1 hoạt động với chế độ nào? (Làm tròn 2 chữ số thập phân)',
        answer: 'a) i_C = 1.20 mA; b) Transistor T_1 hoạt động ở chế độ bão hòa.',
        solution: `
          <p>Transistor T_1 có mũi tên ở cực E hướng vào trong → loại <strong>PNP</strong> (cực E nối lên +12 V, cực C nối qua R_2 xuống GND).</p>
          <p><strong>Bước 1 — Lập hệ phương trình KCL/KVL cho nhánh phân cực cực B (gọi nút giữa R_1, R_4, R_3 là nút A):</strong></p>
          <p class="math-expr">KCL tại nút A: i_1 + i_B − i_4 = 0  (1)</p>
          <p class="math-expr">KVL vòng nguồn – R_1 – R_4: i_1 R_1 + i_4 R_4 = 12  (2)</p>
          <p class="math-expr">KVL vòng E – B – R_3 – R_1: i_1 R_1 − i_B R_3 = V_EB = 0.7  (3)</p>
          <p><strong>Bước 2 — Giải hệ (1)–(3) với R_1 = 1 kΩ, R_3 = 4.7 kΩ, R_4 = 10 kΩ:</strong></p>
          <p>Hoặc dùng Thévenin tại nút A: V_Th = 12 · ${M.frac('R_4', 'R_1 + R_4')} = 10.909 V, R_Th = R_1 || R_4 = 0.909 kΩ.</p>
          <p>Ta có V_B = 12 − V_EB = 11.3 V ⇒ i_B = ${M.frac('V_B − V_Th', 'R_3 + R_Th')} = ${M.frac('11.3 − 10.909', '4.7 + 0.909')} = <strong>0.07 mA</strong> (chính xác 0.0697 mA).</p>
          <p>Suy ra: i_1 = <strong>1.03 mA</strong>, i_4 = <strong>1.10 mA</strong>.</p>
          <p><strong>Bước 3 — Kiểm tra chế độ hoạt động:</strong></p>
          <p>Dòng cực thu lý thuyết nếu ở vùng tích cực: i_C(lt) = β · i_B = 100 · 0.07 = 7 mA.</p>
          <p>Kiểm tra điện áp: V_EC = 12 − i_C(lt) · R_2 = 12 − 7 · 10 = −58 V &lt; 0 (vô lý!).</p>
          <p>⇒ <strong>b) Transistor T_1 hoạt động ở chế độ bão hòa</strong> (V_EC(sat) = 0 V).</p>
          <p><strong>Bước 4 — Tính dòng i_C thực tế ở chế độ bão hòa:</strong></p>
          <p class="math-expr">i_C = ${M.frac('12 − V_EC(sat)', 'R_2')} = ${M.frac('12 − 0', '10 kΩ')} = <strong>1.20 mA</strong>.</p>
        `,
      },
      {
        id: '251_II4',
        label: 'Phần II – Câu 4 (1.5đ)',
        lo: 'L.O.2.3',
        section: 'Phần II – Bài tập (7 điểm)',
        q: 'Cho mạch logic gồm 4 ngõ vào và 1 ngõ ra kí hiệu lần lượt là A, B, C, D và Y, trong đó A là bit có trọng số lớn nhất (MSB). Các ngõ vào A, B, C, D tạo thành số nhị phân 4-bit tương ứng các trường hợp 0 – 15. Ngõ ra Y bằng 0 tương ứng với các trường hợp 4, 6, 12, 14. Tất cả các trường hợp còn lại, ngõ ra bằng 1.\na. Lập bảng sự thật mô tả mối quan hệ giữa ngõ vào và ngõ ra.\nb. Rút gọn phương trình logic.',
        answer: `Y = ${M.bar('B')} + D`,
        solution: `
          <p><strong>a) Bảng sự thật (16 tổ hợp m_0 → m_15):</strong></p>
          <p>Các trường hợp <strong>Y = 0</strong>: m_4 (0100), m_6 (0110), m_12 (1100), m_14 (1110). Tất cả 12 trường hợp còn lại (0, 1, 2, 3, 5, 7, 8, 9, 10, 11, 13, 15) có <strong>Y = 1</strong>.</p>
          <p><strong>b) Rút gọn bằng Bìa Karnaugh (hoặc Maxterm POS):</strong></p>
          <p>Nhận xét nhanh 4 ô bằng 0: {0100, 0110, 1100, 1110} đều có chung <strong>B = 1</strong> và <strong>D = 0</strong> (A và C thay đổi tự do 0/1)!</p>
          <p>⇒ Nhóm 4 ô bằng 0 tạo đúng 1 Maxterm duy nhất: ${M.bar('Y')} = B · ${M.bar('D')}.</p>
          <p>Lấy bù hai vế theo định lý De Morgan:</p>
          <p class="math-expr">Y = ${M.bar('B · D̄')} = <strong>${M.bar('B')} + D</strong>.</p>
          <p><em>(Hoặc nhóm hai khối 8 ô bằng 1 trên Bìa Karnaugh: khối 8 ô có B = 0 cho ${M.bar('B')}, khối 8 ô có D = 1 cho D ⇒ Y = ${M.bar('B')} + D.)</em></p>
        `,
      },
    ],
  });

  // =========================================================================
  // ĐỀ 2: HK242 — MÃ ĐỀ 2421 (20/05/2025 — ME2005)
  // =========================================================================
  window.ME2005_EXAMS.push({
    id: 'hk242',
    shortName: 'Đề HK242 (2421)',
    title: 'Đề Thi Cuối Kỳ HK2 2024–2025 — Mã đề 2421 (ME2005)',
    meta: '20/05/2025 • 80 phút • Tự luận & Trả lời ngắn • Lời giải kiểm chứng 100%',
    sourceFile: 'đề_thi_cuối_kỳ_ME2005_-_241.pdf',
    mode: 'written',
    description:
      'Đề thi cuối kỳ HK242 (file gốc không kèm đáp án — toàn bộ 12 câu đã được giải chi tiết & kiểm chứng toán học). Bao gồm Phần I (8 câu lý thuyết trọng tâm) và Phần II (4 bài tập có Hình 1, 2, 3: mạch DC 2 nguồn, Transistor PNP, Op-Amp không đảo, K-Map 4 biến).',
    questions: [
      {
        id: '242_Ia',
        label: 'Phần I – Câu a (0.5đ)',
        lo: 'L.O.1.1',
        section: 'Phần I – Trả lời ngắn (2.5 điểm)',
        q: 'Các đơn vị đo của các đại lượng điện áp, dòng điện, công suất, tụ điện và điện trở là gì?',
        answer: 'Điện áp: Volt (V); Dòng điện: Ampe (A); Công suất: Watt (W); Điện dung tụ điện: Farad (F); Điện trở: Ohm (Ω).',
        solution:
          '<p>Đơn vị chuẩn hệ SI của 5 đại lượng cơ bản: <strong>Điện áp</strong> = Volt (V); <strong>Cường độ dòng điện</strong> = Ampe (A); <strong>Công suất tác dụng</strong> = Watt (W); <strong>Điện dung tụ điện</strong> = Farad (F, thực tế hay dùng μF, nF, pF); <strong>Điện trở</strong> = Ohm (Ω).</p>',
      },
      {
        id: '242_Ib',
        label: 'Phần I – Câu b (0.25đ)',
        lo: 'L.O.1.3',
        section: 'Phần I – Trả lời ngắn (2.5 điểm)',
        q: 'Sự khác nhau cơ bản về nguyên lí hoạt động của Transistor (BJT) và MOSFET là gì?',
        answer: 'BJT là linh kiện điều khiển bằng dòng điện (dòng I_B điều khiển dòng I_C = β·I_B), còn MOSFET là linh kiện điều khiển bằng điện áp (điện áp V_GS tạo điện trường điều khiển dòng I_D, dòng cực cổng I_G ≈ 0).',
        solution:
          '<p><strong>BJT (Bipolar Junction Transistor):</strong> hoạt động dựa trên cả 2 loại hạt dẫn (điện tử và lỗ trống), là phần tử <em>điều khiển bằng dòng điện</em> — dòng nền I_B điều khiển dòng thu I_C.<br><strong>MOSFET (Metal-Oxide-Semiconductor FET):</strong> hoạt động dựa trên 1 loại hạt dẫn đa số, có lớp cách điện oxit ở cực Gate (I_G ≈ 0), là phần tử <em>điều khiển bằng điện áp</em> — điện áp V_GS tạo kênh dẫn điều khiển dòng I_D.</p>',
      },
      {
        id: '242_Ic',
        label: 'Phần I – Câu c (0.5đ)',
        lo: 'L.O.1.2',
        section: 'Phần I – Trả lời ngắn (2.5 điểm)',
        q: 'Nêu 04 đặc trưng cơ bản của vùng tiếp giáp PN.',
        answer: '1) Hình thành vùng nghèo (lớp điện tích không gian không có hạt dẫn tự do); 2) Tồn tại điện thế rào cản (≈ 0.7 V với Si, ≈ 0.3 V với Ge); 3) Dẫn điện theo một chiều khi phân cực thuận (V_F ≥ V_γ); 4) Chặn dòng khi phân cực ngược (chỉ có dòng rò rất nhỏ cho tới điện áp đánh thủng).',
        solution:
          '<p>4 đặc trưng cơ bản của tiếp giáp bán dẫn P–N:<br>1. <strong>Lớp tiếp xúc / Vùng nghèo (Depletion region):</strong> do khuếch tán hạt dẫn, tại biên P–N hình thành lớp ion cố định nghèo hạt dẫn tự do.<br>2. <strong>Điện thế tiếp xúc (hàng rào thế năng):</strong> V_γ ≈ 0.7 V (Si) hoặc 0.3 V (Ge).<br>3. <strong>Tính dẫn điện một chiều (phân cực thuận):</strong> khi đặt điện áp thuận V_AK > V_γ, vùng nghèo thu hẹp và dòng điện tăng nhanh.<br>4. <strong>Khả năng khóa & đánh thủng (phân cực ngược):</strong> khi phân cực ngược vùng nghèo mở rộng, chỉ có dòng rò rất nhỏ; nếu vượt điện áp đánh thủng V_BR dòng ngược tăng vọt.</p>',
      },
      {
        id: '242_Id',
        label: 'Phần I – Câu d (0.25đ)',
        lo: 'L.O.1.4',
        section: 'Phần I – Trả lời ngắn (2.5 điểm)',
        q: 'Một cổng logic có hai ngõ vào và một ngõ ra được kí hiệu lần lượt là A, B, Q. Mối quan hệ giữa ngõ vào và ngõ ra của cổng logic được mô tả bởi phương trình Q = A + B. Đây là cổng logic gì?',
        answer: 'Cổng logic OR (cổng HOẶC).',
        solution:
          '<p>Phép cộng logic (+) đại diện cho hàm <strong>OR</strong>: ngõ ra Q = 1 khi ít nhất một trong hai ngõ vào A hoặc B bằng 1, và Q = 0 chỉ khi A = B = 0.</p>',
      },
      {
        id: '242_Ie',
        label: 'Phần I – Câu e (0.25đ)',
        lo: 'L.O.1.5',
        section: 'Phần I – Trả lời ngắn (2.5 điểm)',
        q: `Áp dụng định lí De Morgan biến đổi rút gọn biểu thức: ${M.bar(M.bar('A') + ' + ' + M.bar('B'))}.`,
        answer: 'A · B',
        solution: `
          <p>Áp dụng định lý De Morgan cho tổng phủ định: ${M.bar('X + Y')} = ${M.bar('X')} · ${M.bar('Y')}, sau đó dùng tính chất phủ định kép (${M.bar(M.bar('X'))} = X):</p>
          <p class="math-expr">${M.bar(M.bar('A') + ' + ' + M.bar('B'))} = ${M.bar(M.bar('A'))} · ${M.bar(M.bar('B'))} = <strong>A · B</strong>.</p>
        `,
      },
      {
        id: '242_If',
        label: 'Phần I – Câu f (0.25đ)',
        lo: 'L.O.1.6',
        section: 'Phần I – Trả lời ngắn (2.5 điểm)',
        q: 'Để gia tăng độ lớn từ trường tạo ra bởi một cuộn dây, bạn sẽ áp dụng cách nào?',
        answer: 'Tăng cường độ dòng điện I qua cuộn dây, tăng số vòng dây N (hoặc mật độ vòng dây N/l), và đặt lõi sắt từ (độ từ thẩm μ lớn) vào bên trong cuộn dây.',
        solution: `
          <p>Cảm ứng từ trong lòng ống dây điện dài được tính bởi:</p>
          <p class="math-expr">B = μ_0 · μ_r · ${M.frac('N', 'l')} · I</p>
          <p>Do đó để tăng độ lớn từ trường B có thể: (1) <strong>Tăng cường độ dòng điện I</strong>; (2) <strong>Tăng số vòng dây N</strong> (hoặc cuốn chặt hơn để giảm chiều dài l); (3) <strong>Thêm lõi vật liệu sắt từ</strong> có độ từ thẩm tương đối μ_r cao (như thép kỹ thuật điện).</p>
        `,
      },
      {
        id: '242_Ig',
        label: 'Phần I – Câu g (0.25đ)',
        lo: 'L.O.1.7',
        section: 'Phần I – Trả lời ngắn (2.5 điểm)',
        q: 'Làm thế nào để động cơ không đồng bộ một pha có thể khởi động (trục rotor từ trạng thái đứng yên chuyển sang trạng thái quay)?',
        answer: 'Tạo từ trường quay ban đầu bằng cách bổ sung cuộn dây phụ (cuộn khởi động) đặt lệch pha không gian 90° điện với cuộn chính và mắc nối tiếp tụ điện (tụ khởi động / tụ ngậm) để lệch pha dòng điện; hoặc dùng vòng ngắn mạch trên cực từ (động cơ vòng chập).',
        solution:
          '<p>Dây quấn 1 pha chỉ tạo ra <em>từ trường đập mạch</em> (tổng 2 từ trường quay ngược chiều nhau có mô-men khởi động bằng 0 khi rotor đứng yên). Để tạo mô-men mở máy khác 0, người ta bố trí thêm <strong>cuộn dây phụ đặt lệch 90° điện</strong> so với cuộn chính và mắc nối tiếp <strong>tụ điện</strong> (tạo lệch pha dòng gần 90° → sinh từ trường quay elip/tròn). Ngoài ra ở động cơ công suất rất nhỏ còn dùng <strong>vòng chập ngắn mạch</strong> trên cực từ.</p>',
      },
      {
        id: '242_Ih',
        label: 'Phần I – Câu h (0.25đ)',
        lo: 'L.O.1.8',
        section: 'Phần I – Trả lời ngắn (2.5 điểm)',
        q: 'Nếu không sử dụng biến tần để điều khiển động cơ không đồng bộ ba pha, người ta còn áp dụng cách nào để bảo vệ động cơ khỏi quá tải?',
        answer: 'Sử dụng Rơ-le nhiệt (Overload Relay) kết hợp Contactor, hoặc CB bảo vệ động cơ (MPCB), hoặc rơ-le bảo vệ quá dòng điện tử / cảm biến nhiệt PTC đặt trong cuộn dây stator.',
        solution:
          '<p>Các giải pháp bảo vệ quá tải chuẩn công nghiệp không dùng biến tần:<br>• <strong>Rơ-le nhiệt (Thermal Overload Relay — OL/RN):</strong> gắn sau Contactor, tác động theo đặc tính thời gian ngược dựa trên độ cong thanh lưỡng kim.<br>• <strong>MPCB (Motor Protection Circuit Breaker):</strong> tích hợp cả bảo vệ ngắn mạch (từ) và quá tải (nhiệt) điều chỉnh được dòng định mức.<br>• <strong>Rơ-le quá dòng điện tử (EOCR)</strong> hoặc cảm biến nhiệt độ <strong>PTC / nhiệt điện trở</strong> nhúng trực tiếp trong bối dây stator.</p>',
      },
      {
        id: '242_II1',
        label: 'Phần II – Câu 1 (2.0đ)',
        lo: 'L.O.2.1',
        section: 'Phần II – Bài tập (7.5 điểm)',
        images: [{ src: 'assets/me2005/hk242_h1.png', caption: 'Hình 1 — Mạch điện DC gồm 2 nguồn (9 V và 2 V) và 4 điện trở' }],
        q: 'Cho mạch điện như Hình 1, với R_1 = 3 kΩ, R_2 = 1 kΩ, R_3 = 2 kΩ, R_4 = 1 kΩ.\na. Cường độ dòng điện tổng và cường độ dòng điện đi qua các điện trở R_1, R_2, R_3, R_4 là bao nhiêu mA? (1.5 điểm)\nb. Công suất tiêu thụ trên điện trở R_4 là bao nhiêu W? (0.25 điểm)\nc. Điện áp rơi trên điện trở R_3 là bao nhiêu Volt? (0.25 điểm)\n(Làm tròn đến 02 số thập phân)',
        answer: 'a) i = 8.00 mA, i_1 = 3.00 mA, i_2 = 5.00 mA, i_3 = 1.00 mA, i_4 = 4.00 mA; b) P_R4 = 0.02 W (chính xác 0.016 W = 16 mW); c) V_R3 = 2.00 V.',
        solution: `
          <p><strong>a) Tính các dòng điện (chọn dây đáy làm gốc 0 V):</strong></p>
          <p>Điện thế tại nút A nối trực tiếp nguồn 9 V ⇒ V_A = 9 V.</p>
          <p class="math-expr">i_1 = ${M.frac('V_A', 'R_1')} = ${M.frac('9 V', '3 kΩ')} = <strong>3.00 mA</strong></p>
          <p>Viết phương trình KCL tại nút B (i_2 = i_3 + i_4):</p>
          <p class="math-expr">${M.frac('V_A − V_B', 'R_2')} = ${M.frac('V_B − 2', 'R_3')} + ${M.frac('V_B', 'R_4')} ⇒ ${M.frac('9 − V_B', '1')} = ${M.frac('V_B − 2', '2')} + ${M.frac('V_B', '1')}</p>
          <p>Nhân hai vế với 2: 18 − 2 V_B = V_B − 2 + 2 V_B ⇒ 5 V_B = 20 ⇒ <strong>V_B = 4.00 V</strong>.</p>
          <p>Từ đó tính được từng dòng điện:</p>
          <ul>
            <li>i_2 = ${M.frac('9 − 4', '1 kΩ')} = <strong>5.00 mA</strong></li>
            <li>i_3 = ${M.frac('4 − 2', '2 kΩ')} = <strong>1.00 mA</strong></li>
            <li>i_4 = ${M.frac('4', '1 kΩ')} = <strong>4.00 mA</strong> (kiểm tra: i_3 + i_4 = 1 + 4 = 5 mA = i_2 ✓)</li>
            <li>Dòng tổng: i = i_1 + i_2 = 3.00 + 5.00 = <strong>8.00 mA</strong></li>
          </ul>
          <p><strong>b) Công suất tiêu thụ trên R_4:</strong></p>
          <p class="math-expr">P_R4 = i_4^2 · R_4 = (4 · 10^−3)^2 · 1000 = <strong>0.016 W</strong> (làm tròn 2 chữ số thập phân: <strong>0.02 W</strong>, tương đương 16 mW).</p>
          <p><strong>c) Điện áp rơi trên R_3:</strong></p>
          <p class="math-expr">V_R3 = i_3 · R_3 = 1.00 mA · 2 kΩ = <strong>2.00 V</strong>.</p>
        `,
      },
      {
        id: '242_II2',
        label: 'Phần II – Câu 2 (2.0đ)',
        lo: 'L.O.2.4',
        section: 'Phần II – Bài tập (7.5 điểm)',
        images: [{ src: 'assets/me2005/hk242_h2.png', caption: 'Hình 2 — Mạch Transistor PNP nguồn 12 V' }],
        q: 'Cho mạch điện như Hình 2, với R_1 = 10 kΩ, R_2 = 2.2 kΩ, R_3 = 47 kΩ, R_4 = 10 kΩ, i_C = 5.4 mA, V_EB = 0.82 V.\na. Cường độ dòng điện i_B và i_E của transistor là bao nhiêu mA? (1.5 điểm)\nb. Điện áp rơi trên điện trở R_2 và R_4 là bao nhiêu Volt? (0.5 điểm)\n(Làm tròn đến 02 số thập phân)',
        answer: 'a) i_B = 0.10 mA, i_E = 5.50 mA; b) V_R2 = 11.88 V, V_R4 = 6.50 V.',
        solution: `
          <p>Transistor có mũi tên cực E hướng vào trong → loại <strong>PNP</strong>, cực E nối lên +12 V (V_E = 12 V), nên điện thế cực B là:</p>
          <p class="math-expr">V_B = V_E − V_EB = 12 − 0.82 = 11.18 V</p>
          <p><strong>a) Tính i_B và i_E:</strong></p>
          <p>Gọi A là nút nối chung của R_1, R_4, R_3. Quy đổi cầu phân áp R_1 – R_4 về mạch tương đương Thévenin tại nút A:</p>
          <p class="math-expr">V_Th = 12 · ${M.frac('R_4', 'R_1 + R_4')} = 12 · ${M.frac('10', '10 + 10')} = 6.00 V ;   R_Th = R_1 || R_4 = ${M.frac('10 · 10', '10 + 10')} = 5.00 kΩ</p>
          <p>Dòng i_B đi ra khỏi cực B của PNP qua R_3 về nút A:</p>
          <p class="math-expr">i_B = ${M.frac('V_B − V_Th', 'R_3 + R_Th')} = ${M.frac('11.18 − 6.00', '47 + 5')} = ${M.frac('5.18', '52')} ≈ 0.0996 mA ≈ <strong>0.10 mA</strong></p>
          <p>Dòng cực phát E:</p>
          <p class="math-expr">i_E = i_C + i_B = 5.4 + 0.10 = <strong>5.50 mA</strong></p>
          <p><strong>b) Tính điện áp rơi trên R_2 và R_4:</strong></p>
          <p class="math-expr">V_R2 = i_C · R_2 = 5.4 mA · 2.2 kΩ = <strong>11.88 V</strong> (kiểm tra V_EC = 12 − 11.88 = 0.12 V > 0 ✓)</p>
          <p class="math-expr">V_R4 = V_A = V_Th + i_B · R_Th = 6.00 + 0.0996 · 5 = 6.498 V ≈ <strong>6.50 V</strong>.</p>
          <p><em>(Kiểm tra KCL tại nút A: i_R1 = (12 − 6.50)/10k = 0.55 mA; i_B = (11.18 − 6.50)/47k = 0.10 mA; i_R4 = 6.50/10k = 0.65 mA = i_R1 + i_B ✓!)</em></p>
        `,
      },
      {
        id: '242_II3',
        label: 'Phần II – Câu 3 (1.5đ)',
        lo: 'L.O.2.4',
        section: 'Phần II – Bài tập (7.5 điểm)',
        images: [{ src: 'assets/me2005/hk242_h3.png', caption: 'Hình 3 — Mạch khuếch đại không đảo dùng OPAMP' }],
        q: 'Cho mạch điện như Hình 3, với R_1 = 1 kΩ, R_2 = 2 kΩ, R_3 = 2 kΩ.\na. Tính hệ số khuếch đại của mạch OPAMP (1.25 điểm)\nb. Tính điện áp ngõ ra V_o của OPAMP? (0.25 điểm)',
        answer: 'a) Hệ số khuếch đại A_v = 2.00; b) V_o = 4.00 V.',
        solution: `
          <p><strong>a) Tính hệ số khuếch đại A_v:</strong></p>
          <p>Với OPAMP lý tưởng: dòng vào hai ngõ vào bằng 0 (i_+ = i_− = 0) và có hồi tiếp âm nên V_+ = V_−.</p>
          <p>Nhánh ngõ vào không đảo (+): không có dòng qua R_1 nên V_+ = V_in = 2 V.</p>
          <p>Nhánh ngõ vào đảo (−): tạo thành cầu phân áp giữa V_o và GND qua R_3, R_2:</p>
          <p class="math-expr">V_− = V_o · ${M.frac('R_2', 'R_2 + R_3')} = V_+ = V_in</p>
          <p class="math-expr">⇒ A_v = ${M.frac('V_o', 'V_in')} = 1 + ${M.frac('R_3', 'R_2')} = 1 + ${M.frac('2 kΩ', '2 kΩ')} = <strong>2.00</strong></p>
          <p><strong>b) Điện áp ngõ ra V_o:</strong></p>
          <p class="math-expr">V_o = A_v · V_in = 2.00 · 2 V = <strong>4.00 V</strong>.</p>
        `,
      },
      {
        id: '242_II4',
        label: 'Phần II – Câu 4 (2.0đ)',
        lo: 'L.O.2.6',
        section: 'Phần II – Bài tập (7.5 điểm)',
        q: 'Cho mạch logic gồm 4 ngõ vào và 1 ngõ ra kí hiệu lần lượt là A, B, C, D và Y, trong đó A là bit có trọng số lớn nhất (MSB). Các ngõ vào A, B, C, D tạo thành số nhị phân 4-bit tương ứng với các trường hợp 0 – 15. Ngõ ra Y bằng 0 tương ứng với các trường hợp 4, 5, 6, 12, 14. Tất cả các trường hợp còn lại, ngõ ra bằng 1.\na. Lập bảng sự thật mô tả mối quan hệ giữa ngõ vào và ngõ ra của mạch logic (0.5 điểm)\nb. Rút gọn phương trình logic (1.5 điểm).',
        answer: `Y = ${M.bar('B')} + AD + CD  (hoặc dạng tích các tổng POS: Y = (${M.bar('B')} + D)(A + ${M.bar('B')} + C))`,
        solution: `
          <p><strong>a) Bảng sự thật (m_0 → m_15):</strong></p>
          <p>Các trường hợp <strong>Y = 0</strong>: m_4 (0100), m_5 (0101), m_6 (0110), m_12 (1100), m_14 (1110). 11 trường hợp còn lại có <strong>Y = 1</strong>.</p>
          <p><strong>b) Rút gọn bằng Bìa Karnaugh 4 biến (AB hàng: 00, 01, 11, 10; CD cột: 00, 01, 11, 10):</strong></p>
          <p><strong>Cách 1 — Nhóm các ô bằng 1 (dạng SOP):</strong></p>
          <ul>
            <li>Nhóm 8 ô có B = 0 (hàng 00 và hàng 10): <strong>${M.bar('B')}</strong></li>
            <li>Nhóm 4 ô có A = 1, D = 1 (m_9, m_11, m_13, m_15): <strong>AD</strong></li>
            <li>Nhóm 4 ô có C = 1, D = 1 (m_3, m_7, m_11, m_15): <strong>CD</strong></li>
          </ul>
          <p class="math-expr">⇒ Y = <strong>${M.bar('B')} + AD + CD</strong> = ${M.bar('B')} + D(A + C).</p>
          <p><strong>Cách 2 — Nhóm các ô bằng 0 (dạng POS):</strong></p>
          <ul>
            <li>Nhóm 4 ô bằng 0 {4, 6, 12, 14} có B = 1, D = 0 → nhân tử (${M.bar('B')} + D)</li>
            <li>Nhóm 2 ô bằng 0 {4, 5} có A = 0, B = 1, C = 0 → nhân tử (A + ${M.bar('B')} + C)</li>
          </ul>
          <p class="math-expr">⇒ Y = (${M.bar('B')} + D)(A + ${M.bar('B')} + C) = ${M.bar('B')} + D(A + C) ✓ (khớp 100% ở cả 16 dòng!).</p>
        `,
      },
    ],
  });

  // =========================================================================
  // ĐỀ 3: HK221 (28/12/2022 — ME2005 — 40 CÂU TRẮC NGHIỆM + 13 HÌNH/BẢNG)
  // =========================================================================
  window.ME2005_EXAMS.push({
    id: 'hk221',
    shortName: 'Đề HK221 (40 câu TN)',
    title: 'Đề Thi Cuối Kỳ HK1 2022–2023 — ME2005 (40 Câu Trắc Nghiệm)',
    meta: '28/12/2022 • 80 phút • 40 câu Trắc nghiệm • 12 Hình vẽ & ảnh thật + Bảng 1',
    sourceFile: 'đề_thi_cuối_kỳ_ME2005_-_2022.pdf',
    mode: 'mcq',
    description:
      'Trọn bộ 40 câu trắc nghiệm đề thi gốc HK221 (có đáp án chính thức của khoa Cơ khí), đầy đủ ảnh cắt nét cao từ Hình 1 đến Hình 12 và Bảng 1 (bao gồm nhãn động cơ Siemens 30 HP, Rơ-le nhiệt SIRIUS 3RU1116, Contactor LS MC-65a và mạch cách ly quang PC817).',
    questions: [
      {
        id: '221_01', num: 1, lo: 'L.O.1.1',
        q: 'Đơn vị đo cường độ dòng điện là gì?',
        options: ['VAR', 'Ampe', 'KVA', 'Volt'],
        answer: 1,
        explanation: 'Cường độ dòng điện đo bằng Ampe (A). Volt là điện áp, VAR là công suất phản kháng, KVA là công suất biểu kiến.',
      },
      {
        id: '221_02', num: 2, lo: 'L.O.1.2',
        images: [{ src: 'assets/me2005/hk221_h1.png', caption: 'Hình 1 — Cầu phân áp R1 = 3 kΩ, R2 = 2 kΩ, nguồn 5 V' }],
        q: 'Cho mạch điện như Hình 1, giá trị điện áp V_o là bao nhiêu?',
        options: ['1 V', '2 V', '3 V', '4 V'],
        answer: 1,
        explanation: `Mạch cầu phân áp không tải: V_o = 5 · ${M.frac('R_2', 'R_1 + R_2')} = 5 · ${M.frac('2', '3 + 2')} = 2 V.`,
      },
      {
        id: '221_03', num: 3, lo: 'L.O.1.3',
        images: [{ src: 'assets/me2005/hk221_h2.png', caption: 'Hình 2 — Nguồn 5 V, Diode D1, điện trở R3 = 3 kΩ' }],
        q: 'Cho mạch điện như Hình 2, điện áp rơi của diode là 0.7 V, điện áp V_o là bao nhiêu?',
        options: ['0 V', '1 V', '2 V', '3 V'],
        answer: 0,
        explanation: 'Quan sát Hình 2: cực dương nguồn 5 V nối vào Cathode (vạch ngang) của diode D_1 nên D_1 phân cực ngược (khóa, I = 0) ⇒ V_o = I · R_3 = 0 V.',
      },
      {
        id: '221_04', num: 4, lo: 'L.O.1.4',
        images: [{ src: 'assets/me2005/hk221_b1.png', caption: 'Bảng 1 — Bảng chân trị 2 ngõ vào A, B và ngõ ra Q' }],
        q: 'Bảng chân trị trong Bảng 1 là mô tả trạng thái của cổng logic nào?',
        options: ['Cổng logic OR', 'Cổng logic XOR', 'Cổng logic AND', 'Tất cả đều sai'],
        answer: 1,
        explanation: 'Ngõ ra Q = 1 khi A và B khác nhau (01, 10) và Q = 0 khi A = B (00, 11) — đây chính là cổng XOR (Q = A ⊕ B).',
      },
      {
        id: '221_05', num: 5, lo: 'L.O.1.5',
        q: 'Kết quả rút gọn để tối thiểu số cổng logic của biểu thức logic Q = (A + B)(A + C) là gì?',
        options: ['A + AB + AC + BC', 'A + AB', 'A + BC', 'A + AC'],
        answer: 2,
        explanation: 'Q = AA + AC + AB + BC = A(1 + B + C) + BC = A + BC (tính chất phân phối của phép cộng đối với phép nhân).',
      },
      {
        id: '221_06', num: 6, lo: 'L.O.1.6',
        q: 'Khi cho dòng điện một chiều đi qua một đoạn dây dẫn điện, xung quanh đoạn dây dẫn điện xuất hiện:',
        options: ['Từ trường', 'Điện trường', 'Nam châm điện', 'Tất cả đều đúng'],
        answer: 0,
        explanation: 'Theo thí nghiệm Oersted / định luật Ampère, xung quanh dây dẫn mang dòng điện luôn tồn tại từ trường (đường sức từ là các vòng tròn đồng tâm bao quanh dây dẫn).',
      },
      {
        id: '221_07', num: 7, lo: 'L.O.1.7',
        q: 'Các thành phần chổi than, cổ góp là cấu phần của động cơ nào?',
        options: ['Động cơ bước', 'Động cơ 3 pha không đồng bộ', 'Động cơ AC servo', 'Động cơ DC'],
        answer: 3,
        explanation: 'Động cơ DC có chổi than (Brushed DC) dùng hệ chổi than – cổ góp cơ khí để dẫn điện vào phần ứng quay và đảo chiều dòng điện giữ mô-men quay cùng chiều.',
      },
      {
        id: '221_08', num: 8, lo: 'L.O.1.8',
        q: 'Thiết bị nào là khí cụ điện đóng cắt có điều khiển bằng tín hiệu điện?',
        options: ['MCCB', 'Cầu chì', 'Contactor', 'ELCB'],
        answer: 2,
        explanation: 'Contactor đóng cắt mạch động lực từ xa bằng tín hiệu điện cấp cho cuộn hút nam châm điện; còn MCCB/ELCB chủ yếu đóng cắt bằng tay hoặc tự ngắt khi sự cố, cầu chì tự đứt khi quá dòng.',
      },
      {
        id: '221_09', num: 9, lo: 'L.O.1.3',
        images: [{ src: 'assets/me2005/hk221_h3.png', caption: 'Hình 3 — Hình dạng vỏ TO-92 và ký hiệu linh kiện bán dẫn' }],
        q: 'Kí hiệu ở Hình 3 là của linh kiện nào?',
        options: ['Transistor PNP', 'Transistor NPN', 'MOSFET kênh N', 'MOSFET kênh P'],
        answer: 1,
        explanation: 'Ba cực ký hiệu C, B, E và mũi tên ở cực E hướng ra ngoài là ký hiệu chuẩn của Transistor BJT loại NPN.',
      },
      {
        id: '221_10', num: 10, lo: 'L.O.1.7',
        images: [{ src: 'assets/me2005/hk221_h5.png', caption: 'Hình 5 — Nhãn thông số động cơ 3 pha Siemens (H.P. = 30.00)' }],
        q: 'Công suất của động cơ có nhãn thông số như Hình 5 là bao nhiêu?',
        options: ['30 kW', '17.5 kW', '45 kW', '22.5 kW'],
        answer: 3,
        explanation: 'Trên nhãn Hình 5 ghi H.P. = 30.00 (30 mã lực). Quy đổi: 1 HP ≈ 0.746 kW (hoặc lấy tròn 0.75 kW) ⇒ P = 30 × 0.746 ≈ 22.38 kW ≈ 22.5 kW.',
      },
      {
        id: '221_11', num: 11, lo: 'L.O.2.1',
        images: [{ src: 'assets/me2005/hk221_h4.png', caption: 'Hình 4 — Nguồn 15 V, R4 = 10 kΩ, R1 = 5 kΩ, R2 = 5 kΩ' }],
        q: 'Cường độ dòng điện i, trong mạch điện như Hình 4, là bao nhiêu milliampere?',
        options: ['1', '3', '7.5', '15'],
        answer: 1,
        explanation: `Nhánh phải gồm R_1 nối tiếp R_2: R_12 = 5 + 5 = 10 kΩ. Mắc song song với R_4 = 10 kΩ ⇒ R_tđ = 10 || 10 = 5 kΩ. Do đó i = ${M.frac('15 V', '5 kΩ')} = 3 mA.`,
      },
      {
        id: '221_12', num: 12, lo: 'L.O.2.2',
        q: 'Phương trình nào dưới đây mô tả nguồn điện AC với hiệu điện thế hiệu dụng 220 V, tần số 50 Hz?',
        options: ['V(t) = 220 sin(2π·50t)', `V(t) = 220${M.sqrt('2')} sin(2πt)`, 'V(t) = 311 sin(2π·50t)', 'V(t) = 220 sin(2πt)'],
        answer: 2,
        explanation: `Biên độ cực đại V_m = V_rms · ${M.sqrt('2')} = 220 · 1.414 ≈ 311 V và tần số góc ω = 2πf = 2π·50 rad/s ⇒ V(t) = 311 sin(2π·50t).`,
      },
      {
        id: '221_13', num: 13, lo: 'L.O.2.3',
        q: 'Trong cùng điều kiện làm việc và tình trạng cách điện, nguồn điện nào sau đây có nguy cơ gây nguy hiểm nhất cho con người bởi hiện tượng điện giật?',
        options: ['Nguồn điện AC 2 V 50 Hz', 'Nguồn điện AC 2 V 100 Hz', 'Nguồn điện DC 2 V 200 A', 'Nguồn điện DC 200 V 2 A'],
        answer: 3,
        explanation: 'Theo định luật Ohm, dòng điện chạy qua cơ thể người I = U / R_người phụ thuộc vào điện áp nguồn (với R_người ≈ 1–2 kΩ). Các nguồn 2 V chỉ tạo dòng cỡ 1–2 mA (an toàn), trong khi nguồn 200 V (khả năng cấp tới 2 A) tạo dòng ≈ 100–200 mA đi qua tim — cực kỳ nguy hiểm!',
      },
      {
        id: '221_14', num: 14, lo: 'L.O.2.4',
        images: [{ src: 'assets/me2005/hk221_h10.png', caption: 'Hình 10 — Mạch phân cực cố định Transistor NPN Q1 nguồn 15 V' }],
        q: 'Cho mạch điện phân cực transistor như Hình 10 với R_1 = R_2 = 10 kΩ, cường độ dòng điện đi vào cực nền (Base) của transistor là bao nhiêu milliampere, biết rằng V_BE = 1 V.',
        options: ['1.4', '1.5', '1', '0.7'],
        answer: 0,
        explanation: `Áp dụng KVL cho vòng nguồn 15 V – R_2 – BE: I_B = ${M.frac('V_CC − V_BE', 'R_2')} = ${M.frac('15 − 1', '10 kΩ')} = 1.4 mA.`,
      },
      {
        id: '221_15', num: 15, lo: 'L.O.2.5',
        q: 'Mạch logic có phương trình ngõ ra Q = A(A + C) + B(A + C), trong đó A, B, C là các ngõ vào logic, sử dụng tối thiểu bao nhiêu cổng logic với 2 ngõ vào?',
        options: ['1', '2', '3', '4'],
        answer: 1,
        explanation: 'Rút gọn: Q = (A + B)(A + C) = A + BC. Cần đúng 2 cổng 2 ngõ vào: 1 cổng AND (tính BC) và 1 cổng OR (tính A + BC).',
      },
      {
        id: '221_16', num: 16, lo: 'L.O.2.6',
        q: `Phương trình logic Q = ${M.bar('A')}BC + A${M.bar('B')}C + ABC + ${M.bar('A')}B${M.bar('C')} + ${M.bar('A')}${M.bar('B')}C có thể rút gọn thành dạng nào dưới đây?`,
        options: [
          `${M.bar('A')}B + ${M.bar('B')}C + ABC`,
          `${M.bar('A')}C + ${M.bar('B')}C + ABC`,
          `A${M.bar('B')} + B${M.bar('C')} + ABC`,
          `AC + ${M.bar('B')}C + ABC`,
        ],
        answer: 0,
        explanation: `Nhóm các số hạng: (${M.bar('A')}BC + ${M.bar('A')}B${M.bar('C')}) = ${M.bar('A')}B; (A${M.bar('B')}C + ${M.bar('A')}${M.bar('B')}C) = ${M.bar('B')}C; giữ lại ABC ⇒ Q = ${M.bar('A')}B + ${M.bar('B')}C + ABC (dạng tối giản nhất nữa là ${M.bar('A')}B + C, tương đương hoàn toàn với đáp án a).`,
      },
      {
        id: '221_17', num: 17, lo: 'L.O.2.7',
        q: 'Tại sao khi sử dụng động cơ không đồng bộ ba pha, người ta thường thiết kế mạch khởi động với chế độ đổi nối sao – tam giác?',
        options: ['Giảm cường độ dòng điện khi khởi động', 'Tăng tốc độ động cơ khi khởi động', 'Giảm điện trở cuộn dây khi khởi động', 'Đáp án b và c đều đúng'],
        answer: 0,
        explanation: 'Khởi động ở chế độ Sao (Y) làm điện áp đặt lên mỗi pha cuộn dây giảm √3 lần so với Tam giác (Δ), giúp dòng điện dây khởi động giảm 3 lần (đồng thời mô-men khởi động cũng giảm 3 lần).',
      },
      {
        id: '221_18', num: 18, lo: 'L.O.2.8',
        q: 'Làm thế nào để đảo chiều động cơ không đồng bộ ba pha khi kết nối ban đầu với nguồn ba pha theo thứ tự pha lần lượt là U–V–W?',
        options: ['Đảo thứ tự U–V–W thành W–U–V', 'Đảo thứ tự U–V–W thành V–W–U', 'Cả a và b đều đúng', 'Đảo thứ tự U–V–W thành V–U–W'],
        answer: 3,
        explanation: 'W–U–V và V–W–U chỉ là dịch vòng (giữ nguyên thứ tự pha thuận). Để đảo chiều từ trường quay phải hoán vị đúng 2 pha bất kỳ với nhau, ví dụ U–V–W → V–U–W.',
      },
      {
        id: '221_19', num: 19, lo: 'L.O.4.1',
        images: [{ src: 'assets/me2005/hk221_h7.png', caption: 'Hình 7 — Contactor 3 pha LS Metasol MC-65a (ngõ vào R/1/L1, S/3/L2, T/5/L3)' }],
        q: 'Khi sử dụng thiết bị như Hình 7 để đóng cắt nguồn động lực ba pha, các dây nguồn động lực ba pha được đấu vào các chân (terminal) nào?',
        options: ['1, 2, 3', '1, 3, 5', '13, 14, 15', '21, 22, 44'],
        answer: 1,
        explanation: 'Theo chuẩn IEC hiển thị ngay trên đầu Contactor Hình 7: 3 cực nguồn động lực đầu vào là R/1/L1, S/3/L2, T/5/L3 (chân 1, 3, 5) và 3 cực ra tải là U/2/T1, V/4/T2, W/6/T3 (chân 2, 4, 6).',
      },
      {
        id: '221_20', num: 20, lo: 'L.O.3.3',
        q: 'Để tránh hiện tượng rò rỉ dòng điện trên thiết bị tải ba pha, có thể sử dụng khí cụ điện nào sau đây?',
        options: ['MCCB', 'Circuit protector (CP)', 'ELCB', 'Overload relay'],
        answer: 2,
        explanation: 'ELCB (Earth Leakage Circuit Breaker — aptomat chống giật/chống rò) phát hiện dòng rò xuống đất (thường 15–30 mA) để ngắt mạch tức thì bảo vệ người và thiết bị.',
      },
      {
        id: '221_21', num: 21, lo: 'L.O.2.4',
        images: [{ src: 'assets/me2005/hk221_h10.png', caption: 'Hình 10 — Định cỡ R2 theo dòng I_C yêu cầu' }],
        q: 'Cho mạch điện như Hình 10, giá trị điện trở R_2 là bao nhiêu để cường độ dòng điện đi qua điện trở R_1 nhỏ nhất là 100 mA, biết rằng β = 100, V_BE = 1 V.',
        options: ['R_2 > 14 kΩ', 'R_2 ≤ 14 kΩ', 'R_2 > 18 kΩ', '14 kΩ < R_2 ≤ 18 kΩ'],
        answer: 1,
        explanation: `Để I_C ≥ 100 mA cần I_B ≥ ${M.frac('I_C', 'β')} = ${M.frac('100 mA', '100')} = 1 mA. Mà I_B = ${M.frac('15 − 1', 'R_2')} = ${M.frac('14', 'R_2')} ≥ 1 mA ⇒ R_2 ≤ 14 kΩ.`,
      },
      {
        id: '221_22', num: 22, lo: 'L.O.2.4',
        images: [{ src: 'assets/me2005/hk221_h10.png', caption: 'Hình 10 — Điều kiện Transistor Q1 dẫn bão hòa với R1 = 200 Ω' }],
        q: 'Cho mạch điện như Hình 10, giá trị điện trở R_2 là bao nhiêu để transistor hoạt động với chế độ dẫn bão hòa, biết rằng β = 100, R_1 = 200 Ω, V_BE = 1 V.',
        options: ['R_2 = ∞ Ω', 'R_2 = 100 kΩ', 'R_2 > 18 kΩ', 'R_2 ≤ 18 kΩ'],
        answer: 3,
        explanation: `Dòng bão hòa cực thu (coi V_CE(sat) ≈ 0 V): I_C(sat) = ${M.frac('15', '200')} = 75 mA ⇒ cần I_B ≥ ${M.frac('75 mA', '100')} = 0.75 mA ⇒ R_2 ≤ ${M.frac('15 − 1', '0.75 mA')} = 18.67 kΩ. Trong các lựa chọn, R_2 ≤ 18 kΩ thỏa điều kiện bão hòa chắc chắn.`,
      },
      {
        id: '221_23', num: 23, lo: 'L.O.2.2',
        images: [{ src: 'assets/me2005/hk221_h8.png', caption: 'Hình 8 — Mạch xoay chiều R–L nối tiếp' }],
        q: 'Cho mạch điện như Hình 8 với nguồn điện AC 220 V 50 Hz, R = 100 Ω, L = 330 mH, cường độ dòng điện đi qua mạch là bao nhiêu?',
        options: ['1.5 A', '15 A', '0.5 A', '5 A'],
        answer: 0,
        explanation: `Cảm kháng X_L = 2πfL = 2π·50·0.33 = 103.67 Ω. Tổng trở Z = ${M.sqrt('100^2 + 103.67^2')} = 144.04 Ω ⇒ I = ${M.frac('220', '144.04')} = 1.53 A ≈ 1.5 A.`,
      },
      {
        id: '221_24', num: 24, lo: 'L.O.2.2',
        images: [{ src: 'assets/me2005/hk221_h8.png', caption: 'Hình 8 — Tính hệ số công suất cos φ của mạch R–L' }],
        q: 'Cho mạch điện như Hình 8 với nguồn điện AC 220 V 50 Hz, R = 100 Ω, L = 330 mH, hệ số cos φ của mạch là bao nhiêu?',
        options: ['0.5', '0.6', '0.7', '0.8'],
        answer: 2,
        explanation: `Với R = 100 Ω và Z = 144.04 Ω (từ Câu 23): cos φ = ${M.frac('R', 'Z')} = ${M.frac('100', '144.04')} = 0.694 ≈ 0.7.`,
      },
      {
        id: '221_25', num: 25, lo: 'L.O.2.6',
        q: `Mạch logic có phương trình Q = ${M.bar('A')}BC + A${M.bar('B')}C + ABC + ${M.bar('A')}B${M.bar('C')} + ${M.bar('A')}${M.bar('B')}C có thể sử dụng tối thiểu bao nhiêu cổng logic OR với hai ngõ vào?`,
        options: ['1', '2', '3', '4'],
        answer: 0,
        explanation: `Rút gọn tối giản (bằng K-Map 3 biến cho các minterm m_1, m_2, m_3, m_5, m_7): nhóm 4 ô {1,3,5,7} cho C và nhóm 2 ô {2,3} cho ${M.bar('A')}B ⇒ Q = ${M.bar('A')}B + C. Chỉ cần đúng 1 cổng OR 2 ngõ vào.`,
      },
      {
        id: '221_26', num: 26, lo: 'L.O.2.6',
        q: `Phương trình Q = ${M.bar('A')}BC + A${M.bar('B')}C + ABC + ${M.bar('A')}B${M.bar('C')} + ${M.bar('A')}${M.bar('B')}C có thể biểu diễn dưới dạng nào sau đây? Biết rằng A là bit có giá trị lớn nhất (MSB).`,
        options: ['Q = ∑m(1, 2, 3, 5, 7)', 'Q = ∏M(1, 2, 3, 5, 7)', 'Q = ∑m(1, 2, 3, 4, 5)', 'Q = ∏M(1, 2, 3, 4, 5)'],
        answer: 0,
        explanation: `Đổi từng minterm sang nhị phân (A B C): ${M.bar('A')}${M.bar('B')}C = 001 (1); ${M.bar('A')}B${M.bar('C')} = 010 (2); ${M.bar('A')}BC = 011 (3); A${M.bar('B')}C = 101 (5); ABC = 111 (7) ⇒ Q = ∑m(1, 2, 3, 5, 7).`,
      },
      {
        id: '221_27', num: 27, lo: 'L.O.4.4',
        q: 'Hãy lựa chọn động cơ phù hợp với điều kiện và yêu cầu: tần suất hoạt động thấp, tối ưu tính kinh tế, trang bị trên xe ô tô.',
        options: ['Động cơ BLDC', 'Động cơ Brushed DC', 'Động cơ AC không đồng bộ', 'Động cơ bước'],
        answer: 1,
        explanation: 'Trên ô tô dùng nguồn ắc-quy DC 12 V; với các cơ cấu tần suất hoạt động thấp (nâng hạ kính, gạt nước, chỉnh ghế) thì động cơ Brushed DC rẻ nhất, mạch điều khiển cực đơn giản và không lo mòn chổi than nhanh.',
      },
      {
        id: '221_28', num: 28, lo: 'L.O.4.3',
        q: 'Kỹ sư A phát hiện một máy sản xuất trong công ty không hoạt động bình thường do một relay trong tủ điện bị dính chập tiếp điểm, mặc dù cuộn coil của relay vẫn đóng ngắt bình thường theo chu trình hoạt động với tần số 1 Hz. Giải pháp nào tốt nhất kỹ sư A nên lựa chọn nếu bỏ qua thời gian dừng máy sản xuất do bảo trì sửa chữa?',
        options: ['Thay bằng relay mới cùng loại', 'Thay bằng MCCB có thông số phù hợp', 'Thay bằng contactor có thông số phù hợp', 'Thay bằng solid-state relay có thông số phù hợp'],
        answer: 3,
        explanation: 'Đóng cắt liên tục ở tần số 1 Hz (86 400 lần/ngày!) sẽ nhanh chóng làm cháy dính tiếp điểm cơ khí của relay/contactor. Rơ-le bán dẫn (Solid-State Relay — SSR) không có tiếp điểm cơ khí, tuổi thọ đóng cắt cực cao nên là giải pháp tốt nhất.',
      },
      {
        id: '221_29', num: 29, lo: 'L.O.4.2',
        q: 'Kỹ sư A phát hiện vỏ tủ điện của một máy sản xuất bị rò điện và không có bất kỳ thiết bị chống rò điện nào được lắp đặt bên trong tủ điện. Giải pháp nào tốt nhất kỹ sư A nên chọn để đảm bảo cho máy tiếp tục hoạt động và an toàn điện cho những đồng nghiệp khác?',
        options: ['Chỉ lắp đặt bổ sung thiết bị ELCB', 'Chỉ dán giấy cảnh báo nguy hiểm', 'Chỉ đấu nối vỏ tủ điện với điện cực nối đất', 'Chỉ đấu nối vỏ tủ điện với dây trung tính'],
        answer: 2,
        explanation: 'Lưu ý yêu cầu "đảm bảo cho máy TIẾP TỤC HOẠT ĐỘNG và an toàn điện": nếu chỉ lắp ELCB khi tủ đang rò điện thì ELCB sẽ nhảy ngắt ngay làm dừng máy; nối vỏ với dây trung tính rất nguy hiểm nếu đứt dây N; nối đất bảo vệ (PE) vỏ tủ kéo điện thế vỏ về gần 0 V đảm bảo an toàn trong lúc vận hành.',
      },
      {
        id: '221_30', num: 30, lo: 'L.O.4.4',
        q: 'Kỹ sư A được giao nhiệm vụ thay thế động cơ AC không đồng bộ ba pha đã hư hỏng bằng một trong hai động cơ mới có ghi thông số lần lượt như sau: Δ/Y 220/380 V và Δ/Y 110/220 V, biết rằng nguồn điện trong công ty sử dụng ba pha điện áp pha 220 V. Kỹ sư A nên chọn động cơ và cấu hình các cuộn dây như thế nào?',
        options: ['Chọn Δ/Y 220/380 và cấu hình Δ', 'Chọn Δ/Y 110/220 và cấu hình Y', 'Chọn Δ/Y 220/380 và cấu hình Y', 'Chọn Δ/Y 110/220 và cấu hình Δ'],
        answer: 2,
        explanation: `Lưới 3 pha có điện áp PHA U_p = 220 V ⇒ điện áp DÂY U_d = 220 · ${M.sqrt('3')} ≈ 380 V. Với lưới U_d = 380 V phải chọn động cơ nhãn Δ/Y 220/380 V và đấu hình Sao (Y) để mỗi cuộn pha chịu đúng 220 V.`,
      },
      {
        id: '221_31', num: 31, lo: 'L.O.2.1',
        images: [{ src: 'assets/me2005/hk221_h9.png', caption: 'Hình 9 — Mạch DC 2 nguồn BAT1 = 9 V, BAT2 = 6 V và R1 = R2 = R3 = 10 kΩ' }],
        q: 'Cho mạch điện như Hình 9, cường độ dòng điện i_3 là bao nhiêu milliampere?',
        options: ['0.1', '0.4', '1', '4'],
        answer: 0,
        explanation: `Gọi điện thế nút trên cùng là V_A (dây đáy là 0 V). KCL tại nút A (i_1 + i_3 = i_2): ${M.frac('9 − V_A', '10k')} + ${M.frac('6 − V_A', '10k')} = ${M.frac('V_A', '10k')} ⇒ 9 − V_A + 6 − V_A = V_A ⇒ 3 V_A = 15 ⇒ V_A = 5 V. Suy ra i_3 = ${M.frac('6 − 5', '10 kΩ')} = 0.1 mA.`,
      },
      {
        id: '221_32', num: 32, lo: 'L.O.2.1',
        images: [{ src: 'assets/me2005/hk221_h9.png', caption: 'Hình 9 — Tính điện áp trên điện trở R2' }],
        q: 'Cho mạch điện như Hình 9, điện áp giữa hai đầu điện trở R_2 là bao nhiêu volt?',
        options: ['4', '1', '5', '10'],
        answer: 2,
        explanation: 'Từ kết quả Câu 31, điện thế tại nút chung trên R_2 là V_A = 5 V và đầu dưới R_2 nối gốc 0 V ⇒ V_R2 = 5 V.',
      },
      {
        id: '221_33', num: 33, lo: 'L.O.2.4',
        images: [{ src: 'assets/me2005/hk221_h12.png', caption: 'Hình 12 — Mạch Transistor PNP nguồn 15 V, R2 = 470 Ω ở cực E, R1 = 1 kΩ ở cực B' }],
        q: 'Cho mạch điện như Hình 12, tính cường độ dòng điện cực phát (Emitter) của transistor, biết rằng V_EB = 0.84 V, β = 100.',
        options: ['29.5 mA', '0.29 mA', '29.2 mA', '31.9 mA'],
        answer: 0,
        explanation: `Áp dụng KVL cho vòng nguồn 15 V – R_2 – EB – R_1 – GND: 15 = I_E R_2 + V_EB + I_B R_1. Thay I_E = (β + 1) I_B = 101 I_B ⇒ I_B = ${M.frac('15 − 0.84', '1000 + 101·470')} = ${M.frac('14.16', '48470')} = 0.2921 mA ⇒ I_E = 101 · 0.2921 = 29.5 mA.`,
      },
      {
        id: '221_34', num: 34, lo: 'L.O.2.4',
        images: [{ src: 'assets/me2005/hk221_h12.png', caption: 'Hình 12 — Tính điện áp V_EC của transistor Q1' }],
        q: 'Cho mạch điện như Hình 12, tính điện áp chênh lệch giữa cực phát (Emitter) và cực thu (Collector) của transistor, biết rằng V_EB = 0.84 V, β = 100.',
        options: ['15 V', '1.15 V', '0.84 V', '11.5 V'],
        answer: 1,
        explanation: 'Cực C nối thẳng xuống GND (V_C = 0 V). Từ Câu 33 có I_E = 29.5 mA ⇒ V_E = 15 − I_E · R_2 = 15 − 29.5 mA · 470 Ω = 15 − 13.865 = 1.135 V ≈ 1.15 V ⇒ V_EC = V_E − V_C ≈ 1.15 V.',
      },
      {
        id: '221_35', num: 35, lo: 'L.O.2.6',
        q: `Mạch logic của phương trình Q = ${M.bar('A')}${M.bar('B')}${M.bar('C')}D + ${M.bar('A')}${M.bar('B')}C${M.bar('D')} + ${M.bar('A')}BC${M.bar('D')} + ${M.bar('A')}B${M.bar('C')}D + A${M.bar('B')}${M.bar('C')}D + AB${M.bar('C')}D + A${M.bar('B')}C${M.bar('D')} + ABC${M.bar('D')} có thể sử dụng tối thiểu bao nhiêu cổng logic với tối đa hai ngõ vào?`,
        options: ['1', '2', '3', '5'],
        answer: 0,
        explanation: `Đặt nhân tử chung: 4 số hạng đầu có ${M.bar('C')}D và 4 số hạng còn lại có C${M.bar('D')}, trong đó A, B quét đủ cả 4 tổ hợp (00, 01, 10, 11) ⇒ tổng bằng 1. Do đó Q = ${M.bar('C')}D + C${M.bar('D')} = C ⊕ D — chỉ cần đúng 1 cổng XOR 2 ngõ vào!`,
      },
      {
        id: '221_36', num: 36, lo: 'L.O.2.6',
        q: 'Phương trình logic Q = ∏M(0, 2, 4) với ba ngõ vào A, B, C trong đó A là bit có giá trị lớn nhất (MSB), có thể rút gọn thành dạng nào sau đây?',
        options: [
          'Q = (A + C)(B + C)',
          `Q = (A + ${M.bar('C')})(${M.bar('B')} + ${M.bar('C')})`,
          `Q = (${M.bar('A')} + ${M.bar('C')})(B + ${M.bar('C')})`,
          `Q = (${M.bar('A')} + ${M.bar('C')})(${M.bar('B')} + C)`,
        ],
        answer: 0,
        explanation: 'Viết 3 Maxterm: M_0 = (A + B + C), M_2 = (A + B̄ + C), M_4 = (Ā + B + C). Ghép M_0·M_2 = (A + C) và M_0·M_4 = (B + C) ⇒ Q = (A + C)(B + C).',
      },
      {
        id: '221_37', num: 37, lo: 'L.O.3.3',
        images: [{ src: 'assets/me2005/hk221_h6.png', caption: 'Hình 6 — Rơ-le nhiệt Siemens SIRIUS 3RU1116-0GB0' }],
        q: 'Thiết bị như trong Hình 6 thường được lắp đặt chung với thiết bị nào?',
        options: ['Timer relay đóng tiếp điểm chậm', 'Contactor', 'MCCB', 'Overload relay'],
        answer: 1,
        explanation: 'Hình 6 là Rơ-le nhiệt (Thermal Overload Relay) có 3 thanh cắm phía trên để gắn trực tiếp vào đầu ra (2/T1, 4/T2, 6/T3) của Contactor tạo thành bộ khởi động từ.',
      },
      {
        id: '221_38', num: 38, lo: 'L.O.4.1',
        images: [{ src: 'assets/me2005/hk221_h6.png', caption: 'Hình 6 — Nhìn cận cảnh ký hiệu chân 95–96 (NC) và 97–98 (NO)' }],
        q: 'Tiếp điểm thường đóng của thiết bị như trong Hình 6 là những chân nào?',
        options: ['Chân 95 và 96', 'Chân 97 và 98', 'Chân 95 và 98', 'Chân 96 và 97'],
        answer: 0,
        explanation: 'Theo chuẩn IEC (và in rõ trên mặt rơ-le nhiệt Hình 6): cặp 95–96 là tiếp điểm thường đóng (NC — đấu nối tiếp cuộn hút contactor để ngắt khi quá tải), còn 97–98 là tiếp điểm thường mở (NO — báo đèn lỗi).',
      },
      {
        id: '221_39', num: 39, lo: 'L.O.1.4',
        q: 'Trong các loại flip-flop sau, loại nào được biết đến là loại flip-flop lập trình được (vạn năng)?',
        options: ['SR Flip-Flop', 'JK Flip-Flop', 'Flip-Flop loại T', 'Flip-Flop loại D'],
        answer: 1,
        explanation: 'JK Flip-Flop có đủ cả 4 chế độ (Giữ nguyên 00, Reset 01, Set 10, Đảo trạng thái Toggle 11), dễ dàng cấu hình thành D-FF (nối K = J̄) hoặc T-FF (nối J = K = T), nên được gọi là flip-flop vạn năng/lập trình được.',
      },
      {
        id: '221_40', num: 40, lo: 'L.O.4.2',
        images: [{ src: 'assets/me2005/hk221_h11.png', caption: 'Hình 11 — Mạch cách ly quang dùng Optocoupler PC817' }],
        q: 'Tìm lỗi sai trong mạch được cho như Hình 11.',
        options: ['Sai giá trị điện trở R_1', 'Sai điện áp nguồn', 'Sử dụng nguồn chung GND', 'Sai giá trị điện trở R_2'],
        answer: 2,
        explanation: 'Mục đích chính của Optocoupler (PC817) là cách ly điện (galvanic isolation) giữa mạch điều khiển 5 V và mạch công suất 12 V. Trong Hình 11, chân 2 (Cathode LED) và chân 3 (Emitter transistor quang) đều nối chung một biểu tượng GND → làm mất hoàn toàn tác dụng cách ly!',
      },
    ],
  });
})();
