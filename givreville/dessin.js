/* Le Mystère de Givreville — dessin du village (SVG), partagé par l'appli et le kit */
window.GVdraw = (() => {
  const D = window.GV;
  const shade = (hex, k) => {
    const n = parseInt(hex.slice(1), 16);
    const f = c => Math.max(0, Math.min(255, Math.round(c + (k < 0 ? c * k : (255 - c) * k))));
    return '#' + [n >> 16, (n >> 8) & 255, n & 255].map(f).map(c => c.toString(16).padStart(2, '0')).join('');
  };
  const pal = night => night ? {
    sky1: '#050d1f', sky2: '#1d3a6b', far: '#1a3358', cap: '#c8d8ee', back: '#c3d3e9', front: '#d8e4f3',
    wall: '#3c4c70', side: '#2a3758', win: '#ffd76a', snow: '#e4edf9', road: '#b2c3dc', tree: '#1f4a45', treeD: '#163733', ink: '#0b1830'
  } : {
    sky1: '#86c8f0', sky2: '#e6f5ff', far: '#cfe3f3', cap: '#ffffff', back: '#eef6fc', front: '#ffffff',
    wall: '#f7efe3', side: '#ddd0bd', win: '#bfe0f5', snow: '#ffffff', road: '#dbe8f3', tree: '#2f7a5f', treeD: '#23604a', ink: '#13233f'
  };

  // position de chaque maison : [x, y, échelle]
  const POS = { 2: [150, 305, .82], 4: [330, 288, .82], 6: [870, 320, .82], 7: [1050, 318, .82],
                1: [140, 580, 1.02], 3: [430, 584, 1.02], 5: [770, 586, 1.02], 8: [1060, 580, 1.02] };

  const tree = (x, y, s, p) => {
    const tier = (t, w, b) => `<path d="M0 ${-t} L${w} ${-b} L${-w} ${-b}Z" fill="${p.tree}"/><path d="M0 ${-t} L${w} ${-b} L0 ${-b}Z" fill="${p.treeD}"/><path d="M0 ${-t} L9 ${-t + 15} L4 ${-t + 12} L0 ${-t + 17} L-5 ${-t + 12} L-9 ${-t + 15}Z" fill="${p.snow}"/>`;
    return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="14" cy="2" rx="44" ry="7" fill="#0a2a55" opacity=".12"/><rect x="-6" y="-14" width="12" height="16" fill="#6b4a33"/>${tier(70, 50, 12)}${tier(98, 40, 42)}${tier(124, 30, 70)}</g>`;
  };

  const pill = (x, y, txt, bg, fg, line) => {
    const w = txt.length * 11 + 28;
    return `<g transform="translate(${x} ${y})"><rect x="${-w / 2}" y="-17" width="${w}" height="34" rx="17" fill="${bg}" stroke="${line || bg}" stroke-width="2"/><text y="7" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="20" fill="${fg}">${txt}</text></g>`;
  };

  const flake = (cx, cy, r) => [0, 60, 120].map(a => `<g transform="rotate(${a} ${cx} ${cy})"><line x1="${cx}" y1="${cy - r}" x2="${cx}" y2="${cy + r}"/><path d="M${cx - 10} ${cy - r + 4} L${cx} ${cy - r + 16} L${cx + 10} ${cy - r + 4} M${cx - 10} ${cy + r - 4} L${cx} ${cy + r - 16} L${cx + 10} ${cy + r - 4}" fill="none"/></g>`).join('');

  const house = (m, p, st) => {
    const [x, y, s] = POS[m.n];
    const roof = D.couleurs[m.echarpe], roofD = shade(roof, -.28), roofL = shade(roof, .18);
    let g = `<g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="34" cy="4" rx="104" ry="11" fill="#0a2a55" opacity=".13"/>
      <rect x="80" y="-168" width="16" height="52" fill="${p.side}"/><rect x="77" y="-172" width="22" height="8" rx="4" fill="${p.snow}"/>
      <path d="M60 0 L112 -20 L112 -98 L60 -80Z" fill="${p.side}"/>
      <path d="M76 -30 L96 -38 L96 -62 L76 -54Z" fill="${p.win}" opacity=".9"/>
      <rect x="-60" y="-80" width="120" height="80" fill="${p.wall}"/>
      <path d="M0 -142 L52 -162 L124 -100 L72 -80Z" fill="${roofD}"/>
      <path d="M-74 -78 L0 -142 L74 -78Z" fill="${roof}"/><path d="M-74 -78 L0 -142 L-8 -78Z" fill="${roofL}" opacity=".55"/>
      <path d="M-74 -78 L0 -142 L52 -162 L124 -100" fill="none" stroke="${p.snow}" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M-14 0 V-34 a14 14 0 0 1 28 0 V0Z" fill="#6b4a33"/>
      <rect x="-48" y="-62" width="24" height="22" rx="3" fill="${p.win}"/><rect x="24" y="-62" width="24" height="22" rx="3" fill="${p.win}"/>
      <circle cx="0" cy="-104" r="23" fill="#ffffff" stroke="${p.ink}" stroke-width="2.5"/>
      <text x="0" y="-93" text-anchor="middle" font-family="'Baloo 2', Nunito, sans-serif" font-weight="800" font-size="32" fill="#13233f">${m.n}</text>`;
    if (st && st.gel) g += `<rect x="-84" y="-184" width="216" height="190" rx="18" fill="#bfe8ff" opacity=".78"/><g stroke="#ffffff" stroke-width="7" stroke-linecap="round">${flake(24, -92, 58)}</g>`;
    g += '</g>';
    const name = m.nom.replace('L’Atelier de jouets', 'L’Atelier');
    g += pill(x + 24 * s, y + 24, name, '#ffffff', '#13233f', '#13233f');
    const top = y - 36 * s;
    if (st && st.etat === 'demasquee') g += pill(x + 24 * s, top, 'Farfadet !', '#d93a3a', '#ffffff');
    else if (st && st.etat === 'innocente') g += pill(x + 24 * s, top, st.label || 'Innocente', '#ffffff', '#13233f', '#13233f');
    else if (st && st.gel) g += pill(x + 24 * s, top, 'Gelée', '#e3f6ff', '#0f4e7a', '#6cb8e6');
    return g;
  };

  const star = (cx, cy, r) => {
    const pts = [];
    for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; pts.push((cx + rr * Math.cos(a)).toFixed(1) + ',' + (cy + rr * Math.sin(a)).toFixed(1)); }
    return pts.join(' ');
  };

  const mairie = (p, starOn) => {
    const slate = '#5b7096', slateD = '#465a7d';
    return `<g transform="translate(600 425)">
      <ellipse cx="30" cy="4" rx="170" ry="12" fill="#0a2a55" opacity=".13"/>
      ${starOn ? `<circle cx="0" cy="-352" r="70" fill="#fff2b8" opacity=".16"/><circle cx="0" cy="-352" r="50" fill="#fff2b8" opacity=".22"/><polygon points="${star(0, -352, 34)}" fill="#ffcf3a" stroke="#f0a500" stroke-width="3"/>`
               : `<polygon points="${star(0, -352, 34)}" fill="none" stroke="${p.snow}" stroke-width="3" stroke-dasharray="7 6" opacity=".8"/>`}
      <path d="M34 -136 L58 -146 L58 -276 L34 -268Z" fill="${p.side}"/>
      <rect x="-34" y="-268" width="68" height="134" fill="${p.wall}"/>
      <path d="M-46 -266 L0 -320 L46 -266Z" fill="${slate}"/><path d="M0 -320 L46 -266 L68 -276Z" fill="${slateD}"/>
      <path d="M-46 -266 L0 -320 L68 -276" fill="none" stroke="${p.snow}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M-12 -238 V-252 a12 12 0 0 1 24 0 V-238Z" fill="${p.win}"/>
      <circle cx="0" cy="-196" r="21" fill="#ffffff" stroke="#13233f" stroke-width="3"/><path d="M0 -196 V-210 M0 -196 L10 -190" stroke="#13233f" stroke-width="3" stroke-linecap="round"/>
      <path d="M110 0 L160 -22 L160 -120 L110 -110Z" fill="${p.side}"/>
      <rect x="-110" y="-110" width="220" height="110" fill="${p.wall}"/>
      <path d="M-122 -108 L122 -108 L100 -140 L-100 -140Z" fill="${slate}"/><path d="M122 -108 L172 -130 L150 -160 L100 -140Z" fill="${slateD}"/>
      <path d="M-100 -140 L100 -140 L150 -160" fill="none" stroke="${p.snow}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>
      ${[-92, -60, 34, 66].map(wx => `<rect x="${wx}" y="-92" width="26" height="34" rx="3" fill="${p.win}"/>`).join('')}
      ${[-34, 26].map(cx => `<rect x="${cx}" y="-62" width="8" height="62" fill="${p.side}"/>`).join('')}
      <path d="M-20 0 V-40 a20 20 0 0 1 40 0 V0Z" fill="#6b4a33"/>
    </g>`;
  };

  /* opts : { night, star (bool), statut: n => {gel, etat, label} } */
  const village = (opts = {}) => {
    const p = pal(opts.night);
    let r = 7, rnd = () => (r = (r * 16807) % 2147483647) / 2147483647;
    const peaks = [[120, 190], [360, 150], [620, 172], [900, 160], [1200, 170]];
    let s = `<svg viewBox="0 0 1200 640" preserveAspectRatio="${opts.fit || 'xMidYMid meet'}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Le village de Givreville, avec la mairie au centre, le quartier Nord sur la colline et le quartier Sud au premier plan">
      <defs><linearGradient id="gvsky${opts.night ? 'n' : 'd'}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.sky1}"/><stop offset="1" stop-color="${p.sky2}"/></linearGradient></defs>
      <rect width="1200" height="640" fill="url(#gvsky${opts.night ? 'n' : 'd'})"/>`;
    if (opts.night) {
      for (let i = 0; i < 34; i++) s += `<circle cx="${(rnd() * 1200).toFixed(0)}" cy="${(rnd() * 210).toFixed(0)}" r="${(rnd() * 1.8 + .8).toFixed(1)}" fill="#ffffff" opacity="${(rnd() * .5 + .4).toFixed(2)}"/>`;
      s += `<circle cx="1060" cy="92" r="40" fill="#f6f1d8"/><circle cx="1074" cy="84" r="9" fill="#e6dfbf"/><circle cx="1050" cy="104" r="6" fill="#e6dfbf"/>`;
    } else s += `<circle cx="1060" cy="92" r="48" fill="#fff6c9" opacity=".9"/>`;
    s += `<path d="M0 300 L120 190 L230 262 L360 150 L500 250 L620 172 L760 262 L900 160 L1040 242 L1200 170 L1200 380 L0 380Z" fill="${p.far}"/>`;
    s += peaks.map(([x, y]) => `<path d="M${x - 30} ${y + 27} L${x} ${y} L${x + 32} ${y + 30} L${x + 14} ${y + 22} L${x} ${y + 32} L${x - 14} ${y + 22}Z" fill="${p.cap}"/>`).join('');
    s += `<path d="M0 330 Q300 250 600 290 T1200 300 L1200 640 L0 640Z" fill="${p.back}"/>`;
    s += `<path d="M600 290 T1200 300 L1200 345 Q900 360 600 322Z" fill="#7fa6cc" opacity=".14"/>`;
    s += [[40, 330, .62], [462, 300, .5], [786, 312, .48], [1172, 318, .6]].map(t => tree(...t, p)).join('');
    const st = n => (opts.statut ? opts.statut(n) : null);
    s += [2, 4, 6, 7].map(n => house(D.maisons[n - 1], p, st(n))).join('');
    s += mairie(p, opts.star);
    s += `<path d="M0 478 Q300 418 600 452 T1200 444 L1200 640 L0 640Z" fill="${p.front}"/>`;
    s += `<path d="M640 640 C 650 560, 560 520, 612 452" fill="none" stroke="${p.road}" stroke-width="34" stroke-linecap="round"/>`;
    s += [[22, 612, .92], [292, 600, .82], [600, 626, .8], [925, 606, .85], [1188, 616, .9]].map(t => tree(...t, p)).join('');
    s += [1, 3, 5, 8].map(n => house(D.maisons[n - 1], p, st(n))).join('');
    const lab = opts.night ? ['#e4edf9', '#0b1830'] : ['#13233f', '#ffffff'];
    s += pill(612, 455, 'Mairie', ...lab);
    s += pill(236, 378, 'Quartier Nord', ...lab) + pill(612, 560, 'Quartier Sud', ...lab);
    return s + '</svg>';
  };

  const starIcon = (level, size = 40) => {
    const id = 'sc' + Math.random().toString(36).slice(2, 8);
    const h = 100 * level;
    return `<svg width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true"><defs><clipPath id="${id}"><polygon points="${star(50, 54, 46)}"/></clipPath></defs>
      <polygon points="${star(50, 54, 46)}" fill="#ffcf3a" opacity=".18"/>
      <rect x="0" y="${100 - h}" width="100" height="${h}" fill="#ffcf3a" clip-path="url(#${id})"/>
      <polygon points="${star(50, 54, 46)}" fill="none" stroke="#e09a00" stroke-width="5" stroke-linejoin="round"/></svg>`;
  };

  return { village, starIcon, shade };
})();
