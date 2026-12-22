/* Jotter app: learners, placement, mastery, homework, practice, reading, teacher view, storage. */
{
'use strict';
const J = window.JOT, MATHS = window.MATHS || [], SCI = window.SCIENCE || [], READ = window.READING || [], RPL = window.READING_PLACEMENT || [];
const ART = window.ART, $ = s => document.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const plain = h => String(h).replace(/<sup>(.*?)<\/sup>/g, '^$1').replace(/<span class="fr"><span>(.*?)<\/span><span>(.*?)<\/span><\/span>/g, (m, a, b) => (/^[\w.−-]+$/.test(a) ? a : '(' + a + ')') + '/' + (/^[\w.]+$/.test(b) ? b : '(' + b + ')')).replace(/<br>/g, '\n').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&');
const rand = Math.random, pick = a => a[Math.floor(rand() * a.length)], shuffle = J.shuffle;
const pad2 = n => String(n).padStart(2, '0');
const dstr = d => d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
const today = () => dstr(new Date());
const dayNum = s => { const [y, m, d] = s.split('-').map(Number); return Math.round(new Date(y, m - 1, d, 12) / 864e5); };
const weekStart = (off = 0) => { const d = new Date(); d.setDate(d.getDate() - (d.getDay() + 6) % 7 - 7 * off); return dstr(d); };
const uid = () => Math.random().toString(36).slice(2, 9);
const SUBJ = {
  maths: { name: 'Maths', c: 'var(--cm)', v: 'var(--maths)', paper: 'sq', strands: ['Number', 'Calculation', 'Fractions', 'Ratio', 'Algebra', 'Geometry', 'Measures', 'Statistics', 'Probability'] },
  science: { name: 'Science', c: 'var(--cs)', v: 'var(--sci)', paper: 'lined', strands: ['Biology', 'Chemistry', 'Physics'] },
  reading: { name: 'Reading', c: 'var(--ce)', v: 'var(--eng)', paper: 'lined' }
};
const KIDCOL = ['#3350ff', '#c94b0c', '#08788a', '#b3275f', '#14794a', '#6a3fd1'];
const RSK = { retrieve: 'Finding information', infer: 'Inference', vocab: 'Vocabulary in context', sequence: 'Sequencing', summarise: 'Summarising', predict: 'Predicting', author: 'Writer’s methods' };
const RTIP = { retrieve: 'Find the exact sentence in the text before choosing.', infer: 'Look for clues: actions, speech and descriptions show feelings and motives.', vocab: 'Re-read the sentence around the word and swap in each option.', sequence: 'Skim for time words: first, then, later, finally.', summarise: 'Ask: what is the whole passage mostly about?', predict: 'Use what you know about the characters so far.', author: 'Ask what effect a word or structure has on the reader, and why the writer chose it.' };

/* ---------- skills registry ---------- */
const SK = {};
MATHS.forEach(s => { s.subj = 'maths'; SK[s.id] = s; });
SCI.forEach(t => { t.subj = 'science'; t.title = t.title || t.id; SK[t.id] = t; });
const skillsOf = subj => subj === 'maths' ? MATHS : SCI;
const RBY = {}; READ.forEach(p => RBY[p.id] = p);

/* ---------- state ---------- */
const KEY = 'jotter-v1';
let S = null, sess = null, view = 'home', remote = null, syncNote = 'Saved on this device';
let ob = null; // first-run setup draft: { step, rows: [{ name, year }], teacher, pin }
function blank() { return { v: 1, kids: [], cur: null, pin: '', teacher: '', savedAt: 0 }; }
function newKid(name, year) { return { id: uid(), name, year, created: Date.now(), xp: 0, days: {}, streak: { n: 0, last: '' }, placed: {}, m: {}, rs: {}, rd: {}, rlevel: Math.max(1, year - 1), mis: {}, log: [], hw: null, set: { target: year >= 7 ? 300 : 200, tier: 'F', jotter: true, work: 'screen' }, res: {}, stuck: [], fb: [], bookDays: [] }; }
const kid = () => S.kids.find(k => k.id === S.cur) || S.kids[0];
let dropDemo = []; // ids of the old built-in sample learner, deleted from the account on first sync
function load() {
  try { const raw = localStorage.getItem(KEY); if (raw) S = JSON.parse(raw); } catch (e) { S = null; }
  if (!S || !Array.isArray(S.kids)) S = blank();
  const demo = S.kids.filter(k => k.demo); if (demo.length) { S.kids = S.kids.filter(k => !k.demo); S.cur = null; S.savedAt = 0; dropDemo = demo.map(k => k.id); }
  if (!S.cur && S.kids[0]) S.cur = S.kids[0].id;
  S.kids.forEach(k => { delete k.work; });
}
let saveT = null;
function save(kids) {
  S.savedAt = Date.now();
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage may be unavailable */ }
  (kids || S.kids.map(k => k.id)).forEach(id => dirty.add(id)); dirtyFam = true;
  clearTimeout(saveT); saveT = setTimeout(pushRemote, 1800);
}

/* ---------- account sync (claude.ai db, private per viewer) ---------- */
const cap = name => (window.claude && window.claude.use) ? Promise.resolve(window.claude.use(name)).catch(() => null) : Promise.resolve(null);
const dirty = new Set(); let dirtyFam = false, pushing = false;
async function initRemote() {
  const [db, user] = await Promise.all([cap('db'), cap('user')]); if (!db || !user) return;
  let id = null; try { id = await user.id(); } catch (e) { } if (!id) return;
  const base = 'data/users/' + id + '/';
  remote = { db, fam: db.doc(base + 'family'), kidDoc: k => db.doc(base + 'kid-' + k), bookDoc: (k, d) => db.doc(base + 'book-' + k + '-' + d) };
  try {
    const snap = await remote.fam.get();
    if (snap.exists) {
      const f = snap.data();
      if ((f.savedAt || 0) > (S.savedAt || 0) && Array.isArray(f.ids)) {
        const kids = [];
        for (const k of f.ids) { const d = await remote.kidDoc(k).get(); if (d.exists) { const x = JSON.parse(JSON.stringify(d.data())); if (x.demo) dropDemo.push(x.id); else kids.push(x); } }
        if (kids.length) { ob = null; S = { v: 1, kids, cur: f.cur && kids.some(k => k.id === f.cur) ? f.cur : kids[0].id, pin: f.pin || '', teacher: f.teacher || '', savedAt: f.savedAt }; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } if (!sess) render(); }
      } else if ((S.savedAt || 0) > (f.savedAt || 0)) { S.kids.forEach(k => dirty.add(k.id)); dirtyFam = true; pushRemote(); }
    } else { S.kids.forEach(k => dirty.add(k.id)); dirtyFam = true; pushRemote(); }
    if (dropDemo.length) { dropDemo.forEach(id => remote.kidDoc(id).delete().catch(() => { })); dropDemo = []; dirtyFam = true; pushRemote(); }
    syncNote = 'Saved to your Claude account'; renderTop();
  } catch (e) { remote = null; }
}
async function pushRemote() {
  if (!remote || pushing) return; pushing = true;
  try {
    for (const id of [...dirty]) { dirty.delete(id); const k = S.kids.find(x => x.id === id); if (!k) continue; trimKid(k); await remote.kidDoc(id).set(JSON.parse(JSON.stringify(k))); }
    for (const kd of [...dirtyDays]) { dirtyDays.delete(kd); const [id, d] = kd.split('|'); if (!S.kids.some(x => x.id === id)) continue; await remote.bookDoc(id, d).set({ pages: JSON.parse(JSON.stringify(bookOf(id).filter(p => p.d === d).slice(-60))) }); }
    if (dirtyFam) { dirtyFam = false; await remote.fam.set({ ids: S.kids.map(k => k.id), cur: S.cur, pin: S.pin || '', teacher: S.teacher || '', savedAt: S.savedAt }); }
    syncNote = 'Saved to your Claude account';
  } catch (e) { syncNote = e && e.code === 'quota_exceeded' ? 'Account storage full — saved on this device' : 'Saved on this device'; }
  pushing = false; if (dirty.size || dirtyFam || dirtyDays.size) setTimeout(pushRemote, 1500);
}
function trimKid(k) { if (k.log.length > 300) k.log = k.log.slice(-300); while (JSON.stringify(k).length > 230000 && k.log.length > 20) k.log = k.log.slice(20); }

/* ---------- mastery ---------- */
function priorP(k, sk) {
  const pl = k.placed[sk.subj];
  if (pl) { const sl = pl.strands && pl.strands[sk.strand] != null ? pl.strands[sk.strand] : pl.level, y = sk.year; return y <= sl - 1 ? .85 : y <= sl ? .6 : y <= sl + 1 ? .25 : .08; }
  return sk.year < k.year - 2 ? .6 : sk.year <= k.year ? .3 : .08;
}
const pOf = (k, sk) => k.m[sk.id] ? k.m[sk.id].p : priorP(k, sk);
function stat(k, sk) { const st = k.m[sk.id], p = pOf(k, sk); if (st && st.n >= 2 && (p < .4 || st.wr >= 2)) return 'weak'; if (p >= .6 && slowOn(k, sk)) return 'slow'; if (p >= .9) return 'secure'; if (st && st.n) return 'learning'; return p >= .6 ? 'likely' : 'new'; }
function bkt(k, sk, ok, o) {
  o = o || {}; const st = k.m[sk.id] || (k.m[sk.id] = { p: priorP(k, sk), n: 0, c: 0, wr: 0, last: 0 });
  let p = st.p; const s = .1, g = o.help ? .5 : (o.guess || .15);
  p = ok ? p * (1 - s) / (p * (1 - s) + (1 - p) * g) : p * s / (p * s + (1 - p) * (1 - g));
  if (ok) p += (1 - p) * .1;
  st.p = Math.min(.995, Math.max(.02, p)); st.n++; if (ok) { st.c++; st.wr = 0; } else st.wr++; st.last = Date.now();
}
const tierOK = (k, sk) => !(sk.tier === 'H' && k.set.tier !== 'H');
/* Timing: each question is timed quietly (time with the tab hidden doesn't count). A maths skill at or below the
   learner's school year that they get right but slowly is "right but slow" and gets speed practice. */
const target = sk => (sk.subj === 'science' ? 40 : sk.year <= 2 ? 15 : sk.year <= 4 ? 20 : sk.year <= 6 ? 30 : sk.year <= 8 ? 45 : sk.year <= 9 ? 60 : 90) * (sk.calc === 'yes' ? 1.5 : 1);
const median = a => { const b = a.slice().sort((x, y) => x - y), m = b.length >> 1; return b.length % 2 ? b[m] : (b[m - 1] + b[m]) / 2; };
const slowOn = (k, sk) => { const st = k.m[sk.id]; return !!(sk.subj === 'maths' && st && st.ts && st.ts.length >= 2 && sk.year <= k.year && median(st.ts) > 2 * target(sk)); };
const secsOf = c => Math.min(600, Math.round(((c.tAcc || 0) + (c.tStart ? Date.now() - c.tStart : 0)) / 1000));
function workingAt(k, subj) {
  if (subj === 'reading') return Math.floor(k.rlevel);
  const list = skillsOf(subj).filter(s => tierOK(k, s)); let w = 0;
  for (let y = 1; y <= 11; y++) { const ys = list.filter(s => s.year === y); if (!ys.length) continue; const f = ys.filter(s => pOf(k, s) >= .6).length / ys.length; if (f >= .6) w = y; else break; }
  return w;
}
const counts = (k, subj) => { const list = skillsOf(subj).filter(s => tierOK(k, s)), c = { secure: 0, weak: 0, total: list.length }; list.forEach(s => { const t = stat(k, s); if (t === 'secure') c.secure++; if (t === 'weak') c.weak++; }); return c; };
// skills that lean on an earlier one: if the earlier one is shaky, teach that first
const PRE = { 'y4-shortmult': 'y4-tables', 'y5-shortdiv': 'y4-tables', 'y5-longmult': 'y4-shortmult', 'y6-longdiv': 'y5-shortdiv', 'y6-fracops': 'y5-fracadd', 'y8-fracmixed': 'y6-fracops', 'y6-pctof': 'y5-percent', 'y8-pctchange': 'y6-pctof', 'y9-compound': 'y8-pctchange', 'y10-reversepct': 'y8-pctchange', 'y11-growth': 'y9-compound', 'y7-averages': 'y6-mean', 'y8-ratioshare': 'y6-ratio', 'y10-proportion': 'y6-ratio', 'y10-similar': 'y6-ratio', 'y7-solve': 'y6-algebra', 'y8-solve2': 'y7-solve', 'y9-simeq': 'y7-solve', 'y9-inequalities': 'y7-solve', 'y9-rearrange': 'y7-solve', 'y7-angles': 'y5-angles', 'y9-angles': 'y7-angles', 'y11-circlethm': 'y7-angles', 'y9-prisms': 'y6-volume', 'y7-hcflcm': 'y5-factors', 'y7-primefactors': 'y5-factors', 'y9-expand2': 'y8-expand', 'y9-factorise': 'y8-expand', 'y10-quadsolve': 'y9-factorise', 'y10-quadformula': 'y10-quadsolve', 'y11-completesq': 'y9-expand2', 'y11-algfrac': 'y9-factorise', 'y10-trig': 'y9-pythag', 'y11-sinecos': 'y10-trig', 'y11-arcs': 'y8-circles', 'y10-probtree': 'y8-prob', 'y10-sfcalc': 'y8-stdform', 'y10-fracindices': 'y8-indices' };
const shaky = (k, sk) => { const m = k.m[sk.id]; return !!(m && m.n) && (stat(k, sk) === 'weak' || m.p < .4); };
const rootOf = (k, sk) => { let s = sk; for (let i = 0; i < 6; i++) { const p = SK[PRE[s.id]]; if (!p || !shaky(k, p)) break; s = p; } return s; };
// Who gets a lesson first: anything new, weak or still shaky that hasn't been taught, or that was left for another day.
// A skill they already get right goes straight to questions.
function needsLesson(k, sk) {
  const m = k.m[sk.id], t = stat(k, sk);
  if (m && m.park && !(m.taught > m.park)) return true;
  if (m && m.taught) return t === 'weak' && Date.now() - m.taught > 7 * 864e5;
  return t === 'weak' || t === 'new' || (t === 'learning' && m.p < .6);
}
// weakest first: most wrong answers, but something left yesterday after a lesson gets a day's rest
function weakFirst(k, pool) {
  const need = s => { const m = k.m[s.id]; return m.n - m.c - (m.park && Date.now() - m.park < 36 * 36e5 ? 100 : 0); };
  return [...new Set(pool.filter(s => stat(k, s) === 'weak').sort((a, b) => need(b) - need(a) || a.year - b.year).map(s => rootOf(k, s)))];
}
// A day's skills: something they can do to warm up, then the weakest skill, then new ground. Two lessons at most.
function pickSkills(k, subj, n) {
  const pool = skillsOf(subj).filter(s => tierOK(k, s)), wa = Math.max(1, workingAt(k, subj)), byP = (a, b) => pOf(k, a) - pOf(k, b), last = s => k.m[s.id] ? k.m[s.id].last || 0 : 0;
  const weak = weakFirst(k, pool), out = [], strands = new Set(); let lessons = 0;
  const add = s => { if (out.length >= n || out.includes(s)) return; const L = needsLesson(k, s); if (L && lessons >= 2) return; out.push(s); strands.add(s.strand); if (L) lessons++; };
  pool.filter(s => stat(k, s) === 'secure' && Date.now() - last(s) > 3 * 864e5 && k.m[s.id]).sort((a, b) => last(a) - last(b)).slice(0, 1).forEach(add);
  weak.slice(0, weak.length >= 3 && n >= 4 ? 2 : 1).forEach(add);
  const front = pool.filter(s => !weak.includes(s) && rootOf(k, s) === s && s.year <= wa + 1 && (['new', 'learning'].includes(stat(k, s)) || (stat(k, s) === 'likely' && s.year >= wa))).sort((a, b) => a.year - b.year || byP(a, b));
  front.forEach(s => { if (!strands.has(s.strand) || front.length < 8) add(s); });
  front.forEach(add); weak.forEach(add);
  pool.filter(s => s.year <= wa + 1 && stat(k, s) === 'likely').sort((a, b) => b.year - a.year).forEach(add);
  pool.filter(s => k.m[s.id]).sort((a, b) => last(a) - last(b)).forEach(add);
  const i = out.findIndex(s => !needsLesson(k, s)); if (i > 0) out.unshift(out.splice(i, 1)[0]);
  return out;
}
function nextPassage(k) {
  const L = Math.floor(k.rlevel), unread = READ.filter(p => !k.rd[p.id]);
  for (const lv of [L, L + 1, L - 1, L + 2, L - 2]) { const c = unread.filter(p => p.level === lv); if (c.length) return c[0]; }
  return unread[0] || READ.find(p => p.level === L) || READ[0];
}
function buildHW(k) {
  const d = today(); if (k.hw && k.hw.date === d) return k.hw;
  const items = [];
  ['maths', 'science'].forEach(subj => { if (!k.placed[subj]) { items.push({ subj, kind: 'place' }); return; } const sk = pickSkills(k, subj, subj === 'maths' ? 4 : 3); if (sk.length) items.push({ subj, kind: 'practice', skills: sk.map(s => s.id), per: subj === 'maths' ? 3 : 4 }); });
  if (k.placed.maths) { const slow = MATHS.filter(s => tierOK(k, s) && stat(k, s) === 'slow').slice(0, 3); if (slow.length) items.splice(1, 0, { subj: 'maths', kind: 'practice', drill: true, skills: slow.map(s => s.id), per: slow.length === 1 ? 6 : slow.length === 2 ? 4 : 3 }); }
  if (!k.placed.reading) items.push({ subj: 'reading', kind: 'place' }); else { const p = nextPassage(k); if (p) items.push({ subj: 'reading', kind: 'read', pid: p.id }); }
  k.hw = { date: d, items, bonus: false }; save([k.id]); return k.hw;
}

/* ---------- XP, streak, logs ---------- */
function gain(k, xp) {
  if (!xp) return; const d = today(); k.xp += xp; k.days[d] = (k.days[d] || 0) + xp;
  if (k.streak.last !== d) { k.streak.n = k.streak.last && dayNum(k.streak.last) === dayNum(d) - 1 ? k.streak.n + 1 : 1; k.streak.last = d; }
  if (sess) sess.xp = (sess.xp || 0) + xp;
}
const weekXP = (k, off = 0) => { const s = dayNum(weekStart(off)); return Object.entries(k.days).filter(([d]) => { const n = dayNum(d); return n >= s && n < s + 7; }).reduce((a, [, v]) => a + v, 0); };
const streakNow = k => k.streak.last && dayNum(today()) - dayNum(k.streak.last) <= 1 ? k.streak.n : 0;
function logIt(k, subj, id, ok, secs) { k.log.push(secs != null ? [Date.now(), subj, id, ok ? 1 : 0, secs] : [Date.now(), subj, id, ok ? 1 : 0]); if (k.log.length > 300) k.log.splice(0, k.log.length - 300); }
const lastActive = k => k.log.length ? k.log[k.log.length - 1][0] : 0;
function ago(t) { if (!t) return 'not yet'; const d = Math.floor((Date.now() - t) / 864e5); return d <= 0 ? 'today' : d === 1 ? 'yesterday' : d + ' days ago'; }

/* ---------- capabilities: Claude + read aloud ---------- */
let sampleFn = null, ttsFn = null, speaking = false;
cap('sample').then(s => { sampleFn = s; if (s && !sess) render(); });
cap('tts').then(t => { ttsFn = t; if (t && t.onState) t.onState(({ state }) => { speaking = state === 'speaking'; document.querySelectorAll('[data-act=speak]').forEach(b => b.textContent = speaking ? 'Stop reading' : 'Read aloud'); }); });
async function speak(text) {
  if (speaking) { try { ttsFn ? ttsFn.stop() : speechSynthesis.cancel(); } catch (e) { } speaking = false; return; }
  if (ttsFn) { try { const parts = text.split(/\n\s*\n/).filter(Boolean).map(t => ({ text: t.slice(0, 1900), language: 'en' })); await ttsFn.speak(parts); } catch (e) { if (e && e.code === 'not_granted') { ttsFn = null; toast('Read aloud is turned off.'); } } return; }
  if ('speechSynthesis' in window) { const u = new SpeechSynthesisUtterance(text); u.lang = 'en-GB'; u.rate = .95; u.onend = () => { speaking = false; }; speaking = true; speechSynthesis.speak(u); }
}
async function askClaude(prompt, json) {
  if (!sampleFn) throw { code: 'none' };
  if (json && sampleFn.json) return await sampleFn.json(prompt);
  const r = await sampleFn(prompt); if (!json) return r.text;
  const m = r.text.match(/\{[\s\S]*\}/); return JSON.parse(m ? m[0] : r.text);
}

/* ---------- rendering helpers ---------- */
const main = () => $('#main');
function toast(msg) { document.querySelectorAll('.toast').forEach(x => x.remove()); const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 2800); }
function setSub(subj) { const s = SUBJ[subj] || SUBJ.maths, r = document.documentElement.style; r.setProperty('--sub', s.v); r.setProperty('--fill', s.c); }
const tick = '<svg viewBox="0 0 46 40" aria-hidden="true"><path d="M5 22 L17 34 L41 6"/></svg>';
const cross = '<svg viewBox="0 0 46 40" aria-hidden="true"><path d="M9 6 L37 34 M37 6 L9 34"/></svg>';
const CALC_SVG = '<svg viewBox="0 0 16 20" aria-hidden="true"><rect x="1.5" y="1.5" width="13" height="17" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><rect x="4.2" y="4.2" width="7.6" height="3.6" rx=".8" fill="currentColor"/><g fill="currentColor"><circle cx="5.2" cy="11.4" r="1.1"/><circle cx="8" cy="11.4" r="1.1"/><circle cx="10.8" cy="11.4" r="1.1"/><circle cx="5.2" cy="15.2" r="1.1"/><circle cx="8" cy="15.2" r="1.1"/><circle cx="10.8" cy="15.2" r="1.1"/></g></svg>';
const NOCALC_SVG = CALC_SVG.replace('</svg>', '<path d="M1 19.5 15 .5" stroke="var(--cb)" stroke-width="4.6"/><path d="M1 19.5 15 .5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>');
const calcYes = (t = 'Calculator allowed') => '<span class="calc yes">' + CALC_SVG + t + '</span>', calcNo = () => '<span class="calc no">' + NOCALC_SVG + 'No calculator</span>';
/* Maths questions always say whether a calculator is allowed; science says so only on calculation questions. */
const calcBadge = (q, sk) => !q || !sk ? '' : q.calc ? calcYes() : sk.subj === 'maths' ? calcNo() : '';
const star = '<svg class="sticker" viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="28" fill="#f5b301"/><circle cx="30" cy="30" r="22" fill="none" stroke="#fff3c4" stroke-width="2" stroke-dasharray="3 3"/><path d="M30 13l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#fff"/></svg>';
function renderTop() {
  const k = kid(), setup = !S.kids.length || ob;
  $('#kids').innerHTML = setup ? '' : S.kids.map((x, i) => '<button class="chip" data-act="kid" data-id="' + x.id + '" aria-pressed="' + (k && x.id === k.id) + '"><i style="background:' + KIDCOL[i % KIDCOL.length] + '">' + esc(x.name[0] || '?').toUpperCase() + '</i>' + esc(x.name) + '</button>').join('');
  const cur = sess ? '' : view, on = h => cur === h || (h === 'teacher' && cur === 'tbook') ? ' aria-current="page"' : '';
  document.body.classList.toggle('insess', !!sess); document.body.classList.toggle('setup', !!setup || (!!k && !k.intro && view !== 'teacher'));
  $('#tabs').innerHTML = setup ? '' : [['home', 'Today', HOME_SVG], ['maths', 'Maths', ICON.maths], ['science', 'Science', ICON.science], ['reading', 'Reading', ICON.reading], ['book', 'Jotter', BOOK_SVG]].map(([h, t, ic]) => '<a class="tb" href="#' + h + '"' + on(h) + '>' + ic + '<span>' + t + '</span>' + (h === 'book' && k && (k.fb || []).some(f => !f.seen) ? '<i class="nb" title="New feedback"></i>' : '') + '</a>').join('');
  $('#tlink').innerHTML = setup ? '' : '<a class="btn small ghost" href="#teacher"' + on('teacher') + '>Teacher</a>';
  $('#navs').innerHTML = setup ? '' : [['home', 'Today'], ['maths', 'Maths'], ['science', 'Science'], ['reading', 'Reading'], ['book', 'My jotter'], ['teacher', 'Teacher']].map(([h, t]) => '<a class="nav" href="#' + h + '"' + on(h) + '>' + t + '</a>').join('') + (k ? '<span class="xp" title="' + esc(syncNote) + '">' + k.xp.toLocaleString('en-GB') + ' XP</span>' : '');
}
function render() {
  renderTop();
  if (sess) {
    const c = sess.cur, f0 = main().querySelector('form[data-u]'), typed = c && !c.done && c.u && f0 && f0.dataset.u === c.u ? [...f0.querySelectorAll('input.inp')].map(i => i.value) : null;
    if (c && !c.u) c.u = uid();
    if (c && !c.done && !c.learn && !c.tStart && !document.hidden) c.tStart = Date.now();
    keepSess(); setSub(sess.subj); main().innerHTML = vSession();
    const f1 = main().querySelector('form[data-u]'); if (typed && typed.some(Boolean) && f1 && f1.dataset.u === c.u) f1.querySelectorAll('input.inp').forEach((i, n) => { if (typed[n] && !i.disabled) i.value = typed[n]; });
    afterRender(); sessScroll(); return;
  }
  const k = kid();
  if (!S.kids.length || ob) { setSub('maths'); main().innerHTML = vSetup(); window.scrollTo(0, 0); afterRender(); return; }
  if (!k.intro && view !== 'teacher') { setSub('maths'); main().innerHTML = vIntro(k); window.scrollTo(0, 0); return; }
  setSub(SUBJ[view] ? view : 'maths');
  main().innerHTML = view === 'teacher' ? vTeacher() : view === 'tbook' ? (S.pin && !tUnlocked ? vTeacher() : vBook(S.kids.find(x => x.id === tKid) || k, true)) : view === 'book' ? vBook(k, false) : view === 'reading' ? vReading(k) : SUBJ[view] ? vSubject(k, view) : vHome(k);
  window.scrollTo(0, 0);
}
// keep the important bit on screen: a new question or card starts at the top, a marked answer scrolls to the result
let lastView = '';
function sessScroll() {
  const c = sess && sess.cur; if (!c || sess.end) { if (sess && sess.end && lastView !== 'end') { lastView = 'end'; scrollTo(0, 0); } return; }
  const v = (sess.key || '') + ':' + sess.i + ':' + (c.lesson ? 'L' + c.ci : c.done ? 'd' : 'q') + ':' + (sess.kind === 'place' ? sess.n : '');
  if (v === lastView) return; const was = lastView; lastView = v;
  if (c.done && was.replace(/:d:/, ':q:') === v.replace(/:d:/, ':q:')) { const t = main().querySelector('.fb'); if (t) { const bar = main().querySelector('.sbar'), hdr = (document.querySelector('header') || { offsetHeight: 0 }).offsetHeight || (bar ? bar.offsetHeight : 0); const y = t.getBoundingClientRect().top + scrollY - hdr - 12; if (y > scrollY + 10 || t.getBoundingClientRect().top < hdr) scrollTo({ top: Math.max(0, y), behavior: 'smooth' }); } return; }
  scrollTo(0, 0);
}
// a gentle "stuck?" if a question is taking much longer than it should, or nothing has been touched for a while
let lastAct = Date.now();
['input', 'keydown', 'pointerdown'].forEach(ev => document.addEventListener(ev, () => { lastAct = Date.now(); }, true));
setInterval(() => {
  const c = sess && sess.cur; if (!c || c.done || c.jot || c.learn || c.lesson || c.stuckOpen || c.nudged || !c.q || !c.sk || sess.kind !== 'practice' || document.hidden) return;
  const el = secsOf(c), idle = (Date.now() - Math.max(lastAct, c.shownAt || 0)) / 1000;
  if ((el > Math.max(60, 2.5 * expSecs(c.sk, c.q)) && idle >= 8) || (idle >= 40 && el >= 40)) { c.nudged = true; render(); }
}, 5000);
function afterRender() {
  const f = main().querySelector('[data-focus]'); if (f && matchMedia('(pointer:fine)').matches) f.focus({ preventScroll: true });
  // buttons that only unlock after a proper try (e.g. "I'm still stuck" waits until the example has been read)
  main().querySelectorAll('[data-until]').forEach(b => { const w = +b.dataset.until - Date.now(); if (w > 0) { b.disabled = true; b.title = 'Give it a proper try first'; setTimeout(() => { b.disabled = false; b.title = ''; }, w); } });
  if (sess) drawPads();
  const pv = main().querySelector('[data-prev]'); if (pv && pv.value) pv.dispatchEvent(new Event('input', { bubbles: true }));
}
document.addEventListener('visibilitychange', () => { const c = sess && sess.cur; if (!c || c.done) return; if (document.hidden) { if (c.tStart) { c.tAcc = (c.tAcc || 0) + Date.now() - c.tStart; c.tStart = null; } keepSess(); } else c.tStart = Date.now(); });
window.addEventListener('pagehide', () => keepSess());

