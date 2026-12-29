#!/usr/bin/env node
// A whole coloring book from one word. The model (any model, or none) only fills in a small plan; this file checks it and the engine draws.
import fs from 'fs'; import path from 'path'; import { spawnSync } from 'child_process'; import { pathToFileURL, fileURLToPath } from 'url';
import { ANIMALS, findAnimal } from './animals.mjs'; import { SCENES, FOOD, choices } from './auto.mjs'; import { THEMES, themeBook } from './themes.mjs'; import { STAGE_NAMES } from './stages.mjs'; import { pickScenes, readLibrary, libraryFile } from './doubles.mjs';
const here = path.dirname(fileURLToPath(import.meta.url));
const HELP = `Make a coloring book (PDF, cover picture, preview).

  node make.mjs "red panda"                          no AI needed
  node make.mjs "red panda" --model llama3.2         a model chooses title and pages (Ollama)
  node make.mjs "red panda" --model auto --url http://localhost:3001/v1    any OpenAI-style server
  node make.mjs "red panda" --theme pirate           a theme book: every page belongs to the theme
  node make.mjs plan.json                            from a plan file
  node make.mjs "red panda" --prompt                 prints a prompt for any chat; save its answer as plan.json
  node make.mjs --list                               animals, themes, foods and scenes

Every new book gets scenes that your earlier books in the same folder do not have (coloring-library.json remembers them).

Options: --out folder   --theme name   --author "Pen name"   --plan-only   --url address
The key for a server goes in the environment variable LLM_API_KEY, never on the command line.`;
/** What each scene shows, in words a small model understands. */
export const SCENE_TEXT = { hello: 'waving hello', welcome: 'both arms up, with stars', walk: 'walking in grass with a butterfly', meadow: 'standing with flowers and a cloud', snow: 'walking in the snow', nap: 'sleeping', night: 'sleeping under the moon', snack: 'eating', picnic: 'eating outside', family: 'parent with baby', hug: 'two friends together', pot: 'peeking out of a flower pot', log: 'peeking over a log', bath: 'bubble bath', egg: 'hatching from an egg', flowers: 'wearing a flower crown', winter: 'wool hat, scarf and snow', party: 'party hat and balloon', king: 'wearing a crown', scarf: 'wearing a scarf, with hearts', balloons: 'holding two balloons', ball: 'playing with a ball', reading: 'reading a book', swim: 'swimming', tree: 'sitting under a tree', butterfly: 'looking at a butterfly', gift: 'getting a gift' };
const MOST = { hello: 1, walk: 1, nap: 1, eat: 1, family: 1, hide: 2, dress: 2, play: 4 }; // most pages of one kind in a book
const COLD = ['polarbear', 'reindeer', 'wolf', 'fox', 'bear', 'redpanda', 'beaver'];
export const scenesFor = k => { const c = choices(k); return COLD.includes(k) ? [...c.ok, 'snow'] : c.ok; };
export const cap = s => s.replace(/\b[a-z]/g, m => m.toUpperCase()), plural = n => ({ mouse: 'mice', wolf: 'wolves', bunny: 'bunnies', monkey: 'monkeys', fox: 'foxes', sheep: 'sheep', reindeer: 'reindeer', 'T-Rex': 'T-Rexes', stegosaurus: 'stegosaurus', brachiosaurus: 'brachiosaurus' })[n] ?? n + 's';

