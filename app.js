import { CANDIDATES, BY_ID } from './data.js?v=2';
import { NB_DEMI, NB_CHOIX, NB_FINAL, SHOW_START, POINTS } from './config.js?v=2';
import { openStore } from './store.js?v=2';

// ── Utilitaires ─────────────────────────────────────────────
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const on = (o) => Object.keys(o || {}).filter((k) => o[k]);
const slots = (v) => Array.from({ length: NB_FINAL }, (_, i) => (v && v[i]) || null);
const initials = (s) => String(s || '?').trim().split(/[\s-]+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
const LS = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch { /* indisponible */ } },
};
const RANKS = ['Miss France', '1re dauphine', '2e dauphine', '3e dauphine', '4e dauphine'];
const COLORS = ['#f0cf86', '#ff8fb8', '#8fd3ff', '#b9f18c', '#ffb77a', '#c9a6ff', '#7ce8d5', '#ffd6e8', '#f7f39a', '#ff9f8f'];
const ICON = {
  crown: '<svg viewBox="0 0 64 40" aria-hidden="true"><path d="M6 36 2 8l15 10L32 2l15 16 15-10-4 28z"/></svg>',
  pronos: '<svg viewBox="0 0 24 24"><path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/></svg>',
  direct: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M12 17v4"/></svg>',
  board: '<svg viewBox="0 0 24 24"><path d="M4 20V12h5v8M10 20V6h5v14M16 20v-6h4v6"/></svg>',
  regie: '<svg viewBox="0 0 24 24"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg>',
};

// ── État ────────────────────────────────────────────────────
let store = null;
let S = null; // données partagées : { players, results, admin }
let online = true;
let me = LS.get('mf2027.me');
const ui = {
  tab: LS.get('mf2027.tab') || 'pronos',
  step: 1,
  regie: LS.get('mf2027.regie') === '1',
  modal: null, // { type: 'player', id } | { type: 'confirm', text, act, id }
  drafts: {},
};

// ── Résultats et points ─────────────────────────────────────
function res() {
  const r = (S && S.results) || {};
  const q15 = r.q15 || {};
  const q5 = r.q5 || {};
  const final = slots(r.final);
  const done15 = !!r.done15;
  const done5 = !!r.done5;
  const n15 = on(q15).length;
  const n5 = on(q5).length;
  const locked = !!r.locked || n15 > 0 || done15;
  let stage = 'avant';
  if (final[0]) stage = 'fin';
  else if (done5) stage = 'resultats';
  else if (done15) stage = 'finale';
  else if (locked) stage = 'demi';
  const anyFinal = final.some(Boolean);
  // Top 5 modifiable : jusqu'à la 1re finaliste, puis de nouveau (dans l'ordre des 5 finalistes) jusqu'à la 1re dauphine annoncée
  const reorder = n5 === NB_FINAL && !anyFinal;
  const top5Locked = anyFinal || (n5 > 0 && !reorder);
  return { q15, q5, final, done15, done5, n15, n5, locked, reorder, top5Locked, stage };
}
function isOut(cid, R = res()) {
  return (R.done15 && !R.q15[cid]) || ((R.done5 || R.n5 === NB_FINAL) && !R.q5[cid]);
}
function players() {
  return Object.entries((S && S.players) || {})
    .filter(([, p]) => p && p.name)
    .map(([id, p]) => ({ id, ...p, top15: on(p.top15).filter((c) => BY_ID[c]), top5: slots(p.top5), top5f: p.top5f ? slots(p.top5f) : null }));
}
function score(p, R = res()) {
  const demi = p.top15.filter((c) => R.q15[c]).length;
  const base = p.top5f || p.top5; // top 5 figé à l'annonce des finalistes
  const fin = base.filter((c) => c && R.q5[c]).length;
  const mf = !!(R.final[0] && p.top5[0] === R.final[0]);
  let dau = 0;
  for (let i = 1; i < NB_FINAL; i++) if (R.final[i] && p.top5[i] === R.final[i]) dau++;
  const total = demi * POINTS.demi + fin * POINTS.finale + (mf ? POINTS.missFrance : 0) + dau * POINTS.dauphine;
  // points encore possibles
  let maybe = 0;
  if (!R.done15) maybe += Math.min(NB_DEMI - R.n15, p.top15.filter((c) => !R.q15[c]).length) * POINTS.demi;
  if (!R.done5) maybe += Math.min(NB_FINAL - R.n5, base.filter((c) => c && !R.q5[c] && !isOut(c, R)).length) * POINTS.finale;
  p.top5.forEach((c, i) => {
    if (c && !R.final[i] && !isOut(c, R) && !R.final.includes(c)) maybe += i === 0 ? POINTS.missFrance : POINTS.dauphine;
  });
  return { demi, fin, mf, dau, total, max: total + maybe };
}
function leaderboard() {
  const R = res();
  const rows = players().map((p) => ({ p, s: score(p, R) }))
    .sort((a, b) => b.s.total - a.s.total || b.s.max - a.s.max || a.p.name.localeCompare(b.p.name, 'fr'));
  rows.forEach((r, i) => { r.rank = i > 0 && rows[i - 1].s.total === r.s.total ? rows[i - 1].rank : i + 1; });
  return rows;
}

