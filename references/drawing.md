# Drawing reference

Contents: coordinates, Pen, shapes, animal options, new species, other subjects, tips.

## Coordinates
x to the right, y down, any units. In the kit the head centre is (0,0), the head is about 200 wide, feet are near y = 240. Angles in degrees, -90 points up.

## Pen (the `c` in draw)
| Call | Use |
|---|---|
| `c.shape(part or [parts], {color, w})` | Outlined shape filled white. Parts given together melt into one outline: use it for body + legs, cloud puffs. `color` shows only on the cover. `w` scales the line (0.8 for details) |
| `c.within(part(s), {color}, c => {...})` | Same, and everything drawn inside is cut at the outline: stripes, spots, belly, grooves |
| `c.solid(part, fill='#000')` | No outline: pupils, noses. `'#fff'` hides what is behind |
| `c.line(points, {w, straight})` | Smooth open line. `c.lines([...])`, `c.dots([[x,y,r]])` |
| `c.tint(part, color)` | Cover only: blush, lighter chest |
| `c.at({x, y, rot, s, flip}, c => {...})` | Move, turn, scale, mirror. Line width stays the same, so small copies look right |

Later calls cover earlier ones, so draw from back to front: tail, far legs, body, near legs, prop, arms, head, face, hat.

## Shapes
`ellipse(cx,cy,rx,ry,rot)`, `squircle(cx,cy,rx,ry,pow)` (heads), `smooth(points)` (free closed form), `poly(points)` (straight edges), `rrect(x,y,w,h,r)`, `tube(points, width or [widths])` (limbs, tails, tentacles, branches), `leaf(x,y,length,width,angle,round)` (leaves, fins, wings, ears), `heart`, `star(cx,cy,r,points,inner,rot,soft)`, `spiral` (open line, shells), and edges around any shape: `scallop(shape, bumps, depth)` for wool, clouds, petals; `fur(shape, tufts, depth, (x,y)=>where, lean)`. `both(s => ...)` runs for s = -1 and 1.

## animal(c, species, pose, options)
| Option | Values |
|---|---|
| `eye` | sparkle, dot, big, closed, happy, wink, sleepy |
| `mouth` | w, teeth, smile, open, o, flat |
| `lash`, `brow`, `tilt`, `look`, `cheek` | true, false, degrees, -1 to 1, line / oval / none |
| `hat` | `c => P.partyHat(c)`, `P.woolHat`, `P.crown`, or anything; head top is at y = -90 |
| `extra` | `(c) =>` drawn over the body, under the head: scarf, bow |
| teddy: `hold`, `holdW` | prop around (0,130); raise `holdW` (26 to 55) for wide props so the paws do not hide them |
| wave: `arms`, `hand` | wave / up / down; something in the raised paw at (112,52) |
| stand: `legs` | 'walk' |
| peek: `front`, `behind` | the thing it looks over, top edge at y = 84: pot, tub, log, egg |

`head(c, species, options)` draws only the head. `eyes`, `nose`, `mouth`, `cheeks`, `whiskers`, `ears`, `tail` can be used alone on own drawings.

## New species
Pass an object instead of a name. Start from the nearest one:
```js
import { SPECIES } from '.../engine/cute.mjs';
const beaver = { ...SPECIES.otter, name: 'beaver', mouth: 'teeth', tail: 'none', col: '#9c6b44',
  back: c => {}, front: (c, S, o) => {} };   // extra parts behind / in front of the head: antlers, frill, trunk
animal(c, beaver, 'sit');
```
Fields: `head [rx, ry]`, `pow` (2 round, 3.3 boxy), `ear` (round, small, big, point, long, flop, side, elephant, fluffy, none), `earAt [x, y, scale]`, `muzzle` (oval, cheeks, snout, wide, trunk, block), `nose` (tri, heart, oval, big, nostrils, none), `noseY`, `mouthY`, `eyeX`, `eyeY`, `eyeR`, `mark` (stripes, eyepatch, foxface, panda, mask, redpanda, monkey, cow, cheekpatch, spots), `tail` (long, thin, thick, puff, up, curl, tuft, bushy, ringed, none), `foot` (paw, hoof, nail), `horns` (short, knob), `wool`, `ruff`, `mane`, `tuft`, `whiskers`, `chunky` (body width), `col`, `col2`.

## Anything else (whale, dinosaur, snail, truck, cake, princess)
1. Write **one** function with options, `function snail(c, {eye, shell, hat} = {})`, and reuse it on every page. This keeps the character the same through the book.
2. Name the two or three things that make the subject recognisable (a whale: belly grooves, tail fluke, spout) and draw those clearly before any detail.
3. Main outline with `smooth` and 10 to 25 points, clockwise. Put the face on with `c.at({x, y}, () => { eyes(c, ...); mouth(c, ...); })`.
4. Write a second view (front) for variety.
5. Build that page alone with `--only` and look. Adjust points, not the engine.

## Tips
- A corner that looks broken usually has points too close together. Remove one.
- `c.line` cannot be colored in. If a part should be a color, make it a `shape`.
- Very thin gaps between shapes fill with ink when printed: overlap clearly or separate clearly (8 units or more).
- Scenes: keep 2 to 4 props, all outside the animal's outline, and use a finer line (`lw: 2.6` to `3`).