/* ---------- views: home ---------- */
const HOME_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"><path d="M4 11l8-7 8 7v8.5a.5.5 0 0 1-.5.5H14.500v-5.500h-5V20H4.500a.5.5 0 0 1-.5-.5z"/></svg>';
const BOOK_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"><path d="M6 3.500h12a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1H6zM6 3.500v17M10 8.500h5M10 12.500h5"/></svg>';
const ICON = {
  maths: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 4v6M3 7h6M15 7h6M4 16l4 4M8 16l-4 4M15 16h6M15 20h6"/></svg>',
  science: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3M7.5 15h9"/></svg>',
  reading: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M12 6.5C10 5 7 4.5 3 5v13c4-.5 7 0 9 1.5 2-1.5 5-2 9-1.5V5c-4-.5-7 0-9 1.5zM12 6.5v13"/></svg>'
};
function tileHTML(k, subj) {
  const s = SUBJ[subj], placed = !!k.placed[subj], wa = workingAt(k, subj), c = subj === 'reading' ? null : counts(k, subj);
  const read = subj === 'reading' ? Object.keys(k.rd).length : 0, pct = c ? Math.round(c.secure / c.total * 100) : Math.round(Math.min(1, (k.rlevel % 1)) * 100);
  return '<a class="tile" href="#' + subj + '" style="--c:' + s.v + '"><span class="ti" style="background:' + s.c + '">' + ICON[subj] + '</span>' + (placed ? '' : '<span class="go">Start here</span>') +
    '<span class="tn">' + s.name + '</span><b>' + (placed ? 'Year ' + Math.max(1, wa) : 'Check-up') + '</b><span class="meter"><i style="width:' + (placed ? Math.max(3, pct) : 0) + '%"></i></span><small>' + (placed ? (c ? c.secure + ' of ' + c.total + ' secure' : read + ' read · ' + pct + '% to next level') : 'Finds your level first') + '</small></a>';
}
function ring(v, max) { const f = Math.min(1, v / max), r = 34, C = 2 * Math.PI * r; return '<svg viewBox="0 0 84 84" aria-hidden="true"><circle cx="42" cy="42" r="' + r + '" fill="none" stroke="currentColor" stroke-opacity=".18" stroke-width="10"/><circle cx="42" cy="42" r="' + r + '" fill="none" stroke="currentColor" stroke-width="10" stroke-linecap="' + (f ? 'round' : 'butt') + '" stroke-dasharray="' + (C * f).toFixed(1) + ' ' + C.toFixed(1) + '" transform="rotate(-90 42 42)"/></svg>'; }
// rough time: about 45 s a maths question, 30 s a science one, 3 minutes a lesson
const hwMins = (k, it) => Math.max(2, Math.round((it.skills.length * it.per * (it.subj === 'maths' ? 45 : 30) + (it.drill ? 0 : it.skills.filter(id => SK[id] && needsLesson(k, SK[id])).length * 180)) / 60));
function hwRow(k, it, i, up) {
  const s = SUBJ[it.subj];
  const pr = it.done ? '' : progOf(k, hwKey(k, it, i));
  const title = it.kind === 'place' ? s.name + ' check-up' : it.kind === 'read' ? (RBY[it.pid] ? RBY[it.pid].title : 'Reading') : it.drill ? 'Maths: speed practice' : s.name + (it.extra ? ' (extra): ' : ': ') + it.skills.map(id => SK[id] ? SK[id].title : id).slice(0, 2).join(', ') + (it.skills.length > 2 ? ' + ' + (it.skills.length - 2) + ' more' : '');
  const sub = (pr ? pr + ' · ' : '') + (it.kind === 'place' ? 'About 10 minutes · finds your level' : it.kind === 'read' ? (RBY[it.pid] ? RBY[it.pid].genre + ' · ' + mins(RBY[it.pid]) + ' min read + questions' : '') : it.drill ? it.skills.length * it.per + ' quick questions on things you already know' : it.skills.length * it.per + ' questions · about ' + hwMins(k, it) + ' min');
  if (up) {
    const list = it.kind === 'practice' && !it.drill ? '<ul class="uplist">' + it.skills.filter(id => SK[id]).map(id => { const m = k.m[id], t = stat(k, SK[id]); return '<li><span>' + esc(SK[id].title) + '</span><small>' + (needsLesson(k, SK[id]) ? 'Lesson first' : t === 'secure' ? 'Quick review' : m && m.n ? 'Practice' : 'Try it') + '</small></li>'; }).join('') + '</ul>' : '';
    return '<div class="up row" style="--fill:' + s.c + '">' + (it.kind === 'read' && RBY[it.pid] ? ART.cover(RBY[it.pid]) : ART.subject(it.subj)) + '<p class="upk">' + (pr ? 'Carry on' : 'Next up') + '</p><h2' + (it.kind === 'practice' && !it.drill || title.length < 17 ? '' : ' class="lg"') + '>' + esc(it.kind === 'practice' && !it.drill ? s.name + (it.extra ? ' (extra)' : '') : title) + '</h2><p class="upt">' + (pr ? pr : it.kind === 'practice' && !it.drill ? it.skills.length * it.per + ' questions · about ' + hwMins(k, it) + ' min' : sub) + '</p><button class="btn upgo" data-act="hw" data-i="' + i + '">' + (pr ? 'Continue' : 'Start') + '</button>' + list + '</div>';
  }
  return '<div class="row" style="--c:' + s.v + '"><span class="dot"></span><span><b>' + esc(title) + '</b><small>' + sub + '</small></span>' + (it.done ? '<span class="done">Done ✓</span>' : '<button class="btn small sub" style="--sub:' + s.v + ';--fill:' + s.c + '" data-act="hw" data-i="' + i + '">' + (pr ? 'Continue' : 'Start') + '</button>') + '</div>';
}
const ordFor = q => q && q.choices ? shuffle(q.choices.map((_, i) => i)) : [];
const words = p => p.sections.join(' ').split(/\s+/).length, mins = p => Math.max(1, Math.round(words(p) / 160));
function vHome(k) {
  const hw = buildHW(k), wx = weekXP(k), st = streakNow(k), left = hw.items.filter(i => !i.done).length;
  const weakList = weakFirst(k, [...MATHS, ...SCI]).slice(0, 4);
  const marks = Object.entries(k.rd).filter(([, r]) => r.mark && !r.mark.seen).slice(0, 2), fbNew = (k.fb || []).filter(f => !f.seen);
  const focusR = weakestReading(k);
  const nx = hw.items.findIndex(i => !i.done), rest = hw.items.map((it, i) => i === nx ? '' : hwRow(k, it, i)).join('');
  const notes = (fbNew.length ? '<div class="panel fbp"><div class="ph"><h3>Feedback from ' + esc(fbNew[0].by || S.teacher || 'your teacher') + '</h3><small>on your jotter</small></div>' + fbNew.slice(0, 3).map(f => '<p class="teach">' + esc(f.msg) + '</p>').join('') + '<button class="btn small sub" data-act="myjotter" data-f="fb">See it in my jotter</button></div>' : '') + (marks.length ? '<div class="panel"><div class="ph"><h3>From ' + esc(S.teacher || 'your teacher') + '</h3></div>' + marks.map(([pid, r]) => '<p><b>' + esc(RBY[pid] ? RBY[pid].title : '') + '</b> ' + '★'.repeat(r.mark.stars || 0) + '</p><p class="teach">' + esc(r.mark.comment || 'Well done!') + '</p>').join('') + '<button class="btn small ghost" data-act="seenmarks">Got it</button></div>' : '');
  return '<div class="hm"><section class="band hero"><div class="wrap"><div class="deskhead"><div><h1>Hi ' + esc(k.name) + '</h1><p>' + (left ? left + ' homework task' + (left > 1 ? 's' : '') + ' left today' : 'Homework done for today. Nice work.') + (st ? ' · ' + st + '-day streak' : '') + '</p></div>' +
    '<div class="ring">' + ring(wx, k.set.target) + '<div><b>' + wx + '</b><small>of ' + k.set.target + ' XP this week</small></div></div></div></div></section>' +
    '<section class="band hmain"><div class="wrap cols"><div>' + notes +
    (nx >= 0 ? hwRow(k, hw.items[nx], nx, true) : '<div class="up fin" style="--fill:var(--okf)"><span class="upd">' + tick + '</span><h2>All done for today</h2><p class="upt">Want a bit more? Pick a subject below, or fix something from your list.</p><button class="btn upgo" data-act="hwsub" data-subj="maths">Do some extra maths</button></div>') +
    (rest ? '<div class="panel"><div class="ph"><h3>' + (nx >= 0 ? 'Also today' : 'Today’s homework') + '</h3><small>' + new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }) + '</small></div>' + rest + '</div>' : '') + '</div>' +
    '<div><div class="panel"><div class="ph"><h3>Fix-it list</h3><small>weakest first</small></div>' + (weakList.length ? weakList.map(s => '<div class="row" style="--c:' + SUBJ[s.subj].v + '"><span class="dot"></span><span><b>' + esc(s.title) + '</b><small>' + SUBJ[s.subj].name + ' · Year ' + s.year + (k.m[s.id] ? ' · ' + k.m[s.id].c + ' of ' + k.m[s.id].n + ' right' : '') + '</small></span><button class="btn small ghost" data-act="skill" data-id="' + s.id + '">Fix</button></div>').join('') : '<p class="empty">Nothing flagged yet. Skills you find tricky will show up here.</p>') +
    (focusR ? '<p class="note" style="margin-top:12px"><b>Reading focus: ' + RSK[focusR] + '.</b> ' + RTIP[focusR] + '</p>' : '') + '</div></div></div></section>' +
    '<section class="band htiles"><div class="wrap"><h2 class="hth">Your subjects</h2><div class="tiles">' + tileHTML(k, 'maths') + tileHTML(k, 'science') + tileHTML(k, 'reading') + '</div></div></section></div>';
}
function weakestReading(k) { let w = null, lo = 1; Object.entries(k.rs).forEach(([s, v]) => { if (v.n >= 3 && v.c / v.n < lo && v.c / v.n < .75) { lo = v.c / v.n; w = s; } }); return w; }

/* ---------- views: subject (maths / science) ---------- */
function skillMap(k, subj) {
  const list = skillsOf(subj), years = [...new Set(list.map(s => s.year))].sort((a, b) => b - a);
  const wa = Math.max(1, workingAt(k, subj)), from = Math.min(7, wa);
  const row = y => { const ys = list.filter(s => s.year === y && tierOK(k, s)); if (!ys.length) return ''; const c = { secure: 0, weak: 0, likely: 0 }; ys.forEach(s => { const t = stat(k, s); if (c[t] != null) c[t]++; });
    return '<details class="yrow"' + (y === wa || y === wa + 1 ? ' open' : '') + '><summary><b>Year ' + y + '</b><small>' + (y >= 10 ? 'GCSE' : y >= 7 ? 'KS3' : y >= 3 ? 'KS2' : 'KS1') + '</small><span class="ysum">' + (c.weak ? '<em>' + c.weak + ' to fix</em>' : '') + (c.secure === ys.length ? 'All secure ✓' : c.secure ? c.secure + ' of ' + ys.length + ' secure' : c.likely === ys.length ? 'Probably known' : ys.length + (subj === 'maths' ? ' skills' : ' topics')) + '</span></summary><div class="pills">' + ys.map(s => '<button class="pill st-' + stat(k, s) + '" data-act="skill" data-id="' + s.id + '" title="' + esc(s.strand) + '"><i></i>' + esc(s.title) + (s.calc && s.calc !== 'no' ? '<span class="pc" title="Calculator allowed">' + CALC_SVG + '</span>' : '') + (s.tier ? '<small>' + (s.tier === 'H' ? 'Higher' : 'F/H') + '</small>' : '') + '</button>').join('') + '</div></details>'; };
  const up = years.slice().sort((a, b) => a - b), upper = up.filter(y => y >= from).map(row).join(''), lower = up.filter(y => y < from).map(row).join('');
  return '<div class="legend"><span class="st-secure"><i></i>Secure</span><span class="st-learning"><i></i>Learning</span><span class="st-weak"><i></i>Needs work</span>' + (subj === 'maths' ? '<span class="st-slow"><i></i>Right but slow</span>' : '') + '<span class="st-likely"><i></i>Probably known</span><span class="st-new"><i></i>Not started</span>' + (subj === 'maths' ? '<span><span class="pc">' + CALC_SVG + '</span>Calculator</span>' : '') + '</div>' + upper +
    (lower ? '<details class="fold"><summary>Earlier years (for filling gaps)</summary>' + lower + '</details>' : '');
}
function vSubject(k, subj) {
  const s = SUBJ[subj], pl = k.placed[subj], c = counts(k, subj), wa = workingAt(k, subj);
  const strandBars = pl ? '<div class="bars" style="margin-top:6px">' + s.strands.filter(st => skillsOf(subj).some(x => x.strand === st)).map(st => { const list = skillsOf(subj).filter(x => x.strand === st && tierOK(k, x)), sec = list.filter(x => pOf(k, x) >= .6).length; return '<div class="bar" style="--c:' + s.v + '"><span>' + st + '</span><span class="tr"><i style="width:' + Math.round(sec / list.length * 100) + '%"></i></span><span>' + sec + '/' + list.length + '</span></div>'; }).join('') + '</div>' : '';
  return '<section class="cover band" style="--fill:' + s.c + '">' + ART.subject(subj) + '<div class="wrap"><div><h1>' + s.name + '</h1><p>' + (pl ? 'Working at about Year ' + Math.max(1, wa) + (k.year >= 10 && subj === 'maths' ? ' · ' + (k.set.tier === 'H' ? 'Higher' : 'Foundation') + ' tier' : '') : 'Start with a quick check-up so Jotter knows where you are.') + '</p>' +
    '<div class="acts">' + (pl ? '<button class="btn" data-act="hwsub" data-subj="' + subj + '">Do today’s ' + s.name.toLowerCase() + '</button><button class="btn ghost" data-act="place" data-subj="' + subj + '">Retake check-up</button>' : '<button class="btn" data-act="place" data-subj="' + subj + '">Start the check-up</button>') + '</div></div>' +
    '<div class="stats"><div><b>' + c.secure + '</b><span>' + (subj === 'maths' ? 'skills' : 'topics') + ' secure</span></div><div><b>' + c.weak + '</b><span>need work</span></div><div><b>' + c.total + '</b><span>' + (subj === 'maths' ? 'skills' : 'topics') + ' in total</span></div></div></div></section>' +
    '<section class="band"><div class="wrap cols"><div class="panel"><div class="ph"><h2>Your ' + (subj === 'maths' ? 'skill' : 'topic') + ' map</h2><small>Tap any ' + (subj === 'maths' ? 'skill' : 'topic') + ' to learn and practise it</small></div>' + skillMap(k, subj) + '</div>' +
    '<div>' + (pl ? '<div class="panel"><h3>Strands</h3><p class="mute" style="font-size:14px">Share of each strand you know well.</p>' + strandBars + '</div>' : '') + '<div class="panel"><h3>How it works</h3><p style="font-size:15px">Each question is marked straight away. Get one wrong and you see a worked answer, then try a similar one. Jotter tracks what you know and builds tomorrow’s homework from it.</p>' + (subj === 'maths' ? (onScreen(k) ? '<p style="font-size:15px">Tap <b>Working space</b> to write your steps: type them one step per line (Jotter checks each line for slips) or draw them. Longer questions open it for you. Every question has a code like <b>B4</b> and is kept in <a href="#book">My jotter</a>. Sometimes a <b>jotter check</b> asks you to look back for an earlier answer.</p>' : '<p style="font-size:15px">Write your working in your exercise book. Every question has a code like <b>B4</b>. Sometimes a <b>jotter check</b> asks for an earlier answer.</p>') + '<p style="font-size:15px">Each question also says whether you can use a calculator: ' + calcYes() + ' or ' + calcNo() + '.</p>' : '') + '</div></div></div></section>';
}

/* ---------- views: reading library ---------- */
function vReading(k) {
  const pl = k.placed.reading, L = Math.floor(k.rlevel), next = pl ? nextPassage(k) : null;
  const lv = [...new Set(READ.map(p => p.level))].sort((a, b) => Math.abs(a - L) - Math.abs(b - L) || a - b);
  const shelf = l => '<div class="panel"><div class="ph"><h3>Level ' + l + (l === L && pl ? ' · your level' : '') + '</h3><small>Year ' + l + (l >= 10 ? ' (GCSE)' : '') + '</small></div><div class="shelf">' + READ.filter(p => p.level === l).map(p => { const r = k.rd[p.id]; return '<button class="bk" data-act="read" data-id="' + p.id + '"><span class="bkc">' + ART.cover(p) + '</span>' + (r ? '<span class="sc">' + r.score + '/' + r.total + '</span>' : '') + '<b>' + esc(p.title) + '</b><span class="bl">' + esc(p.blurb) + '</span><span class="mt"><span>' + p.genre + '</span><span>' + words(p) + ' words</span>' + (r && r.text ? '<span>written ✓</span>' : '') + '</span></button>'; }).join('') + '</div></div>';
  const rs = Object.entries(RSK).filter(([s]) => k.rs[s] && k.rs[s].n).map(([s, n]) => '<div class="bar" style="--c:var(--eng)"><span>' + n + '</span><span class="tr"><i style="width:' + Math.round(k.rs[s].c / k.rs[s].n * 100) + '%"></i></span><span>' + Math.round(k.rs[s].c / k.rs[s].n * 100) + '%</span></div>').join('');
  return '<section class="cover band" style="--fill:var(--ce)">' + ART.subject('reading') + '<div class="wrap"><div><h1>Reading &amp; writing</h1><p>' + (pl ? 'Reading level: Year ' + L + ' · ' + Object.keys(k.rd).length + ' of ' + READ.length + ' pieces read' : 'A short check-up finds the right books for you.') + '</p><div class="acts">' + (pl ? (next ? '<button class="btn" data-act="read" data-id="' + next.id + '">Read next: ' + esc(next.title) + '</button>' : '') + '<button class="btn ghost" data-act="place" data-subj="reading">Retake check-up</button>' : '<button class="btn" data-act="place" data-subj="reading">Start the check-up</button>') + '</div></div>' +
    '<div class="stats"><div><b>' + (pl ? L : '?') + '</b><span>reading level</span></div><div><b>' + Object.values(k.rd).filter(r => r.text).length + '</b><span>pieces written</span></div></div></div></section>' +
    '<section class="band"><div class="wrap cols"><div>' + lv.slice(0, 3).map(shelf).join('') + '<details class="fold"><summary>More levels</summary>' + lv.slice(3).sort((a, b) => b - a).map(shelf).join('') + '</details></div>' +
    '<div><div class="panel"><h3>Reading skills</h3>' + (rs ? '<div class="bars" style="margin-top:10px">' + rs + '</div>' : '<p class="empty">Your accuracy on each kind of question will show here.</p>') + '</div><div class="panel"><h3>How reading works</h3><p style="font-size:15px">Read one part at a time. After each part, the text hides and a quick question checks you read it carefully. Then answer questions with the text beside you, and finish with a piece of writing your teacher can mark.</p></div></div></div></section>';
}