// one scene of each kind first, because small models like the start of a list
const mixed = k => { const ok = scenesFor(k), seen = {}; return ok.map((s, i) => [seen[SCENES[s][0]] = (seen[SCENES[s][0]] ?? 0) + 1, i, s]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(x => x[2]); };
const CUTE = { b: 'Bouncy', c: 'Cuddly', d: 'Dreamy', e: 'Enchanting', f: 'Friendly', g: 'Giggly', h: 'Happy', k: 'Kind', l: 'Lovely', m: 'Merry', o: 'Oh-So-Cute', p: 'Playful', r: 'Rosy', s: 'Sweet', t: 'Tiny', u: 'Ultra Cute', w: 'Wonderful' };
export function prompt(k) {
  const n = ANIMALS[k][0];
  return `You plan a coloring book for children aged 3 to 8. The animal is: ${n}.
Answer with one JSON object and nothing else, with exactly these keys:
{"name": "...", "mood": "...", "food": "...", "scenes": ["...", ...]}

name: one or two cute words that start with "${n[0].toUpperCase()}", then "${cap(plural(n))}" as the last word. Examples for other animals: "Sleepy Sloths", "Curious Little Crabs".
mood: one happy word that is not already in the name, for example Cozy, Splashy or Cheerful.
food: one word from this list: ${Object.keys(FOOD).join(', ')}
scenes: 10 different words from this list, as different from each other as possible:
${mixed(k).map(s => `- ${s} (${SCENE_TEXT[s]})`).join('\n')}`;
}

/** Plan of a theme book. animalFact: use the fact about the animal instead of the one about the theme. */
export function themePlan(k, theme, animalFact = false) { const [n, , emoji, text] = ANIMALS[k], T = themeBook(theme, choices(k).S); return { species: k, animal: n, theme, title: T.title(cap(plural(n)), n), fact: animalFact ? { emoji, text } : T.fact }; }

/** First JSON object in any answer: ignores thinking, code fences, text around it, and a comma too many. */
export function readJson(text) {
  const t = String(text).replace(/<think>[\s\S]*?(<\/think>|$)/g, ''); let best = null;
  for (let i = t.indexOf('{'); i >= 0; i = t.indexOf('{', i + 1)) {
    let depth = 0, str = false;
    for (let j = i; j < t.length; j++) {
      const ch = t[j]; if (str) { if (ch === '\\') j++; else if (ch === '"') str = false; continue; }
      if (ch === '"') str = true; else if (ch === '{') depth++; else if (ch === '}' && !--depth) {
        try { const o = JSON.parse(t.slice(i, j + 1).replace(/,\s*([}\]])/g, '$1')); if (o && typeof o === 'object' && (!best || Object.keys(o).length > Object.keys(best).length)) best = o; } catch {}
        break;
      }
    }
  }
  return best;
}

