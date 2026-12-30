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

`plan.json` (every key except `species` can be left out; wrong values are replaced, never fatal; missing scenes are filled with new ones, so leaving `scenes` out is best):

```json
{
  "species": "panda",
  "title": "Playful Pandas: A Cozy Coloring Book for Kids",
  "food": "leaf",
  "scenes": ["train", "treehouse", "nap", "whaleRide", "painter"],
  "fact": { "emoji": "🐼", "text": "Giant pandas can spend up to 14 hours a day eating bamboo!" }
}
```

## No doubled pages

A double is the same composition again, also with the face of another animal, another hat, or mirrored. Buyers notice it at once and it is the main reason they are unhappy. So the engine never repeats a page:

- **It plans different scenes.** There are more than 100 big scenes (train, treehouse, submarine, whale ride...) and a mixer that builds thousands more from parts: what the animal sits on, its pose, what stands next to it, who is with it. It uses the parts and poses that earlier books used least, and the same animal never gets the same poses twice. A scene that an earlier book has is not used again.
- **It looks at the finished pages.** Every page is compared with the other pages of the book and with all pages of the earlier books. If two are too alike the build fails with `FIX  page 3 ... is a double of page 7`, and `make.mjs` draws other scenes by itself.
- **It remembers.** `coloring-library.json`, next to the book folders, holds the scenes and a small fingerprint of every page. Keep all books of one shop in one folder, and keep this file. `--library path` uses another one.

When books are put together in one big book or a pack, the same rule holds for the whole pack: every page its own scene.

The check does not replace your eyes. Open `preview.png` and ask of every two pages: would a parent say "this is the same page"? If yes, draw one of them again, also when the check passed. For many books, put all pages on one big picture and look across the books too.

## When a book is drawn again

Old copies are how doubled pages come back after they were repaired: the book is new, but the shop, a pack or a picture still has the old one. So when a book changes, renew everything that was made from it, in this order:

1. **The book.** Build it completely again. Fixing one page with `--only` makes a picture for you to look at, but not a new PDF.
2. **Sample pictures.** Make them from the pages of the final PDF. Do not collect files from `svg/` by their position: a folder that was copied over an older one can hold drawings that are not in the book, and then buyers see pages they do not get. `report.json` names the real file of every page.
3. **The text.** A "what is inside" list must name the pages of the new book.
4. **Every copy**: each shop, each pack, each folder prepared for upload. Compare the files themselves (for example their SHA-256), not their names or dates.
5. **Check the public page** at the end: the pictures shown there against the pages of the PDF that is sold there.

If the animal is not in the list, say so and offer the nearest one. Only write your own drawing code (below) if you are good at coding and can look at pictures.

---

# Custom drawings (for strong models)

A book is one small JavaScript file: a title, a fun fact, and a list of pages, each with a `draw` function. The engine lays it out, checks it and makes the PDF.

```
node <skill>/engine/book.mjs my-book.mjs --out my-book        # whole book
node <skill>/engine/book.mjs my-book.mjs --out my-book --only 3   # one page, larger, for quick fixes
```

Output folder: `<slug>.pdf`, `cover.png`, `preview.png` (every page), `svg/` (each page of the last build), `report.json` (names and files of the pages). Exit code 2 means the checker found something to fix.

## Workflow

1. **Choose the subject.** If the user has a list of existing books, check it so the new book is not a repeat.
2. **Read `references/style.md`** once. It holds the house rules and the common mistakes to avoid.
3. **Plan 9 to 11 pages that differ from each other**: greeting, eating, sleeping, playing, parent with baby, a scene, a costume or party, a side view. The same pose with another hat or another animal's face is a double and the checker refuses it: change the place, the pose, the view and the props.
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

`engine/auto.mjs` writes a whole book from one line, with 10 different scenes. Use `make.mjs` when there are earlier books: it also checks against those.

```js
import { autobook } from '<skill>/engine/auto.mjs';
export default autobook({ species: 'otter', animal: 'otter', title: 'Oh-So-Cute Otters: A Playful Coloring Book for Kids', food: 'fish', fact: { emoji: '🦦', text: '...' } });
```

`food`: watermelon, cupcake, heart, carrot, orange, fish, leaf, acorn, pie, berry. `scenes: [...]` picks the pages by hand; `make.mjs --list` shows the names. `extra: [pages]` adds own drawings, which makes the book more special. Still look at every preview.

## Original art

Compose every drawing from the code. Do not trace or copy pictures from other books, stock sites or other people's PDFs, and do not draw branded characters (Disney, Pokémon, Sanrio and so on): the user sells these books, and copied art can get the shop closed. "In the same style" means proportions, lines and layout, which are free to use.