/* ---------- views: teacher ---------- */
let tKid = null, tUnlocked = false, planOut = {};
// the few things worth sitting down together over: what's weak, what they actually wrote, and the idea to get across
function teachNext(k) {
  const pool = [...MATHS, ...SCI].filter(s => tierOK(k, s)), list = weakFirst(k, pool).slice(0, 3); if (!list.length) return '';
  const book = bookOf(k.id), inHw = new Set(k.hw && k.hw.date === today() ? k.hw.items.filter(i => i.skills && !i.done).flatMap(i => i.skills) : []);
  return '<div class="panel tnext"><div class="ph"><h2>Teach this next</h2><small>worked out from their answers</small></div>' + list.map((s, i) => {
    const m = k.m[s.id] || { c: 0, n: 0 }, leans = pool.filter(x => PRE[x.id] === s.id && shaky(k, x)).map(x => x.title.toLowerCase());
    const said = (k.stuck || []).find(x => x.id === s.id && x.note), wr = book.filter(p => p.sk === s.id && !p.ok).slice(-3).reverse(), tried = wr.filter(p => p.a !== '—').slice(0, 2), blank = wr.filter(p => p.a === '—').length;
    const ls = (k.lessons || []).find(x => x.id === s.id);
    return '<div class="tn" style="--c:' + SUBJ[s.subj].c + '"><b class="tnn">' + (i + 1) + '</b><div><h3>' + esc(s.title) + '</h3><p class="mute">' + SUBJ[s.subj].name + ' · Year ' + s.year + ' · ' + m.c + ' of ' + m.n + ' right' + (ls ? ' · did the lesson ' + ago(ls.t) : ' · hasn’t done the lesson yet') + (inHw.has(s.id) ? ' · in today’s homework' : '') + '</p>' +
      (said ? '<p class="teach">“' + esc(said.note) + '”</p>' : '') +
      (tried.length ? '<ul class="tw">' + tried.map(p => '<li><span>' + plain(p.q).split('\n')[0].slice(0, 90) + '</span><span>wrote <b>' + fmtAns(p.ty, p.a) + '</b>, answer is <b>' + p.r + '</b></span></li>').join('') + '</ul>' : blank ? '<p class="mute">Didn’t give an answer the last ' + (blank > 1 ? blank + ' times' : 'time') + ', so start from the beginning.</p>' : '') +
      (leans.length ? '<p class="mute">Also holding back ' + esc(leans.slice(0, 2).join(' and ')) + '.</p>' : '') +
      '<p><b>The idea to get across:</b> ' + (s.subj === 'maths' ? s.learn[0] : esc(s.learn[0])) + '</p><button class="btn small sub" style="--sub:' + SUBJ[s.subj].v + ';--fill:' + SUBJ[s.subj].c + '" data-act="lesson" data-id="' + s.id + '">Do the lesson together</button></div></div>';
  }).join('') + '</div>';
}
function vTeacher() {
  if (S.pin && !tUnlocked) return '<section class="band"><div class="wrap" style="max-width:420px"><h2>Teacher view</h2><p class="mute">Enter the 4-digit PIN.</p><form data-form="pin" class="flex"><input class="inp" id="pin" inputmode="numeric" maxlength="4" autocomplete="off" style="max-width:160px"><button class="btn">Open</button></form></div></section>';
  const k = S.kids.find(x => x.id === tKid) || kid(); tKid = k ? k.id : null;
  const tabs = '<div class="tabs">' + S.kids.map((x, i) => '<button class="chip" data-act="tkid" data-id="' + x.id + '" aria-pressed="' + (k && x.id === k.id) + '"><i style="background:' + KIDCOL[i % KIDCOL.length] + '">' + esc(x.name[0]).toUpperCase() + '</i>' + esc(x.name) + ' · Y' + x.year + '</button>').join('') + '<button class="btn small add" data-act="addkid">+ Add learner</button></div>';
  if (!k) return '<section class="band"><div class="wrap">' + tabs + '</div></section>';
  const weeks = [7, 6, 5, 4, 3, 2, 1, 0].map(o => ({ o, v: weekXP(k, o) })), wmax = Math.max(k.set.target, ...weeks.map(w => w.v));
  const tnx = teachNext(k), top3 = weakFirst(k, [...MATHS, ...SCI].filter(s => tierOK(k, s))).slice(0, 3), weak = [...MATHS, ...SCI].filter(s => stat(k, s) === 'weak' && !top3.includes(s)).sort((a, b) => (k.m[b.id].n - k.m[b.id].c) - (k.m[a.id].n - k.m[a.id].c));
  const mis = Object.entries(k.mis).sort((a, b) => b[1].n - a[1].n).slice(0, 6);
  const toMark = Object.entries(k.rd).filter(([, r]) => r.text);
  const t0 = new Date(weekStart(0) + 'T00:00').getTime(), tm = { maths: 0, science: 0, reading: 0 }, qn = { maths: [0, 0], science: [0, 0] };
  k.log.forEach(e => { if (e[0] < t0) return; const sj = e[1] === 'jot' ? 'maths' : e[1]; if (e[4] && tm[sj] != null) tm[sj] += e[4]; if (qn[sj] && e[1] !== 'jot') { qn[sj][0]++; qn[sj][1] += e[3]; } });
  const tmax = Math.max(600, ...Object.values(tm)), mn = x => x < 60 ? (x ? '<1' : '0') : Math.round(x / 60);
  const slow = MATHS.filter(x => tierOK(k, x) && stat(k, x) === 'slow');
  const stuck = (k.stuck || []).slice(0, 8), fbm = fbFor(k), wrongPages = bookOf(k.id).filter(p => !p.ok && !p.pl).slice(-3).reverse(); pullBook(k);
  const plTime = ['maths', 'science'].filter(x => k.placed[x] && k.placed[x].secs).map(x => SUBJ[x].name + ' check-up took ' + Math.max(1, Math.round(k.placed[x].secs / 60)) + ' min' + (k.placed[x].skipped ? ' (' + k.placed[x].skipped + ' “not learnt yet”)' : '')).join(' · ');
  const sc = subj => { const pl = k.placed[subj]; if (subj === 'reading') return '<div class="sc3"><span class="ti" style="background:' + SUBJ.reading.c + '">' + ICON.reading + '</span><span>Reading</span><b>' + (pl ? 'Year ' + Math.floor(k.rlevel) : '—') + '</b><span>' + Object.keys(k.rd).length + (Object.keys(k.rd).length === 1 ? ' piece' : ' pieces') + ' read</span></div>'; const c = counts(k, subj); return '<div class="sc3"><span class="ti" style="background:' + SUBJ[subj].c + '">' + ICON[subj] + '</span><span>' + SUBJ[subj].name + '</span><b>' + (pl ? 'Year ' + Math.max(1, workingAt(k, subj)) : '—') + '</b><span>' + c.secure + ' secure · ' + c.weak + ' need work</span></div>'; };
  return '<section class="band"><div class="wrap">' + tabs + '<div class="ph"><h1>' + esc(k.name) + '</h1><span class="mute">Year ' + k.year + ' · last active ' + ago(lastActive(k)) + ' · ' + streakNow(k) + '-day streak · ' + esc(syncNote) + '</span></div>' +
    '<div class="grid3">' + sc('maths') + sc('science') + sc('reading') + '</div></div></section>' +
    '<section class="band" style="padding-top:0"><div class="wrap cols"><div>' +
    '' + tnx + '<div class="panel"><div class="ph"><h3>' + (tnx ? 'Also needs work' : 'Needs attention') + '</h3><small>skills answered wrongly more than once</small></div>' + (weak.length ? weak.slice(0, 10).map(s => '<div class="row" style="--c:' + SUBJ[s.subj].v + '"><span class="dot"></span><span><b>' + esc(s.title) + '</b><small>' + SUBJ[s.subj].name + ' · Year ' + s.year + ' · ' + k.m[s.id].c + '/' + k.m[s.id].n + ' right</small></span><span class="mute" style="font-size:13px">' + ago(k.m[s.id].last) + '</span></div>').join('') : '<p class="empty">' + (tnx ? 'Nothing else for now.' : 'Nothing yet. Weak spots appear after a few questions.') + '</p>') + '</div>' +
    '<div class="panel"><div class="ph"><h3>Stuck on</h3><small>what they said when they asked for the answer</small></div>' + (stuck.length ? stuck.map(x => '<div class="row" style="--c:' + SUBJ[x.subj].v + '"><span class="dot"></span><span><b>' + esc(SK[x.id] ? SK[x.id].title : x.id) + ' · ' + esc(WHY_ALL[x.reason] || x.reason) + '</b><small>' + esc(x.q) + '</small>' + (x.note ? '<span class="teach">“' + esc(x.note) + '”</span>' : '') + '</span><span class="mute" style="font-size:13px">' + ago(x.t) + '</span></div>').join('') : '<p class="empty">When they’re stuck after a hint and a worked example, they tell you why. It shows up here.</p>') + '</div>' +
    '<div class="panel"><div class="ph"><h3>Right but slow</h3><small>knows it, needs it to be quicker</small></div>' + (slow.length ? slow.map(x => '<div class="row" style="--c:var(--slow)"><span class="dot"></span><span><b>' + esc(x.title) + '</b><small>Year ' + x.year + ' · usually ' + Math.round(median(k.m[x.id].ts)) + ' s a question · aim for under ' + Math.round(target(x)) + ' s</small></span><button class="btn small ghost" data-act="skill" data-id="' + x.id + '">Practise</button></div>').join('') + '<p class="mute" style="font-size:13px;margin-top:8px">These go into a short “speed practice” in their homework.</p>' : '<p class="empty">Every question is timed quietly. Skills at or below their school year that they get right but slowly show up here.</p>') + '</div>' +
    '<div class="panel"><div class="ph"><h3>Their jotter</h3><a class="btn small ghost" href="#tbook">Open ' + esc(k.name) + '’s jotter</a></div>' + (wrongPages.length ? '<p class="mute" style="font-size:14px;margin-bottom:10px">Latest wrong answers with their working. Find the slip and send a note: they see it on their Today page.</p><div class="pages one">' + wrongPages.map(p => pageHTML(k, p, true, fbm[p.id])).join('') + '</div>' : '<p class="empty">Every maths question they answer is saved with their working. Wrong answers show up here so you can give feedback.</p>') + '</div>' +
    '<div class="panel"><div class="ph"><h3>Common mistakes spotted</h3></div>' + (mis.length ? mis.map(([t, v]) => '<div class="bar w" style="--c:var(--pen)"><span>' + esc(J.MIS[t] || t) + '</span><span class="tr"><i style="width:' + Math.min(100, v.n * 20) + '%"></i></span><span>' + v.n + '×</span></div>').join('') : '<p class="empty">When an answer matches a known misconception (like adding denominators), it is counted here.</p>') + '</div>' +
    '<div class="panel"><div class="ph"><h3>Writing to mark</h3><small>' + toMark.filter(([, r]) => !r.mark).length + ' unmarked</small></div>' + (toMark.length ? toMark.map(([pid, r]) => markCard(k, pid, r)).join('') : '<p class="empty">Written answers from reading tasks will appear here for you to mark.</p>') + '</div>' +
    '</div><div>' +
    '<div class="panel"><h3>Time this week</h3><div class="bars" style="margin-top:10px">' + ['maths', 'science', 'reading'].map(x => '<div class="bar" style="--c:' + SUBJ[x].v + '"><span>' + SUBJ[x].name + '</span><span class="tr"><i style="width:' + Math.round(tm[x] / tmax * 100) + '%"></i></span><span>' + mn(tm[x]) + ' min</span></div>').join('') + '</div><p class="mute" style="font-size:13px;margin-top:8px">' + ['maths', 'science'].filter(x => qn[x][0]).map(x => qn[x][0] + ' ' + x + ' questions, ' + Math.round(qn[x][1] / qn[x][0] * 100) + '% right').join(' · ') + (plTime ? (qn.maths[0] || qn.science[0] ? '<br>' : '') + plTime : '') + '</p></div>' +
    '<div class="panel"><h3>XP by week</h3><p class="mute" style="font-size:14px">Target ' + k.set.target + ' a week</p><div class="bars">' + weeks.map(w => '<div class="bar" style="--c:' + (w.v >= k.set.target ? 'var(--ok)' : 'var(--maths)') + '"><span>' + (w.o === 0 ? 'This week' : w.o === 1 ? 'Last week' : w.o + ' weeks ago') + '</span><span class="tr"><i style="width:' + Math.round(w.v / wmax * 100) + '%"></i></span><span>' + w.v + '</span></div>').join('') + '</div></div>' +
    '<div class="panel"><h3>Reading skills</h3><div class="bars" style="margin-top:10px">' + (Object.keys(RSK).filter(s => k.rs[s] && k.rs[s].n).map(s => '<div class="bar" style="--c:var(--eng)"><span>' + RSK[s] + '</span><span class="tr"><i style="width:' + Math.round(k.rs[s].c / k.rs[s].n * 100) + '%"></i></span><span>' + k.rs[s].c + '/' + k.rs[s].n + '</span></div>').join('') || '<p class="empty">No reading questions answered yet.</p>') + '</div></div>' +
    (sampleFn ? '<div class="panel"><h3>Teaching plan</h3><p style="font-size:15px">Claude reads ' + esc(k.name) + '’s progress and suggests what to teach next.</p><button class="btn small sub" data-act="plan">Suggest a plan</button><div id="planout">' + (planOut[k.id] || '') + '</div></div>' : '') +
    '<div class="panel"><h3>Settings for ' + esc(k.name) + '</h3><form data-form="kidset"><label class="field"><span>Name</span><input id="sname" value="' + esc(k.name) + '" maxlength="24"></label><label class="field"><span>School year</span><select id="syear">' + yearOpts(k.year) + '</select></label><label class="field"><span>Weekly XP target</span><input id="starget" type="number" min="50" max="3000" step="50" value="' + k.set.target + '"></label>' +
    '<label class="field"><span>GCSE maths tier</span><select id="stier"><option value="F"' + (k.set.tier === 'F' ? ' selected' : '') + '>Foundation (hides Higher-only skills)</option><option value="H"' + (k.set.tier === 'H' ? ' selected' : '') + '>Higher (shows everything)</option></select></label><label class="field" style="display:flex;gap:10px;align-items:center"><input type="checkbox" id="sjot"' + (k.set.jotter ? ' checked' : '') + ' style="width:22px;height:22px;min-height:0"><span>Jotter checks (asks for earlier answers so they show working)</span></label><label class="field"><span>Working out</span><select id="swork"><option value="screen"' + (onScreen(k) ? ' selected' : '') + '>On screen: a working space they can open on any question</option><option value="paper"' + (onScreen(k) ? '' : ' selected') + '>In an exercise book</option></select></label><button class="btn small">Save settings</button></form>' +
    '<div class="flex" style="margin-top:14px"><button class="btn small ghost" data-act="place" data-subj="maths" data-kid="' + k.id + '">Redo maths check-up</button><button class="btn small ghost" data-act="place" data-subj="science" data-kid="' + k.id + '">Redo science check-up</button><button class="btn small ghost" data-act="place" data-subj="reading" data-kid="' + k.id + '">Redo reading check-up</button><button class="btn small ghost" data-act="delkid" style="color:var(--pen)">Remove learner</button></div></div>' +
    '<div class="panel"><h3>Family settings</h3><form data-form="tname" class="flex" style="margin-bottom:12px"><input class="inp" id="tname" maxlength="24" placeholder="Your name" value="' + esc(S.teacher) + '" style="max-width:170px;font-size:16px;min-height:44px"><button class="btn small">Save name</button></form><form data-form="setpin" class="flex"><input class="inp" id="newpin" inputmode="numeric" maxlength="4" placeholder="4-digit PIN" value="' + esc(S.pin) + '" style="max-width:170px;font-size:16px;min-height:44px"><button class="btn small">' + (S.pin ? 'Change PIN' : 'Set PIN') + '</button></form><p class="mute" style="font-size:13px;margin-top:6px">A PIN stops learners opening this page and marking their own work. Leave blank for none.</p>' +
    '<div class="flex" style="margin-top:12px"><button class="btn small ghost" data-act="backup">Copy backup</button><button class="btn small ghost" data-act="restore">Restore from backup</button></div><p class="sync" style="margin-top:10px">' + esc(syncNote) + '. ' + (remote ? 'Progress follows your Claude account across devices.' : 'Progress is kept in this browser — use Copy backup to move it.') + '</p></div>' +
    '</div></div></section>';
}
const yearOpts = y => Array.from({ length: 11 }, (_, i) => '<option value="' + (i + 1) + '"' + (i + 1 === y ? ' selected' : '') + '>Year ' + (i + 1) + ' · age ' + (i + 5) + '–' + (i + 6) + '</option>').join('');
function markCard(k, pid, r) {
  const p = RBY[pid]; if (!p) return '';
  return '<div class="row" style="grid-template-columns:minmax(0,1fr);gap:8px"><div><b>' + esc(p.title) + '</b><small>' + esc(p.write.prompt) + '</small></div><div class="note" style="white-space:pre-wrap;font-family:Literata,Georgia,serif">' + esc(r.text) + '</div>' +
    '<small>Self-check ' + (r.auto ? r.auto.met + '/4 · ' + r.auto.words + ' words' : '') + (r.ai ? ' · Claude: band ' + esc(r.ai.band) + '/4 — ' + esc(r.ai.praise) : '') + '</small>' +
    (r.mark ? '<p class="teach">' + '★'.repeat(r.mark.stars) + ' ' + esc(r.mark.comment) + '</p>' : '') +
    '<form data-form="mark" data-pid="' + pid + '" class="flex"><select id="st-' + pid + '" class="inp" style="max-width:120px;font-size:16px;min-height:44px">' + [3, 2, 1].map(n => '<option value="' + n + '"' + (r.mark && r.mark.stars === n ? ' selected' : '') + '>' + '★'.repeat(n) + '</option>').join('') + '</select><input class="inp" id="cm-' + pid + '" placeholder="Comment for ' + esc(k.name) + '" value="' + esc(r.mark ? r.mark.comment : '') + '" style="flex:1;font-size:16px;min-height:44px"><button class="btn small">' + (r.mark ? 'Update' : 'Mark') + '</button></form></div>';
}
/* ---------- first run: family setup, then a one-time intro for each learner ---------- */
// a real question, drawn with the app's own parts
const phoneMock = () => '<div class="phone" aria-hidden="true"><div class="psc"><div class="pbar"><i class="on"></i><i class="on"></i><i class="cur"></i><i></i><i></i></div><p class="pk">Short division</p><p class="pq1">Work out 936 ÷ 4</p><div class="bwrap">' + busHTML(936, 4, { q: ['2', '3', ''], c: ['', '1', '1'], cur: 2, ph: 'q' }) + '</div><p class="ptip"><b>4 into 16.</b> How many 4s fit?</p><div class="pkeys">' + [3, 4, 5].map(n => '<span' + (n === 4 ? ' class="on"' : '') + '>' + n + '</span>').join('') + '</div></div></div>';
function vSetup() {
  ob = ob || { step: 0, rows: [{ name: '', year: 7 }], teacher: '', pin: '', work: 'screen' };
  if (ob.step === 0) return '<section class="land"><div class="wrap obgrid"><div class="lcopy"><h1>Homework that knows exactly where they’re up to</h1>' +
    '<p class="lede">Maths, science and reading for Years 1 to 11. Jotter finds their level, teaches what’s missing, and shows you where they’re stuck.</p>' +
    '<button class="btn white" data-act="obgo" data-focus>Set up for my family</button><p class="lsm">Free. Takes about a minute.</p></div>' + phoneMock() + '</div></section>' +
    '<section class="band"><div class="wrap obsteps">' +
    [['maths', 'It finds their level', 'A short check-up in each subject gets harder or easier as they answer, and works out which year they’re at in every topic.'], ['science', 'It teaches, then tests', 'Short step-by-step lessons on the weak spots, then questions that show exactly where a sum went wrong.'], ['reading', 'You see what to help with', 'The Teacher page lists what to teach next, with the answers they gave and what they said when they got stuck.']].map(([x, h, t]) => '<div class="obs" style="--fill:' + SUBJ[x].c + '"><div class="obart">' + ART.subject(x) + '</div><h3>' + h + '</h3><p>' + t + '</p></div>').join('') + '</div></section>';
  if (ob.step === 1) return '<section class="band"><div class="ob"><p class="obstep">Step 1 of 2</p><h1>Who are you teaching?</h1><p class="lede">Add each of them with the school year they’re in now. Jotter starts there and adjusts after their check-ups.</p>' +
    '<form data-form="ob1"><div class="obrows">' + ob.rows.map((r, i) => '<div class="obrow"><label class="field"><span>First name</span><input class="obn" maxlength="24" autocomplete="off" value="' + esc(r.name) + '"' + (!r.name && i === ob.rows.findIndex(x => !x.name) ? ' data-focus' : '') + '></label><label class="field"><span>School year</span><select class="oby">' + yearOpts(r.year) + '</select></label>' + (ob.rows.length > 1 ? '<button type="button" class="x" data-act="obdel" data-i="' + i + '" aria-label="Remove ' + esc(r.name || 'this row') + '">×</button>' : '<span></span>') + '</div>').join('') + '</div>' +
    '<button type="button" class="btn small ghost" data-act="obadd">+ Add another</button>' +
    '<div class="under"><button class="btn sub">Next</button><button type="button" class="btn ghost" data-act="obback">Back</button></div></form></div></section>';
  if (ob.step === 2) return '<section class="band"><div class="ob"><p class="obstep">Step 2 of 2</p><h1>And you?</h1><p class="lede">Both of these are optional, and you can change them later on the Teacher page.</p>' +
    '<form data-form="ob2" style="margin-top:22px"><label class="field"><span>What do they call you?</span><input id="obt" maxlength="24" autocomplete="off" placeholder="e.g. Ali" value="' + esc(ob.teacher) + '" data-focus><small>Shown with your marks and comments.</small></label>' +
    '<label class="field"><span>Teacher PIN</span><input id="obp" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="4 digits" value="' + esc(ob.pin) + '" style="max-width:180px"><small>Stops them opening the Teacher page and marking their own work.</small></label>' +
    '<fieldset class="field opts"><legend>How will they show their working?</legend>' + [['screen', 'On screen', 'A working space they open on any question (it opens by itself on longer ones). They type their steps with a maths keyboard, or draw. You see it on the Teacher page.'], ['paper', 'In an exercise book', 'Old school. Jotter checks ask for earlier answers to make sure they wrote it down.']].map(([v, t, d]) => '<label class="opt"><input type="radio" name="obw" value="' + v + '"' + (ob.work === v ? ' checked' : '') + '><span><b>' + t + '</b><small>' + d + '</small></span></label>').join('') + '</fieldset>' +
    '<div class="note" style="margin-top:18px"><b>Calculators:</b> there’s one built in for the questions that allow it, and they can use their own too. Every maths question shows ' + calcYes() + ' or ' + calcNo() + '.</div>' +
    '<div class="under"><button class="btn sub">Finish setup</button><button type="button" class="btn ghost" data-act="obback">Back</button></div></form></div></section>';
  return '<section class="band obfull"><div class="ob"><h1>You’re all set</h1><p class="lede">When it’s their turn, they tap their name at the top of the page. Who’s going first?</p><div class="obpick">' +
    S.kids.map((x, i) => '<button class="chip" data-act="obfirst" data-id="' + x.id + '"><i style="background:' + KIDCOL[i % KIDCOL.length] + '">' + esc(x.name[0] || '?').toUpperCase() + '</i>' + esc(x.name) + '</button>').join('') +
    '</div><p style="font-size:14px">You can add more learners or change their year any time on the Teacher page.</p></div></section>';
}
function obRead() {
  if (!ob) return;
  const ns = [...document.querySelectorAll('.obn')], ys = [...document.querySelectorAll('.oby')];
  if (ns.length) ob.rows = ns.map((n, i) => ({ name: n.value, year: +ys[i].value }));
  const t = $('#obt'), p = $('#obp'), w = document.querySelector('input[name=obw]:checked'); if (t) ob.teacher = t.value; if (p) ob.pin = p.value; if (w) ob.work = w.value;
}
function vIntro(k) {
  const mq = k.year >= 7 ? 16 : 12;
  return '<section class="cover band" style="--fill:var(--cm)">' + ART.subject('maths') + '<div class="wrap"><div><h1>Hi ' + esc(k.name) + '</h1><p class="lede">This is where you’ll do your maths, science and reading homework. Here’s how it works before your first check-up.</p></div></div></section>' +
    '<section class="band"><div class="wrap"><h2>Before you start</h2><div class="intro4">' +
    (onScreen(k) ? '<div class="panel"><div class="ill"><span class="hand" style="font-size:18px;color:var(--maths)">4x = 20 → x = 5</span></div><h3>Show your working</h3><p>Tap Working space to type your steps (or draw them). Longer questions open it for you. It’s how you spot mistakes.</p></div>' : '<div class="panel"><div class="ill"><span class="code">B3</span><span class="hand" style="font-size:18px;color:var(--maths)">B3&nbsp; 4x = 20, x = 5</span></div><h3>Get your exercise book</h3><p>Work things out on paper. Every question has a code like <b>B3</b>. Write it next to your working.</p></div>') +
    '<div class="panel"><div class="ill">' + calcYes() + calcNo() + '</div><h3>Check the calculator badge</h3><p>Every maths question says whether you can use a calculator. If it says <b>No calculator</b>, work it out on paper.</p></div>' +
    '<div class="panel"><div class="ill" style="font-size:14px;font-weight:600;text-align:center">Jotter check<br><span style="font-weight:400">What did you get for <b>B3</b>?</span></div><h3>Jotter checks</h3><p>Now and then you’ll be asked for an earlier answer. ' + (onScreen(k) ? 'Your working is shown, so write it down properly the first time.' : 'Look it up in your book. That’s why the codes matter.') + '</p></div>' +
    '<div class="panel"><div class="ill"><span class="btn small ghost">Hint</span><span aria-hidden="true">→</span><span class="btn small ghost">Example</span></div><h3>Stuck? Try, then get help</h3><p>Have a go first. Then get a hint, then a worked example. Still stuck? Say why and ' + esc(S.teacher || 'your teacher') + ' will help.</p></div>' +
    '</div><div class="panel obfirst"><h2>First: three quick check-ups</h2><p>They find your level in each subject. Nothing counts against you, so just do your best. You get XP for every question and every check-up.</p>' +
    '<div class="row" style="--c:var(--maths)"><span class="dot"></span><span><b>Maths</b><small>' + mq + ' questions · about 10 minutes</small></span><span></span></div>' +
    '<div class="row" style="--c:var(--sci)"><span class="dot"></span><span><b>Science</b><small>12 questions · about 8 minutes</small></span><span></span></div>' +
    '<div class="row" style="--c:var(--eng)"><span class="dot"></span><span><b>Reading</b><small>Short passages with questions · about 10 minutes</small></span><span></span></div>' +
    '<div class="under"><button class="btn sub" data-act="introgo" data-subj="maths">Start the maths check-up</button><button class="btn ghost" data-act="introskip">Look around first</button></div></div></div></section>';
}

/* ---------- sessions are saved after every step, so leaving and coming back carries on from the same question ---------- */
let kT = null;
function keepSess() {
  const k = kid(); if (!k || !sess || !sess.key) return;
  k.res = k.res || {};
  if (sess.end || sess.phase === 'done') { if (k.res[sess.key]) { delete k.res[sess.key]; save([k.id]); } return; }
  if (sess.intro) return;
  const c = sess.cur; if (c && c.tStart && !c.done) { c.tAcc = (c.tAcc || 0) + (Date.now() - c.tStart); c.tStart = Date.now(); }
  k.res[sess.key] = { at: Date.now(), s: JSON.parse(JSON.stringify(sess, (key, v) => (key === 'sk' && v && v.strand) || (key === 'p' && v && v.sections) ? v.id : key === 'tStart' ? undefined : v)) };
  Object.keys(k.res).sort((a, b) => k.res[b].at - k.res[a].at).slice(6).forEach(x => delete k.res[x]);
  save([k.id]);
}
const keepSoon = () => { clearTimeout(kT); kT = setTimeout(keepSess, 700); };
function resumeSess(key) {
  const k = kid(), r = k.res && k.res[key]; if (!r) return false;
  if (Date.now() - r.at > 4 * 864e5) { delete k.res[key]; return false; }
  const s = JSON.parse(JSON.stringify(r.s));
  if (s.cur && typeof s.cur.sk === 'string') s.cur.sk = SK[s.cur.sk];
  if (s.kind === 'read') s.p = RBY[s.p];
  if ((s.cur && s.cur.sk === undefined && s.cur.it && s.cur.it.t === 'q') || (s.kind === 'read' && !s.p)) { delete k.res[key]; return false; }
  s.ink = s.ink || {}; sess = s; render(); toast('Carrying on where you left off.'); return true;
}
function progOf(k, key) {
  const r = k.res && k.res[key]; if (!r) return ''; const s = r.s;
  if (s.kind === 'practice') { const qs = s.queue.filter(x => x.t === 'q' || x.t === 'jot').length, d = s.queue.slice(0, s.i + (s.cur && s.cur.done ? 1 : 0)).filter(x => x.t === 'q' || x.t === 'jot').length; return d + ' of ' + qs + ' done'; }
  if (s.kind === 'place') return Math.max(0, s.n - 1) + ' of ' + s.max + ' done';
  if (s.kind === 'read') return s.phase === 'q' ? 'On question ' + (s.qi + 1) : s.phase === 'write' ? 'Writing' : 'Reading part ' + (s.sec + 1);
  return 'Started';
}
const hwKey = (k, it, i) => it.kind === 'place' ? (it.subj === 'reading' ? 'rpl' : 'pl:' + it.subj) : it.kind === 'read' ? 'rd:' + it.pid : 'hw:' + k.hw.date + ':' + i;

/* ---------- the bus stop: short division you can see, learnt in small levels and used as working ---------- */
// one column per digit: carried-in remainder, the number being divided (w), the answer digit, what is left over
function busPlan(n, d) { let cin = 0; return String(n).split('').map(ch => { const dig = +ch, w = cin * 10 + dig, qd = Math.floor(w / d), r = w - qd * d, col = { dig, cin, w, qd, r }; cin = r; return col; }); }
const rint = (a, b) => a + Math.floor(rand() * (b - a + 1));
const BUSSK = { 'y5-shortdiv': 'short', 'y6-longdiv': 'long' };
const busOf = q => q && q.bus ? q.bus : null;
// st: { q: [answer digits], c: [carry digits], cur: column, ph: 'q'|'c', inputs, mq/mc: marks per column }
function busHTML(n, d, st) {
  const P = busPlan(n, d), K = P.length; st = st || {};
  const cell = (i, top) => {
    if (top) {
      const m = st.mq ? ' ' + (st.mq[i] || '') : '', cur = st.cur === i && st.ph === 'q' ? ' cur' : '';
      if (st.inputs) return '<span class="bc bqc' + m + '"><input class="ab bx" id="bq' + i + '" data-o="' + (i * 2) + '" maxlength="1" autocomplete="off" inputmode="' + (touchKb() ? 'none' : 'numeric') + '" aria-label="Answer digit ' + (i + 1) + '" value="' + esc((st.q || [])[i] || '') + '"' + (st.ro ? ' disabled' : '') + '></span>';
      return '<span class="bc bqc' + m + cur + '">' + (st.q && st.q[i] != null && st.q[i] !== '' ? esc(st.q[i]) : st.cur === i && st.ph === 'q' ? '?' : '') + '</span>';
    }
    const cy = (st.c || [])[i], mc = st.mc ? ' ' + (st.mc[i] || '') : '', hot = st.cur === i ? ' hot' : '';
    const carry = i === 0 ? '' : st.inputs ? '<input class="ab bxc' + mc + '" id="bc' + i + '" data-o="' + (i * 2 - 1) + '" maxlength="' + String(d - 1).length + '" autocomplete="off" inputmode="' + (touchKb() ? 'none' : 'numeric') + '" aria-label="Carry into digit ' + (i + 1) + '" value="' + esc(cy || '') + '"' + (st.ro ? ' disabled' : '') + '>' : (cy != null && cy !== '' && cy !== '0' && cy !== 0 ? '<span class="cy' + mc + '">' + esc(cy) + '</span>' : st.cur === i && st.ph === 'c' ? '<span class="cy ask">?</span>' : '');
    return '<span class="bc bdc' + hot + '">' + carry + '<span class="dg">' + P[i].dig + '</span></span>';
  };
  let h = '<div class="bus' + (st.inputs ? ' bpad' : '') + '" style="--k:' + K + '" role="group" aria-label="Bus stop for ' + n + ' divided by ' + d + '"><span></span>';
  for (let i = 0; i < K; i++) h += cell(i, true);
  h += '<span class="bdv">' + d + '</span>';
  for (let i = 0; i < K; i++) h += cell(i, false);
  return h + '</div>';
}
// the times table for the divisor, so big numbers are just lots of small table facts
const ttHTML = (d, hi) => '<div class="tt" aria-label="' + d + ' times table">' + [1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => '<span' + (i === hi ? ' class="hi"' : '') + '><small>' + i + ' ×</small>' + i * d + '</span>').join('') + '</div>';
function busSay(col, d, first) {
  const pre = col.cin ? 'The carried ' + col.cin + ' makes ' + col.w + '. ' : '';
  if (!col.qd) return pre + d + ' doesn’t go into ' + col.w + '. ' + (first ? 'Leave it blank (or write 0)' : 'Write 0 — it holds the place') + ', and carry the ' + col.w + '.';
  return pre + 'How many ' + d + 's in ' + col.w + '? ' + d + ' × ' + col.qd + ' = ' + col.qd * d + ' fits' + ((col.qd + 1) * d > col.w ? ', but ' + d + ' × ' + (col.qd + 1) + ' = ' + (col.qd + 1) * d + ' is too big' : '') + '. Write ' + col.qd + (col.r ? ', and carry the ' + col.r + ' left over.' : '. Nothing left over.');
}
// levels: small and friendly first, then carrying, then too-small first digits, zeros, and finally big numbers
const BUSLV = {
  short: [['One digit at a time', 2, 0], ['Carrying', 2, 1], ['When the first digit is too small', 3, 2], ['Zeros in the answer', 4, 3], ['Big numbers', 6, 4], ['On your own', 5, 5]],
  long: [['Two-digit divisors', 3, 2], ['Carrying bigger numbers', 4, 1], ['Zeros in the answer', 5, 3], ['On your own', 5, 5]]
};
function busMake(kind, lv) {
  const [, len, t] = BUSLV[kind][lv];
  for (let g = 0; g < 400; g++) {
    const d = kind === 'long' ? pick([12, 13, 14, 15, 16, 17, 18, 19, 21, 22, 23, 24, 25]) : t === 0 ? rint(2, 4) : t === 4 || t === 5 ? rint(6, 9) : rint(3, 9);
    let q;
    if (t === 0) { const a = rint(1, Math.floor(9 / d)), b = rint(1, Math.floor(9 / d)); q = a * 10 + b; }
    else q = rint(Math.ceil(10 ** (len - 1) / d), Math.floor((10 ** len - 1) / d));
    const n = d * q, P = busPlan(n, d), s = String(q);
    if (String(n).length !== len) continue;
    if (q % 10 === 0 || (t < 3 && /0/.test(s)) || (kind === 'long' && q < 10)) continue;
    if (t === 1 && ((kind === 'short' && !P[0].qd) || !P.slice(0, -1).some(c => c.r))) continue;
    if (t === 2 && P[0].qd) continue;
    if (t === 3 && !/0/.test(s.slice(0, -1))) continue;
    if ((t === 4 || t === 5) && P.filter(c => c.r).length < 2) continue;
    return { n, d };
  }
  return { n: 84, d: 4 };
}
const busOpts = (v, max) => { const o = [v]; for (const x of shuffle([v + 1, v - 1, v + 2, v - 2])) if (x >= 0 && x <= max && !o.includes(x) && o.length < 3) o.push(x); return o.sort((a, b) => a - b); };
function busCards(sk) {
  const kind = BUSSK[sk.id], ex = busMake(kind, kind === 'long' ? 0 : 2);
  const cards = [{ k: 'bwatch', n: ex.n, d: ex.d, shown: 0 }];
  BUSLV[kind].forEach((L, lv) => { const p = busMake(kind, lv); cards.push({ k: 'bus', lv, of: BUSLV[kind].length, name: L[0], solo: L[2] === 5, n: p.n, d: p.d, col: 0, ph: 'q', q: [], c: [], miss: 0, last: null, opts: null, tt: L[2] < 3 }); });
  return cards;
}
function busStep(cd) { // tiles for the current prompt
  const P = busPlan(cd.n, cd.d), col = P[cd.col];
  if (cd.ph === 'q') return cd.solo ? [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] : busOpts(col.qd, 9);
  return busOpts(col.r, cd.d - 1);
}
function vBusCard(c, cd) {
  const P = busPlan(cd.n, cd.d), col = P[cd.col], done = cd.col >= P.length, F2 = n => Number(n).toLocaleString('en-GB');
  let h = '<p class="lk">Level ' + (cd.lv + 1) + ' of ' + cd.of + ' · ' + esc(cd.name) + '</p><div class="lq">' + F2(cd.n) + ' ÷ ' + cd.d + '</div>' + busHTML(cd.n, cd.d, { q: cd.q, c: cd.c, cur: done ? -1 : cd.col, ph: cd.ph });
  if (done) {
    const ans = Math.round(cd.n / cd.d);
    h += '<div class="lfb ok"><b>' + pick(['Nailed it!', 'That’s it!', 'Spot on!']) + '</b> ' + F2(cd.n) + ' ÷ ' + cd.d + ' = <b>' + F2(ans) + '</b>' + (cd.miss ? '' : ' — no slips!') + '<br><small>Check: ' + F2(ans) + ' × ' + cd.d + ' = ' + F2(cd.n) + ' ✓</small></div>';
    return { h, foot: '<button class="btn sub lgo" data-act="lnext" data-focus>' + (cd.lv + 1 < cd.of ? 'Next level' : 'Continue') + '</button>' };
  }
  const prompt = cd.ph === 'q'
    ? (cd.solo ? 'What goes above the <b>' + col.dig + '</b>?' : (col.cin ? 'The carried ' + col.cin + ' makes <b>' + col.w + '</b>. ' : '') + 'How many <b>' + cd.d + 's</b> go into <b>' + col.w + '</b>?')
    : (cd.solo ? 'What do you carry?' : cd.d + ' × ' + col.qd + ' = ' + col.qd * cd.d + '. What’s left over from <b>' + col.w + '</b> to carry?');
  const opts = cd.opts || busStep(cd);
  h += (cd.last && cd.ph === 'q' ? '<p class="blast">✓ ' + cd.last + '</p>' : '') + '<p class="bprompt">' + prompt + '</p><div class="tiles3' + (opts.length > 4 ? ' pad10' : '') + '">' + opts.map(o => '<button class="tile3' + ((cd.bad || []).includes(o) ? ' wrong' : '') + '" data-act="bpick" data-v="' + o + '"' + ((cd.bad || []).includes(o) ? ' disabled' : '') + '>' + o + '</button>').join('') + '</div>';
  if (cd.err) h += '<div class="lfb no"><b>Not quite.</b> ' + cd.err + '</div>';
  h += cd.tt || cd.err ? '<p class="lk" style="margin-top:14px">' + cd.d + ' times table</p>' + ttHTML(cd.d, cd.ph === 'c' ? col.qd : null) : '<button class="btn small ghost" data-act="btt" style="margin-top:12px">Show the ' + cd.d + ' times table</button>';
  return { h, foot: '' };
}
function busPick(cd, v) {
  const P = busPlan(cd.n, cd.d), col = P[cd.col];
  if (cd.ph === 'q') {
    if (v !== col.qd) { cd.miss++; (cd.bad = cd.bad || []).push(v); cd.err = v * cd.d > col.w ? cd.d + ' × ' + v + ' = ' + v * cd.d + ', which is more than ' + col.w + '. Too big.' : cd.d + ' × ' + v + ' = ' + v * cd.d + '. Another ' + cd.d + ' still fits in ' + col.w + ', so go higher.'; return false; }
    cd.q[cd.col] = cd.col === 0 && !v ? '' : String(v); cd.err = null; cd.bad = [];
    cd.last = !v ? cd.d + ' doesn’t go into ' + col.w + (cd.col ? ', so write 0.' : '.') : cd.d + ' × ' + v + ' = ' + v * cd.d + ' fits, ' + cd.d + ' × ' + (v + 1) + ' = ' + (v + 1) * cd.d + ' is too big.';
    if (cd.col === P.length - 1) { cd.col++; cd.opts = null; return true; }
    cd.ph = 'c'; cd.opts = busStep(cd); return true;
  }
  if (v !== col.r) { cd.miss++; (cd.bad = cd.bad || []).push(v); cd.err = col.w + ' − ' + col.qd * cd.d + ' = ' + col.r + '. That’s what’s left to carry.'; return false; }
  cd.c[cd.col + 1] = String(v); cd.err = null; cd.bad = []; cd.last = col.w + ' − ' + col.qd * cd.d + ' = ' + v + (v ? ', carry the ' + v + '.' : ', nothing to carry.');
  cd.col++; cd.ph = 'q'; cd.opts = busStep(cd); return true;
}
function vBusWatch(cd) {
  const P = busPlan(cd.n, cd.d), k = cd.shown, F2 = n => Number(n).toLocaleString('en-GB');
  const q = P.map((c, i) => i < k ? (i === 0 && !c.qd ? '' : String(c.qd)) : ''), cc = P.map((c, i) => i > 0 && i <= k && P[i - 1].r ? String(P[i - 1].r) : '');
  let h = '<p class="lk">Watch one</p><div class="lq">' + F2(cd.n) + ' ÷ ' + cd.d + '</div><p class="bhow">Write the number under the “bus stop” and ' + cd.d + ' outside. Then go along the digits from the left.</p>' + busHTML(cd.n, cd.d, { q, c: cc, cur: k < P.length ? k : -1, ph: 'q' });
  h += '<ol class="lsteps">' + P.slice(0, k).map((c, i) => '<li>' + busSay(c, cd.d, i === 0) + '</li>').join('') + (k >= P.length ? '<li><b>Answer: ' + F2(cd.n / cd.d) + '</b>. Check: ' + F2(cd.n / cd.d) + ' × ' + cd.d + ' = ' + F2(cd.n) + ' ✓</li>' : '') + '</ol>';
  const foot = k < P.length ? '<button class="btn sub lgo" data-act="lstep" data-focus>' + (k ? 'Next digit' : 'Start') + '</button><span class="mute">' + k + ' of ' + P.length + ' digits</span>' : '<button class="btn sub lgo" data-act="lnext" data-focus>Now you try, level by level</button>';
  return { h, foot };
}
// marking a bus stop the learner filled in: find the first slip and say exactly what went wrong
function busMark(n, d, bq, bc) {
  const P = busPlan(n, d), mq = [], mc = []; let first = null;
  const val = x => x == null || x === '' ? null : +x;
  P.forEach((col, i) => {
    if (i > 0) { const want = P[i - 1].r, got = val(bc[i]); const ok = got === want || (got == null && want === 0); mc[i] = ok ? 'ok' : 'bad'; if (!ok && !first) first = 'After ' + P[i - 1].w + ' ÷ ' + d + ' = ' + P[i - 1].qd + ', the left over is ' + P[i - 1].w + ' − ' + P[i - 1].qd * d + ' = <b>' + want + '</b>. ' + (got == null ? 'You didn’t carry it' : 'You carried ' + got) + '.'; }
    const got = val(bq[i]), ok = got === col.qd || (got == null && col.qd === 0 && i === 0); mq[i] = ok ? 'ok' : 'bad';
    if (!ok && !first) first = (col.cin ? 'With the carried ' + col.cin + ' it’s ' + col.w + ' ÷ ' + d + '. ' : col.w + ' ÷ ' + d + ': ') + (col.qd ? d + ' × ' + col.qd + ' = ' + col.qd * d + ' is the most that fits, so it’s <b>' + col.qd + '</b>' : d + ' doesn’t go into ' + col.w + ', so it’s <b>0</b>') + (got == null ? '. You left it blank.' : ', not ' + got + '.') + (got != null && got * d > col.w ? ' (' + d + ' × ' + got + ' = ' + got * d + ' is too big.)' : '');
  });
  return { mq, mc, first, used: bq.some(x => x !== '' && x != null) };
}
function busSlip(c) { const b = busOf(c.q); if (!b || !c.busq || !c.busq.some(x => x)) return 1; const m = busMark(b[0], b[1], c.busq, c.busc || []); const i = m.mq.findIndex((x, j) => x === 'bad' || m.mc[j] === 'bad'); return i < 0 ? 1 : i + 1; }
const busSlipN = (c, w) => w === 'sol' ? busSlip(c) : 1;
function busNote(c) {
  const b = busOf(c.q); if (!b || !c.busq || !c.busq.some(x => x)) return '';
  const m = busMark(b[0], b[1], c.busq, c.busc || []);
  return '<div class="jot fin"><div class="jbar"><b>Your bus stop</b></div><div class="bwrap">' + busHTML(b[0], b[1], { q: c.busq, c: c.busc || [], mq: m.mq, mc: m.mc }) + '</div>' + (m.first ? '<div class="wnote bad"><b>' + (c.ok ? 'Right answer, but there’s a slip in your bus stop.' : 'Here’s where it went wrong:') + '</b> ' + m.first + '</div>' : c.ok ? '' : '<div class="wnote">Your bus stop is right — check you copied the answer across.</div>') + '</div>';
}
function busPad(c) {
  const b = busOf(c.q); c.busq = c.busq || []; c.busc = c.busc || [];
  return '<div class="jot buspad"><div class="jbar"><b>Bus stop</b><span class="sp"></span><button type="button" class="jb" data-act="btt">' + (c.tt ? 'Hide' : 'Show') + ' the ' + b[1] + ' times table</button></div><div class="bwrap">' + busHTML(b[0], b[1], { q: c.busq, c: c.busc, inputs: true }) + '</div><p class="bhint">Fill in the top a digit at a time. Put what’s left over in the small box before the next digit. Your answer fills in below.</p>' + (c.tt ? ttHTML(b[1]) : '') + '</div>';
}
function busInput(t) {
  const c = sess && sess.cur; if (!c || !busOf(c.q)) return;
  const i = +t.id.slice(2), isQ = t.id[1] === 'q', v = t.value.replace(/\D/g, ''); if (v !== t.value) t.value = v;
  (isQ ? c.busq = c.busq || [] : c.busc = c.busc || [])[i] = v;
  const s = (c.busq || []).map(x => x || '0').join('').replace(/^0+(?=\d)/, ''), a = main().querySelector('form.ans #a0');
  if (a && !a.disabled && (c.busq || []).some(x => x)) a.value = s;
  keepSoon();
  if (v && (v.length >= +t.maxLength || (!isQ && +v * 10 >= busOf(c.q)[1]))) { const all = [...main().querySelectorAll('.bus.bpad input')].sort((x, y) => x.dataset.o - y.dataset.o), j = all.indexOf(t); if (all[j + 1]) all[j + 1].focus(); }
}

