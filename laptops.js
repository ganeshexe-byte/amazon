/* ==========================================================
   laptops.js — the Laptops store: everyday, thin & light,
   gaming, 2-in-1, business and creator laptops.
   • Adds ~50 laptops (sample prices/ratings/specs) and moves the
     existing laptops here.
   • Draws extra laptop pictures in code (gaming, thin, 2-in-1).
   • Registers the laptops.html page through the shared shop engine.
   ========================================================== */
(() => {
  'use strict';
  const P = window.PRODUCTS, SH = window.ART_SHAPES, U = window.ART_UTIL;
  if (!P || !SH || !U || !window.registerShop) return;
  const { shade, grad } = U;

  /* ---------- 1. laptop shapes (front view, screen glowing in the accent colour) ---------- */
  const screen = (id, c2, x = 146, y = 146, w = 308, h = 204, r = 8) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="url(#s${id})"/><path d="M${x} ${y + h * .7} L${x + w * .55} ${y} L${x + w * .75} ${y} L${x + w * .2} ${y + h}L${x} ${y + h}Z" fill="#fff" opacity=".07"/><circle cx="${x + w * .72}" cy="${y + h * .72}" r="${h * .34}" fill="${c2}" opacity=".16"/>`;
  const sdef = (id, c2) => `<linearGradient id="s${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${shade(c2, -.45)}"/><stop offset="1" stop-color="#0b0f14"/></linearGradient>`;
  Object.assign(SH, {
    gaminglaptop: (c1, c2, id) => ({ defs: grad('b' + id, c1, .18, -.25) + sdef(id, c2),
      g: `<path d="M122 134 Q122 122 134 122 H466 Q478 122 478 134 V362 H122Z" fill="url(#b${id})"/>${screen(id, c2, 138, 138, 324, 208, 6)}
          <path d="M138 346 L162 322 H438 L462 346Z" fill="none"/>
          <path d="M66 372 H534 L520 414 Q516 424 504 424 H96 Q84 424 80 414Z" fill="url(#b${id})"/>
          <rect x="66" y="372" width="468" height="10" rx="5" fill="${shade(c1, -.4)}"/>
          <g fill="${shade(c1, -.5)}"><rect x="100" y="392" width="70" height="6" rx="3"/><rect x="100" y="404" width="70" height="6" rx="3"/><rect x="430" y="392" width="70" height="6" rx="3"/><rect x="430" y="404" width="70" height="6" rx="3"/></g>
          <rect x="226" y="390" width="148" height="12" rx="6" fill="${c2}"/><rect x="226" y="390" width="148" height="12" rx="6" fill="${c2}" opacity=".5" transform="translate(0 4)" style="filter:blur(4px)"/>
          <path d="M138 138 L190 138 L138 188Z" fill="${c2}" opacity=".55"/>` }),
    ultrabook: (c1, c2, id) => ({ defs: grad('b' + id, c1, .3, -.12) + sdef(id, c2),
      g: `<rect x="138" y="136" width="324" height="226" rx="14" fill="url(#b${id})"/>${screen(id, c2, 148, 146, 304, 206, 6)}
          <rect x="283" y="140" width="34" height="8" rx="4" fill="${shade(c1, -.3)}"/>
          <path d="M70 366 H530 L520 384 Q516 392 506 392 H94 Q84 392 80 384Z" fill="url(#b${id})"/>
          <path d="M262 366 H338 Q330 376 300 376 Q270 376 262 366Z" fill="${shade(c1, -.3)}"/>` }),
    twoinone: (c1, c2, id) => ({ defs: grad('b' + id, c1, .25, -.18) + sdef(id, c2) + `<linearGradient id="w${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c2}"/><stop offset="1" stop-color="${shade(c2, -.55)}"/></linearGradient>`,
      g: `<g transform="rotate(-5 300 300)"><rect x="120" y="120" width="360" height="256" rx="22" fill="url(#b${id})"/><rect x="134" y="134" width="332" height="228" rx="10" fill="url(#w${id})"/>
          <path d="M134 300 C220 230 300 330 466 250 V362 H134Z" fill="#fff" opacity=".18"/><circle cx="388" cy="196" r="38" fill="#fff" opacity=".18"/>
          <circle cx="300" cy="252" r="30" fill="none" stroke="#fff" stroke-width="5" opacity=".75"/><circle cx="300" cy="252" r="9" fill="#fff" opacity=".85"/>
          <rect x="96" y="384" width="408" height="26" rx="12" fill="url(#b${id})"/><rect x="250" y="384" width="100" height="8" rx="4" fill="${shade(c1, -.3)}"/></g>
          <g transform="rotate(32 470 420)"><rect x="440" y="300" width="14" height="190" rx="7" fill="${shade(c1, -.4)}"/><rect x="440" y="300" width="14" height="30" rx="7" fill="${c2}"/></g>` })
  });

  /* ---------- 2. the laptop catalogue ---------- */
  const BODY = { bk: ['Black', '#262b33'], gr: ['Silver', '#b4bcc6'], sg: ['Space Grey', '#59616c'], wh: ['White', '#eceff3'], bl: ['Blue', '#2c4f86'] };
  const ACC = { bl: '#3a8bff', or: '#ff8a1f', rd: '#ff3b3b', gn: '#25c26e', yl: '#ffc933', pu: '#8b6cff', tl: '#23c4c9', bk: '#6b7480' };
  const T = {
    student: { label: 'Everyday & student laptops', one: 'Laptop', pill: 'Everyday & student', kind: 'laptop', tag: 'Reliable power for classes, work and streaming',
      hi: ['Fast SSD — boots in seconds and opens apps quickly', 'Full HD screen for notes, video calls and movies', 'Battery that lasts through a long day of classes or work', 'Comfortable keyboard with a number pad for assignments and spreadsheets'],
      desc: ['The {n} is a dependable all-rounder for classes, office work, browsing and streaming.', 'It handles several browser tabs, documents and video calls at once without slowing down, and the Full HD display keeps long days easy on the eyes.'], who: 'students and home users who need one dependable laptop for everything' },
    business: { label: 'Business laptops', one: 'Business laptop', pill: 'Business', kind: 'laptop', tag: 'Secure, durable and built for the working day',
      hi: ['Security features such as a fingerprint reader and TPM chip', 'Sturdy build tested for daily travel', 'Spill-resistant keyboard and a reliable trackpad', 'Full-size ports so you do not need dongles for meetings'],
      desc: ['The {n} is built for people who work on their laptop all day.', 'It combines dependable performance with business security features and a tough chassis that handles daily commutes.'], who: 'professionals, teams and small businesses that value reliability and security' },
    thin: { label: 'Thin & light laptops', one: 'Thin & light laptop', pill: 'Thin & light', kind: 'ultrabook', tag: 'Slim, light and made to travel',
      hi: ['Slim, lightweight body that slips into any bag', 'Bright, sharp display for work and entertainment', 'All-day battery with fast charging over USB-C', 'Premium build with a large, smooth trackpad'],
      desc: ['The {n} is slim and light enough to carry everywhere, without giving up performance.', 'A bright display, a quiet cooling system and a battery that lasts all day make it a good fit for travel, commutes and long working days.'], who: 'people who carry their laptop everywhere and want a premium, lightweight machine' },
    '2in1': { label: '2-in-1 laptops', one: '2-in-1 laptop', pill: '2-in-1 touch', kind: 'twoinone', tag: 'Laptop, tablet and sketchbook in one',
      hi: ['360° hinge — use it as a laptop, tent, stand or tablet', 'Touchscreen with pen support for notes and sketches', 'Light enough to hold in tablet mode', 'Backlit keyboard for evenings and flights'],
      desc: ['The {n} flips from laptop to tablet in a second.', 'Use the touchscreen to annotate, sketch or present, then flip the keyboard back for typing. It suits note-takers, designers and anyone who likes switching modes.'], who: 'students, designers and note-takers who want a touchscreen that flips' },
    gaming: { label: 'Gaming laptops', one: 'Gaming laptop', pill: 'Gaming', kind: 'gaminglaptop', tag: 'High frame rates with a dedicated graphics card',
      hi: ['Dedicated NVIDIA graphics for smooth, high-frame-rate gaming', 'High-refresh-rate display for fast-paced games', 'Advanced cooling keeps clock speeds up during long sessions', 'RGB-backlit keyboard with comfortable key travel'],
      desc: ['The {n} brings a dedicated graphics card and a fast processor to a single machine.', 'The high-refresh screen keeps motion crisp, the cooling system holds performance in long sessions, and the keyboard is made for gaming.'], who: 'gamers and creators who want high frame rates and serious graphics power' },
    creator: { label: 'Creator & performance laptops', one: 'Creator laptop', pill: 'Creator & performance', kind: 'ultrabook', tag: 'Colour-accurate screens and serious horsepower',
      hi: ['Colour-accurate display for photo, video and design work', 'Powerful processor and graphics for editing and rendering', 'Fast storage and plenty of memory for large projects', 'Thunderbolt/USB4 ports for fast external drives and displays'],
      desc: ['The {n} is made for photo editing, video work, 3D and development.', 'A colour-accurate display, a powerful processor and fast storage let you edit large files without waiting, and the ports connect to cameras, drives and monitors.'], who: 'video editors, photographers, designers and developers who need serious performance' }
  };
  const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  const rnd = (seed, n) => { let t = (hash(seed) + n * 0x6D2B79F5) >>> 0; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const pick = (a, seed, n) => a[Math.floor(rnd(seed, n) * a.length)];
  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const storTxt = g => g >= 1024 ? `${g / 1024} TB` : `${g} GB`;
  const screenBand = s => s < 14.5 ? '13–14"' : s < 16.5 ? '15–16"' : '17" & above';

  // [brand, model, type, processor family, processor, RAM GB, SSD GB, screen in, graphics, kg, battery, price, % off, 'body/accent']
  const ROWS = [
    /* everyday & student */
    ['HP', '15s Everyday Laptop', 'student', 'Intel Core i5', 'Core i5-1235U', 16, 512, 15.6, 'Intel Iris Xe', 1.69, '41 Wh', 46990, 28, 'gr/bl'], ['Dell', 'Inspiron 15 3520', 'student', 'Intel Core i5', 'Core i5-1235U', 16, 512, 15.6, 'Intel UHD', 1.65, '41 Wh', 47990, 30, 'bk/bl'],
    ['Acer', 'Aspire 5', 'student', 'Intel Core i5', 'Core i5-13420H', 16, 512, 15.6, 'Intel UHD', 1.8, '50 Wh', 44990, 32, 'gr/bl'], ['Acer', 'Aspire Lite', 'student', 'Intel Core i3', 'Core i3-N305', 8, 512, 15.6, 'Intel UHD', 1.59, '50 Wh', 32990, 35, 'gr/or'],
    ['ASUS', 'Vivobook Go 14', 'student', 'AMD Ryzen 5', 'Ryzen 5 7520U', 16, 512, 14, 'AMD Radeon', 1.38, '42 Wh', 34990, 30, 'gr/gn'], ['Lenovo', 'IdeaPad Slim 5', 'student', 'AMD Ryzen 7', 'Ryzen 7 7730U', 16, 512, 16, 'AMD Radeon', 1.79, '57 Wh', 64990, 25, 'sg/bl'],
    ['Samsung', 'Galaxy Book4', 'student', 'Intel Core i5', 'Core i5-1335U', 16, 512, 15.6, 'Intel Iris Xe', 1.55, '54 Wh', 52990, 28, 'gr/bl'], ['Infinix', 'INBook Y1 Plus', 'student', 'Intel Core i3', 'Core i3-1005G1', 8, 512, 15.6, 'Intel UHD', 1.76, '50 Wh', 27990, 35, 'sg/or'],
    ['MSI', 'Modern 14', 'student', 'Intel Core i5', 'Core i5-1235U', 16, 512, 14, 'Intel Iris Xe', 1.4, '39 Wh', 43990, 30, 'bk/rd'],
    /* business */
    ['HP', '250 G9', 'business', 'Intel Core i3', 'Core i3-1215U', 8, 512, 15.6, 'Intel UHD', 1.74, '41 Wh', 38990, 20, 'sg/bk'], ['Dell', 'Vostro 3520', 'business', 'Intel Core i5', 'Core i5-1235U', 16, 512, 15.6, 'Intel UHD', 1.66, '41 Wh', 42990, 28, 'bk/bl'],
    ['Lenovo', 'ThinkPad E14', 'business', 'Intel Core i5', 'Core i5-1335U', 16, 512, 14, 'Intel Iris Xe', 1.41, '47 Wh', 68990, 20, 'bk/rd'], ['HP', 'ProBook 440 G10', 'business', 'Intel Core i5', 'Core i5-1335U', 16, 512, 14, 'Intel Iris Xe', 1.4, '51 Wh', 72990, 18, 'sg/bl'],
    ['Dell', 'Latitude 3440', 'business', 'Intel Core i5', 'Core i5-1335U', 16, 512, 14, 'Intel Iris Xe', 1.5, '54 Wh', 74990, 15, 'sg/bk'], ['Lenovo', 'ThinkPad X1 Carbon Gen 12', 'business', 'Intel Core Ultra', 'Core Ultra 7 155U', 32, 1024, 14, 'Intel Graphics', 1.09, '57 Wh', 189990, 10, 'bk/rd'],
    /* thin & light */
    ['Apple', 'MacBook Air 15" (M3)', 'thin', 'Apple M-series', 'Apple M3', 16, 512, 15.3, 'Integrated 10-core GPU', 1.51, '66.5 Wh', 134900, 5, 'sg/bl'], ['Apple', 'MacBook Air 13" (M2)', 'thin', 'Apple M-series', 'Apple M2', 8, 256, 13.6, 'Integrated 8-core GPU', 1.24, '52.6 Wh', 79990, 12, 'gr/bl'],
    ['ASUS', 'Zenbook 14 OLED', 'thin', 'Intel Core Ultra', 'Core Ultra 5 125H', 16, 512, 14, 'Intel Arc', 1.2, '75 Wh', 84990, 18, 'bl/or'], ['ASUS', 'Vivobook S14 OLED', 'thin', 'Intel Core Ultra', 'Core Ultra 5 125H', 16, 512, 14, 'Intel Arc', 1.5, '75 Wh', 72990, 22, 'gr/or'],
    ['Acer', 'Swift Go 14', 'thin', 'Intel Core Ultra', 'Core Ultra 5 125H', 16, 512, 14, 'Intel Arc', 1.32, '65 Wh', 74990, 20, 'gr/bl'], ['Dell', 'XPS 13', 'thin', 'Intel Core Ultra', 'Core Ultra 7 258V', 16, 512, 13.4, 'Intel Arc 140V', 1.2, '55 Wh', 119990, 10, 'gr/bl'],
    ['LG', 'gram 14', 'thin', 'Intel Core Ultra', 'Core Ultra 7 155H', 16, 512, 14, 'Intel Arc', 0.99, '72 Wh', 139990, 15, 'wh/bl'], ['Samsung', 'Galaxy Book4 Pro', 'thin', 'Intel Core Ultra', 'Core Ultra 7 155H', 16, 512, 14, 'Intel Arc', 1.23, '63 Wh', 119990, 15, 'gr/or'],
    ['Microsoft', 'Surface Laptop (7th Edition)', 'thin', 'Snapdragon X', 'Snapdragon X Plus', 16, 512, 13.8, 'Qualcomm Adreno', 1.34, '54 Wh', 139999, 10, 'gr/bl'], ['HP', 'Pavilion Plus 14', 'thin', 'Intel Core Ultra', 'Core Ultra 5 125H', 16, 512, 14, 'Intel Arc', 1.4, '51 Wh', 82990, 20, 'gr/bl'],
    /* 2-in-1 */
    ['Lenovo', 'IdeaPad Flex 5', '2in1', 'AMD Ryzen 5', 'Ryzen 5 7530U', 16, 512, 14, 'AMD Radeon', 1.5, '52 Wh', 62990, 22, 'sg/bl'], ['HP', 'Envy x360 14', '2in1', 'Intel Core Ultra', 'Core Ultra 5 125U', 16, 512, 14, 'Intel Graphics', 1.4, '59 Wh', 78990, 18, 'gr/bl'],
    ['HP', 'Pavilion x360 14', '2in1', 'Intel Core i5', 'Core i5-1335U', 16, 512, 14, 'Intel Iris Xe', 1.5, '43 Wh', 64990, 22, 'gr/or'], ['Dell', 'Inspiron 14 2-in-1', '2in1', 'Intel Core i5', 'Core i5-1335U', 16, 512, 14, 'Intel Iris Xe', 1.6, '54 Wh', 69990, 20, 'sg/bl'],
    ['Lenovo', 'Yoga 7i 2-in-1', '2in1', 'Intel Core Ultra', 'Core Ultra 5 125U', 16, 1024, 14, 'Intel Graphics', 1.5, '71 Wh', 92990, 15, 'sg/pu'], ['ASUS', 'Zenbook 14 Flip OLED', '2in1', 'AMD Ryzen 7', 'Ryzen 7 8840HS', 16, 1024, 14, 'AMD Radeon 780M', 1.6, '75 Wh', 99990, 16, 'gr/or'],
    /* gaming */
    ['Lenovo', 'LOQ 15', 'gaming', 'Intel Core i5', 'Core i5-12450H', 16, 512, 15.6, 'NVIDIA RTX 3050', 2.4, '60 Wh', 74990, 20, 'bk/bl'], ['HP', 'Victus 15', 'gaming', 'Intel Core i5', 'Core i5-12450H', 16, 512, 15.6, 'NVIDIA RTX 3050', 2.29, '70 Wh', 68990, 25, 'bk/gn'],
    ['ASUS', 'TUF Gaming A15', 'gaming', 'AMD Ryzen 7', 'Ryzen 7 7735HS', 16, 512, 15.6, 'NVIDIA RTX 4050', 2.2, '48 Wh', 74990, 22, 'bk/or'], ['ASUS', 'ROG Strix G16', 'gaming', 'Intel Core i7', 'Core i7-13650HX', 16, 1024, 16, 'NVIDIA RTX 4060', 2.5, '90 Wh', 134990, 15, 'bk/rd'],
    ['ASUS', 'ROG Zephyrus G14', 'gaming', 'AMD Ryzen 9', 'Ryzen 9 8945HS', 16, 1024, 14, 'NVIDIA RTX 4060', 1.5, '73 Wh', 159990, 12, 'gr/gn'], ['Acer', 'Nitro V 15', 'gaming', 'Intel Core i5', 'Core i5-13420H', 16, 512, 15.6, 'NVIDIA RTX 4050', 2.1, '57 Wh', 69990, 25, 'bk/rd'],
    ['Acer', 'Predator Helios Neo 16', 'gaming', 'Intel Core i7', 'Core i7-13700HX', 16, 1024, 16, 'NVIDIA RTX 4060', 2.6, '90 Wh', 119990, 18, 'bk/bl'], ['MSI', 'Katana 15', 'gaming', 'Intel Core i7', 'Core i7-13620H', 16, 1024, 15.6, 'NVIDIA RTX 4060', 2.25, '53 Wh', 89990, 25, 'bk/rd'],
    ['MSI', 'Cyborg 15', 'gaming', 'Intel Core i5', 'Core i5-12450H', 16, 512, 15.6, 'NVIDIA RTX 4050', 1.98, '53 Wh', 72990, 25, 'gr/bl'], ['Dell', 'G15', 'gaming', 'Intel Core i5', 'Core i5-13450HX', 16, 512, 15.6, 'NVIDIA RTX 3050', 2.65, '86 Wh', 72990, 22, 'bk/bl'],
    ['Dell', 'Alienware m16 R2', 'gaming', 'Intel Core Ultra', 'Core Ultra 9 185H', 32, 1024, 16, 'NVIDIA RTX 4070', 2.7, '90 Wh', 219990, 10, 'wh/gn'], ['HP', 'Omen 16', 'gaming', 'Intel Core i7', 'Core i7-13700HX', 16, 1024, 16.1, 'NVIDIA RTX 4060', 2.35, '83 Wh', 124990, 18, 'bk/rd'],
    ['Lenovo', 'Legion 5i', 'gaming', 'Intel Core i7', 'Core i7-13650HX', 16, 1024, 15.6, 'NVIDIA RTX 4060', 2.4, '80 Wh', 119990, 18, 'sg/bl'],
    /* creator & performance */
    ['Apple', 'MacBook Pro 14" (M4)', 'creator', 'Apple M-series', 'Apple M4', 16, 512, 14.2, 'Integrated 10-core GPU', 1.55, '72.4 Wh', 169900, 5, 'sg/bl'], ['Apple', 'MacBook Pro 16" (M4 Pro)', 'creator', 'Apple M-series', 'Apple M4 Pro', 24, 512, 16.2, 'Integrated 20-core GPU', 2.14, '100 Wh', 269900, 5, 'sg/bl'],
    ['ASUS', 'ProArt Studiobook 16 OLED', 'creator', 'Intel Core i9', 'Core i9-13980HX', 32, 1024, 16, 'NVIDIA RTX 4070', 2.4, '90 Wh', 229990, 10, 'gr/or'], ['Lenovo', 'Yoga Pro 9i', 'creator', 'Intel Core Ultra', 'Core Ultra 9 185H', 32, 1024, 16, 'NVIDIA RTX 4060', 2.2, '84 Wh', 199990, 10, 'gr/bl'],
    ['Dell', 'XPS 15', 'creator', 'Intel Core i7', 'Core i7-13700H', 16, 1024, 15.6, 'NVIDIA RTX 4050', 1.86, '86 Wh', 189990, 10, 'gr/bl'], ['HP', 'ZBook Studio 16', 'creator', 'Intel Core i9', 'Core i9-13900H', 32, 1024, 16, 'NVIDIA RTX 3000 Ada', 2.0, '86 Wh', 249990, 8, 'gr/bl'],
    ['MSI', 'Creator M16', 'creator', 'Intel Core i7', 'Core i7-13700H', 16, 1024, 16, 'NVIDIA RTX 4050', 2.0, '90 Wh', 129990, 18, 'gr/pu']
  ];
  // laptops that were already in the shop
  const EXISTING = {
    'apple-macbook-air-m3': ['thin', 'Apple M-series', 'Apple M3', 8, 256, 13.6, 'Integrated 10-core GPU'],
    'lenovo-ideapad-slim-3': ['student', 'Intel Core i5', 'Core i5 (13th Gen)', 16, 512, 15.6, 'Intel UHD'],
    'asus-vivobook-15': ['student', 'Intel Core i5', 'Core i5', 16, 512, 15.6, 'Intel UHD']
  };
  const setShop = (p, type, fam, cpu, ram, ssd, scr, gpu) => { p.cat = 'laptops'; p.shop = { type, fam, cpu, ram, ssd, scr, gpu, dedicated: /NVIDIA|RTX|GTX/.test(gpu) }; };
  const dispOf = (brand, model, type, scr, id) => brand === 'Apple' ? `${scr}" Liquid Retina${/Pro/.test(model) ? ' XDR' : ''}, 500+ nits` : /OLED/i.test(model) ? `${scr}" OLED 2.8K, 120 Hz` : type === 'gaming' ? `${scr}" ${pick(['FHD IPS, 144 Hz', 'FHD IPS, 165 Hz', 'QHD+ IPS, 165 Hz'], id, 20)}` : type === 'creator' ? `${scr}" 3K IPS, 100% DCI-P3` : type === 'thin' ? `${scr}" WUXGA IPS, 300 nits` : `${scr}" Full HD IPS, 250 nits`;
  const build = row => {
    const [brand, model, type, fam, cpu, ram, ssd, scr, gpu, kg, batt, price, offPct, cc] = row;
    const t = T[type], [a, b] = cc.split('/'), B1 = BODY[a], id = slug(brand + ' ' + model);
    if (P.some(x => x.id === id)) return;
    const mrp = Math.max(price + 500, Math.round(price / (1 - offPct / 100) / 1000) * 1000 - 10);
    const rating = Math.round((4 + rnd(id, 1) * .6) * 10) / 10, reviews = Math.round(40 + Math.pow(rnd(id, 2), 2.4) * 9000);
    const bought = reviews > 5000 ? '1K+' : reviews > 2000 ? '500+' : reviews > 800 ? '200+' : reviews > 300 ? '100+' : '50+';
    const stock = rnd(id, 3) < .15 ? 3 + Math.floor(rnd(id, 4) * 7) : 10 + Math.floor(rnd(id, 4) * 50);
    const mac = brand === 'Apple', os = mac ? 'macOS Sequoia' : type === 'business' ? 'Windows 11 Pro' : 'Windows 11 Home';
    const colors = mac ? ['Space Grey', 'Silver', 'Midnight'] : [B1[0], B1[0] === 'Black' ? 'Grey' : 'Black'];
    const p = {
      id, brand, name: model, cat: 'laptops', badge: offPct >= 25 ? 'Deal' : rating >= 4.4 ? 'Best seller' : 'New', home: false,
      title: `${model} ${scr}" ${t.one} (${cpu}, ${ram} GB RAM, ${storTxt(ssd)} SSD${/NVIDIA/.test(gpu) ? ', ' + gpu : ''}) — ${t.tag}`,
      alt: `${brand} ${model} ${t.one.toLowerCase()}`, price, mrp, rating, reviews, bought, stock,
      photos: ['a', 'b', 'c'], fallback: 'laptop', art: { kind: t.kind, c1: B1[1], c2: ACC[b] || ACC.bl }, colors, highlights: t.hi,
      desc: t.desc.map(s => s.replace('{n}', `${brand} ${model}`)).concat([`Under the hood: ${cpu}${/Apple/.test(cpu) ? '' : ' processor'}, ${ram} GB of RAM and a ${storTxt(ssd)} SSD${/NVIDIA/.test(gpu) ? `, with ${gpu} graphics` : ''}. It weighs ${kg.toFixed(2)} kg and runs ${os}.`]),
      who: `${t.who.charAt(0).toUpperCase() + t.who.slice(1)}.`
    };
    setShop(p, type, fam, cpu, ram, ssd, scr, gpu);
    const disp = dispOf(brand, model, type, scr, id);
    const mem = mac ? `${ram} GB unified` : `${ram} GB ${type === 'gaming' || type === 'creator' || /Ultra|Ryzen 7|Ryzen 9/.test(fam) ? 'DDR5' : 'DDR4'}`;
    p.specs = { Brand: brand, Model: model, Type: t.one, Processor: cpu, Memory: mem, Storage: `${storTxt(ssd)} SSD`, Graphics: gpu, Display: disp, 'Operating system': os, Battery: batt, Weight: `${kg.toFixed(2)} kg`, Warranty: '1 year manufacturer warranty' };
    const ports = mac ? '2–3 × Thunderbolt/USB 4, headphone jack, MagSafe' : type === 'gaming' ? 'USB-C, 3 × USB-A, HDMI 2.1, RJ-45, headphone jack' : type === 'thin' ? '2 × USB-C (charging), USB-A, headphone jack' : 'USB-C, 2 × USB-A, HDMI, headphone jack, SD card reader';
    p.specGroups = {
      Performance: { Processor: cpu, 'Processor family': fam, Memory: mem, Storage: `${storTxt(ssd)} SSD`, Graphics: gpu },
      Display: { 'Screen size': `${scr} in`, Panel: disp },
      'Battery & ports': { Battery: batt, Ports: ports, 'Fast charging': mac ? 'Yes (MagSafe / USB-C)' : 'Yes (USB-C / adapter)' },
      'Design & software': { Weight: `${kg.toFixed(2)} kg`, Colour: colors[0], 'Operating system': os },
      General: { Brand: brand, Model: model, Colours: colors.join(', '), Warranty: '1 year manufacturer warranty' }
    };
    P.push(p);
  };
  ROWS.forEach(build);
  P.forEach(p => { const e = EXISTING[p.id]; if (e && !p.shop) setShop(p, ...e); });
  const LAPS = P.filter(p => p.shop && p.cat === 'laptops');
  window.LAPTOPS = LAPS;

  /* ---------- 3. the laptops.html page ---------- */
  const TIPS = {
    student: ['All-rounders for classes, office work and streaming', ['16 GB RAM and a 512 GB SSD is the sweet spot for the next 4–5 years', 'Full HD (1920×1080) is the minimum worth buying', 'Check the battery: 50 Wh and above lasts a full college day']],
    business: ['Secure, durable laptops for the working day', ['Look for a fingerprint reader and a TPM chip for security', 'Windows 11 Pro adds BitLocker and remote-management tools', 'A spill-resistant keyboard and a sturdy hinge matter over years of use']],
    thin: ['Slim, light laptops for travel and commuting', ['Under 1.4 kg is easy to carry every day', 'OLED screens give deeper blacks and richer colour', 'Check that it charges over USB-C so one charger covers your phone too']],
    '2in1': ['Touchscreen laptops that flip into tablets', ['Check that a pen is supported and whether it is included', 'A 360° hinge is better for tablet mode than a detachable keyboard for some users', 'Brightness matters more on a glossy touch screen — aim for 300 nits or more']],
    gaming: ['High-performance laptops with dedicated graphics', ['RTX 4050 handles 1080p well; RTX 4060 and above are better for 1440p', '144 Hz or faster makes fast games look smoother', 'Good cooling matters — heavier laptops usually hold performance longer']],
    creator: ['Colour-accurate laptops for editing and design', ['Look for 100% DCI-P3 or sRGB coverage and a sharp (3K/4K) screen', '32 GB RAM helps with 4K video and large Photoshop files', 'Thunderbolt/USB4 ports let you connect fast drives and monitors']]
  };
  const SHORT = { student: 'Everyday', business: 'Business', thin: 'Thin & light', '2in1': '2-in-1', gaming: 'Gaming', creator: 'Creator' };
  const TYPE_ORDER = ['student', 'thin', 'gaming', '2in1', 'business', 'creator'];
  const find = k => LAPS.find(p => p.shop.type === k && p.art && p.art.kind !== undefined) || LAPS.find(p => p.shop.type === k);
  const famOrder = ['Intel Core i3', 'Intel Core i5', 'Intel Core i7', 'Intel Core i9', 'Intel Core Ultra', 'AMD Ryzen 5', 'AMD Ryzen 7', 'AMD Ryzen 9', 'Apple M-series', 'Snapdragon X'];

  window.registerShop({
    page: 'laptops', file: 'laptops.html', mountId: 'lapPage', cat: 'laptops', label: 'Laptops', accent: '#ff9900',
    title: 'Laptops — gaming, thin & light, 2-in-1, business and student — Amazon.in Redesign Concept',
    items: LAPS, typeOf: p => p.shop.type,
    types: TYPE_ORDER.map(k => ({ k, pill: T[k].pill, label: T[k].label, rep: (find(k) || {}).id, tips: TIPS[k] })),
    hero: { kick: 'Laptops store', h1: 'Find the laptop that fits your work.', lead: 'Student, thin & light, gaming, 2-in-1, business and creator laptops — filter by processor, memory, storage, screen size and graphics.',
      stat: (items, brands) => `<b>${items.length}</b> laptops · <b>${brands.length}</b> brands · from ₹27,990 to ₹2,69,900`,
      art: [find('gaming').id, find('thin').id, find('2in1').id] },
    general: { h: 'All laptops', p: 'Pick a type above, then narrow by processor, RAM, storage, screen size and graphics.', tips: ['16 GB RAM and a 512 GB SSD is the comfortable minimum today', 'Weight matters if you travel: under 1.4 kg is easy to carry daily', 'Check the battery (Wh) as well as the claimed hours'] },
    facets: [
      { k: 'brand', label: 'Brand', get: p => [p.brand], search: true },
      { k: 'cpu', label: 'Processor', get: p => [p.shop.fam], order: famOrder },
      { k: 'ram', label: 'RAM', get: p => [p.shop.ram + ' GB'], order: ['8 GB', '16 GB', '24 GB', '32 GB'] },
      { k: 'ssd', label: 'Storage (SSD)', get: p => [storTxt(p.shop.ssd)], order: ['256 GB', '512 GB', '1 TB'] },
      { k: 'scr', label: 'Screen size', get: p => [screenBand(p.shop.scr)], order: ['13–14"', '15–16"', '17" & above'] },
      { k: 'gpu', label: 'Graphics', get: p => [p.shop.dedicated ? 'Dedicated graphics (NVIDIA)' : 'Integrated graphics'], order: ['Dedicated graphics (NVIDIA)', 'Integrated graphics'], open: false }
    ],
    priceRanges: [['any', 'Any price'], ['0-40000', 'Under ₹40,000'], ['40000-60000', '₹40,000 – ₹60,000'], ['60000-90000', '₹60,000 – ₹90,000'], ['90000-130000', '₹90,000 – ₹1,30,000'], ['130000-9999999', '₹1,30,000 & above']],
    meta: p => [SHORT[p.shop.type], `${p.shop.ram} GB · ${storTxt(p.shop.ssd)}`, `${p.shop.scr}"`],
    guide: { title: 'How to pick a laptop', html: `<div class="fwguide__tabs"><details class="fwguide__d" open><summary>What the specs mean</summary><div class="fwguide__t"><table class="specs"><thead><tr><th>Spec</th><th>What it means for you</th></tr></thead><tbody><tr><th scope="row">Processor</th><td>The brain. Core i5 / Ryzen 5 handles most work; i7 / Ryzen 7 or better for editing and gaming; Apple M-series is fast and efficient.</td></tr><tr><th scope="row">RAM</th><td>How many things you can do at once. 8 GB is basic, 16 GB is comfortable, 32 GB is for heavy editing and development.</td></tr><tr><th scope="row">SSD</th><td>Where files live and how fast things open. 512 GB is a good start; 1 TB if you keep lots of photos and video.</td></tr><tr><th scope="row">Graphics</th><td>Integrated graphics is fine for work and streaming. Choose a dedicated NVIDIA card for gaming and 3D.</td></tr><tr><th scope="row">Display</th><td>Full HD is the minimum; OLED and 100% DCI-P3 are best for colour work; 120 Hz+ feels smoother.</td></tr></tbody></table></div></details></div>` },
    note: 'Prices, ratings, configurations and stock are indicative sample content for this design concept — specifications change by region and model year, so check the brand’s site before buying. Pictures are drawn in code.'
  });
})();