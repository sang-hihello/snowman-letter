/* 눈사람 마을 */
(() => {
'use strict';

/* ---------- 그림 ---------- */
const TORN = `<filter id="torn" x="-15%" y="-15%" width="130%" height="135%">
<feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="3" seed="3" result="n"/>
<feDisplacementMap in="SourceGraphic" in2="n" scale="5" result="d"/>
<feMorphology in="SourceAlpha" operator="dilate" radius="1.7" result="fat"/>
<feTurbulence type="fractalNoise" baseFrequency="0.16" numOctaves="2" seed="8" result="n2"/>
<feDisplacementMap in="fat" in2="n2" scale="6" result="fatd"/>
<feFlood flood-color="#fbf7ee"/><feComposite in2="fatd" operator="in" result="rim"/>
<feDropShadow in="rim" dx="0.8" dy="1.8" stdDeviation="1" flood-color="#33485a" flood-opacity=".4" result="rs"/>
<feMerge><feMergeNode in="rs"/><feMergeNode in="d"/></feMerge></filter>`;
const COLORS = { red: '#d6574c', pink: '#e88aa6', yellow: '#e5bf45', green: '#8db35a', blue: '#5d8dc6', orange: '#e9953b' };
const OPTS = {
  shape: [['classic', '동글이'], ['peanut', '땅콩'], ['bunny', '토끼']],
  hat: [['none', '없음'], ['bucket', '양동이'], ['beanie', '털모자'], ['santa', '산타'], ['bowler', '중절모'], ['cone', '고깔']],
  nose: [['carrot', '당근'], ['bean', '콩'], ['mustache', '콧수염']],
  acc: [['none', '없음'], ['scarf', '목도리'], ['bowtie', '나비넥타이'], ['earmuffs', '귀마개'], ['vest', '조끼'], ['mitten', '장갑']]
};
const OPT_LABEL = { shape: '모양', hat: '모자', nose: '코', acc: '소품' };
const COLOR_LABEL = { red: '빨강', pink: '분홍', yellow: '노랑', green: '초록', blue: '파랑', orange: '주황' };
const fl = (tag, attrs, color) => `<${tag} ${attrs} fill="${color}"/>`;
const G = inner => `<g filter="url(#torn)" stroke="none">${inner}</g>`;

// 저장된 디자인 값은 목록에 있는 것만 인정
function cleanDesign(d) {
  d = d && typeof d === 'object' ? d : {};
  const pick = (k, def) => OPTS[k].some(o => o[0] === d[k]) ? d[k] : def;
  return { shape: pick('shape', 'classic'), hat: pick('hat', 'none'), nose: pick('nose', 'carrot'), acc: pick('acc', 'none'), color: COLORS[d.color] ? d.color : 'red' };
}
function snowmanInner(c, sh) {
  c = cleanDesign(c);
  const C = COLORS[c.color], W = '#ffffff';
  let s = sh ? `<ellipse cx="60" cy="139" rx="38" ry="5" fill="${sh}"/>` : '';
  if (c.shape === 'bunny') s += `<ellipse cx="50" cy="24" rx="6" ry="15" fill="${W}"/><ellipse cx="70" cy="24" rx="6" ry="15" fill="${W}"/>`;
  if (c.shape === 'peanut') s += `<path d="M60 28C42 28 35 44 40 58C42 66 33 72 29 88C23 114 36 139 60 139C84 139 97 114 91 88C87 72 78 66 80 58C85 44 78 28 60 28Z" fill="${W}"/>`;
  else s += `<circle cx="60" cy="105" r="34" fill="${W}"/><circle cx="60" cy="54" r="25" fill="${W}"/>`;
  if (c.acc === 'vest') s += fl('path', 'd="M44 79L60 101L60 130L50 137L36 126C30 112 32 94 44 79Z"', C) + fl('path', 'd="M76 79L60 101L60 130L70 137L84 126C90 112 88 94 76 79Z"', C)
    + `<path d="M40 91V127M47 87V133M54 95V133M80 91V127M73 87V133M66 95V133" stroke="#5b4334" stroke-width="2.4" opacity=".3" fill="none"/><circle cx="60" cy="110" r="2.4" fill="#fffdf8"/><circle cx="60" cy="121" r="2.4" fill="#fffdf8"/>`;
  else s += `<circle cx="60" cy="98" r="2.6" fill="#8a8f9c"/><circle cx="60" cy="112" r="2.6" fill="${C}"/>`;
  if (c.acc === 'scarf') s += fl('path', 'd="M39 72C50 80 70 80 81 72L83 81C70 89 50 89 37 81Z"', C) + fl('path', 'd="M68 84L77 102L67 104L62 86Z"', C);
  if (c.acc === 'bowtie') s += fl('path', 'd="M60 80L47 73L47 88Z"', C) + fl('path', 'd="M60 80L73 73L73 88Z"', C) + `<circle cx="60" cy="80" r="3" fill="${C}"/>`;
  if (c.acc === 'mitten') s += `<path d="M90 96L108 80" fill="none" stroke="#a9744c" stroke-width="2.6"/>` + fl('path', 'd="M104 80C100 70 106 62 113 64C119 66 119 76 114 82C111 85 106 84 104 80Z"', C);
  if (c.acc === 'earmuffs') s += `<path d="M36 50C36 18 84 18 84 50" fill="none" stroke="#a9744c" stroke-width="2.6"/>` + fl('ellipse', 'cx="35" cy="54" rx="6.5" ry="9.5"', C) + fl('ellipse', 'cx="85" cy="54" rx="6.5" ry="9.5"', C);
  s += `<circle cx="52" cy="51" r="2.9" fill="#2f4f8f"/><circle cx="68" cy="51" r="2.9" fill="#2f4f8f"/>`;
  if (c.nose === 'carrot') s += `<path d="M60 56L83 61L60 65Z" fill="#e9953b"/>`;
  if (c.nose === 'bean') s += `<circle cx="60" cy="60" r="3.2" fill="${C}"/>`;
  if (c.nose === 'mustache') s += `<circle cx="60" cy="58" r="2.6" fill="#e9953b"/><path d="M60 63C56 59 48 61 45 67C52 68 57 67 60 64C63 67 68 68 75 67C72 61 64 59 60 63Z" fill="#8a5a3c"/>`;
  if (c.hat === 'bucket') s += fl('path', 'd="M45 33L49 11L71 11L75 33Z"', C);
  if (c.hat === 'beanie') s += fl('path', 'd="M41 36C41 12 79 12 79 36Z"', C) + fl('rect', 'x="39" y="31" width="42" height="8" rx="4"', C) + fl('circle', 'cx="60" cy="12" r="6"', C);
  if (c.hat === 'santa') s += fl('path', 'd="M42 35L63 -2L78 35Z"', C) + `<rect x="38" y="31" width="44" height="9" rx="4.5" fill="#fffdf8"/><circle cx="63" cy="-3" r="5.5" fill="#fffdf8"/>`;
  if (c.hat === 'bowler') s += fl('path', 'd="M46 32C46 10 74 10 74 32Z"', C) + fl('rect', 'x="35" y="30" width="50" height="6" rx="3"', C);
  if (c.hat === 'cone') s += fl('path', 'd="M51 33L57 0L63 0L69 33Z"', C) + `<path d="M54.5 14L65.5 14M53 23L67 23" stroke="#fffdf8" stroke-width="4"/>` + fl('rect', 'x="41" y="32" width="38" height="6" rx="2"', C);
  return G(s);
}
const snowman = (c, sh) => `<svg viewBox="0 -12 120 158" aria-hidden="true">${snowmanInner(c, sh)}</svg>`;

const tree = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">${fl('rect', 'x="-3" y="-2" width="6" height="10"', '#8a5a3c')}${fl('path', 'd="M-18 0L0 -38L18 0Z"', '#8db35a')}${fl('path', 'd="M-14 -24L0 -60L14 -24Z"', '#8db35a')}<path d="M-10 -44C-6 -58 0 -64 0 -64C0 -64 7 -58 10 -44C4 -48 -4 -48 -10 -44Z" fill="#fffdf8"/></g>`;
const house = (x, y, w, h, wall, roof) => fl('rect', `x="${x}" y="${y - h}" width="${w}" height="${h}"`, wall) + fl('path', `d="M${x - 7} ${y - h + 2}L${x + w / 2} ${y - h - w * .5}L${x + w + 7} ${y - h + 2}Z"`, roof)
  + `<path d="M${x - 3} ${y - h - 3}Q${x + w / 2} ${y - h - w * 1.12} ${x + w + 3} ${y - h - 3}Q${x + w / 2} ${y - h - w * .5} ${x - 3} ${y - h - 3}Z" fill="#fffdf8"/>`
  + fl('rect', `x="${x + w * .18}" y="${y - h * .72}" width="${w * .26}" height="${w * .26}" rx="1.5"`, '#f6e3a1') + fl('rect', `x="${x + w * .6}" y="${y - h * .58}" width="${w * .24}" height="${h * .58}" rx="2"`, '#8a5a3c');
// 낮밤: 기본은 시간(저녁 6시~아침 6시는 밤), 버튼으로 바꾸면 이번 방문 동안 유지
let skyPick = '';
function sky() {
  const h = new Date().getHours(), night = skyPick ? skyPick === 'night' : (h >= 18 || h < 6);
  return night ? { night, sky: '#2c3a5e', ground: '#bcc9e0', shadow: '#a2b2cf' } : { night, sky: '#a9cbdb', ground: '#e6f0f6', shadow: '#c9dbe7' };
}
const STARS = [[28, 92], [66, 124], [112, 84], [156, 112], [204, 90], [238, 136], [312, 86], [326, 142], [88, 154], [186, 152], [262, 78]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="1.7" fill="#f6e3a1"/>`).join('');
function hillBg() {
  const k = sky();
  return `<svg class="bg" viewBox="0 70 340 152" aria-hidden="true"><rect y="70" width="340" height="152" fill="${k.sky}"/>${k.night ? STARS : ''}`
    + G(`${k.night ? '<circle cx="284" cy="108" r="16" fill="#f6e9b8"/>' : ''}<path d="M-20 208C60 192 120 204 170 198C230 190 290 202 360 194V260H-20Z" fill="${k.ground}"/>${house(34, 201, 38, 28, '#b9a3d6', '#8a5a3c')}${tree(96, 203, .65)}${house(258, 197, 42, 30, '#fffdf8', '#e88aa6')}${tree(322, 199, .75)}${fl('rect', 'x="176" y="152" width="4" height="52" rx="1"', '#6b4d3a')}${fl('path', 'd="M170 152L186 152L183 140L173 140Z"', k.night ? '#ffe9a3' : '#fffdf8')}${fl('rect', 'x="171" y="136" width="14" height="5" rx="2"', '#6b4d3a')}`)
    + (k.night ? `<defs><radialGradient id="lglow"><stop offset="0" stop-color="#ffe9a3" stop-opacity=".8"/><stop offset=".45" stop-color="#ffe9a3" stop-opacity=".3"/><stop offset="1" stop-color="#ffe9a3" stop-opacity="0"/></radialGradient></defs>`
      + `<circle cx="178" cy="147" r="44" fill="url(#lglow)"/><ellipse cx="178" cy="207" rx="38" ry="8" fill="#ffe9a3" opacity=".3"/>`
      + `<circle cx="46" cy="186" r="24" fill="url(#lglow)" opacity=".85"/><circle cx="271" cy="181" r="26" fill="url(#lglow)" opacity=".85"/>` : '') + `</svg>`;
}
const DOOR = [['#b9a3d6', '#8a5a3c'], ['#fffdf8', '#e9953b'], ['#e5bf45', '#5d8dc6'], ['#fffdf8', '#e88aa6'], ['#cfe3ee', '#d6574c'], ['#f6e3a1', '#8db35a']];
const miniHouse = i => { const [w, r] = DOOR[i % DOOR.length]; return `<svg viewBox="0 0 80 66" aria-hidden="true">${G(fl('rect', 'x="16" y="34" width="48" height="28"', w) + fl('path', 'd="M8 36L40 10L72 36Z"', r) + `<path d="M12 31C20 16 32 6 40 8C48 6 60 16 68 31C54 25 26 25 12 31Z" fill="#fffdf8"/><circle cx="33" cy="46" r="2" fill="#5b4334"/><circle cx="47" cy="46" r="2" fill="#5b4334"/><circle cx="40" cy="53" r="2.4" fill="#e88aa6"/>`)}</svg>`; };

/* ---------- 도우미 ---------- */
const $ = id => document.getElementById(id);
const esc = t => String(t ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
const jong = s => { const c = s.charCodeAt(s.length - 1); return c >= 0xAC00 && c <= 0xD7A3 ? (c - 0xAC00) % 28 : 0; };
const iga = s => s + (jong(s) ? '이' : '가'), eul = s => s + (jong(s) ? '을' : '를'), ro = s => s + (jong(s) && jong(s) !== 8 ? '으로' : '로');
const vname = nick => `${nick}의 마을`;
const pinOk = p => /^\d{4}$/.test(p);
const baseUrl = () => location.origin + location.pathname;
const vLink = code => `${baseUrl()}?v=${code}`;
const pLink = code => `${baseUrl()}?p=${code}`;
const parseCode = (t, key) => { t = (t || '').trim(); const m = t.match(new RegExp('[?&]' + key + '=([a-z0-9]{6,12})', 'i')) || t.match(/^([a-z0-9]{6,12})$/i); return m ? m[1].toLowerCase() : ''; };
const ERR = {
  NOT_FOUND: '찾지 못했어요. 링크를 다시 확인해 주세요.', WRONG_PIN: '비밀번호가 달라요. 다시 입력해 주세요.',
  LOCKED: '비밀번호를 여러 번 틀렸어요. 5분 뒤에 다시 시도해 주세요.', FULL: '자리가 가득 찼어요.',
  INVALID: '입력한 내용을 다시 확인해 주세요.', NETWORK: '연결에 문제가 있어요. 잠시 뒤 다시 시도해 주세요.'
};
const errText = r => ERR[r && r.error] || ERR.NETWORK;

// 이 기기에 기억해 두는 것: 내가 만든 마을(주인 자동 입장), 내가 눈사람을 세운 마을
const ls = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* 저장이 막혀 있어도 계속 동작 */ } }
};
const owners = () => ls.get('sv_owners', {});
const setOwner = (code, pin, nickname) => { const o = owners(); o[code] = { pin, nickname }; ls.set('sv_owners', o); };
const dropOwner = code => { const o = owners(); delete o[code]; ls.set('sv_owners', o); };
const plazas = () => ls.get('sv_plazas', {});
const setPlaza = (code, name) => { const p = plazas(); p[code] = { name }; ls.set('sv_plazas', p); };
const dropPlaza = code => { const p = plazas(); delete p[code]; ls.set('sv_plazas', p); };
const hasHome = () => Object.keys(owners()).length + Object.keys(plazas()).length > 0;
const planted = () => ls.get('sv_planted', []);
const addPlanted = code => { const p = planted(); if (!p.includes(code)) { p.push(code); ls.set('sv_planted', p); } };

/* ---------- 서버 ---------- */
const CFG = window.SNOW_CONFIG || {};
const LIVE = !!(CFG.supabaseUrl && CFG.supabaseKey && window.supabase);
const sb = LIVE ? window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseKey) : null;
async function rpc(fn, args) {
  if (!LIVE) return mock(fn, args);
  try { const { data, error } = await sb.rpc(fn, args); return error || !data ? { ok: false, error: 'NETWORK' } : data; }
  catch (e) { return { ok: false, error: 'NETWORK' }; }
}
// 미리보기 모드: Supabase 설정 전에는 이 기기에만 저장
function mock(fn, a) {
  const db = ls.get('sv_mock', { v: {}, p: {} }), save = () => ls.set('sv_mock', db);
  const code = () => Math.random().toString(36).slice(2, 10).padEnd(8, '0');
  const bad = e => ({ ok: false, error: e });
  const own = (c, pin) => !db.v[c] ? 'NOT_FOUND' : db.v[c].pin !== pin ? 'WRONG_PIN' : '';
  const nick = (a.p_nickname || a.p_nick || a.p_name || '').trim();
  switch (fn) {
    case 'create_village': { if (!nick || nick.length > 8 || !pinOk(a.p_pin)) return bad('INVALID'); const c = code(); db.v[c] = { nickname: nick, pin: a.p_pin, men: [] }; save(); return { ok: true, code: c, nickname: nick }; }
    case 'get_village': { const v = db.v[a.p_code]; if (!v) return bad('NOT_FOUND'); return { ok: true, code: a.p_code, nickname: v.nickname, snowmen: v.men.map(m => ({ id: m.id, design: m.design, nick: m.nick })) }; }
    case 'add_snowman': { const v = db.v[a.p_code]; if (!v) return bad('NOT_FOUND'); const msg = (a.p_msg || '').trim(); if (!nick || nick.length > 8 || !msg || msg.length > 1000) return bad('INVALID'); v.men.push({ id: code(), design: a.p_design, nick, msg, read: false }); save(); return { ok: true }; }
    case 'owner_get': { const e = own(a.p_code, a.p_pin); if (e) return bad(e); const v = db.v[a.p_code]; return { ok: true, code: a.p_code, nickname: v.nickname, snowmen: v.men, plazas: Object.entries(db.p).filter(([c, p]) => p.villages.includes(a.p_code) || (v.seen || []).includes(c)).map(([c, p]) => ({ code: c, name: p.name, count: p.villages.length })) }; }
    case 'remember_plaza': { if (!db.p[a.p_plaza]) return bad('NOT_FOUND'); const e = own(a.p_village, a.p_pin); if (e) return bad(e); const v = db.v[a.p_village]; v.seen = v.seen || []; if (!v.seen.includes(a.p_plaza)) v.seen.push(a.p_plaza); save(); return { ok: true }; }
    case 'mark_read': { const e = own(a.p_code, a.p_pin); if (e) return bad(e); const m = db.v[a.p_code].men.find(m => m.id === a.p_id); if (m) m.read = true; save(); return { ok: true }; }
    case 'create_plaza': { if (!nick || nick.length > 12) return bad('INVALID'); const c = code(); db.p[c] = { name: nick, villages: [] }; save(); return { ok: true, code: c, name: nick }; }
    case 'get_plaza': { const p = db.p[a.p_code]; if (!p) return bad('NOT_FOUND'); return { ok: true, code: a.p_code, name: p.name, villages: p.villages.filter(c => db.v[c]).map(c => ({ code: c, nickname: db.v[c].nickname, count: db.v[c].men.length })) }; }
    case 'plaza_register': { const p = db.p[a.p_plaza]; if (!p) return bad('NOT_FOUND'); const e = own(a.p_village, a.p_pin); if (e) return bad(e); if (!p.villages.includes(a.p_village)) p.villages.push(a.p_village); save(); return { ok: true }; }
    case 'plaza_unregister': { const p = db.p[a.p_plaza]; if (!p) return bad('NOT_FOUND'); const e = own(a.p_village, a.p_pin); if (e) return bad(e); p.villages = p.villages.filter(c => c !== a.p_village); save(); return { ok: true }; }
  }
  return bad('NETWORK');
}

/* ---------- 상태 ---------- */
const S = {
  screen: 'loading', v: null, owner: false, pin: '', p: null, plazaCode: '', joinPlaza: '',
  draft: { shape: 'classic', hat: 'beanie', nose: 'carrot', acc: 'scarf', color: 'red' },
  home: { v: {}, p: {} }, open: null, flipped: false, sheet: '', unreg: '', toast: '', busy: false, lastMan: null
};
const BACK = { create: 'home', find: 'home', pcreate: 'home', build: 'village', write: 'build', preg: 'plaza' };

/* ---------- 화면 ---------- */
const LOGO = `<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" rx="26" fill="#8fbdd2"/><circle cx="50" cy="66" r="24" fill="#fff"/><circle cx="50" cy="34" r="17" fill="#fff"/><circle cx="44" cy="32" r="2.6" fill="#2f4f8f"/><circle cx="56" cy="32" r="2.6" fill="#2f4f8f"/><path d="M50 36l14 3-14 3z" fill="#e9953b"/></svg>`;
const homeBtn = `<button class="btn sm homeb" data-act="home" aria-label="홈으로">${LOGO}<span>홈</span></button>`;
const back = `<div class="backrow split"><button class="link" data-act="back">‹ 뒤로</button>${homeBtn}</div>`;
const homeRow = `<div class="backrow split"><span></span>${homeBtn}</div>`;
const prevw = c => `<span class="prev">${snowman(c)}</span>`;
const chips = k => `<div class="opt"><b>${OPT_LABEL[k]}</b><div class="chips">${OPTS[k].map(([v, l]) => `<button class="chip${S.draft[k] === v ? ' on' : ''}" data-act="pick" data-k="${k}" data-v="${v}" aria-pressed="${S.draft[k] === v}">${l}</button>`).join('')}</div></div>`;
const pinField = id => `<input id="${id}" type="password" inputmode="numeric" autocomplete="off" maxlength="4" placeholder="숫자 4자리">`;

function sceneHtml() {
  const L = S.v.men, k = sky();
  const men = L.map((m, i) => `<button class="man${S.owner && !m.read ? ' new' : ''}" data-act="open" data-i="${i}" aria-label="${esc(m.nick)}의 눈사람">${snowman(m.design, k.shadow)}<i>${esc(m.nick)}</i></button>`).join('');
  const empty = L.length ? '' : `<p class="empty">${S.owner ? '아직 눈사람이 없어요.<br>링크를 보내면 여기에 세워져요' : '아직 눈사람이 없어요.<br>첫 눈사람을 세워 주세요'}</p>`;
  return `<div class="scenewrap"><div class="scene" id="scene" style="background:${k.sky}"><div class="land" id="land">${hillBg()}${men}${empty}</div></div><canvas class="snowcv" id="snowcv" aria-hidden="true"></canvas><button class="skybtn" data-act="sky" aria-label="${k.night ? '낮으로 바꾸기' : '밤으로 바꾸기'}">${k.night
    ? `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="5" fill="#e5bf45"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1" stroke="#e5bf45" stroke-width="2" stroke-linecap="round"/></svg>`
    : `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z" fill="#5d6fa8"/></svg>`}</button></div>`;
}
function layoutScene() {
  const sc = $('scene'), land = $('land'); if (!sc) return;
  const W = sc.clientWidth, w = W * .17, pitch = w * 1.317 + 24, top = W * .365; let maxB = 0;
  land.querySelectorAll('.man').forEach((el, i) => {
    const c = i % 7, r = Math.floor(i / 7) * 2 + (c < 4 ? 0 : 1), x = c < 4 ? [14, 38, 62, 86][c] : [26, 50, 74][c - 4], b = top + (r + 1) * pitch;
    el.style.width = w + 'px'; el.style.left = x + '%'; el.style.top = b + 'px'; el.style.zIndex = r + 1; maxB = Math.max(maxB, b);
  });
  const k = sky(); land.style.background = `linear-gradient(${k.sky} 0 ${W * .34}px,${k.ground} ${W * .34}px)`;
  land.style.height = Math.max(sc.clientHeight, maxB + 28) + 'px';
}

/* 내리는 눈: 손가락이나 마우스를 피해 흩어지고, 누르면 눈가루가 튀어요 */
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const snow = { flakes: [], cv: null, ctx: null, w: 0, h: 0, raf: 0, ptr: null, last: 0 };
const newFlake = any => ({ x: Math.random() * snow.w, y: any ? Math.random() * snow.h : -6, r: 1.2 + Math.random() * 2.4, vy: 18 + Math.random() * 34, vx: 0, vy2: 0, ph: Math.random() * 6.28, sw: 6 + Math.random() * 14, a: .65 + Math.random() * .35 });
function snowAttach() {
  const cv = $('snowcv'); snow.cv = cv; if (!cv) return;
  const r = cv.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2);
  snow.w = r.width; snow.h = r.height; cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d);
  snow.ctx = cv.getContext('2d'); snow.ctx.setTransform(d, 0, 0, d, 0, 0);
  const want = Math.round(Math.min(70, Math.max(26, snow.w * snow.h / 5200)));
  snow.flakes = snow.flakes.filter(f => f.x <= snow.w + 20 && f.y <= snow.h + 6);
  while (snow.flakes.filter(f => !f.burst).length < want) snow.flakes.push(newFlake(true));
  if (REDUCED) return snowDraw();
  if (!snow.raf) { snow.last = performance.now(); snow.raf = requestAnimationFrame(snowTick); }
}
function snowTick(t) {
  if (!snow.cv || !snow.cv.isConnected) { snow.raf = 0; return; }
  const dt = Math.min(.05, (t - snow.last) / 1000); snow.last = t;
  const p = snow.ptr && t - snow.ptr.t < 900 ? snow.ptr : null, damp = Math.pow(.06, dt);
  for (const f of snow.flakes) {
    f.ph += dt * 1.3;
    if (p) { const dx = f.x - p.x, dy = f.y - p.y, d2 = dx * dx + dy * dy; if (d2 < 8100 && d2 > 1) { const d = Math.sqrt(d2), k = (1 - d / 90) * 620 * dt; f.vx += dx / d * k; f.vy2 += dy / d * k; } }
    f.vx *= damp; f.vy2 *= damp;
    f.x += (f.vx + Math.sin(f.ph) * f.sw) * dt; f.y += (f.vy + f.vy2) * dt;
    if (f.burst) { f.life -= dt; if (f.life <= 0) f.dead = true; }
    if (f.y > snow.h + 6 || f.x < -20 || f.x > snow.w + 20) { if (f.burst) f.dead = true; else Object.assign(f, newFlake(false)); }
  }
  snow.flakes = snow.flakes.filter(f => !f.dead);
  snowDraw(); snow.raf = requestAnimationFrame(snowTick);
}
function snowDraw() {
  const c = snow.ctx; if (!c) return; c.clearRect(0, 0, snow.w, snow.h); c.fillStyle = '#fffdf8';
  for (const f of snow.flakes) { c.globalAlpha = f.burst ? Math.min(1, f.life) * f.a : f.a; c.beginPath(); c.arc(f.x, f.y, f.r, 0, 6.283); c.fill(); }
  c.globalAlpha = 1;
}
function snowBurst(x, y) {
  if (REDUCED) return;
  for (let i = 0; i < 16; i++) { const a = Math.random() * 6.283, v = 40 + Math.random() * 130; snow.flakes.push({ x, y, r: 1.4 + Math.random() * 2.6, vy: 30 + Math.random() * 30, vx: Math.cos(a) * v, vy2: Math.sin(a) * v - 70, ph: 0, sw: 4, a: 1, burst: true, life: 1.4 + Math.random() }); }
  const extra = snow.flakes.filter(f => f.burst).length - 120; if (extra > 0) { let n = extra; snow.flakes = snow.flakes.filter(f => !(f.burst && n-- > 0)); }
}
function snowPointer(e, tap) {
  if (!snow.cv || !snow.cv.isConnected) return;
  const r = snow.cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
  if (x < 0 || y < 0 || x > r.width || y > r.height) return;
  snow.ptr = { x, y, t: performance.now() }; if (tap) snowBurst(x, y);
}

function view() {
  const d = S.draft;
  switch (S.screen) {
    case 'loading': return `<div class="scr center"><p>눈을 굴리는 중이에요…</p></div>`;
    case 'missing': return `<div class="scr center"><h3>찾지 못했어요</h3><p>링크가 잘못됐거나 연결에 문제가 있어요.</p><button class="btn" data-act="home">처음으로</button></div>`;
    case 'home': {
      const mine = Object.entries(owners()), pz = Object.entries(plazas());
      // 처음 온 사람: 만들기 안내. 마을이나 광장이 있는 사람: 내 것들을 모아 보는 홈
      if (!mine.length && !pz.length) return `<div class="scr center">${prevw({ shape: 'classic', hat: 'santa', nose: 'carrot', acc: 'scarf', color: 'red' })}<h3>눈사람 마을</h3><p>내 마을을 만들고 링크를 보내면<br>받은 사람이 눈사람 편지를 세워 줘요</p><button class="btn pri" data-act="go" data-to="create">내 마을 만들기</button><button class="link" data-act="go" data-to="find">이미 만든 마을이 있어요</button><button class="link" data-act="go" data-to="pcreate">그룹 광장 만들기</button></div>`;
      const vcards = mine.map(([c, o], i) => { const h = S.home.v[c]; return `<button class="hcard${h && h.un ? ' new' : ''}" data-act="govillage" data-c="${esc(c)}"><span class="hico">${miniHouse(i)}</span><span class="htx"><b>${esc(vname(o.nickname))}</b><small>${h ? `눈사람 ${h.count}명` : '불러오는 중…'}</small></span>${h && h.un ? `<i class="hnew">새 편지 ${h.un}통</i>` : ''}</button>`; }).join('');
      const pcards = pz.map(([c, p], i) => { const h = S.home.p[c]; return `<button class="hcard" data-act="goplaza" data-c="${esc(c)}"><span class="hico two">${miniHouse(i + 1)}${miniHouse(i + 3)}</span><span class="htx"><b>${esc(p.name)}</b><small>${h ? `마을 ${h.count}곳` : '불러오는 중…'}</small></span></button>`; }).join('');
      return `<div class="scr home"><h3 class="brand">${LOGO}눈사람 마을</h3>`
        + `<section><h4>내 마을</h4>${vcards || `<p class="fine">아직 내 마을이 없어요. 마을을 만들면 눈사람 편지를 받을 수 있어요.</p><button class="btn pri" data-act="go" data-to="create">내 마을 만들기</button>`}</section>`
        + `<section><h4>내 광장</h4>${pcards || `<p class="fine">광장을 만들면 여러 마을을 링크 하나로 모을 수 있어요.</p><button class="btn" data-act="go" data-to="pcreate">그룹 광장 만들기</button>`}</section>`
        + `<div class="hlinks">${pz.length ? `<button class="link" data-act="go" data-to="pcreate">광장 하나 더 만들기</button>` : ''}</div></div>`;
    }
    case 'create': return `${back}<div class="scr"><h3>내 마을 만들기</h3><label>닉네임<small>8자까지. 서연이라고 쓰면 서연의 마을이 돼요. 다른 사람과 겹쳐도 괜찮아요</small><input id="vname" maxlength="8" autocomplete="off" placeholder="예: 서연"></label><label>비밀번호<small>숫자 4자리. 편지를 읽을 때 필요하고 다시 찾을 수 없어요</small>${pinField('vpw')}</label><p class="err" id="err" role="alert"></p><button class="btn pri" data-act="create">마을 만들기</button></div>`;
    case 'find': return `${back}<div class="scr"><h3>내 마을 찾기</h3><p>마을 링크와 비밀번호를 넣으면 주인으로 들어가요.</p><label>마을 링크<input id="fname" autocomplete="off" placeholder="받아 둔 링크를 붙여넣어 주세요"></label><label>비밀번호${pinField('fpw')}</label><p class="err" id="err" role="alert"></p><button class="btn pri" data-act="find">들어가기</button></div>`;
    case 'share': return `${homeRow}<div class="scr center"><h3>${esc(iga(vname(S.v.nickname)))} 생겼어요</h3><p>이 링크를 받은 사람은 누구나<br>눈사람을 세우러 올 수 있어요</p><div class="linkbox"><span>${esc(vLink(S.v.code))}</span><button class="btn sm" data-act="copy">복사</button></div><p class="fine">링크는 꼭 보관해 두세요. 다른 기기에서 내 마을에 들어갈 때 필요해요.</p>${S.plazaCode ? `<p class="fine">${esc(S.p ? S.p.name : '광장')}에도 등록했어요.</p>` : ''}<button class="btn pri" data-act="tovillage">내 마을 보러 가기</button>${S.plazaCode ? `<button class="btn" data-act="toplaza">광장으로 가기</button>` : ''}</div>`;
    case 'village': {
      const L = S.v.men, un = L.filter(m => !m.read).length, own = S.owner, name = vname(S.v.nickname);
      return `${S.plazaCode ? `<div class="backrow"><button class="link" data-act="toplaza">‹ ${esc(S.p ? ro(S.p.name) : '광장으로')}</button></div>` : ''}<div class="vtop${own ? ' mine' : ''}"><div>${own ? `<i class="badge">내 마을</i>` : ''}<b>${esc(name)}</b><span>눈사람 ${L.length}명${own ? ` · 새 편지 ${un}통` : ''}</span></div><span class="vact">${own ? `<button class="btn sm" data-act="copy">링크 복사</button>` : `<button class="btn sm" data-act="pinopen">주인 입장</button>`}${homeBtn}</span></div>${sceneHtml()}<div class="vbot">${own
        ? `<p>${!L.length ? '오른쪽 위 링크 복사로 마을을 알려 보세요' : un ? '빛나는 눈사람을 눌러 새 편지를 읽어 보세요' : '눈사람을 누르면 편지를 다시 볼 수 있어요'}</p>`
        : `<p>눈사람을 세우고 편지를 남겨 보세요</p><button class="btn pri" data-act="go" data-to="build">눈사람 세우기</button>`}</div>`;
    }
    case 'build': return `${back}<div class="scr">${prevw(d)}${chips('shape')}${chips('hat')}${chips('nose')}${chips('acc')}<div class="opt"><b>색</b><div class="chips">${Object.keys(COLORS).map(c => `<button class="sw${d.color === c ? ' on' : ''}" data-act="pick" data-k="color" data-v="${c}" style="background:${COLORS[c]}" aria-label="${COLOR_LABEL[c]}" aria-pressed="${d.color === c}"></button>`).join('')}</div></div><button class="btn pri stick" data-act="go" data-to="write">다음: 편지 쓰기</button></div>`;
    case 'write': return `${back}<div class="scr"><h3>눈사람 뒷면에 편지를 써요</h3><textarea id="msg" maxlength="1000" placeholder="하고 싶은 말을 적어 주세요 (1,000자까지)">${esc(S.msgDraft || '')}</textarea><p class="count" id="cnt">${(S.msgDraft || '').length} / 1,000</p><label>보내는 사람<small>닉네임도 괜찮아요. 마을에 이름표로 보여요</small><input id="nick" maxlength="8" autocomplete="off" placeholder="예: 옆자리" value="${esc(S.nickDraft || '')}"></label><p class="err" id="err" role="alert"></p><button class="btn pri" data-act="plant">마을에 세우기</button><p class="fine" style="text-align:center">세운 뒤에는 고치거나 지울 수 없어요</p></div>`;
    case 'done': return `${homeRow}<div class="scr center">${prevw(S.lastMan || d)}<h3>눈사람을 세웠어요</h3><p>편지는 ${esc(vname(S.v.nickname))} 주인만 읽을 수 있어요</p>${S.plazaCode ? `<button class="btn" data-act="toplaza">광장으로 돌아가 다음 마을 가기</button>` : `<button class="btn" data-act="tovillage">마을 구경하기</button>`}${Object.keys(owners()).length ? '' : `<button class="btn pri" data-act="go" data-to="create">나도 내 마을 만들기</button>`}</div>`;
    case 'pcreate': return `${back}<div class="scr"><h3>그룹 광장 만들기</h3><p>광장은 여러 마을의 문패를 모아 두는 곳이에요. 편지는 여전히 각 마을 주인만 읽어요.</p><label>광장 이름<small>12자까지</small><input id="pname" maxlength="12" autocomplete="off" placeholder="예: 우리 그룹 광장"></label><p class="err" id="err" role="alert"></p><button class="btn pri" data-act="pcreate">광장 만들기</button></div>`;
    case 'pshare': return `${homeRow}<div class="scr center"><h3>${esc(iga(S.p.name))} 생겼어요</h3><p>이 링크를 받은 사람은<br>광장에 자기 마을을 등록하고<br>서로의 마을에 놀러 갈 수 있어요</p><div class="linkbox"><span>${esc(pLink(S.p.code))}</span><button class="btn sm" data-act="copy">복사</button></div><button class="btn pri" data-act="toplaza">광장으로 가기</button></div>`;
    case 'plaza': {
      const mine = owners(), pl = planted(), V = S.p.villages, canReg = !V.some(v => mine[v.code]) || Object.keys(mine).some(c => !V.some(v => v.code === c));
      return `<div class="vtop"><div><b>${esc(S.p.name)}</b><span>마을 ${V.length}곳</span></div><span class="vact"><button class="btn sm" data-act="copy">링크 복사</button>${homeBtn}</span></div><div class="scr plaza">${V.length ? V.map((v, i) => `<button class="door" data-act="enterv" data-c="${esc(v.code)}">${miniHouse(i)}${esc(vname(v.nickname))}${mine[v.code] ? `<small class="me">내 마을</small>` : pl.includes(v.code) ? `<small class="dn">눈사람 세움</small>` : `<small>눈사람 ${v.count}명</small>`}</button>`).join('') : `<p class="none">아직 등록된 마을이 없어요.<br>첫 번째로 내 마을을 등록해 보세요</p>`}</div><div class="vbot">${canReg ? `<button class="btn" data-act="go" data-to="preg">내 마을 등록하기</button>` : `<button class="link" data-act="unregopen">광장에서 내 마을 빼기</button>`}</div>`;
    }
    case 'preg': {
      const mine = Object.entries(owners()).filter(([c]) => !S.p.villages.some(v => v.code === c));
      return mine.length
        ? `${back}<div class="scr center"><h3>내 마을 등록하기</h3><p>${esc(S.p.name)}에 등록할 마을을 골라 주세요</p>${mine.map(([c, o]) => `<button class="btn pri" data-act="regmine" data-c="${esc(c)}">${esc(vname(o.nickname))} 등록하기</button>`).join('')}<p class="err" id="err" role="alert"></p></div>`
        : `${back}<div class="scr"><h3>내 마을 등록하기</h3><p>이미 만든 마을의 링크와 비밀번호를 넣으면 ${esc(S.p.name)}에 등록돼요.</p><label>마을 링크<input id="rname" autocomplete="off" placeholder="받아 둔 링크를 붙여넣어 주세요"></label><label>마을 비밀번호${pinField('rpw')}</label><p class="err" id="err" role="alert"></p><button class="btn pri" data-act="reg">이 마을 등록하기</button><button class="link" data-act="newforplaza">아직 마을이 없어요, 새로 만들기</button></div>`;
    }
  }
  return '';
}
function cardInner() {
  const m = S.v.men[S.open];
  return S.flipped ? `<p tabindex="0">${esc(m.msg)}</p><em>From. ${esc(m.nick)}</em><small>${esc(vname(S.v.nickname))}</small>` : `${prevw(m.design)}<b>${esc(m.nick)}</b><small>카드를 누르면 뒤집혀요</small>`;
}
function overlays() {
  let h = '';
  if (S.open != null) h += `<div class="dim" data-act="shut"><div class="lcard${S.flipped ? ' backside' : ''}" id="lcard" data-act="flip" role="button" tabindex="0" aria-label="편지 카드 뒤집기">${cardInner()}</div><div class="mrow" data-act="noop"><button class="btn sm" data-act="save">이미지로 저장</button><button class="btn sm" data-act="shut">닫기</button></div></div>`;
  if (S.sheet === 'pin') h += `<div class="dim bottom" data-act="sheetclose"><div class="bsheet" data-act="noop"><h3>주인 확인</h3><p>이 마을의 주인만 편지를 읽을 수 있어요</p><label>비밀번호${pinField('pin')}</label><p class="err" id="err" role="alert"></p><button class="btn pri" data-act="enter">주인으로 들어가기</button><button class="link" data-act="sheetclose">닫기</button></div></div>`;
  if (S.sheet === 'unreg') { const o = owners(), mine = S.p.villages.filter(v => o[v.code]); h += `<div class="dim bottom" data-act="sheetclose"><div class="bsheet" data-act="noop"><h3>광장에서 빼기</h3><p>마을과 눈사람은 그대로 남고, 이 광장의 문패만 사라져요</p>${mine.map(v => `<button class="btn" data-act="unreg" data-c="${esc(v.code)}">${esc(vname(v.nickname))} 빼기</button>`).join('')}<p class="err" id="err" role="alert"></p><button class="link" data-act="sheetclose">닫기</button></div></div>`; }
  if (S.toast) h += `<div class="toast" role="status">${esc(S.toast)}</div>`;
  return h;
}
function render() {
  $('app').innerHTML = (LIVE ? '' : `<div class="banner">미리보기 모드예요. 눈사람이 이 기기에만 저장돼요</div>`) + view() + overlays();
  if (S.screen === 'village') { layoutScene(); snowAttach(); }
}
let tt; function toast(t) { S.toast = t; render(); clearTimeout(tt); tt = setTimeout(() => { S.toast = ''; render(); }, 2200); }
const val = id => ($(id)?.value || '').trim();
const err = t => { const e = $('err'); if (e) e.textContent = t; };
function busy(b, on) { S.busy = on; if (b) b.disabled = on; }

/* ---------- 이동 ---------- */
function setUrl(replace) {
  const q = S.screen === 'plaza' || S.screen === 'pshare' || S.screen === 'preg' ? `?p=${S.p.code}`
    : S.v && ['village', 'share', 'build', 'write', 'done'].includes(S.screen) ? `?v=${S.v.code}${S.plazaCode ? `&p=${S.plazaCode}` : ''}` : '';
  const url = location.pathname + q;
  try { history[replace ? 'replaceState' : 'pushState']({ screen: S.screen }, '', url); } catch (e) { /* file:// 등에서는 주소를 못 바꿔도 계속 동작 */ }
}
function go(screen, replace) { S.screen = screen; S.sheet = ''; S.open = null; setUrl(replace); render(); if (screen === 'home') loadHome(); }
// 이 기기가 아는 광장을 내 마을에 기억시켜, 다른 기기에서도 보이게
function pushPlazas(codes) {
  const done = ls.get('sv_synced', []);
  for (const [vc, o] of Object.entries(owners())) for (const pc of codes || Object.keys(plazas())) {
    const key = vc + ':' + pc; if (done.includes(key)) continue;
    rpc('remember_plaza', { p_village: vc, p_pin: o.pin, p_plaza: pc }).then(r => { if (r && r.ok) { const d = ls.get('sv_synced', []); if (!d.includes(key)) { d.push(key); ls.set('sv_synced', d); } } });
  }
}
// 서버가 알려 준 "내 마을이 등록된 광장"을 이 기기에 기억
function syncPlazas(r) { for (const p of (r && r.plazas) || []) { setPlaza(p.code, p.name); S.home.p[p.code] = { count: p.count }; } pushPlazas(); }
// 홈 카드에 보여 줄 눈사람 수, 새 편지 수, 광장의 마을 수
async function loadHome() {
  const jobs = [
    ...Object.entries(owners()).map(async ([c, o]) => {
      const r = await rpc('owner_get', { p_code: c, p_pin: o.pin });
      if (r.ok) { S.home.v[c] = { count: r.snowmen.length, un: r.snowmen.filter(m => !m.read).length }; syncPlazas(r); }
      else if (r.error === 'NOT_FOUND' || r.error === 'WRONG_PIN') dropOwner(c);
    }),
    ...Object.keys(plazas()).map(async c => {
      const r = await rpc('get_plaza', { p_code: c });
      if (r.ok) { S.home.p[c] = { count: r.villages.length }; setPlaza(c, r.name); }
      else if (r.error === 'NOT_FOUND') dropPlaza(c);
    })
  ];
  if (!jobs.length) return;
  await Promise.all(jobs);
  if (S.screen === 'home' && !$('err')) render();
}
async function openVillage(code, replace) {
  S.screen = 'loading'; S.sheet = ''; S.open = null; render();
  const o = owners()[code]; let r = null; S.owner = false; S.pin = '';
  if (o) { r = await rpc('owner_get', { p_code: code, p_pin: o.pin }); if (r.ok) { S.owner = true; S.pin = o.pin; syncPlazas(r); } else if (r.error === 'WRONG_PIN' || r.error === 'NOT_FOUND') { dropOwner(code); r = null; } else r = null; }
  if (!r) r = await rpc('get_village', { p_code: code });
  if (!r.ok) { S.v = null; return go('missing', replace); }
  S.v = { code: r.code, nickname: r.nickname, men: r.snowmen || [] };
  go('village', replace);
}
async function openPlaza(code, replace) {
  S.screen = 'loading'; S.sheet = ''; S.open = null; render();
  const r = await rpc('get_plaza', { p_code: code });
  if (!r.ok) { if (r.error === 'NOT_FOUND') dropPlaza(code); S.p = null; S.plazaCode = ''; return go('missing', replace); }
  S.p = { code: r.code, name: r.name, villages: r.villages || [] }; S.plazaCode = r.code; setPlaza(r.code, r.name); pushPlazas([r.code]);
  go('plaza', replace);
}
async function route() {
  const q = new URLSearchParams(location.search), v = parseCode(q.get('v') || '', 'v'), p = parseCode(q.get('p') || '', 'p');
  S.plazaCode = ''; S.p = null;
  if (v) { if (p) { const r = await rpc('get_plaza', { p_code: p }); if (r.ok) { S.p = { code: r.code, name: r.name, villages: r.villages || [] }; S.plazaCode = r.code; } } return openVillage(v, true); }
  if (p) return openPlaza(p, true);
  go('home', true);
}

/* ---------- 편지 카드 ---------- */
function flipCard(v) {
  const c = $('lcard'); if (!c) return; c.classList.add('half');
  setTimeout(() => { S.flipped = v; const e = $('lcard'); if (!e || S.open == null) return; e.innerHTML = cardInner(); e.classList.toggle('backside', v); e.classList.remove('half'); }, 230);
}
function wrapLines(ctx, text, maxW) {
  const out = [];
  for (const para of String(text).split('\n')) {
    let line = '';
    for (const ch of Array.from(para)) { if (line && ctx.measureText(line + ch).width > maxW) { out.push(line); line = ch === ' ' ? '' : ch; } else line += ch; }
    out.push(line);
  }
  return out;
}
const loadImg = src => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; });
async function saveImage() {
  const m = S.v.men[S.open], W = 1080, P = 96, LH = 68, FONT = `44px 'Poor Story','Apple SD Gothic Neo','Malgun Gothic','Apple Color Emoji','Segoe UI Emoji','Noto Color Emoji',sans-serif`;
  try { await document.fonts.load(`44px 'Poor Story'`); } catch (e) { /* 글꼴을 못 불러와도 기본 글꼴로 저장 */ }
  const cv = document.createElement('canvas'), ctx = cv.getContext('2d'); ctx.font = FONT;
  const lines = wrapLines(ctx, m.msg, W - P * 2), top = 500, H = top + lines.length * LH + 300;
  cv.width = W; cv.height = H;
  ctx.fillStyle = '#fbf8f1'; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#fffdf8'; ctx.strokeStyle = '#6b4d3a'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.roundRect(36, 36, W - 72, H - 72, 44); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#8fbdd2'; ctx.beginPath(); ctx.ellipse(W / 2, 270, 190, 185, 0, 0, Math.PI * 2); ctx.fill();
  try {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="395" viewBox="0 -12 120 158"><defs>${TORN}</defs>${snowmanInner(m.design)}</svg>`;
    ctx.drawImage(await loadImg('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)), W / 2 - 150, 80, 300, 395);
  } catch (e) { /* 그림을 못 그려도 편지는 저장 */ }
  ctx.strokeStyle = '#e6dccb'; ctx.lineWidth = 2; ctx.font = FONT; ctx.fillStyle = '#5b4334'; ctx.textBaseline = 'alphabetic';
  lines.forEach((l, i) => { const y = top + (i + 1) * LH; ctx.beginPath(); ctx.moveTo(P, y + 14); ctx.lineTo(W - P, y + 14); ctx.stroke(); ctx.fillText(l, P, y); });
  ctx.textAlign = 'right'; ctx.font = FONT.replace('44px', '48px'); ctx.fillText('From. ' + m.nick, W - P, top + lines.length * LH + 110);
  ctx.font = FONT.replace('44px', '34px'); ctx.fillStyle = '#9a8778'; ctx.fillText(vname(S.v.nickname), W - P, top + lines.length * LH + 170);
  const blob = await new Promise(res => cv.toBlob(res, 'image/png'));
  if (!blob) throw new Error('blob');
  const file = new File([blob], `눈사람편지_${m.nick}.png`, { type: 'image/png' });
  if (navigator.canShare && navigator.canShare({ files: [file] }) && matchMedia('(pointer:coarse)').matches) {
    try { await navigator.share({ files: [file] }); return 'shared'; } catch (e) { if (e && e.name === 'AbortError') return 'cancel'; }
  }
  const a = document.createElement('a'), url = URL.createObjectURL(blob); a.href = url; a.download = file.name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000);
  return 'saved';
}
async function copyText(t) {
  try { await navigator.clipboard.writeText(t); toast('링크를 복사했어요'); }
  catch (e) { toast('복사가 막혀 있어요. 링크를 길게 눌러 복사해 주세요'); }
}

/* ---------- 동작 ---------- */
async function act(a, b, e) {
  if (a === 'noop' || S.busy) return;
  if (a === 'go') { if (b.dataset.to === 'create') S.joinPlaza = ''; return go(b.dataset.to); }
  if (a === 'back') { if (history.state && history.length > 1) return history.back(); return go(BACK[S.screen] || 'home'); }
  if (a === 'home') { S.v = null; S.p = null; S.plazaCode = ''; return go('home'); }
  if (a === 'goplaza') return openPlaza(b.dataset.c);
  if (a === 'govillage') { S.plazaCode = ''; S.p = null; return openVillage(b.dataset.c); }
  if (a === 'tovillage') return openVillage(S.v.code);
  if (a === 'toplaza') return openPlaza(S.plazaCode || (S.p && S.p.code));
  if (a === 'enterv') return openVillage(b.dataset.c);
  if (a === 'newforplaza') { S.joinPlaza = S.p.code; return go('create'); }
  if (a === 'copy') { const pz = S.screen === 'plaza' || S.screen === 'pshare'; return copyText(pz ? `${S.p.name}에 놀러 오세요 ☃️\n${pLink(S.p.code)}` : `${vname(S.v.nickname)}에 눈사람을 세워 주세요 ☃️\n${vLink(S.v.code)}`); }
  if (a === 'sky') { skyPick = sky().night ? 'day' : 'night'; return render(); }
  if (a === 'pinopen') { S.sheet = 'pin'; render(); return $('pin')?.focus(); }
  if (a === 'unregopen') { S.sheet = 'unreg'; return render(); }
  if (a === 'sheetclose') { S.sheet = ''; return render(); }
  if (a === 'pick') { S.draft[b.dataset.k] = b.dataset.v; const sc = document.querySelector('.scr').scrollTop; render(); document.querySelector('.scr').scrollTop = sc; return; }
  if (a === 'flip') { if (S.flipped && e.target.closest('p')) return; return flipCard(!S.flipped); }
  if (a === 'shut') { S.open = null; return render(); }
  if (a === 'open') {
    if (!S.owner) return toast('편지는 마을 주인만 읽을 수 있어요');
    S.open = +b.dataset.i; S.flipped = false; const m = S.v.men[S.open];
    if (!m.read) { m.read = true; rpc('mark_read', { p_code: S.v.code, p_pin: S.pin, p_id: m.id }); }
    render(); setTimeout(() => { if (S.open != null && !S.flipped) flipCard(true); }, 520); return;
  }
  if (a === 'save') {
    busy(b, true);
    try { const r = await saveImage(); S.busy = false; if (r === 'saved') toast('편지를 이미지로 저장했어요'); else render(); }
    catch (x) { S.busy = false; toast('이미지를 만들지 못했어요. 다시 시도해 주세요'); }
    return;
  }
  if (a === 'create') {
    const n = val('vname'), p = val('vpw');
    if (!n) return err('닉네임을 적어 주세요.'); if (!pinOk(p)) return err('비밀번호는 숫자 4자리로 적어 주세요.');
    busy(b, true); const r = await rpc('create_village', { p_nickname: n, p_pin: p }); busy(b, false);
    if (!r.ok) return err(errText(r));
    setOwner(r.code, p, r.nickname); pushPlazas(); S.v = { code: r.code, nickname: r.nickname, men: [] }; S.owner = true; S.pin = p;
    if (S.joinPlaza) { const j = await rpc('plaza_register', { p_plaza: S.joinPlaza, p_village: r.code, p_pin: p }); S.plazaCode = j.ok ? S.joinPlaza : ''; S.joinPlaza = ''; } else { S.plazaCode = ''; S.p = null; }
    return go('share');
  }
  if (a === 'find') {
    const c = parseCode(val('fname'), 'v'), p = val('fpw');
    if (!c) return err('마을 링크를 붙여넣어 주세요.'); if (!pinOk(p)) return err('비밀번호는 숫자 4자리로 적어 주세요.');
    busy(b, true); const r = await rpc('owner_get', { p_code: c, p_pin: p }); busy(b, false);
    if (!r.ok) return err(errText(r));
    setOwner(c, p, r.nickname); syncPlazas(r); S.plazaCode = ''; S.p = null; return openVillage(c);
  }
  if (a === 'enter') {
    const p = val('pin'); if (!pinOk(p)) return err('숫자 4자리를 입력해 주세요.');
    busy(b, true); const r = await rpc('owner_get', { p_code: S.v.code, p_pin: p }); busy(b, false);
    if (!r.ok) return err(errText(r));
    setOwner(S.v.code, p, r.nickname); syncPlazas(r); S.owner = true; S.pin = p; S.v.men = r.snowmen || []; S.sheet = ''; return render();
  }
  if (a === 'plant') {
    const m = val('msg'), n = val('nick');
    if (!m) return err('편지를 한 줄이라도 적어 주세요.'); if (!n) return err('보내는 사람을 적어 주세요.');
    busy(b, true); const design = cleanDesign(S.draft), r = await rpc('add_snowman', { p_code: S.v.code, p_design: design, p_nick: n, p_msg: m }); busy(b, false);
    if (!r.ok) return err(errText(r));
    addPlanted(S.v.code); S.lastMan = design; S.msgDraft = ''; S.nickDraft = ''; return go('done');
  }
  if (a === 'pcreate') {
    const n = val('pname'); if (!n) return err('광장 이름을 적어 주세요.');
    busy(b, true); const r = await rpc('create_plaza', { p_name: n }); busy(b, false);
    if (!r.ok) return err(errText(r));
    S.p = { code: r.code, name: r.name, villages: [] }; S.plazaCode = r.code; setPlaza(r.code, r.name); pushPlazas([r.code]); return go('pshare');
  }
  if (a === 'reg' || a === 'regmine') {
    let c, p;
    if (a === 'regmine') { c = b.dataset.c; p = (owners()[c] || {}).pin; }
    else { c = parseCode(val('rname'), 'v'); p = val('rpw'); if (!c) return err('마을 링크를 붙여넣어 주세요.'); if (!pinOk(p)) return err('비밀번호는 숫자 4자리로 적어 주세요.'); }
    busy(b, true); const r = await rpc('plaza_register', { p_plaza: S.p.code, p_village: c, p_pin: p }); busy(b, false);
    if (!r.ok) return err(errText(r));
    if (a === 'reg') { const v = await rpc('get_village', { p_code: c }); if (v.ok) setOwner(c, p, v.nickname); }
    await openPlaza(S.p.code, true); return toast('광장에 내 마을을 등록했어요');
  }
  if (a === 'unreg') {
    const c = b.dataset.c, p = (owners()[c] || {}).pin;
    busy(b, true); const r = await rpc('plaza_unregister', { p_plaza: S.p.code, p_village: c, p_pin: p }); busy(b, false);
    if (!r.ok) return err(errText(r));
    await openPlaza(S.p.code, true); return toast('광장에서 내 마을을 뺐어요');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  $('defs').innerHTML = `<svg width="0" height="0" aria-hidden="true"><defs>${TORN}</defs></svg>`;
  const app = $('app');
  app.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (b) act(b.dataset.act, b, e); });
  app.addEventListener('keydown', e => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.id === 'lcard') { e.preventDefault(); flipCard(!S.flipped); }
    if (e.key === 'Enter' && e.target.tagName === 'INPUT') { const b = e.target.closest('.scr,.bsheet')?.querySelector('.btn.pri'); if (b) { e.preventDefault(); b.click(); } }
    if (e.key === 'Escape' && (S.open != null || S.sheet)) { S.open = null; S.sheet = ''; render(); }
  });
  app.addEventListener('input', e => {
    if (e.target.id === 'msg') { S.msgDraft = e.target.value; const c = $('cnt'); if (c) c.textContent = `${e.target.value.length.toLocaleString()} / 1,000`; }
    if (e.target.id === 'nick') S.nickDraft = e.target.value;
    if (e.target.type === 'password') e.target.value = e.target.value.replace(/\D/g, '');
  });
  window.addEventListener('popstate', e => {
    const s = e.state && e.state.screen;
    if (s && s !== 'loading' && (!['village', 'share', 'build', 'write', 'done'].includes(s) || S.v) && (!['plaza', 'pshare', 'preg'].includes(s) || S.p)) { S.screen = s === 'done' || s === 'share' ? (S.v ? 'village' : 'home') : s; S.sheet = ''; S.open = null; render(); if (S.screen === 'home') loadHome(); }
    else route();
  });
  window.addEventListener('resize', () => { if (S.screen === 'village') { layoutScene(); snowAttach(); } });
  app.addEventListener('pointermove', e => snowPointer(e, false));
  app.addEventListener('pointerdown', e => { if (S.open == null && !S.sheet) snowPointer(e, true); });
  route();
});
})();