/* ---------- worked solutions, one step at a time (less to read at once) ---------- */
const tooBig = (d, q) => '<span class="nope">' + d + ' × ' + (q + 1) + ' = ' + (q + 1) * d + ' ✗ too big</span>';
function busSol(q, n, w) {
  const [N, d] = q.bus, P = busPlan(N, d), K = P.length, k = Math.min(n, K + 1), F2 = x => Number(x).toLocaleString('en-GB');
  const shown = Math.min(k, K), qq = P.map((c, i) => i < shown ? (i === 0 && !c.qd ? '' : String(c.qd)) : ''), cc = P.map((c, i) => i > 0 && i < shown && P[i - 1].r ? String(P[i - 1].r) : '');
  let h = busHTML(N, d, { q: qq, c: cc, cur: k <= K ? k - 1 : -1, ph: 'q' }), card;
  if (k <= K) {
    const c = P[k - 1], last = k === K;
    card = '<div class="bcard"><p class="bh">Step ' + k + ' of ' + K + ' · look at <b>' + c.w + '</b>' + (c.cin ? ' <small>(the carried ' + c.cin + ' and the ' + c.dig + ')</small>' : '') + '</p>' +
      (c.qd ? '<p class="bm"><span class="yes">' + d + ' × ' + c.qd + ' = ' + c.qd * d + ' ✓ fits</span>' + tooBig(d, c.qd, c.w) + '</p>' : '<p class="bm"><span class="nope">' + d + ' × 1 = ' + d + ' ✗ too big for ' + c.w + '</span></p>') +
      '<p class="bw">' + (c.qd ? 'Write <b>' + c.qd + '</b> on top' : k === 1 ? 'Leave the top blank' : 'Write <b>0</b> on top') + (last ? '' : c.r ? ' · ' + (c.qd ? c.w + ' − ' + c.qd * d + ' = ' + c.r + ', so ' : '') + 'carry <b>' + c.r + '</b>' : ' · nothing to carry') + '</p></div>';
  } else card = '<div class="bcard done"><p class="bh">' + F2(N) + ' ÷ ' + d + ' = <b>' + F2(N / d) + '</b></p><p class="bw">Check: ' + F2(N / d) + ' × ' + d + ' = ' + F2(N) + ' ✓</p></div>';
  const nav = '<div class="solnav">' + (k > 1 ? '<button type="button" class="btn small ghost" data-act="solstep" data-w="' + w + '" data-d="-1">◀ Back</button>' : '') + (k <= K ? '<button type="button" class="btn small" data-act="solstep" data-w="' + w + '" data-d="1">' + (k === K ? 'See the answer' : 'Next step ▶') + '</button>' : '') + '</div>';
  return '<div class="sol"><div class="bwrap">' + h + '</div>' + card + nav + '</div>';
}
function solHTML(q, w, start) {
  const c = sess && sess.cur, key = w + 'N', n = (c && c[key]) || start || 1;
  if (q.bus) return busSol(q, n, w);
  const st = q.steps || [];
  if (st.length <= 2) return stepsHTML(q);
  const k = Math.min(n, st.length);
  return '<div class="sol">' + (q.plan ? '<p class="plan"><b>Plan:</b> ' + q.plan + '</p>' : '') + '<ol class="steps stepper">' + st.slice(0, k).map((x, i) => '<li class="' + (i < k - 1 ? 'past' : 'now') + '">' + x + '</li>').join('') + '</ol>' +
    (k < st.length ? '<div class="solnav"><button type="button" class="btn small" data-act="solstep" data-w="' + w + '" data-d="1">Next step ▶</button><span class="mute">' + k + ' of ' + st.length + '</span><span class="sp"></span><button type="button" class="btn small ghost" data-act="solstep" data-w="' + w + '" data-d="99">Show all</button></div>' : '') + '</div>';
}

/* ---------- lessons: learn a skill step by step (key ideas, watch one, build one together, then try one) ---------- */
// turn one worked step into a fill-the-gap: hide its key number and offer three tiles
function gapOf(step) {
  const main = String(step).split(' <span class="why">')[0], why = String(step).slice(main.length), segs = main.split(/(<[^>]+>)/), cands = [];
  let inB = false;
  segs.forEach((sg, i) => {
    if (sg.startsWith('<')) { if (/^<b[\s>]/.test(sg)) inB = true; if (/^<\/b>/.test(sg)) inB = false; return; }
    const re = /−?\d[\d,]*(\.\d+)?/g; let m;
    while ((m = re.exec(sg))) { const s = m[0].replace(/,$/, ''); cands.push({ i, at: m.index, s, bold: inB, eq: /=\s*$/.test(sg.slice(0, m.index)) }); }
  });
  if (!cands.length) return null;
  const c = cands.find(x => x.bold) || cands.find(x => x.eq) || cands[cands.length - 1];
  const val = s => +String(s).replace(/,/g, '').replace('−', '-'), v = val(c.s), dp = (c.s.split('.')[1] || '').length, comma = c.s.includes(',');
  const show = n => { let t = dp ? n.toFixed(dp) : String(Math.round(n)); if (comma || Math.abs(n) >= 10000) t = Number(t).toLocaleString('en-GB', { minimumFractionDigits: dp, maximumFractionDigits: dp }); return t.replace('-', '−'); };
  const pool = [v + 1, v - 1, v + 2, v * 10, v / 10, v + 10, v - 10, -v, +String(Math.abs(Math.round(v))).split('').reverse().join('') * Math.sign(v || 1)].concat(cands.map(x => val(x.s)));
  const opts = [...new Set(pool.filter(n => isFinite(n) && Math.abs(n - v) > 1e-9 && (v < 0 || n >= 0) && (dp || Number.isInteger(n))).map(show))].filter(t => t !== c.s);
  if (opts.length < 2) return null;
  const pickd = shuffle(opts).slice(0, 2);
  segs[c.i] = segs[c.i].slice(0, c.at) + '\u0000' + segs[c.i].slice(c.at + c.s.length);
  return { html: segs.join(''), why, ans: c.s, opts: shuffle([c.s, ...pickd]) };
}
function makeLesson(it) {
  const sk = SK[it.id], cards = [], maths = sk.subj === 'maths';
  (sk.learn || []).slice(0, 3).forEach((l, i, a) => cards.push({ k: 'idea', n: i + 1, of: a.length, html: maths ? l : esc(l) }));
  if (BUSSK[sk.id]) cards.push(...busCards(sk));
  else if (maths) {
    let ex = sk.gen(); for (let i = 0; i < 20 && (ex.steps || []).length < 2; i++) ex = sk.gen();
    cards.push({ k: 'watch', ex, shown: 1 });
    let ex2 = null, gaps = null; for (let i = 0; i < 30; i++) { const e = sk.gen(); if (plain(e.q) === plain(ex.q)) continue; const g = (e.steps || []).map(gapOf); if (g.filter(Boolean).length >= 1) { ex2 = e; gaps = g; break; } }
    if (ex2) cards.push({ k: 'build', ex: ex2, gaps, si: 0, pick: null, score: 0 });
  } else {
    const t = sk; for (let i = 0; i < 2; i++) { const q = sciQ(t); if (q.type === 'mc') cards.push({ k: 'check', q, pick: null }); }
  }
  cards.push({ k: 'done' });
  return { it, sk, lesson: true, cards, ci: 0, t0: Date.now(), got: 0 };
}
const fillGap = (g, shown) => g.html.replace('\u0000', shown);
function vLesson(c, bar) {
  const sk = c.sk, card = c.cards[c.ci], s = SUBJ[sk.subj], pct = Math.round(c.ci / (c.cards.length - 1) * 100);
  let h = '', foot = '';
  const tiles = (opts, pick, ans, act) => '<div class="tiles3">' + opts.map((o, i) => '<button class="tile3' + (pick != null ? (o === ans ? ' right' : i === pick ? ' wrong' : '') : '') + '" data-act="' + act + '" data-i="' + i + '"' + (pick != null ? ' disabled' : '') + '>' + o + '</button>').join('') + '</div>';
  const fb = (ok, msg) => '<div class="lfb ' + (ok ? 'ok' : 'no') + '"><b>' + (ok ? pick(['Nice!', 'Yes!', 'Spot on!', 'That’s it!']) : 'Not quite.') + '</b> ' + msg + '</div>';
  if (card.k === 'bwatch' || card.k === 'bus') { const r = card.k === 'bus' ? vBusCard(c, card) : vBusWatch(card); h = r.h; foot = r.foot; }
  else if (card.k === 'idea') { h = '<p class="lk">Key idea ' + card.n + ' of ' + card.of + '</p><div class="lidea">' + card.html + '</div>'; foot = '<button class="btn sub lgo" data-act="lnext" data-focus>Got it</button>'; }
  else if (card.k === 'watch') {
    const ex = card.ex, st = ex.steps || [];
    h = '<p class="lk">Watch one</p><div class="lq">' + ex.q + '</div>' + (ex.pic || '') + (ex.plan ? '<p class="plan"><b>Plan:</b> ' + ex.plan + '</p>' : '') + '<ol class="lsteps">' + st.slice(0, card.shown).map(x => '<li>' + x + '</li>').join('') + '</ol>';
    foot = card.shown < st.length ? '<button class="btn sub lgo" data-act="lstep" data-focus>Next step</button><span class="mute">' + card.shown + ' of ' + st.length + '</span>' : '<button class="btn sub lgo" data-act="lnext" data-focus>Now let’s build one together</button>';
  }
  else if (card.k === 'build') {
    const ex = card.ex, st = ex.steps || [], j = card.si, g = card.gaps[j];
    h = '<p class="lk">Build one together</p><div class="lq">' + ex.q + '</div>' + (ex.pic || '') + '<ol class="lsteps">' + st.slice(0, j).map(x => '<li>' + x + '</li>').join('');
    if (!g) { h += '<li>' + st[j] + '</li></ol>'; foot = '<button class="btn sub lgo" data-act="lstep" data-focus>' + (j + 1 < st.length ? 'Next step' : 'Continue') + '</button>'; }
    else if (card.pick == null) { h += '<li class="now">' + fillGap(g, '<span class="gap">?</span>') + '</li></ol><p class="lk" style="margin-top:14px">What goes in the gap?</p>' + tiles(g.opts, null, g.ans, 'lpick'); }
    else { const ok = g.opts[card.pick] === g.ans; h += '<li class="now">' + fillGap(g, '<span class="gap ' + (ok ? 'ok' : 'no') + '">' + g.ans + '</span>') + g.why + '</li></ol>' + tiles(g.opts, card.pick, g.ans, 'lpick'); foot = fb(ok, ok ? '' : 'It’s <b>' + g.ans + '</b>. Read the grey line to see why.') + '<button class="btn sub lgo" data-act="lstep" data-focus>' + (j + 1 < st.length ? 'Next step' : 'Continue') + '</button>'; }
  }
  else if (card.k === 'check') {
    const q = card.q; h = '<p class="lk">Quick check</p><div class="lq">' + q.q + '</div>' + tiles(q.choices, card.pick, q.choices[q.a], 'lcheck');
    if (card.pick != null) { const ok = card.pick === q.a; foot = fb(ok, (ok ? '' : 'It’s <b>' + q.choices[q.a] + '</b>. ') + (q.steps || [''])[0]) + '<button class="btn sub lgo" data-act="lnext" data-focus>Continue</button>'; }
  }
  else if (card.k === 'done') {
    h = '<div class="ldone">' + tick + '<h2>Lesson done</h2><p>' + esc(sk.title) + ' · +10 XP</p><p class="mute">' + (sess.queue[sess.i + 1] && sess.queue[sess.i + 1].lessonTry ? (BUSSK[sk.id] ? 'Now try one on your own. The bus stop is ready under the question.' : 'Now try one on your own. The plan stays on screen to help you.') : 'Nice work.') + '</p></div>';
    foot = '<button class="btn sub lgo" data-act="lnext" data-focus>' + (sess.queue[sess.i + 1] ? 'Try one on my own' : 'Finish') + '</button>';
  }
  return '<div class="stage">' + bar + '<div class="card lesson"><div class="lbar"><span>Learn · ' + esc(sk.title) + '</span><span class="lprog"><i style="width:' + pct + '%;background:' + s.v + '"></i></span>' + (c.it.stuck || card.k === 'done' ? '' : '<button class="btn small ghost" data-act="lskip" title="Already know this? Go straight to the questions.">Skip</button>') + '</div><div class="lbody">' + h + '</div>' + (foot ? '<div class="lfoot">' + foot + '</div>' : '') + '</div></div>';
}
function lessonDone(c) {
  const k = kid(), id = c.sk.id; k.m[id] = k.m[id] || { p: pOf(k, c.sk), n: 0, c: 0, wr: 0 }; k.m[id].seen = true; k.m[id].taught = Date.now();
  (sess.taught = sess.taught || {})[id] = true; gain(k, 10); sess.secs = (sess.secs || 0) + Math.min(900, Math.round((Date.now() - c.t0) / 1000));
  k.lessons = [{ t: Date.now(), id, secs: Math.round((Date.now() - c.t0) / 1000), got: c.got }].concat(k.lessons || []).slice(0, 40); save([k.id]);
}
function startLesson(id) {
  const sk = SK[id]; if (!sk) return; const key = 'ls:' + id; if (resumeSess(key)) return;
  sess = { kind: 'practice', key, ids: [id], subj: sk.subj, ink: {}, secs: 0, title: 'Learn: ' + sk.title, queue: [{ t: 'lesson', id }, { t: 'q', id, lessonTry: true }, { t: 'q', id }, { t: 'q', id }], i: -1, xp: 0, right: 0, total: 0, from: null, letter: LETTERS[(dayNum(today()) + 3) % LETTERS.length], n: 0, jots: [], used: {}, before: [[id, stat(kid(), sk)]] };
  next();
}
function skillDlg(id) {
  const k = kid(), sk = SK[id]; if (!sk) return; const st = stat(k, sk), rec = st === 'weak' || st === 'new' || pOf(k, sk) < .45;
  dialog('<h2>' + esc(sk.title) + '</h2><p class="mute" style="margin-top:6px">' + SUBJ[sk.subj].name + ' · Year ' + sk.year + ' · ' + label(st) + '</p><div class="choose">' +
    '<button class="opt2" data-act="lesson" data-id="' + id + '"><b>Learn it step by step' + (rec ? ' <span class="recb">Recommended</span>' : '') + '</b><small>' + (BUSSK[id] ? 'Watch the bus stop, then fill it in yourself, level by level: from 2-digit numbers up to 6-digit ones. About 5 minutes.' : 'Key ideas, watch one worked out, build one together, then try one. About 3 minutes.') + '</small></button>' +
    '<button class="opt2" data-act="practise" data-id="' + id + '"><b>Practise questions</b><small>' + (sk.subj === 'maths' ? 5 : 6) + ' questions, marked as you go.</small></button></div><button class="btn ghost small" data-act="closedlg" style="margin-top:12px">Cancel</button>');
}

/* ---------- sessions ---------- */
const LETTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
function startPractice(subj, ids, per, from) {
  const k = kid(), hw = from != null ? k.hw : null, item = hw && hw.items[from], drill = !!(item && item.drill);
  const key = from != null ? 'hw:' + (hw ? hw.date : today()) + ':' + from : 'sk:' + ids.join(',');
  if (resumeSess(key)) return;
  let queue = [];
  if (drill) { for (let i = 0; i < per; i++) ids.forEach(id => queue.push({ t: 'q', id })); }
  else ids.forEach(id => { const sk = SK[id], m = k.m[id]; if (!sk) return; const parked = !!(m && m.park && !(m.taught > m.park)), teach = parked || (from != null || ids.length > 1) && needsLesson(k, sk); if (teach) queue.push({ t: 'lesson', id }); const n = parked ? Math.min(per, 3) : per; for (let i = 0; i < n; i++) queue.push(i === 0 && teach ? { t: 'q', id, lessonTry: true } : { t: 'q', id }); });
  sess = { kind: 'practice', key, ids, drill, subj, ink: {}, secs: 0, title: drill ? 'Speed practice' : from != null ? 'Homework' : SK[ids[0]].title, queue, i: -1, xp: 0, right: 0, total: 0, from, letter: LETTERS[(dayNum(today()) + (from != null ? 0 : 7)) % LETTERS.length], n: 0, jots: [], used: {}, before: ids.map(id => [id, stat(k, SK[id])]) };
  next();
}
function sciQ(t) {
  sess.used[t.id] = sess.used[t.id] || []; let idx = t.questions.map((_, i) => i).filter(i => !sess.used[t.id].includes(i)); if (!idx.length) { sess.used[t.id] = []; idx = t.questions.map((_, i) => i); }
  const i = pick(idx); sess.used[t.id].push(i); const q = t.questions[i];
  if (!q.type || q.type === 'mc') { const order = shuffle(q.choices.map((_, j) => j)); return { type: 'mc', q: esc(q.q), choices: order.map(j => esc(q.choices[j])), a: order.indexOf(q.a), steps: [esc(q.why)], guess: 1 / q.choices.length }; }
  return { type: q.type, q: esc(q.q), a: q.a, unit: q.unit, calc: q.type === 'num', steps: [esc(q.why)], show: q.type === 'text' ? esc(q.a[0]) : null, fmt: q.type === 'num' ? 'number' + (q.unit ? ' (in ' + q.unit + ')' : '') : 'a word or short phrase' };
}
function next() {
  sess.i++; const it = sess.queue[sess.i];
  if (!it) return finish();
  if (it.t === 'q') { const sk = SK[it.id]; sess.n++; sess.cur = { it, sk, q: sk.subj === 'maths' ? sk.gen() : sciQ(sk), code: sess.letter + sess.n, help: 0, done: false, tStart: Date.now(), shownAt: Date.now() }; }
  else if (it.t === 'jot') { sess.cur = { it, jot: true, code: it.code, done: false, q: jotQ(it) }; }
  else if (it.t === 'lesson') sess.cur = makeLesson(it);
  else sess.cur = { it, sk: SK[it.id], learn: true };
  render();
}
function jotQ(it) { const a = it.a, opts = [a]; const near = [a + 1, a - 1, a * 10, a + 10, a / 10, a - 2, a + 3, a * 2].map(x => Math.round(x * 1e6) / 1e6); for (const x of shuffle(near)) if (!opts.includes(x) && opts.length < 4) opts.push(x); const ch = shuffle(opts); return { type: 'mc', q: 'Jotter check: what was your answer to question <b>' + it.code + '</b>?<br><small>' + it.skill + '. ' + (onScreen(kid()) ? 'Look back in your jotter to find it.' : 'Look in your exercise book.') + '</small>', choices: ch.map(J.F), a: ch.indexOf(a) }; }
/* ---------- guesses: a very quick or wildly-off wrong answer with no working gets a kind "was that a guess?" ---------- */
const expSecs = (sk, q) => Math.min(target(sk), 8 + 6 * (q.steps || []).length);
const triedIt = c => !!(c.help || (c.wtxt && c.wtxt.trim()) || (c.ink && c.ink.length) || (c.busq && c.busq.some(x => x)) || (c.calcHist && c.calcHist.length));
function guessy(c, r, input) {
  const q = c.q, sk = c.sk; if (r.ok || triedIt(c) || (sess.noGuess || 0) >= 2) return '';
  const fast = c.secs < (q.type === 'mc' ? 4 : Math.max(5, .25 * expSecs(sk, q)));
  let off = false;
  if ((!q.type || q.type === 'num') && typeof q.a === 'number' && q.a && !r.trap) { const v = J.parseNum(String(input)); if (isFinite(v)) { const ratio = Math.abs(v / q.a); off = v === 0 || ratio > 20 || ratio < .05; } }
  return fast ? 'fast' : off ? 'off' : '';
}
/* Stopped one step early: the number typed is the result just before the last step (e.g. base × height, before halving).
   Only for skills where that is a real stage of the answer, so a stepping stone like 4 × 5 = 20 is never called "right so far". */