// ── Morceaux d'interface ────────────────────────────────────
function av(p, cls = '') {
  return `<span class="av ${cls}" style="background:${esc(p.color || COLORS[0])}" aria-hidden="true">${esc(initials(p.name))}</span>`;
}
function photo(c) {
  return `<span class="ph"><img src="${esc(c.photo)}" alt="" loading="lazy" referrerpolicy="no-referrer"><span class="ini">${esc(initials(c.name))}</span><span class="sash">Miss ${esc(c.region)}</span></span>`;
}
function card(c, o = {}) {
  const tag = o.act ? 'button' : 'div';
  const attrs = o.act ? ` type="button" data-act="${o.act}" data-id="${c.id}" aria-pressed="${!!o.sel}"` : '';
  const cls = ['cand', o.sel && 'sel', o.out && 'out', o.dim && 'dim'].filter(Boolean).join(' ');
  let fans = '';
  if (o.fans) {
    const f = o.fans;
    fans = `<span class="fans">${f.slice(0, 5).map((p) => av(p)).join('')}${f.length > 5 ? `<span class="more">+${f.length - 5}</span>` : ''}${f.length ? '' : '<span class="meta">Aucun fan</span>'}</span>`;
  }
  return `<${tag} class="${cls}"${attrs}>${photo(c).replace('</span></span>', `</span>${o.badge || ''}</span>`)}
    <span class="info"><span class="nm">${esc(c.name)}</span>${o.meta === false ? '' : `<span class="meta">${c.age} ans · ${esc(c.city)}</span>`}${fans}</span></${tag}>`;
}
function badge(text, cls = '') { return `<span class="badge ${cls}">${text}</span>`; }
function fansOf(cid, list) { return list.filter((p) => p.top15.includes(cid)); }

function header() {
  const p = me && S.players && S.players[me];
  const net = store.mode === 'firebase' ? `<span class="net ${online ? '' : 'off'}" title="${online ? 'Connecté' : 'Hors ligne'}"></span>` : '';
  return `${store.mode === 'demo' ? '<div class="demo">Mode démo : les données restent sur cet appareil (Firebase pas encore configuré)</div>' : ''}
  <header class="top">
    <div class="brand">${ICON.crown}<span>Miss France 2027 <small>en famille</small></span></div>
    ${p ? `<button class="me" type="button" data-act="profile">${av(p)}<span>${esc(p.name)}</span>${net}</button>` : net}
  </header>`;
}

function countdown() {
  const ms = new Date(SHOW_START) - Date.now();
  if (ms <= 0) return "C'est parti, l'émission a commencé !";
  const h = Math.floor(ms / 3.6e6);
  const d = Math.floor(h / 24);
  if (d >= 1) return `Début dans ${d} jour${d > 1 ? 's' : ''} et ${h % 24} h`;
  const m = Math.floor((ms % 3.6e6) / 6e4);
  return `Début dans ${h ? h + ' h ' : ''}${m} min`;
}
function banner() {
  const R = res();
  let t = '';
  let s = '';
  let win = false;
  if (R.stage === 'avant') { t = 'Fais tes pronos !'; s = `<span id="countdown">${countdown()}</span> · samedi 21h10 sur TF1. Ils se verrouillent à l'annonce des demi-finalistes.`; }
  if (R.stage === 'demi') { t = `Annonce des ${NB_DEMI} demi-finalistes : ${R.n15}/${NB_DEMI}`; s = `Tes ${NB_CHOIX} choix sont verrouillés, mais tu peux encore changer ton top ${NB_FINAL} dans « Mes pronos ».`; }
  if (R.stage === 'finale') { t = `Annonce des ${NB_FINAL} finalistes : ${R.n5}/${NB_FINAL}`; s = R.reorder ? `Refais ton classement des ${NB_FINAL} finalistes dans « Mes pronos » avant le verdict !` : R.n5 ? `${NB_DEMI - NB_FINAL} miss vont encore quitter la scène.` : `Dernière chance pour changer ton top ${NB_FINAL} dans « Mes pronos » avant l'annonce des finalistes !`; }
  if (R.stage === 'resultats') {
    const filled = R.final.filter(Boolean).length;
    t = filled ? `${RANKS[NB_FINAL - filled]} : ${esc(BY_ID[R.final[NB_FINAL - filled]].name)}` : 'Le verdict approche…';
    s = R.reorder ? `Dernière chance : refais ton classement des ${NB_FINAL} finalistes dans « Mes pronos » !` : 'Plus que quelques instants avant le couronnement.';
  }
  if (R.stage === 'fin') { const c = BY_ID[R.final[0]]; win = true; t = `Miss France 2027 : ${esc(c.name)}`; s = `Miss ${esc(c.region)}. Découvre le podium de la famille !`; }
  return `<div class="banner ${win ? 'win' : ''}"><div>${ICON.crown}<div><b>${t}</b><span class="muted">${s}</span></div></div></div>`;
}

function tabbar() {
  const tabs = [['pronos', 'Mes pronos'], ['direct', 'En direct'], ['board', 'Classement']];
  if (ui.regie) tabs.push(['regie', 'Régie']);
  return `<nav class="tabs" aria-label="Sections">${tabs.map(([k, l]) => `<button type="button" class="tab ${ui.tab === k ? 'on' : ''}" data-act="tab" data-id="${k}" ${ui.tab === k ? 'aria-current="page"' : ''}>${ICON[k]}${l}</button>`).join('')}</nav>`;
}

