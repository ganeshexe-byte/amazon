#!/usr/bin/env node
/* ===================================================================
   get-photos.mjs — download real product photos for every product.

   Usage (Node 18+), from the folder that holds products.js:
       node get-photos.mjs            # all products without photos yet
       node get-photos.mjs --force    # redo everything
       node get-photos.mjs --only samsung-galaxy-s26-ultra,oneplus-15

   What it does
     • Takes the lead photo of the phone's Wikipedia article (free-licensed
       images only), then adds Wikimedia Commons photos. No API key needed.
     • Keeps only files whose NAME contains the model (so an iPhone photo
       never lands on a Samsung page). Up to 3 photos per product.
     • Saves them to images/products/<id>-1.jpg …, writes photos.js,
       and writes images/products/CREDITS.md (author + licence).
     • Anything it can't match stays on the illustration — it prints a list
       so you know which ones still need a photo.

   Your own photos: save them as images/products/<product-id>-1.jpg (-2, -3 …),
   run `node get-photos.mjs --list` to see the names, then `node get-photos.mjs --scan`.

   Commons photos are Creative Commons: keep CREDITS.md in your project and
   keep the credit line on the page. Check each licence if you publish
   commercially.
   =================================================================== */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const API = process.env.COMMONS_API || 'https://commons.wikimedia.org/w/api.php';
const WIKI = process.env.WIKI_API || 'https://en.wikipedia.org/w/api.php';
const UA = 'AmazonRedesignPortfolioPhotoFetcher/1.1 (personal design-portfolio project; single user, low volume) node-fetch';
const GAP = 1600;                       // minimum ms between requests (Wikimedia rate-limits fast scripts)
let lastCall = 0;
const OUT = 'images/products';
const args = process.argv.slice(2);
const FORCE = args.includes('--force');
const ONLY = (args.find(a => a.startsWith('--only=')) || (args.includes('--only') ? '--only=' + args[args.indexOf('--only') + 1] : '')).replace('--only=', '').split(',').filter(Boolean);
const sleep = ms => new Promise(r => setTimeout(r, ms));

// ---- load the catalogue and any photos already listed --------------------
function load(file, extra = {}) {
  const ctx = { window: {}, ...extra }; ctx.window = ctx.window || {};
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(file, 'utf8'), ctx);
  return ctx.window;
}
const W = load('products.js');
const PRODUCTS = W.PRODUCTS;
let existing = {};
try { existing = load('photos.js').LOCAL_PHOTOS || {}; } catch (e) { /* first run */ }

// ---- matching helpers ------------------------------------------------------
const norm = s => String(s).toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const BAD = /\b(logo|screenshot|icon|diagram|comparison|vs|sample|chart|wallpaper|infographic|ad|advert|poster|event|launch|keynote|store|queue)\b/;
const SELF_BRANDED = ['pixel', 'iphone', 'xiaomi', 'oneplus', 'realme', 'redmi', 'razr', 'airpods', 'galaxy', 'macbook', 'thinkpad', 'ipad'];

function wanted(p) {
  const nameTokens = norm(p.name).split(' ').filter(Boolean);
  const needBrand = nameTokens.length <= 2 && !SELF_BRANDED.some(w => nameTokens.includes(w));
  return { nameTokens, brand: norm(p.brand), needBrand };
}
function accepts(title, w) {
  const words = new Set(norm(title.replace(/^File:/i, '').replace(/\.[a-z0-9]+$/i, '')).split(' '));
  if (BAD.test([...words].join(' '))) return false;
  if (!w.nameTokens.every(t => words.has(t))) return false;
  if (w.needBrand && !words.has(w.brand)) return false;
  return true;
}
const queries = p => [...new Set([`${p.brand} ${p.name}`, p.name])];

