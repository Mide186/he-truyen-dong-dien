// Crisp futuristic technical SVG schematic generators for Knowledge Hub & Exam 251 Bank
window.CircuitSVG = (function () {
  const S = {
    wire: '#7dd3fc',
    accent: '#38bdf8',
    gold: '#fbbf24',
    green: '#34d399',
    rose: '#fb7185',
    bg: '#061226',
    fill: '#0b1e3d',
    text: '#e0f2fe',
    muted: '#94a3b8'
  };

  function fmtSvgText(svgStr) {
    return svgStr.replace(/(<text\b[^>]*>)([\s\S]*?)(<\/text>)/g, (_, open, body, close) => {
      const clean = body.replace(/([A-Za-zα-ωΑ-Ω])_([A-Za-z0-9ΔδΦφ\+\-−]+(?:\([A-Za-z0-9,\-\+]+\))?(?:,[0-9]+)?)/g,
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
          <marker id="arr-cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="${S.accent}"/>
          </marker>
          <marker id="arr-gold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="${S.gold}"/>
          </marker>
        </defs>
        ${safeInner}
      </svg>
      ${caption ? `<div class="svg-caption">${safeCap}</div>` : ''}
    </div>`;
  }

  // Hình 1A: Mạch LDR + OpAmp LM741 + BJT NPN BC547 + Relay K1 + Flyback Diode D1 + LED D2 (Chuẩn Đề 251)
  function examFig1LDR(p = {}) {
    const vcc = p.vcc || '12V';
    const opamp = p.opamp || 'LM741';
    const bjt = p.bjt || 'BC547';
    const diode = p.diode || '1N4001';
    const r5 = p.r5 || '1kΩ';
    return wrap(685, 340, `
      <circle cx="240" cy="24" r="6" fill="none" stroke="${S.gold}" stroke-width="2"/>
      <text x="254" y="29" fill="${S.gold}" font-size="13" font-weight="700">+${vcc}</text>
      <line x1="240" y1="30" x2="240" y2="50" stroke="${S.wire}" stroke-width="2"/>
      <line x1="70" y1="50" x2="472" y2="50" stroke="${S.wire}" stroke-width="2"/>
      <circle cx="240" cy="50" r="3.5" fill="${S.accent}"/>

      <!-- Branch 1: R1 + LDR -->
      <line x1="70" y1="50" x2="70" y2="80" stroke="${S.wire}" stroke-width="2"/>
      <rect x="60" y="80" width="20" height="52" fill="${S.fill}" stroke="${S.accent}" stroke-width="2" rx="2"/>
      <text x="36" y="111" fill="${S.text}" font-size="13" font-weight="600">R1</text>
      <line x1="70" y1="132" x2="70" y2="205" stroke="${S.wire}" stroke-width="2"/>
      <circle cx="70" cy="158" r="3.5" fill="${S.gold}"/>
      <circle cx="70" cy="232" r="24" fill="${S.fill}" stroke="${S.green}" stroke-width="2"/>
      <polyline points="70,208 70,214 62,219 78,225 62,231 78,237 62,243 70,248 70,256" fill="none" stroke="${S.green}" stroke-width="2"/>
      <line x1="34" y1="216" x2="46" y2="225" stroke="${S.gold}" stroke-width="1.8" marker-end="url(#arr-gold)"/>
      <line x1="34" y1="229" x2="46" y2="238" stroke="${S.gold}" stroke-width="1.8" marker-end="url(#arr-gold)"/>
      <text x="100" y="236" fill="${S.green}" font-size="13" font-weight="700">LDR</text>
      <line x1="70" y1="256" x2="70" y2="295" stroke="${S.wire}" stroke-width="2"/>

      <!-- Branch 2: R2 + R3 -->
      <line x1="150" y1="50" x2="150" y2="80" stroke="${S.wire}" stroke-width="2"/>
      <rect x="140" y="80" width="20" height="52" fill="${S.fill}" stroke="${S.accent}" stroke-width="2" rx="2"/>
      <text x="166" y="111" fill="${S.text}" font-size="13" font-weight="600">R2</text>
      <line x1="150" y1="132" x2="150" y2="210" stroke="${S.wire}" stroke-width="2"/>
      <circle cx="150" cy="182" r="3.5" fill="${S.gold}"/>
      <rect x="140" y="210" width="20" height="52" fill="${S.fill}" stroke="${S.accent}" stroke-width="2" rx="2"/>
      <text x="166" y="241" fill="${S.text}" font-size="13" font-weight="600">R3</text>
      <line x1="150" y1="262" x2="150" y2="295" stroke="${S.wire}" stroke-width="2"/>

      <!-- OpAmp U1 -->
      <line x1="70" y1="158" x2="215" y2="158" stroke="${S.wire}" stroke-width="2"/>
      <line x1="150" y1="182" x2="215" y2="182" stroke="${S.wire}" stroke-width="2"/>
      <line x1="240" y1="50" x2="240" y2="148" stroke="${S.wire}" stroke-width="1.8"/>
      <line x1="240" y1="192" x2="240" y2="295" stroke="${S.wire}" stroke-width="1.8"/>
      <polygon points="215,134 215,206 285,170" fill="#0d2b57" stroke="${S.accent}" stroke-width="2.5"/>
      <text x="223" y="163" fill="${S.gold}" font-size="15" font-weight="700">+</text>
      <text x="224" y="187" fill="${S.rose}" font-size="16" font-weight="700">−</text>
      <text x="255" y="214" fill="${S.text}" font-size="12" font-weight="700">U1 (${opamp})</text>

      <!-- R4 & BJT T1 -->
      <line x1="285" y1="170" x2="310" y2="170" stroke="${S.wire}" stroke-width="2"/>
      <rect x="310" y="160" width="48" height="20" fill="${S.fill}" stroke="${S.accent}" stroke-width="2" rx="2"/>
      <text x="326" y="153" fill="${S.text}" font-size="13" font-weight="600">R4</text>
      <line x1="358" y1="170" x2="395" y2="170" stroke="${S.wire}" stroke-width="2"/>

      <circle cx="408" cy="170" r="22" fill="rgba(251,191,36,0.12)" stroke="${S.gold}" stroke-width="2"/>
      <line x1="398" y1="156" x2="398" y2="184" stroke="${S.gold}" stroke-width="3"/>
      <line x1="398" y1="163" x2="416" y2="150" stroke="${S.gold}" stroke-width="2"/>
      <line x1="398" y1="177" x2="416" y2="190" stroke="${S.gold}" stroke-width="2" marker-end="url(#arr-gold)"/>
      <text x="436" y="170" fill="${S.gold}" font-size="13" font-weight="700">T1</text>
      <text x="436" y="185" fill="${S.muted}" font-size="11">${bjt}</text>
      <line x1="416" y1="190" x2="416" y2="295" stroke="${S.wire}" stroke-width="2"/>

      <!-- Relay K1 & Flyback D1 -->
      <line x1="416" y1="150" x2="416" y2="132" stroke="${S.wire}" stroke-width="2"/>
      <line x1="416" y1="50" x2="416" y2="70" stroke="${S.wire}" stroke-width="2"/>
      <line x1="416" y1="70" x2="386" y2="70" stroke="${S.wire}" stroke-width="1.8"/>
      <line x1="416" y1="132" x2="386" y2="132" stroke="${S.wire}" stroke-width="1.8"/>
      <line x1="386" y1="70" x2="386" y2="132" stroke="${S.wire}" stroke-width="1.8"/>
      <polygon points="378,108 394,108 386,93" fill="${S.rose}" stroke="${S.rose}" stroke-width="1.5"/>
      <line x1="378" y1="93" x2="394" y2="93" stroke="${S.rose}" stroke-width="2.5"/>
      <text x="330" y="96" fill="${S.rose}" font-size="12" font-weight="700">D1</text>
      <text x="315" y="110" fill="${S.muted}" font-size="11">${diode}</text>

      <path d="M416,70 C428,74 428,84 416,88 C428,92 428,102 416,106 C428,110 428,120 416,124 L416,132" fill="none" stroke="${S.accent}" stroke-width="2.4"/>
      <line x1="432" y1="72" x2="432" y2="130" stroke="${S.muted}" stroke-width="1.5" stroke-dasharray="3,3"/>
      <text x="438" y="106" fill="${S.accent}" font-size="13" font-weight="700">K1</text>

      <!-- Relay Contact COM / NC / NO -->
      <line x1="472" y1="50" x2="472" y2="30" stroke="${S.wire}" stroke-width="2"/>
      <text x="452" y="24" fill="${S.text}" font-size="11">COM</text>
      <line x1="472" y1="50" x2="504" y2="36" stroke="${S.green}" stroke-width="2.4"/>
      <circle cx="472" cy="50" r="3.5" fill="${S.green}"/>
      <circle cx="510" cy="34" r="3" fill="none" stroke="${S.muted}" stroke-width="1.8"/>
      <text x="518" y="34" fill="${S.muted}" font-size="11">NC</text>
      <circle cx="510" cy="58" r="3" fill="${S.green}"/>
      <text x="516" y="75" fill="${S.green}" font-size="11" font-weight="700">NO</text>

      <!-- Load Branch: LED D2 + R5 -->
      <line x1="510" y1="58" x2="555" y2="58" stroke="${S.wire}" stroke-width="2"/>
      <line x1="555" y1="58" x2="555" y2="108" stroke="${S.wire}" stroke-width="2"/>
      <polygon points="545,108 565,108 555,126" fill="${S.green}" stroke="${S.green}" stroke-width="1.5"/>
      <line x1="545" y1="126" x2="565" y2="126" stroke="${S.green}" stroke-width="2.5"/>
      <line x1="570" y1="110" x2="584" y2="100" stroke="${S.green}" stroke-width="1.6" marker-end="url(#arr-cyan)"/>
      <line x1="573" y1="120" x2="587" y2="110" stroke="${S.green}" stroke-width="1.6" marker-end="url(#arr-cyan)"/>
      <text x="590" y="122" fill="${S.green}" font-size="12" font-weight="700">D2 (LED)</text>

      <line x1="555" y1="126" x2="555" y2="165" stroke="${S.wire}" stroke-width="2"/>
      <rect x="545" y="165" width="20" height="52" fill="${S.fill}" stroke="${S.accent}" stroke-width="2" rx="2"/>
      <text x="572" y="188" fill="${S.text}" font-size="12" font-weight="600">R5</text>
      <text x="572" y="204" fill="${S.muted}" font-size="11">${r5}</text>
      <line x1="555" y1="217" x2="555" y2="295" stroke="${S.wire}" stroke-width="2"/>

      <line x1="70" y1="295" x2="555" y2="295" stroke="${S.wire}" stroke-width="2"/>
      <line x1="240" y1="295" x2="240" y2="312" stroke="${S.wire}" stroke-width="2"/>
      <line x1="226" y1="312" x2="254" y2="312" stroke="${S.accent}" stroke-width="2.2"/>
      <line x1="231" y1="318" x2="249" y2="318" stroke="${S.accent}" stroke-width="2"/>
      <line x1="236" y1="324" x2="244" y2="324" stroke="${S.accent}" stroke-width="1.8"/>
      <text x="260" y="322" fill="${S.muted}" font-size="12" font-weight="600">GND</text>
    `, p.caption || 'Hình 1: Mạch cảm biến ánh sáng dùng Op-Amp, BJT NPN và Relay');
  }

  // Hình 1B: NTC + LM358 + N-MOSFET IRF540 + Quạt DC + Flyback D1
  function examFig1MOSFET(p = {}) {
    const vcc = p.vcc || '12V';
    return wrap(665, 340, `
      <circle cx="240" cy="24" r="6" fill="none" stroke="${S.gold}" stroke-width="2"/>
      <text x="254" y="29" fill="${S.gold}" font-size="13" font-weight="700">+${vcc}</text>
      <line x1="240" y1="30" x2="240" y2="50" stroke="${S.wire}" stroke-width="2"/>
      <line x1="70" y1="50" x2="540" y2="50" stroke="${S.wire}" stroke-width="2"/>

      <line x1="70" y1="50" x2="70" y2="80" stroke="${S.wire}" stroke-width="2"/>
      <rect x="60" y="80" width="20" height="52" fill="${S.fill}" stroke="${S.rose}" stroke-width="2" rx="2"/>
      <line x1="54" y1="126" x2="86" y2="86" stroke="${S.gold}" stroke-width="1.8"/>
      <line x1="54" y1="126" x2="48" y2="126" stroke="${S.gold}" stroke-width="1.8"/>
      <text x="20" y="106" fill="${S.rose}" font-size="12" font-weight="700">NTC</text>
      <text x="20" y="120" fill="${S.muted}" font-size="10">-t°</text>
      <line x1="70" y1="132" x2="70" y2="210" stroke="${S.wire}" stroke-width="2"/>
      <circle cx="70" cy="158" r="3.5" fill="${S.gold}"/>
      <rect x="60" y="210" width="20" height="52" fill="${S.fill}" stroke="${S.accent}" stroke-width="2" rx="2"/>
      <text x="34" y="241" fill="${S.text}" font-size="13" font-weight="600">R1</text>
      <line x1="70" y1="262" x2="70" y2="295" stroke="${S.wire}" stroke-width="2"/>

      <line x1="150" y1="50" x2="150" y2="80" stroke="${S.wire}" stroke-width="2"/>
      <rect x="140" y="80" width="20" height="52" fill="${S.fill}" stroke="${S.accent}" stroke-width="2" rx="2"/>
      <text x="166" y="111" fill="${S.text}" font-size="13" font-weight="600">R2</text>
      <line x1="150" y1="132" x2="150" y2="210" stroke="${S.wire}" stroke-width="2"/>
      <circle cx="150" cy="182" r="3.5" fill="${S.gold}"/>
      <rect x="140" y="210" width="20" height="52" fill="${S.fill}" stroke="${S.accent}" stroke-width="2" rx="2"/>
      <text x="166" y="241" fill="${S.text}" font-size="13" font-weight="600">R3</text>
      <line x1="150" y1="262" x2="150" y2="295" stroke="${S.wire}" stroke-width="2"/>

      <line x1="70" y1="158" x2="215" y2="158" stroke="${S.wire}" stroke-width="2"/>
      <line x1="150" y1="182" x2="215" y2="182" stroke="${S.wire}" stroke-width="2"/>
      <line x1="240" y1="50" x2="240" y2="148" stroke="${S.wire}" stroke-width="1.8"/>
      <line x1="240" y1="192" x2="240" y2="295" stroke="${S.wire}" stroke-width="1.8"/>
      <polygon points="215,134 215,206 285,170" fill="#0d2b57" stroke="${S.accent}" stroke-width="2.5"/>
      <text x="223" y="163" fill="${S.gold}" font-size="15" font-weight="700">+</text>
      <text x="224" y="187" fill="${S.rose}" font-size="16" font-weight="700">−</text>
      <text x="252" y="214" fill="${S.text}" font-size="12" font-weight="700">U1 (LM358)</text>

      <line x1="285" y1="170" x2="310" y2="170" stroke="${S.wire}" stroke-width="2"/>
      <rect x="310" y="160" width="44" height="20" fill="${S.fill}" stroke="${S.accent}" stroke-width="2" rx="2"/>
      <text x="324" y="153" fill="${S.text}" font-size="12" font-weight="600">Rg</text>
      <line x1="354" y1="170" x2="405" y2="170" stroke="${S.wire}" stroke-width="2"/>
      <line x1="372" y1="170" x2="372" y2="210" stroke="${S.wire}" stroke-width="1.8"/>
      <rect x="362" y="210" width="20" height="45" fill="${S.fill}" stroke="${S.muted}" stroke-width="1.8" rx="2"/>
      <text x="334" y="236" fill="${S.muted}" font-size="11">Rpd</text>
      <line x1="372" y1="255" x2="372" y2="295" stroke="${S.wire}" stroke-width="1.8"/>

      <circle cx="425" cy="175" r="24" fill="rgba(52,211,153,0.1)" stroke="${S.green}" stroke-width="2"/>
      <line x1="411" y1="160" x2="411" y2="190" stroke="${S.green}" stroke-width="2.5"/>
      <line x1="417" y1="158" x2="417" y2="167" stroke="${S.green}" stroke-width="2.5"/>
      <line x1="417" y1="171" x2="417" y2="180" stroke="${S.green}" stroke-width="2.5"/>
      <line x1="417" y1="184" x2="417" y2="193" stroke="${S.green}" stroke-width="2.5"/>
      <line x1="417" y1="162" x2="436" y2="162" stroke="${S.green}" stroke-width="2"/>
      <line x1="417" y1="175" x2="436" y2="175" stroke="${S.green}" stroke-width="2"/>
      <line x1="417" y1="188" x2="436" y2="188" stroke="${S.green}" stroke-width="2"/>
      <line x1="436" y1="175" x2="436" y2="295" stroke="${S.wire}" stroke-width="2"/>
      <line x1="436" y1="162" x2="436" y2="128" stroke="${S.wire}" stroke-width="2"/>
      <text x="454" y="176" fill="${S.green}" font-size="12" font-weight="700">Q1 (IRF540)</text>
      <text x="454" y="191" fill="${S.muted}" font-size="11">N-MOSFET</text>

      <line x1="436" y1="50" x2="436" y2="74" stroke="${S.wire}" stroke-width="2"/>
      <circle cx="436" cy="100" r="24" fill="${S.fill}" stroke="${S.gold}" stroke-width="2.5"/>
      <text x="428" y="106" fill="${S.gold}" font-size="16" font-weight="800">M</text>
      <text x="466" y="96" fill="${S.gold}" font-size="12" font-weight="700">Quạt DC</text>

      <line x1="436" y1="68" x2="540" y2="68" stroke="${S.wire}" stroke-width="1.8"/>
      <line x1="436" y1="132" x2="540" y2="132" stroke="${S.wire}" stroke-width="1.8"/>
      <line x1="540" y1="68" x2="540" y2="132" stroke="${S.wire}" stroke-width="1.8"/>
      <polygon points="532,108 548,108 540,92" fill="${S.rose}" stroke="${S.rose}" stroke-width="1.5"/>
      <line x1="532" y1="92" x2="548" y2="92" stroke="${S.rose}" stroke-width="2.5"/>
      <text x="554" y="105" fill="${S.rose}" font-size="12" font-weight="700">D1 (1N5408)</text>

      <line x1="70" y1="295" x2="460" y2="295" stroke="${S.wire}" stroke-width="2"/>
      <line x1="240" y1="295" x2="240" y2="312" stroke="${S.wire}" stroke-width="2"/>
      <line x1="226" y1="312" x2="254" y2="312" stroke="${S.accent}" stroke-width="2.2"/>
      <line x1="231" y1="318" x2="249" y2="318" stroke="${S.accent}" stroke-width="2"/>
      <line x1="236" y1="324" x2="244" y2="324" stroke="${S.accent}" stroke-width="1.8"/>
      <text x="260" y="322" fill="${S.muted}" font-size="12">GND</text>
    `, p.caption || 'Hình 1: Mạch điều khiển quạt làm mát theo nhiệt độ dùng NTC, LM358 và N-MOSFET');
  }

  // Hình 1C: Mạch Khởi động trực tiếp (DOL) & Bảo vệ động cơ 3 pha
  function examFig1DOL(p = {}) {
    return wrap(645, 320, `
      <rect x="16" y="16" width="280" height="288" rx="8" fill="rgba(14,165,233,0.06)" stroke="rgba(56,189,248,0.35)" stroke-dasharray="5,4"/>
      <text x="30" y="38" fill="${S.accent}" font-size="13" font-weight="700">MẠCH ĐỘNG LỰC (3~ 400V / 50Hz)</text>
      <text x="56" y="60" fill="${S.gold}" font-size="12" font-weight="700">L1</text>
      <text x="116" y="60" fill="${S.gold}" font-size="12" font-weight="700">L2</text>
      <text x="176" y="60" fill="${S.gold}" font-size="12" font-weight="700">L3</text>
      <text x="234" y="60" fill="${S.green}" font-size="12" font-weight="700">PE</text>
      <line x1="64" y1="68" x2="64" y2="235" stroke="${S.wire}" stroke-width="2.2"/>
      <line x1="124" y1="68" x2="124" y2="235" stroke="${S.wire}" stroke-width="2.2"/>
      <line x1="184" y1="68" x2="184" y2="235" stroke="${S.wire}" stroke-width="2.2"/>
      <line x1="242" y1="68" x2="242" y2="258" stroke="${S.green}" stroke-width="2" stroke-dasharray="6,3"/>

      <rect x="40" y="88" width="168" height="32" rx="4" fill="${S.fill}" stroke="${S.accent}" stroke-width="2"/>
      <text x="124" y="109" text-anchor="middle" fill="${S.text}" font-size="12" font-weight="700">-Q1 (MCB 3P)</text>

      <rect x="40" y="138" width="168" height="32" rx="4" fill="${S.fill}" stroke="${S.gold}" stroke-width="2"/>
      <text x="124" y="159" text-anchor="middle" fill="${S.gold}" font-size="11.5" font-weight="700">-KM1 (Contactor AC-3)</text>

      <rect x="40" y="188" width="168" height="32" rx="4" fill="${S.fill}" stroke="${S.rose}" stroke-width="2"/>
      <text x="124" y="209" text-anchor="middle" fill="${S.rose}" font-size="12" font-weight="700">-F1 (Rơ-le nhiệt OL)</text>

      <circle cx="124" cy="260" r="28" fill="#0d2b57" stroke="${S.green}" stroke-width="2.5"/>
      <text x="124" y="264" text-anchor="middle" fill="${S.green}" font-size="15" font-weight="800">M 3~</text>
      <line x1="242" y1="258" x2="152" y2="258" stroke="${S.green}" stroke-width="2" stroke-dasharray="4,2"/>

      <rect x="312" y="16" width="322" height="288" rx="8" fill="rgba(52,211,153,0.05)" stroke="rgba(52,211,153,0.35)" stroke-dasharray="5,4"/>
      <text x="328" y="38" fill="${S.green}" font-size="13" font-weight="700">MẠCH ĐIỀU KHIỂN (24V / 220V AC)</text>
      <line x1="336" y1="62" x2="612" y2="62" stroke="${S.gold}" stroke-width="2"/>
      <text x="322" y="66" fill="${S.gold}" font-size="11" font-weight="700">L</text>
      <line x1="336" y1="280" x2="612" y2="280" stroke="${S.wire}" stroke-width="2"/>
      <text x="322" y="284" fill="${S.wire}" font-size="11" font-weight="700">N</text>

      <line x1="380" y1="62" x2="380" y2="85" stroke="${S.wire}" stroke-width="2"/>
      <rect x="344" y="85" width="72" height="24" rx="3" fill="${S.fill}" stroke="${S.rose}" stroke-width="1.8"/>
      <text x="380" y="101" text-anchor="middle" fill="${S.rose}" font-size="11" font-weight="700">F1 95-96</text>

      <line x1="380" y1="109" x2="380" y2="128" stroke="${S.wire}" stroke-width="2"/>
      <rect x="344" y="128" width="72" height="24" rx="3" fill="${S.fill}" stroke="${S.rose}" stroke-width="1.8"/>
      <text x="380" y="144" text-anchor="middle" fill="${S.text}" font-size="11" font-weight="700">STOP NC</text>

      <line x1="380" y1="152" x2="380" y2="176" stroke="${S.wire}" stroke-width="2"/>
      <circle cx="380" cy="166" r="3" fill="${S.accent}"/>
      <line x1="380" y1="166" x2="474" y2="166" stroke="${S.wire}" stroke-width="2"/>

      <rect x="342" y="176" width="76" height="24" rx="3" fill="${S.fill}" stroke="${S.green}" stroke-width="1.8"/>
      <text x="380" y="192" text-anchor="middle" fill="${S.green}" font-size="11" font-weight="700">START NO</text>
      <line x1="380" y1="200" x2="380" y2="225" stroke="${S.wire}" stroke-width="2"/>

      <line x1="474" y1="166" x2="474" y2="176" stroke="${S.wire}" stroke-width="2"/>
      <rect x="434" y="176" width="80" height="24" rx="3" fill="${S.fill}" stroke="${S.gold}" stroke-width="1.8"/>
      <text x="474" y="192" text-anchor="middle" fill="${S.gold}" font-size="11" font-weight="700">KM1 13-14</text>
      <line x1="474" y1="200" x2="474" y2="215" stroke="${S.wire}" stroke-width="2"/>
      <line x1="474" y1="215" x2="380" y2="215" stroke="${S.wire}" stroke-width="2"/>
      <circle cx="380" cy="215" r="3" fill="${S.accent}"/>

      <rect x="352" y="225" width="56" height="30" rx="4" fill="#0d2b57" stroke="${S.accent}" stroke-width="2"/>
      <text x="380" y="244" text-anchor="middle" fill="${S.accent}" font-size="12" font-weight="700">KM1</text>
      <line x1="380" y1="255" x2="380" y2="280" stroke="${S.wire}" stroke-width="2"/>

      <line x1="564" y1="62" x2="564" y2="128" stroke="${S.wire}" stroke-width="2"/>
      <rect x="528" y="128" width="72" height="24" rx="3" fill="${S.fill}" stroke="${S.rose}" stroke-width="1.8"/>
      <text x="564" y="144" text-anchor="middle" fill="${S.rose}" font-size="11" font-weight="700">F1 97-98</text>
      <line x1="564" y1="152" x2="564" y2="220" stroke="${S.wire}" stroke-width="2"/>
      <circle cx="564" cy="238" r="16" fill="rgba(251,113,133,0.16)" stroke="${S.rose}" stroke-width="2"/>
      <line x1="553" y1="227" x2="575" y2="249" stroke="${S.rose}" stroke-width="1.8"/>
      <line x1="575" y1="227" x2="553" y2="249" stroke="${S.rose}" stroke-width="1.8"/>
      <text x="586" y="242" fill="${S.rose}" font-size="11" font-weight="700">Đèn lỗi</text>
      <line x1="564" y1="254" x2="564" y2="280" stroke="${S.wire}" stroke-width="2"/>
    `, p.caption || 'Hình 1: Sơ đồ mạch khởi động trực tiếp (DOL) và bảo vệ động cơ 3 pha');
  }

  // Hình 1D: Mạch Nguồn DC — Chỉnh lưu cầu 4 Diode + Tụ lọc C + Ổn áp Zener
  function examFig1RectZener(p = {}) {
    return wrap(660, 260, `
      <!-- AC Source + Transformer -->
      <circle cx="52" cy="128" r="24" fill="${S.fill}" stroke="${S.gold}" stroke-width="2"/>
      <path d="M40,128 Q46,114 52,128 T64,128" fill="none" stroke="${S.gold}" stroke-width="2.2"/>
      <text x="20" y="170" fill="${S.gold}" font-size="11" font-weight="700">AC 220V/50Hz</text>
      <line x1="52" y1="104" x2="52" y2="76" stroke="${S.wire}" stroke-width="2"/>
      <line x1="52" y1="76" x2="108" y2="76" stroke="${S.wire}" stroke-width="2"/>
      <line x1="52" y1="152" x2="52" y2="180" stroke="${S.wire}" stroke-width="2"/>
      <line x1="52" y1="180" x2="108" y2="180" stroke="${S.wire}" stroke-width="2"/>

      <!-- Transformer Block -->
      <rect x="108" y="64" width="66" height="128" rx="6" fill="rgba(14,165,233,0.1)" stroke="${S.accent}" stroke-width="2"/>
      <text x="141" y="122" text-anchor="middle" fill="${S.accent}" font-size="12" font-weight="700">Biến áp</text>
      <text x="141" y="140" text-anchor="middle" fill="${S.muted}" font-size="11">hạ áp Vs</text>

      <!-- Bridge Rectifier Block -->
      <line x1="174" y1="88" x2="215" y2="88" stroke="${S.wire}" stroke-width="2"/>
      <line x1="174" y1="168" x2="215" y2="168" stroke="${S.wire}" stroke-width="2"/>
      <polygon points="270,56 325,128 270,200 215,128" fill="#0d2b57" stroke="${S.accent}" stroke-width="2.2"/>
      <text x="270" y="124" text-anchor="middle" fill="${S.text}" font-size="12" font-weight="700">Cầu</text>
      <text x="270" y="140" text-anchor="middle" fill="${S.cyan || S.accent}" font-size="11">4 Diode</text>
      <text x="270" y="48" text-anchor="middle" fill="${S.gold}" font-size="12" font-weight="700">+ V_DC</text>

      <!-- Top DC Rail -->
      <line x1="270" y1="56" x2="270" y2="44" stroke="${S.wire}" stroke-width="2"/>
      <line x1="270" y1="44" x2="430" y2="44" stroke="${S.wire}" stroke-width="2"/>
      <!-- Bottom GND Rail -->
      <line x1="270" y1="200" x2="270" y2="218" stroke="${S.wire}" stroke-width="2"/>
      <line x1="270" y1="218" x2="600" y2="218" stroke="${S.wire}" stroke-width="2"/>

      <!-- Filter Capacitor C -->
      <line x1="378" y1="44" x2="378" y2="116" stroke="${S.wire}" stroke-width="2"/>
      <line x1="360" y1="116" x2="396" y2="116" stroke="${S.green}" stroke-width="3"/>
      <line x1="360" y1="128" x2="396" y2="128" stroke="${S.green}" stroke-width="3"/>
      <text x="342" y="108" fill="${S.green}" font-size="12" font-weight="700">+</text>
      <text x="404" y="128" fill="${S.green}" font-size="13" font-weight="700">C lọc</text>
      <line x1="378" y1="128" x2="378" y2="218" stroke="${S.wire}" stroke-width="2"/>
      <circle cx="378" cy="44" r="3.5" fill="${S.gold}"/>

      <!-- Series Limiting Resistor Rs -->
      <rect x="430" y="34" width="56" height="20" fill="${S.fill}" stroke="${S.accent}" stroke-width="2" rx="2"/>
      <text x="450" y="27" fill="${S.text}" font-size="13" font-weight="700">Rs</text>
      <line x1="486" y1="44" x2="600" y2="44" stroke="${S.wire}" stroke-width="2"/>

      <!-- Zener Diode Dz (reverse biased, cathode up) -->
      <line x1="524" y1="44" x2="524" y2="114" stroke="${S.wire}" stroke-width="2"/>
      <circle cx="524" cy="44" r="3.5" fill="${S.gold}"/>
      <polygon points="512,138 536,138 524,114" fill="${S.rose}" stroke="${S.rose}" stroke-width="1.5"/>
      <polyline points="508,118 512,114 536,114 540,110" fill="none" stroke="${S.rose}" stroke-width="2.5"/>
      <text x="544" y="132" fill="${S.rose}" font-size="12" font-weight="700">Dz</text>
      <line x1="524" y1="138" x2="524" y2="218" stroke="${S.wire}" stroke-width="2"/>

      <!-- Load RL -->
      <line x1="600" y1="44" x2="600" y2="96" stroke="${S.wire}" stroke-width="2"/>
      <rect x="590" y="96" width="20" height="60" fill="${S.fill}" stroke="${S.gold}" stroke-width="2" rx="2"/>
      <text x="616" y="130" fill="${S.gold}" font-size="13" font-weight="700">R_L</text>
      <line x1="600" y1="156" x2="600" y2="218" stroke="${S.wire}" stroke-width="2"/>
      <text x="615" y="48" fill="${S.green}" font-size="12" font-weight="700">Vo ≈ Vz</text>
    `, p.caption || 'Hình 1: Mạch nguồn DC chỉnh lưu cầu 4 Diode, lọc tụ C và ổn áp Zener');
  }

  // Hình 1E: Mạch tạo xung PWM IC 555 + N-MOSFET + Động cơ DC + Flyback Diode
  function examFig1PWM555(p = {}) {
    const vdc = p.vdc || '120V';
    return wrap(660, 250, `
      <!-- Block 555 PWM -->
      <rect x="24" y="54" width="164" height="122" rx="8" fill="#0d2b57" stroke="${S.accent}" stroke-width="2.2"/>
      <text x="106" y="88" text-anchor="middle" fill="${S.accent}" font-size="14" font-weight="800">IC 555 PWM</text>
      <text x="106" y="110" text-anchor="middle" fill="${S.text}" font-size="11">Chế độ Astable (R_A, R_B, C)</text>
      <text x="106" y="130" text-anchor="middle" fill="${S.gold}" font-size="11">Tần số f • Hệ số chu kỳ D</text>
      <polyline points="54,158 72,158 72,142 104,142 104,158 122,158 122,142 154,142 154,158" fill="none" stroke="${S.green}" stroke-width="2"/>

      <!-- Gate Driver + Optocoupler -->
      <line x1="188" y1="115" x2="232" y2="115" stroke="${S.wire}" stroke-width="2" marker-end="url(#arr-cyan)"/>
      <rect x="234" y="76" width="120" height="78" rx="8" fill="rgba(56,189,248,0.12)" stroke="${S.gold}" stroke-width="2"/>
      <text x="294" y="106" text-anchor="middle" fill="${S.gold}" font-size="12" font-weight="700">Opto / Gate</text>
      <text x="294" y="124" text-anchor="middle" fill="${S.gold}" font-size="12" font-weight="700">Driver cách ly</text>
      <text x="294" y="142" text-anchor="middle" fill="${S.muted}" font-size="10">Cách ly &amp; kích dòng</text>

      <!-- MOSFET Switch Q1 -->
      <line x1="354" y1="115" x2="410" y2="115" stroke="${S.wire}" stroke-width="2"/>
      <circle cx="430" cy="115" r="24" fill="rgba(52,211,153,0.12)" stroke="${S.green}" stroke-width="2"/>
      <line x1="418" y1="100" x2="418" y2="130" stroke="${S.green}" stroke-width="2.5"/>
      <line x1="424" y1="100" x2="424" y2="130" stroke="${S.green}" stroke-width="2.5" stroke-dasharray="6,4"/>
      <line x1="424" y1="104" x2="444" y2="104" stroke="${S.green}" stroke-width="2"/>
      <line x1="424" y1="126" x2="444" y2="126" stroke="${S.green}" stroke-width="2"/>
      <text x="412" y="156" fill="${S.green}" font-size="12" font-weight="700">Q1 (Chopper)</text>

      <!-- DC Bus + Motor M + Flyback D1 -->
      <text x="498" y="28" fill="${S.gold}" font-size="13" font-weight="700">+V_dc (${vdc})</text>
      <line x1="444" y1="38" x2="594" y2="38" stroke="${S.wire}" stroke-width="2.2"/>
      <line x1="444" y1="38" x2="444" y2="104" stroke="${S.wire}" stroke-width="2"/>
      <line x1="444" y1="126" x2="444" y2="210" stroke="${S.wire}" stroke-width="2"/>

      <line x1="444" y1="164" x2="520" y2="164" stroke="${S.wire}" stroke-width="2"/>
      <circle cx="520" cy="100" r="28" fill="#0d2b57" stroke="${S.gold}" stroke-width="2.5"/>
      <text x="520" y="105" text-anchor="middle" fill="${S.gold}" font-size="15" font-weight="800">M DC</text>
      <line x1="520" y1="38" x2="520" y2="72" stroke="${S.wire}" stroke-width="2"/>
      <line x1="520" y1="128" x2="520" y2="164" stroke="${S.wire}" stroke-width="2"/>

      <!-- Flyback Diode -->
      <line x1="594" y1="38" x2="594" y2="164" stroke="${S.wire}" stroke-width="2"/>
      <line x1="520" y1="164" x2="594" y2="164" stroke="${S.wire}" stroke-width="2"/>
      <polygon points="585,112 603,112 594,94" fill="${S.rose}" stroke="${S.rose}" stroke-width="1.5"/>
      <line x1="585" y1="94" x2="603" y2="94" stroke="${S.rose}" stroke-width="2.5"/>
      <text x="610" y="108" fill="${S.rose}" font-size="12" font-weight="700">D1</text>

      <!-- Ground -->
      <line x1="418" y1="210" x2="470" y2="210" stroke="${S.accent}" stroke-width="2.2"/>
      <line x1="428" y1="217" x2="460" y2="217" stroke="${S.accent}" stroke-width="2"/>
      <text x="480" y="218" fill="${S.muted}" font-size="12">GND</text>
    `, p.caption || 'Hình 1: Hệ băm xung PWM (Chopper loại A) điều khiển tốc độ động cơ DC');
  }

  // Hình 2A: Mạch OpAmp giống Hình 2 đề 251
  function examFig2OpAmp(p = {}) {
    const v1 = p.v1 ?? 2;
    const v2 = p.v2 ?? 5;
    return wrap(465, 250, `
      <line x1="56" y1="112" x2="56" y2="136" stroke="${S.wire}" stroke-width="2"/>
      <line x1="40" y1="136" x2="72" y2="136" stroke="${S.gold}" stroke-width="2.5"/>
      <line x1="48" y1="145" x2="64" y2="145" stroke="${S.gold}" stroke-width="2.5"/>
      <text x="36" y="131" fill="${S.gold}" font-size="12" font-weight="700">+</text>
      <text x="10" y="148" fill="${S.gold}" font-size="14" font-weight="700">${v1}V</text>
      <line x1="56" y1="145" x2="56" y2="208" stroke="${S.wire}" stroke-width="2"/>
      <line x1="44" y1="208" x2="68" y2="208" stroke="${S.accent}" stroke-width="2"/>
      <line x1="48" y1="214" x2="64" y2="214" stroke="${S.accent}" stroke-width="1.8"/>

      <line x1="56" y1="112" x2="130" y2="112" stroke="${S.wire}" stroke-width="2"/>
      <rect x="130" y="102" width="48" height="20" fill="${S.fill}" stroke="${S.accent}" stroke-width="2" rx="2"/>
      <text x="146" y="95" fill="${S.text}" font-size="13" font-weight="700">R1</text>
      <line x1="178" y1="112" x2="262" y2="112" stroke="${S.wire}" stroke-width="2"/>
      <circle cx="230" cy="112" r="3.5" fill="${S.gold}"/>

      <line x1="118" y1="142" x2="118" y2="156" stroke="${S.wire}" stroke-width="2"/>
      <line x1="104" y1="156" x2="132" y2="156" stroke="${S.gold}" stroke-width="2.5"/>
      <line x1="111" y1="164" x2="125" y2="164" stroke="${S.gold}" stroke-width="2.5"/>
      <text x="100" y="152" fill="${S.gold}" font-size="12" font-weight="700">+</text>
      <text x="74" y="168" fill="${S.gold}" font-size="14" font-weight="700">${v2}V</text>
      <line x1="118" y1="164" x2="118" y2="208" stroke="${S.wire}" stroke-width="2"/>
      <line x1="106" y1="208" x2="130" y2="208" stroke="${S.accent}" stroke-width="2"/>

      <line x1="118" y1="142" x2="148" y2="142" stroke="${S.wire}" stroke-width="2"/>
      <rect x="148" y="132" width="46" height="20" fill="${S.fill}" stroke="${S.accent}" stroke-width="2" rx="2"/>
      <text x="163" y="167" fill="${S.text}" font-size="13" font-weight="700">R2</text>
      <line x1="194" y1="142" x2="262" y2="142" stroke="${S.wire}" stroke-width="2"/>
      <circle cx="230" cy="142" r="3.5" fill="${S.gold}"/>
      <line x1="230" y1="142" x2="230" y2="162" stroke="${S.wire}" stroke-width="2"/>
      <rect x="220" y="162" width="20" height="40" fill="${S.fill}" stroke="${S.accent}" stroke-width="2" rx="2"/>
      <text x="196" y="187" fill="${S.text}" font-size="13" font-weight="700">R4</text>
      <line x1="230" y1="202" x2="230" y2="216" stroke="${S.wire}" stroke-width="2"/>
      <line x1="218" y1="216" x2="242" y2="216" stroke="${S.accent}" stroke-width="2"/>

      <line x1="230" y1="112" x2="230" y2="48" stroke="${S.wire}" stroke-width="2"/>
      <line x1="230" y1="48" x2="278" y2="48" stroke="${S.wire}" stroke-width="2"/>
      <rect x="278" y="38" width="52" height="20" fill="${S.fill}" stroke="${S.accent}" stroke-width="2" rx="2"/>
      <text x="296" y="31" fill="${S.text}" font-size="13" font-weight="700">R3</text>
      <line x1="330" y1="48" x2="380" y2="48" stroke="${S.wire}" stroke-width="2"/>
      <line x1="380" y1="48" x2="380" y2="127" stroke="${S.wire}" stroke-width="2"/>
      <circle cx="380" cy="127" r="3.5" fill="${S.gold}"/>

      <polygon points="262,88 262,166 340,127" fill="#0d2b57" stroke="${S.accent}" stroke-width="2.5"/>
      <text x="270" y="118" fill="${S.gold}" font-size="16" font-weight="700">+</text>
      <text x="271" y="147" fill="${S.rose}" font-size="17" font-weight="700">−</text>

      <line x1="340" y1="127" x2="426" y2="127" stroke="${S.wire}" stroke-width="2"/>
      <circle cx="426" cy="127" r="4" fill="${S.green}"/>
      <text x="415" y="114" fill="${S.green}" font-size="15" font-weight="800">Vo</text>
      <line x1="398" y1="127" x2="398" y2="156" stroke="${S.wire}" stroke-width="2"/>
      <rect x="388" y="156" width="20" height="44" fill="${S.fill}" stroke="${S.muted}" stroke-width="1.8" rx="2"/>
      <text x="364" y="182" fill="${S.muted}" font-size="12">R5</text>
      <line x1="398" y1="200" x2="398" y2="216" stroke="${S.wire}" stroke-width="2"/>
      <line x1="386" y1="216" x2="410" y2="216" stroke="${S.accent}" stroke-width="2"/>
    `, p.caption || 'Hình 2: Mạch Op-Amp lý tưởng');
  }

  // Hình 2B: Mạch khuếch đại vi sai (Difference Amplifier)
  function examFig2Diff(p = {}) {
    const v1 = p.v1 ?? 2;
    const v2 = p.v2 ?? 5;
    return wrap(465, 250, `
      <line x1="56" y1="112" x2="56" y2="136" stroke="${S.wire}" stroke-width="2"/>
      <line x1="40" y1="136" x2="72" y2="136" stroke="${S.gold}" stroke-width="2.5"/>
      <line x1="48" y1="145" x2="64" y2="145" stroke="${S.gold}" stroke-width="2.5"/>
      <text x="10" y="148" fill="${S.gold}" font-size="14" font-weight="700">${v1}V</text>
      <line x1="56" y1="145" x2="56" y2="208" stroke="${S.wire}" stroke-width="2"/>
      <line x1="44" y1="208" x2="68" y2="208" stroke="${S.accent}" stroke-width="2"/>

      <line x1="56" y1="112" x2="130" y2="112" stroke="${S.wire}" stroke-width="2"/>
      <rect x="130" y="102" width="48" height="20" fill="${S.fill}" stroke="${S.accent}" stroke-width="2" rx="2"/>
      <text x="146" y="95" fill="${S.text}" font-size="13" font-weight="700">R1</text>
      <line x1="178" y1="112" x2="262" y2="112" stroke="${S.wire}" stroke-width="2"/>
      <circle cx="230" cy="112" r="3.5" fill="${S.gold}"/>

      <line x1="118" y1="142" x2="118" y2="156" stroke="${S.wire}" stroke-width="2"/>
      <line x1="104" y1="156" x2="132" y2="156" stroke="${S.gold}" stroke-width="2.5"/>
      <line x1="111" y1="164" x2="125" y2="164" stroke="${S.gold}" stroke-width="2.5"/>
      <text x="74" y="168" fill="${S.gold}" font-size="14" font-weight="700">${v2}V</text>
      <line x1="118" y1="164" x2="118" y2="208" stroke="${S.wire}" stroke-width="2"/>
      <line x1="106" y1="208" x2="130" y2="208" stroke="${S.accent}" stroke-width="2"/>

      <line x1="118" y1="142" x2="148" y2="142" stroke="${S.wire}" stroke-width="2"/>
      <rect x="148" y="132" width="46" height="20" fill="${S.fill}" stroke="${S.accent}" stroke-width="2" rx="2"/>
      <text x="163" y="167" fill="${S.text}" font-size="13" font-weight="700">R2</text>
      <line x1="194" y1="142" x2="262" y2="142" stroke="${S.wire}" stroke-width="2"/>
      <circle cx="230" cy="142" r="3.5" fill="${S.gold}"/>
      <line x1="230" y1="142" x2="230" y2="162" stroke="${S.wire}" stroke-width="2"/>
      <rect x="220" y="162" width="20" height="40" fill="${S.fill}" stroke="${S.accent}" stroke-width="2" rx="2"/>
      <text x="196" y="187" fill="${S.text}" font-size="13" font-weight="700">R4</text>
      <line x1="230" y1="202" x2="230" y2="216" stroke="${S.wire}" stroke-width="2"/>
      <line x1="218" y1="216" x2="242" y2="216" stroke="${S.accent}" stroke-width="2"/>

      <line x1="230" y1="112" x2="230" y2="48" stroke="${S.wire}" stroke-width="2"/>
      <line x1="230" y1="48" x2="278" y2="48" stroke="${S.wire}" stroke-width="2"/>
      <rect x="278" y="38" width="52" height="20" fill="${S.fill}" stroke="${S.accent}" stroke-width="2" rx="2"/>
      <text x="296" y="31" fill="${S.text}" font-size="13" font-weight="700">R3</text>
      <line x1="330" y1="48" x2="380" y2="48" stroke="${S.wire}" stroke-width="2"/>
      <line x1="380" y1="48" x2="380" y2="127" stroke="${S.wire}" stroke-width="2"/>
      <circle cx="380" cy="127" r="3.5" fill="${S.gold}"/>

      <polygon points="262,88 262,166 340,127" fill="#0d2b57" stroke="${S.accent}" stroke-width="2.5"/>
      <text x="271" y="118" fill="${S.rose}" font-size="17" font-weight="700">−</text>
      <text x="270" y="147" fill="${S.gold}" font-size="16" font-weight="700">+</text>

      <line x1="340" y1="127" x2="426" y2="127" stroke="${S.wire}" stroke-width="2"/>
      <circle cx="426" cy="127" r="4" fill="${S.green}"/>
      <text x="415" y="114" fill="${S.green}" font-size="15" font-weight="800">Vo</text>
    `, p.caption || 'Hình 2: Mạch khuếch đại vi sai (hồi tiếp âm qua R3)');
  }

  // Hình 2C: Mạch Cộng đảo 2 ngõ vào (Inverting Summing Amplifier)
  function examFig2Summing(p = {}) {
    const v1 = p.v1 ?? 2;
    const v2 = p.v2 ?? 3;
    return wrap(465, 240, `
      <text x="22" y="96" fill="${S.gold}" font-size="14" font-weight="700">V1 = ${v1}V</text>
      <line x1="92" y1="92" x2="126" y2="92" stroke="${S.wire}" stroke-width="2"/>
      <rect x="126" y="82" width="50" height="20" fill="${S.fill}" stroke="${S.accent}" stroke-width="2" rx="2"/>
      <text x="142" y="75" fill="${S.text}" font-size="13" font-weight="700">R1</text>
      <line x1="176" y1="92" x2="215" y2="92" stroke="${S.wire}" stroke-width="2"/>

      <text x="22" y="138" fill="${S.gold}" font-size="14" font-weight="700">V2 = ${v2}V</text>
      <line x1="92" y1="134" x2="126" y2="134" stroke="${S.wire}" stroke-width="2"/>
      <rect x="126" y="124" width="50" height="20" fill="${S.fill}" stroke="${S.accent}" stroke-width="2" rx="2"/>
      <text x="142" y="159" fill="${S.text}" font-size="13" font-weight="700">R2</text>
      <line x1="176" y1="134" x2="215" y2="134" stroke="${S.wire}" stroke-width="2"/>

      <!-- Summing node A -->
      <line x1="215" y1="92" x2="215" y2="134" stroke="${S.wire}" stroke-width="2"/>
      <line x1="215" y1="112" x2="262" y2="112" stroke="${S.wire}" stroke-width="2"/>
      <circle cx="215" cy="112" r="4" fill="${S.gold}"/>
      <text x="222" y="127" fill="${S.gold}" font-size="11" font-weight="700">A (Đất ảo)</text>

      <!-- Feedback Rf -->
      <line x1="215" y1="112" x2="215" y2="44" stroke="${S.wire}" stroke-width="2"/>
      <line x1="215" y1="44" x2="278" y2="44" stroke="${S.wire}" stroke-width="2"/>
      <rect x="278" y="34" width="52" height="20" fill="${S.fill}" stroke="${S.accent}" stroke-width="2" rx="2"/>
      <text x="296" y="27" fill="${S.text}" font-size="13" font-weight="700">Rf</text>
      <line x1="330" y1="44" x2="380" y2="44" stroke="${S.wire}" stroke-width="2"/>
      <line x1="380" y1="44" x2="380" y2="127" stroke="${S.wire}" stroke-width="2"/>
      <circle cx="380" cy="127" r="3.5" fill="${S.gold}"/>

      <!-- Non-inverting (+) to GND -->
      <line x1="230" y1="142" x2="262" y2="142" stroke="${S.wire}" stroke-width="2"/>
      <line x1="230" y1="142" x2="230" y2="196" stroke="${S.wire}" stroke-width="2"/>
      <line x1="216" y1="196" x2="244" y2="196" stroke="${S.accent}" stroke-width="2.2"/>
      <line x1="221" y1="202" x2="239" y2="202" stroke="${S.accent}" stroke-width="1.8"/>

      <polygon points="262,88 262,166 340,127" fill="#0d2b57" stroke="${S.accent}" stroke-width="2.5"/>
      <text x="271" y="118" fill="${S.rose}" font-size="17" font-weight="700">−</text>
      <text x="270" y="147" fill="${S.gold}" font-size="16" font-weight="700">+</text>

      <line x1="340" y1="127" x2="426" y2="127" stroke="${S.wire}" stroke-width="2"/>
      <circle cx="426" cy="127" r="4" fill="${S.green}"/>
      <text x="415" y="114" fill="${S.green}" font-size="15" font-weight="800">Vo</text>
    `, p.caption || 'Hình 2: Mạch cộng đảo 2 ngõ vào dùng Op-Amp lý tưởng');
  }

  // Hình 3A: Mạch Transistor PNP phân áp giống Hình 3 đề 251
  function examFig3PNP(p = {}) {
    const vcc = p.vcc ?? 12;
    return wrap(380, 270, `
      <line x1="66" y1="30" x2="262" y2="30" stroke="${S.wire}" stroke-width="2"/>
      <line x1="66" y1="242" x2="262" y2="242" stroke="${S.wire}" stroke-width="2"/>
      <line x1="66" y1="30" x2="66" y2="124" stroke="${S.wire}" stroke-width="2"/>
      <line x1="48" y1="124" x2="84" y2="124" stroke="${S.gold}" stroke-width="2.5"/>
      <line x1="56" y1="134" x2="76" y2="134" stroke="${S.gold}" stroke-width="2.5"/>
      <text x="42" y="116" fill="${S.gold}" font-size="14" font-weight="700">+</text>
      <text x="42" y="150" fill="${S.rose}" font-size="14" font-weight="700">−</text>
      <text x="84" y="145" fill="${S.gold}" font-size="14" font-weight="700">${vcc} V</text>
      <line x1="66" y1="134" x2="66" y2="242" stroke="${S.wire}" stroke-width="2"/>

      <line x1="142" y1="30" x2="142" y2="54" stroke="${S.wire}" stroke-width="2"/>
      <rect x="132" y="54" width="20" height="50" fill="${S.fill}" stroke="${S.accent}" stroke-width="2" rx="2"/>
      <text x="158" y="84" fill="${S.text}" font-size="13" font-weight="700">R1</text>
      <line x1="142" y1="104" x2="142" y2="165" stroke="${S.wire}" stroke-width="2"/>
      <circle cx="142" cy="130" r="4" fill="${S.gold}"/>
      <text x="124" y="135" fill="${S.gold}" font-size="12" font-weight="700">A</text>
      <rect x="132" y="165" width="20" height="50" fill="${S.fill}" stroke="${S.accent}" stroke-width="2" rx="2"/>
      <text x="158" y="195" fill="${S.text}" font-size="13" font-weight="700">R4</text>
      <line x1="142" y1="215" x2="142" y2="242" stroke="${S.wire}" stroke-width="2"/>

      <line x1="142" y1="130" x2="176" y2="130" stroke="${S.wire}" stroke-width="2"/>
      <rect x="176" y="120" width="44" height="20" fill="${S.fill}" stroke="${S.accent}" stroke-width="2" rx="2"/>
      <text x="190" y="113" fill="${S.text}" font-size="13" font-weight="700">R3</text>
      <line x1="220" y1="130" x2="246" y2="130" stroke="${S.wire}" stroke-width="2"/>

      <circle cx="256" cy="130" r="22" fill="rgba(56,189,248,0.1)" stroke="${S.accent}" stroke-width="2"/>
      <line x1="246" y1="115" x2="246" y2="145" stroke="${S.accent}" stroke-width="3"/>
      <line x1="262" y1="112" x2="248" y2="122" stroke="${S.gold}" stroke-width="2.2" marker-end="url(#arr-gold)"/>
      <line x1="246" y1="138" x2="262" y2="150" stroke="${S.accent}" stroke-width="2"/>
      <text x="284" y="135" fill="${S.gold}" font-size="14" font-weight="700">T1 (PNP)</text>

      <line x1="262" y1="30" x2="262" y2="112" stroke="${S.wire}" stroke-width="2"/>
      <line x1="262" y1="150" x2="262" y2="170" stroke="${S.wire}" stroke-width="2"/>
      <rect x="252" y="170" width="20" height="48" fill="${S.fill}" stroke="${S.accent}" stroke-width="2" rx="2"/>
      <text x="278" y="199" fill="${S.text}" font-size="13" font-weight="700">R2</text>
      <line x1="262" y1="218" x2="262" y2="242" stroke="${S.wire}" stroke-width="2"/>
    `, p.caption || 'Hình 3: Mạch phân cực Transistor PNP');
  }

  // Hình 3B: Mạch Transistor NPN phân áp
  function examFig3NPN(p = {}) {
    const vcc = p.vcc ?? 12;
    return wrap(380, 270, `
      <line x1="66" y1="30" x2="262" y2="30" stroke="${S.wire}" stroke-width="2"/>
      <line x1="66" y1="242" x2="262" y2="242" stroke="${S.wire}" stroke-width="2"/>
      <line x1="66" y1="30" x2="66" y2="124" stroke="${S.wire}" stroke-width="2"/>
      <line x1="48" y1="124" x2="84" y2="124" stroke="${S.gold}" stroke-width="2.5"/>
      <line x1="56" y1="134" x2="76" y2="134" stroke="${S.gold}" stroke-width="2.5"/>
      <text x="42" y="116" fill="${S.gold}" font-size="14" font-weight="700">+</text>
      <text x="84" y="145" fill="${S.gold}" font-size="14" font-weight="700">${vcc} V</text>
      <line x1="66" y1="134" x2="66" y2="242" stroke="${S.wire}" stroke-width="2"/>

      <line x1="142" y1="30" x2="142" y2="54" stroke="${S.wire}" stroke-width="2"/>
      <rect x="132" y="54" width="20" height="50" fill="${S.fill}" stroke="${S.accent}" stroke-width="2" rx="2"/>
      <text x="158" y="84" fill="${S.text}" font-size="13" font-weight="700">R1</text>
      <line x1="142" y1="104" x2="142" y2="165" stroke="${S.wire}" stroke-width="2"/>
      <circle cx="142" cy="130" r="4" fill="${S.gold}"/>
      <text x="124" y="135" fill="${S.gold}" font-size="12" font-weight="700">A</text>
      <rect x="132" y="165" width="20" height="50" fill="${S.fill}" stroke="${S.accent}" stroke-width="2" rx="2"/>
      <text x="158" y="195" fill="${S.text}" font-size="13" font-weight="700">R4</text>
      <line x1="142" y1="215" x2="142" y2="242" stroke="${S.wire}" stroke-width="2"/>

      <line x1="142" y1="130" x2="176" y2="130" stroke="${S.wire}" stroke-width="2"/>
      <rect x="176" y="120" width="44" height="20" fill="${S.fill}" stroke="${S.accent}" stroke-width="2" rx="2"/>
      <text x="190" y="113" fill="${S.text}" font-size="13" font-weight="700">R3</text>
      <line x1="220" y1="130" x2="246" y2="130" stroke="${S.wire}" stroke-width="2"/>

      <line x1="262" y1="30" x2="262" y2="50" stroke="${S.wire}" stroke-width="2"/>
      <rect x="252" y="50" width="20" height="48" fill="${S.fill}" stroke="${S.accent}" stroke-width="2" rx="2"/>
      <text x="278" y="79" fill="${S.text}" font-size="13" font-weight="700">R2 (Rc)</text>
      <line x1="262" y1="98" x2="262" y2="114" stroke="${S.wire}" stroke-width="2"/>

      <circle cx="256" cy="130" r="22" fill="rgba(52,211,153,0.1)" stroke="${S.green}" stroke-width="2"/>
      <line x1="246" y1="115" x2="246" y2="145" stroke="${S.green}" stroke-width="3"/>
      <line x1="246" y1="122" x2="262" y2="112" stroke="${S.green}" stroke-width="2"/>
      <line x1="246" y1="138" x2="260" y2="149" stroke="${S.gold}" stroke-width="2.2" marker-end="url(#arr-gold)"/>
      <text x="284" y="135" fill="${S.green}" font-size="14" font-weight="700">T1 (NPN)</text>
      <line x1="262" y1="150" x2="262" y2="242" stroke="${S.wire}" stroke-width="2"/>
    `, p.caption || 'Hình 3: Mạch phân cực Transistor NPN');
  }

  // Hình 3C: Mạch MOSFET kênh N cầu phân áp có R_D và R_S (Baitap_CD1 Câu 20)
  function examFig3MOSFET(p = {}) {
    const vdd = p.vdd ?? 10;
    return wrap(380, 270, `
      <circle cx="190" cy="22" r="5" fill="none" stroke="${S.gold}" stroke-width="2"/>
      <text x="202" y="27" fill="${S.gold}" font-size="13" font-weight="700">V_DD = ${vdd} V</text>
      <line x1="100" y1="42" x2="256" y2="42" stroke="${S.wire}" stroke-width="2"/>
      <line x1="190" y1="27" x2="190" y2="42" stroke="${S.wire}" stroke-width="2"/>

      <line x1="100" y1="42" x2="100" y2="62" stroke="${S.wire}" stroke-width="2"/>
      <rect x="90" y="62" width="20" height="48" fill="${S.fill}" stroke="${S.accent}" stroke-width="2" rx="2"/>
      <text x="58" y="90" fill="${S.text}" font-size="13" font-weight="700">R1</text>
      <line x1="100" y1="110" x2="100" y2="168" stroke="${S.wire}" stroke-width="2"/>
      <circle cx="100" cy="136" r="3.5" fill="${S.gold}"/>
      <rect x="90" y="168" width="20" height="48" fill="${S.fill}" stroke="${S.accent}" stroke-width="2" rx="2"/>
      <text x="58" y="196" fill="${S.text}" font-size="13" font-weight="700">R2</text>
      <line x1="100" y1="216" x2="100" y2="244" stroke="${S.wire}" stroke-width="2"/>

      <line x1="100" y1="136" x2="226" y2="136" stroke="${S.wire}" stroke-width="2"/>
      <text x="152" y="128" fill="${S.gold}" font-size="12" font-weight="700">V_G (I_G = 0)</text>

      <line x1="256" y1="42" x2="256" y2="58" stroke="${S.wire}" stroke-width="2"/>
      <rect x="246" y="58" width="20" height="46" fill="${S.fill}" stroke="${S.accent}" stroke-width="2" rx="2"/>
      <text x="274" y="86" fill="${S.text}" font-size="13" font-weight="700">R_D</text>
      <line x1="256" y1="104" x2="256" y2="120" stroke="${S.wire}" stroke-width="2"/>

      <circle cx="246" cy="136" r="24" fill="rgba(52,211,153,0.1)" stroke="${S.green}" stroke-width="2"/>
      <line x1="232" y1="120" x2="232" y2="152" stroke="${S.green}" stroke-width="2.5"/>
      <line x1="238" y1="120" x2="238" y2="152" stroke="${S.green}" stroke-width="2.5" stroke-dasharray="6,4"/>
      <line x1="238" y1="124" x2="256" y2="124" stroke="${S.green}" stroke-width="2"/>
      <line x1="238" y1="148" x2="256" y2="148" stroke="${S.green}" stroke-width="2"/>
      <text x="278" y="140" fill="${S.green}" font-size="13" font-weight="700">NMOS</text>

      <line x1="256" y1="148" x2="256" y2="170" stroke="${S.wire}" stroke-width="2"/>
      <rect x="246" y="170" width="20" height="46" fill="${S.fill}" stroke="${S.accent}" stroke-width="2" rx="2"/>
      <text x="274" y="198" fill="${S.text}" font-size="13" font-weight="700">R_S</text>
      <line x1="256" y1="216" x2="256" y2="244" stroke="${S.wire}" stroke-width="2"/>

      <line x1="100" y1="244" x2="256" y2="244" stroke="${S.wire}" stroke-width="2"/>
      <line x1="164" y1="254" x2="196" y2="254" stroke="${S.accent}" stroke-width="2.2"/>
      <line x1="180" y1="244" x2="180" y2="254" stroke="${S.wire}" stroke-width="2"/>
    `, p.caption || 'Hình 3: Mạch phân cực Enhancement N-MOSFET bằng cầu phân áp');
  }

  // Sơ đồ kiến thức: Cấu trúc Hệ truyền động điện (Bài 2)
  function diagramDriveSystem() {
    return wrap(660, 210, `
      <rect x="16" y="24" width="110" height="54" rx="8" fill="#0d2b57" stroke="${S.gold}" stroke-width="2"/>
      <text x="71" y="48" text-anchor="middle" fill="${S.gold}" font-size="12" font-weight="700">NGUỒN ĐIỆN</text>
      <text x="71" y="64" text-anchor="middle" fill="${S.muted}" font-size="10">Lưới / Pin / DC Bus</text>
      <line x1="126" y1="51" x2="176" y2="51" stroke="${S.gold}" stroke-width="2.5" marker-end="url(#arr-gold)"/>
      <rect x="178" y="24" width="136" height="54" rx="8" fill="#0d2b57" stroke="${S.accent}" stroke-width="2"/>
      <text x="246" y="47" text-anchor="middle" fill="${S.accent}" font-size="12" font-weight="700">BỘ BIẾN ĐỔI</text>
      <text x="246" y="63" text-anchor="middle" fill="${S.muted}" font-size="10">AC-DC / DC-DC / VFD</text>
      <line x1="314" y1="51" x2="364" y2="51" stroke="${S.gold}" stroke-width="2.5" marker-end="url(#arr-gold)"/>
      <rect x="366" y="24" width="112" height="54" rx="8" fill="#0d2b57" stroke="${S.green}" stroke-width="2"/>
      <text x="422" y="48" text-anchor="middle" fill="${S.green}" font-size="12" font-weight="700">ĐỘNG CƠ</text>
      <text x="422" y="64" text-anchor="middle" fill="${S.muted}" font-size="10">DC / AC / Stepper</text>
      <line x1="478" y1="51" x2="528" y2="51" stroke="${S.green}" stroke-width="2.5" marker-end="url(#arr-cyan)"/>
      <rect x="530" y="24" width="114" height="54" rx="8" fill="#0d2b57" stroke="${S.text}" stroke-width="2"/>
      <text x="587" y="48" text-anchor="middle" fill="${S.text}" font-size="12" font-weight="700">TẢI CƠ KHÍ</text>
      <text x="587" y="64" text-anchor="middle" fill="${S.muted}" font-size="10">Bơm, Quạt, Băng tải</text>

      <rect x="16" y="132" width="132" height="54" rx="8" fill="rgba(56,189,248,0.1)" stroke="${S.accent}" stroke-width="1.8"/>
      <text x="82" y="155" text-anchor="middle" fill="${S.text}" font-size="11" font-weight="700">LỆNH ĐẶT</text>
      <text x="82" y="171" text-anchor="middle" fill="${S.muted}" font-size="10">Tốc độ / Mô-men / Vị trí</text>
      <line x1="148" y1="159" x2="184" y2="159" stroke="${S.accent}" stroke-width="2" marker-end="url(#arr-cyan)"/>
      <rect x="186" y="132" width="128" height="54" rx="8" fill="rgba(56,189,248,0.14)" stroke="${S.accent}" stroke-width="2"/>
      <text x="250" y="155" text-anchor="middle" fill="${S.accent}" font-size="12" font-weight="700">BỘ ĐIỀU KHIỂN</text>
      <text x="250" y="171" text-anchor="middle" fill="${S.muted}" font-size="10">MCU / DSP / PLC</text>
      <line x1="250" y1="132" x2="250" y2="82" stroke="${S.rose}" stroke-width="2" stroke-dasharray="4,3" marker-end="url(#arr-cyan)"/>
      <text x="258" y="110" fill="${S.rose}" font-size="10" font-weight="700">Gate Driver / Cách ly</text>
      <rect x="378" y="132" width="144" height="54" rx="8" fill="rgba(52,211,153,0.1)" stroke="${S.green}" stroke-width="1.8"/>
      <text x="450" y="155" text-anchor="middle" fill="${S.green}" font-size="12" font-weight="700">CẢM BIẾN PHẢN HỒI</text>
      <text x="450" y="171" text-anchor="middle" fill="${S.muted}" font-size="10">Encoder, Dòng, Áp, Nhiệt</text>
      <path d="M587,78 L587,159 L524,159" fill="none" stroke="${S.green}" stroke-width="2" marker-end="url(#arr-cyan)"/>
      <line x1="378" y1="159" x2="316" y2="159" stroke="${S.green}" stroke-width="2" marker-end="url(#arr-cyan)"/>
    `, 'Cấu trúc 2 nhánh (Động lực & Điều khiển) của Hệ truyền động điện');
  }

  // Sơ đồ kiến thức: Biến tần VFD 4 khối (Bài 14)
  function diagramVFD() {
    return wrap(660, 175, `
      <rect x="14" y="42" width="122" height="68" rx="8" fill="#0d2b57" stroke="${S.accent}" stroke-width="2"/>
      <text x="75" y="69" text-anchor="middle" fill="${S.accent}" font-size="12" font-weight="700">1. CHỈNH LƯU</text>
      <text x="75" y="86" text-anchor="middle" fill="${S.muted}" font-size="10">AC 50Hz → DC</text>
      <text x="75" y="100" text-anchor="middle" fill="${S.muted}" font-size="10">(Cầu Diode 3 pha)</text>
      <line x1="136" y1="76" x2="174" y2="76" stroke="${S.gold}" stroke-width="2.4" marker-end="url(#arr-gold)"/>
      <rect x="176" y="42" width="122" height="68" rx="8" fill="#0d2b57" stroke="${S.gold}" stroke-width="2"/>
      <text x="237" y="69" text-anchor="middle" fill="${S.gold}" font-size="12" font-weight="700">2. DC BUS / LINK</text>
      <text x="237" y="86" text-anchor="middle" fill="${S.muted}" font-size="10">Lọc phẳng tụ C</text>
      <text x="237" y="100" text-anchor="middle" fill="${S.muted}" font-size="10">&amp; Lưu trữ năng lượng</text>
      <line x1="298" y1="76" x2="336" y2="76" stroke="${S.gold}" stroke-width="2.4" marker-end="url(#arr-gold)"/>
      <rect x="338" y="42" width="136" height="68" rx="8" fill="#0d2b57" stroke="${S.rose}" stroke-width="2"/>
      <text x="406" y="69" text-anchor="middle" fill="${S.rose}" font-size="12" font-weight="700">3. NGHỊCH LƯU</text>
      <text x="406" y="86" text-anchor="middle" fill="${S.muted}" font-size="10">6 IGBT Cầu 3 pha</text>
      <text x="406" y="100" text-anchor="middle" fill="${S.muted}" font-size="10">Tạo PWM (V, f thay đổi)</text>
      <line x1="474" y1="76" x2="518" y2="76" stroke="${S.green}" stroke-width="2.4" marker-end="url(#arr-cyan)"/>
      <circle cx="576" cy="76" r="42" fill="#0d2b57" stroke="${S.green}" stroke-width="2.5"/>
      <text x="576" y="72" text-anchor="middle" fill="${S.green}" font-size="14" font-weight="800">M 3~</text>
      <text x="576" y="90" text-anchor="middle" fill="${S.muted}" font-size="10">V / f = const</text>
      <rect x="260" y="132" width="220" height="34" rx="6" fill="rgba(56,189,248,0.12)" stroke="${S.accent}" stroke-width="1.8"/>
      <text x="370" y="153" text-anchor="middle" fill="${S.text}" font-size="11" font-weight="700">4. KHỐI ĐIỀU KHIỂN (SPWM / V/f / Vector)</text>
      <line x1="406" y1="132" x2="406" y2="112" stroke="${S.accent}" stroke-width="2" marker-end="url(#arr-cyan)"/>
    `, 'Cấu trúc 4 khối cơ bản của Biến tần (VFD / Inverter)');
  }

  return {
    examFig1LDR,
    examFig1MOSFET,
    examFig1DOL,
    examFig1RectZener,
    examFig1PWM555,
    examFig2OpAmp,
    examFig2Diff,
    examFig2Summing,
    examFig3PNP,
    examFig3NPN,
    examFig3MOSFET,
    diagramDriveSystem,
    diagramVFD
  };
})();
