#!/usr/bin/env node
// node book.mjs <book.mjs> [--out folder] [--only 3] [--no-pdf]
// Turns a book file into: <slug>.pdf, preview.png (all pages), cover.png, page pictures and report.json
import fs from 'fs'; import os from 'os'; import path from 'path'; import { spawnSync } from 'child_process'; import { pathToFileURL, fileURLToPath } from 'url';
import { Pen } from './draw.mjs'; import { coverArt, coverText } from './cover.mjs'; import { compare, readLibrary, libraryFile, remember, PRINTER } from './doubles.mjs';
const here = path.dirname(fileURLToPath(import.meta.url)), argv = process.argv.slice(2), opt = n => { const i = argv.indexOf('--' + n); return i < 0 ? null : argv[i + 1]; };
const file = argv[0]; if (!file) { console.log('Use: node book.mjs <book file> [--out folder] [--only page] [--no-pdf]'); process.exit(1); }
const book = (await import(pathToFileURL(path.resolve(file)).href + '?' + Date.now())).default;
const cfg = path.join(here, '../config.json'), author = book.author ?? (fs.existsSync(cfg) ? JSON.parse(fs.readFileSync(cfg, 'utf8')).author : ''); // config.json: { "author": "Your pen name" }
const W = 384, H = 600, esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'), slug = book.slug ?? book.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const out = path.resolve(opt('out') ?? path.join(path.dirname(file), slug)), tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'coloring-')); fs.mkdirSync(out, { recursive: true });

const chrome = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge', '/usr/bin/microsoft-edge', '/snap/bin/chromium', '/usr/bin/google-chrome-stable', '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'].find(p => p && fs.existsSync(p));
if (!chrome) { console.error('Chrome or Edge is needed. Install one, or set CHROME_PATH.'); process.exit(1); }
function browser(html, name, args) { const f = path.join(tmp, name + '.html'); fs.writeFileSync(f, html); const r = spawnSync(chrome, ['--headless=new', '--disable-extensions', '--disable-component-update', '--disable-background-networking', '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--allow-file-access-from-files', '--user-data-dir=' + path.join(tmp, 'profile'), '--virtual-time-budget=20000', ...args, pathToFileURL(f).href], { encoding: 'utf8', maxBuffer: 1 << 28, timeout: 120000 }); if (r.error) throw r.error; return r.stdout; }
const shot = (html, name, png, w, h, s) => { browser(html, name, [`--screenshot=${png}`, `--window-size=${w},${h}`, `--force-device-scale-factor=${s}`]); if (!fs.existsSync(png)) throw Error('No picture was made for ' + name); };
const font = n => `url(data:font/ttf;base64,${fs.readFileSync(path.join(here, '../assets/fonts', n)).toString('base64')})`;

// ---- one drawing, laid out in the house way: small guide on top, big one to color below ----
const tops = [], M = 12; // white margin so home printers do not cut the drawing
function layout(pg, i) {
  const draw = (lw, id) => { const p = new Pen({ lw, id }); pg.draw(p); if (p.box[0] > p.box[2]) throw Error(`Page ${i + 1} (${pg.name}) draws nothing.`); return p; };
  const at = (p, k, x, y) => `<g transform="translate(${(x - p.box[0] * k).toFixed(2)} ${(y - p.box[1] * k).toFixed(2)}) scale(${k.toFixed(4)})">${p.svg()}</g>`;
  const fit = (w, h, lw, id) => { let p = draw(3, id + 'a'), k; for (let n = 0; n < 3; n++) { k = Math.min(w / (p.box[2] - p.box[0]), h / (p.box[3] - p.box[1])); p = draw(lw / k, id + 'b' + n); } k = Math.min(w / (p.box[2] - p.box[0]), h / (p.box[3] - p.box[1])); return { p, k, w: (p.box[2] - p.box[0]) * k, h: (p.box[3] - p.box[1]) * k }; };
  const lw = pg.lw ?? book.lw ?? 3.2;
  if (pg.guide === false) { const b = fit(W - 2 * M, H - 2 * M, lw, `g${i}`); return at(b.p, b.k, (W - b.w) / 2, (H - b.h) / 2); }
  const g = fit(152, 142, lw * .42, `s${i}`), top = M + g.h + 12, b = fit(W - 2 * M, H - M - top, lw, `b${i}`), free = H - M - top - b.h;
  tops[i] = top; return at(g.p, g.k, (W - g.w) / 2, M) + at(b.p, b.k, (W - b.w) / 2, top + Math.min(free * .3, 40));
}
const only = opt('only') ? +opt('only') - 1 : null, pages = book.pages.map((p, i) => only === null || only === i ? { ...p, i, svg: layout(p, i) } : null).filter(Boolean);
const svg = p => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#fff"/>${p.svg}</svg>`;