const EARLY = new Set(['y3-fracof', 'y6-bodmas', 'y6-pctof', 'y6-algebra', 'y6-mean', 'y6-areatri', 'y6-volume', 'y7-solve', 'y7-fdp', 'y7-angles', 'y7-substitute', 'y7-averages', 'y8-pctchange', 'y9-pythag', 'y9-angles', 'y10-proportion', 'y10-similar', 'y11-sinecos', 'y11-arcs', 'y11-functions']);
const STOPS = new Set(['early', 'trihalf', 'mean', 'pyth-root', 'pctchange', 'fracof']); // slips that are the same thing under another name
function earlyStop(sk, q, input) {
  if (!EARLY.has(sk.id) || (q.type && q.type !== 'num') || typeof q.a !== 'number') return null;
  const st = (q.steps || []).slice(); while (st.length && /^(Check|Or )/.test(st[st.length - 1])) st.pop(); if (st.length < 2) return null; const v = J.parseNum(String(input)); if (!isFinite(v) || Math.abs(v - q.a) < 1e-9) return null;
  const nums = t => (t.match(/[−-]?\d[\d,]*(?:\.\d+)?/g) || []).map(x => +x.replace(/,/g, '').replace('−', '-')), txt = x => plain(String(x).split('<span class="why">')[0]).trim();
  if (nums(plain(q.q)).some(x => Math.abs(x) === Math.abs(v))) return null;
  const prev = txt(st[st.length - 2]), last = txt(st[st.length - 1]), eq = prev.split(/[=≈]/), end = eq.length > 1 ? nums(eq[eq.length - 1]) : [], cut = Math.max(last.lastIndexOf('='), last.lastIndexOf('≈'));
  if (end.length !== 1 || Math.abs(end[0] - v) > 1e-9 || !nums(last.slice(0, cut < 0 ? last.length : cut)).some(x => Math.abs(x - v) < 1e-9)) return null;
  return { v: J.F(v), step: prev.replace(/\.$/, '') };
}
const isEmpty = v => Array.isArray(v) ? v.some(x => !String(x).trim()) : typeof v === 'string' && !v.trim();
function submit(input, force) {
  const k = kid(), c = sess.cur; if (!c || c.done) return;
  const q = c.q, r = J.check(q, input);
  if (!force && isEmpty(input)) { c.almost = 'Put your answer in first. Stuck? Try the hint.'; return render(); }
  if (!force && r.almost) { c.almost = r.almost; return render(); }
  if (!force && !r.ok && r.msg) { c.almost = r.msg; return render(); }
  const es = !force && !r.ok && !c.early && c.sk && !(r.trap && !STOPS.has(r.trap.tag)) ? earlyStop(c.sk, q, input) : null;
  if (es) { c.early = es; c.almost = null; const mk = k.mis.early = k.mis.early || { n: 0 }; mk.n++; mk.last = Date.now(); save([k.id]); return render(); }
  c.almost = null; c.done = true; c.ok = r.ok; c.input = input; c.trap = r.trap; c.secs = secsOf(c); c.tStart = null; sess.secs = (sess.secs || 0) + c.secs;
  if (c.code && !c.jot) (sess.ink = sess.ink || {})[c.code] = { ink: c.ink || [], txt: c.wtxt || '' };
  if (c.jot) { if (r.ok) gain(k, 5); logIt(k, 'jot', c.code, r.ok); save([k.id]); return render(); }
  sess.total++; const sk = c.sk, retry = c.it.retry;
  const luck = r.ok && q.type === 'mc' && c.secs < 3 && (q.steps || []).length >= 2 && !triedIt(c);
  bkt(k, sk, r.ok, { help: c.help > 1 || !!c.early, guess: luck ? .5 : q.guess || (q.type === 'mc' ? 1 / q.choices.length : .12) });
  c.askGuess = force ? '' : guessy(c, r, input); c.misTags = [];
  if (k.m[sk.id]) k.m[sk.id].seen = true;
  logIt(k, sk.subj, sk.id, r.ok, c.secs);
  if (r.ok && !c.help && !retry && k.m[sk.id]) k.m[sk.id].ts = (k.m[sk.id].ts || []).concat(c.secs).slice(-5);
  if (sk.subj === 'maths') addPage(k, c, input, r.ok);
  if (r.ok) { sess.right++; c.xpGot = retry ? 5 : c.help > 1 ? 4 : c.help || c.early ? 7 : 10; gain(k, c.xpGot); if (k.set.jotter && sk.subj === 'maths' && (!q.type || q.type === 'num') && !c.help && rand() < .3) { const at = Math.min(sess.queue.length, sess.i + 3 + Math.floor(rand() * 2)); sess.queue.splice(at, 0, { t: 'jot', code: c.code, a: q.a, skill: sk.title }); } }
  else { if (r.trap && r.trap.tag) { k.mis[r.trap.tag] = k.mis[r.trap.tag] || { n: 0 }; k.mis[r.trap.tag].n++; k.mis[r.trap.tag].last = Date.now(); c.misTags.push(r.trap.tag); } afterWrong(k, c, sk); }
  if (q.mis && !r.ok) { k.mis[q.mis] = k.mis[q.mis] || { n: 0 }; k.mis[q.mis].n++; k.mis[q.mis].last = Date.now(); c.misTags.push(q.mis); }
  save([k.id]); render();
}
// After a wrong answer: one similar question is fine, but never a loop of the same thing they can't do yet
function wrongStreak(sk) {
  let n = 1;
  for (let i = sess.i - 1; i >= 0; i--) { const x = sess.queue[i]; if (x.t === 'lesson' && x.id === sk.id && !x.skipped) break; if (x.t !== 'q' || x.id !== sk.id) continue; if (x.ok === false) n++; else break; }
  return n;
}
function afterWrong(k, c, sk) {
  const taught = !!(sess.taught || {})[sk.id];
  const gaveUp = !!c.reason, stuck = gaveUp || wrongStreak(sk) >= 2;
  if (!stuck) { if (!c.it.retry) sess.queue.splice(sess.i + 1, 0, { t: 'q', id: sk.id, retry: true }); return; }
  const left = sess.queue.slice(sess.i + 1).filter(x => x.t === 'q' && x.id === sk.id).length;
  sess.queue = sess.queue.slice(0, sess.i + 1).concat(sess.queue.slice(sess.i + 1).filter(x => !(x.t === 'q' && x.id === sk.id)));
  if (!taught) { sess.queue.splice(sess.i + 1, 0, { t: 'lesson', id: sk.id, stuck: true }, { t: 'q', id: sk.id, lessonTry: true }); c.after = 'lesson'; }
  else {
    c.after = 'leave'; (sess.parked = sess.parked || []).includes(sk.id) || sess.parked.push(sk.id);
    if (k.m[sk.id]) k.m[sk.id].park = Date.now();
    if (!gaveUp) k.stuck = [{ t: Date.now(), subj: sk.subj, id: sk.id, code: c.code, reason: taught ? 'afterlesson' : 'wrong2', note: '', q: plain(c.q.q).slice(0, 200) }].concat(k.stuck || []).slice(0, 30);
  }
  c.dropped = left;
}
function finish() {
  const k = kid(); let bonus = 0;
  if (sess.kind === 'practice' && sess.from != null && k.hw && k.hw.items[sess.from]) { k.hw.items[sess.from].done = true; if (!k.hw.bonus && k.hw.items.every(i => i.done)) { k.hw.bonus = true; bonus = 25; gain(k, 25); } }
  sess.end = true; sess.bonus = bonus; save([k.id]); render();
}
const idleHTML = (c, sk) => '<div class="idle"><b>Stuck? That’s okay.</b><span>' + (c.help ? 'Have another look at the help above, or tell us what’s tricky.' : 'Try a hint first, or tell us what’s tricky.') + '</span><div class="flex">' + (c.help < (sk.subj !== 'maths' ? 1 : 2) ? '<button type="button" class="btn small" data-act="help">' + (sk.subj !== 'maths' ? 'Show key facts' : c.help ? 'Show a worked example' : 'Show me a hint') + '</button>' : '') + '<button type="button" class="btn small ghost" data-act="stuck">I don’t know how to do this</button></div></div>';
function vSession() {
  if (sess.kind === 'place') return vPlace();
  if (sess.kind === 'rplace') return vRPlace();
  if (sess.kind === 'read') return vRead();
  if (sess.end) return vFinish();
  const c = sess.cur, s = SUBJ[sess.subj], dots = sess.queue.map((it, i) => it.t === 'learn' || it.t === 'lesson' ? '' : '<i class="' + (i < sess.i ? (it.ok === false ? 'no' : 'ok') : i === sess.i ? 'cur' : '') + '"></i>').join('');
  const bar = '<div class="sbar"><button class="btn small ghost quit" data-act="quit" aria-label="Stop">✕<span> Stop</span></button><span class="t">' + esc(sess.title) + '</span><span class="dots">' + dots + '</span>' + (sess.subj === 'maths' && onScreen(kid()) && !c.lesson ? '<button class="btn small ghost flipb" data-act="flip" aria-label="My jotter">' + BOOK_SVG + '<span>My jotter</span></button>' : '') + '<span class="xp">+' + (sess.xp || 0) + ' XP</span></div>';
  if (c.lesson) return vLesson(c, bar);
  if (c.learn) { const sk = c.sk, ex = sk.subj === 'maths' ? sk.gen() : null; return '<div class="stage">' + bar + '<div class="card learn ' + s.paper + '"><div class="qhead"><span class="skl">' + s.name + ' · Year ' + sk.year + (sk.tier ? ' · ' + (sk.tier === 'H' ? 'Higher' : 'Foundation & Higher') : '') + '</span>' + (sk.subj !== 'maths' ? '' : sk.calc === 'yes' ? calcYes() : sk.calc === 'some' ? calcYes('Calculator on some questions') : calcNo()) + '</div><h2>' + esc(sk.title) + '</h2><ul>' + sk.learn.map(l => '<li>' + (sk.subj === 'maths' ? l : esc(l)) + '</li>').join('') + '</ul>' + (ex ? '<div class="ex"><b>Worked example</b><div class="qt" style="font-size:19px;margin:8px 0">' + ex.q + '</div>' + (ex.pic || '') + stepsHTML(ex) + '</div>' : '') + '<div class="under"><button class="btn sub" data-act="next" data-focus>Start questions</button>' + (sampleFn ? '<button class="btn ghost" data-act="teachme">Explain this topic to me</button>' : '') + '</div><div id="aiout"></div></div></div>'; }
  const q = c.q, sk = c.sk;
  let body = '<div class="card ' + s.paper + '"><span class="code" title="Write this code next to your working">' + c.code + '</span><div class="qhead"><span class="skl">' + (c.jot ? 'Jotter check' : esc(sk.title) + (c.it.retry ? ' · similar question' : c.it.lessonTry && (sess.taught || {})[sk.id] ? ' · your turn' : '')) + '</span>' + (c.jot ? '' : calcBadge(q, sk)) + '</div><div class="qt">' + q.q + '</div>' + (q.pic || '') + (c.it.lessonTry && (sess.taught || {})[sk.id] && !c.done && q.plan ? '<p class="plan"><b>Remember the plan:</b> ' + q.plan + '</p>' : '');
  const scr = !c.jot && onScreen(kid()) && (sk.subj === 'maths' || q.type === 'num'); if (!c.done && !c.jot && c.nudged && !c.stuckOpen) body += idleHTML(c, sk); if (!c.done && !c.jot) body += toolsHTML(c, kid()); else if (scr && ((c.ink && c.ink.length) || (c.wtxt && c.wtxt.trim()))) body += workView(c);
  if (c.almost) body += '<div class="almost">' + esc(c.almost) + '</div>';
  else if (c.early && !c.done) body += '<div class="almost near"><b>So close! ' + c.early.v + ' is right so far.</b> You’ve done this bit: ' + esc(c.early.step) + '. There’s one more step before it’s the answer. What’s left to do?</div>';
  if (q.type === 'mc') body += '<div class="choices">' + q.choices.map((ch, i) => '<button class="choice' + (c.done ? (i === q.a ? ' right' : String(c.input) === String(i) ? ' wrong' : '') : '') + '" data-act="mc" data-i="' + i + '"' + (c.done ? ' disabled' : '') + '><b>' + 'ABCD'[i] + '</b><span>' + ch + '</span></button>').join('') + '</div>';
  else body += ansForm(q, c, 'ans', 'Check', sk.subj === 'maths' || q.type === 'num') + (c.done || q.type === 'text' ? '' : kbHTML(q, c));
  if (!c.done && c.jot && onScreen(kid())) body += '<div class="under" style="margin-top:12px"><button class="btn small ghost" data-act="flip">Open my jotter</button><small>Find question ' + c.code + ' and read your answer.</small></div>';
  if (!c.done && !c.jot) {
    const sci = sk.subj !== 'maths', maxHelp = sci ? 1 : 2;
    if (c.help && !sci) body += '<div class="hint"><b>Hint:</b> ' + (q.hint || 'Read the question again slowly and underline the numbers you need.') + (c.help === 1 ? '<br><small>Try the question again with this hint.</small>' : '') + '</div>';
    if (c.help >= maxHelp) body += workedOther(sk);
    if (c.stuckOpen) body += stuckPanel(c);
    else {
      body += '<div class="under">' + (c.help < maxHelp ? '<button class="btn small ghost" data-act="help">' + (sci ? 'Show key facts' : c.help === 0 ? 'Hint' : 'Show a worked example') + '</button>' : '') + '<button class="btn small ghost" data-act="speakq">Read aloud</button><span class="sp"></span>' + (c.help >= maxHelp ? '<button class="btn small ghost" data-act="stuck" data-until="' + ((c.exAt || 0) + 10000) + '">I’m still stuck</button>' : '') + '</div>';
      if (!c.help) body += '<p class="nudge">Have a go first' + (scr && busOf(q) && c.busOn !== false ? ': fill in the bus stop one digit at a time' : scr ? (workOpen(c) ? ': write your steps in the working space' : '. Open the working space if it helps') : onScreen(kid()) ? ': work it out in your head or on paper' : ': work it out in your book') + ', then press Check. Stuck? Start with ' + (sci ? 'the key facts' : 'a hint') + '.</p>';
      else if (c.help >= maxHelp) body += '<p class="nudge">' + (sci ? 'Read the key facts, then try again.' : 'Follow the example step by step, then do yours the same way.') + ' Still stuck after that? Tell us why.</p>';
    }
  }
  if (c.done) {
    body += '<div class="fb"><div class="mark' + (c.ok ? ' ok' : '') + '">' + (c.ok ? tick + '<span class="hand">' + pick(['Brilliant!', 'Spot on!', 'Correct!', 'Nice work!', 'Yes!']) + (c.xpGot ? ' +' + c.xpGot : c.jot ? ' +5' : '') + '</span>' : cross + '<span class="hand">' + (c.jot ? (onScreen(kid()) ? 'Not quite — use My jotter to look back' : 'Not quite — keep your working in your book') : 'Not this time') + '</span>') + '</div>';
    if (c.askGuess && c.guess == null) body += '<div class="gq"><b>' + (c.askGuess === 'fast' ? 'That was quick!' : 'That’s a long way from the answer.') + ' Was it a guess?</b><span>It’s fine if it was. Being honest means you get help with the right thing.</span><div class="flex"><button type="button" class="btn small" data-act="guess" data-v="1">Yes, I guessed</button><button type="button" class="btn small ghost" data-act="guess" data-v="0">No, I worked it out</button></div></div>';
    else if (c.guess) body += '<div class="gq ok"><b>Thanks for being honest.</b><span>Guessing doesn’t show what you know' + (c.after === 'lesson' ? ', so let’s learn it properly instead.' : '. Next time, try the hint first.') + '</span></div>';
    if (!c.ok && c.trap && !c.guess) body += '<div class="trap"><b>Spotted a common slip:</b> ' + c.trap.msg + '</div>';
    if (!c.jot) body += workNote(c) + busNote(c);
    if (!c.jot) body += (c.ok ? '' : '<p>The answer is <b>' + J.showAnswer(q) + '</b>' + (q.unit && q.unit !== '£' && (!q.type || q.type === 'num') ? '' : '') + '</p>') + '<details' + (c.ok ? '' : ' open') + '><summary style="cursor:pointer;font-weight:600;min-height:32px">' + (sk.subj === 'maths' ? 'Worked solution' : 'Why') + '</summary>' + solHTML(q, 'sol', busSlip(c)) + '</details>' + diagHTML(c);
    const nx = sess.queue[sess.i + 1];
    if (c.after === 'lesson') body += '<div class="park"><b>No more of these for now.</b> Let’s learn ' + esc(sk.title.toLowerCase()) + ' properly first, one small step at a time.</div>';
    else if (c.after === 'leave') body += '<div class="park"><b>Let’s leave this one for today.</b> ' + esc(S.teacher || 'Your teacher') + ' can see you found it tricky, and it will come back with a lesson another day.' + (nx ? ' On to something else.' : '') + '</div>';
    if (c.askGuess && c.guess == null) body += '</div>';
    else body += '<div class="under"><button class="btn sub" data-act="next" data-focus>' + (!nx ? 'Finish' : nx.t === 'lesson' ? 'Learn it step by step' : nx.t === 'q' && nx.retry && nx.id === (sk && sk.id) ? 'Try a similar one' : 'Next question') + '</button>' + (!c.ok && sampleFn && !c.jot ? '<button class="btn ghost" data-act="explain">Explain it another way</button>' : '') + '</div><div id="aiout"></div></div>';
  }
  return '<div class="stage">' + bar + body + '</div></div>';
}
const KEYS = { expr: ['x', '²', '^', '(', ')', '/', '−'], surd: ['√', '(', ')'], stdform: ['×', '10', '^', '−'], ineq: ['x', '<', '>', '≤', '≥', '−'], frac: ['/', '−'], pf: ['×', '^'], coord: ['(', ',', ')', '−'], ratio: [':'] };
const stepsHTML = q => (q.plan ? '<p class="plan"><b>Plan:</b> ' + q.plan + '</p>' : '') + '<ol class="steps">' + (q.steps || []).map(x => '<li>' + x + '</li>').join('') + '</ol>';
const REASONS = { notlearnt: 'I haven’t learnt this yet', question: 'I don’t understand the question', method: 'I don’t know which method to use', lost: 'I started but got lost' }, WHY_ALL = Object.assign({ guess: 'Said they guessed', wrong2: 'Got two wrong in a row, so it moved on', afterlesson: 'Still wrong after the step-by-step lesson' }, REASONS);
function stuckPanel(c) {
  return '<div class="stuck"><h3>What’s making it tricky?</h3><p class="mute" style="font-size:14px">' + esc(S.teacher || 'Your teacher') + ' will see this and can go over it with you.</p><div class="rsns">' +
    Object.entries(REASONS).map(([r, t]) => '<button class="rsn" data-act="reason" data-r="' + r + '" aria-pressed="' + (c.reason === r) + '">' + t + '</button>').join('') +
    '</div><textarea class="inp" id="snote" rows="2" placeholder="Anything else? (optional)">' + esc(c.note || '') + '</textarea><div class="under"><button class="btn sub" data-act="giveup"' + (c.reason ? '' : ' disabled') + '>Show me the answer</button><button class="btn ghost" data-act="unstuck">Let me try again</button></div></div>';
}