async function api(params, tries = 6, base = API) {
  const url = base + '?' + new URLSearchParams({ format: 'json', origin: '*', ...params });
  for (let t = 1; t <= tries; t++) {
    const wait = lastCall + GAP - Date.now(); if (wait > 0) await sleep(wait);
    lastCall = Date.now();
    try {
      const r = await fetch(url, { headers: { 'User-Agent': UA } });
      if (r.status === 429) {
        const ra = parseInt(r.headers.get('retry-after') || '', 10), secs = Math.min(Number.isFinite(ra) ? ra : 20 * t, 120);
        console.log(`  … rate-limited by Wikimedia, waiting ${secs}s (try ${t}/${tries})`);
        await sleep(secs * 1000); if (t === tries) throw new Error('HTTP 429'); continue;
      }
      if (r.status >= 500) throw new Error('HTTP ' + r.status);
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return await r.json();
    } catch (e) { if (t === tries) throw e; await sleep(2000 * t); }
  }
}
async function search(q) {
  const j = await api({
    action: 'query', generator: 'search', gsrsearch: `${q} filetype:bitmap`, gsrnamespace: '6', gsrlimit: '20',
    prop: 'imageinfo', iiprop: 'url|size|mime|extmetadata', iiurlwidth: '1000'
  });
  return Object.values((j.query && j.query.pages) || {}).map(pg => ({ title: pg.title, info: (pg.imageinfo || [])[0] })).filter(x => x.info);
}
// Wikipedia: the lead photo of the phone's own article (free-licensed images only).
// The article title must match the model exactly — "iPhone 17" never matches "iPhone 17 Pro".
const VARIANTS = ['max', 'ultra', 'plus', 'xl'];
async function wikiLead(p) {
  const brand = norm(p.brand), name = norm(p.name).split(' ');
  const cands = [name]; if (VARIANTS.includes(name[name.length - 1])) cands.push(name.slice(0, -1));
  const key = t => norm(t).split(' ').filter(x => x && x !== brand).sort().join(' ');
  const wantKeys = cands.map(c => c.filter(x => x !== brand).sort().join(' '));
  for (const q of [`${p.brand} ${p.name}`, p.name]) {
    const j = await api({ action: 'query', generator: 'search', gsrsearch: q, gsrnamespace: '0', gsrlimit: '6',
      prop: 'pageimages', piprop: 'thumbnail|name', pithumbsize: '1000', pilicense: 'free' }, 3, WIKI);
    
    for (const pg of Object.values((j.query && j.query.pages) || {})) {
      if (!pg.thumbnail || !pg.pageimage || !wantKeys.includes(key(pg.title))) continue;
      const base = norm(pg.pageimage);
      if (BAD.test(base)) continue;
      return { title: 'File:' + pg.pageimage, url: pg.thumbnail.source, page: 'https://en.wikipedia.org/wiki/' + encodeURIComponent(pg.title.replace(/ /g, '_')) };
    }
  }
  return null;
}
async function fileCredit(title) {
  try {
    const j = await api({ action: 'query', titles: title, prop: 'imageinfo', iiprop: 'extmetadata|url' });
    const i = Object.values((j.query && j.query.pages) || {})[0].imageinfo[0], m = i.extmetadata || {};
    return { by: strip(m.Artist && m.Artist.value) || 'Unknown author', lic: strip(m.LicenseShortName && m.LicenseShortName.value) || 'see source', src: i.descriptionurl };
  } catch (e) { return { by: 'Unknown author', lic: 'see source', src: '' }; }
}
const strip = h => String(h || '').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();

async function download(url, file) {
  const r = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!r.ok) throw new Error('download HTTP ' + r.status);
  fs.writeFileSync(file, Buffer.from(await r.arrayBuffer()));
}

// ---- manual mode: use photos you saved yourself --------------------------------
//   node get-photos.mjs --list    prints the file name each product expects
//   node get-photos.mjs --scan    reads images/products/ and rewrites photos.js
if (args.includes('--list')) {
  for (const p of PRODUCTS) console.log(`${p.id}-1.jpg   ←  ${p.brand} ${p.name}`);
  process.exit(0);
}
if (args.includes('--scan')) {
  fs.mkdirSync(OUT, { recursive: true });
  const files = fs.readdirSync(OUT), found = { ...existing };
  for (const p of PRODUCTS) {
    const mine = files.filter(f => new RegExp('^' + p.id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '-\\d+\\.(jpe?g|png|webp)$', 'i').test(f))
      .sort((a, b) => parseInt(a.match(/-(\d+)\./)[1]) - parseInt(b.match(/-(\d+)\./)[1])).map(f => `${OUT}/${f}`);
    if (mine.length) found[p.id] = mine;
  }
  fs.writeFileSync('photos.js', `/* Written by get-photos.mjs --scan */\nwindow.LOCAL_PHOTOS = ${JSON.stringify(found, null, 2)};\n`);
  console.log(`photos.js now lists ${Object.keys(found).length} product(s) with photos.`);
  process.exit(0);
}

