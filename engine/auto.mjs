// Automatic books: autobook({species, title, animal, fact}) returns a complete book with 10 different pages.
// The mix of scenes depends on the species name (or `seed`), so two books do not have the same pages in the same order.
import { themeBook, stagePage } from './themes.mjs'; import { STAGES } from './stages.mjs'; import { isMix } from './mix.mjs'; import { pickScenes } from './doubles.mjs';
import { animal, SPECIES, P, both, smooth, ellipse, leaf, rrect, poly, scallop, tube, star } from './cute.mjs';
export const FOOD = { watermelon: [q => P.watermelon(q, 0, 124, 62), 50], cupcake: [q => P.cupcake(q, 0, 128, 40), 36], heart: [q => P.heart(q, 0, 130, 40), 36], carrot: [q => P.carrot(q, 0, 132, 84, 52), 30], orange: [q => P.orange(q, 0, 134, 32), 28], fish: [q => q.at({ x: 0, y: 132, s: .95 }, () => { q.shape(smooth([[34, 0], [66, -26], [58, 0], [66, 26]]), { color: '#58a7d8' }); q.shape(ellipse(0, 0, 44, 26), { color: '#58a7d8' }); q.solid(ellipse(-24, -6, 4, 5)); q.line([[-8, -20], [0, 0], [-8, 20]], { w: .75 }); }), 34],
  leaf: [q => { q.shape(leaf(-52, 146, 106, 54, -14), { color: '#7fae5b' }); q.line([[-46, 145], [0, 133], [44, 122]], { w: .75 }); }, 40], acorn: [q => { q.shape(smooth([[-24, 124], [-20, 152], [0, 170], [20, 152], [24, 124]]), { color: '#d9a066' }); q.shape(smooth([[-32, 126], [-26, 106], [0, 98], [26, 106], [32, 126], [0, 132]]), { color: '#9a6236' }); q.line([[0, 98], [4, 86]]); }, 30], pie: [q => { q.shape(poly([[-46, 112], [46, 112], [0, 176]]), { color: '#f7cf72' }); q.shape(tube([[-46, 112], [46, 112]], 16), { color: '#d9a066' }); q.shape(ellipse(-10, 132, 7), { w: .75 }); q.shape(ellipse(12, 134, 6), { w: .75 }); }, 40], berry: [q => { q.shape(smooth([[-34, 112], [0, 106], [34, 112], [26, 146], [0, 172], [-26, 146]]), { color: '#e8605f' }); q.shape([-150, -120, -90, -60, -30].map(a => leaf(0, 114, 30, 15, a)), { color: '#7fae5b', w: .85 }); [[-14, 130], [12, 128], [0, 146], [-10, 154], [12, 148]].forEach(([x, y]) => q.solid(leaf(x, y, 8, 5, 90, true))); }, 32] };