/* ---------- answer boxes: each kind of answer gets its own layout, so nobody has to guess the format ---------- */
function boxIn(id, o) {
  return '<input class="inp ab' + (o.cls ? ' ' + o.cls : '') + '" id="' + id + '" autocomplete="off" autocapitalize="off" spellcheck="false" inputmode="' + (o.im === 'text-only' ? 'text' : touchKb() ? 'none' : o.im || 'decimal') + '"' + (o.label ? ' aria-label="' + esc(o.label) + '"' : '') + (o.ph ? ' placeholder="' + esc(o.ph) + '"' : '') + (o.done ? ' disabled' : '') + (o.val ? ' value="' + esc(o.val) + '"' : '') + (o.focus && !o.done ? ' data-focus' : '') + (o.prev ? ' data-prev="1"' : '') + '>';
}
function ansBoxes(q, c, maths) {
  const t = q.type || 'num', pv = c.parts || [], done = !!c.done, B = (i, o = {}) => boxIn('a' + i, Object.assign({ done, val: pv[i] == null ? '' : pv[i] }, o)), T = s => '<span class="as">' + s + '</span>';
  if (t === 'multi') return q.parts.map((p, i) => '<label class="abm"><span>' + esc(p) + '</span>' + B(i, { cls: 'md', focus: !i, im: maths ? 'decimal' : 'text' }) + '</label>').join('');
  if (t === 'frac') return '<span class="abw"' + (c.mixed || pv[2] ? '' : ' hidden') + '>' + B(2, { cls: 'sm', label: 'Whole number' }) + '</span><span class="fbx">' + B(0, { cls: 'sm', label: 'Top number', focus: true }) + '<i aria-hidden="true"></i>' + B(1, { cls: 'sm', label: 'Bottom number' }) + '</span>';
  if (t === 'coord') return T('(') + B(0, { cls: 'sm', label: 'x coordinate', ph: 'x', focus: true }) + T(',') + B(1, { cls: 'sm', label: 'y coordinate', ph: 'y' }) + T(')');
  if (t === 'ratio') return (q.a || [0, 0]).map((_, i) => B(i, { cls: 'sm', label: 'Part ' + (i + 1), focus: !i, im: 'numeric' })).join(T(':'));
  if (t === 'stdform') return B(0, { cls: 'sm', label: 'Number from 1 to 10', focus: true }) + T('× 10') + '<span class="sup">' + B(1, { cls: 'xs', label: 'Power of 10' }) + '</span>';
  if (t === 'surd') return B(0, { cls: 'sm', label: 'Number in front of the root (blank means 1)', focus: true }) + T('√') + B(1, { cls: 'sm', label: 'Number under the root', im: 'numeric' });
  if (t === 'ineq') { const op = pv[1] || ''; return T('<i>x</i>') + '<span class="ops" role="group" aria-label="Sign">' + ['<', '≤', '>', '≥'].map(o => '<button type="button" class="op" data-act="op" data-o="' + o + '" aria-pressed="' + (op === o) + '"' + (done ? ' disabled' : '') + '>' + o + '</button>').join('') + '</span>' + B(0, { cls: 'sm', label: 'Number', focus: true }) + '<input type="hidden" class="inp" id="a1" value="' + esc(op) + '">'; }
  if (t === 'pf') { const n = Math.max(c.pfN || 3, Math.ceil(pv.length / 2)); let h = ''; for (let i = 0; i < n; i++) h += (i ? T('×') : '') + '<span class="pfx">' + B(2 * i, { cls: 'xs2', label: 'Prime factor ' + (i + 1), focus: !i, im: 'numeric' }) + '<span class="sup">' + B(2 * i + 1, { cls: 'xs', label: 'Power (blank means 1)', im: 'numeric' }) + '</span></span>'; return h; }
  if (t === 'expr') { const pre = (String(q.fmt || '').match(/^([a-z])\s*=/i) || [])[1]; return (pre ? T('<i>' + pre + '</i> =') : '') + B(0, { cls: 'wide', im: 'text', focus: true, prev: true, label: 'Your answer' }); }
  const u = q.unit, pre = u === '£' ? '£' : q.fmt === 'x = ?' ? '<i>x</i> =' : '', suf = u && u !== '£' ? u : '';
  return (pre ? T(pre) : '') + B(0, { cls: t === 'text' ? 'wide' : 'md', im: t === 'text' ? 'text-only' : 'decimal', focus: true, label: 'Your answer' }) + (suf ? T(esc(suf)) : '');
}
function ansForm(q, c, form, btn, maths) {
  const t = q.type || 'num', done = !!c.done;
  const ks = [];
  if (!done && t === 'frac') ks.push('<button type="button" class="wk" data-act="mixed" aria-pressed="' + !!(c.mixed || (c.parts || [])[2]) + '">Mixed number</button>');
  if (!done && t === 'pf') ks.push('<button type="button" class="wk" data-act="pfadd">+ another factor</button>');
  let h = '<form data-form="' + form + '" data-u="' + (c.u || '') + '" class="ans t-' + t + '"><div class="abl">' + ansBoxes(q, c, maths) + '</div>' + (done ? '' : '<button class="btn sub">' + btn + '</button>') + (ks.length && t !== 'expr' ? '<div class="keys">' + ks.join('') + '</div>' : '') + '</form>';
  if (done) return h;
  if (t === 'expr') h += '<div class="prev" id="prev" aria-live="polite"></div>';
  if (q.fmt && (t === 'expr' || t === 'text')) h += '<div class="fmt">' + esc(String(q.fmt).replace(/^e\.g\. /, 'For example: ')) + '</div>';
  return h;
}
function readAns(f, q, c) {
  const t = q.type || 'num', n = f.querySelectorAll('input.inp').length, parts = Array.from({ length: n }, (_, i) => { const x = f.querySelector('#a' + i); return x ? x.value.trim() : ''; });
  c.parts = parts; const blank = parts.every(x => !x); let v = '', miss = null;
  if (t === 'multi') return { v: parts.slice(0, q.parts.length), blank, miss: !blank && parts.slice(0, q.parts.length).some(x => !x) ? 'Fill in every box.' : null };
  if (t === 'frac') { const [a, b, w] = parts; if (w && !a && !b) v = w; else if (a && b) v = (w ? w + ' ' : '') + a + '/' + b; else if (!blank) miss = 'Fill in the top and the bottom of the fraction.'; }
  else if (t === 'coord') { if (parts[0] && parts[1]) v = '(' + parts[0] + ', ' + parts[1] + ')'; else if (!blank) miss = 'Fill in both numbers: x first, then y.'; }
  else if (t === 'ratio') { if (parts.every(Boolean)) v = parts.join(':'); else if (!blank) miss = 'Fill in every part of the ratio.'; }
  else if (t === 'stdform') { if (parts[0] && parts[1]) v = parts[0] + ' x 10^' + parts[1]; else if (!blank) miss = parts[0] ? 'Fill in the power of 10 (the small box).' : 'Fill in the number before × 10.'; }
  else if (t === 'surd') { if (parts[1]) v = parts[0] + '√' + parts[1]; else if (!blank) miss = 'Fill in the number under the √.'; }
  else if (t === 'ineq') { if (parts[0] && parts[1]) v = 'x' + parts[1] + parts[0]; else if (!blank) miss = parts[0] ? 'Pick a sign: <, ≤, > or ≥.' : 'Fill in the number.'; }
  else if (t === 'pf') { const fs = []; for (let i = 0; i < parts.length; i += 2) { if (parts[i]) fs.push(parts[i] + (parts[i + 1] ? '^' + parts[i + 1] : '')); else if (parts[i + 1]) miss = 'A power needs a number under it.'; } v = fs.join(' x '); }
  else v = parts[0] || '';
  return { v, miss, blank };
}
// how a typed expression reads, e.g. 3x^2 - 2 → 3x² − 2
function prettyIn(s) {
  s = String(s).replace(/\*\*/g, '^'); let out = '', i = 0;
  const ch = x => x === '*' ? ' × ' : x === '-' || x === '−' ? ' − ' : x === '+' ? ' + ' : x === '=' ? ' = ' : '<>≤≥'.includes(x) ? ' ' + esc(x) + ' ' : x === '/' ? ' / ' : /[a-z]/i.test(x) ? '<i>' + x + '</i>' : esc(x);
  while (i < s.length) {
    if (s[i] === '^') { i++; let e = ''; while (s[i] === ' ') i++; if (s[i] === '(') { let d = 0; do { if (s[i] === '(') d++; if (s[i] === ')') d--; e += s[i++]; } while (i < s.length && d > 0); e = e.slice(1, -1); } else { if (s[i] === '-' || s[i] === '−') e += s[i++]; while (i < s.length && /[\w.]/.test(s[i])) e += s[i++]; } out += '<sup>' + [...e].map(x => ch(x).trim()).join('') + '</sup>'; continue; }
    if (s[i] === ' ') { i++; continue; }
    out += ch(s[i++]);
  }
  return out.replace(/\s+/g, ' ').replace(/^ ?− /, '−').replace(/\( − /g, '(−').trim();
}
// an answer as typed, shown the way it would be written
function fmtAns(ty, a) {
  a = String(a); if (a === '—') return a;
  if (ty === 'pf' || ty === 'stdform') return esc(a).replace(/\s*[xX*]\s*/g, ' × ').replace(/\^\s*(-?\d+)/g, (m, e) => '<sup>' + e.replace('-', '−') + '</sup>');
  if (ty === 'expr' || ty === 'ineq') return prettyIn(a);
  return esc(a).replace(/-/g, '−');
}
const ansText = (q, input) => input === '?' || (Array.isArray(input) && input.every(x => x === '?')) ? '—' : q.type === 'mc' ? plain(q.choices[input] || '—') : Array.isArray(input) ? input.join(', ') : String(input);

/* ---------- checking working: finds the first line of typed working that has a slip ---------- */
const isAlg = q => q.type === 'expr' || q.type === 'ineq' || /<i>[a-z]<\/i>/i.test(q.q || '');
function arith(s, alg) {
  let t = String(s).replace(/[−–—]/g, '-').replace(/÷/g, '/').replace(/[×·]/g, '*').replace(/(\d),(?=\d{3}(\D|$))/g, '$1').replace(/[£$]/g, '').replace(/\bof\b/gi, '*').trim();
  t = alg ? t.replace(/(\d)\s*[xX]\s*(?=\d)/g, '$1*') : t.replace(/[xX]/g, '*');
  t = t.replace(/(\d+)\s+(\d+)\s*\/\s*(\d+)/g, '($1+$2/$3)').replace(/(\d+(?:\.\d+)?)\s*%/g, '($1/100)');
  t = t.replace(/√\s*\(([^()]*)\)/g, (m, a) => '(' + Math.sqrt(J.evalExpr(a, {})) + ')').replace(/√\s*(\d+(?:\.\d+)?)/g, (m, a) => '(' + Math.sqrt(+a) + ')');
  return t;
}
const decs = s => { const m = String(s).trim().match(/^-?\d*\.(\d+)$/); return m ? m[1].length : /^-?\d+$/.test(String(s).trim()) ? 0 : -1; };
function numClose(a, b, as, bs, approx) {
  if (Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b))) return true;
  for (const [x, y, ys] of [[a, b, bs], [b, a, as]]) { const d = decs(ys); if (d >= 1 && Math.abs(x - y) <= .5 * 10 ** -d + 1e-9) return true; if (approx && d === 0 && Math.abs(x - y) <= .5 + 1e-9) return true; }
  return false;
}
const niceNum = v => J.F(Math.round(v * 1e6) / 1e6);
function checkWork(q, txt) {
  const alg = isAlg(q), lines = String(txt || '').split('\n'), out = []; let prev = null;
  const vars = [...new Set((String(q.q).match(/<i>([a-z])<\/i>/gi) || []).map(x => x.replace(/<\/?i>/g, '')))];
  const env = (!q.type || q.type === 'num') && vars.length === 1 && typeof q.a === 'number' && /solve|value of/i.test(plain(q.q)) ? { [vars[0]]: q.a } : null;
  for (const raw of lines) {
    const s = raw.trim(), r = { s: raw, st: null };
    if (s && /[=≈]/.test(s)) {
      const approx = s.includes('≈'), parts = s.split(/[=≈]/).map(x => x.trim());
      const cont = parts[0] === '' && prev != null; if (cont) parts[0] = prev;
      if (parts.length > 1 && parts.every(Boolean)) {
        const ex = parts.map(p => arith(p, alg)), lettered = ex.some(p => /[a-z]/i.test(p.replace(/pi|sin|cos|tan|sqrt/gi, '')));
        if (!lettered) {
          const v = ex.map(p => calcEval(p));
          if (v.every(isFinite)) { r.st = 'ok'; for (let i = 1; i < v.length; i++) if (!numClose(v[i - 1], v[i], parts[i - 1], parts[i], approx)) { r.st = 'bad'; r.fix = (cont && i === 1 ? '' : parts[i - 1] + ' ') + '= ' + niceNum(v[i - 1]); break; } }
        } else if (env) {
          const v = ex.map(p => J.evalExpr(p, env));
          if (v.every(isFinite)) r.st = v.every(x => Math.abs(x - v[0]) < 1e-6 * Math.max(1, Math.abs(x))) ? 'ok' : 'bad';
        } else if (q.type === 'expr' && !ex.some(p => /^[a-z]$/i.test(p))) {
          const ok = ex.every(p => isFinite(J.evalExpr(p, { x: 1.37, y: -0.61, a: 2.13, b: -1.29, n: 1.71, t: .83, m: 1.6, c: -.4, k: 2.5, r: 1.4 })));
          if (ok) { r.st = 'ok'; for (let i = 1; i < ex.length; i++) if (!J.exprEq(ex[i - 1], ex[i])) { r.st = 'bad'; break; } }
        }
      }
      prev = parts[parts.length - 1] || prev;
    } else if (s) prev = s;
    out.push(r);
  }
  return out;
}
const marksOf = w => w.map(x => x.st === 'ok' ? 'o' : x.st === 'bad' ? 'x' : '.').join('');
function linesHTML(txt, mk, fixes) {
  return '<ol class="wl">' + String(txt).split('\n').map((l, i) => '<li class="' + (mk && mk[i] === 'x' ? 'bad' : mk && mk[i] === 'o' ? 'good' : '') + '"><span>' + (esc(l) || '&nbsp;') + '</span>' + (mk && mk[i] === 'o' ? '<b aria-label="checks out">✓</b>' : mk && mk[i] === 'x' ? '<b aria-label="slip">✗</b>' + (fixes && fixes[i] ? '<em>' + esc(fixes[i]) + '</em>' : '') : '') + '</li>').join('') + '</ol>';
}
// what the learner sees about their working once a question is marked
function workNote(c) {
  const q = c.q; if (!c.wtxt || !c.wtxt.trim()) return '';
  const w = checkWork(q, c.wtxt), bad = w.findIndex(x => x.st === 'bad'), any = w.some(x => x.st);
  if (bad >= 0) return '<div class="wnote bad"><b>' + (c.ok ? 'Right answer, but line ' + (bad + 1) + ' of your working has a slip.' : 'Found it: line ' + (bad + 1) + ' of your working.') + '</b> <code>' + esc(w[bad].s.trim()) + '</code>' + (w[bad].fix ? ' should be <b>' + esc(w[bad].fix) + '</b>.' : ' doesn’t follow from the lines before.') + (c.ok ? '' : ' Everything after that line was thrown off by it.') + '</div>';
  if (!c.ok && any) return '<div class="wnote"><b>The sums in your working are right,</b> so the slip is in the method. Compare your steps with the worked solution below.</div>';
  return '';
}
function workView(c) {
  const w = c.wtxt && c.wtxt.trim() ? checkWork(c.q, c.wtxt) : null;
  return '<div class="jot fin"><div class="jbar"><b>Your working</b></div>' + (c.ink && c.ink.length ? '<canvas class="pad ro" data-code="' + c.code + '"></canvas>' : '') + (w ? linesHTML(c.wtxt, marksOf(w), w.map(x => x.fix)) : '') + '</div>';
}
// drawn working can't be read by the app, so the learner finds their own slip
function diagHTML(c) {
  if (c.ok || !c.q.steps || c.q.steps.length < 2 || !(c.ink && c.ink.length) && !(c.wtxt && c.wtxt.trim())) return '';
  if (c.wtxt && c.wtxt.trim() && checkWork(c.q, c.wtxt).some(x => x.st === 'bad')) return '';
  if (c.diag != null) return '<p class="diag">' + (c.diag < 0 ? 'Okay. ' + esc(S.teacher || 'Your teacher') + ' can look at your working with you.' : 'Good spotting. Remember step ' + (c.diag + 1) + ' next time.') + '</p>';
  return '<div class="diag"><b>Compare your working with the solution. Where did yours go different?</b><div class="flex" style="margin-top:8px">' + c.q.steps.map((_, i) => '<button type="button" class="btn small ghost" data-act="diag" data-i="' + i + '">Step ' + (i + 1) + '</button>').join('') + '<button type="button" class="btn small ghost" data-act="diag" data-i="-1">I can’t tell</button></div></div>';
}
/* ---------- built-in calculator: degrees, powers, roots, π, sin/cos/tan and their inverses ---------- */
const D2R = Math.PI / 180;
const CFNS = [['sini', x => Math.asin(x) / D2R], ['cosi', x => Math.acos(x) / D2R], ['tani', x => Math.atan(x) / D2R], ['sin', x => Math.sin(x * D2R)], ['cos', x => Math.cos(x * D2R)], ['tan', x => Math.tan(x * D2R)], ['√', Math.sqrt]];
function calcEval(s) {
  const src = String(s).replace(/\s+/g, '').replace(/[−–—]/g, '-').replace(/a(sin|cos|tan)/gi, '$1⁻¹').replace(/(sin|cos|tan)(\^-1|⁻¹)/gi, (m, f) => f.toLowerCase() + 'i').replace(/sqrt/gi, '√').replace(/pi/gi, 'π').replace(/[×xX*·]/g, '*').replace(/÷/g, '/').replace(/(\d),(?=\d{3}(\D|$))/g, '$1');
  let i = 0;
  const num = () => { const m = src.slice(i).match(/^(\d+\.?\d*|\.\d+)/); if (!m) return null; i += m[0].length; return parseFloat(m[0]); };
  function primary() {
    const n = num(); if (n != null) return n;
    if (src[i] === 'π') { i++; return Math.PI; }
    if (src[i] === '(') { i++; const v = expr(); if (src[i] === ')') i++; else if (i < src.length) throw 0; return v; }
    for (const [f, fn] of CFNS) if (src.startsWith(f, i)) { i += f.length; return fn(postfix()); }
    throw 0;
  }
  function postfix() { let v = primary(); for (;;) { if (src[i] === '²') { i++; v *= v; } else if (src[i] === '³') { i++; v = v ** 3; } else if (src[i] === '%') { i++; v /= 100; } else return v; } }
  function power() { const b = postfix(); if (src[i] === '^') { i++; return b ** unary(); } return b; }
  function unary() { if (src[i] === '-') { i++; return -unary(); } if (src[i] === '+') { i++; return unary(); } return power(); }
  const starts = () => i < src.length && /[\d.π(√sct]/.test(src[i]);
  function term() { let v = unary(); for (;;) { if (src[i] === '*') { i++; v *= unary(); } else if (src[i] === '/') { i++; v /= unary(); } else if (starts()) v *= power(); else return v; } }
  function expr() { let v = term(); for (;;) { if (src[i] === '+') { i++; v += term(); } else if (src[i] === '-') { i++; v -= term(); } else return v; } }
  if (!src) return NaN;
  try { const v = expr(); return i === src.length ? v : NaN; } catch (e) { return NaN; }
}
const calcShow = v => isFinite(v) ? String(+v.toPrecision(10)).replace('-', '−') : '';
function calcVal(s) { return calcShow(calcEval(s)); }
function calcHTML(c) {
  return '<div class="calcp"><div class="cdisp"><input id="calcin" class="calcin" autocomplete="off" spellcheck="false" inputmode="' + (touchKb() ? 'none' : 'decimal') + '" aria-label="Calculator" placeholder="Type a sum, e.g. 3.6 × 4.2" value="' + esc(c.calcIn || '') + '"><output id="calcout">' + (c.calcIn ? '= ' + (calcVal(c.calcIn) || '…') : '') + '</output></div>' +
    '<div class="cfn">' + [['sin(', 'sin'], ['cos(', 'cos'], ['tan(', 'tan'], ['ANS', 'Ans'], ['sin⁻¹(', 'sin⁻¹'], ['cos⁻¹(', 'cos⁻¹'], ['tan⁻¹(', 'tan⁻¹'], ['CLR', 'Clear']].map(([v, t]) => '<button type="button" data-act="cfn" data-k="' + v + '">' + t + '</button>').join('') + '</div>' +
    (c.calcHist && c.calcHist.length ? '<ul class="chist">' + c.calcHist.map(h => '<li><span>' + esc(h.e) + ' = <b>' + esc(h.r) + '</b></span><button type="button" class="btn small ghost" data-act="cuse" data-v="' + esc(h.r) + '">Put in answer</button></li>').join('') + '</ul>' : '<p class="chint">Use the keyboard below, then press = to work it out. Angles are in degrees.</p>') + '</div>';
}
function calcRun() {
  const c = sess && sess.cur, inp = $('#calcin'); if (!c || !inp) return;
  c.calcIn = inp.value; const r = calcVal(inp.value);
  if (r && inp.value.trim()) { c.calcHist = [{ e: inp.value.trim(), r }].concat((c.calcHist || []).filter(h => h.e !== inp.value.trim())).slice(0, 3); c.calcAns = r; }
  else if (inp.value.trim()) toast('That sum isn’t finished. Check the brackets and signs.');
  render(); const j = $('#calcin'); if (j) { j.focus(); j.setSelectionRange(j.value.length, j.value.length); }
}

/* ---------- maths keyboard: one keypad for answers, working and the calculator ---------- */
let nativeKb = false, kbField = null;
const touchKb = () => !nativeKb && matchMedia('(pointer: coarse)').matches;
const KBNAME = { '⌫': 'Delete', '↵': 'Enter', '◀': 'Move left', '▶': 'Move right', 'ABC': 'Switch keyboard', '−': 'minus', '×': 'times', '÷': 'divide', '²': 'squared', '^': 'to the power', '√': 'square root', 'π': 'pi', '≤': 'less than or equal to', '≥': 'more than or equal to', '<': 'less than', '>': 'more than' };
function kbKeys(q) {
  const vars = [...new Set([...(String(q.q).match(/<i>([a-z])<\/i>/gi) || []).map(x => x.replace(/<\/?i>/g, '')), ...(q.type === 'expr' ? String(q.a).match(/[a-z]/gi) || [] : [])].map(x => x.toLowerCase()).filter(x => x !== 'p'))];
  const L = isAlg(q) ? [vars[0] || 'x', vars[1] || (vars[0] === 'y' ? 'x' : 'y')] : ['%', ':'];
  return [['7', '8', '9', '÷', '(', ')', '⌫'], ['4', '5', '6', '×', L[0], '²', '^'], ['1', '2', '3', '−', L[1], '√', 'π'], ['0', '.', ',', '+', '=', '/', '↵'], ['◀', '▶', '<', '≤', '>', '≥', 'ABC']];
}
// the full maths keyboard only appears when it's needed: algebra, typed working or the calculator
function padKeys(q, c) {
  if (nativeKb || isAlg(q) || (c && (c.calcOn || (onScreen(kid()) && c.sk && workOpen(c) && !c.jdraw)))) return null;
  const many = ['frac', 'multi', 'coord', 'ratio', 'stdform', 'surd', 'pf'].includes(q.type) || (c && busOf(q) && c.busOn !== false);
  return [['7', '8', '9', '⌫'], ['4', '5', '6', many ? '▶' : ','], ['1', '2', '3', '−'], ['0', '.', '/', '↵']];
}
function kbHTML(q, c) {
  const pk = padKeys(q, c); if (pk) return '<div class="kb np" role="group" aria-label="Number pad">' + pk.map(r => r.map(k => '<button type="button" tabindex="-1" class="kk' + (/^[0-9.]$/.test(k) ? ' n' : k === '↵' ? ' go' : ' f') + '" data-kb="' + esc(k) + '" aria-label="' + esc(k === '▶' ? 'Next box' : KBNAME[k] || k) + '">' + esc(k) + '</button>').join('')).join('') + '</div>';
  return '<div class="kb" role="group" aria-label="Maths keyboard">' + kbKeys(q).map(r => r.map(k => '<button type="button" tabindex="-1" class="kk' + (/^[0-9.,]$/.test(k) ? ' n' : k === '↵' ? ' go' : ['⌫', '◀', '▶', 'ABC'].includes(k) ? ' f' : '') + '" data-kb="' + esc(k) + '" aria-label="' + esc(KBNAME[k] || k) + '">' + (k === 'ABC' ? (nativeKb ? 'Pad' : 'ABC') : esc(k)) + '</button>').join('')).join('') + '</div>';
}
function kbTarget() {
  const m = main(); let f = kbField && m.querySelector('#' + kbField);
  if (!f || f.disabled || f.type === 'hidden' || !f.isConnected) f = m.querySelector('#calcin') && kbField === 'calcin' ? m.querySelector('#calcin') : m.querySelector('form.ans input.ab:not([disabled])');
  return f;
}
document.addEventListener('focusin', e => { const t = e.target; if (t.matches && t.matches('input.ab, #jtxt, #calcin')) { kbField = t.id; main().querySelectorAll('.kbon').forEach(x => x.classList.remove('kbon')); t.classList.add('kbon'); } });
['pointerdown', 'mousedown'].forEach(ev => document.addEventListener(ev, e => { if (e.target.closest && e.target.closest('.kb button, .cfn button')) e.preventDefault(); }, true));
function kbPress(k) {
  const f = kbTarget(); if (!f) return; const c = sess && sess.cur;
  const v = f.value, a = f.selectionStart != null ? f.selectionStart : v.length, b = f.selectionEnd != null ? f.selectionEnd : a;
  const put = (s, at, bt) => { f.value = v.slice(0, at) + s + v.slice(bt); const p = at + s.length; f.focus(); try { f.setSelectionRange(p, p); } catch (e) { } f.dispatchEvent(new Event('input', { bubbles: true })); };
  const go = (g, p) => { g.focus(); try { g.setSelectionRange(p, p); } catch (e) { } };
  if (k === 'ABC') { nativeKb = !nativeKb; const id = f.id; render(); const g = $('#' + id); if (g) g.focus(); return; }
  if (k === '⌫') { if (a !== b) return put('', a, b); if (a > 0) return put('', a - 1, a); return go(f, 0); }
  if (k === '◀' || k === '▶') {
    const boxes = f.closest('.bus') ? [...main().querySelectorAll('.bus.bpad input:not([disabled])')].sort((x, y) => x.dataset.o - y.dataset.o) : [...main().querySelectorAll('form.ans input.ab:not([disabled])')], i = boxes.indexOf(f);
    if (k === '◀') return a > 0 ? go(f, a - 1) : i > 0 ? go(boxes[i - 1], boxes[i - 1].value.length) : go(f, 0);
    return a < v.length ? go(f, a + 1) : i >= 0 && i < boxes.length - 1 ? go(boxes[i + 1], 0) : go(f, v.length);
  }
  if (k === '↵' || (k === '=' && f.id === 'calcin')) {
    if (f.id === 'calcin') return calcRun();
    if (f.id === 'jtxt') { const ls = v.lastIndexOf('\n', a - 1) + 1, line = v.slice(ls, a); if (c && c.q && c.q.calc && /=\s*$/.test(line)) { const r = calcVal(line.replace(/=\s*$/, '').split('=').pop()); if (r) return put((/\s$/.test(line) ? '' : ' ') + r + '\n', a, b); } return put('\n', a, b); }
    const form = f.closest('form') || main().querySelector('form.ans'); if (form) { if (form.requestSubmit) form.requestSubmit(); else form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })); } return;
  }
  put(k, a, b);
}
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-kb]'); if (b) kbPress(b.dataset.kb); });

/* ---------- the working space: hidden until it's needed ---------- */
const BUS_SVG = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 14V5.5h12M5.5 5.5V2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
const PEN_SVG = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M11.5 1.8l2.7 2.7-8.6 8.6-3.5.8.8-3.5z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>';
// questions with several steps (or a calculator) are worth writing down, so the working space opens by itself
const suggestWork = c => { if (busOf(c.q)) return false; const n = (c.q.steps || []).length; return !!(c.sk && c.sk.subj === 'maths' && (n >= 4 || (n >= 3 && (c.q.calc || ['multi', 'frac'].includes(c.q.type))) || (c.it && c.it.retry))); };
const workOpen = c => c.jopen != null ? c.jopen : !!((c.ink && c.ink.length) || (c.wtxt && c.wtxt.trim()) || suggestWork(c));
function toolsHTML(c, k) {
  const scr = onScreen(k) && c.sk && (c.sk.subj === 'maths' || c.q.type === 'num'), calc = !!c.q.calc, open = scr && workOpen(c);
  if (!scr && !calc) return '';
  return '<div class="tools">' + (scr ? '<button type="button" class="tl" data-act="jopen" aria-pressed="' + open + '">' + PEN_SVG + (open ? 'Hide working' : 'Working space') + '</button>' : '') + (scr && busOf(c.q) ? '<button type="button" class="tl" data-act="jbus" aria-pressed="' + (c.busOn !== false) + '">' + BUS_SVG + (c.busOn !== false ? 'Hide bus stop' : 'Bus stop') + '</button>' : '') + (calc ? '<button type="button" class="tl" data-act="jcalc" aria-pressed="' + !!c.calcOn + '">' + CALC_SVG + (c.calcOn ? 'Hide calculator' : 'Calculator') + '</button>' : '') + (open && suggestWork(c) && c.jopen == null ? '<span class="tsug">Worth writing this one down</span>' : '') + '</div>' +
    (scr && busOf(c.q) && c.busOn !== false ? busPad(c) : '') + (open ? jotterHTML(c, c.code) : '') + (calc && c.calcOn ? calcHTML(c) : '');
}

/* ---------- the jotter book: every maths question and its working, kept like pages of an exercise book ---------- */
const BK = 'jotter-book-', BOOKS = {}, dirtyDays = new Set(), bookPulled = {};
function bookOf(id) { if (!BOOKS[id]) { try { BOOKS[id] = JSON.parse(localStorage.getItem(BK + id) || '[]'); } catch (e) { BOOKS[id] = []; } } return BOOKS[id]; }
function storeBook(id) {
  const b = bookOf(id); if (b.length > 240) b.splice(0, b.length - 240);
  b.forEach((p, i) => { if (i < b.length - 150) p.ink = ''; if (i < b.length - 60) p.pic = ''; });
  try { localStorage.setItem(BK + id, JSON.stringify(b)); } catch (e) { b.slice(0, Math.floor(b.length / 2)).forEach(p => { p.ink = ''; p.pic = ''; }); try { localStorage.setItem(BK + id, JSON.stringify(b)); } catch (er) { } }
}
function saveBook(id, d) { storeBook(id); if (d) { dirtyDays.add(id + '|' + d); clearTimeout(saveT); saveT = setTimeout(pushRemote, 1800); } }
const encInk = ink => (ink || []).map(st => (st.e ? 'e' : '') + st.p.map((v, i) => i < 2 ? v : v - st.p[i - 2]).join(',')).join(';');
const decInk = s => !s ? [] : typeof s !== 'string' ? s : s.split(';').map(x => { const e = x[0] === 'e', n = (e ? x.slice(1) : x).split(',').map(Number); for (let i = 2; i < n.length; i++) n[i] += n[i - 2]; return { e: e ? 1 : 0, p: n }; });
function addPage(k, c, input, ok, extra) {
  const q = c.q, d = today(), w = c.wtxt && c.wtxt.trim() ? checkWork(q, c.wtxt) : null, bad = w ? w.findIndex(x => x.st === 'bad') : -1;
  const pg = Object.assign({ id: uid(), t: Date.now(), d, s: sess.title || '', key: sess.key || '', code: c.code || '', sk: c.sk.id, q: String(q.q).replace(/<svg[\s\S]*?<\/svg>/g, '').slice(0, 900), pic: q.pic && q.pic.length < 9000 ? q.pic : '', a: ansText(q, input).slice(0, 80), ty: q.type || 'num', r: J.showAnswer(q), ok: ok ? 1 : 0, help: c.help || 0, gave: c.reason || '', ink: encInk(packInk(c.ink)), txt: (c.wtxt || '').slice(0, 1500), secs: c.secs || 0, steps: (q.steps || []).length }, extra || {});
  if (w) { pg.mk = marksOf(w); if (bad >= 0) pg.fix = { n: bad + 1, s: w[bad].fix || '' }; }
  if (busOf(q) && c.busq && c.busq.some(x => x)) pg.bus = { n: q.bus[0], d: q.bus[1], q: c.busq.slice(0, 12), c: (c.busc || []).slice(0, 12) };
  bookOf(k.id).push(pg); c.pid = pg.id;
  k.bookDays = [...new Set([...(k.bookDays || []), d])].slice(-60); saveBook(k.id, d); return pg;
}
function setPage(k, pid, patch) { const p = bookOf(k.id).find(x => x.id === pid); if (p) { Object.assign(p, patch); saveBook(k.id, p.d); } }
// pages written on another device live in the account; fetch the recent days once per visit
async function pullBook(k) {
  if (!remote || bookPulled[k.id]) return; bookPulled[k.id] = true;
  const b = bookOf(k.id), have = new Set(b.map(p => p.id)); let added = 0;
  for (const d of (k.bookDays || []).slice(-30)) {
    try { const s = await remote.bookDoc(k.id, d).get(); if (!s.exists) continue; const data = JSON.parse(JSON.stringify(s.data())); (data.pages || []).forEach(p => { if (!have.has(p.id)) { b.push(p); have.add(p.id); added++; } }); } catch (e) { }
  }
  if (added) { b.sort((x, y) => x.t - y.t); storeBook(k.id); if (!sess && (view === 'book' || view === 'tbook' || view === 'teacher')) render(); }
}
const fbFor = k => { const m = {}; (k.fb || []).forEach(f => (m[f.p] = m[f.p] || []).push(f)); return m; };
const FBCHIPS = ['Check this line again', 'Write every step', 'Watch the signs (+ and −)', 'Line up the place values', 'Great working!'];
function pageHTML(k, p, tm, fbs) {
  const ink = decInk(p.ink), sk = SK[p.sk], when = new Date(p.t).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }), hide = p.pl && !tm;
  const mark = hide ? '' : p.ok ? '<span class="pm ok" aria-label="Right">' + tick + '</span>' : '<span class="pm no" aria-label="Wrong">' + cross + '</span>';
  const bm = p.bus ? busMark(p.bus.n, p.bus.d, p.bus.q, p.bus.c) : null;
  const work = (bm ? '<div class="bwrap">' + busHTML(p.bus.n, p.bus.d, Object.assign({ q: p.bus.q, c: p.bus.c }, hide ? {} : { mq: bm.mq, mc: bm.mc })) + '</div>' : '') + (ink.length ? inkSVG(ink) : '') + (p.txt && p.txt.trim() ? linesHTML(p.txt, hide ? '' : p.mk, null) : '') || '<p class="empty">No working written.</p>';
  const notes = [];
  if (!hide && bm && bm.first) notes.push('<p class="pnote bad">Bus stop slip: ' + bm.first + '</p>');
  if (!hide && p.fix) notes.push('<p class="pnote bad">Line ' + p.fix.n + ' has a slip' + (p.fix.s ? ': should be <b>' + esc(p.fix.s) + '</b>' : '') + '.</p>');
  if (p.diag != null && p.diag >= 0) notes.push('<p class="pnote">' + (tm ? esc(k.name) + ' thinks it' : 'You thought it') + ' went wrong at step ' + (p.diag + 1) + '.</p>');
  if (p.guess) notes.push('<p class="pnote">' + (tm ? 'Said it was a guess.' : 'You said this was a guess.') + '</p>');
  if (p.gave) notes.push('<p class="pnote">' + (tm ? 'Asked for the answer: ' : 'You asked for the answer: ') + esc(REASONS[p.gave] || p.gave) + '</p>');
  return '<article class="pg" id="pg-' + p.id + '"><header><span class="code">' + esc(p.code || '•') + '</span><span class="pt"><b>' + esc(sk ? sk.title : p.sk) + '</b><small>' + (p.s && (!sk || p.s !== sk.title) ? esc(p.s) + ' · ' : '') + when + (tm && p.secs ? ' · ' + p.secs + ' s' : '') + '</small></span>' + mark + '</header>' +
    '<div class="pq">' + p.q + '</div>' + (p.pic || '') + '<div class="pw">' + work + '</div>' +
    '<p class="pa">' + (p.pl && !tm ? 'Your answer: <b>' + fmtAns(p.ty, p.a) + '</b> · check-up answers aren’t marked' : (p.a === '—' ? 'No answer given' : 'Answer given: <b>' + fmtAns(p.ty, p.a) + '</b>') + (p.ok ? '' : ' · correct answer: <b>' + p.r + '</b>')) + '</p>' + notes.join('') +
    (fbs || []).map(f => '<div class="tfb"><span class="teach">' + esc(f.msg) + '</span><small>— ' + esc(f.by || 'Teacher') + ', ' + ago(f.t) + '</small></div>').join('') +
    (tm ? '<form data-form="fb" data-pid="' + p.id + '" class="fbf"><div class="chips">' + FBCHIPS.map(x => '<button type="button" class="chipb" data-act="fbchip" data-t="' + esc(x) + '">' + esc(x) + '</button>').join('') + '</div><div class="flex"><input class="inp" id="fb-' + p.id + '" maxlength="200" placeholder="Feedback for ' + esc(k.name) + '"><button class="btn small">Send</button></div></form>' : '') + '</article>';
}
let bookF = 'all', bookN = 5;
function vBook(k, tm) {
  pullBook(k);
  const fb = fbFor(k), all = bookOf(k.id).slice().reverse();
  if (!tm) { let ch = false; (k.fb || []).forEach(f => { if (!f.seen) { f.seen = true; ch = true; } }); if (ch) save([k.id]); }
  const nFb = all.filter(p => fb[p.id]).length, nWrong = all.filter(p => !p.ok && !p.pl).length;
  const list = all.filter(p => bookF === 'wrong' ? !p.ok && !p.pl : bookF === 'fb' ? fb[p.id] : true);
  const days = []; list.forEach(p => { let g = days[days.length - 1]; if (!g || g.d !== p.d) days.push(g = { d: p.d, pages: [] }); g.pages.push(p); });
  const tab = (f, t, n) => '<button class="tab" data-act="bookf" data-f="' + f + '" aria-pressed="' + (bookF === f) + '">' + t + (n != null ? ' <small>' + n + '</small>' : '') + '</button>';
  const dayName = d => { const n = dayNum(today()) - dayNum(d); return n === 0 ? 'Today' : n === 1 ? 'Yesterday' : new Date(d + 'T12:00').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }); };
  return '<section class="band"><div class="wrap">' + (tm ? '<a class="btn small ghost" href="#teacher" style="margin-bottom:14px">← Back to Teacher</a>' : '') + '<div class="ph"><div><h1>' + (tm ? esc(k.name) + '’s jotter' : 'My jotter') + '</h1><p class="mute" style="margin-top:6px">' + (tm ? 'Every maths question with their working. Leave feedback on any page and they’ll see it next time.' : 'Every maths question you’ve done, with your working. Look back at it any time.') + '</p></div></div>' +
    '<div class="tabs">' + tab('all', 'All pages', all.length) + tab('wrong', 'Wrong answers', nWrong) + tab('fb', 'Feedback', nFb) + '</div>' +
    (days.length ? days.slice(0, bookN).map(g => '<h2 class="day">' + dayName(g.d) + '</h2><div class="pages">' + g.pages.map(p => pageHTML(k, p, tm, fb[p.id])).join('') + '</div>').join('') + (days.length > bookN ? '<div class="under"><button class="btn ghost" data-act="bookmore">Show older pages</button></div>' : '')
      : '<div class="panel"><p class="empty">' + (bookF === 'fb' ? 'No feedback yet.' : bookF === 'wrong' ? 'No wrong answers here.' : 'Nothing yet. Each maths question you answer gets a page here, with your working.') + '</p></div>') + '</div></section>';
}
// the session's pages, to flip back through (for jotter checks)
function flipDlg() {
  const k = kid(), pages = bookOf(k.id).filter(p => sess && p.key === sess.key && p.d === today()).reverse();
  $('#layer').innerHTML = '<div class="overlay" data-act="closedlg"><div class="dialog wide" role="dialog" aria-modal="true" aria-label="My jotter"><div class="ph"><h2>My jotter</h2><button class="btn small ghost" data-act="closedlg">Close</button></div><p class="mute" style="font-size:14px">This session’s pages, newest first.</p>' + (pages.length ? '<div class="pages one">' + pages.map(p => pageHTML(k, Object.assign({}, p, { pl: p.pl, hideMark: 1 }), false, null)).join('') + '</div>' : '<p class="empty">No pages yet.</p>') + '</div></div>';
}

