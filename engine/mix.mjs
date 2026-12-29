// Mixed scenes: thousands of different pages from parts. A name looks like "duo.drum.wave.lighthouse.log.side.none":
// layout . seat . pose . place . second seat . second pose . sky. Every part changes the picture, so another name is another page.
// SEATS are drawn with their foot at y = 0; [height, draw]. PLACES also stand on y = 0 and are about 300 high.
import { P, both, smooth as M, ellipse as E, leaf, rrect as R, poly as Y, scallop, tube as T, star } from './cute.mjs';
const st = (c, ...L) => L.forEach(p => c.line(p, { w: .85, straight: true })), ln = (c, ...L) => L.forEach(p => c.line(p, { w: .85 })), S = (c, s) => c.shape(s);
const arc = (x, y, r, a, b, n = 36, ry = r) => Array.from({ length: n + 1 }, (_, i) => { const t = (a + (b - a) * i / n) / 57.2958; return [x + r * Math.cos(t), y + ry * Math.sin(t)]; });
const ring = (c, x, y, r) => { S(c, E(x, y, r)); S(c, E(x, y, r * .45)); };
export const SEATS = {
  floor: [0, () => {}],
  ball: [118, c => { c.within(E(0, -59, 62, 59), {}, () => { both(q => c.line([[q * 16, -120], [q * 38, -59], [q * 16, 2]])); P.star(c, 0, -59, 20); }); }],
  drum: [84, c => { S(c, R(-74, -76, 148, 76, 6)); st(c, [[-70, -60], [-46, -8], [-22, -60], [0, -8], [22, -60], [46, -8], [70, -60]]); S(c, E(0, -76, 78, 14)); }],
  barrel: [104, c => { c.within(M([[-56, -100], [-70, -50], [-56, 0], [56, 0], [70, -50], [56, -100]], 9), {}, () => { ln(c, [[-80, -76], [0, -70], [80, -76]], [[-80, -24], [0, -18], [80, -24]]); [-26, 0, 26].forEach(x => c.line([[x, -110], [x * 1.3, -50], [x, 10]])); }); }],
  books: [90, c => [[0, 170, 30], [-30, 140, 28], [-58, 156, 30]].forEach(([y, w, h], i) => { S(c, R(-w / 2 + i * 6 - 6, y - h, w, h, 6)); st(c, [[-w / 2 + 14 + i * 6, y - h], [-w / 2 + 14 + i * 6, y]], [[-w / 2 + 26 + i * 6, y - h], [-w / 2 + 26 + i * 6, y]]); })],
  pumpkin: [92, c => { S(c, T([[0, -86], [8, -100]], 16)); S(c, [E(-42, -46, 44, 45), E(42, -46, 44, 45), E(0, -46, 36, 48)]); ln(c, [[-18, -90], [-34, -46], [-18, -2]], [[18, -90], [34, -46], [18, -2]]); }],
  stump: [72, c => { S(c, M([[-60, -70], [-64, -30], [-92, 0], [92, 0], [64, -30], [60, -70]], 8)); S(c, E(0, -70, 62, 16)); c.line(arc(0, -70, 34, 0, 350, 36, 8)); ln(c, [[-30, -40], [-34, -10]], [[24, -44], [30, -14]]); }],
  crate: [86, c => { S(c, R(-66, -86, 132, 86, 3)); st(c, [[-66, -58], [66, -58]], [[-66, -30], [66, -30]], [[-60, -4], [60, -82]]); }],
  stool: [104, c => { both(q => S(c, T([[q * 32, -92], [q * 50, 0]], 13))); st(c, [[-40, -40], [40, -40]]); S(c, R(-62, -104, 124, 22, 10)); }],
  bench: [66, c => { [-90, 78].forEach(x => S(c, R(x, -58, 14, 58, 2))); S(c, R(-120, -66, 240, 18, 6)); }],
  layerCake: [112, c => { S(c, E(0, -4, 120, 13)); S(c, R(-96, -60, 192, 54, 7)); S(c, R(-68, -112, 136, 54, 7)); ln(c, [[-96, -40], [-72, -28], [-48, -42], [-24, -28], [0, -42], [24, -28], [48, -42], [72, -28], [96, -40]], [[-68, -94], [-46, -82], [-22, -96], [0, -82], [22, -96], [46, -82], [68, -94]]); }],
  toadstool: [128, c => { S(c, M([[-26, -70], [-34, 0], [34, 0], [26, -70]], 8)); c.within(M([[-104, -62], [-70, -118], [0, -132], [70, -118], [104, -62], [0, -48]], 10), {}, () => [[-60, -84, 14], [-10, -108, 15], [50, -92, 15], [8, -68, 9]].forEach(([x, y, r]) => S(c, E(x, y, r, r * .8)))); }],
  flowerpot: [94, c => { S(c, Y([[-54, -70], [54, -70], [40, 0], [-40, 0]])); S(c, R(-64, -94, 128, 28, 5)); P.heart(c, 0, -36, 16); }],
  hay: [84, c => { S(c, R(-90, -84, 180, 84, 12)); [-34, 34].forEach(x => st(c, [[x, -84], [x, 0]])); [[-66, -56], [0, -60], [60, -30], [-60, -24], [2, -22]].forEach(([x, y]) => ln(c, [[x - 12, y + 6], [x + 10, y - 6]])); }],
  suitcase: [86, c => { S(c, T([[-26, -80], [-26, -104], [26, -104], [26, -80]], 9)); S(c, R(-84, -86, 168, 86, 10)); [-54, 54].forEach(x => S(c, R(x - 8, -86, 16, 86, 1))); S(c, R(-14, -84, 28, 20, 3)); }],
  cloud: [74, c => S(c, scallop(E(0, -40, 108, 36), 11, .5))],
  lilypad: [22, c => { S(c, E(0, -10, 130, 20)); st(c, [[0, -10], [60, 6]], [[0, -10], [90, -14]]); P.flower(c, -104, -26, 17); }],
  bowl: [70, c => { S(c, M([[-96, -66], [-70, -20], [-36, 0], [36, 0], [70, -20], [96, -66]], 9)); S(c, R(-104, -78, 208, 20, 9)); [-44, 0, 44].forEach(x => P.heart(c, x, -34, 11)); }],
  skateboard: [42, c => { S(c, T([[-116, -46], [-90, -32], [90, -32], [116, -46]], 15)); both(q => ring(c, q * 66, -14, 14)); }],
  kart: [70, c => { S(c, M([[-120, -66], [80, -66], [128, -34], [124, -14], [-120, -14]], 7)); P.star(c, 0, -40, 15); both(q => ring(c, q * 74, -20, 22)); }],
  bucket: [88, c => { S(c, Y([[-46, -88], [46, -88], [62, 0], [-62, 0]])); st(c, [[-50, -64], [50, -64]], [[-58, -20], [58, -20]]); }],
  blocks: [104, c => { S(c, R(-80, -52, 78, 52, 4)); S(c, R(2, -52, 78, 52, 4)); S(c, R(-39, -104, 78, 52, 4)); P.star(c, -41, -26, 15); P.heart(c, 41, -26, 13); c.shape(E(0, -78, 14)); }],
  gifts: [110, c => { S(c, R(-84, -64, 168, 64, 4)); S(c, R(-12, -64, 24, 64, 1)); S(c, R(-54, -110, 108, 48, 4)); S(c, R(-9, -110, 18, 48, 1)); }],
  shell: [76, c => { S(c, M([[-90, -22], [-70, -66], [0, -82], [70, -66], [90, -22], [30, 0], [-30, 0]], 9)); [-56, -28, 0, 28, 56].forEach(x => c.line([[x, -70 + Math.abs(x) * .2], [x * .3, -4]])); }],
  pudding: [84, c => { S(c, E(0, -5, 106, 13)); S(c, M([[-60, -84], [60, -84], [78, -8], [-78, -8]], 7)); c.line([[-64, -62], [-44, -44], [-22, -60], [0, -42], [22, -60], [44, -44], [66, -62]]); }],
  donut: [58, c => { S(c, E(0, -29, 104, 30)); c.line([[-98, -26], [-70, -14], [-40, -22], [-8, -8], [30, -20], [66, -10], [98, -26]]); [[-66, -36], [-30, -34], [36, -36], [70, -30]].forEach(([x, y]) => st(c, [[x - 6, y - 3], [x + 6, y + 3]])); }],
  melon: [86, c => { c.within(E(0, -44, 92, 44), {}, () => [-62, -22, 22, 62].forEach(x => c.line([[x * .5, -92], [x * 1.1, -44], [x * .5, 6]]))); }],
  teapot: [104, c => { S(c, T([[70, -40], [110, -58], [120, -88]], [26, 15])); S(c, T([[-64, -80], [-112, -76], [-104, -28], [-62, -24]], 13)); S(c, E(0, -48, 82, 48)); S(c, R(-48, -106, 96, 16, 7)); P.flower(c, 0, -44, 22); }],
  snail: [98, c => { S(c, M([[-90, 0], [-84, -20], [70, -20], [84, -76], [114, -80], [122, -48], [104, 0]], 9)); ln(c, [[96, -78], [90, -104]], [[110, -78], [118, -104]]); c.dots([[108, -58]], 4.5); S(c, E(-6, -52, 58, 50)); c.line(Array.from({ length: 50 }, (_, i) => { const a = i / 50 * 11, r = 44 - i * .8; return [-6 + r * Math.cos(a), -50 + r * .86 * Math.sin(a)]; })); }],
  hill: [84, c => { S(c, M([[-190, 0], [-110, -58], [0, -88], [110, -58], [190, 0]], 9)); P.grass(c, -100, 110, -14, 3); }],
  iceblock: [80, c => { S(c, Y([[-90, -66], [-60, -84], [90, -84], [90, -18], [64, 0], [-90, 0]])); st(c, [[-90, -66], [64, -66]], [[64, -66], [64, 0]], [[64, -66], [90, -84]], [[-70, -46], [-46, -22]], [[-52, -48], [-38, -34]]); }],
  trampoline: [58, c => { [-84, -30, 30, 84].forEach(x => st(c, [[x, -46], [x * 1.1, 0]])); S(c, E(0, -50, 116, 20)); S(c, E(0, -52, 88, 11)); }],
  cheese: [80, c => { c.within(Y([[-104, -34], [90, -86], [104, -40], [104, 0], [-104, 0]]), {}, () => { [[-50, -14, 12], [10, -26, 16], [64, -18, 11], [40, -58, 10], [96, -46, 12]].forEach(([x, y, r]) => S(c, E(x, y, r))); }); }],
  sofa: [78, c => { S(c, M([[-130, -150], [130, -150], [138, -40], [-138, -40]], 6)); S(c, R(-120, -78, 240, 56, 8)); st(c, [[0, -78], [0, -22]]); both(q => { S(c, R(q * 138 - 24, -110, 48, 96, 18)); S(c, R(q * 118 - 8, -16, 16, 16, 2)); }); }],
  rockpile: [80, c => { [[-60, 46], [56, 50], [0, 44]].forEach(([x, r], i) => S(c, M([[x - r, 0], [x - r * .9, -r * .7], [x - r * .2, -r], [x + r * .7, -r * .8], [x + r, 0]], 9))); S(c, M([[-52, -34], [-44, -72], [4, -84], [48, -70], [54, -36]], 9)); }],
  tyre: [92, c => { S(c, E(0, -46, 74, 48)); S(c, E(0, -46, 34, 20)); for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283; st(c, [[60 * Math.cos(a), -46 + 38 * Math.sin(a)], [72 * Math.cos(a), -46 + 46 * Math.sin(a)]]); } }],
  duck: [86, c => { S(c, M([[-110, -70], [-60, -60], [30, -76], [96, -40], [80, -6], [0, 0], [-80, -8]], 9)); S(c, E(92, -92, 36, 34)); S(c, leaf(118, -88, 42, 22, 6, true)); c.dots([[98, -100]], 5); c.line([[-60, -40], [-20, -22], [24, -40]]); }],
  spring: [100, c => { S(c, R(-70, -16, 140, 16, 5)); [-26, -44, -62, -80].forEach(y => S(c, T([[-44, y], [0, y + 9], [44, y]], 13))); S(c, R(-64, -102, 128, 16, 6)); }],
};
export const PLACES = {
  tree: c => { S(c, Y([[-28, 0], [-16, -140], [16, -140], [28, 0]])); S(c, scallop(E(0, -210, 104, 96), 12, .42)); },
  pine: c => { S(c, R(-14, -40, 28, 40, 1)); [[-36, 100], [-108, 82], [-176, 62]].forEach(([y, w]) => S(c, Y([[-w, y], [w, y], [0, y - 118]]))); },
  apple: c => { S(c, Y([[-24, 0], [-14, -150], [14, -150], [24, 0]])); S(c, scallop(E(0, -190, 110, 80), 13, .36)); [[-60, -200], [-14, -230], [40, -210], [66, -170], [-24, -160], [16, -174]].forEach(([x, y]) => { S(c, E(x, y, 14)); c.line([[x, y - 13], [x + 4, y - 23]]); }); },
  cottage: c => { S(c, R(-90, -140, 180, 140, 2)); S(c, Y([[-120, -134], [120, -134], [0, -246]])); S(c, R(50, -246, 28, 70, 2)); S(c, [E(-30, -62, 26, 26), R(-56, -62, 52, 62, 1)]); S(c, R(20, -104, 50, 48, 3)); st(c, [[45, -104], [45, -56]], [[20, -80], [70, -80]]); c.dots([[-14, -40]], 4); },
  castle: c => { S(c, R(-50, -150, 100, 150, 1)); both(q => { S(c, R(q * 74 - 28, -190, 56, 190, 1)); S(c, Y([[q * 74 - 38, -188], [q * 74 + 38, -188], [q * 74, -262]])); S(c, E(q * 74, -146, 11, 16)); }); S(c, Y([[-50, -150], [-50, -176], [-28, -176], [-28, -162], [-10, -162], [-10, -176], [10, -176], [10, -162], [28, -162], [28, -176], [50, -176], [50, -150]])); S(c, [E(0, -60, 28), R(-28, -60, 56, 60, 1)]); },
  lighthouse: c => { c.within(Y([[-54, 0], [-34, -210], [34, -210], [54, 0]]), {}, () => [-50, -104, -158].forEach(y => { c.line([[-70, y], [70, y - 14]]); })); S(c, R(-30, -262, 60, 48, 3)); S(c, R(-48, -218, 96, 14, 3)); S(c, Y([[-42, -260], [42, -260], [0, -300]])); both(q => st(c, [[q * 44, -246], [q * 100, -262]], [[q * 44, -234], [q * 104, -230]])); },
  windmill: c => { S(c, Y([[-60, 0], [-40, -170], [40, -170], [60, 0]])); S(c, M([[-46, -168], [0, -214], [46, -168]], 9)); [20, 110, 200, 290].forEach(a => c.at({ y: -180, rot: a }, () => { S(c, R(8, -14, 100, 28, 2)); st(c, [[0, 0], [106, 0]], [[56, -14], [56, 14]]); })); S(c, E(0, -180, 11)); S(c, [E(0, -44, 18), R(-18, -44, 36, 44, 1)]); },
  tent: c => { S(c, Y([[-120, 0], [0, -210], [120, 0]])); S(c, Y([[-44, 0], [0, -120], [44, 0]])); st(c, [[0, -210], [-12, -234]], [[0, -210], [12, -234]]); },
  daisy: c => { S(c, T([[0, 0], [8, -80], [0, -170]], 13)); S(c, leaf(4, -40, 90, 40, -28, true)); S(c, leaf(4, -60, 90, 40, 208, true)); for (let i = 0; i < 9; i++) S(c, leaf(0, -200, 88, 40, i * 40 + 10, true)); S(c, E(0, -200, 32)); },
  tulips: c => [[-66, -130], [0, -200], [66, -150]].forEach(([x, y]) => { S(c, T([[x * .6, 0], [x, y]], 10)); S(c, leaf(x * .7, -10, 100, 32, x > 0 ? -60 : -120, true)); S(c, M([[x - 32, y - 60], [x - 14, y - 40], [x, y - 66], [x + 14, y - 40], [x + 32, y - 60], [x + 30, y - 8], [x, y + 8], [x - 30, y - 8]], 8)); }),
  lamp: c => { S(c, R(-7, -200, 14, 200, 2)); S(c, R(-30, -14, 60, 14, 4)); S(c, Y([[-26, -200], [26, -200], [38, -258], [-38, -258]])); S(c, Y([[-48, -256], [48, -256], [0, -290]])); both(q => S(c, T([[0, -150], [q * 30, -152], [q * 38, -170]], 8))); },
  mailbox: c => { S(c, R(-10, -120, 20, 120, 2)); S(c, [[-70, -120], [-70, -170], ...arc(-20, -170, 50, 180, 270), ...arc(40, -170, 50, 270, 360), [90, -120]]); c.line([[30, -120], [30, -170], ...arc(-20, -170, 50, 0, -90)]); S(c, R(56, -250, 8, 60, 1)); S(c, R(56, -250, 36, 24, 2)); P.heart(c, -20, -156, 16); },
  clock: c => { S(c, R(-52, -230, 104, 230, 5)); S(c, Y([[-66, -226], [66, -226], [0, -290]])); S(c, E(0, -178, 38)); st(c, [[0, -178], [0, -204]], [[0, -178], [18, -168]]); S(c, R(-28, -120, 56, 96, 3)); st(c, [[0, -120], [0, -66]]); S(c, E(0, -54, 15)); },
  sign: c => { S(c, R(-9, -240, 18, 240, 2)); S(c, Y([[-80, -226], [50, -226], [82, -200], [50, -174], [-80, -174]])); S(c, Y([[80, -150], [-50, -150], [-82, -124], [-50, -98], [80, -98]])); P.star(c, -16, -200, 15); P.heart(c, 14, -124, 13); },
  balloons: c => [[-56, -200], [56, -210], [0, -256], [-20, -160]].forEach(([x, y]) => { st(c, [[x, y + 40], [10, 0]]); S(c, E(x, y, 38, 46)); S(c, Y([[x - 7, y + 54], [x + 7, y + 54], [x, y + 44]])); }),
  parasol: c => { S(c, R(-6, -200, 12, 200, 2)); c.within(M([[-130, -170], [-90, -238], [0, -274], [90, -238], [130, -170], [66, -186], [0, -170], [-66, -186]], 9), {}, () => both(q => c.line([[0, -280], [q * 44, -220], [q * 50, -160]]))); S(c, E(0, -280, 8)); },
  fountain: c => { S(c, R(-14, -150, 28, 130, 3)); S(c, M([[-120, -56], [120, -56], [96, 0], [-96, 0]], 7)); S(c, M([[-66, -150], [66, -150], [30, -118], [-30, -118]], 7)); both(q => ln(c, [[0, -160], [q * 20, -220], [q * 52, -200], [q * 60, -160]], [[q * 60, -146], [q * 84, -120], [q * 88, -66]], [[0, -160], [q * 8, -244]])); },
  shelf: c => { S(c, R(-84, -250, 168, 250, 4)); [-250, -168, -86].forEach((y, r) => { S(c, R(-72, y + 12, 144, 68, 2)); [0, 1, 2, 3].forEach(i => S(c, R(-66 + i * 24, y + 24 + (i + r) % 3 * 6, 20, 56 - (i + r) % 3 * 6, 2))); }); },
  floorlamp: c => { S(c, R(-5, -210, 10, 210, 2)); S(c, R(-40, -13, 80, 13, 5)); S(c, Y([[-36, -286], [36, -286], [66, -200], [-66, -200]])); P.heart(c, 0, -240, 16); },
  archway: c => { S(c, [...arc(0, -150, 110, 180, 360), [110, 0], [70, 0], ...arc(0, -150, 70, 360, 180), [-70, 0], [-110, 0]]); [200, 235, 270, 305, 340].forEach(a => { const t = a / 57.3; P.flower(c, 90 * Math.cos(t), -150 + 90 * Math.sin(t), 16); }); },
  rocket: c => { both(q => S(c, M([[q * 40, -80], [q * 90, -30], [q * 86, 0], [q * 36, -20]], 8))); S(c, M([[0, -290], [-46, -210], [-54, -100], [-38, -20], [38, -20], [54, -100], [46, -210]], 9)); S(c, E(0, -170, 25)); S(c, E(0, -170, 16)); st(c, [[-52, -90], [52, -90]]); },
  ferris: c => { st(c, [[0, -160], [-60, 0]], [[0, -160], [60, 0]]); S(c, E(0, -160, 100)); S(c, E(0, -160, 88)); for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; st(c, [[0, -160], [88 * Math.cos(a), -160 + 88 * Math.sin(a)]]); } S(c, E(0, -160, 14)); for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283, x = 94 * Math.cos(a), y = -160 + 94 * Math.sin(a); S(c, M([[x - 20, y], [x + 20, y], [x + 14, y + 24], [x - 14, y + 24]], 7)); } },
  well: c => { both(q => S(c, R(q * 66 - 6, -170, 12, 110, 1))); S(c, Y([[-110, -160], [0, -240], [110, -160]])); st(c, [[0, -160], [0, -100]]); S(c, R(-16, -100, 32, 28, 3)); S(c, R(-84, -76, 168, 76, 5)); st(c, [[-84, -50], [84, -50]], [[-84, -24], [84, -24]], [[-30, -76], [-30, -50]], [[30, -50], [30, -24]], [[-30, -24], [-30, 0]]); },
  cactus: c => { S(c, [[[-30, 0], [-30, -190], ...arc(0, -190, 30, 180, 360), [30, 0]], T([[-20, -70], [-76, -78], [-78, -140]], 34), T([[20, -100], [74, -106], [76, -176]], 34)]); ln(c, [[-8, -190], [-8, -20]], [[12, -180], [12, -20]]); P.flower(c, 0, -236, 20); },
  birdhouse: c => { S(c, R(-8, -150, 16, 150, 2)); S(c, R(-56, -240, 112, 96, 3)); S(c, Y([[-76, -234], [76, -234], [0, -300]])); S(c, E(0, -196, 20)); S(c, R(-4, -172, 8, 18, 2)); P.heart(c, 0, -258, 11); },
  easel: c => { st(c, [[-40, -250], [-70, 0]], [[40, -250], [70, 0]]); S(c, R(-90, -240, 180, 160, 3)); S(c, R(-96, -82, 192, 13, 3)); P.sun(c, 40, -190, 16); c.line([[-88, -120], [-40, -160], [0, -124], [40, -148], [88, -116]]); },
  mirror: c => { S(c, E(0, -160, 76, 116)); S(c, E(0, -160, 60, 98)); st(c, [[-24, -190], [12, -226]], [[-24, -160], [30, -214]]); S(c, R(-10, -46, 20, 34, 2)); S(c, R(-56, -14, 112, 14, 6)); P.heart(c, 0, -284, 14); },
  window: c => { S(c, R(-92, -270, 184, 190, 4)); S(c, R(-76, -256, 152, 162, 2)); st(c, [[0, -256], [0, -94]], [[-76, -176], [76, -176]]); S(c, R(-106, -84, 212, 16, 4)); P.cloud(c, 38, -216, 20); },
  gumball: c => { S(c, Y([[-46, -110], [46, -110], [60, 0], [-60, 0]])); S(c, R(-20, -66, 40, 34, 4)); c.within(E(0, -180, 80, 78), {}, () => [[-40, -150], [0, -140], [40, -152], [-20, -180], [22, -184], [-52, -190], [54, -196]].forEach(([x, y]) => S(c, E(x, y, 17)))); S(c, R(-36, -274, 72, 20, 6)); },
  barn: c => { S(c, Y([[-100, 0], [-100, -120], [-64, -200], [0, -236], [64, -200], [100, -120], [100, 0]])); S(c, R(-46, -96, 92, 96, 1)); st(c, [[-46, -96], [46, 0]], [[46, -96], [-46, 0]]); S(c, E(0, -160, 21)); },
  slide: c => { [-90, -50].forEach(x => st(c, [[x, -200], [x, 0]])); [-170, -130, -90, -50].forEach(y => S(c, R(-94, y, 48, 9, 3))); S(c, M([[-90, -204], [-30, -204], [40, -90], [120, -30], [120, 0], [40, -30], [-50, -160], [-90, -174]], 8)); },
  sky: c => { S(c, M([[0, -300], [-70, -276], [-86, -210], [-44, -140], [-20, -118], [20, -118], [44, -140], [86, -210], [70, -276]], 9)); ln(c, [[0, -300], [-30, -210], [-10, -120]], [[0, -300], [30, -210], [10, -120]]); both(q => st(c, [[q * 18, -116], [q * 22, -80]])); S(c, R(-28, -80, 56, 40, 6)); },
  moon: c => { const o = arc(0, -190, 96, 49, 311), i = arc(56, -190, 72, 276, 84); S(c, [...o, ...i]); P.star(c, 40, -190, 18); P.star(c, 74, -250, 12); },
  rainbow: c => { [120, 98, 76, 54].forEach(r => S(c, [...arc(0, -60, r, 180, 360), [r, -40], [-r, -40]])); both(q => P.cloud(c, q * 86, -46, 44)); },
  flags: c => { S(c, R(-6, -290, 12, 290, 2)); [-280, -200, -120].forEach((y, i) => S(c, M([[6, y], [50, y + 10], [100, y - 4], [94, y + 50], [50, y + 58], [6, y + 50]], 7))); P.star(c, 0, -300, 16); },
  beehive: c => { [[0, 88], [-46, 78], [-90, 62], [-128, 40]].forEach(([y, w]) => S(c, R(-w, y - 50, w * 2, 48, 22))); S(c, [E(0, -26, 20), R(-20, -26, 40, 24, 1)]); [[-90, -190], [70, -210], [110, -140]].forEach(([x, y]) => { S(c, E(x - 5, y - 13, 9, 12, -20)); S(c, E(x + 7, y - 13, 9, 12, 20)); c.within(E(x, y, 18, 12), {}, () => st(c, [[x - 5, y - 14], [x - 5, y + 14]], [[x + 6, y - 14], [x + 6, y + 14]])); }); },
  giantA: (c, k) => k.o(0, 0, 0, 3), giantB: (c, k) => k.o(1, 0, 0, 3), giantC: (c, k) => k.o(2, 0, 0, 3),
  tower: (c, k) => { k.o(0, 0, 0, 1.4); k.o(1, 0, -112, 1.15); k.o(2, 0, -204, .95); },
  heap: (c, k) => { k.o(0, 0, -86, 1.2); k.o(1, -56, 0, 1.3); k.o(2, 56, 0, 1.3); },
};
export const POSES = ['sit', 'teddy', 'walk', 'wave', 'cheer', 'jump', 'side', 'belly', 'sleep', 'back'];
export const SKIES = ['none', 'cloud', 'sun', 'flags', 'dots', 'birds', 'moon', 'hangers'];
const FACE = ['sparkle', 'happy', 'wink'];
function put(c, k, pose, x, y, s, n = 0, hat) {
  const o = { eye: FACE[n % 3], ...(hat === 0 ? { hat: 0 } : {}) }, thing = i => q => q.at({ x: 0, y: 134, s: 1.1 }, () => k.c(i, 0, 0, 1));
  if (pose === 'cheer') k.a('wave', x, y, s, { arms: 'up', mouth: 'open', ...o }); else if (pose === 'walk') k.a('stand', x, y, s, { legs: 'walk', ...o }); else if (pose === 'teddy') k.a('teddy', x, y, s, { ...o, hold: thing(n) }); else if (pose === 'sleep') k.a('sleep', x, y, s, { zzz: false, ...(hat === 0 ? { hat: 0 } : {}) }); else k.a(pose, x, y + (pose === 'jump' ? -34 * s : 0), s, o);
}
const seat = (c, name, x, y, s) => { c.at({ x, y, s }, () => SEATS[name][1](c)); return y - SEATS[name][0] * s; }, place = (c, k, name, x, y, s) => c.at({ x, y, s }, () => PLACES[name](c, k));
function sky(c, k, name, y) {
  y = Math.min(y, k.high() - ({ hangers: 98, flags: 56, dots: 58, moon: 62, sun: 58, cloud: 48, birds: 30 }[name] ?? 0)); // above ears, horns and hats
  if (name === 'cloud') { P.cloud(c, -150, y, 46); P.cloud(c, 60, y - 24, 34); } if (name === 'sun') { P.sun(c, -190, y, 28); P.cloud(c, 20, y - 6, 38); }
  if (name === 'flags') { for (let i = 0; i < 8; i++) { const x = -228 + i * 58, h = q => 34 * (1 - ((q) / 232) ** 2); S(c, Y([[x, y - 30 + h(x)], [x + 48, y - 30 + h(x + 48)], [x + 24, y + 12 + h(x + 24)]])); } c.line([[-232, y - 30], [0, y + 4], [236, y - 30]]); }
  if (name === 'dots') k.d([[-200, y + 30], [-110, y - 16], [0, y + 6], [100, y - 20], [200, y + 26]], 1.2); if (name === 'birds') [[-150, y], [-70, y - 30], [90, y - 10], [170, y - 40]].forEach(([x, z]) => c.line([[x - 20, z - 8], [x - 8, z - 12], [x, z], [x + 8, z - 12], [x + 20, z - 8]]));
  if (name === 'moon') { S(c, [...arc(-160, y, 40, 60, 300), ...arc(-138, y, 36, 262, 98)]); k.d([[-70, y - 20], [40, y + 4], [150, y - 24]]); } if (name === 'hangers') [-170, -60, 60, 170].forEach((x, i) => { const z = y - 10 + (i % 2) * 36; st(c, [[x, y - 60], [x, z]]); k.c(i, x, z + 24, .6); });
}
/** Layouts: how the parts stand on the page. Each has its own outline. */
export const LAYOUTS = {
  // one big animal on a seat, a place behind it
  solo: (c, k, m) => { place(c, k, m.place, 134, 226, .96); const y = seat(c, m.seat, -78, 226, .92); put(c, k, m.pose, -78, y, .82, m.n); k.o(m.n + 1, 226, 232, .5); sky(c, k, m.sky, -256); },
  // a very big place in the middle, small friends at both sides
  grand: (c, k, m) => { place(c, k, m.place, 0, 210, 1.42); const y = seat(c, m.seat, -146, 230, .6); put(c, k, m.pose, -146, y, .52, m.n); const z = seat(c, m.seat2, 150, 230, .6); put(c, k, m.pose2, 150, z, .46, m.n + 1, 0); },
  // two friends of the same size on two seats
  duo: (c, k, m) => { const y = seat(c, m.seat, -116, 226, .78); const z = seat(c, m.seat2, 116, 226, .78); put(c, k, m.pose, -116, y, .7, m.n); put(c, k, m.pose2, 116, z, .7, m.n + 1); k.o(m.n, 0, 230, .8); sky(c, k, m.sky, Math.min(y, z) - 325); },
  // parent high up on a double seat, baby below
  stack: (c, k, m) => { place(c, k, m.place, 156, 226, .72); const y = seat(c, m.seat, -50, 226, 1.15), z = seat(c, m.seat2, -50, y, .86); put(c, k, m.pose, -50, z, .74, m.n); put(c, k, m.pose2, -186, 228, .42, m.n + 1, 0); sky(c, k, m.sky, z - 335); },
  // far away on a hill road: small place, animal in front, very big
  close: (c, k, m) => { S(c, M([[-236, 140], [-120, 70], [0, 110], [130, 50], [236, 110], [236, 226], [-236, 226]], 9)); place(c, k, m.place, -150, 92, .62); place(c, k, m.place2, 156, 84, .56); if (!m.seat) { put(c, k, m.pose, 6, 244, 1.06, m.n); k.o(m.n + 1, -178, 236, .95); } else { const x = m.n % 2 ? -40 : 40, y = seat(c, m.seat, x, 244, .95); put(c, k, m.pose, x, y, .84, m.n); k.o(m.n + 1, x > 0 ? -178 : 184, 236, .95); } },
  // three in a row, small to big
  trio: (c, k, m) => { place(c, k, m.place, -60, 90, .8); [[-180, .4, m.pose2, m.seat2], [-24, .5, m.pose, m.seat], [152, .64, m.pose3, 'floor']].forEach(([x, s, p, q], i) => { const y = seat(c, q, x, 228, s); put(c, k, p, x, y, s, m.n + i, i ? undefined : 0); }); sky(c, k, m.sky, -200); },
  // a picture between two places
  between: (c, k, m) => { place(c, k, m.place, -156, 226, .8); place(c, k, m.place2, 158, 226, .8); const y = seat(c, m.seat, 0, 230, .8); put(c, k, m.pose, 0, y, .76, m.n); sky(c, k, m.sky, -210); },
  // on an island with water around
  island: (c, k, m) => { place(c, k, m.place, 90, 130, .92); S(c, M([[-220, 172], [-150, 124], [0, 104], [150, 124], [220, 172], [120, 196], [-120, 196]], 9)); const y = seat(c, m.seat, -86, 140, .62); put(c, k, m.pose, -86, y, .68, m.n); P.sea(c, -236, 236, 200, 3); k.c(m.n + 1, 176, 232, .7); sky(c, k, m.sky, -230); },
};
const USES = { solo: 'seat pose place sky', grand: 'seat pose place seat2 pose2', duo: 'seat pose seat2 pose2 sky', stack: 'seat pose place seat2 pose2 sky', close: 'seat pose place place2', trio: 'seat pose place seat2 pose2 pose3 sky', between: 'seat pose place place2 sky', island: 'seat pose place sky' };
const NOT_ON = { sleep: ['ball', 'stool', 'spring', 'bucket', 'flowerpot', 'blocks', 'teapot', 'snail', 'tyre', 'toadstool', 'pumpkin', 'layerCake', 'barrel'], belly: ['ball', 'stool', 'spring', 'bucket', 'flowerpot', 'blocks', 'teapot', 'snail', 'tyre', 'pumpkin', 'toadstool', 'barrel', 'crate', 'stump', 'drum', 'pudding', 'layerCake', 'gifts'], walk: ['ball', 'stool', 'spring', 'bucket', 'flowerpot', 'snail', 'teapot', 'tyre', 'crate', 'gifts', 'blocks', 'barrel', 'toadstool', 'pudding', 'pumpkin', 'books', 'drum', 'stump', 'duck', 'layerCake', 'rockpile', 'melon', 'suitcase', 'cloud', 'shell'], side: ['floor', 'lilypad', 'sofa', 'hill', 'cloud'], sit: [], teddy: [], back: [] };
const HIGH = ['ball', 'layerCake', 'toadstool', 'snail', 'duck', 'sofa', 'hill', 'cloud', 'lilypad', 'floor', 'spring', 'teapot', 'cheese', 'kart', 'skateboard'];
const COLD = ['winter', 'christmas'], NOPLACE = { space: ['barn', 'cottage', 'mailbox', 'well', 'beehive', 'apple', 'slide', 'fountain'], winter: ['cactus', 'tulips', 'daisy', 'parasol', 'beehive'], christmas: ['cactus', 'tulips', 'daisy', 'parasol', 'beehive'], pirate: ['shelf', 'floorlamp', 'gumball'], farm: ['rocket', 'floorlamp', 'shelf'], beach: ['shelf', 'floorlamp', 'clock', 'window'], camping: ['floorlamp', 'shelf', 'gumball'] }, NOSEAT = { iceblock: t => !COLD.includes(t) && t, pumpkin: t => COLD.includes(t) || t === 'beach' || t === 'easter', gifts: t => ['camping', 'farm', 'beach'].includes(t) };
/** A random mixed scene that makes sense for the theme. r() gives 0 to 1. */
export function randomMix(r, theme, layout) {
  const any = L => L[Math.floor(r() * L.length)], seats = Object.keys(SEATS).filter(s => !NOSEAT[s]?.(theme)), places = Object.keys(PLACES).filter(p => !(NOPLACE[theme] ?? []).includes(p)), L = layout ?? any(Object.keys(LAYOUTS)), m = { layout: L };
  m.pose = any(L === 'close' ? POSES.filter(p => !['walk', 'sleep', 'belly'].includes(p)) : POSES); m.pose2 = any(POSES.filter(p => p !== m.pose && p !== 'back')); m.pose3 = any(['sit', 'wave', 'cheer', 'teddy'].filter(p => p !== m.pose && p !== m.pose2)); const fits = p => seats.filter(s => !(NOT_ON[p] ?? []).includes(s) && !(L === 'stack' && s === 'sofa'));
  m.seat = any(L === 'stack' ? fits(m.pose).filter(s => !HIGH.includes(s)) : fits(m.pose).filter(s => L !== 'close' || !['floor', 'hill', 'cloud', 'lilypad', 'sofa'].includes(s))); m.seat2 = any((L === 'stack' ? seats.filter(s => !HIGH.includes(s) && !(NOT_ON[m.pose] ?? []).includes(s)) : fits(m.pose2)).filter(s => s !== m.seat)); m.place = any(places); m.place2 = any(places.filter(p => p !== m.place)); m.sky = any(SKIES);
  return ['mix', ...'layout seat pose place seat2 pose2 sky place2 pose3'.split(' ').map(q => q === 'layout' || USES[L].split(' ').includes(q) ? m[q] : '')].join('.').replace(/\.+$/, '');
}
export const isMix = n => typeof n === 'string' && n.startsWith('mix.');
const parts = n => { const [, layout, seat, pose, place, seat2, pose2, sky, place2, pose3] = n.split('.'); return { layout, seat, pose, place, seat2, pose2, sky, place2, pose3 }; };
export function badMix(n) { const m = parts(n); return !LAYOUTS[m.layout] || USES[m.layout].split(' ').some(q => !(m.layout === 'close' && !m[q] && q === 'seat') && !(q.startsWith('seat') ? SEATS[m[q]] : q.startsWith('place') ? PLACES[m[q]] : q === 'sky' ? SKIES.includes(m[q]) : POSES.includes(m[q]))); }
/** What a scene is made of; two pages may not share one of these. */
export function keys(n) { if (!isMix(n)) return ['stage ' + n]; const m = parts(n); return [n, m.seat && m.seat !== 'floor' && `${m.layout} ${m.seat}`, m.place && `${m.layout} ${m.place}`, m.seat && m.place && m.seat !== 'floor' && `${m.seat} ${m.place}`, m.layout === 'close' && `close ${m.pose} ${m.place2}`, ['duo', 'trio', 'grand', 'stack'].includes(m.layout) && `poses ${m.layout} ${[m.pose, m.pose2, m.pose3].filter(Boolean).join(' ')}`, m.seat && `poses ${m.seat} ${m.pose}`, `${m.layout === 'duo' ? 'duo' : 'one'} ${m.pose} ${m.place ?? ''}`].filter(Boolean); }
export const mixStage = n => { if (badMix(n)) throw Error(`Mixed scene "${n}" has an unknown part.`); const m = { ...parts(n), n: [...n].reduce((a, x) => a + x.charCodeAt(0), 0) % 6 }; return (c, k) => { LAYOUTS[m.layout](c, k, m); if (m.layout !== 'island') P.ground(c, -232, 232, 232); }; };
/** A few words for lists and shop texts. */
export const mixText = n => { const m = parts(n), on = !m.seat || m.seat === 'floor' ? '' : ` on ${m.seat}`; return `${m.layout} ${m.pose}${on}${m.place ? ' ' + m.place : ''}`; };
