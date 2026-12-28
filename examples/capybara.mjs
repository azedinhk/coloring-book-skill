import { animal, head, P, POSES, SPECIES, both, smooth, ellipse, tube, leaf, rrect, scallop, squircle } from '../engine/cute.mjs';
const A = 'capybara', orange = q => P.orange(q, 0, -108, 20);
// Whole capybara from the side: a long barrel, a blunt box-shaped head, short legs, no tail.
export function side(c, { eye = 'open', rider } = {}) {
  const col = { color: SPECIES.capybara.col };
  [[96, 14], [214, 10]].forEach(([x]) => c.shape(tube([[x, 120], [x, 178]], [40, 34]), col));
  rider?.(c);
  const body = smooth([[20, 40], [40, -34], [120, -62], [210, -52], [272, 0], [276, 76], [236, 128], [130, 138], [54, 126]]);
  c.shape([body, tube([[70, 110], [66, 184]], [46, 38]), tube([[242, 90], [248, 184]], [58, 38])], col);
  c.shape(ellipse(58, 190, 28, 12), col); c.shape(ellipse(242, 190, 28, 12), col); [[50, 190], [62, 190], [234, 190], [246, 190]].forEach(([x, y]) => c.line([[x, y - 2], [x + 1, y + 8]], { w: .8 }));
  c.line([[222, 30], [212, 70], [230, 108]], { w: .9 }); c.lines([[[110, -30], [122, -36], [134, -34]], [[158, -26], [170, -31], [182, -28]], [[130, 6], [142, 1], [154, 4]]], { w: .7 });
  c.shape(ellipse(48, -72, 17, 20, 18), col);
  c.shape(smooth([[-86, -44], [-60, -66], [0, -72], [56, -62], [84, -20], [76, 34], [30, 54], [-40, 50], [-82, 36], [-94, -4]]), col);
  c.shape(ellipse(34, -66, 18, 21, 10), col); c.line([[26, -64], [35, -76], [43, -63]], { w: .7 });
  if (eye === 'open') { c.solid(ellipse(0, -30, 12, 14)); c.solid(ellipse(-4, -35, 4.6, 5), '#fff'); c.solid(ellipse(4, -24, 2.2), '#fff'); } else c.line([[-14, -30], [0, -22], [14, -30]]);
  c.line([[-12, -54], [0, -59], [11, -55]], { w: .8 }); c.shape(smooth([[-92, -30], [-74, -44], [-58, -34], [-64, -12], [-88, -8]]), { color: '#7a5238', w: .8 }); c.solid(ellipse(-76, -26, 4, 6, 20));
  c.line([[-86, 14], [-62, 24], [-34, 18], [-26, 8]]); c.tint(ellipse(2, 6, 13, 8), '#f6a9a0'); c.lines([[[-4, 2], [-8, 10]], [[6, 2], [2, 10]]], { w: .65 });
}
const chick = (c, x, y, s = .34) => c.at({ x, y, s }, () => { c.shape(ellipse(0, 40, 66, 58), { color: '#f8d84a' }); c.shape(ellipse(0, -36, 52, 48), { color: '#f8d84a' }); c.lines([[[0, -84], [-8, -98]], [[4, -84], [12, -100]]]); both(k => c.solid(ellipse(k * 20, -40, 8, 10))); c.shape(smooth([[-12, -26], [0, -33], [12, -26], [0, -14]]), { color: '#f4a53c', w: .8 }); c.shape(leaf(18, 34, 44, 30, 20, true), { color: '#f8d84a', w: .8 }); });
export default {
  title: 'Chill Capybaras: A Cozy Coloring Book for Kids', animal: 'capybara',
  fact: { emoji: '💡', text: 'Capybaras are the biggest rodents in the world! They love to swim, and birds and monkeys even ride on their backs. 🐤💦' },
  cover: { friends: [c => animal(c, A, 'teddy', { hold: q => P.watermelon(q, 0, 124, 62), holdW: 50, eye: 'happy' }), c => animal(c, A, 'wave', { hat: orange }), c => animal(c, A, 'sit', { lash: true, hat: q => P.flower(q, 58, -74, 18) })] },
  pages: [
    { name: 'Hello capybara', lw: 3.8, draw: c => animal(c, A, 'wave', { hat: orange, mouth: 'open' }) },
    { name: 'Taking a walk', draw: c => { side(c); P.grass(c, -30, 152, 210, 2); P.grass(c, 316, 330, 210, 1); } },
    { name: 'Hot bath', lw: 3.4, draw: c => { c.shape(ellipse(74, 40, 26, 24), { w: .8 }); head(c, A, { eye: 'closed', hat: orange }); P.tub(c, 0, 84, 260, 112); both(k => { c.shape(ellipse(k * 62, 84, 25, 17)); c.lines([[[k * 62 - 8, 84], [k * 62 - 8, 94]], [[k * 62 + 8, 84], [k * 62 + 8, 94]]]); }); P.bubbles(c, [[-128, 40, 17], [-146, 4, 11], [132, 52, 14], [120, -4, 19], [148, -40, 11]]); } },
    { name: 'Watermelon snack', draw: c => animal(c, A, 'teddy', { hold: q => P.watermelon(q, 0, 124, 64), holdW: 52, eye: 'happy', mouth: 'teeth' }) },
    { name: 'Best friends', draw: c => { side(c, { eye: 'closed', rider: q => { chick(q, 118, -88); chick(q, 172, -86); chick(q, 224, -72); } }); P.ground(c, -60, 300, 206); } },
    { name: 'Nap time', lw: 3.6, draw: c => animal(c, A, 'sleep') },
    { name: 'Flower crown', draw: c => animal(c, A, 'sit', { lash: true, hat: q => [[-62, -76, 15], [-32, -94, 17], [0, -101, 19], [32, -94, 17], [62, -76, 15]].forEach(f => P.flower(q, ...f)) }) },
    { name: 'Swimming', lw: 3, draw: c => { P.sun(c, -120, -120, 20); P.cloud(c, 130, -118, 40); c.shape(smooth([[40, 90], [70, 26], [140, 12], [196, 44], [206, 90]])); head(c, A, { hat: q => chick(q, 0, -114, .3) }); P.sea(c, -200, 230, 80, 4); [[-140, 124], [168, 150]].forEach(([x, y]) => { c.shape(ellipse(x, y, 36, 13)); P.flower(c, x, y - 13, 17); }); } },
    { name: 'Mom and baby', draw: c => { animal(c, A, 'sit', { eye: 'happy' }); c.at({ x: 142, y: 122, s: .52 }, () => animal(c, A, 'sit', { eye: 'sparkle' })); P.heart(c, 118, -20, 17); P.heart(c, 150, -52, 11); } },
    { name: 'Party time', draw: c => animal(c, A, 'wave', { eye: 'happy', mouth: 'open', hat: q => P.partyHat(q, -88), hand: q => P.balloon(q, 150, -96, 38, [122, 60]) }) },
  ],
};
