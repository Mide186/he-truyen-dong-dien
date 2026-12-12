// Extended Technical & Parametric SVG Diagram Library for Theory & Exercises (ME2179)
(function () {
  const S = {
    wire: '#7dd3fc',
    cyan: '#38bdf8',
    gold: '#fbbf24',
    green: '#34d399',
    rose: '#fb7185',
    purple: '#a78bfa',
    fill: '#0b1e3d',
    fill2: '#0d2b57',
    text: '#e0f2fe',
    muted: '#94a3b8'
  };

  function fmtSvgText(svgStr) {
    return svgStr.replace(/(<text\b[^>]*>)([\s\S]*?)(<\/text>)/g, (_, open, body, close) => {
      const clean = body.replace(/([A-Za-zα-ωΑ-Ω]\u0304?)_([A-Za-z0-9À-ỹΔδΦφ\+\-−]+(?:\([A-Za-z0-9À-ỹ,\-\+]+\))?(?:,[A-Za-z0-9]+)?)/g,
        '$1<tspan dy="3" font-size="76%">$2</tspan><tspan dy="-3"> </tspan>');
      return open + clean + close;
    });
  }

  function wrap(w, h, inner, caption = '') {
    const safeInner = fmtSvgText(inner);
    const safeCap = window.MathFmt ? window.MathFmt.format(caption) : caption;
    return `<div class="svg-diagram-box">
      <svg viewBox="0 0 ${w} ${h}" class="circuit-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${caption}">
        <defs>
          <marker id="d-arr-c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1L10 5L0 9z" fill="${S.cyan}"/></marker>
          <marker id="d-arr-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1L10 5L0 9z" fill="${S.gold}"/></marker>
          <marker id="d-arr-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1L10 5L0 9z" fill="${S.rose}"/></marker>
        </defs>
        ${safeInner}
      </svg>
      ${caption ? `<div class="svg-caption">${safeCap}</div>` : ''}
    </div>`;
  }

  const extra = {
    // 1. Sóng sin Vm, Vrms, Vavg
    sineWaveDiagram(p = {}) {
      const vm = p.vm || 'Vₘ';
      const vrms = p.vrms || 'Vᵣₘₛ = 0.707 Vₘ';
      return wrap(560, 195, `
        <line x1="40" y1="100" x2="520" y2="100" stroke="${S.muted}" stroke-width="1.5" marker-end="url(#d-arr-c)"/>
        <line x1="60" y1="175" x2="60" y2="18" stroke="${S.muted}" stroke-width="1.5" marker-end="url(#d-arr-c)"/>
        <text x="526" y="104" fill="${S.muted}" font-size="12">t</text>
        <text x="38" y="24" fill="${S.text}" font-size="12" font-weight="700">v(t)</text>
        <!-- Sine curve -->
        <path d="M60,100 C110,15 150,15 200,100 C250,185 290,185 340,100 C390,15 430,15 480,100" fill="none" stroke="${S.cyan}" stroke-width="3"/>
        <!-- Vm line -->
        <line x1="60" y1="36" x2="480" y2="36" stroke="${S.gold}" stroke-width="1.4" stroke-dasharray="5,4"/>
        <text x="130" y="28" text-anchor="middle" fill="${S.gold}" font-size="12" font-weight="700">Đỉnh ${vm}</text>
        <!-- Vrms line -->
        <line x1="60" y1="58" x2="480" y2="58" stroke="${S.green}" stroke-width="1.5" stroke-dasharray="4,3"/>
        <rect x="204" y="40" width="132" height="17" rx="4" fill="#06142e" opacity="0.9"/>
        <text x="270" y="52" text-anchor="middle" fill="${S.green}" font-size="11.5" font-weight="700">${vrms}</text>
        <!-- Period T -->
        <line x1="60" y1="168" x2="340" y2="168" stroke="${S.rose}" stroke-width="1.6" marker-start="url(#d-arr-r)" marker-end="url(#d-arr-r)"/>
        <text x="200" y="162" text-anchor="middle" fill="${S.rose}" font-size="12" font-weight="700">Chu kỳ T = 1/f</text>
      `, p.caption || 'Quan hệ giữa biên độ đỉnh, trị hiệu dụng (RMS) và chu kỳ sóng sin');
    },

    // 2. Cầu phân áp / Biến đổi Thévenin - Norton
    theveninNortonDiagram(p = {}) {
      const vth = p.vth || 'V_Th';
      const zth = p.zth || 'Z_Th';
      const inor = p.inor || 'I_N = V_Th / Z_Th';
      return wrap(580, 175, `
        <rect x="16" y="20" width="248" height="135" rx="10" fill="rgba(14,165,233,0.08)" stroke="${S.cyan}" stroke-width="1.8"/>
        <text x="140" y="42" text-anchor="middle" fill="${S.cyan}" font-size="12.5" font-weight="700">TƯƠNG ĐƯƠNG THÉVENIN</text>
        <circle cx="62" cy="96" r="20" fill="${S.fill}" stroke="${S.gold}" stroke-width="2"/>
        <text x="62" y="92" text-anchor="middle" fill="${S.gold}" font-size="12" font-weight="700">+</text>
        <text x="62" y="108" text-anchor="middle" fill="${S.gold}" font-size="11" font-weight="700">−</text>
        <text x="62" y="132" text-anchor="middle" fill="${S.gold}" font-size="11.5" font-weight="700">${vth}</text>
        <line x1="62" y1="76" x2="62" y2="62" stroke="${S.wire}" stroke-width="2"/>
        <line x1="62" y1="62" x2="112" y2="62" stroke="${S.wire}" stroke-width="2"/>
        <rect x="112" y="52" width="54" height="20" rx="2" fill="${S.fill}" stroke="${S.cyan}" stroke-width="2"/>
        <text x="139" y="87" text-anchor="middle" fill="${S.text}" font-size="11.5" font-weight="700">${zth}</text>
        <line x1="166" y1="62" x2="232" y2="62" stroke="${S.wire}" stroke-width="2"/>
        <circle cx="236" cy="62" r="4" fill="${S.green}"/>
        <text x="246" y="66" fill="${S.green}" font-size="12" font-weight="700">A</text>
        <line x1="62" y1="116" x2="62" y2="140" stroke="${S.wire}" stroke-width="2"/>
        <line x1="62" y1="140" x2="232" y2="140" stroke="${S.wire}" stroke-width="2"/>
        <circle cx="236" cy="140" r="4" fill="${S.green}"/>
        <text x="246" y="144" fill="${S.green}" font-size="12" font-weight="700">B</text>

        <text x="290" y="96" text-anchor="middle" fill="${S.gold}" font-size="22" font-weight="800">⇄</text>

        <rect x="316" y="20" width="248" height="135" rx="10" fill="rgba(52,211,153,0.07)" stroke="${S.green}" stroke-width="1.8"/>
        <text x="440" y="42" text-anchor="middle" fill="${S.green}" font-size="12.5" font-weight="700">TƯƠNG ĐƯƠNG NORTON</text>
        <circle cx="366" cy="98" r="20" fill="${S.fill}" stroke="${S.green}" stroke-width="2"/>
        <line x1="366" y1="110" x2="366" y2="86" stroke="${S.green}" stroke-width="2.2" marker-end="url(#d-arr-c)"/>
        <text x="366" y="132" text-anchor="middle" fill="${S.green}" font-size="10.5" font-weight="700">${inor}</text>
        <line x1="366" y1="78" x2="366" y2="62" stroke="${S.wire}" stroke-width="2"/>
        <line x1="366" y1="62" x2="530" y2="62" stroke="${S.wire}" stroke-width="2"/>
        <line x1="366" y1="118" x2="366" y2="140" stroke="${S.wire}" stroke-width="2"/>
        <line x1="366" y1="140" x2="530" y2="140" stroke="${S.wire}" stroke-width="2"/>
        <line x1="454" y1="62" x2="454" y2="78" stroke="${S.wire}" stroke-width="2"/>
        <rect x="444" y="78" width="20" height="44" rx="2" fill="${S.fill}" stroke="${S.cyan}" stroke-width="2"/>
        <text x="488" y="104" fill="${S.text}" font-size="11.5" font-weight="700">Zₙ = ${zth}</text>
        <line x1="454" y1="122" x2="454" y2="140" stroke="${S.wire}" stroke-width="2"/>
        <circle cx="534" cy="62" r="4" fill="${S.green}"/>
        <circle cx="534" cy="140" r="4" fill="${S.green}"/>
      `, p.caption || 'Chuyển đổi tương đương Thévenin ⇄ Norton');
    },

    // 3. Cầu phân áp + Vôn kế đo áp (cho bài tập Bài 1)
    exVoltmeterDivider(p = {}) {
      const vb = p.vb || '6 V', r1 = p.r1 || '10 kΩ', r2 = p.r2 || '5 kΩ', rin = p.rin || '100 kΩ';
      return wrap(440, 210, `
        <line x1="64" y1="30" x2="64" y2="92" stroke="${S.wire}" stroke-width="2"/>
        <line x1="46" y1="92" x2="82" y2="92" stroke="${S.gold}" stroke-width="2.5"/>
        <line x1="54" y1="102" x2="74" y2="102" stroke="${S.gold}" stroke-width="2.5"/>
        <text x="16" y="102" fill="${S.gold}" font-size="13" font-weight="700">${vb}</text>
        <line x1="64" y1="102" x2="64" y2="180" stroke="${S.wire}" stroke-width="2"/>
        <line x1="64" y1="30" x2="180" y2="30" stroke="${S.wire}" stroke-width="2"/>
        <line x1="64" y1="180" x2="310" y2="180" stroke="${S.wire}" stroke-width="2"/>
        <line x1="180" y1="30" x2="180" y2="46" stroke="${S.wire}" stroke-width="2"/>
        <rect x="170" y="46" width="20" height="44" rx="2" fill="${S.fill}" stroke="${S.cyan}" stroke-width="2"/>
        <text x="198" y="72" fill="${S.text}" font-size="12" font-weight="700">R₁ = ${r1}</text>
        <line x1="180" y1="90" x2="180" y2="118" stroke="${S.wire}" stroke-width="2"/>
        <circle cx="180" cy="105" r="3.5" fill="${S.gold}"/>
        <rect x="170" y="118" width="20" height="44" rx="2" fill="${S.fill}" stroke="${S.cyan}" stroke-width="2"/>
        <text x="198" y="144" fill="${S.text}" font-size="12" font-weight="700">R₂ = ${r2}</text>
        <line x1="180" y1="162" x2="180" y2="180" stroke="${S.wire}" stroke-width="2"/>
        <!-- Voltmeter parallel -->
        <line x1="180" y1="105" x2="310" y2="105" stroke="${S.green}" stroke-width="2"/>
        <line x1="310" y1="105" x2="310" y2="122" stroke="${S.green}" stroke-width="2"/>
        <circle cx="310" cy="142" r="20" fill="${S.fill2}" stroke="${S.green}" stroke-width="2.2"/>
        <text x="310" y="147" text-anchor="middle" fill="${S.green}" font-size="15" font-weight="800">V</text>
        <text x="340" y="140" fill="${S.green}" font-size="11.5" font-weight="700">Vôn kế</text>
        <text x="340" y="156" fill="${S.muted}" font-size="11">Rᵢₙ = ${rin}</text>
        <line x1="310" y1="162" x2="310" y2="180" stroke="${S.green}" stroke-width="2"/>
      `, p.caption || 'Mạch đo điện áp trên cầu phân áp có xét nội trở Vôn kế');
    },

    // 4. Đặc tuyến Diode & Đường tải Q-point
    diodeLoadLine(p = {}) {
      return wrap(520, 210, `
        <line x1="160" y1="175" x2="160" y2="20" stroke="${S.muted}" stroke-width="1.6" marker-end="url(#d-arr-c)"/>
        <line x1="40" y1="145" x2="310" y2="145" stroke="${S.muted}" stroke-width="1.6" marker-end="url(#d-arr-c)"/>
        <text x="168" y="28" fill="${S.text}" font-size="12" font-weight="700">i_D</text>
        <text x="315" y="149" fill="${S.text}" font-size="12" font-weight="700">v_D</text>
        <!-- Reverse + Forward IV curve -->
        <path d="M55,172 L65,147 L160,145 L210,143 C228,140 236,110 246,35" fill="none" stroke="${S.cyan}" stroke-width="2.8"/>
        <text x="80" y="164" fill="${S.rose}" font-size="10.5">Đánh thủng ngược (V_Z)</text>
        <text x="218" y="162" fill="${S.gold}" font-size="11" font-weight="700">V_F ≈ 0.7V</text>
        <!-- Load line -->
        <line x1="160" y1="45" x2="290" y2="145" stroke="${S.gold}" stroke-width="2" stroke-dasharray="5,3"/>
        <text x="115" y="48" fill="${S.gold}" font-size="11" font-weight="700">V_S / R</text>
        <text x="288" y="162" text-anchor="middle" fill="${S.gold}" font-size="11" font-weight="700">V_S</text>
        <!-- Q point -->
        <circle cx="235" cy="103" r="5" fill="${S.green}"/>
        <text x="246" y="99" fill="${S.green}" font-size="12" font-weight="800">Q (V_DQ, I_DQ)</text>
        <!-- Right mini schematic -->
        <rect x="350" y="34" width="154" height="132" rx="8" fill="rgba(14,165,233,0.08)" stroke="${S.cyan}" stroke-width="1.5"/>
        <text x="427" y="54" text-anchor="middle" fill="${S.cyan}" font-size="11.5" font-weight="700">Mạch Diode + Tải R</text>
        <line x1="376" y1="76" x2="404" y2="76" stroke="${S.wire}" stroke-width="2"/>
        <rect x="404" y="68" width="36" height="16" fill="${S.fill}" stroke="${S.cyan}" stroke-width="1.8"/>
        <text x="422" y="63" text-anchor="middle" fill="${S.text}" font-size="10.5">R</text>
        <line x1="440" y1="76" x2="478" y2="76" stroke="${S.wire}" stroke-width="2"/>
        <line x1="478" y1="76" x2="478" y2="100" stroke="${S.wire}" stroke-width="2"/>
        <polygon points="468,100 488,100 478,118" fill="${S.green}"/>
        <line x1="468" y1="118" x2="488" y2="118" stroke="${S.green}" stroke-width="2.5"/>
        <line x1="478" y1="118" x2="478" y2="146" stroke="${S.wire}" stroke-width="2"/>
        <line x1="376" y1="146" x2="478" y2="146" stroke="${S.wire}" stroke-width="2"/>
        <line x1="376" y1="76" x2="376" y2="146" stroke="${S.gold}" stroke-width="2"/>
        <text x="364" y="116" fill="${S.gold}" font-size="11" font-weight="700">V_S</text>
      `, p.caption || 'Đặc tuyến V–I của Diode và phương pháp Đường tải tìm điểm làm việc Q');
    },

    // 5. Mạch ổn áp Zener (tham số động cho lý thuyết & bài tập)
    zenerRegulatorDiagram(p = {}) {
      const vs = p.vs || '15 V', rs = p.rs || '100 Ω', vz = p.vz || '10 V', rl = p.rl || '500 Ω';
      return wrap(460, 200, `
        <line x1="60" y1="36" x2="60" y2="90" stroke="${S.wire}" stroke-width="2"/>
        <line x1="42" y1="90" x2="78" y2="90" stroke="${S.gold}" stroke-width="2.5"/>
        <line x1="50" y1="100" x2="70" y2="100" stroke="${S.gold}" stroke-width="2.5"/>
        <text x="12" y="100" fill="${S.gold}" font-size="12.5" font-weight="700">${vs}</text>
        <line x1="60" y1="100" x2="60" y2="170" stroke="${S.wire}" stroke-width="2"/>
        <line x1="60" y1="36" x2="132" y2="36" stroke="${S.wire}" stroke-width="2"/>
        <rect x="132" y="26" width="58" height="20" rx="2" fill="${S.fill}" stroke="${S.cyan}" stroke-width="2"/>
        <text x="161" y="20" text-anchor="middle" fill="${S.text}" font-size="12" font-weight="700">Rₛ = ${rs}</text>
        <line x1="190" y1="36" x2="365" y2="36" stroke="${S.wire}" stroke-width="2"/>
        <text x="218" y="28" fill="${S.gold}" font-size="11" font-weight="700">Iₛ →</text>
        <!-- Zener -->
        <line x1="258" y1="36" x2="258" y2="88" stroke="${S.wire}" stroke-width="2"/>
        <circle cx="258" cy="36" r="3.5" fill="${S.gold}"/>
        <polygon points="246,114 270,114 258,88" fill="${S.rose}"/>
        <polyline points="242,92 246,88 270,88 274,84" fill="none" stroke="${S.rose}" stroke-width="2.5"/>
        <text x="278" y="100" fill="${S.rose}" font-size="12" font-weight="700">D_Z</text>
        <text x="278" y="116" fill="${S.rose}" font-size="11">V_Z = ${vz}</text>
        <line x1="258" y1="114" x2="258" y2="170" stroke="${S.wire}" stroke-width="2"/>
        <!-- Load RL -->
        <line x1="365" y1="36" x2="365" y2="74" stroke="${S.wire}" stroke-width="2"/>
        <rect x="355" y="74" width="20" height="58" rx="2" fill="${S.fill}" stroke="${S.green}" stroke-width="2"/>
        <text x="384" y="106" fill="${S.green}" font-size="12" font-weight="700">R_L = ${rl}</text>
        <line x1="365" y1="132" x2="365" y2="170" stroke="${S.wire}" stroke-width="2"/>
        <line x1="60" y1="170" x2="365" y2="170" stroke="${S.wire}" stroke-width="2"/>
      `, p.caption || 'Mạch ổn áp song song dùng Diode Zener (Iₛ = I_Z + I_L)');
    },

    // 6. Mạch BJT phân cực cố định / Hình 1 & 6 Baitap_CD1
    bjtFixedBias(p = {}) {
      const vcc = p.vcc || '5 V', rc = p.rc || '4 kΩ', rb = p.rb || '200 kΩ', vi = p.vi || 'Vᵢ', re = p.re || '';
      return wrap(360, 240, `
        <circle cx="215" cy="20" r="5" fill="none" stroke="${S.gold}" stroke-width="2"/>
        <text x="226" y="25" fill="${S.gold}" font-size="13" font-weight="700">+${vcc}</text>
        <line x1="215" y1="25" x2="215" y2="42" stroke="${S.wire}" stroke-width="2"/>
        <rect x="205" y="42" width="20" height="46" rx="2" fill="${S.fill}" stroke="${S.cyan}" stroke-width="2"/>
        <text x="234" y="70" fill="${S.text}" font-size="12" font-weight="700">R_C = ${rc}</text>
        <line x1="215" y1="88" x2="215" y2="112" stroke="${S.wire}" stroke-width="2"/>
        <circle cx="215" cy="100" r="3.5" fill="${S.green}"/>
        <line x1="215" y1="100" x2="266" y2="100" stroke="${S.green}" stroke-width="2"/>
        <text x="272" y="104" fill="${S.green}" font-size="13" font-weight="700">V_O</text>
        <!-- Base branch -->
        <text x="22" y="135" fill="${S.gold}" font-size="13" font-weight="700">${vi}</text>
        <circle cx="52" cy="130" r="4" fill="none" stroke="${S.gold}" stroke-width="2"/>
        <line x1="56" y1="130" x2="88" y2="130" stroke="${S.wire}" stroke-width="2"/>
        <rect x="88" y="120" width="58" height="20" rx="2" fill="${S.fill}" stroke="${S.cyan}" stroke-width="2"/>
        <text x="117" y="113" text-anchor="middle" fill="${S.text}" font-size="12" font-weight="700">R_B = ${rb}</text>
        <line x1="146" y1="130" x2="196" y2="130" stroke="${S.wire}" stroke-width="2"/>
        <!-- NPN BJT -->
        <circle cx="208" cy="130" r="22" fill="rgba(52,211,153,0.1)" stroke="${S.green}" stroke-width="2"/>
        <line x1="196" y1="115" x2="196" y2="145" stroke="${S.green}" stroke-width="3"/>
        <line x1="196" y1="122" x2="215" y2="112" stroke="${S.green}" stroke-width="2"/>
        <line x1="196" y1="138" x2="213" y2="149" stroke="${S.gold}" stroke-width="2.2" marker-end="url(#d-arr-g)"/>
        ${re ? `
          <line x1="215" y1="150" x2="215" y2="164" stroke="${S.wire}" stroke-width="2"/>
          <rect x="205" y="164" width="20" height="40" rx="2" fill="${S.fill}" stroke="${S.cyan}" stroke-width="2"/>
          <text x="234" y="188" fill="${S.text}" font-size="12" font-weight="700">R_E = ${re}</text>
          <line x1="215" y1="204" x2="215" y2="218" stroke="${S.wire}" stroke-width="2"/>
        ` : `<line x1="215" y1="150" x2="215" y2="218" stroke="${S.wire}" stroke-width="2"/>`}
        <line x1="198" y1="218" x2="232" y2="218" stroke="${S.cyan}" stroke-width="2.2"/>
        <line x1="205" y1="224" x2="225" y2="224" stroke="${S.cyan}" stroke-width="1.8"/>
      `, p.caption || 'Mạch phân cực Transistor BJT NPN mắc Emitter chung (CE)');
    },

    // 7. Mạch BJT cầu phân áp (Lý thuyết & Bài tập)
    bjtDividerBias(p = {}) {
      const vcc = p.vcc || '24 V', r1 = p.r1 || '58 kΩ', r2 = p.r2 || '42 kΩ', rc = p.rc || '2 kΩ', re = p.re || '10 kΩ';
      return wrap(400, 250, `
        <circle cx="195" cy="18" r="5" fill="none" stroke="${S.gold}" stroke-width="2"/>
        <text x="206" y="23" fill="${S.gold}" font-size="13" font-weight="700">V_CC = ${vcc}</text>
        <line x1="100" y1="36" x2="262" y2="36" stroke="${S.wire}" stroke-width="2"/>
        <line x1="195" y1="23" x2="195" y2="36" stroke="${S.wire}" stroke-width="2"/>
        <!-- Divider -->
        <line x1="100" y1="36" x2="100" y2="54" stroke="${S.wire}" stroke-width="2"/>
        <rect x="90" y="54" width="20" height="46" rx="2" fill="${S.fill}" stroke="${S.cyan}" stroke-width="2"/>
        <text x="22" y="81" fill="${S.text}" font-size="12" font-weight="700">R₁=${r1}</text>
        <line x1="100" y1="100" x2="100" y2="156" stroke="${S.wire}" stroke-width="2"/>
        <circle cx="100" cy="128" r="3.5" fill="${S.gold}"/>
        <rect x="90" y="156" width="20" height="46" rx="2" fill="${S.fill}" stroke="${S.cyan}" stroke-width="2"/>
        <text x="22" y="183" fill="${S.text}" font-size="12" font-weight="700">R₂=${r2}</text>
        <line x1="100" y1="202" x2="100" y2="226" stroke="${S.wire}" stroke-width="2"/>
        <line x1="100" y1="128" x2="242" y2="128" stroke="${S.wire}" stroke-width="2"/>
        <!-- Collector & Emitter -->
        <line x1="262" y1="36" x2="262" y2="54" stroke="${S.wire}" stroke-width="2"/>
        <rect x="252" y="54" width="20" height="44" rx="2" fill="${S.fill}" stroke="${S.cyan}" stroke-width="2"/>
        <text x="280" y="80" fill="${S.text}" font-size="12" font-weight="700">R_C=${rc}</text>
        <line x1="262" y1="98" x2="262" y2="112" stroke="${S.wire}" stroke-width="2"/>
        <circle cx="254" cy="128" r="22" fill="rgba(52,211,153,0.1)" stroke="${S.green}" stroke-width="2"/>
        <line x1="242" y1="113" x2="242" y2="143" stroke="${S.green}" stroke-width="3"/>
        <line x1="242" y1="120" x2="262" y2="110" stroke="${S.green}" stroke-width="2"/>
        <line x1="242" y1="136" x2="260" y2="147" stroke="${S.gold}" stroke-width="2.2" marker-end="url(#d-arr-g)"/>
        <line x1="262" y1="148" x2="262" y2="162" stroke="${S.wire}" stroke-width="2"/>
        <rect x="252" y="162" width="20" height="44" rx="2" fill="${S.fill}" stroke="${S.cyan}" stroke-width="2"/>
        <text x="280" y="188" fill="${S.text}" font-size="12" font-weight="700">R_E=${re}</text>
        <line x1="262" y1="206" x2="262" y2="226" stroke="${S.wire}" stroke-width="2"/>
        <line x1="100" y1="226" x2="262" y2="226" stroke="${S.wire}" stroke-width="2"/>
        <line x1="168" y1="234" x2="196" y2="234" stroke="${S.cyan}" stroke-width="2.2"/>
        <line x1="182" y1="226" x2="182" y2="234" stroke="${S.wire}" stroke-width="2"/>
      `, p.caption || 'Mạch BJT phân cực cầu phân áp ổn định điểm tĩnh Q');
    },

    // 8. Mạch MOSFET hồi tiếp cực máng V_DS = V_GS (Baitap_CD1 Hình 25)
    mosfetDrainFeedback(p = {}) {
      const vdd = p.vdd || '15 V', rd = p.rd || '1.4 kΩ', rg = p.rg || '510 kΩ';
      return wrap(340, 220, `
        <circle cx="205" cy="20" r="5" fill="none" stroke="${S.gold}" stroke-width="2"/>
        <text x="216" y="25" fill="${S.gold}" font-size="13" font-weight="700">+${vdd}</text>
        <line x1="205" y1="25" x2="205" y2="42" stroke="${S.wire}" stroke-width="2"/>
        <rect x="195" y="42" width="20" height="44" rx="2" fill="${S.fill}" stroke="${S.cyan}" stroke-width="2"/>
        <text x="224" y="68" fill="${S.text}" font-size="12" font-weight="700">R_D = ${rd}</text>
        <line x1="205" y1="86" x2="205" y2="124" stroke="${S.wire}" stroke-width="2"/>
        <circle cx="205" cy="102" r="3.5" fill="${S.gold}"/>
        <!-- Feedback R_G from Drain to Gate -->
        <line x1="205" y1="102" x2="156" y2="102" stroke="${S.wire}" stroke-width="2"/>
        <rect x="102" y="92" width="54" height="20" rx="2" fill="${S.fill}" stroke="${S.cyan}" stroke-width="2"/>
        <text x="129" y="84" text-anchor="middle" fill="${S.text}" font-size="11.5" font-weight="700">R_G = ${rg}</text>
        <line x1="102" y1="102" x2="80" y2="102" stroke="${S.wire}" stroke-width="2"/>
        <line x1="80" y1="102" x2="80" y2="140" stroke="${S.wire}" stroke-width="2"/>
        <line x1="80" y1="140" x2="178" y2="140" stroke="${S.wire}" stroke-width="2"/>
        <!-- NMOS -->
        <circle cx="196" cy="140" r="24" fill="rgba(52,211,153,0.1)" stroke="${S.green}" stroke-width="2"/>
        <line x1="182" y1="124" x2="182" y2="156" stroke="${S.green}" stroke-width="2.5"/>
        <line x1="188" y1="124" x2="188" y2="156" stroke="${S.green}" stroke-width="2.5" stroke-dasharray="6,4"/>
        <line x1="188" y1="128" x2="205" y2="128" stroke="${S.green}" stroke-width="2"/>
        <line x1="188" y1="152" x2="205" y2="152" stroke="${S.green}" stroke-width="2"/>
        <text x="228" y="144" fill="${S.green}" font-size="12" font-weight="700">NMOS (V_GS = V_DS)</text>
        <line x1="205" y1="152" x2="205" y2="195" stroke="${S.wire}" stroke-width="2"/>
        <line x1="190" y1="195" x2="220" y2="195" stroke="${S.cyan}" stroke-width="2.2"/>
      `, p.caption || 'Mạch NMOS hồi tiếp cực máng (vì I_G = 0 nên V_GS = V_DS)');
    },

    // 9. Cấu trúc tương đương IGBT & Dạng sóng Current Tail
    igbtStructureWave(p = {}) {
      return wrap(580, 195, `
        <rect x="16" y="16" width="248" height="162" rx="10" fill="rgba(14,165,233,0.08)" stroke="${S.cyan}" stroke-width="1.8"/>
        <text x="140" y="38" text-anchor="middle" fill="${S.cyan}" font-size="12" font-weight="700">MÔ HÌNH TƯƠNG ĐƯƠNG IGBT</text>
        <rect x="34" y="68" width="90" height="58" rx="6" fill="${S.fill2}" stroke="${S.green}" stroke-width="2"/>
        <text x="79" y="92" text-anchor="middle" fill="${S.green}" font-size="11.5" font-weight="700">Ngõ vào</text>
        <text x="79" y="109" text-anchor="middle" fill="${S.text}" font-size="11">N-MOSFET</text>
        <text x="79" y="122" text-anchor="middle" fill="${S.muted}" font-size="9.5">(Zᵢₙ cực cao)</text>
        <line x1="124" y1="97" x2="154" y2="97" stroke="${S.gold}" stroke-width="2.2" marker-end="url(#d-arr-g)"/>
        <rect x="156" y="68" width="94" height="58" rx="6" fill="${S.fill2}" stroke="${S.gold}" stroke-width="2"/>
        <text x="203" y="92" text-anchor="middle" fill="${S.gold}" font-size="11.5" font-weight="700">Ngõ ra C–E</text>
        <text x="203" y="109" text-anchor="middle" fill="${S.text}" font-size="11">BJT PNP</text>
        <text x="203" y="122" text-anchor="middle" fill="${S.muted}" font-size="9.5">(V_CE(sat) thấp)</text>
        <text x="140" y="158" text-anchor="middle" fill="${S.text}" font-size="11">Áp cao 600–1200V+ • Tần số trung bình</text>

        <!-- Current Tail Waveform -->
        <rect x="284" y="16" width="280" height="162" rx="10" fill="rgba(251,113,133,0.06)" stroke="${S.rose}" stroke-width="1.6"/>
        <text x="424" y="38" text-anchor="middle" fill="${S.rose}" font-size="12" font-weight="700">HIỆN TƯỢNG ĐUÔI DÒNG (CURRENT TAIL)</text>
        <line x1="312" y1="146" x2="546" y2="146" stroke="${S.muted}" stroke-width="1.5" marker-end="url(#d-arr-c)"/>
        <line x1="318" y1="152" x2="318" y2="52" stroke="${S.muted}" stroke-width="1.5" marker-end="url(#d-arr-c)"/>
        <path d="M318,74 L390,74 L412,118 C430,132 470,142 528,145" fill="none" stroke="${S.cyan}" stroke-width="2.8"/>
        <path d="M318,144 L388,144 L412,74 L528,74" fill="none" stroke="${S.gold}" stroke-width="2" stroke-dasharray="4,3"/>
        <text x="352" y="68" fill="${S.cyan}" font-size="11" font-weight="700">I_C</text>
        <text x="492" y="68" fill="${S.gold}" font-size="11" font-weight="700">V_CE</text>
        <ellipse cx="458" cy="134" rx="44" ry="14" fill="rgba(251,113,133,0.22)" stroke="${S.rose}" stroke-width="1.4" stroke-dasharray="3,2"/>
        <text x="458" y="166" text-anchor="middle" fill="${S.rose}" font-size="11" font-weight="700">Đuôi dòng → tăng tổn hao E_off</text>
      `, p.caption || 'Cấu trúc lai IGBT và hiệu ứng đuôi dòng (Current Tail) khi khóa ngắt');
    },

    // 10. Mạch dao động UJT / PUT (Baitap_CD1 Hình 34-35)
    ujtPutOscillator(p = {}) {
      const vbb = p.vbb || '10 V', re = p.re || '100 kΩ', ce = p.ce || '0.1 µF', dev = p.dev || 'UJT';
      return wrap(420, 210, `
        <circle cx="195" cy="18" r="5" fill="none" stroke="${S.gold}" stroke-width="2"/>
        <text x="206" y="23" fill="${S.gold}" font-size="12.5" font-weight="700">+${vbb}</text>
        <line x1="90" y1="36" x2="260" y2="36" stroke="${S.wire}" stroke-width="2"/>
        <line x1="195" y1="23" x2="195" y2="36" stroke="${S.wire}" stroke-width="2"/>
        <!-- RE & CE -->
        <line x1="90" y1="36" x2="90" y2="54" stroke="${S.wire}" stroke-width="2"/>
        <rect x="80" y="54" width="20" height="46" rx="2" fill="${S.fill}" stroke="${S.cyan}" stroke-width="2"/>
        <text x="16" y="81" fill="${S.text}" font-size="11.5" font-weight="700">R_E=${re}</text>
        <line x1="90" y1="100" x2="90" y2="146" stroke="${S.wire}" stroke-width="2"/>
        <circle cx="90" cy="118" r="3.5" fill="${S.gold}"/>
        <line x1="74" y1="146" x2="106" y2="146" stroke="${S.green}" stroke-width="2.6"/>
        <line x1="74" y1="156" x2="106" y2="156" stroke="${S.green}" stroke-width="2.6"/>
        <text x="14" y="156" fill="${S.green}" font-size="11.5" font-weight="700">C_E=${ce}</text>
        <line x1="90" y1="156" x2="90" y2="188" stroke="${S.wire}" stroke-width="2"/>
        <!-- UJT / PUT block -->
        <line x1="90" y1="118" x2="215" y2="118" stroke="${S.wire}" stroke-width="2"/>
        <rect x="215" y="92" width="90" height="52" rx="8" fill="${S.fill2}" stroke="${S.gold}" stroke-width="2.2"/>
        <text x="260" y="114" text-anchor="middle" fill="${S.gold}" font-size="13" font-weight="800">${dev}</text>
        <text x="260" y="132" text-anchor="middle" fill="${S.muted}" font-size="10.5">E / B₁ / B₂</text>
        <line x1="260" y1="36" x2="260" y2="92" stroke="${S.wire}" stroke-width="2"/>
        <line x1="260" y1="144" x2="260" y2="188" stroke="${S.wire}" stroke-width="2"/>
        <line x1="90" y1="188" x2="260" y2="188" stroke="${S.wire}" stroke-width="2"/>
        <!-- Sawtooth waveform -->
        <polyline points="325,134 352,96 352,134 379,96 379,134 406,96" fill="none" stroke="${S.green}" stroke-width="2.2"/>
        <text x="366" y="154" text-anchor="middle" fill="${S.green}" font-size="11" font-weight="700">Sóng răng cưa</text>
      `, p.caption || `Mạch dao động thả lỏng dùng ${dev}`);
    },

    // 11. Mạch Dimmer TRIAC + DIAC + RC Snubber (Baitap_CD1 Hình 32)
    triacDimmerDiagram(p = {}) {
      return wrap(520, 200, `
        <circle cx="52" cy="100" r="22" fill="${S.fill}" stroke="${S.gold}" stroke-width="2"/>
        <path d="M40,100 Q46,88 52,100 T64,100" fill="none" stroke="${S.gold}" stroke-width="2"/>
        <text x="52" y="140" text-anchor="middle" fill="${S.gold}" font-size="11.5" font-weight="700">AC 120/220V</text>
        <line x1="52" y1="78" x2="52" y2="42" stroke="${S.wire}" stroke-width="2"/>
        <line x1="52" y1="42" x2="112" y2="42" stroke="${S.wire}" stroke-width="2"/>
        <circle cx="138" cy="42" r="22" fill="${S.fill2}" stroke="${S.green}" stroke-width="2"/>
        <text x="138" y="47" text-anchor="middle" fill="${S.green}" font-size="13" font-weight="800">M AC</text>
        <line x1="160" y1="42" x2="440" y2="42" stroke="${S.wire}" stroke-width="2"/>
        <!-- R1-C1 phase shift -->
        <line x1="210" y1="42" x2="210" y2="62" stroke="${S.wire}" stroke-width="2"/>
        <rect x="200" y="62" width="20" height="40" rx="2" fill="${S.fill}" stroke="${S.cyan}" stroke-width="2"/>
        <text x="174" y="86" fill="${S.text}" font-size="11.5" font-weight="700">R₁</text>
        <line x1="210" y1="102" x2="210" y2="128" stroke="${S.wire}" stroke-width="2"/>
        <circle cx="210" cy="114" r="3.5" fill="${S.gold}"/>
        <line x1="196" y1="128" x2="224" y2="128" stroke="${S.green}" stroke-width="2.5"/>
        <line x1="196" y1="136" x2="224" y2="136" stroke="${S.green}" stroke-width="2.5"/>
        <text x="174" y="138" fill="${S.green}" font-size="11.5" font-weight="700">C₁</text>
        <line x1="210" y1="136" x2="210" y2="164" stroke="${S.wire}" stroke-width="2"/>
        <!-- DIAC -> TRIAC -->
        <line x1="210" y1="114" x2="256" y2="114" stroke="${S.wire}" stroke-width="2"/>
        <rect x="256" y="102" width="52" height="24" rx="5" fill="${S.fill2}" stroke="${S.rose}" stroke-width="1.8"/>
        <text x="282" y="118" text-anchor="middle" fill="${S.rose}" font-size="11" font-weight="700">DIAC</text>
        <line x1="308" y1="114" x2="344" y2="114" stroke="${S.wire}" stroke-width="2"/>
        <rect x="344" y="84" width="60" height="48" rx="6" fill="${S.fill2}" stroke="${S.gold}" stroke-width="2.2"/>
        <text x="374" y="112" text-anchor="middle" fill="${S.gold}" font-size="12" font-weight="800">TRIAC</text>
        <line x1="374" y1="42" x2="374" y2="84" stroke="${S.wire}" stroke-width="2"/>
        <line x1="374" y1="132" x2="374" y2="164" stroke="${S.wire}" stroke-width="2"/>
        <!-- RC Snubber R2-C2 -->
        <line x1="440" y1="42" x2="440" y2="62" stroke="${S.wire}" stroke-width="1.8"/>
        <rect x="430" y="62" width="20" height="36" rx="2" fill="${S.fill}" stroke="${S.purple}" stroke-width="1.8"/>
        <text x="458" y="84" fill="${S.purple}" font-size="11" font-weight="700">R₂</text>
        <line x1="440" y1="98" x2="440" y2="120" stroke="${S.wire}" stroke-width="1.8"/>
        <line x1="428" y1="120" x2="452" y2="120" stroke="${S.purple}" stroke-width="2.4"/>
        <line x1="428" y1="128" x2="452" y2="128" stroke="${S.purple}" stroke-width="2.4"/>
        <text x="458" y="128" fill="${S.purple}" font-size="11" font-weight="700">C₂ (Snubber)</text>
        <line x1="440" y1="128" x2="440" y2="164" stroke="${S.wire}" stroke-width="1.8"/>
        <line x1="52" y1="122" x2="52" y2="164" stroke="${S.wire}" stroke-width="2"/>
        <line x1="52" y1="164" x2="440" y2="164" stroke="${S.wire}" stroke-width="2"/>
      `, p.caption || 'Mạch điều khiển pha AC dùng TRIAC + DIAC kết hợp Snubber R₂–C₂ chống dv/dt');
    },

    // 12. Bộ biến đổi Buck & Boost DC-DC
    buckBoostDiagram(p = {}) {
      return wrap(600, 185, `
        <!-- BUCK -->
        <rect x="12" y="14" width="280" height="158" rx="10" fill="rgba(14,165,233,0.08)" stroke="${S.cyan}" stroke-width="1.8"/>
        <text x="152" y="36" text-anchor="middle" fill="${S.cyan}" font-size="12" font-weight="700">BUCK (HẠ ÁP): Vₒ = D · Vₛ</text>
        <text x="24" y="100" fill="${S.gold}" font-size="12" font-weight="700">Vₛ</text>
        <line x1="46" y1="68" x2="82" y2="68" stroke="${S.wire}" stroke-width="2"/>
        <rect x="82" y="56" width="44" height="24" rx="4" fill="${S.fill2}" stroke="${S.green}" stroke-width="2"/>
        <text x="104" y="72" text-anchor="middle" fill="${S.green}" font-size="11" font-weight="700">SW</text>
        <line x1="126" y1="68" x2="166" y2="68" stroke="${S.wire}" stroke-width="2"/>
        <path d="M166,68 C172,56 180,56 184,68 C188,56 196,56 200,68 C204,56 212,56 216,68" fill="none" stroke="${S.gold}" stroke-width="2.4"/>
        <text x="191" y="53" text-anchor="middle" fill="${S.gold}" font-size="11" font-weight="700">L</text>
        <line x1="216" y1="68" x2="268" y2="68" stroke="${S.wire}" stroke-width="2"/>
        <!-- Freewheel diode -->
        <line x1="146" y1="68" x2="146" y2="144" stroke="${S.rose}" stroke-width="2"/>
        <polygon points="138,116 154,116 146,100" fill="${S.rose}"/>
        <line x1="138" y1="100" x2="154" y2="100" stroke="${S.rose}" stroke-width="2.2"/>
        <text x="128" y="114" fill="${S.rose}" font-size="11">D</text>
        <!-- Cap + Load -->
        <line x1="238" y1="68" x2="238" y2="102" stroke="${S.wire}" stroke-width="2"/>
        <line x1="226" y1="102" x2="250" y2="102" stroke="${S.green}" stroke-width="2.4"/>
        <line x1="226" y1="110" x2="250" y2="110" stroke="${S.green}" stroke-width="2.4"/>
        <line x1="238" y1="110" x2="238" y2="144" stroke="${S.wire}" stroke-width="2"/>
        <text x="266" y="112" fill="${S.green}" font-size="12" font-weight="700">Vₒ</text>
        <line x1="46" y1="144" x2="268" y2="144" stroke="${S.wire}" stroke-width="2"/>

        <!-- BOOST -->
        <rect x="308" y="14" width="280" height="158" rx="10" fill="rgba(52,211,153,0.07)" stroke="${S.green}" stroke-width="1.8"/>
        <text x="448" y="36" text-anchor="middle" fill="${S.green}" font-size="12" font-weight="700">BOOST (TĂNG ÁP): Vₒ = Vₛ / (1 − D)</text>
        <text x="320" y="100" fill="${S.gold}" font-size="12" font-weight="700">Vₛ</text>
        <line x1="342" y1="68" x2="366" y2="68" stroke="${S.wire}" stroke-width="2"/>
        <path d="M366,68 C372,56 380,56 384,68 C388,56 396,56 400,68 C404,56 412,56 416,68" fill="none" stroke="${S.gold}" stroke-width="2.4"/>
        <text x="391" y="53" text-anchor="middle" fill="${S.gold}" font-size="11" font-weight="700">L</text>
        <line x1="416" y1="68" x2="466" y2="68" stroke="${S.wire}" stroke-width="2"/>
        <!-- Series Diode -->
        <polygon points="466,58 466,78 484,68" fill="${S.rose}"/>
        <line x1="484" y1="58" x2="484" y2="78" stroke="${S.rose}" stroke-width="2.4"/>
        <line x1="484" y1="68" x2="564" y2="68" stroke="${S.wire}" stroke-width="2"/>
        <!-- Shunt SW -->
        <line x1="436" y1="68" x2="436" y2="94" stroke="${S.wire}" stroke-width="2"/>
        <rect x="418" y="94" width="36" height="24" rx="4" fill="${S.fill2}" stroke="${S.green}" stroke-width="2"/>
        <text x="436" y="110" text-anchor="middle" fill="${S.green}" font-size="10.5" font-weight="700">SW</text>
        <line x1="436" y1="118" x2="436" y2="144" stroke="${S.wire}" stroke-width="2"/>
        <!-- Cap -->
        <line x1="534" y1="68" x2="534" y2="102" stroke="${S.wire}" stroke-width="2"/>
        <line x1="522" y1="102" x2="546" y2="102" stroke="${S.green}" stroke-width="2.4"/>
        <line x1="522" y1="110" x2="546" y2="110" stroke="${S.green}" stroke-width="2.4"/>
        <line x1="534" y1="110" x2="534" y2="144" stroke="${S.wire}" stroke-width="2"/>
        <text x="562" y="112" fill="${S.green}" font-size="12" font-weight="700">Vₒ</text>
        <line x1="342" y1="144" x2="564" y2="144" stroke="${S.wire}" stroke-width="2"/>
      `, p.caption || 'Sơ đồ nguyên lý bộ biến đổi DC–DC Buck (hạ áp) và Boost (tăng áp)');
    },

    // 13. Mạch Cầu H 4 khóa + Hãm động năng DC
    hBridgeDiagram(p = {}) {
      return wrap(560, 210, `
        <line x1="80" y1="28" x2="290" y2="28" stroke="${S.gold}" stroke-width="2.5"/>
        <text x="185" y="20" text-anchor="middle" fill="${S.gold}" font-size="12.5" font-weight="700">+V_dc</text>
        <line x1="80" y1="184" x2="290" y2="184" stroke="${S.wire}" stroke-width="2.5"/>
        <text x="185" y="200" text-anchor="middle" fill="${S.muted}" font-size="11.5">GND</text>
        <!-- Left leg S1, S3 -->
        <line x1="110" y1="28" x2="110" y2="184" stroke="${S.wire}" stroke-width="2"/>
        <rect x="86" y="46" width="48" height="28" rx="5" fill="${S.fill2}" stroke="${S.green}" stroke-width="2"/>
        <text x="110" y="64" text-anchor="middle" fill="${S.green}" font-size="12" font-weight="700">S₁</text>
        <rect x="86" y="136" width="48" height="28" rx="5" fill="${S.fill2}" stroke="${S.cyan}" stroke-width="2"/>
        <text x="110" y="154" text-anchor="middle" fill="${S.cyan}" font-size="12" font-weight="700">S₃</text>
        <!-- Right leg S2, S4 -->
        <line x1="260" y1="28" x2="260" y2="184" stroke="${S.wire}" stroke-width="2"/>
        <rect x="236" y="46" width="48" height="28" rx="5" fill="${S.fill2}" stroke="${S.cyan}" stroke-width="2"/>
        <text x="260" y="64" text-anchor="middle" fill="${S.cyan}" font-size="12" font-weight="700">S₂</text>
        <rect x="236" y="136" width="48" height="28" rx="5" fill="${S.fill2}" stroke="${S.green}" stroke-width="2"/>
        <text x="260" y="154" text-anchor="middle" fill="${S.green}" font-size="12" font-weight="700">S₄</text>
        <!-- Motor across bridge -->
        <line x1="110" y1="106" x2="158" y2="106" stroke="${S.gold}" stroke-width="2.4"/>
        <circle cx="185" cy="106" r="26" fill="${S.fill2}" stroke="${S.gold}" stroke-width="2.5"/>
        <text x="185" y="111" text-anchor="middle" fill="${S.gold}" font-size="15" font-weight="800">M DC</text>
        <line x1="212" y1="106" x2="260" y2="106" stroke="${S.gold}" stroke-width="2.4"/>
        <!-- Truth summary box -->
        <rect x="316" y="28" width="228" height="156" rx="10" fill="rgba(14,165,233,0.08)" stroke="${S.cyan}" stroke-width="1.5"/>
        <text x="430" y="52" text-anchor="middle" fill="${S.cyan}" font-size="12" font-weight="700">TRẠNG THÁI CẦU H</text>
        <text x="330" y="78" fill="${S.green}" font-size="11.5" font-weight="700">• S₁ + S₄ ON → Quay thuận</text>
        <text x="330" y="102" fill="${S.cyan}" font-size="11.5" font-weight="700">• S₂ + S₃ ON → Quay nghịch</text>
        <text x="330" y="126" fill="${S.text}" font-size="11.5">• S₃ + S₄ ON → Phanh ngắn mạch</text>
        <text x="330" y="150" fill="${S.rose}" font-size="11.5" font-weight="700">✗ S₁+S₃ hoặc S₂+S₄ → CẤM!</text>
        <text x="342" y="168" fill="${S.rose}" font-size="10.5">(Trùng dẫn Shoot-through)</text>
      `, p.caption || 'Mạch Cầu H (Chopper 4 góc phần tư) và quy tắc chống trùng dẫn Dead Time');
    },

    // 14. Mạch Hãm động năng động cơ DC (Baitap_CD1 Câu 36-37)
    dcBrakingDiagram(p = {}) {
      const va = p.va || '220 V', ra = p.ra || '0.2 Ω', rb = p.rb || 'R_b';
      return wrap(480, 185, `
        <rect x="18" y="34" width="110" height="114" rx="8" fill="rgba(251,191,36,0.08)" stroke="${S.gold}" stroke-width="1.8"/>
        <text x="73" y="78" text-anchor="middle" fill="${S.gold}" font-size="13" font-weight="700">Nguồn DC</text>
        <text x="73" y="100" text-anchor="middle" fill="${S.text}" font-size="12">Vₐ = ${va}</text>
        <text x="73" y="122" text-anchor="middle" fill="${S.muted}" font-size="10">(Ngắt khi hãm)</text>
        <line x1="128" y1="62" x2="168" y2="62" stroke="${S.wire}" stroke-width="2" stroke-dasharray="4,3"/>
        <text x="150" y="54" text-anchor="middle" fill="${S.rose}" font-size="10.5" font-weight="700">M mở</text>
        <!-- Braking loop -->
        <line x1="210" y1="42" x2="380" y2="42" stroke="${S.green}" stroke-width="2.2"/>
        <line x1="210" y1="150" x2="380" y2="150" stroke="${S.green}" stroke-width="2.2"/>
        <line x1="210" y1="42" x2="210" y2="68" stroke="${S.green}" stroke-width="2.2"/>
        <circle cx="210" cy="96" r="28" fill="${S.fill2}" stroke="${S.cyan}" stroke-width="2.4"/>
        <text x="210" y="92" text-anchor="middle" fill="${S.cyan}" font-size="12" font-weight="800">E_b</text>
        <text x="210" y="108" text-anchor="middle" fill="${S.muted}" font-size="10">Rₐ=${ra}</text>
        <line x1="210" y1="124" x2="210" y2="150" stroke="${S.green}" stroke-width="2.2"/>
        <line x1="380" y1="42" x2="380" y2="68" stroke="${S.green}" stroke-width="2.2"/>
        <rect x="368" y="68" width="24" height="56" rx="3" fill="${S.fill}" stroke="${S.rose}" stroke-width="2.2"/>
        <text x="404" y="94" fill="${S.rose}" font-size="12.5" font-weight="700">${rb}</text>
        <text x="404" y="112" fill="${S.muted}" font-size="10.5">(Trở hãm)</text>
        <line x1="380" y1="124" x2="380" y2="150" stroke="${S.green}" stroke-width="2.2"/>
        <text x="295" y="34" text-anchor="middle" fill="${S.green}" font-size="11.5" font-weight="700">I_br,0 = E_b / (Rₐ + R_b) →</text>
      `, p.caption || 'Sơ đồ Hãm động năng động cơ DC kích từ độc lập (ngắt nguồn, nối qua điện trở hãm R_b)');
    },

    // 15. Mạch Op-Amp Không đảo & Đảo (tham số động)
    opampBasicDiagram(p = {}) {
      const mode = p.mode || 'noninv';
      const ri = p.ri || '2 kΩ', rf = p.rf || '8 kΩ', vi = p.vi || '1.5 V';
      if (mode === 'inv') {
        return wrap(440, 200, `
          <text x="22" y="106" fill="${S.gold}" font-size="13" font-weight="700">Vᵢ=${vi}</text>
          <line x1="88" y1="102" x2="112" y2="102" stroke="${S.wire}" stroke-width="2"/>
          <rect x="112" y="92" width="52" height="20" rx="2" fill="${S.fill}" stroke="${S.cyan}" stroke-width="2"/>
          <text x="138" y="84" text-anchor="middle" fill="${S.text}" font-size="11.5" font-weight="700">Rᵢ=${ri}</text>
          <line x1="164" y1="102" x2="236" y2="102" stroke="${S.wire}" stroke-width="2"/>
          <circle cx="204" cy="102" r="3.5" fill="${S.gold}"/>
          <line x1="204" y1="102" x2="204" y2="42" stroke="${S.wire}" stroke-width="2"/>
          <line x1="204" y1="42" x2="254" y2="42" stroke="${S.wire}" stroke-width="2"/>
          <rect x="254" y="32" width="54" height="20" rx="2" fill="${S.fill}" stroke="${S.cyan}" stroke-width="2"/>
          <text x="281" y="24" text-anchor="middle" fill="${S.text}" font-size="11.5" font-weight="700">R_f=${rf}</text>
          <line x1="308" y1="42" x2="352" y2="42" stroke="${S.wire}" stroke-width="2"/>
          <line x1="352" y1="42" x2="352" y2="116" stroke="${S.wire}" stroke-width="2"/>
          <polygon points="236,78 236,154 316,116" fill="${S.fill2}" stroke="${S.cyan}" stroke-width="2.4"/>
          <text x="245" y="108" fill="${S.rose}" font-size="16" font-weight="700">−</text>
          <text x="244" y="136" fill="${S.gold}" font-size="15" font-weight="700">+</text>
          <line x1="204" y1="130" x2="236" y2="130" stroke="${S.wire}" stroke-width="2"/>
          <line x1="204" y1="130" x2="204" y2="176" stroke="${S.wire}" stroke-width="2"/>
          <line x1="190" y1="176" x2="218" y2="176" stroke="${S.cyan}" stroke-width="2.2"/>
          <line x1="316" y1="116" x2="396" y2="116" stroke="${S.wire}" stroke-width="2"/>
          <text x="404" y="121" fill="${S.green}" font-size="14" font-weight="800">Vₒ</text>
        `, p.caption || 'Mạch khuếch đại Đảo (Inverting Amplifier): Vₒ = −(R_f / Rᵢ) · Vᵢ');
      }
      return wrap(440, 210, `
        <text x="42" y="102" fill="${S.gold}" font-size="13" font-weight="700">Vᵢ = ${vi}</text>
        <line x1="126" y1="98" x2="236" y2="98" stroke="${S.wire}" stroke-width="2"/>
        <polygon points="236,76 236,152 316,114" fill="${S.fill2}" stroke="${S.cyan}" stroke-width="2.4"/>
        <text x="244" y="104" fill="${S.gold}" font-size="15" font-weight="700">+</text>
        <text x="245" y="135" fill="${S.rose}" font-size="16" font-weight="700">−</text>
        <line x1="316" y1="114" x2="396" y2="114" stroke="${S.wire}" stroke-width="2"/>
        <text x="404" y="119" fill="${S.green}" font-size="14" font-weight="800">Vₒ</text>
        <!-- Feedback divider Rf + Ri -->
        <line x1="352" y1="114" x2="352" y2="180" stroke="${S.wire}" stroke-width="2"/>
        <line x1="352" y1="180" x2="306" y2="180" stroke="${S.wire}" stroke-width="2"/>
        <rect x="250" y="170" width="56" height="20" rx="2" fill="${S.fill}" stroke="${S.cyan}" stroke-width="2"/>
        <text x="278" y="164" text-anchor="middle" fill="${S.text}" font-size="11.5" font-weight="700">R_f=${rf}</text>
        <line x1="250" y1="180" x2="204" y2="180" stroke="${S.wire}" stroke-width="2"/>
        <line x1="204" y1="180" x2="204" y2="130" stroke="${S.wire}" stroke-width="2"/>
        <line x1="204" y1="130" x2="236" y2="130" stroke="${S.wire}" stroke-width="2"/>
        <circle cx="204" cy="180" r="3.5" fill="${S.gold}"/>
        <line x1="204" y1="180" x2="168" y2="180" stroke="${S.wire}" stroke-width="2"/>
        <rect x="114" y="170" width="54" height="20" rx="2" fill="${S.fill}" stroke="${S.cyan}" stroke-width="2"/>
        <text x="141" y="164" text-anchor="middle" fill="${S.text}" font-size="11.5" font-weight="700">Rᵢ=${ri}</text>
        <line x1="114" y1="180" x2="84" y2="180" stroke="${S.wire}" stroke-width="2"/>
        <line x1="84" y1="180" x2="84" y2="196" stroke="${S.wire}" stroke-width="2"/>
        <line x1="70" y1="196" x2="98" y2="196" stroke="${S.cyan}" stroke-width="2.2"/>
      `, p.caption || 'Mạch khuếch đại Không đảo (Non-Inverting): Vₒ = (1 + R_f / Rᵢ) · Vᵢ');
    },

    // 16. Biểu đồ Mức Logic & Lề nhiễu (Bài 8)
    noiseMarginDiagram(p = {}) {
      const voh = p.voh || '4.4V', vih = p.vih || '3.5V', vil = p.vil || '1.5V', vol = p.vol || '0.4V';
      return wrap(540, 210, `
        <!-- Output Column -->
        <rect x="70" y="24" width="110" height="44" fill="rgba(52,211,153,0.22)" stroke="${S.green}" stroke-width="1.8"/>
        <text x="125" y="50" text-anchor="middle" fill="${S.green}" font-size="12" font-weight="700">OUTPUT HIGH</text>
        <rect x="70" y="68" width="110" height="80" fill="rgba(148,163,184,0.08)" stroke="${S.muted}" stroke-dasharray="4,3"/>
        <rect x="70" y="148" width="110" height="36" fill="rgba(56,189,248,0.2)" stroke="${S.cyan}" stroke-width="1.8"/>
        <text x="125" y="170" text-anchor="middle" fill="${S.cyan}" font-size="12" font-weight="700">OUTPUT LOW</text>
        <text x="18" y="72" fill="${S.green}" font-size="11.5" font-weight="700">V_OH=${voh}</text>
        <text x="18" y="152" fill="${S.cyan}" font-size="11.5" font-weight="700">V_OL=${vol}</text>

        <!-- Input Column -->
        <rect x="330" y="24" width="110" height="66" fill="rgba(52,211,153,0.16)" stroke="${S.green}" stroke-width="1.8"/>
        <text x="385" y="60" text-anchor="middle" fill="${S.green}" font-size="12" font-weight="700">INPUT HIGH</text>
        <rect x="330" y="90" width="110" height="38" fill="rgba(251,113,133,0.22)" stroke="${S.rose}" stroke-width="1.8"/>
        <text x="385" y="113" text-anchor="middle" fill="${S.rose}" font-size="11" font-weight="700">VÙNG CẤM</text>
        <rect x="330" y="128" width="110" height="56" fill="rgba(56,189,248,0.16)" stroke="${S.cyan}" stroke-width="1.8"/>
        <text x="385" y="160" text-anchor="middle" fill="${S.cyan}" font-size="12" font-weight="700">INPUT LOW</text>
        <text x="448" y="94" fill="${S.green}" font-size="11.5" font-weight="700">V_IH=${vih}</text>
        <text x="448" y="132" fill="${S.cyan}" font-size="11.5" font-weight="700">V_IL=${vil}</text>

        <!-- NM_H & NM_L arrows -->
        <line x1="180" y1="68" x2="330" y2="68" stroke="${S.gold}" stroke-width="1.4" stroke-dasharray="3,3"/>
        <line x1="180" y1="90" x2="330" y2="90" stroke="${S.gold}" stroke-width="1.4" stroke-dasharray="3,3"/>
        <line x1="255" y1="68" x2="255" y2="90" stroke="${S.gold}" stroke-width="2.4"/>
        <text x="255" y="62" text-anchor="middle" fill="${S.gold}" font-size="11.5" font-weight="800">NM_H = V_OH − V_IH</text>

        <line x1="180" y1="128" x2="330" y2="128" stroke="${S.gold}" stroke-width="1.4" stroke-dasharray="3,3"/>
        <line x1="180" y1="148" x2="330" y2="148" stroke="${S.gold}" stroke-width="1.4" stroke-dasharray="3,3"/>
        <line x1="255" y1="128" x2="255" y2="148" stroke="${S.gold}" stroke-width="2.4"/>
        <text x="255" y="168" text-anchor="middle" fill="${S.gold}" font-size="11.5" font-weight="800">NM_L = V_IL − V_OL</text>
      `, p.caption || 'Biểu đồ mức điện áp logic, vùng cấm và lề nhiễu NM_H / NM_L');
    },

    // 17. Cấu trúc CMOS Inverter & NAND (Bài 8-9)
    cmosGateDiagram(p = {}) {
      return wrap(540, 185, `
        <rect x="20" y="14" width="230" height="156" rx="10" fill="rgba(14,165,233,0.08)" stroke="${S.cyan}" stroke-width="1.8"/>
        <text x="135" y="36" text-anchor="middle" fill="${S.cyan}" font-size="12" font-weight="700">CỔNG ĐẢO CMOS (NOT)</text>
        <text x="135" y="54" text-anchor="middle" fill="${S.gold}" font-size="11" font-weight="700">+V_DD</text>
        <rect x="92" y="62" width="86" height="32" rx="6" fill="${S.fill2}" stroke="${S.green}" stroke-width="1.8"/>
        <text x="135" y="82" text-anchor="middle" fill="${S.green}" font-size="11" font-weight="700">PMOS (Pull-up)</text>
        <line x1="135" y1="94" x2="135" y2="112" stroke="${S.wire}" stroke-width="2"/>
        <line x1="135" y1="103" x2="225" y2="103" stroke="${S.gold}" stroke-width="2"/>
        <text x="234" y="107" fill="${S.gold}" font-size="12" font-weight="700">Y</text>
        <rect x="92" y="112" width="86" height="32" rx="6" fill="${S.fill2}" stroke="${S.rose}" stroke-width="1.8"/>
        <text x="135" y="132" text-anchor="middle" fill="${S.rose}" font-size="11" font-weight="700">NMOS (Pull-dn)</text>
        <text x="135" y="160" text-anchor="middle" fill="${S.muted}" font-size="11">GND (0 V)</text>
        <text x="42" y="107" fill="${S.text}" font-size="12" font-weight="700">A →</text>

        <rect x="274" y="14" width="246" height="156" rx="10" fill="rgba(52,211,153,0.07)" stroke="${S.green}" stroke-width="1.8"/>
        <text x="397" y="36" text-anchor="middle" fill="${S.green}" font-size="12" font-weight="700">NGUYÊN TẮC CỔNG CMOS (k VÀO)</text>
        <text x="290" y="66" fill="${S.text}" font-size="11.5" font-weight="700">• NAND k ngõ vào (2k transistor):</text>
        <text x="304" y="86" fill="${S.green}" font-size="11">Pull-up: k PMOS mắc SONG SONG</text>
        <text x="304" y="104" fill="${S.rose}" font-size="11">Pull-down: k NMOS mắc NỐI TIẾP</text>
        <text x="290" y="130" fill="${S.text}" font-size="11.5" font-weight="700">• NOR k ngõ vào (2k transistor):</text>
        <text x="304" y="150" fill="${S.green}" font-size="11">Pull-up: k PMOS NỐI TIẾP | NMOS SONG SONG</text>
      `, p.caption || 'Cấu trúc mạng Pull-up (PMOS) và Pull-down (NMOS) trong công nghệ CMOS');
    },

    // 18. Biểu đồ Timing Setup / Hold / Clock Skew (Bài 10 & BT2 P3 Bài 6)
    timingSetupHold(p = {}) {
      const tcq = p.tcq || '3 ns', tpd = p.tpd || '9 ns', tsu = p.tsu || '2 ns', th = p.th || '1 ns', tsk = p.tsk || '1 ns';
      return wrap(600, 195, `
        <!-- FF1 -> Logic -> FF2 -->
        <rect x="24" y="28" width="84" height="66" rx="8" fill="${S.fill2}" stroke="${S.cyan}" stroke-width="2"/>
        <text x="66" y="56" text-anchor="middle" fill="${S.cyan}" font-size="13" font-weight="800">FF₁ (D)</text>
        <text x="66" y="76" text-anchor="middle" fill="${S.muted}" font-size="10.5">t_CQ=${tcq}</text>
        <line x1="108" y1="60" x2="180" y2="60" stroke="${S.wire}" stroke-width="2.2" marker-end="url(#d-arr-c)"/>
        <rect x="184" y="34" width="180" height="54" rx="8" fill="rgba(251,191,36,0.1)" stroke="${S.gold}" stroke-width="2"/>
        <text x="274" y="57" text-anchor="middle" fill="${S.gold}" font-size="12" font-weight="700">Logic Tổ Hợp</text>
        <text x="274" y="76" text-anchor="middle" fill="${S.text}" font-size="11">t_pd(max) = ${tpd}</text>
        <line x1="364" y1="60" x2="436" y2="60" stroke="${S.wire}" stroke-width="2.2" marker-end="url(#d-arr-c)"/>
        <rect x="440" y="28" width="136" height="66" rx="8" fill="${S.fill2}" stroke="${S.green}" stroke-width="2"/>
        <text x="508" y="52" text-anchor="middle" fill="${S.green}" font-size="13" font-weight="800">FF₂ (D)</text>
        <text x="508" y="69" text-anchor="middle" fill="${S.text}" font-size="10.5">t_setup=${tsu} | t_hold=${th}</text>
        <text x="508" y="84" text-anchor="middle" fill="${S.rose}" font-size="10.5">|t_skew| ≤ ${tsk}</text>
        <!-- Clock line -->
        <line x1="66" y1="126" x2="508" y2="126" stroke="${S.rose}" stroke-width="2"/>
        <line x1="66" y1="126" x2="66" y2="94" stroke="${S.rose}" stroke-width="2" marker-end="url(#d-arr-r)"/>
        <line x1="508" y1="126" x2="508" y2="94" stroke="${S.rose}" stroke-width="2" marker-end="url(#d-arr-r)"/>
        <text x="287" y="146" text-anchor="middle" fill="${S.rose}" font-size="11.5" font-weight="700">CLK (Độ lệch giữa 2 FF: t_skew)</text>
        <rect x="46" y="158" width="508" height="28" rx="6" fill="rgba(56,189,248,0.12)" stroke="${S.cyan}" stroke-width="1.2"/>
        <text x="300" y="176" text-anchor="middle" fill="${S.text}" font-size="11.5" font-weight="700">Setup: T_CLK ≥ t_CQ + t_pd + t_setup + t_skew &nbsp;|&nbsp; Hold: t_CQ(min) + t_cd(min) ≥ t_hold + t_skew</text>
      `, p.caption || 'Đường truyền dữ liệu giữa 2 Flip-Flop và ràng buộc Setup / Hold / Clock Skew');
    },

    // 19. Tháp kiểm soát an toàn 5 tầng & Sơ đồ RCD (Bài 11)
    safetyPyramidRcd(p = {}) {
      return wrap(600, 195, `
        <!-- Pyramid -->
        <text x="148" y="22" text-anchor="middle" fill="${S.cyan}" font-size="12" font-weight="700">THÁP KIỂM SOÁT MỐI NGUY</text>
        <polygon points="36,34 260,34 242,60 54,60" fill="rgba(52,211,153,0.28)" stroke="${S.green}" stroke-width="1.6"/>
        <text x="148" y="51" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">1. Loại bỏ (Cắt điện / LOTO)</text>
        <polygon points="56,64 240,64 222,90 74,90" fill="rgba(56,189,248,0.24)" stroke="${S.cyan}" stroke-width="1.5"/>
        <text x="148" y="81" text-anchor="middle" fill="#fff" font-size="11">2. Thay thế (Áp thấp hơn)</text>
        <polygon points="76,94 220,94 202,120 94,120" fill="rgba(56,189,248,0.16)" stroke="${S.cyan}" stroke-width="1.4"/>
        <text x="148" y="111" text-anchor="middle" fill="#fff" font-size="10.5">3. Kỹ thuật (Che chắn, RCD)</text>
        <polygon points="96,124 200,124 182,150 114,150" fill="rgba(251,191,36,0.2)" stroke="${S.gold}" stroke-width="1.4"/>
        <text x="148" y="141" text-anchor="middle" fill="${S.gold}" font-size="10.5">4. Hành chính / Đào tạo</text>
        <polygon points="116,154 180,154 162,180 134,180" fill="rgba(251,113,133,0.28)" stroke="${S.rose}" stroke-width="1.5"/>
        <text x="148" y="171" text-anchor="middle" fill="${S.rose}" font-size="10.5" font-weight="700">5. PPE</text>

        <!-- RCD Differential Toroid -->
        <rect x="292" y="16" width="292" height="164" rx="10" fill="rgba(14,165,233,0.08)" stroke="${S.cyan}" stroke-width="1.6"/>
        <text x="438" y="38" text-anchor="middle" fill="${S.cyan}" font-size="12" font-weight="700">NGUYÊN LÝ CHỐNG DÒNG RÒ (RCD)</text>
        <line x1="312" y1="74" x2="520" y2="74" stroke="${S.gold}" stroke-width="2.2"/>
        <text x="320" y="67" fill="${S.gold}" font-size="11" font-weight="700">Pha L (I_L →)</text>
        <line x1="312" y1="114" x2="520" y2="114" stroke="${S.wire}" stroke-width="2.2"/>
        <text x="320" y="130" fill="${S.wire}" font-size="11" font-weight="700">Trung tính N (← I_N)</text>
        <ellipse cx="424" cy="94" rx="18" ry="34" fill="none" stroke="${S.green}" stroke-width="3.2"/>
        <text x="424" y="152" text-anchor="middle" fill="${S.green}" font-size="11" font-weight="700">Biến dòng vi sai</text>
        <text x="424" y="168" text-anchor="middle" fill="${S.rose}" font-size="11" font-weight="700">I_Δ = |I_L − I_N| ≥ 30 mA → CẮT!</text>
        <rect x="520" y="64" width="48" height="60" rx="6" fill="${S.fill2}" stroke="${S.text}" stroke-width="1.8"/>
        <text x="544" y="98" text-anchor="middle" fill="${S.text}" font-size="11.5" font-weight="700">Tải</text>
      `, p.caption || 'Tháp kiểm soát mối nguy an toàn điện và nguyên lý cảm biến dòng dư RCD/RCBO');
    },

    // 20. Sơ đồ hệ Băng tải + Hộp giảm tốc + Động cơ 3 pha (Bài 12 & BT3 Bài 6)
    conveyorMotorDiagram(p = {}) {
      const f = p.f || '1500 N', v = p.v || '0.8 m/s', eta = p.eta || '0.85', d = p.d || '0.20 m';
      return wrap(560, 165, `
        <circle cx="68" cy="84" r="34" fill="${S.fill2}" stroke="${S.green}" stroke-width="2.4"/>
        <text x="68" y="80" text-anchor="middle" fill="${S.green}" font-size="13" font-weight="800">M 3~</text>
        <text x="68" y="98" text-anchor="middle" fill="${S.muted}" font-size="10">Pₘ, nₘ</text>
        <line x1="102" y1="84" x2="146" y2="84" stroke="${S.gold}" stroke-width="3"/>
        <rect x="146" y="54" width="114" height="60" rx="8" fill="${S.fill2}" stroke="${S.cyan}" stroke-width="2"/>
        <text x="203" y="79" text-anchor="middle" fill="${S.cyan}" font-size="12" font-weight="700">Hộp giảm tốc</text>
        <text x="203" y="98" text-anchor="middle" fill="${S.text}" font-size="11">ηₜ = ${eta} | i</text>
        <line x1="260" y1="84" x2="310" y2="84" stroke="${S.gold}" stroke-width="3"/>
        <!-- Conveyor drum & belt -->
        <circle cx="336" cy="84" r="26" fill="${S.fill}" stroke="${S.gold}" stroke-width="2.4"/>
        <text x="336" y="88" text-anchor="middle" fill="${S.gold}" font-size="11" font-weight="700">D=${d}</text>
        <circle cx="496" cy="84" r="26" fill="${S.fill}" stroke="${S.muted}" stroke-width="2"/>
        <line x1="336" y1="58" x2="496" y2="58" stroke="${S.cyan}" stroke-width="3"/>
        <line x1="336" y1="110" x2="496" y2="110" stroke="${S.cyan}" stroke-width="3"/>
        <rect x="386" y="30" width="60" height="26" rx="4" fill="rgba(251,191,36,0.22)" stroke="${S.gold}" stroke-width="1.8"/>
        <text x="416" y="47" text-anchor="middle" fill="${S.gold}" font-size="11" font-weight="700">Tải</text>
        <line x1="452" y1="43" x2="508" y2="43" stroke="${S.green}" stroke-width="2.2" marker-end="url(#d-arr-c)"/>
        <text x="416" y="138" text-anchor="middle" fill="${S.text}" font-size="12" font-weight="700">F = ${f} &nbsp;|&nbsp; v = ${v}</text>
      `, p.caption || 'Sơ đồ động học truyền động băng tải qua hộp giảm tốc');
    },

    // 21. Sơ đồ Khóa chéo Đảo chiều F/R & Khởi động Sao - Tam giác (Bài 13)
    starDeltaRevDiagram(p = {}) {
      return wrap(580, 180, `
        <rect x="14" y="16" width="268" height="148" rx="10" fill="rgba(14,165,233,0.08)" stroke="${S.cyan}" stroke-width="1.8"/>
        <text x="148" y="38" text-anchor="middle" fill="${S.cyan}" font-size="12" font-weight="700">ĐẢO CHIỀU 3 PHA (KHÓA CHÉO)</text>
        <rect x="34" y="56" width="84" height="32" rx="5" fill="${S.fill2}" stroke="${S.green}" stroke-width="1.8"/>
        <text x="76" y="76" text-anchor="middle" fill="${S.green}" font-size="11.5" font-weight="700">F (Thuận)</text>
        <rect x="178" y="56" width="84" height="32" rx="5" fill="${S.fill2}" stroke="${S.gold}" stroke-width="1.8"/>
        <text x="220" y="76" text-anchor="middle" fill="${S.gold}" font-size="11.5" font-weight="700">R (Nghịch)</text>
        <line x1="118" y1="72" x2="178" y2="72" stroke="${S.rose}" stroke-width="2" stroke-dasharray="4,3"/>
        <text x="148" y="66" text-anchor="middle" fill="${S.rose}" font-size="10" font-weight="700">Khóa cơ</text>
        <text x="148" y="114" text-anchor="middle" fill="${S.text}" font-size="11">• Đảo 2 pha L₁ ↔ L₃ (giữ L₂)</text>
        <text x="148" y="134" text-anchor="middle" fill="${S.rose}" font-size="11" font-weight="700">• Khóa điện: NC(R) nối cuộn F &amp; ngược lại</text>
        <text x="148" y="152" text-anchor="middle" fill="${S.muted}" font-size="10.5">Cấm F và R đóng đồng thời!</text>

        <rect x="298" y="16" width="268" height="148" rx="10" fill="rgba(52,211,153,0.07)" stroke="${S.green}" stroke-width="1.8"/>
        <text x="432" y="38" text-anchor="middle" fill="${S.green}" font-size="12" font-weight="700">KHỞI ĐỘNG SAO – TAM GIÁC (Y–Δ)</text>
        <rect x="316" y="56" width="74" height="32" rx="5" fill="${S.fill2}" stroke="${S.cyan}" stroke-width="1.8"/>
        <text x="353" y="76" text-anchor="middle" fill="${S.cyan}" font-size="11" font-weight="700">Bước 1: Y</text>
        <line x1="390" y1="72" x2="438" y2="72" stroke="${S.gold}" stroke-width="2" marker-end="url(#d-arr-g)"/>
        <text x="414" y="64" text-anchor="middle" fill="${S.gold}" font-size="10" font-weight="700">TON</text>
        <rect x="442" y="56" width="106" height="32" rx="5" fill="${S.fill2}" stroke="${S.green}" stroke-width="1.8"/>
        <text x="495" y="76" text-anchor="middle" fill="${S.green}" font-size="11" font-weight="700">Bước 2: Chạy Δ</text>
        <text x="432" y="114" text-anchor="middle" fill="${S.gold}" font-size="11.5" font-weight="700">Giảm I_kđ &amp; T_kđ còn 1/3 so với DOL</text>
        <text x="432" y="134" text-anchor="middle" fill="${S.text}" font-size="11">Động cơ 6 đầu dây • Khóa chéo Y ↔ Δ</text>
        <text x="432" y="152" text-anchor="middle" fill="${S.muted}" font-size="10.5">(Khởi động mềm ≠ Biến tần VFD)</text>
      `, p.caption || 'Nguyên lý Khóa chéo Đảo chiều và Khởi động giảm áp Sao – Tam giác (Y–Δ)');
    },

    // 22. Biểu đồ 2 vùng điều tốc Động cơ DC & Stepper (Bài 14)
    dcDriveRegionsDiagram(p = {}) {
      return wrap(560, 190, `
        <line x1="56" y1="156" x2="526" y2="156" stroke="${S.muted}" stroke-width="1.6" marker-end="url(#d-arr-c)"/>
        <line x1="56" y1="156" x2="56" y2="20" stroke="${S.muted}" stroke-width="1.6" marker-end="url(#d-arr-c)"/>
        <text x="530" y="160" fill="${S.muted}" font-size="12">n</text>
        <line x1="276" y1="26" x2="276" y2="156" stroke="${S.gold}" stroke-width="1.6" stroke-dasharray="5,4"/>
        <text x="276" y="174" text-anchor="middle" fill="${S.gold}" font-size="11.5" font-weight="700">n_cơ bản (Base Speed)</text>
        <!-- Torque curve T -->
        <path d="M56,66 L276,66 C340,76 410,104 500,126" fill="none" stroke="${S.cyan}" stroke-width="3"/>
        <text x="160" y="56" text-anchor="middle" fill="${S.cyan}" font-size="12" font-weight="700">Mô-men T = const</text>
        <!-- Power curve P -->
        <path d="M56,156 L276,46 L500,46" fill="none" stroke="${S.green}" stroke-width="3"/>
        <text x="394" y="38" text-anchor="middle" fill="${S.green}" font-size="12" font-weight="700">Công suất P = const</text>
        <!-- Labels -->
        <text x="166" y="130" text-anchor="middle" fill="${S.text}" font-size="11">Điều chỉnh Vₐ (I_f đm)</text>
        <text x="394" y="144" text-anchor="middle" fill="${S.rose}" font-size="11" font-weight="700">Giảm từ thông I_f (Field Weakening)</text>
      `, p.caption || 'Hai vùng điều tốc Động cơ DC: Dưới tốc độ cơ bản (T = const) và Trên tốc độ cơ bản (P = const)');
    },

    // 23. Mạch lọc thông thấp RC & Cầu Wheatstone cảm biến (Bài 1)
    rcFilterWheatstone(p = {}) {
      return wrap(600, 200, `
        <!-- Left: RC Low-Pass Filter -->
        <rect x="12" y="14" width="276" height="172" rx="10" fill="rgba(14,165,233,0.07)" stroke="${S.cyan}" stroke-width="1.6"/>
        <text x="150" y="34" text-anchor="middle" fill="${S.cyan}" font-size="12" font-weight="700">MẠCH LỌC THÔNG THẤP RC</text>
        <circle cx="38" cy="78" r="4" fill="${S.gold}"/>
        <text x="38" y="66" text-anchor="middle" fill="${S.gold}" font-size="11" font-weight="700">V_in</text>
        <line x1="42" y1="78" x2="78" y2="78" stroke="${S.wire}" stroke-width="2"/>
        <rect x="78" y="68" width="54" height="20" rx="2" fill="${S.fill}" stroke="${S.cyan}" stroke-width="2"/>
        <text x="105" y="62" text-anchor="middle" fill="${S.text}" font-size="11.5" font-weight="700">R</text>
        <line x1="132" y1="78" x2="226" y2="78" stroke="${S.wire}" stroke-width="2"/>
        <circle cx="174" cy="78" r="3.5" fill="${S.cyan}"/>
        <line x1="174" y1="78" x2="174" y2="104" stroke="${S.wire}" stroke-width="2"/>
        <line x1="158" y1="104" x2="190" y2="104" stroke="${S.green}" stroke-width="2.6"/>
        <line x1="158" y1="114" x2="190" y2="114" stroke="${S.green}" stroke-width="2.6"/>
        <text x="200" y="114" fill="${S.green}" font-size="11.5" font-weight="700">C</text>
        <line x1="174" y1="114" x2="174" y2="146" stroke="${S.wire}" stroke-width="2"/>
        <line x1="38" y1="146" x2="226" y2="146" stroke="${S.wire}" stroke-width="1.8"/>
        <circle cx="230" cy="78" r="4" fill="${S.green}"/>
        <text x="252" y="82" fill="${S.green}" font-size="11.5" font-weight="700">V_out</text>
        <text x="150" y="172" text-anchor="middle" fill="${S.gold}" font-size="11" font-weight="700">f_c = 1 / (2πRC) • Tại f_c: |H| = 0.707 (−3 dB)</text>

        <!-- Right: Wheatstone Bridge -->
        <rect x="306" y="14" width="282" height="172" rx="10" fill="rgba(52,211,153,0.06)" stroke="${S.green}" stroke-width="1.6"/>
        <text x="447" y="34" text-anchor="middle" fill="${S.green}" font-size="12" font-weight="700">CẦU WHEATSTONE ĐO CẢM BIẾN</text>
        <text x="447" y="50" text-anchor="middle" fill="${S.gold}" font-size="11" font-weight="700">+V_S</text>
        <!-- Diamond wires -->
        <line x1="447" y1="54" x2="380" y2="102" stroke="${S.wire}" stroke-width="2"/>
        <line x1="447" y1="54" x2="514" y2="102" stroke="${S.wire}" stroke-width="2"/>
        <line x1="380" y1="102" x2="447" y2="150" stroke="${S.wire}" stroke-width="2"/>
        <line x1="514" y1="102" x2="447" y2="150" stroke="${S.wire}" stroke-width="2"/>
        <!-- Nodes A and B -->
        <circle cx="380" cy="102" r="4" fill="${S.cyan}"/>
        <circle cx="514" cy="102" r="4" fill="${S.cyan}"/>
        <line x1="384" y1="102" x2="424" y2="102" stroke="${S.rose}" stroke-width="1.8"/>
        <line x1="470" y1="102" x2="510" y2="102" stroke="${S.rose}" stroke-width="1.8"/>
        <circle cx="447" cy="102" r="14" fill="${S.fill2}" stroke="${S.rose}" stroke-width="1.8"/>
        <text x="447" y="106" text-anchor="middle" fill="${S.rose}" font-size="10.5" font-weight="700">V_AB</text>
        <!-- Labels -->
        <text x="394" y="74" text-anchor="end" fill="${S.text}" font-size="11" font-weight="700">R_1</text>
        <text x="500" y="74" fill="${S.text}" font-size="11" font-weight="700">R_2</text>
        <text x="394" y="138" text-anchor="end" fill="${S.text}" font-size="11" font-weight="700">R_3</text>
        <text x="500" y="138" fill="${S.gold}" font-size="11" font-weight="700">R_x (CB)</text>
        <text x="447" y="172" text-anchor="middle" fill="${S.text}" font-size="10.8" font-weight="700">Cân bằng (V_AB = 0) khi R_1·R_x = R_2·R_3</text>
      `, p.caption || 'Mạch lọc thông thấp RC khử nhiễu cao tần & Mạch cầu Wheatstone đo biến thiên điện trở cảm biến');
    },

    // 24. Quá độ nạp tụ RC (1τ..5τ) & Diode dập xung Flyback cho cuộn dây RL (Bài 2)
    rcTransientFlyback(p = {}) {
      return wrap(600, 200, `
        <!-- Left: RC Charging Curve -->
        <rect x="12" y="14" width="286" height="172" rx="10" fill="rgba(14,165,233,0.07)" stroke="${S.cyan}" stroke-width="1.6"/>
        <text x="155" y="34" text-anchor="middle" fill="${S.cyan}" font-size="11.5" font-weight="700">QUÁ ĐỘ NẠP TỤ RC (τ = R·C)</text>
        <line x1="44" y1="154" x2="278" y2="154" stroke="${S.muted}" stroke-width="1.5" marker-end="url(#d-arr-c)"/>
        <line x1="44" y1="154" x2="44" y2="48" stroke="${S.muted}" stroke-width="1.5" marker-end="url(#d-arr-c)"/>
        <line x1="44" y1="64" x2="268" y2="64" stroke="${S.gold}" stroke-width="1.2" stroke-dasharray="4,3"/>
        <text x="38" y="68" text-anchor="end" fill="${S.gold}" font-size="10.5" font-weight="700">V_S</text>
        <path d="M44,154 C65,105 95,78 145,69 C190,65 230,64.5 268,64.5" fill="none" stroke="${S.cyan}" stroke-width="2.8"/>
        <!-- 1 tau point -->
        <line x1="88" y1="154" x2="88" y2="97" stroke="${S.green}" stroke-width="1.3" stroke-dasharray="3,3"/>
        <line x1="44" y1="97" x2="88" y2="97" stroke="${S.green}" stroke-width="1.3" stroke-dasharray="3,3"/>
        <circle cx="88" cy="97" r="4" fill="${S.green}"/>
        <text x="88" y="168" text-anchor="middle" fill="${S.green}" font-size="10.5" font-weight="700">1τ</text>
        <text x="148" y="101" fill="${S.green}" font-size="10.5" font-weight="700">63.2% V_S</text>
        <!-- 5 tau point -->
        <line x1="244" y1="154" x2="244" y2="65" stroke="${S.rose}" stroke-width="1.2" stroke-dasharray="3,3"/>
        <circle cx="244" cy="65" r="3.5" fill="${S.rose}"/>
        <text x="244" y="168" text-anchor="middle" fill="${S.rose}" font-size="10.5" font-weight="700">5τ (99.3%)</text>

        <!-- Right: RL Inductive Kickback & Flyback Diode -->
        <rect x="312" y="14" width="276" height="172" rx="10" fill="rgba(251,191,36,0.06)" stroke="${S.gold}" stroke-width="1.6"/>
        <text x="450" y="34" text-anchor="middle" fill="${S.gold}" font-size="11.5" font-weight="700">DIODE FLYBACK DẬP XUNG TẢI CẢM</text>
        <text x="412" y="52" text-anchor="middle" fill="${S.gold}" font-size="11" font-weight="700">+V_CC</text>
        <line x1="412" y1="56" x2="412" y2="70" stroke="${S.wire}" stroke-width="2"/>
        <!-- Coil -->
        <rect x="394" y="70" width="36" height="44" rx="4" fill="${S.fill2}" stroke="${S.cyan}" stroke-width="2"/>
        <text x="412" y="96" text-anchor="middle" fill="${S.text}" font-size="10.5" font-weight="700">Cuộn L</text>
        <!-- Flyback diode in parallel -->
        <line x1="412" y1="62" x2="482" y2="62" stroke="${S.green}" stroke-width="1.8"/>
        <line x1="412" y1="122" x2="482" y2="122" stroke="${S.green}" stroke-width="1.8"/>
        <line x1="482" y1="62" x2="482" y2="122" stroke="${S.green}" stroke-width="1.8"/>
        <polygon points="482,82 472,98 492,98" fill="${S.green}"/>
        <line x1="472" y1="82" x2="492" y2="82" stroke="${S.green}" stroke-width="2.4"/>
        <text x="532" y="88" text-anchor="middle" fill="${S.green}" font-size="10.5" font-weight="700">D_Flyback</text>
        <text x="532" y="103" text-anchor="middle" fill="${S.muted}" font-size="9.5">(1N4007)</text>
        <!-- Switch below -->
        <line x1="412" y1="114" x2="412" y2="138" stroke="${S.wire}" stroke-width="2"/>
        <rect x="386" y="138" width="52" height="20" rx="4" fill="${S.fill}" stroke="${S.rose}" stroke-width="1.8"/>
        <text x="412" y="152" text-anchor="middle" fill="${S.rose}" font-size="10" font-weight="700">BJT/FET</text>
        <text x="450" y="176" text-anchor="middle" fill="${S.text}" font-size="10.3">Khi ngắt: e = −L(di/dt) xả vòng kín qua D_Flyback</text>
      `, p.caption || 'Đáp ứng quá độ tụ RC theo hằng số thời gian τ và cơ chế Diode Flyback bảo vệ khóa bán dẫn');
    },

    // 25. Mô hình 2 cửa Bộ khuếch đại & Hiệu ứng tải (Loading Effect) (Bài 2)
    ampTwoPortModel(p = {}) {
      return wrap(580, 185, `
        <rect x="166" y="24" width="234" height="126" rx="10" fill="rgba(14,165,233,0.09)" stroke="${S.cyan}" stroke-width="2" stroke-dasharray="6,4"/>
        <text x="283" y="42" text-anchor="middle" fill="${S.cyan}" font-size="11.5" font-weight="700">MÔ HÌNH BỘ KHUẾCH ĐẠI ÁP</text>
        <!-- Source side -->
        <circle cx="48" cy="96" r="18" fill="${S.fill}" stroke="${S.gold}" stroke-width="2"/>
        <text x="48" y="100" text-anchor="middle" fill="${S.gold}" font-size="11" font-weight="700">V_s</text>
        <line x1="48" y1="78" x2="48" y2="64" stroke="${S.wire}" stroke-width="2"/>
        <line x1="48" y1="64" x2="84" y2="64" stroke="${S.wire}" stroke-width="2"/>
        <rect x="84" y="55" width="46" height="18" rx="2" fill="${S.fill}" stroke="${S.gold}" stroke-width="1.8"/>
        <text x="107" y="49" text-anchor="middle" fill="${S.gold}" font-size="11" font-weight="700">R_s</text>
        <line x1="130" y1="64" x2="210" y2="64" stroke="${S.wire}" stroke-width="2"/>
        <!-- Rin -->
        <line x1="210" y1="64" x2="210" y2="76" stroke="${S.wire}" stroke-width="2"/>
        <rect x="200" y="76" width="20" height="40" rx="2" fill="${S.fill2}" stroke="${S.cyan}" stroke-width="2"/>
        <text x="186" y="100" text-anchor="end" fill="${S.cyan}" font-size="11" font-weight="700">R_in</text>
        <line x1="210" y1="116" x2="210" y2="132" stroke="${S.wire}" stroke-width="2"/>
        <line x1="48" y1="114" x2="48" y2="132" stroke="${S.wire}" stroke-width="2"/>
        <line x1="48" y1="132" x2="210" y2="132" stroke="${S.wire}" stroke-width="2"/>
        <text x="234" y="100" fill="${S.green}" font-size="11" font-weight="700">V_in</text>
        <!-- Dependent source + Rout -->
        <polygon points="296,76 314,96 296,116 278,96" fill="${S.fill}" stroke="${S.rose}" stroke-width="2"/>
        <text x="296" y="100" text-anchor="middle" fill="${S.rose}" font-size="9.5" font-weight="700">A_v0·V_in</text>
        <line x1="296" y1="76" x2="296" y2="64" stroke="${S.wire}" stroke-width="2"/>
        <line x1="296" y1="64" x2="326" y2="64" stroke="${S.wire}" stroke-width="2"/>
        <rect x="326" y="55" width="46" height="18" rx="2" fill="${S.fill2}" stroke="${S.rose}" stroke-width="1.8"/>
        <text x="349" y="49" text-anchor="middle" fill="${S.rose}" font-size="11" font-weight="700">R_out</text>
        <line x1="372" y1="64" x2="484" y2="64" stroke="${S.wire}" stroke-width="2"/>
        <!-- Load RL -->
        <line x1="484" y1="64" x2="484" y2="76" stroke="${S.wire}" stroke-width="2"/>
        <rect x="474" y="76" width="20" height="40" rx="2" fill="${S.fill}" stroke="${S.green}" stroke-width="2"/>
        <text x="506" y="100" fill="${S.green}" font-size="11.5" font-weight="700">R_L (V_out)</text>
        <line x1="484" y1="116" x2="484" y2="132" stroke="${S.wire}" stroke-width="2"/>
        <line x1="296" y1="116" x2="296" y2="132" stroke="${S.wire}" stroke-width="2"/>
        <line x1="296" y1="132" x2="484" y2="132" stroke="${S.wire}" stroke-width="2"/>
        <text x="290" y="172" text-anchor="middle" fill="${S.gold}" font-size="11" font-weight="700">Lý tưởng cho khuếch đại áp: R_in ≫ R_s (tránh sụt áp vào) &amp; R_out ≪ R_L (tránh sụt áp ra)</text>
      `, p.caption || 'Mô hình tương đương 2 cửa của Bộ khuếch đại điện áp và điều kiện tránh hiệu ứng tải (Loading Effect)');
    },

    // 26. Chỉnh lưu cầu 4 Diode toàn kỳ có tụ lọc & dạng sóng gợn áp (Bài 3)
    bridgeRectifierFilter(p = {}) {
      return wrap(600, 205, `
        <!-- Left: Bridge schematic -->
        <rect x="12" y="12" width="318" height="180" rx="10" fill="rgba(14,165,233,0.07)" stroke="${S.cyan}" stroke-width="1.6"/>
        <text x="171" y="31" text-anchor="middle" fill="${S.cyan}" font-size="11.5" font-weight="700">CHỈNH LƯU CẦU 4 DIODE + TỤ LỌC C</text>
        <!-- AC Source -->
        <circle cx="48" cy="108" r="18" fill="${S.fill}" stroke="${S.gold}" stroke-width="2"/>
        <text x="48" y="112" text-anchor="middle" fill="${S.gold}" font-size="11" font-weight="700">AC</text>
        <line x1="48" y1="90" x2="48" y2="72" stroke="${S.wire}" stroke-width="1.8"/>
        <line x1="48" y1="72" x2="108" y2="72" stroke="${S.wire}" stroke-width="1.8"/>
        <line x1="48" y1="126" x2="48" y2="144" stroke="${S.wire}" stroke-width="1.8"/>
        <line x1="48" y1="144" x2="108" y2="144" stroke="${S.wire}" stroke-width="1.8"/>
        <!-- Bridge diamond -->
        <polygon points="150,52 198,108 150,164 102,108" fill="none" stroke="${S.cyan}" stroke-width="2.2"/>
        <circle cx="150" cy="52" r="3.5" fill="${S.gold}"/>
        <circle cx="150" cy="164" r="3.5" fill="${S.gold}"/>
        <circle cx="198" cy="108" r="3.5" fill="${S.green}"/>
        <circle cx="102" cy="108" r="3.5" fill="${S.rose}"/>
        <line x1="108" y1="72" x2="150" y2="52" stroke="${S.wire}" stroke-width="1.5" stroke-dasharray="3,2"/>
        <line x1="108" y1="144" x2="150" y2="164" stroke="${S.wire}" stroke-width="1.5" stroke-dasharray="3,2"/>
        <text x="116" y="82" fill="${S.text}" font-size="10" font-weight="700">D_4</text>
        <text x="176" y="82" fill="${S.text}" font-size="10" font-weight="700">D_1</text>
        <text x="116" y="146" fill="${S.text}" font-size="10" font-weight="700">D_3</text>
        <text x="176" y="146" fill="${S.text}" font-size="10" font-weight="700">D_2</text>
        <!-- Output rails with C and RL -->
        <line x1="198" y1="108" x2="218" y2="108" stroke="${S.green}" stroke-width="2"/>
        <line x1="218" y1="108" x2="218" y2="66" stroke="${S.green}" stroke-width="2"/>
        <line x1="218" y1="66" x2="306" y2="66" stroke="${S.green}" stroke-width="2"/>
        <line x1="102" y1="108" x2="88" y2="108" stroke="${S.rose}" stroke-width="1.8"/>
        <line x1="88" y1="108" x2="88" y2="176" stroke="${S.rose}" stroke-width="1.8"/>
        <line x1="88" y1="176" x2="306" y2="176" stroke="${S.rose}" stroke-width="1.8"/>
        <!-- Filter Cap -->
        <line x1="246" y1="66" x2="246" y2="108" stroke="${S.wire}" stroke-width="2"/>
        <line x1="234" y1="108" x2="258" y2="108" stroke="${S.gold}" stroke-width="2.6"/>
        <line x1="234" y1="118" x2="258" y2="118" stroke="${S.gold}" stroke-width="2.6"/>
        <line x1="246" y1="118" x2="246" y2="176" stroke="${S.wire}" stroke-width="2"/>
        <text x="262" y="120" fill="${S.gold}" font-size="11" font-weight="700">C</text>
        <!-- Load RL -->
        <line x1="296" y1="66" x2="296" y2="96" stroke="${S.wire}" stroke-width="2"/>
        <rect x="287" y="96" width="18" height="44" rx="2" fill="${S.fill2}" stroke="${S.green}" stroke-width="2"/>
        <line x1="296" y1="140" x2="296" y2="176" stroke="${S.wire}" stroke-width="2"/>
        <text x="310" y="122" fill="${S.green}" font-size="11" font-weight="700">R_L</text>

        <!-- Right: Filtered DC Waveform -->
        <rect x="342" y="12" width="246" height="180" rx="10" fill="rgba(52,211,153,0.06)" stroke="${S.green}" stroke-width="1.6"/>
        <text x="465" y="31" text-anchor="middle" fill="${S.green}" font-size="11.5" font-weight="700">DẠNG SÓNG DC CÓ TỤ LỌC</text>
        <line x1="362" y1="146" x2="574" y2="146" stroke="${S.muted}" stroke-width="1.4"/>
        <line x1="362" y1="146" x2="362" y2="48" stroke="${S.muted}" stroke-width="1.4"/>
        <!-- Unfiltered humps (dashed) -->
        <path d="M362,146 Q394,42 426,146 Q458,42 490,146 Q522,42 554,146" fill="none" stroke="${S.muted}" stroke-width="1.4" stroke-dasharray="4,3"/>
        <!-- Filtered ripple wave -->
        <path d="M362,146 Q378,76 394,68 L442,92 Q450,74 458,68 L506,92 Q514,74 522,68 L566,90" fill="none" stroke="${S.green}" stroke-width="2.8"/>
        <line x1="362" y1="68" x2="568" y2="68" stroke="${S.gold}" stroke-width="1.1" stroke-dasharray="3,3"/>
        <line x1="362" y1="92" x2="568" y2="92" stroke="${S.rose}" stroke-width="1.1" stroke-dasharray="3,3"/>
        <text x="465" y="58" text-anchor="middle" fill="${S.gold}" font-size="10.5" font-weight="700">V_p(out) = V_m − 1.4 V</text>
        <text x="465" y="166" text-anchor="middle" fill="${S.rose}" font-size="10.5" font-weight="700">Độ gợn ΔV_r ≈ I_L / (2f·C)</text>
        <text x="465" y="182" text-anchor="middle" fill="${S.text}" font-size="10">Tần số gợn toàn kỳ = 2f (100 Hz)</text>
      `, p.caption || 'Mạch chỉnh lưu cầu 4 Diode (sụt áp 2·V_D = 1.4 V) kết hợp tụ lọc tạo điện áp DC gợn thấp');
    },

    // 27. Mạch Xén đỉnh (Clipper) & Mạch Kẹp áp (Clamper) (Bài 3)
    diodeClipperClamper(p = {}) {
      return wrap(600, 190, `
        <!-- Left: Biased Shunt Clipper -->
        <rect x="12" y="12" width="280" height="166" rx="10" fill="rgba(14,165,233,0.07)" stroke="${S.cyan}" stroke-width="1.6"/>
        <text x="152" y="31" text-anchor="middle" fill="${S.cyan}" font-size="11.5" font-weight="700">MẠCH XÉN ĐỈNH (CLIPPER)</text>
        <line x1="36" y1="70" x2="66" y2="70" stroke="${S.wire}" stroke-width="2"/>
        <rect x="66" y="61" width="44" height="18" rx="2" fill="${S.fill}" stroke="${S.cyan}" stroke-width="2"/>
        <text x="88" y="54" text-anchor="middle" fill="${S.text}" font-size="10.5" font-weight="700">R</text>
        <line x1="110" y1="70" x2="196" y2="70" stroke="${S.wire}" stroke-width="2"/>
        <line x1="146" y1="70" x2="146" y2="92" stroke="${S.wire}" stroke-width="2"/>
        <polygon points="136,92 156,92 146,108" fill="${S.gold}"/>
        <line x1="136" y1="108" x2="156" y2="108" stroke="${S.gold}" stroke-width="2.4"/>
        <line x1="146" y1="108" x2="146" y2="120" stroke="${S.wire}" stroke-width="2"/>
        <line x1="134" y1="120" x2="158" y2="120" stroke="${S.rose}" stroke-width="2.4"/>
        <line x1="140" y1="127" x2="152" y2="127" stroke="${S.rose}" stroke-width="2.4"/>
        <text x="166" y="126" fill="${S.rose}" font-size="10.5" font-weight="700">V_bias</text>
        <line x1="146" y1="127" x2="146" y2="142" stroke="${S.wire}" stroke-width="2"/>
        <line x1="36" y1="142" x2="196" y2="142" stroke="${S.wire}" stroke-width="1.8"/>
        <!-- Clipped mini wave -->
        <path d="M210,112 L218,86 L242,86 L250,112 Q264,144 278,112" fill="none" stroke="${S.green}" stroke-width="2.4"/>
        <line x1="208" y1="112" x2="282" y2="112" stroke="${S.muted}" stroke-width="1"/>
        <text x="152" y="164" text-anchor="middle" fill="${S.green}" font-size="10.5" font-weight="700">Cắt đỉnh dương tại V_max = V_bias + 0.7 V</text>

        <!-- Right: Positive Clamper -->
        <rect x="308" y="12" width="280" height="166" rx="10" fill="rgba(167,139,250,0.08)" stroke="${S.purple}" stroke-width="1.6"/>
        <text x="448" y="31" text-anchor="middle" fill="${S.purple}" font-size="11.5" font-weight="700">MẠCH KẸP ÁP (CLAMPER)</text>
        <line x1="330" y1="70" x2="366" y2="70" stroke="${S.wire}" stroke-width="2"/>
        <line x1="366" y1="56" x2="366" y2="84" stroke="${S.gold}" stroke-width="2.6"/>
        <line x1="376" y1="56" x2="376" y2="84" stroke="${S.gold}" stroke-width="2.6"/>
        <text x="371" y="50" text-anchor="middle" fill="${S.gold}" font-size="10.5" font-weight="700">C</text>
        <line x1="376" y1="70" x2="490" y2="70" stroke="${S.wire}" stroke-width="2"/>
        <!-- Diode pointing up -->
        <line x1="422" y1="70" x2="422" y2="96" stroke="${S.wire}" stroke-width="2"/>
        <polygon points="422,96 412,112 432,112" fill="${S.cyan}"/>
        <line x1="412" y1="96" x2="432" y2="96" stroke="${S.cyan}" stroke-width="2.4"/>
        <line x1="422" y1="112" x2="422" y2="142" stroke="${S.wire}" stroke-width="2"/>
        <!-- R load -->
        <line x1="468" y1="70" x2="468" y2="88" stroke="${S.wire}" stroke-width="2"/>
        <rect x="460" y="88" width="16" height="36" rx="2" fill="${S.fill}" stroke="${S.purple}" stroke-width="1.8"/>
        <line x1="468" y1="124" x2="468" y2="142" stroke="${S.wire}" stroke-width="2"/>
        <line x1="330" y1="142" x2="490" y2="142" stroke="${S.wire}" stroke-width="1.8"/>
        <!-- Shifted mini wave -->
        <line x1="504" y1="126" x2="576" y2="126" stroke="${S.muted}" stroke-width="1"/>
        <path d="M506,124 Q524,62 542,124 Q560,62 576,124" fill="none" stroke="${S.purple}" stroke-width="2.4"/>
        <text x="448" y="164" text-anchor="middle" fill="${S.text}" font-size="9.6" font-weight="700">Dịch sóng lên trên mức 0 V (giữ nguyên V_pp)</text>
      `, p.caption || 'Ứng dụng Diode trong mạch Xén đỉnh (bảo vệ quá áp ngõ vào) và mạch Kẹp áp (dịch mức DC)');
    },

    // 28. BJT Phân cực Ổn định Emitter (Emitter-Stabilized Bias có R_E) (Bài 4)
    bjtEmitterBias(p = {}) {
      const vcc = p.vcc || '+V_CC', rb = p.rb || 'R_B', rc = p.rc || 'R_C', re = p.re || 'R_E';
      return wrap(440, 235, `
        <line x1="120" y1="26" x2="290" y2="26" stroke="${S.gold}" stroke-width="2.4"/>
        <text x="205" y="18" text-anchor="middle" fill="${S.gold}" font-size="13" font-weight="700">${vcc}</text>
        <!-- RB -->
        <line x1="144" y1="26" x2="144" y2="54" stroke="${S.wire}" stroke-width="2"/>
        <rect x="134" y="54" width="20" height="44" rx="2" fill="${S.fill}" stroke="${S.cyan}" stroke-width="2"/>
        <text x="122" y="80" text-anchor="end" fill="${S.cyan}" font-size="12" font-weight="700">${rb}</text>
        <line x1="144" y1="98" x2="144" y2="132" stroke="${S.wire}" stroke-width="2"/>
        <line x1="144" y1="132" x2="246" y2="132" stroke="${S.wire}" stroke-width="2"/>
        <text x="192" y="124" text-anchor="middle" fill="${S.green}" font-size="11" font-weight="700">I_B →</text>
        <!-- RC -->
        <line x1="268" y1="26" x2="268" y2="48" stroke="${S.wire}" stroke-width="2"/>
        <rect x="258" y="48" width="20" height="44" rx="2" fill="${S.fill}" stroke="${S.cyan}" stroke-width="2"/>
        <text x="288" y="74" fill="${S.cyan}" font-size="12" font-weight="700">${rc}</text>
        <line x1="268" y1="92" x2="268" y2="114" stroke="${S.wire}" stroke-width="2"/>
        <text x="284" y="108" fill="${S.gold}" font-size="11" font-weight="700">I_C ↓</text>
        <!-- NPN BJT -->
        <circle cx="258" cy="132" r="22" fill="${S.fill2}" stroke="${S.cyan}" stroke-width="2"/>
        <line x1="246" y1="118" x2="246" y2="146" stroke="#fff" stroke-width="2.8"/>
        <line x1="246" y1="124" x2="268" y2="114" stroke="${S.wire}" stroke-width="2"/>
        <line x1="246" y1="140" x2="268" y2="150" stroke="${S.wire}" stroke-width="2" marker-end="url(#d-arr-c)"/>
        <!-- RE -->
        <line x1="268" y1="150" x2="268" y2="164" stroke="${S.wire}" stroke-width="2"/>
        <rect x="258" y="164" width="20" height="40" rx="2" fill="${S.fill}" stroke="${S.green}" stroke-width="2.2"/>
        <text x="288" y="188" fill="${S.green}" font-size="12" font-weight="700">${re} (Hồi tiếp âm)</text>
        <line x1="268" y1="204" x2="268" y2="218" stroke="${S.wire}" stroke-width="2"/>
        <line x1="254" y1="218" x2="282" y2="218" stroke="${S.wire}" stroke-width="2.4"/>
        <line x1="260" y1="224" x2="276" y2="224" stroke="${S.wire}" stroke-width="1.8"/>
        <text x="86" y="182" text-anchor="middle" fill="${S.text}" font-size="10.5">I_E tăng → V_E = I_E·R_E tăng</text>
        <text x="86" y="198" text-anchor="middle" fill="${S.green}" font-size="10.5" font-weight="700">→ V_BE giảm → kéo I_B giảm lại!</text>
      `, p.caption || 'Mạch phân cực Ổn định Emitter (có R_E tạo hồi tiếp âm DC chống trôi điểm tĩnh Q)');
    },

    // 29. BJT Phân cực Hồi tiếp Collector (Collector-Feedback Bias) (Bài 4)
    bjtCollectorFeedback(p = {}) {
      return wrap(440, 235, `
        <line x1="210" y1="24" x2="310" y2="24" stroke="${S.gold}" stroke-width="2.4"/>
        <text x="260" y="16" text-anchor="middle" fill="${S.gold}" font-size="13" font-weight="700">+V_CC</text>
        <!-- RC -->
        <line x1="260" y1="24" x2="260" y2="42" stroke="${S.wire}" stroke-width="2"/>
        <rect x="250" y="42" width="20" height="42" rx="2" fill="${S.fill}" stroke="${S.cyan}" stroke-width="2"/>
        <text x="282" y="66" fill="${S.cyan}" font-size="12" font-weight="700">R_C</text>
        <line x1="260" y1="84" x2="260" y2="112" stroke="${S.wire}" stroke-width="2"/>
        <!-- Feedback node C -->
        <circle cx="260" cy="96" r="4" fill="${S.rose}"/>
        <text x="282" y="100" fill="${S.rose}" font-size="11.5" font-weight="700">V_C (Hồi tiếp)</text>
        <!-- RB feedback path -->
        <line x1="260" y1="96" x2="140" y2="96" stroke="${S.rose}" stroke-width="2"/>
        <line x1="140" y1="96" x2="140" y2="108" stroke="${S.rose}" stroke-width="2"/>
        <rect x="130" y="108" width="20" height="42" rx="2" fill="${S.fill}" stroke="${S.rose}" stroke-width="2"/>
        <text x="118" y="133" text-anchor="end" fill="${S.rose}" font-size="12" font-weight="700">R_B</text>
        <line x1="140" y1="150" x2="140" y2="162" stroke="${S.rose}" stroke-width="2"/>
        <line x1="140" y1="162" x2="238" y2="162" stroke="${S.rose}" stroke-width="2" marker-end="url(#d-arr-r)"/>
        <text x="190" y="155" text-anchor="middle" fill="${S.green}" font-size="10.8" font-weight="700">I_B</text>
        <!-- NPN BJT -->
        <circle cx="250" cy="148" r="22" fill="${S.fill2}" stroke="${S.cyan}" stroke-width="2"/>
        <line x1="238" y1="134" x2="238" y2="162" stroke="#fff" stroke-width="2.8"/>
        <line x1="238" y1="140" x2="260" y2="128" stroke="${S.wire}" stroke-width="2"/>
        <line x1="260" y1="112" x2="260" y2="128" stroke="${S.wire}" stroke-width="2"/>
        <line x1="238" y1="156" x2="260" y2="168" stroke="${S.wire}" stroke-width="2" marker-end="url(#d-arr-c)"/>
        <!-- RE to GND -->
        <line x1="260" y1="168" x2="260" y2="180" stroke="${S.wire}" stroke-width="2"/>
        <rect x="250" y="180" width="20" height="30" rx="2" fill="${S.fill}" stroke="${S.green}" stroke-width="1.8"/>
        <text x="282" y="199" fill="${S.green}" font-size="11.5" font-weight="700">R_E (tùy chọn)</text>
        <line x1="260" y1="210" x2="260" y2="220" stroke="${S.wire}" stroke-width="2"/>
        <line x1="246" y1="220" x2="274" y2="220" stroke="${S.wire}" stroke-width="2.4"/>
        <text x="82" y="190" text-anchor="middle" fill="${S.text}" font-size="10.5">I_C tăng → V_C giảm</text>
        <text x="82" y="206" text-anchor="middle" fill="${S.rose}" font-size="10.5" font-weight="700">→ I_B tự giảm bù lại!</text>
      `, p.caption || 'Mạch phân cực Hồi tiếp Collector (tự ổn định điểm Q nhờ hồi tiếp âm điện áp từ cực C về cực B)');
    },

    // 30. Đường tải DC & 3 vùng làm việc BJT (Ngắt - Khuếch đại - Bão hòa) (Bài 4)
    bjtLoadLineRegions(p = {}) {
      return wrap(580, 200, `
        <line x1="62" y1="164" x2="360" y2="164" stroke="${S.muted}" stroke-width="1.6" marker-end="url(#d-arr-c)"/>
        <line x1="62" y1="164" x2="62" y2="22" stroke="${S.muted}" stroke-width="1.6" marker-end="url(#d-arr-c)"/>
        <text x="366" y="168" fill="${S.muted}" font-size="11.5" font-weight="700">V_CE</text>
        <text x="54" y="24" text-anchor="end" fill="${S.muted}" font-size="11.5" font-weight="700">I_C</text>
        <!-- Saturation shading -->
        <rect x="62" y="34" width="26" height="130" fill="rgba(52,211,153,0.16)"/>
        <!-- Cutoff shading -->
        <rect x="62" y="148" width="276" height="16" fill="rgba(251,113,133,0.16)"/>
        <!-- Characteristic curves -->
        <path d="M62,164 Q76,120 90,118 L332,114" fill="none" stroke="${S.cyan}" stroke-width="1.6"/>
        <path d="M62,164 Q76,88 90,85 L332,80" fill="none" stroke="${S.cyan}" stroke-width="1.6"/>
        <path d="M62,164 Q76,56 90,52 L332,48" fill="none" stroke="${S.cyan}" stroke-width="1.6"/>
        <!-- DC Load Line -->
        <line x1="62" y1="42" x2="322" y2="164" stroke="${S.gold}" stroke-width="2.6"/>
        <!-- Q-point -->
        <circle cx="192" cy="103" r="6" fill="${S.rose}" stroke="#fff" stroke-width="1.6"/>
        <text x="206" y="99" fill="${S.rose}" font-size="11.5" font-weight="800">Điểm Q (Khuếch đại)</text>
        <text x="54" y="46" text-anchor="end" fill="${S.green}" font-size="10.5" font-weight="700">I_C(sat)</text>
        <text x="322" y="180" text-anchor="middle" fill="${S.gold}" font-size="11" font-weight="700">V_CC (Ngắt)</text>
        <text x="92" y="42" fill="${S.green}" font-size="10.5" font-weight="700">Vùng Bão hòa</text>
        <text x="150" y="159" text-anchor="middle" fill="${S.rose}" font-size="10" font-weight="700">Vùng Ngắt (I_B = 0)</text>

        <!-- Right summary box -->
        <rect x="388" y="20" width="180" height="162" rx="10" fill="rgba(14,165,233,0.08)" stroke="${S.cyan}" stroke-width="1.6"/>
        <text x="478" y="42" text-anchor="middle" fill="${S.cyan}" font-size="11.5" font-weight="700">CHỌN ĐIỂM LÀM VIỆC</text>
        <text x="400" y="68" fill="${S.green}" font-size="10.8" font-weight="700">1. Công tắc ĐÓNG (Bão hòa):</text>
        <text x="400" y="84" fill="${S.text}" font-size="10">I_B ≥ I_C(sat)/β • V_CE ≈ 0.2 V</text>
        <text x="400" y="110" fill="${S.rose}" font-size="10.8" font-weight="700">2. Khuếch đại (Tích cực):</text>
        <text x="400" y="126" fill="${S.text}" font-size="10">Đặt Q ở giữa: V_CEQ ≈ V_CC/2</text>
        <text x="400" y="152" fill="${S.gold}" font-size="10.8" font-weight="700">3. Công tắc MỞ (Ngắt):</text>
        <text x="400" y="168" fill="${S.text}" font-size="10">I_B = 0 → I_C = 0, V_CE = V_CC</text>
      `, p.caption || 'Đường tải DC và 3 vùng làm việc của BJT (Đóng cắt dùng Ngắt/Bão hòa; Khuếch đại đặt Q ở giữa đường tải)');
    },

    // 31. So sánh 3 họ FET & Đặc tuyến truyền đạt ID - VGS (Bài 5)
    fetFamiliesCurves(p = {}) {
      return wrap(600, 195, `
        <!-- Panel 1: JFET -->
        <rect x="10" y="14" width="186" height="166" rx="10" fill="rgba(14,165,233,0.07)" stroke="${S.cyan}" stroke-width="1.6"/>
        <text x="103" y="34" text-anchor="middle" fill="${S.cyan}" font-size="11.5" font-weight="700">JFET Kênh N</text>
        <line x1="28" y1="138" x2="176" y2="138" stroke="${S.muted}" stroke-width="1.4"/>
        <line x1="154" y1="146" x2="154" y2="48" stroke="${S.muted}" stroke-width="1.4"/>
        <path d="M46,138 Q112,135 154,60" fill="none" stroke="${S.cyan}" stroke-width="2.6"/>
        <text x="46" y="154" text-anchor="middle" fill="${S.rose}" font-size="10.5" font-weight="700">V_P (&lt;0)</text>
        <text x="160" y="64" fill="${S.gold}" font-size="10" font-weight="700">I_DSS</text>
        <text x="103" y="170" text-anchor="middle" fill="${S.text}" font-size="10">Chỉ chạy chế độ nghèo (V_GS ≤ 0)</text>

        <!-- Panel 2: D-MOSFET -->
        <rect x="207" y="14" width="186" height="166" rx="10" fill="rgba(251,191,36,0.06)" stroke="${S.gold}" stroke-width="1.6"/>
        <text x="300" y="34" text-anchor="middle" fill="${S.gold}" font-size="11.5" font-weight="700">D-MOSFET (Nghèo/Giàu)</text>
        <line x1="222" y1="138" x2="378" y2="138" stroke="${S.muted}" stroke-width="1.4"/>
        <line x1="306" y1="146" x2="306" y2="48" stroke="${S.muted}" stroke-width="1.4"/>
        <path d="M238,138 Q286,134 306,96 Q326,64 344,50" fill="none" stroke="${S.gold}" stroke-width="2.6"/>
        <text x="238" y="154" text-anchor="middle" fill="${S.rose}" font-size="10.5" font-weight="700">V_P</text>
        <text x="316" y="100" fill="${S.cyan}" font-size="10" font-weight="700">I_DSS</text>
        <text x="300" y="170" text-anchor="middle" fill="${S.text}" font-size="10">Chạy cả V_GS &lt; 0 lẫn V_GS &gt; 0</text>

        <!-- Panel 3: E-MOSFET -->
        <rect x="404" y="14" width="186" height="166" rx="10" fill="rgba(52,211,153,0.07)" stroke="${S.green}" stroke-width="1.6"/>
        <text x="497" y="34" text-anchor="middle" fill="${S.green}" font-size="11.5" font-weight="700">E-MOSFET Kênh Giàu</text>
        <line x1="422" y1="138" x2="574" y2="138" stroke="${S.muted}" stroke-width="1.4"/>
        <line x1="442" y1="146" x2="442" y2="48" stroke="${S.muted}" stroke-width="1.4"/>
        <path d="M474,138 Q514,132 548,54" fill="none" stroke="${S.green}" stroke-width="2.6"/>
        <text x="474" y="154" text-anchor="middle" fill="${S.green}" font-size="10.5" font-weight="700">V_GS(th)</text>
        <text x="536" y="154" fill="${S.muted}" font-size="10">+V_GS</text>
        <text x="497" y="170" text-anchor="middle" fill="${S.text}" font-size="10">Thường NGẮT • Dẫn khi V_GS &gt; V_th</text>
      `, p.caption || 'So sánh đường đặc tuyến truyền đạt I_D theo V_GS của 3 họ FET (JFET, D-MOSFET và E-MOSFET)');
    },

    // 32. Tự phân cực JFET (Self-Bias có R_S) + Giao điểm đồ thị Q (Bài 5)
    jfetSelfBias(p = {}) {
      return wrap(580, 215, `
        <!-- Left: Self-bias circuit -->
        <rect x="12" y="12" width="268" height="190" rx="10" fill="rgba(14,165,233,0.07)" stroke="${S.cyan}" stroke-width="1.6"/>
        <text x="146" y="32" text-anchor="middle" fill="${S.cyan}" font-size="11.5" font-weight="700">TỰ PHÂN CỰC JFET (SELF-BIAS)</text>
        <text x="178" y="50" text-anchor="middle" fill="${S.gold}" font-size="11.5" font-weight="700">+V_DD</text>
        <line x1="178" y1="54" x2="178" y2="66" stroke="${S.wire}" stroke-width="2"/>
        <rect x="168" y="66" width="20" height="34" rx="2" fill="${S.fill}" stroke="${S.cyan}" stroke-width="2"/>
        <text x="198" y="88" fill="${S.cyan}" font-size="11.5" font-weight="700">R_D</text>
        <line x1="178" y1="100" x2="178" y2="112" stroke="${S.wire}" stroke-width="2"/>
        <!-- JFET symbol -->
        <circle cx="170" cy="126" r="18" fill="${S.fill2}" stroke="${S.cyan}" stroke-width="2"/>
        <line x1="164" y1="114" x2="164" y2="138" stroke="#fff" stroke-width="2.6"/>
        <line x1="120" y1="126" x2="162" y2="126" stroke="${S.wire}" stroke-width="2" marker-end="url(#d-arr-c)"/>
        <line x1="164" y1="118" x2="178" y2="112" stroke="${S.wire}" stroke-width="2"/>
        <line x1="164" y1="134" x2="178" y2="140" stroke="${S.wire}" stroke-width="2"/>
        <!-- RG to GND -->
        <line x1="120" y1="126" x2="120" y2="144" stroke="${S.wire}" stroke-width="2"/>
        <rect x="110" y="144" width="20" height="32" rx="2" fill="${S.fill}" stroke="${S.gold}" stroke-width="1.8"/>
        <text x="102" y="164" text-anchor="end" fill="${S.gold}" font-size="11" font-weight="700">R_G (1 MΩ)</text>
        <line x1="120" y1="176" x2="120" y2="190" stroke="${S.wire}" stroke-width="2"/>
        <!-- RS to GND -->
        <line x1="178" y1="140" x2="178" y2="148" stroke="${S.wire}" stroke-width="2"/>
        <rect x="168" y="148" width="20" height="32" rx="2" fill="${S.fill}" stroke="${S.green}" stroke-width="2.2"/>
        <text x="198" y="168" fill="${S.green}" font-size="11.5" font-weight="700">R_S</text>
        <line x1="178" y1="180" x2="178" y2="190" stroke="${S.wire}" stroke-width="2"/>
        <line x1="106" y1="190" x2="194" y2="190" stroke="${S.wire}" stroke-width="2.2"/>
        <text x="64" y="114" text-anchor="middle" fill="${S.muted}" font-size="10">I_G = 0 → V_G = 0 V</text>

        <!-- Right: Graphical Q-point -->
        <rect x="294" y="12" width="274" height="190" rx="10" fill="rgba(52,211,153,0.06)" stroke="${S.green}" stroke-width="1.6"/>
        <text x="431" y="32" text-anchor="middle" fill="${S.green}" font-size="11.5" font-weight="700">XÁC ĐỊNH ĐIỂM Q ĐỒ THỊ</text>
        <line x1="316" y1="154" x2="546" y2="154" stroke="${S.muted}" stroke-width="1.5"/>
        <line x1="514" y1="164" x2="514" y2="48" stroke="${S.muted}" stroke-width="1.5"/>
        <path d="M338,154 Q444,148 514,62" fill="none" stroke="${S.cyan}" stroke-width="2.6"/>
        <!-- Load line VGS = -ID*RS -->
        <line x1="514" y1="154" x2="394" y2="62" stroke="${S.gold}" stroke-width="2.4"/>
        <circle cx="458" cy="111" r="5.5" fill="${S.rose}" stroke="#fff" stroke-width="1.5"/>
        <rect x="312" y="102" width="96" height="17" rx="4" fill="#06142e" opacity="0.92"/>
        <text x="360" y="114" text-anchor="middle" fill="${S.rose}" font-size="10.2" font-weight="800">Q (V_GSQ, I_DQ)</text>
        <line x1="408" y1="111" x2="450" y2="111" stroke="${S.rose}" stroke-width="1.2" stroke-dasharray="2,2"/>
        <text x="312" y="56" fill="${S.gold}" font-size="10.2" font-weight="700">V_GS = −I_D·R_S</text>
        <text x="338" y="170" text-anchor="middle" fill="${S.rose}" font-size="10.5" font-weight="700">V_P</text>
        <text x="530" y="68" fill="${S.cyan}" font-size="10.5" font-weight="700">I_DSS</text>
        <text x="431" y="190" text-anchor="middle" fill="${S.text}" font-size="10.3">Giao điểm đường thẳng tải và parabol Shockley</text>
      `, p.caption || 'Mạch tự phân cực JFET (chỉ cần 1 nguồn V_DD) và cách xác định điểm làm việc Q');
    },

    // 33. Phân cực Cầu phân áp E-MOSFET & Mạch lái tải công suất MOSFET (Bài 5)
    mosfetDividerBias(p = {}) {
      return wrap(600, 220, `
        <!-- Left: Voltage Divider Bias E-MOSFET -->
        <rect x="12" y="12" width="280" height="196" rx="10" fill="rgba(14,165,233,0.07)" stroke="${S.cyan}" stroke-width="1.6"/>
        <text x="152" y="31" text-anchor="middle" fill="${S.cyan}" font-size="11.5" font-weight="700">PHÂN CỰC CẦU PHÂN ÁP E-MOSFET</text>
        <line x1="82" y1="48" x2="210" y2="48" stroke="${S.gold}" stroke-width="2.2"/>
        <text x="146" y="43" text-anchor="middle" fill="${S.gold}" font-size="11" font-weight="700">+V_DD</text>
        <!-- R1, R2 -->
        <line x1="94" y1="48" x2="94" y2="62" stroke="${S.wire}" stroke-width="1.8"/>
        <rect x="85" y="62" width="18" height="36" rx="2" fill="${S.fill}" stroke="${S.cyan}" stroke-width="1.8"/>
        <text x="78" y="84" text-anchor="end" fill="${S.text}" font-size="11" font-weight="700">R_1</text>
        <line x1="94" y1="98" x2="94" y2="140" stroke="${S.wire}" stroke-width="1.8"/>
        <rect x="85" y="140" width="18" height="36" rx="2" fill="${S.fill}" stroke="${S.cyan}" stroke-width="1.8"/>
        <text x="78" y="162" text-anchor="end" fill="${S.text}" font-size="11" font-weight="700">R_2</text>
        <line x1="94" y1="176" x2="94" y2="192" stroke="${S.wire}" stroke-width="1.8"/>
        <!-- Gate wire -->
        <circle cx="94" cy="118" r="3.5" fill="${S.green}"/>
        <line x1="94" y1="118" x2="172" y2="118" stroke="${S.green}" stroke-width="2"/>
        <text x="132" y="111" text-anchor="middle" fill="${S.green}" font-size="10.5" font-weight="700">I_G=0 • V_G</text>
        <!-- RD + MOSFET + RS -->
        <line x1="196" y1="48" x2="196" y2="60" stroke="${S.wire}" stroke-width="1.8"/>
        <rect x="187" y="60" width="18" height="34" rx="2" fill="${S.fill}" stroke="${S.cyan}" stroke-width="1.8"/>
        <text x="214" y="81" fill="${S.cyan}" font-size="11" font-weight="700">R_D</text>
        <line x1="196" y1="94" x2="196" y2="108" stroke="${S.wire}" stroke-width="1.8"/>
        <circle cx="186" cy="120" r="18" fill="${S.fill2}" stroke="${S.green}" stroke-width="2"/>
        <line x1="174" y1="108" x2="174" y2="132" stroke="#fff" stroke-width="2"/>
        <line x1="180" y1="108" x2="180" y2="114" stroke="#fff" stroke-width="2.2"/>
        <line x1="180" y1="118" x2="180" y2="124" stroke="#fff" stroke-width="2.2"/>
        <line x1="180" y1="128" x2="180" y2="134" stroke="#fff" stroke-width="2.2"/>
        <line x1="180" y1="111" x2="196" y2="111" stroke="${S.wire}" stroke-width="1.8"/>
        <line x1="180" y1="131" x2="196" y2="131" stroke="${S.wire}" stroke-width="1.8"/>
        <line x1="196" y1="131" x2="196" y2="144" stroke="${S.wire}" stroke-width="1.8"/>
        <rect x="187" y="144" width="18" height="32" rx="2" fill="${S.fill}" stroke="${S.gold}" stroke-width="1.8"/>
        <text x="214" y="164" fill="${S.gold}" font-size="11" font-weight="700">R_S</text>
        <line x1="196" y1="176" x2="196" y2="192" stroke="${S.wire}" stroke-width="1.8"/>
        <line x1="82" y1="192" x2="210" y2="192" stroke="${S.wire}" stroke-width="2.2"/>

        <!-- Right: Power MOSFET Switching Application -->
        <rect x="308" y="12" width="280" height="196" rx="10" fill="rgba(52,211,153,0.06)" stroke="${S.green}" stroke-width="1.6"/>
        <text x="448" y="31" text-anchor="middle" fill="${S.green}" font-size="11.5" font-weight="700">ỨNG DỤNG ĐÓNG CẮT PWM CÔNG SUẤT</text>
        <rect x="316" y="114" width="60" height="26" rx="5" fill="${S.fill2}" stroke="${S.cyan}" stroke-width="1.8"/>
        <text x="346" y="131" text-anchor="middle" fill="${S.cyan}" font-size="9.5" font-weight="700">MCU/PWM</text>
        <line x1="376" y1="127" x2="394" y2="127" stroke="${S.wire}" stroke-width="1.8"/>
        <rect x="394" y="119" width="32" height="16" rx="2" fill="${S.fill}" stroke="${S.gold}" stroke-width="1.8"/>
        <text x="410" y="113" text-anchor="middle" fill="${S.gold}" font-size="10" font-weight="700">R_G</text>
        <line x1="426" y1="127" x2="466" y2="127" stroke="${S.wire}" stroke-width="1.8"/>
        <!-- Pull-down R_GS -->
        <line x1="444" y1="127" x2="444" y2="146" stroke="${S.wire}" stroke-width="1.6"/>
        <rect x="436" y="146" width="16" height="30" rx="2" fill="${S.fill}" stroke="${S.rose}" stroke-width="1.6"/>
        <text x="428" y="164" text-anchor="end" fill="${S.rose}" font-size="9.5" font-weight="700">R_GS (10k)</text>
        <line x1="444" y1="176" x2="444" y2="190" stroke="${S.wire}" stroke-width="1.6"/>
        <!-- Load + Flyback -->
        <text x="492" y="50" text-anchor="middle" fill="${S.gold}" font-size="11" font-weight="700">+24V Tải</text>
        <line x1="492" y1="54" x2="492" y2="66" stroke="${S.wire}" stroke-width="2"/>
        <rect x="474" y="66" width="36" height="34" rx="4" fill="${S.fill2}" stroke="${S.cyan}" stroke-width="2"/>
        <text x="492" y="87" text-anchor="middle" fill="${S.text}" font-size="10" font-weight="700">Motor</text>
        <!-- Flyback diode -->
        <line x1="492" y1="60" x2="544" y2="60" stroke="${S.green}" stroke-width="1.6"/>
        <line x1="492" y1="106" x2="544" y2="106" stroke="${S.green}" stroke-width="1.6"/>
        <line x1="544" y1="60" x2="544" y2="106" stroke="${S.green}" stroke-width="1.6"/>
        <polygon points="544,74 536,88 552,88" fill="${S.green}"/>
        <line x1="536" y1="74" x2="552" y2="74" stroke="${S.green}" stroke-width="2"/>
        <text x="564" y="86" fill="${S.green}" font-size="9.5" font-weight="700">D</text>
        <!-- Power MOSFET -->
        <line x1="492" y1="100" x2="492" y2="116" stroke="${S.wire}" stroke-width="2"/>
        <circle cx="482" cy="128" r="18" fill="${S.fill2}" stroke="${S.green}" stroke-width="2"/>
        <line x1="470" y1="116" x2="470" y2="140" stroke="#fff" stroke-width="2"/>
        <line x1="476" y1="116" x2="476" y2="140" stroke="#fff" stroke-width="2.2" stroke-dasharray="4,3"/>
        <line x1="492" y1="140" x2="492" y2="190" stroke="${S.wire}" stroke-width="2"/>
        <line x1="432" y1="190" x2="510" y2="190" stroke="${S.wire}" stroke-width="2.2"/>
        <text x="448" y="203" text-anchor="middle" fill="${S.muted}" font-size="9.5">R_G hạn dòng nạp cổng • R_GS khóa chắc khi MCU reset</text>
      `, p.caption || 'Phân cực cầu phân áp E-MOSFET (khuếch đại) & Sơ đồ chuẩn đóng cắt tải PWM bằng MOSFET công suất');
    },

    // 34. SCR Chỉnh lưu điều khiển pha & Cách ly quang Opto-Triac MOC3041 (Bài 6)
    scrPhaseOptoTriac(p = {}) {
      return wrap(600, 195, `
        <!-- Left: SCR Phase Angle Control -->
        <rect x="12" y="12" width="276" height="170" rx="10" fill="rgba(14,165,233,0.07)" stroke="${S.cyan}" stroke-width="1.6"/>
        <text x="150" y="32" text-anchor="middle" fill="${S.cyan}" font-size="11.5" font-weight="700">ĐIỀU KHIỂN PHA SCR (GÓC KÍCH α)</text>
        <line x1="30" y1="120" x2="270" y2="120" stroke="${S.muted}" stroke-width="1.4"/>
        <path d="M36,120 Q92,32 148,120 Q204,208 260,120" fill="none" stroke="${S.muted}" stroke-width="1.4" stroke-dasharray="4,3"/>
        <!-- Conducted shaded area from alpha to pi -->
        <path d="M84,120 L84,78 Q116,66 148,120 Z" fill="rgba(56,189,248,0.28)" stroke="${S.cyan}" stroke-width="2.4"/>
        <line x1="84" y1="120" x2="84" y2="62" stroke="${S.rose}" stroke-width="1.6" stroke-dasharray="3,2"/>
        <text x="60" y="138" text-anchor="middle" fill="${S.rose}" font-size="11" font-weight="700">α (Trễ)</text>
        <text x="118" y="138" text-anchor="middle" fill="${S.cyan}" font-size="11" font-weight="700">180° − α (Dẫn)</text>
        <text x="150" y="168" text-anchor="middle" fill="${S.gold}" font-size="10.8" font-weight="700">V_dc = (V_m / 2π)·(1 + cos α)</text>

        <!-- Right: Opto-Triac MOC3041 driving Power Triac -->
        <rect x="304" y="12" width="284" height="170" rx="10" fill="rgba(52,211,153,0.06)" stroke="${S.green}" stroke-width="1.6"/>
        <text x="446" y="32" text-anchor="middle" fill="${S.green}" font-size="11.5" font-weight="700">CÁCH LY QUANG OPTO-TRIAC (SSR)</text>
        <rect x="320" y="64" width="54" height="44" rx="6" fill="${S.fill2}" stroke="${S.cyan}" stroke-width="1.8"/>
        <text x="347" y="83" text-anchor="middle" fill="${S.cyan}" font-size="10" font-weight="700">MCU 5V</text>
        <text x="347" y="98" text-anchor="middle" fill="${S.muted}" font-size="9">An toàn</text>
        <line x1="374" y1="86" x2="400" y2="86" stroke="${S.wire}" stroke-width="1.8"/>
        <!-- Opto box -->
        <rect x="400" y="54" width="76" height="66" rx="8" fill="${S.fill}" stroke="${S.gold}" stroke-width="2" stroke-dasharray="4,2"/>
        <text x="438" y="72" text-anchor="middle" fill="${S.gold}" font-size="9.5" font-weight="700">MOC3041</text>
        <text x="438" y="90" text-anchor="middle" fill="${S.green}" font-size="10.5" font-weight="700">LED ⇉ Phot</text>
        <text x="438" y="108" text-anchor="middle" fill="${S.muted}" font-size="8.8">Cách ly 5 kV</text>
        <line x1="476" y1="86" x2="504" y2="86" stroke="${S.rose}" stroke-width="2"/>
        <!-- Power Triac + 220V Load -->
        <rect x="504" y="62" width="70" height="50" rx="6" fill="${S.fill2}" stroke="${S.rose}" stroke-width="2"/>
        <text x="539" y="82" text-anchor="middle" fill="${S.rose}" font-size="10.5" font-weight="700">TRIAC</text>
        <text x="539" y="98" text-anchor="middle" fill="${S.text}" font-size="9.5">Tải 220V AC</text>
        <text x="446" y="148" text-anchor="middle" fill="${S.text}" font-size="10.5">MOC3021: Điều chỉnh pha (Dimmer)</text>
        <text x="446" y="166" text-anchor="middle" fill="${S.green}" font-size="10.5" font-weight="700">MOC3041: Zero-Crossing (Bật/tắt lò nhiệt, ít nhiễu EMI)</text>
      `, p.caption || 'Nguyên lý cắt góc pha SCR và Mạch cách ly quang Opto-Triac đóng cắt tải AC 220 V an toàn');
    },

    // 35. 4 Mạch ứng dụng Op-Amp mở rộng (Đệm áp, Tích phân, Schmitt Trigger, Chỉnh lưu chính xác)
    opampSixCircuits(p = {}) {
      return wrap(600, 210, `
        <!-- 1. Voltage Follower -->
        <rect x="10" y="10" width="138" height="90" rx="8" fill="rgba(14,165,233,0.08)" stroke="${S.cyan}" stroke-width="1.5"/>
        <text x="79" y="27" text-anchor="middle" fill="${S.cyan}" font-size="10.5" font-weight="700">1. Đệm áp (Buffer)</text>
        <polygon points="58,40 58,76 92,58" fill="${S.fill2}" stroke="${S.cyan}" stroke-width="1.8"/>
        <line x1="28" y1="68" x2="58" y2="68" stroke="${S.gold}" stroke-width="1.8"/>
        <line x1="92" y1="58" x2="124" y2="58" stroke="${S.green}" stroke-width="1.8"/>
        <path d="M106,58 L106,36 L48,36 L48,48 L58,48" fill="none" stroke="${S.wire}" stroke-width="1.6"/>
        <text x="79" y="92" text-anchor="middle" fill="${S.text}" font-size="9.8" font-weight="700">V_o = V_i (Z_in = ∞)</text>

        <!-- 2. Integrator -->
        <rect x="158" y="10" width="138" height="90" rx="8" fill="rgba(52,211,153,0.07)" stroke="${S.green}" stroke-width="1.5"/>
        <text x="227" y="27" text-anchor="middle" fill="${S.green}" font-size="10.5" font-weight="700">2. Tích phân (PI)</text>
        <polygon points="212,46 212,78 242,62" fill="${S.fill2}" stroke="${S.green}" stroke-width="1.8"/>
        <rect x="172" y="48" width="24" height="10" fill="${S.fill}" stroke="${S.cyan}" stroke-width="1.5"/>
        <line x1="196" y1="53" x2="212" y2="53" stroke="${S.wire}" stroke-width="1.5"/>
        <line x1="202" y1="53" x2="202" y2="36" stroke="${S.wire}" stroke-width="1.5"/>
        <line x1="202" y1="36" x2="220" y2="36" stroke="${S.wire}" stroke-width="1.5"/>
        <line x1="220" y1="30" x2="220" y2="42" stroke="${S.gold}" stroke-width="2.2"/>
        <line x1="226" y1="30" x2="226" y2="42" stroke="${S.gold}" stroke-width="2.2"/>
        <line x1="226" y1="36" x2="254" y2="36" stroke="${S.wire}" stroke-width="1.5"/>
        <line x1="254" y1="36" x2="254" y2="62" stroke="${S.wire}" stroke-width="1.5"/>
        <line x1="242" y1="62" x2="278" y2="62" stroke="${S.green}" stroke-width="1.8"/>
        <text x="227" y="92" text-anchor="middle" fill="${S.text}" font-size="9.5" font-weight="700">V_o = −(1/RC)∫V_i dt</text>

        <!-- 3. Schmitt Trigger (Positive Feedback!) -->
        <rect x="306" y="10" width="284" height="190" rx="8" fill="rgba(251,191,36,0.06)" stroke="${S.gold}" stroke-width="1.6"/>
        <text x="448" y="29" text-anchor="middle" fill="${S.gold}" font-size="10.8" font-weight="700">3. SCHMITT TRIGGER (HỒI TIẾP DƯƠNG)</text>
        <!-- Hysteresis loop -->
        <line x1="340" y1="112" x2="554" y2="112" stroke="${S.muted}" stroke-width="1.3"/>
        <line x1="447" y1="168" x2="447" y2="46" stroke="${S.muted}" stroke-width="1.3"/>
        <text x="558" y="116" fill="${S.muted}" font-size="10">V_i</text>
        <text x="454" y="54" fill="${S.muted}" font-size="10">V_o</text>
        <path d="M352,66 L486,66 L486,156 L544,156" fill="none" stroke="${S.cyan}" stroke-width="2.6"/>
        <path d="M544,156 L408,156 L408,66 L352,66" fill="none" stroke="${S.rose}" stroke-width="2.6"/>
        <text x="492" y="106" fill="${S.cyan}" font-size="10" font-weight="700">V_T+</text>
        <text x="382" y="106" fill="${S.rose}" font-size="10" font-weight="700">V_T−</text>
        <text x="448" y="188" text-anchor="middle" fill="${S.gold}" font-size="9.5" font-weight="700">Dải trễ ΔV_H = V_T+ − V_T− lọc nhiễu cảm biến!</text>

        <!-- 4. Precision Rectifier -->
        <rect x="10" y="110" width="286" height="90" rx="8" fill="rgba(167,139,250,0.08)" stroke="${S.purple}" stroke-width="1.5"/>
        <text x="153" y="128" text-anchor="middle" fill="${S.purple}" font-size="10.8" font-weight="700">4. Chỉnh lưu Chính xác (Bù 0.7 V Diode)</text>
        <polygon points="70,140 70,174 102,157" fill="${S.fill2}" stroke="${S.purple}" stroke-width="1.8"/>
        <line x1="34" y1="148" x2="70" y2="148" stroke="${S.gold}" stroke-width="1.8"/>
        <text x="24" y="152" fill="${S.gold}" font-size="10" font-weight="700">V_i</text>
        <line x1="102" y1="157" x2="126" y2="157" stroke="${S.wire}" stroke-width="1.8"/>
        <polygon points="126,149 126,165 142,157" fill="${S.green}"/>
        <line x1="142" y1="149" x2="142" y2="165" stroke="${S.green}" stroke-width="2.2"/>
        <line x1="142" y1="157" x2="194" y2="157" stroke="${S.green}" stroke-width="1.8"/>
        <path d="M166,157 L166,182 L56,182 L56,166 L70,166" fill="none" stroke="${S.wire}" stroke-width="1.6"/>
        <text x="242" y="154" text-anchor="middle" fill="${S.green}" font-size="9.5" font-weight="700">V_o = V_i (V_i &gt; 0)</text>
        <text x="242" y="170" text-anchor="middle" fill="${S.muted}" font-size="9">Chỉnh lưu tốt cả mV!</text>
      `, p.caption || 'Các cấu hình ứng dụng thực tế của Op-Amp: Đệm áp, Tích phân, Schmitt Trigger chống nhiễu và Chỉnh lưu chính xác');
    },

    // 36. Hướng dẫn trực quan Bìa Karnaugh 4 biến & Quy tắc gập biên/4 góc (Bài 9)
    kmapGroupingGuide(p = {}) {
      return wrap(580, 195, `
        <rect x="14" y="14" width="268" height="168" rx="10" fill="rgba(14,165,233,0.07)" stroke="${S.cyan}" stroke-width="1.6"/>
        <text x="148" y="34" text-anchor="middle" fill="${S.cyan}" font-size="11.5" font-weight="700">THỨ TỰ MÃ GRAY TRÊN BÌA K 4×4</text>
        <text x="86" y="54" text-anchor="middle" fill="${S.gold}" font-size="10" font-weight="700">CD\\AB</text>
        <text x="128" y="54" text-anchor="middle" fill="${S.gold}" font-size="10.5" font-weight="700">00</text>
        <text x="164" y="54" text-anchor="middle" fill="${S.gold}" font-size="10.5" font-weight="700">01</text>
        <text x="200" y="54" text-anchor="middle" fill="${S.gold}" font-size="10.5" font-weight="700">11</text>
        <text x="236" y="54" text-anchor="middle" fill="${S.gold}" font-size="10.5" font-weight="700">10</text>
        <!-- 4x4 grid -->
        <rect x="110" y="60" width="144" height="104" fill="none" stroke="${S.wire}" stroke-width="1.5"/>
        <line x1="146" y1="60" x2="146" y2="164" stroke="${S.wire}" stroke-width="1"/>
        <line x1="182" y1="60" x2="182" y2="164" stroke="${S.wire}" stroke-width="1"/>
        <line x1="218" y1="60" x2="218" y2="164" stroke="${S.wire}" stroke-width="1"/>
        <line x1="110" y1="86" x2="254" y2="86" stroke="${S.wire}" stroke-width="1"/>
        <line x1="110" y1="112" x2="254" y2="112" stroke="${S.wire}" stroke-width="1"/>
        <line x1="110" y1="138" x2="254" y2="138" stroke="${S.wire}" stroke-width="1"/>
        <!-- Highlight 4 corners -->
        <rect x="112" y="62" width="32" height="22" rx="4" fill="rgba(52,211,153,0.28)" stroke="${S.green}" stroke-width="1.6"/>
        <rect x="220" y="62" width="32" height="22" rx="4" fill="rgba(52,211,153,0.28)" stroke="${S.green}" stroke-width="1.6"/>
        <rect x="112" y="140" width="32" height="22" rx="4" fill="rgba(52,211,153,0.28)" stroke="${S.green}" stroke-width="1.6"/>
        <rect x="220" y="140" width="32" height="22" rx="4" fill="rgba(52,211,153,0.28)" stroke="${S.green}" stroke-width="1.6"/>
        <!-- Row headers -->
        <text x="94" y="77" text-anchor="end" fill="${S.gold}" font-size="10.5" font-weight="700">00</text>
        <text x="94" y="103" text-anchor="end" fill="${S.gold}" font-size="10.5" font-weight="700">01</text>
        <text x="94" y="129" text-anchor="end" fill="${S.gold}" font-size="10.5" font-weight="700">11</text>
        <text x="94" y="155" text-anchor="end" fill="${S.gold}" font-size="10.5" font-weight="700">10</text>
        <!-- Corner minterms -->
        <text x="128" y="77" text-anchor="middle" fill="#fff" font-size="10" font-weight="700">m0</text>
        <text x="236" y="77" text-anchor="middle" fill="#fff" font-size="10" font-weight="700">m8</text>
        <text x="128" y="155" text-anchor="middle" fill="#fff" font-size="10" font-weight="700">m2</text>
        <text x="236" y="155" text-anchor="middle" fill="#fff" font-size="10" font-weight="700">m10</text>

        <!-- Right: Rules -->
        <rect x="296" y="14" width="270" height="168" rx="10" fill="rgba(52,211,153,0.06)" stroke="${S.green}" stroke-width="1.6"/>
        <text x="431" y="34" text-anchor="middle" fill="${S.green}" font-size="11.5" font-weight="700">QUY TẮC KHOANH NHÓM TỐI GIẢN</text>
        <text x="310" y="60" fill="${S.text}" font-size="11">1. Cỡ nhóm phải là lũy thừa 2: <tspan fill="${S.gold}" font-weight="700">1, 2, 4, 8, 16</tspan></text>
        <text x="310" y="84" fill="${S.text}" font-size="11">2. Gộp <tspan fill="${S.cyan}" font-weight="700">2ᵏ ô</tspan> ⇒ khử được đúng <tspan fill="${S.cyan}" font-weight="700">k biến</tspan>:</text>
        <text x="322" y="104" fill="${S.muted}" font-size="10.3">• Nhóm 8 → còn 1 biến | Nhóm 4 → còn 2 biến</text>
        <text x="310" y="128" fill="${S.green}" font-size="11" font-weight="700">3. Gập hình xuyến (Wrap-around):</text>
        <text x="322" y="147" fill="${S.text}" font-size="10.5">4 góc (m0, m2, m8, m10) gộp thành B̄·D̄!</text>
        <text x="310" y="170" fill="${S.rose}" font-size="9.6" font-weight="700">4. Ô Don't Care (X): chỉ khoanh để nhóm to hơn</text>
      `, p.caption || 'Bìa Karnaugh 4 biến theo thứ tự mã Gray (00–01–11–10) và quy tắc khoanh nhóm gập 4 góc');
    },

    // 37. So sánh 3 Sơ đồ Nối đất TT – TN-S – IT (Bài 11)
    earthingSystemsDiagram(p = {}) {
      return wrap(600, 175, `
        <rect x="10" y="14" width="186" height="146" rx="10" fill="rgba(14,165,233,0.08)" stroke="${S.cyan}" stroke-width="1.6"/>
        <text x="103" y="36" text-anchor="middle" fill="${S.cyan}" font-size="12" font-weight="800">HỆ THỐNG TT</text>
        <text x="103" y="56" text-anchor="middle" fill="${S.gold}" font-size="10.5" font-weight="700">Nguồn nối đất + Vỏ nối đất riêng</text>
        <text x="103" y="84" text-anchor="middle" fill="${S.text}" font-size="10.5">• Phổ biến nhất ở lưới hạ áp VN</text>
        <text x="103" y="106" text-anchor="middle" fill="${S.rose}" font-size="10.5" font-weight="700">• BẮT BUỘC dùng RCD (30 mA)</text>
        <text x="103" y="128" text-anchor="middle" fill="${S.muted}" font-size="10">vì dòng chạm vỏ nhỏ, MCB khó nhảy</text>

        <rect x="207" y="14" width="186" height="146" rx="10" fill="rgba(52,211,153,0.07)" stroke="${S.green}" stroke-width="1.6"/>
        <text x="300" y="36" text-anchor="middle" fill="${S.green}" font-size="12" font-weight="800">HỆ THỐNG TN-S</text>
        <text x="300" y="56" text-anchor="middle" fill="${S.gold}" font-size="10.5" font-weight="700">Tách riêng dây N &amp; PE từ nguồn</text>
        <text x="300" y="84" text-anchor="middle" fill="${S.text}" font-size="10.5">• Chạm vỏ → ngắn mạch pha–PE</text>
        <text x="300" y="106" text-anchor="middle" fill="${S.green}" font-size="10.5" font-weight="700">• MCB/Cầu chì cắt cực nhanh!</text>
        <text x="300" y="128" text-anchor="middle" fill="${S.muted}" font-size="10">Chuẩn cho nhà máy, tủ điện CNC</text>

        <rect x="404" y="14" width="186" height="146" rx="10" fill="rgba(251,191,36,0.07)" stroke="${S.gold}" stroke-width="1.6"/>
        <text x="497" y="36" text-anchor="middle" fill="${S.gold}" font-size="12" font-weight="800">HỆ THỐNG IT</text>
        <text x="497" y="56" text-anchor="middle" fill="${S.cyan}" font-size="10.5" font-weight="700">Trung tính cách ly (hoặc qua Z lớn)</text>
        <text x="497" y="84" text-anchor="middle" fill="${S.text}" font-size="10.5">• Sự cố chạm đất 1: KHÔNG cắt nguồn</text>
        <text x="497" y="106" text-anchor="middle" fill="${S.gold}" font-size="10.5" font-weight="700">• Cảnh báo bằng bộ IMD</text>
        <text x="497" y="128" text-anchor="middle" fill="${S.muted}" font-size="10">Bệnh viện (phòng mổ), hầm mỏ</text>
      `, p.caption || 'So sánh 3 sơ đồ nối đất an toàn chuẩn IEC 60364: TT, TN-S và IT');
    },

    // 38. Đặc tính cơ Mô-men - Tốc độ T(n) Động cơ KĐB 3 pha (Bài 12)
    motorTorqueSpeedCurve(p = {}) {
      return wrap(580, 200, `
        <line x1="56" y1="164" x2="400" y2="164" stroke="${S.muted}" stroke-width="1.6" marker-end="url(#d-arr-c)"/>
        <line x1="56" y1="164" x2="56" y2="22" stroke="${S.muted}" stroke-width="1.6" marker-end="url(#d-arr-c)"/>
        <text x="406" y="168" fill="${S.muted}" font-size="11.5" font-weight="700">Tốc độ n</text>
        <text x="48" y="24" text-anchor="end" fill="${S.muted}" font-size="11.5" font-weight="700">T (Nm)</text>
        <!-- Stable operating region -->
        <rect x="304" y="34" width="66" height="130" fill="rgba(52,211,153,0.14)"/>
        <!-- Torque-speed curve -->
        <path d="M56,108 C120,122 230,42 304,42 C336,42 356,96 370,164" fill="none" stroke="${S.cyan}" stroke-width="3"/>
        <!-- Key points -->
        <circle cx="56" cy="108" r="4.5" fill="${S.gold}"/>
        <text x="64" y="102" fill="${S.gold}" font-size="10.5" font-weight="700">T_kđ (s = 1)</text>
        <circle cx="304" cy="42" r="5" fill="${S.rose}"/>
        <text x="304" y="32" text-anchor="middle" fill="${S.rose}" font-size="11" font-weight="700">T_max (Tới hạn, s_m)</text>
        <circle cx="348" cy="112" r="5" fill="${S.green}"/>
        <text x="348" y="130" text-anchor="end" fill="${S.green}" font-size="10.5" font-weight="700">Định mức (T_đm, n_đm)</text>
        <circle cx="370" cy="164" r="4.5" fill="#fff"/>
        <text x="370" y="182" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="700">n_s (s = 0)</text>
        <text x="56" y="182" text-anchor="middle" fill="${S.muted}" font-size="10">0</text>
        <!-- Right info panel -->
        <rect x="418" y="24" width="152" height="154" rx="10" fill="rgba(14,165,233,0.08)" stroke="${S.cyan}" stroke-width="1.5"/>
        <text x="494" y="46" text-anchor="middle" fill="${S.cyan}" font-size="11" font-weight="700">GHI NHỚ KỸ THUẬT</text>
        <text x="428" y="72" fill="${S.green}" font-size="10.2" font-weight="700">• Vùng làm việc ổn định:</text>
        <text x="428" y="88" fill="${S.text}" font-size="10">n_m &lt; n &lt; n_s (s ≈ 2–5%)</text>
        <text x="428" y="114" fill="${S.gold}" font-size="10.2" font-weight="700">• Quan hệ điện áp:</text>
        <text x="428" y="130" fill="${S.text}" font-size="10">T ∝ U² (sụt áp 10% ⇒</text>
        <text x="428" y="144" fill="${S.rose}" font-size="10" font-weight="700">mô-men tụt 19%!)</text>
        <text x="428" y="166" fill="${S.muted}" font-size="9.5">Đứng máy nếu T_tải &gt; T_max</text>
      `, p.caption || 'Đường đặc tính cơ Mô-men – Tốc độ T(n) của động cơ không đồng bộ 3 pha rô-to lồng sóc');
    },

    // 39. Kiến trúc 3 tầng Biến tần VFD (Chỉnh lưu - DC Bus - Nghịch lưu IGBT SPWM) (Bài 14)
    vfdArchitectureDiagram(p = {}) {
      return wrap(600, 178, `
        <text x="26" y="76" fill="${S.gold}" font-size="11" font-weight="700">AC 3~</text>
        <text x="26" y="92" fill="${S.muted}" font-size="9.5">380V/50Hz</text>
        <line x1="68" y1="80" x2="90" y2="80" stroke="${S.gold}" stroke-width="2.4" marker-end="url(#d-arr-g)"/>
        <!-- Stage 1: Rectifier -->
        <rect x="94" y="34" width="120" height="92" rx="10" fill="${S.fill2}" stroke="${S.cyan}" stroke-width="2"/>
        <text x="154" y="56" text-anchor="middle" fill="${S.cyan}" font-size="11" font-weight="800">1. CHỈNH LƯU</text>
        <text x="154" y="76" text-anchor="middle" fill="${S.text}" font-size="10">Cầu 6 Diode 3 pha</text>
        <text x="154" y="94" text-anchor="middle" fill="${S.muted}" font-size="9.5">AC 380V → DC</text>
        <text x="154" y="112" text-anchor="middle" fill="${S.gold}" font-size="10" font-weight="700">≈ 537 V DC</text>
        <line x1="214" y1="80" x2="238" y2="80" stroke="${S.wire}" stroke-width="2.4" marker-end="url(#d-arr-c)"/>
        <!-- Stage 2: DC Bus -->
        <rect x="242" y="34" width="124" height="92" rx="10" fill="${S.fill2}" stroke="${S.gold}" stroke-width="2"/>
        <text x="304" y="56" text-anchor="middle" fill="${S.gold}" font-size="11" font-weight="800">2. DC BUS (LỌC)</text>
        <text x="304" y="76" text-anchor="middle" fill="${S.text}" font-size="10">Tụ lọc + Cuộn kháng</text>
        <text x="304" y="94" text-anchor="middle" fill="${S.rose}" font-size="9.8" font-weight="700">+ Chopper &amp; R_hãm</text>
        <text x="304" y="112" text-anchor="middle" fill="${S.muted}" font-size="9.2">(Tiêu tán năng lượng hãm)</text>
        <line x1="366" y1="80" x2="390" y2="80" stroke="${S.wire}" stroke-width="2.4" marker-end="url(#d-arr-c)"/>
        <!-- Stage 3: Inverter -->
        <rect x="394" y="34" width="128" height="92" rx="10" fill="${S.fill2}" stroke="${S.green}" stroke-width="2"/>
        <text x="458" y="56" text-anchor="middle" fill="${S.green}" font-size="11" font-weight="800">3. NGHỊCH LƯU</text>
        <text x="458" y="76" text-anchor="middle" fill="${S.text}" font-size="10">6 van IGBT (SPWM)</text>
        <text x="458" y="94" text-anchor="middle" fill="${S.green}" font-size="10" font-weight="700">Luật V/f = const</text>
        <text x="458" y="112" text-anchor="middle" fill="${S.muted}" font-size="9.2">Đổi f (0–400 Hz) &amp; U</text>
        <line x1="522" y1="80" x2="544" y2="80" stroke="${S.green}" stroke-width="2.4" marker-end="url(#d-arr-c)"/>
        <!-- Motor -->
        <circle cx="568" cy="80" r="20" fill="${S.fill}" stroke="${S.green}" stroke-width="2.2"/>
        <text x="568" y="84" text-anchor="middle" fill="${S.green}" font-size="11.5" font-weight="800">M 3~</text>
        <text x="300" y="156" text-anchor="middle" fill="${S.cyan}" font-size="10.8" font-weight="700">Cảnh báo an toàn: Luôn chờ 5–10 phút xả tụ DC Bus (&gt;500 V) và đo V_DC ≈ 0 V trước khi bảo trì!</text>
      `, p.caption || 'Cấu trúc 3 tầng chuẩn của Biến tần (VFD): Chỉnh lưu 3 pha → DC Bus có bộ hãm → Nghịch lưu IGBT SPWM');
    },

    // 40. Mạch Kéo lên (Pull-up), Kéo xuống (Pull-down) & Lỗi Chân thả nổi (Bài 8)
    pullUpDownDiagram(p = {}) {
      return wrap(600, 210, `
        <!-- Panel 1: Pull-up (Active LOW) -->
        <rect x="10" y="12" width="186" height="186" rx="10" fill="rgba(14,165,233,0.08)" stroke="${S.cyan}" stroke-width="1.6"/>
        <text x="103" y="31" text-anchor="middle" fill="${S.cyan}" font-size="11" font-weight="800">KÉO LÊN (PULL-UP)</text>
        <text x="72" y="49" text-anchor="middle" fill="${S.gold}" font-size="10.5" font-weight="700">+V_CC (5 V)</text>
        <line x1="72" y1="53" x2="72" y2="64" stroke="${S.wire}" stroke-width="2"/>
        <rect x="63" y="64" width="18" height="32" rx="2" fill="${S.fill}" stroke="${S.cyan}" stroke-width="1.8"/>
        <text x="55" y="84" text-anchor="end" fill="${S.cyan}" font-size="9.8" font-weight="700">R_PU</text>
        <line x1="72" y1="96" x2="72" y2="122" stroke="${S.wire}" stroke-width="2"/>
        <!-- Node to MCU -->
        <circle cx="72" cy="108" r="3.5" fill="${S.green}"/>
        <line x1="72" y1="108" x2="128" y2="108" stroke="${S.green}" stroke-width="2" marker-end="url(#d-arr-c)"/>
        <rect x="130" y="96" width="54" height="24" rx="4" fill="${S.fill2}" stroke="${S.green}" stroke-width="1.6"/>
        <text x="157" y="112" text-anchor="middle" fill="${S.green}" font-size="10" font-weight="700">MCU IN</text>
        <!-- Switch to GND -->
        <circle cx="72" cy="124" r="2.8" fill="${S.gold}"/>
        <line x1="72" y1="124" x2="86" y2="140" stroke="${S.gold}" stroke-width="2.2"/>
        <circle cx="72" cy="144" r="2.8" fill="${S.gold}"/>
        <text x="96" y="138" fill="${S.gold}" font-size="9.5" font-weight="700">SW</text>
        <line x1="72" y1="147" x2="72" y2="158" stroke="${S.wire}" stroke-width="2"/>
        <line x1="60" y1="158" x2="84" y2="158" stroke="${S.wire}" stroke-width="2.2"/>
        <text x="103" y="176" text-anchor="middle" fill="${S.text}" font-size="9.5" font-weight="700">Nhả = 1 (HIGH) • Nhấn = 0</text>
        <text x="103" y="190" text-anchor="middle" fill="${S.cyan}" font-size="9">(Active-LOW • R ≈ 4.7–10 kΩ)</text>

        <!-- Panel 2: Pull-down (Active HIGH) -->
        <rect x="207" y="12" width="186" height="186" rx="10" fill="rgba(52,211,153,0.07)" stroke="${S.green}" stroke-width="1.6"/>
        <text x="300" y="31" text-anchor="middle" fill="${S.green}" font-size="11" font-weight="800">KÉO XUỐNG (PULL-DOWN)</text>
        <text x="268" y="49" text-anchor="middle" fill="${S.gold}" font-size="10.5" font-weight="700">+V_CC (5 V)</text>
        <line x1="268" y1="53" x2="268" y2="66" stroke="${S.wire}" stroke-width="2"/>
        <!-- Switch top -->
        <circle cx="268" cy="68" r="2.8" fill="${S.gold}"/>
        <line x1="268" y1="68" x2="282" y2="84" stroke="${S.gold}" stroke-width="2.2"/>
        <circle cx="268" cy="88" r="2.8" fill="${S.gold}"/>
        <text x="292" y="82" fill="${S.gold}" font-size="9.5" font-weight="700">SW</text>
        <line x1="268" y1="91" x2="268" y2="116" stroke="${S.wire}" stroke-width="2"/>
        <!-- Node to MCU -->
        <circle cx="268" cy="102" r="3.5" fill="${S.green}"/>
        <line x1="268" y1="102" x2="324" y2="102" stroke="${S.green}" stroke-width="2" marker-end="url(#d-arr-c)"/>
        <rect x="326" y="90" width="54" height="24" rx="4" fill="${S.fill2}" stroke="${S.green}" stroke-width="1.6"/>
        <text x="353" y="106" text-anchor="middle" fill="${S.green}" font-size="10" font-weight="700">MCU IN</text>
        <!-- R_PD bottom -->
        <rect x="259" y="116" width="18" height="32" rx="2" fill="${S.fill}" stroke="${S.green}" stroke-width="1.8"/>
        <text x="251" y="136" text-anchor="end" fill="${S.green}" font-size="9.8" font-weight="700">R_PD</text>
        <line x1="268" y1="148" x2="268" y2="158" stroke="${S.wire}" stroke-width="2"/>
        <line x1="256" y1="158" x2="280" y2="158" stroke="${S.wire}" stroke-width="2.2"/>
        <text x="300" y="176" text-anchor="middle" fill="${S.text}" font-size="9.5" font-weight="700">Nhả = 0 (LOW) • Nhấn = 1</text>
        <text x="300" y="190" text-anchor="middle" fill="${S.green}" font-size="9">(Active-HIGH • R ≈ 4.7–10 kΩ)</text>

        <!-- Panel 3: Floating Pin (BAD!) -->
        <rect x="404" y="12" width="186" height="186" rx="10" fill="rgba(251,113,133,0.08)" stroke="${S.rose}" stroke-width="1.6"/>
        <text x="497" y="31" text-anchor="middle" fill="${S.rose}" font-size="11" font-weight="800">CHÂN THẢ NỔI (LỖI!)</text>
        <text x="497" y="54" text-anchor="middle" fill="${S.muted}" font-size="9.5">Không có R_PU / R_PD</text>
        <path d="M422,96 L434,76 L444,114 L456,82 L468,118 L480,74 L492,108 L504,84" fill="none" stroke="${S.rose}" stroke-width="2.2"/>
        <rect x="514" y="84" width="60" height="26" rx="4" fill="${S.fill2}" stroke="${S.rose}" stroke-width="1.6"/>
        <text x="544" y="101" text-anchor="middle" fill="${S.rose}" font-size="9.8" font-weight="700">0/1 loạn!</text>
        <text x="497" y="142" text-anchor="middle" fill="${S.text}" font-size="9.6">Dây hở hoạt động như ăng-ten</text>
        <text x="497" y="158" text-anchor="middle" fill="${S.rose}" font-size="9.6" font-weight="700">hút nhiễu EMI → nhảy 0/1 sai</text>
        <text x="497" y="178" text-anchor="middle" fill="${S.gold}" font-size="9.2">Chú ý: R quá nhỏ → tốn dòng;</text>
        <text x="497" y="191" text-anchor="middle" fill="${S.gold}" font-size="9.2">R quá lớn → chậm (t_r = 2.2RC_L)</text>
      `, p.caption || 'So sánh mạch Kéo lên (Pull-up), Kéo xuống (Pull-down) và hậu quả khi để chân ngõ vào số thả nổi (Floating)');
    },

    // 41. Bộ Dồn kênh MUX 4:1 vs Bộ Chia kênh DEMUX 1:4 (Bài 9)
    muxDemuxDiagram(p = {}) {
      return wrap(600, 215, `
        <!-- Left: MUX 4:1 -->
        <rect x="10" y="12" width="284" height="190" rx="10" fill="rgba(14,165,233,0.07)" stroke="${S.cyan}" stroke-width="1.6"/>
        <text x="152" y="31" text-anchor="middle" fill="${S.cyan}" font-size="11.5" font-weight="800">BỘ DỒN KÊNH MUX 4:1 (Nhiều → 1)</text>
        <!-- Trapezoid MUX -->
        <polygon points="116,48 194,68 194,136 116,156" fill="${S.fill2}" stroke="${S.cyan}" stroke-width="2"/>
        <text x="155" y="98" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="800">MUX</text>
        <text x="155" y="114" text-anchor="middle" fill="${S.cyan}" font-size="10" font-weight="700">4 : 1</text>
        <!-- 4 inputs -->
        <line x1="70" y1="62" x2="116" y2="62" stroke="${S.wire}" stroke-width="1.8"/>
        <text x="64" y="66" text-anchor="end" fill="${S.text}" font-size="9.6" font-weight="700">I_0 (00)</text>
        <line x1="70" y1="88" x2="116" y2="88" stroke="${S.wire}" stroke-width="1.8"/>
        <text x="64" y="92" text-anchor="end" fill="${S.text}" font-size="9.6" font-weight="700">I_1 (01)</text>
        <line x1="70" y1="114" x2="116" y2="114" stroke="${S.wire}" stroke-width="1.8"/>
        <text x="64" y="118" text-anchor="end" fill="${S.text}" font-size="9.6" font-weight="700">I_2 (10)</text>
        <line x1="70" y1="140" x2="116" y2="140" stroke="${S.wire}" stroke-width="1.8"/>
        <text x="64" y="144" text-anchor="end" fill="${S.text}" font-size="9.6" font-weight="700">I_3 (11)</text>
        <!-- 1 output -->
        <line x1="194" y1="102" x2="250" y2="102" stroke="${S.green}" stroke-width="2.4" marker-end="url(#d-arr-c)"/>
        <text x="270" y="106" text-anchor="middle" fill="${S.green}" font-size="12" font-weight="800">Y</text>
        <!-- Select lines -->
        <line x1="140" y1="176" x2="140" y2="150" stroke="${S.gold}" stroke-width="1.8"/>
        <line x1="170" y1="176" x2="170" y2="143" stroke="${S.gold}" stroke-width="1.8"/>
        <text x="145" y="191" text-anchor="middle" fill="${S.gold}" font-size="10.2" font-weight="700">Chân chọn S_1, S_0 (2 bit → 2² kênh)</text>

        <!-- Right: DEMUX 1:4 -->
        <rect x="306" y="12" width="284" height="190" rx="10" fill="rgba(52,211,153,0.06)" stroke="${S.green}" stroke-width="1.6"/>
        <text x="448" y="31" text-anchor="middle" fill="${S.green}" font-size="11.5" font-weight="800">BỘ CHIA KÊNH DEMUX 1:4 (1 → Nhiều)</text>
        <!-- Inverted Trapezoid DEMUX -->
        <polygon points="396,68 478,48 478,156 396,136" fill="${S.fill2}" stroke="${S.green}" stroke-width="2"/>
        <text x="437" y="98" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">DEMUX</text>
        <text x="437" y="114" text-anchor="middle" fill="${S.green}" font-size="10" font-weight="700">1 : 4</text>
        <!-- 1 input -->
        <line x1="340" y1="102" x2="396" y2="102" stroke="${S.cyan}" stroke-width="2.4" marker-end="url(#d-arr-c)"/>
        <text x="325" y="106" text-anchor="middle" fill="${S.cyan}" font-size="11" font-weight="800">D_in</text>
        <!-- 4 outputs -->
        <line x1="478" y1="62" x2="528" y2="62" stroke="${S.wire}" stroke-width="1.8"/>
        <text x="534" y="66" fill="${S.text}" font-size="10.2" font-weight="700">Y_0 (00)</text>
        <line x1="478" y1="88" x2="528" y2="88" stroke="${S.wire}" stroke-width="1.8"/>
        <text x="534" y="92" fill="${S.text}" font-size="10.2" font-weight="700">Y_1 (01)</text>
        <line x1="478" y1="114" x2="528" y2="114" stroke="${S.wire}" stroke-width="1.8"/>
        <text x="534" y="118" fill="${S.text}" font-size="10.2" font-weight="700">Y_2 (10)</text>
        <line x1="478" y1="140" x2="528" y2="140" stroke="${S.wire}" stroke-width="1.8"/>
        <text x="534" y="144" fill="${S.text}" font-size="10.2" font-weight="700">Y_3 (11)</text>
        <!-- Select lines -->
        <line x1="422" y1="176" x2="422" y2="143" stroke="${S.gold}" stroke-width="1.8"/>
        <line x1="452" y1="176" x2="452" y2="150" stroke="${S.gold}" stroke-width="1.8"/>
        <text x="448" y="191" text-anchor="middle" fill="${S.gold}" font-size="10.2" font-weight="700">Chân chọn S_1, S_0 đẩy D_in ra đúng 1 kênh Y_k</text>
      `, p.caption || 'Đối chiếu Bộ Dồn kênh MUX 4:1 (chọn 1 trong 4 ngõ vào) và Bộ Chia kênh DEMUX 1:4 (phân phối 1 ngõ vào ra 1 trong 4 ngõ ra)');
    },

    // 42. Bộ Giải mã Decoder 2->4 vs Bộ Mã hóa Ưu tiên Priority Encoder 4->2 (Bài 9)
    decoderEncoderDiagram(p = {}) {
      return wrap(600, 210, `
        <!-- Left: Decoder 2->4 -->
        <rect x="10" y="12" width="284" height="186" rx="10" fill="rgba(14,165,233,0.07)" stroke="${S.cyan}" stroke-width="1.6"/>
        <text x="152" y="31" text-anchor="middle" fill="${S.cyan}" font-size="11.5" font-weight="800">BỘ GIẢI MÃ DECODER 2 → 4</text>
        <rect x="108" y="48" width="84" height="106" rx="8" fill="${S.fill2}" stroke="${S.cyan}" stroke-width="2"/>
        <text x="150" y="96" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="800">DECODER</text>
        <text x="150" y="112" text-anchor="middle" fill="${S.cyan}" font-size="10" font-weight="700">2 → 4</text>
        <!-- 2 inputs + EN -->
        <line x1="68" y1="74" x2="108" y2="74" stroke="${S.gold}" stroke-width="2"/>
        <text x="64" y="78" text-anchor="end" fill="${S.gold}" font-size="9.2" font-weight="700">A (MSB)</text>
        <line x1="68" y1="106" x2="108" y2="106" stroke="${S.gold}" stroke-width="2"/>
        <text x="64" y="110" text-anchor="end" fill="${S.gold}" font-size="9.2" font-weight="700">B (LSB)</text>
        <line x1="68" y1="138" x2="108" y2="138" stroke="${S.muted}" stroke-width="1.6"/>
        <text x="64" y="142" text-anchor="end" fill="${S.muted}" font-size="9.2" font-weight="700">EN</text>
        <!-- 4 outputs -->
        <line x1="192" y1="62" x2="232" y2="62" stroke="${S.green}" stroke-width="1.8"/>
        <text x="237" y="66" fill="${S.text}" font-size="9.6" font-weight="700">Y_0 = m_0</text>
        <line x1="192" y1="88" x2="232" y2="88" stroke="${S.green}" stroke-width="1.8"/>
        <text x="237" y="92" fill="${S.text}" font-size="9.6" font-weight="700">Y_1 = m_1</text>
        <line x1="192" y1="114" x2="232" y2="114" stroke="${S.green}" stroke-width="1.8"/>
        <text x="237" y="118" fill="${S.text}" font-size="9.6" font-weight="700">Y_2 = m_2</text>
        <line x1="192" y1="140" x2="232" y2="140" stroke="${S.green}" stroke-width="1.8"/>
        <text x="237" y="144" fill="${S.text}" font-size="9.6" font-weight="700">Y_3 = m_3</text>
        <text x="152" y="176" text-anchor="middle" fill="${S.green}" font-size="9.6" font-weight="700">Mỗi mã AB bật đúng 1 ngõ ra (m_0..m_3)</text>
        <text x="152" y="191" text-anchor="middle" fill="${S.muted}" font-size="9">Dùng làm DEMUX khi đưa D_in vào chân EN!</text>

        <!-- Right: Priority Encoder 4->2 -->
        <rect x="306" y="12" width="284" height="186" rx="10" fill="rgba(251,191,36,0.06)" stroke="${S.gold}" stroke-width="1.6"/>
        <text x="448" y="31" text-anchor="middle" fill="${S.gold}" font-size="11" font-weight="800">MÃ HÓA ƯU TIÊN (PRIORITY ENCODER)</text>
        <rect x="406" y="48" width="90" height="106" rx="8" fill="${S.fill2}" stroke="${S.gold}" stroke-width="2"/>
        <text x="451" y="92" text-anchor="middle" fill="#fff" font-size="10.2" font-weight="800">PRIORITY</text>
        <text x="451" y="108" text-anchor="middle" fill="${S.gold}" font-size="10" font-weight="700">ENC 4→2</text>
        <!-- 4 inputs -->
        <line x1="370" y1="62" x2="406" y2="62" stroke="${S.rose}" stroke-width="2"/>
        <text x="366" y="66" text-anchor="end" fill="${S.rose}" font-size="9" font-weight="800">I_3 (Cao)</text>
        <line x1="370" y1="88" x2="406" y2="88" stroke="${S.wire}" stroke-width="1.8"/>
        <text x="366" y="92" text-anchor="end" fill="${S.text}" font-size="9.2" font-weight="700">I_2</text>
        <line x1="370" y1="114" x2="406" y2="114" stroke="${S.wire}" stroke-width="1.8"/>
        <text x="366" y="118" text-anchor="end" fill="${S.text}" font-size="9.2" font-weight="700">I_1</text>
        <line x1="370" y1="140" x2="406" y2="140" stroke="${S.wire}" stroke-width="1.8"/>
        <text x="366" y="144" text-anchor="end" fill="${S.muted}" font-size="9" font-weight="700">I_0 (Thấp)</text>
        <!-- Outputs Y1, Y0, Valid -->
        <line x1="496" y1="74" x2="534" y2="74" stroke="${S.cyan}" stroke-width="2"/>
        <text x="539" y="78" fill="${S.cyan}" font-size="10" font-weight="700">Y_1</text>
        <line x1="496" y1="104" x2="534" y2="104" stroke="${S.cyan}" stroke-width="2"/>
        <text x="539" y="108" fill="${S.cyan}" font-size="10" font-weight="700">Y_0</text>
        <line x1="496" y1="136" x2="534" y2="136" stroke="${S.green}" stroke-width="1.8"/>
        <text x="539" y="140" fill="${S.green}" font-size="9.5" font-weight="700">Valid (V)</text>
        <text x="448" y="176" text-anchor="middle" fill="${S.text}" font-size="9.5" font-weight="700">VD: I_3=1, I_1=1 ⇒ xuất Y_1 Y_0 = 11, V = 1</text>
        <text x="448" y="191" text-anchor="middle" fill="${S.muted}" font-size="9">V = 0 khi cả 4 ngõ vào = 0 (khác với I_0 = 1)</text>
      `, p.caption || 'Bộ Giải mã Decoder 2→4 (tạo đầy đủ các minterm) và Bộ Mã hóa Ưu tiên Priority Encoder 4→2 có cờ Valid');
    },

    // 43. Cấu tạo SR Latch & Giản đồ xung so sánh trực quan D Latch vs D Flip-Flop (Bài 10)
    latchVsFlipFlopDiagram(p = {}) {
      return wrap(600, 232, `
        <!-- Top Left: D-FF symbol with edge triangle -->
        <rect x="10" y="10" width="218" height="106" rx="8" fill="rgba(14,165,233,0.08)" stroke="${S.cyan}" stroke-width="1.5"/>
        <text x="119" y="27" text-anchor="middle" fill="${S.cyan}" font-size="10.5" font-weight="800">KÝ HIỆU D FLIP-FLOP (NHẠY CẠNH ↑)</text>
        <rect x="78" y="38" width="80" height="66" rx="6" fill="${S.fill2}" stroke="${S.cyan}" stroke-width="2"/>
        <!-- PRE / CLR -->
        <text x="118" y="49" text-anchor="middle" fill="${S.rose}" font-size="8.5" font-weight="700">PRE (Set=1)</text>
        <text x="118" y="100" text-anchor="middle" fill="${S.rose}" font-size="8.5" font-weight="700">CLR (Rst=0)</text>
        <!-- D and CLK -->
        <line x1="42" y1="58" x2="78" y2="58" stroke="${S.gold}" stroke-width="2"/>
        <text x="36" y="62" text-anchor="end" fill="${S.gold}" font-size="10.5" font-weight="700">D</text>
        <line x1="42" y1="84" x2="78" y2="84" stroke="${S.green}" stroke-width="2"/>
        <polygon points="78,78 88,84 78,90" fill="none" stroke="${S.green}" stroke-width="1.8"/>
        <text x="36" y="88" text-anchor="end" fill="${S.green}" font-size="10" font-weight="700">CLK</text>
        <!-- Q and Qbar -->
        <line x1="158" y1="58" x2="196" y2="58" stroke="${S.cyan}" stroke-width="2"/>
        <text x="202" y="62" fill="${S.cyan}" font-size="10.5" font-weight="700">Q</text>
        <circle cx="162" cy="84" r="3.5" fill="${S.fill2}" stroke="${S.purple}" stroke-width="1.8"/>
        <line x1="166" y1="84" x2="196" y2="84" stroke="${S.purple}" stroke-width="2"/>
        <text x="202" y="88" fill="${S.purple}" font-size="10.5" font-weight="700">Q̄</text>

        <!-- Top Right: Difference summary -->
        <rect x="238" y="10" width="352" height="106" rx="8" fill="rgba(52,211,153,0.06)" stroke="${S.green}" stroke-width="1.5"/>
        <text x="414" y="28" text-anchor="middle" fill="${S.green}" font-size="10.8" font-weight="800">PHÂN BIỆT CHỐT (LATCH) vs. FLIP-FLOP</text>
        <text x="250" y="50" fill="${S.gold}" font-size="10.2" font-weight="700">• D Latch (Nhạy MỨC):</text>
        <text x="262" y="66" fill="${S.text}" font-size="9.8">Suốt thời gian CLK = 1, Q chạy theo D tức thì (trong suốt)!</text>
        <text x="250" y="88" fill="${S.cyan}" font-size="10.2" font-weight="700">• D Flip-Flop (Nhạy CẠNH ↑ — có tam giác &gt;):</text>
        <text x="262" y="104" fill="${S.text}" font-size="9.8">CHỈ chụp giá trị D tại đúng cạnh lên CLK ↑, giữ nguyên suốt chu kỳ!</text>

        <!-- Bottom: Timing Waveform comparison -->
        <rect x="10" y="124" width="580" height="100" rx="8" fill="rgba(4,14,34,0.85)" stroke="${S.wire}" stroke-width="1.2"/>
        <!-- Vertical rising edge guides -->
        <line x1="140" y1="130" x2="140" y2="218" stroke="${S.green}" stroke-width="1.2" stroke-dasharray="3,3"/>
        <line x1="340" y1="130" x2="340" y2="218" stroke="${S.green}" stroke-width="1.2" stroke-dasharray="3,3"/>
        <!-- CLK row -->
        <text x="20" y="146" fill="${S.green}" font-size="10" font-weight="700">CLK</text>
        <path d="M92,148 L140,148 L140,134 L240,134 L240,148 L340,148 L340,134 L440,134 L440,148 L560,148" fill="none" stroke="${S.green}" stroke-width="2"/>
        <!-- D row -->
        <text x="20" y="169" fill="${S.gold}" font-size="10" font-weight="700">Ngõ vào D</text>
        <path d="M92,171 L120,171 L120,157 L180,157 L180,171 L220,171 L220,157 L290,157 L290,171 L390,171 L390,157 L480,157 L480,171 L560,171" fill="none" stroke="${S.gold}" stroke-width="2"/>
        <!-- Q_Latch row (follows D whenever CLK=1!) -->
        <text x="20" y="192" fill="${S.rose}" font-size="10" font-weight="700">Q (Latch)</text>
        <path d="M92,194 L140,194 L140,180 L180,180 L180,194 L220,194 L220,180 L340,180 L340,194 L390,194 L390,180 L560,180" fill="none" stroke="${S.rose}" stroke-width="2.2"/>
        <!-- Q_FF row (samples ONLY at x=140 (D=1) and x=340 (D=0)!) -->
        <text x="20" y="215" fill="${S.cyan}" font-size="10" font-weight="700">Q (D-FF ↑)</text>
        <path d="M92,217 L140,217 L140,203 L340,203 L340,217 L560,217" fill="none" stroke="${S.cyan}" stroke-width="2.4"/>
      `, p.caption || 'Giản đồ xung trực quan cho thấy D Latch bị nhiễu theo D suốt lúc CLK = 1, còn D Flip-Flop chỉ lấy mẫu đúng cạnh lên ↑');
    },

    // 44. Bộ đếm Chia tần 3-bit & Thanh ghi dịch 4-bit / Johnson Counter (Bài 10)
    countersShiftRegDiagram(p = {}) {
      return wrap(600, 200, `
        <!-- Left: 3-bit Counter / Frequency Divider -->
        <rect x="10" y="12" width="284" height="176" rx="10" fill="rgba(14,165,233,0.07)" stroke="${S.cyan}" stroke-width="1.6"/>
        <text x="152" y="31" text-anchor="middle" fill="${S.cyan}" font-size="11" font-weight="800">BỘ ĐẾM / CHIA TẦN 3 TẦNG (2³ = 8)</text>
        <!-- 3 T-FF blocks -->
        <rect x="38" y="56" width="56" height="58" rx="6" fill="${S.fill2}" stroke="${S.cyan}" stroke-width="1.8"/>
        <text x="66" y="80" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="700">T-FF 0</text>
        <text x="66" y="96" text-anchor="middle" fill="${S.gold}" font-size="9.5">T = 1</text>
        <rect x="124" y="56" width="56" height="58" rx="6" fill="${S.fill2}" stroke="${S.cyan}" stroke-width="1.8"/>
        <text x="152" y="80" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="700">T-FF 1</text>
        <text x="152" y="96" text-anchor="middle" fill="${S.gold}" font-size="9.5">T = 1</text>
        <rect x="210" y="56" width="56" height="58" rx="6" fill="${S.fill2}" stroke="${S.cyan}" stroke-width="1.8"/>
        <text x="238" y="80" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="700">T-FF 2</text>
        <text x="238" y="96" text-anchor="middle" fill="${S.gold}" font-size="9.5">T = 1</text>
        <!-- Chain connections -->
        <line x1="18" y1="84" x2="38" y2="84" stroke="${S.green}" stroke-width="2" marker-end="url(#d-arr-c)"/>
        <line x1="94" y1="84" x2="124" y2="84" stroke="${S.wire}" stroke-width="1.8" marker-end="url(#d-arr-c)"/>
        <line x1="180" y1="84" x2="210" y2="84" stroke="${S.wire}" stroke-width="1.8" marker-end="url(#d-arr-c)"/>
        <text x="66" y="132" text-anchor="middle" fill="${S.green}" font-size="10" font-weight="700">Q_0 (f/2)</text>
        <text x="152" y="132" text-anchor="middle" fill="${S.green}" font-size="10" font-weight="700">Q_1 (f/4)</text>
        <text x="238" y="132" text-anchor="middle" fill="${S.green}" font-size="10" font-weight="700">Q_2 (f/8)</text>
        <text x="152" y="156" text-anchor="middle" fill="${S.text}" font-size="9.5">Ripple: nối tiếp Q → CLK sau (trễ N·t_CQ)</text>
        <text x="152" y="173" text-anchor="middle" fill="${S.gold}" font-size="9.5" font-weight="700">Synchronous: chung 1 CLK, sạch glitch!</text>

        <!-- Right: 4-bit Shift Register + Johnson Feedback -->
        <rect x="306" y="12" width="284" height="176" rx="10" fill="rgba(167,139,250,0.08)" stroke="${S.purple}" stroke-width="1.6"/>
        <text x="448" y="31" text-anchor="middle" fill="${S.purple}" font-size="11" font-weight="800">THANH GHI DỊCH 4-BIT &amp; JOHNSON</text>
        <!-- 4 D-FF blocks -->
        <rect x="334" y="58" width="44" height="46" rx="5" fill="${S.fill2}" stroke="${S.purple}" stroke-width="1.8"/>
        <text x="356" y="85" text-anchor="middle" fill="#fff" font-size="10" font-weight="700">D_0</text>
        <rect x="394" y="58" width="44" height="46" rx="5" fill="${S.fill2}" stroke="${S.purple}" stroke-width="1.8"/>
        <text x="416" y="85" text-anchor="middle" fill="#fff" font-size="10" font-weight="700">D_1</text>
        <rect x="454" y="58" width="44" height="46" rx="5" fill="${S.fill2}" stroke="${S.purple}" stroke-width="1.8"/>
        <text x="476" y="85" text-anchor="middle" fill="#fff" font-size="10" font-weight="700">D_2</text>
        <rect x="514" y="58" width="44" height="46" rx="5" fill="${S.fill2}" stroke="${S.purple}" stroke-width="1.8"/>
        <text x="536" y="85" text-anchor="middle" fill="#fff" font-size="10" font-weight="700">D_3</text>
        <!-- Shift arrows -->
        <line x1="316" y1="80" x2="334" y2="80" stroke="${S.gold}" stroke-width="1.8"/>
        <line x1="378" y1="80" x2="394" y2="80" stroke="${S.wire}" stroke-width="1.8"/>
        <line x1="438" y1="80" x2="454" y2="80" stroke="${S.wire}" stroke-width="1.8"/>
        <line x1="498" y1="80" x2="514" y2="80" stroke="${S.wire}" stroke-width="1.8"/>
        <!-- Shared CLK rail -->
        <line x1="322" y1="120" x2="540" y2="120" stroke="${S.green}" stroke-width="1.6"/>
        <line x1="356" y1="120" x2="356" y2="104" stroke="${S.green}" stroke-width="1.4"/>
        <line x1="416" y1="120" x2="416" y2="104" stroke="${S.green}" stroke-width="1.4"/>
        <line x1="476" y1="120" x2="476" y2="104" stroke="${S.green}" stroke-width="1.4"/>
        <line x1="536" y1="120" x2="536" y2="104" stroke="${S.green}" stroke-width="1.4"/>
        <text x="322" y="134" fill="${S.green}" font-size="9.5" font-weight="700">CLK chung</text>
        <!-- Johnson feedback Q3_bar -> D0 -->
        <path d="M558,92 L572,92 L572,144 L322,144 L322,80" fill="none" stroke="${S.rose}" stroke-width="1.6" stroke-dasharray="4,3"/>
        <text x="448" y="159" text-anchor="middle" fill="${S.rose}" font-size="9.6" font-weight="700">Nối Q̄_3 → D_0: Johnson (2N = 8 trạng thái)</text>
        <text x="448" y="175" text-anchor="middle" fill="${S.text}" font-size="9.4">Nối Q_3 → D_0: Ring Counter (N = 4 trạng thái)</text>
      `, p.caption || 'Mạch tuần tự cơ bản: Bộ đếm / Chia tần 3 tầng và Thanh ghi dịch 4-bit (Ring / Johnson Counter)');
    },

    // 45. Máy trạng thái hữu hạn (FSM): Kiến trúc Moore vs Mealy & Giản đồ trạng thái (Bài 10)
    fsmMooreMealyDiagram(p = {}) {
      return wrap(600, 195, `
        <!-- Left: FSM Block Architecture -->
        <rect x="10" y="12" width="296" height="170" rx="10" fill="rgba(14,165,233,0.07)" stroke="${S.cyan}" stroke-width="1.6"/>
        <text x="158" y="31" text-anchor="middle" fill="${S.cyan}" font-size="11" font-weight="800">KIẾN TRÚC MÁY TRẠNG THÁI (FSM)</text>
        <rect x="26" y="54" width="74" height="44" rx="6" fill="${S.fill2}" stroke="${S.gold}" stroke-width="1.6"/>
        <text x="63" y="73" text-anchor="middle" fill="${S.gold}" font-size="9.2" font-weight="700">Logic</text>
        <text x="63" y="87" text-anchor="middle" fill="${S.text}" font-size="9">Kế tiếp</text>
        <rect x="118" y="54" width="76" height="44" rx="6" fill="${S.fill2}" stroke="${S.cyan}" stroke-width="2"/>
        <text x="156" y="73" text-anchor="middle" fill="${S.cyan}" font-size="9.2" font-weight="700">Thanh ghi</text>
        <text x="156" y="87" text-anchor="middle" fill="#fff" font-size="9">Trạng thái S</text>
        <rect x="212" y="54" width="78" height="44" rx="6" fill="${S.fill2}" stroke="${S.green}" stroke-width="1.6"/>
        <text x="251" y="73" text-anchor="middle" fill="${S.green}" font-size="9.2" font-weight="700">Logic</text>
        <text x="251" y="87" text-anchor="middle" fill="${S.text}" font-size="9">Ngõ ra Y</text>
        <line x1="100" y1="76" x2="118" y2="76" stroke="${S.wire}" stroke-width="1.8"/>
        <line x1="194" y1="76" x2="212" y2="76" stroke="${S.wire}" stroke-width="1.8"/>
        <!-- Feedback S -> Next State -->
        <path d="M202,76 L202,118 L63,118 L63,98" fill="none" stroke="${S.cyan}" stroke-width="1.6"/>
        <!-- Mealy bypass X -> Output -->
        <path d="M40,44 L251,44 L251,54" fill="none" stroke="${S.rose}" stroke-width="1.6" stroke-dasharray="4,2"/>
        <text x="158" y="138" text-anchor="middle" fill="${S.green}" font-size="9.8" font-weight="700">Moore: Y = f(S) — sạch nhiễu, chỉ đổi theo CLK</text>
        <text x="158" y="156" text-anchor="middle" fill="${S.rose}" font-size="9.8" font-weight="700">Mealy (nét đứt): Y = f(S, X) — nhanh, ít trạng thái</text>
        <text x="158" y="172" text-anchor="middle" fill="${S.muted}" font-size="9">VD chuỗi 1011: Mealy 4 trạng thái • Moore 5 trạng thái</text>

        <!-- Right: State Transition Diagram example -->
        <rect x="318" y="12" width="272" height="170" rx="10" fill="rgba(52,211,153,0.06)" stroke="${S.green}" stroke-width="1.6"/>
        <text x="454" y="31" text-anchor="middle" fill="${S.green}" font-size="11" font-weight="800">VÍ DỤ: PHÁT HIỆN CHUỖI "101" (MOORE)</text>
        <circle cx="358" cy="100" r="22" fill="${S.fill2}" stroke="${S.cyan}" stroke-width="1.8"/>
        <text x="358" y="97" text-anchor="middle" fill="#fff" font-size="10" font-weight="700">S_0</text>
        <text x="358" y="110" text-anchor="middle" fill="${S.muted}" font-size="8.8">Y=0</text>
        <circle cx="422" cy="100" r="22" fill="${S.fill2}" stroke="${S.cyan}" stroke-width="1.8"/>
        <text x="422" y="97" text-anchor="middle" fill="#fff" font-size="10" font-weight="700">S_1</text>
        <text x="422" y="110" text-anchor="middle" fill="${S.muted}" font-size="8.8">Y=0</text>
        <circle cx="486" cy="100" r="22" fill="${S.fill2}" stroke="${S.gold}" stroke-width="1.8"/>
        <text x="486" y="97" text-anchor="middle" fill="#fff" font-size="10" font-weight="700">S_2</text>
        <text x="486" y="110" text-anchor="middle" fill="${S.muted}" font-size="8.8">Y=0</text>
        <circle cx="550" cy="100" r="22" fill="rgba(52,211,153,0.22)" stroke="${S.green}" stroke-width="2.2"/>
        <text x="550" y="97" text-anchor="middle" fill="${S.green}" font-size="10" font-weight="800">S_3</text>
        <text x="550" y="110" text-anchor="middle" fill="${S.green}" font-size="8.8" font-weight="700">Y=1!</text>
        <!-- Arrows -->
        <line x1="380" y1="100" x2="398" y2="100" stroke="${S.gold}" stroke-width="1.8" marker-end="url(#d-arr-g)"/>
        <text x="389" y="92" text-anchor="middle" fill="${S.gold}" font-size="9.5" font-weight="700">1</text>
        <line x1="444" y1="100" x2="462" y2="100" stroke="${S.gold}" stroke-width="1.8" marker-end="url(#d-arr-g)"/>
        <text x="453" y="92" text-anchor="middle" fill="${S.gold}" font-size="9.5" font-weight="700">0</text>
        <line x1="508" y1="100" x2="526" y2="100" stroke="${S.green}" stroke-width="2" marker-end="url(#d-arr-c)"/>
        <text x="517" y="92" text-anchor="middle" fill="${S.green}" font-size="9.5" font-weight="700">1</text>
        <text x="454" y="150" text-anchor="middle" fill="${S.text}" font-size="9.6">Chuỗi nhớ: S_0(rỗng) → S_1("1") → S_2("10") → S_3("101")</text>
        <text x="454" y="168" text-anchor="middle" fill="${S.cyan}" font-size="9.4">Cần n = ⌈log₂(4)⌉ = 2 Flip-Flop để mã hóa 4 trạng thái!</text>
      `, p.caption || 'Kiến trúc Máy trạng thái hữu hạn (FSM Moore vs Mealy) và Giản đồ trạng thái phát hiện chuỗi 101');
    }
  };

  window.CircuitSVG = Object.assign(window.CircuitSVG || {}, extra);
})();
