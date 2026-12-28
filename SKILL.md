---
name: coloring-book
description: Makes printable kids' coloring books from code (cute animals in bold outline, small guide drawing above a big one, watercolor cover, fun fact page). Produces a print-ready PDF, a cover picture and a preview. Works with any model, also small free or local ones. Use it whenever the user wants a coloring book, coloring pages, colouring sheets, line art for kids to color, a free sample page, a themed set (animals, dinosaurs, holidays), or wants to change, extend or fix a book made this way, even if they only say "make me a panda book".
license: MIT
compatibility: Needs Node 18 or newer, and Chrome or Edge. No packages to install.
---

# Coloring book

## Quick way (use this first)

Run one command. Replace `<skill>` with the real path of the folder that holds this file. Never write `<skill>` in a command.

```
node <skill>/engine/make.mjs "panda"
```

It makes a complete book: cover, 10 drawings, fun fact page. It prints where the PDF and `preview.png` are. Tell the user those two paths and show the preview.

| The user wants | Command |
|---|---|
| a book about an animal | `node <skill>/engine/make.mjs "red panda"` |
| a holiday or theme book | add `--theme pirate` |
| their own name on the cover | add `--author "Pen name"` |
| another folder | add `--out folder` |
| their own title, pages or fun fact | write `plan.json`, then `node <skill>/engine/make.mjs plan.json` |
| to know what is possible | `node <skill>/engine/make.mjs --list` |

Animals: cat, tiger, lion, dog, fox, bear, panda, koala, bunny, mouse, elephant, cow, pig, sheep, raccoon, red panda, monkey, giraffe, hippo, capybara, hamster, otter, wolf, polar bear, leopard, beaver, reindeer, llama, skunk, meerkat, guinea pig, badger, porcupine, unicorn, T-Rex, stegosaurus, brachiosaurus.

Themes: birthday, christmas, halloween, easter, valentine, winter, beach, space, pirate, royal, farm, garden, bakery, school, sports, camping, music, bedtime, rainy, circus.

`plan.json` (every key except `species` can be left out; wrong values are replaced, never fatal):

```json
{
  "species": "panda",
  "title": "Playful Pandas: A Cozy Coloring Book for Kids",
  "food": "leaf",
  "scenes": ["hello", "walk", "bath", "snack", "reading", "nap", "party", "ball", "family", "king"],
  "fact": { "emoji": "🐼", "text": "Giant pandas can spend up to 14 hours a day eating bamboo!" }
}
```

If the animal is not in the list, say so and offer the nearest one. Only write your own drawing code (below) if you are good at coding and can look at pictures.

---

# Custom drawings (for strong models)

A book is one small JavaScript file: a title, a fun fact, and a list of pages, each with a `draw` function. The engine lays it out, checks it and makes the PDF.

```
node <skill>/engine/book.mjs my-book.mjs --out my-book        # whole book
node <skill>/engine/book.mjs my-book.mjs --out my-book --only 3   # one page, larger, for quick fixes
```

Output folder: `<slug>.pdf`, `cover.png`, `preview.png` (every page), `svg/` (each page), `report.json`. Exit code 2 means the checker found something to fix.

## Workflow

1. **Choose the subject.** If the user has a list of existing books, check it so the new book is not a repeat.
2. **Read `references/style.md`** once. It holds the house rules and the common mistakes to avoid.
3. **Plan 9 to 11 pages that differ from each other**: greeting, eating, sleeping, playing, parent with baby, a scene, a costume or party, a side view. Children (and buyers) notice when the same drawing comes back with a different hat, so change pose, view and props, not only the face.
4. **Write the book file** in the user's folder, not inside the skill. Start from the closest example:
   - `examples/capybara.mjs`: an animal from the kit, plus one own side view
   - `examples/whales.mjs`: an animal that is not in the kit, drawn from zero with one reusable function
5. **Build, then look at `preview.png` with your own eyes.** The checker measures things like empty pages; it cannot tell that a capybara looks like a bear or that a paw hides the melon. Fix page by page with `--only`, and rebuild. Expect two or three rounds.
6. **Check the fun fact is true** before it goes in a children's book. Common "facts" are often exaggerated.
7. Show the user the preview and give them the PDF. Do not upload or publish it unless they ask.

## Book file

```js
import { animal, P } from '<skill>/engine/cute.mjs';   // on Windows use a file:///C:/... address
export default {
  title: 'Playful Pandas: A Coloring Book for Kids',   // "Alliteration: A <mood> Coloring Book for Kids"
  animal: 'panda',
  // optional: series ('Kids Coloring Book'), author (also possible once for all books in config.json: { "author": "Your pen name" }), slug, lw (line width in points, 3.2)
  fact: { emoji: '🐼', text: 'Pandas spend up to 14 hours a day eating bamboo!' },
  cover: { friends: [left, middle, right] },           // drawing functions; or { hero: fn } for one big animal; leave out for lion, giraffe, elephant
  pages: [
    { name: 'Hello', lw: 3.8, draw: c => animal(c, 'panda', 'wave') },
    { name: 'Snack', draw: c => animal(c, 'panda', 'teddy', { eye: 'happy', hold: q => P.heart(q, 0, 130, 34) }) },
  ],
};
```

Draw at any size and place; the engine measures the drawing and fits it. `lw` is the final printed width, so it stays right whatever the scale.

## The kit in one look

- `animal(c, species, pose, options)`. Poses: `sit`, `teddy`, `stand`, `sleep`, `wave`, `peek`.
- Species: cat, tiger, lion, dog, fox, bear, panda, koala, bunny, mouse, elephant, cow, pig, sheep, raccoon, redpanda, monkey, giraffe, hippo, capybara, hamster, otter, wolf, polarbear, leopard, beaver, reindeer, llama, skunk, meerkat, guineapig, badger, porcupine, unicorn. Dinosaurs: trex, stegosaurus, brachiosaurus.
- `bird(c, {...})` for penguin, owl, duck, chick; `fish(c, {...})`.
- `P.*` for props and scenery: heart, star, flower, balloon, butterfly, bow, ball, orange, carrot, cupcake, book, mushroom, watermelon, hats, scarf, grass, cloud, sun, bubbles, sea, seaweed, rock, tree, log, pot, tub.

For options, new species and drawing any other subject (dinosaurs, vehicles, food, people), read `references/drawing.md`.

## Many books at once

`engine/auto.mjs` writes a whole book from one line, choosing 10 different scenes from its library (hello, walk, bath, snack, nap, family, party and more):

```js
import { autobook } from '<skill>/engine/auto.mjs';
export default autobook({ species: 'otter', animal: 'otter', title: 'Oh-So-Cute Otters: A Playful Coloring Book for Kids', food: 'fish', fact: { emoji: '🦦', text: '...' } });
```

`food`: watermelon, cupcake, heart, carrot, orange, fish, leaf, acorn, pie, berry. `scenes: [...]` picks the pages by hand when some do not suit the animal (no flowers for a polar bear); names are in `SCENES`. `extra: [pages]` adds own drawings, which makes the book more special. Still look at every preview.

## Original art

Compose every drawing from the code. Do not trace or copy pictures from other books, stock sites or other people's PDFs, and do not draw branded characters (Disney, Pokémon, Sanrio and so on): the user sells these books, and copied art can get the shop closed. "In the same style" means proportions, lines and layout, which are free to use.