/** "Playful Pandas" and "Panda Pals" read well; "Pandas Playful Pals" and "Playful Playful Pandas" do not. */
const nameOk = (s, n) => { const w = s.toLowerCase().split(' '), p = plural(n).toLowerCase(), l = n.toLowerCase(); return new Set(w).size === w.length && (w.join(' ').endsWith(' ' + p) || (w.length === l.split(' ').length + 1 && w.join(' ').startsWith(l + ' '))); };
const BRANDS = /disney|pixar|pok[eé]mon|pikachu|sanrio|kitty white|hello kitty|marvel|bluey|peppa|paw patrol|minion|simba|nemo|elsa|mickey|minnie|winnie|pooh|barbie|lego/i;
/** Keeps what is good in a plan and replaces what is not. Returns { plan, fixed: [what was replaced] }. */
export function clean(k, raw) {
  const [n, , emoji, fact] = ANIMALS[k], c = choices(k), ok = scenesFor(k), fixed = [], r = raw && typeof raw === 'object' ? raw : {};
  const words = s => String(typeof s === 'string' ? s : '').replace(/["“”*_#<>{}[\]\\]/g, '').replace(/\s+/g, ' ').trim();
  const stem = n.toLowerCase().replace(/[^a-z]/g, '').slice(0, 4), has = s => { const f = s.toLowerCase().replace(/[^a-z]/g, ''); return f.includes(stem) || f.includes(plural(n).toLowerCase().replace(/[^a-z]/g, '')); };
  // title: a full one from a person or a strong model, or name + mood from a small one
  const good = s => s && has(s) && !BRANDS.test(s) && /^[\p{L}\p{N} ',:&!?.\-–]+$/u.test(s);
  let name = words(r.name).split(':')[0].trim(), mood = words(r.mood).split(/[ ,/]/)[0].replace(/[^A-Za-z-]/g, ''), title = words(r.title);
  if (!(good(title) && title.length <= 70)) {
    if (r.title) fixed.push('title');
    if (!(good(name) && name.length <= 30 && name.split(' ').length >= 2 && name.split(' ').length <= 5 && !/coloring|book/i.test(name) && nameOk(name, n))) { fixed.push('name'); name = `${CUTE[n[0].toLowerCase()] ?? 'Happy'} ${cap(plural(n))}`; }
    if (!(mood.length >= 3 && mood.length <= 12) || name.toLowerCase().split(' ').includes(mood.toLowerCase())) { fixed.push('mood'); mood = /happy/i.test(name) ? 'Cozy' : 'Happy'; }
    title = `${cap(name)}: ${/^[aeiou]/i.test(mood) ? 'An' : 'A'} ${cap(mood.toLowerCase())} Coloring Book for Kids`;
  }
  const one = v => (Array.isArray(v) ? v[0] : v), food = String(one(r.food) ?? '').toLowerCase().trim();
  const f = Object.keys(FOOD).find(x => x === food || x + 's' === food); if (!f) fixed.push('food');
  // scenes: known words that suit the animal, no repeats; then filled up to 10 so that every kind of page is there
  const asked = (Array.isArray(r.scenes) ? r.scenes : String(r.scenes ?? '').split(/[,\n]/)).map(s => String(s?.name ?? s?.scene ?? s ?? '').toLowerCase().replace(/\(.*/, '').replace(/[^a-z]/g, '')).map(s => STAGE_NAMES.find(x => x.toLowerCase() === s) ?? s);
  let scenes = [...new Set(asked.filter(s => ok.includes(s) || STAGE_NAMES.includes(s)))].slice(0, 11); if (scenes.length < 8) fixed.push(`scenes (${scenes.length} usable)`);
  const mine = [...scenes], group = s => SCENES[s]?.[0] ?? 'stage', count = g => scenes.filter(s => group(s) === g).length;
  for (const g in MOST) while (count(g) > MOST[g]) scenes.splice(scenes.findLastIndex(s => group(s) === g), 1); // small models take the first words of the list, which gives two sleeping pages
  for (const s of [...c.pick, ...ok]) { if (scenes.length >= 10) break; if (!scenes.includes(s) && count(group(s)) < MOST[group(s)]) scenes.splice(scenes.length > 4 ? 3 + scenes.length % 3 : scenes.length, 0, s); }
  const own = r.fact && words(r.fact.text ?? r.fact); // only a plan file made by a person or a strong model has a fact
  return { plan: { species: k, animal: n, title, food: f ?? choicesFood(k), scenes, fact: own && own.length <= 160 ? { emoji: words(r.fact.emoji) || emoji, text: own } : { emoji, text: fact }, ...(words(r.author) ? { author: words(r.author) } : {}) }, fixed, asked: mine };
}
const choicesFood = k => ({ bunny: 'carrot', reindeer: 'carrot', llama: 'carrot', guineapig: 'carrot', cat: 'fish', otter: 'fish', polarbear: 'fish', capybara: 'watermelon', hippo: 'watermelon', meerkat: 'watermelon', badger: 'acorn', unicorn: 'cupcake', panda: 'leaf', koala: 'leaf', giraffe: 'leaf', beaver: 'leaf', stegosaurus: 'leaf', brachiosaurus: 'leaf', skunk: 'berry', bear: 'berry', redpanda: 'berry' })[k] ?? 'cupcake';

const sleep = ms => new Promise(r => setTimeout(r, ms));
/** schema: a JSON schema when the answer must be JSON; leave out for plain text. */
export async function ask({ model, url, key, messages, schema, timeout = 600000, wait = 70000 }) {
  const base = url.replace(/\/$/, ''), post = async (u, body) => { const res = await fetch(u, { method: 'POST', signal: AbortSignal.timeout(timeout), headers: { 'content-type': 'application/json', ...(key ? { authorization: 'Bearer ' + key } : {}) }, body: JSON.stringify({ model, messages, stream: false, ...body }) }); return { status: res.status, text: await res.text() }; };
  let r;
  if (/:11434\/v1$/.test(base)) r = await post(base.replace(/v1$/, 'api/chat'), { ...(schema ? { format: schema } : {}), options: { num_ctx: 6144, num_predict: 3000, temperature: .7 } }); // Ollama's own API: a small context needs far less memory
  else {
    const send = json => post(base + '/chat/completions', { temperature: .7, ...(json ? { response_format: { type: 'json_object' } } : {}) });
    r = await send(!!schema); if (schema && [400, 422, 502].includes(r.status)) r = await send(false); // some servers do not know response_format
    if (r.status === 429 && wait) { await sleep(wait); r = await send(!!schema); } // free servers have limits per minute
  }
  if (r.status !== 200) throw Error(`${r.status} ${r.text.slice(0, 200)}`);
  const d = JSON.parse(r.text), m = d.message ?? d.choices?.[0]?.message ?? {}; return m.content || m.reasoning_content || m.reasoning || m.thinking || '';
}
export const schemaFor = k => ({ type: 'object', properties: { name: { type: 'string' }, mood: { type: 'string' }, food: { type: 'string', enum: Object.keys(FOOD) }, scenes: { type: 'array', items: { type: 'string', enum: scenesFor(k) }, minItems: 10, maxItems: 10 } }, required: ['name', 'mood', 'food', 'scenes'] });
/** Asks up to `tries` times and returns the cleanest plan. Never fails because of the model: the last resort is the built-in plan. */
export async function planWith(k, o, tries = 2) {
  let best = null, log = []; const messages = [{ role: 'user', content: prompt(k) }];
  for (let i = 0; i < tries; i++) {
    let text; try { text = await ask({ ...o, messages, schema: schemaFor(k) }); } catch (e) { log.push(`no answer: ${e.message}`); break; }
    const raw = readJson(text), r = clean(k, raw); if (!raw) r.fixed.unshift('no JSON in the answer'); log.push(`try ${i + 1}: ${r.fixed.length ? 'replaced ' + r.fixed.join(', ') : 'all good'}`);
    if (!best || r.fixed.length < best.fixed.length) best = r; if (!r.fixed.length) break;
    messages.push({ role: 'assistant', content: text.slice(0, 2000) }, { role: 'user', content: `These parts were wrong: ${r.fixed.join(', ')}. Use only words from the lists. Send the whole JSON object again and nothing else.` });
  }
  return { ...(best ?? clean(k, null)), log, answered: !!best };
}

export const slugOf = title => title.split(':')[0].toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export function build(plan, out, library) {
  fs.mkdirSync(out, { recursive: true }); const file = path.join(out, 'book.mjs');
  const run = p => { fs.writeFileSync(path.join(out, 'plan.json'), JSON.stringify(p, null, 1)); fs.writeFileSync(file, `import { autobook } from ${JSON.stringify(pathToFileURL(path.join(here, 'auto.mjs')).href)};\nexport default autobook(${JSON.stringify(p, null, 1)});\n`); return spawnSync(process.execPath, [path.join(here, 'book.mjs'), file, '--out', out, ...(library ? ['--library', library] : [])], { encoding: 'utf8' }); };
  const lib = libraryFile(out, library), me = path.basename(out); if (!plan.scenes?.length) plan = { ...plan, scenes: pickScenes({ ...plan, slug: me }, lib ? readLibrary(lib) : {}) };
  let r = run(plan); if (r.status === 2) { console.log(r.stdout.trim() + '\nTrying again with other pages.'); const drop = new Set([...r.stdout.matchAll(/^FIX  page (\d+)/gm)].map(m => +m[1] - 1)), keep = plan.scenes.filter((_, i) => !drop.has(i)), old = plan.scenes.filter((_, i) => drop.has(i)); r = run({ ...plan, scenes: pickScenes({ ...plan, slug: me }, { ...(lib ? readLibrary(lib) : {}), '(dropped)': { species: plan.species, scenes: old } }, plan.scenes.length, keep) }); }
  return r;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const argv = process.argv.slice(2), flags = new Set(['prompt', 'plan-only', 'list', 'help']), o = {}, rest = [];
  for (let i = 0; i < argv.length; i++) { if (argv[i].startsWith('--')) { const n = argv[i].slice(2); o[n] = flags.has(n) ? true : argv[++i]; } else rest.push(argv[i]); }
  const what = rest.join(' '), stop = (m, code = 1) => { console.log(m); process.exit(code); };
  if (o.list) stop(`Animals: ${Object.values(ANIMALS).map(a => a[0]).join(', ')}\n\nThemes: ${Object.keys(THEMES).join(', ')}\n\nFoods: ${Object.keys(FOOD).join(', ')}\n\nBig scenes:\n  ${STAGE_NAMES.join(', ')}\n\nSimple scenes:\n${Object.entries(SCENE_TEXT).map(([k, v]) => `  ${k}: ${v}`).join('\n')}`, 0);
  if (!what || o.help) stop(HELP, what ? 1 : 0);
  const isFile = /\.json$/i.test(what); let raw = null;
  if (isFile) { if (!fs.existsSync(what)) stop(`No file "${what}".`); raw = readJson(fs.readFileSync(what, 'utf8')); if (!raw) stop(`"${what}" has no JSON object in it.`); }
  const k = isFile ? findAnimal(raw.species ?? raw.animal ?? raw.title ?? raw.name) : findAnimal(what);
  if (!k) stop(`The kit cannot draw "${isFile ? raw.species ?? raw.animal ?? raw.name : what}" yet.\nIt can draw: ${Object.values(ANIMALS).map(a => a[0]).join(', ')}.\nFor anything else, write a drawing: see references/drawing.md and examples/whales.mjs.`);
  if (o.prompt) stop(prompt(k) + `\n\nAlso add: "species": "${k}"`, 0);
  let r;
  if (o.theme) { if (!THEMES[o.theme]) stop(`No theme "${o.theme}". Themes: ${Object.keys(THEMES).join(', ')}`); r = { plan: themePlan(k, o.theme) }; }
  else if (o.model) { console.log(`Asking ${o.model} for a plan...`); r = await planWith(k, { model: o.model, url: o.url ?? process.env.LLM_BASE_URL ?? 'http://localhost:11434/v1', key: process.env.LLM_API_KEY }); r.log.forEach(l => console.log('  ' + l)); if (!r.answered) console.log('  Using the built-in plan instead.'); r.plan.scenes = r.asked.slice(0, 4); }
  else { r = clean(k, raw); if (raw && r.fixed.length) console.log('Replaced in the plan: ' + r.fixed.join(', ')); r.plan.scenes = raw ? r.asked : undefined; }
  if (o.author) r.plan.author = o.author;
  { const slug = slugOf(r.plan.title), out = path.resolve(o.out ?? path.join('books', slug)), lib = libraryFile(out, o.library), keep = r.plan.scenes ?? []; if (keep.length < 9) r.plan.scenes = pickScenes({ ...r.plan, slug: path.basename(out) }, lib ? readLibrary(lib) : {}, 10, keep); }
  if (o['plan-only']) stop(JSON.stringify(r.plan, null, 1), 0);
  const slug = slugOf(r.plan.title), out = path.resolve(o.out ?? path.join('books', slug)), b = build(r.plan, out, o.library);
  console.log((b.stdout + b.stderr).trim()); if (b.status === 0) console.log(`\nDone. PDF: ${path.join(out, fs.readdirSync(out).find(f => f.endsWith('.pdf')) ?? '')}\nLook at: ${path.join(out, 'preview.png')}`);
  process.exitCode = b.status ?? 1;
}