// ---- main ------------------------------------------------------------------
fs.mkdirSync(OUT, { recursive: true });
const result = { ...existing }, credits = [], missing = [];
const creditsFile = path.join(OUT, 'CREDITS.md');
const oldCredits = fs.existsSync(creditsFile) ? fs.readFileSync(creditsFile, 'utf8') : '';

function flush() {                       // saved after every product, so Ctrl+C never loses progress
  fs.writeFileSync('photos.js',
    `/* Written by get-photos.mjs — real product photos from Wikimedia Commons (credits: images/products/CREDITS.md). */\n` +
    `window.LOCAL_PHOTOS = ${JSON.stringify(result, null, 2)};\n`);
  if (credits.length) {
    fs.writeFileSync(creditsFile,
      '# Photo credits\n\nProduct photos from Wikimedia Commons, used under their Creative Commons licences (see each link).\n\n' +
      [...new Set([...(oldCredits.match(/^- .*$/gm) || []), ...credits])].join('\n') + '\n');
  }
}
const failed = [];
for (const p of PRODUCTS) {
  if (ONLY.length && !ONLY.includes(p.id)) continue;
  if (!FORCE && existing[p.id] && existing[p.id].length) { console.log(`= ${p.id}  (already has photos)`); continue; }
  const w = wanted(p), picked = new Map();
  try {
    for (const q of queries(p)) {
      const hits = await search(q); 
      for (const h of hits) {
        const i = h.info;
        if (!/^image\/(jpeg|png|webp)$/.test(i.mime) || (i.width || 0) < 500 || !accepts(h.title, w)) continue;
        const ratio = i.width / i.height; if (ratio > 3 || ratio < 0.33) continue;
        picked.set(h.title, h);
      }
      if (picked.size >= 3) break;
    }
  } catch (e) { console.log(`! ${p.id}  search failed: ${e.message}`); failed.push(p.id); continue; }

  let lead = null;
  try { lead = await wikiLead(p); } catch (e) { /* fall through to Commons results */ }
  const best = [...picked.values()].sort((a, b) => (b.info.width * b.info.height) - (a.info.width * a.info.height)).slice(0, 3);
  if (!best.length && !lead) { console.log(`✗ ${p.id}  no matching photo on Wikipedia/Commons`); missing.push(p.id); continue; }

  const files = [];
  if (lead) {
    const rel = `${OUT}/${p.id}-1.jpg`;
    try {
      await download(lead.url, rel); await sleep(700); files.push(rel);
      const c = await fileCredit(lead.title);
      credits.push(`- **${p.brand} ${p.name}** — \`${rel}\` — ${c.by}, ${c.lic} — ${c.src || lead.page}`);
    } catch (e) { console.log(`! ${rel}  ${e.message}`); }
  }
  for (const h of best.slice(0, 3 - files.length)) {
    const ext = h.info.mime === 'image/png' ? 'png' : h.info.mime === 'image/webp' ? 'webp' : 'jpg';
    const rel = `${OUT}/${p.id}-${files.length + 1}.${ext}`;
    try {
      await download(h.info.thumburl || h.info.url, rel); await sleep(700);
      files.push(rel);
      const m = h.info.extmetadata || {};
      credits.push(`- **${p.brand} ${p.name}** — \`${rel}\` — ${strip(m.Artist && m.Artist.value) || 'Unknown author'}, ${strip(m.LicenseShortName && m.LicenseShortName.value) || 'see source'} — ${h.info.descriptionurl}`);
    } catch (e) { console.log(`! ${rel}  ${e.message}`); }
  }
  if (files.length) { result[p.id] = files; flush(); console.log(`✓ ${p.id}  ${files.length} photo(s)`); }
  else missing.push(p.id);
}

flush();
console.log(`\nDone. ${Object.keys(result).length} product(s) have real photos.`);
if (missing.length) console.log(`Still on illustrations (add photos by hand or try again later):\n  ${missing.join('\n  ')}`);
if (failed.length) console.log(`\nThese hit Wikimedia's rate limit — wait a couple of minutes and run  node get-photos.mjs  again (without --force; it skips the ones already done):\n  ${failed.join('\n  ')}`);