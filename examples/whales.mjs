// Example of an animal that is NOT in the kit: one own drawing function with options, reused in every page.
import { Pen, P, eyes, mouth, both, smooth, ellipse, leaf, tube, scallop, spiral, star, heart, rrect } from '../engine/cute.mjs';
// Whale from the side, facing left, about 300 wide. Body first, belly and grooves clipped inside, then fin and face.
function whale(c, { eye = 'sparkle', mth = 'smile', spout = 'water', hat, horn, spots, lash } = {}) {
  const col = { color: '#7fb6dc' };
  if (horn) { c.within(smooth([[-104, -44], [-168, -150], [-176, -156], [-168, -140], [-78, -66]], 10), { color: '#f7e3a8' }, () => [[-116, -70], [-130, -96], [-146, -120]].forEach(([x, y]) => c.line([[x - 14, y + 12], [x + 18, y - 8]], { w: .8 }))); }
  if (spout === 'water') { c.shape([tube([[-20, -84], [-22, -118], [-52, -140], [-74, -118]], [13, 17, 20]), tube([[-20, -84], [-18, -118], [12, -140], [34, -118]], [13, 17, 20])], { color: '#cfeaf7' }); [[-60, -88], [26, -86]].forEach(([x, y]) => c.shape(leaf(x, y, 20, 13, -90, true), { w: .8, color: '#cfeaf7' })); }
  if (spout === 'heart') { P.heart(c, -20, -122, 27); P.heart(c, 26, -138, 15); P.heart(c, -60, -140, 12); }
  const body = smooth([[-150, 6], [-138, -48], [-84, -82], [-10, -84], [60, -58], [116, -26], [142, -58], [130, -104], [158, -112], [178, -84], [204, -108], [226, -92], [206, -48], [186, -16], [154, 34], [92, 74], [-10, 90], [-100, 76]]);
  c.within(body, col, () => { c.shape(smooth([[-160, 26], [-100, 34], [-20, 30], [60, 44], [110, 70], [60, 130], [-120, 130], [-180, 80]]), { color: '#eef7fc', w: .85 }); [-104, -66, -28, 10, 48].forEach((x, i) => c.line([[x, 36 + i * 2], [x + 10, 64], [x + 6, 100]], { w: .75 })); if (spots) [[20, -46, 13], [54, -28, 10], [30, -14, 7], [92, -4, 9], [-4, -62, 7]].forEach(([x, y, r]) => c.shape(ellipse(x, y, r), { w: .8, color: '#a9d2ec' })); });
  c.shape(smooth([[-8, 34], [34, 26], [52, 62], [36, 108], [14, 86]]), col); c.line([[14, 50], [26, 60], [30, 78]], { w: .75 });
  c.at({ x: -84, y: -8 }, () => { eyes(c, { x: 34, y: -8, r: 17, kind: eye, lash }); mouth(c, mth, 0, 16, .9); c.tint(ellipse(-52, 12, 9, 6), '#f6a9a0'); c.tint(ellipse(52, 12, 11, 7), '#f6a9a0'); c.lines([[[50, 6], [46, 14]], [[58, 6], [54, 14]]], { w: .65 }); });
  hat?.(c);
}
// Whale seen from the front, rising out of the water.
function front(c, o = {}) { const col = { color: '#7fb6dc' }; both(k => c.shape(leaf(k * 92, 30, 86, 46, k > 0 ? 24 : 156, true), col)); c.within(smooth([[0, -98], [-84, -76], [-122, 0], [-108, 92], [0, 122], [108, 92], [122, 0], [84, -76]]), col, () => { c.shape(ellipse(0, 112, 92, 74), { color: '#eef7fc', w: .85 }); [-48, -16, 16, 48].forEach(x => c.line([[x, 50], [x * 1.06, 130]], { w: .75 })); }); eyes(c, { x: 58, y: -8, r: 19, kind: o.eye ?? 'sparkle', lash: o.lash }); mouth(c, o.mth ?? 'open', 0, 12, 1.1); both(k => { c.tint(ellipse(k * 84, 22, 13, 8), '#f6a9a0'); c.lines([[[k * 84 - 4, 16], [k * 84 - 8, 25]], [[k * 84 + 5, 16], [k * 84 + 1, 25]]], { w: .65 }); }); o.hat?.(c); }
const fishy = (c, x, y, s, flip) => c.at({ x, y, s, flip }, () => { c.shape(smooth([[26, 0], [52, -20], [46, 0], [52, 20]]), { color: '#f7a24b' }); c.shape(ellipse(0, 0, 32, 21), { color: '#f7a24b' }); c.solid(ellipse(-14, -4, 4.5, 5.5)); c.line([[-24, 7], [-18, 10], [-12, 8]], { w: .7 }); c.line([[4, -18], [10, 0], [4, 18]], { w: .75 }); });
const bed = c => { [[-150, 176, 96], [186, 176, 116], [150, 178, 72]].forEach(a => P.seaweed(c, ...a)); P.rock(c, -96, 178, 34); c.shape(star(66, 164, 23, 5, .5, -80), { color: '#f59b8a' }); P.ground(c, -186, 224, 180); };
export default {
  title: 'Wonderful Whales: A Splashy Coloring Book for Kids', animal: 'whale',
  fact: { emoji: '🐳', text: 'The blue whale is the biggest animal that has ever lived. Its heart alone weighs about as much as a lion! 💙🌊' },
  cover: { hero: c => whale(c, { spots: 1 }) },
  pages: [
    { name: 'Happy whale', lw: 3.8, draw: c => whale(c) },
    { name: 'Hello', draw: c => { front(c); P.sea(c, -190, 190, 84, 3); } },
    { name: 'Deep sea', lw: 2.6, draw: c => { whale(c, { spout: 0, spots: 1 }); P.bubbles(c, [[-150, -90, 13], [-172, -124, 9], [-128, -130, 17]]); fishy(c, 60, -122, .8); bed(c); } },
    { name: 'Sleepy whale', draw: c => { whale(c, { eye: 'closed', spout: 0, hat: q => q.at({ x: -70, y: 14, rot: -10 }, () => P.woolHat(q, -74, 52)) }); [[20, -112, 9], [48, -146, 13], [84, -188, 18]].forEach(([x, y, r]) => c.line([[x - r, y - r], [x + r, y - r], [x - r, y + r], [x + r, y + r]], { straight: true, w: 1 })); } },
    { name: 'Narwhal', draw: c => { whale(c, { horn: 1, spout: 0, spots: 1, lash: 1 }); P.star(c, 0, -128, 17); P.star(c, 52, -112, 11); } },
    { name: 'Mom and baby', lw: 2.9, draw: c => { whale(c, { spout: 'heart', eye: 'happy' }); c.at({ x: -26, y: 192, s: .56 }, () => whale(c, { spout: 0 })); P.bubbles(c, [[110, 128, 14], [138, 160, 9], [150, 112, 7]]); } },
    { name: 'Party whale', lw: 3.6, draw: c => { front(c, { eye: 'happy', hat: q => P.partyHat(q, -92) }); P.balloon(c, 176, -96, 34, [150, 62]); P.star(c, -150, -70, 18); P.star(c, -122, -122, 12); } },
    { name: 'Sailing friends', lw: 3, draw: c => { whale(c, { spout: 0 }); c.at({ x: -6, y: -98 }, () => { c.line([[0, 6], [0, -110]], { w: 1.4 }); c.shape(smooth([[8, -104], [74, -30], [8, -20]], 10), { color: '#fff' }); c.shape(smooth([[-8, -84], [-52, -30], [-8, -20]], 10), { color: '#e8605f' }); c.shape(smooth([[-66, -10], [0, -6], [66, -10], [42, 26], [-42, 26]], 10), { color: '#b98a62' }); }); P.sea(c, -190, 230, 66, 3); } },
    { name: 'Lovely whale', draw: c => { front(c, { lash: 1, mth: 'w', hat: q => [[-46, -84, 17], [0, -96, 21], [46, -84, 17]].forEach(f => P.flower(q, ...f)) }); fishy(c, -138, -52, .8, true); fishy(c, 146, -64, .8); P.bubbles(c, [[-128, -100, 10], [140, -112, 13]]); } },
  ],
};
