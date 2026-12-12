// Publication-grade Offline Math Typography & Auto-Subscript Formatter (ME2179)
window.MathFmt = (function () {
  function frac(num, den) {
    return `<span class="frac"><span class="num">${num}</span><span class="den">${den}</span></span>`;
  }
  function sqrt(rad) {
    return `<span class="sqrt"><span class="rad">${rad}</span></span>`;
  }
  function bar(x) {
    return `<span class="bar">${x}</span>`;
  }
  function integral(lo, hi) {
    return `<span class="op-lim"><span class="sym">∫</span><span class="lims"><span>${hi}</span><span>${lo}</span></span></span>`;
  }
  function sigma(lo = '', hi = '') {
    if (!lo && !hi) return `<span class="op-lim"><span class="sym">∑</span></span>`;
    return `<span class="op-lim"><span class="sym">∑</span><span class="lims"><span>${hi}</span><span>${lo}</span></span></span>`;
  }

  // Convert plain math tokens (V_in, V_CE(sat), R_DS(on), t_CQ(max), I_Δn, 10^-6, X̄) in text outside HTML tags
  function formatTextSegment(txt) {
    if (!txt) return txt;
    let s = txt;
    // 1. Combining overline characters with optional subscript: Q̄_3, Q̄_n, Ā, B̄, C̄, D̄ -> <span class="bar">X</span><sub>...</sub>
    s = s.replace(/([A-Za-z0-9])\u0304_([A-Za-z0-9À-ỹ\+\-−]+)/g, '<span class="bar">$1</span><sub>$2</sub>');
    s = s.replace(/\u0100_([A-Za-z0-9À-ỹ\+\-−]+)/g, '<span class="bar">A</span><sub>$1</sub>');
    s = s.replace(/([A-Za-z0-9])\u0304/g, '<span class="bar">$1</span>');
    s = s.replace(/\u0100/g, '<span class="bar">A</span>');
    // 2. Scientific notation & superscripts: 10^-6, 10^(-6), 2^N, 2^k, x^2
    s = s.replace(/([A-Za-z0-9\)\]])\^\(([−\-+]?[A-Za-z0-9]+)\)/g, (_, b, e) => `${b}<sup>${e.replace(/^-/, '−')}</sup>`);
    s = s.replace(/([A-Za-z0-9\)\]])\^([−\-+]?[A-Za-z0-9]+)/g, (_, b, e) => `${b}<sup>${e.replace(/^-/, '−')}</sup>`);
    // 3. Subscripts with parentheses/commas/Greek/Vietnamese/signs:
    //    V_in, V_CE(sat), R_DS(on), V_i−, V_GS(th), I_Δn, t_CQ(max), I_L,rms, I_T(RMS),max, (di/dt)_max, I_đm, V_+
    s = s.replace(/([A-Za-zα-ωΑ-Ω\)])_([A-Za-z0-9À-ỹΔδΦφΩµμ]+(?:,[A-Za-z0-9À-ỹ]+)*(?:\([A-Za-z0-9À-ỹ,\-\+−\s]+\))?(?:,[A-Za-z0-9À-ỹ]+)*(?:[\+\-−](?![A-Za-z0-9À-ỹ]))?)/g, '$1<sub>$2</sub>');
    s = s.replace(/([A-Za-zα-ωΑ-Ω\)])_([\+\-−])(?![A-Za-z0-9À-ỹ])/g, '$1<sub>$2</sub>');
    return s;
  }

  function format(html) {
    if (html == null) return '';
    const str = String(html);
    // Split preserving HTML tags so we NEVER modify tag names or attributes like id="p1_a"
    const parts = str.split(/(<[^>]+>)/g);
    let inCode = false;
    return parts.map(part => {
      if (part.startsWith('<')) {
        if (/^<code\b/i.test(part)) inCode = true;
        else if (/^<\/code>/i.test(part)) inCode = false;
        return part;
      }
      if (inCode) return part;
      return formatTextSegment(part);
    }).join('');
  }

  return { frac, sqrt, bar, integral, sigma, format };
})();
