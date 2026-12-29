// Character kit in the house style: huge head, small body, black shiny eyes, tiny smile.
// Every animal is a "species" (data) drawn in a "pose" (function). Head centre is (0,0), head is about 200 wide.
import { Pen, both, smooth, curve, poly, ellipse, squircle, rrect, tube, scallop, fur, star, heart, leaf, spiral } from './draw.mjs';
const W = '#fff', K = '#000';

// ---------- face ----------
/** kind: dot | big | sparkle | closed | happy | wink | sleepy.  r = size (12-26). */
export function eyes(c, { x = 44, y = 8, r = 17, kind = 'sparkle', lash = false, brow = true, look = 0 } = {}) {
  both(s => {
    const X = s * x, k = kind === 'wink' ? (s < 0 ? 'happy' : 'sparkle') : kind;
    if (k === 'closed') c.line([[X - r, y], [X, y + r * .62], [X + r, y]]);
    else if (k === 'happy') c.line([[X - r, y + r * .3], [X, y - r * .5], [X + r, y + r * .3]]);
    else if (k === 'dot') { c.solid(ellipse(X, y, r * .62, r * .82)); c.solid(ellipse(X - r * .16, y - r * .34, r * .24), W); }
    else if (k === 'big' || k === 'sleepy') {
      c.shape(ellipse(X, y, r * 1.12, r * 1.2), { w: .8 }); const px = X - s * r * .2 + look * r * .25;
      c.solid(ellipse(px, y + r * .14, r * .74, r * .86)); c.solid(ellipse(px - r * .24, y - r * .22, r * .28), W); c.solid(ellipse(px + r * .26, y + r * .48, r * .13), W);
      if (k === 'sleepy') { c.shape(smooth([[X - r * 1.2, y - r * .1], [X - r, y - r], [X, y - r * 1.3], [X + r, y - r], [X + r * 1.2, y - r * .1], [X, y - r * .05]]), { w: .8 }); }
    } else { c.solid(ellipse(X, y, r * .86, r)); c.solid(ellipse(X - r * .26, y - r * .36, r * .33, r * .36), W); c.solid(ellipse(X + r * .28, y + r * .44, r * .16), W); }
    if (lash && k !== 'closed') c.lines([[[X + s * r * .8, y - r * .5], [X + s * r * 1.35, y - r * .85]], [[X + s * r * .95, y - r * .15], [X + s * r * 1.5, y - r * .3]]], { w: .7 });
    if (lash && k === 'closed') c.lines([[[X + s * r * .6, y + r * .4], [X + s * r * .95, y + r * .85]], [[X, y + r * .62], [X + s * r * .1, y + r * 1.15]]], { w: .7 });
    if (brow) c.line([[X - s * r * .45, y - r * 1.75], [X + s * r * .1, y - r * 2], [X + s * r * .6, y - r * 1.75]], { w: .8 });
  });
}
/** kind: tri | oval | big | heart | nostrils | none */
export function nose(c, kind = 'oval', x = 0, y = 30, s = 1) {
  if (kind === 'tri') c.solid(smooth([[x - 11 * s, y - 6 * s], [x, y - 8 * s], [x + 11 * s, y - 6 * s], [x, y + 8 * s]]));
  if (kind === 'heart') c.shape(heart(x, y, 10 * s), { w: .8, color: '#e58a93' });
  if (kind === 'oval') { c.solid(ellipse(x, y, 14 * s, 9.5 * s)); c.solid(ellipse(x - 4 * s, y - 3.5 * s, 4 * s, 2.2 * s), W); }
  if (kind === 'big') { c.solid(ellipse(x, y, 17 * s, 25 * s)); c.solid(ellipse(x - 5 * s, y - 13 * s, 5 * s, 4 * s), W); }
  if (kind === 'red') { c.shape(ellipse(x, y, 13 * s, 11 * s), { color: '#e23b3b', w: .9 }); c.line([[x - 7 * s, y - 2 * s], [x - 3 * s, y - 6 * s]], { w: .6 }); }
  if (kind === 'nostrils') both(k => c.solid(ellipse(x + k * 15 * s, y, 4 * s, 6 * s, k * 15)));
}
/** kind: w | teeth | smile | open | o | flat | none. (x,y) = middle of the mouth. */
export function mouth(c, kind = 'w', x = 0, y = 48, s = 1) {
  if (kind === 'w' || kind === 'teeth') { c.line([[x, y - 11 * s], [x, y]]); both(k => c.line([[x, y], [x + k * 9 * s, y + 8 * s], [x + k * 20 * s, y + 1 * s]])); }
  if (kind === 'teeth') c.shape([rrect(x - 9 * s, y - 1, 9 * s, 15 * s, 3), rrect(x, y - 1, 9 * s, 15 * s, 3)], { w: .7, color: '#fff' }).line([[x, y], [x, y + 13 * s]], { w: .7 });
  if (kind === 'fangs') { c.line([[x - 46 * s, y - 6 * s], [x - 20 * s, y + 8 * s], [x, y + 11 * s], [x + 20 * s, y + 8 * s], [x + 46 * s, y - 6 * s]]); both(k => c.shape(poly([[x + k * 32 * s, y + 3 * s], [x + k * 18 * s, y + 9 * s], [x + k * 24 * s, y + 21 * s]]), { w: .7, color: '#fff' })); }
  if (kind === 'smile') c.line([[x - 24 * s, y - 2 * s], [x, y + 11 * s], [x + 24 * s, y - 2 * s]]);
  if (kind === 'flat') c.line([[x - 14 * s, y], [x, y + 3 * s], [x + 14 * s, y]]);
  if (kind === 'o') c.shape(ellipse(x, y + 4 * s, 8 * s, 10 * s), { color: '#b5545c' });
  if (kind === 'open') { const m = smooth([[x - 24 * s, y - 3 * s], [x, y + 1 * s], [x + 24 * s, y - 3 * s], [x + 16 * s, y + 20 * s], [x, y + 27 * s], [x - 16 * s, y + 20 * s]]); c.within(m, { color: '#a8434f' }, p => p.shape(ellipse(x, y + 27 * s, 15 * s, 12 * s), { w: .8, color: '#f19aa2' })); }
}
export function cheeks(c, { x = 72, y = 38, kind = 'line' } = {}) { both(s => { c.tint(ellipse(s * x, y, 14, 9), '#f6a9a0'); if (kind === 'line') c.lines([[[s * x - 5, y - 4], [s * x - 8, y + 4]], [[s * x + 5, y - 4], [s * x + 2, y + 4]]], { w: .65 }); if (kind === 'oval') c.shape(ellipse(s * x, y, 13, 8), { w: .6, color: '#f6a9a0' }); }); }
export const whiskers = (c, { x = 60, y = 40, len = 42 } = {}) => both(s => c.lines([-1, 0, 1].map(k => [[s * x, y + k * 9], [s * (x + len * .5), y + k * 13 - 2], [s * (x + len), y + k * 17]]), { w: .6 }));

// ---------- ears: drawn before the head so the head covers the base ----------
export function ears(c, type, { x = 72, y = -62, s = 1, col = '#ccc', inner = '#f3c4bd' } = {}) {
  both(k => c.at({ x: k * x, y, flip: k < 0, s }, () => {
    const o = { color: col }, i = { color: inner, w: .75 };
    if (type === 'round') { c.shape(ellipse(4, -6, 34, 34), o); c.shape(ellipse(3, -3, 20, 21), i); }
    if (type === 'small') { c.shape(ellipse(2, -4, 21, 23, 14), o); c.line([[-6, -4], [2, -14], [10, -4]], { w: .7 }); }
    if (type === 'big') { c.shape(ellipse(26, -4, 52, 50), o); c.shape(ellipse(22, 0, 34, 34), i); }
    if (type === 'point') { c.shape(smooth([[-38, 14], [-20, -22], [14, -60], [24, -56], [30, -16], [26, 34]]), o); c.shape(smooth([[-14, 4], [-2, -18], [13, -38], [17, -10], [14, 16]]), i); }
    if (type === 'long') { c.shape(leaf(-14, 24, 150, 52, -76, true), o); c.shape(leaf(-9, 6, 116, 27, -76, true), i); }
    if (type === 'banana') { c.shape(smooth([[-16, 26], [-20, -14], [-4, -52], [14, -66], [20, -50], [16, -14], [14, 26]]), o); c.line([[-2, 12], [-2, -18], [8, -44]], { w: .8 }); }
    if (type === 'petal') { c.shape(smooth([[-26, -8], [6, -26], [36, -10], [42, 22], [22, 38], [-4, 26]]), o); c.line([[2, -4], [22, 4], [26, 20]], { w: .8 }); }
    if (type === 'flop') c.shape(smooth([[-34, -6], [-8, -26], [30, -14], [48, 34], [44, 82], [22, 92], [4, 58], [-6, 24]]), o);
    if (type === 'side') { c.shape(leaf(-8, 30, 88, 44, -8, true), o); c.shape(leaf(16, 27, 50, 20, -8, true), i); }
    if (type === 'elephant') { c.shape(smooth([[-14, 0], [10, -34], [58, -44], [92, -10], [90, 44], [62, 92], [30, 98], [-4, 70]]), o); c.line([[22, -12], [58, -20], [74, 10], [66, 52]], { w: .8 }); }
    if (type === 'fluffy') { c.shape(fur(ellipse(16, 0, 44, 42), 17, .55, (a, b) => a > 14), o); c.line([[2, -14], [20, -16], [30, 4]], { w: .8 }); }
  }));
}