// ---- cover and fun fact ----
const css = `@font-face{font-family:Chewy;src:${font('Chewy-Regular.ttf')}}@font-face{font-family:OSB;font-weight:700;src:${font('OpenSans.ttf')}}
@page{size:5.3333in 8.3333in;margin:0}*{box-sizing:border-box}body{margin:0}.pg{width:5.3333in;height:8.3333in;position:relative;overflow:hidden;break-after:page;background:#fff}.pg:last-child{break-after:auto}
.pg>svg,.pg>img{position:absolute;inset:0;width:100%;height:100%;display:block}.ct{position:absolute;left:.4in;right:.4in;top:.72in;text-align:center;font-family:Chewy;line-height:1.04;color:#000}
.ct small{display:block;font-size:18.6pt}.ct b{display:block;font-weight:400;font-size:32pt;color:#df2222;margin:2pt 0 20pt;text-wrap:balance}.ct i{font-style:normal;font-size:17pt}
.ff{position:absolute;inset:.35in;display:flex;flex-direction:column;justify-content:center;text-align:center;font:700 28.5pt/1.36 OSB,'Segoe UI Emoji','Apple Color Emoji','Noto Color Emoji',sans-serif;color:#fff;-webkit-text-stroke:1.05pt #111}.ff p{margin:0;text-wrap:balance}.ff .e{-webkit-text-stroke:0;color:#000}`;
const emo = s => esc(s).replace(/(\p{Extended_Pictographic}[\u{FE0F}\u{200D}\p{Extended_Pictographic}\u{1F3FB}-\u{1F3FF}]*)/gu, '<span class="e">$1</span>');
let coverPng = path.join(tmp, 'cover-art.png');
if (only === null) shot(`<body style="margin:0">${coverArt(book.cover ?? {})}`, 'art', coverPng, W, H, 3);
const ink = coverText(book.cover), cover = () => `<div class="pg"><img src="data:image/png;base64,${fs.readFileSync(coverPng).toString('base64')}"><div class="ct"${ink.small === '#000' ? '' : ` style="color:${ink.small}"`}><small>${esc(book.series ?? 'Kids Coloring Book')}</small><b id="title"${ink.small === '#000' ? '' : ` style="color:${ink.title}"`}>${esc(book.title)}</b>${author ? `<i>by ${esc(author)}</i>` : ''}</div></div>`;
const f = book.fact ?? {}, fact = `<div class="pg"><div class="ff" id="fact"><p>${emo((f.emoji ?? '💡') + ' Fun Fact')}</p><p>Did You Know?</p><p>${emo(f.text ?? '')}</p></div></div>`;
const all = only === null ? [cover(), ...pages.map(p => `<div class="pg">${svg(p)}</div>`), fact] : pages.map(p => `<div class="pg">${svg(p)}</div>`);
const doc = b => `<!doctype html><html lang="en"><meta charset="utf-8"><title>${esc(book.title)}</title><style>${css}</style><body>${b}`;

