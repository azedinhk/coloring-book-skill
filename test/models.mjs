// node test/models.mjs [--url http://localhost:11434/v1] [--timeout 240] model...    tests real models; the key comes from LLM_API_KEY
// plan  = the model fills in a book plan (3 animals).  agent = the model reads SKILL.md and must answer with the right command.
import fs from 'fs'; import { ask, prompt, readJson, clean, schemaFor } from '../engine/make.mjs';
const a = process.argv.slice(2), opt = (n, d) => { const i = a.indexOf('--' + n); return i < 0 ? d : a.splice(i, 2)[1]; }, url = opt('url', 'http://localhost:11434/v1'), timeout = +opt('timeout', 240) * 1000, key = process.env.LLM_API_KEY;
const skill = fs.readFileSync(new URL('../SKILL.md', import.meta.url), 'utf8').split('\n---\n\n# Custom')[0], sys = skill + '\n\nYou work in a terminal. Answer with only the command to run, on one line. <skill> is /skills/coloring-book';
const T = [['make me a red panda coloring book please', /node\s+["']?\S*coloring-book\/engine\/make\.mjs["']?\s+["']?red ?pandas?/i], ['i need colouring pages with a t-rex, put my name Sara Blue on it', /node\s+["']?\S*coloring-book\/engine\/make\.mjs["']?\s+["']?t-?rex["']?.*--author ["']?Sara Blue/i]];
for (const [n, model] of a.entries()) {
  console.log(`\n[${n + 1} of ${a.length}] testing ${model} ...`);
  const row = [], t0 = Date.now(), run = async (messages, schema) => { const t = Date.now(); try { return [await ask({ model, url, key, messages, schema, timeout, wait: 65000 }), Math.round((Date.now() - t) / 1000)]; } catch (e) { return [null, e.name === 'TimeoutError' ? 'too slow' : e.message.replace(/\s+/g, ' ').slice(0, 110)]; } };
  for (const k of ['panda', 'trex', 'bunny']) { const [t, s] = await run([{ role: 'user', content: prompt(k) }], schemaFor(k)); if (t === null) { row.push(`plan ${k}: FAILED ${s}`); if (row.length === 1) break; continue; } const j = readJson(t), r = clean(k, j); row.push(`plan ${k}: ${!j ? 'no JSON' : r.fixed.length ? 'repaired ' + r.fixed.join(', ') : 'perfect'} ${s}s "${r.plan.title}"`); }
  if (!/FAILED/.test(row[0])) for (const [q, re] of T) { const [t, s] = await run([{ role: 'system', content: sys }, { role: 'user', content: q }]); const x = (t ?? '').replace(/<think>[\s\S]*?<\/think>/g, '').trim(); row.push(`agent: ${t === null ? 'FAILED ' + s : (re.test(x) ? 'right' : 'WRONG') + ` ${s}s ${x.replace(/\s+/g, ' ').slice(-120)}`}`); }
  console.log(`\n${model}  (${Math.round((Date.now() - t0) / 1000)}s)\n  ` + row.join('\n  '));
}