// ---------- species ----------
/** Tuned looks. Copy one and change fields for a new animal; see references/drawing.md. */
export const SPECIES = {
  cat: { col: '#f3b26b', ear: 'point', head: [106, 86], nose: 'heart', mouth: 'w', whiskers: 1, tail: 'long', mark: 'stripes' },
  tiger: { col: '#f6a04a', ear: 'round', head: [106, 90], muzzle: 'cheeks', nose: 'tri', mouth: 'w', tail: 'long', mark: 'stripes' },
  lion: { col: '#f2bf6c', ear: 'round', earAt: [78, -58, .8], head: [94, 86], muzzle: 'cheeks', nose: 'tri', mouth: 'w', tail: 'tuft', mane: 1, mane_col: '#b5713a' },
  dog: { col: '#d9a066', ear: 'flop', earAt: [86, -52, 1], head: [96, 90], muzzle: 'oval', nose: 'oval', mouth: 'open', tail: 'up', mark: 'eyepatch' },
  fox: { col: '#ee8a3f', ear: 'point', head: [108, 82], pow: 2.3, nose: 'oval', mouth: 'w', tail: 'bushy', mark: 'foxface', ruff: 1 },
  bear: { col: '#b98154', ear: 'round', head: [102, 90], muzzle: 'oval', nose: 'oval', mouth: 'w', tail: 'puff' },
  panda: { col: '#fff', col2: '#444', ear: 'round', ear_col: '#444', head: [106, 90], nose: 'oval', mouth: 'w', tail: 'puff', mark: 'panda' },
  koala: { col: '#b9c0c9', ear: 'fluffy', earAt: [96, -42, 1], head: [96, 90], nose: 'big', noseY: 24, mouth: 'smile', mouthY: 62, tail: 'none', tuft: 1 },
  bunny: { col: '#e9ddd2', ear: 'long', earAt: [42, -78, 1], head: [92, 82], nose: 'heart', mouth: 'open', tail: 'puff', tuft: 1 },
  mouse: { col: '#cfcfd6', ear: 'big', earAt: [80, -58, 1], head: [94, 82], nose: 'oval', mouth: 'w', whiskers: 1, tail: 'thin' },
  elephant: { col: '#b7c6dc', ear: 'elephant', earAt: [84, -34, 1.05], head: [90, 90], muzzle: 'trunk', tail: 'tuft', foot: 'nail', tuft: 1 },
  cow: { eyeY: -12, col: '#fff', ear: 'side', earAt: [84, -50, 1], head: [94, 86], pow: 3, muzzle: 'wide', nose: 'nostrils', noseY: 44, mouth: 'smile', mouthY: 62, tail: 'tuft', foot: 'hoof', horns: 'short', mark: 'cow' },
  pig: { col: '#f6bcc0', ear: 'point', earAt: [70, -58, .85], head: [102, 88], muzzle: 'snout', nose: 'nostrils', noseY: 34, mouth: 'smile', mouthY: 66, tail: 'curl', foot: 'hoof' },
  sheep: { col: '#fffaf0', face_col: '#f1dcc6', ear: 'side', earAt: [80, -20, .9], head: [80, 82], nose: 'heart', mouth: 'w', tail: 'puff', foot: 'hoof', wool: 1 },
  raccoon: { col: '#b9b9bf', ear: 'point', earAt: [76, -56, .8], head: [108, 82], nose: 'oval', mouth: 'w', tail: 'ringed', mark: 'mask', ruff: 1 },
  redpanda: { col: '#d9713c', ear: 'round', earAt: [80, -60, .95], head: [106, 84], muzzle: 'oval', nose: 'oval', mouth: 'w', tail: 'ringed', mark: 'redpanda', ruff: 1 },
  monkey: { col: '#a9714b', ear: 'round', earAt: [102, 2, .95], head: [90, 86], nose: 'none', mouth: 'open', mouthY: 40, tail: 'long', mark: 'monkey', tuft: 1 },
  giraffe: { eyeY: -12, neck: 44, col: '#f7cf72', ear: 'side', earAt: [72, -54, .8], head: [84, 90], pow: 2.5, muzzle: 'wide', nose: 'nostrils', noseY: 44, mouth: 'smile', mouthY: 62, tail: 'tuft', foot: 'hoof', horns: 'knob', mark: 'spots' },
  hippo: { eyeY: -12, col: '#b6a7c9', ear: 'small', earAt: [66, -78, 1], head: [96, 88], muzzle: 'wide', nose: 'nostrils', noseY: 34, mouth: 'smile', mouthY: 60, tail: 'puff', foot: 'nail' },
  capybara: { col: '#c08d5c', ear: 'small', earAt: [64, -76, .95], head: [92, 92], pow: 3.3, muzzle: 'block', nose: 'capy', mouth: 'none', eyeY: -24, eyeX: 58, eyeR: 14, cheekX: 78, cheekY: 12, tail: 'none', foot: 'paw', chunky: 1.12 },
  hamster: { col: '#f0b873', ear: 'round', earAt: [64, -68, .7], head: [108, 88], nose: 'tri', mouth: 'w', whiskers: 1, tail: 'none', mark: 'cheekpatch', chunky: 1.1 },
  wolf: { col: '#a9b0ba', ear: 'point', head: [106, 84], pow: 2.3, nose: 'oval', mouth: 'w', tail: 'bushy', mark: 'foxface', ruff: 1, tuft: 1 },
  polarbear: { col: '#ffffff', inner: '#dfe7ee', ear: 'small', earAt: [70, -66, 1.1], head: [100, 88], muzzle: 'oval', nose: 'oval', mouth: 'smile', mouthY: 54, tail: 'puff', chunky: 1.12 },
  leopard: { col: '#f4c063', ear: 'round', earAt: [76, -60, .85], head: [104, 86], muzzle: 'cheeks', nose: 'tri', mouth: 'w', whiskers: 1, tail: 'long', mark: 'rosettes' },
  beaver: { col: '#9c6b44', ear: 'small', earAt: [76, -60, .9], head: [98, 84], muzzle: 'cheeks', nose: 'oval', mouth: 'teeth', mouthY: 52, tail: 'paddle', chunky: 1.08 },
  reindeer: { col: '#b5835a', ear: 'side', earAt: [80, -44, .85], head: [86, 88], muzzle: 'oval', nose: 'red', noseS: 1.25, mouth: 'smile', mouthY: 56, tail: 'puff', foot: 'hoof', horns: 'antler' },
  llama: { col: '#f3e6d0', ear: 'banana', earAt: [44, -84, 1], head: [80, 80], muzzle: 'oval', nose: 'tri', mouth: 'w', tail: 'puff', foot: 'hoof', wool: 1, face_col: '#f3e6d0', neck: 56 },
  skunk: { col: '#5c5c66', ear: 'round', earAt: [74, -56, .7], head: [102, 82], nose: 'oval', mouth: 'w', tail: 'skunk', mark: 'skunk', ear_col: '#5c5c66' },
  meerkat: { col: '#dcb27c', ear: 'small', earAt: [84, -40, .85], head: [90, 82], pow: 2.3, muzzle: 'oval', nose: 'oval', mouth: 'w', tail: 'thin', mark: 'eyepatches', chunky: .88 },
  guineapig: { col: '#d99a5b', ear: 'petal', earAt: [84, -46, 1], head: [106, 86], nose: 'tri', mouth: 'teeth', tail: 'none', mark: 'blaze', tuft: 1, chunky: 1.14 },
  badger: { col: '#8a8d96', ear: 'round', earAt: [78, -54, .62], head: [100, 82], pow: 2.3, nose: 'oval', mouth: 'w', tail: 'puff', mark: 'badger' },
  porcupine: { col: '#a57c5a', ear: 'small', earAt: [80, -46, .8], head: [94, 80], nose: 'oval', mouth: 'w', tail: 'none', tuft: 1, quills: 1 },
  unicorn: { col: '#ffffff', ear: 'point', earAt: [62, -66, .72], head: [90, 88], muzzle: 'wide', muzzle_col: '#fbdde6', nose: 'nostrils', noseY: 44, mouth: 'smile', mouthY: 60, eyeY: -10, tail: 'locks', foot: 'hoof', horns: 'unicorn', locks: 1 },
  trex: { dino: 1, col: '#8cc06b', ear: 'none', head: [104, 88], pow: 2.9, nose: 'nostrils', noseY: 18, noseS: .8, mouth: 'fangs', mouthY: 42, eyeY: -14, tail: 'dino', foot: 'nail', crest: 'spikes', arms: .72, chunky: 1.1 },
  stegosaurus: { dino: 1, col: '#e8a15c', col2: '#7fb27a', ear: 'none', head: [96, 82], pow: 2.6, nose: 'nostrils', noseY: 24, noseS: .8, mouth: 'smile', mouthY: 46, eyeY: -8, tail: 'thagomizer', foot: 'nail', plates: 1, chunky: 1.12 },
  brachiosaurus: { dino: 1, col: '#7fb6c9', ear: 'none', head: [88, 76], pow: 2.6, nose: 'nostrils', noseY: 20, noseS: .8, mouth: 'smile', mouthY: 42, eyeY: -8, tail: 'dino', foot: 'nail', neck: 96, mark: 'bodyspots', chunky: 1.1 },
  otter: { col: '#a47551', ear: 'small', earAt: [84, -52, .9], head: [102, 82], muzzle: 'oval', nose: 'oval', mouth: 'w', whiskers: 1, tail: 'thick' },
};
const sp = s => typeof s === 'string' ? { ...SPECIES[s] ?? fail(`No species "${s}". Known: ${Object.keys(SPECIES).join(', ')}`), name: s } : s;
const fail = m => { throw Error(m); };

