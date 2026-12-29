// No doubled pages. A double is the same composition again, also when the animal has another face or the page is mirrored.
// Two guards: pickScenes() plans pages that are not used yet, and compare() looks at the finished pictures.
// The memory is one file, coloring-library.json, next to the book folders: which scenes each book has, and a small fingerprint of every page.
import fs from 'fs'; import path from 'path';
import { STAGES } from './stages.mjs'; import { ODD } from './themes.mjs'; import { randomMix, keys, isMix, LAYOUTS } from './mix.mjs';
export const IN_BOOK = .62, IN_LIBRARY = .72; // likeness from 0 to 1. Pages of one book must differ more than pages of two books.
export const libraryFile = (out, asked) => asked === 'none' ? null : path.resolve(asked ?? path.join(out, '..', 'coloring-library.json'));
export const readLibrary = f => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return {}; } };
export function remember(f, slug, entry) {
  if (!f) return; const lock = f + '.lock'; for (let i = 0; i < 200; i++) { try { fs.mkdirSync(lock); break; } catch { Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 50); } }
  try { const L = readLibrary(f); L[slug] = entry; fs.writeFileSync(f + '.tmp', JSON.stringify(L)); fs.renameSync(f + '.tmp', f); } finally { fs.rmSync(lock, { recursive: true, force: true }); }
}
function rng(text) { let a = 2166136261; for (const ch of text) a = Math.imul(a ^ ch.charCodeAt(0), 16777619); return () => { a = Math.imul(a ^ (a >>> 15), 2246822507) + 0x6d2b79f5 | 0; return ((a ^ (a >>> 13)) >>> 0) / 4294967296; }; }
const uses = (n, p) => STAGES[n].toString().includes(`k.a('${p}'`), KIND = Object.fromEntries(Object.keys(STAGES).map(n => [n, ['peek', 'sleep', 'belly', 'side', 'hang', 'jump', 'back', 'stand', 'wave', 'teddy'].find(p => uses(n, p)) ?? 'sit']));
/** Scenes for a new book: big stages that no earlier book has, then mixed scenes, one of each layout, made of parts that are seldom used together. try: another number gives other scenes. */
export function pickScenes({ species, theme, slug }, library = {}, n = 10, keep = [], attempt = 0) {
  const others = Object.entries(library).filter(([s]) => s !== slug).map(([, b]) => b.scenes ?? []), used = {}; [...others.flat(), ...keep].forEach(s => keys(s).forEach(q => used[q] = (used[q] ?? 0) + 1));
  const poses = s => { const q = s.split('.'); return isMix(s) ? [q[1], q[3], q[6], q[8]].filter(Boolean).join(' ') : s; }, same = new Set([...Object.entries(library).filter(([s, b]) => s !== slug && b.species === species).flatMap(([, b]) => b.scenes ?? []), ...keep].map(poses)); // the same animal never gets the same poses again
  const r = rng(`${species} ${theme ?? ''} ${slug ?? ''} ${attempt}`), MOST = { peek: 4, sleep: 1, belly: 1, back: 1, hang: 1 }, count = {}, out = [...new Set(keep)].slice(0, n), big = Math.max(0, Math.min(n - out.length, (others.length ? 2 : 6) - keep.filter(s => STAGES[s]).length));
  for (const s of Object.keys(STAGES).filter(s => !used['stage ' + s] && !(ODD[theme] ?? []).includes(s)).map(s => [r(), s]).sort((a, b) => a[0] - b[0]).map(a => a[1])) { if (out.length >= keep.length + big) break; if ((count[KIND[s]] ?? 0) >= (MOST[KIND[s]] ?? 2)) continue; count[KIND[s]] = (count[KIND[s]] ?? 0) + 1; out.push(s); }
  const layouts = Object.keys(LAYOUTS), left = [];
  while (out.length < n) {
    if (!left.length) left.push(...layouts.map(l => [out.filter(s => s.split('.')[1] === l).length + r() * (attempt > 1 ? 4 : .9), l]).sort((a, b) => a[0] - b[0]).map(a => a[1])); const l = left.shift(), mine = out.filter(isMix).flatMap(s => s.split('.').slice(2));
    let best = null; for (let i = 0; i < 150; i++) { const s = randomMix(r, theme, l), c = keys(s).reduce((a, q) => a + (used[q] ?? 0) * (q.startsWith('poses') ? 3 : 1), 0) + s.split('.').slice(2).filter(x => x && x !== 'floor' && mine.includes(x)).length * .7 + (same.has(poses(s)) ? 9 : 0); if (!best || c < best[0]) best = [c, s]; }
    keys(best[1]).forEach(q => used[q] = (used[q] ?? 0) + 1); same.add(poses(best[1])); out.push(best[1]);
  }
  // big stages and mixed scenes in turn, never two pages of one layout next to each other
  const line = [], kind = s => isMix(s) ? s.split('.')[1] : KIND[s], a = out.filter(s => !isMix(s)), b = out.filter(isMix), step = Math.max(1, Math.round(n / (a.length || 1))); while (a.length || b.length) { const s = a.length && (line.length % step === 0 || !b.length) ? a : b, i = s.findIndex(x => kind(x) !== (line.length ? kind(line.at(-1)) : '')); line.push(...s.splice(Math.max(0, i), 1)); } return line;
}
/** Fingerprint of a page, for the browser: canvas c, black dots k (1 = ink), size w x h, drawing starts at line T0. */
export const PRINTER = "function finger(c,k,w,h,T0){let x0=w,y0=h,x1=0,y1=0;for(let Y=T0;Y<h;Y++)for(let X=0;X<w;X++)if(k[Y*w+X]){if(X<x0)x0=X;if(X>x1)x1=X;if(Y<y0)y0=Y;if(Y>y1)y1=Y}const cw=Math.max(1,x1-x0+1),ch=Math.max(1,y1-y0+1),z=384/Math.max(cw,ch),t=new OffscreenCanvas(384,384),y=t.getContext('2d',{willReadFrequently:true});y.fillStyle='#fff';y.fillRect(0,0,384,384);y.filter='blur(4px)';y.drawImage(c,x0,y0,cw,ch,(384-cw*z)/2,(384-ch*z)/2,cw*z,ch*z);const m=y.getImageData(0,0,384,384).data,g=[];for(let a=0;a<48;a++)for(let b=0;b<48;b++){let v=0;for(let p=0;p<8;p++)for(let q=0;q<8;q++)v+=255-m[((a*8+p)*384+b*8+q)*4];g.push(Math.min(255,Math.round(v/64)))}return g}";
const N = 48, unit = b => { const v = Float64Array.from(Buffer.from(b, 'base64')), m = v.reduce((a, x) => a + x, 0) / v.length; let q = 0; for (let i = 0; i < v.length; i++) { v[i] -= m; q += v[i] * v[i]; } q = Math.sqrt(q) || 1; return v.map(x => x / q); };
const memo = new Map(), vec = b => memo.get(b) ?? memo.set(b, unit(b)).get(b);
/** Likeness of two fingerprints, 0 to 1, mirrored or not. */
export function likeness(a, b) { const x = vec(a), y = vec(b); let s = 0, t = 0; for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) { const v = x[r * N + c]; s += v * y[r * N + c]; t += v * y[r * N + N - 1 - c]; } return Math.max(s, t); }
/** Doubles of the pages (fingerprints) of one book: [{ page, with, book, score }]. */
export function compare(pages, slug, library = {}) {
  const bad = []; pages.forEach((p, i) => { for (let j = 0; j < i; j++) { const score = likeness(p, pages[j]); if (score >= IN_BOOK) bad.push({ page: i + 1, with: j + 1, score }); }
    for (const [s, b] of Object.entries(library)) if (s !== slug) (b.pages ?? []).forEach((q, j) => { const score = likeness(p, q); if (score >= IN_LIBRARY) bad.push({ page: i + 1, with: j + 1, book: s, score }); }); }); return bad;
}