/* ---------- on-screen jotter: draw (finger, stylus or mouse) or type working under each question ---------- */
const JW = 1000; // ink is stored 1000 units wide, so it redraws at any screen size
const onScreen = k => !!k && (k.set.work || 'screen') === 'screen';
function jotterHTML(c, code) {
  const dr = !!c.jdraw;
  return '<div class="jot"><div class="jbar"><b>Working' + (code ? ' · ' + code : '') + '</b><span class="sp"></span>' + (dr ? '<button type="button" class="jb" data-act="jtool" data-t="pen" aria-pressed="' + (c.jtool !== 'erase') + '">Pen</button><button type="button" class="jb" data-act="jtool" data-t="erase" aria-pressed="' + (c.jtool === 'erase') + '">Rubber</button><button type="button" class="jb" data-act="jundo">Undo</button><button type="button" class="jb" data-act="jclear">Clear</button>' : '') +
    '<button type="button" class="jb" data-act="jmode">' + (dr ? 'Type instead' : 'Draw instead') + '</button></div>' +
    (dr ? '<canvas class="pad" aria-label="Space to draw your working"></canvas>' : '<textarea class="jtxt" id="jtxt" rows="4" inputmode="' + (touchKb() ? 'none' : 'text') + '" placeholder="One step per line, e.g.&#10;47 × 3 = 141' + (c.q && c.q.calc ? '&#10;(end a line with = and press ↵ to work it out)' : '') + '">' + esc(c.wtxt || '') + '</textarea>') + '</div>';
}
function padCtx(cv) {
  const r = cv.getBoundingClientRect(), d = devicePixelRatio || 1, W = Math.max(1, Math.round(r.width * d)), H = Math.max(1, Math.round(r.height * d));
  if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
  const x = cv.getContext('2d'); x.setTransform(d * r.width / JW, 0, 0, d * r.width / JW, 0, 0); x.lineCap = x.lineJoin = 'round'; x.u = JW / Math.max(1, r.width); return x;
}
function strokeOn(x, s) {
  const p = s.p; if (!p || p.length < 2) return;
  x.globalCompositeOperation = s.e ? 'destination-out' : 'source-over'; x.lineWidth = (s.e ? 22 : 2.6) * x.u; x.strokeStyle = getComputedStyle(document.body).color;
  x.beginPath(); x.moveTo(p[0], p[1]); if (p.length === 2) x.lineTo(p[0] + .5, p[1] + .5); for (let i = 2; i < p.length; i += 2) x.lineTo(p[i], p[i + 1]); x.stroke();
}
function drawInk(cv, ink) { const x = padCtx(cv); x.save(); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, cv.width, cv.height); x.restore(); (ink || []).forEach(st => strokeOn(x, st)); }
function drawPads() { main().querySelectorAll('canvas.pad').forEach(cv => drawInk(cv, cv.dataset.code ? ((sess && sess.ink || {})[cv.dataset.code] || {}).ink : sess && sess.cur && sess.cur.ink)); }
const packInk = ink => { let n = 0; const out = []; for (const st of ink || []) { if (n >= 2400) break; out.push({ e: st.e, p: st.p.slice(0, 2400 - n) }); n += st.p.length; } return out; };
function inkSVG(ink) {
  const pts = (ink || []).filter(st => !st.e).flatMap(st => st.p); if (pts.length < 2) return '';
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (let i = 0; i < pts.length; i += 2) { x0 = Math.min(x0, pts[i]); x1 = Math.max(x1, pts[i]); y0 = Math.min(y0, pts[i + 1]); y1 = Math.max(y1, pts[i + 1]); }
  const w = Math.max(x1 - x0 + 28, 700), h = Math.max(y1 - y0 + 28, 140);
  return '<svg class="inkv" viewBox="' + (x0 - 14) + ' ' + (y0 - 14) + ' ' + w + ' ' + h + '" preserveAspectRatio="xMinYMin meet" role="img" aria-label="Their working">' + ink.map(st => '<polyline points="' + st.p.join(' ') + '" fill="none" stroke="' + (st.e ? 'var(--tint)' : 'currentColor') + '" stroke-width="' + (st.e ? 22 : 3.4) + '" vector-effect="' + (st.e ? 'none' : 'non-scaling-stroke') + '" stroke-linecap="round" stroke-linejoin="round"/>').join('') + '</svg>';
}
let drawing = null;
document.addEventListener('pointerdown', e => {
  const cv = e.target.closest && e.target.closest('canvas.pad:not(.ro)'); if (!cv || !sess || !sess.cur) return;
  e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (er) { }
  const r = cv.getBoundingClientRect(), x = padCtx(cv), c = sess.cur;
  drawing = { c, r, x, s: { e: c.jtool === 'erase' ? 1 : 0, p: [Math.round((e.clientX - r.left) * x.u), Math.round((e.clientY - r.top) * x.u)] } };
});
document.addEventListener('pointermove', e => {
  const d = drawing; if (!d) return; const p = d.s.p, X = Math.round((e.clientX - d.r.left) * d.x.u), Y = Math.round((e.clientY - d.r.top) * d.x.u);
  if (Math.abs(X - p[p.length - 2]) + Math.abs(Y - p[p.length - 1]) < 3) return; p.push(X, Y); strokeOn(d.x, { e: d.s.e, p: p.slice(-4) });
});
const endDraw = () => { const d = drawing; if (!d) return; drawing = null; if (d.s.p.length === 2) strokeOn(d.x, d.s); (d.c.ink = d.c.ink || []).push(d.s); keepSoon(); };
document.addEventListener('pointerup', endDraw); document.addEventListener('pointercancel', endDraw);
window.addEventListener('resize', () => { if (sess) drawPads(); });

function workedOther(sk) {
  if (sk.subj !== 'maths') return '<div class="ex" style="margin-top:12px"><b>Key facts</b><ul class="steps">' + sk.learn.map(l => '<li>' + esc(l) + '</li>').join('') + '</ul></div>';
  const shape = h => plain(h).replace(/[−-]?\d+([.,]\d+)*/g, '#').replace(/\s+/g, ' ').trim(), want = shape(sess.cur.q.q), now = plain(sess.cur.q.q);
  if (!sess.cur.ex) { let best = null; for (let i = 0; i < 60; i++) { const e = sk.gen(); if (plain(e.q) === now) continue; if (shape(e.q) === want) { best = e; break; } best = best || e; } sess.cur.ex = best || sk.gen(); }
  const ex = sess.cur.ex;
  return '<div class="ex" style="margin-top:12px"><b>Worked example (same idea, different numbers)</b><div style="margin:6px 0;font-weight:500">' + ex.q + '</div>' + (ex.pic || '') + solHTML(ex, 'ex') + '</div>';
}
function vFinish() {
  const k = kid(), pct = sess.total ? Math.round(sess.right / sess.total * 100) : 0;
  const moved = sess.before.map(([id, b]) => { const a = stat(k, SK[id]); return '<div class="row" style="--c:' + SUBJ[SK[id].subj].v + '"><span class="dot"></span><span><b>' + esc(SK[id].title) + '</b><small>' + label(b) + ' → ' + label(a) + '</small></span><span class="pill st-' + a + '" style="min-height:0;border:0"><i></i></span></div>'; }).join('');
  return '<div class="stage"><div class="card ' + SUBJ[sess.subj].paper + '"><div class="result fr1"><div class="score" style="--p:' + pct + '">' + ring(sess.right, Math.max(1, sess.total)) + '<b>' + sess.right + '<small>/' + sess.total + '</small></b></div><div><h2>' + (pct >= 80 ? 'Excellent work' : pct >= 50 ? 'Good effort' : 'Tricky one — keep going') + '</h2><p>+' + (sess.xp || 0) + ' XP' + (sess.bonus ? ' (including +25 homework bonus)' : '') + (sess.secs ? ' · ' + Math.max(1, Math.round(sess.secs / 60)) + ' min' : '') + '</p></div></div>' + (sess.bonus ? '<p class="teach" style="margin-top:10px">All homework done today ★</p>' : '') + (sess.parked && sess.parked.length ? '<div class="park" style="margin-top:14px"><b>Left for another day:</b> ' + sess.parked.map(id => esc(SK[id].title)).join(', ') + '. These will start with a lesson next time.</div>' : '') + '<h3 style="margin-top:18px">Your skills</h3>' + moved + '<div class="under"><button class="btn sub" data-act="home">Back to today</button><button class="btn ghost" data-act="again">Practise these again</button></div></div></div>';
}
const label = s => ({ slow: 'Right but slow', secure: 'Secure', learning: 'Learning', weak: 'Needs work', likely: 'Probably known', new: 'Not started' })[s];

/* ---------- placement (maths & science) ---------- */
function startPlace(subj, kidId) {
  if (kidId) S.cur = kidId;
  const k = kid();
  if (resumeSess(subj === 'reading' ? 'rpl' : 'pl:' + subj)) return;
  if (subj === 'reading') { const L = Math.max(1, Math.min(11, k.year - 1)); sess = { kind: 'rplace', key: 'rpl', subj, level: L, hi: 0, lo: 12, n: 0, snip: null, qi: 0, got: 0, xp: 0 }; nextSnip(); return; }
  const strands = SUBJ[subj].strands.filter(st => skillsOf(subj).some(s => s.strand === st));
  sess = { kind: 'place', key: 'pl:' + subj, subj, L: Math.max(1, Math.min(11, k.placed[subj] ? workingAt(k, subj) + 1 : k.year - 1)), steps: [2, 1.5, 1, 1, .75, .75, .5, .5, .5, .5, .5, .5, .5, .5, .5, .5], max: subj === 'maths' ? (k.year >= 7 ? 16 : 12) : 12, n: 0, res: [], strands, si: Math.floor(rand() * strands.length), xp: 0, intro: true, used: {} };
  render();
}
function placeNext() {
  const k = kid(), P = sess, list = skillsOf(P.subj).filter(s => tierOK(k, s) || P.L >= 10);
  if (P.n >= P.max) return placeEnd();
  const target = Math.round(P.L); let cand = [];
  for (let t = 0; t < P.strands.length && !cand.length; t++) { const st = P.strands[(P.si + t) % P.strands.length]; const inS = list.filter(s => s.strand === st); if (!inS.length) continue; const best = Math.min(...inS.map(s => Math.abs(s.year - target))); if (best <= 1) { cand = inS.filter(s => Math.abs(s.year - target) === best && !P.res.some(r => r.id === s.id)); if (!cand.length) cand = inS.filter(s => Math.abs(s.year - target) === best); P.si = (P.si + t + 1) % P.strands.length; } }
  if (!cand.length) { const best = Math.min(...list.map(s => Math.abs(s.year - target))); cand = list.filter(s => Math.abs(s.year - target) === best); }
  const sk = pick(cand); P.n++; P.cur = { sk, q: sk.subj === 'maths' ? sk.gen() : sciQ(sk), done: false, tStart: Date.now(), shownAt: Date.now() }; render();
}
function placeAnswer(input, skip) {
  const P = sess, c = P.cur, r = skip ? { ok: false } : J.check(c.q, input);
  if (!skip && isEmpty(input)) { c.almost = 'Put your answer in first. If you really haven’t learnt it, press “I haven’t learnt this yet”.'; return render(); }
  if (!skip && r.almost) { c.almost = r.almost; return render(); }
  if (!skip && !r.ok && r.msg) { c.almost = r.msg; return render(); }
  const k = kid(), step = P.steps[Math.min(P.res.length, P.steps.length - 1)], secs = secsOf(c);
  P.res.push({ id: c.sk.id, strand: c.sk.strand, year: c.sk.year, ok: r.ok, secs, skip: !!skip });
  if (c.sk.subj === 'maths') { c.secs = secs; if (skip) c.reason = 'notlearnt'; addPage(k, c, skip ? '?' : input, r.ok, { pl: 1, s: 'Maths check-up', code: 'Q' + P.n }); }
  bkt(k, c.sk, r.ok, { guess: c.q.type === 'mc' ? 1 / c.q.choices.length : .12 }); logIt(k, P.subj, c.sk.id, r.ok, secs);
  if (r.ok && c.sk.subj === 'maths') k.m[c.sk.id].ts = (k.m[c.sk.id].ts || []).concat(secs).slice(-5);
  const tag = r.trap && r.trap.tag || (!skip && !r.ok && earlyStop(c.sk, c.q, input) ? 'early' : ''); if (tag) { k.mis[tag] = k.mis[tag] || { n: 0 }; k.mis[tag].n++; k.mis[tag].last = Date.now(); }
  P.L = Math.max(1, Math.min(11, P.L + (r.ok ? step : -step))); gain(k, 2); placeNext();
}
function placeEnd() {
  const k = kid(), P = sess, strands = {};
  P.strands.forEach(st => { const rs = P.res.filter(r => r.strand === st); let sl = P.L; rs.filter(r => r.ok).forEach(r => sl = Math.max(sl, r.year)); rs.filter(r => !r.ok).forEach(r => sl = Math.min(sl, r.year - .5)); strands[st] = Math.max(1, Math.round(sl * 2) / 2); });
  k.placed[P.subj] = { date: today(), level: Math.round(P.L * 10) / 10, strands, secs: P.res.reduce((a, r) => a + (r.secs || 0), 0), skipped: P.res.filter(r => r.skip).length };
  if (P.subj === 'maths' && k.year >= 9) k.set.tier = P.L >= 9.5 ? 'H' : 'F';
  P.res.forEach(r => { const st = k.m[r.id]; if (st) { const pr = priorP(k, SK[r.id]); st.p = r.ok ? Math.max(st.p, pr) : Math.min(st.p, pr * .5); } });
  if (k.hw) k.hw.items.forEach(it => { if (it.subj === P.subj && it.kind === 'place') it.done = true; });
  gain(k, 30); P.end = true; save([k.id]); render();
}
function vPlace() {
  const P = sess, s = SUBJ[P.subj], k = kid();
  if (P.intro) return '<div class="stage"><div class="card ' + s.paper + '"><h2>' + s.name + ' check-up</h2><p style="font-size:17px;margin-top:10px">' + P.max + ' questions that get harder or easier depending on your answers. It finds your level and the gaps to work on.</p><ul class="steps"><li>No marks or ticks — just do your best.</li><li>' + (onScreen(k) && P.subj === 'maths' ? 'Tap Working space to write your steps if it helps.' : 'Use paper for working out.') + '</li><li>Give every question a proper try' + (onScreen(k) && P.subj === 'maths' ? ', using the working space under it' : '') + '. If you really haven’t learnt it yet, press <b>I haven’t learnt this yet</b>. Wild guesses make the result less accurate.</li></ul><div class="under"><button class="btn sub" data-act="pgo" data-focus>Start</button><button class="btn ghost" data-act="quit">Not now</button></div></div></div>';
  if (P.end) { const pl = k.placed[P.subj], wa = workingAt(k, P.subj), first = pickSkills(k, P.subj, 3); return '<div class="stage"><div class="card ' + s.paper + '"><div class="result"><div class="big">Y' + Math.max(1, wa) + '</div><div><h2>You’re working at about Year ' + Math.max(1, wa) + '</h2><p>+30 XP for finishing the check-up.' + (P.subj === 'maths' && k.year >= 9 ? ' Tier set to ' + (k.set.tier === 'H' ? 'Higher' : 'Foundation') + ' (change it in Teacher).' : '') + '</p></div></div><h3 style="margin-top:18px">By strand</h3><div class="bars" style="margin-top:8px">' + Object.entries(pl.strands).map(([st, v]) => '<div class="bar" style="--c:' + s.v + '"><span>' + st + '</span><span class="tr"><i style="width:' + Math.round(v / 11 * 100) + '%"></i></span><span>Year ' + v + '</span></div>').join('') + '</div><h3 style="margin-top:18px">We’ll start with</h3>' + first.map(x => '<div class="row" style="--c:' + s.v + '"><span class="dot"></span><span><b>' + esc(x.title) + '</b><small>Year ' + x.year + '</small></span></div>').join('') + '<div class="under"><button class="btn sub" data-act="home">Done</button><a class="btn ghost" href="#' + P.subj + '" data-act="quitto">See the ' + (P.subj === 'maths' ? 'skill' : 'topic') + ' map</a></div></div></div>'; }
  const c = P.cur, q = c.q;
  let body = '<div class="card ' + s.paper + '"><div class="qhead"><span class="skl">Question ' + P.n + ' of ' + P.max + '</span>' + calcBadge(q, c.sk) + '</div><div class="qt">' + q.q + '</div>' + (q.pic || '');
  body += toolsHTML(c, k);
  if (c.almost) body += '<div class="almost">' + esc(c.almost) + '</div>';
  if (q.type === 'mc') body += '<div class="choices">' + q.choices.map((ch, i) => '<button class="choice" data-act="pmc" data-i="' + i + '"><b>' + 'ABCD'[i] + '</b><span>' + ch + '</span></button>').join('') + '</div>';
  else body += ansForm(q, c, 'pans', 'Next', c.sk.subj === 'maths' || q.type === 'num') + (q.type === 'text' ? '' : kbHTML(q, c));
  body += '<div class="under"><span class="sp"></span><button class="btn small ghost" data-act="pskip" data-until="' + ((c.shownAt || 0) + 8000) + '">I haven’t learnt this yet</button></div></div>';
  return '<div class="stage"><div class="sbar"><button class="btn small ghost quit" data-act="quit" aria-label="Stop">✕<span> Stop</span></button><span class="t">' + s.name + ' check-up</span><span class="dots">' + Array.from({ length: P.max }, (_, i) => '<i class="' + (i < P.n - 1 ? 'ok' : i === P.n - 1 ? 'cur' : '') + '"></i>').join('') + '</span></div>' + body + '</div>';
}

/* ---------- reading placement ---------- */
function nextSnip() {
  const P = sess, opts = RPL.filter(x => x.level === P.level);
  if (P.n >= 5 || !opts.length) return rplaceEnd();
  P.snip = opts.find(x => !(P.seen || []).includes(x.id)) || opts[0]; (P.seen = P.seen || []).push(P.snip.id); P.qi = 0; P.got = 0; P.n++; render();
}
function rAnswer(i) {
  const P = sess, q = P.snip.questions[P.qi], ok = i === q.a, k = kid(); if (ok) P.got++; gain(k, 2); P.qi++;
  if (P.qi < 3) return render();
  const pass = P.got >= 2;
  if (pass) { P.hi = Math.max(P.hi, P.level); if (P.level + 1 < P.lo && P.level < 11) { P.level++; return nextSnip(); } }
  else { P.lo = Math.min(P.lo, P.level); if (P.level - 1 > P.hi && P.level > 1) { P.level--; return nextSnip(); } }
  rplaceEnd();
}
function rplaceEnd() {
  const P = sess, k = kid(); const lvl = P.hi || Math.max(1, P.lo - 1);
  k.rlevel = Math.min(11, lvl + .15); k.placed.reading = { date: today(), level: lvl };
  if (k.hw) k.hw.items.forEach(it => { if (it.subj === 'reading' && it.kind === 'place') it.done = true; });
  gain(k, 30); P.end = true; save([k.id]); render();
}
function vRPlace() {
  const P = sess, k = kid();
  if (P.end) { const p = nextPassage(k); return '<div class="stage"><div class="card lined"><div class="result"><div class="big">Y' + Math.floor(k.rlevel) + '</div><div><h2>Your reading level is Year ' + Math.floor(k.rlevel) + '</h2><p>+30 XP. Your library now starts at this level.</p></div></div><div class="under"><button class="btn sub" data-act="read" data-id="' + (p ? p.id : '') + '">Read “' + esc(p ? p.title : '') + '”</button><button class="btn ghost" data-act="home">Later</button></div></div></div>'; }
  if (!P.snip) return '';
  const q = P.snip.questions[P.qi];
  return '<div class="stage"><div class="sbar"><button class="btn small ghost quit" data-act="quit" aria-label="Stop">✕<span> Stop</span></button><span class="t">Reading check-up · passage ' + P.n + '</span></div><div class="card lined"><div class="passage">' + esc(P.snip.text) + '</div><div class="fb"><div class="skl">Question ' + (P.qi + 1) + ' of 3</div><div class="qt" style="font-size:20px">' + esc(q.q) + '</div><div class="choices">' + q.choices.map((ch, i) => '<button class="choice" data-act="rpmc" data-i="' + i + '"><b>' + 'ABCD'[i] + '</b><span>' + esc(ch) + '</span></button>').join('') + '</div></div></div></div>';
}

