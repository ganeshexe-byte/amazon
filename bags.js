/* ==========================================================
   bags.js — the Bags store: backpacks, side/sling bags, laptop
   bags, duffels, trolleys, handbags, totes and more.
   • Adds ~90 bag products (sample prices/ratings).
   • Draws their pictures in code (extra shapes for window.itemArt).
   • Registers the bags.html page through the shared shop engine.
   ========================================================== */
(() => {
  'use strict';
  const P = window.PRODUCTS, SH = window.ART_SHAPES, U = window.ART_UTIL;
  if (!P || !SH || !U || !window.registerShop) return;
  const { shade, grad } = U;
  const ln = (c, w, d) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

  /* ---------- 1. bag shapes ---------- */
  Object.assign(SH, {
    sidebag: (c1, c2, id) => ({ defs: grad('b' + id, c1, .22, -.25),
      g: `${ln(shade(c1, -.35), 26, 'M200 262 C170 70 430 70 400 262')}${ln(c2, 7, 'M200 262 C170 70 430 70 400 262')}
          <rect x="150" y="236" width="300" height="230" rx="60" fill="url(#b${id})"/>
          <path d="M150 296 C150 250 190 236 230 236 H370 C410 236 450 250 450 296 Z" fill="${shade(c1, -.18)}"/>
          <rect x="190" y="326" width="220" height="104" rx="34" fill="${shade(c1, -.15)}"/>${ln(c2, 7, 'M206 354 H394')}
          <rect x="278" y="262" width="44" height="30" rx="8" fill="${c2}"/><circle cx="300" cy="276" r="5" fill="${shade(c2, -.45)}"/>
          <path d="M170 330 C170 300 180 290 196 288" fill="none" stroke="#fff" stroke-width="5" opacity=".22" stroke-linecap="round"/>` }),
    laptopbag: (c1, c2, id) => ({ defs: grad('b' + id, c1, .2, -.25),
      g: `${ln(shade(c1, -.4), 22, 'M222 214 C222 130 378 130 378 214')}
          <rect x="96" y="204" width="408" height="262" rx="42" fill="url(#b${id})"/>
          <path d="M96 246 C96 222 114 204 138 204 H462 C486 204 504 222 504 246 V300 H96Z" fill="${shade(c1, -.16)}"/>
          <rect x="268" y="272" width="64" height="58" rx="12" fill="${c2}"/><rect x="284" y="288" width="32" height="26" rx="8" fill="${shade(c2, -.35)}"/>
          <rect x="130" y="338" width="340" height="96" rx="26" fill="${shade(c1, -.14)}"/>${ln(shade(c1, .35), 6, 'M150 386 H450')}
          <circle cx="112" cy="236" r="12" fill="none" stroke="${shade(c1, .5)}" stroke-width="6"/><circle cx="488" cy="236" r="12" fill="none" stroke="${shade(c1, .5)}" stroke-width="6"/>` }),
    sleeve: (c1, c2, id) => ({ defs: grad('b' + id, c1, .25, -.2),
      g: `<g transform="rotate(-8 300 300)"><rect x="110" y="170" width="380" height="270" rx="34" fill="url(#b${id})"/>
          <rect x="110" y="170" width="380" height="64" rx="30" fill="${shade(c1, -.15)}"/>${ln(c2, 8, 'M150 234 H450')}
          <rect x="146" y="262" width="308" height="140" rx="22" fill="${shade(c1, .1)}" opacity=".5"/>
          <rect x="268" y="204" width="64" height="14" rx="7" fill="${c2}"/>
          <rect x="248" y="296" width="104" height="56" rx="14" fill="${shade(c1, -.25)}"/></g>` }),
    duffel: (c1, c2, id) => ({ defs: grad('b' + id, c1, .22, -.25),
      g: `${ln(shade(c1, -.4), 18, 'M200 270 C200 170 400 170 400 270')}${ln(shade(c1, -.4), 18, 'M236 270 C236 196 364 196 364 270')}
          <rect x="84" y="250" width="432" height="196" rx="84" fill="url(#b${id})"/>
          <rect x="130" y="250" width="340" height="30" rx="15" fill="${shade(c1, -.2)}"/>${ln(shade(c1, -.5), 5, 'M150 268 H450')}
          <rect x="96" y="330" width="86" height="96" rx="36" fill="${shade(c1, -.16)}"/><rect x="418" y="330" width="86" height="96" rx="36" fill="${shade(c1, -.16)}"/>
          <rect x="210" y="320" width="180" height="70" rx="22" fill="${c2}"/>${ln(shade(c2, -.35), 6, 'M232 355 H368')}
          <path d="M126 300 C140 280 170 270 196 270" fill="none" stroke="#fff" stroke-width="5" opacity=".22" stroke-linecap="round"/>` }),
    trolley: (c1, c2, id) => { let r = ''; for (let i = 0; i < 6; i++) r += `<rect x="${222 + i * 30}" y="196" width="10" height="236" rx="5" fill="${shade(c1, -.22)}"/>`;
      return { defs: grad('b' + id, c1, .3, -.2, false),
      g: `<rect x="236" y="56" width="10" height="100" rx="5" fill="${shade(c1, -.35)}"/><rect x="354" y="56" width="10" height="100" rx="5" fill="${shade(c1, -.35)}"/><rect x="226" y="40" width="148" height="26" rx="13" fill="${shade(c1, -.5)}"/>
          <rect x="176" y="150" width="248" height="312" rx="48" fill="url(#b${id})"/>${r}
          <rect x="176" y="150" width="248" height="312" rx="48" fill="none" stroke="${shade(c1, .4)}" stroke-width="3" opacity=".55"/>
          <rect x="286" y="150" width="28" height="22" rx="8" fill="${shade(c1, -.5)}"/><rect x="226" y="276" width="148" height="46" rx="12" fill="${c2}" opacity=".95"/>
          <circle cx="220" cy="480" r="16" fill="#1a1f26"/><circle cx="380" cy="480" r="16" fill="#1a1f26"/><circle cx="220" cy="480" r="6" fill="#aab2bd"/><circle cx="380" cy="480" r="6" fill="#aab2bd"/>` }; },
    handbag: (c1, c2, id) => ({ defs: grad('b' + id, c1, .3, -.2),
      g: `${ln(shade(c1, -.45), 18, 'M206 252 C190 120 410 120 394 252')}
          <path d="M150 252 H450 L486 440 C488 458 474 468 458 468 H142 C126 468 112 458 114 440Z" fill="url(#b${id})"/>
          <path d="M150 252 H450 L458 296 C390 330 210 330 142 296Z" fill="${shade(c1, -.16)}"/>
          <path d="M150 252 H450" stroke="${shade(c1, -.5)}" stroke-width="5"/>
          ${ln(shade(c1, .45), 4, 'M168 330 L152 440 M432 330 L448 440')}
          <circle cx="300" cy="312" r="18" fill="${c2}"/><circle cx="300" cy="312" r="7" fill="${shade(c2, -.4)}"/>
          <path d="M160 340 C170 330 190 326 204 328" fill="none" stroke="#fff" stroke-width="5" opacity=".25" stroke-linecap="round"/>` }),
    tote: (c1, c2, id) => ({ defs: grad('b' + id, c1, .3, -.15),
      g: `${ln(shade(c1, -.4), 16, 'M210 240 C210 100 280 100 280 240')}${ln(shade(c1, -.4), 16, 'M320 240 C320 100 390 100 390 240')}
          <path d="M146 232 H454 L440 466 H160Z" fill="url(#b${id})"/>
          <rect x="146" y="232" width="308" height="30" fill="${shade(c1, -.14)}"/>
          <rect x="196" y="316" width="208" height="92" rx="14" fill="${c2}" opacity=".92"/>${ln(shade(c2, -.4), 6, 'M222 346 H378 M222 372 H336')}
          <path d="M160 270 L168 440" fill="none" stroke="#fff" stroke-width="5" opacity=".18" stroke-linecap="round"/>` }),
    waistpack: (c1, c2, id) => ({ defs: grad('b' + id, c1, .22, -.25),
      g: `<rect x="40" y="318" width="140" height="44" rx="12" fill="${shade(c1, -.35)}"/><rect x="420" y="318" width="140" height="44" rx="12" fill="${shade(c1, -.35)}"/>
          <rect x="116" y="232" width="368" height="210" rx="100" fill="url(#b${id})"/>
          <path d="M150 300 C200 276 400 276 450 300" fill="none" stroke="${shade(c1, -.5)}" stroke-width="6" stroke-linecap="round"/>
          <rect x="190" y="332" width="220" height="74" rx="30" fill="${shade(c1, -.16)}"/>${ln(c2, 7, 'M214 368 H386')}
          <rect x="268" y="258" width="64" height="26" rx="12" fill="${c2}"/><rect x="164" y="316" width="22" height="32" rx="6" fill="${shade(c1, -.5)}"/>` }),
    rucksack: (c1, c2, id) => ({ defs: grad('b' + id, c1, .2, -.25),
      g: `<rect x="188" y="470" width="224" height="34" rx="17" fill="${c2}"/>
          <rect x="142" y="290" width="62" height="150" rx="28" fill="${shade(c1, -.2)}"/><rect x="396" y="290" width="62" height="150" rx="28" fill="${shade(c1, -.2)}"/>
          <rect x="172" y="120" width="256" height="352" rx="74" fill="url(#b${id})"/>
          <path d="M160 190 C160 110 440 110 440 190 V220 H160Z" fill="${shade(c1, -.16)}"/>${ln(shade(c1, .4), 5, 'M190 220 H410')}
          <rect x="270" y="190" width="60" height="44" rx="10" fill="${c2}"/>
          <rect x="204" y="300" width="192" height="124" rx="40" fill="${shade(c1, -.16)}"/>${ln(c2, 7, 'M228 332 H372')}
          <rect x="176" y="140" width="22" height="270" rx="11" fill="${shade(c1, -.4)}" opacity=".7"/><rect x="402" y="140" width="22" height="270" rx="11" fill="${shade(c1, -.4)}" opacity=".7"/>` }),
    kidbag: (c1, c2, id) => ({ defs: grad('b' + id, c1, .3, -.15),
      g: `${ln(shade(c1, -.35), 16, 'M250 124 C250 84 350 84 350 124')}
          <rect x="168" y="120" width="264" height="350" rx="110" fill="url(#b${id})"/>
          <rect x="204" y="300" width="192" height="130" rx="52" fill="${c2}"/>${ln(shade(c2, -.4), 7, 'M226 330 H374')}
          <path d="M300 342 l10 21 23 3 -17 16 5 23 -21 -11 -21 11 5 -23 -17 -16 23 -3z" fill="#fff" opacity=".9" transform="translate(0 6) scale(.9) translate(33 40)"/>
          <circle cx="262" cy="206" r="16" fill="#fff"/><circle cx="338" cy="206" r="16" fill="#fff"/><circle cx="266" cy="208" r="7" fill="#1d1f24"/><circle cx="334" cy="208" r="7" fill="#1d1f24"/>
          <path d="M276 244 Q300 262 324 244" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>
          <rect x="146" y="260" width="30" height="120" rx="15" fill="${shade(c1, -.3)}"/><rect x="424" y="260" width="30" height="120" rx="15" fill="${shade(c1, -.3)}"/>` })
  });

  /* ---------- 2. the bag catalogue ---------- */
  const C = { bk: ['Black', '#1d1f24'], wh: ['White', '#eef0f2'], nv: ['Navy', '#1f3a68'], rd: ['Red', '#d6342b'], bl: ['Blue', '#2a6fd6'], gr: ['Grey', '#7b8591'], tn: ['Tan', '#b27a45'], br: ['Brown', '#6b4a2b'], gn: ['Green', '#2f8f63'], or: ['Orange', '#f08a24'], pk: ['Pink', '#e57fa0'], yl: ['Yellow', '#f2c230'], mr: ['Maroon', '#7a1f33'], sb: ['Sky blue', '#6fb7e8'], ol: ['Olive', '#6b7a3a'], bg: ['Beige', '#d9c7a5'], pu: ['Purple', '#7b5cc4'], tl: ['Teal', '#1f9aa0'], lm: ['Lime', '#a6d03c'], cr: ['Cream', '#f1e6cf'], gd: ['Gold', '#d4a437'] };
  const T = {
    backpack: { label: 'Backpacks', one: 'Backpack', kind: 'backpack', pill: 'Backpacks', tag: 'Roomy, padded and ready for college or office', mat: ['Water-resistant polyester', 'Ripstop nylon', 'Heavy-duty polyester'], comp: ['2 main compartments, padded laptop pocket, front organiser', '3 compartments with padded laptop sleeve and bottle pockets'], strap: 'Padded, adjustable shoulder straps with back padding',
      hi: ['Padded laptop compartment protects your laptop from bumps', 'Cushioned straps and breathable back panel for long commutes', 'Multiple pockets keep chargers, bottle and documents organised', 'Strong zips and stitching made for daily use'],
      desc: ['The {n} is an everyday backpack with a dedicated laptop pocket and enough room for books, lunch and a jacket.', 'Padded straps and a cushioned back panel spread the weight evenly, so it stays comfortable even when it is full.'], who: 'students and professionals who carry a laptop and a full day’s things' },
    laptop: { label: 'Laptop bags & sleeves', one: 'Laptop bag', kind: 'laptopbag', pill: 'Laptop bags', tag: 'Padded protection for your laptop on the move', mat: ['Water-resistant polyester', 'Genuine leather', 'Neoprene and nylon'], comp: ['Padded laptop compartment, document pocket, accessory organiser', 'Padded main compartment with front zip pocket'], strap: 'Top handle and detachable shoulder strap',
      hi: ['Thick padding absorbs knocks and drops', 'Fits your laptop snugly — no sliding around', 'Pockets for charger, mouse, documents and pens', 'Slim profile slips into a bigger bag or fits under a seat'],
      desc: ['The {n} keeps your laptop safe between home, office and café.', 'Soft padding cushions the laptop, while the slim shape and handy pockets keep chargers and papers close.'], who: 'anyone who wants to protect a laptop — as a standalone bag or inside a backpack' },
    sling: { label: 'Side & sling bags', one: 'Sling bag', kind: 'sidebag', pill: 'Side & sling bags', tag: 'Compact crossbody carry for the things you need', mat: ['Water-resistant polyester', 'Nylon', 'Faux leather', 'Genuine leather'], comp: ['Main zip compartment, front pocket, hidden back pocket', '2 compartments with a quick-access front zip'], strap: 'Adjustable crossbody strap with padded section',
      hi: ['Crossbody strap keeps hands free and the bag close to you', 'Fits phone, wallet, keys, earbuds and a small bottle', 'Hidden back pocket for cards and cash', 'Slim, light design for travel, college and city days'],
      desc: ['The {n} is a compact side bag for days when a backpack is too much.', 'The adjustable strap sits across the body, and the zipped pockets keep your phone, wallet and keys secure.'], who: 'people who want light, hands-free carry for commutes, travel and weekends' },
    duffel: { label: 'Duffel & gym bags', one: 'Duffel bag', kind: 'duffel', pill: 'Duffel & gym', tag: 'Roomy carry for the gym, sports and short trips', mat: ['Water-resistant polyester', 'Ripstop nylon', 'Tough PVC-coated fabric'], comp: ['Large main compartment, shoe pocket, side zip pockets', 'Main compartment with wet-clothes pocket and side pockets'], strap: 'Dual handles and detachable shoulder strap',
      hi: ['Large main space for clothes, towel and gear', 'Separate shoe or wet-clothes compartment', 'Tough fabric and strong handles', 'Detachable strap for easy carrying'],
      desc: ['The {n} is a roomy duffel for the gym, the field and weekend trips.', 'A separate pocket keeps shoes or damp clothes away from the rest, and the strong handles and strap make it easy to carry.'], who: 'gym-goers, sports players and weekend travellers' },
    travel: { label: 'Trolley bags & luggage', one: 'Trolley bag', kind: 'trolley', pill: 'Trolleys & luggage', tag: 'Smooth-rolling luggage with a secure lock', mat: ['Hard-shell polycarbonate', 'Hard-shell ABS + polycarbonate', 'Lightweight polypropylene'], comp: ['Dual-compartment interior with cross straps and zip divider', 'Interior with tie-down straps and a zipped organiser'], strap: 'Telescopic handle, top and side carry handles',
      hi: ['Four 360° spinner wheels glide through airports and railway stations', 'Combination lock (TSA on select models) for peace of mind', 'Tough hard shell protects against drops and rain', 'Telescopic handle with several height positions'],
      desc: ['The {n} rolls smoothly on four spinner wheels and keeps your things protected on flights and train trips.', 'The tough shell resists scuffs and splashes, and the organised interior makes packing and unpacking easier.'], who: 'frequent flyers and holiday travellers — cabin sizes fit most airline overhead bins' },
    trek: { label: 'Trekking rucksacks', one: 'Rucksack', kind: 'rucksack', pill: 'Trek & hike', tag: 'Load-carrying comfort for treks and long trips', mat: ['Ripstop nylon', 'Water-repellent polyester', 'Heavy-duty nylon'], comp: ['Main compartment, top lid pocket, side bottle pockets, sleeping-bag zip', 'Top-loading main compartment with lid and side pockets'], strap: 'Padded shoulder straps, waist belt and chest strap',
      hi: ['Padded waist belt moves the load to your hips', 'Rain cover keeps the contents dry in a downpour', 'Side pockets for bottles and quick-grab items', 'Ventilated back panel for hot-weather trails'],
      desc: ['The {n} is built to carry real loads on multi-day treks and long trips.', 'The padded waist belt and chest strap spread the weight, and the rain cover and tough fabric handle bad weather.'], who: 'trekkers, backpackers and anyone carrying a heavy load over distance' },
    handbag: { label: 'Handbags', one: 'Handbag', kind: 'handbag', pill: 'Handbags', tag: 'A polished everyday carry with room for essentials', mat: ['Faux leather', 'Genuine leather', 'Textured vegan leather'], comp: ['Main zip compartment, inner zip pocket, 2 slip pockets', 'Two compartments with a central zip divider'], strap: 'Dual top handles and detachable sling strap',
      hi: ['Roomy interior fits phone, wallet, makeup pouch and a small tablet', 'Dual handles plus a detachable strap for two ways to carry', 'Inner zip pocket keeps valuables safe', 'Structured shape that goes with work, parties and weekends'],
      desc: ['The {n} is a structured handbag that looks good at work and out of it.', 'Inside there is a zipped pocket and slip pockets for the little things, and the detachable strap lets you carry it by hand or on the shoulder.'], who: 'women who want one good-looking, practical bag for work and everyday outings' },
    tote: { label: 'Totes', one: 'Tote bag', kind: 'tote', pill: 'Totes', tag: 'Open, roomy and easy to grab', mat: ['Cotton canvas', 'Faux leather', 'Jute', 'Genuine leather'], comp: ['Open main compartment, inner zip pocket, 2 slip pockets', 'Large open compartment with magnetic snap'], strap: 'Dual shoulder handles',
      hi: ['Wide opening — easy to reach in and find things', 'Roomy enough for a laptop, notebook and lunch', 'Comfortable shoulder handles', 'Light, simple and goes with everything'],
      desc: ['The {n} is a simple, roomy tote for work, college and the market.', 'The wide opening makes it easy to get to your things, and the sturdy handles sit comfortably on the shoulder.'], who: 'anyone who wants a light, easy bag for work, college and errands' },
    waist: { label: 'Waist packs', one: 'Waist pack', kind: 'waistpack', pill: 'Waist packs', tag: 'Hands-free storage for walks, rides and travel', mat: ['Water-resistant polyester', 'Nylon', 'Ripstop fabric'], comp: ['Main zip compartment and front pocket', 'Two zipped pockets and a hidden back pocket'], strap: 'Adjustable waist strap with quick-release buckle',
      hi: ['Hands-free carry for phone, keys, wallet and earbuds', 'Adjustable belt fits waists from small to large', 'Splash-resistant fabric', 'Slim enough to wear under a jacket'],
      desc: ['The {n} keeps your essentials at your waist — ideal for walks, rides and busy travel days.', 'The adjustable belt stays put as you move, and zipped pockets keep everything safe.'], who: 'walkers, cyclists, travellers and festival-goers' },
    school: { label: 'Kids’ school bags', one: 'School bag', kind: 'kidbag', pill: 'Kids’ school bags', tag: 'Light, bright and made for small shoulders', mat: ['Water-resistant polyester', 'Tough nylon', 'Soft-touch polyester'], comp: ['Two compartments, front pocket and bottle pocket', 'Main compartment, front pocket and side bottle pocket'], strap: 'Padded, adjustable shoulder straps with chest strap',
      hi: ['Light bag that does not weigh down small shoulders', 'Padded back and straps for comfort', 'Bottle pocket and front pocket for snacks and stationery', 'Reflective detail and bright colours for visibility'],
      desc: ['The {n} is a bright, light school bag built for little backs.', 'Padded straps and a cushioned back keep it comfortable, and the pockets hold books, a tiffin and a water bottle.'], who: 'school-going kids — pick a size that fits their back and does not hang below the hips' }
  };
  const FEAT = { w: 'Water-resistant', u: 'USB charging port', a: 'Anti-theft', r: 'Rain cover', l: 'Lock included', e: 'Expandable' };
  const WHO_T = { men: 'Men', women: 'Women', kids: 'Kids', unisex: 'Unisex' };
  const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  const rnd = (seed, n) => { let t = (hash(seed) + n * 0x6D2B79F5) >>> 0; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const pick = (a, seed, n) => a[Math.floor(rnd(seed, n) * a.length)];
  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const capBand = c => c <= 0 ? null : c < 15 ? 'Under 15 L' : c < 25 ? '15–25 L' : c < 40 ? '25–40 L' : '40 L & above';
  const LAPS = [13, 14, 15.6, 17];

  // [brand, model, type, who (m w k u), litres, laptop inches (0 = none), features, price, % off, 'main/accent']
  const ROWS = [
    /* backpacks */
    ['Wildcraft', 'Aero 2 Backpack', 'backpack', 'u', 32, 15.6, 'wr', 1799, 35, 'nv/or'], ['Wildcraft', 'Trailblazer', 'backpack', 'u', 28, 15.6, 'w', 1499, 40, 'bk/lm'],
    ['American Tourister', 'Fizz Backpack', 'backpack', 'u', 32, 15.6, 'w', 1499, 45, 'bl/or'], ['American Tourister', 'Citi Pro', 'backpack', 'u', 26, 15.6, 'wu', 2799, 30, 'gr/yl'],
    ['Skybags', 'Footloose Zed', 'backpack', 'u', 30, 15.6, 'wr', 1299, 48, 'bk/rd'], ['Skybags', 'Astro 03', 'backpack', 'u', 27, 15.6, 'w', 1199, 50, 'nv/lm'],
    ['Safari', 'Ray Backpack', 'backpack', 'u', 30, 15.6, 'w', 1099, 55, 'rd/bk'], ['Safari', 'Pro Anti-theft', 'backpack', 'u', 25, 15.6, 'wua', 1799, 45, 'bk/or'],
    ['Puma', 'Phase Backpack', 'backpack', 'u', 22, 14, '', 1299, 45, 'bk/wh'], ['Adidas', 'Classic Backpack', 'backpack', 'u', 25, 15.6, '', 1999, 25, 'nv/wh'],
    ['Nike', 'Brasilia 9.5', 'backpack', 'u', 24, 15.6, 'w', 2495, 20, 'bk/wh'], ['Fastrack', 'Ladies Backpack', 'backpack', 'w', 18, 13, '', 1099, 40, 'pk/yl'],
    ['Lavie', 'Women Backpack', 'backpack', 'w', 16, 13, '', 1699, 45, 'pu/gd'], ['Tommy Hilfiger', 'Dobby Backpack', 'backpack', 'u', 25, 15.6, 'w', 3299, 35, 'nv/rd'],
    ['Mokobara', 'The Transit Backpack', 'backpack', 'u', 25, 15.6, 'wua', 4999, 10, 'gr/or'], ['Nasher Miles', 'Hunter Backpack', 'backpack', 'u', 30, 15.6, 'wu', 1999, 40, 'bk/gr'],
    ['Aristocrat', 'Slate Backpack', 'backpack', 'u', 28, 15.6, 'w', 999, 50, 'nv/gr'], ['Gear', 'Campus Backpack', 'backpack', 'u', 25, 15.6, 'w', 799, 50, 'bl/yl'],
    ['F Gear', 'Defender Backpack', 'backpack', 'u', 32, 15.6, 'wua', 1499, 45, 'bk/gn'], ['Targus', 'Urban Backpack', 'backpack', 'u', 22, 15.6, 'wa', 2999, 20, 'gr/bk'],
    ['HP', 'Prelude Backpack', 'backpack', 'u', 22, 15.6, 'w', 1499, 30, 'bk/bl'], ['Dell', 'Essential Backpack', 'backpack', 'u', 20, 15.6, 'w', 1999, 25, 'bk/gr'],
    ['Lenovo', 'Urban Backpack', 'backpack', 'u', 20, 15.6, 'w', 1299, 35, 'gr/bk'],
    /* laptop bags and sleeves */
    ['Dell', 'Pro Briefcase 15', 'laptop', 'm', 0, 15.6, 'w', 3999, 25, 'bk/or'], ['HP', 'Executive Messenger', 'laptop', 'u', 0, 15.6, 'w', 1999, 35, 'bk/gr'],
    ['Lenovo', 'Laptop Sleeve 14"', 'laptop', 'u', 0, 14, 'w', 799, 40, 'gr/yl'], ['Targus', 'Pulse Messenger', 'laptop', 'u', 0, 15.6, 'w', 2999, 20, 'bk/bl'],
    ['Wildcraft', 'Laptop Sleeve 15.6"', 'laptop', 'u', 0, 15.6, 'w', 899, 45, 'nv/or'], ['American Tourister', 'Cross Laptop Bag', 'laptop', 'm', 0, 15.6, 'w', 1499, 45, 'br/gd'],
    ['Hidesign', 'Leather Laptop Bag', 'laptop', 'm', 0, 15.6, '', 8995, 20, 'br/gd'], ['Tommy Hilfiger', 'Messenger Bag', 'laptop', 'm', 0, 15.6, 'w', 3999, 30, 'nv/rd'],
    ['Mokobara', 'The Laptop Sleeve 13"', 'laptop', 'u', 0, 13, 'w', 1999, 15, 'gr/or'], ['Da Milano', 'Leather Briefcase', 'laptop', 'm', 0, 15.6, '', 5999, 25, 'tn/gd'],
    ['Caprese', 'Laptop Work Bag', 'laptop', 'w', 0, 15.6, '', 2499, 45, 'bk/gd'], ['Amazon Basics', 'Laptop Sleeve 13"', 'laptop', 'u', 0, 13, '', 599, 30, 'gr/bl'],
    /* side and sling bags */
    ['Wildcraft', 'Sling Bag Pro', 'sling', 'u', 6, 0, 'w', 799, 40, 'bk/or'], ['Skybags', 'Crossbody Sling', 'sling', 'u', 5, 0, '', 699, 45, 'nv/lm'],
    ['Puma', 'Phase Sling', 'sling', 'u', 4, 0, '', 999, 45, 'bk/wh'], ['Adidas', 'Linear Sling', 'sling', 'u', 3, 0, '', 1199, 30, 'bk/wh'],
    ['Nike', 'Heritage Crossbody', 'sling', 'u', 4, 0, 'w', 1695, 20, 'gr/or'], ['Fastrack', 'Men Sling Bag', 'sling', 'm', 5, 0, '', 899, 40, 'br/gd'],
    ['Lavie', 'Women Sling', 'sling', 'w', 4, 0, '', 1499, 50, 'pk/gd'], ['Caprese', 'Sling Bag Women', 'sling', 'w', 3, 0, '', 1799, 45, 'mr/gd'],
    ['Baggit', 'Crossbody Women', 'sling', 'w', 3, 0, '', 1499, 45, 'bg/gd'], ['Hidesign', 'Leather Crossbody', 'sling', 'u', 4, 0, '', 4995, 20, 'tn/gd'],
    ['Wildcraft', 'Anti-theft Sling', 'sling', 'u', 8, 0, 'wua', 1299, 35, 'gr/lm'],
    /* duffels and gym bags */
    ['Wildcraft', 'Duffle 45', 'duffel', 'u', 45, 0, 'w', 1799, 40, 'bl/or'], ['Skybags', 'Gym Duffle', 'duffel', 'u', 32, 0, 'w', 1299, 45, 'bk/rd'],
    ['Puma', 'Team Duffel', 'duffel', 'u', 35, 0, '', 1499, 40, 'nv/or'], ['Adidas', 'Tiro Duffel', 'duffel', 'u', 40, 0, 'w', 2999, 25, 'bk/wh'],
    ['Nike', 'Gym Club Duffel', 'duffel', 'u', 30, 0, 'w', 2995, 20, 'bk/or'], ['Quechua', 'Travel Duffel 60 L', 'duffel', 'u', 60, 0, 'w', 2499, 30, 'gr/gn'],
    ['Safari', 'Roll Duffle', 'duffel', 'u', 50, 0, 'w', 1699, 50, 'bl/yl'],
    /* trolleys and luggage */
    ['American Tourister', 'Linex Cabin 55 cm', 'travel', 'u', 38, 0, 'l', 5299, 45, 'bl/wh'], ['American Tourister', 'Curio Check-in 79 cm', 'travel', 'u', 100, 0, 'le', 8999, 50, 'gr/or'],
    ['Skybags', 'Trooper Cabin', 'travel', 'u', 35, 0, 'l', 3499, 50, 'gr/or'], ['Safari', 'Thorium Cabin', 'travel', 'u', 40, 0, 'l', 2999, 55, 'rd/wh'],
    ['VIP', 'Skyline Cabin', 'travel', 'u', 38, 0, 'l', 3299, 50, 'nv/wh'], ['Samsonite', 'Upscale Cabin', 'travel', 'u', 38, 0, 'l', 9999, 35, 'sb/wh'],
    ['Nasher Miles', 'Istanbul Check-in', 'travel', 'u', 90, 0, 'l', 5999, 45, 'tl/wh'], ['Mokobara', 'The Cabin', 'travel', 'u', 37, 0, 'le', 9499, 10, 'gr/or'],
    ['Aristocrat', 'Airstream Cabin', 'travel', 'u', 38, 0, 'l', 2799, 55, 'bk/rd'],
    /* trekking rucksacks */
    ['Wildcraft', 'Rucksack 55', 'trek', 'u', 55, 0, 'wr', 3299, 40, 'ol/or'], ['Quechua', 'MH100 Trek 50 L', 'trek', 'u', 50, 0, 'wr', 3999, 20, 'gn/or'],
    ['Wildcraft', 'Trek Pro 75', 'trek', 'u', 75, 0, 'wr', 4999, 40, 'rd/bk'], ['Skybags', 'Trek 60 L', 'trek', 'u', 60, 0, 'wr', 2999, 50, 'gr/or'],
    ['Safari', 'Rover 40 L', 'trek', 'u', 40, 0, 'wr', 2299, 50, 'bl/or'],
    /* handbags */
    ['Lavie', 'Betula Satchel', 'handbag', 'w', 10, 0, '', 2499, 50, 'rd/gd'], ['Caprese', 'Pia Tote Satchel', 'handbag', 'w', 12, 13, '', 3299, 45, 'tn/gd'],
    ['Baggit', 'Boho Handbag', 'handbag', 'w', 10, 0, '', 2199, 50, 'pk/gd'], ['Hidesign', 'Leather Satchel', 'handbag', 'w', 8, 0, '', 6995, 20, 'br/gd'],
    ['Da Milano', 'Leather Handbag', 'handbag', 'w', 9, 0, '', 5999, 25, 'mr/gd'], ['Lino Perros', 'Faux Leather Handbag', 'handbag', 'w', 10, 0, '', 1899, 55, 'bk/gd'],
    ['Fastrack', 'Women Handbag', 'handbag', 'w', 8, 0, '', 1299, 45, 'pu/gd'],
    /* totes */
    ['Lavie', 'Canvas Tote', 'tote', 'w', 14, 13, '', 1299, 50, 'cr/nv'], ['Caprese', 'Large Tote', 'tote', 'w', 18, 15.6, '', 2799, 45, 'bk/gd'],
    ['Baggit', 'Jute Tote', 'tote', 'w', 12, 0, '', 999, 40, 'bg/gn'], ['Wildcraft', 'Everyday Tote', 'tote', 'u', 16, 13, 'w', 1199, 40, 'ol/or'],
    ['Hidesign', 'Leather Tote', 'tote', 'w', 16, 15.6, '', 5995, 20, 'tn/br'], ['Fastrack', 'Printed Tote', 'tote', 'w', 12, 0, '', 799, 40, 'pk/yl'],
    /* waist packs */
    ['Puma', 'Phase Waist Bag', 'waist', 'u', 2, 0, '', 699, 45, 'bk/lm'], ['Adidas', 'Classic Waist Bag', 'waist', 'u', 2, 0, '', 999, 35, 'bk/wh'],
    ['Wildcraft', 'Hip Pack', 'waist', 'u', 3, 0, 'w', 699, 40, 'gr/or'], ['Skybags', 'Waist Pouch', 'waist', 'u', 2, 0, '', 599, 50, 'nv/or'],
    ['Nike', 'Heritage Hip Pack', 'waist', 'u', 3, 0, '', 1295, 20, 'bk/wh'],
    /* kids' school bags */
    ['Skybags', 'Kids School Bag 24 L', 'school', 'k', 24, 0, 'w', 1099, 50, 'pk/yl'], ['American Tourister', 'Kids Backpack 18 L', 'school', 'k', 18, 0, 'w', 999, 45, 'bl/or'],
    ['Wildcraft', 'Junior School Bag', 'school', 'k', 22, 0, 'w', 1099, 45, 'gn/or'], ['Puma', 'Kids Backpack', 'school', 'k', 14, 0, '', 999, 45, 'rd/bk'],
    ['Adidas', 'Kids Classic Backpack', 'school', 'k', 16, 0, '', 1599, 30, 'nv/wh'], ['Nike', 'Kids Elemental', 'school', 'k', 20, 0, 'w', 1995, 20, 'bk/or'],
    ['Safari', 'Junior Backpack', 'school', 'k', 20, 0, 'w', 799, 55, 'bl/yl'], ['Gear', 'School Bag Kids', 'school', 'k', 22, 0, 'w', 599, 50, 'pk/pu']
  ];
  const EXISTING = { 'american-tourister-backpack': ['backpack', 'u', 30, 15.6, 'wu'], 'skybags-brat-backpack': ['backpack', 'u', 28, 15.6, 'w'] };

  const whoList = w => w === 'u' ? ['men', 'women'] : w === 'm' ? ['men'] : w === 'w' ? ['women'] : ['kids'];
  const setShop = (p, type, who, cap, lap, feats) => { p.cat = 'bags'; p.shop = { type, who: whoList(who), cap, lap, feats: feats.split('').map(k => FEAT[k]), unisex: who === 'u' }; };
  const build = row => {
    const [brand, model, type, who, cap, lap, feats, price, offPct, cc] = row;
    const t = T[type], [a, b] = cc.split('/'), A1 = C[a], A2 = C[b];
    const id = slug(brand + ' ' + model) + '-' + type;
    if (P.some(x => x.id === id)) return;
    const mrp = Math.max(price + 50, Math.round(price / (1 - offPct / 100) / 100) * 100 - 5);
    const rating = Math.round((3.9 + rnd(id, 1) * .75) * 10) / 10, reviews = Math.round(80 + Math.pow(rnd(id, 2), 2.2) * 26000);
    const bought = reviews > 15000 ? '10K+' : reviews > 6000 ? '5K+' : reviews > 2500 ? '2K+' : reviews > 900 ? '1K+' : reviews > 350 ? '500+' : '100+';
    const stock = rnd(id, 3) < .12 ? 3 + Math.floor(rnd(id, 4) * 7) : 14 + Math.floor(rnd(id, 4) * 70);
    const kind = type === 'laptop' && /sleeve/i.test(model) ? 'sleeve' : t.kind;
    const others = ['bk', 'nv', 'gr', 'bl', 'rd', 'gn', 'br'].filter(k => k !== a), o1 = C[pick(others, id, 8)], o2 = C[pick(others.filter(k => C[k] !== o1), id, 9)];
    const colors = [`${A1[0]} / ${A2[0]}`, `${o1[0]} / ${A2[0]}`, `${o2[0]} / ${A1[0]}`];
    const wt = type === 'travel' ? (cap > 60 ? 4.4 : 2.6) : type === 'duffel' ? 0.8 + cap / 100 : type === 'trek' ? 1.1 + cap / 90 : type === 'laptop' ? 0.4 + (lap || 13) / 40 : type === 'waist' ? 0.2 : type === 'sling' ? 0.3 : type === 'school' ? 0.5 : 0.7 + cap / 80;
    const material = pick(t.mat, id, 10), fl = feats.split('').map(k => FEAT[k]);
    const whoT = who === 'u' ? 'Unisex' : who === 'm' ? 'Men' : who === 'w' ? 'Women' : 'Kids';
    const p = {
      id, brand, name: model, cat: 'bags', badge: offPct >= 35 ? 'Deal' : rating >= 4.4 ? 'Best seller' : 'New', home: false,
      title: `${model} ${whoT === 'Unisex' ? '' : (whoT === 'Kids' ? 'Kids’ ' : whoT + '’s ')}${t.one}${cap ? ` (${cap} L)` : ''} — ${t.tag}`.replace(/\s+/g, ' '),
      alt: `${brand} ${model} ${t.one.toLowerCase()}`, price, mrp, rating, reviews, bought, stock,
      photos: ['a', 'b', 'c'], fallback: 'backpack', art: { kind, c1: A1[1], c2: A2[1] }, colors,
      highlights: t.hi, desc: t.desc.map(s => s.replace('{n}', `${brand} ${model}`)),
      who: `${whoT === 'Unisex' ? 'Men and women' : whoT} — ${t.who}.`
    };
    setShop(p, type, who, cap, lap, feats);
    const lapT = lap ? `Up to ${lap} in` : 'No dedicated laptop pocket';
    p.specs = Object.assign({ Brand: brand, Model: model, Type: t.one, 'Suitable for': whoT, Material: material }, cap ? { Capacity: `${cap} L` } : {}, { 'Laptop fit': lapT, Compartments: pick(t.comp, id, 11), 'Carry': t.strap, Weight: `${wt.toFixed(1)} kg`, Warranty: type === 'travel' ? '3 years manufacturer warranty' : '1 year manufacturer warranty' });
    p.specGroups = {
      'Size & capacity': Object.assign({}, cap ? { Capacity: `${cap} L (${capBand(cap)})` } : {}, { 'Laptop fit': lapT, Weight: `${wt.toFixed(1)} kg` }),
      Materials: { 'Outer material': material, Lining: 'Polyester lining', Hardware: 'Metal zips with pull tabs' },
      'Design & features': { Type: t.one, Compartments: pick(t.comp, id, 11), Carry: t.strap, Features: fl.length ? fl.join(', ') : 'Everyday essentials' },
      General: { Brand: brand, Model: model, Colours: colors.join(', '), Warranty: type === 'travel' ? '3 years manufacturer warranty' : '1 year manufacturer warranty' }
    };
    P.push(p);
  };
  ROWS.forEach(build);
  P.forEach(p => { const e = EXISTING[p.id]; if (e && !p.shop) setShop(p, e[0], e[1], e[2], e[3], e[4]); });
  const BAGS = P.filter(p => p.shop);
  window.BAGS = BAGS;

  /* ---------- 3. the bags.html page ---------- */
  const TIPS = {
    backpack: ['Everyday and college backpacks, most with a laptop pocket', ['Pick litres by use: 18–25 L for college, 25–35 L for office plus gym', 'Check the laptop pocket size against your laptop’s screen size', 'Padded straps and a cushioned back matter more than extra pockets']],
    laptop: ['Briefcases, messengers and sleeves that protect a laptop', ['A sleeve goes inside another bag; a messenger or briefcase is a bag on its own', 'Match the size to your screen: 13", 14", 15.6" or 17"', 'Look for a raised edge so the laptop never touches the ground flat']],
    sling: ['Compact crossbody bags for the essentials', ['3–5 L holds a phone, wallet, keys and earbuds; 6–8 L adds a small bottle and charger', 'Anti-theft models hide the zip against your body', 'Wear it across the front in a crowd and at the back when walking']],
    duffel: ['Roomy bags for the gym, sports and weekend trips', ['30–40 L is right for the gym; 45–60 L works for a weekend away', 'A separate shoe or wet-clothes pocket keeps the rest of the bag fresh', 'A detachable strap makes a heavy bag far easier to carry']],
    travel: ['Cabin and check-in trolleys with spinner wheels', ['Cabin bags are about 55 cm; most Indian airlines allow 7 kg in the cabin', 'Hard shells protect better; soft shells stretch to fit more', 'Check the lock: TSA locks let airport staff open without breaking it']],
    trek: ['Rucksacks for treks, hikes and long trips', ['40–50 L suits a weekend trek; 55–75 L suits several days', 'A padded waist belt carries most of the load on your hips', 'Try it with weight in the shop — the back length should match yours']],
    handbag: ['Handbags and satchels for work and outings', ['Structured bags hold their shape; soft ones carry more', 'An inner zip pocket keeps valuables safe', 'A detachable strap gives you two ways to carry']],
    tote: ['Open totes for work, college and errands', ['Canvas and jute are light and easy; leather looks more polished', 'Choose one with a zip or snap if you carry valuables', 'A 15.6" laptop needs a bag around 16 L or more']],
    waist: ['Waist packs for walks, rides and travel', ['Wear it low on the hips for walking, higher for cycling', 'Splash-resistant fabric helps on rainy days', 'A quick-release buckle makes it easy to take off']],
    school: ['School bags sized for children', ['A school bag should weigh no more than about a tenth of a child’s weight when full', 'Look for padded straps and a padded back', 'Choose a bag that sits on the back and does not hang below the hips']]
  };
  const SHORT = { backpack: 'Backpack', laptop: 'Laptop bag', sling: 'Sling bag', duffel: 'Duffel', travel: 'Trolley', trek: 'Rucksack', handbag: 'Handbag', tote: 'Tote', waist: 'Waist pack', school: 'School bag' };
  const TYPE_ORDER = ['backpack', 'laptop', 'sling', 'duffel', 'travel', 'trek', 'handbag', 'tote', 'waist', 'school'];
  const find = k => BAGS.find(p => p.shop.type === k && !p.shop.unisex) || BAGS.find(p => p.shop.type === k);

  window.registerShop({
    page: 'bags', file: 'bags.html', mountId: 'bagPage', cat: 'bags', label: 'Bags', accent: '#ff9900',
    title: 'Bags — backpacks, laptop bags, side bags, luggage & more — Amazon.in Redesign Concept',
    items: BAGS, typeOf: p => p.shop.type, whoOf: p => p.shop.who,
    who: [['all', 'All bags'], ['men', 'Men'], ['women', 'Women'], ['kids', 'Kids']],
    types: TYPE_ORDER.map(k => ({ k, pill: T[k].pill, label: T[k].label, rep: (find(k) || {}).id, tips: TIPS[k] })),
    hero: { kick: 'Bags store', h1: 'Carry it your way.', lead: 'Backpacks, side bags, laptop bags, duffels, trolleys, handbags and school bags — filter by size, laptop fit and features.',
      stat: (items, brands) => `<b>${items.length}</b> bags · <b>${brands.length}</b> brands · from 2 L waist packs to 100 L luggage`,
      art: [find('backpack').id, find('sling').id, find('travel').id] },
    general: { h: 'All bags', p: 'Pick a type above, then narrow by capacity, laptop size, brand and features.', tips: ['Litres tell you how much fits: 20 L is a day, 40 L a weekend', 'Check the laptop pocket against your screen size', 'Water-resistant fabric and padded straps are worth paying a little extra for'] },
    facets: [
      { k: 'brand', label: 'Brand', get: p => [p.brand], search: true },
      { k: 'cap', label: 'Capacity', get: p => { const b = capBand(p.shop.cap); return b ? [b] : []; }, order: ['Under 15 L', '15–25 L', '25–40 L', '40 L & above'] },
      { k: 'lap', label: 'Fits a laptop of', get: p => p.shop.lap ? LAPS.filter(s => s <= p.shop.lap).map(s => s + '"') : [], order: LAPS.map(s => s + '"') },
      { k: 'feat', label: 'Features', get: p => p.shop.feats, order: Object.values(FEAT), open: false }
    ],
    priceRanges: [['any', 'Any price'], ['0-1000', 'Under ₹1,000'], ['1000-2000', '₹1,000 – ₹2,000'], ['2000-4000', '₹2,000 – ₹4,000'], ['4000-8000', '₹4,000 – ₹8,000'], ['8000-999999', '₹8,000 & above']],
    meta: p => [{ men: 'Men', women: 'Women', kids: 'Kids' }[p.shop.who[0]] && (p.shop.unisex ? 'Unisex' : { men: 'Men', women: 'Women', kids: 'Kids' }[p.shop.who[0]]), SHORT[p.shop.type], p.shop.cap ? p.shop.cap + ' L' : (p.shop.lap ? `Fits ${p.shop.lap}"` : '')],
    guide: { title: 'Choosing the right size', html: `<p>Litres show how much a bag holds. Match it to what you carry.</p><div class="fwguide__tabs"><details class="fwguide__d" open><summary>Capacity guide</summary><div class="fwguide__t"><table class="specs"><thead><tr><th>Capacity</th><th>Good for</th></tr></thead><tbody><tr><th scope="row">2–5 L</th><td>Phone, wallet, keys — waist packs and small slings</td></tr><tr><th scope="row">6–15 L</th><td>Daily carry plus a tablet or small bottle — slings, handbags, small totes</td></tr><tr><th scope="row">16–25 L</th><td>College or office day with a laptop</td></tr><tr><th scope="row">26–40 L</th><td>Office plus gym, or a one-night trip — large backpacks and cabin trolleys</td></tr><tr><th scope="row">40–75 L</th><td>Weekend trips and treks — duffels and rucksacks</td></tr><tr><th scope="row">75 L+</th><td>Check-in luggage for long holidays</td></tr></tbody></table></div></details><details class="fwguide__d"><summary>Laptop fit</summary><div class="fwguide__t"><table class="specs"><thead><tr><th>Screen size</th><th>Look for</th></tr></thead><tbody><tr><th scope="row">13"</th><td>"13 in" sleeves, slim totes, most backpacks</td></tr><tr><th scope="row">14"</th><td>"14 in" sleeves; "up to 15.6" bags also fit</td></tr><tr><th scope="row">15.6"</th><td>The most common size — "15.6 in" on the label</td></tr><tr><th scope="row">17"</th><td>Gaming and workstation laptops — check the label carefully</td></tr></tbody></table></div></details></div>` },
    note: 'Prices, ratings, capacities and stock are indicative sample content for this design concept — check the brand’s site before buying. Pictures are drawn in code.'
  });
})();