// ── Écran d'inscription ─────────────────────────────────────
function joinScreen() {
  const list = players();
  const faces = ['bretagne', 'guadeloupe', 'provence', 'reunion', 'alsace'].map((id) => BY_ID[id]);
  const rot = [-22, -11, 0, 11, 22];
  const fan = faces.map((c, i) => photo(c).replace('loading="lazy"', 'loading="eager"').replace('class="ph"', `class="ph" style="transform:translateX(${(i - 2) * 40}%) rotate(${rot[i]}deg);z-index:${i === 2 ? 3 : i === 1 || i === 3 ? 2 : 1}"`)).join('');
  return `<div class="join">
    <div class="fan" aria-hidden="true">${fan}</div>
    <div style="display:grid;gap:10px">
      <h1>Qui sera <em>Miss France 2027</em> ?</h1>
      <p class="muted">Samedi 12 décembre, 21h10 sur TF1. Choisis ${NB_CHOIX} miss pour la demi-finale et ton top ${NB_FINAL} parmi les 31 candidates. Le meilleur pronostiqueur de la famille monte sur le podium.</p>
    </div>
    <form class="panel" data-form="join">
      <label for="f-name"><b>Ton prénom</b></label>
      <input id="f-name" class="field" maxlength="20" autocomplete="given-name" placeholder="Prénom ou surnom" value="${esc(ui.drafts['f-name'] || '')}" required>
      <button class="btn" type="submit">Je participe</button>
    </form>
    ${list.length ? `<div style="display:grid;gap:10px"><p><b>Déjà inscrit ?</b> <span class="muted">Touche ton prénom pour reprendre ton profil.</span></p>
      <div class="chips">${list.map((p) => `<button type="button" class="chip" data-act="claim" data-id="${esc(p.id)}">${av(p)}${esc(p.name)}</button>`).join('')}</div></div>` : ''}
  </div>`;
}

