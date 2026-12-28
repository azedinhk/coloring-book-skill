// Drawing core. A "part" is a dense list of [x,y] points. Parts painted together with shape()
// melt into ONE outline, which is what makes the art look inked instead of assembled from circles.
const TAU = Math.PI * 2, rad = d => d * Math.PI / 180;

// ---------- parts ----------
const cr = (p0, p1, p2, p3, t) => [0, 1].map(k => .5 * ((2 * p1[k]) + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t * t + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t ** 3));
/** Smooth closed outline through the points. */
export function smooth(pts, n = 16) { const o = [], L = pts.length; for (let i = 0; i < L; i++) for (let j = 0; j < n; j++) o.push(cr(pts[(i - 1 + L) % L], pts[i], pts[(i + 1) % L], pts[(i + 2) % L], j / n)); return o; }
/** Smooth OPEN curve through the points. */
export function curve(pts, n = 16) { if (pts.length < 3) return pts; const o = [], L = pts.length, g = i => pts[Math.max(0, Math.min(L - 1, i))]; for (let i = 0; i < L - 1; i++) for (let j = 0; j < n; j++) o.push(cr(g(i - 1), g(i), g(i + 1), g(i + 2), j / n)); o.push(pts[L - 1]); return o; }
/** Straight-edged closed outline. */
export const poly = pts => pts.flatMap((p, i) => { const q = pts[(i + 1) % pts.length]; return [0, .25, .5, .75].map(t => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); });
export function ellipse(cx, cy, rx, ry = rx, rot = 0) { const o = [], c = Math.cos(rad(rot)), s = Math.sin(rad(rot)); for (let i = 0; i < 72; i++) { const a = i / 72 * TAU, x = rx * Math.cos(a), y = ry * Math.sin(a); o.push([cx + x * c - y * s, cy + x * s + y * c]); } return o; }
/** Rounded box; pow 2 = ellipse, 4+ = boxier. Good for heads. */
export function squircle(cx, cy, rx, ry, pow = 2.7) { const o = []; for (let i = 0; i < 120; i++) { const a = i / 120 * TAU, c = Math.cos(a), s = Math.sin(a); o.push([cx + rx * Math.sign(c) * Math.abs(c) ** (2 / pow), cy + ry * Math.sign(s) * Math.abs(s) ** (2 / pow)]); } return o; }
export function rrect(x, y, w, h, r = 8) { const o = []; for (const [cx, cy, a0] of [[x + w - r, y + r, -90], [x + w - r, y + h - r, 0], [x + r, y + h - r, 90], [x + r, y + r, 180]]) for (let i = 0; i <= 8; i++) { const a = rad(a0 + i / 8 * 90); o.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } return o; }
/** Limb, tail, tentacle, branch: a fat round-ended stroke along a curve. w = width, or a list of widths from start to end. */
export function tube(pts, w) {
  const c = curve(pts), W = [].concat(w), at = t => { const f = t * (W.length - 1), i = Math.min(W.length - 2, Math.floor(f)); return W.length < 2 ? W[0] : W[i] + (W[i + 1] - W[i]) * (f - i); };
  const L = [], R = [], N = c.length - 1, dir = i => { const a = c[Math.max(0, i - 1)], b = c[Math.min(N, i + 1)]; return Math.atan2(b[1] - a[1], b[0] - a[0]); };
  for (let i = 0; i <= N; i++) { const a = dir(i), r = at(i / N) / 2; L.push([c[i][0] + r * Math.sin(a), c[i][1] - r * Math.cos(a)]); R.push([c[i][0] - r * Math.sin(a), c[i][1] + r * Math.cos(a)]); }
  const cap = (p, a, r) => Array.from({ length: 11 }, (_, k) => { const b = a - Math.PI / 2 + (k + 1) / 12 * Math.PI; return [p[0] + r * Math.cos(b), p[1] + r * Math.sin(b)]; });
  return [...L, ...cap(c[N], dir(N), at(1) / 2), ...R.reverse(), ...cap(c[0], dir(0) + Math.PI, at(0) / 2)];
}
function resample(p, n) { const q = [...p, p[0]], d = [0]; for (let i = 1; i < q.length; i++) d.push(d[i - 1] + Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1])); const T = d.at(-1), o = []; let j = 0; for (let i = 0; i < n; i++) { const t = i / n * T; while (d[j + 1] < t) j++; const f = (t - d[j]) / (d[j + 1] - d[j] || 1); o.push([q[j][0] + (q[j + 1][0] - q[j][0]) * f, q[j][1] + (q[j + 1][1] - q[j][1]) * f]); } return o; }
const area = p => p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0);
function edge(part, n, fn) { const r = resample(part, n), sg = area(part) > 0 ? 1 : -1, o = []; r.forEach((a, i) => { const b = r[(i + 1) % n], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; o.push(...fn(a, b, [sg * dy / l, -sg * dx / l], [dx / l, dy / l], l, i)); }); return o; }
/** Bumpy edge: wool, clouds, tree tops, flower petals. */
export const scallop = (part, n = 14, depth = .42) => edge(part, n, (a, b, N, T, l) => Array.from({ length: 9 }, (_, k) => { const t = k / 9, h = Math.sin(t * Math.PI) ** .7 * depth * l; return [a[0] + (b[0] - a[0]) * t + N[0] * h, a[1] + (b[1] - a[1]) * t + N[1] * h]; }));
/** Fur edge: pointed tufts. only(x,y) limits where tufts grow, e.g. y => y>40 for cheeks. lean bends the tips. */
export const fur = (part, n = 30, depth = .6, only = () => true, lean = .35) => edge(part, n, (a, b, N, T, l) => { const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; if (!only(...m)) return [a, m]; const h = depth * l, tip = [m[0] + N[0] * h + T[0] * lean * l, m[1] + N[1] * h + T[1] * lean * l]; const q = (p, r, bow) => [0, .33, .66].map(t => [p[0] + (r[0] - p[0]) * t + N[0] * bow * h * Math.sin(t * Math.PI), p[1] + (r[1] - p[1]) * t + N[1] * bow * h * Math.sin(t * Math.PI)]); return [...q(a, tip, .18), ...q(tip, b, -.12)]; });
export function star(cx, cy, r, points = 5, inner = .5, rot = -90, soft = true) { const p = []; for (let i = 0; i < points * 2; i++) { const a = rad(rot + i * 180 / points), q = i % 2 ? r * inner : r; p.push([cx + q * Math.cos(a), cy + q * Math.sin(a)]); } return soft ? smooth(p, 8) : poly(p); }
export function heart(cx, cy, r) { const o = []; for (let i = 0; i < 90; i++) { const t = i / 90 * TAU; o.push([cx + r * Math.sin(t) ** 3, cy - r * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 16]); } return o; }
/** Leaf or petal from base (x,y), length L, width W, pointing at angle (0 = right, -90 = up). */
export function leaf(x, y, L, W, ang = -90, round = false) { const c = Math.cos(rad(ang)), s = Math.sin(rad(ang)), o = []; const f = t => round ? Math.sin(Math.PI * Math.min(1, t) ** .8) ** .6 : Math.sin(Math.PI * t) ** 1.1; for (const sg of [1, -1]) for (let i = 0; i < 24; i++) { const t = sg > 0 ? i / 24 : 1 - i / 24, u = t * L, v = sg * f(t) * W / 2; o.push([x + u * c - v * s, y + u * s + v * c]); } return o; }
export const spiral = (cx, cy, r, turns = 2, start = 0, dir = 1) => Array.from({ length: Math.ceil(turns * 36) + 1 }, (_, i, ) => { const t = i / (turns * 36), a = rad(start) + dir * t * turns * TAU; return [cx + r * (1 - t * .92) * Math.cos(a), cy + r * (1 - t * .92) * Math.sin(a)]; });