function marks(c, S) {
  const [rx, ry] = S.head, d = { color: S.col2 ?? '#6d4a35', w: .75 };
  if (S.mark === 'stripes') { c.shape(poly([[-9, -ry - 9], [9, -ry - 9], [0, -ry + 36]]), d); both(k => { c.shape(smooth([[k * 24, -ry - 9], [k * 42, -ry - 3], [k * 27, -ry + 30]]), d); [2, 28].forEach(y => c.shape(poly([[k * (rx + 12), y], [k * (rx + 12), y + 15], [k * (rx - 26), y + 9]]), d)); }); }
  if (S.mark === 'eyepatch') c.shape(ellipse(48, -2, 38, 46, 12), { color: '#9a6236', w: .8 });
  if (S.mark === 'foxface') both(k => c.shape(smooth([[0, 16], [k * 22, 34], [k * 60, 38], [k * (rx + 26), 22], [k * 70, ry + 26], [0, ry + 26]]), { color: W, w: .8 }));
  if (S.mark === 'panda') both(k => c.shape(ellipse(k * 46, 8, 28, 33, k * 24), { color: S.col2, w: .8 }));
  if (S.mark === 'mask') both(k => c.shape(smooth([[k * 14, 6], [k * 44, -20], [k * 84, -4], [k * (rx + 16), 30], [k * 66, 42], [k * 26, 32]]), { color: '#5d5d66', w: .8 }));
  if (S.mark === 'redpanda') both(k => { c.shape(ellipse(k * 46, -40, 16, 10, k * 14), { color: W, w: .75 }); c.shape(smooth([[k * 60, 26], [k * 96, 8], [k * (rx + 24), 30], [k * 80, 70], [k * 62, 52]]), { color: W, w: .8 }); });
  if (S.mark === 'monkey') c.shape([ellipse(-32, -4, 42, 42), ellipse(32, -4, 42, 42), ellipse(0, 40, 62, 42)], { color: '#f3d3b0', w: .8 });
  if (S.mark === 'eyepatches') both(k => c.shape(ellipse(k * 46, 6, 27, 30, k * 16), { color: '#7a5a3c', w: .8 }));
  if (S.mark === 'rosettes') [[-58, -54, 12], [-30, -72, 10], [0, -62, 11], [30, -72, 10], [58, -54, 12], [-88, -18, 10], [88, -18, 10], [-84, 46, 10], [84, 46, 10]].forEach(([x, y, r]) => c.shape(ellipse(x, y, r, r * .8, x), { color: '#a8702c', w: .75 }));
  if (S.mark === 'skunk') c.shape(smooth([[-20, -ry - 14], [20, -ry - 14], [26, -46], [10, -14], [0, 6], [-10, -14], [-26, -46]]), { color: W, w: .8 });
  if (S.mark === 'badger') { both(k => c.shape(smooth([[k * 24, -ry - 12], [k * 66, -ry - 4], [k * 74, 4], [k * 44, 44], [k * 18, 34], [k * 16, -20]]), { color: '#4b4d55', w: .8 })); }
  if (S.mark === 'blaze') { c.shape(smooth([[-16, -ry - 14], [16, -ry - 14], [20, -30], [40, 20], [44, 70], [0, 100], [-44, 70], [-40, 20], [-20, -30]]), { color: W, w: .8 }); }
  if (S.mark === 'cow') { c.shape(ellipse(60, -34, 48, 50, 20), { color: '#5b4a42', w: .8 }); }
  if (S.mark === 'cheekpatch') { both(k => c.shape(ellipse(k * 64, 58, 42, 34), { color: W, w: .8 })); }
  if (S.mark === 'spots') [[-52, -58, 13], [-26, -74, 10], [46, -62, 14], [70, -30, 9], [-74, -26, 9]].forEach(([x, y, r]) => c.shape(squircle(x, y, r, r * .85, 2.6), { color: '#c98435', w: .75 }));
}
/** Head only. o: eye (kind), lash, mouth, tilt, hat(c) drawn on top, plus any species field to override. */
/** Long neck (giraffe, llama, brachiosaurus). Poses draw it before a scarf or a held thing, so it does not hide them. */
function neck(c, S, nk = S.neck ?? 0) {
  if (nk) { const T = tube([[0, 96], [0, 10 - nk]], [92, 74]); if (S.wool) c.shape(scallop(T, 16, .45), { color: S.col }); else c.within(T, { color: S.col }, () => { if (S.mark === 'spots') [[-26, 40, 11], [24, 14, 12], [-20, -8, 10], [22, 62, 10]].forEach(([x, y, r]) => c.shape(squircle(x, y, r, r * .85, 2.6), { color: '#c98435', w: .75 })); }); }
}
export function head(c, species, o = {}) {
  const S = { ...sp(species), ...Object.fromEntries(['mouth', 'nose', 'mark', 'tuft', 'ear'].filter(k => o[k] !== undefined).map(k => [k, o[k]])) }, [rx, ry] = S.head, [ex, ey, es] = S.earAt ?? [72, -58, 1];
  const nk = o.noNeck ? 0 : S.neck ?? 0;
  if (!o.neckDone) neck(c, S, nk);
  c.at({ y: -nk, rot: o.tilt ?? 0 }, () => {
    if (S.quills) c.shape(fur(ellipse(0, -14, rx + 22, ry + 12), 26, 1.15, (x, y) => y < 34, 0), { color: '#6f5138' }); // no quills under the chin: they would hide the paws
    if (S.locks) c.shape(scallop(smooth([[20, -ry - 14], [-40, -ry - 8], [-rx - 14, -30], [-rx - 28, 40], [-rx - 6, 96], [-50, 60], [0, 0]]), 12, .4), { color: '#f3a6c4' });
    if (S.crest === 'spikes') [[-54, -ry + 12, -28], [-20, -ry, -10], [20, -ry, 10], [54, -ry + 12, 28]].forEach(([x, y, a]) => c.shape(leaf(x, y + 22, 56, 36, -90 + a), { color: '#f2c14e' }));
    if (S.plates && !o.hat) [[-34, -ry + 8, -16, 50], [0, -ry + 2, 0, 60], [34, -ry + 8, 16, 50]].forEach(([x, y, a, L]) => c.shape(leaf(x, y + 24, L + 18, 40, -90 + a), { color: S.col2 }));
    if (S.horns === 'side') both(k => { c.shape(leaf(k * (rx - 22), -34, 58, 32, k > 0 ? -24 : 204), { color: '#f5e6c8' }); c.shape(leaf(k * (rx - 22), 44, 50, 28, k > 0 ? 24 : 156), { color: '#f5e6c8' }); });
    if (S.horns === 'antler') both(k => c.shape([tube([[k * 34, -ry + 14], [k * 48, -ry - 32], [k * 78, -ry - 74]], [16, 13]), tube([[k * 48, -ry - 30], [k * 84, -ry - 34]], 13), tube([[k * 57, -ry - 50], [k * 46, -ry - 80]], 12)], { color: '#d9b98c' }));
    if (S.mane) c.shape(scallop(ellipse(0, 6, rx + 36, ry + 38), 15, .5), { color: S.mane_col });
    S.back?.(c, S, o);
    if (S.horns === 'short') both(k => c.shape(smooth([[k * 40, -ry + 14], [k * 46, -ry - 14], [k * 62, -ry - 28], [k * 66, -ry - 6], [k * 64, -ry + 24]]), { color: '#f5e6c8' }));
    if (S.horns === 'knob') both(k => c.shape([tube([[k * 26, -ry + 8], [k * 30, -ry - 26]], 13), ellipse(k * 31, -ry - 32, 13)], { color: '#c98435' }));
    if (S.ear !== 'none') ears(c, S.ear, { x: ex, y: ey, s: es, col: S.ear_col ?? S.col });
    let H = squircle(0, 0, rx, ry, S.pow ?? 2.45);
    if (S.ruff) H = fur(H, 34, .75, (x, y) => y > 12 && Math.abs(x) > rx * .62, .1);
    c.within(H, { color: S.face_col ?? S.col }, () => { if (!o.back || ['stripes', 'spots', 'rosettes', 'skunk'].includes(S.mark)) marks(c, S); });
    if (S.horns === 'unicorn') c.within(poly([[-15, -ry + 12], [15, -ry + 12], [0, -ry - 62]]), { color: '#f7cf4a' }, () => [0, 20, 38].forEach(q => c.line([[-20, -ry + 2 - q], [20, -ry - 8 - q]], { w: .7 })));
    if (S.locks) c.shape(scallop(smooth([[-8, -ry - 6], [26, -ry + 2], [40, -44], [22, -28], [-2, -46], [-26, -30], [-36, -60]]), 8, .4), { color: '#f3a6c4' });
    if (S.wool) c.shape(scallop(smooth([[-70, -46], [-40, -92], [0, -104], [40, -92], [70, -46], [38, -42], [0, -48], [-38, -42]]), 13, .5), { color: S.col });
    if (S.tuft && !o.hat) c.lines([[[0, -ry + 2], [-10, -ry - 14], [-22, -ry - 18]], [[2, -ry + 2], [2, -ry - 18], [-3, -ry - 27]], [[5, -ry + 2], [14, -ry - 12], [22, -ry - 14]]]);
    if (o.back) { o.hat && c.at({ y: 90 - ry }, () => o.hat(c, S)); return; } // seen from behind: no face
    const mw = S.muzzle, my = S.muzzleY ?? 42;
    if (mw === 'oval') c.shape(ellipse(0, my, 38, 30), { color: '#f6e3cb', w: .8 });
    if (mw === 'cheeks') c.shape([ellipse(-19, my, 25, 20), ellipse(19, my, 25, 20)], { color: '#fdf0dc', w: .8 });
    if (mw === 'snout') c.shape(ellipse(0, 34, 36, 25), { color: '#ef9aa3' });
    if (mw === 'wide') c.shape(squircle(0, 48, 66, 37, 2.5), { color: S.muzzle_col ?? '#f7dcc4' });
    // Capybara: long blunt face, wide nose pad on top of the muzzle, small mouth right below it.
    if (mw === 'block') { c.line([[-58, 46], [-54, 22], [-34, 3], [0, -3], [34, 3], [54, 22], [58, 46]], { w: .8 }); }
    if (S.nose === 'capy') { c.shape(squircle(0, 22, 35, 17, 2.4), { color: '#7a5238', w: .8 }); both(k => c.solid(ellipse(k * 16, 23, 5, 7.5, k * 24))); c.line([[0, 40], [0, 54]]); const m = o.mouth ?? 'w'; mouth(c, m === 'none' ? 'w' : m, 0, m === 'open' ? 54 : 55, 1.1); }
    else { nose(c, S.nose, 0, S.noseY ?? (mw ? 30 : 32), S.noseS ?? 1); if (mw !== 'trunk') mouth(c, S.mouth ?? 'w', 0, S.mouthY ?? (S.nose === 'none' ? 44 : 50), S.mouthS ?? 1); }
    eyes(c, { x: S.eyeX ?? 46, y: S.eyeY ?? 4, r: S.eyeR ?? 18, kind: o.eye ?? 'sparkle', lash: o.lash, brow: o.brow ?? S.mark !== 'mask', look: o.look });
    if (mw === 'trunk') { c.shape(tube([[0, 20], [-3, 62], [6, 96], [34, 104], [46, 88]], [44, 36, 27, 22]), { color: S.col }); c.lines([[[-14, 44], [0, 49], [14, 43]], [[-15, 62], [-2, 67], [12, 61]], [[-10, 80], [0, 82], [11, 74]]], { w: .7 }); }
    cheeks(c, { x: S.cheekX ?? rx - 26, y: S.cheekY ?? 38, kind: S.whiskers || S.mark === 'cheekpatch' ? 'none' : o.cheek ?? 'line' });
    if (S.whiskers) whiskers(c, { x: rx - 32, y: 38, len: 44 });
    S.front?.(c, S, o); o.hat && c.at({ y: 90 - ry }, () => o.hat(c, S));
  });
}