// ── Onglet : Mes pronos ─────────────────────────────────────
function pronosTab() {
  const R = res();
  const p = players().find((x) => x.id === me);
  if (R.locked) return myLocked(p, R);
  const n15 = p.top15.length;
  const n5 = p.top5.filter(Boolean).length;
  const steps = `<div class="steps">
    <button type="button" class="step ${ui.step === 1 ? 'on' : ''} ${n15 === NB_CHOIX ? 'ok' : ''}" data-act="step" data-id="1"><b>1. Mes ${NB_CHOIX} miss</b><span>${n15}/${NB_CHOIX} choisies</span></button>
    <button type="button" class="step ${ui.step === 2 ? 'on' : ''} ${n5 === NB_FINAL ? 'ok' : ''}" data-act="step" data-id="2"><b>2. Mon top ${NB_FINAL}</b><span>${n5}/${NB_FINAL} placées</span></button>
  </div>`;
  if (ui.step === 1) {
    return `<section>${steps}
      <div class="sec-h"><h2>Choisis tes ${NB_CHOIX} miss pour la demi-finale</h2><span class="muted small">Touche une miss pour l'ajouter ou la retirer.</span></div>
      <div class="grid">${CANDIDATES.map((c) => card(c, { act: 'pick', sel: p.top15.includes(c.id), badge: p.top15.includes(c.id) ? badge('✓') : '' })).join('')}</div>
      <div class="sticky-cta"><button class="btn ${n15 === NB_CHOIX ? 'gold' : ''}" type="button" data-act="step" data-id="2">${n15 === NB_CHOIX ? `Suivant : mon top ${NB_FINAL}` : `${n15}/${NB_CHOIX} choisies`}</button></div>
    </section>`;
  }
  const mine = p.top15.map((id) => BY_ID[id]).sort((a, b) => a.region.localeCompare(b.region, 'fr'));
  return `<section>${steps}
    <div class="sec-h"><h2>Ton top ${NB_FINAL}</h2><span class="muted small">Touche une miss pour la placer à la première place libre. Touche une place pour la vider.</span></div>
    <div class="slots">${p.top5.map((cid, i) => slot(i, cid, 'unslot')).join('')}</div>
    ${n5 === NB_FINAL && n15 === NB_CHOIX ? `<p class="panel"><b>Pronos complets.</b> <span class="muted">Tu peux encore les modifier jusqu'à l'annonce des demi-finalistes.</span></p>` : ''}
    ${mine.length ? `<div class="grid sm">${mine.map((c) => { const i = p.top5.indexOf(c.id); return card(c, { act: 'place', sel: i >= 0, dim: i >= 0, badge: i >= 0 ? badge(i === 0 ? ICON.crown : i === 1 ? '1re' : i + 'e', 'l') : '', meta: false }); }).join('')}</div>`
      : `<p class="panel muted">Commence par choisir tes ${NB_CHOIX} miss à l'étape 1.</p>`}
  </section>`;
}
function slot(i, cid, act, mark = '', empty = 'Pas de choix') {
  const c = cid && BY_ID[cid];
  const inner = c
    ? `<span class="th">${photo(c)}</span><span class="who"><b>${esc(c.name)}</b><small>Miss ${esc(c.region)}</small></span>${mark}`
    : `<span class="who muted">${act ? 'Place libre' : empty}</span>`;
  const cls = `slot ${c ? 'full' : ''} ${i === 0 ? 'first' : ''}`;
  return act
    ? `<button type="button" class="${cls}" data-act="${act}" data-id="${i}"><span class="rk">${RANKS[i]}</span>${inner}</button>`
    : `<div class="${cls}"><span class="rk">${RANKS[i]}</span>${inner}</div>`;
}
function picksView(p, R, noSlots = false) {
  const s = score(p, R);
  const marks = p.top5.map((cid, i) => {
    if (!cid) return '';
    if (R.final[i]) return R.final[i] === cid ? `<span class="mark ok">+${i === 0 ? POINTS.missFrance : POINTS.dauphine} pts</span>` : '<span class="mark ko">raté</span>';
    if (isOut(cid, R)) return '<span class="mark ko">éliminée</span>';
    if (R.q5[cid]) return '<span class="mark ok">finaliste</span>';
    return '';
  });
  const top15 = p.top15.map((id) => BY_ID[id]).sort((a, b) => a.region.localeCompare(b.region, 'fr'));
  return `<div class="panel"><div class="row" style="justify-content:space-between"><b style="font-family:var(--serif);font-size:30px">${s.total} pts</b><span class="muted small">encore ${s.max - s.total} pts possibles</span></div>
    <span class="muted small">Demi-finalistes trouvées : ${s.demi}/${NB_DEMI} · Finalistes : ${s.fin}/${NB_FINAL} · Miss France : ${s.mf ? 'oui !' : R.final[0] ? 'non' : 'en attente'} · Dauphines exactes : ${s.dau}</span></div>
    ${noSlots ? '' : `<div class="slots">${p.top5.map((cid, i) => slot(i, cid, null, marks[i])).join('')}</div>`}
    <h3 style="font-size:22px">Les ${NB_CHOIX} miss choisies pour la demi-finale</h3>
    ${top15.length ? `<div class="grid sm">${top15.map((c) => card(c, { out: R.done15 && !R.q15[c.id], meta: false, badge: R.q15[c.id] ? badge('✓') : isOut(c.id, R) ? badge('✗', 'x') : badge('…', 'wait') })).join('')}</div>` : '<p class="muted">Aucune.</p>'}`;
}
function myLocked(p, R) {
  if (R.top5Locked) return `<section><div class="sec-h"><h2>Mes pronos</h2><span class="muted small">Verrouillés.</span></div>${picksView(p, R)}</section>`;
  const rk = (i) => (i === 0 ? ICON.crown : i === 1 ? '1re' : i + 'e');
  if (R.reorder) {
    const fin = CANDIDATES.filter((c) => R.q5[c.id]);
    return `<section><div class="sec-h"><h2>Ton classement des ${NB_FINAL} finalistes</h2><span class="muted small">Refais ton ordre avant le verdict : il compte pour Miss France (+${POINTS.missFrance}) et les dauphines (+${POINTS.dauphine}). Tes points de finalistes restent calculés sur ton top ${NB_FINAL} d'avant l'annonce. Touche une place pour la vider, puis touche une finaliste pour la placer.</span></div>
      <div class="slots">${p.top5.map((cid, i) => slot(i, cid, 'unslot', cid && !R.q5[cid] ? '<span class="mark ko">éliminée</span>' : '')).join('')}</div>
      <div class="row"><button class="btn ghost" type="button" data-act="clear5">Tout effacer et recommencer</button></div>
      <div class="grid sm">${fin.map((c) => { const i = p.top5.indexOf(c.id); return card(c, { act: 'place', sel: i >= 0, dim: i >= 0, meta: false, badge: i >= 0 ? badge(rk(i), 'l') : '' }); }).join('')}</div></section>
      <section><div class="sec-h"><h2>Mes points</h2></div>${picksView(p, R, true)}</section>`;
  }
  // Top 5 encore modifiable, parmi les miss toujours en course
  const elig = CANDIDATES.filter((c) => !isOut(c.id, R))
    .sort((a, b) => (R.q15[b.id] ? 1 : 0) - (R.q15[a.id] ? 1 : 0) || a.region.localeCompare(b.region, 'fr'));
  return `<section><div class="sec-h"><h2>Change ton top ${NB_FINAL}</h2><span class="muted small">Tes ${NB_CHOIX} choix sont verrouillés, mais ton top ${NB_FINAL} reste modifiable jusqu'à l'annonce de la première finaliste. Touche une place pour la vider, puis touche une miss pour la placer.</span></div>
    <div class="slots">${p.top5.map((cid, i) => slot(i, cid, 'unslot', cid && isOut(cid, R) ? '<span class="mark ko">éliminée</span>' : '')).join('')}</div>
    <div class="grid sm">${elig.map((c) => { const i = p.top5.indexOf(c.id); return card(c, { act: 'place', sel: i >= 0, dim: i >= 0, meta: false, badge: (i >= 0 ? badge(rk(i), 'l') : '') + (R.q15[c.id] ? badge('✓') : badge('…', 'wait')) }); }).join('')}</div>
    <p class="muted small">✓ = qualifiée pour la demi-finale · … = pas encore annoncée</p></section>
    <section><div class="sec-h"><h2>Mes points</h2></div>${picksView(p, R, true)}</section>`;
}

// ── Onglet : En direct ──────────────────────────────────────
function directTab() {
  const R = res();
  const list = players();
  const fc = (c, extra = {}) => card(c, { fans: fansOf(c.id, list), ...extra });
  const byOrder = (m) => on(m).filter((id) => BY_ID[id]).sort((a, b) => m[a] - m[b]).map((id) => BY_ID[id]);
  const outs = CANDIDATES.filter((c) => isOut(c.id, R));
  const outBlock = outs.length ? `<details class="outs"><summary>Éliminées (${outs.length})</summary><div class="grid sm">${outs.map((c) => fc(c, { out: true, meta: false })).join('')}</div></details>` : '';
  if (R.stage === 'avant') {
    const sorted = [...CANDIDATES].sort((a, b) => fansOf(b.id, list).length - fansOf(a.id, list).length || a.region.localeCompare(b.region, 'fr'));
    return `<section><div class="sec-h"><h2>Les chouchous de la famille</h2><span class="muted small">Les 31 candidates, de la plus choisie à la moins choisie par la famille.</span></div>
      <div class="grid">${sorted.map((c) => fc(c, { badge: fansOf(c.id, list).length ? badge('♥ ' + fansOf(c.id, list).length) : '' })).join('')}</div></section>`;
  }
  if (R.stage === 'demi') {
    const q = byOrder(R.q15);
    const wait = CANDIDATES.filter((c) => !R.q15[c.id]);
    return `<section><div class="sec-h"><h2>Qualifiées · ${q.length}/${NB_DEMI}</h2><span class="muted small">Dans l'ordre de l'annonce.</span></div>
      ${q.length ? `<div class="grid">${q.map((c, i) => fc(c, { sel: true, badge: badge(i + 1) })).join('')}</div>` : '<p class="panel muted">Aucune miss annoncée pour l\'instant.</p>'}</section>
      <section><div class="sec-h"><h2>Encore en attente</h2><span class="muted small">${wait.length} candidates</span></div><div class="grid sm">${wait.map((c) => fc(c, { meta: false })).join('')}</div></section>`;
  }
  if (R.stage === 'finale') {
    const q = byOrder(R.q5);
    const wait = CANDIDATES.filter((c) => R.q15[c.id] && !R.q5[c.id]);
    return `<section><div class="sec-h"><h2>Finalistes · ${q.length}/${NB_FINAL}</h2></div>
      ${q.length ? `<div class="grid">${q.map((c) => fc(c, { sel: true })).join('')}</div>` : '<p class="panel muted">Les finalistes vont être annoncées.</p>'}</section>
      <section><div class="sec-h"><h2>Encore en lice</h2><span class="muted small">${wait.length} demi-finalistes</span></div><div class="grid">${wait.map((c) => fc(c)).join('')}</div></section>${outBlock}`;
  }
  const w = R.final[0] && BY_ID[R.final[0]];
  const rest = CANDIDATES.filter((c) => R.q5[c.id] && !R.final.includes(c.id));
  return `${w ? `<div class="winner">${photo(w)}<div style="display:grid;gap:6px">${ICON.crown}<h2>${esc(w.name)}</h2><p class="muted">Miss ${esc(w.region)}, ${w.age} ans, est élue Miss France 2027.</p>
      <p class="small">${fansOf(w.id, list).length ? 'Choisie par : ' + fansOf(w.id, list).map((p) => esc(p.name)).join(', ') : "Personne dans la famille ne l'avait choisie !"}</p></div></div>` : ''}
    <section><div class="sec-h"><h2>Le classement officiel</h2></div><div class="slots">${R.final.map((cid, i) => slot(i, cid, null, '', 'À annoncer')).join('')}</div>
    ${rest.length ? `<div class="grid sm">${rest.map((c) => fc(c, { meta: false })).join('')}</div>` : ''}</section>${outBlock}`;
}

// ── Onglet : Classement ─────────────────────────────────────
function boardTab() {
  const R = res();
  const rows = leaderboard();
  const lines = (rs) => rs.map((r) => `<button type="button" class="line ${r.p.id === me ? 'me-line' : ''}" data-act="view" data-id="${esc(r.p.id)}">
      <span class="pos">${r.rank}</span>${av(r.p)}
      <span><span class="nm2" style="display:block">${esc(r.p.name)}</span><span class="det">${R.locked ? `${r.s.demi}/${NB_DEMI} demi · ${r.s.fin}/${NB_FINAL} finale${r.s.mf ? ' · Miss France !' : ''}` : progress(r.p)}</span></span>
      <span class="pts">${r.s.total}<small>${R.stage === 'fin' || !R.locked ? 'pts' : `max ${r.s.max}`}</small></span></button>`).join('');
  let html = '';
  if (R.stage === 'fin' && rows.length) {
    const top = [rows.find((r) => r.rank === 2) || rows[1], rows[0], rows.find((r) => r.rank === 3) || rows[2]];
    const pod = (r, k) => r ? `<div class="pod p${k}">${av(r.p, 'lg')}<span class="nm2">${esc(r.p.name)}</span><span class="pts">${r.s.total} pts</span><div class="stand">${r.rank}</div></div>` : '<div></div>';
    html += `<section><div class="sec-h"><h2>Le podium de la famille</h2></div><div class="podium">${pod(top[0], 2)}${pod(top[1], 1)}${pod(top[2], 3)}</div></section>`;
  }
  html += `<section><div class="sec-h"><h2>${R.stage === 'fin' ? 'Classement final' : R.locked ? 'Classement en direct' : 'Les participants'}</h2>
      <span class="muted small">${R.locked ? 'Touche un nom pour voir ses pronos.' : 'Les pronos de chacun seront dévoilés à l\'annonce des demi-finalistes.'}</span></div>
    ${rows.length ? `<div class="board">${lines(rows)}</div>` : '<p class="panel muted">Personne n\'est encore inscrit.</p>'}</section>
    <section class="panel"><b>Barème</b><span class="muted small">+${POINTS.demi} pt par demi-finaliste trouvée · +${POINTS.finale} pts par finaliste trouvée dans ton top ${NB_FINAL} · +${POINTS.missFrance} pts si tu as trouvé Miss France · +${POINTS.dauphine} pts par dauphine à la bonne place.</span>
    ${ui.regie ? '' : '<button type="button" class="btn ghost" data-act="regie-open">Espace régie (résultats)</button>'}</section>`;
  return html;
}
function progress(p) {
  const n15 = p.top15.length;
  const n5 = p.top5.filter(Boolean).length;
  return n15 === NB_CHOIX && n5 === NB_FINAL ? 'Pronos complets ✓' : `En cours : ${n15}/${NB_CHOIX} et top ${n5}/${NB_FINAL}`;
}

// ── Onglet : Régie ──────────────────────────────────────────
function regieTab() {
  const R = res();
  let html = '';
  const tools = `<section class="panel"><b>Participants</b>
    ${players().map((p) => `<div class="row" style="justify-content:space-between">${av(p)}<span style="flex:1">${esc(p.name)}</span><button class="btn danger" type="button" data-act="r-del" data-id="${esc(p.id)}">Supprimer</button></div>`).join('') || '<span class="muted">Aucun.</span>'}
    <div class="row">${!R.locked ? '<button class="btn ghost" type="button" data-act="r-lock">Verrouiller les pronos maintenant</button>' : ''}
    ${R.locked && !R.n15 && !R.done15 ? '<button class="btn ghost" type="button" data-act="r-unlock">Déverrouiller les pronos</button>' : ''}
    <button class="btn danger" type="button" data-act="r-reset">Effacer tous les résultats</button>
    <button class="btn ghost" type="button" data-act="regie-exit">Quitter la régie</button></div></section>`;
  if (!R.done15) {
    html = `<section><div class="sec-h"><h2>Demi-finalistes : ${R.n15}/${NB_DEMI}</h2><span class="muted small">Touche chaque miss au moment où elle est appelée. La première touche verrouille les pronos de tout le monde.</span></div>
      <div class="grid sm">${CANDIDATES.map((c) => card(c, { act: 'r-q15', sel: !!R.q15[c.id], meta: false, badge: R.q15[c.id] ? badge(R.q15[c.id]) : '' })).join('')}</div>
      <div class="sticky-cta"><button class="btn gold" type="button" data-act="r-done15" ${R.n15 === NB_DEMI ? '' : 'disabled'}>Valider les ${NB_DEMI} (les autres sont éliminées)</button></div></section>`;
  } else if (!R.done5) {
    const q = CANDIDATES.filter((c) => R.q15[c.id]);
    html = `<section><div class="sec-h"><h2>Finalistes : ${R.n5}/${NB_FINAL}</h2><span class="muted small">Touche chaque finaliste annoncée. La première touche verrouille le top 5 de tout le monde.</span></div>
      <div class="grid sm">${q.map((c) => card(c, { act: 'r-q5', sel: !!R.q5[c.id], meta: false, badge: R.q5[c.id] ? badge(R.q5[c.id]) : '' })).join('')}</div>
      <div class="row"><button class="btn gold" type="button" data-act="r-done5" ${R.n5 === NB_FINAL ? '' : 'disabled'}>Valider les ${NB_FINAL} finalistes</button>
      <button class="btn ghost" type="button" data-act="r-undo15">Retour aux demi-finalistes</button></div></section>`;
  } else {
    const order = Array.from({ length: NB_FINAL }, (_, i) => NB_FINAL - 1 - i);
    const next = order.find((i) => !R.final[i]);
    const left = CANDIDATES.filter((c) => R.q5[c.id] && !R.final.includes(c.id));
    html = `<section><div class="sec-h"><h2>${next === undefined ? 'Résultats complets' : next === 0 ? 'Qui est Miss France 2027 ?' : `Qui est la ${RANKS[next]} ?`}</h2>
      <span class="muted small">Les dauphines sont annoncées de la 4e à la 1re, puis Miss France. La première annonce verrouille les classements de tout le monde.</span></div>
      ${next !== undefined ? `<div class="grid sm">${left.map((c) => card(c, { act: 'r-final', meta: false })).join('')}</div>` : ''}
      <div class="slots">${R.final.map((cid, i) => slot(i, cid, null, '', 'À annoncer')).join('')}</div>
      <div class="row">${R.final.some(Boolean) ? '<button class="btn ghost" type="button" data-act="r-final-undo">Annuler la dernière annonce</button>' : '<button class="btn ghost" type="button" data-act="r-undo5">Retour aux finalistes</button>'}</div></section>`;
  }
  return html + tools;
}
function regieLogin() {
  const has = !!(S.admin && S.admin.code);
  return `<form class="panel" data-form="${has ? 'regie-login' : 'regie-create'}">
    <h3 style="font-size:24px">Espace régie</h3>
    <p class="muted small">${has ? 'Entre le code de la régie pour saisir les résultats pendant l\'émission.' : 'Crée un code (4 chiffres ou plus) que toi seul connaîtras : il protège la saisie des résultats.'}</p>
    <input id="f-code" class="field" inputmode="numeric" autocomplete="off" minlength="4" maxlength="12" placeholder="Code" value="${esc(ui.drafts['f-code'] || '')}" required>
    <div class="row"><button class="btn gold" type="submit">${has ? 'Entrer' : 'Créer le code'}</button><button class="btn ghost" type="button" data-act="close">Annuler</button></div>
  </form>`;
}

// ── Fenêtres ────────────────────────────────────────────────
function modal() {
  const m = ui.modal;
  if (!m) return '';
  let body = '';
  if (m.type === 'player') {
    const R = res();
    const p = players().find((x) => x.id === m.id);
    if (!p) { ui.modal = null; return ''; }
    body = `<div class="row">${av(p, 'lg')}<h2 style="flex:1">${esc(p.name)}</h2><button class="btn ghost" type="button" data-act="close">Fermer</button></div>
      ${R.locked || p.id === me ? picksView(p, R) : `<p class="muted">${esc(progress(p))}. Ses pronos restent secrets jusqu'à l'annonce des demi-finalistes.</p>`}`;
  }
  if (m.type === 'profile') {
    body = `<h2>Changer de joueur ?</h2><p class="muted">Tes pronos restent enregistrés. Tu pourras revenir en touchant ton prénom sur l'écran d'accueil.</p>
      <div class="row"><button class="btn" type="button" data-act="logout">Changer de joueur</button><button class="btn ghost" type="button" data-act="close">Annuler</button></div>`;
  }
  if (m.type === 'confirm') {
    body = `<h2>${esc(m.title)}</h2><p class="muted">${esc(m.text)}</p>
      <div class="row"><button class="btn" type="button" data-act="confirm-yes">Confirmer</button><button class="btn ghost" type="button" data-act="close">Annuler</button></div>`;
  }
  if (m.type === 'regie') body = regieLogin();
  return `<div class="modal" data-act="backdrop"><div class="sheet" role="dialog" aria-modal="true">${body}</div></div>`;
}
let toastTimer;
function toast(msg) {
  let t = $('.toast');
  if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.append(t); }
  t.textContent = msg;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.remove(), 2600);
}

// ── Rendu ───────────────────────────────────────────────────
function render() {
  const app = $('#app');
  if (!S) return;
  const a = document.activeElement;
  const focus = a && a.id && a.tagName === 'INPUT' ? { id: a.id, s: a.selectionStart, e: a.selectionEnd } : null;
  const p = me && S.players && S.players[me];
  if (ui.tab === 'regie' && !ui.regie) ui.tab = 'pronos';
  if (!p) {
    app.innerHTML = header() + joinScreen() + modal();
  } else {
    const view = { pronos: pronosTab, direct: directTab, board: boardTab, regie: regieTab }[ui.tab] || pronosTab;
    app.innerHTML = header() + banner() + `<main>${view()}</main>` + tabbar() + modal();
  }
  if (focus) {
    const el = document.getElementById(focus.id);
    if (el) { el.focus(); try { el.setSelectionRange(focus.s, focus.e); } catch { /* type sans sélection */ } }
  }
}

// ── Actions ─────────────────────────────────────────────────
function write(p) {
  return Promise.resolve(p).catch((err) => { console.error(err); toast("Oups, l'enregistrement a échoué. Vérifie la connexion."); });
}
function newId() { return 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }

function join(name) {
  name = name.trim().replace(/\s+/g, ' ').slice(0, 20);
  if (!name) return;
  const same = players().find((p) => p.name.toLowerCase() === name.toLowerCase());
  if (same) { me = same.id; toast(`Re-bonjour ${same.name} !`); } else {
    me = newId();
    const color = COLORS[players().length % COLORS.length];
    write(store.set('players/' + me, { name, color, created: Date.now() }));
    toast(`Bienvenue ${name} !`);
  }
  LS.set('mf2027.me', me);
  ui.drafts['f-name'] = '';
  ui.tab = 'pronos'; ui.step = 1;
  render();
}

function pick(cid) {
  const R = res();
  if (R.locked) return toast('Les pronos sont verrouillés.');
  const p = players().find((x) => x.id === me);
  if (p.top15.includes(cid)) {
    const ch = { [`players/${me}/top15/${cid}`]: null };
    const i = p.top5.indexOf(cid);
    if (i >= 0) ch[`players/${me}/top5/${i}`] = null;
    write(store.update(ch));
  } else {
    if (p.top15.length >= NB_CHOIX) return toast(`Tu as déjà ${NB_CHOIX} miss : retires-en une d'abord.`);
    write(store.set(`players/${me}/top15/${cid}`, true));
    if (p.top15.length + 1 === NB_CHOIX) toast(`Bravo, tes ${NB_CHOIX} sont choisies ! Passe à ton top ${NB_FINAL}.`);
  }
}
function place(cid) {
  const R = res();
  if (R.top5Locked) return toast('Le top 5 est verrouillé.');
  if (R.reorder && !R.q5[cid]) return toast(`Choisis parmi les ${NB_FINAL} finalistes.`);
  if (R.locked && isOut(cid, R)) return toast('Cette miss est éliminée.');
  const p = players().find((x) => x.id === me);
  const i = p.top5.indexOf(cid);
  if (i >= 0) return top5Write(p, { [`players/${me}/top5/${i}`]: null });
  const free = p.top5.indexOf(null);
  if (free < 0) return toast('Top 5 complet : touche une place pour la libérer.');
  top5Write(p, { [`players/${me}/top5/${free}`]: cid });
}
// Pendant le reclassement des finalistes, on garde une copie du top 5 d'avant (pour les points de finalistes).
function top5Write(p, changes) {
  if (res().reorder && !p.top5f) {
    const snap = { snap: true };
    p.top5.forEach((c, i) => { if (c) snap[i] = c; });
    changes[`players/${me}/top5f`] = snap;
  }
  write(store.update(changes));
}
function unslot(i) {
  if (res().top5Locked) return toast('Le top 5 est verrouillé.');
  const p = players().find((x) => x.id === me);
  top5Write(p, { [`players/${me}/top5/${i}`]: null });
}

