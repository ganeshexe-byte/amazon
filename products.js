/* ==========================================================
   Sample catalogue — the single source of truth for the
   homepage cards AND every product page (product.html?id=...).

   • Photos: Unsplash (free licence). Each product lists photo IDs;
     if a photo can't load, the page falls back to the local
     illustration in /images (see "fallback").
   • Phones (cat 'mobiles') are generated at the bottom of this file:
     2 per brand (1 flagship + 1 best seller). Until real photos exist
     their images are drawn in code (window.phoneArt). Run
     `node get-photos.mjs` to download real photos (see photos.js).
   • Brand names, prices, ratings and counts are SAMPLE content
     for this design concept. Not affiliated with any brand.
   ========================================================== */

window.CATS = {
  audio:     'Audio',
  mobiles:   'Mobiles',
  laptops:   'Laptops',
  wearables: 'Wearables',
  computers: 'Computers',
  bags:      'Bags',
  clothing:  'Clothing',
  fashion:   'Footwear',
  home:      'Home & Kitchen'
};

window.PRODUCTS = [
  {
    id: 'sony-wh-1000xm5', brand: 'Sony', name: 'WH-1000XM5', cat: 'audio', badge: 'Deal',
    title: 'WH-1000XM5 Wireless Noise Cancelling Headphones, 30-Hour Battery',
    alt: 'Sony wireless noise cancelling headphones',
    price: 26990, mrp: 34990, rating: 4.6, reviews: 12480, bought: '4K+', stock: 9,
    photos: ['1550009158-61dec72587bf', '1761120359417-e7b609cef1ca', '1616431842618-bdf65d9befd9'],
    fallback: 'headphones', colors: ['Black', 'Silver'],
    hero: { kicker: 'Limited-time deal', a: 'Silence the noise.', b: 'Hear everything else.', sub: 'Industry-leading noise cancelling with 30 hours of battery and crystal-clear calls.', cta: 'Shop Sony WH-1000XM5' },
    highlights: [
      'Industry-leading noise cancelling with eight microphones and two processors',
      'Up to 30 hours of battery life; quick charge gives hours of playback in minutes',
      'Crystal-clear hands-free calling with precise voice pickup',
      'Multipoint connection — switch between laptop and phone seamlessly'
    ],
    specs: { Brand: 'Sony', Model: 'WH-1000XM5', Type: 'Over-ear, wireless', Battery: 'Up to 30 hours (NC on)', Bluetooth: '5.2', Weight: 'About 250 g', Warranty: '1 year manufacturer warranty' }
  },
  {
    id: 'apple-airpods-pro-2', brand: 'Apple', name: 'AirPods Pro (2nd gen)', cat: 'audio', badge: 'Deal',
    title: 'AirPods Pro (2nd Generation) with MagSafe Case (USB-C), Active Noise Cancellation',
    alt: 'Apple AirPods Pro earbuds with charging case',
    price: 21990, mrp: 24900, rating: 4.6, reviews: 18420, bought: '6K+', stock: 24,
    photos: ['1572569511254-d8f925fe2cbb', '1606841837239-c5a1a4a07af7', '1606741965326-cb990ae01bb2'],
    fallback: 'earbuds', colors: ['White'],
    highlights: [
      'Up to 2× more Active Noise Cancellation than the previous generation',
      'Adaptive Transparency lets you hear the world around you',
      'Personalised Spatial Audio with dynamic head tracking',
      'MagSafe Charging Case with USB-C and a built-in speaker for Find My'
    ],
    specs: { Brand: 'Apple', Model: 'AirPods Pro (2nd generation)', Type: 'In-ear, wireless', Battery: 'Up to 6 hours listening (ANC on)', Charging: 'MagSafe / USB-C / Qi', Resistance: 'IP54 dust and sweat resistant', Warranty: '1 year manufacturer warranty' }
  },
  {
    id: 'apple-watch-se', brand: 'Apple', name: 'Watch SE (2nd gen)', cat: 'wearables', badge: 'Deal',
    title: 'Apple Watch SE (2nd Gen) GPS, 44 mm Aluminium Case with Sport Band',
    alt: 'Apple Watch SE smartwatch',
    price: 20900, mrp: 24900, rating: 4.5, reviews: 6310, bought: '2K+', stock: 18,
    photos: ['1546868871-7041f2a55e12', '1579586337278-3befd40fd17a', '1624096104992-9b4fa3a279dd'],
    fallback: 'smartwatch', colors: ['Midnight', 'Starlight', 'Silver'],
    highlights: [
      'Track workouts, heart rate and sleep right from your wrist',
      'Crash Detection and Fall Detection for added safety',
      'Water resistant to 50 metres for swims and rainy runs',
      'Stay connected with calls, messages and notifications'
    ],
    specs: { Brand: 'Apple', Model: 'Watch SE (2nd generation)', Case: '44 mm aluminium', Connectivity: 'GPS', Battery: 'Up to 18 hours', 'Water resistance': '50 metres', Warranty: '1 year manufacturer warranty' }
  },
  {
    id: 'jbl-flip-6', brand: 'JBL', name: 'Flip 6', cat: 'audio', badge: 'Deal',
    title: 'Flip 6 Portable Bluetooth Speaker, IP67 Waterproof, 12-Hour Playtime',
    alt: 'JBL portable Bluetooth speaker',
    price: 8999, mrp: 11999, rating: 4.5, reviews: 29014, bought: '9K+', stock: 7,
    photos: ['1608043152269-423dbba4e7e1', '1588131153911-a4ea5189fe19', '1561930661-20c9650e3e25'],
    fallback: 'speaker', colors: ['Black', 'Blue', 'Red'],
    highlights: [
      'Powerful JBL Pro Sound with deep, punchy bass',
      'IP67 waterproof and dustproof — take it to the pool or the trail',
      'Up to 12 hours of playtime on a single charge',
      'PartyBoost lets you pair multiple compatible speakers'
    ],
    specs: { Brand: 'JBL', Model: 'Flip 6', Type: 'Portable Bluetooth speaker', Playtime: 'Up to 12 hours', Rating: 'IP67', Bluetooth: '5.1', Warranty: '1 year manufacturer warranty' }
  },
  {
    id: 'nike-revolution-7', brand: 'Nike', name: 'Revolution 7', cat: 'fashion', badge: 'Deal',
    title: 'Revolution 7 Men\'s Road Running Shoes — Lightweight, Cushioned Comfort',
    alt: 'Nike running shoes',
    price: 3495, mrp: 4995, rating: 4.3, reviews: 6330, bought: '5K+', stock: 31,
    photos: ['1600185365926-3a2ce3cdb9eb', '1542291026-7eec264c27ff', '1605348532760-6753d2c43329'],
    fallback: 'sneakers', colors: ['White / Orange', 'Black / White', 'Red'],
    hero: { kicker: 'Everyday run', a: 'Run further.', b: 'Pay less.', sub: 'Lightweight cushioning for daily miles — now 30% off with free delivery.', cta: 'Shop Nike Revolution 7' },
    highlights: [
      'Soft foam midsole for a smooth, cushioned ride',
      'Breathable mesh upper keeps your feet cool',
      'Durable rubber outsole with reliable road traction',
      'Lightweight, everyday design for walks, runs and the gym'
    ],
    specs: { Brand: 'Nike', Model: 'Revolution 7', Type: 'Men\'s road running shoes', Upper: 'Breathable mesh', Sole: 'Rubber outsole, foam midsole', Closure: 'Lace-up', Warranty: 'Replacement within 10 days' }
  },
  {
    id: 'philips-3200-espresso', brand: 'Philips', name: '3200 Series Espresso Machine', cat: 'home', badge: 'Deal',
    title: '3200 Series Fully Automatic Espresso Machine with LatteGo Milk System',
    alt: 'Philips fully automatic espresso machine',
    price: 31990, mrp: 44995, rating: 4.5, reviews: 3902, bought: '800+', stock: 6,
    photos: ['1637029436347-e33bf98a5412', '1608354580875-30bd4168b351', '1620807773206-49c1f2957417'],
    fallback: 'airfryer', colors: ['Black'],
    highlights: [
      'Café-style espresso, coffee and cappuccino at the touch of a button',
      'LatteGo milk system rinses clean in seconds',
      'Durable ceramic grinders for fresh, aromatic beans',
      'Easy-to-use touch display with multiple coffee varieties'
    ],
    specs: { Brand: 'Philips', Model: '3200 Series', Type: 'Fully automatic espresso machine', 'Milk system': 'LatteGo', Grinder: 'Ceramic', Varieties: '5 coffee types', Warranty: '2 years manufacturer warranty' }
  },
  {
    id: 'anker-65w-gan-charger', brand: 'Anker', name: '65W GaN Charger', cat: 'computers', badge: 'Deal',
    title: '65W GaN Fast Charger, 3 Ports — Charge Laptop and Phone Together',
    alt: 'Anker white fast charger with USB cable',
    price: 2999, mrp: 4499, rating: 4.5, reviews: 18330, bought: '7K+', stock: 40,
    photos: ['1770417999831-1c070eb628e6', '1770417999317-64fb254c9e3a', '1770417999483-e5a313b33468'],
    fallback: 'charger', colors: ['White', 'Black'],
    highlights: [
      'Up to 65 W output charges a laptop, tablet and phone at once',
      'Compact GaN design is far smaller than a traditional laptop charger',
      'Three ports: two USB-C and one USB-A',
      'Built-in safety protections against overheating and surges'
    ],
    specs: { Brand: 'Anker', Output: '65 W maximum', Ports: '2 × USB-C, 1 × USB-A', Technology: 'GaN', Compatibility: 'Laptops, tablets, phones', Warranty: '18 months manufacturer warranty' }
  },
  {
    id: 'apple-macbook-air-m3', brand: 'Apple', name: 'MacBook Air (M3)', cat: 'computers', badge: 'Best seller',
    title: 'MacBook Air 13.6" with M3 Chip, 8 GB RAM, 256 GB SSD — Silver',
    alt: 'Apple MacBook Air laptop',
    price: 94990, mrp: 114900, rating: 4.7, reviews: 6418, bought: '2K+', stock: 11,
    photos: ['1611186871348-b1ce696e52c9', '1541807084-5c52b6b3adef', '1496181133206-80ce9b88a853'],
    fallback: 'laptop', colors: ['Silver', 'Midnight', 'Starlight'],
    highlights: [
      'Supercharged by the Apple M3 chip for fast, fluid performance',
      'Up to 18 hours of battery life',
      '13.6-inch Liquid Retina display with 500 nits of brightness',
      'Fanless, silent design at just 1.24 kg'
    ],
    specs: { Brand: 'Apple', Model: 'MacBook Air 13.6" (M3)', Processor: 'Apple M3, 8-core CPU', Memory: '8 GB unified', Storage: '256 GB SSD', Weight: '1.24 kg', Warranty: '1 year manufacturer warranty' }
  },
  {
    id: 'samsung-t7-ssd', brand: 'Samsung', name: 'T7 Portable SSD', cat: 'computers', badge: 'Best seller',
    title: 'T7 Portable SSD 1 TB, USB 3.2 Gen 2, Up to 1,050 MB/s Read Speed',
    alt: 'Samsung portable SSD',
    price: 8499, mrp: 12999, rating: 4.6, reviews: 42019, bought: '11K+', stock: 23,
    photos: ['1518547606470-00ac2ae882af', '1756142752564-586c77618757', '1756142754497-0b7bb4bffada'],
    fallback: 'ssd', colors: ['Titan Grey', 'Indigo Blue'],
    highlights: [
      'Transfer files in seconds with up to 1,050 MB/s read speeds',
      'Pocket-sized metal body weighs only about 58 g',
      'Shock-resistant design built to survive drops',
      'Optional AES 256-bit password protection for your data'
    ],
    specs: { Brand: 'Samsung', Model: 'T7 Portable SSD', Capacity: '1 TB', Interface: 'USB 3.2 Gen 2 (USB-C)', 'Read speed': 'Up to 1,050 MB/s', Weight: 'About 58 g', Warranty: '3 years manufacturer warranty' }
  },
  {
    id: 'logitech-g413-tkl-se', brand: 'Logitech', name: 'G413 TKL SE', cat: 'computers', badge: 'Best seller',
    title: 'G413 TKL SE Mechanical Gaming Keyboard — Backlit, Tactile Switches',
    alt: 'Mechanical gaming keyboard with backlight',
    price: 4495, mrp: 6495, rating: 4.4, reviews: 12771, bought: '3K+', stock: 16,
    photos: ['1626958390898-162d3577f293', '1626958390943-a70309376444', '1635987391914-cb84b567e68f'],
    fallback: 'keyboard', colors: ['Black'],
    highlights: [
      'Tactile mechanical switches for precise, responsive key presses',
      'Compact tenkeyless layout frees up desk space for mouse movement',
      'Bright backlighting for late-night sessions',
      'Durable build designed for heavy daily use'
    ],
    specs: { Brand: 'Logitech', Model: 'G413 TKL SE', Layout: 'Tenkeyless', Switches: 'Tactile mechanical', Backlight: 'White LED', Connection: 'Wired USB', Warranty: '2 years manufacturer warranty' }
  },
  {
    id: 'american-tourister-backpack', brand: 'American Tourister', name: 'Laptop Backpack 30 L', cat: 'computers', badge: 'Best seller',
    title: 'Laptop Backpack 15.6", Water-Resistant Fabric, Padded Back Panel, 30 L',
    alt: 'Black laptop backpack',
    price: 1899, mrp: 3299, rating: 4.3, reviews: 27845, bought: '10K+', stock: 9,
    photos: ['1594299447935-e5b840f54b9b', '1553062407-98eeb64c6a62', '1528921581519-52b9d779df2b'],
    fallback: 'backpack', colors: ['Black', 'Grey', 'Navy'],
    highlights: [
      'Padded compartment fits laptops up to 15.6 inches',
      'Water-resistant fabric protects your gear in the rain',
      '30 L capacity with organiser pockets for everyday carry',
      'Breathable, cushioned back panel and padded straps'
    ],
    specs: { Brand: 'American Tourister', Capacity: '30 L', 'Laptop size': 'Up to 15.6"', Material: 'Water-resistant polyester', Compartments: 'Multiple with organiser', Warranty: '3 years manufacturer warranty' }
  }
];

