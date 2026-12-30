# Coloring book skill

[![Support me on Ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/zinoone)

Turn one word into a printable kids' coloring book: cover, 10 drawings and a fun fact page, as a PDF.

```
node engine/make.mjs "red panda"
```

![A finished book](docs/preview.png)

Everything is drawn by code. There is no image generator, nothing to install besides Node, and it works offline. An AI model is optional: it can choose the title and the pages, and the engine checks its answer, so small free models work too.

## What you need

- [Node.js](https://nodejs.org) 18 or newer
- Chrome or Edge (used in the background to make the PDF)

## Make a book

```
node engine/make.mjs "panda" --author "Your pen name"
node engine/make.mjs "cat" --theme pirate
node engine/make.mjs --list
```

The book is saved in `books/`. Always look at `preview.png` before you print or sell a book.

37 animals are ready: cat, tiger, lion, dog, fox, bear, panda, koala, bunny, mouse, elephant, cow, pig, sheep, raccoon, red panda, monkey, giraffe, hippo, capybara, hamster, otter, wolf, polar bear, leopard, beaver, reindeer, llama, skunk, meerkat, guinea pig, badger, porcupine, unicorn, T-Rex, stegosaurus and brachiosaurus. Other subjects need a new drawing: see [references/drawing.md](references/drawing.md).

20 themes are ready, each with its own painted cover: birthday, christmas, halloween, easter, valentine, winter, beach, space, pirate, royal, farm, garden, bakery, school, sports, camping, music, bedtime, rainy and circus. Every page of a theme book belongs to the theme.

![A theme book: pirate cats](docs/theme.png)

To put your pen name on every book, create `config.json` with `{ "author": "Your pen name" }`.

## No doubled pages

A double is the same composition again, also with the face of another animal, another hat, or mirrored. The engine never repeats a page:

- **It plans different scenes.** There are more than 100 big scenes (train, treehouse, submarine, whale ride...) and a mixer that builds thousands more from parts: what the animal sits on, its pose, what stands next to it, who is with it. It uses the parts and poses that earlier books used least, and the same animal never gets the same poses twice. A scene that an earlier book has is not used again.
- **It looks at the finished pages.** Every page is compared with the other pages of the book and with all pages of the earlier books. If two are too alike the build fails with `FIX  page 3 ... is a double of page 7`, and `make.mjs` draws other scenes by itself.
- **It keeps no old drawings.** A new build removes the drawings of the build before, so they cannot end up in shop pictures. `SKILL.md` also lists what to renew when a book is drawn again.
- **It remembers.** `coloring-library.json`, next to the book folders, holds the scenes and a small fingerprint of every page. Keep all books of one shop in one folder, and keep this file. `--library path` uses another one.

![Every page is another scene](docs/scenes.png)

## Let a model choose the title and pages

**Ollama (local, free)**

```
node engine/make.mjs "red panda" --model llama3.2
```

**Any OpenAI-style server** (FreeLLMAPI, LM Studio, OpenRouter, Groq and others). Put the key in the environment variable `LLM_API_KEY`, never in the command:

```
node engine/make.mjs "red panda" --model auto --url http://localhost:31415/v1
```

**Any chat website.** This prints a prompt. Paste it in the chat, save the answer as `plan.json`, then build it:

```
node engine/make.mjs "red panda" --prompt
node engine/make.mjs plan.json
```

If the model gives a bad answer, only the bad parts are replaced. If it gives no answer, the built-in plan is used. Fun facts always come from the built-in list, because small models often invent them.

## Use it as a skill

Put this folder in your agent's skills folder. For Claude Code:

```
git clone https://github.com/azedinhk/coloring-book-skill ~/.claude/skills/coloring-book
```

Then ask: "make me a panda coloring book". For an agent without skills, tell it to read `SKILL.md`.

## Tested models

Each model planned 3 books and had to choose the right command after reading `SKILL.md`. Local models ran on a laptop processor without a graphics card.

| Model | Plans usable without a retry | Right command | Time for a plan |
|---|---|---|---|
| llama3.2 3B (Ollama) | 3 of 3 | 1 of 2 | 10 to 17 s |
| qwen2.5-coder 7B (Ollama) | 3 of 3 | 2 of 2 * | 23 to 38 s |
| codellama 7B (Ollama) | 3 of 3 | 2 of 2 | 28 to 72 s |
| ornith (Ollama) | 2 of 3 | 2 of 2 | 78 to 138 s |
| Qwen3.5 9B distilled (Ollama) | 1 of 3 | 2 of 2 | 80 to 267 s |
| nemotron-3.5-lightning (FreeLLMAPI) | 2 of 3 | 2 of 2 | 29 to 56 s |

Plans that were not perfect only needed one word replaced, which happens by itself. (*) It copied the `<skill>` placeholder instead of the real folder; the instructions are clearer now.

## Files

| Path | What it is |
|---|---|
| `SKILL.md` | Instructions for the AI |
| `engine/make.mjs` | One word or a plan to a book |
| `engine/book.mjs` | Lays out, checks and prints a book file |
| `engine/cute.mjs`, `draw.mjs`, `cover.mjs` | The drawing kit |
| `engine/stages.mjs`, `mix.mjs` | The big scenes, and the mixer that makes thousands more |
| `engine/doubles.mjs` | Picks new scenes and finds doubled pages |
| `engine/auto.mjs` | The simple scenes, and the automatic book |
| `engine/themes.mjs`, `scenes.mjs` | The themes and their covers |
| `engine/animals.mjs` | Names and fun facts |
| `examples/` | Books with hand-written drawings |
| `test/` | `node test/test.mjs`, `node test/rebuild.mjs` (a rebuilt book keeps no old drawings), and `node test/models.mjs <model>` to try your own model |

## Support

This skill is free. If it helped you, you can [buy me a coffee on Ko-fi](https://ko-fi.com/zinoone). Thank you!

## License

Code: MIT. Fonts: Chewy (Apache 2.0) and Open Sans (SIL Open Font License), with their licenses in `assets/fonts`. Books you make are yours to sell. Do not use it to copy characters that belong to someone else.