// ---- checks, measured on the big drawing exactly as it prints ----
const probe = `<script>${PRINTER};(async()=>{const TOPS=${JSON.stringify(pages.map(p => tops[p.i] ?? 0))},S=${JSON.stringify(pages.map(svg)).replace(/</g, '\\u003c')},R=[];for(const s of S){const im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);await im.decode();const w=768,h=1200,c=new OffscreenCanvas(w,h),x=c.getContext('2d');x.drawImage(im,0,0,w,h);const d=x.getImageData(0,0,w,h).data,k=new Uint8Array(w*h);let ink=0,edge=0,grey=0;for(let i=0;i<w*h;i++){const v=d[i*4];if(v<128){k[i]=1;ink++;const X=i%w,Y=i/w|0;if(X<14||X>w-15||Y<14||Y>h-15)edge++}}
let solid=0;const I=new Int32Array((w+1)*(h+1));for(let Y=0;Y<h;Y++){let r=0;for(let X=0;X<w;X++){r+=k[Y*w+X];I[(Y+1)*(w+1)+X+1]=I[Y*(w+1)+X+1]+r}}const q=22;for(let Y=0;Y+q<h;Y+=6)for(let X=0;X+q<w;X+=6)if(I[(Y+q)*(w+1)+X+q]-I[Y*(w+1)+X+q]-I[(Y+q)*(w+1)+X]+I[Y*(w+1)+X]===q*q)solid+=36;
const seen=new Uint8Array(w*h),st=new Int32Array(w*h),a=[];let first=0;for(let i=0;i<w*h;i++){if(k[i]||seen[i])continue;let n=0,t=0,top=1e9;st[t++]=i;seen[i]=1;while(t){const p=st[--t];n++;const X=p%w,Y=p/w|0;if(Y<top)top=Y;if(X&&!k[p-1]&&!seen[p-1]){seen[p-1]=1;st[t++]=p-1}if(X<w-1&&!k[p+1]&&!seen[p+1]){seen[p+1]=1;st[t++]=p+1}if(Y&&!k[p-w]&&!seen[p-w]){seen[p-w]=1;st[t++]=p-w}if(Y<h-1&&!k[p+w]&&!seen[p+w]){seen[p+w]=1;st[t++]=p+w}}a.push([n,top])}
const big=a.slice(1).filter(z=>z[1]>300);const g=finger(c,k,w,h,TOPS[R.length]*2|0);R.push({ink:ink/(w*h),edge,solid:solid/(w*h),areas:big.filter(z=>z[0]>260).length,tiny:big.filter(z=>z[0]<=140&&z[0]>12).length,print:g})}
const T=document.getElementById('title'),F=document.getElementById('fact');const o={pages:R};if(T){o.titleLines=Math.round(T.getBoundingClientRect().height/parseFloat(getComputedStyle(T).lineHeight));o.titleWide=T.scrollWidth>T.clientWidth}if(F){o.factOver=F.scrollHeight>F.clientHeight+1}const e=document.createElement('pre');e.id='REPORT';e.textContent=JSON.stringify(o);document.body.append(e)})()</script>`;
const dom = browser(doc(all.join('')) + probe, 'check', ['--dump-dom']), hit = dom.match(/<pre id="REPORT">(.*?)<\/pre>/s); if (!hit) throw Error('The checker did not answer. Run again.');
const rep = JSON.parse(hit[1].replace(/&amp;/g, '&')), bad = [], look = [];
rep.pages.forEach((r, n) => { const p = pages[n], t = `page ${p.i + 1} "${p.name}"`; if (r.ink < .012) bad.push(`${t}: almost empty`); if (r.edge) bad.push(`${t}: drawing touches the paper edge`); if (r.solid > .012) bad.push(`${t}: large solid black area, nothing to color there`); if (r.areas < 5) bad.push(`${t}: only ${r.areas} areas to color`); if (r.areas > 75) look.push(`${t}: ${r.areas} areas, busy for ages 3-6`); if (r.tiny > 10) look.push(`${t}: ${r.tiny} tiny gaps, shapes may overlap badly`);
});
// ---- no doubled pages: inside the book, and against every earlier book ----
const libFile = libraryFile(out, opt('library')), me = path.basename(out), library = libFile ? readLibrary(libFile) : {}, prints = rep.pages.map(r => Buffer.from(r.print).toString('base64'));
const doubles = only === null ? compare(prints, me, library) : [];
doubles.forEach(d => bad.push(`page ${d.page} "${pages[d.page - 1].name}" is a double of page ${d.with}${d.book ? ` in the book "${d.book}"` : ''} (likeness ${d.score.toFixed(2)}). Draw another scene`));
if (only === null) {
  const text = [book.title, f.text, f.emoji].join(' '); if (/ending page|last page|final page|lorem|todo|xxx|\[.*\]/i.test(text)) bad.push('leftover note in the title or fun fact'); if (!f.text) bad.push('no fun fact text'); if (rep.titleLines > 4 || rep.titleWide) bad.push('title is too long for the cover'); if (rep.factOver) bad.push('fun fact is too long for its page');
  if (book.animal && !book.title.toLowerCase().includes(book.animal.toLowerCase().slice(0, 4))) look.push(`the title does not name the animal (${book.animal})`); if (pages.length < 8) look.push(`${pages.length} drawings; the house books have 9 to 11`); const n = book.title.match(/(\d+)[- ]page/i); if (n && +n[1] !== pages.length) bad.push(`title promises ${n[1]} pages, the book has ${pages.length}`);
}

