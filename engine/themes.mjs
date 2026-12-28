// Theme books: the same animals, but every page belongs to one theme (pirates, space, bakery...).
// An object is drawn in a box from -40 to 40, so it can be held, waved or placed beside the animal. A "front" hides the body: top edge y = 84.
import { animal, P, both, smooth, ellipse, leaf, rrect, poly, scallop, tube, star, heart, curve } from './cute.mjs';
const e = ellipse, r = rrect, t = tube, C = { red: '#e8605f', blue: '#58a7d8', yel: '#f7cf4a', grn: '#7fae5b', brn: '#a9805d', pnk: '#f6a5b8', org: '#f59b35', gry: '#c9ced6', tan: '#e6c48f', pur: '#a98bd0', wht: '#fff' };
const f = (c, s, k, w = 1) => c.shape(s, { color: C[k] ?? k, w }), l = (c, ...L) => c.lines(L, { w: .75 }), ls = (c, ...L) => L.forEach(p => c.line(p, { w: .75, straight: true }));

/** Objects in a -40..40 box. */
export const OBJ = {
  heart: c => P.heart(c, 0, 0, 38), star: c => P.star(c, 0, 2, 40), cupcake: c => P.cupcake(c, 0, 2, 40), carrot: c => P.carrot(c, 0, 0, 84, 40), book: c => P.book(c, 0, 0, 110, 66), beachball: c => P.ball(c, 0, 0, 38),
  gift: c => { f(c, r(-34, -14, 68, 54, 4), 'blue'); f(c, r(-8, -14, 16, 54, 1), 'red', .8); f(c, r(-40, -28, 80, 18, 4), 'blue'); P.bow(c, 0, -34, 15); },
  cake: c => { f(c, r(-40, 6, 80, 34, 6), 'pnk'); f(c, r(-28, -20, 56, 28, 6), 'yel'); l(c, [[-38, 18], [-26, 26], [-13, 18], [0, 26], [13, 18], [26, 26], [38, 18]]); both(k => { f(c, r(k * 14 - 3, -36, 6, 17, 1), 'blue', .7); f(c, leaf(k * 14, -36, 12, 8, -90), 'org', .6); }); },
  candycane: c => { c.within(t([[6, 40], [6, -14], [-2, -32], [-20, -30], [-24, -14]], 17), { color: '#fff' }, () => [[34, 26], [16, 8], [-2, -10], [-24, -28]].forEach(([y, z]) => c.shape(poly([[-10, y], [24, z], [24, z + 9], [-10, y + 9]]), { color: C.red, w: .6 }))); },
  xmastree: c => { f(c, r(-7, 26, 14, 14, 1), 'brn'); [[8, 38], [-10, 30], [-26, 21]].forEach(([y, w]) => f(c, poly([[-w, y + 20], [w, y + 20], [0, y - 12]]), 'grn')); P.star(c, 0, -40, 10); [[-14, 20], [12, 18], [-6, 2], [9, -8]].forEach(([x, y]) => f(c, e(x, y, 4.5), 'red', .6)); },
  snowman: c => { f(c, e(0, 20, 27, 22), 'wht'); f(c, e(0, -14, 18, 17), 'wht'); f(c, r(-18, -34, 36, 6, 2), 'blue'); f(c, r(-11, -50, 22, 18, 2), 'blue'); c.dots([[-6, -17], [6, -17], [0, 12], [0, 24]], 2.6); f(c, leaf(0, -11, 16, 7, 8), 'org', .6); l(c, [[-26, 12], [-42, -2]], [[26, 12], [42, -2]]); },
  pumpkin: c => { f(c, t([[0, -22], [5, -38]], 10), 'grn'); f(c, [e(-20, 6, 22, 30), e(20, 6, 22, 30), e(0, 6, 18, 31)], 'org'); l(c, [[-9, -20], [-15, 6], [-9, 32]], [[9, -20], [15, 6], [9, 32]]); },
  jack: c => { OBJ.pumpkin(c); both(k => c.shape(poly([[k * 7, 0], [k * 23, 0], [k * 15, -14]]), { color: C.yel, w: .8 })); f(c, smooth([[-20, 10], [0, 16], [20, 10], [12, 25], [0, 28], [-12, 25]]), 'yel', .8); },
  ghost: c => { f(c, smooth([[-26, 34], [-30, -8], [-18, -36], [0, -42], [18, -36], [30, -8], [26, 34], [14, 24], [0, 36], [-14, 24]]), 'wht'); both(k => c.solid(e(k * 10, -14, 4, 6))); f(c, e(0, 4, 6, 7), 'gry', .7); },
  bat: c => { both(k => f(c, smooth([[k * 6, -4], [k * 24, -22], [k * 44, -8], [k * 34, 0], [k * 26, 12], [k * 16, 6], [k * 6, 14]]), 'pur')); f(c, [e(0, 2, 12, 17), poly([[-11, -8], [-9, -24], [-1, -12]]), poly([[11, -8], [9, -24], [1, -12]])], 'pur'); c.dots([[-5, -2], [5, -2]], 2.4); l(c, [[-4, 6], [0, 9], [4, 6]]); },
  candy: c => { both(k => f(c, poly([[k * 18, 0], [k * 40, -18], [k * 40, 18]]), 'pnk')); c.within(e(0, 0, 24, 22), { color: C.pnk }, () => [-12, 0, 12].forEach(x => c.line([[x - 6, -26], [x + 6, 0], [x - 6, 26]], { w: .75 }))); },
  egg: c => { c.within(smooth([[0, -42], [-22, -18], [-31, 12], [-18, 36], [0, 41], [18, 36], [31, 12], [22, -18]]), { color: C.yel }, () => { l(c, [[-34, -10], [-20, -18], [-7, -8], [7, -18], [20, -8], [34, -18]], [[-34, 14], [-20, 6], [-7, 16], [7, 6], [20, 16], [34, 6]]); [-16, 0, 16].forEach(x => f(c, e(x, 27, 5), 'pnk', .6)); }); },
  chick: c => { f(c, e(0, 4, 30, 32), 'yel'); both(k => f(c, leaf(k * 22, 4, 22, 14, k > 0 ? 40 : 140), 'yel', .8)); both(k => c.solid(e(k * 10, -6, 4, 5))); f(c, poly([[-6, 2], [6, 2], [0, 11]]), 'org', .7); l(c, [[0, -28], [-4, -40]], [[2, -28], [6, -39]], [[-10, 36], [-10, 42]], [[10, 36], [10, 42]]); },
  letter: c => { f(c, r(-40, -26, 80, 54, 4), 'wht'); l(c, [[-38, 26], [-10, 2]], [[38, 26], [10, 2]]); ls(c, [[-38, -24], [0, 8], [38, -24]]); P.heart(c, 0, 4, 11); },
  mug: c => { f(c, t([[24, -8], [42, -4], [40, 16], [22, 20]], 9), 'red'); f(c, r(-30, -18, 56, 56, 8), 'red'); P.heart(c, -2, 10, 12); l(c, [[-14, -26], [-18, -33], [-12, -41]], [[6, -26], [2, -33], [8, -41]]); },
  icecream: c => { f(c, poly([[-19, 0], [19, 0], [0, 42]]), 'tan'); ls(c, [[-11, 14], [6, 28]], [[11, 14], [-6, 28]]); f(c, e(0, -8, 22, 17), 'pnk'); f(c, e(0, -26, 16, 14), 'yel'); f(c, e(0, -41, 6), 'red', .8); },
  castle: c => { f(c, r(-26, -4, 52, 44, 1), 'tan'); both(k => { f(c, r(k * 31 - 10, -18, 20, 58, 1), 'tan'); f(c, poly([[k * 31 - 14, -18], [k * 31 + 14, -18], [k * 31, -42]]), 'red'); }); f(c, r(-12, -20, 24, 18, 1), 'tan'); f(c, poly([[-15, -20], [15, -20], [0, -42]]), 'red'); f(c, [r(-9, 20, 18, 20, 1), e(0, 20, 9)], 'brn', .8); both(k => f(c, e(k * 31, 4, 4, 6), 'blue', .7)); },
  umbrella: c => { f(c, t([[0, -30], [0, 34], [8, 41], [15, 34]], 5), 'brn', .8); f(c, smooth([[-42, -2], [-32, -28], [0, -42], [32, -28], [42, -2], [28, -8], [14, -2], [0, -8], [-14, -2], [-28, -8]]), 'red'); l(c, [[0, -42], [-16, -24], [-14, -3]], [[0, -42], [16, -24], [14, -3]]); },
  rocket: c => { both(k => f(c, smooth([[k * 12, 10], [k * 30, 24], [k * 30, 40], [k * 12, 32]]), 'red')); f(c, smooth([[0, -46], [-15, -20], [-17, 10], [-12, 32], [12, 32], [17, 10], [15, -20]]), 'wht'); l(c, [[-14, -22], [0, -18], [14, -22]]); f(c, e(0, -2, 8), 'blue'); f(c, smooth([[-8, 34], [0, 50], [8, 34]]), 'org', .8); },
  planet: c => { f(c, e(0, 0, 42, 11, -18), 'yel'); c.within(e(0, 0, 26), { color: C.pur }, () => l(c, [[-28, -8], [0, -2], [28, -12]], [[-28, 8], [0, 14], [28, 4]])); f(c, t([[-38, 15], [-12, 14], [14, 5], [39, -10]], 7), 'yel', .8); },
  ufo: c => { f(c, e(0, -10, 20, 20), 'blue'); f(c, e(0, 6, 42, 15), 'gry'); [-24, 0, 24].forEach(x => f(c, e(x, 8, 5), 'yel', .7)); l(c, [[-16, 22], [-22, 40]], [[16, 22], [22, 40]], [[0, 24], [0, 40]]); },
  chest: c => { f(c, r(-38, -4, 76, 42, 3), 'brn'); f(c, smooth([[-38, -4], [-34, -26], [0, -34], [34, -26], [38, -4]]), 'brn'); both(k => l(c, [[k * 24, -28], [k * 25, 36]])); f(c, r(-9, -10, 18, 20, 3), 'yel'); c.dots([[0, 0]], 3); },
  map: c => { f(c, smooth([[-40, -26], [-14, -32], [14, -24], [40, -30], [38, 26], [14, 32], [-14, 24], [-38, 30]], 10), 'tan'); c.dots([[-26, 12], [-14, 4], [-3, 8], [8, 2]], 2.6); ls(c, [[16, -14], [30, 0]], [[30, -14], [16, 0]]); l(c, [[-30, -14], [-22, -20], [-14, -12]]); },
  palm: c => { f(c, t([[-6, 40], [-2, 10], [6, -14]], [14, 9]), 'brn'); [-170, -140, -40, -8, 25, 155].forEach(a => f(c, leaf(6, -16, 38, 15, a), 'grn', .85)); both(k => f(c, e(6 + k * 6, -9, 6), 'brn', .7)); },
  boat: c => { l(c, [[0, 16], [0, -42]]); f(c, poly([[4, -38], [4, 8], [34, 8]]), 'red'); f(c, poly([[-4, -28], [-4, 8], [-26, 8]]), 'yel'); f(c, smooth([[-42, 14], [42, 14], [30, 38], [-30, 38]], 10), 'brn'); },
  wand: c => { f(c, t([[-22, 40], [6, -8]], 8), 'pur'); P.star(c, 12, -18, 24); both(k => c.dots([[k * 36, 14]], 2.5)); },
  barn: c => { f(c, poly([[-34, 40], [-34, -6], [0, -40], [34, -6], [34, 40]]), 'red'); f(c, r(-15, 8, 30, 32, 1), 'wht'); ls(c, [[-14, 9], [14, 39]], [[14, 9], [-14, 39]]); f(c, e(0, -14, 8), 'yel', .8); },
  sunflower: c => { f(c, t([[0, 42], [0, 0]], 6), 'grn', .8); f(c, leaf(1, 30, 26, 13, -25), 'grn', .8); f(c, Array.from({ length: 10 }, (_, i) => leaf(0, -14, 27, 13, i * 36)), 'yel'); f(c, e(0, -14, 12), 'brn'); },
  can: c => { f(c, t([[-20, 12], [-36, -4], [-42, -16]], [12, 8]), 'blue'); f(c, t([[18, -6], [38, -10], [36, 18], [20, 26]], 7), 'blue'); f(c, smooth([[-20, -14], [20, -14], [24, 32], [-24, 32]], 8), 'blue'); f(c, e(0, -14, 20, 6), 'gry', .8); P.flower(c, 0, 12, 10); },
  cookie: c => { f(c, e(0, 0, 36, 34), 'tan'); [[-14, -14, 6], [12, -16, 5], [0, 4, 6], [-18, 12, 5], [18, 12, 6], [2, 22, 4]].forEach(([x, y, q]) => f(c, e(x, y, q), 'brn', .7)); },
  pencil: c => { c.at({ rot: 35 }, () => { f(c, r(-9, -30, 18, 50, 1), 'yel'); f(c, poly([[-9, 20], [9, 20], [0, 42]]), 'tan'); c.solid(poly([[-3.5, 33], [3.5, 33], [0, 42]])); f(c, r(-9, -42, 18, 13, 4), 'pnk'); l(c, [[0, -28], [0, 18]]); }); },
  globe: c => { f(c, t([[0, 26], [0, 36]], 8), 'brn'); f(c, r(-20, 34, 40, 8, 3), 'brn'); c.within(e(0, -6, 31), { color: C.blue }, () => { f(c, smooth([[-26, -22], [-6, -28], [-2, -8], [-16, 4], [-28, -4]]), 'grn', .7); f(c, smooth([[6, -10], [26, -18], [28, 6], [12, 16]]), 'grn', .7); }); },
  trophy: c => { both(k => f(c, t([[k * 20, -30], [k * 40, -28], [k * 34, -6], [k * 14, -2]], 7), 'yel')); f(c, smooth([[-24, -40], [24, -40], [18, -6], [0, 8], [-18, -6]], 10), 'yel'); f(c, r(-5, 6, 10, 18, 1), 'yel'); f(c, r(-20, 24, 40, 15, 3), 'brn'); P.star(c, 0, -20, 11); },
  football: c => { c.within(e(0, 0, 37), { color: '#fff' }, () => { f(c, star(0, 0, 15, 5, .82, -90, false), 'gry'); for (let i = 0; i < 5; i++) { const a = (i * 72 - 90) / 57.3; ls(c, [[13 * Math.cos(a), 13 * Math.sin(a)], [27 * Math.cos(a), 27 * Math.sin(a)]]); f(c, e(37 * Math.cos(a), 37 * Math.sin(a), 13), 'gry', .8); } }); },
  tent: c => { f(c, poly([[-42, 38], [0, -34], [42, 38]]), 'org'); f(c, poly([[-14, 38], [0, -10], [14, 38]]), 'yel'); ls(c, [[0, -34], [-5, -43]], [[0, -34], [5, -43]]); },
  fire: c => { f(c, smooth([[0, -42], [-10, -22], [-26, -6], [-22, 18], [0, 26], [22, 18], [26, -6], [14, -14]]), 'org'); f(c, smooth([[0, -12], [-11, 6], [0, 20], [11, 6]]), 'yel', .8); f(c, t([[-32, 36], [30, 22]], 12), 'brn'); f(c, t([[32, 36], [-30, 22]], 12), 'brn'); },
  marshmallow: c => { l(c, [[-34, 40], [14, -16]], [[-31, 42], [17, -13]]); c.at({ x: 18, y: -20, rot: 40 }, () => { f(c, r(-14, -17, 28, 32, 8), 'wht'); l(c, [[-12, -8], [0, -4], [12, -8]]); }); },
  note: c => { f(c, [t([[-16, 24], [-16, -30]], 7), t([[24, 16], [24, -38]], 7), poly([[-19, -28], [27, -40], [27, -24], [-19, -12]]), e(-25, 26, 14, 11, -15), e(15, 18, 14, 11, -15)], 'pur'); },
  drum: c => { f(c, r(-34, -14, 68, 48, 6), 'red'); ls(c, [[-32, -8], [-16, 30], [0, -8], [16, 30], [32, -8]]); f(c, e(0, -14, 35, 11), 'wht'); both(k => { l(c, [[k * 8, -18], [k * 34, -38]]); f(c, e(k * 6, -18, 5), 'yel', .7); }); },
  guitar: c => { c.at({ rot: 14 }, () => { f(c, r(-5, -40, 10, 48, 1), 'brn'); f(c, r(-9, -52, 18, 14, 3), 'brn'); f(c, [e(0, 24, 25, 20), e(0, 2, 17, 15)], 'org'); f(c, e(0, 10, 7), 'brn', .8); l(c, [[-8, 30], [8, 30]]); }); },
  pillow: c => { f(c, smooth([[-42, -24], [0, -20], [42, -24], [37, 0], [42, 24], [0, 20], [-42, 24], [-37, 0]]), 'blue'); P.star(c, 0, 2, 13); },
  lamp: c => { f(c, r(-4, -2, 8, 36, 1), 'brn'); f(c, r(-18, 32, 36, 8, 3), 'brn'); f(c, poly([[-16, -40], [16, -40], [29, 0], [-29, 0]]), 'yel'); P.heart(c, 0, -18, 9); },
  teddy: c => { both(k => { f(c, e(k * 16, -36, 9), 'tan'); f(c, e(k * 22, 10, 9, 13), 'tan'); f(c, e(k * 14, 34, 11, 9), 'tan'); }); f(c, e(0, 16, 21, 22), 'tan'); f(c, e(0, -18, 23, 20), 'tan'); f(c, e(0, -11, 10, 8), 'wht', .7); c.dots([[-9, -22], [9, -22], [0, -14]], 2.8); },
  boots: c => both(k => { f(c, smooth([[k * 22 - 13, -24], [k * 22 + 11, -24], [k * 22 + 11, 10], [k * 22 + 22 * 1, 22], [k * 22 + 18, 36], [k * 22 - 13, 36]], 8), 'yel'); l(c, [[k * 22 - 12, -12], [k * 22 + 10, -12]], [[k * 22 - 12, 28], [k * 22 + 19, 28]]); }),
  raincloud: c => { P.cloud(c, 0, -12, 38); [[-22, 16], [0, 24], [22, 16]].forEach(([x, y]) => f(c, smooth([[x, y - 10], [x - 6, y + 5], [x, y + 11], [x + 6, y + 5]]), 'blue', .75)); },
  rainbow: c => { [[42, 'red'], [32, 'yel'], [22, 'blue'], [12, 'wht']].forEach(([q, k]) => f(c, [...Array.from({ length: 25 }, (_, i) => [-q * Math.cos(i / 24 * Math.PI), 22 - q * 1.25 * Math.sin(i / 24 * Math.PI)])], k, .85)); both(k => f(c, [e(k * 27 - 10, 26, 10), e(k * 27 + 10, 26, 10), e(k * 27, 20, 12)], 'wht', .85)); },
  bigtop: c => { f(c, poly([[-36, 40], [-36, 0], [36, 0], [36, 40]]), 'wht'); f(c, smooth([[-44, 2], [-20, -14], [0, -36], [20, -14], [44, 2]], 10), 'red'); l(c, [[0, -34], [-14, 0]], [[0, -34], [14, 0]]); f(c, poly([[-12, 40], [0, 6], [12, 40]]), 'yel'); f(c, poly([[0, -36], [0, -48], [15, -42]]), 'blue', .8); },
  balls: c => { [[-20, 18, 'red'], [20, 18, 'blue'], [0, -18, 'yel']].forEach(([x, y, k]) => { f(c, e(x, y, 18), k); P.star(c, x, y + 1, 9); }); },
};
const pattern = (c, k) => ({ heart: () => P.heart(c, 0, 158, 26), star: () => P.star(c, 0, 158, 30), none: () => {} })[k]();
/** Things to peek out of. Top edge y = 84. */
const FRONT = {
  box: (k, a, b) => c => { f(c, r(-104, 96, 208, 124, 4), a); f(c, r(-14, 96, 28, 124, 1), b); f(c, r(-116, 78, 232, 30, 5), a); if (k) pattern(c, k); },
  bowl: (k, a) => c => { f(c, smooth([[-124, 90], [-104, 160], [-54, 212], [54, 212], [104, 160], [124, 90]], 10), a); f(c, r(-134, 78, 268, 24, 12), a); pattern(c, k); },
  basket: () => c => { c.within(smooth([[-112, 92], [-92, 206], [0, 220], [92, 206], [112, 92]], 10), { color: C.tan }, () => { [122, 154, 186].forEach(y => c.line([[-120, y], [0, y + 8], [120, y]], { w: .75 })); [-70, -35, 0, 35, 70].forEach(x => c.line([[x * 1.1, 90], [x * .9, 224]], { w: .75 })); }); f(c, r(-122, 78, 244, 24, 11), 'tan'); },
  pumpkin: () => c => { f(c, [e(-62, 154, 62, 70), e(62, 154, 62, 70), e(0, 156, 56, 72)], 'org'); both(k => { f(c, poly([[k * 26, 142], [k * 62, 142], [k * 44, 114]]), 'yel'); }); f(c, smooth([[-56, 168], [0, 182], [56, 168], [32, 202], [0, 208], [-32, 202]]), 'yel'); },
  barrel: () => c => { c.within(smooth([[-96, 86], [-112, 154], [-94, 222], [94, 222], [112, 154], [96, 86]], 12), { color: C.brn }, () => { [-64, -22, 22, 64].forEach(x => c.line([[x * .9, 80], [x * 1.1, 154], [x * .9, 226]], { w: .75 })); }); [[110, 212], [186, 210]].forEach(([y, w]) => f(c, r(-w / 2 - 3, y, w + 6, 15, 4), 'gry')); f(c, r(-104, 76, 208, 18, 8), 'brn'); },
  hay: () => c => { f(c, r(-124, 84, 248, 132, 12), 'yel'); both(k => c.line([[k * 58, 86], [k * 58, 214]], { w: .9 })); [[-96, 116], [-20, 122], [28, 160], [92, 124], [-92, 176], [-14, 190], [90, 188]].forEach(([x, y]) => l(c, [[x - 12, y + 6], [x + 12, y - 4]], [[x - 6, y - 8], [x + 8, y + 8]])); },
  ship: () => c => { c.within(smooth([[-150, 88], [150, 88], [116, 200], [70, 220], [-70, 220], [-116, 200]], 10), { color: C.brn }, () => [128, 164, 198].forEach(y => c.line([[-160, y], [160, y]], { w: .75 }))); [-62, 0, 62].forEach(x => f(c, e(x, 146, 15), 'blue')); f(c, r(-160, 76, 320, 22, 8), 'brn'); },
  saucer: () => c => { f(c, e(0, 134, 156, 54), 'gry'); [[-104, 132], [-54, 156], [0, 164], [54, 156], [104, 132]].forEach(([x, y]) => f(c, e(x, y, 13), 'yel')); f(c, r(-98, 78, 196, 24, 12), 'blue'); },
  bed: () => c => { c.within(r(-130, 84, 260, 136, 18), { color: C.blue }, () => { [[-86, 150], [-30, 188], [34, 150], [90, 188]].forEach(([x, y]) => P.star(c, x, y, 17)); c.line([[-134, 118], [134, 118]], { w: 1 }); }); },
  sand: () => c => { f(c, smooth([[-160, 218], [-110, 130], [-50, 90], [50, 90], [110, 130], [160, 218], [0, 226]], 14), 'tan'); P.star(c, -52, 164, 24); f(c, [leaf(56, 190, 40, 24, -90), leaf(56, 190, 38, 22, -130), leaf(56, 190, 38, 22, -50)], 'pnk', .9); c.dots([[0, 140], [10, 200], [-96, 196], [100, 176], [-10, 178]], 2.5); },
};
const HAT = {
  none: null, party: q => P.partyHat(q, -86), crown: q => P.crown(q, -78), wool: q => P.woolHat(q, -48, 88), flowers: q => [[-50, -74, 15], [-26, -88, 16], [0, -95, 18], [26, -88, 16], [50, -74, 15]].forEach(a => P.flower(q, ...a)),
  santa: q => { f(q, smooth([[-70, -66], [-46, -118], [10, -150], [66, -132], [92, -92], [64, -104], [70, -66]]), 'red'); f(q, e(94, -84, 16), 'wht'); f(q, r(-82, -84, 164, 28, 13), 'wht'); },
  witch: q => { f(q, smooth([[-50, -78], [-26, -128], [10, -172], [22, -160], [26, -126], [50, -78]], 12), 'pur'); f(q, e(0, -76, 98, 17), 'pur'); f(q, r(-49, -100, 98, 18, 3), 'org'); f(q, r(-13, -104, 26, 25, 4), 'yel', .9); },
  straw: q => { f(q, smooth([[-54, -76], [-46, -122], [0, -132], [46, -122], [54, -76]], 12), 'yel'); f(q, e(0, -74, 106, 18), 'yel'); f(q, r(-54, -100, 108, 17, 5), 'red'); },
  antenna: q => { both(k => { q.line([[k * 26, -84], [k * 32, -112], [k * 46, -128]], { w: 1 }); f(q, e(k * 48, -134, 14), 'grn'); }); f(q, t([[-64, -66], [0, -92], [64, -66]], 13), 'gry'); },
  pirate: q => { f(q, smooth([[-94, -72], [-72, -108], [-34, -112], [0, -146], [34, -112], [72, -108], [94, -72], [0, -84]], 12), 'gry'); P.heart(q, 0, -108, 15); },
  chef: q => { f(q, [e(-34, -122, 32, 28), e(34, -122, 32, 28), e(0, -136, 36, 31), r(-46, -124, 92, 50, 3)], 'wht'); f(q, r(-50, -94, 100, 24, 5), 'wht'); },
  grad: q => { f(q, r(-54, -92, 108, 28, 8), 'blue'); f(q, poly([[0, -138], [100, -108], [0, -80], [-100, -108]]), 'blue'); q.line([[0, -109], [62, -98], [76, -66]], { w: .9 }); f(q, r(69, -70, 14, 24, 3), 'yel', .9); },
  cap: q => { f(q, smooth([[-68, -64], [-56, -108], [0, -126], [56, -108], [68, -64]], 12), 'red'); f(q, smooth([[-60, -70], [0, -80], [84, -76], [118, -58], [60, -56], [-40, -58]], 12), 'red'); P.star(q, 0, -98, 14); },
  sleep: q => { f(q, smooth([[-68, -68], [-36, -124], [36, -146], [96, -112], [110, -64], [84, -88], [68, -68]]), 'blue'); f(q, e(110, -52, 15), 'wht'); f(q, r(-78, -82, 156, 25, 12), 'wht'); P.star(q, 8, -112, 13); },
  rain: q => { f(q, smooth([[-62, -74], [-50, -116], [0, -132], [50, -116], [62, -74]], 12), 'yel'); f(q, smooth([[-68, -80], [68, -80], [102, -54], [0, -68], [-102, -54]], 12), 'yel'); },
  top: q => { f(q, r(-46, -152, 92, 80, 5), 'pur'); f(q, r(-46, -98, 92, 18, 2), 'yel'); f(q, e(0, -76, 80, 14), 'pur'); },
  phones: q => { f(q, t([[-104, 0], [-84, -80], [0, -108], [84, -80], [104, 0]], 13), 'gry'); both(k => f(q, r(k * 102 - 17, -14, 34, 52, 15), 'red')); },
};
const sky = { none: () => {}, stars: (c, h) => [[-148, -70, 14], [148, -104, 17], [170, -40, 9]].forEach(([x, y, q]) => P.star(c, x, y - h, q)), hearts: (c, h) => [[-146, -66, 15], [146, -96, 18], [172, -48, 11]].forEach(([x, y, q]) => P.heart(c, x, y - h, q)),
  flakes: (c, h) => [[-150, -60], [150, -96], [166, -30]].forEach(([x, y]) => [0, 60, 120].forEach(a => { const q = a / 57.3; c.line([[x - 16 * Math.cos(q), y - h - 16 * Math.sin(q)], [x + 16 * Math.cos(q), y - h + 16 * Math.sin(q)]], { w: .85 }); })), sun: (c, h) => { P.sun(c, -156, -92 - h, 20); P.cloud(c, 158, -92 - h, 36); },
  bats: (c, h) => { c.at({ x: -160, y: -70 - h, s: .7 }, () => OBJ.bat(c)); c.at({ x: 162, y: -100 - h, s: .85 }, () => OBJ.bat(c)); }, notes: (c, h) => { c.at({ x: -156, y: -64 - h, s: .55 }, () => OBJ.note(c)); c.at({ x: 158, y: -96 - h, s: .7 }, () => OBJ.note(c)); }, butterflies: (c, h) => { P.butterfly(c, -158, -70 - h, 24); P.butterfly(c, 158, -100 - h, 28); }, rain: (c, h) => { P.cloud(c, 160, -100 - h, 38); [[134, -58], [158, -48], [182, -58], [-150, -60], [-168, -30]].forEach(([x, y]) => f(c, smooth([[x, y - h - 11], [x - 7, y - h + 5], [x, y - h + 12], [x + 7, y - h + 5]]), 'blue', .8)); } };