/* ==========================================================
   MOBILES — 2 per brand: one flagship + one best seller.
   (Specs and prices are indicative list values for this concept.)
   ========================================================== */
(function () {
  'use strict';

  /* ---------- 1. Phone illustrations drawn in code ----------
     Original, brand-neutral drawings that follow each model's rough
     design language (camera layout + colour). They are NOT product
     photos and carry no logos. Swap in a real photo with
     get-photos.mjs / photos.js to use real photos.            */
  const cache = {};
  const enc = s => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const shade = (hex, amt) => {                      // lighten (+) / darken (−) a #rrggbb colour
    const n = parseInt(hex.slice(1), 16), f = v => Math.max(0, Math.min(255, Math.round(v + (amt > 0 ? (255 - v) : v) * amt)));
    return '#' + [n >> 16 & 255, n >> 8 & 255, n & 255].map(f).map(v => v.toString(16).padStart(2, '0')).join('');
  };
  const isLight = hex => { const n = parseInt(hex.slice(1), 16); return ((n >> 16 & 255) * 299 + (n >> 8 & 255) * 587 + (n & 255) * 114) / 1000 > 150; };

  const lens = (cx, cy, r, ring) =>
    `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${ring}"/><circle cx="${cx}" cy="${cy}" r="${r * .72}" fill="#0a0d13"/>` +
    `<circle cx="${cx}" cy="${cy}" r="${r * .4}" fill="#1b2a47"/><circle cx="${cx - r * .22}" cy="${cy - r * .24}" r="${r * .15}" fill="#fff" opacity=".6"/>`;

  function frontPhone(a, x, y, w, h, label, brand, id) {
    const fold = a.style === 'fold', r = fold ? 44 : 40, bz = 11;
    const body = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="url(#b${id})"/>`;
    const sx = x + bz, sy = y + bz, sw = w - bz * 2, sh = h - bz * 2;
    const size = Math.max(11, Math.min(26, (w - 70) / (label.length * .6)));
    const cx = x + w / 2;
    const hole = a.style === 'tri' || a.style === 'plateau' || a.style === 'pillh'
      ? `<rect x="${cx - 30}" y="${sy + 14}" width="60" height="18" rx="9" fill="#05070a"/>`
      : fold ? '' : `<circle cx="${cx}" cy="${sy + 22}" r="7" fill="#05070a"/>`;
    return `${body}
    <rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="${r - 10}" fill="url(#w${id})"/>
    <rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="${r - 10}" fill="url(#g${id})"/>
    ${hole}
    ${fold ? `<line x1="${sx + 20}" x2="${sx + sw - 20}" y1="${y + h * .52}" y2="${y + h * .52}" stroke="#000" opacity=".35" stroke-width="2"/>` : ''}
    <text x="${cx}" y="${sy + (fold ? 90 : 96)}" text-anchor="middle" font-family="Helvetica,Arial,sans-serif" font-size="${fold ? 40 : 54}" font-weight="300" fill="#fff" opacity=".95">9:41</text>
    <text x="${cx}" y="${sy + (fold ? 114 : 122)}" text-anchor="middle" font-family="Helvetica,Arial,sans-serif" font-size="12" letter-spacing="2" fill="#fff" opacity=".7">${fold ? 'MON' : 'MONDAY 23'}</text>
    <rect x="${sx + 22}" y="${sy + sh - (fold ? 90 : 118)}" width="${sw - 44}" height="${fold ? 56 : 70}" rx="18" fill="#fff" opacity=".16"/>
    <text x="${cx}" y="${sy + sh - (fold ? 70 : 90)}" text-anchor="middle" font-family="Helvetica,Arial,sans-serif" font-size="10" letter-spacing="3" fill="#fff" opacity=".8">${esc(brand.toUpperCase())}</text>
    <text x="${cx}" y="${sy + sh - (fold ? 46 : 62)}" text-anchor="middle" font-family="Helvetica,Arial,sans-serif" font-size="${size}" font-weight="700" fill="#fff">${esc(label)}</text>`;
  }

  function backPhone(a, x, y, w, h, id) {
    const fold = a.style === 'fold', r = fold ? 44 : 40;
    const light = isLight(a.body), glass = light ? '#14171d' : '#05070a', ring = light ? '#aab0ba' : '#4a5260';
    let cam = '';
    switch (a.style) {
      case 'plateau':   // wide camera bar across the top
        cam = `<rect x="${x + 14}" y="${y + 14}" width="${w - 28}" height="96" rx="26" fill="${shade(a.body, light ? -.1 : .12)}"/>` +
          lens(x + 48, y + 36, 15, ring) + lens(x + 48, y + 78, 15, ring) + lens(x + 90, y + 57, 15, ring) + `<circle cx="${x + w - 40}" cy="${y + 40}" r="7" fill="#f3e8c8"/>`;
        break;
      case 'tri':
        cam = `<rect x="${x + 16}" y="${y + 16}" width="104" height="104" rx="28" fill="${shade(a.body, light ? -.1 : .12)}"/>` +
          lens(x + 48, y + 48, 18, ring) + lens(x + 48, y + 90, 18, ring) + lens(x + 90, y + 69, 18, ring);
        break;
      case 'pillh':
        cam = `<rect x="${x + 16}" y="${y + 18}" width="${w * .6}" height="62" rx="31" fill="${glass}"/>` +
          lens(x + 49, y + 49, 20, ring) + lens(x + 103, y + 49, 20, ring) + `<circle cx="${x + w * .6 - 4}" cy="${y + 34}" r="5" fill="#f3e8c8"/>`;
        break;
      case 'vert':
        cam = lens(x + 40, y + 44, 17, ring) + lens(x + 40, y + 92, 17, ring) + lens(x + 40, y + 140, 17, ring) + `<circle cx="${x + 76}" cy="${y + 44}" r="5" fill="#f3e8c8"/>`;
        break;
      case 'circle':
        cam = `<circle cx="${x + 68}" cy="${y + 68}" r="52" fill="${glass}"/><circle cx="${x + 68}" cy="${y + 68}" r="52" fill="none" stroke="${ring}" stroke-width="3"/>` +
          lens(x + 50, y + 52, 17, ring) + lens(x + 88, y + 52, 17, ring) + lens(x + 68, y + 88, 17, ring);
        break;
      case 'sq':
        cam = `<rect x="${x + 16}" y="${y + 16}" width="112" height="112" rx="30" fill="${glass}"/>` +
          lens(x + 50, y + 50, 18, ring) + lens(x + 50, y + 96, 18, ring) + lens(x + 96, y + 50, 18, ring) + `<circle cx="${x + 96}" cy="${y + 96}" r="6" fill="#f3e8c8"/>`;
        break;
      case 'bar':
        cam = `<rect x="${x}" y="${y + 70}" width="${w}" height="66" fill="${glass}" opacity=".92"/>` +
          lens(x + w * .34, y + 103, 21, ring) + lens(x + w * .52, y + 103, 15, ring) + lens(x + w * .66, y + 103, 15, ring);
        break;
      case 'nothing':
        cam = `<g fill="none" stroke="#14171d" stroke-width="2.5" opacity=".75"><circle cx="${x + w / 2}" cy="${y + h * .6}" r="46"/><circle cx="${x + w / 2}" cy="${y + h * .6}" r="22"/><path d="M${x + 26} ${y + 160}h${w - 52}M${x + 26} ${y + 190}h${w - 100}"/><rect x="${x + 26}" y="${y + h - 110}" width="${w - 52}" height="14" rx="7"/></g>` +
          lens(x + 44, y + 46, 16, ring) + lens(x + 90, y + 46, 12, ring) + lens(x + 44, y + 90, 14, ring);
        break;
      case 'pill':
        cam = `<rect x="${x + 16}" y="${y + 16}" width="48" height="120" rx="24" fill="${glass}"/>` + lens(x + 40, y + 46, 16, ring) + lens(x + 40, y + 96, 16, ring);
        break;
      case 'fold':
        cam = `<rect x="${x + 14}" y="${y + 14}" width="${w - 28}" height="${h * .46}" rx="30" fill="${glass}"/>` + lens(x + 52, y + 50, 17, ring) + lens(x + 52, y + 96, 17, ring);
        break;
    }
    const logo = `<text x="${x + w / 2}" y="${y + h * (a.style === 'nothing' ? .9 : .56)}" text-anchor="middle" font-family="Helvetica,Arial,sans-serif" font-size="11" letter-spacing="3" fill="${light ? '#000' : '#fff'}" opacity=".28">${esc(a.tag)}</text>`;
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="url(#b${a.id})"/>` +
      `<clipPath id="k${a.id}${Math.round(x)}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/></clipPath><g clip-path="url(#k${a.id}${Math.round(x)})">${cam}</g>${logo}` +
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="url(#s${a.id})"/>`;
  }

  function art(p, view) {
    const a = Object.assign({ id: p.id.replace(/[^a-z0-9]/gi, '') }, p.art, { tag: p.brand }), v = view % 3, key = a.id + v;
    if (cache[key]) return cache[key];
    const id = a.id, fold = a.style === 'fold';
    const hh = fold ? 330 : 480, y0 = fold ? 120 : 52, W = 230;
    const defs = `<defs>
      <linearGradient id="b${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${shade(a.body, .18)}"/><stop offset=".55" stop-color="${a.body}"/><stop offset="1" stop-color="${shade(a.body, -.32)}"/></linearGradient>
      <linearGradient id="w${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a.c1}"/><stop offset="1" stop-color="${a.c2}"/></linearGradient>
      <radialGradient id="g${id}" cx=".3" cy=".2" r=".9"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></radialGradient>
      <linearGradient id="s${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <filter id="d${id}" x="-30%" y="-10%" width="160%" height="130%"><feDropShadow dx="0" dy="18" stdDeviation="16" flood-color="#000" flood-opacity=".28"/></filter></defs>`;
    let g;
    if (v === 0) g = `<g filter="url(#d${id})">${frontPhone(a, 185, y0, W, hh, p.name, p.brand, id)}</g>`;
    else if (v === 1) g = `<g filter="url(#d${id})">${backPhone(Object.assign({}, a), 185, y0, W, hh)}</g>`;
    else {
      const s = fold ? 1 : .8, hh2 = hh * s, w2 = W * s;
      g = `<g filter="url(#d${id})" transform="rotate(-7 230 300)">${frontPhone(a, 70, 300 - hh2 / 2 + 4, w2, hh2, p.name, p.brand, id)}</g>` +
          `<g filter="url(#d${id})" transform="rotate(7 370 300)">${backPhone(Object.assign({}, a), 330, 300 - hh2 / 2 - 4, w2, hh2)}</g>`;
    }
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="600" height="600">${defs}` +
      `<ellipse cx="300" cy="${y0 + hh + 14}" rx="130" ry="14" fill="#000" opacity=".16"/>${g}</svg>`;
    return (cache[key] = enc(svg));
  }
  window.phoneArt = art;

  /* ---------- 2. The phones ---------- */
  const W = '1 year manufacturer warranty';
  // row: id, brand, name, role, storage, price, rating, reviews, bought, colours, title, display, chip, camera, battery, tag, art
  const R = [
    // ——— Apple ———
    ['apple-iphone-17-pro-max', 'Apple', 'iPhone 17 Pro Max', 'flagship', '256 GB', 149900, 4.7, 6420, '2K+', ['Cosmic Orange', 'Deep Blue', 'Silver'],
      'Apple iPhone 17 Pro Max (256 GB) — Cosmic Orange, A19 Pro, 48 MP Triple Camera', '6.9-inch Super Retina XDR, ProMotion', 'A19 Pro', '48 MP Fusion triple camera, up to 8× optical-quality zoom', 'Up to 39 hours video playback',
      'The most capable iPhone — for pro-level photo and video.', { style: 'plateau', body: '#d8743a', c1: '#ff9b52', c2: '#3a1a10' }],
    ['apple-iphone-17', 'Apple', 'iPhone 17', 'bestseller', '256 GB', 82900, 4.6, 18730, '9K+', ['Lavender', 'Sage', 'Mist Blue', 'Black', 'White'],
      'Apple iPhone 17 (256 GB) — Lavender, A19 Chip, 48 MP Dual Camera', '6.3-inch Super Retina XDR, ProMotion', 'A19', '48 MP Fusion main + 48 MP Ultra Wide', 'All-day battery life',
      'The everyday iPhone most people choose.', { style: 'pillh', body: '#b6a6e6', c1: '#c9bbf5', c2: '#2a2352' }],
    // ——— Samsung ———
    ['samsung-galaxy-s26-ultra', 'Samsung', 'Galaxy S26 Ultra', 'flagship', '12 GB + 256 GB', 139999, 4.6, 3150, '1K+', ['Titanium Black', 'Titanium Silver', 'Titanium Blue'],
      'Samsung Galaxy S26 Ultra 5G (12 GB + 256 GB) — Titanium Black, 200 MP Camera, Galaxy AI', '6.9-inch Dynamic AMOLED 2X, 120 Hz', 'Snapdragon 8 Elite Gen 5 for Galaxy', '200 MP main + telephoto + ultra-wide', '5000 mAh, fast charging',
      'Galaxy’s top phone with the built-in S Pen.', { style: 'vert', body: '#2a2e35', c1: '#5d9bff', c2: '#0a1636' }],
    ['samsung-galaxy-a56-5g', 'Samsung', 'Galaxy A56 5G', 'bestseller', '8 GB + 128 GB', 41999, 4.3, 22410, '8K+', ['Awesome Graphite', 'Awesome Lightgray', 'Awesome Olive'],
      'Samsung Galaxy A56 5G (8 GB + 128 GB) — Awesome Graphite, 50 MP Camera, Super AMOLED', '6.7-inch Super AMOLED, 120 Hz', 'Exynos 1580', '50 MP triple camera with OIS', '5000 mAh, 45 W charging',
      'Premium look and long software support at a mid-range price.', { style: 'vert', body: '#6d7480', c1: '#72e0c2', c2: '#10303a' }],
    // ——— OnePlus ———
    ['oneplus-15', 'OnePlus', 'OnePlus 15', 'flagship', '12 GB + 256 GB', 72999, 4.5, 5210, '2K+', ['Absolute Black', 'Sand Dune', 'Mist Purple'],
      'OnePlus 15 5G (12 GB + 256 GB) — Absolute Black, Snapdragon 8 Elite Gen 5, 120 W Charging', '6.78-inch AMOLED, 165 Hz', 'Snapdragon 8 Elite Gen 5', '50 MP triple camera with telephoto', '7300 mAh, 120 W SUPERVOOC',
      'Flagship speed with a huge battery.', { style: 'sq', body: '#1c1d22', c1: '#ff5252', c2: '#250809' }],
    ['oneplus-nord-5', 'OnePlus', 'OnePlus Nord 5', 'bestseller', '8 GB + 256 GB', 31999, 4.4, 14980, '6K+', ['Marble Sands', 'Phantom Grey', 'Dry Ice'],
      'OnePlus Nord 5 5G (8 GB + 256 GB) — Marble Sands, 144 Hz AMOLED, 6800 mAh Battery', '6.83-inch AMOLED, 144 Hz', 'Snapdragon 8s Gen 3', '50 MP Sony main (OIS) + 8 MP ultra-wide', '6800 mAh, 80 W charging',
      'Smooth performance for under ₹32,000.', { style: 'circle', body: '#cfc6b6', c1: '#f6c26b', c2: '#3a2a12' }],
    // ——— Xiaomi ———
    ['xiaomi-15-ultra', 'Xiaomi', 'Xiaomi 15 Ultra', 'flagship', '16 GB + 512 GB', 109999, 4.5, 1960, '500+', ['Black', 'Silver Chrome'],
      'Xiaomi 15 Ultra 5G (16 GB + 512 GB) — Black, Leica Quad Camera, Snapdragon 8 Elite', '6.73-inch LTPO AMOLED, 120 Hz', 'Snapdragon 8 Elite', 'Leica quad camera — 1-inch 50 MP main + 200 MP periscope', '5410 mAh, 90 W charging',
      'A camera phone co-engineered with Leica.', { style: 'circle', body: '#17191e', c1: '#8aa4c8', c2: '#0d1220' }],
    ['xiaomi-15', 'Xiaomi', 'Xiaomi 15', 'bestseller', '12 GB + 256 GB', 64999, 4.5, 4310, '2K+', ['Black', 'White', 'Green'],
      'Xiaomi 15 5G (12 GB + 256 GB) — Black, Leica Optics, Snapdragon 8 Elite', '6.36-inch LTPO OLED, 120 Hz', 'Snapdragon 8 Elite', 'Leica triple 50 MP camera', '5240 mAh, 90 W charging',
      'Compact flagship that fits one hand.', { style: 'sq', body: '#d9dde3', c1: '#6ea8ff', c2: '#101a3a' }],
    // ——— Redmi ———
    ['redmi-note-14-pro-plus', 'Redmi', 'Redmi Note 14 Pro+', 'flagship', '8 GB + 128 GB', 29999, 4.3, 19640, '7K+', ['Spectre Purple', 'Titan Black', 'Phantom Purple'],
      'Redmi Note 14 Pro+ 5G (8 GB + 128 GB) — Spectre Purple, 200 MP Camera, 1.5K AMOLED', '6.67-inch 1.5K AMOLED, 120 Hz', 'Snapdragon 7s Gen 3', '200 MP main (OIS) + 50 MP telephoto + ultra-wide', '5110 mAh, 90 W charging',
      'Redmi’s top Note with a 200 MP camera.', { style: 'sq', body: '#6f55a8', c1: '#a78bff', c2: '#1e1240' }],
    ['redmi-note-14-5g', 'Redmi', 'Redmi Note 14 5G', 'bestseller', '6 GB + 128 GB', 18999, 4.2, 31220, '10K+', ['Mystique Blue', 'Titan Black', 'Spectre Blue'],
      'Redmi Note 14 5G (6 GB + 128 GB) — Mystique Blue, AMOLED 120 Hz, 5110 mAh Battery', '6.67-inch AMOLED, 120 Hz', 'Dimensity 7025 Ultra', '50 MP main camera', '5110 mAh, 45 W charging',
      'The value pick for first-time 5G buyers.', { style: 'pillh', body: '#3a63b8', c1: '#6fa0ff', c2: '#0e1d44' }],
    // ——— Realme ———
    ['realme-gt-7-pro', 'Realme', 'Realme GT 7 Pro', 'flagship', '12 GB + 256 GB', 59999, 4.4, 4870, '2K+', ['Mars Orange', 'Galaxy Grey'],
      'Realme GT 7 Pro 5G (12 GB + 256 GB) — Mars Orange, Snapdragon 8 Elite, 120 W Charging', '6.78-inch 1.5K AMOLED, 120 Hz', 'Snapdragon 8 Elite', '50 MP triple camera with periscope telephoto', '6500 mAh, 120 W charging',
      'Flagship chip with a huge battery.', { style: 'sq', body: '#d56a3b', c1: '#ff9a63', c2: '#3a1608' }],
    ['realme-15-pro-5g', 'Realme', 'Realme 15 Pro 5G', 'bestseller', '8 GB + 128 GB', 31999, 4.3, 11890, '5K+', ['Silk Purple', 'Velvet Green', 'Flowing Silver'],
      'Realme 15 Pro 5G (8 GB + 128 GB) — Silk Purple, 144 Hz AMOLED, 7000 mAh Battery', '6.8-inch AMOLED, 144 Hz', 'Snapdragon 7 Gen 4', '50 MP dual camera with OIS', '7000 mAh, 80 W charging',
      'Big battery and a bright 144 Hz display.', { style: 'sq', body: '#a98ee0', c1: '#c7b2ff', c2: '#261a4d' }],
    // ——— Vivo ———
    ['vivo-x200-pro', 'Vivo', 'Vivo X200 Pro', 'flagship', '16 GB + 512 GB', 94999, 4.5, 2310, '1K+', ['Cosmic Blue', 'Titanium Grey'],
      'Vivo X200 Pro 5G (16 GB + 512 GB) — Cosmic Blue, ZEISS 200 MP Telephoto, Dimensity 9400', '6.78-inch LTPO AMOLED, 120 Hz', 'Dimensity 9400', 'ZEISS triple 50 MP + 200 MP periscope telephoto', '6000 mAh, 90 W charging',
      'Vivo’s ZEISS-tuned camera flagship.', { style: 'circle', body: '#20304f', c1: '#5c8dff', c2: '#0a1230' }],
    ['vivo-t4-5g', 'Vivo', 'Vivo T4 5G', 'bestseller', '8 GB + 128 GB', 21999, 4.3, 27350, '12K+', ['Emerald Blaze', 'Phantom Grey'],
      'Vivo T4 5G (8 GB + 128 GB) — Emerald Blaze, 7300 mAh Battery, 90 W FlashCharge', '6.77-inch AMOLED, 120 Hz', 'Snapdragon 7s Gen 3', '50 MP Sony main camera with OIS', '7300 mAh, 90 W charging',
      'Battery champion under ₹22,000.', { style: 'pillh', body: '#2e8b6e', c1: '#53e0b0', c2: '#0c2f27' }],
    // ——— Oppo ———
    ['oppo-find-x8-pro', 'Oppo', 'Oppo Find X8 Pro', 'flagship', '16 GB + 512 GB', 99999, 4.4, 1480, '500+', ['Pearl White', 'Space Black'],
      'OPPO Find X8 Pro 5G (16 GB + 512 GB) — Pearl White, Hasselblad Quad Camera, Dimensity 9400', '6.78-inch LTPO AMOLED, 120 Hz', 'Dimensity 9400', 'Hasselblad quad 50 MP camera with two periscopes', '5910 mAh, 80 W charging',
      'Dual periscope zoom for distance and close-ups.', { style: 'circle', body: '#e9e4dc', c1: '#f1b27a', c2: '#3a2414' }],
    ['oppo-reno14-5g', 'Oppo', 'Oppo Reno14 5G', 'bestseller', '8 GB + 256 GB', 37999, 4.3, 9650, '4K+', ['Pearl White', 'Forest Green'],
      'OPPO Reno14 5G (8 GB + 256 GB) — Pearl White, 50 MP Telephoto Portrait Camera, 6000 mAh', '6.59-inch AMOLED, 120 Hz', 'Dimensity 8350', '50 MP main + 50 MP 3.5× telephoto + ultra-wide', '6000 mAh, 80 W charging',
      'Portrait-first camera with a slim, stylish body.', { style: 'sq', body: '#8cc0d0', c1: '#9fdcf2', c2: '#12324a' }],
    // ——— iQOO ———
    ['iqoo-13', 'iQOO', 'iQOO 13', 'flagship', '12 GB + 256 GB', 54999, 4.5, 6240, '3K+', ['Legend', 'Nardo Grey'],
      'iQOO 13 5G (12 GB + 256 GB) — Legend, Snapdragon 8 Elite, 144 Hz 2K Display', '6.82-inch 2K LTPO AMOLED, 144 Hz', 'Snapdragon 8 Elite', '50 MP triple camera with 2× telephoto', '6000 mAh, 120 W charging',
      'Gaming-grade performance at a flagship-killer price.', { style: 'sq', body: '#efefef', c1: '#ff6a3d', c2: '#2a0f08' }],
    ['iqoo-neo-10r', 'iQOO', 'iQOO Neo 10R', 'bestseller', '8 GB + 128 GB', 26999, 4.3, 13420, '6K+', ['Raging Blue', 'Moonknight Titanium'],
      'iQOO Neo 10R 5G (8 GB + 128 GB) — Raging Blue, Snapdragon 8s Gen 3, 6400 mAh', '6.78-inch AMOLED, 144 Hz', 'Snapdragon 8s Gen 3', '50 MP Sony main camera with OIS', '6400 mAh, 80 W charging',
      'Flagship-class gaming chip under ₹27,000.', { style: 'pillh', body: '#2349b8', c1: '#5b8cff', c2: '#0a1a4a' }],
    // ——— Google ———
    ['google-pixel-10-pro-xl', 'Google', 'Pixel 10 Pro XL', 'flagship', '16 GB + 256 GB', 124999, 4.5, 1890, '500+', ['Obsidian', 'Moonstone', 'Jade'],
      'Google Pixel 10 Pro XL 5G (16 GB + 256 GB) — Obsidian, Tensor G5, Pro Res Zoom', '6.8-inch LTPO OLED, 120 Hz', 'Google Tensor G5', '50 MP main + 48 MP ultra-wide + 48 MP 5× telephoto', '5200 mAh, fast + wireless charging',
      'Google AI and the best of Pixel photography.', { style: 'bar', body: '#2d373d', c1: '#7fb2ff', c2: '#0b1730' }],
    ['google-pixel-9a', 'Google', 'Pixel 9a', 'bestseller', '8 GB + 256 GB', 49999, 4.4, 7310, '3K+', ['Obsidian', 'Porcelain', 'Iris'],
      'Google Pixel 9a 5G (8 GB + 256 GB) — Iris, Tensor G4, Google AI Camera', '6.3-inch pOLED, 120 Hz', 'Google Tensor G4', '48 MP main + 13 MP ultra-wide', '5100 mAh, 23 W charging',
      'Pixel camera and AI, at the lowest Pixel price.', { style: 'bar', body: '#8a88d6', c1: '#b3b0ff', c2: '#1d1a52' }],
    // ——— Motorola ———
    ['motorola-razr-60-ultra', 'Motorola', 'Razr 60 Ultra', 'flagship', '16 GB + 512 GB', 99999, 4.4, 1120, '500+', ['Rio Red', 'Mountain Trail', 'Scarab'],
      'Motorola Razr 60 Ultra 5G (16 GB + 512 GB) — Rio Red, Foldable Flip, Snapdragon 8 Elite', '7.0-inch foldable pOLED, 165 Hz + 4.0-inch cover display', 'Snapdragon 8 Elite', '50 MP main + 50 MP ultra-wide', '4700 mAh, 68 W charging',
      'The flip phone that fits in a pocket.', { style: 'fold', body: '#8b2f45', c1: '#ff7a95', c2: '#3a0d1a' }],
    ['motorola-edge-60-fusion', 'Motorola', 'Edge 60 Fusion', 'bestseller', '8 GB + 256 GB', 22999, 4.3, 16890, '7K+', ['Pantone Amazonite', 'Pantone Slipstream'],
      'Motorola Edge 60 Fusion 5G (8 GB + 256 GB) — Pantone Amazonite, Curved pOLED, 50 MP Sony Camera', '6.67-inch curved pOLED, 120 Hz', 'Dimensity 7400', '50 MP Sony LYTIA main (OIS) + 13 MP ultra-wide', '5500 mAh, 68 W charging',
      'Curved screen and clean software for around ₹23,000.', { style: 'pill', body: '#5aa7a0', c1: '#7fe0d6', c2: '#0c3a36' }],
    // ——— Nothing ———
    ['nothing-phone-3', 'Nothing', 'Phone (3)', 'flagship', '12 GB + 256 GB', 79999, 4.3, 2480, '1K+', ['Black', 'White'],
      'Nothing Phone (3) 5G (12 GB + 256 GB) — White, Glyph Matrix, Snapdragon 8s Gen 4', '6.67-inch flexible AMOLED, 120 Hz', 'Snapdragon 8s Gen 4', '50 MP triple camera with 3× periscope', '5150 mAh, 65 W charging',
      'See-through design with the Glyph Matrix back display.', { style: 'nothing', body: '#eceef1', c1: '#e9eaee', c2: '#7a808c' }],
    ['nothing-phone-3a', 'Nothing', 'Phone (3a)', 'bestseller', '8 GB + 128 GB', 24999, 4.4, 14260, '6K+', ['Black', 'White', 'Blue'],
      'Nothing Phone (3a) 5G (8 GB + 128 GB) — Black, Glyph Interface, 50 MP Triple Camera', '6.77-inch flexible AMOLED, 120 Hz', 'Snapdragon 7s Gen 3', '50 MP main + 50 MP 2× telephoto + 8 MP ultra-wide', '5000 mAh, 50 W charging',
      'Distinctive design and a clean, fast OS.', { style: 'nothing', body: '#1b1c20', c1: '#2a2d36', c2: '#07080b' }]
  ];

  const FEATURED = { 'apple-iphone-17-pro-max': 1, 'samsung-galaxy-s26-ultra': 1, 'oneplus-nord-5': 1, 'google-pixel-9a': 1 };   // shown in the homepage deals grid

  R.forEach(r => {
    const [id, brand, name, role, storage, price, rating, reviews, bought, colors, title, display, chip, camera, battery, tag, art] = r;
    const prod = {
      id, brand, name, cat: 'mobiles', role,
      badge: role === 'flagship' ? 'Flagship' : 'Best seller',
      title, alt: `${brand} ${name} smartphone`, price, mrp: price, rating, reviews, bought, stock: 24 + (reviews % 37),
      photos: ['front', 'back', 'angle'], art, colors, tag,
      home: !!FEATURED[id],
      highlights: [display + ' display', chip + ' processor', camera, battery, tag],
      specs: { Brand: brand, Model: name, Storage: storage, Display: display, Processor: chip, 'Rear camera': camera, 'Battery & charging': battery, 'Network': '5G, dual SIM', Warranty: W }
    };
    if (id === 'apple-iphone-17-pro-max') prod.hero = { kicker: 'Flagship', a: 'iPhone 17 Pro Max.', b: 'Built for pros.', sub: 'A19 Pro chip, a 48 MP Fusion camera system and all-day battery — with no-cost EMI on select cards.', cta: 'Shop iPhone 17 Pro Max' };
    window.PRODUCTS.unshift(prod);
  });
  // keep brands in the order listed above, then the rest of the catalogue
  const phones = window.PRODUCTS.filter(p => p.cat === 'mobiles').sort((a, b) => R.findIndex(r => r[0] === a.id) - R.findIndex(r => r[0] === b.id));
  window.PRODUCTS = phones.concat(window.PRODUCTS.filter(p => p.cat !== 'mobiles'));
  window.BRAND_ORDER = ['Apple', 'Samsung', 'OnePlus', 'Xiaomi', 'Redmi', 'Realme', 'Vivo', 'Oppo', 'iQOO', 'Google', 'Motorola', 'Nothing'];
})();


/* ==========================================================
   Longer descriptions + grouped specifications for every product.
   Adds to each product:  desc[] (paragraphs), who (one line),
   specGroups { Group: { Label: value } }.
   Specs are the published headline specs; prices, ratings and
   counts elsewhere in this file stay SAMPLE content.
   ========================================================== */
(function () {
  const W1 = '1 year manufacturer warranty';
  const EXTRA = {
    'sony-wh-1000xm5': {
      desc: [
        'The WH-1000XM5 is Sony’s flagship wireless headphone, rebuilt around two processors and eight microphones that listen to your surroundings and cancel noise before it reaches you. Flights, offices and busy streets fade into the background.',
        'A redesigned, lighter headband and soft-fit leather ear pads keep it comfortable through a long day, while 30 hours of battery and a quick charge that gives hours of playback in minutes mean it rarely runs out before you do.'
      ],
      who: 'Best for commuters, frequent flyers and anyone who works in noisy spaces.',
      groups: {
        'Sound': { 'Driver unit': '30 mm', 'Noise cancelling': 'Dual-processor, 8-microphone adaptive NC', 'Codecs': 'SBC, AAC, LDAC', 'Ambient sound mode': 'Yes' },
        'Battery & charging': { 'Battery life': 'Up to 30 hours (NC on)', 'Quick charge': '3 minutes gives about 3 hours of playback', 'Charging port': 'USB Type-C' },
        'Connectivity': { 'Bluetooth': '5.2', 'Multipoint': 'Connect two devices at once', 'Calls': 'Beamforming microphones with noise-reduction' },
        'General': { 'Brand': 'Sony', 'Model': 'WH-1000XM5', 'Type': 'Over-ear, wireless', 'Weight': 'About 250 g', 'Colours': 'Black, Silver', 'Warranty': W1 }
      }
    },
    'apple-airpods-pro-2': {
      desc: [
        'AirPods Pro (2nd generation) are powered by the H2 chip, which drives richer sound, stronger Active Noise Cancellation and Adaptive Transparency that softens sudden loud sounds like sirens.',
        'The MagSafe Charging Case now charges over USB-C, has a speaker to help you find it with Find My, and a lanyard loop. Four sizes of silicone ear tips help you get a secure, comfortable fit.'
      ],
      who: 'Best for iPhone users who want effortless pairing, great calls and strong noise cancelling.',
      groups: {
        'Sound': { 'Chip': 'Apple H2', 'Noise cancelling': 'Active Noise Cancellation + Adaptive Transparency', 'Spatial Audio': 'Personalised, with dynamic head tracking' },
        'Battery & charging': { 'Earbuds': 'Up to 6 hours listening (ANC on)', 'With case': 'Up to 30 hours total listening time', 'Charging': 'MagSafe, USB-C, Qi, Apple Watch charger' },
        'Durability': { 'Earbuds and case': 'IP54 dust, sweat and water resistant' },
        'General': { 'Brand': 'Apple', 'Model': 'AirPods Pro (2nd generation)', 'Type': 'In-ear, wireless', 'Warranty': W1 }
      }
    },
    'apple-watch-se': {
      desc: [
        'Apple Watch SE gives you the essentials of Apple Watch at a friendlier price: fitness and sleep tracking, heart-rate notifications, Crash Detection and Fall Detection, all on a bright Retina display.',
        'The 44 mm aluminium case with a soft Sport Band is made for everyday wear, and it is swim-proof to 50 metres, so it can come along for workouts, pool laps and everything in between.'
      ],
      who: 'Best for first-time smartwatch buyers and anyone who wants the core features without paying for the extras.',
      groups: {
        'Display & design': { 'Case': '44 mm aluminium', 'Display': 'Retina OLED, up to 1,000 nits', 'Band': 'Sport Band' },
        'Health & fitness': { 'Tracking': 'Workouts, heart rate, sleep', 'Safety': 'Crash Detection, Fall Detection, Emergency SOS' },
        'Battery & connectivity': { 'Battery': 'Up to 18 hours', 'Connectivity': 'GPS, Bluetooth, Wi-Fi', 'Water resistance': '50 metres' },
        'General': { 'Brand': 'Apple', 'Model': 'Watch SE (2nd generation)', 'Works with': 'iPhone', 'Warranty': W1 }
      }
    },
    'jbl-flip-6': {
      desc: [
        'The JBL Flip 6 is a pocketable Bluetooth speaker with a two-way system — a woofer for punchy bass and a tweeter for clear highs — that fills a room with surprisingly big sound.',
        'It is IP67 rated, so it survives splashes, rain and even a dunk in water or a roll in the sand. PartyBoost lets you link more JBL speakers for a bigger sound, and the battery keeps going for up to 12 hours.'
      ],
      who: 'Best for outdoor trips, pool days, hostel rooms and balcony evenings.',
      groups: {
        'Sound': { 'System': '2-way (woofer + tweeter)', 'Output power': '30 W (20 W woofer + 10 W tweeter)', 'Frequency response': '63 Hz – 20 kHz' },
        'Battery & charging': { 'Playtime': 'Up to 12 hours', 'Charging port': 'USB Type-C' },
        'Durability': { 'Rating': 'IP67 waterproof and dustproof' },
        'Connectivity': { 'Bluetooth': '5.1', 'PartyBoost': 'Pair multiple compatible JBL speakers' },
        'General': { 'Brand': 'JBL', 'Model': 'Flip 6', 'Colours': 'Black, Blue, Red', 'Warranty': W1 }
      }
    },
    'nike-revolution-7': {
      desc: [
        'The Revolution 7 is Nike’s easy-going everyday runner. A soft foam midsole cushions every stride, and the breathable mesh upper keeps your feet cooler on long walks and easy runs.',
        'The rubber outsole adds grip on roads and pavements, and the classic lace-up closure lets you adjust the fit exactly how you like it.'
      ],
      who: 'Best for beginners, daily walkers and easy-pace road runners.',
      groups: {
        'Construction': { 'Upper': 'Breathable mesh', 'Midsole': 'Cushioning foam', 'Outsole': 'Durable rubber', 'Closure': 'Lace-up' },
        'Use': { 'Type': 'Men’s road running shoes', 'Best for': 'Daily training, walking, easy runs' },
        'General': { 'Brand': 'Nike', 'Model': 'Revolution 7', 'Colours': 'White / Orange, Black / White, Red', 'Returns': 'Replacement within 10 days' }
      }
    },
    'philips-3200-espresso': {
      desc: [
        'The Philips 3200 Series grinds fresh beans and brews at the touch of a button. Its ceramic grinder keeps the aroma intact, and the five coffee varieties cover everything from a quick espresso to a creamy cappuccino.',
        'LatteGo milk system has just two parts and rinses clean in seconds, with no tubes to scrub, so a milk drink is as simple as black coffee. Choose your strength and quantity with the simple touch display.'
      ],
      who: 'Best for households and small offices that want fresh bean-to-cup coffee without the fuss.',
      groups: {
        'Coffee': { 'Varieties': '5 (espresso, coffee, americano, cappuccino, latte macchiato)', 'Grinder': 'Ceramic, adjustable grind settings', 'Milk system': 'LatteGo — two parts, rinses in seconds' },
        'Capacity & power': { 'Water tank': '1.8 L', 'Bean hopper': '275 g', 'Pump pressure': '15 bar' },
        'General': { 'Brand': 'Philips', 'Model': '3200 Series', 'Type': 'Fully automatic espresso machine', 'Warranty': '2 years manufacturer warranty' }
      }
    },
    'anker-65w-gan-charger': {
      desc: [
        'Anker’s 65 W GaN charger is built with gallium nitride, which runs cooler and lets the charger be far smaller than traditional silicon ones. One compact brick can fast-charge a laptop, a tablet and a phone.',
        'Two USB-C ports and one USB-A port let you charge several devices at once, and the power is shared intelligently between them, so a single charger can replace the bag of adapters you carry now.'
      ],
      who: 'Best for travellers and anyone who carries a laptop and a phone every day.',
      groups: {
        'Power': { 'Maximum output': '65 W', 'Technology': 'GaN (gallium nitride)' },
        'Ports': { 'USB-C': '2', 'USB-A': '1', 'Compatible with': 'Laptops, tablets, phones and accessories' },
        'General': { 'Brand': 'Anker', 'Model': '65W GaN Charger', 'Warranty': '18 months manufacturer warranty' }
      }
    },
    'apple-macbook-air-m3': {
      desc: [
        'MacBook Air with the M3 chip is thin, silent and fast. The 8-core CPU and 10-core GPU handle everyday work, photo editing and light video with ease, with no fan and no noise.',
        'The 13.6-inch Liquid Retina display is bright and colour-accurate, the 1080p camera and three-mic array make video calls look and sound good, and the battery lasts up to 18 hours, so it comfortably gets through a full day away from a socket.'
      ],
      who: 'Best for students, designers, developers and professionals who want a light, silent laptop.',
      groups: {
        'Performance': { 'Chip': 'Apple M3 — 8-core CPU, 10-core GPU', 'Memory': '8 GB unified', 'Storage': '256 GB SSD' },
        'Display': { 'Screen': '13.6-inch Liquid Retina', 'Resolution': '2560 × 1664', 'Brightness': '500 nits', 'Colour': 'P3 wide colour' },
        'Ports & battery': { 'Ports': '2 × Thunderbolt / USB 4, MagSafe 3, 3.5 mm headphone jack', 'Battery': 'Up to 18 hours', 'Camera': '1080p FaceTime HD' },
        'General': { 'Brand': 'Apple', 'Model': 'MacBook Air 13.6" (M3)', 'Weight': '1.24 kg', 'Colours': 'Silver, Midnight, Starlight', 'Warranty': W1 }
      }
    },
    'samsung-t7-ssd': {
      desc: [
        'The Samsung T7 Portable SSD is a pocket-sized drive that moves big files quickly. With read speeds up to 1,050 MB/s, a large photo or video project copies in seconds, not minutes.',
        'A metal body spreads heat and shrugs off knocks (it is rated for drops of up to 2 metres), and optional password protection with AES 256-bit hardware encryption keeps your files private.'
      ],
      who: 'Best for photographers, video editors and anyone who carries large projects between devices.',
      groups: {
        'Performance': { 'Capacity': '1 TB', 'Interface': 'USB 3.2 Gen 2 (10 Gbps), USB-C', 'Read speed': 'Up to 1,050 MB/s', 'Write speed': 'Up to 1,000 MB/s' },
        'Security & durability': { 'Encryption': 'Optional password protection, AES 256-bit', 'Shock resistance': 'Drops up to 2 metres' },
        'General': { 'Brand': 'Samsung', 'Model': 'T7 Portable SSD', 'Weight': 'About 58 g', 'In the box': 'SSD, USB-C to C cable, USB-C to A cable', 'Warranty': '3 years manufacturer warranty' }
      }
    },
    'logitech-g413-tkl-se': {
      desc: [
        'The G413 TKL SE is a compact tenkeyless mechanical keyboard with tactile switches that give every keystroke a satisfying, accurate feel — perfect for fast typing and responsive gaming.',
        'Dropping the number pad leaves more desk space for your mouse, and the white backlighting keeps keys visible in a dark room. A brushed aluminium-alloy top plate makes it feel sturdy.'
      ],
      who: 'Best for gamers and typists who want a compact, no-nonsense mechanical keyboard.',
      groups: {
        'Keys': { 'Layout': 'Tenkeyless (no number pad)', 'Switches': 'Tactile mechanical', 'Backlight': 'White LED' },
        'Connection': { 'Type': 'Wired USB', 'Works with': 'Windows and macOS' },
        'General': { 'Brand': 'Logitech', 'Model': 'G413 TKL SE', 'Warranty': '2 years manufacturer warranty' }
      }
    },
    'american-tourister-backpack': {
      desc: [
        'A roomy 30-litre backpack made for daily commutes and weekend trips. The padded laptop sleeve holds up to a 15.6-inch laptop, with extra pockets and an organiser for chargers, a mouse, a notebook and everyday small things.',
        'The water-resistant polyester body handles light rain, and padded shoulder straps help carry the load comfortably on long days.'
      ],
      who: 'Best for students, office-goers and weekend travellers.',
      groups: {
        'Capacity': { 'Volume': '30 L', 'Laptop compartment': 'Up to 15.6 inches' },
        'Build': { 'Material': 'Water-resistant polyester', 'Compartments': 'Multiple, with organiser', 'Straps': 'Padded shoulder straps' },
        'General': { 'Brand': 'American Tourister', 'Colours': 'Black, Grey, Navy', 'Warranty': '3 years manufacturer warranty' }
      }
    }
  };

  const split = s => { const m = /^(\d+\s*GB)\s*\+\s*(\d+\s*(?:GB|TB))$/.exec(s || ''); return m ? { ram: m[1], rom: m[2] } : { ram: null, rom: s }; };

  window.PRODUCTS.forEach(p => {
    const x = EXTRA[p.id];
    if (x) { p.desc = x.desc; p.who = x.who; p.specGroups = x.groups; return; }
    if (p.cat !== 'mobiles') return;
    // phones: written from this product's own data, so nothing is invented
    const s = p.specs, st = split(s.Storage), flag = p.role === 'flagship';
    p.desc = [
      `${p.brand} ${p.name} is ${flag ? 'the flagship in the ' + p.brand + ' line-up' : 'one of the most popular ' + p.brand + ' phones'}: ${p.tag.charAt(0).toLowerCase() + p.tag.slice(1)}`,
      `It pairs a ${s.Display} display with the ${s.Processor} processor and a camera system built around ${s['Rear camera']}. ${s['Battery & charging']} keeps it going through the day, and 5G with dual SIM keeps you connected.`
    ];
    p.who = flag ? `Best for people who want the best ${p.brand} has to offer and will keep the phone for years.` : `Best for people who want a great everyday ${p.brand} phone without paying flagship prices.`;
    p.specGroups = {
      'Display': { 'Screen': s.Display },
      'Performance': Object.assign({ 'Processor': s.Processor }, st.ram ? { 'RAM': st.ram } : {}, { 'Storage': st.rom }),
      'Camera': { 'Rear camera': s['Rear camera'] },
      'Battery': { 'Battery & charging': s['Battery & charging'] },
      'Connectivity': { 'Network': s.Network, 'SIM': 'Dual SIM' },
      'General': { 'Brand': p.brand, 'Model': p.name, 'Colours': p.colors.join(', '), 'Warranty': s.Warranty }
    };
  });
})();