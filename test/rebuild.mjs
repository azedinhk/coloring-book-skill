// node test/rebuild.mjs    a book that is built again keeps no old drawings, and fixing one page leaves the report alone. Needs Chrome or Edge, about 20 seconds.
import assert from 'assert'; import fs from 'fs'; import os from 'os'; import path from 'path'; import { spawnSync } from 'child_process'; import { fileURLToPath, pathToFileURL } from 'url';
const eng = path.join(path.dirname(fileURLToPath(import.meta.url)), '../engine'), dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rebuild-')), out = path.join(dir, 'book'), f = path.join(dir, 'b.mjs');
const run = (P, ...more) => { fs.writeFileSync(f, `import { animal } from ${JSON.stringify(pathToFileURL(path.join(eng, 'cute.mjs')).href)};\nexport default { title: 'Test Pandas: A Coloring Book for Kids', animal: 'panda', fact: { emoji: '🐼', text: 'A test.' }, pages: ${JSON.stringify(P)}.map(p => ({ name: p, draw: c => animal(c, 'panda', p) })) };`); const r = spawnSync(process.execPath, [path.join(eng, 'book.mjs'), f, '--out', out, ...more], { encoding: 'utf8' }); assert(r.status === 0 || r.status === 2, r.stderr); };
const files = () => fs.readdirSync(path.join(out, 'svg')).sort(), report = () => JSON.parse(fs.readFileSync(path.join(out, 'report.json'), 'utf8'));
try {
  run(['wave', 'sleep', 'teddy']); assert.deepEqual(files(), ['01-wave.svg', '02-sleep.svg', '03-teddy.svg']); fs.writeFileSync(path.join(out, 'svg', 'my-own.svg'), '<svg/>');
  run(['peek', 'sit']); assert.deepEqual(files(), ['01-peek.svg', '02-sit.svg', 'my-own.svg'], 'only the drawings of the last build, and files of the user stay'); assert.deepEqual(report().pages.map(p => p.file), ['svg/01-peek.svg', 'svg/02-sit.svg']);
  run(['peek', 'sit'], '--only', '2'); assert.equal(report().pages.length, 2, '--only does not touch the report'); assert(fs.existsSync(path.join(out, 'page-2.png'))); console.log('Rebuild test passed.');
} finally { fs.rmSync(dir, { recursive: true, force: true, maxRetries: 3 }); }
