/* Jotter maths: question generators (UK National Curriculum Y1–Y6 gap-fillers, KS3 Y7–9, GCSE Y10–11)
   and the shared answer checker used by every subject. */
(function () {
'use strict';
const rand = Math.random;
const int = (a, b) => a + Math.floor(rand() * (b - a + 1));
const pick = a => a[Math.floor(rand() * a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const nz = (a, b) => { let v; do v = int(a, b); while (v === 0); return v; };
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
const lcm = (a, b) => a / gcd(a, b) * b;
// rounds away float noise (0.1 + 0.2 = 0.30000000000000004, 8.3 × 10⁶ = 8300000.000000001)
const r9 = x => +(Math.round(x * 1e9) / 1e9).toPrecision(15);
const rnd = (x, dp) => Number(Math.round(Number(x + 'e' + dp)) + 'e-' + dp);
const n1 = x => Math.round(x * 10) / 10;
const F = n => { n = r9(n); const s = Math.abs(n).toLocaleString('en-GB', { maximumFractionDigits: 9 }); return n < 0 ? '−' + s : s; };
const M = n => (n < 0 ? '−£' : '£') + Math.abs(Math.round(n * 100) / 100).toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const P = n => n < 0 ? '(' + F(n) + ')' : F(n);
const sup = (b, e) => b + '<sup>' + e + '</sup>';
const fr = (n, d) => { if (d < 0) { n = -n; d = -d; } return (n < 0 ? '−' : '') + '<span class="fr"><span>' + Math.abs(n) + '</span><span>' + d + '</span></span>'; };
const simp = (n, d) => { const g = gcd(n, d) || 1; let a = n / g, b = d / g; if (b < 0) { a = -a; b = -b; } return [a, b]; };
const sfr = (n, d) => { const [a, b] = simp(n, d); return b === 1 ? F(a) : fr(a, b); };
const mixed = (n, d) => { const [a, b] = simp(n, d); if (b === 1 || Math.abs(a) < b) return sfr(a, b); const w = Math.trunc(a / b), r = Math.abs(a % b); return F(w) + fr(r, b); };
const pad = m => (m < 10 ? '0' : '') + m;
const isPrime = n => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
const factorsOf = n => { const f = []; for (let i = 1; i <= n; i++) if (n % i === 0) f.push(i); return f; };
const PRIMES = [11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];
const ODDCOMP = [21, 27, 33, 39, 49, 51, 57, 63, 69, 77, 81, 87, 91, 93, 15, 35, 45, 55, 65, 85, 95];
// Pretty linear expression from [[coef, varHtml, varAscii]...]
function ex(terms) {
  let h = '', a = '', first = true;
  for (const [c, vh, va] of terms) {
    if (!c) continue;
    const abs = Math.abs(c), body = vh ? (abs === 1 ? '' : F(abs)) + vh : F(abs);
    h += first ? (c < 0 ? '−' : '') + body : (c < 0 ? ' − ' : ' + ') + body;
    a += (c < 0 ? '-' : (first ? '' : '+')) + (va ? abs + '*' + va : abs);
    first = false;
  }
  return { h: h || '0', a: a || '0' };
}
const mc = (q, right, wrongs, o) => {
  const set = [String(right)];
  for (const w of wrongs) { const s = String(w); if (!set.includes(s) && set.length < 4) set.push(s); }
  const ch = shuffle(set);
  return Object.assign({ type: 'mc', q, choices: ch, a: ch.indexOf(String(right)) }, o || {});
};

/* ---------- pictures (SVG, styled by the page's CSS) ---------- */
const svg = (vb, body, label, max) => '<svg viewBox="' + vb + '" class="pic" role="img" aria-label="' + label + '"' + (max ? ' style="max-width:' + max + 'px"' : '') + '>' + body + '</svg>';
const T = (x, y, t, anchor) => '<text x="' + n1(x) + '" y="' + n1(y) + '" text-anchor="' + (anchor || 'middle') + '">' + t + '</text>';
const L = (x1, y1, x2, y2, cls) => '<line class="' + (cls || 'ln') + '" x1="' + n1(x1) + '" y1="' + n1(y1) + '" x2="' + n1(x2) + '" y2="' + n1(y2) + '"/>';
const poly = (pts, cls) => '<polygon class="' + (cls || 'sh') + '" points="' + pts.map(p => n1(p[0]) + ',' + n1(p[1])).join(' ') + '"/>';
function clock(h, m) {
  let s = '<circle cx="100" cy="100" r="92" class="sh"/>';
  for (let i = 0; i < 60; i++) { const a = i * Math.PI / 30, r1 = i % 5 ? 86 : 80; s += L(100 + r1 * Math.sin(a), 100 - r1 * Math.cos(a), 100 + 91 * Math.sin(a), 100 - 91 * Math.cos(a), i % 5 ? 'ln thin' : 'ln'); }
  for (let i = 1; i <= 12; i++) { const a = i * Math.PI / 6; s += T(100 + 66 * Math.sin(a), 100 - 66 * Math.cos(a) + 5, i); }
  const ha = ((h % 12) + m / 60) * Math.PI / 6, ma = m * Math.PI / 30;
  s += L(100, 100, 100 + 42 * Math.sin(ha), 100 - 42 * Math.cos(ha), 'ln hand') + L(100, 100, 100 + 72 * Math.sin(ma), 100 - 72 * Math.cos(ma), 'ln hand2') + '<circle cx="100" cy="100" r="5" class="dot"/>';
  return svg('0 0 200 200', s, 'Clock face', 220);
}
function rectPic(w, h, lw, lh) {
  const k = Math.min(220 / w, 120 / h), W = w * k, H = h * k, x = (300 - W) / 2, y = 30;
  return svg('0 0 300 ' + (H + 50), '<rect class="sh" x="' + n1(x) + '" y="' + y + '" width="' + n1(W) + '" height="' + n1(H) + '"/>' + T(150, 22, lw) + T(x - 8, y + H / 2 + 5, lh, 'end'), 'Rectangle', 340);
}
function lPic(Wd, Ht, w, h) {
  const k = Math.min(220 / Wd, 150 / Ht), X = 60, Y = 20, s = v => v * k;
  const pts = [[X, Y], [X + s(Wd - w), Y], [X + s(Wd - w), Y + s(h)], [X + s(Wd), Y + s(h)], [X + s(Wd), Y + s(Ht)], [X, Y + s(Ht)]];
  return svg('0 0 340 ' + (s(Ht) + 50), poly(pts) + T(X + s(Wd) / 2, Y + s(Ht) + 22, Wd + ' cm') + T(X - 8, Y + s(Ht) / 2 + 5, Ht + ' cm', 'end') + T(X + s(Wd - w) / 2, Y - 6, (Wd - w) + ' cm') + T(X + s(Wd) + 8, Y + s(h) + s(Ht - h) / 2 + 5, (Ht - h) + ' cm', 'start'), 'Compound shape', 380);
}
function triPic(b, h, lb, lh, para) {
  const k = Math.min(200 / b, 130 / h), B = b * k, H = h * k, x = 60, y = 20 + H, off = para ? B * 0.3 : B * 0.35;
  const pts = para ? [[x, y], [x + B, y], [x + B + off, y - H], [x + off, y - H]] : [[x, y], [x + B, y], [x + off, y - H]];
  return svg('0 0 340 ' + (H + 54), poly(pts) + L(x + off, y - H, x + off, y, 'ln dash') + T(x + B / 2, y + 22, lb) + T(x + off + 6, y - H / 2 + 5, lh, 'start'), para ? 'Parallelogram' : 'Triangle', 360);
}
function linePic(a, lab1, lab2) {
  const r = 110, cx = 170, cy = 120, t = (180 - a) * Math.PI / 180;
  return svg('0 0 340 150', L(20, cy, 320, cy) + L(cx, cy, cx + r * Math.cos(t), cy - r * Math.sin(t)) + T(cx + 42 * Math.cos(t / 2), cy - 42 * Math.sin(t / 2) + 4, lab2) + T(cx + 42 * Math.cos((t + Math.PI) / 2), cy - 42 * Math.sin((t + Math.PI) / 2) + 4, lab1) + '<circle class="dot" cx="' + cx + '" cy="' + cy + '" r="4"/>', 'Angles on a straight line', 360);
}
function triAngles(A, B, la, lb, lc) {
  const base = 240, x0 = 50, y0 = 170, ta = Math.tan(A * Math.PI / 180), tb = Math.tan(B * Math.PI / 180);
  let cx = x0 + base * tb / (ta + tb), cy = y0 - (cx - x0) * ta; const sc = Math.min(1, 150 / (y0 - cy));
  cx = x0 + (cx - x0); cy = y0 - (y0 - cy) * sc;
  return svg('0 0 340 200', poly([[x0, y0], [x0 + base, y0], [cx, cy]]) + T(x0 + 34, y0 - 10, la, 'start') + T(x0 + base - 34, y0 - 10, lb, 'end') + T(cx, cy + 34, lc), 'Triangle', 360);
}
function rightTri(lb, lv, lh, ang) {
  const x0 = 40, y0 = 160, x1 = 280, y1 = 30;
  return svg('0 0 340 190', poly([[x0, y0], [x1, y0], [x1, y1]]) + '<path class="ln thin" d="M' + (x1 - 14) + ' ' + y0 + 'v-14h14"/>' + T((x0 + x1) / 2, y0 + 22, lb) + T(x1 + 8, (y0 + y1) / 2 + 5, lv, 'start') + T((x0 + x1) / 2 - 14, (y0 + y1) / 2 - 8, lh, 'end') + (ang ? T(x0 + 52, y0 - 8, ang, 'start') : ''), 'Right-angled triangle', 360);
}
function gridPic(px, py) {
  const s = 24, o = 152; let g = '';
  for (let i = -5; i <= 5; i++) { g += L(o + i * s, o - 5 * s, o + i * s, o + 5 * s, 'ln grid') + L(o - 5 * s, o + i * s, o + 5 * s, o + i * s, 'ln grid'); }
  g += L(o - 5.5 * s, o, o + 5.5 * s, o, 'ln') + L(o, o - 5.5 * s, o, o + 5.5 * s, 'ln');
  for (let i = -5; i <= 5; i++) if (i) { g += T(o + i * s + (i < 0 ? -3 : 0), o + 16, F(i)) + T(o - 7, o - i * s + 5, F(i), 'end'); }
  g += T(o + 5.6 * s, o - 6, 'x', 'start') + T(o + 8, o - 5.5 * s, 'y', 'start') + '<circle class="dot" cx="' + (o + px * s) + '" cy="' + (o - py * s) + '" r="6"/>' + T(o + px * s + 10, o - py * s - 8, 'A', 'start');
  return svg('0 0 314 314', g, 'Coordinate grid', 340);
}
function cuboid(l, w, h, ll, lw, lh) {
  const k = 130 / Math.max(l, h * 1.2, w * 1.4), A = l * k, H = h * k, D = w * k * 0.5, x = 40, y = 30 + D + H;
  return svg('0 0 320 ' + (y + 30), poly([[x, y], [x + A, y], [x + A, y - H], [x, y - H]]) + poly([[x, y - H], [x + A, y - H], [x + A + D, y - H - D], [x + D, y - H - D]], 'sh top') + poly([[x + A, y], [x + A + D, y - D], [x + A + D, y - H - D], [x + A, y - H]], 'sh side') + T(x + A / 2, y + 22, ll) + T(x + A + D / 2 + 8, y - D / 2 + 10, lw, 'start') + T(x - 8, y - H / 2 + 5, lh, 'end'), 'Cuboid', 340);
}
function circlePic(lab, diam) {
  return svg('0 0 240 200', '<circle class="sh" cx="120" cy="100" r="80"/><circle class="dot" cx="120" cy="100" r="4"/>' + (diam ? L(40, 100, 200, 100, 'ln ac') : L(120, 100, 200, 100, 'ln ac')) + T(diam ? 120 : 160, 92, lab), 'Circle', 260);
}
function barChart(cats, vals, step) {
  const max = Math.ceil(Math.max(...vals) / step) * step, H = 150, x0 = 46, y0 = 170, bw = 44, gap = 22;
  let s = '';
  for (let v = 0; v <= max; v += step) { const y = y0 - v / max * H; s += L(x0, y, x0 + cats.length * (bw + gap) + 10, y, 'ln grid') + T(x0 - 6, y + 4, v, 'end'); }
  cats.forEach((c, i) => { const x = x0 + 14 + i * (bw + gap), h = vals[i] / max * H; s += '<rect class="bar" x="' + x + '" y="' + n1(y0 - h) + '" width="' + bw + '" height="' + n1(h) + '"/>' + T(x + bw / 2, y0 + 18, c); });
  return svg('0 0 340 200', s + L(x0, y0, x0 + cats.length * (bw + gap) + 10, y0) + L(x0, y0, x0, y0 - H - 6), 'Bar chart', 380);
}
const vec = (a, b) => '<span class="vec"><span>' + F(a) + '</span><span>' + F(b) + '</span></span>';
const rec = d => '<span class="rec">' + d + '</span>';

/* ---------- column-method helpers ---------- */
const PV = ['ones', 'tens', 'hundreds', 'thousands'];
function addSteps(a, b) {
  const s = []; let c = 0;
  for (let i = 0; i < 3; i++) { const x = Math.floor(a / 10 ** i) % 10, y = Math.floor(b / 10 ** i) % 10, t = x + y + c; if (a < 10 ** i && b < 10 ** i && !c) break; s.push('<b>' + PV[i] + ':</b> ' + x + ' + ' + y + (c ? ' + 1 carried' : '') + ' = ' + t + (t >= 10 ? ' → write ' + (t % 10) + ', carry 1' : '')); c = t >= 10 ? 1 : 0; }
  if (c) s.push('Write the carried 1 in the thousands column.');
  s.push('So ' + F(a) + ' + ' + F(b) + ' = <b>' + F(a + b) + '</b>.'); return s;
}
function subSteps(a, b) {
  const s = []; let br = 0;
  for (let i = 0; i < 3; i++) { const x = Math.floor(a / 10 ** i) % 10 - br, y = Math.floor(b / 10 ** i) % 10; if (x < y) { s.push('<b>' + PV[i] + ':</b> ' + x + ' is smaller than ' + y + ', so exchange 1 from the ' + PV[i + 1] + ': ' + (x + 10) + ' − ' + y + ' = ' + (x + 10 - y)); br = 1; } else { s.push('<b>' + PV[i] + ':</b> ' + x + ' − ' + y + ' = ' + (x - y)); br = 0; } }
  s.push('So ' + F(a) + ' − ' + F(b) + ' = <b>' + F(a - b) + '</b>.'); return s;
}
const noCarry = (a, b) => { let r = 0; for (let i = 0; i < 4; i++) r += ((Math.floor(a / 10 ** i) % 10 + Math.floor(b / 10 ** i) % 10) % 10) * 10 ** i; return r; };
const smallFromBig = (a, b) => { let r = 0; for (let i = 0; i < 4; i++) r += Math.abs(Math.floor(a / 10 ** i) % 10 - Math.floor(b / 10 ** i) % 10) * 10 ** i; return r; };
function busStop(n, d) {
  const ds = String(n).split('').map(Number), s = []; let r = 0, started = false;
  ds.forEach(x => { const v = r * 10 + x, q = Math.floor(v / d); r = v % d; if (q || started) { started = true; s.push(v + ' ÷ ' + d + ' = ' + q + (r ? ' remainder ' + r + ' (carry ' + r + ')' : '')); } else if (v < d) { s.push(v + ' is smaller than ' + d + ', so carry it into the next digit'); } });
  s.push('So ' + F(n) + ' ÷ ' + d + ' = <b>' + F(n / d) + '</b>.'); return s;
}
const toRoman = n => { const m = [[100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]; let s = ''; for (const [v, r] of m) while (n >= v) { s += r; n -= v; } return s; };

/* ---------- misconception labels (shown on the teacher page) ---------- */
const MIS = {
  carry: 'Forgets to carry in column addition', borrow: 'Takes the smaller digit from the bigger one in subtraction',
  pv: 'Mixes up a digit with its place value', fracof: 'Finds one part of a fraction but forgets to multiply by the numerator',
  areaperim: 'Confuses area and perimeter', perim2: 'Adds only two sides for perimeter', round: 'Rounds in the wrong direction',
  decpv: 'Misplaces hundredths (e.g. 7/100 as 0.7)', negsign: 'Sign errors with negative numbers', subneg: 'Subtracting a negative',
  sq2: 'Thinks squaring means ×2', cube3: 'Thinks cubing means ×3', fracadd: 'Adds denominators when adding fractions',
  pct: 'Converting decimals to percentages', angsum: 'Uses the wrong angle fact (180° vs 360°)', bodmas: 'Order of operations (works left to right)',
  mean: 'Forgets to divide when finding the mean', trihalf: 'Forgets to halve for triangle area', vol: 'Adds instead of multiplying for volume',
  coordswap: 'Swaps x and y in coordinates', inverse: 'Inverse operations when solving equations', nth: 'Writes nth term as n + d instead of dn',
  negsq: 'Squaring negative numbers', hcflcm: 'Mixes up HCF and LCM', lcm: 'Uses a × b as the LCM', median: 'Finds the median without ordering',
  pctchange: 'Finds the change but forgets to apply it', expand1: 'Only multiplies the first term in a bracket', 'circle-rd': 'Uses diameter instead of radius',
  'circle-ac': 'Mixes up circumference and area', stdform: 'Standard form powers of ten', indices: 'Multiplies indices instead of adding',
  'units-time': 'Forgets to convert minutes to hours', fracdiv: 'Dividing fractions', 'pyth-sub': 'Adds instead of subtracting for a shorter side (Pythagoras)',
  'pyth-root': 'Forgets the square root in Pythagoras', expand2: 'Misses the middle term when expanding double brackets', compound: 'Uses simple instead of compound interest',
  ineqflip: 'Forgets to flip the inequality when dividing by a negative', 'trig-rearr': 'Rearranging trig ratios', reversepct: 'Reverse percentages',
  withoutrepl: 'Probability without replacement', probAnd: 'Adds probabilities instead of multiplying (AND)', sfarea: 'Uses the length scale factor for area or volume',
  composite: 'Order of composite functions', bounds: 'Upper and lower bounds', sinrule: 'Forgets the square root in the cosine rule', time: 'Reading analogue clocks',
  angtype: 'Naming types of angle', early: 'Stops one step before the end', dpround: 'Truncates instead of rounding'
};

/* Worked-solution helper: W('reason') is a short plain-English 'why' shown under a step. */
const W = t => ' <span class="why">' + t + '</span>';

/* ---------- skills ---------- */
const S = [];
const tidyA = a => typeof a === 'number' ? r9(a) : Array.isArray(a) ? a.map(tidyA) : a;
const add = (id, year, strand, title, learn, gen, tier) => S.push({ id, year, strand, title, learn, gen: () => { const q = gen(); if (q && q.a != null) q.a = tidyA(q.a); return q; }, tier });

/* ===== Years 1–6: gap-fillers ===== */
/* Worked-solution helpers for Years 1–6 (prefixed y16 so they never clash with other fragments). */
const y16Den = { 2: 'halves', 3: 'thirds', 4: 'quarters', 5: 'fifths', 6: 'sixths', 8: 'eighths', 10: 'tenths', 12: 'twelfths' };
const y16Lots = j => j + (j === 1 ? ' lot' : ' lots');
const y16U = (j, u) => j + ' ' + (j === 1 ? u.replace(/s$/, '') : u);
const y16More = (j, m) => j === 1 ? 'one more ' + m : j + ' more ' + m + 's';
// Why a fraction does (or does not) simplify.
function y16Simp(n, d) {
  const g = gcd(n, d), a = n / g, b = d / g;
  if (b === 1) return n + ' ÷ ' + d + ' = ' + a + ', so it is a whole number.';
  if (g > 1) return 'Both ' + n + ' and ' + d + ' divide by ' + g + ', so simplify.' + (a > b ? ' Then make it a mixed number.' : '');
  if (a > b) return 'The top is bigger than the bottom: more than 1 whole. Write a mixed number.';
  return 'No number except 1 divides both ' + n + ' and ' + d + ', so it is simplest.';
}
// Times-table fact k × m, worked from a fact the child already knows.
function y16Fact(k, m) {
  const km = k * m;
  if ([2, 5, 10].includes(m) || k <= 5) return { plan: k + ' × ' + m + ' means ' + k + ' lots of ' + m + ', so count in ' + m + 's.', hint: 'Count up in ' + m + 's, ' + k + ' times.', steps: ['Count in ' + m + 's, ' + k + ' times: ' + Array.from({ length: k }, (_, i) => (i + 1) * m).join(', ') + '.' + W(k + ' × ' + m + ' means ' + k + ' lots of ' + m + '.'), k + ' × ' + m + ' = <b>' + km + '</b>.' + W('The last number you said is the answer.')] };
  if (k === 10) return { plan: 'Ten lots of a whole number: put a 0 on the end.', hint: 'What happens when you multiply a whole number by 10?', steps: ['10 × ' + m + ' = <b>' + km + '</b>.' + W('× 10 moves each digit one place left, so a 0 goes on the end.')] };
  if (k <= 7) { const r = k - 5; return { plan: 'Start from 5 × ' + m + ', then add ' + r + ' more ' + (r === 1 ? 'lot' : 'lots') + ' of ' + m + '.', hint: 'Start with 5 × ' + m + ' (half of 10 × ' + m + ').', steps: ['5 × ' + m + ' = ' + 5 * m + '.' + W('5 lots is half of 10 lots, and 10 × ' + m + ' = ' + 10 * m + '.'), r + ' more ' + (r === 1 ? 'lot' : 'lots') + ' of ' + m + ' = ' + r * m + '.' + W(k + ' lots is 5 lots and ' + r + ' more.'), 5 * m + ' + ' + r * m + ' = <b>' + km + '</b>.'] }; }
  if (k <= 9) { const r = 10 - k; return { plan: 'Start from 10 × ' + m + ', then take away ' + y16Lots(r) + ' of ' + m + '.', hint: 'Start with 10 × ' + m + '. Is ' + k + ' more or less than 10?', steps: ['10 × ' + m + ' = ' + 10 * m + '.' + W('Ten lots is easy: put a 0 on the end of ' + m + '.'), 'Take away ' + y16Lots(r) + ' of ' + m + ': ' + 10 * m + ' − ' + r * m + ' = <b>' + km + '</b>.' + W(k + ' is ' + r + ' less than 10, so take ' + y16Lots(r) + ' off.')] }; }
  const r = k - 10; return { plan: 'Start from 10 × ' + m + ', then add ' + r + ' more ' + (r === 1 ? 'lot' : 'lots') + ' of ' + m + '.', hint: 'Start with 10 × ' + m + ', then add on.', steps: ['10 × ' + m + ' = ' + 10 * m + '.' + W('Ten lots is easy: put a 0 on the end of ' + m + '.'), 'Add ' + r + ' more ' + (r === 1 ? 'lot' : 'lots') + ': ' + 10 * m + ' + ' + r * m + ' = <b>' + km + '</b>.' + W(k + ' lots is 10 lots and ' + r + ' more.')] };
}
// How many m's make k × m? (for division and missing-number questions). fin = final sentence with the answer in bold.
function y16Inv(k, m, fin) {
  const km = k * m;
  if ([2, 5, 10].includes(m) || k <= 5) return ['Count in ' + m + 's until you reach ' + km + ': ' + Array.from({ length: k }, (_, i) => (i + 1) * m).join(', ') + '.' + W('Each number you say is one more ' + m + '.'), 'That is ' + k + ' jumps of ' + m + '. ' + fin + W(k + ' lots of ' + m + ' make ' + km + '.')];
  if (k === 10) return ['10 × ' + m + ' = ' + km + '.' + W('Ten lots: put a 0 on the end of ' + m + '.'), fin];
  const base = k < 10 ? 5 : 10, r = k - base;
  return [base + ' × ' + m + ' = ' + base * m + '.' + W('Start from a fact you know well.'), km + ' − ' + base * m + ' = ' + r * m + ', which is ' + y16More(r, m) + '.' + (r > 1 ? W(r + ' × ' + m + ' = ' + r * m + '.') : ''), base + ' + ' + r + ' = ' + k + '. ' + fin + W(base + ' lots and ' + r + ' more make ' + k + ' lots.')];
}
// Column addition (3-digit, no final carry).
function y16Add(a, b) {
  const s = [], N = ['Ones', 'Tens', 'Hundreds'], U = ['ones', 'tens', 'hundreds', 'thousands'], one = ['ten', 'hundred', 'thousand']; let c = 0;
  for (let i = 0; i < 3; i++) {
    const x = Math.floor(a / 10 ** i) % 10, y = Math.floor(b / 10 ** i) % 10, t = x + y + c;
    const why = t >= 10 ? t + ' ' + U[i] + ' = 1 ' + one[i] + ' and ' + y16U(t % 10, U[i]) + '. Carry the ' + one[i] + ' to the ' + U[i + 1] + '.' : c ? 'Don’t forget the 1 carried from the ' + U[i - 1] + '.' : i === 0 ? 'Start on the right, with the ones.' : 'Nothing carried, so just add the two digits.';
    s.push('<b>' + N[i] + ':</b> ' + x + ' + ' + y + (c ? ' + 1 carried' : '') + ' = ' + t + (t >= 10 ? ' → write ' + t % 10 + ', carry 1.' : '.') + W(why));
    c = t >= 10 ? 1 : 0;
  }
  s.push('So ' + a + ' + ' + b + ' = <b>' + (a + b) + '</b>.' + W('Read the answer row from left to right.'));
  return s;
}
// Column subtraction (3-digit) with exchanging explained.
function y16Sub(a, b) {
  const O = [a % 10, Math.floor(a / 10) % 10, Math.floor(a / 100)], A = O.slice(), B = [b % 10, Math.floor(b / 10) % 10, Math.floor(b / 100)], s = [];
  // ones
  let x = A[0], y = B[0];
  if (x < y) {
    if (A[1] === 0) { A[2]--; A[1] = 9; s.push('<b>Ones:</b> ' + x + ' is smaller than ' + y + ' and there are no tens, so exchange 1 hundred for 10 tens, then 1 ten for 10 ones: ' + (x + 10) + ' − ' + y + ' = ' + (x + 10 - y) + '.' + W('Now the hundreds digit is ' + A[2] + ' and the tens digit is 9.')); }
    else { A[1]--; s.push('<b>Ones:</b> ' + x + ' is smaller than ' + y + ', so exchange 1 ten for 10 ones: ' + (x + 10) + ' − ' + y + ' = ' + (x + 10 - y) + '.' + W('You can’t take ' + y + ' from ' + x + '. The tens digit drops from ' + O[1] + ' to ' + A[1] + '.')); }
  } else s.push('<b>Ones:</b> ' + x + ' − ' + y + ' = ' + (x - y) + '.' + W('Start on the right. Take the bottom digit from the top one.'));
  // tens
  x = A[1]; y = B[1];
  if (x < y) {
    A[2]--;
    s.push('<b>Tens:</b> ' + x + ' is smaller than ' + y + ', so exchange 1 hundred for 10 tens: ' + (x + 10) + ' − ' + y + ' = ' + (x + 10 - y) + '.' + W((x !== O[1] ? 'Only ' + y16U(x, 'tens') + ' left after the first exchange. ' : 'You can’t take ' + y + ' from ' + x + '. ') + 'The hundreds drop to ' + A[2] + '.'));
  } else s.push('<b>Tens:</b> ' + x + ' − ' + y + ' = ' + (x - y) + '.' + W(x === O[1] ? 'Take the bottom digit from the top one.' : O[1] === 0 ? 'The tens digit is 9 after the exchange.' : 'The tens digit is ' + x + ' now, because 1 ten went to the ones.'));
  // hundreds
  x = A[2]; y = B[2];
  s.push('<b>Hundreds:</b> ' + x + ' − ' + y + ' = ' + (x - y) + '.' + W(x === O[2] ? 'Last column: the hundreds.' : 'The hundreds digit is ' + x + ' now, because 1 hundred was exchanged.'));
  s.push('So ' + a + ' − ' + b + ' = <b>' + (a - b) + '</b>.' + W((a - b < 100 ? 'A 0 at the front is not written. ' : '') + 'Check: ' + (a - b) + ' + ' + b + ' = ' + a + '.'));
  return s;
}
// Bus-stop division, one step per digit, saying where each number comes from.
function y16Bus(n, d) {
  const ds = String(n).split('').map(Number), s = []; let r = 0, started = false, lead = '';
  ds.forEach(x => {
    const v = r * 10 + x, q = Math.floor(v / d), pr = r; r = v % d;
    if (!started && v < d) { lead += x; return; }
    const why = !started ? (lead ? d + ' doesn’t go into ' + lead + ', so start with ' + v + '.' : 'Start with the first digit on the left.') : pr ? 'The carried ' + pr + ' goes in front of the ' + x + ', making ' + v + '.' : 'Nothing was carried, so just use the ' + x + '.';
    started = true;
    s.push((q === 0 ? v + ' is smaller than ' + d + ', so write 0' + (v ? ' and carry ' + v : '') + '.' : v + ' ÷ ' + d + ': ' + d + ' × ' + q + ' = ' + d * q + ' fits' + ((q + 1) * d > v ? ', ' + d + ' × ' + (q + 1) + ' = ' + d * (q + 1) + ' is too big' : '') + '. Write ' + q + (r ? ', carry ' + r + '.' : '.')) + W(why));
  });
  s.push('So ' + F(n) + ' ÷ ' + d + ' = <b>' + F(n / d) + '</b>.' + W('Check: ' + F(n / d) + ' × ' + d + ' = ' + F(n) + '.'));
  return s;
}
const y16PL = ['hundred-thousandths', 'ten-thousandths', 'thousandths', 'hundredths', 'tenths', 'ones', 'tens', 'hundreds', 'thousands', 'ten thousands', 'hundred thousands'];
function y16Lead(x) { let e = 0; while (r9(x / 10 ** e) >= 10) e++; while (r9(x / 10 ** e) < 1) e--; return [Math.floor(r9(x / 10 ** e)), e]; }

add('y1-addsub20', 1, 'Calculation', 'Adding and subtracting within 20', ['Start with the bigger number and count on.', 'Bridge through 10: 8 + 5 = 8 + 2 + 3 = 13. Adding on to 10 is easy.', 'Subtraction undoes addition: if 8 + 5 = 13 then 13 − 5 = 8.'], () => {
  if (rand() < .5) {
    const a = int(3, 9), b = int(2, 9), s = a + b, need = 10 - a, left = b - need, big = Math.max(a, b), small = Math.min(a, b);
    if (s > 10) return { q: a + ' + ' + b + ' = ?', a: s, plan: 'Make 10 first, then add what is left over.', hint: 'How many more does ' + a + ' need to make 10?', steps: ['Split ' + b + ' into ' + need + ' and ' + left + '.' + W(a + ' needs ' + need + ' more to make 10.'), a + ' + ' + need + ' = 10.' + W('10 is a friendly number to add on to.'), '10 + ' + left + ' = <b>' + s + '</b>.' + W('Add the ' + left + ' left over from the ' + b + '.')] };
    return { q: a + ' + ' + b + ' = ?', a: s, plan: 'Start at the bigger number and count on.', hint: 'Start at ' + big + ' and count on ' + small + '.', steps: ['Start at ' + big + ' and count on ' + small + ': ' + Array.from({ length: small }, (_, i) => big + i + 1).join(', ') + '.' + W('Starting with the bigger number means fewer counts.' + (big !== a ? ' Adding works in any order.' : '')), a + ' + ' + b + ' = <b>' + s + '</b>.' + W('The last number you said is the answer.')] };
  }
  const a = int(11, 19), b = int(2, 9), d = a - b, o = a - 10;
  if (b > o) return { q: a + ' − ' + b + ' = ?', a: d, plan: 'Take away in two jumps: first down to 10, then the rest.', hint: 'How much do you take away from ' + a + ' to land on 10?', steps: ['Split ' + b + ' into ' + o + ' and ' + (b - o) + '.' + W('Taking ' + o + ' from ' + a + ' lands exactly on 10.'), a + ' − ' + o + ' = 10.' + W('Take away the ' + o + ' ones in ' + a + '.'), '10 − ' + (b - o) + ' = <b>' + d + '</b>.' + W('You have taken ' + o + ' of the ' + b + ', so ' + (b - o) + ' more to go.'), 'Check: ' + d + ' + ' + b + ' = ' + a + ' ✓' + W('Adding undoes taking away.')] };
  return { q: a + ' − ' + b + ' = ?', a: d, plan: 'Take the ones away from the ones; the ten stays.', hint: a + ' is 10 and ' + o + '. Can you take ' + b + ' from the ' + o + '?', steps: [a + ' is 10 and ' + o + ' ones.' + W('Split it into a ten and some ones.'), o + ' − ' + b + ' = ' + (o - b) + '.' + W('There are enough ones to take ' + b + ' away.'), '10 + ' + (o - b) + ' = <b>' + d + '</b>.' + W('The 10 was not touched, so put it back.')] };
});
add('y2-pv', 2, 'Number', 'Tens and ones', ['A two-digit number is made of tens and ones: 47 = 4 tens + 7 ones = 40 + 7.', 'The value of a digit depends on its column. A digit in the tens column is worth ten times more.', 'Adding 10 changes the tens digit only.'], () => {
  let n; do n = int(21, 89); while (Math.floor(n / 10) === n % 10 || n % 10 === 0);
  const t = Math.floor(n / 10), o = n % 10, v = int(0, 3);
  if (v === 0) return { q: 'What is the value of the digit <b>' + t + '</b> in ' + n + '?', a: t * 10, plan: 'Find which column the digit is in.', hint: 'Which column is the ' + t + ' in?', steps: [n + ' = ' + t + ' tens and ' + o + (o === 1 ? ' one' : ' ones') + '.' + W('The left digit counts tens; the right digit counts ones.'), 'The ' + t + ' is in the tens column, so it means ' + t + ' tens.' + W('Its column tells you what it counts.'), t + ' tens = ' + t + ' × 10 = <b>' + t * 10 + '</b>.' + W('Each ten is worth 10.')], traps: [{ v: t, msg: 'The digit is ' + t + ', but it is in the tens column, so it is worth ' + t * 10 + '.', tag: 'pv' }] };
  if (v === 1) return { q: t * 10 + ' + ? = ' + n, a: o, plan: 'Split the number into tens and ones.', hint: 'Split ' + n + ' into tens and ones.', steps: [n + ' = ' + t + ' tens and ' + o + (o === 1 ? ' one' : ' ones') + ' = ' + t * 10 + ' + ' + o + '.' + W('The ' + t + ' is in the tens column, so it is worth ' + t * 10 + '.'), t * 10 + ' is already there, so the missing number is <b>' + o + '</b>.' + W('The ones are the part still missing.'), 'Check: ' + t * 10 + ' + ' + o + ' = ' + n + ' ✓'] };
  if (v === 2) return { q: 'What is ' + n + ' + 10?', a: n + 10, plan: 'Adding 10 adds one more ten; the ones stay the same.', hint: 'Adding 10 makes the tens digit go up by one.', steps: [n + ' has ' + t + ' tens and ' + o + (o === 1 ? ' one' : ' ones') + '.' + W('Split it into its columns first.'), 'Add one ten: ' + t + ' tens becomes ' + (t + 1) + ' tens.' + W('10 is exactly one ten, so only the tens digit changes.'), 'The ones stay as ' + o + ', so ' + n + ' + 10 = <b>' + (n + 10) + '</b>.' + W('Nothing was added to the ones.')], traps: [{ v: n + 1, msg: 'That is one more. Ten more changes the tens digit.', tag: 'pv' }] };
  return { q: 'How many tens are in ' + n + '?', a: t, plan: 'The left-hand digit tells you how many tens.', hint: 'Look at the left-hand digit.', steps: [n + ' = ' + t * 10 + ' + ' + o + '.' + W('Split it into a tens part and a ones part.'), t * 10 + ' is ' + t + ' lots of 10, so there are <b>' + t + '</b> tens.' + W('The ' + o + (o === 1 ? ' one is' : ' ones are') + ' not enough to make another ten.')] };
});
function tables(ms) {
  return () => {
    const m = pick(ms), k = int(2, 12), v = int(0, 2);
    if (v === 0) { const f = y16Fact(k, m); return { q: k + ' × ' + m + ' = ?', a: k * m, plan: f.plan, hint: f.hint, steps: f.steps }; }
    if (v === 1) return { q: k * m + ' ÷ ' + m + ' = ?', a: k, plan: 'Find how many ' + m + 's make ' + k * m + '.', hint: 'How many ' + m + 's make ' + k * m + '?', steps: y16Inv(k, m, 'So ' + k * m + ' ÷ ' + m + ' = <b>' + k + '</b>.') };
    return { q: m + ' × ? = ' + k * m, a: k, plan: 'Find how many ' + m + 's make ' + k * m + '.', hint: 'Use the ' + m + ' times table. How many ' + m + 's make ' + k * m + '?', steps: y16Inv(k, m, 'So ' + m + ' × ' + k + ' = ' + k * m + ', and the missing number is <b>' + k + '</b>.') };
  };
}
add('y2-tables', 2, 'Calculation', '2, 5 and 10 times tables', ['Counting in 2s: 2, 4, 6, 8… (even numbers).', 'Counting in 5s always ends in 0 or 5.', 'Multiplying by 10 adds a zero to a whole number.', '4 × 5 means 4 lots of 5, so you can count in 5s four times.'], tables([2, 5, 10]));
add('y2-time', 2, 'Measures', 'Telling the time', ['The short hand shows the hour; the long hand shows the minutes.', 'Each number on the clock is 5 minutes for the long hand.', 'Half past = 30 minutes, quarter past = 15, quarter to = 45.'], () => {
  const h = int(1, 12), m = pick([0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]), right = h + ':' + pad(m), mh = m / 5 || 12, nx = h % 12 + 1;
  const say = m === 0 ? h + ' o’clock' : m === 15 ? 'quarter past ' + h : m === 30 ? 'half past ' + h : m === 45 ? 'quarter to ' + nx : '';
  const r = mc('What time does the clock show?', right, [mh + ':' + pad((h * 5) % 60), (h % 12 + 1) + ':' + pad(m), h + ':' + pad((m + 30) % 60), (h === 1 ? 12 : h - 1) + ':' + pad(m), h + ':' + pad((m + 5) % 60)], { pic: clock(h, m), plan: 'Read the short hand for the hour, then the long hand for the minutes.', hint: 'Find the short hand first: that gives the hour.', steps: [m ? 'The short hand is between ' + h + ' and ' + nx + ', so the hour is ' + h + '.' + W('It has gone past ' + h + ' but not reached ' + nx + ' yet.') : 'The short hand points at ' + h + ', so the hour is ' + h + '.' + W('The short hand shows the hour.'), m ? 'The long hand points at ' + mh + '. Count in fives ' + mh + ' times: ' + Array.from({ length: mh }, (_, i) => (i + 1) * 5).join(', ') + '. So ' + m + ' minutes.' + W('Each number on the clock is 5 minutes for the long hand.') : 'The long hand points straight up at 12, so it is 0 minutes.' + W('The long hand at 12 means a new hour has just started.'), 'The time is <b>' + right + '</b>.' + W('Write the hour, a colon, then the minutes.' + (say ? ' We also say ' + say + '.' : ''))] });
  r.mis = 'time'; return r;
});
add('y3-column', 3, 'Calculation', 'Column addition and subtraction', ['Line up the digits: ones under ones, tens under tens.', 'Start with the ones column on the right.', 'Adding: if a column makes 10 or more, carry 1 to the next column, because 10 ones make 1 ten.', 'Subtracting: if the top digit is smaller, exchange 1 from the next column.'], () => {
  if (rand() < .5) { let a, b; do { a = int(125, 689); b = int(115, 899 - a); } while (noCarry(a, b) === a + b && rand() < .8); const t = noCarry(a, b); return { q: 'Work out ' + a + ' + ' + b, a: a + b, plan: 'Add column by column from the ones, carrying any extra ten.', hint: 'Start with the ones. Remember to carry.', steps: y16Add(a, b), traps: t !== a + b ? [{ v: t, msg: 'Did you forget to carry? When a column adds up to 10 or more, carry the 1 into the next column.', tag: 'carry' }] : [] }; }
  let a, b; do { a = int(302, 985); b = int(108, a - 40); } while (smallFromBig(a, b) === a - b && rand() < .8); const t = smallFromBig(a, b);
  return { q: 'Work out ' + a + ' − ' + b, a: a - b, plan: 'Take away column by column from the ones; exchange when the top is too small.', hint: 'Start with the ones. If the top digit is smaller, exchange.', steps: y16Sub(a, b), traps: t !== a - b ? [{ v: t, msg: 'You took the smaller digit from the bigger one in a column. Always do top − bottom; if the top is smaller, exchange 10 from the next column.', tag: 'borrow' }] : [] };
});
add('y3-tables', 3, 'Calculation', '3, 4 and 8 times tables', ['The 4 times table is double the 2 times table.', 'The 8 times table is double the 4 times table.', 'Digits of multiples of 3 add up to a multiple of 3.', 'Use facts you know: 7 × 8 = 5 × 8 + 2 × 8.'], tables([3, 4, 8]));
add('y3-fracof', 3, 'Fractions', 'Fractions of amounts', ['To find ' + fr(1, 4) + ' of an amount, divide by 4.', 'To find ' + fr(3, 4) + ', find ' + fr(1, 4) + ' then multiply by 3.', 'The bottom number says how many equal parts; the top says how many parts you take.'], () => {
  const d = pick([2, 3, 4, 5, 6, 8, 10]), n = d === 2 ? 1 : int(1, d - 1), k = int(2, 12), amt = d * k;
  return { q: 'What is ' + fr(n, d) + ' of ' + amt + '?', a: n * k, plan: 'Share into equal parts (bottom number), then take some parts (top number).', hint: 'First split ' + amt + ' into ' + d + ' equal parts.', steps: ['Split ' + amt + ' into ' + d + ' equal parts: ' + amt + ' ÷ ' + d + ' = ' + k + '.' + W('The bottom number, ' + d + ', says how many equal parts. One part is ' + fr(1, d) + '.'), n > 1 ? 'Take ' + n + ' of those parts: ' + k + ' × ' + n + ' = <b>' + n * k + '</b>.' + W('The top number, ' + n + ', says how many parts you want.') : 'So ' + fr(1, d) + ' of ' + amt + ' is <b>' + k + '</b>.' + W('The top number is 1, so you want just one part.')], traps: n > 1 ? [{ v: k, msg: 'That is ' + fr(1, d) + '. Now multiply by the top number, ' + n + '.', tag: 'fracof' }] : [] };
});
add('y3-perimeter', 3, 'Measures', 'Perimeter', ['Perimeter is the total distance around the outside of a shape.', 'Add up every side.', 'For a rectangle: 2 × length + 2 × width, because opposite sides are equal.'], () => {
  const w = int(3, 15), h = int(2, 12), sq = rand() < .25, len = sq ? h : w;
  return { q: sq ? 'A square has sides of ' + h + ' cm. What is its perimeter?' : 'Find the perimeter of this rectangle.', a: 2 * (len + h), unit: 'cm', pic: sq ? null : rectPic(len, h, len + ' cm', h + ' cm'), plan: sq ? 'Add up all four sides of the square.' : 'Go all the way round the edge, adding every side.', hint: sq ? 'How many sides does a square have, and how long is each?' : 'Add all four sides. Only two are labelled.', steps: sq ? ['A square has 4 sides, all ' + h + ' cm long.' + W('All the sides of a square are the same length.'), h + ' + ' + h + ' + ' + h + ' + ' + h + ' = 4 × ' + h + ' = <b>' + 4 * h + ' cm</b>.' + W('Perimeter is the whole way round, so every side counts.')] : ['The sides are ' + len + ', ' + h + ', ' + len + ' and ' + h + ' cm.' + W('Opposite sides of a rectangle are equal, so the hidden two match.'), len + ' + ' + h + ' + ' + len + ' + ' + h + ' = <b>' + 2 * (len + h) + ' cm</b>.' + W('Perimeter is the distance all the way round the edge.')], traps: [{ v: len * h, msg: 'That is the area (the space inside). Perimeter is the distance all the way round the edge.', tag: 'areaperim' }, { v: len + h, msg: 'You added two sides. A ' + (sq ? 'square' : 'rectangle') + ' has four sides — add all of them.', tag: 'perim2' }] };
});
add('y4-tables', 4, 'Calculation', 'Times tables to 12 × 12', ['Know every fact up to 12 × 12 quickly.', '9 times: the digits add to 9 (9, 18, 27, 36…).', '11 × a single digit repeats the digit (11 × 4 = 44).', '7 × 6 is 5 lots of 6 plus 2 more lots: 30 + 12 = 42.'], tables([6, 7, 9, 11, 12]));
add('y4-round', 4, 'Number', 'Rounding to 10, 100 and 1000', ['Find the two multiples the number sits between.', 'Look at the digit to the right of the one you are rounding to.', '5 or more rounds up; 4 or less rounds down. 5 or more means halfway or past it.'], () => {
  const to = pick([10, 100, 1000]); let n; do n = to === 10 ? int(11, 989) : to === 100 ? int(101, 9899) : int(1001, 98999); while (n % to === 0);
  const lo = Math.floor(n / to) * to, hi = lo + to, a = Math.round(n / to) * to, dig = Math.floor(n / (to / 10)) % 10;
  const dname = to === 10 ? 'ones' : to === 100 ? 'tens' : 'hundreds', cname = to === 10 ? 'tens' : to === 100 ? 'hundreds' : 'thousands';
  return { q: 'Round ' + F(n) + ' to the nearest ' + F(to) + '.', a, plan: 'Find the two nearest multiples of ' + F(to) + ', then see which is closer.', hint: 'Which two multiples of ' + F(to) + ' is it between?', steps: [F(n) + ' is between ' + F(lo) + ' and ' + F(hi) + '.' + W('These are the multiples of ' + F(to) + ' just below and just above it.'), 'Look at the ' + dname + ' digit: it is ' + dig + '.' + W('It is just right of the ' + cname + ' column, so it decides.'), dig >= 5 ? dig + ' is 5 or more, so round up to <b>' + F(hi) + '</b>.' + W('5 or more means halfway or closer to ' + F(hi) + '.') : dig + ' is 4 or less, so round down to <b>' + F(lo) + '</b>.' + W('4 or less means it is closer to ' + F(lo) + '.')], traps: [{ v: a === lo ? hi : lo, msg: 'Check the deciding digit: 5 or more rounds up, 4 or less rounds down.', tag: 'round' }] };
});
add('y4-decimals', 4, 'Fractions', 'Tenths and hundredths', ['Tenths are the first column after the decimal point: ' + fr(3, 10) + ' = 0.3.', 'Hundredths are the second column: ' + fr(7, 100) + ' = 0.07.', 'Dividing by 10 moves digits one place right; by 100, two places.', '10 hundredths make 1 tenth, just like 10 ones make 1 ten.'], () => {
  const v = int(0, 3);
  if (v === 0) { const n = int(1, 9); return { q: 'Write ' + fr(n, 10) + ' as a decimal.', a: n / 10, plan: 'Tenths go in the first place after the decimal point.', hint: 'Tenths go in the first column after the point.', steps: [fr(n, 10) + ' means ' + n + ' tenths.' + W('The bottom number 10 means the whole is cut into 10 parts.'), 'Write ' + n + ' in the tenths column: <b>' + F(n / 10) + '</b>.' + W('There are no whole ones, so write 0 before the point.')] }; }
  if (v === 1) {
    const n = rand() < .4 ? int(1, 9) : int(11, 99), t = Math.floor(n / 10), o = n % 10;
    return { q: 'Write ' + fr(n, 100) + ' as a decimal.', a: n / 100, plan: 'Hundredths go in the second place after the decimal point.', hint: 'Hundredths go in the second column after the point.', steps: n < 10 ? [fr(n, 100) + ' means ' + n + ' hundredths and no tenths.' + W('It is less than 10 hundredths, so not even 1 tenth.'), 'Write 0 in the tenths column and ' + n + ' in the hundredths: <b>' + F(n / 100) + '</b>.' + W('The 0 holds the place, so the ' + n + ' lands in the hundredths.')] : [fr(n, 100) + ' = ' + n + ' hundredths = ' + t + ' tenths and ' + o + ' hundredths.' + W('10 hundredths make 1 tenth, like 10 ones make 1 ten.'), 'Write ' + t + ' in the tenths and ' + o + ' in the hundredths: <b>' + F(n / 100) + '</b>.' + W(o ? 'Tenths go first after the point, then hundredths.' : 'A 0 at the very end after the point can be left off.')], traps: n < 10 ? [{ v: n / 10, msg: n + ' hundredths is 0.0' + n + ' — the ' + n + ' goes in the hundredths column, not the tenths.', tag: 'decpv' }] : [] };
  }
  const n = int(1, 99), d = v === 2 ? 10 : 100, t = Math.floor(n / 10), o = n % 10;
  const moves = d === 10 ? (t ? y16U(t, 'tens') + ' → ' + y16U(t, 'ones') + ', and ' : '') + y16U(o, 'ones') + ' → ' + y16U(o, 'tenths') + '.' : (t ? y16U(t, 'tens') + ' → ' + y16U(t, 'tenths') + ', and ' : '') + y16U(o, 'ones') + ' → ' + y16U(o, 'hundredths') + '.';
  return { q: n + ' ÷ ' + d + ' = ?', a: n / d, plan: 'Dividing by ' + d + ' makes it smaller, so the digits move right.', hint: 'Move each digit ' + (d === 10 ? 'one place' : 'two places') + ' to the right.', steps: ['Dividing by ' + d + ' moves each digit ' + (d === 10 ? 'one place' : 'two places') + ' to the right.' + W('Each column is worth 10 times less than the one on its left.'), moves + W(d === 100 && !t ? 'Put a 0 in the tenths column to hold the place.' : 'Every digit moves the same number of places.'), 'So ' + n + ' ÷ ' + d + ' = <b>' + F(n / d) + '</b>.' + W(Number.isInteger(n / d) ? '0 tenths can be left off the end.' : n / d >= 1 ? 'Whole ones go before the point, tenths after it.' : (o ? 'Write 0 before the point when there are no whole ones.' : 'No whole ones, so 0 before the point. A 0 at the end can go.'))] };
});
add('y4-shortmult', 4, 'Calculation', 'Multiplying by a one-digit number', ['Partition the bigger number into hundreds, tens and ones.', 'Multiply each part, then add. The parts together make the whole number.', 'Or use short multiplication, carrying as you go.'], () => {
  const a = rand() < .5 ? int(13, 99) : int(102, 499), b = int(3, 9), parts = [Math.floor(a / 100) * 100, Math.floor(a / 10) % 10 * 10, a % 10].filter(x => x);
  const why = p => p >= 100 ? p / 100 + ' × ' + b + ' = ' + p / 100 * b + ', and hundreds make it 100 times bigger.' : p >= 10 ? p / 10 + ' × ' + b + ' = ' + p / 10 * b + ', and tens make it 10 times bigger.' : 'A times-table fact.';
  if (parts.length === 1) { const pv = a >= 100 ? 100 : 10, dg = a / pv, nm = pv === 100 ? 'hundreds' : 'tens'; return { q: 'Work out ' + a + ' × ' + b, a: a * b, plan: 'Use a times-table fact, then make it ' + pv + ' times bigger.', hint: a + ' is ' + dg + ' ' + nm + '. What is ' + dg + ' × ' + b + '?', steps: [dg + ' × ' + b + ' = ' + dg * b + '.' + W(a + ' is ' + dg + ' ' + nm + ', so start with ' + dg + ' × ' + b + '.'), dg * b + ' × ' + pv + ' = <b>' + F(a * b) + '</b>.' + W('They are ' + nm + ', so the answer is ' + pv + ' times bigger.')] }; }
  return { q: 'Work out ' + a + ' × ' + b, a: a * b, plan: 'Split ' + a + ' into parts, multiply each part by ' + b + ', then add.', hint: 'Split ' + a + ' into ' + parts.join(' + ') + '.', steps: [a + ' = ' + parts.join(' + ') + '.' + W('Splitting into hundreds, tens and ones makes each multiplication easy.')].concat(parts.map(p => p + ' × ' + b + ' = ' + F(p * b) + '.' + W(why(p))), ['Add: ' + parts.map(p => F(p * b)).join(' + ') + ' = <b>' + F(a * b) + '</b>.' + W('Every part of ' + a + ' has been multiplied, so add them back together.')]) };
});
add('y4-negative', 4, 'Number', 'Negative numbers', ['Numbers below zero are negative: −1, −2, −3…', 'On a number line, −5 is further left (colder) than −2.', 'Count through zero carefully: stop at zero, then keep going.'], () => {
  const st = int(-6, 8), ch = int(3, 12), up = rand() < .4, a = up ? st + ch : st - ch, crosses = (st < 0) !== (a < 0) && a !== 0 && st !== 0;
  const dir = up ? 'up' : 'down', s0 = Math.abs(st), rest = ch - s0;
  return { q: 'The temperature is ' + F(st) + '°C. It ' + (up ? 'rises' : 'falls') + ' by ' + ch + '°C. What is the temperature now?', a, unit: '°C', plan: crosses ? 'Count ' + dir + ' to zero first, then count on the rest.' : 'Count ' + dir + ' ' + ch + ' on a number line or thermometer.', hint: 'Picture a number line (or a thermometer). Count through zero.', steps: crosses ? [(up ? 'Rises means warmer, so count up.' : 'Falls means colder, so count down.') + ' From ' + F(st) + ' to 0 is ' + s0 + '.' + W('Stopping at zero first makes the counting easier.'), ch + ' − ' + s0 + ' = ' + rest + ' still to count.' + W('The whole ' + (up ? 'rise' : 'fall') + ' is ' + ch + ', and ' + s0 + ' is used up.'), 'Count ' + dir + ' ' + rest + ' from 0: <b>' + F(a) + '°C</b>.' + W(up ? 'Above zero the numbers are positive.' : 'Below zero the numbers are negative, so it has a minus sign.')] : [(up ? 'Rises means warmer, so count up ' : 'Falls means colder, so count down ') + ch + ' from ' + F(st) + '.' + W(up ? 'Warmer is higher up the thermometer.' : 'Colder is lower down the thermometer.'), F(st) + (up ? ' + ' : ' − ') + ch + ' = <b>' + F(a) + '°C</b>.' + W(a < 0 ? (up ? 'Still below zero, but closer to it.' : 'Below zero, going down makes it more negative.') : a === 0 ? 'You land exactly on zero.' : 'It is above zero, so the number is positive.')], traps: a ? [{ v: -a, msg: 'Check which side of zero you end up on.', tag: 'negsign' }] : [] };
});
add('y4-area', 4, 'Measures', 'Area of rectangles and compound shapes', ['Area is the space inside a shape, measured in squares (cm²).', 'Rectangle: area = length × width, because that counts the rows of squares.', 'Compound shapes: split into rectangles, or take a missing piece away.'], () => {
  if (rand() < .45) { const w = int(3, 12), h = int(2, 9); return { q: 'Find the area of this rectangle.', a: w * h, unit: 'cm²', pic: rectPic(w, h, w + ' cm', h + ' cm'), plan: 'Multiply the length by the width.', hint: 'Area = length × width.', steps: ['Imagine it filled with 1 cm squares: ' + h + ' rows of ' + w + '.' + W('Area means how many squares fit inside.'), w + ' × ' + h + ' = <b>' + w * h + ' cm²</b>.' + W('Multiplying is a quick way to count all the squares.')], traps: [{ v: 2 * (w + h), msg: 'That is the perimeter. Area = length × width.', tag: 'areaperim' }] }; }
  const BW = int(7, 12), BH = int(6, 10), w = int(2, BW - 3), h = int(2, BH - 3), A = BW * BH - w * h;
  return { q: 'Find the area of this shape. All corners are right angles.', a: A, unit: 'cm²', pic: lPic(BW, BH, w, h), plan: 'Find the area of the full rectangle, then take away the missing corner.', hint: 'Work out the big rectangle, then take away the missing corner.', steps: ['Full rectangle: ' + BW + ' × ' + BH + ' = ' + BW * BH + ' cm².' + W('The bottom and left side are the full width and height.'), 'Missing corner: ' + BW + ' − ' + (BW - w) + ' = ' + w + ' cm wide, ' + BH + ' − ' + (BH - h) + ' = ' + h + ' cm tall.' + W('Take the short top and right sides from the long bottom and left.'), 'Missing corner area: ' + w + ' × ' + h + ' = ' + w * h + ' cm².' + W('The missing corner is a rectangle too.'), BW * BH + ' − ' + w * h + ' = <b>' + A + ' cm²</b>.' + W('The shape is the full rectangle with that corner cut out.')], traps: [{ v: BW * BH, msg: 'That is the whole rectangle. Take away the missing corner.', tag: 'areaperim' }] };
});
add('y5-factors', 5, 'Number', 'Factors, multiples and primes', ['Factors divide exactly into a number: factors of 12 are 1, 2, 3, 4, 6, 12.', 'Multiples are in its times table: 7, 14, 21…', 'A prime number has exactly two factors: 1 and itself. 1 is not prime.', 'Factors come in pairs that multiply to the number: 3 × 4 = 12.'], () => {
  const v = int(0, 2);
  if (v === 0) { const p = pick(PRIMES), w = shuffle(ODDCOMP.filter(x => Math.abs(x - p) < 40)).slice(0, 3); const r = mc('Which of these is a prime number?', p, w, { plan: 'Find a small factor of each wrong number; the prime has none.', hint: 'Try dividing each number by 3, 5 and 7. A prime won’t divide by any of them.', steps: w.map((c, i) => { const f = factorsOf(c).find(x => x > 1); return c + ' = ' + f + ' × ' + c / f + ', so it is not prime.' + (i === 0 ? W('A prime has only two factors: 1 and itself.') : ''); }).concat(['<b>' + p + '</b> does not divide by 2, 3, 5 or 7, so its only factors are 1 and ' + p + '.' + W('Up to 100, if 2, 3, 5 and 7 don’t divide it, it is prime.')]) }); return r; }
  if (v === 1) { const n = pick([12, 16, 18, 20, 24, 28, 30, 36, 40, 45, 48, 60]), f = factorsOf(n), pairs = f.filter(x => x * x <= n).map(x => x + ' × ' + n / x), rt = Math.sqrt(n); return { q: 'How many factors does ' + n + ' have?', a: f.length, plan: 'List the factor pairs, then count every factor once.', hint: 'List factor pairs: 1 × ' + n + ', 2 × …', steps: ['Factor pairs: ' + pairs.join(', ') + '.' + W('Each pair multiplies to ' + n + '. Stop when the pairs start to repeat.'), 'Factors: ' + f.join(', ') + '.' + W(Number.isInteger(rt) ? 'Each pair gives two factors, but ' + rt + ' × ' + rt + ' only counts once.' : 'Each pair gives two different factors.'), 'Count them: <b>' + f.length + '</b> factors.'] }; }
  const m = int(3, 12), k = int(4, 12), ord = k === 1 ? 'st' : k === 2 ? 'nd' : k === 3 ? 'rd' : 'th';
  return { q: 'What is the ' + k + ord + ' multiple of ' + m + '?', a: m * k, plan: 'Multiples are the times table, so use ' + k + ' × ' + m + '.', hint: 'Count up in ' + m + 's.', steps: ['The multiples of ' + m + ' are ' + m + ', ' + 2 * m + ', ' + 3 * m + ', …' + W('The 1st multiple is 1 × ' + m + ', the 2nd is 2 × ' + m + ', and so on.'), 'So the ' + k + ord + ' multiple is ' + k + ' × ' + m + ' = <b>' + m * k + '</b>.'] };
});
add('y5-sqcube', 5, 'Number', 'Square and cube numbers', ['A square number is a number times itself: 6² = 6 × 6 = 36.', 'It is called square because 6 rows of 6 dots make a square.', 'A cube number: 4³ = 4 × 4 × 4 = 64.', 'The square root undoes squaring: √49 = 7.'], () => {
  const v = int(0, 2);
  if (v === 0) { const n = int(2, 15); return { q: 'What is ' + sup(n, 2) + '?', a: n * n, plan: 'Square means multiply the number by itself.', hint: 'Multiply ' + n + ' by itself.', steps: [sup(n, 2) + ' means ' + n + ' × ' + n + '.' + W('The small 2 means two ' + n + 's multiplied together, not × 2.'), n + ' × ' + n + ' = <b>' + n * n + '</b>.'], traps: [{ v: 2 * n, msg: 'Squaring means multiplying a number by itself, not by 2.', tag: 'sq2' }] }; }
  if (v === 1) { const n = pick([2, 3, 4, 5, 6, 10]); return { q: 'What is ' + sup(n, 3) + '?', a: n ** 3, plan: 'Cube means multiply three ' + n + 's together.', hint: 'Start with ' + n + ' × ' + n + ', then multiply by ' + n + ' again.', steps: [sup(n, 3) + ' means ' + n + ' × ' + n + ' × ' + n + '.' + W('The small 3 means three ' + n + 's multiplied together, not × 3.'), n + ' × ' + n + ' = ' + F(n * n) + '.' + W('Do the first two ' + n + 's.'), F(n * n) + ' × ' + n + ' = <b>' + F(n ** 3) + '</b>.' + W('Now multiply by the third ' + n + '.')], traps: [{ v: 3 * n, msg: 'Cubing means ' + n + ' × ' + n + ' × ' + n + ', not × 3.', tag: 'cube3' }] }; }
  const n = int(2, 13); return { q: 'What is √' + n * n + '?', a: n, plan: 'Find the number that, times itself, makes ' + n * n + '.', hint: 'Which number times itself makes ' + n * n + '?', steps: ['√' + n * n + ' asks: what number × itself = ' + n * n + '?' + W('Square root undoes squaring.'), 'Try ' + (n - 1) + ': ' + (n - 1) + ' × ' + (n - 1) + ' = ' + (n - 1) * (n - 1) + '. Too small.' + W('Trying numbers close by helps you home in.'), n + ' × ' + n + ' = ' + n * n + ' ✓, so √' + n * n + ' = <b>' + n + '</b>.'] };
});
add('y5-x10', 5, 'Calculation', 'Multiplying and dividing by 10, 100, 1000', ['× 10 moves every digit one place left; × 100 two places; × 1000 three.', '÷ moves digits to the right.', 'Use 0 as a place holder: 3.4 × 100 = 340.', 'Each column is worth 10 times the column to its right.'], () => {
  const d = pick([10, 100, 1000]), x = rand() < .5 ? int(1, 999) / 100 : int(2, 999), mul = rand() < .5, a = mul ? x * d : x / d, pl = d === 10 ? 'one place' : d === 100 ? 'two places' : 'three places';
  const sh = d === 10 ? 1 : d === 100 ? 2 : 3, [dg, e] = y16Lead(x), e2 = mul ? e + sh : e - sh, ra = r9(a);
  return { q: F(x) + (mul ? ' × ' : ' ÷ ') + F(d) + ' = ?', a: r9(a), plan: mul ? 'Make it ' + F(d) + ' times bigger by moving the digits left.' : 'Make it ' + F(d) + ' times smaller by moving the digits right.', hint: 'Move the digits ' + pl + ' ' + (mul ? 'left' : 'right') + '.', steps: [(mul ? 'Multiplying' : 'Dividing') + ' by ' + F(d) + ' moves each digit ' + pl + ' to the ' + (mul ? 'left' : 'right') + '.' + W(d === 10 ? 'Each column is worth 10 times the one on its right.' : F(d) + ' = ' + (d === 100 ? '10 × 10, so move one place, twice.' : '10 × 10 × 10, so move one place, three times.')), 'The ' + dg + ' moves from the ' + y16PL[e + 5] + ' to the ' + y16PL[e2 + 5] + '.' + W('Every other digit moves the same way.'), F(x) + (mul ? ' × ' : ' ÷ ') + F(d) + ' = <b>' + F(a) + '</b>.' + W(mul && Number.isInteger(ra) && ra % 10 === 0 ? 'Fill the empty columns with 0s to hold the places.' : !mul && ra < 0.1 ? 'Fill empty columns after the point with 0s.' : mul ? 'Multiplying by ' + F(d) + ' should make it bigger, and it did.' : 'Dividing by ' + F(d) + ' should make it smaller, and it did.')], traps: [{ v: r9(mul ? x / d : x * d), msg: 'You moved the digits the wrong way. ' + (mul ? 'Multiplying makes it bigger.' : 'Dividing makes it smaller.'), tag: 'pv' }] };
});
add('y5-longmult', 5, 'Calculation', 'Long multiplication', ['Split the second number into tens and ones.', 'Multiply by each part, then add.', '34 × 27 = 34 × 20 + 34 × 7, because 27 = 20 + 7.'], () => {
  const a = rand() < .5 ? int(23, 99) : int(112, 489), b = int(12, 49), t = Math.floor(b / 10) * 10, o = b % 10;
  if (!o) return { q: 'Work out ' + a + ' × ' + b, a: a * b, plan: b + ' is ' + t / 10 + ' × 10, so multiply by ' + t / 10 + ', then by 10.', hint: b + ' = ' + t / 10 + ' × 10.', steps: [a + ' × ' + t / 10 + ' = ' + F(a * t / 10) + '.' + W(b + ' = ' + t / 10 + ' × 10, so do the × ' + t / 10 + ' first.'), F(a * t / 10) + ' × 10 = <b>' + F(a * b) + '</b>.' + W('× 10 moves every digit one place left.')] };
  return { q: 'Work out ' + a + ' × ' + b, a: a * b, plan: 'Split ' + b + ' into tens and ones, multiply by each, then add.', hint: 'Split ' + b + ' into ' + t + ' + ' + o + '.', steps: ['Split ' + b + ' into ' + t + ' + ' + o + '.' + W('Multiplying by tens and ones separately is easier.'), a + ' × ' + t + ' = ' + F(a * t) + '.' + W(a + ' × ' + t / 10 + ' = ' + F(a * t / 10) + ', then × 10 because it is ' + t + '.'), a + ' × ' + o + ' = ' + F(a * o) + '.' + W('This is the ' + o + ' ones part of ' + b + '.'), F(a * t) + ' + ' + F(a * o) + ' = <b>' + F(a * b) + '</b>.' + W(b + ' lots = ' + t + ' lots + ' + o + ' lots, so add both answers.')] };
});
add('y5-shortdiv', 5, 'Calculation', 'Short division', ['Divide digit by digit from the left (the “bus stop” method).', 'Carry any remainder into the next digit. A carried 1 is worth 10 in the next column.', 'Check by multiplying back.'], () => {
  const d = int(3, 9), q = int(105, Math.floor(9999 / d)); return { q: 'Work out ' + F(d * q) + ' ÷ ' + d + '<br><small>It divides exactly, so the answer is a whole number (no decimals).</small>', a: q, bus: [d * q, d], plan: 'Divide one digit at a time from the left, carrying any remainder.', hint: 'Bus stop: how many ' + d + 's go into the first digit (or first two)?', steps: y16Bus(d * q, d) };
});
add('y5-fracadd', 5, 'Fractions', 'Adding and subtracting fractions', ['If the denominators match, add or subtract the numerators only.', 'If one denominator is a multiple of the other, convert first: ' + fr(1, 4) + ' = ' + fr(2, 8) + '.', 'Never add the denominators: the size of the pieces does not change.'], () => {
  const d = pick([4, 5, 6, 8, 10, 12]), same = rand() < .5, d2 = same ? d : d / pick([2].concat(d % 3 ? [] : [3])), k = d / d2;
  let n1v = int(1, d - 1), n2v = int(1, d2 - 1); const plus = rand() < .6 || n1v <= n2v * k;
  const tot = plus ? n1v + n2v * k : n1v - n2v * k; if (tot === 0) n1v++;
  const top = plus ? n1v + n2v * k : n1v - n2v * k, op = plus ? 'add' : 'subtract';
  return { type: 'frac', q: fr(n1v, d) + (plus ? ' + ' : ' − ') + fr(n2v, d2) + ' = ?', a: [top, d], show: sfr(top, d) + (top > d ? ' = ' + mixed(top, d) : ''), fmt: 'fraction like 3/4 (or 1 1/2)', plan: same ? 'The bottom numbers match, so just ' + op + ' the top numbers.' : 'Make the bottom numbers the same, then ' + op + ' the tops.', hint: same ? 'The denominators match, so just ' + op + ' the numerators.' : 'Change ' + fr(n2v, d2) + ' into ' + y16Den[d] + ' first.', steps: (same ? [] : [fr(n2v, d2) + ' = ' + fr(n2v * k, d) + '.' + W('Multiply top and bottom by ' + k + '. Now both are ' + y16Den[d] + '.')]).concat([fr(n1v, d) + (plus ? ' + ' : ' − ') + fr(n2v * k, d) + ' = ' + fr(top, d) + '.' + W('The pieces are the same size, so ' + op + ' the tops. The bottom stays ' + d + '.'), 'Answer: <b>' + sfr(top, d) + '</b>' + (top > d ? ' = ' + mixed(top, d) : '') + '.' + W(y16Simp(top, d))]), traps: [{ v: (plus ? n1v + n2v : n1v - n2v) / (d + d2), msg: 'Do not add the denominators! Make the bottom numbers the same, then only add or subtract the top numbers.', tag: 'fracadd' }] };
});
add('y5-percent', 5, 'Fractions', 'Percentages, decimals and fractions', ['Per cent means "out of 100": 35% = ' + fr(35, 100) + ' = 0.35.', 'Decimal to percentage: × 100. Percentage to decimal: ÷ 100.', 'Learn: ' + fr(1, 2) + ' = 50%, ' + fr(1, 4) + ' = 25%, ' + fr(1, 5) + ' = 20%, ' + fr(1, 10) + ' = 10%.'], () => {
  const v = int(0, 3);
  if (v === 0) { const n = rand() < .4 ? int(1, 9) * 10 : int(11, 99); return { q: 'Write ' + F(n / 100) + ' as a percentage.', a: n, unit: '%', plan: 'Multiply by 100 to change a decimal into a percentage.', hint: 'Multiply by 100.', steps: [F(n / 100) + ' is ' + n + ' hundredths, which is ' + n + ' out of 100.' + W('Per cent means “out of 100”.'), F(n / 100) + ' × 100 = ' + n + ', so it is <b>' + n + '%</b>.' + W('× 100 moves each digit two places to the left.')], traps: n % 10 === 0 ? [{ v: n / 10, msg: 'Multiply the decimal by 100: ' + F(n / 100) + ' = ' + n + '%.', tag: 'pct' }] : [] }; }
  if (v === 1) { const n = int(3, 97); return { q: 'Write ' + n + '% as a decimal.', a: n / 100, plan: 'Divide by 100 to change a percentage into a decimal.', hint: 'Divide by 100.', steps: [n + '% means ' + n + ' out of 100, so divide by 100.' + W('Per cent means “out of 100”.'), n + ' ÷ 100 = <b>' + F(n / 100) + '</b>.' + W(n < 10 ? 'Two places right puts the ' + n + ' in the hundredths, so 0.0' + n + '.' : '÷ 100 moves each digit two places to the right.')], traps: n < 10 ? [{ v: n / 10, msg: n + '% is ' + n + ' hundredths: 0.0' + n + '.', tag: 'pct' }] : [] }; }
  if (v === 2) { const n = int(3, 97); return { q: 'Write ' + fr(n, 100) + ' as a percentage.', a: n, unit: '%', plan: 'A fraction out of 100 is already a percentage.', hint: 'Per cent means out of 100.', steps: [fr(n, 100) + ' means ' + n + ' out of 100.' + W('The bottom number is already 100.'), n + ' out of 100 = <b>' + n + '%</b>.' + W('Per cent means “out of 100”.')] }; }
  const [n, d, p] = pick([[1, 2, 50], [1, 4, 25], [3, 4, 75], [1, 5, 20], [2, 5, 40], [3, 5, 60], [4, 5, 80], [1, 10, 10], [3, 10, 30], [7, 10, 70], [1, 20, 5], [9, 20, 45], [1, 25, 4], [7, 25, 28], [17, 50, 34]]), k = 100 / d;
  return { q: 'Write ' + fr(n, d) + ' as a percentage.', a: p, unit: '%', plan: 'Change the fraction so the bottom number is 100.', hint: 'What do you multiply ' + d + ' by to make 100?', steps: ['Make the bottom 100: ' + d + ' × ' + k + ' = 100.' + W('Per cent means “out of 100”.'), 'Do the same to the top: ' + n + ' × ' + k + ' = ' + p + ', so ' + fr(n, d) + ' = ' + fr(p, 100) + '.' + W('Doing the same to top and bottom keeps the fraction equal.'), p + ' out of 100 = <b>' + p + '%</b>.'] };
});
add('y5-angles', 5, 'Geometry', 'Angle facts', ['Acute: less than 90°. Right: 90°. Obtuse: between 90° and 180°. Reflex: more than 180°.', 'Angles on a straight line add up to 180°, because a straight line is a half turn.', 'Angles around a point add up to 360°, a full turn.'], () => {
  const v = int(0, 2);
  if (v === 0) { const a = int(25, 155); return { q: 'Find the angle marked <i>x</i>.', a: 180 - a, unit: '°', pic: linePic(a, a + '°', 'x'), plan: 'Angles on a straight line add to 180°, so take away from 180.', hint: 'Angles on a straight line add up to 180°.', steps: ['<i>x</i> and ' + a + '° sit together on a straight line, so they add up to 180°.' + W('A straight line is half a full turn: 180°.'), '<i>x</i> = 180 − ' + a + ' = <b>' + (180 - a) + '°</b>.' + W('Take the angle you know away from 180°.'), 'Check: ' + a + ' + ' + (180 - a) + ' = 180 ✓'], traps: [{ v: 360 - a, msg: 'Angles on a straight line add up to 180°, not 360°.', tag: 'angsum' }] }; }
  if (v === 1) { const a = int(60, 150), b = int(50, 140); return { q: 'Three angles meet at a point. Two of them are ' + a + '° and ' + b + '°. Find the third angle.', a: 360 - a - b, unit: '°', plan: 'Angles round a point make 360°, so take the known ones away from 360.', hint: 'Angles around a point add up to 360°.', steps: ['Angles around a point add up to 360°.' + W('Going all the way round is a full turn: 360°.'), 'Add the two you know: ' + a + ' + ' + b + ' = ' + (a + b) + '.', '360 − ' + (a + b) + ' = <b>' + (360 - a - b) + '°</b>.' + W('The third angle is whatever is left of the full turn.')], traps: 180 - a - b > 0 ? [{ v: 180 - a - b, msg: 'Angles around a point add up to 360°.', tag: 'angsum' }] : [] }; }
  const ang = pick([int(10, 85), 90, int(95, 175), int(185, 350)]), name = ang < 90 ? 'Acute' : ang === 90 ? 'Right angle' : ang < 180 ? 'Obtuse' : 'Reflex';
  const last = ang < 90 ? ang + '° is less than 90°, so it is <b>acute</b>.' + W('It is smaller than a square corner.') : ang === 90 ? 'Exactly 90° is a <b>right angle</b>.' + W('It is a square corner, like the corner of a page.') : ang < 180 ? ang + '° is between 90° and 180°, so it is <b>obtuse</b>.' + W('Wider than a square corner, but not yet a straight line.') : ang + '° is more than 180°, so it is <b>reflex</b>.' + W('It is more than a straight line, so it bends back round.');
  const r = mc('What type of angle is ' + ang + '°?', name, ['Acute', 'Right angle', 'Obtuse', 'Reflex'], { plan: 'Compare the angle with 90° and 180°.', hint: 'Compare it with 90° and 180°.', steps: ['Acute &lt; 90° · Right = 90° · Obtuse 90°–180° · Reflex &gt; 180°.' + W('90° is a square corner; 180° is a straight line.'), last] }); r.mis = 'angtype'; return r;
});
add('y6-bodmas', 6, 'Calculation', 'Order of operations (BIDMAS)', ['Brackets first, then Indices (powers).', 'Then Division and Multiplication (left to right).', 'Then Addition and Subtraction (left to right).', 'Everyone uses the same order, so everyone gets the same answer.'], () => {
  const a = int(2, 12), b = int(2, 9), c = int(2, 9), v = int(0, 3);
  if (v === 0) return { q: a + ' + ' + b + ' × ' + c + ' = ?', a: a + b * c, plan: 'Do the × before the +.', hint: 'Multiply before you add.', steps: ['Multiply first: ' + b + ' × ' + c + ' = ' + b * c + '.' + W('In BIDMAS, M comes before A, even though × is written second.'), 'Then add: ' + a + ' + ' + b * c + ' = <b>' + (a + b * c) + '</b>.'], traps: [{ v: (a + b) * c, msg: 'You worked left to right. Multiplication comes before addition (BIDMAS).', tag: 'bodmas' }] };
  if (v === 1) return { q: '(' + a + ' + ' + b + ') × ' + c + ' = ?', a: (a + b) * c, plan: 'Work out the bracket first, then multiply.', hint: 'Brackets first.', steps: ['Brackets: ' + a + ' + ' + b + ' = ' + (a + b) + '.' + W('Brackets mean “do me first”, before anything else.'), (a + b) + ' × ' + c + ' = <b>' + (a + b) * c + '</b>.' + W('The bracket is now one number, so multiply it by ' + c + '.')], traps: [{ v: a + b * c, msg: 'Brackets must be worked out first.', tag: 'bodmas' }] };
  if (v === 2) { const big = b * c + int(5, 40); return { q: big + ' − ' + b + ' × ' + c + ' = ?', a: big - b * c, plan: 'Do the × before the −.', hint: 'Multiply before you subtract.', steps: ['Multiply first: ' + b + ' × ' + c + ' = ' + b * c + '.' + W('In BIDMAS, multiplying comes before subtracting.'), 'Then subtract: ' + big + ' − ' + b * c + ' = <b>' + (big - b * c) + '</b>.'], traps: [{ v: (big - b) * c, msg: 'Multiplication comes before subtraction.', tag: 'bodmas' }] }; }
  return { q: a + ' + ' + b * c + ' ÷ ' + c + ' − ' + sup(2, 2) + ' = ?', a: a + b - 4, plan: 'Powers first, then ÷, then + and − from left to right.', hint: 'Indices, then division, then add/subtract left to right.', steps: ['Index first: ' + sup(2, 2) + ' = 2 × 2 = 4.' + W('I (indices, or powers) comes before D, M, A and S.'), 'Divide next: ' + b * c + ' ÷ ' + c + ' = ' + b + '.' + W('Division comes before adding and subtracting.'), 'Now it is ' + a + ' + ' + b + ' − 4. Left to right: ' + a + ' + ' + b + ' = ' + (a + b) + ', then ' + (a + b) + ' − 4 = <b>' + (a + b - 4) + '</b>.' + W('+ and − are equal, so work from left to right.')], traps: [{ v: (a + b * c) / c - 4, msg: 'Division comes before addition.', tag: 'bodmas' }] };
});
add('y6-longdiv', 6, 'Calculation', 'Long division', ['Divide, multiply, subtract, bring down — repeat.', 'Write out a few multiples of the divisor first to help.', 'Check: quotient × divisor should give the original number, because × undoes ÷.'], () => {
  const d = int(12, 35), q = int(21, Math.floor(9999 / d)), n = d * q;
  return { q: 'Work out ' + F(n) + ' ÷ ' + d + '<br><small>It divides exactly, so the answer is a whole number (no decimals).</small>', a: q, bus: [n, d], plan: 'Divide from the left, using multiples of ' + d + ' to see how many fit.', hint: 'List multiples of ' + d + ': ' + [1, 2, 3, 4, 5].map(i => i * d).join(', ') + '…', steps: y16Bus(n, d) };
});
add('y6-fracops', 6, 'Fractions', 'Fractions: add, multiply, divide', ['Adding: find a common denominator first, so the pieces are the same size.', 'Multiplying: multiply tops, multiply bottoms, then simplify.', 'Dividing by a whole number: multiply the denominator by it.'], () => {
  const v = int(0, 2);
  if (v === 0) { let d1, d2; do { d1 = int(2, 9); d2 = int(2, 9); } while (d1 === d2 || lcm(d1, d2) > 40); let a1, a2; do { a1 = int(1, d1 - 1); a2 = int(1, d2 - 1); } while (gcd(a1, d1) > 1 || gcd(a2, d2) > 1); const L2 = lcm(d1, d2), t1 = a1 * L2 / d1, t2 = a2 * L2 / d2, top = t1 + t2; return { type: 'frac', simplest: true, q: fr(a1, d1) + ' + ' + fr(a2, d2) + ' = ?<br><small>Give your answer in its simplest form.</small>', a: [top, L2], show: sfr(top, L2) + (top > L2 ? ' = ' + mixed(top, L2) : ''), fmt: 'fraction like 5/6', plan: 'Make the bottom numbers the same, add the tops, then simplify.', hint: 'Find the smallest number in both the ' + d1 + ' and ' + d2 + ' times tables.', steps: [L2 + ' is the smallest number in both the ' + d1 + ' and ' + d2 + ' times tables.' + W('You can only add fractions when the pieces are the same size.'), fr(a1, d1) + ' = ' + fr(t1, L2) + ' and ' + fr(a2, d2) + ' = ' + fr(t2, L2) + '.' + W('Top and bottom × ' + L2 / d1 + ' for the first, × ' + L2 / d2 + ' for the second.'), 'Add the tops: ' + t1 + ' + ' + t2 + ' = ' + top + ', so ' + fr(top, L2) + '.' + W('The bottom stays ' + L2 + ' because the piece size does not change.'), 'Simplest form: <b>' + sfr(top, L2) + '</b>' + (top > L2 ? ' = ' + mixed(top, L2) : '') + '.' + W(y16Simp(top, L2))], traps: [{ v: (a1 + a2) / (d1 + d2), msg: 'Do not add the denominators. Find a common denominator first.', tag: 'fracadd' }] }; }
  if (v === 1) { let a, b, c, d; do { a = int(1, 5); b = int(a + 1, 9); c = int(1, 5); d = int(c + 1, 9); } while (gcd(a, b) > 1 || gcd(c, d) > 1); return { type: 'frac', simplest: true, q: fr(a, b) + ' × ' + fr(c, d) + ' = ?<br><small>Give your answer in its simplest form.</small>', a: [a * c, b * d], show: sfr(a * c, b * d), fmt: 'fraction like 2/9', plan: 'Multiply the tops, multiply the bottoms, then simplify.', hint: 'Multiply the tops, multiply the bottoms.', steps: ['Tops: ' + a + ' × ' + c + ' = ' + a * c + '. Bottoms: ' + b + ' × ' + d + ' = ' + b * d + '.' + W('× means “of”: ' + fr(a, b) + ' of ' + fr(c, d) + ' is a smaller piece.'), 'So the answer is ' + fr(a * c, b * d) + '.', 'Simplest form: <b>' + sfr(a * c, b * d) + '</b>.' + W(y16Simp(a * c, b * d))] }; }
  let a, b; do { a = int(1, 5); b = int(a + 1, 9); } while (gcd(a, b) > 1); const k = int(2, 5); return { type: 'frac', simplest: true, q: fr(a, b) + ' ÷ ' + k + ' = ?<br><small>Give your answer in its simplest form.</small>', a: [a, b * k], show: sfr(a, b * k), fmt: 'fraction like 1/12', plan: 'Turn ÷ ' + k + ' into × ' + fr(1, k) + ', then multiply.', hint: 'Dividing by ' + k + ' is the same as multiplying by ' + fr(1, k) + '.', steps: ['Dividing by ' + k + ' is the same as multiplying by ' + fr(1, k) + '.' + W('Sharing into ' + k + ' equal parts gives ' + fr(1, k) + ' of it each.'), fr(a, b) + ' × ' + fr(1, k) + ' = ' + fr(a, b * k) + '.' + W('The top stays ' + a + '; the bottom is ' + b + ' × ' + k + ' = ' + b * k + '.'), 'Simplest form: <b>' + sfr(a, b * k) + '</b>.' + W(y16Simp(a, b * k))] };
});
add('y6-pctof', 6, 'Fractions', 'Percentages of amounts', ['10% = divide by 10. 1% = divide by 100.', '50% = half, 25% = quarter.', 'Build others: 35% = 10% + 10% + 10% + 5%.', 'Per cent means out of 100, so 10% is 10 out of 100, or ' + fr(1, 10) + '.'], () => {
  const p = pick([10, 20, 25, 30, 40, 50, 75, 5, 15, 35, 60, 1, 45]), amt = int(2, 30) * 20, a = p * amt / 100;
  const ten = amt / 10, tens = Math.floor(p / 10), five = p % 10 === 5;
  let steps, plan, hint;
  if (p === 50) { plan = '50% is a half, so halve the amount.'; hint = 'What fraction is 50%?'; steps = ['50% = ' + fr(1, 2) + '.' + W('50 out of 100 is half.'), 'Halve it: ' + amt + ' ÷ 2 = <b>' + F(a) + '</b>.']; }
  else if (p === 25) { plan = '25% is a quarter, so divide by 4.'; hint = 'What fraction is 25%?'; steps = ['25% = ' + fr(1, 4) + '.' + W('Four 25s make 100, so 25% is a quarter.'), 'Divide by 4: ' + amt + ' ÷ 4 = <b>' + F(a) + '</b>.' + W('A quarter means 4 equal parts.')]; }
  else if (p === 75) { plan = 'Find 25% (a quarter), then take 3 of them.'; hint = 'What fraction is 25%?'; steps = ['25% = ' + fr(1, 4) + ': ' + amt + ' ÷ 4 = ' + F(amt / 4) + '.' + W('Four 25s make 100, so 25% is a quarter.'), '75% = 3 × 25%: 3 × ' + F(amt / 4) + ' = <b>' + F(a) + '</b>.' + W('75 = 25 + 25 + 25.')]; }
  else if (p === 1) { plan = 'Find 1% by dividing by 100.'; hint = '1% means 1 out of every 100.'; steps = ['1% means 1 out of 100, so divide by 100.' + W('Per cent means “out of 100”.'), amt + ' ÷ 100 = <b>' + F(a) + '</b>.' + W('÷ 100 moves each digit two places right.')]; }
  else {
    plan = p === 10 ? '10% is ' + fr(1, 10) + ', so divide by 10.' : p === 5 ? 'Find 10% first, then halve it.' : 'Find 10% first, then build ' + p + '% from it.'; hint = p === 10 ? 'What fraction of the amount is 10%?' : 'Start by finding 10%.';
    steps = ['10% of ' + amt + ' = ' + amt + ' ÷ 10 = ' + (p === 10 ? '<b>' + F(ten) + '</b>' : F(ten)) + '.' + W('10% is 10 out of 100, which is ' + fr(1, 10) + '.')];
    if (tens > 1) steps.push(tens * 10 + '% = ' + tens + ' × 10% = ' + tens + ' × ' + F(ten) + ' = ' + (five ? F(tens * ten) : '<b>' + F(a) + '</b>') + '.' + W(tens * 10 + '% is ' + tens + ' lots of 10%.'));
    if (five) {
      steps.push('5% = half of 10% = ' + F(ten) + ' ÷ 2 = ' + (p === 5 ? '<b>' + F(a) + '</b>' : F(ten / 2)) + '.' + W('5 is half of 10.'));
      if (p > 5) steps.push(p + '% = ' + (tens * 10) + '% + 5% = ' + F(tens * ten) + ' + ' + F(ten / 2) + ' = <b>' + F(a) + '</b>.' + W(p + ' = ' + tens * 10 + ' + 5.'));
    }
  }
  return { q: 'What is ' + p + '% of ' + amt + '?', a, plan, hint, steps };
});
add('y6-ratio', 6, 'Ratio', 'Ratio and scaling', ['Ratio compares amounts: 2 : 3 means for every 2 of one there are 3 of the other.', 'Scale both parts by the same number.', 'Find one unit first, then multiply. Knowing one makes any number easy.'], () => {
  if (rand() < .5) { const u = int(5, 60), s1 = pick([2, 3, 4, 5]), s2 = pick([2, 3, 4, 5, 6, 8, 10, 12].filter(x => x !== s1)), what = pick([['g of flour', 'g'], ['ml of milk', 'ml'], ['g of butter', 'g']]); return { q: 'A recipe for ' + s1 + ' people uses ' + u * s1 + ' ' + what[0] + '. How much is needed for ' + s2 + ' people?', a: u * s2, unit: what[1], plan: 'Find the amount for 1 person, then scale up.', hint: 'Work out how much for 1 person first.', steps: ['For 1 person: ' + u * s1 + ' ÷ ' + s1 + ' = ' + u + ' ' + what[1] + '.' + W('The ' + u * s1 + ' ' + what[1] + ' is shared equally by ' + s1 + ' people.'), 'For ' + s2 + ' people: ' + u + ' × ' + s2 + ' = <b>' + u * s2 + ' ' + what[1] + '</b>.' + W('Each of the ' + s2 + ' people needs ' + u + ' ' + what[1] + '.')] }; }
  const a = int(1, 5), b = int(2, 9), k = int(2, 8); return { q: 'In a bag, for every ' + a + ' red bead' + (a > 1 ? 's' : '') + ' there are ' + b + ' blue beads. There are ' + a * k + ' red beads. How many blue beads are there?', a: b * k, plan: 'Find how many groups there are, then multiply.', hint: 'How many groups of ' + a + ' red are there?', steps: ['Each group has ' + a + ' red and ' + b + ' blue.' + W('That is what “for every ' + a + ' red there are ' + b + ' blue” means.'), a * k + ' ÷ ' + a + ' = ' + k + ' groups.' + W('Share the ' + a * k + ' red beads into groups of ' + a + '.'), 'Each group has ' + b + ' blue: ' + k + ' × ' + b + ' = <b>' + b * k + '</b>.' + W(k + ' groups, with ' + b + ' blue in each.')] };
});
add('y6-algebra', 6, 'Algebra', 'Simple algebra and formulae', ['A letter stands for an unknown number.', '3a means 3 × a.', 'To find a missing number, use the inverse operation: it undoes what was done.'], () => {
  const v = int(0, 2), a = int(2, 9), m = int(2, 6), c = int(1, 12);
  if (v === 0) return { q: 'If <i>a</i> = ' + a + ', what is ' + m + '<i>a</i> + ' + c + '?', a: m * a + c, plan: 'Put ' + a + ' in place of <i>a</i>, then work it out.', hint: m + 'a means ' + m + ' × a.', steps: [m + '<i>a</i> means ' + m + ' × ' + a + ' = ' + m * a + '.' + W('A number next to a letter means multiply.'), 'Then add ' + c + ': ' + m * a + ' + ' + c + ' = <b>' + (m * a + c) + '</b>.' + W('Multiply before you add (BIDMAS).')], traps: [{ v: Number(String(m) + a) + c, msg: m + 'a means ' + m + ' × a, not the digits side by side.', tag: 'inverse' }] };
  if (v === 1) return { q: 'Find <i>n</i> if ' + m + '<i>n</i> = ' + m * a + '.', a, plan: 'Undo the × ' + m + ' by dividing by ' + m + '.', hint: 'Undo × ' + m + ' by dividing.', steps: [m + '<i>n</i> means ' + m + ' × <i>n</i>, so ' + m + ' × <i>n</i> = ' + m * a + '.' + W('A number next to a letter means multiply.'), '<i>n</i> = ' + m * a + ' ÷ ' + m + ' = <b>' + a + '</b>.' + W('Dividing undoes multiplying.'), 'Check: ' + m + ' × ' + a + ' = ' + m * a + ' ✓'] };
  const fix = int(2, 5), per = int(2, 4), mi = int(3, 12); return { q: 'A taxi costs £' + fix + ' plus £' + per + ' per mile. Cost = ' + fix + ' + ' + per + 'm. How much is a ' + mi + '-mile journey?', a: fix + per * mi, unit: '£', plan: 'Put the number of miles into the formula, then work it out.', hint: 'Put m = ' + mi + ' into the formula.', steps: ['Put m = ' + mi + ' into the formula: cost = ' + fix + ' + ' + per + ' × ' + mi + '.' + W(per + 'm means ' + per + ' × m: £' + per + ' for every mile.'), per + ' × ' + mi + ' = ' + per * mi + '.' + W('Multiply first, before adding.'), fix + ' + ' + per * mi + ' = <b>£' + (fix + per * mi) + '</b>.' + W('The £' + fix + ' is paid once, however far you go.')] };
});
add('y6-mean', 6, 'Statistics', 'The mean', ['Mean = total ÷ how many numbers.', 'Add all the values, then divide.', 'The mean shares the total out equally, like evening out piles of counters.'], () => {
  let n, vals, mean; do { n = int(4, 6); mean = int(5, 25); vals = Array.from({ length: n - 1 }, () => int(2, 30)); const last = mean * n - vals.reduce((s, x) => s + x, 0); vals.push(last); } while (vals[n - 1] < 1 || vals[n - 1] > 60);
  vals = shuffle(vals); const tot = mean * n;
  return { q: 'Find the mean of: ' + vals.join(', '), a: mean, plan: 'Add up all the numbers, then divide by how many there are.', hint: 'Add them up, then divide by ' + n + '.', steps: ['Add them all: ' + vals.join(' + ') + ' = ' + tot + '.' + W('The mean shares the total out equally, so find the total first.'), 'There are ' + n + ' numbers, so divide by ' + n + ': ' + tot + ' ÷ ' + n + ' = <b>' + mean + '</b>.' + W('Sharing equally between ' + n + ' gives each one the same amount.')], traps: [{ v: tot, msg: 'You found the total. Now divide by how many numbers there are (' + n + ').', tag: 'mean' }] };
});
add('y6-areatri', 6, 'Measures', 'Area of triangles and parallelograms', ['Triangle area = ½ × base × height, because a triangle is half a rectangle.', 'Parallelogram area = base × height.', 'The height is perpendicular (at right angles) to the base.'], () => {
  const para = rand() < .35, b = int(3, 14), h = para ? int(2, 10) : int(1, 5) * 2;
  return { q: 'Find the area of this ' + (para ? 'parallelogram' : 'triangle') + '.', a: para ? b * h : b * h / 2, unit: 'cm²', pic: triPic(b, h, b + ' cm', h + ' cm', para), plan: para ? 'Multiply the base by the height.' : 'Work out base × height, then halve it.', hint: para ? 'Base × perpendicular height.' : 'Half of base × height.', steps: para ? ['Area of a parallelogram = base × height.' + W('Cut off the slanted end and move it: it makes a rectangle.'), b + ' × ' + h + ' = <b>' + b * h + ' cm²</b>.' + W('Use the dashed height, at right angles to the base, not the slanted side.')] : ['Base × height = ' + b + ' × ' + h + ' = ' + b * h + '.' + W('That is the area of a rectangle around the triangle.'), 'Halve it: ' + b * h + ' ÷ 2 = <b>' + b * h / 2 + ' cm²</b>.' + W('The triangle fills exactly half of that rectangle.')], traps: para ? [] : [{ v: b * h, msg: 'A triangle is half of a rectangle: remember to halve.', tag: 'trihalf' }] };
});
add('y6-volume', 6, 'Measures', 'Volume of cuboids', ['Volume is the space inside a 3D shape, in cm³.', 'Cuboid volume = length × width × height.', 'Length × width counts the cubes in one layer; × height counts the layers.'], () => {
  const l = int(2, 12), w = int(2, 8), h = int(2, 10);
  return { q: 'Find the volume of this cuboid.', a: l * w * h, unit: 'cm³', pic: cuboid(l, w, h, l + ' cm', w + ' cm', h + ' cm'), plan: 'Find how many cubes cover the bottom, then multiply by the height.', hint: 'Multiply all three lengths.', steps: ['Bottom layer: ' + l + ' × ' + w + ' = ' + l * w + ' cubes.' + W('Length × width tells how many 1 cm cubes fit on the bottom.'), 'There are ' + h + ' layers: ' + l * w + ' × ' + h + ' = <b>' + l * w * h + ' cm³</b>.' + W('The height, ' + h + ' cm, tells you how many layers stack up.')], traps: [{ v: l + w + h, msg: 'Volume = length × width × height: multiply, don’t add.', tag: 'vol' }] };
});
add('y6-coords', 6, 'Geometry', 'Coordinates in four quadrants', ['Coordinates are written (x, y).', 'x goes across first, then y goes up or down: "along the corridor, up the stairs".', 'Left of the y-axis, x is negative; below the x-axis, y is negative.'], () => {
  let x, y; do { x = int(-5, 5); y = int(-5, 5); } while (!x || !y || x === y);
  return { type: 'coord', q: 'What are the coordinates of point A?', a: [x, y], show: '(' + F(x) + ', ' + F(y) + ')', fmt: '(x, y) e.g. (3, −2)', pic: gridPic(x, y), plan: 'Count across from (0, 0) for x, then up or down for y.', hint: 'Start where the axes cross. Go across first, then up or down.', steps: ['Across: from (0, 0), A is ' + Math.abs(x) + ' to the ' + (x > 0 ? 'right' : 'left') + ', so x = ' + F(x) + '.' + W(x < 0 ? 'Left of the y-axis means x is negative.' : 'Right of the y-axis means x is positive.'), 'Up/down: ' + Math.abs(y) + ' ' + (y > 0 ? 'up' : 'down') + ', so y = ' + F(y) + '.' + W(y < 0 ? 'Below the x-axis means y is negative.' : 'Above the x-axis means y is positive.'), 'Write x first, then y: A = <b>(' + F(x) + ', ' + F(y) + ')</b>.' + W('Along the corridor, then up (or down) the stairs.')], traps: [{ v: [y, x], msg: 'You swapped them. x (across) comes first, then y (up/down).', tag: 'coordswap' }] };
});
/* ===== Year 7 ===== */
// Small text helpers for the KS3 worked solutions.
const k3pm = n => (n < 0 ? '− ' + F(-n) : '+ ' + F(n));      // "+ 5" or "− 5"
const k3t = (c, v) => ex([[c, v, v]]).h;                        // "3x", "x", "−x"
const k3op = s => s.replace('<', '&lt;').replace('>', '&gt;');  // inequality sign as HTML
const k3fr = (t, b) => '<span class="fr"><span>' + t + '</span><span>' + b + '</span></span>'; // fraction showing working, e.g. 3 × 4 over 5 × 7
add('y7-negatives', 7, 'Number', 'Calculating with negative numbers', ['Adding a negative = subtracting: 5 + (−3) = 2.', 'Subtracting a negative = adding: 5 − (−3) = 8.', '× or ÷: same signs → positive; different signs → negative.', 'Why: taking away a £3 debt leaves you £3 better off, so − (−3) adds 3.'], () => {
  const op = pick(['+', '−', '×', '÷']); let a = nz(-12, 12), b = nz(-12, 12); if (a > 0 && b > 0) b = -b;
  if (op === '÷') { const k = nz(-9, 9); a = b * k; if (a > 0 && b > 0) a = -a; }
  const v = op === '+' ? a + b : op === '−' ? a - b : op === '×' ? a * b : a / b, same = (a < 0) === (b < 0);
  let steps, plan, hint;
  if (op === '−' && b < 0) {
    plan = 'Swap the two minus signs for one plus sign, then add.'; hint = 'Two signs next to each other: − − becomes +.';
    steps = ['Subtracting a negative is the same as adding: ' + F(a) + ' − (' + F(b) + ') becomes ' + F(a) + ' + ' + F(-b) + '.' + W('Taking away a debt leaves you better off, so − − makes +.'), F(a) + ' + ' + F(-b) + ' = <b>' + F(v) + '</b>.' + W(a < 0 ? 'Start at ' + F(a) + ' on a number line and move ' + F(-b) + ' to the right.' : 'Now it is just an ordinary addition.')];
  } else if (op === '+' && b < 0) {
    plan = 'Swap + − for a single minus sign, then subtract.'; hint = 'Two signs next to each other: + − becomes −.';
    steps = ['Adding a negative is the same as subtracting: ' + F(a) + ' + (' + F(b) + ') becomes ' + F(a) + ' − ' + F(-b) + '.' + W('Adding a minus number moves you down, just like subtracting.'), F(a) + ' − ' + F(-b) + ' = <b>' + F(v) + '</b>.' + W('Start at ' + F(a) + ' on a number line and move ' + F(-b) + ' to the left.')];
  } else if (op === '×' || op === '÷') {
    plan = 'Work out the size of the answer first, then decide its sign.'; hint = 'Ignore the minus signs for now. What is ' + Math.abs(a) + ' ' + op + ' ' + Math.abs(b) + '?';
    steps = ['Ignore the signs: ' + Math.abs(a) + ' ' + op + ' ' + Math.abs(b) + ' = ' + Math.abs(v) + '.' + W('The signs only decide positive or negative, not the size.'), (same ? 'The signs are the same, so the answer is positive' : 'The signs are different, so the answer is negative') + ': <b>' + F(v) + '</b>.' + W(same ? (a < 0 ? 'Two negatives cancel each other out.' : 'Both numbers are positive, so nothing makes it negative.') : 'One negative sign makes the whole answer negative.')];
  } else {
    const right = op === '+';
    plan = 'Use a number line: start at the first number and count along.'; hint = 'Start at ' + F(a) + ' on a number line. Which way does ' + (right ? 'adding' : 'subtracting') + ' move you?';
    steps = ['Start at ' + F(a) + ' on a number line.' + W(F(a) + ' is ' + -a + ' place' + (a === -1 ? '' : 's') + ' below zero.'), 'Move ' + b + ' place' + (b > 1 ? 's' : '') + ' to the ' + (right ? 'right' : 'left') + ': <b>' + F(v) + '</b>.' + W(right ? 'Adding a positive number moves you up (to the right).' : 'Subtracting a positive number moves you down (to the left).')];
  }
  const traps = []; if (v) traps.push({ v: -v, msg: 'Check the sign. Same signs give a positive; different signs give a negative.', tag: 'negsign' }); if (op === '−' && b < 0) traps.push({ v: a + b, msg: 'Subtracting a negative is the same as ADDING.', tag: 'subneg' });
  return { q: F(a) + ' ' + op + ' ' + P(b) + ' = ?', a: v, hint, plan, steps, traps };
});
add('y7-simplify', 7, 'Algebra', 'Simplifying expressions', ['Like terms have exactly the same letters: 3a and 5a are like terms; 3a and 3b are not.', 'Collect like terms by adding their numbers: 3a + 5a − a = 7a.', 'Why: 3a + 5a is 3 lots of a plus 5 lots of a, which is 8 lots.', '4a × 3b = 12ab.'], () => {
  if (rand() < .3) { const p = int(2, 9), q = int(2, 9); return { type: 'expr', q: 'Simplify ' + p + '<i>x</i> × ' + q + '<i>y</i>', a: p * q + '*x*y', show: p * q + '<i>xy</i>', fmt: 'e.g. 12xy', hint: 'Multiply the numbers, then the letters.', plan: 'Multiply the numbers together, then write the letters side by side.', steps: ['Multiply the numbers: ' + p + ' × ' + q + ' = ' + p * q + '.' + W(p + 'x × ' + q + 'y is ' + p + ' × x × ' + q + ' × y, and order doesn’t matter.'), 'Multiply the letters: x × y = xy.' + W('Letters written next to each other mean multiply.'), 'Answer: <b>' + p * q + 'xy</b>.' + W('Put the number in front, then the letters.')] }; }
  const c1 = int(2, 9), c2 = nz(-6, 8), c3 = nz(-7, 7), c4 = nz(-5, 6), A = c1 + c3, B = c2 + c4;
  const qh = ex([[c1, '<i>a</i>', 'a'], [c2, '<i>b</i>', 'b'], [c3, '<i>a</i>', 'a'], [c4, '<i>b</i>', 'b']]), ans = ex([[A, '<i>a</i>', 'a'], [B, '<i>b</i>', 'b']]);
  const res = (n, v) => n ? 'giving ' + k3t(n, v) : 'so they cancel out';
  return { type: 'expr', collect: true, q: 'Simplify ' + qh.h, a: ans.a, show: ans.h, fmt: 'e.g. 3a + 4b', hint: 'Group the a terms, then the b terms. Each term takes the sign in front of it.', plan: 'Collect the a terms together, then the b terms together.', steps: ['The a terms: ' + F(c1) + ' ' + k3pm(c3) + ' = ' + F(A) + ', ' + res(A, 'a') + '.' + W('Like terms combine: they are all lots of a.'), 'The b terms: ' + F(c2) + ' ' + k3pm(c4) + ' = ' + F(B) + ', ' + res(B, 'b') + '.' + W('Each number keeps the sign written in front of it.'), 'Answer: <b>' + ans.h + '</b>.' + W('a terms and b terms are not alike, so they stay separate.')] };
});
add('y7-solve', 7, 'Algebra', 'Solving linear equations', ['Do the same thing to both sides to keep it balanced.', 'Undo operations in reverse order: first + or −, then × or ÷.', 'Why reverse? The last thing done to x is the outermost, so it comes off first.', 'Check by substituting your answer back in.'], () => {
  const a = int(2, 9), x = int(-5, 12), b = nz(-15, 15), c = a * x + b, v = int(0, 2);
  if (v === 2) { const d = int(2, 6), y = d * int(-4, 9), e = nz(-9, 9); return { q: 'Solve ' + ex([[1, '<i>x</i>', 'x']]).h + '/' + d + ' ' + (e < 0 ? '− ' + F(-e) : '+ ' + e) + ' = ' + F(y / d + e), a: y, fmt: 'x = ?', hint: 'Undo the ' + (e < 0 ? 'subtraction' : 'addition') + ' first, then deal with the ÷ ' + d + '.', plan: 'Get x on its own by undoing each step in reverse order.', steps: [(e < 0 ? 'Add ' + F(-e) + ' to' : 'Subtract ' + e + ' from') + ' both sides: x/' + d + ' = ' + F(y / d) + '.' + W('The ' + k3pm(e) + ' was done last, so undo it first.'), 'Multiply both sides by ' + d + ': x = ' + F(y / d) + ' × ' + d + ' = <b>' + F(y) + '</b>.' + W('x/' + d + ' means x ÷ ' + d + ', and multiplying undoes dividing.'), 'Check: ' + F(y) + ' ÷ ' + d + ' ' + k3pm(e) + ' = ' + F(y / d + e) + ' ✓' + W('Putting the answer back in gives the right-hand side.')] }; }
  return { q: 'Solve ' + a + '<i>x</i> ' + (b < 0 ? '− ' + F(-b) : '+ ' + b) + ' = ' + F(c), a: x, fmt: 'x = ?', hint: (b < 0 ? 'Add ' + F(-b) + ' to' : 'Subtract ' + b + ' from') + ' both sides first.', plan: 'Get x on its own by undoing what was done to it, in reverse order.', steps: [(b < 0 ? 'Add ' + F(-b) + ' to' : 'Subtract ' + b + ' from') + ' both sides: ' + a + 'x = ' + F(c) + ' ' + (b < 0 ? '+ ' + F(-b) : '− ' + b) + ' = ' + F(c - b) + '.' + W('The ' + k3pm(b) + ' came last, so undo it first, on both sides to stay balanced.'), 'Divide both sides by ' + a + ': x = ' + F(c - b) + ' ÷ ' + a + ' = <b>' + F(x) + '</b>.' + W(a + 'x means ' + a + ' × x, and dividing undoes multiplying.'), 'Check: ' + a + ' × ' + P(x) + ' ' + (b < 0 ? '− ' + F(-b) : '+ ' + b) + ' = ' + F(c) + ' ✓' + W('Put your answer back in. Getting ' + F(c) + ' shows it is right.')], traps: [{ v: (c + b) / a, msg: 'When you move ' + (b < 0 ? '−' + F(-b) : '+' + b) + ' to the other side, do the inverse: ' + (b < 0 ? 'add' : 'subtract') + ' it.', tag: 'inverse' }] };
});
add('y7-fdp', 7, 'Fractions', 'Fractions, decimals and percentages', ['Fraction → decimal: divide the top by the bottom (3/8 = 3 ÷ 8 = 0.375).', 'Decimal → percentage: × 100, because per cent means “out of 100”.', 'Decimal → fraction: write over 10, 100 or 1000, then simplify.'], () => {
  const v = int(0, 2);
  if (v === 0) {
    const [n, d] = pick([[3, 8], [5, 8], [1, 8], [7, 8], [3, 20], [7, 20], [9, 25], [3, 40], [11, 20], [13, 25], [3, 16]]);
    const steps = 100 % d === 0 ? ['Make the bottom 100: multiply top and bottom by ' + 100 / d + ': ' + fr(n, d) + ' = ' + fr(n * 100 / d, 100) + '.' + W(d + ' × ' + 100 / d + ' = 100. Doing the same to top and bottom keeps it equal.'), fr(n * 100 / d, 100) + ' is ' + n * 100 / d + ' hundredths = <b>' + F(n / d) + '</b>.' + W('Hundredths are the second digit after the decimal point.')]
      : [n + ' ÷ ' + d + ' = <b>' + F(n / d) + '</b>.' + W('The fraction line means divide: ' + n + ' shared into ' + d + ' equal parts.'), 'Check: ' + d + ' × ' + F(n / d) + ' = ' + n + ' ✓' + W('Multiplying back by ' + d + ' should give the top number.')];
    return { q: 'Write ' + fr(n, d) + ' as a decimal.', a: n / d, hint: 100 % d === 0 ? 'Can you make the bottom 100?' : 'A fraction line means divide.', plan: 100 % d === 0 ? 'Make an equivalent fraction out of 100, then write it as hundredths.' : 'A fraction line means divide, so divide the top by the bottom.', steps };
  }
  if (v === 1) {
    const [n, d] = pick([[3, 8], [7, 20], [9, 25], [3, 40], [11, 20], [13, 25], [1, 8], [17, 50], [7, 40]]), pc = n * 100 / d;
    const steps = 100 % d === 0 ? ['Make the bottom 100: multiply top and bottom by ' + 100 / d + ': ' + fr(n, d) + ' = ' + fr(pc, 100) + '.' + W(d + ' × ' + 100 / d + ' = 100. Doing the same to top and bottom keeps it equal.'), pc + ' out of 100 = <b>' + F(pc) + '%</b>.' + W('Per cent means “out of 100”.')]
      : [n + ' ÷ ' + d + ' = ' + F(n / d) + '.' + W(d + ' does not go into 100, so turn it into a decimal first.'), F(n / d) + ' × 100 = <b>' + F(pc) + '%</b>.' + W('Per cent means “out of 100”, so multiply by 100.')];
    return { q: 'Write ' + fr(n, d) + ' as a percentage.', a: n / d * 100, unit: '%', hint: 'Can you make the bottom 100? If not, turn it into a decimal first.', plan: 100 % d === 0 ? 'Make an equivalent fraction out of 100: the top is then the percentage.' : 'Turn it into a decimal, then multiply by 100.', steps };
  }
  const k = pick([5, 15, 25, 35, 45, 55, 65, 75, 85, 95, 12, 24, 36, 48, 64, 8, 4, 16]); const [a, b] = simp(k, 100), g = gcd(k, 100);
  return { type: 'frac', simplest: true, q: 'Write ' + F(k / 100) + ' as a fraction in its simplest form.', a: [k, 100], show: fr(a, b), fmt: 'fraction like 7/20', hint: 'The last digit is in the hundredths column. Write it over 100, then simplify.', plan: 'Write it as a number of hundredths, then simplify the fraction.', steps: [F(k / 100) + ' is ' + k + ' hundredths, so ' + F(k / 100) + ' = ' + fr(k, 100) + '.' + W('Two digits after the point means hundredths.'), 'The HCF of ' + k + ' and 100 is ' + g + '. Divide top and bottom by ' + g + ': <b>' + fr(a, b) + '</b>.' + W('Dividing top and bottom by the same number keeps the value the same.')] };
});
add('y7-hcflcm', 7, 'Number', 'HCF and LCM', ['HCF (highest common factor): the biggest number that divides into both.', 'LCM (lowest common multiple): the smallest number both divide into.', 'Factors are small (they go INTO a number); multiples are big (they come FROM times tables).', 'Prime factor trees help for bigger numbers.'], () => {
  if (rand() < .5) { let g, m, n; do { g = int(2, 12); m = int(2, 9); n = int(2, 9); } while (m === n || gcd(m, n) !== 1); const a = g * m, b = g * n, com = factorsOf(a).filter(f => b % f === 0); return { q: 'Find the highest common factor (HCF) of ' + a + ' and ' + b + '.', a: g, hint: 'List the factors of each and find the biggest one in both lists.', plan: 'List the factors of both numbers, then pick the biggest one they share.', steps: ['Factors of ' + a + ': ' + factorsOf(a).join(', ') + '.' + W('Factors are numbers that divide into ' + a + ' exactly. Find them in pairs.'), 'Factors of ' + b + ': ' + factorsOf(b).join(', ') + '.', 'In both lists: ' + com.join(', ') + '. The biggest is <b>' + g + '</b>.' + W('Highest common factor = the biggest number in both lists.')], traps: [{ v: lcm(a, b), msg: 'That is the lowest common MULTIPLE. The HCF divides into both numbers.', tag: 'hcflcm' }] }; }
  let a, b; do { a = int(4, 15); b = int(4, 15); } while (a === b || lcm(a, b) > 120 || gcd(a, b) === 1 && rand() < .6); const L2 = lcm(a, b), big = Math.max(a, b), sm = Math.min(a, b);
  const tr = [{ v: gcd(a, b), msg: 'That is the highest common FACTOR. The LCM is a multiple of both.', tag: 'hcflcm' }]; if (gcd(a, b) > 1) tr.push({ v: a * b, msg: a + ' × ' + b + ' is a common multiple, but not the lowest. Check smaller multiples.', tag: 'lcm' });
  return { q: 'Find the lowest common multiple (LCM) of ' + a + ' and ' + b + '.', a: L2, hint: 'Write out multiples of the bigger number until one is in the other times table.', plan: 'Count up in the bigger number’s times table until the smaller number divides in.', steps: ['Multiples of ' + big + ': ' + Array.from({ length: L2 / big }, (_, i) => (i + 1) * big).join(', ') + '.' + W('Using the bigger number’s times table gets there fastest.'), L2 + ' ÷ ' + sm + ' = ' + L2 / sm + ', so ' + L2 + ' is in the ' + sm + ' times table too.' + W(L2 / big > 1 ? 'The earlier multiples of ' + big + ' don’t divide by ' + sm + '.' : big + ' itself already divides by ' + sm + '.'), 'The lowest common multiple is <b>' + L2 + '</b>.' + W('It is the first number in both times tables.')], traps: tr };
});
add('y7-angles', 7, 'Geometry', 'Angles in triangles and quadrilaterals', ['Angles in a triangle add up to 180°.', 'Angles in a quadrilateral add up to 360°: it splits into two triangles.', 'An isosceles triangle has two equal base angles.', 'Vertically opposite angles are equal.'], () => {
  const v = int(0, 3);
  if (v === 0) { const A = int(30, 80), B = int(30, 80); return { q: 'Find the missing angle <i>x</i>.', a: 180 - A - B, unit: '°', pic: triAngles(A, B, A + '°', B + '°', 'x'), hint: 'Angles in a triangle add up to 180°.', plan: 'Add the two angles you know, then take that from 180°.', steps: ['Add the two known angles: ' + A + ' + ' + B + ' = ' + (A + B) + '°.' + W('These two angles are given on the diagram.'), 'x = 180 − ' + (A + B) + ' = <b>' + (180 - A - B) + '°</b>.' + W('All three angles of a triangle add up to 180°.')], traps: [{ v: 360 - A - B, msg: 'A triangle’s angles add to 180°, not 360°.', tag: 'angsum' }] }; }
  if (v === 1) { const ap = int(10, 70) * 2; return { q: 'An isosceles triangle has a top (apex) angle of ' + ap + '°. What is each base angle?', a: (180 - ap) / 2, unit: '°', hint: 'The two base angles are equal and the three angles add to 180°.', plan: 'Take the top angle from 180°, then share what is left equally.', steps: ['180 − ' + ap + ' = ' + (180 - ap) + '°.' + W('The three angles add to 180°, so this is left for the two base angles.'), 'Share between the two equal angles: ' + (180 - ap) + ' ÷ 2 = <b>' + (180 - ap) / 2 + '°</b>.' + W('Isosceles means the two base angles are the same size.')], traps: [{ v: 180 - ap, msg: 'Two base angles share what is left: divide by 2.', tag: 'early' }] }; }
  if (v === 2) { const a = int(60, 120), b = int(60, 120), c = int(50, 110); return { q: 'Three angles of a quadrilateral are ' + a + '°, ' + b + '° and ' + c + '°. Find the fourth angle.', a: 360 - a - b - c, unit: '°', hint: 'Angles in a quadrilateral add up to 360°.', plan: 'Add the three angles you know, then take that from 360°.', steps: ['Add the known angles: ' + a + ' + ' + b + ' + ' + c + ' = ' + (a + b + c) + '°.' + W('These are the three angles in the question.'), '360 − ' + (a + b + c) + ' = <b>' + (360 - a - b - c) + '°</b>.' + W('A quadrilateral splits into two triangles: 2 × 180° = 360°.')] }; }
  const a = int(25, 155); return { q: 'Two straight lines cross. One of the angles is ' + a + '°. What is the angle vertically opposite it?', a, unit: '°', hint: 'Vertically opposite angles are equal.', plan: 'Use the angle next to it: both opposite angles make 180° with it.', steps: ['The angle next to ' + a + '° is 180 − ' + a + ' = ' + (180 - a) + '°.' + W('They sit together on a straight line, so they add to 180°.'), 'The opposite angle also sits on a straight line with that ' + (180 - a) + '°: 180 − ' + (180 - a) + ' = <b>' + a + '°</b>.' + W('So vertically opposite angles are always equal.')], traps: [{ v: 180 - a, msg: 'That is the angle next to it (on a straight line). The opposite angle is equal.', tag: 'angsum' }] };
});
add('y7-sequences', 7, 'Algebra', 'Linear sequences and the nth term', ['The common difference is what you add each time.', 'nth term = difference × n + (first term − difference).', 'Why: adding 3 each time is like the 3 times table, shifted up or down.', 'For 5, 8, 11, 14…: difference 3, so 3n + 2.'], () => {
  const a1 = int(-5, 12), d = nz(-6, 9), seq = [0, 1, 2, 3, 4].map(i => a1 + i * d), v = int(0, 2), c = a1 - d, nt = ex([[d, '<i>n</i>', 'n'], [c, '', '']]), dn = k3t(d, 'n');
  if (v === 0) return { q: 'What is the next term? ' + seq.slice(0, 4).map(F).join(', ') + ', …', a: seq[4], hint: 'What is added each time?', plan: 'Find what is added each time, then add it once more.', steps: ['Difference: ' + F(seq[1]) + ' − ' + P(seq[0]) + ' = ' + F(d) + '.' + W('Take one term from the next to see the jump each time.'), 'Next term: ' + F(seq[3]) + ' ' + k3pm(d) + ' = <b>' + F(seq[4]) + '</b>.' + W('Keep the same jump going after the last term.')] };
  if (v === 1) return { type: 'expr', q: 'Find the nth term of ' + seq.slice(0, 4).map(F).join(', ') + ', …', a: nt.a, show: nt.h, fmt: 'e.g. 3n + 2', hint: 'The difference tells you the number in front of n.', plan: 'The difference gives the number in front of n; then adjust to match.', steps: ['The difference is ' + F(seq[1]) + ' − ' + P(seq[0]) + ' = ' + F(d) + ', so start with ' + dn + '.' + W('Going up by the same amount each time is like a times table.'), dn + ' gives ' + [1, 2, 3].map(i => F(d * i)).join(', ') + '…, but the sequence is ' + seq.slice(0, 3).map(F).join(', ') + '…' + W('Put n = 1, 2, 3 into ' + dn + ' and compare.'), (c === 0 ? 'They match, so the nth term is <b>' + nt.h + '</b>.' : 'Each term is ' + F(Math.abs(c)) + ' ' + (c < 0 ? 'less' : 'more') + ', so the nth term is <b>' + nt.h + '</b>.') + W('Check with n = 1: ' + F(d) + (c ? ' ' + k3pm(c) : '') + ' = ' + F(a1) + ', the first term.')], traps: [{ expr: 'n+' + d, msg: 'The difference goes in front of n: it is the ' + F(d) + ' times table, so ' + F(d) + 'n.', tag: 'nth' }] };
  const k = int(10, 50), th = k % 100 >= 11 && k % 100 <= 13 ? 'th' : ({ 1: 'st', 2: 'nd', 3: 'rd' })[k % 10] || 'th'; return { q: 'The nth term of a sequence is ' + nt.h + '. What is the ' + k + th + ' term?', a: d * k + c, hint: 'Replace n with ' + k + '.', plan: 'Put ' + k + ' in place of n, then work it out.', steps: ['Replace n with ' + k + ': ' + F(d) + ' × ' + k + ' = ' + F(d * k) + '.' + W('n is the position in the sequence, so n = ' + k + ' here.'), c ? F(d * k) + ' ' + k3pm(c) + ' = <b>' + F(d * k + c) + '</b>.' + W('Then do the rest of the rule.') : 'There is nothing else to add, so the answer is <b>' + F(d * k) + '</b>.'] };
});
add('y7-substitute', 7, 'Algebra', 'Substitution', ['Replace each letter with its value.', 'Use brackets around negatives: if a = −3, a² = (−3)² = 9.', 'Then use BIDMAS: brackets, indices, then × and ÷, then + and −.'], () => {
  const a = pick([-5, -4, -3, -2, 2, 3, 4, 5, 6]), b = int(1, 8), A = '(' + F(a) + ')', s = a + b;
  const sqW = a < 0 ? 'Negative × negative = positive.' : 'Squaring means multiply a number by itself.';
  const forms = [
    ['<i>a</i>² + <i>b</i>', a * a + b, -a * a + b, ['Substitute: ' + A + '² + ' + b + '.' + W('Swap each letter for its number. Brackets keep the minus with a.'), A + '² = ' + A + ' × ' + A + ' = ' + a * a + '.' + W('Indices come before adding (BIDMAS). ' + sqW), a * a + ' + ' + b + ' = <b>' + F(a * a + b) + '</b>.']],
    ['3<i>a</i> − 2<i>b</i>', 3 * a - 2 * b, null, ['Substitute: 3 × ' + A + ' − 2 × ' + b + '.' + W('3a means 3 × a, and 2b means 2 × b.'), '3 × ' + A + ' = ' + F(3 * a) + ' and 2 × ' + b + ' = ' + 2 * b + '.' + W('Multiply before subtracting (BIDMAS).'), F(3 * a) + ' − ' + 2 * b + ' = <b>' + F(3 * a - 2 * b) + '</b>.']],
    ['<i>ab</i> + <i>a</i>', a * b + a, null, ['Substitute: ' + A + ' × ' + b + ' + ' + A + '.' + W('ab means a × b.'), A + ' × ' + b + ' = ' + F(a * b) + '.' + W('Multiply before adding (BIDMAS).'), F(a * b) + ' + ' + A + ' = <b>' + F(a * b + a) + '</b>.' + W(a < 0 ? 'Adding a negative is the same as subtracting.' : 'Now just add.')]],
    ['2<i>a</i>² − <i>b</i>', 2 * a * a - b, -2 * a * a - b, ['Substitute: 2 × ' + A + '² − ' + b + '.' + W('2a² means 2 × a², so only a is squared.'), A + '² = ' + a * a + ', then 2 × ' + a * a + ' = ' + 2 * a * a + '.' + W('Indices before multiplying (BIDMAS). ' + sqW), 2 * a * a + ' − ' + b + ' = <b>' + F(2 * a * a - b) + '</b>.']],
    ['(<i>a</i> + <i>b</i>)²', s ** 2, null, ['Substitute: (' + F(a) + ' + ' + b + ')².' + W('Swap each letter for its number.'), 'Brackets first: ' + F(a) + ' + ' + b + ' = ' + F(s) + '.' + W('BIDMAS: work out the bracket before squaring.'), P(s) + '² = ' + P(s) + ' × ' + P(s) + ' = <b>' + F(s * s) + '</b>.' + W(s < 0 ? 'Negative × negative = positive.' : 'Squaring means multiply a number by itself.')]]
  ], f = pick(forms);
  return { q: 'If <i>a</i> = ' + F(a) + ' and <i>b</i> = ' + b + ', work out ' + f[0] + '.', a: f[1], hint: 'Put brackets around ' + F(a) + ' when you substitute.', plan: 'Swap each letter for its number, then work it out using BIDMAS.', steps: f[3], traps: f[2] !== null && a < 0 ? [{ v: f[2], msg: 'A negative number squared is positive: (' + F(a) + ')² = ' + a * a + '.', tag: 'negsq' }] : [] };
});
add('y7-rounding', 7, 'Number', 'Decimal places and significant figures', ['Decimal places: count digits after the point.', 'Significant figures: count from the first non-zero digit.', 'Look at the next digit: 5 or more rounds up, because it is at least halfway.'], () => {
  const up = nd => nd >= 5 ? 'which is 5 or more, so round up' : 'which is less than 5, so round down';
  const upW = nd => W(nd >= 5 ? '5 or more means it is at least halfway to the next value up.' : 'Less than 5 means it is nearer the value below.');
  if (rand() < .5) {
    const dp = pick([1, 2]), X = int(10000, 999999), x = X / 10000, a = rnd(x, dp), tr = Math.trunc(x * 10 ** dp) / 10 ** dp;
    let fd = String(X % 10000).padStart(4, '0'); while (fd.length > dp + 1 && fd.endsWith('0')) fd = fd.slice(0, -1);
    const nd = +fd[dp], cut = Math.floor(X / 10000) + '.' + fd.slice(0, dp) + ' | ' + fd.slice(dp);
    return { q: 'Round ' + F(x) + ' to ' + dp + ' decimal place' + (dp > 1 ? 's' : '') + '.', a, hint: 'Look at digit number ' + (dp + 1) + ' after the point.', plan: 'Cut after decimal place ' + dp + ', then let the next digit decide.', steps: ['Draw a line after ' + dp + ' decimal place' + (dp > 1 ? 's' : '') + ': ' + cut + '.' + W('Everything after the line will be dropped.'), 'The next digit is ' + nd + ', ' + up(nd) + ': <b>' + a.toFixed(dp) + '</b>.' + upW(nd)], traps: tr !== a ? [{ v: tr, msg: 'You chopped off the digits. Look at the next digit: 5 or more rounds up.', tag: 'dpround' }] : [] };
  }
  const sf = pick([1, 2, 3]), x = rand() < .5 ? int(1001, 99999) : int(101, 9999) / 100000, a = Number(x.toPrecision(sf)), fig = sf + ' significant figure' + (sf > 1 ? 's' : '');
  if (x >= 1) {
    const s = String(x), D = s.length, nd = +s[sf], R = Math.round(a / 10 ** (D - sf)), kept = s.slice(0, sf);
    return { q: 'Round ' + F(x) + ' to ' + fig + '.', a, hint: 'Start counting at the first non-zero digit.', plan: 'Count ' + fig.replace('significant figure', 'digit') + ' from the left, round, then fill the gaps with zeros.', steps: ['Count ' + sf + ' digit' + (sf > 1 ? 's' : '') + ' from the left and draw a line: ' + kept + ' | ' + s.slice(sf) + '.' + W('In a whole number, the first digit is the first significant figure.'), 'The next digit is ' + nd + ', ' + up(nd) + ': ' + kept + (R === +kept ? ' stays as ' : ' becomes ') + R + '.' + upW(nd), 'Fill the places after the line with zeros: <b>' + F(a) + '</b>.' + W('Zeros keep each digit in its place, so the size stays about ' + F(x) + '.')] };
  }
  const s = F(x), i = s.search(/[1-9]/), sig = s.slice(i), kept = sig.slice(0, sf), rest = sig.slice(sf), nd = rest ? +rest[0] : 0, R = Math.round(a * 10 ** (i - 2 + sf));
  return { q: 'Round ' + F(x) + ' to ' + fig + '.', a, hint: 'Start counting at the first non-zero digit.', plan: 'Skip the zeros at the front, count ' + sf + ' digit' + (sf > 1 ? 's' : '') + ', then round.', steps: ['Skip the zeros at the front (' + s.slice(0, i) + '), then count ' + sf + ': ' + s.slice(0, i) + kept + (rest ? ' | ' + rest : '') + '.' + W('Zeros at the front only show place value, so they are not significant.'), rest ? 'The next digit is ' + nd + ', ' + up(nd) + ': ' + kept + (R === +kept ? ' stays as ' : ' becomes ') + R + ', giving <b>' + F(a) + '</b>.' + upW(nd) : 'There are no more digits after these, so the answer is <b>' + F(a) + '</b>.' + W('Nothing is left to round.')] };
});
add('y7-averages', 7, 'Statistics', 'Mean, median, mode and range', ['Mean: total ÷ number of values. It shares the total out equally.', 'Median: middle value once in order.', 'Mode: most common value. Range: biggest − smallest.'], () => {
  const n = pick([5, 7, 6]), vals = Array.from({ length: n }, () => int(1, 20)), w = pick(['median', 'mode', 'range', 'mean']);
  if (w === 'mode') { const m = vals[0]; vals[1] = m; vals[2] = m; for (let i = 3; i < n; i++) { let v; do v = int(1, 20); while (v === m || vals.slice(3, i).filter(x => x === v).length >= 2); vals[i] = v; } }
  const s = vals.slice().sort((a, b) => a - b), med = n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2, tot = vals.reduce((a, b) => a + b, 0);
  const counts = {}; vals.forEach(x => counts[x] = (counts[x] || 0) + 1); const mode = +Object.keys(counts).reduce((a, b) => counts[a] >= counts[b] ? a : b);
  const list = shuffle(vals).join(', ');
  if (w === 'median') return { q: 'Find the median of: ' + list, a: med, hint: 'Put them in order first.', plan: 'Put the numbers in order, then find the one in the middle.', steps: ['In order: ' + s.join(', ') + '.' + W('The middle only makes sense once the values are in order.'), n % 2 ? 'There are ' + n + ' values, so the middle one is number ' + (n + 1) / 2 + ': <b>' + med + '</b>.' + W('That leaves ' + (n - 1) / 2 + ' values on each side of it.') : 'There are ' + n + ' values, so two share the middle: ' + s[n / 2 - 1] + ' and ' + s[n / 2] + '.' + W('With an even number of values there is no single middle one.'), ...(n % 2 ? [] : ['Halfway between them: (' + s[n / 2 - 1] + ' + ' + s[n / 2] + ') ÷ 2 = <b>' + F(med) + '</b>.' + W('Adding and halving finds the number exactly halfway.')])], traps: n % 2 ? [{ v: Number(list.split(', ')[(n - 1) / 2]), msg: 'Put the numbers in order first, then find the middle.', tag: 'median' }].filter(t => t.v !== med) : [] };
  if (w === 'mode') return { q: 'Find the mode of: ' + list, a: mode, hint: 'Which value appears most often?', plan: 'Count how many times each value appears and pick the most common.', steps: ['In order: ' + s.join(', ') + '.' + W('Ordering puts equal values side by side, so they are easy to count.'), '<b>' + mode + '</b> appears ' + counts[mode] + ' times — more than any other value.' + W('The mode is the most common value.')] };
  if (w === 'range') return { q: 'Find the range of: ' + list, a: s[n - 1] - s[0], hint: 'Biggest − smallest.', plan: 'Find the biggest and smallest values, then subtract.', steps: ['In order: ' + s.join(', ') + '. Biggest ' + s[n - 1] + ', smallest ' + s[0] + '.' + W('The ends of the ordered list are the biggest and smallest.'), s[n - 1] + ' − ' + s[0] + ' = <b>' + (s[n - 1] - s[0]) + '</b>.' + W('The range shows how spread out the values are.')] };
  const m3 = rnd(tot / n, 3), m1 = rnd(tot / n, 1);
  return { q: 'Find the mean of: ' + list + '<br><small>Give your answer to 1 decimal place if needed.</small>', a: m1, tol: 0.051, hint: 'Add them all, then divide by ' + n + '.', plan: 'Add up all the values, then share the total equally between them.', steps: ['Total: ' + list.split(', ').join(' + ') + ' = ' + tot + '.' + W('The mean shares the total out equally.'), tot + ' ÷ ' + n + (m1 === tot / n ? ' = <b>' + F(m1) + '</b>.' : ' = ' + F(m3) + '… → <b>' + F(m1) + '</b> (1 d.p.).') + W('There are ' + n + ' values, so divide by ' + n + '.')], traps: [{ v: tot, msg: 'That is the total. Divide by how many values there are.', tag: 'mean' }] };
});
add('y7-primefactors', 7, 'Number', 'Products of prime factors', ['Every whole number above 1 is a product of primes.', 'Use a factor tree: split into factor pairs until every branch ends in a prime.', 'Primes can’t be split any further, so they are the building blocks.', 'Write with powers: 72 = 2³ × 3².'], () => {
  let ps, n; do { ps = Array.from({ length: int(3, 5) }, () => pick([2, 2, 2, 3, 3, 5, 7, 11])).sort((a, b) => a - b); n = ps.reduce((a, b) => a * b, 1); } while (n > 600 || n < 20);
  const cnt = {}; ps.forEach(p => cnt[p] = (cnt[p] || 0) + 1); const show = Object.keys(cnt).map(p => cnt[p] > 1 ? sup(p, cnt[p]) : p).join(' × ');
  let m = n, prev = 0; const st = [];
  for (const p of Object.keys(cnt).map(Number).sort((x, y) => x - y)) {
    const k = cnt[p], chain = [m]; for (let i = 0; i < k; i++) { m /= p; chain.push(m); }
    st.push('Divide by ' + p + ['', '', ' twice', ' three times', ' four times', ' five times'][k] + ': ' + chain.join(' → ') + '.' + W(prev ? 'No more ' + prev + 's go in, so try the next prime that works.' : p === 2 ? n + ' is even, so start with 2, the smallest prime.' : p + ' is the smallest prime that divides ' + n + ' exactly.'));
    prev = p;
  }
  const rep = ps.length > Object.keys(cnt).length;
  st.push('So ' + n + ' = ' + (rep ? ps.join(' × ') + ' = ' : '') + '<b>' + show + '</b>.' + W((rep ? 'Write repeated primes as powers. ' : '') + 'Multiply back to check you get ' + n + '.'));
  return { type: 'pf', q: 'Write ' + n + ' as a product of its prime factors.', a: ps, show, fmt: 'e.g. 2^3 x 3 or 2x2x2x3', hint: 'Keep dividing by the smallest prime that works.', plan: 'Keep dividing by the smallest prime that goes in exactly, until you reach 1.', steps: st };
});

/* ===== Year 8 ===== */
add('y8-pctchange', 8, 'Ratio', 'Percentage increase and decrease', ['Increase by 15%: multiply by 1.15. Decrease by 15%: multiply by 0.85.', 'Why: 100% + 15% = 115% = 1.15, and 100% − 15% = 85% = 0.85.', 'Percentage change = change ÷ original × 100.'], () => {
  const p = pick([5, 10, 12, 15, 20, 25, 30, 35, 40, 60, 75]);
  if (rand() < .65) { const A = int(4, 50) * 10, up = rand() < .5, a = r9(A * (1 + (up ? p : -p) / 100)), m = 1 + (up ? p : -p) / 100, ch = A * p / 100; return { q: (up ? 'Increase' : 'Decrease') + ' £' + A + ' by ' + p + '%.', a, unit: '£', hint: 'Find ' + p + '% of £' + A + ' first, or use a multiplier.', plan: 'Find ' + p + '% of £' + A + ', then ' + (up ? 'add it on.' : 'take it off.'), steps: [p + '% of £' + A + ' = ' + p + ' ÷ 100 × ' + A + ' = ' + M(ch) + '.' + W('Per cent means out of 100, so ' + p + '% is ' + p + ' hundredths.'), '£' + A + ' ' + (up ? '+' : '−') + ' ' + M(ch) + ' = <b>' + M(a) + '</b>.' + W(up ? 'It is an increase, so add the change on.' : 'It is a decrease, so take the change off.'), 'Or in one step: ' + A + ' × ' + F(m) + ' = ' + M(a) + '.' + W('100% ' + (up ? '+' : '−') + ' ' + p + '% = ' + (up ? 100 + p : 100 - p) + '%, which is ' + F(m) + ' as a decimal.')], traps: [{ v: A * p / 100, msg: 'That is the size of the change. Now ' + (up ? 'add it on' : 'take it off') + '.', tag: 'pctchange' }] }; }
  const old = int(2, 40) * 20, up = rand() < .5, nw = old * (1 + (up ? p : -p) / 100), diff = Math.abs(nw - old);
  return { q: 'A price changes from £' + old + ' to £' + F(nw) + '. What is the percentage ' + (up ? 'increase' : 'decrease') + '?', a: p, unit: '%', hint: 'Change ÷ original × 100.', plan: 'Find the change, then write it as a percentage of the original price.', steps: ['Change: ' + (up ? '£' + F(nw) + ' − £' + old : '£' + old + ' − £' + F(nw)) + ' = £' + F(diff) + '.' + W('This is how much the price went ' + (up ? 'up' : 'down') + ' by.'), F(diff) + ' ÷ ' + old + ' = ' + F(p / 100) + '.' + W('Compare the change with the ORIGINAL price, where it started.'), F(p / 100) + ' × 100 = <b>' + p + '%</b>.' + W('Multiplying by 100 turns a decimal into a percentage.')], traps: [{ v: rnd(Math.abs(nw - old) / nw * 100, 2), msg: 'Divide by the ORIGINAL amount, not the new one.', tag: 'pctchange' }] };
});
add('y8-ratioshare', 8, 'Ratio', 'Sharing in a ratio', ['Add the parts of the ratio to get the total number of shares.', 'Divide the amount by the total shares to find one share.', 'Multiply by each part. Check the answers add back to the total.', 'Simplify a ratio by dividing every part by the HCF.'], () => {
  if (rand() < .3) { const g = int(2, 12); let a, b; do { a = int(1, 9); b = int(1, 9); } while (a === b || gcd(a, b) !== 1); return { type: 'ratio', q: 'Write ' + a * g + ' : ' + b * g + ' in its simplest form.', a: [a, b], show: a + ' : ' + b, fmt: 'e.g. 2:3', hint: 'What is the biggest number that divides into both?', plan: 'Divide both parts by the biggest number that goes into both.', steps: ['The HCF of ' + a * g + ' and ' + b * g + ' is ' + g + '.' + W(g + ' is the biggest number that divides both exactly.'), a * g + ' ÷ ' + g + ' = ' + a + ' and ' + b * g + ' ÷ ' + g + ' = ' + b + ', so <b>' + a + ' : ' + b + '</b>.' + W('Dividing both parts by the same number keeps the ratio the same.')] }; }
  let a, b; do { a = int(1, 7); b = int(1, 9); } while (a === b || gcd(a, b) !== 1); const k = int(2, 25), T = k * (a + b);
  return { type: 'multi', parts: ['First share: £', 'Second share: £'], q: 'Share £' + T + ' in the ratio ' + a + ' : ' + b + '.', a: [a * k, b * k], show: '£' + a * k + ' and £' + b * k, hint: 'How many shares altogether?', plan: 'Find what one share is worth, then multiply by each part of the ratio.', steps: [a + ' + ' + b + ' = ' + (a + b) + ' shares altogether.' + W('The ratio ' + a + ' : ' + b + ' splits the money into ' + (a + b) + ' equal shares.'), 'One share: £' + T + ' ÷ ' + (a + b) + ' = £' + k + '.' + W('Share the total equally between all the shares.'), a + ' × £' + k + ' = <b>£' + a * k + '</b> and ' + b + ' × £' + k + ' = <b>£' + b * k + '</b>.' + W('Check: £' + a * k + ' + £' + b * k + ' = £' + T + ' ✓')] };
});
add('y8-expand', 8, 'Algebra', 'Expanding brackets', ['Multiply EVERY term inside the bracket by the term outside.', '3(x + 4) = 3x + 12, because 3 lots of (x + 4) is 3 x’s and 3 fours.', 'Then collect like terms.', 'Watch the signs: −2(x − 3) = −2x + 6.'], () => {
  const v = int(0, 2), a = int(2, 7), b = nz(-9, 9), c = int(2, 6), d = nz(-8, 8);
  if (v === 0) { const k = int(2, 5), r = ex([[a * k, '<i>x</i>', 'x'], [a * b, '', '']]); return { type: 'expr', noParens: true, q: 'Expand ' + a + '(' + ex([[k, '<i>x</i>', 'x'], [b, '', '']]).h + ')', a: r.a, show: r.h, fmt: 'e.g. 6x + 15', hint: 'Multiply both terms by ' + a + '.', plan: 'Multiply every term inside the bracket by the ' + a + ' outside.', steps: [a + ' × ' + k + 'x = ' + a * k + 'x.' + W('The ' + a + ' outside multiplies everything inside the bracket.'), a + ' × ' + P(b) + ' = ' + F(a * b) + '.' + W(b < 0 ? 'Don’t forget the number term. Positive × negative = negative.' : 'Don’t forget the number term: it gets multiplied too.'), 'Answer: <b>' + r.h + '</b>.' + W('Put the two results together.')], traps: [{ expr: a * k + '*x+' + b, msg: 'Multiply EVERY term in the bracket by ' + a + '.', tag: 'expand1' }] }; }
  const neg = v === 2, C = neg ? -c : c, r = ex([[a + C, '<i>x</i>', 'x'], [a * b + C * d, '', '']]);
  return { type: 'expr', noParens: true, q: 'Expand and simplify ' + a + '(' + ex([[1, '<i>x</i>', 'x'], [b, '', '']]).h + ') ' + (neg ? '− ' : '+ ') + c + '(' + ex([[1, '<i>x</i>', 'x'], [d, '', '']]).h + ')', a: r.a, show: r.h, fmt: 'e.g. 5x + 7', hint: 'Expand each bracket, then collect like terms.', plan: 'Expand each bracket on its own, then collect the x terms and the numbers.', steps: [a + '(x ' + k3pm(b) + ') = ' + ex([[a, 'x', 'x'], [a * b, '', '']]).h + '.' + W('Multiply both terms inside by ' + a + '.'), (neg ? '−' : '') + c + '(x ' + k3pm(d) + ') = ' + ex([[C, 'x', 'x'], [C * d, '', '']]).h + '.' + W(neg ? 'The minus belongs to the ' + c + ', so multiply both terms by −' + c + '.' : 'Multiply both terms inside by ' + c + '.'), 'x terms: ' + a + ' ' + k3pm(C) + ' = ' + F(a + C) + '. Numbers: ' + F(a * b) + ' ' + k3pm(C * d) + ' = ' + F(a * b + C * d) + '. So <b>' + r.h + '</b>.' + W('Only like terms combine: x terms with x terms, numbers with numbers.')] };
});
add('y8-solve2', 8, 'Algebra', 'Equations with brackets and unknowns on both sides', ['Expand any brackets first (or divide both sides by the number outside).', 'Get the x terms on one side: subtract the smaller x term from both sides.', 'Why: it leaves a positive number of x on one side only.', 'Then solve as normal.'], () => {
  const x = int(-6, 10);
  if (rand() < .5) {
    const c = int(1, 5), a = c + int(1, 5), b = nz(-12, 12), d = (a - c) * x + b, k = a - c, kx = k3t(k, 'x');
    const st = ['Subtract ' + k3t(c, 'x') + ' from both sides: ' + ex([[k, 'x', 'x'], [b, '', '']]).h + ' = ' + F(d) + '.' + W(k3t(c, 'x') + ' is the smaller x term, so this leaves x on one side only.'), (b < 0 ? 'Add ' + F(-b) + ' to' : 'Subtract ' + b + ' from') + ' both sides: ' + (k === 1 ? 'x = <b>' + F(x) + '</b>.' : kx + ' = ' + F(d - b) + '.') + W('Undo the ' + k3pm(b) + ' to get the x term on its own.')];
    if (k > 1) st.push('Divide both sides by ' + k + ': x = ' + F(d - b) + ' ÷ ' + k + ' = <b>' + F(x) + '</b>.' + W(kx + ' means ' + k + ' × x, and dividing undoes multiplying.'));
    st.push('Check: left side ' + a + ' × ' + P(x) + ' ' + k3pm(b) + ' = ' + F(a * x + b) + ', right side ' + (c === 1 ? P(x) : c + ' × ' + P(x)) + ' ' + k3pm(d) + ' = ' + F(c * x + d) + ' ✓' + W('Both sides match, so the answer is right.'));
    return { q: 'Solve ' + ex([[a, '<i>x</i>', 'x'], [b, '', '']]).h + ' = ' + ex([[c, '<i>x</i>', 'x'], [d, '', '']]).h, a: x, fmt: 'x = ?', hint: 'Subtract ' + k3t(c, 'x') + ' from both sides.', plan: 'Get the x terms on one side, then solve as normal.', steps: st };
  }
  const a = int(2, 6), b = nz(-6, 8), c = a * (x + b);
  return { q: 'Solve ' + a + '(' + ex([[1, '<i>x</i>', 'x'], [b, '', '']]).h + ') = ' + F(c), a: x, fmt: 'x = ?', hint: 'Divide both sides by ' + a + ' first (or expand).', plan: 'Divide by the number outside the bracket, then undo the ' + k3pm(b) + '.', steps: ['Divide both sides by ' + a + ': x ' + k3pm(b) + ' = ' + F(c) + ' ÷ ' + a + ' = ' + F(c / a) + '.' + W(a + '(…) means ' + a + ' × (…), so dividing by ' + a + ' undoes it.'), (b < 0 ? 'Add ' + F(-b) + ' to' : 'Subtract ' + b + ' from') + ' both sides: x = <b>' + F(x) + '</b>.' + W('Undo the ' + k3pm(b) + ' to leave x on its own.'), 'Check: ' + a + ' × (' + F(x) + ' ' + k3pm(b) + ') = ' + a + ' × ' + P(x + b) + ' = ' + F(c) + ' ✓' + W('Putting the answer back in gives the right-hand side.')], traps: [{ v: (c - b) / a, msg: 'Multiply out the bracket properly: ' + a + '(x ' + (b < 0 ? '− ' + -b : '+ ' + b) + ') = ' + a + 'x ' + (b < 0 ? '− ' + -a * b : '+ ' + a * b) + '.', tag: 'expand1' }] };
});
add('y8-circles', 8, 'Measures', 'Circumference and area of circles', ['Circumference = π × diameter = 2πr.', 'Area = πr² (r² means r × r, not r × 2).', 'Diameter = 2 × radius. Use the π button.'], () => {
  const r = int(2, 15), diam = rand() < .4, area = rand() < .5, a = rnd(area ? Math.PI * r * r : 2 * Math.PI * r, 1);
  const traps = area ? [{ v: rnd(Math.PI * (2 * r) ** 2, 1), msg: 'Area uses the radius: πr². Halve the diameter first.', tag: 'circle-rd' }, { v: rnd(2 * Math.PI * r, 1), msg: 'That is the circumference. Area = πr².', tag: 'circle-ac' }] : [{ v: rnd(Math.PI * r * r, 1), msg: 'That is the area. Circumference = πd.', tag: 'circle-ac' }, { v: rnd(Math.PI * r, 1), msg: 'Circumference = π × DIAMETER (2 × radius).', tag: 'circle-rd' }];
  const first = area ? (diam ? ['Radius = ' + 2 * r + ' ÷ 2 = ' + r + ' cm.' + W('The area formula uses the radius, which is half the diameter.')] : []) : (diam ? [] : ['Diameter = 2 × ' + r + ' = ' + 2 * r + ' cm.' + W('C = π × d uses the diameter, which is twice the radius.')]);
  const main = area ? ['Area = π × ' + r + '² = π × ' + r * r + ' = ' + F(rnd(Math.PI * r * r, 3)) + '…' + W(r === 2 ? 'Squaring means multiply by itself: 2 × 2 = 4.' : r + '² means ' + r + ' × ' + r + ' = ' + r * r + ', not ' + r + ' × 2.'), 'To 1 d.p.: <b>' + F(a) + ' cm²</b>.' + W('Look at the 2nd decimal place: 5 or more rounds up.')] : ['C = π × ' + 2 * r + ' = ' + F(rnd(2 * Math.PI * r, 3)) + '…' + W(diam ? 'The diameter is given, so put it straight into C = πd.' : 'Use the diameter you just found in C = πd.'), 'To 1 d.p.: <b>' + F(a) + ' cm</b>.' + W('Look at the 2nd decimal place: 5 or more rounds up.')];
  return { q: 'A circle has a ' + (diam ? 'diameter of ' + 2 * r : 'radius of ' + r) + ' cm. Find its ' + (area ? 'area' : 'circumference') + '.<br><small>Give your answer to 1 decimal place.</small>', a, tol: 0.051, unit: area ? 'cm²' : 'cm', pic: circlePic((diam ? 2 * r : r) + ' cm', diam), hint: area ? 'Area = π × r × r.' : 'C = π × d.', plan: area ? (diam ? 'Halve the diameter to get the radius, then use area = πr².' : 'Use area = π × r × r.') : (diam ? 'Use circumference = π × diameter.' : 'Double the radius to get the diameter, then use C = πd.'), steps: first.concat(main), traps };
});
add('y8-stdform', 8, 'Number', 'Standard form', ['Standard form is A × 10ⁿ where 1 ≤ A &lt; 10.', 'Big numbers have positive powers: 34 000 = 3.4 × 10⁴.', 'Small numbers have negative powers: 0.0052 = 5.2 × 10⁻³.', 'The power counts how many places the decimal point moves.'], () => {
  const m = int(11, 99) / 10, e = pick([-6, -5, -4, -3, -2, 3, 4, 5, 6, 7, 8]), val = r9(m * 10 ** e);
  if (rand() < .55) return { type: 'stdform', q: 'Write ' + F(val) + ' in standard form.', a: [m, e], show: F(m) + ' × ' + sup(10, F(e)), fmt: 'e.g. 3.4 x 10^5', hint: 'Put the point after the first non-zero digit, then count how far it moved.', plan: 'Make a number between 1 and 10, then count how far the point moved.', steps: ['Put the point after the first non-zero digit: A = ' + F(m) + '.' + W('In standard form the first number must be between 1 and 10.'), 'From ' + F(val) + ' to ' + F(m) + ' the point moves ' + Math.abs(e) + ' places ' + (e > 0 ? 'left' : 'right') + ', so the power is ' + F(e) + '.' + W(e > 0 ? 'It is a big number, so the power is positive.' : 'It is less than 1, so the power is negative.'), 'Answer: <b>' + F(m) + ' × ' + sup(10, F(e)) + '</b>.'], traps: [{ v: [m, -e], msg: (e > 0 ? 'Big numbers have POSITIVE powers.' : 'Small numbers (less than 1) have NEGATIVE powers.'), tag: 'stdform' }] };
  return { q: 'Write ' + F(m) + ' × ' + sup(10, F(e)) + ' as an ordinary number.', a: val, hint: e > 0 ? 'Move the point ' + e + ' places right.' : 'Move the point ' + -e + ' places left.', plan: 'The power tells you how many places to move the decimal point.', steps: ['The power is ' + F(e) + ', so move the decimal point ' + Math.abs(e) + ' places ' + (e > 0 ? 'right' : 'left') + '.' + W(e > 0 ? 'Each × 10 moves every digit one place bigger.' : 'A negative power means ÷ 10 each time, making it smaller.'), 'Fill any gaps with zeros: <b>' + F(val) + '</b>.' + W('Zeros hold the digits in their correct places.')], traps: [{ v: r9(m * 10 ** -e), msg: 'Wrong direction: a ' + (e > 0 ? 'positive power makes it bigger' : 'negative power makes it smaller') + '.', tag: 'stdform' }] };
});
add('y8-prob', 8, 'Probability', 'Probability', ['Probability = number of ways it can happen ÷ total outcomes.', 'This works because every outcome is equally likely.', 'Probabilities go from 0 (impossible) to 1 (certain).', 'P(not A) = 1 − P(A).'], () => {
  const r = int(1, 8), b = int(1, 8), g = int(1, 6), n = r + b + g, v = int(0, 2);
  const simpStep = (t, d) => gcd(t, d) > 1 ? ['Simplify: divide top and bottom by ' + gcd(t, d) + ': <b>' + sfr(t, d) + '</b>.' + W('Same value, smaller numbers.')] : [];
  const fin = (t, d) => gcd(t, d) > 1 ? fr(t, d) : '<b>' + fr(t, d) + '</b>';
  if (v === 0) return { type: 'frac', q: 'A bag has ' + r + ' red, ' + b + ' blue and ' + g + ' green counters. One is picked at random. What is the probability it is red?', a: [r, n], show: sfr(r, n), fmt: 'fraction like 3/10', hint: 'How many counters are there altogether?', plan: 'Count the red counters and the total, then write red over total.', steps: ['Total: ' + r + ' + ' + b + ' + ' + g + ' = ' + n + ' counters.' + W('Each counter is equally likely to be picked.'), 'There ' + (r === 1 ? 'is 1 red' : 'are ' + r + ' red') + ', so P(red) = ' + fin(r, n) + '.' + W('Probability = ways it can happen ÷ total outcomes.')].concat(simpStep(r, n)) };
  if (v === 1) return { type: 'frac', q: 'A bag has ' + r + ' red, ' + b + ' blue and ' + g + ' green counters. What is the probability of NOT picking blue?', a: [n - b, n], show: sfr(n - b, n), fmt: 'fraction like 7/12', hint: 'Count everything that is not blue.', plan: 'Count the counters that are not blue, then write that over the total.', steps: ['Not blue: ' + r + ' red + ' + g + ' green = ' + (r + g) + '.' + W('Any colour except blue counts as a success.'), 'Total: ' + r + ' + ' + b + ' + ' + g + ' = ' + n + ', so P(not blue) = ' + fin(n - b, n) + '.' + W('Same as 1 − P(blue) = 1 − ' + b + '/' + n + '.')].concat(simpStep(n - b, n)) };
  const [desc, k, ways] = pick([['an even number', 3, '2, 4, 6'], ['a number greater than 4', 2, '5, 6'], ['a prime number', 3, '2, 3, 5'], ['a multiple of 3', 2, '3, 6'], ['a 6', 1, '6'], ['a number less than 3', 2, '1, 2']]);
  return { type: 'frac', q: 'A fair six-sided dice is rolled. What is the probability of rolling ' + desc + '?', a: [k, 6], show: sfr(k, 6), fmt: 'fraction like 1/2', hint: 'List the outcomes from 1 to 6 that work.', plan: 'List the outcomes that work, then put that number over 6.', steps: ['Outcomes that work: ' + ways + '. That is ' + k + ' out of 6.' + W(desc === 'a prime number' ? 'Remember 1 is not a prime number.' : 'Listing them stops you missing one or counting one twice.'), 'P = ' + fin(k, 6) + '.' + W('A fair dice gives each of the 6 numbers the same chance.')].concat(simpStep(k, 6)) };
});
add('y8-indices', 8, 'Algebra', 'Laws of indices', ['Multiplying: add the powers. x³ × x⁴ = x⁷.', 'Dividing: subtract the powers. x⁹ ÷ x² = x⁷.', 'Power of a power: multiply. (x³)² = x⁶.', 'Why: x³ × x⁴ = (x × x × x) × (x × x × x × x): 7 x’s.'], () => {
  const a = int(2, 9), b = int(2, 7), v = int(0, 2);
  if (v === 0) return { type: 'expr', q: 'Simplify ' + sup('<i>x</i>', a) + ' × ' + sup('<i>x</i>', b), a: 'x^' + (a + b), show: sup('x', a + b), fmt: 'type x^8 for x⁸', hint: 'Same base, multiplying → add the powers.', plan: 'Same letter multiplied, so add the powers.', steps: ['Add the powers: ' + a + ' + ' + b + ' = ' + (a + b) + '.' + W(a + ' x’s multiplied, times ' + b + ' more x’s, makes ' + (a + b) + ' x’s in total.'), 'Answer: <b>' + sup('x', a + b) + '</b>.'], traps: [{ expr: 'x^' + a * b, msg: 'When you multiply powers of the same base, ADD the indices.', tag: 'indices' }] };
  if (v === 1) { const big = a + b; return { type: 'expr', q: 'Simplify ' + sup('<i>x</i>', big) + ' ÷ ' + sup('<i>x</i>', b), a: 'x^' + a, show: sup('x', a), fmt: 'type x^5 for x⁵', hint: 'Dividing → subtract the powers.', plan: 'Same letter divided, so subtract the powers.', steps: ['Subtract the powers: ' + big + ' − ' + b + ' = ' + a + '.' + W(b + ' x’s on the bottom cancel with ' + b + ' of the ' + big + ' on top.'), 'Answer: <b>' + sup('x', a) + '</b>.'], traps: big % b === 0 ? [{ expr: 'x^' + big / b, msg: 'When you divide powers of the same base, SUBTRACT the indices.', tag: 'indices' }] : [] }; }
  return { type: 'expr', q: 'Simplify (' + sup('<i>x</i>', a) + ')' + '<sup>' + b + '</sup>', a: 'x^' + a * b, show: sup('x', a * b), fmt: 'type x^6 for x⁶', hint: 'Power of a power → multiply.', plan: 'A power of a power, so multiply the powers.', steps: ['Multiply the powers: ' + a + ' × ' + b + ' = ' + a * b + '.' + W('It means ' + b + ' lots of ' + sup('x', a) + ' multiplied: ' + b + ' groups of ' + a + ' x’s.'), 'Answer: <b>' + sup('x', a * b) + '</b>.'], traps: [{ expr: 'x^' + (a + b), msg: 'A power of a power: MULTIPLY the indices.', tag: 'indices' }] };
});
add('y8-speed', 8, 'Ratio', 'Speed, distance and time', ['Speed = distance ÷ time.', 'Distance = speed × time. Time = distance ÷ speed.', 'Use hours, because km/h means km per hour: 30 min = 0.5 h, 15 min = 0.25 h.'], () => {
  const s = int(3, 18) * 5, t = pick([0.5, 1.5, 2, 2.5, 3, 4, 0.25, 0.75]), d = s * t, v = int(0, 2), mins = t < 1 || t % 1, tm = mins ? (t * 60) + ' minutes' : t + ' hours';
  const conv = mins ? [tm + ' = ' + t * 60 + ' ÷ 60 = ' + F(t) + ' hours.' + W('The speed is in km per HOUR, so the time must be in hours.')] : [];
  if (v === 0) return { q: 'A car travels ' + F(d) + ' km in ' + tm + '. What is its average speed in km/h?', a: s, unit: 'km/h', hint: mins ? 'Change ' + tm + ' into hours first.' : 'Speed = distance ÷ time (in hours).', plan: 'Divide the distance by the time in hours.', steps: conv.concat(['Speed = distance ÷ time = ' + F(d) + ' ÷ ' + F(t) + ' = <b>' + s + ' km/h</b>.' + W('km/h means how many km are travelled in each hour.')]), traps: mins ? [{ v: rnd(d / (t * 60), 4), msg: 'Convert minutes to hours first: ' + tm + ' = ' + F(t) + ' h.', tag: 'units-time' }] : [] };
  if (v === 1) return { q: 'A cyclist rides at ' + s + ' km/h for ' + tm + '. How far do they go?', a: d, unit: 'km', hint: mins ? 'Change ' + tm + ' into hours first.' : 'Distance = speed × time.', plan: 'Multiply the speed by the time in hours.', steps: conv.concat(['Distance = speed × time = ' + s + ' × ' + F(t) + ' = <b>' + F(d) + ' km</b>.' + W(s + ' km in every hour, for ' + F(t) + ' hour' + (t === 1 ? '' : 's') + '.')]) };
  return { q: 'A train travels ' + F(d) + ' km at ' + s + ' km/h. How many hours does it take?', a: t, unit: 'hours', hint: 'Time = distance ÷ speed.', plan: 'Divide the distance by the speed.', steps: ['Time = distance ÷ speed = ' + F(d) + ' ÷ ' + s + ' = <b>' + F(t) + ' hours</b>' + (t % 1 ? ' (' + t * 60 + ' minutes)' : '') + '.' + W('Each hour covers ' + s + ' km, so count how many ' + s + ' km fit into ' + F(d) + ' km.')] };
});
add('y8-fracmixed', 8, 'Fractions', 'Multiplying and dividing fractions', ['Multiply: tops × tops, bottoms × bottoms.', 'Divide: keep the first, flip the second, change ÷ to ×.', 'Why flip? Dividing by ½ is the same as multiplying by 2.', 'Turn mixed numbers into improper fractions first.'], () => {
  let a, b, c, d; do { a = int(1, 7); b = int(a + 1, 9); c = int(1, 7); d = int(c + 1, 9); } while (gcd(a, b) > 1 || gcd(c, d) > 1); const div = rand() < .55;
  if (div) { const g = gcd(a * d, b * c); return { type: 'frac', simplest: true, q: fr(a, b) + ' ÷ ' + fr(c, d) + ' = ?<br><small>Simplest form.</small>', a: [a * d, b * c], show: sfr(a * d, b * c) + (a * d > b * c && sfr(a * d, b * c).includes('fr') ? ' = ' + mixed(a * d, b * c) : ''), fmt: 'fraction like 7/6', hint: 'Keep the first fraction, flip the second, and change ÷ to ×.', plan: 'Dividing by a fraction is the same as multiplying by it flipped over.', steps: ['Keep ' + fr(a, b) + ', change ÷ to ×, flip ' + fr(c, d) + ' to ' + fr(d, c) + ': ' + fr(a, b) + ' × ' + fr(d, c) + '.' + W('Dividing by ' + fr(c, d) + ' is the same as multiplying by ' + fr(d, c) + '.'), 'Multiply tops and bottoms: ' + k3fr(a + ' × ' + d, b + ' × ' + c) + ' = ' + (g > 1 ? fr(a * d, b * c) : '<b>' + fr(a * d, b * c) + '</b>') + '.' + W(g > 1 ? 'Tops times tops, bottoms times bottoms.' : 'No number divides top and bottom, so it is already simplest.')].concat(g > 1 ? ['Divide top and bottom by ' + g + ': <b>' + sfr(a * d, b * c) + '</b>.' + W('Simplest form: no number bigger than 1 divides top and bottom.')] : []), traps: [{ v: a * c / (b * d), msg: 'To divide, flip the SECOND fraction and multiply (keep, flip, change).', tag: 'fracdiv' }] }; }
  const w1 = int(1, 3), w2 = int(1, 2), N1 = w1 * b + a, N2 = w2 * d + c, g = gcd(N1 * N2, b * d), [sn, sd] = simp(N1 * N2, b * d);
  return { type: 'frac', simplest: true, q: w1 + fr(a, b) + ' × ' + w2 + fr(c, d) + ' = ?<br><small>Simplest form (improper or mixed).</small>', a: [N1 * N2, b * d], show: sfr(N1 * N2, b * d) + ' = ' + mixed(N1 * N2, b * d), fmt: 'e.g. 35/6 or 5 5/6', hint: 'Make them improper fractions first.', plan: 'Change both to improper fractions, multiply, then simplify.', steps: ['Improper fractions: ' + w1 + fr(a, b) + ' = ' + fr(N1, b) + ' and ' + w2 + fr(c, d) + ' = ' + fr(N2, d) + '.' + W('Each whole is ' + b + '/' + b + ', so the top is ' + w1 + ' × ' + b + ' + ' + a + ' = ' + N1 + '.'), 'Multiply tops and bottoms: ' + k3fr(N1 + ' × ' + N2, b + ' × ' + d) + ' = ' + fr(N1 * N2, b * d) + '.' + W('Tops times tops, bottoms times bottoms.'), (g > 1 ? 'Divide top and bottom by ' + g + ': <b>' + sfr(N1 * N2, b * d) + '</b>' : '<b>' + fr(N1 * N2, b * d) + '</b> is already in simplest form') + (sd > 1 ? ', which is ' + mixed(N1 * N2, b * d) + ' as a mixed number.' : '.') + W(g > 1 ? 'Simplest form: no number bigger than 1 divides top and bottom.' : 'No number bigger than 1 divides both ' + N1 * N2 + ' and ' + b * d + '.')] };
});

/* ===== Year 9 ===== */
add('y9-pythag', 9, 'Geometry', 'Pythagoras’ theorem', ['In a right-angled triangle: a² + b² = c², where c is the hypotenuse (longest side, opposite the right angle).', 'Why: the squares on the two short sides have the same total area as the square on the hypotenuse.', 'Finding the hypotenuse: square, ADD, square root.', 'Finding a shorter side: square, SUBTRACT, square root.'], () => {
  const triple = rand() < .4, k = int(1, 3), [p, q] = triple ? pick([[3, 4], [5, 12], [8, 15], [6, 8], [7, 24]]).map(x => x * k) : [int(3, 15), int(3, 15)], c = Math.hypot(p, q);
  if (rand() < .5) { const a = rnd(c, 1), S = p * p + q * q, exact = Number.isInteger(Math.sqrt(S)); return { q: 'Find the length of the hypotenuse <i>x</i>.' + (triple ? '' : '<br><small>Give your answer to 1 decimal place.</small>'), a, tol: 0.051, unit: 'cm', pic: rightTri(p + ' cm', q + ' cm', 'x'), hint: 'Square the two given sides, add, then square root.', plan: 'Square the two shorter sides, add them, then square root.', steps: ['x² = ' + p + '² + ' + q + '² = ' + p * p + ' + ' + q * q + ' = ' + S + '.' + W('x is the hypotenuse (opposite the right angle), so add the squares.'), 'x = √' + S + ' = ' + (exact ? '<b>' + F(Math.sqrt(S)) + ' cm</b>.' : F(rnd(c, 3)) + '… → <b>' + F(a) + ' cm</b> (1 d.p.).') + W('Square rooting undoes the squaring, giving x itself.')], traps: [{ v: p * p + q * q, msg: 'Don’t forget to square root at the end.', tag: 'pyth-root' }, { v: rnd(Math.sqrt(Math.abs(p * p - q * q)), 1), msg: 'For the hypotenuse you ADD the squares.', tag: 'pyth-sub' }] }; }
  const hyp = triple ? c : Math.max(p, q) + int(2, 6), leg = Math.min(p, q), a = rnd(Math.sqrt(hyp * hyp - leg * leg), 1), S = hyp * hyp - leg * leg, exact = Number.isInteger(Math.sqrt(S));
  return { q: 'Find the length of side <i>x</i>.<br><small>Give your answer to 1 decimal place.</small>', a, tol: 0.051, unit: 'cm', pic: rightTri('x', leg + ' cm', F(hyp) + ' cm'), hint: 'You want a shorter side: hyp² − other side².', plan: 'Square both known sides, subtract, then square root.', steps: ['The hypotenuse is ' + F(hyp) + ' cm, so x² = ' + F(hyp) + '² − ' + leg + '² = ' + F(hyp * hyp) + ' − ' + leg * leg + ' = ' + F(S) + '.' + W('x is a shorter side, so take ' + leg + '² away from the hypotenuse².'), 'x = √' + F(S) + ' = ' + (exact ? '<b>' + F(Math.sqrt(S)) + ' cm</b>.' : F(rnd(Math.sqrt(S), 3)) + '… → <b>' + F(a) + ' cm</b> (1 d.p.).') + W('Square rooting undoes the squaring. x must be shorter than ' + F(hyp) + ' cm.')], traps: [{ v: rnd(Math.sqrt(hyp * hyp + leg * leg), 1), msg: 'For a shorter side, SUBTRACT: a² = c² − b².', tag: 'pyth-sub' }, { v: rnd(hyp * hyp - leg * leg, 1), msg: 'Don’t forget to square root at the end.', tag: 'pyth-root' }] };
});
add('y9-expand2', 9, 'Algebra', 'Expanding double brackets', ['Multiply every term in the first bracket by every term in the second (FOIL or a grid).', '(x + 2)(x + 5) = x² + 5x + 2x + 10 = x² + 7x + 10.', 'Why four products? Each of the 2 terms meets each of the other 2: 2 × 2 = 4.', 'Watch the signs with negatives.'], () => {
  const a = nz(-9, 9), b = nz(-9, 9), hard = rand() < .3, p = hard ? int(2, 4) : 1;
  const r = ex([[p, '<i>x</i>²', 'x^2'], [a + p * b, '<i>x</i>', 'x'], [a * b, '', '']]), px = k3t(p, 'x');
  return { type: 'expr', noParens: true, q: 'Expand and simplify (' + ex([[p, '<i>x</i>', 'x'], [a, '', '']]).h + ')(' + ex([[1, '<i>x</i>', 'x'], [b, '', '']]).h + ')', a: r.a, show: r.h, fmt: 'type x² as x^2, e.g. x^2 + 7x + 10', hint: 'Four multiplications: First, Outer, Inner, Last.', plan: 'Multiply each term in the first bracket by each term in the second, then collect.', steps: ['First: ' + px + ' × x = ' + k3t(p, 'x²') + '. Outer: ' + px + ' × ' + P(b) + ' = ' + k3t(p * b, 'x') + '.' + W('The ' + px + ' from the first bracket multiplies both terms in the second.'), 'Inner: ' + P(a) + ' × x = ' + k3t(a, 'x') + '. Last: ' + P(a) + ' × ' + P(b) + ' = ' + F(a * b) + '.' + W('Then the ' + F(a) + ' multiplies both terms too.' + (a < 0 || b < 0 ? ' Watch the signs.' : '')), 'Collect the x terms: ' + F(p * b) + ' ' + k3pm(a) + ' = ' + F(a + p * b) + ', so <b>' + r.h + '</b>.' + W('The two middle terms are like terms, so they combine.')], traps: [{ expr: p + '*x^2+' + a * b, msg: 'You need all four multiplications — the two middle (x) terms are missing.', tag: 'expand2' }] };
});
add('y9-factorise', 9, 'Algebra', 'Factorising', ['Factorising is the reverse of expanding.', 'Take out the highest common factor: 6x + 9 = 3(2x + 3).', 'Quadratics x² + bx + c: find two numbers that multiply to c and add to b.', 'Why: (x + m)(x + n) expands to x² + (m + n)x + mn.'], () => {
  const v = int(0, 2);
  if (v === 0) { let k, a, b; do { k = int(2, 9); a = int(1, 7); b = nz(-9, 9); } while (gcd(a, b) !== 1); const e = ex([[k * a, '<i>x</i>', 'x'], [k * b, '', '']]), inside = ex([[a, 'x', 'x'], [b, '', '']]).h; return { type: 'expr', parens: true, outer: String(k), q: 'Factorise fully: ' + e.h, a: e.a, show: k + '(' + inside + ')', fmt: 'e.g. 3(2x + 3)', hint: 'What is the biggest number that divides ' + k * a + ' and ' + F(k * b) + '?', plan: 'Find the HCF of the numbers and take it outside a bracket.', steps: ['The HCF of ' + k * a + ' and ' + Math.abs(k * b) + ' is ' + k + '.' + W('It is the biggest number that divides both terms exactly.'), 'Divide each term by ' + k + ': ' + k3t(k * a, 'x') + ' ÷ ' + k + ' = ' + k3t(a, 'x') + ' and ' + F(k * b) + ' ÷ ' + k + ' = ' + F(b) + '.' + W('These go inside the bracket, so ' + k + ' × bracket gives back the original.'), 'Answer: <b>' + k + '(' + inside + ')</b>.' + W('Check by expanding: you get ' + e.h + ' again.')] }; }
  if (v === 1) { const k = int(1, 5), b = nz(-9, 9), e = ex([[k, '<i>x</i>²', 'x^2'], [k * b, '<i>x</i>', 'x']]), kx = (k > 1 ? k : '') + 'x', ans = kx + '(x ' + k3pm(b) + ')'; return { type: 'expr', parens: true, outer: (k > 1 ? k : '') + 'x', q: 'Factorise fully: ' + e.h, a: e.a, show: ans, fmt: 'e.g. x(x + 5)', hint: 'What do both terms have in common?', plan: 'Find everything both terms share, including x, and take it outside.', steps: ['Both terms contain ' + (k > 1 ? k + ' and ' : '') + 'x, so the common factor is ' + kx + '.' + W('Taking out the biggest common factor means it is factorised fully.'), 'Divide each term by ' + kx + ': ' + k3t(k, 'x²') + ' ÷ ' + kx + ' = x and ' + k3t(k * b, 'x') + ' ÷ ' + kx + ' = ' + F(b) + '.' + W('x² means x × x, so dividing by x leaves one x.'), 'Answer: <b>' + ans + '</b>.' + W('Check by expanding: you get ' + e.h + ' again.')] }; }
  let p, q; do { p = nz(-9, 9); q = nz(-9, 9); } while (p + q === 0 && rand() < .5); const e = ex([[1, '<i>x</i>²', 'x^2'], [p + q, '<i>x</i>', 'x'], [p * q, '', '']]), ans = '(x ' + k3pm(p) + ')(x ' + k3pm(q) + ')';
  return { type: 'expr', parens: true, q: 'Factorise ' + e.h, a: e.a, show: ans, fmt: 'e.g. (x + 2)(x + 3)', hint: 'Two numbers that multiply to ' + F(p * q) + ' and add to ' + F(p + q) + '.', plan: 'Find two numbers that multiply to the number term and add to the x number.', steps: ['Look for two numbers that multiply to ' + F(p * q) + ' and add to ' + F(p + q) + '.' + W('Expanding (x + m)(x + n) gives x² + (m + n)x + mn.'), F(p) + ' × ' + P(q) + ' = ' + F(p * q) + ' and ' + F(p) + ' + ' + P(q) + ' = ' + F(p + q) + '.' + W('Try factor pairs of ' + F(p * q) + ' until one pair adds to ' + F(p + q) + '.'), 'Answer: <b>' + ans + '</b>.' + W('Check by expanding the brackets.')] };
});
add('y9-simeq', 9, 'Algebra', 'Simultaneous equations', ['Two equations, two unknowns: find values that make BOTH true.', 'Elimination: make one variable’s coefficients match, then add or subtract the equations.', 'Why: same signs → subtract, opposite signs → add, so that letter cancels to 0.', 'Substitute back to find the other variable. Check in both equations.'], () => {
  let a1, b1, a2, b2; do { a1 = int(1, 5); b1 = nz(-4, 5); a2 = int(1, 5); b2 = nz(-4, 5); } while (a1 * b2 - a2 * b1 === 0 || (a1 === a2 && b1 === b2));
  const x = int(-4, 8), y = int(-4, 8), c1 = a1 * x + b1 * y, c2 = a2 * x + b2 * y;
  const e1 = ex([[a1, 'x', 'x'], [b1, 'y', 'y']]).h + ' = ' + F(c1), e2 = ex([[a2, 'x', 'x'], [b2, 'y', 'y']]).h + ' = ' + F(c2);
  const eq = (A, B, C) => ex([[A, 'x', 'x'], [B, 'y', 'y']]).h + ' = ' + F(C), Lm = lcm(Math.abs(b1), Math.abs(b2)), m1 = Lm / Math.abs(b1), m2 = Lm / Math.abs(b2), same = (b1 > 0) === (b2 > 0);
  const A1 = a1 * m1, C1 = c1 * m1, A2 = a2 * m2, C2 = c2 * m2, K = same ? A1 - A2 : A1 + A2, R = same ? C1 - C2 : C1 + C2;
  const st = [];
  if (m1 === 1 && m2 === 1) st.push('The y terms are already the same size: ' + k3t(b1, 'y') + ' and ' + k3t(b2, 'y') + '.' + W('Matching y terms means one step can get rid of y.'));
  else st.push([m1 > 1 ? 'Multiply the first equation by ' + m1 + ': ' + eq(A1, b1 * m1, C1) + '.' : '', m2 > 1 ? 'Multiply the second by ' + m2 + ': ' + eq(A2, b2 * m2, C2) + '.' : ''].filter(Boolean).join(' ') + W('Multiply every term. Now both y terms are ' + Lm + ' y’s in size.'));
  st.push((same ? 'Subtract: (' + F(A1) + ' − ' + P(A2) + ')x = ' + F(C1) + ' − ' + P(C2) : 'Add: (' + F(A1) + ' + ' + P(A2) + ')x = ' + F(C1) + ' + ' + P(C2)) + ', so ' + k3t(K, 'x') + ' = ' + F(R) + '.' + W(same ? 'The y terms have the same sign, so subtracting cancels them.' : 'The y terms have opposite signs, so adding cancels them.'));
  st.push((K === 1 ? 'So x = ' : 'Divide by ' + F(K) + ': x = ') + '<b>' + F(x) + '</b>.' + W(K === 1 ? 'Only x is left on the left-hand side.' : k3t(K, 'x') + ' means ' + F(K) + ' × x, so divide to undo it.'));
  st.push('Substitute x = ' + F(x) + ' into the first equation: ' + F(a1 * x) + ' ' + (b1 < 0 ? '− ' : '+ ') + k3t(Math.abs(b1), 'y') + ' = ' + F(c1) + ', so ' + (b1 === 1 ? '' : k3t(b1, 'y') + ' = ' + F(b1 * y) + ' and ') + 'y = <b>' + F(y) + '</b>.' + W(F(a1) + ' × ' + P(x) + ' = ' + F(a1 * x) + '. Then solve for y as normal.'));
  st.push('Check in the second: ' + F(a2) + ' × ' + P(x) + ' + ' + P(b2) + ' × ' + P(y) + ' = ' + F(c2) + ' ✓' + W('Both equations must be true at the same time.'));
  return { type: 'multi', parts: ['x =', 'y ='], q: 'Solve the simultaneous equations:<br>' + e1 + '<br>' + e2, a: [x, y], show: 'x = ' + F(x) + ', y = ' + F(y), hint: 'Can you make the number of y’s the same in both equations?', plan: 'Make the y terms match, add or subtract to remove y, then find x and y.', steps: st };
});
add('y9-linear', 9, 'Algebra', 'Straight-line graphs', ['y = mx + c: m is the gradient (steepness), c is the y-intercept.', 'Gradient = change in y ÷ change in x: how far up for each 1 across.', 'A point is on the line if its coordinates make the equation true.'], () => {
  const m = nz(-5, 6), c = int(-8, 9), v = int(0, 2), x1 = int(-3, 3), x2 = x1 + int(1, 5), y1 = m * x1 + c, y2 = m * x2 + c, eq = ex([[m, '<i>x</i>', 'x'], [c, '', '']]);
  if (v === 0) return { q: 'Find the gradient of the line through (' + F(x1) + ', ' + F(y1) + ') and (' + F(x2) + ', ' + F(y2) + ').', a: m, hint: 'Change in y ÷ change in x.', plan: 'Gradient = how far up (or down) divided by how far across.', steps: ['Change in y: ' + F(y2) + ' − ' + P(y1) + ' = ' + F(y2 - y1) + '.' + W('How far the line goes ' + (m < 0 ? 'down' : 'up') + ' between the two points.'), 'Change in x: ' + F(x2) + ' − ' + P(x1) + ' = ' + F(x2 - x1) + '.' + W('How far across, taking the points in the same order.'), 'Gradient = ' + F(y2 - y1) + ' ÷ ' + F(x2 - x1) + ' = <b>' + F(m) + '</b>.' + W(m < 0 ? 'Negative because the line goes down as x increases.' : 'The line goes up ' + F(m) + ' for every 1 across.')], traps: [{ v: (x2 - x1) / (y2 - y1), msg: 'Gradient is change in y ÷ change in x (up over across).', tag: 'inverse' }] };
  if (v === 1) return { type: 'expr', q: 'Find the equation of the line through (' + F(x1) + ', ' + F(y1) + ') and (' + F(x2) + ', ' + F(y2) + ').', a: eq.a, show: 'y = ' + eq.h, fmt: 'y = mx + c, e.g. y = 3x − 2', hint: 'Find the gradient, then substitute a point to find c.', plan: 'Find the gradient m, then use one point to find c.', steps: ['Gradient m = (' + F(y2) + ' − ' + P(y1) + ') ÷ (' + F(x2) + ' − ' + P(x1) + ') = ' + F(y2 - y1) + ' ÷ ' + F(x2 - x1) + ' = ' + F(m) + '.' + W('Change in y ÷ change in x.'), 'Put (' + F(x1) + ', ' + F(y1) + ') into y = mx + c: ' + F(y1) + ' = ' + F(m) + ' × ' + P(x1) + ' + c = ' + F(m * x1) + ' + c.' + W('The point is on the line, so its x and y fit the equation.'), 'c = ' + F(y1) + ' − ' + P(m * x1) + ' = ' + F(c) + ', so <b>y = ' + eq.h + '</b>.' + W(m * x1 === 0 ? 'Nothing to undo: c is already on its own.' : m * x1 < 0 ? 'Add ' + F(-m * x1) + ' to both sides to get c on its own.' : 'Take ' + F(m * x1) + ' from both sides to get c on its own.')] };
  const px = int(-3, 4), on = rand() < .5, py = m * px + c + (on ? 0 : nz(-3, 3)), yv = m * px + c;
  return mc('Is the point (' + F(px) + ', ' + F(py) + ') on the line y = ' + eq.h + '?', on ? 'Yes' : 'No', ['Yes', 'No'], { hint: 'Substitute x = ' + F(px) + '.', plan: 'Put the x value into the equation and see if you get the right y.', steps: ['When x = ' + F(px) + ': y = ' + F(m) + ' × ' + P(px) + (c ? ' ' + k3pm(c) : '') + ' = ' + F(yv) + '.' + W('The line’s equation tells you the y value for any x.'), on ? 'The point also has y = ' + F(py) + '. That matches, so <b>yes</b>.' + W('Both coordinates fit the equation, so the point is on the line.') : 'The point has y = ' + F(py) + ', not ' + F(yv) + ', so <b>no</b>.' + W('It is ' + Math.abs(py - yv) + ' ' + (py > yv ? 'above' : 'below') + ' the line at that x.')] });
});
add('y9-compound', 9, 'Ratio', 'Compound interest and depreciation', ['Compound interest: interest is added each year, then earns interest itself.', 'Amount = P × (multiplier)ⁿ. For 4% interest the multiplier is 1.04 (104%).', 'Depreciation of 15% a year: multiplier 0.85, because 85% of the value is left.'], () => {
  const P0 = pick([500, 800, 1000, 1200, 2000, 2500, 5000]), r = pick([2, 3, 4, 5, 1.5, 2.5, 6]), n = int(2, 6), dep = rand() < .3, rr = dep ? pick([10, 15, 20, 25]) : r, m = 1 + (dep ? -rr : rr) / 100, a = rnd(P0 * m ** n, 2);
  const base = dep ? P0 * 10 : P0, fin = dep ? P0 * 10 * m ** n : a;
  return { q: dep ? 'A car worth £' + F(P0 * 10) + ' loses ' + rr + '% of its value each year. What is it worth after ' + n + ' years?<br><small>Nearest penny.</small>' : '£' + F(P0) + ' is invested at ' + rr + '% compound interest per year. How much is in the account after ' + n + ' years?<br><small>Nearest penny.</small>', a: dep ? rnd(P0 * 10 * m ** n, 2) : a, tol: 0.011, unit: '£', hint: 'What decimal do you multiply by to ' + (dep ? 'lose ' : 'add ') + rr + '%?', plan: 'Find the yearly multiplier, then multiply by it once for every year.', steps: ['Multiplier: 100% ' + (dep ? '− ' : '+ ') + rr + '% = ' + F(100 + (dep ? -rr : rr)) + '% = ' + F(m) + '.' + W(dep ? 'Each year the car keeps ' + (100 - rr) + '% of its value.' : 'Each year you keep all your money plus ' + rr + '% extra.'), 'Do this once for each of the ' + n + ' years: × ' + F(m) + sup('', n) + '.' + W(dep ? 'Each year it loses ' + rr + '% of the new, lower value.' : 'Each year’s interest earns interest too, so multiply again every year.'), '£' + F(base) + ' × ' + F(m) + sup('', n) + ' = <b>' + M(fin) + '</b>.' + W('Round to 2 decimal places: money is in pounds and pence.')], traps: [{ v: rnd((dep ? P0 * 10 : P0) * (1 + (dep ? -rr : rr) * n / 100), 2), msg: 'That is SIMPLE interest. Compound means multiply by ' + F(m) + ' each year: × ' + F(m) + '^' + n + '.', tag: 'compound' }] };
});
add('y9-prisms', 9, 'Measures', 'Volume and surface area', ['Volume of a prism = area of cross-section × length.', 'Why: the prism is the same cross-section stacked up all along its length.', 'Cylinder volume = πr²h.', 'Surface area = total area of all faces. Cuboid: 2(lw + lh + wh).'], () => {
  const v = int(0, 2);
  if (v === 0) { const l = int(2, 12), w = int(2, 8), h = int(2, 10), sa = 2 * (l * w + l * h + w * h); return { q: 'Find the total surface area of this cuboid.', a: sa, unit: 'cm²', pic: cuboid(l, w, h, l + ' cm', w + ' cm', h + ' cm'), hint: 'A cuboid has three pairs of matching faces.', plan: 'Find the area of each pair of matching faces, then add them up.', steps: ['Front and back: 2 × ' + l + ' × ' + h + ' = ' + 2 * l * h + ' cm².' + W('Opposite faces are identical, so each area counts twice.'), 'Top and bottom: 2 × ' + l + ' × ' + w + ' = ' + 2 * l * w + ' cm².' + W('These use the length and the width.'), 'Two sides: 2 × ' + w + ' × ' + h + ' = ' + 2 * w * h + ' cm².' + W('These use the width and the height.'), 'Total: ' + 2 * l * h + ' + ' + 2 * l * w + ' + ' + 2 * w * h + ' = <b>' + sa + ' cm²</b>.' + W('Surface area is all six faces added together.')], traps: [{ v: l * w * h, msg: 'That is the volume. Surface area adds up the area of every face.', tag: 'vol' }] }; }
  if (v === 1) { const b = int(2, 8) * 2, h = int(3, 10), L2 = int(4, 15); return { q: 'A triangular prism has a triangular cross-section with base ' + b + ' cm and height ' + h + ' cm. The prism is ' + L2 + ' cm long. Find its volume.', a: b * h / 2 * L2, unit: 'cm³', hint: 'Find the area of the triangle first.', plan: 'Find the area of the triangle end, then multiply by the length.', steps: ['Area of the triangle: ½ × ' + b + ' × ' + h + ' = ' + b * h / 2 + ' cm².' + W('A triangle is half of a rectangle with the same base and height.'), 'Volume = ' + b * h / 2 + ' × ' + L2 + ' = <b>' + b * h / 2 * L2 + ' cm³</b>.' + W('The same triangle is stacked all along the ' + L2 + ' cm length.')], traps: [{ v: b * h * L2, msg: 'The cross-section is a triangle — halve base × height.', tag: 'trihalf' }] }; }
  const r = int(2, 9), h = int(3, 15), a = rnd(Math.PI * r * r * h, 1);
  return { q: 'A cylinder has radius ' + r + ' cm and height ' + h + ' cm. Find its volume.<br><small>1 decimal place.</small>', a, tol: 0.051, unit: 'cm³', hint: 'Find the area of the circle at the end first.', plan: 'Find the area of the circle end, then multiply by the height.', steps: ['Area of the circle: π × ' + r + '² = π × ' + r * r + ' = ' + F(rnd(Math.PI * r * r, 3)) + '… cm².' + W('A cylinder’s cross-section is a circle, and its area is πr².'), 'Volume = π × ' + r * r + ' × ' + h + ' = ' + F(rnd(Math.PI * r * r * h, 3)) + '… → <b>' + F(a) + ' cm³</b> (1 d.p.).' + W('The circle is stacked up the ' + h + ' cm height. Round only at the end.')], traps: [{ v: rnd(2 * Math.PI * r * h, 1), msg: 'Volume uses the circle’s AREA (πr²), not circumference.', tag: 'circle-ac' }] };
});
add('y9-inequalities', 9, 'Algebra', 'Solving inequalities', ['Solve like an equation, keeping the inequality sign.', 'If you multiply or divide by a NEGATIVE number, flip the sign.', 'Why: 2 &lt; 3, but −2 &gt; −3. Multiplying by −1 swaps which is bigger.', 'x &gt; 3 means bigger than 3; x ≥ 3 includes 3.'], () => {
  const a = pick([2, 3, 4, 5, -2, -3, -4]), x = int(-5, 8), b = nz(-10, 10), op = pick(['<', '>', '≤', '≥']), c = a * x + b, flip = { '<': '>', '>': '<', '≤': '≥', '≥': '≤' }, fop = a < 0 ? flip[op] : op;
  const tv = fop === '>' || fop === '≥' ? x + 1 : x - 1;
  return { type: 'ineq', q: 'Solve ' + ex([[a, '<i>x</i>', 'x'], [b, '', '']]).h + ' ' + op + ' ' + F(c), a: { op: fop, v: x }, show: 'x ' + fop + ' ' + F(x), fmt: 'e.g. x > 3 (type >= or <= for ≥ ≤)', hint: a < 0 ? 'Solve it like an equation, but you will divide by a negative — what happens to the sign?' : 'Solve it like an equation. What do you undo first?', plan: 'Solve it like an equation, but flip the sign if you divide by a negative.', steps: [(b < 0 ? 'Add ' + -b + ' to' : 'Subtract ' + b + ' from') + ' both sides: ' + k3t(a, 'x') + ' ' + k3op(op) + ' ' + F(c - b) + '.' + W('Adding or subtracting never changes the direction of the sign.'), 'Divide both sides by ' + F(a) + (a < 0 ? ' and FLIP the sign' : '') + ': <b>x ' + k3op(fop) + ' ' + F(x) + '</b>.' + W(a < 0 ? 'Dividing by a negative swaps which side is bigger.' : 'Dividing by a positive number keeps the sign the same.'), 'Check with x = ' + F(tv) + ': ' + F(a) + ' × ' + P(tv) + ' ' + k3pm(b) + ' = ' + F(a * tv + b) + ', which is ' + k3op(op) + ' ' + F(c) + ' ✓' + W('Any number in your answer should make the original true.')], traps: a < 0 ? [{ v: { op, v: x }, msg: 'When you divide by a negative number, flip the inequality sign.', tag: 'ineqflip' }] : [] };
});
add('y9-rearrange', 9, 'Algebra', 'Changing the subject of a formula', ['Treat it like solving an equation: undo operations around the letter you want.', 'Do the same to both sides, so the formula stays true.', 'Undo in reverse order: + and − first, then × and ÷.', 'y = 3x + 2 → x = (y − 2) / 3.'], () => {
  const f = pick([
    () => { const a = int(2, 9), b = nz(-9, 9), ans = '(y ' + (b < 0 ? '+ ' + -b : '− ' + b) + ') / ' + a; return ['y = ' + ex([[a, '<i>x</i>', 'x'], [b, '', '']]).h, 'x', '(y' + (b < 0 ? '+' + -b : '-' + b) + ')/' + a, ans, [(b < 0 ? 'Add ' + -b + ' to' : 'Subtract ' + b + ' from') + ' both sides: y ' + (b < 0 ? '+ ' + -b : '− ' + b) + ' = ' + a + 'x.' + W('The ' + k3pm(b) + ' is done to x last, so undo it first.'), 'Divide both sides by ' + a + ': <b>x = ' + ans + '</b>.' + W(a + 'x means ' + a + ' × x, and dividing undoes multiplying.')], 'What is done to x last? Undo that first.', 'Undo the ' + k3pm(b) + ', then undo the × ' + a + '.']; },
    () => ['v = u + at', 't', '(v-u)/a', '(v − u) / a', ['Subtract u from both sides: v − u = at.' + W('u is added on, so subtracting it leaves the at term alone.'), 'Divide both sides by a: <b>t = (v − u) / a</b>.' + W('at means a × t, so dividing by a undoes it.')], 'First get the term with t in it on its own.', 'Get the at term alone, then divide by a.'],
    () => ['A = lw', 'w', 'A/l', 'A / l', ['Divide both sides by l: <b>w = A / l</b>.' + W('lw means l × w, and dividing by l undoes multiplying by l.')], 'What is w multiplied by?', 'Undo the multiplication by l.'],
    () => ['P = 2l + 2w', 'l', '(P-2*w)/2', '(P − 2w) / 2', ['Subtract 2w from both sides: P − 2w = 2l.' + W('2w is added on, so subtracting it leaves the l term alone.'), 'Divide both sides by 2: <b>l = (P − 2w) / 2</b>.' + W('2l means 2 × l, so dividing by 2 undoes it.')], 'First get the term with l in it on its own.', 'Get 2l alone, then divide by 2.'],
    () => ['y = mx + c', 'x', '(y-c)/m', '(y − c) / m', ['Subtract c from both sides: y − c = mx.' + W('The + c is done to x last, so undo it first.'), 'Divide both sides by m: <b>x = (y − c) / m</b>.' + W('mx means m × x, so dividing by m undoes it.')], 'What is added to the mx term? Undo that first.', 'Undo the + c, then undo the × m.'],
    () => ['s = d / t', 'd', 's*t', 'st', ['Multiply both sides by t: <b>d = st</b>.' + W('d / t means d ÷ t, and multiplying by t undoes dividing by t.')], 'What is d divided by?', 'Undo the division by t.']
  ])();
  return { type: 'expr', q: 'Make <i>' + f[1] + '</i> the subject of ' + f[0].replace(/([a-zA-Z])/g, '<i>$1</i>').replace(/<i>i<\/i>/g, 'i'), a: f[2], show: f[1] + ' = ' + f[3], fmt: 'e.g. ' + f[1] + ' = (y − 2)/3', hint: f[5], plan: f[6], steps: f[4] };
});
add('y9-angles', 9, 'Geometry', 'Parallel lines and polygons', ['Alternate angles (Z) are equal. Corresponding angles (F) are equal.', 'Co-interior angles (C) add up to 180°.', 'Interior angles of an n-sided polygon add to (n − 2) × 180°: it splits into n − 2 triangles.', 'Exterior angles of any polygon add up to 360°.'], () => {
  const v = int(0, 3);
  if (v === 0) {
    const a = int(35, 145), kind = pick(['alternate', 'corresponding', 'co-interior']), ans = kind === 'co-interior' ? 180 - a : a, K = kind[0].toUpperCase() + kind.slice(1), shape = { alternate: 'Z', corresponding: 'F', 'co-interior': 'C' }[kind];
    return { q: 'Two parallel lines are crossed by a straight line. One angle is ' + a + '°. What is its ' + kind + ' angle?', a: ans, unit: '°', hint: 'Which letter shape do ' + kind + ' angles make: Z, F or C?', plan: kind === 'co-interior' ? 'Co-interior angles add to 180°, so take ' + a + '° from 180°.' : K + ' angles are equal, so the answer is the same angle.', steps: [K + ' angles make a ' + shape + ' shape between the parallel lines.' + W(kind === 'alternate' ? 'They are on opposite sides of the crossing line, inside the parallels.' : kind === 'corresponding' ? 'They are in matching positions at each parallel line.' : 'They are on the same side, between the parallel lines.'), (kind === 'co-interior' ? 'Co-interior angles add to 180°: 180 − ' + a + ' = ' : K + ' angles are equal: ') + '<b>' + ans + '°</b>.' + W(kind === 'co-interior' ? 'Each one matches the other’s neighbour on a straight line, so they make 180°.' : 'The crossing line cuts both parallel lines at the same slant, so the angles match.')], traps: [{ v: kind === 'co-interior' ? a : 180 - a, msg: kind === 'co-interior' ? 'Co-interior angles ADD to 180° (C-shape).' : K + ' angles are EQUAL.', tag: 'angsum' }] };
  }
  const [n, nm] = pick([[5, 'pentagon'], [6, 'hexagon'], [8, 'octagon'], [9, 'nonagon'], [10, 'decagon'], [12, 'dodecagon']]);
  if (v === 1) return { q: 'What is the sum of the interior angles of a ' + nm + '?', a: (n - 2) * 180, unit: '°', hint: 'How many sides does a ' + nm + ' have? Then use (n − 2) × 180.', plan: 'Split the polygon into triangles from one corner, then use 180° each.', steps: ['A ' + nm + ' has ' + n + ' sides, so it splits into ' + n + ' − 2 = ' + (n - 2) + ' triangles.' + W('Draw lines from one corner to every other corner.'), (n - 2) + ' × 180 = <b>' + (n - 2) * 180 + '°</b>.' + W('Each triangle’s angles add up to 180°.')], traps: [{ v: n * 180, msg: 'Use (n − 2) × 180: the polygon splits into n − 2 triangles.', tag: 'angsum' }] };
  if (v === 2) return { q: 'What is each interior angle of a regular ' + nm + '?', a: (n - 2) * 180 / n, unit: '°', hint: 'Start with the exterior angle: they add up to 360°.', plan: 'Find one exterior angle, then take it from 180°.', steps: ['A ' + nm + ' has ' + n + ' sides. Exterior angle = 360 ÷ ' + n + ' = ' + F(360 / n) + '°.' + W('Exterior angles add to 360°, and in a regular polygon they are equal.'), 'Interior = 180 − ' + F(360 / n) + ' = <b>' + F((n - 2) * 180 / n) + '°</b>.' + W('An interior and exterior angle sit together on a straight line.')], traps: [{ v: 360 / n, msg: 'That is the EXTERIOR angle. Interior = 180 − exterior.', tag: 'angsum' }] };
  return { q: 'Each exterior angle of a regular polygon is ' + F(360 / n) + '°. How many sides does it have?', a: n, hint: 'Exterior angles add to 360°.', plan: 'The exterior angles add to 360°, so divide 360 by one angle.', steps: ['360 ÷ ' + F(360 / n) + ' = <b>' + n + '</b> sides.' + W('All the exterior angles are equal and add up to 360°.'), 'Check: ' + n + ' × ' + F(360 / n) + ' = 360 ✓' + W('One exterior angle at each corner, and there are as many corners as sides.')] };
});

/* ===== Year 10 (GCSE) ===== */
// Calculator display for worked steps: rounded to dp places, with … only if digits were cut off.
const m3dots = (x, dp) => F(rnd(x, dp)) + (Math.abs(rnd(x, dp) - x) > 1e-9 ? '…' : '');
const m3fix = (x, d) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(d);
add('y10-trig', 10, 'Geometry', 'Trigonometry (SOH CAH TOA)', ['Label sides from the angle θ: Opposite, Adjacent, Hypotenuse.', 'sin θ = O/H, cos θ = A/H, tan θ = O/A.', 'It works because similar right-angled triangles always have the same side ratios for a given angle.', 'Finding an angle: use the inverse (sin⁻¹, cos⁻¹, tan⁻¹). Calculator in DEGREES mode.'], () => {
  const th = int(20, 70), R = th * Math.PI / 180;
  if (rand() < .3) {
    const O = int(3, 15), A = int(3, 15), deg = Math.atan(O / A) * 180 / Math.PI, ang = rnd(deg, 1);
    return { q: 'Find the angle <i>x</i>.<br><small>1 decimal place.</small>', a: ang, tol: 0.051, unit: '°', pic: rightTri(A + ' cm', O + ' cm', '', 'x'),
      hint: 'Label the two sides you know from angle x, then choose from SOH CAH TOA.',
      plan: 'Label the sides from x, pick the ratio, then use the inverse.',
      steps: ['From angle x: ' + O + ' cm is the Opposite, ' + A + ' cm is the Adjacent.' + W('Opposite faces the angle; adjacent is next to it but not the longest side.'),
        'O and A are both in TOA: tan x = ' + O + '/' + A + '.' + W('Pick the ratio that uses the two sides you know.'),
        'Undo tan with tan⁻¹: x = tan⁻¹(' + O + ' ÷ ' + A + ').' + W('tan⁻¹ (SHIFT then tan) turns a ratio back into an angle.'),
        'Type SHIFT tan ( ' + O + ' ÷ ' + A + ' ) = to get ' + m3dots(deg, 3) + ', so x = <b>' + m3fix(ang, 1) + '°</b>.' + W('Rounded to 1 decimal place, as the question asks.')] };
  }
  const known = pick(['O', 'A', 'H']), want = pick(['O', 'A', 'H'].filter(s => s !== known)), K = int(4, 20);
  const H = known === 'H' ? K : known === 'O' ? K / Math.sin(R) : K / Math.cos(R), O = H * Math.sin(R), A = H * Math.cos(R), val = { O, A, H }[want], a = rnd(val, 1);
  const ratio = (known + want).includes('H') ? ((known + want).includes('O') ? 'sin' : 'cos') : 'tan', name = { O: 'opposite', A: 'adjacent', H: 'hypotenuse' };
  const mult = (ratio === 'sin' && want === 'O') || (ratio === 'cos' && want === 'A') || (ratio === 'tan' && want === 'O');
  const lab = s => s === known ? K + ' cm' : s === want ? 'x' : '';
  const top = { sin: 'O', cos: 'A', tan: 'O' }[ratio], bot = { sin: 'H', cos: 'H', tan: 'A' }[ratio], sym = s => s === known ? K : 'x', word = { sin: 'SOH', cos: 'CAH', tan: 'TOA' }[ratio];
  return { q: 'Find the length <i>x</i>.<br><small>1 decimal place.</small>', a, tol: 0.051, unit: 'cm', pic: rightTri(lab('A'), lab('O'), lab('H'), th + '°'),
    hint: 'Label the sides from the ' + th + '° angle. Which ratio uses the ' + name[known] + ' and the ' + name[want] + '?',
    plan: 'Label the sides, pick SOH CAH TOA, then rearrange for x.',
    steps: ['From the ' + th + '° angle: ' + K + ' cm is the ' + name[known] + ' (' + known + ') and x is the ' + name[want] + ' (' + want + ').' + W('Opposite faces the angle, hypotenuse is the longest side, adjacent is next to the angle.'),
      known + ' and ' + want + ' are both in ' + word + ': ' + ratio + ' ' + th + '° = ' + top + '/' + bot + ' = ' + sym(top) + '/' + sym(bot) + '.' + W('Choose the ratio that links the side you know to the side you want.'),
      (mult ? 'Multiply both sides by ' + K + ': x = ' + K + ' × ' + ratio + ' ' + th + '°.' + W('x is on top of the fraction, so multiplying gets it on its own.') : 'Rearrange: x = ' + K + ' ÷ ' + ratio + ' ' + th + '°.' + W('x is on the bottom: multiply both sides by x, then divide by ' + ratio + ' ' + th + '°.')),
      'Type ' + K + (mult ? ' × ' : ' ÷ ') + ratio + ' ' + th + ' = into your calculator: ' + m3dots(val, 3) + ', so x = <b>' + m3fix(a, 1) + ' cm</b>.' + W('Rounded to 1 decimal place. Check your calculator is in degrees.')],
    traps: [{ v: rnd(mult ? K / ({ sin: Math.sin, cos: Math.cos, tan: Math.tan })[ratio](R) : K * ({ sin: Math.sin, cos: Math.cos, tan: Math.tan })[ratio](R), 1), msg: 'Check your rearranging: if ' + ratio + ' θ = top/bottom, then bottom = top ÷ ' + ratio + ' θ.', tag: 'trig-rearr' }] };
}, 'F/H');
add('y10-quadsolve', 10, 'Algebra', 'Solving quadratics by factorising', ['Rearrange to = 0, then factorise.', 'If two brackets multiply to 0, one of them must be 0. That is why we need “= 0”.', 'If (x − 3)(x + 5) = 0, then x = 3 or x = −5.', 'x² − 9 = (x + 3)(x − 3): difference of two squares.'], () => {
  if (rand() < .25) {
    const k = int(2, 12);
    return { type: 'multi', any: true, parts: ['x =', 'x ='], q: 'Solve ' + sup('<i>x</i>', 2) + ' − ' + k * k + ' = 0', a: [k, -k], show: 'x = ' + k + ' or x = −' + k,
      hint: 'Get x² on its own first, or use the difference of two squares.',
      plan: 'Get x² on its own, then square root, remembering both signs.',
      steps: ['Add ' + k * k + ' to both sides: ' + sup('x', 2) + ' = ' + k * k + '.' + W('Undo the − ' + k * k + ' so x² is on its own.'),
        'Square root both sides: x = ±√' + k * k + ' = ±' + k + '.' + W(k + ' × ' + k + ' = ' + k * k + ' and also −' + k + ' × −' + k + ' = ' + k * k + '.'),
        '<b>x = ' + k + ' or x = −' + k + '</b>.' + W('Check: ' + k + '² − ' + k * k + ' = 0 ✓')] };
  }
  let p, q; do { p = nz(-9, 9); q = nz(-9, 9); } while (p === q);
  const e = ex([[1, '<i>x</i>²', 'x^2'], [-(p + q), '<i>x</i>', 'x'], [p * q, '', '']]), br = r => '(x ' + (r > 0 ? '− ' + r : '+ ' + -r) + ')';
  return { type: 'multi', any: true, parts: ['x =', 'x ='], q: 'Solve ' + e.h + ' = 0', a: [p, q], show: 'x = ' + F(p) + ' or x = ' + F(q),
    hint: 'Find two numbers that multiply to ' + F(p * q) + ' and add to ' + F(-(p + q)) + '.',
    plan: 'Factorise into two brackets, then set each bracket equal to 0.',
    steps: ['Find two numbers that multiply to ' + F(p * q) + ' and add to ' + F(-(p + q)) + ': ' + F(-p) + ' and ' + F(-q) + '.' + W('They multiply to the number term and add to the x coefficient.'),
      'Factorise: ' + br(p) + br(q) + ' = 0.' + W('Expanding these brackets gives back ' + e.h.replace(/<[^>]+>/g, '') + '.'),
      'One bracket must be 0: ' + br(p).slice(1, -1) + ' = 0 or ' + br(q).slice(1, -1) + ' = 0.' + W('If two things multiply to make 0, one of them is 0.'),
      'So <b>x = ' + F(p) + ' or x = ' + F(q) + '</b>.' + W('Each answer has the opposite sign to the number in its bracket.')],
    traps: [{ v: [-p, -q], msg: 'Signs flip when you solve: if (x + 3) = 0 then x = −3.', tag: 'negsign' }] };
}, 'F/H');
add('y10-quadformula', 10, 'Algebra', 'The quadratic formula', ['For ax² + bx + c = 0: x = (−b ± √(b² − 4ac)) / 2a.', 'Work out the discriminant b² − 4ac first. If it is positive there are two solutions.', 'The formula comes from completing the square on ax² + bx + c = 0, so it always works.', 'Give both solutions.'], () => {
  let a, b, c, D; do { a = int(1, 4); b = nz(-9, 9); c = nz(-9, 9); D = b * b - 4 * a * c; } while (D <= 0 || Number.isInteger(Math.sqrt(D)));
  const r1 = rnd((-b + Math.sqrt(D)) / (2 * a), 2), r2 = rnd((-b - Math.sqrt(D)) / (2 * a), 2), e = ex([[a, '<i>x</i>²', 'x^2'], [b, '<i>x</i>', 'x'], [c, '', '']]);
  return { type: 'multi', any: true, tol: 0.006, parts: ['x =', 'x ='], q: 'Solve ' + e.h + ' = 0<br><small>Give your answers to 2 decimal places.</small>', a: [r1, r2], show: 'x = ' + F(r1) + ' or x = ' + F(r2),
    hint: 'Write down a, b and c (keep their signs), then work out b² − 4ac.',
    plan: 'Read off a, b and c, find b² − 4ac, then use the formula.',
    steps: ['Compare with ax² + bx + c = 0: a = ' + a + ', b = ' + F(b) + ', c = ' + F(c) + '.' + W('Keep the signs: a minus in front makes that number negative.'),
      'b² − 4ac = ' + P(b) + '² − 4 × ' + a + ' × ' + P(c) + ' = ' + b * b + ' − ' + P(4 * a * c) + ' = ' + D + '.' + W('Doing this part first keeps the formula tidy. Positive means two answers.'),
      'x = (−b ± √(b² − 4ac)) ÷ 2a = (' + F(-b) + ' ± √' + D + ') ÷ ' + 2 * a + '.' + W('−b is ' + F(-b) + ' because b is ' + F(b) + '; 2a = 2 × ' + a + ' = ' + 2 * a + '.'),
      'With +: ' + m3dots((-b + Math.sqrt(D)) / (2 * a), 4) + '  With −: ' + m3dots((-b - Math.sqrt(D)) / (2 * a), 4) + '  So <b>x = ' + m3fix(r1, 2) + ' or x = ' + m3fix(r2, 2) + '</b>.' + W('Type each into your calculator with brackets round the top, then round to 2 d.p.')] };
}, 'H');
add('y10-surds', 10, 'Number', 'Surds', ['√(ab) = √a × √b.', 'Simplify by finding a square factor: √72 = √36 × √2 = 6√2. The square part comes out as a whole number.', 'Like surds add like algebra: 2√3 + 5√3 = 7√3, just as 2x + 5x = 7x.'], () => {
  const m = pick([2, 3, 5, 6, 7, 10, 11]), v = int(0, 2);
  if (v === 0) {
    const k = int(2, 6), n = k * k * m;
    return { type: 'surd', q: 'Simplify √' + n, a: [k, m], show: k + '√' + m, fmt: 'e.g. 6√2 (type 6r2 or 6sqrt2)',
      hint: 'Find the biggest square number that divides ' + n + '.',
      plan: 'Split into a square number times something, then root the square.',
      steps: ['Biggest square factor of ' + n + ' is ' + k * k + ': ' + n + ' = ' + k * k + ' × ' + m + '.' + W(k * k + ' is a square number, so its root is a whole number.'),
        '√' + n + ' = √' + k * k + ' × √' + m + '.' + W('√(ab) = √a × √b lets you split the root.'),
        '√' + k * k + ' = ' + k + ', so √' + n + ' = <b>' + k + '√' + m + '</b>.' + W(m + ' has no square factor, so √' + m + ' cannot be simplified further.')] };
  }
  if (v === 1) {
    const k1 = int(1, 4), k2 = int(2, 5), s1 = (k1 > 1 ? k1 : '') + '√' + m;
    return { type: 'surd', q: 'Simplify √' + k1 * k1 * m + ' + √' + k2 * k2 * m, a: [k1 + k2, m], show: (k1 + k2) + '√' + m, fmt: 'e.g. 5√3 (type 5r3)',
      hint: 'Simplify each surd on its own first. Look for square factors.',
      plan: 'Simplify each surd so they share the same root, then add.',
      steps: [(k1 > 1 ? '√' + k1 * k1 * m + ' = √' + k1 * k1 + ' × √' + m + ' = ' + s1 : '√' + m + ' is already simplest') + '.' + (k1 > 1 ? W(k1 * k1 + ' is a square factor of ' + k1 * k1 * m + '.') : W(m + ' has no square factors.')),
        '√' + k2 * k2 * m + ' = √' + k2 * k2 + ' × √' + m + ' = ' + k2 + '√' + m + '.' + W(k2 * k2 + ' is a square factor of ' + k2 * k2 * m + '.'),
        s1 + ' + ' + k2 + '√' + m + ' = <b>' + (k1 + k2) + '√' + m + '</b>.' + W('Both are lots of √' + m + ', so add them like ' + k1 + 'x + ' + k2 + 'x.')] };
  }
  const k = int(2, 5), a1 = m * pick([1, 2, 3]), b1 = k * k * m * m / a1;
  if (!Number.isInteger(b1)) return { type: 'surd', q: 'Simplify √' + 4 * m, a: [2, m], show: '2√' + m, fmt: 'e.g. 2√3',
    hint: 'Look for a square number that goes into ' + 4 * m + '.',
    plan: 'Split into a square number times something, then root the square.',
    steps: [4 * m + ' = 4 × ' + m + ', and 4 is a square number.' + W('Its square root is a whole number, so it can come out.'),
      '√' + 4 * m + ' = √4 × √' + m + ' = <b>2√' + m + '</b>.' + W('√(ab) = √a × √b, and √4 = 2.')] };
  const prod = a1 * b1, s = Math.sqrt(prod);
  return { type: 'surd', q: 'Simplify √' + a1 + ' × √' + b1, a: [s, 1], show: F(s), fmt: 'a whole number or a surd like 3√2',
    hint: 'Multiplying surds: you can put both numbers under one root.',
    plan: 'Combine into one square root, then simplify it.',
    steps: ['√' + a1 + ' × √' + b1 + ' = √(' + a1 + ' × ' + b1 + ') = √' + prod + '.' + W('√a × √b = √(ab), so multiply the numbers inside.'),
      prod + ' = ' + s + ' × ' + s + ', so √' + prod + ' = <b>' + s + '</b>.' + W(prod + ' is a square number, so the answer is a whole number.')] };
}, 'H');
add('y10-proportion', 10, 'Ratio', 'Direct and inverse proportion', ['Direct: y = kx (double x, double y).', 'Inverse: y = k/x (double x, halve y).', 'k is the fixed link between x and y, so find it from the values you are given first.'], () => {
  const t = pick(['d', 'd2', 'i']), k = int(2, 9);
  if (t === 'd') {
    const x1 = int(2, 9); let x2; do x2 = int(2, 15); while (x2 === x1);
    return { q: '<i>y</i> is directly proportional to <i>x</i>. When x = ' + x1 + ', y = ' + k * x1 + '. Find y when x = ' + x2 + '.', a: k * x2,
      hint: 'Write y = kx and use the values you are given to find k first.',
      plan: 'Write y = kx, find k from the given pair, then use it.',
      steps: ['y = kx, so ' + k * x1 + ' = k × ' + x1 + '.' + W('Directly proportional means y is always the same multiple of x.'),
        'k = ' + k * x1 + ' ÷ ' + x1 + ' = ' + k + ', so y = ' + k + 'x.' + W('Divide to undo the × ' + x1 + '.'),
        'When x = ' + x2 + ': y = ' + k + ' × ' + x2 + ' = <b>' + k * x2 + '</b>.' + W('k never changes, so use it with the new x.')] };
  }
  if (t === 'd2') {
    const x1 = int(2, 5), x2 = int(2, 8);
    return { q: '<i>y</i> is directly proportional to <i>x</i>². When x = ' + x1 + ', y = ' + k * x1 * x1 + '. Find y when x = ' + x2 + '.', a: k * x2 * x2,
      hint: 'Write y = kx² and use the values you are given to find k first.',
      plan: 'Write y = kx², find k from the given pair, then use it.',
      steps: ['y = kx², so ' + k * x1 * x1 + ' = k × ' + x1 + '² = k × ' + x1 * x1 + '.' + W('Proportional to x² means y is always the same multiple of x².'),
        'k = ' + k * x1 * x1 + ' ÷ ' + x1 * x1 + ' = ' + k + ', so y = ' + k + 'x².' + W('Divide to undo the × ' + x1 * x1 + '.'),
        'When x = ' + x2 + ': y = ' + k + ' × ' + x2 + '² = ' + k + ' × ' + x2 * x2 + ' = <b>' + k * x2 * x2 + '</b>.' + W('Square the new x before multiplying by k.')],
      traps: [{ v: k * x1 * x2, msg: 'It is proportional to x² — square the new x value.', tag: 'inverse' }] };
  }
  const K = k * pick([12, 24, 36, 60]), x1 = pick(factorsOf(K).filter(f => f > 1 && f < 20)), x2 = pick(factorsOf(K).filter(f => f > 1 && f !== x1 && f < 40));
  return { q: '<i>y</i> is inversely proportional to <i>x</i>. When x = ' + x1 + ', y = ' + K / x1 + '. Find y when x = ' + x2 + '.', a: K / x2,
    hint: 'Write y = k/x. Multiply both sides by x to find k.',
    plan: 'Write y = k/x, find k = x × y, then divide k by the new x.',
    steps: ['y = k/x, so k = x × y = ' + x1 + ' × ' + K / x1 + ' = ' + K + '.' + W('Inversely proportional means x × y always gives the same number.'),
      'So y = ' + K + '/x.' + W('k stays fixed, so this formula works for any x.'),
      'When x = ' + x2 + ': y = ' + K + ' ÷ ' + x2 + ' = <b>' + F(K / x2) + '</b>.' + W(x2 > x1 ? 'x went up, so y went down, as expected.' : 'x went down, so y went up, as expected.')],
    traps: [{ v: r9(K / x1 / x1 * x2), msg: 'Inverse proportion: as x goes up, y goes DOWN. Use y = k/x.', tag: 'inverse' }] };
}, 'F/H');
add('y10-bounds', 10, 'Number', 'Error intervals and bounds', ['A measurement to the nearest unit could be half a unit either way, because anything nearer rounds to it.', '7.4 to 1 d.p.: 7.35 ≤ x &lt; 7.45.', 'Max of a sum = upper + upper; max of a difference = upper − lower.'], () => {
  const u = pick([1, 0.1, 10, 5, 0.5]), v = u * int(3, 90), lo = r9(v - u / 2), hi = r9(v + u / 2), upper = rand() < .5, name = u === 1 ? 'the nearest whole number' : u === 0.1 ? '1 decimal place' : 'the nearest ' + F(u);
  if (rand() < .7) return { q: 'A length is ' + F(v) + ' cm, correct to ' + name + '. What is the ' + (upper ? 'upper' : 'lower') + ' bound?', a: upper ? hi : lo, unit: 'cm',
    hint: 'It was rounded to the nearest ' + F(u) + '. How far either side could the real length be?',
    plan: 'Halve the rounding unit, then ' + (upper ? 'add it to' : 'subtract it from') + ' the value.',
    steps: [(u === 1 || u === 0.1 ? 'Correct to ' + name + ' means rounded to the nearest ' + F(u) + ' cm.' : 'The length was rounded to the nearest ' + F(u) + ' cm.') + W('This tells you the size of the rounding step.'),
      'Half of that: ' + F(u) + ' ÷ 2 = ' + F(u / 2) + ' cm.' + W('Anything within half a step of ' + F(v) + ' rounds to ' + F(v) + '.'),
      F(v) + (upper ? ' + ' : ' − ') + F(u / 2) + ' = <b>' + F(upper ? hi : lo) + ' cm</b>.' + W('Error interval: ' + F(lo) + ' ≤ length &lt; ' + F(hi) + '.')],
    traps: [{ v: r9(upper ? v + u : v - u), msg: 'Bounds are HALF a unit either side: ± ' + F(u / 2) + '.', tag: 'bounds' }] };
  const a = int(5, 20), b = int(3, 15);
  return { q: 'A rectangle measures ' + a + ' cm by ' + b + ' cm, each to the nearest cm. What is the upper bound of its perimeter?', a: 2 * (a + 0.5 + b + 0.5), unit: 'cm',
    hint: 'What is the longest each side could really be?',
    plan: 'Find the upper bound of each side, then work out the perimeter.',
    steps: ['To the nearest cm means up to 0.5 cm either way.' + W('Half of the 1 cm rounding step.'),
      'Upper bounds: ' + a + ' + 0.5 = ' + (a + 0.5) + ' cm and ' + b + ' + 0.5 = ' + (b + 0.5) + ' cm.' + W('The biggest sides give the biggest perimeter.'),
      'Perimeter = 2 × (' + (a + 0.5) + ' + ' + (b + 0.5) + ') = 2 × ' + (a + b + 1) + ' = <b>' + 2 * (a + b + 1) + ' cm</b>.' + W('A rectangle has two of each side.')],
    traps: [{ v: 2 * (a + b), msg: 'Use the UPPER bound of each side (half a cm more).', tag: 'bounds' }] };
}, 'F/H');
add('y10-reversepct', 10, 'Ratio', 'Reverse percentages', ['After a 20% increase the new amount is 120% of the original.', 'Original = new amount ÷ multiplier, because dividing undoes the multiplying.', 'Never take 20% off the new amount: 20% of the new amount is bigger than 20% of the original.'], () => {
  const p = pick([10, 15, 20, 25, 30, 40, 5, 12]), up = rand() < .55, orig = int(4, 60) * 5, m = 1 + (up ? p : -p) / 100, nw = r9(orig * m);
  return { q: 'After a ' + p + '% ' + (up ? 'increase' : 'decrease') + ', a price is £' + nw.toFixed(2) + '. What was the original price?', a: orig, tol: 0.005, unit: '£',
    hint: 'The original price is 100%. What percentage of it is £' + nw.toFixed(2) + '?',
    plan: 'Find the multiplier, then divide the new price by it.',
    steps: ['New price = 100% ' + (up ? '+' : '−') + ' ' + p + '% = ' + F(m * 100) + '% of the original, so the multiplier is ' + F(m) + '.' + W('The original is always 100%; the change is ' + (up ? 'added to' : 'taken from') + ' it.'),
      'Original × ' + F(m) + ' = £' + nw.toFixed(2) + '.' + W('Multiplying by ' + F(m) + ' is how the new price was made.'),
      'Original = £' + nw.toFixed(2) + ' ÷ ' + F(m) + ' = <b>' + M(orig) + '</b>.' + W('Dividing by the multiplier undoes it.'),
      'Check: ' + M(orig) + ' × ' + F(m) + ' = £' + nw.toFixed(2) + ' ✓' + W('Putting the answer back gives the new price, so it is right.')],
    traps: [{ v: rnd(nw * (1 - (up ? p : -p) / 100), 2), msg: 'Reverse percentages: DIVIDE by the multiplier — don’t take ' + p + '% of the new amount.', tag: 'reversepct' }] };
}, 'F/H');
add('y10-density', 10, 'Ratio', 'Density and pressure', ['Density = mass ÷ volume (g/cm³): the mass of each 1 cm³.', 'Pressure = force ÷ area (N/m²): the force on each 1 m².', 'Rearrange: mass = density × volume. The units tell you: g/cm³ means g ÷ cm³.'], () => {
  const d = pick([2, 2.5, 3, 7.8, 8, 0.8, 11.3, 1.2]), V = int(2, 40) * 5, mass = r9(d * V), v = int(0, 2);
  if (v === 0) return { q: 'A block has mass ' + F(mass) + ' g and volume ' + V + ' cm³. Find its density.', a: d, unit: 'g/cm³',
    hint: 'Look at the units g/cm³: which number goes on top?',
    plan: 'Use density = mass ÷ volume with the numbers given.',
    steps: ['Density = mass ÷ volume.' + W('Density is how many grams each 1 cm³ weighs.'),
      F(mass) + ' g ÷ ' + V + ' cm³ = <b>' + F(d) + ' g/cm³</b>.' + W('g ÷ cm³ gives the units g/cm³.')],
    traps: [{ v: r9(V / mass), msg: 'Density = MASS ÷ volume.', tag: 'inverse' }] };
  if (v === 1) return { q: 'A metal has density ' + F(d) + ' g/cm³. Find the mass of ' + V + ' cm³ of it.', a: mass, unit: 'g',
    hint: 'Density tells you the mass of 1 cm³. How many cm³ are there?',
    plan: 'Rearrange density = mass ÷ volume to mass = density × volume.',
    steps: ['Mass = density × volume.' + W('Each cm³ has a mass of ' + F(d) + ' g, and there are ' + V + ' of them.'),
      F(d) + ' × ' + V + ' = <b>' + F(mass) + ' g</b>.' + W('g/cm³ × cm³ leaves grams.')] };
  const Fo = int(2, 40) * 50, A = pick([0.5, 2, 4, 5, 2.5, 10]);
  return { q: 'A force of ' + F(Fo) + ' N acts on an area of ' + F(A) + ' m². Find the pressure.', a: Fo / A, unit: 'N/m²',
    hint: 'Look at the units N/m²: which number goes on top?',
    plan: 'Use pressure = force ÷ area with the numbers given.',
    steps: ['Pressure = force ÷ area.' + W('Pressure is the force pushing on each 1 m².'),
      F(Fo) + ' N ÷ ' + F(A) + ' m² = <b>' + F(Fo / A) + ' N/m²</b>.' + W(A < 1 ? 'Dividing by less than 1 makes it bigger: the force is concentrated.' : 'N ÷ m² gives the units N/m².')] };
}, 'F/H');
add('y10-probtree', 10, 'Probability', 'Combined events and tree diagrams', ['AND: multiply along the branches. You are taking a fraction of a fraction.', 'OR: add the outcomes that work.', 'Without replacement: the second pick has one fewer item.', 'At least one = 1 − P(none).'], () => {
  const r = int(2, 7), b = int(2, 7), n = r + b, v = int(0, 2);
  if (v === 0) return { type: 'frac', q: 'A bag has ' + r + ' red and ' + b + ' blue counters. A counter is taken, put back, then another is taken. What is the probability both are red?', a: [r * r, n * n], show: sfr(r * r, n * n), fmt: 'fraction like 9/49',
    hint: 'What is P(red) for one pick? “Red and red” needs which operation?',
    plan: 'Find P(red) for one pick, then multiply for red AND red.',
    steps: ['P(red) = ' + fr(r, n) + ' each time.' + W(r + ' red out of ' + n + ' counters. Putting it back keeps this the same.'),
      'P(red and red) = ' + fr(r, n) + ' × ' + fr(r, n) + '.' + W('AND means multiply along the branches.'),
      'Multiply tops and bottoms: ' + (gcd(r * r, n * n) > 1 ? fr(r * r, n * n) + ' = <b>' + sfr(r * r, n * n) + '</b>' : '<b>' + fr(r * r, n * n) + '</b>') + '.' + W(r + ' × ' + r + ' = ' + r * r + ' and ' + n + ' × ' + n + ' = ' + n * n + '.')],
    traps: [{ v: 2 * r / n, msg: 'AND means MULTIPLY along the branches, not add.', tag: 'probAnd' }] };
  if (v === 1) return { type: 'frac', q: 'A bag has ' + r + ' red and ' + b + ' blue counters. Two are taken WITHOUT replacement. What is the probability both are red?', a: [r * (r - 1), n * (n - 1)], show: sfr(r * (r - 1), n * (n - 1)), fmt: 'fraction like 1/6',
    hint: 'After one red is taken out, how many reds and how many counters are left?',
    plan: 'Find P(red) for each pick, changing the second, then multiply.',
    steps: ['First red: ' + fr(r, n) + '.' + W(r + ' red out of ' + n + ' counters.'),
      'Second red: ' + fr(r - 1, n - 1) + '.' + W('One red is gone and not put back: ' + (r - 1) + ' red out of ' + (n - 1) + '.'),
      fr(r, n) + ' × ' + fr(r - 1, n - 1) + ' = ' + (gcd(r * (r - 1), n * (n - 1)) > 1 ? fr(r * (r - 1), n * (n - 1)) + ' = <b>' + sfr(r * (r - 1), n * (n - 1)) + '</b>' : '<b>' + fr(r * (r - 1), n * (n - 1)) + '</b>') + '.' + W('Red AND red: multiply along the branches, then simplify.')],
    traps: [{ v: r * r / (n * n), msg: 'Without replacement: there is one fewer counter (and one fewer red) for the second pick.', tag: 'withoutrepl' }] };
  const [p1, q1] = pick([[1, 2], [1, 3], [2, 5], [3, 4], [1, 4], [3, 5]]), [p2, q2] = pick([[1, 2], [1, 6], [2, 3], [1, 5], [3, 10]]), none = (q1 - p1) * (q2 - p2), all = q1 * q2;
  return { type: 'frac', q: 'The probability that Sam is late is ' + fr(p1, q1) + '. The probability that it rains is ' + fr(p2, q2) + '. The events are independent. What is the probability that at least one of them happens?', a: [all - none, all], show: sfr(all - none, all), fmt: 'fraction like 7/12',
    hint: 'It is easier to find the chance that neither happens first.',
    plan: 'Find P(neither happens), then take it away from 1.',
    steps: ['P(not late) = 1 − ' + fr(p1, q1) + ' = ' + fr(q1 - p1, q1) + ', P(no rain) = 1 − ' + fr(p2, q2) + ' = ' + fr(q2 - p2, q2) + '.' + W('Happening and not happening always add up to 1.'),
      'P(neither) = ' + fr(q1 - p1, q1) + ' × ' + fr(q2 - p2, q2) + ' = ' + fr(none, all) + '.' + W('Not late AND no rain: independent, so multiply.'),
      'P(at least one) = 1 − ' + fr(none, all) + ' = ' + fr(all, all) + ' − ' + fr(none, all) + ' = ' + (gcd(all - none, all) > 1 ? fr(all - none, all) + ' = ' : '') + '<b>' + sfr(all - none, all) + '</b>.' + W('“At least one” is every outcome except “neither”.')],
    traps: [{ v: p1 / q1 + p2 / q2, msg: 'Adding double-counts when both happen. Use 1 − P(neither).', tag: 'probAnd' }] };
}, 'F/H');
add('y10-similar', 10, 'Geometry', 'Similar shapes', ['Similar shapes: same shape, every length multiplied by the scale factor k.', 'Areas are multiplied by k², because area is length × length.', 'Volumes are multiplied by k³, because volume is length × length × length.'], () => {
  const k = pick([2, 3, 4, 1.5, 2.5]), v = int(0, 2), s1 = int(2, 8) * 2, s2 = int(2, 9) * 2;
  if (v === 0) return { q: 'Two triangles are similar. A side of ' + s1 + ' cm on the small one matches a side of ' + F(s1 * k) + ' cm on the large one. Another side on the small one is ' + s2 + ' cm. Find the matching side on the large one.', a: s2 * k, unit: 'cm',
    hint: 'Use the pair of matching sides to find how many times bigger the large triangle is.',
    plan: 'Find the scale factor from matching sides, then multiply.',
    steps: ['Scale factor k = ' + F(s1 * k) + ' ÷ ' + s1 + ' = ' + F(k) + '.' + W('Large side ÷ matching small side tells you how many times bigger.'),
      'Large side = ' + s2 + ' × ' + F(k) + ' = <b>' + F(s2 * k) + ' cm</b>.' + W('Every length on the large triangle is ' + F(k) + ' times the small one.')] };
  const kk = pick([2, 3, 4]), A = int(3, 20);
  if (v === 1) return { q: 'Shape B is an enlargement of shape A with length scale factor ' + kk + '. Shape A has area ' + A + ' cm². Find the area of B.', a: A * kk * kk, unit: 'cm²',
    hint: 'Area uses two lengths multiplied together. What happens to each one?',
    plan: 'Square the length scale factor, then multiply the area by it.',
    steps: ['Area scale factor = ' + kk + '² = ' + kk * kk + '.' + W('Area is length × length, and both lengths are multiplied by ' + kk + '.'),
      'Area of B = ' + A + ' × ' + kk * kk + ' = <b>' + A * kk * kk + ' cm²</b>.' + W('Multiply the original area by the area scale factor.')],
    traps: [{ v: A * kk, msg: 'Area scale factor is the length scale factor SQUARED.', tag: 'sfarea' }] };
  return { q: 'Two similar cylinders have heights 5 cm and ' + 5 * kk + ' cm. The small one has volume ' + A * 10 + ' cm³. Find the volume of the large one.', a: A * 10 * kk ** 3, unit: 'cm³',
    hint: 'Find the length scale factor from the heights first.',
    plan: 'Find k from the heights, cube it, then multiply the volume.',
    steps: ['Length scale factor k = ' + 5 * kk + ' ÷ 5 = ' + kk + '.' + W('The heights are matching lengths.'),
      'Volume scale factor = ' + kk + '³ = ' + kk ** 3 + '.' + W('Volume is length × length × length, so k gets used three times.'),
      'Volume = ' + A * 10 + ' × ' + kk ** 3 + ' = <b>' + F(A * 10 * kk ** 3) + ' cm³</b>.' + W('Multiply the small volume by the volume scale factor.')],
    traps: [{ v: A * 10 * kk, msg: 'Volume scale factor is k CUBED.', tag: 'sfarea' }, { v: A * 10 * kk * kk, msg: 'That uses k². For volume, use k³.', tag: 'sfarea' }] };
}, 'F/H');
add('y10-sfcalc', 10, 'Number', 'Calculating with standard form', ['Multiply: multiply the numbers, ADD the powers (10² × 10³ = 10 × 10 × 10 × 10 × 10 = 10⁵).', 'Divide: divide the numbers, SUBTRACT the powers.', 'Then adjust so the first number is at least 1 and less than 10.'], () => {
  const a = int(2, 9), b = int(2, 9), m = int(-4, 8), n = int(-4, 8);
  if (rand() < .55) {
    let A = a * b, E = m + n; const adj = A >= 10; if (adj) { A /= 10; E += 1; }
    return { type: 'stdform', q: 'Work out (' + a + ' × ' + sup(10, F(m)) + ') × (' + b + ' × ' + sup(10, F(n)) + '). Give your answer in standard form.', a: [A, E], show: F(A) + ' × ' + sup(10, F(E)), fmt: 'e.g. 1.2 x 10^7',
      hint: 'Deal with the numbers and the powers of 10 separately.',
      plan: 'Multiply the numbers, add the powers, then tidy into standard form.',
      steps: ['Numbers: ' + a + ' × ' + b + ' = ' + a * b + '.' + W('You can multiply in any order, so group the plain numbers.'),
        'Powers: ' + sup(10, F(m)) + ' × ' + sup(10, F(n)) + ' = ' + sup(10, F(m) + ' + ' + P(n)) + ' = ' + sup(10, F(m + n)) + '.' + W('Multiplying powers of the same number: add the indices.'),
        adj ? a * b + ' is not less than 10, so write it as ' + F(A) + ' × 10: ' + F(A) + ' × 10 × ' + sup(10, F(m + n)) + ' = <b>' + F(A) + ' × ' + sup(10, F(E)) + '</b>.' + W('The extra × 10 adds 1 to the power.')
          : a * b + ' is already between 1 and 10, so the answer is <b>' + F(A) + ' × ' + sup(10, F(E)) + '</b>.' + W('Standard form needs the first number between 1 and 10.')] };
  }
  const big = a * b;
  return { type: 'stdform', q: 'Work out (' + F(big) + ' × ' + sup(10, F(m + n)) + ') ÷ (' + a + ' × ' + sup(10, F(m)) + '). Give your answer in standard form.', a: [b, n], show: b + ' × ' + sup(10, F(n)), fmt: 'e.g. 3 x 10^4',
    hint: 'Deal with the numbers and the powers of 10 separately.',
    plan: 'Divide the numbers, subtract the powers, then check the form.',
    steps: ['Numbers: ' + F(big) + ' ÷ ' + a + ' = ' + b + '.' + W('Divide the plain numbers on their own.'),
      'Powers: ' + sup(10, F(m + n)) + ' ÷ ' + sup(10, F(m)) + ' = ' + sup(10, F(m + n) + ' − ' + P(m)) + ' = ' + sup(10, F(n)) + '.' + W('Dividing powers of the same number: subtract the indices.'),
      b + ' is between 1 and 10, so the answer is <b>' + b + ' × ' + sup(10, F(n)) + '</b>.' + W('No adjusting needed: it is already in standard form.')] };
}, 'F/H');
add('y10-fracindices', 10, 'Number', 'Negative and fractional indices', ['x⁰ = 1, because x ÷ x = x¹⁻¹ = x⁰ and x ÷ x = 1.', 'Negative power = reciprocal: x⁻² = 1/x².', 'Fractional power = root: x^(1/2) = √x, x^(1/3) = ∛x.', 'x^(2/3) = (∛x)²: the bottom is the root, the top is the power.'], () => {
  const v = int(0, 4);
  if (v === 0) {
    const n = int(2, 10), p = pick([1, 2, 3].filter(e => n ** e <= 1000));
    return { type: 'frac', q: 'Evaluate ' + sup(n, '−' + p), a: [1, n ** p], show: fr(1, n ** p), fmt: 'fraction like 1/8',
      hint: 'What does a negative power mean? Think reciprocal.',
      plan: 'Turn the negative power into 1 over the positive power.',
      steps: [sup(n, '−' + p) + ' = 1 ÷ ' + sup(n, p) + '.' + W('Each power lower divides by ' + n + ', so ' + sup(n, '−1') + ' = ' + fr(1, n) + '.'),
        sup(n, p) + ' = ' + n ** p + ', so the answer is <b>' + fr(1, n ** p) + '</b>.' + W('The minus sign makes a reciprocal, not a negative number.')],
      traps: [{ v: -(n ** p), msg: 'A negative power does NOT make it negative — it means the reciprocal.', tag: 'indices' }] };
  }
  if (v === 1) {
    const k = int(2, 12);
    return { type: 'frac', q: 'Evaluate ' + sup(k * k, '1/2'), a: [k, 1], show: String(k), fmt: 'a number',
      hint: 'A power of ½ is a kind of root. Which one?',
      plan: 'A power of ½ means square root.',
      steps: [sup(k * k, '1/2') + ' = √' + k * k + '.' + W('Two halves make 1, so x^½ × x^½ = x. That is what √x does.'),
        '√' + k * k + ' = <b>' + k + '</b>.' + W(k + ' × ' + k + ' = ' + k * k + '.')],
      traps: [{ v: k * k / 2, msg: 'A power of ½ means square ROOT, not halve.', tag: 'indices' }] };
  }
  if (v === 2) {
    const k = int(2, 5), p = pick([1, 2]);
    return { type: 'frac', q: 'Evaluate ' + sup(k ** 3, p + '/3'), a: [k ** p, 1], show: String(k ** p), fmt: 'a number',
      hint: 'The bottom of the fraction (3) tells you which root to take.',
      plan: p === 2 ? 'Bottom 3 means cube root; top 2 means then square.' : 'A power of 1/3 means cube root.',
      steps: ['∛' + k ** 3 + ' = ' + k + '.' + W('The 3 on the bottom means cube root: ' + k + ' × ' + k + ' × ' + k + ' = ' + k ** 3 + '.'),
        p === 2 ? k + '² = <b>' + k * k + '</b>.' + W('The 2 on top means square it. Rooting first keeps the numbers small.') : 'The top is 1, so nothing more to do: <b>' + k + '</b>.' + W('Power 1 leaves the number unchanged.')] };
  }
  if (v === 3) {
    const n = int(2, 999);
    return { type: 'frac', q: 'Evaluate ' + sup(n, 0), a: [1, 1], show: '1', fmt: 'a number',
      hint: 'Think about ' + n + ' ÷ ' + n + ' using the index laws.',
      plan: 'Use the rule that any non-zero number to the power 0 is 1.',
      steps: [n + ' ÷ ' + n + ' = ' + sup(n, '1 − 1') + ' = ' + sup(n, 0) + '.' + W('Dividing powers: subtract the indices.'),
        'But ' + n + ' ÷ ' + n + ' = 1, so ' + sup(n, 0) + ' = <b>1</b>.' + W('Anything divided by itself is 1, so the power 0 must give 1.')],
      traps: [{ v: 0, msg: 'x⁰ = 1, not 0.', tag: 'indices' }] };
  }
  const a = int(2, 5), b = int(a + 1, 9), g = gcd(b * b, a * a);
  return { type: 'frac', q: 'Evaluate (' + fr(a, b) + ')<sup>−2</sup>', a: [b * b, a * a], show: sfr(b * b, a * a), fmt: 'fraction like 9/4',
    hint: 'A negative power means reciprocal. What is the reciprocal of a fraction?',
    plan: 'Flip the fraction to remove the minus, then square it.',
    steps: ['Flip: (' + fr(b, a) + ')².' + W('A negative power means reciprocal, and a fraction’s reciprocal is it upside down.'),
      'Square top and bottom: ' + b + '² = ' + b * b + ', ' + a + '² = ' + a * a + ', giving ' + (g > 1 ? fr(b * b, a * a) + ' = <b>' + sfr(b * b, a * a) + '</b>' : '<b>' + fr(b * b, a * a) + '</b>') + '.' + W('Squaring a fraction squares the top and the bottom.')] };
}, 'H');

/* ===== Year 11 (GCSE) ===== */
add('y11-quadseq', 11, 'Algebra', 'nth term of quadratic sequences', ['If the second difference is constant, the sequence is quadratic.', 'The coefficient of n² is half the second difference, because an² always has second difference 2a.', 'Subtract an² from each term; what is left is linear.'], () => {
  const a = int(1, 3), b = int(-5, 5), c = int(-6, 8), seq = [1, 2, 3, 4, 5].map(n => a * n * n + b * n + c), r = ex([[a, '<i>n</i>²', 'n^2'], [b, '<i>n</i>', 'n'], [c, '', '']]), d1 = seq.slice(1).map((x, i) => x - seq[i]);
  const left = seq.map((x, i) => F(x - a * (i + 1) ** 2)), lin = ex([[b, 'n', 'n'], [c, '', '']]).h;
  return { type: 'expr', q: 'Find the nth term of ' + seq.map(F).join(', ') + ', …', a: r.a, show: r.h, fmt: 'type n² as n^2, e.g. 2n^2 + 3n − 1',
    hint: 'Find the differences between terms, then the differences of those.',
    plan: 'Use the second difference for the n² part, then find the linear part.',
    steps: ['First differences: ' + d1.map(F).join(', ') + '. Second difference: ' + 2 * a + '.' + W('The second difference is constant, so the sequence is quadratic.'),
      'n² coefficient = ' + 2 * a + ' ÷ 2 = ' + a + '.' + W('An n² term with coefficient a always gives second difference 2a.'),
      'Subtract ' + (a > 1 ? a : '') + 'n² (' + [1, 2, 3, 4, 5].map(n => a * n * n).join(', ') + ') from each term: ' + left.join(', ') + '.' + W('Removing the n² part leaves the linear part bn + c.'),
      (b === 0 ? 'These are all ' + F(c) + ', so the linear part is ' + F(c) + '.' : 'These go up by ' + F(b) + ' each time; first term − difference = ' + F(b + c) + ' − ' + P(b) + ' = ' + F(c) + '. Linear part: ' + lin + '.') + W(b === 0 ? 'No change means no n term.' : 'Difference × n, then adjust so n = 1 gives the first term.'),
      'nth term: <b>' + r.h + '</b>.' + W('Check: n = 1 gives ' + F(seq[0]) + ', the first term ✓')] };
}, 'H');
add('y11-completesq', 11, 'Algebra', 'Completing the square', ['x² + bx + c = (x + b/2)² − (b/2)² + c.', 'Halve the x coefficient to go in the bracket, because (x + p)² = x² + 2px + p².', 'Take away the extra p² that the bracket adds.', 'The turning point of y = (x + p)² + q is (−p, q).'], () => {
  const p = nz(-6, 6), c = int(-10, 15), q = c - p * p, e = ex([[1, '<i>x</i>²', 'x^2'], [2 * p, '<i>x</i>', 'x'], [c, '', '']]), brk = '(x ' + (p < 0 ? '− ' + -p : '+ ' + p) + ')';
  return { type: 'expr', parens: true, square: true, q: 'Write ' + e.h + ' in the form (x + p)² + q', a: e.a, show: brk + '² ' + (q < 0 ? '− ' + -q : '+ ' + q), fmt: 'e.g. (x + 3)^2 − 4',
    hint: 'Halve the coefficient of x to find the number that goes in the bracket.',
    plan: 'Halve the x coefficient for the bracket, then fix the constant.',
    steps: ['Half of ' + F(2 * p) + ' is ' + F(p) + ', so use ' + brk + '².' + W('(x + p)² = x² + 2px + p², so halving 2p gives p.'),
      brk + '² = ' + ex([[1, 'x²', ''], [2 * p, 'x', ''], [p * p, '', '']]).h + '.' + W('This matches the x² and x terms, but adds an extra ' + p * p + '.'),
      'Constant: we need ' + F(c) + ', so ' + F(c) + ' − ' + p * p + ' = ' + F(q) + '.' + W('Take away the extra ' + p * p + ' and keep the original ' + F(c) + '.'),
      '<b>' + brk + '² ' + (q < 0 ? '− ' + -q : '+ ' + q) + '</b>.' + W('Expanding this gives back ' + e.h.replace(/<[^>]+>/g, '') + ' ✓')] };
}, 'H');
add('y11-recurring', 11, 'Number', 'Recurring decimals to fractions', ['Let x = the decimal.', 'Multiply by 10, 100… so the repeating part lines up.', 'Subtract: the identical repeating tails cancel out, leaving a whole number. Then solve for x.'], () => {
  const v = int(0, 2);
  if (v === 0) {
    const a = int(1, 8);
    return { type: 'frac', simplest: true, q: 'Write 0.' + rec(a) + ' as a fraction in its simplest form.', a: [a, 9], show: sfr(a, 9), fmt: 'fraction like 4/9',
      hint: 'Let x = 0.' + a + a + a + '… One digit repeats, so multiply by 10.',
      plan: 'Call it x, multiply by 10, subtract to cancel the repeats, solve.',
      steps: ['x = 0.' + a + a + a + '…, so 10x = ' + a + '.' + a + a + a + '…' + W('One digit repeats, so × 10 moves it one place and the tails line up.'),
        '10x − x: ' + a + '.' + a + a + a + '… − 0.' + a + a + a + '… gives 9x = ' + a + '.' + W('The repeating tails are identical, so they cancel.'),
        'Divide by 9: x = ' + (gcd(a, 9) > 1 ? fr(a, 9) + ' = <b>' + sfr(a, 9) + '</b>' : '<b>' + fr(a, 9) + '</b>') + '.' + W(gcd(a, 9) > 1 ? 'Divide top and bottom by ' + gcd(a, 9) + ' to simplify.' : a + ' and 9 share no common factor, so it is already simplest.')] };
  }
  if (v === 1) {
    let ab; do ab = int(10, 98); while (ab % 11 === 0);
    const g = gcd(ab, 99);
    return { type: 'frac', simplest: true, q: 'Write 0.' + rec(Math.floor(ab / 10)) + rec(ab % 10) + ' as a fraction in its simplest form.', a: [ab, 99], show: sfr(ab, 99), fmt: 'fraction like 3/11',
      hint: 'Two digits repeat. What should you multiply by so the repeats line up?',
      plan: 'Call it x, multiply by 100, subtract to cancel the repeats, solve.',
      steps: ['x = 0.' + ab + ab + '…, so 100x = ' + ab + '.' + ab + ab + '…' + W('Two digits repeat, so × 100 moves them two places to line up.'),
        '100x − x: 99x = ' + ab + '.' + W('The repeating tails are identical, so they cancel.'),
        'Divide by 99: x = ' + (g > 1 ? fr(ab, 99) + ' = <b>' + sfr(ab, 99) + '</b>' : '<b>' + fr(ab, 99) + '</b>') + '.' + W(g > 1 ? 'Divide top and bottom by ' + g + ' to simplify.' : ab + ' and 99 share no common factor, so it is already simplest.')] };
  }
  let a, b; do { a = int(1, 9); b = int(1, 9); } while (a === b);
  return { type: 'frac', simplest: true, q: 'Write 0.' + a + rec(b) + ' as a fraction in its simplest form.', a: [10 * a + b - a, 90], show: sfr(9 * a + b, 90), fmt: 'fraction like 1/6',
    hint: 'Only the ' + b + ' repeats. Find two multiples of x with the same repeating tail.',
    plan: 'Make 100x and 10x, which share a tail, then subtract.',
    steps: ['x = 0.' + a + b + b + b + '…' + W('Only the ' + b + ' repeats; the ' + a + ' is not part of the pattern.'),
      '100x = ' + a + b + '.' + b + b + b + '… and 10x = ' + a + '.' + b + b + b + '…' + W('Both now end in .' + b + b + b + '…, so the tails line up.'),
      '100x − 10x: 90x = ' + (10 * a + b) + ' − ' + a + ' = ' + (9 * a + b) + '.' + W('Subtracting cancels the identical tails.'),
      'Divide by 90: x = ' + (gcd(9 * a + b, 90) > 1 ? fr(9 * a + b, 90) + ' = <b>' + sfr(9 * a + b, 90) + '</b>' : '<b>' + fr(9 * a + b, 90) + '</b>') + '.' + W(gcd(9 * a + b, 90) > 1 ? 'Divide top and bottom by ' + gcd(9 * a + b, 90) + ' to simplify.' : (9 * a + b) + ' and 90 share no common factor, so it is already simplest.')] };
}, 'H');
add('y11-sinecos', 11, 'Geometry', 'Sine rule and cosine rule', ['Sine rule: a/sin A = b/sin B (use with a pair of opposite side and angle).', 'Cosine rule: a² = b² + c² − 2bc cos A (two sides and the angle between).', 'The cosine rule is Pythagoras with a correction for angles that are not 90°.', 'Area = ½ab sin C.'], () => {
  const v = int(0, 2);
  if (v === 0) {
    const b = int(4, 15), c = int(4, 15), A = int(30, 120), a2 = b * b + c * c - 2 * b * c * Math.cos(A * Math.PI / 180), a = rnd(Math.sqrt(a2), 1);
    return { q: 'In triangle ABC, AB = ' + c + ' cm, AC = ' + b + ' cm and angle BAC = ' + A + '°. Find BC.<br><small>1 decimal place.</small>', a, tol: 0.051, unit: 'cm',
      hint: 'You know two sides and the angle between them. Which rule fits?',
      plan: 'Two sides and the angle between: use the cosine rule, then square root.',
      steps: ['Angle A = ' + A + '° is between AB and AC, so use a² = b² + c² − 2bc cos A.' + W('The cosine rule needs two sides and the angle between them.'),
        'BC² = ' + b + '² + ' + c + '² − 2 × ' + b + ' × ' + c + ' × cos ' + A + '° = ' + b * b + ' + ' + c * c + ' − ' + 2 * b * c + ' × cos ' + A + '°.' + W('BC is opposite angle A, so it is the side on its own.'),
        'Type it into your calculator: BC² = ' + m3dots(a2, 3) + '.' + W(A > 90 ? 'cos of an obtuse angle is negative, so this adds on.' : 'Work it out in one go to avoid rounding errors.'),
        'BC = √' + m3dots(a2, 3) + ' = ' + m3dots(Math.sqrt(a2), 3) + ', so BC = <b>' + m3fix(a, 1) + ' cm</b>.' + W('The rule gives BC², so square root to get BC.')],
      traps: [{ v: rnd(a2, 1), msg: 'Remember to square root at the end.', tag: 'sinrule' }] };
  }
  if (v === 1) {
    const A = int(30, 80), B = int(30, 80), a = int(5, 15), b = rnd(a * Math.sin(B * Math.PI / 180) / Math.sin(A * Math.PI / 180), 1);
    return { q: 'In triangle ABC, angle A = ' + A + '°, angle B = ' + B + '° and BC = ' + a + ' cm. Find AC.<br><small>1 decimal place.</small>', a: b, tol: 0.051, unit: 'cm',
      hint: 'Which angle is opposite BC, and which is opposite AC?',
      plan: 'Match each side with its opposite angle, then use the sine rule.',
      steps: ['BC is opposite angle A, and AC is opposite angle B.' + W('The sine rule pairs each side with the angle facing it.'),
        'AC / sin ' + B + '° = ' + a + ' / sin ' + A + '°.' + W('You know a full pair (BC and A), so you can find AC.'),
        'AC = ' + a + ' × sin ' + B + '° ÷ sin ' + A + '°.' + W('Multiply both sides by sin ' + B + '° to get AC on its own.'),
        'Type ' + a + ' × sin ' + B + ' ÷ sin ' + A + ' = into your calculator: ' + m3dots(a * Math.sin(B * Math.PI / 180) / Math.sin(A * Math.PI / 180), 3) + ', so AC = <b>' + m3fix(b, 1) + ' cm</b>.' + W('Rounded to 1 decimal place.')] };
  }
  const a = int(5, 15), b = int(5, 15), C = int(25, 150), ar = rnd(0.5 * a * b * Math.sin(C * Math.PI / 180), 1);
  return { q: 'Two sides of a triangle are ' + a + ' cm and ' + b + ' cm, with ' + C + '° between them. Find the area.<br><small>1 decimal place.</small>', a: ar, tol: 0.051, unit: 'cm²',
    hint: 'There is no height given. Which area formula uses two sides and an angle?',
    plan: 'Use area = ½ab sin C with the two sides and the angle between.',
    steps: ['Area = ½ab sin C, with a = ' + a + ', b = ' + b + ', C = ' + C + '°.' + W('It is ½ × base × height, where the height is b sin C.'),
      '½ × ' + a + ' × ' + b + ' × sin ' + C + '°.' + W('C must be the angle between the two sides you use.'),
      'Type 0.5 × ' + a + ' × ' + b + ' × sin ' + C + ' = into your calculator: ' + m3dots(0.5 * a * b * Math.sin(C * Math.PI / 180), 3) + ', so area = <b>' + m3fix(ar, 1) + ' cm²</b>.' + W('Rounded to 1 decimal place.')],
    traps: [{ v: rnd(a * b * Math.sin(C * Math.PI / 180), 1), msg: 'Don’t forget the ½.', tag: 'trihalf' }] };
}, 'H');
add('y11-arcs', 11, 'Geometry', 'Arcs and sectors', ['A sector is a fraction θ/360 of the whole circle, because a full turn is 360°.', 'Arc length = θ/360 × πd.', 'Sector area = θ/360 × πr².'], () => {
  const r = int(3, 15), th = pick([30, 40, 45, 60, 72, 80, 100, 120, 135, 150, 210, 240, 270]), arc = rand() < .5, a = rnd(arc ? th / 360 * 2 * Math.PI * r : th / 360 * Math.PI * r * r, 1);
  return { q: 'A sector has radius ' + r + ' cm and angle ' + th + '°. Find the ' + (arc ? 'arc length' : 'area of the sector') + '.<br><small>1 decimal place.</small>', a, tol: 0.051, unit: arc ? 'cm' : 'cm²',
    hint: 'What fraction of a full circle is ' + th + '°?',
    plan: 'Find the full circle’s ' + (arc ? 'circumference' : 'area') + ', then take ' + th + '/360 of it.',
    steps: ['Fraction of the circle: ' + fr(th, 360) + (gcd(th, 360) > 1 ? ' = ' + sfr(th, 360) : '') + '.' + W('A full turn is 360°, so the sector is ' + th + ' out of 360.'),
      arc ? 'Full circumference = 2π × ' + r + ' = ' + F(rnd(2 * Math.PI * r, 3)) + '… cm.' + W('Circumference = πd, and the diameter is 2 × ' + r + '.') : 'Full area = π × ' + r + '² = ' + F(rnd(Math.PI * r * r, 3)) + '… cm².' + W('Area of a circle = πr², with radius ' + r + '.'),
      'Type ' + th + ' ÷ 360 × ' + (arc ? '2 × π × ' + r : 'π × ' + r + '²') + ' = into your calculator: ' + m3dots(arc ? th / 360 * 2 * Math.PI * r : th / 360 * Math.PI * r * r, 3) + ', so the ' + (arc ? 'arc length' : 'area') + ' is <b>' + m3fix(a, 1) + (arc ? ' cm' : ' cm²') + '</b>.' + W('Doing it in one go avoids rounding too early.')],
    traps: [{ v: rnd(arc ? th / 360 * Math.PI * r * r : th / 360 * 2 * Math.PI * r, 1), msg: arc ? 'That is the sector AREA. Arc length uses the circumference.' : 'That is the ARC LENGTH. Sector area uses πr².', tag: 'circle-ac' }] };
}, 'F/H');
add('y11-vectors', 11, 'Geometry', 'Column vectors', ['A column vector shows movement: top = across, bottom = up/down.', 'Add vectors by adding the tops and the bottoms: the moves happen one after another.', 'Multiply by a number: multiply both parts.'], () => {
  const a = [nz(-6, 6), nz(-6, 6)], b = [nz(-6, 6), nz(-6, 6)], p = nz(-3, 3), q = nz(-3, 3), r = [p * a[0] + q * b[0], p * a[1] + q * b[1]];
  const term = (k, n, first) => (k < 0 ? (first ? '−' : ' − ') : (first ? '' : ' + ')) + (Math.abs(k) === 1 ? '' : Math.abs(k)) + '<b>' + n + '</b>';
  return { type: 'multi', parts: ['top', 'bottom'], q: '<b>a</b> = ' + vec(a[0], a[1]) + ' and <b>b</b> = ' + vec(b[0], b[1]) + '. Work out ' + term(p, 'a', true) + term(q, 'b') + '.', a: r, show: vec(r[0], r[1]),
    hint: 'Work out ' + term(p, 'a', true) + ' and ' + term(q, 'b', true) + ' separately first.',
    plan: 'Multiply each vector by its number, then add tops and bottoms.',
    steps: [term(p, 'a', true) + ' = ' + vec(p * a[0], p * a[1]) + '.' + W('Multiply both the top and the bottom by ' + F(p) + '.'),
      term(q, 'b', true) + ' = ' + vec(q * b[0], q * b[1]) + '.' + W('Multiply both the top and the bottom by ' + F(q) + '.'),
      'Add the tops: ' + F(p * a[0]) + ' + ' + P(q * b[0]) + ' = ' + F(r[0]) + '. Add the bottoms: ' + F(p * a[1]) + ' + ' + P(q * b[1]) + ' = ' + F(r[1]) + '.' + W('Across moves add together, and so do up/down moves.'),
      'Answer: <b>' + vec(r[0], r[1]) + '</b>.']
  };
}, 'F/H');
add('y11-functions', 11, 'Algebra', 'Functions: composite and inverse', ['f(3) means substitute x = 3.', 'fg(x) means do g first, then f: the function nearest x acts first.', 'Inverse f⁻¹(x) undoes f: write y = f(x), swap x and y, rearrange for y.'], () => {
  const a = int(2, 6), b = nz(-9, 9), c = nz(-5, 5), k = int(-3, 5), f = x => a * x + b, g = x => x * x + c, fh = ex([[a, '<i>x</i>', 'x'], [b, '', '']]).h, gh = ex([[1, '<i>x</i>²', 'x^2'], [c, '', '']]).h, v = int(0, 2);
  const bs = (b < 0 ? '− ' + -b : '+ ' + b), cs = (c < 0 ? '− ' + -c : '+ ' + c);
  if (v === 0) return { q: 'f(x) = ' + fh + ' and g(x) = ' + gh + '. Find fg(' + F(k) + ').', a: f(g(k)),
    hint: 'fg means do g first. Work out g(' + F(k) + ') to start.',
    plan: 'Do g first, then put that answer into f.',
    steps: ['g(' + F(k) + ') = ' + P(k) + '² ' + cs + ' = ' + k * k + ' ' + cs + ' = ' + F(g(k)) + '.' + W('In fg, g is nearest the number, so it acts first.'),
      'f(' + F(g(k)) + ') = ' + a + ' × ' + P(g(k)) + ' ' + bs + ' = ' + F(a * g(k)) + ' ' + bs + ' = <b>' + F(f(g(k))) + '</b>.' + W('The output of g becomes the input of f.')],
    traps: [{ v: g(f(k)), msg: 'fg(x) means do g FIRST, then f.', tag: 'composite' }] };
  if (v === 1) return { q: 'f(x) = ' + fh + ' and g(x) = ' + gh + '. Find gf(' + F(k) + ').', a: g(f(k)),
    hint: 'gf means do f first. Work out f(' + F(k) + ') to start.',
    plan: 'Do f first, then put that answer into g.',
    steps: ['f(' + F(k) + ') = ' + a + ' × ' + P(k) + ' ' + bs + ' = ' + F(a * k) + ' ' + bs + ' = ' + F(f(k)) + '.' + W('In gf, f is nearest the number, so it acts first.'),
      'g(' + F(f(k)) + ') = ' + P(f(k)) + '² ' + cs + ' = ' + F(f(k) * f(k)) + ' ' + cs + ' = <b>' + F(g(f(k))) + '</b>.' + W('The output of f becomes the input of g.')],
    traps: [{ v: f(g(k)), msg: 'gf(x) means do f FIRST, then g.', tag: 'composite' }] };
  const inv = '(x ' + (b < 0 ? '+ ' + -b : '− ' + b) + ') / ' + a;
  return { type: 'expr', q: 'f(x) = ' + fh + '. Find f⁻¹(x).', a: '(x' + (b < 0 ? '+' + -b : '-' + b) + ')/' + a, show: 'f⁻¹(x) = ' + inv, fmt: 'e.g. (x − 3)/2',
    hint: 'Write y = ' + fh + ', then swap x and y.',
    plan: 'Write y = f(x), swap x and y, then rearrange for y.',
    steps: ['y = ' + fh + '.' + W('y stands for the output of f.'),
      'Swap x and y: x = ' + a + 'y ' + bs + '.' + W('The inverse swaps inputs and outputs.'),
      (b < 0 ? 'Add ' + -b + ' to' : 'Subtract ' + b + ' from') + ' both sides: x ' + (b < 0 ? '+ ' + -b : '− ' + b) + ' = ' + a + 'y.' + W('Undo the last thing done to y first.'),
      'Divide by ' + a + ': <b>f⁻¹(x) = ' + inv + '</b>.' + W('Undo the × ' + a + '. Check: f(1) = ' + F(a + b) + ', and f⁻¹(' + F(a + b) + ') = 1 ✓')] };
}, 'H');
add('y11-growth', 11, 'Ratio', 'Growth and decay', ['Growth by r% each period: × (1 + r/100) each time.', 'Decay by r%: × (1 − r/100).', 'After n periods: start × multiplierⁿ, because you multiply once for every period.'], () => {
  const up = rand() < .5, r = pick([2, 3, 5, 8, 10, 12, 15, 20]), n = int(2, 8), start = pick([1200, 2500, 4000, 800, 15000, 600]), m = 1 + (up ? r : -r) / 100, a = Math.round(start * m ** n), per = up ? 'hour' : 'year';
  return { q: (up ? 'A population of ' + F(start) + ' bacteria grows by ' + r + '% every hour. How many are there after ' + n + ' hours?' : 'A town has ' + F(start) + ' rabbits. The number falls by ' + r + '% each year. How many are left after ' + n + ' years?') + '<br><small>Round to the nearest whole number.</small>', a, tol: 0.6,
    hint: 'What single number do you multiply by to ' + (up ? 'increase' : 'decrease') + ' by ' + r + '%?',
    plan: 'Find the multiplier, then multiply by it once for each ' + per + '.',
    steps: ['Multiplier = 100% ' + (up ? '+' : '−') + ' ' + r + '% = ' + F(m * 100) + '% = ' + F(m) + '.' + W('Each ' + per + ' the amount becomes ' + F(m * 100) + '% of what it was.'),
      'After ' + n + ' ' + per + 's: ' + F(start) + ' × ' + F(m) + sup('', n) + '.' + W('Multiplying by ' + F(m) + ' once per ' + per + ', ' + n + ' times, is the power ' + n + '.'),
      'Type ' + F(start) + ' × ' + F(m) + ' ^ ' + n + ' = into your calculator: ' + m3dots(start * m ** n, 2) + ', which rounds to <b>' + F(a) + '</b>.' + W('Rounded to the nearest whole number, as asked.')],
    traps: [{ v: Math.round(start * (1 + (up ? r : -r) * n / 100)), msg: 'Each period changes the NEW amount: multiply by ' + F(m) + ' ' + n + ' times.', tag: 'compound' }] };
}, 'F/H');
add('y11-circlethm', 11, 'Geometry', 'Circle theorems', ['Angle at the centre is twice the angle at the circumference.', 'Angle in a semicircle is 90°: it is the centre angle 180° halved.', 'Opposite angles in a cyclic quadrilateral add to 180°.', 'Tangent meets radius at 90°. Angles in the same segment are equal.'], () => {
  const v = int(0, 4);
  if (v === 0) {
    const x = int(20, 80);
    return { q: 'Points A, B and C lie on a circle with centre O. Angle ACB = ' + x + '° (at the circumference). Find angle AOB (at the centre).', a: 2 * x, unit: '°',
      hint: 'Both angles stand on the same arc AB. How does a centre angle compare with one at the circumference?',
      plan: 'Use: angle at the centre is twice the angle at the circumference.',
      steps: ['AOB and ACB both stand on arc AB.' + W('The theorem only works when both angles use the same arc.'),
        'Angle at centre = 2 × angle at circumference.' + W('This is the circle theorem that links these two angles.'),
        'AOB = 2 × ' + x + ' = <b>' + 2 * x + '°</b>.' + W('The centre angle is always the bigger one.')],
      traps: [{ v: x / 2, msg: 'The CENTRE angle is the bigger one: double it.', tag: 'angsum' }] };
  }
  if (v === 1) {
    const a = int(20, 70);
    return { q: 'AB is a diameter of a circle and C is on the circumference. Angle CAB = ' + a + '°. Find angle CBA.', a: 90 - a, unit: '°',
      hint: 'AB is a diameter. What do you know about angle ACB?',
      plan: 'Angle C is 90° (semicircle), then use angles in a triangle.',
      steps: ['Angle ACB = 90°.' + W('The angle in a semicircle is 90° because AB is a diameter.'),
        'Angles in triangle ABC add to 180°: 180 − 90 − ' + a + ' = <b>' + (90 - a) + '°</b>.' + W('Take away the two angles you know.')] };
  }
  if (v === 2) {
    const a = int(55, 125);
    return { q: 'ABCD is a cyclic quadrilateral. Angle A = ' + a + '°. Find angle C.', a: 180 - a, unit: '°',
      hint: 'A and C are opposite corners. Which cyclic quadrilateral fact links them?',
      plan: 'Opposite angles in a cyclic quadrilateral add to 180°.',
      steps: ['A and C are opposite angles.' + W('The letters go round the circle in order, so A faces C.'),
        'Opposite angles in a cyclic quadrilateral add to 180°.' + W('All four corners are on the circle, so this theorem applies.'),
        'C = 180 − ' + a + ' = <b>' + (180 - a) + '°</b>.' + W('Take angle A away from 180°.')],
      traps: [{ v: a, msg: 'Opposite angles in a cyclic quadrilateral ADD to 180°.', tag: 'angsum' }] };
  }
  if (v === 3) {
    const a = int(25, 70);
    return { q: 'TA is a tangent to a circle at A, and O is the centre. Angle AOT = ' + a + '°. Find angle ATO.', a: 90 - a, unit: '°',
      hint: 'OA is a radius and TA is a tangent. What angle do they make?',
      plan: 'Angle OAT is 90° (tangent and radius), then use angles in a triangle.',
      steps: ['Angle OAT = 90°.' + W('A tangent always meets the radius at 90°.'),
        'Angles in triangle OAT add to 180°: 180 − 90 − ' + a + ' = <b>' + (90 - a) + '°</b>.' + W('Take away the two angles you know.')] };
  }
  const a = int(20, 75);
  return { q: 'A, B, C and D lie on a circle. Angles ACB and ADB stand on the same chord AB, with C and D on the same side of it. Angle ACB = ' + a + '°. Find angle ADB.', a, unit: '°',
    hint: 'Both angles stand on chord AB. Which circle theorem links them?',
    plan: 'Use: angles in the same segment are equal.',
    steps: ['ACB and ADB are both at the circumference, standing on chord AB (C and D on the same side of it).' + W('That makes them angles in the same segment.'),
      'Angles in the same segment are equal, so ADB = <b>' + a + '°</b>.' + W('Both are half of the same centre angle AOB.')] };
}, 'H');
add('y11-algfrac', 11, 'Algebra', 'Simplifying algebraic fractions', ['Factorise the top and bottom fully.', 'Cancel common factors (whole brackets), never single terms: a whole bracket divided by itself is 1.', '(x² − 9)/(x − 3) = (x + 3)(x − 3)/(x − 3) = x + 3.'], () => {
  const p = nz(-8, 8); let q; do q = nz(-8, 8); while (q === p);
  const top = ex([[1, '<i>x</i>²', 'x^2'], [p + q, '<i>x</i>', 'x'], [p * q, '', '']]).h, r = ex([[1, '<i>x</i>', 'x'], [q, '', '']]), bp = '(x ' + (p < 0 ? '− ' + -p : '+ ' + p) + ')', bq = '(x ' + (q < 0 ? '− ' + -q : '+ ' + q) + ')';
  return { type: 'expr', noParens: false, q: 'Simplify ' + '<span class="fr"><span>' + top + '</span><span>' + ex([[1, '<i>x</i>', 'x'], [p, '', '']]).h + '</span></span>', a: r.a, show: r.h, fmt: 'e.g. x + 3',
    hint: 'Factorise the top. One bracket should match the bottom.',
    plan: 'Factorise the top, then cancel the bracket that matches the bottom.',
    steps: ['Top: find two numbers that multiply to ' + F(p * q) + ' and add to ' + F(p + q) + ': ' + F(p) + ' and ' + F(q) + '.' + W('They multiply to the number term and add to the x coefficient.'),
      'Top = ' + bp + bq + '.' + W('Expanding these brackets gives back the top.'),
      'Cancel ' + bp + ' from top and bottom: <b>' + r.h + '</b>.' + W('A whole bracket divided by itself is 1. Never cancel single terms.')] };
}, 'H');
add('y11-lines', 11, 'Algebra', 'Parallel and perpendicular lines', ['Parallel lines have the same gradient, because they rise at the same rate.', 'Perpendicular gradients multiply to −1: if m = 3, the perpendicular is −⅓.', 'Find c by putting a point’s x and y into y = mx + c.'], () => {
  const m = pick([-4, -3, -2, 2, 3, 4, 5]), c = int(-6, 6), v = int(0, 1);
  if (v === 0) return { type: 'frac', q: 'What is the gradient of a line perpendicular to y = ' + ex([[m, '<i>x</i>', 'x'], [c, '', '']]).h + '?', a: [-1, m], show: sfr(-1, m), fmt: 'fraction like −1/3',
    hint: 'First find the gradient of the line you are given.',
    plan: 'Read off the gradient, then take its negative reciprocal.',
    steps: ['Gradient = ' + F(m) + '.' + W('In y = mx + c, the gradient is the number in front of x.'),
      'Perpendicular gradient = −1 ÷ ' + P(m) + ' = <b>' + sfr(-1, m) + '</b>.' + W('Perpendicular gradients multiply to −1: flip it and change the sign.'),
      'Check: ' + F(m) + ' × (' + sfr(-1, m) + ') = −1 ✓' + W('Multiplying the two gradients confirms they are perpendicular.')],
    traps: [{ v: 1 / m, msg: 'Flip AND change the sign (negative reciprocal).', tag: 'negsign' }] };
  const px = int(-4, 5), py = int(-6, 8), cc = py - m * px, e = ex([[m, '<i>x</i>', 'x'], [cc, '', '']]);
  return { type: 'expr', q: 'Find the equation of the line parallel to y = ' + ex([[m, '<i>x</i>', 'x'], [c, '', '']]).h + ' that passes through (' + F(px) + ', ' + F(py) + ').', a: e.a, show: 'y = ' + e.h, fmt: 'y = mx + c',
    hint: 'Parallel lines have the same gradient. Then use the point to find c.',
    plan: 'Keep the same gradient, then use the point to find c.',
    steps: ['Parallel, so the gradient is ' + F(m) + ': y = ' + ex([[m, 'x', 'x']]).h + ' + c.' + W('Parallel lines rise at the same rate, so they share a gradient.'),
      'Put in x = ' + F(px) + ', y = ' + F(py) + ': ' + F(py) + ' = ' + F(m) + ' × ' + P(px) + ' + c = ' + F(m * px) + ' + c.' + W('The point is on the line, so its x and y fit the equation.'),
      'c = ' + F(py) + ' − ' + P(m * px) + ' = ' + F(cc) + '.' + W('Subtract to get c on its own.'),
      '<b>y = ' + e.h + '</b>.' + W('Put the gradient and c back into y = mx + c.')] };
}, 'H');

/* ---------- answer checking (shared by maths, science, reading) ---------- */
const norm = s => String(s).replace(/[−–—]/g, '-').replace(/×/g, '*').replace(/÷/g, '/').trim();
function parseNum(s) {
  let t = norm(s).replace(/,/g, '').replace(/^£/, '').replace(/^[a-z]\s*=\s*/i, '').replace(/[a-zA-Z°%²³£/\s]+$/, m => m.includes('/') ? m : '').replace(/\s/g, '');
  if (/^-?\d*\.?\d+(e-?\d+)?$/i.test(t)) return Number(t);
  const f = t.match(/^(-?\d+)\/(\d+)$/); if (f && +f[2]) return f[1] / f[2];
  return NaN;
}
function parseFrac(s) {
  const t = norm(s).replace(/^[a-z]\s*=\s*/i, '');
  let m = t.match(/^(-?)(\d+)\s+(\d+)\s*\/\s*(\d+)$/); if (m && +m[4]) { const sg = m[1] ? -1 : 1, n = (+m[2] * +m[4] + +m[3]) * sg; return { n, d: +m[4], v: n / +m[4] }; }
  m = t.match(/^(-?\d+)\s*\/\s*(-?\d+)$/); if (m && +m[2]) return { n: +m[1], d: +m[2], v: m[1] / m[2] };
  const v = parseNum(t); return isNaN(v) ? null : { n: v, d: 1, v, dec: true };
}
function tokenize(s) {
  s = norm(s).toLowerCase().replace(/²/g, '^2').replace(/³/g, '^3').replace(/\s+/g, '').replace(/\*\*/g, '^').replace(/π|pi/g, 'p');
  const out = []; let i = 0;
  while (i < s.length) { const ch = s[i]; if (/[\d.]/.test(ch)) { let j = i; while (j < s.length && /[\d.]/.test(s[j])) j++; out.push({ t: 'n', v: parseFloat(s.slice(i, j)) }); i = j; } else if (/[a-z]/.test(ch)) { out.push(ch === 'p' ? { t: 'n', v: Math.PI } : { t: 'v', v: ch }); i++; } else if ('+-*/^()'.includes(ch)) { out.push({ t: ch }); i++; } else return null; }
  const res = []; for (let k = 0; k < out.length; k++) { const a = out[k], b = out[k + 1]; res.push(a); if (b && (a.t === 'n' || a.t === 'v' || a.t === ')') && (b.t === 'n' || b.t === 'v' || b.t === '(')) res.push({ t: '*' }); }
  return res;
}
function evalExpr(str, env) {
  const tk = tokenize(str); if (!tk || !tk.length) return NaN; let p = 0;
  const peek = () => tk[p] && tk[p].t, eat = t => { if (peek() === t) { p++; return true; } return false; };
  function prim() { const k = tk[p++]; if (!k) throw 0; if (k.t === 'n') return k.v; if (k.t === 'v') { if (!(k.v in env)) throw 0; return env[k.v]; } if (k.t === '(') { const v = sum(); if (!eat(')')) throw 0; return v; } if (k.t === '-') return -pow(); if (k.t === '+') return pow(); throw 0; }
  function pow() { const b = prim(); if (eat('^')) { const e = unary(); return Math.pow(b, e); } return b; }
  function unary() { if (eat('-')) return -unary(); if (eat('+')) return unary(); return pow(); }
  function prod() { let v = unary(); for (;;) { if (eat('*')) v *= unary(); else if (eat('/')) v /= unary(); else return v; } }
  function sum() { let v = prod(); for (;;) { if (eat('+')) v += prod(); else if (eat('-')) v -= prod(); else return v; } }
  try { const v = sum(); return p === tk.length ? v : NaN; } catch (e) { return NaN; }
}
const ENVS = [{ x: 1.37, y: -0.61, a: 2.13, b: -1.29, n: 1.71, t: 0.83, u: 1.9, v: 2.7, l: 1.21, w: 0.77, c: -0.4, m: 1.6, d: 2.2, s: 1.15, h: 0.9, r: 1.4, k: 2.5 }, { x: -2.21, y: 1.73, a: -0.57, b: 3.11, n: 2.64, t: 1.9, u: -1.1, v: 0.5, l: 2.6, w: 1.9, c: 1.3, m: -2.1, d: 0.6, s: 3.1, h: 2.2, r: 0.7, k: -1.5 }, { x: 0.53, y: 2.47, a: 1.81, b: 0.39, n: -1.27, t: 2.5, u: 0.3, v: -1.8, l: 0.45, w: 3.3, c: 2.7, m: 0.9, d: -1.4, s: 0.6, h: 1.7, r: 2.3, k: 0.8 }];
function exprEq(a, b) {
  for (const env of ENVS) { const x = evalExpr(a, env), y = evalExpr(b, env); if (!isFinite(x) || !isFinite(y) || Math.abs(x - y) > 1e-6 * Math.max(1, Math.abs(x))) return false; }
  return true;
}
const stripLHS = s => norm(s).replace(/^\s*(y|x|[a-z]|f\s*-?1\s*\(x\)|f⁻¹\(x\))\s*=\s*/i, '');
function parseStd(s) {
  const t = norm(s).replace(/\s/g, '').replace(/[xX*·]/g, 'x').replace(/⁻/g, '-').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, c => '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c));
  let m = t.match(/^(-?\d+(?:\.\d+)?)x10\^?\(?(-?\d+)\)?$/) || t.match(/^(-?\d+(?:\.\d+)?)e(-?\d+)$/i);
  return m ? { m: +m[1], e: +m[2] } : null;
}
function parseSurd(s) {
  const t = norm(s).replace(/\s/g, '').toLowerCase().replace(/sqrt|√|root/g, 'r').replace(/\*/g, '');
  let m = t.match(/^(-?\d*)r\(?(\d+)\)?$/); if (m) return { a: m[1] === '' ? 1 : m[1] === '-' ? -1 : +m[1], b: +m[2] };
  if (/^-?\d+$/.test(t)) return { a: +t, b: 1 }; return null;
}
function parsePF(s) {
  const t = norm(s).replace(/\s/g, '').replace(/[xX*·]/g, '*').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, c => '^' + '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).replace(/\^\^/g, '^');
  const out = []; for (const part of t.split('*')) { const m = part.match(/^(\d+)(?:\^(\d+))?$/); if (!m) return null; for (let i = 0; i < (m[2] ? +m[2] : 1); i++) out.push(+m[1]); }
  return out.sort((a, b) => a - b);
}
function parseIneq(s) {
  const t = norm(s).replace(/\s/g, '').replace(/≥|=>/g, '>=').replace(/≤|=</g, '<=');
  let m = t.match(/^x(<=|>=|<|>)(-?\d+(?:\.\d+)?)$/); if (m) return { op: m[1].replace('>=', '≥').replace('<=', '≤'), v: +m[2] };
  m = t.match(/^(-?\d+(?:\.\d+)?)(<=|>=|<|>)x$/); if (m) { const fl = { '<': '>', '>': '<', '<=': '≥', '>=': '≤' }; return { op: fl[m[2]], v: +m[1] }; }
  return null;
}
const close = (x, y, tol) => isFinite(x) && Math.abs(x - y) <= (tol || 1e-9);
// returns {ok} | {ok:false, trap} | {almost: msg}
function check(q, input) {
  const t = q.type || 'num', bad = { ok: false };
  const trapOf = val => { for (const tr of q.traps || []) { if (tr.expr ? (typeof val === 'string' && exprEq(stripLHS(val), tr.expr)) : Array.isArray(tr.v) ? (Array.isArray(val) && tr.v.every((x, i) => close(val[i], x, q.tol || 1e-6))) : typeof tr.v === 'object' ? (val && val.op === tr.v.op && close(val.v, tr.v.v)) : close(val, tr.v, q.tol ? q.tol : 1e-6)) return tr; } return null; };
  if (t === 'mc') return { ok: Number(input) === q.a };
  if (t === 'text') { const n = s => String(s).toLowerCase().replace(/[.!]+$/, '').replace(/\s+/g, ' ').trim(); return { ok: q.a.some(x => n(x) === n(input)) }; }
  if (t === 'num') { const v = parseNum(input); if (isNaN(v)) return { ok: false, empty: !String(input).trim(), msg: 'Type a number.' }; if (close(v, q.a, q.tol)) return { ok: true }; return { ok: false, trap: trapOf(v) }; }
  if (t === 'frac') { const f = parseFrac(input); if (!f) return { ok: false, msg: 'Type a fraction like 3/4.' }; const want = q.a[0] / q.a[1]; if (!close(f.v, want, 1e-9)) return { ok: false, trap: trapOf(f.v) }; if (q.simplest && !f.dec && gcd(f.n, f.d) !== 1) return { almost: 'Right value — now simplify it fully.' }; if (q.simplest && f.dec && !Number.isInteger(f.v)) return { almost: 'Right value — but give it as a fraction.' }; return { ok: true }; }
  if (t === 'expr') { const s = stripLHS(input); if (!s) return { ok: false }; if (!exprEq(s, q.a)) return { ok: false, trap: trapOf(s) }; if (q.parens && !s.includes('(')) return { almost: 'That’s equal, but it isn’t factorised — write it with brackets.' }; if (q.square && !/\)\s*(\^\s*2|²)/.test(s)) return { almost: 'Equal, but write it as a squared bracket: (x + p)² + q.' }; if (q.outer) { const o = norm(s).replace(/\s|\*/g, '').split('(')[0].replace(/^-/, ''); if (o !== q.outer) return { almost: 'Equivalent, but not fully factorised — take out the highest common factor (' + q.outer + ').' }; } if (q.noParens && s.includes('(')) return { almost: 'Equal — now multiply out the brackets.' }; if (q.collect) { const letters = (s.match(/[a-z]/gi) || []).map(c => c.toLowerCase()); if (new Set(letters).size !== letters.length) return { almost: 'Equivalent — now collect the like terms together.' }; } return { ok: true }; }
  if (t === 'coord') { const m = norm(input).match(/-?\d+(\.\d+)?/g); if (!m || m.length !== 2) return { ok: false, msg: 'Type it as (x, y).' }; const v = m.map(Number); if (close(v[0], q.a[0]) && close(v[1], q.a[1])) return { ok: true }; return { ok: false, trap: trapOf(v) }; }
  if (t === 'stdform') { const p = parseStd(input); if (!p) { const v = parseNum(input); if (!isNaN(v) && close(v, q.a[0] * 10 ** q.a[1], Math.abs(q.a[0] * 10 ** q.a[1]) * 1e-9)) return { almost: 'Right value — now write it in standard form (A × 10ⁿ).' }; return { ok: false, msg: 'Write it like 3.4 x 10^5' }; } const val = p.m * 10 ** p.e, want = q.a[0] * 10 ** q.a[1]; if (Math.abs(val - want) > Math.abs(want) * 1e-9) return { ok: false, trap: trapOf([p.m, p.e]) }; if (Math.abs(p.m) < 1 || Math.abs(p.m) >= 10) return { almost: 'Right value, but in standard form the first number must be between 1 and 10.' }; return { ok: true }; }
  if (t === 'surd') { const p = parseSurd(input); if (!p) return { ok: false, msg: 'Type a surd like 6r2 or 6√2' }; if (!close(p.a * Math.sqrt(p.b), q.a[0] * Math.sqrt(q.a[1]), 1e-9)) return bad; if (p.b !== q.a[1] || p.a !== q.a[0]) return { almost: 'Equal — but simplify the surd fully (biggest square factor out).' }; return { ok: true }; }
  if (t === 'pf') { const p = parsePF(input); if (!p) return { ok: false, msg: 'Use × between factors, e.g. 2^3 x 5' }; if (p.reduce((a, b) => a * b, 1) !== q.a.reduce((a, b) => a * b, 1)) return bad; if (!p.every(isPrime)) return { almost: 'That multiplies correctly, but not every factor is prime — keep splitting.' }; return { ok: true }; }
  if (t === 'ratio') { const m = norm(input).replace(/\s/g, '').match(/^(\d+):(\d+)$/); if (!m) return { ok: false, msg: 'Type it like 2:3' }; const a = +m[1], b = +m[2]; if (a * q.a[1] !== b * q.a[0]) return bad; if (gcd(a, b) !== 1) return { almost: 'Equivalent — simplify it fully.' }; return { ok: true }; }
  if (t === 'ineq') { const p = parseIneq(input); if (!p) return { ok: false, msg: 'Type it like x > 3' }; if (p.op === q.a.op && close(p.v, q.a.v)) return { ok: true }; return { ok: false, trap: trapOf(p) }; }
  if (t === 'multi') { const vals = (Array.isArray(input) ? input : [input]).map(parseNum); if (vals.some(isNaN)) return { ok: false, msg: 'Fill in every box.' }; const tol = q.tol || 1e-9; let ok; if (q.any) { const used = []; ok = q.a.every(x => { const i = vals.findIndex((v, j) => !used.includes(j) && close(v, x, tol)); if (i < 0) return false; used.push(i); return true; }); } else ok = q.a.every((x, i) => close(vals[i], x, tol)); if (ok) return { ok: true }; const tr = (q.traps || []).find(tr => Array.isArray(tr.v) && tr.v.every(x => vals.some(v => close(v, x, tol)))); return { ok: false, trap: tr || null }; }
  return bad;
}
function showAnswer(q) {
  if (q.show) return q.show;
  if (q.type === 'mc') return q.choices[q.a];
  if (q.type === 'text') return q.a[0];
  if (q.type === 'num' || !q.type) return (q.unit === '£' ? M(q.a) : F(q.a) + (q.unit ? ' ' + q.unit : ''));
  return String(q.a);
}

/* Calculator rules, as on GCSE papers. 1 = calculator allowed for the whole skill; 'auto' = only for questions
   that need one (π, decimal places). Every other skill is non-calculator. Each generated question gets q.calc. */
const CALC = { 'y8-circles': 1, 'y8-speed': 1, 'y9-pythag': 1, 'y9-compound': 1, 'y9-prisms': 'auto', 'y10-trig': 1, 'y10-quadformula': 1, 'y10-reversepct': 1, 'y10-density': 1, 'y11-sinecos': 1, 'y11-arcs': 1, 'y11-growth': 1 };
S.forEach(s => {
  const c = CALC[s.id], g = s.gen; s.calc = c === 1 ? 'yes' : c === 'auto' ? 'some' : 'no';
  s.gen = () => { const q = g(); if (q.calc == null) q.calc = c === 'auto' ? /decimal place|cylinder|sphere|cone|π/i.test(q.q) : c === 1; return q; };
});

window.MATHS = S;
window.JOT = { check, showAnswer, MIS, evalExpr, exprEq, parseNum, F, shuffle, pick, int };
})();