/* ---------- reading session ---------- */
function startRead(pid, from) {
  const p = RBY[pid]; if (!p) return; const k = kid();
  if (resumeSess('rd:' + pid)) return;
  sess = { kind: 'read', key: 'rd:' + pid, start: Date.now(), active: 0, subj: 'reading', p, phase: 'read', sec: 0, t0: Date.now(), tries: 0, qi: 0, got: 0, checkGot: 0, xp: 0, from, draft: (k.rd[pid] && k.rd[pid].text) || '', gl: null };
  render();
}
function markVocab(p, text) {
  let h = esc(text); const hit = [];
  (p.vocab || []).forEach((v, i) => { const w = esc(v.word); const re = new RegExp('\\b(' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')\\b', 'i'); h = h.replace(re, m => { hit[i] = m; return '\u0001' + i + '\u0002'; }); });
  h = h.replace(/\u0001(\d+)\u0002/g, (_, i) => '<button class="vw" data-act="gloss" data-w="' + esc(p.vocab[i].word) + '">' + hit[i] + '</button>');
  return h.split(/\n\s*\n/).map(x => '<p>' + x + '</p>').join('');
}
function vRead() {
  const R = sess, p = R.p, n = p.sections.length, k = kid();
  const bar = '<div class="sbar"><button class="btn small ghost quit" data-act="quit" aria-label="Stop">✕<span> Stop</span></button><span class="t">' + esc(p.title) + '</span><span class="dots">' + p.sections.map((_, i) => '<i class="' + (i < R.sec || R.phase === 'q' || R.phase === 'write' || R.phase === 'done' ? 'ok' : i === R.sec ? 'cur' : '') + '"></i>').join('') + '</span><span class="xp">+' + (R.xp || 0) + ' XP</span></div>';
  const gl = R.gl ? (p.vocab.find(v => v.word === R.gl) || null) : null;
  if (R.phase === 'read') return '<div class="stage">' + bar + '<div class="card lined"><div class="skl">' + p.genre + ' · Level ' + p.level + ' · part ' + (R.sec + 1) + ' of ' + n + '</div>' + (R.sec === 0 ? '<h2 style="margin-bottom:14px">' + esc(p.title) + '</h2>' : '') + (R.reread ? '<div class="almost">Read this part again carefully — then try the question once more.</div>' : '') + '<div class="passage">' + markVocab(p, p.sections[R.sec]) + '</div>' + (gl ? '<div class="note gloss"><b>' + esc(gl.word) + '</b>: ' + esc(gl.meaning) + '</div>' : '') + (R.fast ? '<div class="almost">That was very quick! Make sure you have read every line — the next question checks.</div>' : '') + '<div class="under"><button class="btn sub" data-act="readdone" data-focus>I’ve read this part</button><button class="btn ghost" data-act="speak">' + (speaking ? 'Stop reading' : 'Read aloud') + '</button></div></div></div>';
  if (R.phase === 'check') { const q = p.checks[R.sec], ord = R.ord; return '<div class="stage">' + bar + '<div class="card lined"><div class="skl">Quick check · the text is hidden</div><div class="qt">' + esc(q.q) + '</div><div class="choices">' + ord.map((j, i) => '<button class="choice" data-act="rcheck" data-i="' + j + '"><b>' + 'ABCD'[i] + '</b><span>' + esc(q.choices[j]) + '</span></button>').join('') + '</div></div></div>'; }
  if (R.phase === 'q') {
    const q = p.questions[R.qi], d = R.qdone;
    const txt = '<div class="card lined txt"><div class="passage" style="font-size:16px;line-height:32px">' + p.sections.map(x => markVocab(p, x)).join('') + '</div></div>';
    return '<div class="stage" style="max-width:1180px">' + bar + '<div class="split">' + txt + '<div class="card lined"><div class="skl">Question ' + (R.qi + 1) + ' of ' + p.questions.length + ' · ' + RSK[q.skill] + '</div><div class="qt" style="font-size:21px">' + esc(q.q) + '</div>' + (q.type === 'text' || q.type === 'num' ? '<form data-form="rq" class="ans"><label>Your answer<input class="inp" id="a0" autocomplete="off"' + (d ? ' disabled value="' + esc(R.qin) + '"' : ' data-focus') + '></label>' + (d ? '' : '<button class="btn sub">Check</button>') + '</form>' : '<div class="choices" style="grid-template-columns:minmax(0,1fr)">' + R.ord.map((j, i) => '<button class="choice' + (d ? (j === q.a ? ' right' : j === R.qin ? ' wrong' : '') : '') + '" data-act="rq" data-i="' + j + '"' + (d ? ' disabled' : '') + '><b>' + 'ABCD'[i] + '</b><span>' + esc(q.choices[j]) + '</span></button>').join('') + '</div>') +
      (d ? '<div class="fb"><div class="mark' + (R.qok ? ' ok' : '') + '">' + (R.qok ? tick + '<span class="hand">Correct! +10</span>' : cross + '<span class="hand">Not quite</span>') + '</div><p>' + esc(q.why) + '</p><div class="under"><button class="btn sub" data-act="rnext" data-focus>' + (R.qi + 1 < p.questions.length ? 'Next question' : 'On to writing') + '</button></div></div>' : '') + '</div></div></div>';
  }
  if (R.phase === 'write') {
    const a = autoMark(p, R.draft || ''), w = p.write;
    return '<div class="stage" style="max-width:1180px">' + bar + '<div class="split"><div class="card lined txt"><div class="passage" style="font-size:16px;line-height:32px">' + p.sections.map(x => markVocab(p, x)).join('') + '</div></div><div class="card lined"><div class="skl">Writing task</div><div class="qt" style="font-size:20px">' + esc(w.prompt) + '</div><ul class="crit" id="crit">' + critList(p, a) + '</ul>' +
      '<textarea class="inp" id="draft" data-focus placeholder="Write your answer here…">' + esc(R.draft || '') + '</textarea><div class="fmt" id="wc">' + a.words + ' words · aim for at least ' + w.minWords + '</div><div class="under"><button class="btn sub" data-act="wsubmit">Hand it in</button><button class="btn ghost small" data-act="wskip">Skip writing today</button></div></div></div></div>';
  }
  return vReadDone();
}
function critList(p, a) { const w = p.write; return ['At least ' + w.minWords + ' words', 'Use evidence from the text (a quote or key details)', 'Explain your ideas (because / this shows / suggests)', 'Sentences start with capitals and end with full stops'].map((t, i) => '<li class="' + ([a.enough, a.evidence, a.explain, a.punct][i] ? 'y' : '') + '">' + esc(t) + '</li>').join('') + w.success.map(s => '<li>' + esc(s) + '</li>').join(''); }
function autoMark(p, text) {
  const t = text.trim(), wds = t ? t.split(/\s+/).length : 0, low = t.toLowerCase();
  const kw = p.write.keywords.filter(x => low.includes(x.toLowerCase())), quote = /["“‘'][^"”’']{3,}["”’']/.test(t);
  const sents = t.split(/(?<=[.!?])\s+/).filter(x => x.length > 2), caps = sents.length && sents.every(x => /^["“‘'(]?[A-Z0-9]/.test(x));
  const r = { words: wds, enough: wds >= p.write.minWords, evidence: quote || kw.length >= 2, explain: /\b(because|so that|therefore|this shows|this suggests|suggests|which means|implies|this makes)\b/i.test(t), punct: !!(caps && /[.!?"”]$/.test(t)), kw };
  r.met = [r.enough, r.evidence, r.explain, r.punct].filter(Boolean).length; return r;
}
function vReadDone() {
  const R = sess, p = R.p, k = kid(), rec = k.rd[p.id] || {}, a = autoMark(p, rec.text || '');
  return '<div class="stage"><div class="card lined"><div class="result"><div class="big">' + R.got + '/' + p.questions.length + '</div><div><h2>' + esc(p.title) + ' — finished</h2><p>+' + (R.xp || 0) + ' XP · reading level now Year ' + Math.floor(k.rlevel) + (R.levelMsg ? ' · ' + R.levelMsg : '') + '</p></div></div>' +
    (rec.text ? '<h3 style="margin-top:18px">Your writing</h3><ul class="crit">' + critList(p, a).split('</li>').slice(0, 4).join('</li>') + '</li></ul><p class="mute" style="font-size:14px">Self-check: ' + a.met + ' of 4 · ' + a.words + ' words' + (a.kw.length ? ' · key ideas used: ' + a.kw.map(esc).join(', ') : '') + '</p>' +
      (rec.ai ? aiCard(rec.ai) : sampleFn ? '<button class="btn small sub" data-act="aiwrite">Get feedback from Claude</button>' : '') + '<div id="aiout"></div><details style="margin-top:14px"><summary style="cursor:pointer;font-weight:600;min-height:32px">Compare with a model answer</summary><p class="passage" style="font-size:16px;margin-top:8px">' + esc(p.write.model) + '</p></details><p class="mute" style="font-size:14px;margin-top:10px">Your teacher can mark this in Teacher view.</p>' : '') +
    '<div class="under"><button class="btn sub" data-act="home">Back to today</button><a class="btn ghost" href="#reading" data-act="quitto">Library</a></div></div></div>';
}
function aiCard(ai) { return '<div class="ai"><b>Claude’s feedback · band ' + esc(ai.band) + ' of 4</b>\n' + esc(ai.praise) + '\n\nNext steps:\n' + (ai.next || []).map(x => '• ' + esc(x)).join('\n') + (ai.rewrite ? '\n\nTry it like this: “' + esc(ai.rewrite) + '”' : '') + '</div>'; }
function readFinish() {
  const R = sess, p = R.p, k = kid(), pct = R.got / p.questions.length, rec = k.rd[p.id] || (k.rd[p.id] = {});
  rec.score = R.got; rec.total = p.questions.length; rec.date = Date.now(); logIt(k, 'reading', p.id + ':done', true, Math.min(3600, Math.round((Date.now() - (R.start || Date.now())) / 1000)));
  const before = Math.floor(k.rlevel);
  if (pct >= .8 && p.level >= Math.floor(k.rlevel)) k.rlevel = Math.min(11.9, k.rlevel + .34); else if (pct < .5) k.rlevel = Math.max(1, k.rlevel - .25);
  R.levelMsg = Math.floor(k.rlevel) > before ? 'level up!' : Math.floor(k.rlevel) < before ? 'we’ll try easier pieces for a bit' : '';
  if (k.hw) k.hw.items.forEach((it, i) => { if (it.subj === 'reading' && it.kind === 'read' && it.pid === p.id) { it.done = true; if (!k.hw.bonus && k.hw.items.every(x => x.done)) { k.hw.bonus = true; gain(k, 25); } } });
  R.phase = 'done'; save([k.id]); render();
}

/* ---------- Claude-powered help ---------- */
async function explainWrong() {
  const k = kid(), c = sess.cur, out = $('#aiout'); if (!out) return; out.innerHTML = '<div class="ai">Thinking…</div>';
  const prompt = 'You are a patient UK tutor helping a Year ' + k.year + ' student (England). They got this ' + SUBJ[c.sk.subj].name.toLowerCase() + ' question wrong. Explain it in a DIFFERENT way from the worked solution: use a picture-in-words, an everyday example or a simpler first step. Plain text only, no LaTeX or markdown, at most 120 words, British spelling. End with one quick practice question with its answer in brackets.\n\nQuestion: ' + plain(c.q.q) + (c.q.type === 'mc' ? '\nOptions: ' + c.q.choices.map(plain).join(' | ') : '') + '\nCorrect answer: ' + plain(J.showAnswer(c.q)) + '\nStudent answered: ' + (c.q.type === 'mc' ? plain(c.q.choices[c.input] || '') : (Array.isArray(c.input) ? c.input.join(', ') : c.input) || '(no answer)') + '\nWorked solution shown: ' + (c.q.steps || []).map(plain).join(' ');
  try { const t = await askClaude(prompt); out.innerHTML = '<div class="ai"></div>'; out.firstChild.textContent = t; } catch (e) { out.innerHTML = '<div class="almost"></div>'; out.firstChild.textContent = e && e.code === 'rate_limited' ? 'Claude is busy — try again in a minute.' : 'Claude couldn’t answer just now.'; }
}
async function teachTopic() {
  const k = kid(), sk = sess.cur.sk, out = $('#aiout'); if (!out) return; out.innerHTML = '<div class="ai">Thinking…</div>';
  const prompt = 'Teach this topic to a Year ' + k.year + ' student in England as a friendly tutor would, in plain text (no markdown, no LaTeX), under 180 words, British spelling: what it is, why it matters, one worked example with small numbers, and the most common mistake to avoid.\nTopic: ' + sk.title + ' (' + SUBJ[sk.subj].name + ', Year ' + sk.year + ')\nKey points: ' + sk.learn.map(plain).join(' ');
  try { const t = await askClaude(prompt); out.innerHTML = '<div class="ai"></div>'; out.firstChild.textContent = t; } catch (e) { out.innerHTML = '<div class="almost">Claude couldn’t answer just now.</div>'; }
}
async function aiWrite() {
  const k = kid(), p = sess.p, rec = k.rd[p.id], out = $('#aiout'); if (!out || !rec) return; out.innerHTML = '<div class="ai">Reading your answer…</div>';
  const prompt = 'You are a kind but precise English teacher in England marking a Year ' + k.year + ' student\'s written response (reading level: Year ' + p.level + '). Judge it against what is expected for that year group.\n\nPassage title: ' + p.title + '\nPassage:\n' + p.sections.join('\n\n') + '\n\nTask: ' + p.write.prompt + '\nSuccess criteria: ' + p.write.success.join('; ') + '\n\nStudent answer:\n"""' + rec.text + '"""\n\nReply with JSON only, no other text: {"band": integer 1-4 (1 working towards, 2 nearly there, 3 secure, 4 excellent for this year), "praise": "one specific sentence about what they did well, quoting their words", "next": ["two or three short specific improvements"], "rewrite": "one of their sentences improved to show the next step"}';
  try { const r = await askClaude(prompt, true); rec.ai = { band: Math.max(1, Math.min(4, parseInt(r.band, 10) || 2)), praise: String(r.praise || ''), next: (r.next || []).slice(0, 3).map(String), rewrite: String(r.rewrite || '') }; save([k.id]); render(); } catch (e) { out.innerHTML = '<div class="almost"></div>'; out.firstChild.textContent = e && e.code === 'rate_limited' ? 'Claude is busy — try again in a minute.' : 'Claude couldn’t mark this just now.'; }
}
async function teacherPlan() {
  const k = S.kids.find(x => x.id === tKid) || kid(), out = $('#planout'); if (!out) return; out.innerHTML = '<div class="ai">Looking at ' + esc(k.name) + '’s progress…</div>';
  const weak = [...MATHS, ...SCI].filter(s => stat(k, s) === 'weak').map(s => s.title + ' (' + SUBJ[s.subj].name + ' Y' + s.year + ', ' + k.m[s.id].c + '/' + k.m[s.id].n + ')');
  const data = { name: k.name, schoolYear: k.year, maths: k.placed.maths ? 'working at Year ' + workingAt(k, 'maths') : 'not assessed', science: k.placed.science ? 'working at Year ' + workingAt(k, 'science') : 'not assessed', reading: k.placed.reading ? 'reading level Year ' + Math.floor(k.rlevel) : 'not assessed', weakSkills: weak.slice(0, 12), misconceptions: Object.entries(k.mis).map(([t, v]) => (J.MIS[t] || t) + ' ×' + v.n), readingSkills: Object.fromEntries(Object.entries(k.rs).map(([s, v]) => [RSK[s], v.c + '/' + v.n])), xpThisWeek: weekXP(k), weeklyTarget: k.set.target, streak: streakNow(k), gcseTier: k.year >= 10 ? (k.set.tier === 'H' ? 'Higher' : 'Foundation') : 'n/a' };
  const prompt = 'You are an experienced UK secondary teacher advising an older sibling who tutors their younger sibling at home. Using this progress data from a learning app, write a short plan for the next week. Plain text, no markdown symbols, under 200 words, British spelling. Format: one sentence summary; then three numbered priorities, each with what to teach and a 10-minute activity they can do together at the kitchen table; then one line of encouragement for the learner.\n\nData: ' + JSON.stringify(data);
  try { const t = await askClaude(prompt); planOut[k.id] = '<div class="ai">' + esc(t) + '</div>'; out.innerHTML = planOut[k.id]; } catch (e) { out.innerHTML = '<div class="almost">Claude couldn’t answer just now.</div>'; }
}

/* ---------- dialogs ---------- */
function dialog(html) { $('#layer').innerHTML = '<div class="overlay" data-act="closedlg"><div class="dialog" role="dialog" aria-modal="true">' + html + '</div></div>'; const f = $('#layer input,#layer textarea'); if (f) f.focus(); }
const closeDlg = () => { $('#layer').innerHTML = ''; };
function addKidDlg() { dialog('<h2>Add a learner</h2><form data-form="addkid" style="margin-top:14px"><label class="field"><span>First name</span><input id="kname" maxlength="24" required autocomplete="off"></label><label class="field"><span>School year (in England)</span><select id="kyear">' + yearOpts(8) + '</select></label><p class="mute" style="font-size:14px">They’ll do a short check-up in each subject to find their level.</p><div class="flex"><button class="btn">Add</button><button type="button" class="btn ghost" data-act="closedlg">Cancel</button></div></form>'); }

/* ---------- events ---------- */
const A = {
  kid: b => { S.cur = b.dataset.id; sess = null; save([]); render(); },
  hw: b => { const k = kid(), it = k.hw.items[+b.dataset.i]; if (it.kind === 'place') startPlace(it.subj); else if (it.kind === 'read') startRead(it.pid, +b.dataset.i); else startPractice(it.subj, it.skills, it.per, +b.dataset.i); },
  hwsub: b => { const k = kid(), hw = buildHW(k), subj = b.dataset.subj; let i = hw.items.findIndex(x => x.subj === subj && !x.done); if (i < 0) { hw.items.push({ subj, kind: 'practice', extra: true, skills: pickSkills(k, subj, 3).map(s => s.id), per: 3 }); i = hw.items.length - 1; save([k.id]); } A.hw({ dataset: { i } }); },
  skill: b => skillDlg(b.dataset.id),
  lesson: b => { closeDlg(); if (view === 'teacher' && tKid && !sess) S.cur = tKid; startLesson(b.dataset.id); },
  practise: b => { closeDlg(); const sk = SK[b.dataset.id]; startPractice(sk.subj, [sk.id], sk.subj === 'maths' ? 5 : 6); },
  lskip: () => { const c = sess.cur; if (!c || !c.lesson) return; const k = kid(); if (k.m[c.sk.id]) k.m[c.sk.id].seen = true; c.it.skipped = true; next(); },
  solstep: b => { const c = sess.cur, key = b.dataset.w + 'N', d = +b.dataset.d; c[key] = Math.max(1, (c[key] || busSlipN(c, b.dataset.w)) + d); render(); keepSoon(); },
  guess: b => {
    const k = kid(), c = sess.cur; if (!c || !c.done || c.guess != null) return;
    if (b.dataset.v !== '1') { c.guess = false; sess.noGuess = (sess.noGuess || 0) + 1; render(); keepSoon(); return; }
    c.guess = true; (c.misTags || []).forEach(t => { if (k.mis[t] && k.mis[t].n > 0) k.mis[t].n--; });
    if (c.pid) setPage(k, c.pid, { guess: 1, fix: null });
    k.stuck = [{ t: Date.now(), subj: c.sk.subj, id: c.sk.id, code: c.code, reason: 'guess', note: '', q: plain(c.q.q).slice(0, 200) }].concat(k.stuck || []).slice(0, 30);
    // treat it as "didn't know": no "similar one" loop, straight to learning it
    const nx = sess.queue[sess.i + 1]; if (nx && nx.t === 'q' && nx.retry && nx.id === c.sk.id) sess.queue.splice(sess.i + 1, 1);
    if (!c.after) { c.reason = 'guess'; afterWrong(k, c, c.sk); }
    save([k.id]); render();
  },
  bpick: b => { const c = sess.cur, cd = c.cards[c.ci]; if (!cd || cd.k !== 'bus') return; const first = !(cd.bad || []).length; if (busPick(cd, +b.dataset.v) && first) c.got++; render(); keepSoon(); },
  btt: () => { const c = sess.cur; if (!c) return; if (c.lesson) c.cards[c.ci].tt = true; else c.tt = !c.tt; render(); },
  jbus: () => { const c = sess.cur; c.busOn = c.busOn === false; render(); if (c.busOn !== false) { const f = $('#bq0'); if (f) f.focus(); } },
  lnext: () => { const c = sess.cur; if (!c || !c.lesson) return; if (c.cards[c.ci].k === 'done') return next(); c.ci++; if (c.cards[c.ci].k === 'done') lessonDone(c); render(); keepSoon(); },
  lstep: () => { const c = sess.cur, cd = c.cards[c.ci]; if (cd.k === 'watch' || cd.k === 'bwatch') cd.shown++; else if (cd.k === 'build') { if (cd.si + 1 >= cd.ex.steps.length) return A.lnext(); cd.si++; cd.pick = null; } render(); keepSoon(); },
  lpick: b => { const c = sess.cur, cd = c.cards[c.ci]; if (cd.pick != null) return; cd.pick = +b.dataset.i; if (cd.gaps[cd.si].opts[cd.pick] === cd.gaps[cd.si].ans) { c.got++; } render(); keepSoon(); },
  lcheck: b => { const c = sess.cur, cd = c.cards[c.ci]; if (cd.pick != null) return; cd.pick = +b.dataset.i; if (cd.pick === cd.q.a) c.got++; render(); keepSoon(); },
  place: b => startPlace(b.dataset.subj, b.dataset.kid),
  pgo: () => { sess.intro = false; placeNext(); },
  pmc: b => placeAnswer(+b.dataset.i), pskip: () => placeAnswer(null, true),
  rpmc: b => rAnswer(+b.dataset.i),
  read: b => b.dataset.id && startRead(b.dataset.id),
  next: () => { if (sess.cur && sess.cur.done && sess.cur.it) sess.cur.it.ok = sess.cur.ok; next(); },
  mc: b => submit(+b.dataset.i),
  help: () => { const c = sess.cur; c.help++; if (c.help >= (c.sk && c.sk.subj !== 'maths' ? 1 : 2)) c.exAt = Date.now(); render(); },
  stuck: () => { sess.cur.stuckOpen = true; render(); },
  unstuck: () => { sess.cur.stuckOpen = false; render(); },
  reason: b => { sess.cur.reason = b.dataset.r; render(); },
  giveup: () => {
    const k = kid(), c = sess.cur; if (!c || !c.reason) return;
    k.stuck = [{ t: Date.now(), subj: c.sk.subj, id: c.sk.id, code: c.code, reason: c.reason, note: (c.note || '').trim().slice(0, 300), q: plain(c.q.q).slice(0, 200) }].concat(k.stuck || []).slice(0, 30);
    c.help = 2; submit(c.q.type === 'mc' ? -1 : c.q.type === 'multi' ? c.q.parts.map(() => '?') : '?', true);
  },
  jtool: b => { sess.cur.jtool = b.dataset.t; b.parentNode.querySelectorAll('[data-act=jtool]').forEach(x => x.setAttribute('aria-pressed', x === b)); },
  jundo: b => { const c = sess.cur; (c.ink || []).pop(); drawPads(); keepSoon(); },
  jclear: b => { const c = sess.cur; if (c.ink && c.ink.length) { c.ink = []; drawPads(); keepSoon(); } },
  jmode: () => { sess.cur.jdraw = !sess.cur.jdraw; render(); },
  speakq: () => speak(plain(sess.cur.q.q) + (sess.cur.q.type === 'mc' ? '. ' + sess.cur.q.choices.map((c, i) => 'ABCD'[i] + ': ' + plain(c)).join('. ') : '')),
  speak: () => speak(sess.p.sections[sess.sec]),
  op: b => { const h = $('#a1'); if (!h) return; h.value = b.dataset.o; b.parentNode.querySelectorAll('.op').forEach(x => x.setAttribute('aria-pressed', x === b)); const n = $('#a0'); if (n && !n.value) n.focus(); },
  mixed: () => { const c = sess.cur; c.mixed = !(c.mixed || ($('#a2') && $('#a2').value)); if (!c.mixed && $('#a2')) $('#a2').value = ''; render(); const w = $('#a2'); if (c.mixed && w) w.focus(); },
  pfadd: () => { const c = sess.cur; c.pfN = Math.min(8, Math.max(c.pfN || 3, Math.ceil(main().querySelectorAll('form.ans input.inp').length / 2)) + 1); render(); },
  diag: b => { const k = kid(), c = sess.cur; c.diag = +b.dataset.i; if (c.pid) setPage(k, c.pid, { diag: c.diag }); render(); },
  jcalc: () => { const c = sess.cur; c.calcOn = !c.calcOn; if (!c.calcOn && kbField === 'calcin') kbField = null; render(); const x = $('#calcin'); if (x) x.focus(); },
  jopen: () => { const c = sess.cur, open = workOpen(c); c.jopen = !open; if (open && kbField === 'jtxt') kbField = null; render(); const t = $('#jtxt'); if (!open && t) t.focus(); },
  cfn: b => { const c = sess.cur, inp = $('#calcin'); if (!inp) return; if (b.dataset.k === 'CLR') { inp.value = ''; c.calcIn = ''; c.calcHist = []; render(); const j = $('#calcin'); if (j) j.focus(); return; } kbField = 'calcin'; inp.focus(); kbPress(b.dataset.k === 'ANS' ? (c.calcAns || '').replace('−', '-') : b.dataset.k); },
  cuse: b => { const boxes = [...main().querySelectorAll('form.ans input.ab:not([disabled])')], f = boxes.find(x => !x.value) || boxes[0]; if (!f) return; f.value = b.dataset.v.replace('−', '-'); f.focus(); f.dispatchEvent(new Event('input', { bubbles: true })); toast('Put in your answer box. Round it if the question asks you to.'); },
  ckey: b => { const inp = $('#calcin'); if (!inp) return; const v = b.dataset.k, at = inp.selectionStart != null ? inp.selectionStart : inp.value.length; inp.value = inp.value.slice(0, at) + v + inp.value.slice(inp.selectionEnd || at); inp.focus(); inp.selectionStart = inp.selectionEnd = at + v.length; inp.dispatchEvent(new Event('input', { bubbles: true })); },
  flip: () => flipDlg(),
  bookf: b => { bookF = b.dataset.f; bookN = 5; render(); },
  bookmore: () => { bookN += 5; const y = scrollY; render(); scrollTo(0, y); },
  myjotter: b => { bookF = b.dataset.f || 'all'; bookN = 5; if (location.hash === '#book') render(); else location.hash = '#book'; },
  fbchip: b => { const f = b.closest('form'), i = f && f.querySelector('input.inp'); if (i) { i.value = i.value ? i.value.replace(/[. ]*$/, '. ') + b.dataset.t : b.dataset.t; i.focus(); } },
  quit: () => { const mid = sess && !sess.end && sess.phase !== 'done' && !sess.intro; keepSess(); sess = null; speaking && speak(''); render(); if (mid) toast('Saved. Carry on from Today whenever you’re ready.'); },
  quitto: b => { sess = null; if (location.hash === b.getAttribute('href')) setTimeout(route); },
  home: () => { sess = null; location.hash = '#home'; render(); },
  again: () => { const ids = sess.before.map(x => x[0]); startPractice(SK[ids[0]].subj, ids, 3); },
  explain: explainWrong, teachme: teachTopic, aiwrite: aiWrite, plan: teacherPlan,
  readdone: () => { const R = sess, w = R.p.sections[R.sec].split(/\s+/).length, secs = (Date.now() - R.t0) / 1000, k = kid(); if (!R.fast && secs < w / (k.year >= 7 ? 7 : 5)) { R.fast = true; return render(); } R.fast = false; R.reread = false; R.phase = 'check'; R.ord = shuffle(R.p.checks[R.sec].choices.map((_, i) => i)); try { ttsFn ? ttsFn.stop() : speechSynthesis.cancel(); } catch (e) { } speaking = false; render(); },
  rcheck: b => { const R = sess, k = kid(), q = R.p.checks[R.sec], ok = +b.dataset.i === q.a; if (ok) { gain(k, 5); R.checkGot++; R.sec++; R.tries = 0; R.t0 = Date.now(); R.gl = null; if (R.sec >= R.p.sections.length) { R.phase = 'q'; R.qi = 0; R.ord = ordFor(R.p.questions[0]); } else R.phase = 'read'; save([k.id]); render(); } else { R.tries++; if (R.tries >= 2) { toast('The answer was: ' + q.choices[q.a]); R.sec++; R.tries = 0; R.t0 = Date.now(); if (R.sec >= R.p.sections.length) { R.phase = 'q'; R.qi = 0; R.ord = ordFor(R.p.questions[0]); } else R.phase = 'read'; } else { R.phase = 'read'; R.reread = true; R.t0 = Date.now() - 600000; } logIt(k, 'reading', R.p.id + ':check', false); render(); } },
  rq: b => rqAnswer(+b.dataset.i),
  rnext: () => { const R = sess; R.qdone = false; R.qi++; if (R.qi >= R.p.questions.length) { R.phase = 'write'; } else R.ord = ordFor(R.p.questions[R.qi]); render(); scrollTo(0, 0); },
  gloss: b => { sess.gl = b.dataset.w; render(); },
  wsubmit: () => { const R = sess, k = kid(), t = ($('#draft') || {}).value || ''; R.draft = t; const a = autoMark(R.p, t); if (a.words < Math.min(8, R.p.write.minWords)) { toast('Write a bit more first — aim for ' + R.p.write.minWords + ' words.'); return; } const rec = k.rd[R.p.id] || (k.rd[R.p.id] = {}); rec.text = t.slice(0, 4000); rec.auto = { met: a.met, words: a.words }; rec.mark = null; rec.ai = null; gain(k, 20 + (a.enough ? 10 : 0)); readFinish(); },
  wskip: () => readFinish(),
  seenmarks: () => { const k = kid(); Object.values(k.rd).forEach(r => { if (r.mark) r.mark.seen = true; }); save([k.id]); render(); },
  tkid: b => { tKid = b.dataset.id; render(); },
  obgo: () => { ob.step = 1; render(); },
  obadd: () => { obRead(); const last = ob.rows[ob.rows.length - 1]; ob.rows.push({ name: '', year: last ? last.year : 7 }); render(); },
  obdel: b => { obRead(); ob.rows.splice(+b.dataset.i, 1); render(); },
  obback: () => { obRead(); ob.step = Math.max(0, ob.step - 1); render(); },
  obfirst: b => { S.cur = b.dataset.id; ob = null; save([]); view = 'home'; if (location.hash !== '#home') location.hash = '#home'; render(); },
  introgo: b => { const k = kid(); k.intro = true; save([k.id]); startPlace(b.dataset.subj); },
  introskip: () => { const k = kid(); k.intro = true; save([k.id]); render(); },
  addkid: addKidDlg, closedlg: (b, e) => { if (e.target === b) closeDlg(); },
  delkid: () => { const k = S.kids.find(x => x.id === tKid); if (!k) return; dialog('<h2>Remove ' + esc(k.name) + '?</h2><p style="margin-top:10px">All their progress on this device and in your account will be deleted. This cannot be undone.</p><div class="flex"><button class="btn" style="background:var(--pen);color:#fff" data-act="delyes">Remove</button><button class="btn ghost" data-act="closedlg">Cancel</button></div>'); },
  delyes: () => { const id = tKid, kx = S.kids.find(x => x.id === id), days = kx ? kx.bookDays || [] : []; S.kids = S.kids.filter(x => x.id !== id); if (S.cur === id) S.cur = S.kids[0] ? S.kids[0].id : null; tKid = null; closeDlg(); if (remote) { remote.kidDoc(id).delete().catch(() => { }); days.forEach(d => remote.bookDoc(id, d).delete().catch(() => { })); } try { localStorage.removeItem(BK + id); } catch (e) { } delete BOOKS[id]; save([]); render(); },
  backup: async () => { const txt = JSON.stringify(Object.assign({}, S, { books: Object.fromEntries(S.kids.map(x => [x.id, bookOf(x.id)])) })); try { await navigator.clipboard.writeText(txt); toast('Backup copied — paste it somewhere safe.'); } catch (e) { dialog('<h2>Backup</h2><p class="mute">Select all and copy this text.</p><textarea class="inp" style="min-height:200px;font:13px monospace">' + esc(txt) + '</textarea><button class="btn" data-act="closedlg" style="margin-top:10px">Close</button>'); } },
  restore: () => dialog('<h2>Restore from backup</h2><p class="mute">Paste a backup. It replaces everything on this device.</p><form data-form="restore"><textarea class="inp" id="rtext" style="min-height:180px;font:13px monospace"></textarea><div class="flex" style="margin-top:10px"><button class="btn">Restore</button><button type="button" class="btn ghost" data-act="closedlg">Cancel</button></div></form>')
};
function rqAnswer(v) {
  const R = sess, q = R.p.questions[R.qi], k = kid(); if (R.qdone) return;
  const ok = q.type ? J.check(q, v).ok : v === q.a; R.qdone = true; R.qok = ok; R.qin = v;
  k.rs[q.skill] = k.rs[q.skill] || { n: 0, c: 0 }; k.rs[q.skill].n++; if (ok) { k.rs[q.skill].c++; R.got++; gain(k, 10); }
  logIt(k, 'reading', R.p.id + ':' + q.skill, ok); save([k.id]); render();
}
document.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (!b) return; const f = A[b.dataset.act]; if (f) f(b, e); });
document.addEventListener('submit', e => {
  const f = e.target.closest('form[data-form]'); if (!f) return; e.preventDefault(); const t = f.dataset.form, k = kid();
  const vals = () => { const ins = [...f.querySelectorAll('input.inp')]; return ins.length > 1 ? ins.map(i => i.value) : (ins[0] ? ins[0].value : ''); };
  if (t === 'ans' || t === 'pans') { const c = sess && sess.cur; if (!c || c.done) return; const a = readAns(f, c.q, c); if (a.miss) { c.almost = a.miss; return render(); } c.almost = null; if (t === 'ans') submit(a.blank ? '' : a.v); else placeAnswer(a.blank ? '' : a.v); }
  else if (t === 'fb') { const x = S.kids.find(y => y.id === tKid) || k, pid = f.dataset.pid, inp = f.querySelector('input.inp'), msg = inp.value.trim(); if (!msg) return toast('Write some feedback first.'); const pg = bookOf(x.id).find(p => p.id === pid); x.fb = [{ p: pid, d: pg ? pg.d : today(), t: Date.now(), msg: msg.slice(0, 200), by: S.teacher || 'Teacher', seen: false }].concat(x.fb || []).slice(0, 80); save([x.id]); toast('Sent. ' + x.name + ' will see it on their Today page.'); const y = scrollY; render(); scrollTo(0, y); }
  else if (t === 'rq') rqAnswer(vals());
  else if (t === 'ob1') { obRead(); const rows = ob.rows.filter(r => r.name.trim()); if (!rows.length) { toast('Add at least one name.'); return; } ob.rows = rows; ob.step = 2; render(); }
  else if (t === 'ob2') {
    obRead(); const pin = ob.pin.trim(); if (pin && !/^\d{4}$/.test(pin)) { toast('A PIN is 4 digits, or leave it blank.'); return; }
    const nk = ob.rows.map(r => { const x = newKid(r.name.trim().slice(0, 24), r.year); x.set.work = ob.work; return x; }); S.kids.push(...nk); S.teacher = ob.teacher.trim().slice(0, 24); S.pin = pin; tUnlocked = true;
    S.cur = nk[0].id; save(); if (nk.length === 1) { ob = null; view = 'home'; } else ob.step = 3; render();
  }
  else if (t === 'tname') { S.teacher = $('#tname').value.trim().slice(0, 24); save([]); toast('Saved.'); }
  else if (t === 'addkid') { const n = $('#kname').value.trim(); if (!n) return; const nk = newKid(n, +$('#kyear').value); S.kids.push(nk); tKid = nk.id; closeDlg(); save(); toast(n + ' added. They’ll see a quick intro the first time they tap their name.'); render(); }
  else if (t === 'kidset') { const x = S.kids.find(y => y.id === tKid); if (!x) return; x.name = $('#sname').value.trim() || x.name; x.year = +$('#syear').value; x.set.target = Math.max(50, +$('#starget').value || 300); x.set.tier = $('#stier').value; x.set.jotter = $('#sjot').checked; x.set.work = $('#swork').value; x.hw = null; save([x.id]); toast('Saved.'); render(); }
  else if (t === 'mark') { const x = S.kids.find(y => y.id === tKid), pid = f.dataset.pid, r = x && x.rd[pid]; if (!r) return; r.mark = { stars: +$('#st-' + pid).value, comment: $('#cm-' + pid).value.trim(), date: Date.now(), seen: false }; gain(x, r.mark.stars * 5); save([x.id]); toast('Marked.'); render(); }
  else if (t === 'pin') { if ($('#pin').value === S.pin) { tUnlocked = true; render(); } else toast('Wrong PIN.'); }
  else if (t === 'setpin') { const v = $('#newpin').value.trim(); if (v && !/^\d{4}$/.test(v)) return toast('Use 4 digits.'); S.pin = v; tUnlocked = true; save([]); toast(v ? 'PIN set.' : 'PIN removed.'); }
  else if (t === 'restore') { try { const d = JSON.parse($('#rtext').value); if (!Array.isArray(d.kids)) throw 0; const bks = d.books || {}; delete d.books; Object.entries(bks).forEach(([id, b]) => { if (Array.isArray(b)) { BOOKS[id] = b; storeBook(id); } }); S = d; S.savedAt = Date.now(); closeDlg(); save(); toast('Restored.'); render(); } catch (err) { toast('That doesn’t look like a Jotter backup.'); } }
});
document.addEventListener('input', e => {
  if (e.target.matches && e.target.matches('.bus.bpad input')) return busInput(e.target);
  if (e.target.dataset && e.target.dataset.prev) { const pv = $('#prev'); if (pv) pv.innerHTML = e.target.value.trim() ? 'Reads as: <span>' + prettyIn(e.target.value) + '</span>' : ''; }
  if (e.target.id === 'calcin' && sess && sess.cur) { sess.cur.calcIn = e.target.value; const o = $('#calcout'); if (o) o.textContent = e.target.value.trim() ? '= ' + (calcVal(e.target.value) || '…') : ''; }
  if (sess && sess.cur && e.target.id === 'jtxt') { sess.cur.wtxt = e.target.value; keepSoon(); } if (sess && sess.cur && e.target.id === 'snote') sess.cur.note = e.target.value; if (e.target.id === 'draft' && sess && sess.kind === 'read') { keepSoon(); sess.draft = e.target.value; const a = autoMark(sess.p, sess.draft); const c = $('#crit'); if (c) c.innerHTML = critList(sess.p, a); const w = $('#wc'); if (w) w.textContent = a.words + ' words · aim for at least ' + sess.p.write.minWords; } });
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.id === 'calcin') { e.preventDefault(); calcRun(); return; }
  if (e.key === 'Enter' && e.target.id === 'jtxt' && sess && sess.cur && sess.cur.q && sess.cur.q.calc) { const t = e.target, at = t.selectionStart, ls = t.value.lastIndexOf('\n', at - 1) + 1, line = t.value.slice(ls, at); if (/=\s*$/.test(line) && line.replace(/=\s*$/, '').trim()) { const v = calcVal(line.replace(/=\s*$/, '').split('=').pop()); if (v) { e.preventDefault(); const add = (/\s$/.test(line) ? '' : ' ') + v + '\n'; t.value = t.value.slice(0, at) + add + t.value.slice(at); t.selectionStart = t.selectionEnd = at + add.length; t.dispatchEvent(new Event('input', { bubbles: true })); return; } } }
  if (!sess || e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return; if (e.key === 'Enter') { const n = $('[data-act=next],[data-act=rnext]'); if (n) { e.preventDefault(); n.click(); } } else if (/^[1-4a-dA-D]$/.test(e.key)) { const i = /\d/.test(e.key) ? +e.key - 1 : 'abcd'.indexOf(e.key.toLowerCase()); const b = document.querySelectorAll('.choice:not(:disabled)')[i]; if (b) b.click(); } });
function route() { closeDlg(); const h = (location.hash || '#home').slice(1); view = ['home', 'maths', 'science', 'reading', 'book', 'tbook', 'teacher'].includes(h) ? h : 'home'; sess = null; render(); }
window.addEventListener('hashchange', route);

load(); route(); initRemote();
}