// ---- files ----
if (only === null && !argv.includes('--no-pdf')) { const pdf = path.join(out, slug + '.pdf'); browser(doc(all.join('')), 'book', ['--no-pdf-header-footer', `--print-to-pdf=${pdf}`]); const n = (fs.readFileSync(pdf, 'latin1').match(/\/Type\s*\/Page\b/g) ?? []).length; if (n !== all.length) bad.push(`the PDF has ${n} pages instead of ${all.length}`); }
const cols = Math.min(all.length, 5), rows = Math.ceil(all.length / cols), z = all.length > 1 ? .62 : 1.3, cw = 512 * z + 10, ch = 800 * z + 10;
shot(doc(`<style>body{background:#8a8a8a;display:flex;flex-wrap:wrap;gap:10px;padding:5px 0 0 5px;width:${cols * cw + 5}px}.pg{zoom:${z};break-after:auto}</style>` + all.join('')), 'preview', path.join(out, only === null ? 'preview.png' : `page-${only + 1}.png`), Math.ceil(cols * cw + 5), Math.ceil(rows * ch + 5), 1);
const drawing = p => `${String(p.i + 1).padStart(2, '0')}-${p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.svg`;
if (only === null) { shot(doc(cover()), 'cover', path.join(out, 'cover.png'), 512, 800, 2); const sv = path.join(out, 'svg'); fs.mkdirSync(sv, { recursive: true });
  fs.readdirSync(sv).filter(f => /^\d\d-.*\.svg$/.test(f)).forEach(f => fs.rmSync(path.join(sv, f))); // drawings of an earlier build are not in this book: left here they end up in shop pictures
  pages.forEach(p => fs.writeFileSync(path.join(sv, drawing(p)), svg(p))); }
if (only === null) fs.writeFileSync(path.join(out, 'report.json'), JSON.stringify({ title: book.title, problems: bad, look, pages: rep.pages.map(({ print, ...r }, n) => ({ page: pages[n].i + 1, name: pages[n].name, file: 'svg/' + drawing(pages[n]), ...r })) }, null, 1)); fs.rmSync(tmp, { recursive: true, force: true, maxRetries: 3 });
console.log(`${book.title}: ${all.length} pages -> ${out}`); bad.forEach(b => console.log('FIX  ' + b)); look.forEach(b => console.log('LOOK ' + b)); if (only === null && !bad.length) remember(libFile, me, { title: book.title, species: book.plan?.species, theme: book.plan?.theme, scenes: book.plan?.scenes, pages: prints });
if (!bad.length) console.log('PASS all automatic checks. Now look at the preview picture yourself.'); process.exitCode = bad.length ? 2 : 0;