// ---------- body parts ----------
const toes = (c, x, y, r, kind = 'paw') => { if (kind === 'hoof') c.line([[x - r, y - r * .5], [x, y - r * .36], [x + r, y - r * .5]], { w: .8 }); else if (kind === 'nail') [-.55, 0, .55].forEach(k => c.line([[x + (k - .15) * r, y + r * .44], [x + k * r, y + r * .16], [x + (k + .15) * r, y + r * .44]], { w: .7 })); else [-.32, .32].forEach(k => c.line([[x + k * r, y - r * .06], [x + k * r * 1.05, y + r * .42]], { w: .8 })); };
/** Tail starting at (x,y), going right and up. */
export function tail(c, S, x, y, o = {}) {
  const col = { color: S.col }; c.at({ x, y, flip: o.flip, s: o.s ?? 1, rot: o.rot ?? 0 }, () => {
    if (S.tail === 'long') { const t = tube([[-14, 6], [34, 8], [58, -26], [44, -62], [58, -86]], [22, 20]); c.within(t, col, () => { if (S.mark === 'stripes') [[34, 8, 20], [58, -26, 80], [47, -56, 100]].forEach(([a, b, r]) => c.shape(ellipse(a, b, 6, 20, r + 0), { color: '#6d4a35', w: .75 })); }); }
    if (S.tail === 'paddle') c.within(ellipse(44, -12, 58, 28, -28), { color: '#6f4a30' }, () => { [-60, -30, 0, 30, 60].forEach(q => { c.line([[q, 60], [q + 90, -80]], { w: .65, straight: true }); c.line([[q - 20, -80], [q + 80, 60]], { w: .65, straight: true }); }); });
    if (S.tail === 'skunk') { const t = smooth([[-18, 8], [30, 14], [74, -10], [92, -60], [74, -120], [34, -132], [22, -104], [44, -84], [40, -48], [14, -24]]); c.within(t, col, () => c.shape(tube([[-6, -4], [40, -8], [66, -44], [62, -90], [40, -120]], [10, 20, 22, 14]), { color: W, w: .8 })); }
    if (S.tail === 'locks') c.shape(scallop(smooth([[-16, 6], [30, -14], [66, 10], [74, 58], [48, 88], [40, 44], [10, 28]]), 11, .4), { color: '#f3a6c4' });
    const dt = tube([[-30, 0], [30, 14], [78, -4], [104, -44]], [64, 42, 24, 9]);
    if (S.tail === 'dino') c.shape(dt, col);
    if (S.tail === 'thagomizer') { [[84, -14, 24], [100, -34, 10], [74, -2, -130], [92, -30, -165]].forEach(([a, b, q]) => c.shape(leaf(a, b, 42, 17, q), { color: '#f5e6c8' })); c.shape(dt, col); }
    if (S.tail === 'club') { c.shape([ellipse(106, -50, 24, 21), ellipse(90, -36, 14, 14)], { color: S.col2 }); c.shape(tube([[-30, 0], [30, 14], [74, 0], [96, -32]], [64, 40, 24, 14]), col); }
    if (S.tail === 'thin') c.shape(tube([[-10, 4], [30, 10], [56, -14], [50, -46], [70, -64]], [10, 6]), { color: '#f1b5b5' });
    if (S.tail === 'thick') c.shape(tube([[-20, 0], [30, 12], [78, 6]], [42, 14]), col);
    if (S.tail === 'puff') c.shape(scallop(ellipse(8, -4, 20, 19), 8, .5), { color: S.name === 'bunny' ? W : S.col });
    if (S.tail === 'up') c.shape(tube([[-12, 6], [20, -10], [30, -44]], [24, 13]), col);
    if (S.tail === 'curl') c.line([[-6, 2], [14, -2], [22, -16], [12, -24], [4, -14], [16, -4], [32, -10]], { w: 1.3 });
    if (S.tail === 'tuft') { c.shape(tube([[-10, 0], [28, 2], [44, 30]], 9), col); c.shape(leaf(42, 24, 38, 22, 70, true), { color: S.mane_col ?? '#8a5a3a' }); }
    if (S.tail === 'bushy') { const t = smooth([[-16, 8], [26, 14], [70, -2], [92, -46], [84, -92], [62, -70], [34, -48], [18, -22]]); c.within(t, col, () => c.shape(scallop(ellipse(88, -88, 34, 34), 9, .5), { color: W, w: .8 })); }
    if (S.tail === 'ringed') { const p = [[-12, 6], [34, 10], [66, -20], [70, -66], [58, -98]], t = tube(p, [30, 44, 46, 38, 16]); c.within(t, col, () => [[18, 8, 6], [46, 0, 38], [66, -26, 70], [69, -56, 95], [62, -84, 110]].forEach(([a, b, r]) => c.shape(ellipse(a, b, 8, 34, r), { color: '#6b4a3c', w: .75 }))); }
  });
}
function bodyMarks(c, S, pts) { if (S.armor) { pts.forEach(([x, y, r]) => { if (!r || Math.abs(x) < 70) return; c.shape(ellipse(x, y - 14, r * 1.05, r * .8), { color: S.col2, w: .75 }); }); } if (S.mark === 'rosettes' || S.mark === 'bodyspots') { pts.forEach(([x, y, r]) => c.shape(ellipse(x, y, r * .95, r * .78), { color: S.mark === 'rosettes' ? '#a8702c' : '#a9d4e2', w: .75 })); } const k = { color: S.mark === 'spots' ? '#c98435' : S.mark === 'cow' ? '#5b4a42' : '#6d4a35', w: .75 }; if (S.mark === 'spots' || S.mark === 'cow') pts.filter((_, i) => S.mark !== 'cow' || i % 2 === 0).forEach(([x, y, r]) => c.shape(squircle(x, y, r * (S.mark === 'cow' ? 1.7 : 1), r * (S.mark === 'cow' ? 1.4 : .85), 2.5), k)); if (S.mark === 'stripes') pts.forEach(([x, y, r, q = 1]) => c.shape(poly([[x + q * 34, y - 7], [x + q * 34, y + 8], [x - q * 8, y + 2]]), k)); }
const wool = (S, p, n) => S.wool ? scallop(p, n, .5) : p;

