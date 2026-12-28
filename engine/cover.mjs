// Cover scene (384 x 600): painted sky, big tree, sun and three baby animals at the bottom. All original art.
import { Pen, ellipse, scallop, tube, smooth, leaf } from './draw.mjs';
import { animal, head, P, both } from './cute.mjs'; import { COVERS, drawing } from './scenes.mjs';
const paint = (f, id, lw = 1.5) => { const p = new Pen({ lw, color: true, id }); p.ink = '#5a4034'; f(p); return p; };
const path = pts => 'M' + pts.map(p => p.map(v => v.toFixed(1)).join(' ')).join('L') + 'Z';
const rnd = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
/** One friend on the cover: a drawing function placed so that it is at most `w` wide and `h` high, with its feet at (x, bottom). */
export function place(f, x, bottom, w, id, h = 1e9) { const m = paint(f, id), [a, b, c, d] = m.box, s = Math.min(w / (c - a), h / (d - b)), p = paint(f, id, 1.5 / s); return `<g transform="translate(${x - (a + c) / 2 * s} ${bottom - d * s}) scale(${s})">${p.svg()}</g>`; }
function clouds() { const r = rnd(7); return [[40, 60, 95], [330, 40, 100], [300, 215, 90], [60, 235, 80], [200, 300, 130]].map(([x, y, w]) => Array.from({ length: 9 }, () => `<ellipse cx="${x + (r() - .5) * w * 1.5}" cy="${y + (r() - .5) * w * .4}" rx="${w * (.25 + r() * .3)}" ry="${w * (.14 + r() * .16)}"/>`).join('')).join(''); }
function tree() {
  const r = rnd(11), T = '#a97f68', blobs = [[192, 330, 120, 66], [96, 366, 72, 46], [292, 366, 76, 48], [150, 306, 70, 46], [240, 304, 74, 48]], tr = [tube([[176, 610], [186, 500], [192, 420]], [70, 34, 26]), tube([[190, 450], [140, 408], [96, 384]], [24, 9]), tube([[192, 446], [248, 404], [298, 380]], [24, 9]), tube([[192, 430], [200, 380], [218, 330]], [20, 7]), tube([[166, 424], [150, 380], [148, 342]], [12, 5])];
  const dab = (n, col, op) => Array.from({ length: n }, () => { const b = blobs[Math.floor(r() * 5)], a = r() * 6.28, q = Math.sqrt(r()) * .92; return `<ellipse cx="${b[0] + Math.cos(a) * b[2] * q}" cy="${b[1] + Math.sin(a) * b[3] * q}" rx="${8 + r() * 24}" ry="${6 + r() * 15}" fill="${col}" opacity="${op}"/>`; }).join('');
  return `<g filter="url(#wet)"><g fill="#a9b888">${blobs.map(b => `<path d="${path(scallop(ellipse(...b), 13, .42))}"/>`).join('')}</g>${dab(60, '#c4cfa2', .5)}${dab(60, '#7f9468', .38)}${dab(28, '#64794f', .26)}${dab(30, '#dbe2bf', .4)}</g><g filter="url(#wet)"><g fill="${T}">${tr.map(t => `<path d="${path(t)}"/>`).join('')}</g><path d="${path(tube([[164, 612], [180, 505], [188, 425]], [16, 9, 5]))}" fill="#8a6350" opacity=".55"/><path d="${path(tube([[196, 610], [198, 505], [198, 440]], [12, 7, 4]))}" fill="#c9a48c" opacity=".6"/></g>`;
}
const DEFAULT = [c => animal(c, 'lion', 'sit', { hat: q => P.crown(q, -92) }), c => animal(c, 'giraffe', 'sit'), c => animal(c, 'elephant', 'sit')];
/** scene: name of a painted background from scenes.mjs; without it, the big tree. friends: up to three drawing functions (left, middle, right). hero: one big animal and no tree. */
export function coverArt({ friends = DEFAULT, hero, scene } = {}) {
  let art, n = 0; const C = scene && (COVERS[scene] ?? (() => { throw Error(`No cover scene "${scene}". Known: ${Object.keys(COVERS).join(', ')}`); })()), k = { O: (d, x, bottom, w) => place(drawing(d), x, bottom, w, 'sc' + n++), D: f => paint(f, 'sd' + n++).svg() }, sky = C?.sky ?? ['#a9d9e6', '#cfe9f0', '#d9edf0'];
  if (hero) art = place(hero, 192, 590, 330, 'h');
  else { const [l, m, r] = friends; art = (m ? place(m, 192, 590, 128, 'm', 206) : '') + (l ? place(l, 68, 597, 132, 'l', 172) : '') + (r ? place(r, 314, 597, 134, 'r', 172) : ''); }
  const plants = paint(c => { [[8, 590, 58, -100], [16, 594, 50, -60], [376, 590, 58, -84], [368, 594, 48, -124], [128, 600, 34, -80], [256, 600, 34, -100]].forEach(([x, y, L, a]) => c.shape(leaf(x, y, L, L * .42, a, true), { color: '#86a06a', w: .6 })); c.shape(smooth([[-14, 606], [-4, 584], [26, 580], [44, 606]]), { color: '#b9bfc0', w: .7 }); c.shape(smooth([[344, 606], [354, 584], [382, 580], [398, 606]]), { color: '#b9bfc0', w: .7 }); }, 'pl');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="384" height="600" viewBox="0 0 384 600"><defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset=".45" stop-color="${sky[1]}"/><stop offset="1" stop-color="${sky[2]}"/></linearGradient>
<filter id="wet" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="3" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="9" result="d"/><feTurbulence type="fractalNoise" baseFrequency=".018" numOctaves="4" seed="9"/><feColorMatrix values="0 0 0 0 .32  0 0 0 0 .36  0 0 0 0 .2  0 0 0 1.5 -.62" result="m"/><feComposite in="m" in2="d" operator="in"/><feMerge result="z"><feMergeNode in="d"/><feMergeNode/></feMerge></filter>
<filter id="edge" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="3" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="8"/></filter>
<filter id="soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7"/></filter>
<filter id="paper" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".012 .02" numOctaves="4" seed="3"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1.8 -.7"/></filter></defs>
<rect width="384" height="600" fill="url(#sky)"/><rect width="384" height="600" filter="url(#paper)" opacity="${C ? (C.text ? .12 : .4) : .55}"/>${C ? '' : `<g fill="#fff" opacity=".5" filter="url(#soft)">${clouds()}</g>`}
${!C || C.sun ? paint(c => P.sun(c, ...(C?.sun ?? [322, 212]), 17), 's', 2.4).svg().replaceAll('#5a4034', '#f4cf12') : ''}${C ? C.art(k) : hero ? '' : tree()}${art}${C ? '' : plants.svg()}</svg>`;
}
/** Letter colors that can be read on this background. */
export const coverText = c => COVERS[c?.scene]?.text ?? { title: '#df2222', small: '#000' };
export { paint, both, head };