function nextOrder(m) { return Math.max(0, ...on(m).map((k) => Number(m[k]) || 0)) + 1; }
const regieActs = {
  'r-q15'(cid) {
    const R = res();
    if (R.done15) return;
    if (R.q15[cid]) return write(store.set('results/q15/' + cid, null));
    if (R.n15 >= NB_DEMI) return toast(`Déjà ${NB_DEMI} demi-finalistes.`);
    write(store.set('results/q15/' + cid, nextOrder(R.q15)));
  },
  'r-done15'() { if (res().n15 === NB_DEMI) write(store.set('results/done15', true)); },
  'r-undo15'() {
    if (res().n5) return toast("Retire d'abord les finalistes sélectionnées.");
    write(store.set('results/done15', null));
  },
  'r-q5'(cid) {
    const R = res();
    if (R.done5 || !R.q15[cid]) return;
    if (R.q5[cid]) return write(store.set('results/q5/' + cid, null));
    if (R.n5 >= NB_FINAL) return toast(`Déjà ${NB_FINAL} finalistes.`);
    write(store.set('results/q5/' + cid, nextOrder(R.q5)));
  },
  'r-done5'() { if (res().n5 === NB_FINAL) write(store.set('results/done5', true)); },
  'r-undo5'() { write(store.set('results/done5', null)); },
  'r-final'(cid) {
    const R = res();
    const order = Array.from({ length: NB_FINAL }, (_, i) => NB_FINAL - 1 - i);
    const next = order.find((i) => !R.final[i]);
    if (next === undefined || R.final.includes(cid)) return;
    write(store.set('results/final/' + next, cid));
  },
  'r-final-undo'() {
    const R = res();
    const last = Array.from({ length: NB_FINAL }, (_, i) => i).find((i) => R.final[i]);
    if (last !== undefined) write(store.set('results/final/' + last, null));
  },
  'r-lock'() { write(store.set('results/locked', true)); },
  'r-unlock'() { write(store.set('results/locked', null)); },
  'r-del'(pid) {
    const p = players().find((x) => x.id === pid);
    ui.modal = { type: 'confirm', title: `Supprimer ${p ? p.name : 'ce joueur'} ?`, text: 'Son profil et ses pronos seront effacés pour tout le monde.', run: () => write(store.set('players/' + pid, null)) };
    render();
  },
  'r-reset'() {
    ui.modal = { type: 'confirm', title: 'Effacer tous les résultats ?', text: 'Demi-finalistes, finalistes et classement seront remis à zéro. Les pronos de la famille sont conservés.', run: () => write(store.set('results', null)) };
    render();
  },
};