// ---------- poses. All take (c, species, o); o goes to head() too. ----------
export const POSES = {
  /** Sitting like a kitten, front view. */
  sit(c, s, o = {}) {
    const S = sp(s), w = (S.chunky ?? 1); tail(c, S, 62 * w, 208);
    both(k => c.shape(ellipse(k * 58 * w, 196, 36, 42), { color: S.col }));
    both(k => { c.shape(ellipse(k * 66 * w, 230, 30, 14), { color: S.col }); toes(c, k * 70 * w, 230, 22, S.foot); });
    const T = wool(S, smooth([[-44 * w, 62], [-54 * w, 120], [-50 * w, 180], [-42, 228], [42, 228], [50 * w, 180], [54 * w, 120], [44 * w, 62]]), 20);
    c.within(T, { color: S.col }, () => { if (S.belly !== 0 && !S.wool) c.tint(ellipse(0, 122, 34, 44), '#ffffff88'); bodyMarks(c, S, [[-50, 130, 12, -1], [50, 130, 12, 1], [-48, 162, 12, -1], [48, 162, 12, 1]]); });
    if (!S.wool) c.line([[-22, 108], [0, 124], [22, 108]], { w: .8 });
    c.line([[0, 166], [0, 218]]); both(k => { c.shape(ellipse(k * 24, 228, 25, 14), { color: S.col }); toes(c, k * 24, 229, 20, S.foot); });
    neck(c, S); o.extra?.(c, S); head(c, S, { ...o, neckDone: 1 });
  },
  /** Sitting like a teddy bear with soles showing. o.hold(c) draws something between the paws, around (0,150). */
  teddy(c, s, o = {}) {
    const S = sp(s), w = S.chunky ?? 1; tail(c, S, 70 * w, 200, { s: .9 });
    both(k => c.shape(tube([[k * 30, 196], [k * 78 * w, 206]], [58, 50]), { color: S.col }));
    c.within(wool(S, smooth([[-46 * w, 60], [-70 * w, 130], [-66 * w, 196], [-30, 226], [30, 226], [66 * w, 196], [70 * w, 130], [46 * w, 60]]), 20), { color: S.mark === 'panda' ? W : S.col }, () => { bodyMarks(c, S, [[-60, 110, 11, -1], [60, 110, 11, 1], [-58, 140, 11, -1], [58, 140, 11, 1]]); if (!S.wool && S.belly !== 0) c.shape(ellipse(0, 168, 44 * w, 48), { color: '#fbeedb', w: .8 }); });
    both(k => c.at({ x: k * 92 * w, y: 208, rot: k * 16, flip: k < 0 }, () => { c.shape(ellipse(0, 0, 31, 38), { color: S.ear_col ?? S.col }); if (S.foot === 'hoof') c.line([[0, -30], [0, -6]]); else if (S.foot === 'nail') toes(c, 0, -30, 26, 'nail'); else { c.shape(ellipse(0, 11, 16, 14), { color: '#f5c1bb', w: .75 }); [[-15, -11], [0, -19], [15, -11]].forEach(([a, b]) => c.shape(ellipse(a, b, 5.5, 7), { color: '#f5c1bb', w: .7 })); } }));
    neck(c, S); o.hold?.(c, S);
    both(k => { const wide = o.holdW ?? (o.hold ? 34 : 26); c.shape(tube([[k * 60 * w, 104], [k * 72 * w, 136], [k * wide, 160]], S.arms ? [26, 26, 22] : [32, 34, 30]), { color: S.ear_col ?? S.col }); c.lines([[[k * (wide - 9), 156], [k * (wide - 1), 158]], [[k * (wide - 8), 165], [k * wide, 166]]], { w: .7 }); });
    o.extra?.(c, S); head(c, S, { ...o, neckDone: 1 });
  },
  /** Standing on four legs, side body, face to the viewer. o.legs: 'walk' for a step. */
  stand(c, s, o = {}) {
    const S = sp(s), L = 206, wk = o.legs === 'walk' ? 1 : 0; tail(c, S, 208, 112, { s: .95 });
    const leg = (x, dx, far) => { c.shape(tube([[x, 150], [x + dx, L]], [42, 38]), { color: S.col }); };
    leg(66, 14 * wk, 1); leg(186, -14 * wk, 1); [[66, 14 * wk], [186, -14 * wk]].forEach(([x, d]) => toes(c, x + d, L + 6, 19, S.foot));
    const B = wool(S, squircle(120, 108, 100, 60, 2.5), 22), fl = [[34, -16 * wk], [156, 16 * wk]].map(([x, d]) => tube([[x, 130], [x + d, L + 10]], [46, 42]));
    c.within(S.wool ? [B] : [B, ...fl], { color: S.col }, () => bodyMarks(c, S, S.mark === 'stripes' ? [[110, 58, 0, 0], [130, 70, 10, 1], [165, 84, 10, 1], [150, 110, 10, 1]] : [[118, 78, 13], [154, 92, 15], [186, 116, 12], [128, 120, 12], [160, 140, 10]]));
    if (S.wool) { fl.forEach(f => c.shape(f, { color: S.face_col })); c.shape(B, { color: S.col }); c.lines([[[90, 92], [102, 104], [116, 94]], [[140, 116], [152, 128], [166, 118]], [[150, 74], [162, 86], [176, 76]]]); }
    [[34, -16 * wk], [156, 16 * wk]].forEach(([x, d]) => toes(c, x + d, L + 16, 21, S.foot));
    neck(c, S); o.extra?.(c, S); head(c, S, { ...o, neckDone: 1 });
  },
  /** Curled up asleep. */
  sleep(c, s, o = {}) {
    const S = sp(s); if (S.tail !== 'none') tail(c, S, 196, 66, { s: .9 });
    c.within(wool(S, smooth([[-30, 90], [0, 10], [70, -34], [150, -20], [204, 40], [200, 92], [150, 100], [40, 100]]), 22), { color: S.col }, () => bodyMarks(c, S, S.mark === 'stripes' ? [[130, -10, 9, 1], [150, 16, 9, 1]] : [[110, -4, 13], [150, 14, 14], [120, 36, 12]]));
    c.line([[128, 98], [118, 56], [150, 34], [184, 52]]); c.shape(ellipse(136, 97, 34, 14), { color: S.col }); toes(c, 122, 98, 20, S.foot);
    both(k => { c.shape(ellipse(k * 40, 92, 32, 15), { color: S.col }); toes(c, k * 40 - 4, 93, 21, S.foot); }); o.extra?.(c, S);
    head(c, S, { eye: 'closed', noNeck: 1, ...(S.mouth === 'open' ? { mouth: 'w' } : {}), ...o });
    if (o.zzz !== false) [[122, -62, 9], [150, -100, 13], [186, -148, 18]].forEach(([x, y, r]) => c.line([[x - r, y - r], [x + r, y - r], [x - r, y + r], [x + r, y + r]], { straight: true, w: 1 }));
  },
  /** Standing up on two legs, one arm waving. o.arms: 'wave' | 'up' | 'down'. o.hand(c) draws in the raised paw at (112,52). */
  wave(c, s, o = {}) {
    const S = sp(s), a = o.arms ?? 'wave', w = S.chunky ?? 1, col = { color: S.ear_col ?? S.col }; tail(c, S, 58 * w, 186);
    both(k => { c.shape(tube([[k * 30 * w, 190], [k * 32 * w, 236]], [48, 44]), col); c.shape(ellipse(k * 36 * w, 250, 33, 16), col); toes(c, k * 38 * w, 250, 25, S.foot); });
    both(k => { const up = a === 'up' || (a === 'wave' && k > 0); if (up) { if (k > 0) o.hand?.(c, S); c.shape(tube([[k * 48 * w, 112], [k * 92 * w, 96], [k * 122 * w, 56]], [34, 32, 32]), col); c.lines([[[k * 118 * w, 44], [k * 114 * w, 54]], [[k * 128 * w, 47], [k * 124 * w, 57]]], { w: .7 }); } });
    c.within(wool(S, smooth([[-42 * w, 60], [-62 * w, 130], [-58 * w, 192], [-28, 216], [28, 216], [58 * w, 192], [62 * w, 130], [42 * w, 60]]), 20), { color: S.mark === 'panda' ? W : S.col }, () => { if (!S.wool && S.belly !== 0) c.shape(ellipse(0, 160, 40 * w, 48), { color: '#fbeedb', w: .8 }); bodyMarks(c, S, [[-54, 120, 11, -1], [54, 120, 11, 1], [-54, 150, 11, -1], [54, 150, 11, 1]]); });
    both(k => { if (a === 'down' || (a === 'wave' && k < 0)) c.shape(tube([[k * 52 * w, 104], [k * 70 * w, 138], [k * 58 * w, 170]], [32, 32, 30]), col); });
    neck(c, S); o.extra?.(c, S); head(c, S, { ...o, neckDone: 1 });
  },
  /** Seen from behind, sitting. */
  back(c, s, o = {}) {
    const S = sp(s), w = S.chunky ?? 1; both(k => c.shape(ellipse(k * 58 * w, 206, 38, 38), { color: S.col }));
    c.within(wool(S, smooth([[-44 * w, 62], [-66 * w, 130], [-70 * w, 196], [-40, 234], [40, 234], [70 * w, 196], [66 * w, 130], [44 * w, 62]]), 20), { color: S.col }, () => bodyMarks(c, S, [[-60, 110, 11, -1], [60, 110, 11, 1], [-60, 142, 11, -1], [60, 142, 11, 1]]));
    if (S.tail !== 'none') tail(c, S, 24, 214, { s: .9 }); neck(c, S); o.extra?.(c, S); head(c, S, { ...o, back: 1, neckDone: 1 });
  },
  /** Hanging by both hands from a bar at y = -150. */
  hang(c, s, o = {}) {
    const S = sp(s), w = S.chunky ?? 1, x = S.head[0] + 26, col = { color: S.ear_col ?? S.col }; tail(c, S, 54 * w, 186);
    both(k => { c.shape(tube([[k * 26 * w, 190], [k * 36 * w, 232], [k * 30 * w, 262]], [46, 42, 38]), col); toes(c, k * 30 * w, 262, 20, S.foot); });
    both(k => c.shape(tube([[k * 40 * w, 112], [k * (x + 4), 50], [k * x, -60], [k * x, -150]], [34, 34, 32, 32]), col)); both(k => c.lines([[[k * x - 6, -160], [k * x - 6, -148]], [[k * x + 6, -160], [k * x + 6, -148]]], { w: .7 }));
    c.within(wool(S, smooth([[-42 * w, 60], [-60 * w, 130], [-56 * w, 192], [-28, 216], [28, 216], [56 * w, 192], [60 * w, 130], [42 * w, 60]]), 20), { color: S.col }, () => { if (!S.wool && S.belly !== 0) c.shape(ellipse(0, 160, 38 * w, 46), { color: '#fbeedb', w: .8 }); bodyMarks(c, S, [[-54, 120, 11, -1], [54, 120, 11, 1], [-54, 150, 11, -1], [54, 150, 11, 1]]); });
    neck(c, S); o.extra?.(c, S); head(c, S, { ...o, neckDone: 1 });
  },
  /** In the air: arms up, legs apart. */
  jump(c, s, o = {}) {
    const S = sp(s), w = S.chunky ?? 1, x = S.head[0], col = { color: S.ear_col ?? S.col }; tail(c, S, 58 * w, 170);
    both(k => { c.shape(tube([[k * 26 * w, 176], [k * 86 * w, 196], [k * 116 * w, 240]], [48, 42, 36]), col); toes(c, k * 116 * w, 242, 20, S.foot); });
    both(k => c.shape(tube([[k * 44 * w, 110], [k * (x + 2), 92], [k * (x + 40), 30]], [34, 32, 30]), col));
    c.within(wool(S, smooth([[-42 * w, 60], [-60 * w, 126], [-52 * w, 184], [-24, 204], [24, 204], [52 * w, 184], [60 * w, 126], [42 * w, 60]]), 20), { color: S.col }, () => { if (!S.wool && S.belly !== 0) c.shape(ellipse(0, 150, 38 * w, 44), { color: '#fbeedb', w: .8 }); bodyMarks(c, S, [[-54, 118, 11, -1], [54, 118, 11, 1], [-54, 146, 11, -1], [54, 146, 11, 1]]); });
    neck(c, S); o.extra?.(c, S); head(c, S, { ...o, neckDone: 1 });
  },
  /** Sitting sideways on something (seat at y = 206), legs and arms to the right. */
  side(c, s, o = {}) {
    const S = sp(s), w = S.chunky ?? 1, col = { color: S.ear_col ?? S.col }; if (S.tail !== 'none') tail(c, S, -44 * w, 184, { flip: true, s: .9 });
    c.shape(tube([[10, 176], [92 * w, 172], [112 * w, 226]], [52, 46, 36]), col); c.shape(ellipse(124 * w, 238, 28, 15), col);
    c.within(wool(S, smooth([[-38 * w, 60], [-58 * w, 130], [-56 * w, 186], [-20, 206], [40, 202], [52 * w, 150], [40 * w, 60]]), 20), { color: S.col }, () => bodyMarks(c, S, [[-50, 118, 11, -1], [-50, 148, 11, -1]]));
    c.shape(tube([[4, 184], [80 * w, 184], [94 * w, 240]], [54, 48, 38]), col); c.shape(ellipse(106 * w, 252, 30, 16), col); toes(c, 110 * w, 252, 22, S.foot);
    neck(c, S); o.extra?.(c, S); c.shape(tube([[8, 112], [54, 138], [104, 116]], [34, 32, 28]), col); c.lines([[[104, 108], [114, 110]], [[106, 118], [116, 119]]], { w: .7 }); head(c, S, { ...o, neckDone: 1 });
  },
  /** Lying on the tummy, feet up. Ground at y = 112. */
  belly(c, s, o = {}) {
    const S = sp(s), col = { color: S.ear_col ?? S.col }; both(k => { c.shape(tube([[200, 78], [228 + k * 12, 30], [206 + k * 20, -24]], [44, 38, 34]), col); c.shape(ellipse(204 + k * 20, -36, 20, 25, 10), col); }); if (S.tail !== 'none') tail(c, S, 176, 34, { s: .8 });
    c.within(wool(S, smooth([[-20, 40], [60, 14], [150, 4], [218, 40], [218, 92], [150, 112], [20, 112]]), 20), { color: S.col }, () => bodyMarks(c, S, S.mark === 'stripes' ? [[110, 22, 9, 1], [150, 30, 9, 1]] : [[100, 36, 12], [146, 30, 13], [130, 66, 12]]));
    both(k => { c.shape(ellipse(k * 42, 96, 32, 16), { color: S.col }); toes(c, k * 42 - 3, 97, 21, S.foot); }); o.extra?.(c, S); head(c, S, { noNeck: 1, ...o });
  },
  /** Only head and paws over the edge of something. o.front(c) draws that thing; its top edge must be at y = 84. */
  peek(c, s, o = {}) { const S = sp(s); o.behind?.(c, S); const by = o.short ? 92 : 130; c.shape(smooth([[-60, 40], [-74, by], [74, by], [60, 40]]), { color: S.col }); head(c, S, { noNeck: 1, ...o }); o.front?.(c, S); if (!o.short) paws(c, S); },
};
/** The two paws of `peek`, over an edge at y = 84. */
export const paws = (c, s) => { const S = sp(s); both(k => { c.shape(ellipse(k * 58, 92, 25, 19), { color: S.col }); toes(c, k * 58, 94, 20, S.foot); }); };
// Parts behind the body: back plates, quills. Drawn first in every pose.
function deco(c, S, pose) {
  if (S.plates) { const o = { color: S.col2 }; if (pose === 'stand') [[62, 64, 58, -112], [104, 58, 74, -98], [148, 60, 74, -82], [188, 74, 56, -62]].forEach(([x, y, L, a]) => c.shape(leaf(x, y + 14, L, L * .74, a), o)); else if (pose === 'sleep') [[70, -8, 56, -112], [108, -18, 66, -94], [150, -8, 60, -74], [184, 22, 48, -46]].forEach(([x, y, L, a]) => c.shape(leaf(x, y + 14, L, L * .74, a), o)); }
  if (S.quills) { if (pose === 'stand') c.shape(fur(ellipse(124, 86, 112, 62), 24, 1, (x, y) => y < 110, .2), { color: '#6f5138' }); else if (pose === 'sleep') c.shape(fur(ellipse(116, 34, 108, 74), 24, 1, (x, y) => y < 60, .2), { color: '#6f5138' }); else c.shape(fur(ellipse(0, 150, 92, 84), 24, 1, (x, y) => y < 200, 0), { color: '#6f5138' }); }
}
/** Short form: animal(c, 'fox', 'sit', {eye:'happy'}) */
export function animal(c, species, pose = 'sit', o = {}) { const f = POSES[pose] ?? fail(`No pose "${pose}". Known: ${Object.keys(POSES).join(', ')}`); const S = sp(species); if (pose !== 'peek') deco(c, S, pose); f(c, S, o); return c; }