// ---------- pen ----------
/** Records one drawing. color=false gives the coloring page, color=true the painted version for covers. */
export class Pen {
  constructor({ lw = 4, color = false, id = 'p' } = {}) { this.lw = lw; this.color = color; this.id = id; this.m = [1, 0, 0, 1, 0, 0]; this.out = []; this.box = [1e9, 1e9, -1e9, -1e9]; this.n = 0; this.ink = color ? '#3b2a22' : '#000'; this.quiet = 0; }
  #p(pts, pad) { const [a, b, c, d, e, f] = this.m, B = this.box; return pts.map(([x, y]) => { const X = a * x + c * y + e, Y = b * x + d * y + f; if (!Number.isFinite(X + Y)) throw Error('A point is not a number. Check the last shape or line you added.'); if (!this.quiet) { B[0] = Math.min(B[0], X - pad); B[1] = Math.min(B[1], Y - pad); B[2] = Math.max(B[2], X + pad); B[3] = Math.max(B[3], Y + pad); } return X.toFixed(1) + ' ' + Y.toFixed(1); }).join('L'); }
  #list = parts => typeof parts[0][0] === 'number' ? [parts] : parts;
  /** Paint one part, or several parts melted into one outline. color is only used on covers. */
  shape(parts, { color = '#fff', fill, w = 1 } = {}) {
    const L = this.#list(parts), lw = this.lw * w, d = L.map(p => 'M' + this.#p(p, lw) + 'Z'), f = fill ?? (this.color ? color : '#fff');
    this.out.push(`<path d="${d.join('')}" fill="${this.ink}" stroke="${this.ink}" stroke-width="${(lw * 2).toFixed(2)}" stroke-linejoin="round"/>`, ...d.map(q => `<path d="${q}" fill="${f}"/>`)); return this;
  }
  /** Solid shape without outline. Black by default: pupils, noses, claws. */
  solid(parts, fill = '#000') { for (const p of this.#list(parts)) this.out.push(`<path d="M${this.#p(p, 0)}Z" fill="${fill}"/>`); return this; }
  /** Soft colored area that appears only on covers (cheeks, bellies). */
  tint(parts, fill) { if (this.color) this.solid(parts, fill); return this; }
  /** Round-ended line through points. */
  line(pts, { w = .8, straight = false } = {}) { this.out.push(`<path d="M${this.#p(straight ? pts : curve(pts), this.lw * w / 2)}" fill="none" stroke="${this.ink}" stroke-width="${(this.lw * w).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round"/>`); return this; }
  lines(list, o) { list.forEach(l => this.line(l, o)); return this; }
  dots(list, r = 2.5) { list.forEach(([x, y, q]) => this.solid(ellipse(x, y, q ?? r))); return this; }
  /** Shape whose details stay inside its outline: stripes, spots, scales, patches. */
  within(parts, opts, fn) { this.shape(parts, opts); const id = `${this.id}c${++this.n}`; this.out.push(`<clipPath id="${id}">${this.#list(parts).map(p => `<path d="M${this.#p(p, 0)}Z"/>`).join('')}</clipPath><g clip-path="url(#${id})">`); this.quiet++; fn(this); this.quiet--; this.out.push('</g>'); return this; }
  /** Draw fn moved, rotated (degrees), scaled or mirrored. Line width does not change. */
  at({ x = 0, y = 0, rot = 0, s = 1, flip = false }, fn) { const k = this.m, c = Math.cos(rad(rot)), z = Math.sin(rad(rot)), sx = flip ? -s : s; const n = [c * sx, z * sx, -z * s, c * s, x, y]; this.m = [k[0] * n[0] + k[2] * n[1], k[1] * n[0] + k[3] * n[1], k[0] * n[2] + k[2] * n[3], k[1] * n[2] + k[3] * n[3], k[0] * n[4] + k[2] * n[5] + k[4], k[1] * n[4] + k[3] * n[5] + k[5]]; fn(this); this.m = k; return this; }
  svg() { return this.out.join(''); }
}
/** Left and right copies: both(s => c.shape(ellipse(s*40, 0, 10))) */
export const both = fn => { fn(-1); fn(1); };