document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const act = el.dataset.act;
  const id = el.dataset.id;
  if (act === 'backdrop') { if (e.target === el) { ui.modal = null; render(); } return; }
  if (act === 'tab') { ui.tab = id; LS.set('mf2027.tab', id); render(); window.scrollTo(0, 0); return; }
  if (act === 'step') { ui.step = Number(id); render(); window.scrollTo(0, 0); return; }
  if (act === 'claim') { me = id; LS.set('mf2027.me', me); ui.tab = 'pronos'; render(); return; }
  if (act === 'profile') { ui.modal = { type: 'profile' }; render(); return; }
  if (act === 'logout') { me = null; LS.set('mf2027.me', null); ui.modal = null; render(); return; }
  if (act === 'close') { ui.modal = null; render(); return; }
  if (act === 'view') { ui.modal = { type: 'player', id }; render(); return; }
  if (act === 'confirm-yes') { const run = ui.modal && ui.modal.run; ui.modal = null; if (run) run(); render(); return; }
  if (act === 'regie-open') { ui.modal = { type: 'regie' }; render(); setTimeout(() => $('#f-code') && $('#f-code').focus(), 50); return; }
  if (act === 'regie-exit') { ui.regie = false; LS.set('mf2027.regie', null); ui.tab = 'board'; render(); return; }
  if (act === 'pick') return pick(id);
  if (act === 'place') return place(id);
  if (act === 'unslot') return unslot(Number(id));
  if (act === 'clear5') { if (res().top5Locked) return; const p = players().find((x) => x.id === me); return top5Write(p, { [`players/${me}/top5`]: null }); }
  if (regieActs[act]) { if (!ui.regie) return; regieActs[act](id); }
});
document.addEventListener('input', (e) => { if (e.target.id) ui.drafts[e.target.id] = e.target.value; });
document.addEventListener('submit', (e) => {
  const f = e.target.closest('[data-form]');
  if (!f) return;
  e.preventDefault();
  const kind = f.dataset.form;
  if (kind === 'join') return join($('#f-name').value);
  const code = ($('#f-code').value || '').trim();
  if (code.length < 4) return toast('Le code doit faire au moins 4 caractères.');
  if (kind === 'regie-create') write(store.set('admin/code', code));
  else if (code !== String(S.admin && S.admin.code)) return toast('Code incorrect.');
  ui.regie = true; LS.set('mf2027.regie', '1'); ui.modal = null; ui.drafts['f-code'] = ''; ui.tab = 'regie';
  render(); window.scrollTo(0, 0);
});
// Photo indisponible : on affiche les initiales.
document.addEventListener('error', (e) => {
  if (e.target.tagName === 'IMG' && e.target.parentElement) e.target.parentElement.classList.add('broken');
}, true);

// ── Démarrage ───────────────────────────────────────────────
(async function start() {
  const fail = (msg) => { $('#app').innerHTML = `<div class="loading"><p>${esc(msg)}</p><button class="btn" type="button" onclick="location.reload()">Réessayer</button></div>`; };
  const timer = setTimeout(() => { if (!S) fail('La connexion prend du temps… Vérifie ta connexion internet.'); }, 12000);
  try { store = await openStore(); } catch (err) { console.error(err); clearTimeout(timer); return fail('Impossible de charger la base de données.'); }
  store.subscribe((data) => { clearTimeout(timer); S = data || {}; render(); }, (err) => { console.error(err); clearTimeout(timer); fail('Accès à la base refusé : vérifie les règles Firebase (voir README).'); });
  store.onConnection((ok) => { if (ok !== online) { online = ok; if (S) render(); } });
  setInterval(() => { const c = $('#countdown'); if (c) c.textContent = countdown(); }, 30000);
})();