const moon = (c, x, y, r) => c.shape(smooth([[x - r * .2, y - r], [x + r * .7, y - r * .6], [x + r, y + r * .1], [x + r * .5, y + r * .85], [x - r * .3, y + r], [x + r * .25, y + r * .4], [x + r * .35, y - r * .3]]), { color: '#f7e08a' });
const stars = (c, L) => L.forEach(([x, y, r]) => P.star(c, x, y, r));
const flakes = (c, L) => L.forEach(([x, y]) => [0, 60, 120].forEach(a => { const r = a / 57.3; c.line([[x - 15 * Math.cos(r), y - 15 * Math.sin(r)], [x + 15 * Math.cos(r), y + 15 * Math.sin(r)]], { w: .8 }); }));
const h = S => (S.neck ?? 0) + (S.horns === 'antler' ? 70 : S.horns || S.ear === 'long' ? 34 : 0); // how much taller than a round head
const side = S => ['elephant', 'side', 'big'].includes(S.ear) ? 150 : 128;
/** Every scene: [group, draw(c, S, o)]. o = {lash, food}. */
export const SCENES = {
  hello: ['hello', (c, S, o) => animal(c, S, 'wave', { mouth: S.nose === 'nostrils' || S.muzzle ? undefined : 'open', lash: o.lash })],
  welcome: ['hello', (c, S, o) => { animal(c, S, 'wave', { arms: 'up', eye: 'happy' }); stars(c, [[-150, -60 - h(S), 15], [150, -70 - h(S), 19]]); }],
  walk: ['walk', (c, S) => { animal(c, S, 'stand', { legs: 'walk' }); P.grass(c, -60, 100, 238, 2); P.butterfly(c, 196, -6, 27); }],
  meadow: ['walk', (c, S) => { P.cloud(c, 178, -66, 42); animal(c, S, 'stand', { eye: 'happy' }); P.stemFlower(c, -62, 226, 74, 19); P.stemFlower(c, 262, 226, 88, 21); P.ground(c, -96, 296, 230); }],
  snow: ['walk', (c, S) => { animal(c, S, 'stand', { legs: 'walk' }); flakes(c, [[178, -70], [232, -20], [130, -96], [-140, -40]]); P.ground(c, -96, 270, 232); }, 'only'],
  nap: ['nap', (c, S) => animal(c, S, 'sleep')],
  night: ['nap', (c, S) => { animal(c, S, 'sleep', { zzz: false }); moon(c, 176, -112, 42); stars(c, [[112, -88, 13], [-126, -118 - h(S) * .4, 15], [120, -146, 9]]); }],
  snack: ['eat', (c, S, o) => animal(c, S, 'teddy', { hold: o.food[0], holdW: o.food[1], eye: 'happy' })],
  picnic: ['eat', (c, S, o) => { animal(c, S, 'teddy', { hold: o.food[0], holdW: o.food[1], lash: o.lash }); P.mushroom(c, 176, 206, 36); P.grass(c, -170, -160, 246, 1); }],
  family: ['family', (c, S) => { animal(c, S, 'sit', { eye: 'happy' }); c.at({ x: 152, y: 124, s: .5 }, () => animal(c, S, 'sit')); P.heart(c, 124, -30, 17); P.heart(c, 156, -62, 11); }],
  hug: ['family', (c, S) => { c.at({ x: 200, y: 0, flip: true }, () => animal(c, S, 'sit', { eye: 'happy', tilt: -6 })); animal(c, S, 'sit', { eye: 'happy', tilt: -6 }); P.heart(c, 100, -122 - h(S), 26); }],
  pot: ['hide', (c, S) => animal(c, S, 'peek', { front: q => P.pot(q, 0, 90, 210, 130) })],
  log: ['hide', (c, S) => { animal(c, S, 'peek', { eye: 'wink', front: q => P.log(q, 0, 124, 300, 80) }); P.grass(c, -140, 130, 172, 3); }],
  bath: ['hide', (c, S) => { animal(c, S, 'peek', { eye: 'happy', front: q => P.tub(q, 0, 90, 260, 112) }); P.bubbles(c, [[-side(S), 48, 17], [-side(S) - 18, 6, 11], [side(S) + 4, 56, 13], [side(S) + 2, -2, 19], [side(S) + 24, -44, 11]]); }],
  egg: ['hide', (c, S) => animal(c, S, 'peek', { front: q => { q.shape([[-112, 84], [-84, 106], [-58, 82], [-28, 108], [0, 82], [28, 108], [58, 82], [84, 106], [112, 84], [116, 130], [96, 186], [52, 218], [0, 226], [-52, 218], [-96, 186], [-116, 130]].flatMap((p, i, a) => { const n = a[(i + 1) % a.length]; return [p, [(p[0] + n[0]) / 2, (p[1] + n[1]) / 2]]; }), { color: '#fff6df' }); [[-50, 146, 15], [12, 168, 18], [62, 142, 12], [-18, 200, 9]].forEach(([x, y, r]) => q.shape(ellipse(x, y, r, r * .8), { w: .8, color: '#cfe0b0' })); } }), 'dino'],
  flowers: ['dress', (c, S) => animal(c, S, 'sit', { lash: true, hat: q => [[-50, -74, 15], [-26, -88, 16], [0, -95, 18], [26, -88, 16], [50, -74, 15]].forEach(f => P.flower(q, ...f)) }), 'plainhead'],
  winter: ['dress', (c, S) => { animal(c, S, 'sit', { hat: q => P.woolHat(q, -48, (S.head[0] - 6)), extra: q => P.scarf(q, 88, 62) }); flakes(c, [[-150, -40], [150, -70], [146, 60], [-146, 70]]); }, 'plainhead'],
  party: ['dress', (c, S) => animal(c, S, 'wave', { eye: 'happy', hat: q => P.partyHat(q, -86), hand: q => P.balloon(q, side(S) + 28, -92, 37, [122, 60]) }), 'plainhead'],
  king: ['dress', (c, S) => { animal(c, S, 'teddy', { hat: q => P.crown(q, -78), hold: q => P.star(q, 0, 132, 36), holdW: 32 }); }, 'plainhead'],
  scarf: ['dress', (c, S) => { animal(c, S, 'sit', { extra: q => P.scarf(q, 88, 62), eye: 'happy' }); P.heart(c, 140, -58 - h(S), 17); P.heart(c, -142, -36 - h(S), 13); }, 'fancyhead'],
  balloons: ['play', (c, S) => animal(c, S, 'wave', { hand: q => { P.balloon(q, side(S) + 8, -134, 32, [118, 60]); P.balloon(q, side(S) + 62, -88, 34, [122, 60]); } })],
  ball: ['play', (c, S) => { animal(c, S, 'sit', { eye: 'wink' }); P.ball(c, 156, 198, 44); }],
  reading: ['play', (c, S) => animal(c, S, 'teddy', { hold: q => P.book(q, 0, 138, 128, 74), holdW: 66 })],
  swim: ['play', (c, S) => { P.sun(c, -146, -96 - h(S) * .5, 20); animal(c, S, 'peek', { eye: 'happy' }); P.sea(c, -200, 200, 84, 4); c.shape(ellipse(-134, 130, 34, 12), { color: '#8dbb62' }); P.flower(c, -134, 118, 16); c.shape(ellipse(142, 150, 34, 12), { color: '#8dbb62' }); }],
  tree: ['play', (c, S) => { P.tree(c, 158, 216, 320); animal(c, S, 'sit'); P.ground(c, -130, 262, 240); }],
  butterfly: ['play', (c, S) => { animal(c, S, 'sit', { look: 1 }); P.butterfly(c, 138, -96 - h(S), 32); P.stemFlower(c, -138, 236, 96, 24); P.stemFlower(c, 146, 236, 74, 20); }],
  gift: ['play', (c, S) => { animal(c, S, 'sit', { eye: 'happy' }); c.shape(rrect(112, 164, 88, 78, 5), { color: '#58a7d8' }); c.shape(rrect(147, 164, 18, 78, 1), { color: '#e8605f', w: .8 }); c.shape(rrect(105, 148, 102, 24, 5), { color: '#58a7d8' }); P.bow(c, 156, 138, 19); }],
};
function rng(text) { let a = 2166136261; for (const ch of text) a = Math.imul(a ^ ch.charCodeAt(0), 16777619); return () => { a = Math.imul(a ^ (a >>> 15), 2246822507) + 0x6d2b79f5 | 0; return ((a ^ (a >>> 13)) >>> 0) / 4294967296; }; }
/** What fits this animal: { S, plain, ok: every scene that suits it, pick: a good mix of 10 }. */
export function choices(species, seed) {
  const S = typeof species === 'string' ? { ...SPECIES[species], name: species } : species; if (!S?.head) throw Error('Unknown species ' + species);
  const r = rng(seed ?? S.name), plain = !S.horns && !S.plates && S.crest !== 'spikes' && S.ear !== 'long' && !S.wool;
  const ok = Object.entries(SCENES).filter(([, [, , need]]) => !need || (need === 'only' ? false : need === 'dino' ? S.dino : need === 'plainhead' ? plain : !plain)).map(([k]) => k), of = g => ok.filter(k => SCENES[k][0] === g).sort(() => r() - .5);
  const hide = of('hide'), dress = of('dress'), play = of('play');
  const pick = [of('hello')[0], of('walk')[0], S.dino ? 'egg' : hide[0], of('eat')[0], play[0], of('nap')[0], dress[0], play[1], of('family')[0], dress[1] ?? play[2]];
  return { S, r, plain, ok, pick };
}
export function autobook(b) {
  const { S, r, plain, pick: mix } = choices(b.species, b.seed), pick = b.scenes ?? mix;
  if (b.theme) { const T = themeBook(b.theme, S, b.scenes ?? pickScenes(b)); return { plan: b, title: b.title, animal: b.animal, fact: b.fact ?? T.fact, slug: b.slug, series: b.series, author: b.author, cover: b.cover ?? T.cover, pages: T.pages }; }
  const names = Object.keys(FOOD), f = FOOD[b.food ?? names[Math.floor(r() * names.length)]], o = { lash: b.lash ?? r() < .4, food: f }, lw = { walk: 3, tree: 2.9, meadow: 2.9, swim: 3, hug: 2.9, family: 3.1 };
  const front = (pose, x) => c => animal(c, S, pose, x);
  return { plan: { ...b, scenes: pick }, title: b.title, animal: b.animal, fact: b.fact, slug: b.slug, series: b.series, author: b.author,
    cover: b.cover ?? { friends: [front('teddy', { hold: f[0], holdW: f[1], eye: 'happy' }), front('wave', plain ? { hat: q => P.partyHat(q, -86) } : {}), front('sit', { lash: true })] },
    pages: [...pick.map((k, i) => STAGES[k] || isMix(k) ? stagePage(k, '', S, i + S.name.length) : ({ name: k, lw: lw[k] ?? 3.4, draw: c => SCENES[k][1](c, S, o) })), ...(b.extra ?? [])] };
}