/** word: first word of the title. line: the words before "Coloring Book for Kids". hold / hand / beside: names from OBJ. */
export const THEMES = {
  birthday: { word: 'Birthday', line: 'A Happy Party', hat: 'party', sky: 'stars', hold: ['cake', 'gift'], hand: 'cupcake', beside: ['gift', 'cake', 'balls'], front: FRONT.box('', 'blue', 'red'), fact: ['🎂', 'Blowing out birthday candles is a very old tradition. Make a wish first!'] },
  christmas: { word: 'Christmas', line: 'A Merry', hat: 'santa', sky: 'flakes', hold: ['gift', 'candycane'], hand: 'star', beside: ['xmastree', 'snowman', 'gift'], front: FRONT.box('', 'red', 'grn'), fact: ['🎄', 'Many Christmas trees grow for about 7 to 10 years before they are ready!'] },
  halloween: { word: 'Halloween', line: 'A Not-So-Scary', hat: 'witch', sky: 'bats', hold: ['jack', 'candy'], hand: 'bat', beside: ['ghost', 'jack', 'pumpkin'], front: FRONT.pumpkin(), fact: ['🎃', 'A pumpkin is a fruit, not a vegetable, because it has seeds inside!'] },
  easter: { word: 'Easter', line: 'A Sweet Spring', hat: 'flowers', sky: 'butterflies', hold: ['egg', 'carrot'], hand: 'egg', beside: ['chick', 'egg', 'sunflower'], front: FRONT.basket(), fact: ['🐣', 'A baby chick uses a tiny bump on its beak to break out of the egg!'] },
  valentine: { word: 'Lovely', line: 'A Valentine', hat: 'flowers', sky: 'hearts', hold: ['heart', 'letter'], hand: 'heart', beside: ['letter', 'gift', 'teddy'], front: FRONT.bowl('heart', 'pnk'), fact: ['💌', 'Your heart beats about 100,000 times every single day!'] },
  winter: { word: 'Snowy', line: 'A Cozy Winter', hat: 'wool', sky: 'flakes', hold: ['mug', 'cookie'], hand: 'star', beside: ['snowman', 'xmastree', 'mug'], front: FRONT.barrel(), fact: ['❄️', 'Most snowflakes have six sides or six arms. Count them!'] },
  beach: { word: 'Beach', line: 'A Sunny Summer', hat: 'straw', sky: 'sun', hold: ['icecream', 'beachball'], hand: 'icecream', beside: ['castle', 'umbrella', 'palm'], front: FRONT.sand(), fact: ['🏖️', 'Some beaches have pink sand, made of tiny bits of shell and coral!'] },
  space: { word: 'Space', line: 'A Starry', hat: 'antenna', sky: 'stars', hold: ['rocket', 'planet'], hand: 'planet', beside: ['rocket', 'ufo', 'planet'], front: FRONT.saucer(), fact: ['🚀', 'The Sun is so big that about one million Earths could fit inside it!'] },
  pirate: { word: 'Pirate', line: 'A Treasure Hunt', hat: 'pirate', sky: 'sun', hold: ['map', 'boat'], hand: 'star', beside: ['chest', 'palm', 'boat'], front: FRONT.ship(), fact: ['🏴‍☠️', 'Sailors used the stars to find their way across the sea at night!'] },
  royal: { word: 'Royal', line: 'A Fairy Tale', hat: 'crown', sky: 'stars', hold: ['wand', 'heart'], hand: 'wand', beside: ['castle', 'chest', 'gift'], front: FRONT.barrel(), fact: ['🏰', 'Many castles had water all around them. It is called a moat!'] },
  farm: { word: 'Farm', line: 'A Barnyard', hat: 'straw', sky: 'sun', hold: ['carrot', 'chick'], hand: 'sunflower', beside: ['barn', 'sunflower', 'pumpkin'], front: FRONT.hay(), fact: ['🚜', 'One sunflower head can hold more than 1,000 seeds!'] },
  garden: { word: 'Garden', line: 'A Blooming', hat: 'flowers', sky: 'butterflies', hold: ['can', 'sunflower'], hand: 'sunflower', beside: ['can', 'sunflower', 'boots'], front: c => P.pot(c, 0, 90, 210, 130), fact: ['🌷', 'Butterflies taste with their feet when they land on a flower!'] },
  bakery: { word: 'Baker', line: 'A Yummy', hat: 'chef', sky: 'hearts', hold: ['cupcake', 'cookie'], hand: 'cupcake', beside: ['cake', 'mug', 'cookie'], front: FRONT.bowl('star', 'blue'), fact: ['🧁', 'Bread dough grows because tiny living yeast makes bubbles inside it!'] },
  school: { word: 'School', line: 'A Fun Learning', hat: 'grad', sky: 'stars', hold: ['book', 'globe'], hand: 'pencil', beside: ['globe', 'pencil', 'trophy'], front: FRONT.box('', 'yel', 'red'), fact: ['✏️', 'One pencil can draw a line that is many kilometres long!'] },
  sports: { word: 'Sporty', line: 'A Winning', hat: 'cap', sky: 'sun', hold: ['football', 'trophy'], hand: 'star', beside: ['trophy', 'football', 'balls'], front: FRONT.basket(), fact: ['⚽', 'Football is the most popular sport in the world!'] },
  camping: { word: 'Camping', line: 'An Outdoor', hat: 'cap', sky: 'stars', hold: ['marshmallow', 'mug'], hand: 'marshmallow', beside: ['tent', 'fire', 'boots'], front: c => P.log(c, 0, 124, 300, 80), fact: ['⛺', 'On a clear, dark night you can see thousands of stars without a telescope!'] },
  music: { word: 'Musical', line: 'A Sing-Along', hat: 'phones', sky: 'notes', hold: ['drum', 'note'], hand: 'note', beside: ['guitar', 'drum', 'note'], front: FRONT.bowl('star', 'red'), fact: ['🎵', 'A guitar usually has 6 strings, and a piano has 88 keys!'] },
  bedtime: { word: 'Sleepy', line: 'A Bedtime', hat: 'sleep', sky: 'stars', hold: ['pillow', 'teddy'], hand: 'star', beside: ['lamp', 'teddy', 'pillow'], front: FRONT.bed(), fact: ['🌙', 'You grow a little while you sleep. Good night!'] },
  rainy: { word: 'Rainy Day', line: 'A Splashy', hat: 'rain', sky: 'rain', hold: ['umbrella', 'boots'], hand: 'umbrella', beside: ['boots', 'rainbow', 'raincloud'], front: FRONT.barrel(), fact: ['🌈', 'You can see a rainbow only when the sun is behind you!'] },
  circus: { word: 'Circus', line: 'A Big Top', hat: 'top', sky: 'stars', hold: ['balls', 'star'], hand: 'balls', beside: ['bigtop', 'drum', 'balls'], front: FRONT.box('', 'red', 'yel'), fact: ['🎪', 'Juggling is great exercise for your brain as well as your hands!'] },
};
/** Pages and cover friends of a theme for the species S. */
export function themeBook(name, S) {
  const T = THEMES[name]; if (!T) throw Error(`No theme "${name}". Known: ${Object.keys(THEMES).join(', ')}`);
  const plain = !S.horns && !S.plates && S.crest !== 'spikes' && S.ear !== 'long' && S.ear !== 'banana' && !S.wool, H = (S.neck ?? 0) + (plain ? 0 : 44), wide = ['elephant', 'side', 'big'].includes(S.ear) ? 22 : 0;
  const dress = plain ? { hat: HAT[T.hat] } : { }, bow = plain ? {} : { extra: q => P.bow(q, 0, 92, 22) }, top = H + (plain && HAT[T.hat] ? 36 : 0);
  const hold = (k, s = 1.2) => ({ hold: q => q.at({ x: 0, y: 134, s }, () => OBJ[k](q)), holdW: 38 }), hand = { hand: q => q.at({ x: 146 + wide, y: 4, s: .95 }, () => OBJ[T.hand](q)) };
  const beside = (c, k, s = 1.5, x = 180 + wide * .4) => c.at({ x, y: 240 - 40 * s, s }, () => OBJ[k](c)), page = (n, draw, lw = 3.1) => ({ name: n, lw, draw });
  const A = (c, pose, o) => animal(c, S, pose, o);
  return {
    fact: { emoji: T.fact[0], text: T.fact[1] }, title: (many, one) => `${T.word} ${many}: ${T.line} Coloring Book for Kids`,
    pages: [
      page('hello', c => { A(c, 'wave', { ...dress, ...bow }); sky[T.sky](c, top); }),
      page('hold ' + T.hold[0], c => A(c, 'teddy', { ...hold(T.hold[0]), eye: 'happy' }), 3.4),
      page('peek', c => A(c, 'peek', { ...dress, front: T.front })),
      page('beside ' + T.beside[0], c => { A(c, 'sit', { ...bow }); beside(c, T.beside[0], 1.7, 194 + wide * .4); }),
      page('walk', c => { A(c, 'stand', { legs: 'walk' }); sky[T.sky](c, (S.neck ?? 0) * .6 - 14); P.ground(c, -96, 270, 232); }, 3),
      page('wave ' + T.hand, c => A(c, 'wave', { ...hand, eye: 'happy' }), 3.4),
      page('sleep', c => { A(c, 'sleep', { zzz: false }); f(c, e(128, -46, 8), 'wht', .9); f(c, e(146, -66, 12), 'wht', .9); f(c, scallop(e(214, -140, 78, 68), 11, .4), 'wht'); c.at({ x: 214, y: -140, s: 1.05 }, () => OBJ[T.beside[1]](c)); }) /* dreaming of it */,
      page('hold ' + T.hold[1], c => { A(c, 'teddy', { ...dress, ...hold(T.hold[1]) }); [[-176, T.beside[2]], [178, T.beside[0]]].forEach(([x, k]) => c.at({ x: x + Math.sign(x) * wide * .3, y: 200, s: 1.1 }, () => OBJ[k](c))); P.ground(c, -220, 222, 246); }, 3.2),
      page('family', c => { A(c, 'sit', { eye: 'happy' }); c.at({ x: 152, y: 124, s: .5 }, () => A(c, 'sit', plain ? dress : {})); c.at({ x: -158, y: 192, s: 1.15 }, () => OBJ[T.beside[2]](c)); }),
      page('beside ' + T.beside[1], c => { A(c, 'sit', { ...dress, eye: 'wink' }); beside(c, T.beside[1], 1.5); P.ground(c, -110, 250, 244); }),
    ],
    cover: { scene: name, friends: [c => A(c, 'teddy', { ...hold(T.hold[0]), eye: 'happy' }), c => A(c, 'wave', dress), c => A(c, 'sit', { lash: true, ...(plain ? dress : {}) })] },
  };
}