// ---------- props (centre x,y; r = size) and scenery ----------
export const P = {
  heart: (c, x, y, r = 16, o) => c.shape(heart(x, y, r), { color: '#e8605f', ...o }),
  star: (c, x, y, r = 16, o) => c.shape(star(x, y, r), { color: '#f7cf4a', ...o }),
  flower(c, x, y, r = 16, n = 5) { for (let i = 0; i < n; i++) { const a = i / n * 6.283 - 1.57; c.shape(ellipse(x + Math.cos(a) * r * .62, y + Math.sin(a) * r * .62, r * .46), { w: .8, color: '#f6a5b8' }); } c.shape(ellipse(x, y, r * .36), { w: .8, color: '#f7cf4a' }); },
  stemFlower(c, x, y, h = 70, r = 20) { c.shape(tube([[x, y], [x + 4, y - h / 2], [x, y - h]], 6), { w: .8, color: '#7fae5b' }); c.shape(leaf(x + 2, y - h * .3, h * .42, h * .2, -30), { w: .8, color: '#7fae5b' }); c.shape(leaf(x + 1, y - h * .2, h * .4, h * .2, 212), { w: .8, color: '#7fae5b' }); P.flower(c, x, y - h, r); },
  balloon(c, x, y, r = 34, to = [x, y + 120]) { c.line([[x, y + r * 1.25], [(x + to[0]) / 2 + 10, (y + to[1]) / 2 + r / 2], to], { w: .8 }); c.shape(poly([[x - 7, y + r * 1.4], [x + 7, y + r * 1.4], [x, y + r * 1.1]]), { color: '#e8605f' }); c.shape(ellipse(x, y, r, r * 1.18), { color: '#e8605f' }); c.line([[x - r * .55, y - r * .2], [x - r * .45, y - r * .6], [x - r * .15, y - r * .85]], { w: .8 }); },
  butterfly(c, x, y, r = 24, rot = 15) { c.at({ x, y, rot, s: r / 24 }, () => { both(k => { c.shape(ellipse(k * 15, -9, 15, 13, k * -28), { color: '#f3a6c4' }); c.shape(ellipse(k * 12, 11, 10, 10), { color: '#f7cf4a' }); c.shape(ellipse(k * 16, -9, 5), { w: .7 }); c.line([[0, -13], [k * 5, -24], [k * 12, -27]], { w: .7 }); }); c.shape(ellipse(0, 0, 4, 15), { color: '#6b4a3c' }); }); },
  bow(c, x, y, r = 20) { both(k => c.shape(smooth([[x, y], [x + k * r * .7, y - r * .7], [x + k * r * 1.35, y - r * .4], [x + k * r * 1.35, y + r * .4], [x + k * r * .7, y + r * .7]]), { color: '#e8605f' })); c.shape(ellipse(x, y, r * .34, r * .38), { color: '#e8605f' }); },
  ball(c, x, y, r = 34) { c.within(ellipse(x, y, r), { color: '#fff' }, () => { both(k => c.shape(ellipse(x + k * r * 1.02, y, r * .62, r * 1.3), { color: k > 0 ? '#e8605f' : '#58a7d8', w: .8 })); c.shape(ellipse(x, y - r, r * .3, r * .18), { color: '#f7cf4a', w: .8 }); }); },
  orange(c, x, y, r = 22) { c.shape(ellipse(x, y, r, r * .9), { color: '#f59b35' }); c.shape(leaf(x + 1, y - r * .85, r * 1.1, r * .55, -28), { color: '#7fae5b', w: .8 }); c.line([[x, y - r * .82], [x - 1, y - r * 1.15]]); c.dots([[x - r * .4, y + r * .1], [x + r * .3, y + r * .35], [x - r * .05, y + r * .5]], r * .06); },
  carrot(c, x, y, h = 70, rot = 0) { c.at({ x, y, rot, s: h / 70 }, () => { [-105, -90, -72].forEach((a, i) => c.shape(leaf(0, -24, 34, 16, a, true), { color: '#7fae5b', w: .8 })); c.shape(smooth([[-15, -22], [0, -29], [15, -22], [9, 18], [0, 44], [-9, 18]]), { color: '#f59b35' }); c.lines([[[-12, -6], [-2, -3]], [[10, 8], [2, 11]], [[-8, 18], [-1, 20]]], { w: .7 }); }); },
  cupcake(c, x, y, r = 36) { c.within(poly([[x - r * .8, y], [x + r * .8, y], [x + r * .56, y + r], [x - r * .56, y + r]]), { color: '#f6a5b8' }, () => [-.45, -.15, .15, .45].forEach(k => c.line([[x + r * k * 1.5, y], [x + r * k * 1.1, y + r]], { w: .7 }))); c.shape(scallop(ellipse(x, y - r * .16, r * .92, r * .4), 9, .5), { color: '#fff2dc' }); c.shape(scallop(ellipse(x, y - r * .6, r * .52, r * .3), 7, .5), { color: '#fff2dc' }); c.shape(ellipse(x, y - r * 1.04, r * .2), { color: '#e8605f' }); },
  book(c, x, y, w = 90, h = 58) { both(k => c.shape(smooth([[x, y - h / 2 + 6], [x + k * w * .25, y - h / 2 - 3], [x + k * w / 2, y - h / 2], [x + k * w / 2, y + h / 2], [x + k * w * .25, y + h / 2 - 3], [x, y + h / 2 + 6]], 10), { color: '#58a7d8' })); P.star(c, x + w * .25, y, h * .2, { w: .8 }); P.heart(c, x - w * .25, y, h * .18, { w: .8 }); },
  mushroom(c, x, y, r = 34) { c.shape(smooth([[x - r * .34, y - r * .2], [x - r * .4, y + r * .8], [x, y + r * .95], [x + r * .4, y + r * .8], [x + r * .34, y - r * .2]]), { color: '#fff2dc' }); c.within(smooth([[x - r, y], [x - r * .75, y - r * .75], [x, y - r * 1.1], [x + r * .75, y - r * .75], [x + r, y], [x, y + r * .16]]), { color: '#e8605f' }, () => [[-.5, -.35, .2], [.1, -.75, .22], [.55, -.3, .18], [0, -.15, .13]].forEach(([a, b, q]) => c.shape(ellipse(x + a * r, y + b * r, q * r), { w: .75 }))); },
  watermelon(c, x, y, r = 40) { const h = Array.from({ length: 25 }, (_, i) => [x + r * Math.cos(i / 24 * Math.PI), y + r * .85 * Math.sin(i / 24 * Math.PI)]); c.shape(h, { color: '#7fae5b' }); c.shape(h.map(([a, b]) => [x + (a - x) * .8, y + 1 + (b - y) * .8]), { color: '#ee6b6b', w: .7 }); [[-.35, .28], [0, .45], [.35, .28]].forEach(([a, b]) => c.solid(leaf(x + a * r, y + b * r - r * .08, r * .17, r * .1, 90, true))); },
  // hats: use as {hat: c => P.partyHat(c)}; they sit on a head whose top is at y = -90
  partyHat(c, y = -84) { c.within(poly([[-32, y], [32, y], [0, y - 72]]), { color: '#58a7d8' }, () => [y - 18, y - 42].forEach(q => c.line([[-34, q], [0, q + 7], [34, q]], { w: .8 }))); c.shape(scallop(ellipse(0, y - 74, 10), 7, .5), { color: '#f7cf4a' }); },
  woolHat(c, y = -52, w = 90) { c.within(smooth([[-w, y + 4], [-w * .82, y - 46], [0, y - 74], [w * .82, y - 46], [w, y + 4], [0, y - 12]]), { color: '#e8605f' }, () => [-.5, 0, .5].forEach(k => c.line([[w * k * .7, y - 80], [w * k * 1.15, y]], { w: .7 }))); c.shape(tube([[-w * .92, y + 2], [0, y - 16], [w * .92, y + 2]], 24), { color: '#fff' }); c.shape(scallop(ellipse(0, y - 82, 17), 9, .5), { color: '#fff' }); },
  crown: (c, y = -78) => c.shape(poly([[-34, y], [-40, y - 42], [-18, y - 22], [0, y - 52], [18, y - 22], [40, y - 42], [34, y]]), { color: '#f7cf4a' }),
  scarf(c, y = 82, w = 58) { c.shape(tube([[w * .45, y + 6], [w * .6, y + 58]], [26, 30]), { color: '#e8605f' }); c.lines([-7, 1, 9].map(k => [[w * .6 + k, y + 62], [w * .6 + k, y + 72]]), { w: .7 }); c.shape(tube([[-w, y - 4], [0, y + 12], [w, y - 4]], 27), { color: '#e8605f' }); },
  // scenery: x0..x1 along ground line y
  /** Water surface that hides everything below y (draw it after the swimmer). */
  sea(c, x0, x1, y, rows = 3) { const top = Array.from({ length: 41 }, (_, i) => [x0 + (x1 - x0) * i / 40, y + Math.sin(i / 40 * Math.PI * 9) * 6]); c.solid([...top, [x1 + 9, y + rows * 24 + 60], [x0 - 9, y + rows * 24 + 60]], c.color ? '#cfe8f3' : '#fff'); c.line(top); for (let r = 1; r < rows; r++) { const n = 3 - r % 2; for (let k = 0; k < n; k++) { const a = x0 + (x1 - x0) * (k + .5) / n, q = (x1 - x0) / n * .26; c.line([[a - q, y + r * 24], [a - q / 2, y + r * 24 - 6], [a, y + r * 24 + 3], [a + q / 2, y + r * 24 - 6], [a + q, y + r * 24]], { w: .85 }); } } },
  grass(c, x0, x1, y, n = 3) { for (let i = 0; i < n; i++) { const x = x0 + (x1 - x0) * (n < 2 ? .5 : i / (n - 1)); c.shape([leaf(x - 7, y + 3, 28, 10, -118), leaf(x, y + 3, 38, 12, -92), leaf(x + 7, y + 3, 28, 10, -62)], { color: '#8dbb62', w: .8 }); } },
  ground: (c, x0, x1, y) => c.line([[x0, y + 4], [x0 + (x1 - x0) * .3, y - 2], [x0 + (x1 - x0) * .7, y + 5], [x1, y]], { w: .8 }),
  cloud: (c, x, y, r = 40) => c.shape([ellipse(x - r * .6, y, r * .46), ellipse(x, y - r * .22, r * .62), ellipse(x + r * .62, y, r * .44), rrect(x - r * .8, y - r * .02, r * 1.6, r * .46, r * .2)], { color: '#fff' }),
  sun(c, x, y, r = 28) { for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283; c.line([[x + Math.cos(a) * r * 1.35, y + Math.sin(a) * r * 1.35], [x + Math.cos(a) * r * 1.85, y + Math.sin(a) * r * 1.85]], { w: 1.1 }); } c.shape(ellipse(x, y, r), { color: '#f8d21c' }); },
  bubbles: (c, list) => list.forEach(([x, y, r]) => { c.shape(ellipse(x, y, r), { w: .8, color: '#d8f0fa' }); c.line([[x - r * .5, y - r * .1], [x - r * .35, y - r * .45], [x, y - r * .6]], { w: .55 }); }),
  water: (c, x0, x1, y, rows = 2) => { for (let r = 0; r < rows; r++) { const p = [], o = r * 26, a = x0 + o, b = x1 - o; for (let i = 0; i <= 12; i++) p.push([a + (b - a) * i / 12, y + r * 16 + (i % 2 ? 6 : -4)]); c.line(p, { w: .85 }); } },
  seaweed(c, x, y, h = 110) { c.shape(tube([[x, y], [x - 9, y - h * .33], [x + 8, y - h * .66], [x - 2, y - h]], [9, 5]), { color: '#7fae5b' }); [.22, .42, .62, .8].forEach((t, i) => { both(k => c.shape(leaf(x + (i % 2 ? 4 : -5), y - h * t, h * .24, h * .12, k > 0 ? -35 : 215, true), { color: '#7fae5b', w: .8 })); }); },
  rock: (c, x, y, r = 34) => { c.shape(smooth([[x - r, y], [x - r * .8, y - r * .6], [x - r * .1, y - r * .85], [x + r * .75, y - r * .55], [x + r, y], [x, y + r * .08]]), { color: '#c3c7c9' }); c.line([[x - r * .3, y - r * .5], [x, y - r * .55], [x + r * .2, y - r * .42]], { w: .7 }); },
  tree(c, x, y, h = 200) { c.shape(tube([[x, y], [x, y - h * .5]], [h * .2, h * .13]), { color: '#a9805d' }); c.shape(scallop([...ellipse(x, y - h * .72, h * .36, h * .3)], 13, .5), { color: '#9dbb74' }); c.lines([[[x - h * .15, y - h * .74], [x - h * .08, y - h * .69], [x, y - h * .74]], [[x + h * .05, y - h * .86], [x + h * .12, y - h * .81], [x + h * .2, y - h * .86]]], { w: .8 }); },
  log(c, x, y, w = 220, h = 56) { c.shape(rrect(x - w / 2, y - h / 2, w, h, h * .45), { color: '#b98a62' }); c.shape(ellipse(x + w / 2 - h * .36, y, h * .36, h / 2), { color: '#e9cfa8' }); c.line(spiral(x + w / 2 - h * .36, y, h * .24, 1.6), { w: .7 }); c.lines([[[x - w * .4, y - h * .16], [x - w * .15, y - h * .2]], [[x - w * .3, y + h * .18], [x + w * .1, y + h * .2]]], { w: .7 }); },
  pot(c, x, y, w = 170, h = 120) { c.shape(poly([[x - w * .42, y], [x + w * .42, y], [x + w * .32, y + h], [x - w * .32, y + h]]), { color: '#d98455' }); c.shape(rrect(x - w / 2, y - 6, w, h * .26, 8), { color: '#d98455' }); P.heart(c, x, y + h * .62, h * .16, { w: .8 }); },
  tub(c, x, y, w = 230, h = 110) { c.within(smooth([[x - w / 2, y], [x - w * .46, y + h * .7], [x - w * .3, y + h], [x + w * .3, y + h], [x + w * .46, y + h * .7], [x + w / 2, y], [x, y + 3]]), { color: '#cfe6f2' }, () => [-.36, -.18, 0, .18, .36].forEach(k => c.line([[x + w * k * 1.1, y - 4], [x + w * k, y + h + 4]], { w: .75 }))); c.shape(rrect(x - w * .54, y - 9, w * 1.08, 22, 11), { color: '#fff' }); },
};

// ---------- round birds ----------
/** Penguin, chick, owl, duck and friends. o: beak 'cone'|'duck'|'hook', belly 'heart'|'oval'|'feathers', wings 'down'|'up', tuft, eye, hat, hold */
export function bird(c, o = {}) {
  const col = o.col ?? '#5b6b80', w = o.w ?? 92, h = o.h ?? 118;
  both(k => { c.shape(ellipse(k * 34, h + 4, 30, 14), { color: '#f4a53c' }); toes(c, k * 34, h + 5, 24); });
  if (o.ears) both(k => c.shape(smooth([[k * 30, -h + 26], [k * 62, -h - 26], [k * 82, -h + 52]]), { color: col }));
  both(k => { const up = o.wings === 'up' || (o.wings === 'wave' && k > 0); c.shape(leaf(k * (w - 14), up ? -4 : -18, 104, 46, up ? (k > 0 ? -38 : 218) : (k > 0 ? 62 : 118), true), { color: col }); });
  c.within(smooth([[0, -h], [-w * .74, -h * .72], [-w * .86, 0], [-w, h * .56], [-w * .62, h * .96], [0, h], [w * .62, h * .96], [w, h * .56], [w * .86, 0], [w * .74, -h * .72]]), { color: col }, () => {
    if ((o.belly ?? 'heart') === 'heart') c.shape([ellipse(-32, -34, 38, 40), ellipse(32, -34, 38, 40), ellipse(0, 52, 62, 74)], { color: '#fff' });
    if (o.belly === 'oval') c.shape(ellipse(0, 58, 58, 62), { color: '#fff6df' });
    if (o.belly === 'feathers') { c.shape(ellipse(0, 62, 60, 62), { color: '#f7e6c8' }); [[-24, 40], [0, 40], [24, 40], [-12, 62], [12, 62], [-24, 84], [0, 84], [24, 84]].forEach(([x, y]) => c.line([[x - 9, y], [x, y + 9], [x + 9, y]], { w: .8 })); }
  });
  if (o.discs) both(k => c.shape(ellipse(k * 36, -34, 36), { color: '#fff' }));
  if (o.tuft) c.lines([[[0, -h], [-8, -h - 14], [-18, -h - 17]], [[2, -h], [3, -h - 20], [-1, -h - 27]], [[4, -h], [13, -h - 12], [20, -h - 13]]]);
  eyes(c, { x: 34, y: -34, r: o.eyeR ?? 16, kind: o.eye ?? 'sparkle', lash: o.lash, brow: false }); cheeks(c, { x: 60, y: -10, kind: o.cheek ?? 'oval' });
  const b = { color: '#f4a53c' }; if (o.beak === 'duck') { c.shape(ellipse(0, -10, 28, 13), b); c.line([[-24, -9], [0, -4], [24, -9]], { w: .8 }); } else if (o.beak === 'hook') c.shape(smooth([[-13, -26], [0, -31], [13, -26], [0, 0]]), b); else { c.shape(smooth([[-16, -16], [0, -25], [16, -16], [0, -3]]), b); c.line([[-13, -15], [0, -12], [13, -15]], { w: .7 }); }
  o.hold?.(c); o.hat && c.at({ y: -h + 88 }, () => o.hat(c));
}
/** Round fish facing left. o: fins, stripes, spots, eye, lash */
export function fish(c, o = {}) {
  const col = { color: o.col ?? '#f7a24b' }; c.shape(smooth([[78, 0], [128, -52], [150, -44], [132, 0], [150, 44], [128, 52]]), col); c.shape(smooth([[-34, -58], [6, -102], [58, -84], [54, -44]]), col); c.shape(smooth([[0, 62], [34, 94], [54, 78], [44, 46]]), col);
  c.within(ellipse(0, 0, 100, 72), col, () => { if (o.stripes) [[6, 22], [56, 18]].forEach(([x, q]) => c.shape(smooth([[x - q / 2, -80], [x + q / 2, -80], [x + q, 0], [x + q / 2, 80], [x - q / 2, 80], [x + 4, 0]]), { color: '#fff', w: .8 })); if (o.scales) for (let r = -2; r <= 2; r++) for (let k = 0; k < 4; k++) c.line([[8 + k * 24 + (r % 2 ? 12 : 0), r * 24 - 11], [20 + k * 24 + (r % 2 ? 12 : 0), r * 24], [8 + k * 24 + (r % 2 ? 12 : 0), r * 24 + 11]], { w: .75 }); if (o.spots) [[24, -30, 11], [56, 0, 10], [18, 30, 9], [58, -34, 7]].forEach(([x, y, r]) => c.shape(ellipse(x, y, r), { w: .8, color: '#fff' })); });
  c.shape(leaf(6, 12, 52, 30, 28, true), col); c.lines([[[18, 20], [40, 30]]], { w: .7 }); c.lines([[[136, -28], [116, -14]], [[138, 28], [116, 14]], [[4, -84], [16, -68]], [[30, -86], [36, -68]]], { w: .7 });
  c.at({ x: -48, y: -6 }, () => { eyes(c, { x: 24, y: -8, r: 17, kind: o.eye ?? 'big', lash: o.lash, brow: false }); mouth(c, o.mouth ?? 'smile', -2, 24, .8); c.tint(ellipse(34, 22, 9, 6), '#f6a9a0'); });
}
export { Pen, both, smooth, curve, poly, ellipse, squircle, rrect, tube, scallop, fur, star, heart, leaf, spiral };
