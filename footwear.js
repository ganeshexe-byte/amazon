/* ==========================================================
   footwear.js — the Footwear store: shoes, sandals, chappals
   for men, women and kids, filterable by who it is for and
   by age group.

   • Adds ~120 footwear products (sample prices/ratings).
   • Draws their pictures in code (extra shapes for window.itemArt).
   • Registers the footwear.html page on window.PAGES.
   ========================================================== */
(() => {
  'use strict';
  const P = window.PRODUCTS, SH = window.ART_SHAPES, U = window.ART_UTIL;
  if (!P || !SH || !U) return;
  const { shade, grad } = U;

  /* ---------- 1. footwear shapes (side views facing right) ---------- */
  const sole = (c, y = 0) => `<path d="M104 ${392 + y} H530 C536 ${392 + y} 540 ${400 + y} 536 ${410 + y} C530 ${430 + y} 510 ${440 + y} 488 ${440 + y} H140 C116 ${440 + y} 104 ${430 + y} 104 ${414 + y}Z" fill="${c}"/>`;
  const FP = 'M300 70 C384 70 424 146 414 250 C408 330 436 392 424 470 C414 542 362 566 300 566 C238 566 186 542 176 470 C164 392 192 330 186 250 C176 146 216 70 300 70Z';
  const FOOT = (c1, c2, id, strap) => `<path d="${FP}" fill="${shade(c1, -.4)}" transform="translate(0 16)"/><path d="${FP}" fill="url(#b${id})"/><path d="M300 98 C362 98 392 156 386 250 C380 330 406 392 396 470 C388 522 350 538 300 538" fill="none" stroke="#fff" stroke-width="5" opacity=".24"/>${strap}`;
  Object.assign(SH, {
    formal: (c1, c2, id) => ({ defs: grad('b' + id, c1, .3, -.15),
      g: `<path d="M110 392 C110 340 140 308 190 300 L276 286 C326 276 352 244 396 244 C468 244 522 296 526 356 V392Z" fill="url(#b${id})"/>
          <path d="M440 262 C478 286 506 322 510 392" fill="none" stroke="${shade(c1, -.35)}" stroke-width="5"/>
          <path d="M276 286 C300 292 330 280 356 262" fill="none" stroke="${shade(c1, -.4)}" stroke-width="6"/>
          <g stroke="${c2}" stroke-width="9" stroke-linecap="round"><path d="M300 296 L330 276"/><path d="M332 288 L360 266"/><path d="M366 276 L392 258"/></g>
          ${sole(shade(c1, -.55))}<rect x="104" y="392" width="100" height="42" rx="10" fill="${shade(c1, -.6)}"/>
          <path d="M150 316 C190 300 240 300 276 286" fill="none" stroke="#fff" stroke-width="5" opacity=".18" stroke-linecap="round"/>` }),
    loafer: (c1, c2, id) => ({ defs: grad('b' + id, c1, .3, -.15),
      g: `<path d="M110 392 C110 346 138 322 188 316 L268 310 C318 306 346 290 388 292 C452 296 522 330 528 392Z" fill="url(#b${id})"/>
          <path d="M340 300 C360 320 372 350 372 392" fill="none" stroke="${shade(c1, -.35)}" stroke-width="5"/>
          <rect x="344" y="306" width="62" height="38" rx="9" fill="${shade(c1, -.18)}" transform="rotate(8 375 325)"/><rect x="362" y="320" width="26" height="10" rx="5" fill="${shade(c1, -.55)}" transform="rotate(8 375 325)"/>
          ${sole(shade(c1, -.5))}<rect x="104" y="392" width="92" height="40" rx="10" fill="${shade(c1, -.55)}"/>` }),
    boot: (c1, c2, id) => ({ defs: grad('b' + id, c1, .25, -.2),
      g: `<path d="M126 120 H268 C272 190 280 244 324 270 C390 292 520 300 528 372 V392 H112 V130Z" fill="url(#b${id})"/>
          <rect x="124" y="108" width="150" height="26" rx="12" fill="${shade(c1, -.3)}"/>
          <g stroke="${c2}" stroke-width="8" stroke-linecap="round"><path d="M270 214 L222 224"/><path d="M286 250 L226 262"/><path d="M322 280 L250 296"/></g>
          <path d="M112 330 C220 350 340 340 420 300" fill="none" stroke="${shade(c1, -.4)}" stroke-width="5" opacity=".6"/>
          <path d="M104 392 H532 V420 C532 438 520 444 500 444 H132 C114 444 104 436 104 420Z" fill="${shade(c1, -.6)}"/>
          <g fill="${shade(c1, -.8)}">${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => `<rect x="${118 + i * 34}" y="428" width="16" height="16" rx="3"/>`).join('')}</g>` }),
    sandal: (c1, c2, id) => ({ defs: grad('b' + id, c1, .25, -.2),
      g: `<path d="M98 420 H538 C546 420 548 432 540 440 C528 452 506 454 484 454 H132 C110 454 96 446 98 420Z" fill="${shade(c1, -.55)}"/>
          <path d="M98 404 C98 388 112 380 138 380 H500 C530 380 546 398 530 414 C516 424 496 426 476 426 H130 C110 426 98 420 98 404Z" fill="url(#b${id})"/>
          <path d="M104 392 C112 384 126 382 146 382 H498 C520 382 534 392 532 400" fill="none" stroke="#fff" stroke-width="4" opacity=".3" stroke-linecap="round"/>
          <path d="M104 404 C100 346 120 296 172 268 L212 296 C180 316 164 352 166 404Z" fill="${c2}"/>
          <path d="M172 268 C226 248 284 256 332 280 L316 318 C276 298 232 294 212 296Z" fill="${shade(c2, -.12)}"/>
          <path d="M262 404 C262 356 288 318 322 286 L354 310 C338 342 336 372 344 404Z" fill="${c2}"/>
          <path d="M372 404 C372 340 416 300 468 304 C512 308 536 354 534 404 L496 404 C496 366 484 342 460 340 C432 340 410 366 410 404Z" fill="${shade(c2, .06)}"/>
          <rect x="226" y="262" width="30" height="40" rx="7" fill="none" stroke="${shade(c2, .65)}" stroke-width="6" transform="rotate(14 241 282)"/><circle cx="240" cy="284" r="4" fill="${shade(c2, .65)}"/>
          <circle cx="458" cy="316" r="8" fill="${shade(c2, .6)}"/>` }),
    flipflop: (c1, c2, id) => ({ defs: grad('b' + id, c1, .3, -.12),
      g: [[-104, -7], [104, 7]].map(([x, r]) => `<g transform="translate(${300 + x} 304) rotate(${r}) scale(.74) translate(-300 -318)">${FOOT(c1, c2, id, `<g fill="none" stroke="${c2}" stroke-width="34" stroke-linecap="round" stroke-linejoin="round"><path d="M300 228 L222 318"/><path d="M300 228 L378 318"/></g><circle cx="300" cy="226" r="22" fill="${shade(c2, -.18)}"/>`)}</g>`).join('') }),
    slide: (c1, c2, id) => ({ defs: grad('b' + id, c1, .3, -.12),
      g: [[-104, -7], [104, 7]].map(([x, r]) => `<g transform="translate(${300 + x} 304) rotate(${r}) scale(.74) translate(-300 -318)">${FOOT(c1, c2, id, `<path d="M184 262 C240 214 360 214 416 262 L420 352 C362 308 238 308 180 352Z" fill="${c2}"/><path d="M200 282 C250 244 350 244 400 282" fill="none" stroke="#fff" stroke-width="5" opacity=".3"/>`)}</g>`).join('') }),
    heel: (c1, c2, id) => ({ defs: grad('b' + id, c1, .3, -.15),
      g: `<path d="M126 346 L184 366 L164 452 L144 452Z" fill="${shade(c1, -.45)}"/>
          <path d="M126 262 C122 306 132 342 158 368 C232 396 322 426 440 448 C500 454 548 450 552 432 C552 416 534 404 506 396 C466 388 420 382 380 376 C340 372 316 354 290 344 C250 330 212 320 190 300 C170 284 152 262 144 252 C138 246 128 250 126 262Z" fill="url(#b${id})"/>
          <path d="M142 258 C160 288 196 318 250 338 C300 358 340 372 392 380" fill="none" stroke="${shade(c1, -.4)}" stroke-width="6" stroke-linecap="round"/>
          <path d="M136 276 C138 306 146 330 162 350" fill="none" stroke="#fff" stroke-width="5" opacity=".28" stroke-linecap="round"/>
          <path d="M440 448 C500 454 548 450 552 432" fill="none" stroke="${shade(c1, -.6)}" stroke-width="9" stroke-linecap="round"/>
          <g transform="translate(404 392) rotate(14)"><path d="M0 0 L-30 -18 V18Z" fill="${c2}"/><path d="M0 0 L30 -18 V18Z" fill="${c2}"/><circle r="8" fill="${shade(c2, -.25)}"/></g>` }),
    flat: (c1, c2, id) => ({ defs: grad('b' + id, c1, .3, -.15),
      g: `<path d="M108 412 C106 372 128 346 168 340 C228 332 280 350 330 366 C400 388 472 384 522 412 C542 422 538 440 514 444 H132 C112 444 108 428 108 412Z" fill="url(#b${id})"/>
          <path d="M168 340 C212 336 252 348 290 358" fill="none" stroke="${shade(c1, -.4)}" stroke-width="7" stroke-linecap="round"/>
          <path d="M108 440 H530" stroke="${shade(c1, -.55)}" stroke-width="12" stroke-linecap="round"/>
          <g transform="translate(420 384)"><path d="M0 0 L-34 -22 V22Z" fill="${c2}"/><path d="M0 0 L34 -22 V22Z" fill="${c2}"/><circle r="9" fill="${shade(c2, -.25)}"/></g>` }),
    clog: (c1, c2, id) => ({ defs: grad('b' + id, c1, .3, -.18),
      g: `<path d="M118 340 C90 320 86 262 134 234 L158 262 C140 282 140 304 150 322Z" fill="${shade(c1, -.25)}"/>
          <path d="M112 424 C100 336 132 276 202 254 C260 238 302 252 342 262 C420 282 520 304 530 384 C534 424 520 444 490 448 H140 C120 448 114 440 112 424Z" fill="url(#b${id})"/>
          <path d="M112 424 C112 436 120 448 140 448 H490 C520 444 534 424 530 394 H112Z" fill="${shade(c1, -.28)}"/>
          <g fill="${shade(c1, -.55)}">${[[250, 300], [300, 296], [350, 304], [402, 322], [276, 340], [330, 346], [384, 360]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11"/>`).join('')}</g>
          <circle cx="188" cy="300" r="14" fill="${c2}"/>` }),
    kidshoe: (c1, c2, id) => ({ defs: grad('b' + id, c1, .25, -.2),
      g: `<path d="M118 400 C114 352 140 322 180 312 L238 244 C252 224 284 222 304 236 L332 256 C362 276 410 280 452 298 C496 316 506 358 494 402Z" fill="url(#b${id})"/>
          <rect x="110" y="396" width="396" height="44" rx="22" fill="#f4f6f9"/><path d="M110 404 H506" stroke="${c2}" stroke-width="7"/>
          <path d="M254 270 L350 320 L338 352 L240 304Z" fill="${c2}"/><path d="M270 290 L330 320 M262 304 L322 334" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>
          <path d="M430 336 L440 356 L462 358 L446 372 L450 394 L430 382 L410 394 L414 372 L398 358 L420 356Z" fill="#fff" opacity=".9"/>` }),
    schoolshoe: (c1, c2, id) => ({ defs: grad('b' + id, c1, .3, -.12),
      g: `<path d="M110 396 C110 356 134 336 178 330 C238 322 290 328 340 336 C410 348 490 352 524 396Z" fill="url(#b${id})"/>
          <path d="M238 332 L336 338 L338 396 L238 396Z" fill="${shade(c1, .12)}"/><path d="M238 332 L336 338" stroke="${shade(c1, -.4)}" stroke-width="5"/>
          <rect x="282" y="350" width="34" height="26" rx="6" fill="none" stroke="${c2}" stroke-width="7"/><rect x="296" y="360" width="6" height="14" rx="3" fill="${c2}"/>
          ${sole(shade(c1, -.6), 4)}<rect x="104" y="396" width="86" height="38" rx="10" fill="${shade(c1, -.65)}"/>` }),
    booty: (c1, c2, id) => ({ defs: grad('b' + id, c1, .3, -.12),
      g: `<path d="M146 410 C134 346 166 300 220 290 C272 280 300 266 342 274 C414 288 474 322 476 394 V420H146Z" fill="url(#b${id})"/>
          <path d="M146 410 H476 V436 C476 446 466 452 452 452 H168 C154 452 146 444 146 436Z" fill="#fff"/>
          <path d="M150 300 C150 270 184 262 216 272 L214 300 Z" fill="${c2}"/>
          <g transform="translate(330 318)"><path d="M0 0 L-30 -20 V20Z" fill="${c2}"/><path d="M0 0 L30 -20 V20Z" fill="${c2}"/><circle r="8" fill="${shade(c2, -.25)}"/></g>
          <circle cx="250" cy="352" r="9" fill="${c2}"/><path d="M200 330 C230 322 270 332 296 346" fill="none" stroke="#fff" stroke-width="5" opacity=".5" stroke-linecap="round"/>` })
  });

  /* ---------- 2. the footwear catalogue ---------- */
  // colour codes → [name, hex]
  const C = { bk: ['Black', '#1d1f24'], wh: ['White', '#eef0f2'], nv: ['Navy', '#1f3a68'], rd: ['Red', '#d6342b'], bl: ['Blue', '#2a6fd6'], gr: ['Grey', '#7b8591'], tn: ['Tan', '#b27a45'], br: ['Brown', '#6b4a2b'], cm: ['Camel', '#c9a47a'], gn: ['Green', '#2f8f63'], or: ['Orange', '#f08a24'], pk: ['Pink', '#e57fa0'], yl: ['Yellow', '#f2c230'], mr: ['Maroon', '#7a1f33'], sb: ['Sky blue', '#6fb7e8'], ol: ['Olive', '#6b7a3a'], bg: ['Beige', '#d9c7a5'], pu: ['Purple', '#7b5cc4'], tl: ['Teal', '#1f9aa0'], lm: ['Lime', '#a6d03c'], cr: ['Cream', '#f1e6cf'], gd: ['Gold', '#d4a437'] };

  // shoe types: label, drawn shape, copy
  const T = {
    sports: { label: 'Sports Shoes', kind: 'shoe', solid: false, tag: 'Cushioned comfort for runs, gym and everyday miles', occ: 'Running, gym, walking', upper: ['Breathable mesh', 'Engineered knit', 'Mesh with synthetic overlays'], sole: ['EVA midsole, rubber outsole', 'Foam midsole, grip rubber outsole', 'Cushioned midsole, non-marking outsole'], closure: 'Lace-up',
      hi: ['Cushioned midsole softens every footstrike', 'Breathable upper keeps feet cool through long sessions', 'Grippy rubber outsole for road, track and treadmill', 'Lightweight build — easy to wear from morning walk to gym'],
      desc: ['The {n} is built for people who are on their feet a lot. A cushioned midsole absorbs impact, while the breathable upper lets heat and sweat escape.', 'The outsole grips on dry and damp surfaces, and the padded collar keeps your heel locked in. It is just as comfortable for a walk to the shop as for a workout.'], who: 'daily walkers, runners and gym-goers who want comfort without a premium price' },
    sneakers: { label: 'Casual Sneakers', kind: 'shoe', solid: false, tag: 'Clean everyday style that goes with everything', occ: 'Casual, college, travel', upper: ['Canvas', 'Synthetic leather', 'Suede and mesh'], sole: ['Vulcanised rubber sole', 'Cupsole with rubber outsole', 'EVA footbed, rubber outsole'], closure: 'Lace-up',
      hi: ['Clean, versatile look that pairs with jeans, chinos or shorts', 'Padded insole for all-day comfort', 'Durable rubber outsole with a flexible grip pattern', 'Easy to wipe clean and quick to style'],
      desc: ['The {n} is an everyday sneaker with a clean profile that works with almost any outfit.', 'A padded insole and flexible sole keep it comfortable for long days out, and the sturdy stitching is made to handle daily wear.'], who: 'anyone who wants one easy, good-looking pair for college, work-from-café days and weekend outings' },
    formal: { label: 'Formal Shoes', kind: 'formal', solid: true, tag: 'Polished leather for office, meetings and occasions', occ: 'Office, meetings, weddings', upper: ['Genuine leather', 'Full-grain leather', 'Leather with polished finish'], sole: ['Leather-look TPR sole', 'Rubber sole with stacked heel', 'Lightweight PU sole'], closure: 'Lace-up',
      hi: ['Genuine-leather upper with a refined polished finish', 'Cushioned footbed for long office days', 'Slip-resistant sole for polished floors', 'Classic shape that suits suits, shirts and ethnic wear'],
      desc: ['The {n} is a dressy lace-up that looks sharp from the first meeting to the last dinner.', 'A cushioned footbed and lightweight sole keep it comfortable for long hours, and the leather softens and settles to your foot with wear.'], who: 'professionals and anyone dressing up for meetings, interviews and family functions' },
    loafers: { label: 'Loafers', kind: 'loafer', solid: true, tag: 'Slip-on ease with a smart look', occ: 'Smart casual, office, parties', upper: ['Genuine leather', 'Suede', 'Soft burnished leather'], sole: ['Flexible rubber sole', 'Lightweight TPR sole', 'Stitched leather-look sole'], closure: 'Slip-on',
      hi: ['Slip-on design — no laces, ready in a second', 'Soft lining feels good even without socks', 'Flexible sole that bends with your stride', 'Smart enough for office, relaxed enough for weekends'],
      desc: ['The {n} gives you the polish of a formal shoe with the ease of a slip-on.', 'The soft lining and flexible sole make it easy to wear all day, and the classic profile pairs with trousers, chinos and kurtas.'], who: 'people who want a smart, no-fuss shoe for office and casual outings' },
    boots: { label: 'Boots', kind: 'boot', solid: true, tag: 'Rugged build with all-weather confidence', occ: 'Travel, treks, winter wear', upper: ['Nubuck leather', 'Genuine leather', 'Suede with reinforced panels'], sole: ['Rubber lug outsole', 'Oil-resistant rubber sole', 'Cushioned PU sole'], closure: 'Lace-up',
      hi: ['Ankle-high support for uneven ground', 'Rugged lug sole for grip on trails and wet roads', 'Padded collar and cushioned footbed', 'Sturdy leather that looks better with age'],
      desc: ['The {n} brings ankle support and a grippy sole in a boot that works for city streets as much as weekend treks.', 'The upper is tough but comfortable once broken in, and the padded collar keeps the ankle snug.'], who: 'travellers, trekkers and anyone who wants a hard-wearing boot for winter and rough weather' },
    sandals: { label: 'Sandals & Floaters', kind: 'sandal', solid: false, tag: 'Adjustable straps and a soft footbed for warm days', occ: 'Daily wear, travel, outings', upper: ['Soft synthetic straps', 'Leather straps', 'Webbing straps with hook-and-loop closure'], sole: ['Cushioned EVA footbed', 'Contoured footbed, rubber outsole', 'PU footbed, anti-skid outsole'], closure: 'Adjustable hook-and-loop strap',
      hi: ['Adjustable straps for a secure, personal fit', 'Contoured footbed supports the arch', 'Anti-skid sole for wet floors', 'Open design keeps feet cool in warm weather'],
      desc: ['The {n} keeps your feet cool and supported when it is hot outside.', 'Adjustable straps let you set the fit exactly, and the cushioned footbed stays comfortable across long days of walking.'], who: 'anyone who wants an easy, breathable alternative to closed shoes in warm weather' },
    chappals: { label: 'Chappals & Flip-flops', kind: 'flipflop', solid: false, tag: 'Light, soft and easy for every day at home or outside', occ: 'Home, daily errands, beach', upper: ['Soft rubber strap', 'Cushioned EVA strap', 'Padded fabric strap'], sole: ['Soft EVA sole', 'Lightweight rubber sole', 'Cushioned PU sole'], closure: 'Slip-on (toe post)',
      hi: ['Feather-light — you hardly notice you are wearing them', 'Soft, skin-friendly strap with no rubbing', 'Water-friendly material dries quickly', 'Textured sole for grip on wet floors'],
      desc: ['The {n} is a simple, comfortable chappal for everyday use.', 'It is light, water-friendly and easy to slip on, with a soft strap that is gentle on the skin.'], who: 'everyone — for home, short errands, the bathroom and the beach' },
    slides: { label: 'Slides & Slippers', kind: 'slide', solid: false, tag: 'Cushioned slip-ons for recovery and relaxing', occ: 'Home, post-workout, travel', upper: ['Moulded EVA strap', 'Soft synthetic strap', 'Padded strap'], sole: ['Cushioned EVA footbed', 'Contoured foam footbed', 'Soft foam, non-slip outsole'], closure: 'Slip-on',
      hi: ['One-piece moulded design — nothing to rub or slip', 'Soft foam footbed for tired feet', 'Quick-drying and easy to wash', 'Non-slip outsole for wet floors'],
      desc: ['The {n} is a soft, cushioned slide for after the gym, around the house or at the pool.', 'The wide strap holds your foot in place and the foam footbed gives gentle support.'], who: 'anyone who wants something soft and easy to slip on after a long day' },
    clogs: { label: 'Clogs', kind: 'clog', solid: false, tag: 'Lightweight, ventilated and easy to clean', occ: 'Daily wear, garden, travel', upper: ['Lightweight foam', 'Moulded foam with ventilation holes', 'EVA clog'], sole: ['Cushioned foam sole', 'Non-marking foam outsole', 'Flexible EVA sole'], closure: 'Slip-on with pivoting heel strap',
      hi: ['Ultra-light foam — comfortable from the first wear', 'Ventilation holes keep feet fresh and let water out', 'Pivoting heel strap for a secure fit', 'Wipes or rinses clean in seconds'],
      desc: ['The {n} is a lightweight clog that is just as easy to wear to the garden as to a day out.', 'The ventilated upper keeps your feet cool, and a swing-back heel strap lets you wear it as a slip-on or a sandal.'], who: 'people who want a light, wipe-clean, go-anywhere shoe' },
    heels: { label: 'Heels', kind: 'heel', solid: true, tag: 'A graceful lift for parties, work and weddings', occ: 'Parties, weddings, office', upper: ['Faux leather', 'Satin finish', 'Suede-finish synthetic'], sole: ['TPR sole with padded insole', 'Anti-skid sole, cushioned insole', 'Lightweight sole with block heel'], closure: 'Slip-on',
      hi: ['Cushioned insole takes the strain out of long evenings', 'Stable heel shape for confident steps', 'Anti-skid sole for smooth floors', 'Elegant finish that goes with sarees, dresses and western wear'],
      desc: ['The {n} adds height and polish to your outfit without giving up comfort.', 'A padded insole and a steady heel keep you balanced on long evenings, and the finish catches the light at parties and weddings.'], who: 'women dressing up for parties, weddings, festive days or formal work events' },
    flats: { label: 'Flats & Ballerinas', kind: 'flat', solid: true, tag: 'Soft, flat and easy for all-day wear', occ: 'Work, college, daily wear', upper: ['Faux leather', 'Soft fabric', 'Synthetic with cushioned lining'], sole: ['Flexible rubber sole', 'Lightweight TPR sole', 'Cushioned insole, grip sole'], closure: 'Slip-on',
      hi: ['Soft padded insole for all-day comfort', 'Flexible sole that moves with you', 'Pretty detail that dresses up kurtas, jeans and dresses', 'Easy slip-on — pack a pair in your bag'],
      desc: ['The {n} is a soft, flat slip-on that works for work, college and festive days.', 'The flexible sole and padded insole keep it comfortable all day, and the neat detail adds a little polish.'], who: 'anyone who wants a comfortable flat that looks neat with ethnic and western outfits' },
    school: { label: 'School Shoes', kind: 'schoolshoe', solid: true, tag: 'Tough, comfortable shoes made for the school day', occ: 'School, daily wear', upper: ['Genuine leather', 'Scuff-resistant leatherette', 'Tough synthetic leather'], sole: ['Durable anti-skid rubber sole', 'Flexible PU sole', 'Light, cushioned rubber sole'], closure: 'Hook-and-loop strap',
      hi: ['Scuff-resistant upper that survives playground days', 'Hook-and-loop strap — kids can put them on themselves', 'Cushioned insole and flexible sole for growing feet', 'Anti-skid sole for corridors and wet floors'],
      desc: ['The {n} is a school-ready shoe that stays comfortable from the first bell to the last.', 'The upper wipes clean, the sole grips on smooth floors and the padded lining keeps small feet comfortable all day.'], who: 'school-going children who need a durable, easy-care shoe' },
    booties: { label: 'Baby Booties', kind: 'booty', solid: false, tag: 'Soft first shoes for tiny feet', occ: 'Home, outings, gifting', upper: ['Soft cotton', 'Velvet', 'Fleece-lined fabric'], sole: ['Soft flexible sole', 'Anti-skid dotted sole', 'Cushioned soft sole'], closure: 'Elastic / hook-and-loop strap',
      hi: ['Ultra-soft material that is gentle on baby skin', 'Elastic or strap fit that stays on little feet', 'Flexible sole for natural foot movement', 'A lovely gift for newborns and first steps'],
      desc: ['The {n} is a soft first shoe for babies who are not walking yet — or just starting.', 'The gentle material and flexible sole let tiny feet move naturally, and the secure fit means they stay on in the pram or at home.'], who: 'newborns and infants — and anyone shopping for a baby gift' }
  };
  // kid-specific highlights where the grown-up version doesn't fit
  const KT = {
    sports: ['Light-weight and flexible — made for running around', 'Hook-and-loop or lace-up fit that stays secure while playing', 'Cushioned insole protects growing feet', 'Tough toe area stands up to scuffs and scrapes'],
    sneakers: ['Easy on, easy off — made for little hands', 'Soft padded collar and insole', 'Flexible sole supports natural walking', 'Cute, bright design kids pick themselves'],
    sandals: ['Adjustable straps grow with their feet', 'Soft lining that will not rub small toes', 'Anti-skid sole for wet floors and play areas', 'Toe guard protects from bumps'],
    clogs: ['Super-light foam — kids hardly notice them', 'Ventilation holes keep little feet cool', 'Swing-back strap for a secure fit', 'Rinse clean after mud and sand'],
    chappals: ['Soft strap that is gentle on small feet', 'Super light and easy to slip on', 'Water-friendly for the bath and the beach', 'Textured sole for grip'],
    slides: ['Soft one-piece slide kids can put on themselves', 'Cushioned footbed', 'Quick-dry and easy to wash', 'Anti-slip sole'],
    boots: ['Warm, padded lining for cool days', 'Side zip makes them easy to put on', 'Grippy sole for wet pavements', 'Padded ankle for comfort'],
    flats: ['Soft, flexible and pretty — ready for parties and school events', 'Padded insole for comfort', 'Easy slip-on with a secure fit', 'Light enough for all-day wear']
  };
  const AGE = { i: ['Infants', '0–2 yrs'], t: ['Toddlers', '2–4 yrs'], k: ['Little kids', '4–8 yrs'], j: ['Juniors', '8–14 yrs'], n: ['Teens', '14–19 yrs'], a: ['Adults', '20–59 yrs'], s: ['Seniors', '60+ yrs'] };
  const AUD = { m: ['men'], w: ['women'], b: ['boys'], g: ['girls'], k: ['boys', 'girls'] };
  const AUD_T = { men: "Men's", women: "Women's", boys: "Boys'", girls: "Girls'", both: "Kids'" };

  // sizes
  const CS = ['2C', '3C', '4C', '5C', '6C', '7C', '8C', '9C', '10C', '11C', '12C', '13C', '1Y', '2Y', '3Y', '4Y', '5Y', '6Y'];
  const KR = { i: ['2C', '5C'], t: ['5C', '10C'], k: ['10C', '1Y'], j: ['1Y', '6Y'] };
  const KID_FIT = { '2C': '0–3 months', '3C': '3–6 months', '4C': '6–12 months', '5C': '1–1½ yrs', '6C': '1½–2 yrs', '7C': '2 yrs', '8C': '2–3 yrs', '9C': '3 yrs', '10C': '3–4 yrs', '11C': '4–5 yrs', '12C': '5–6 yrs', '13C': '6–7 yrs', '1Y': '7–8 yrs', '2Y': '8–9 yrs', '3Y': '9–10 yrs', '4Y': '10–12 yrs', '5Y': '12–13 yrs', '6Y': '13–14 yrs' };
  const sizeList = (aud, ages) => {
    const kids = ages.filter(a => KR[a]);
    if (kids.length && !ages.some(a => 'nas'.includes(a))) {
      const lo = Math.min(...kids.map(a => CS.indexOf(KR[a][0]))), hi = Math.max(...kids.map(a => CS.indexOf(KR[a][1])));
      return CS.slice(lo, Math.min(hi + 1, lo + 9));
    }
    return aud.includes('women') ? ['3', '4', '5', '6', '7', '8'] : ['6', '7', '8', '9', '10', '11'];
  };
  const euOf = (s, aud) => /C$/.test(s) ? parseInt(s) + 17 : /Y$/.test(s) ? parseInt(s) + 32 : parseInt(s) + (aud.includes('women') ? 33 : 34);
  const footCm = eu => Math.round((eu * 2 / 3 - 1.5) * 2) / 2;
  const sizeRows = (sizes, aud) => sizes.map(s => { const eu = euOf(s, aud); return { uk: s, eu, cm: footCm(eu), fit: KID_FIT[s] || '' }; });

  // deterministic "random" so the shop looks the same on every visit
  const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  const rnd = (seed, n) => { let t = (hash(seed) + n * 0x6D2B79F5) >>> 0; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const pick = (arr, seed, n) => arr[Math.floor(rnd(seed, n) * arr.length)];

  // [brand, model, type, for (m w b g k), ages, price, % off, 'main/accent']
  const ROWS = [
    /* ---- men: sports ---- */
    ['Nike', 'Downshifter 13', 'sports', 'm', 'na', 3999, 22, 'bk/or'], ['Nike', 'Pegasus 41', 'sports', 'm', 'na', 10995, 8, 'gr/lm'],
    ['Adidas', 'Duramo SL', 'sports', 'm', 'na', 3599, 28, 'nv/wh'], ['Adidas', 'Ultraboost Light', 'sports', 'm', 'na', 16999, 15, 'wh/bl'],
    ['Puma', 'Softride Enzo Evo', 'sports', 'm', 'na', 3199, 45, 'bl/yl'], ['Reebok', 'Energen Lux', 'sports', 'm', 'na', 2799, 50, 'gr/or'],
    ['Skechers', 'GO RUN Consistent', 'sports', 'm', 'na', 6499, 20, 'nv/lm'], ['ASICS', 'Gel-Contend 9', 'sports', 'm', 'na', 4299, 30, 'bk/yl'],
    ['New Balance', 'Fresh Foam 680 v8', 'sports', 'm', 'na', 7499, 25, 'gr/or'], ['Campus', 'Maxico', 'sports', 'm', 'na', 1299, 48, 'nv/or'],
    ['Sparx', 'SM-706 Running', 'sports', 'm', 'na', 1099, 45, 'bk/yl'], ['Skechers', 'Max Cushioning Elite', 'sports', 'm', 'nas', 7999, 25, 'gr/bl'],
    /* ---- men: sneakers ---- */
    ['Adidas', 'Samba OG', 'sneakers', 'm', 'na', 10999, 5, 'wh/gn'], ['Puma', 'Smash v2', 'sneakers', 'm', 'na', 2999, 45, 'wh/nv'],
    ['Puma', 'Caven 2.0', 'sneakers', 'm', 'na', 3599, 40, 'bk/wh'], ['Nike', 'Court Vision Low', 'sneakers', 'm', 'na', 6495, 12, 'wh/bk'],
    ['Reebok', 'Club C 85', 'sneakers', 'm', 'na', 7999, 20, 'wh/gn'], ['Converse', 'Chuck Taylor All Star', 'sneakers', 'm', 'na', 3499, 15, 'bk/wh'],
    ['New Balance', '574 Classic', 'sneakers', 'm', 'na', 8999, 18, 'gr/nv'], ['Woodland', 'Canvas Casual Sneakers', 'sneakers', 'm', 'na', 2495, 30, 'cm/br'],
    /* ---- men: formal ---- */
    ['Bata', 'Derby Leather Lace-ups', 'formal', 'm', 'na', 2299, 30, 'bk/cr'], ['Hush Puppies', 'Derby Brogue', 'formal', 'm', 'na', 4999, 20, 'br/cr'],
    ['Clarks', 'Tilden Cap', 'formal', 'm', 'na', 7999, 15, 'bk/cr'], ['Red Tape', 'Leather Oxford', 'formal', 'm', 'na', 2499, 45, 'br/cr'],
    ['Louis Philippe', 'Leather Derby', 'formal', 'm', 'na', 3999, 35, 'bk/gd'], ['Metro', 'Leather Brogues', 'formal', 'm', 'na', 2999, 30, 'tn/cr'],
    /* ---- men: loafers ---- */
    ['Bata', 'Penny Loafers', 'loafers', 'm', 'na', 1999, 35, 'br/gd'], ['Red Tape', 'Leather Loafers', 'loafers', 'm', 'na', 2299, 45, 'tn/gd'],
    ['Woodland', 'Suede Loafers', 'loafers', 'm', 'na', 2995, 25, 'cm/br'], ['Metro', 'Tassel Loafers', 'loafers', 'm', 'na', 2999, 30, 'bk/gd'],
    /* ---- men: boots ---- */
    ['Woodland', 'Nubuck Leather Boots', 'boots', 'm', 'na', 4495, 25, 'cm/cr'], ['Red Chief', 'Casual Leather Boots', 'boots', 'm', 'na', 3499, 35, 'br/cr'],
    ['Clarks', 'Desert Boot', 'boots', 'm', 'na', 7499, 15, 'cm/cr'], ['Wildcraft', 'Trail Trek Boots', 'boots', 'm', 'na', 3999, 40, 'ol/or'],
    /* ---- men: sandals, chappals, slides, clogs ---- */
    ['Sparx', 'Sports Floaters', 'sandals', 'm', 'na', 899, 40, 'bk/or'], ['Campus', 'Floater Sandals', 'sandals', 'm', 'na', 999, 45, 'nv/gr'],
    ['Bata', 'Velcro Floaters', 'sandals', 'm', 'nas', 1099, 35, 'bk/gr'], ['Woodland', 'Leather Sandals', 'sandals', 'm', 'na', 2495, 25, 'cm/br'],
    ['Birkenstock', 'Arizona Soft Footbed', 'sandals', 'm', 'na', 9999, 5, 'tn/br'], ['Liberty', 'Gliders Comfort Sandals', 'sandals', 'm', 'as', 699, 35, 'bk/gr'],
    ['Bata', 'Hawaii Flip-flops', 'chappals', 'm', 'na', 249, 30, 'bl/wh'], ['Flite', 'Daily Wear Slippers', 'chappals', 'm', 'nas', 299, 40, 'bk/gr'],
    ['Sparx', 'Flip-flops', 'chappals', 'm', 'na', 399, 35, 'nv/or'], ['Paragon', 'Vertex Slippers', 'chappals', 'm', 'nas', 299, 30, 'bk/bl'],
    ['Puma', 'Cozy Flip-flops', 'chappals', 'm', 'na', 999, 40, 'bk/yl'], ['Doctor Extra Soft', 'Ortho Care Slippers', 'chappals', 'm', 'as', 599, 40, 'bk/gr'],
    ['Adidas', 'Adilette Shower', 'slides', 'm', 'na', 1599, 25, 'bk/wh'], ['Nike', 'Victori One Slide', 'slides', 'm', 'na', 1995, 15, 'bk/wh'],
    ['Puma', 'Popcat 20 Slides', 'slides', 'm', 'na', 1699, 35, 'nv/wh'], ['Crocs', 'Classic Slide', 'slides', 'm', 'na', 2495, 10, 'bk/gr'],
    ['Crocs', 'Classic Clog', 'clogs', 'm', 'na', 3995, 10, 'nv/yl'], ['Crocs', 'LiteRide 360 Clog', 'clogs', 'm', 'na', 4495, 10, 'bk/gr'],

    /* ---- women ---- */
    ['Catwalk', 'Stiletto Pumps', 'heels', 'w', 'na', 1999, 40, 'rd/gd'], ['Inc.5', 'Block Heel Pumps', 'heels', 'w', 'na', 1799, 45, 'bg/gd'],
    ['Metro', 'Block Heels', 'heels', 'w', 'na', 2599, 35, 'bk/gd'], ['Mochi', 'Pointed Heels', 'heels', 'w', 'na', 1899, 40, 'tn/gd'],
    ['Lavie', 'Slingback Heels', 'heels', 'w', 'na', 1699, 45, 'mr/gd'], ['Carlton London', 'Pointed Toe Pumps', 'heels', 'w', 'na', 2199, 40, 'pk/gd'],
    ['Bata', 'Ballerina Flats', 'flats', 'w', 'na', 999, 35, 'pk/gd'], ['Metro', 'Bow Ballerinas', 'flats', 'w', 'na', 1499, 30, 'bk/gd'],
    ['Mochi', 'Bow Flats', 'flats', 'w', 'na', 1299, 40, 'rd/gd'], ['Lavie', 'Flat Pumps', 'flats', 'w', 'na', 1199, 45, 'nv/gd'],
    ['Clarks', 'Soft Comfort Flats', 'flats', 'w', 'nas', 3999, 20, 'bg/gd'],
    ['Birkenstock', 'Arizona Soft Footbed', 'sandals', 'w', 'na', 9999, 5, 'br/tn'], ['Skechers', 'GO WALK Arch Fit Sandals', 'sandals', 'w', 'nas', 3999, 25, 'bk/gd'],
    ['Bata', 'Comfit Flat Sandals', 'sandals', 'w', 'nas', 999, 35, 'bg/br'], ['Metro', 'Strappy Sandals', 'sandals', 'w', 'na', 1599, 35, 'cm/gd'],
    ['Catwalk', 'Embellished Sandals', 'sandals', 'w', 'na', 1499, 45, 'gd/br'], ['Liberty', 'Senorita Sandals', 'sandals', 'w', 'nas', 699, 35, 'pk/gr'],
    ['Nike', 'Revolution 7 Women', 'sports', 'w', 'na', 3495, 25, 'wh/pk'], ['Adidas', 'Duramo Lite Women', 'sports', 'w', 'na', 3299, 30, 'pk/wh'],
    ['Puma', 'Softride Sophia', 'sports', 'w', 'na', 2999, 45, 'pu/wh'], ['Skechers', 'GO WALK Joy', 'sports', 'w', 'nas', 5999, 20, 'gr/pk'],
    ['Campus', 'Women Running Shoes', 'sports', 'w', 'na', 1299, 45, 'tl/wh'],
    ['Puma', 'Cali Dream', 'sneakers', 'w', 'na', 7999, 20, 'wh/pk'], ['Converse', 'Chuck 70 Canvas', 'sneakers', 'w', 'na', 5999, 12, 'cr/bk'],
    ['Adidas', 'Gazelle', 'sneakers', 'w', 'na', 9999, 5, 'pk/wh'],
    ['Bata', 'Floral Flip-flops', 'chappals', 'w', 'nas', 299, 35, 'pk/wh'], ['Flite', 'Soft Slippers', 'chappals', 'w', 'nas', 299, 35, 'pu/wh'],
    ['Sparx', 'Women Flip-flops', 'chappals', 'w', 'na', 399, 30, 'tl/wh'], ['Doctor Extra Soft', 'Ortho Care Slippers', 'chappals', 'w', 'as', 599, 40, 'pk/wh'],
    ['Crocs', 'Classic Slide', 'slides', 'w', 'na', 2495, 10, 'pk/wh'], ['Adidas', 'Adilette Comfort', 'slides', 'w', 'na', 1799, 25, 'wh/pk'],
    ['Puma', 'Pop Slides', 'slides', 'w', 'na', 1599, 35, 'bl/wh'], ['Crocs', 'Classic Clog', 'clogs', 'w', 'na', 3995, 10, 'pk/yl'],
    ['Catwalk', 'Ankle Boots', 'boots', 'w', 'na', 2999, 40, 'bk/cr'], ['Metro', 'Chelsea Ankle Boots', 'boots', 'w', 'na', 3299, 35, 'tn/cr'],
    ['Mochi', 'Slip-on Loafers', 'loafers', 'w', 'na', 1699, 40, 'bk/gd'], ['Metro', 'Tassel Loafers', 'loafers', 'w', 'na', 1999, 35, 'br/gd'],

    /* ---- kids: infants 0–2 ---- */
    ['Chicco', 'Soft Sole Booties', 'booties', 'k', 'i', 1299, 25, 'sb/wh'], ['Mothercare', 'Cotton Booties', 'booties', 'g', 'i', 699, 30, 'pk/wh'],
    ['Babyhug', 'Velvet Booties', 'booties', 'b', 'i', 349, 40, 'bl/wh'], ['Babyhug', 'Musical Booties', 'booties', 'g', 'i', 399, 40, 'pk/yl'],
    ['Bata', 'Bubblegummers Baby Sandals', 'sandals', 'k', 'it', 599, 30, 'rd/yl'], ['Crocs', 'Classic Clog Baby', 'clogs', 'k', 'it', 2495, 15, 'bl/yl'],
    ['Adidas', 'Grand Court Infant', 'sneakers', 'k', 'it', 2999, 25, 'wh/pk'], ['Nike', 'Revolution 7 Infant', 'sports', 'k', 'it', 2495, 20, 'bk/or'],
    ['Skechers', 'Twinkle Toes Baby', 'sneakers', 'g', 'it', 3499, 20, 'pk/pu'], ['Puma', 'Smash v2 Infant', 'sneakers', 'k', 'it', 2299, 35, 'wh/rd'],
    /* ---- kids: toddlers 2–4 ---- */
    ['Crocs', 'Classic Clog Toddler', 'clogs', 'k', 'tk', 2495, 15, 'or/yl'], ['Skechers', 'S Lights Toddler', 'sneakers', 'b', 'tk', 3999, 25, 'bl/lm'],
    ['Skechers', 'Twinkle Toes Sparkle', 'sneakers', 'g', 'tk', 3999, 25, 'pk/pu'], ['Bata', 'Bubblegummers Sports', 'sports', 'k', 'tk', 899, 35, 'bl/or'],
    ['Adidas', 'Tensaur Sport Kids', 'sports', 'k', 'tk', 3299, 30, 'nv/rd'], ['Puma', 'Anzarun Lite Kids', 'sports', 'k', 'tk', 2999, 40, 'bk/yl'],
    ['Campus', 'Kids Casual Shoes', 'sports', 'b', 'tk', 799, 45, 'bl/or'], ['Flite', 'Kids Flip-flops', 'chappals', 'k', 'tk', 249, 30, 'bl/yl'],
    ['Relaxo', 'Kids Sandals', 'sandals', 'k', 'tk', 399, 35, 'rd/yl'], ['Walkaroo', 'Kids Clogs', 'clogs', 'k', 'tk', 399, 40, 'gn/yl'],
    /* ---- kids: little kids 4–8 (and up) ---- */
    ['Nike', 'Star Runner 4', 'sports', 'b', 'kj', 3495, 20, 'bk/or'], ['Nike', 'Revolution 7 Kids', 'sports', 'g', 'kj', 3295, 25, 'pk/wh'],
    ['Adidas', 'Tensaur Run', 'sports', 'b', 'kj', 3299, 30, 'nv/or'], ['Puma', 'Flyer Runner Kids', 'sports', 'g', 'kj', 2999, 40, 'pu/pk'],
    ['Bata', 'Toughees School Shoes', 'school', 'k', 'kj', 899, 25, 'bk/gr'], ['Liberty', 'Force 10 School Shoes', 'school', 'k', 'kj', 699, 35, 'bk/gr'],
    ['Crocs', 'Kids Classic Clog', 'clogs', 'k', 'kj', 2995, 15, 'tl/yl'], ['Paragon', 'Kids Sandals', 'sandals', 'k', 'kj', 349, 35, 'bl/or'],
    ['Skechers', 'Uno Lite Kids', 'sneakers', 'b', 'kj', 3999, 25, 'bk/gr'], ['Campus', 'Kids Running Shoes', 'sports', 'b', 'kj', 899, 40, 'nv/lm'],
    ['Bata', 'Girls Ballerinas', 'flats', 'g', 'kj', 899, 30, 'pk/gd'], ['Metro', 'Girls Party Shoes', 'flats', 'g', 'kj', 1099, 30, 'rd/gd'],
    ['Skechers', 'Kids Winter Boots', 'boots', 'k', 'kj', 3999, 25, 'br/cr'], ['Puma', 'Kids Slides', 'slides', 'k', 'kj', 1299, 35, 'bl/wh'],
    /* ---- kids: juniors 8–14 ---- */
    ['Nike', 'Revolution 7 GS', 'sports', 'b', 'j', 3495, 20, 'bk/bl'], ['Adidas', 'Runfalcon 5 Junior', 'sports', 'g', 'j', 3299, 30, 'wh/pk'],
    ['Puma', 'Flyer Flex Junior', 'sports', 'b', 'j', 2799, 45, 'bl/or'], ['ASICS', 'Contend 9 GS', 'sports', 'k', 'j', 3999, 25, 'gr/bl'],
    ['Bata', 'Toughees Lace-up School', 'school', 'b', 'j', 999, 25, 'bk/gr'], ['Action', 'Dura School Shoes', 'school', 'k', 'j', 599, 35, 'bk/gr'],
    ['Liberty', 'Girls School Shoes', 'school', 'g', 'j', 799, 35, 'bk/gr'], ['Crocs', 'Classic Clog Kids', 'clogs', 'k', 'j', 2995, 15, 'pu/yl'],
    ['Sparx', 'Boys Floaters', 'sandals', 'b', 'j', 699, 40, 'bk/or'], ['Adidas', 'Kids Adilette', 'slides', 'k', 'j', 1299, 30, 'bk/wh']
  ];

  // the four running shoes that were already in the shop
  const EXISTING = { 'nike-revolution-7': ['sports', 'm', 'na'], 'adidas-runfalcon-5': ['sports', 'm', 'na'], 'asics-gel-excite-10': ['sports', 'm', 'na'], 'puma-velocity-nitro-3': ['sports', 'm', 'na'] };

  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const joinList = a => a.length > 1 ? a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1] : a[0];
  const ageSpan = codes => {
    const kids = codes.filter(c => 'itkj'.includes(c));
    if (kids.length && kids.length === codes.length) {
      const o = 'itkj', lo = o[Math.min(...kids.map(c => o.indexOf(c)))], hi = o[Math.max(...kids.map(c => o.indexOf(c)))];
      return AGE[lo][1].split('–')[0] + '–' + AGE[hi][1].replace(' yrs', '').split('–')[1] + ' yrs';
    }
    return codes.includes('s') && codes.length === 1 ? '60+ yrs' : codes.includes('n') ? 'Teens & adults' : 'Adults';
  };

  const meta = (p, type, who, ages) => {
    const aud = AUD[who], codes = ages.split('');
    const sizes = sizeList(aud, codes), seed = p.id;
    const sold = sizes.length > 3 ? [pick(sizes, seed, 5)].concat(rnd(seed, 6) > .55 ? [pick(sizes, seed, 7)] : []).filter((s, i, a) => a.indexOf(s) === i) : [];
    p.foot = { type, aud, ages: codes, sizes, soldOut: sold, isKid: aud.some(a => a === 'boys' || a === 'girls'), ageText: ageSpan(codes) };
  };

  const build = row => {
    const [brand, model, type, who, ages, price, offPct, cc] = row;
    const t = T[type], [a, b] = cc.split('/'), A1 = C[a], A2 = C[b];
    const id = slug(brand + ' ' + model) + '-' + who;
    if (P.some(x => x.id === id)) return;
    const aud = AUD[who], isKid = aud.some(x => x === 'boys' || x === 'girls');
    const audT = aud.length === 2 ? AUD_T.both : AUD_T[aud[0]];
    const kind = isKid && (type === 'sports' || type === 'sneakers') ? 'kidshoe' : t.kind;
    const mrp = Math.max(price + 50, Math.round(price / (1 - offPct / 100) / 100) * 100 - 5);
    const r = rnd(id, 1), rating = Math.round((3.9 + r * .75) * 10) / 10;
    const reviews = Math.round(80 + Math.pow(rnd(id, 2), 2.2) * 28000);
    const bought = reviews > 15000 ? '10K+' : reviews > 6000 ? '5K+' : reviews > 2500 ? '2K+' : reviews > 900 ? '1K+' : reviews > 350 ? '500+' : '100+';
    const stock = rnd(id, 3) < .12 ? 3 + Math.floor(rnd(id, 4) * 7) : 14 + Math.floor(rnd(id, 4) * 70);
    const solid = t.solid;
    const others = ['bk', 'br', 'nv', 'gr', 'tn', 'bl', 'rd', 'wh'].filter(k => k !== a);
    const o1 = C[pick(others, id, 8)], o2 = C[pick(others.filter(k => C[k] !== o1), id, 9)];
    const cw = (m, ac) => solid ? m[0] : m[0] + ' / ' + ac[0];
    const colors = [cw(A1, A2), cw(o1, A2), cw(o2, A1)];
    const ageT = ageSpan(ages.split(''));
    const badge = offPct >= 35 ? 'Deal' : rating >= 4.4 ? 'Best seller' : 'New';
    const p = {
      id, brand, name: model, cat: 'fashion', badge, home: false,
      title: `${model} ${audT} ${t.label}${isKid ? ` (${ageT})` : ''} — ${t.tag}`,
      alt: `${brand} ${model} ${audT.toLowerCase()} ${t.label.toLowerCase()}`,
      price, mrp, rating, reviews, bought, stock,
      photos: ['a', 'b', 'c'], fallback: 'sneakers', art: { kind, c1: A1[1], c2: A2[1] }, colors,
      highlights: (isKid && KT[type]) ? KT[type] : t.hi,
      desc: t.desc.map(s => s.replace('{n}', `${brand} ${model}`)),
      who: isKid ? `Children aged ${ageT}. Kids' feet grow fast — leave about 1 cm of room at the toe and check the size guide.` : `${audT.replace("'s", '')} — ${t.who}.`
    };
    meta(p, type, who, ages);
    const f = p.foot, upper = pick(t.upper, id, 10), sole = pick(t.sole, id, 11);
    const heel = type === 'heels' ? { 'Heel height': pick(['2.5 in (block)', '3 in (block)', '3.5 in (stiletto)', '4 in (stiletto)', '2 in (kitten)'], id, 12) } : {};
    p.specs = Object.assign({ Brand: brand, Model: model, Type: t.label, 'Suitable for': audT.replace("'s", '').replace("'", ''), 'Age group': ageT, Upper: upper, Sole: sole, Closure: t.closure }, heel, { 'Sizes (UK)': f.sizes.join(', '), Warranty: 'Replacement within 10 days' });
    p.specGroups = {
      'Fit & sizing': { 'Suitable for': joinList(aud.map(x => x[0].toUpperCase() + x.slice(1))), 'Age group': ageT, 'Sizes available (UK)': f.sizes.join(', '), Fit: isKid ? 'Roomy fit — one size up is not needed' : 'True to size — pick your usual size' },
      Materials: { Upper: upper, Sole: sole, Lining: pick(['Soft textile lining', 'Breathable fabric lining', 'Cushioned lining'], id, 13) },
      Design: Object.assign({ Type: t.label, Closure: t.closure, Occasion: t.occ }, heel),
      General: { Brand: brand, Model: model, Colours: colors.join(', '), Warranty: 'Replacement within 10 days' }
    };
    P.push(p);
  };
  ROWS.forEach(build);

  // give the shoes that were already in the shop the same footwear details
  P.forEach(p => {
    const e = EXISTING[p.id]; if (!e || p.foot) return;
    meta(p, e[0], e[1], e[2]);
    p.specGroups = p.specGroups || null;
  });
  const FW = P.filter(p => p.foot);
  window.FOOTWEAR = { T, AGE, AUD_T, KID_FIT, sizeRows, euOf, footCm, items: FW };

  /* ---------- 3. the footwear.html page ---------- */
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const TYPE_ORDER = ['sports', 'sneakers', 'formal', 'loafers', 'boots', 'sandals', 'chappals', 'slides', 'clogs', 'heels', 'flats', 'school', 'booties'];
  const TYPE_PILL = { sports: 'Sports shoes', sneakers: 'Sneakers', formal: 'Formal', loafers: 'Loafers', boots: 'Boots', sandals: 'Sandals', chappals: 'Chappals', slides: 'Slides', clogs: 'Clogs', heels: 'Heels', flats: 'Flats', school: 'School shoes', booties: 'Baby booties' };
  const TIPS = {
    sports: ['Shoes for running, the gym and long walks', ['Pick a cushioned midsole if you mostly run on roads', 'Mesh uppers stay cooler in Indian summers', 'Buy half a size up if you walk long distances — feet swell']],
    sneakers: ['Easy everyday shoes with a clean look', ['Canvas is light and cool; leather-look lasts longer in rain', 'White pairs go with everything but need regular wiping', 'Check for a padded insole if you walk a lot']],
    formal: ['Leather shoes for work, interviews and functions', ['Black goes with navy, grey and black; brown suits tan and khaki', 'Leather softens — a snug fit on day one is fine, tight is not', 'Look for a cushioned footbed if you are on your feet all day']],
    loafers: ['Slip-ons that look smart without laces', ['Suede is softer but dislikes water; leather is easier to care for', 'Loafers should hug the heel — try with the socks you will wear', 'Tassel and penny styles work with trousers and kurtas']],
    boots: ['Ankle-high shoes for travel, treks and winter', ['Nubuck and suede need a brush and a protector spray', 'Look for a lug sole if you will walk on wet or loose ground', 'Try with thick socks if you buy for winter']],
    sandals: ['Open shoes with straps for warm days', ['Adjustable straps give a better fit than fixed ones', 'A contoured footbed helps if you walk a lot', 'Floaters dry fast — good for monsoon']],
    chappals: ['Light flip-flops and slippers for every day', ['EVA and rubber dry fast and are easy to wash', 'A textured sole helps on wet bathroom floors', 'Padded straps are gentler on sensitive skin']],
    slides: ['Cushioned slip-ons for recovery and home', ['Wide straps hold the foot in place better', 'Foam footbeds feel best after workouts', 'Pick a non-slip sole if you will wear them on tiles']],
    clogs: ['Light foam clogs that rinse clean', ['Use the heel strap for walking, flip it forward to slip in and out', 'Ventilation holes let water out — good for rain and gardens', 'Sizes run roomy; keep to your usual size']],
    heels: ['Pumps, block heels and slingbacks for dressing up', ['Block heels are steadier on long evenings than stilettos', 'A padded insole makes a big difference after two hours', 'Try on in the evening, when feet are slightly bigger']],
    flats: ['Soft flats and ballerinas for all-day wear', ['Look for a flexible sole that bends at the ball of the foot', 'A padded insole stops rubbing without socks', 'Neutral gold and black go with both ethnic and western wear']],
    school: ['Durable shoes made for the school day', ['Hook-and-loop closures let younger kids dress themselves', 'Leather-look uppers wipe clean after the playground', 'Buy a thumb-width of room at the toe — and check again every term']],
    booties: ['Soft first shoes for tiny feet', ['Soft soles let babies feel the floor as they learn to stand', 'Check the ankle fit — they should stay on without pinching', 'Go by foot length, not age: babies vary a lot']]
  };
  const PRICES = [['any', 'Any price'], ['0-500', 'Under ₹500'], ['500-1000', '₹500 – ₹1,000'], ['1000-2000', '₹1,000 – ₹2,000'], ['2000-4000', '₹2,000 – ₹4,000'], ['4000-999999', '₹4,000 & above']];
  const AGE_ORDER = ['i', 't', 'k', 'j', 'n', 'a', 's'];
  const KID_AGES = ['i', 't', 'k', 'j'], GROWN_AGES = ['n', 'a', 's'];
  const PAGE_SIZE = 24;
  const inr = n => '₹' + n.toLocaleString('en-IN');
  const offOf = p => p.mrp > p.price ? Math.round((1 - p.price / p.mrp) * 100) : 0;
  const score = p => p.rating * Math.log(p.reviews + 10);
  const ICON_X = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
  const ICON_FILTER = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M7 12h10M10 18h4"/></svg>';
  const ALL_ICON = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.500" y="3.500" width="7" height="7" rx="2"/><rect x="13.500" y="3.500" width="7" height="7" rx="2"/><rect x="3.500" y="13.500" width="7" height="7" rx="2"/><rect x="13.500" y="13.500" width="7" height="7" rx="2"/></svg>';

  /* ---- lets the shopping assistant ask "what would these filters show?" without opening the page ---- */
  (window.SHOPS = window.SHOPS || {}).footwear = { file: 'footwear.html', label: 'Footwear', prices: PRICES, match(q) {
    q = new URLSearchParams(q); const list = k => (q.get(k) || '').split(',').map(s => s.trim()).filter(Boolean);
    const who = q.get('for') || 'all', g = q.get('g') || 'all', ages = list('age'), type = q.get('type') || 'all', brands = list('brand'), sizes = list('size');
    const [lo, hi] = (q.get('price') || 'any') === 'any' ? [0, Infinity] : q.get('price').split('-').map(Number);
    return FW.slice().sort((a, b) => score(b) - score(a)).filter(p => {
      const f = p.foot;
      if (who !== 'all') { const want = who === 'kids' ? ['boys', 'girls'] : [who]; if (!f.aud.some(a => want.includes(a))) return false; if (who === 'kids' && g !== 'all' && !f.aud.includes(g)) return false; }
      if (ages.length && !f.ages.some(a => ages.includes(a))) return false;
      if (type !== 'all' && f.type !== type) return false;
      if (brands.length && !brands.includes(p.brand)) return false;
      if (p.price < lo || p.price >= hi) return false;
      if (sizes.length && !f.sizes.some(z => sizes.includes(z) && !f.soldOut.includes(z))) return false;
      return true;
    });
  } };
  const PAGES = (window.PAGES = window.PAGES || {});
  PAGES.footwear = A => {
    const mount = document.getElementById('fwPage'); if (!mount) return;
    document.title = 'Footwear — shoes, sandals & chappals for men, women and kids — Amazon.in Redesign Concept';
    const ITEMS = FW.slice().sort((a, b) => score(b) - score(a));
    const byId = {}; ITEMS.forEach(p => { byId[p.id] = p; });
    const art = p => window.itemArt(p, 0);
    const rep = t => ITEMS.find(p => p.foot.type === t && !p.foot.isKid) || ITEMS.find(p => p.foot.type === t);
    const brandsAll = [...new Set(ITEMS.map(p => p.brand))].sort((a, b) => a.localeCompare(b));
    const pairs = { men: ['puma-softride-enzo-evo-m', 'Men'], women: ['catwalk-stiletto-pumps-w', 'Women'], kids: ['puma-flyer-runner-kids-g', 'Kids'] };

    /* ---- state (and the URL that mirrors it) ---- */
    const S = { who: 'all', gender: 'all', ages: new Set(), type: 'all', brands: new Set(), price: 'any', sizes: new Set(), rating: 0, off: 0, sort: 'featured', shown: PAGE_SIZE };
    const qs = new URLSearchParams(location.search);
    const list = k => (qs.get(k) || '').split(',').map(s => s.trim()).filter(Boolean);
    if (['men', 'women', 'kids'].includes(qs.get('for'))) S.who = qs.get('for');
    if (['boys', 'girls'].includes(qs.get('g')) && S.who === 'kids') S.gender = qs.get('g');
    list('age').filter(a => AGE_ORDER.includes(a)).forEach(a => S.ages.add(a));
    if (TYPE_ORDER.includes(qs.get('type'))) S.type = qs.get('type');
    list('brand').filter(b => brandsAll.includes(b)).forEach(b => S.brands.add(b));
    if (PRICES.some(x => x[0] === qs.get('price'))) S.price = qs.get('price');
    list('size').forEach(z => S.sizes.add(z));
    if ([4, 4.5].includes(+qs.get('rating'))) S.rating = +qs.get('rating');
    if ([20, 40].includes(+qs.get('off'))) S.off = +qs.get('off');
    if (['price-asc', 'price-desc', 'rating', 'discount', 'reviews'].includes(qs.get('sort'))) S.sort = qs.get('sort');
    const pushUrl = () => {
      const q = new URLSearchParams();
      if (S.who !== 'all') q.set('for', S.who); if (S.gender !== 'all') q.set('g', S.gender);
      if (S.ages.size) q.set('age', AGE_ORDER.filter(a => S.ages.has(a)).join(',')); if (S.type !== 'all') q.set('type', S.type);
      if (S.brands.size) q.set('brand', [...S.brands].join(',')); if (S.price !== 'any') q.set('price', S.price);
      if (S.sizes.size) q.set('size', [...S.sizes].join(',')); if (S.rating) q.set('rating', S.rating); if (S.off) q.set('off', S.off); if (S.sort !== 'featured') q.set('sort', S.sort);
      const s = q.toString();
      try { history.replaceState(null, '', 'footwear.html' + (s ? '?' + s : '')); } catch (e) { /* file:// */ }
    };

    /* ---- filtering ---- */
    const test = (p, ex) => {
      const f = p.foot;
      if (!ex.has('who') && S.who !== 'all') {
        const want = S.who === 'kids' ? ['boys', 'girls'] : [S.who];
        if (!f.aud.some(a => want.includes(a))) return false;
        if (S.who === 'kids' && S.gender !== 'all' && !f.aud.includes(S.gender)) return false;
      }
      if (!ex.has('age') && S.ages.size && !f.ages.some(a => S.ages.has(a))) return false;
      if (!ex.has('type') && S.type !== 'all' && f.type !== S.type) return false;
      if (!ex.has('brand') && S.brands.size && !S.brands.has(p.brand)) return false;
      if (!ex.has('price') && S.price !== 'any') { const [lo, hi] = S.price.split('-').map(Number); if (p.price < lo || p.price >= hi) return false; }
      if (!ex.has('size') && S.sizes.size && !f.sizes.some(z => S.sizes.has(z) && !f.soldOut.includes(z))) return false;
      if (!ex.has('rating') && p.rating < S.rating) return false;
      if (!ex.has('off') && offOf(p) < S.off) return false;
      return true;
    };
    const scope = (...ex) => { const e = new Set(ex); return ITEMS.filter(p => test(p, e)); };
    const sorters = {
      featured: () => 0, 'price-asc': (a, b) => a.price - b.price, 'price-desc': (a, b) => b.price - a.price,
      rating: (a, b) => b.rating - a.rating || b.reviews - a.reviews, discount: (a, b) => offOf(b) - offOf(a), reviews: (a, b) => b.reviews - a.reviews
    };
    const sizeOrder = z => /C$/.test(z) ? parseInt(z) : /Y$/.test(z) ? 20 + parseInt(z) : 100 + parseInt(z);

    /* ---- layout ---- */
    mount.innerHTML = `
    <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><span>›</span><span aria-current="page">Footwear</span></nav>

    <header class="needhero fwhero" style="--nc:#ff9900">
      <div class="needhero__txt">
        <span class="needhero__kick">Footwear store</span>
        <h1>A pair for every step.</h1>
        <p>Shoes, sandals, chappals and slides for men, women and kids — filter by age, size, type and brand to find the right fit.</p>
        <div class="needswitch fwwho" id="fwWho" role="tablist" aria-label="Who is it for?">
          ${[['all', 'All footwear'], ['men', 'Men'], ['women', 'Women'], ['kids', 'Kids']].map(([k, t]) => `<button type="button" role="tab" class="needswitch__a" data-who="${k}" aria-selected="false">${t}</button>`).join('')}
        </div>
        <p class="fwhero__stat"><b>${ITEMS.length}</b> styles · <b>${brandsAll.length}</b> brands · sizes from newborn to adult UK 11</p>
      </div>
      <div class="needhero__art" aria-hidden="true">${['men', 'women', 'kids'].map((k, i) => `<img src="${art(byId[pairs[k][0]] || ITEMS[i])}" alt="" class="nh nh--${i + 1}" width="320" height="320">`).join('')}</div>
    </header>

    <div class="subnav fwtypes" id="fwTypes" role="tablist" aria-label="Type of footwear">
      <button type="button" role="tab" class="sub" data-type="all" aria-selected="false"><span class="sub__img sub__img--all">${ALL_ICON}</span><span class="sub__t">All types</span></button>
      ${TYPE_ORDER.map(t => `<button type="button" role="tab" class="sub" data-type="${t}" aria-selected="false"><span class="sub__img">${rep(t) ? A.img(rep(t), 0, 160, 'width="72" height="72" loading="lazy"') : ''}</span><span class="sub__t">${TYPE_PILL[t]}</span></button>`).join('')}
    </div>

    <section class="fwage" aria-labelledby="fwAgeH">
      <div class="fwage__row">
        <h2 id="fwAgeH" class="fwage__h">Shop by age</h2>
        <div class="fwage__chips" id="fwAges" role="group" aria-label="Age group"></div>
      </div>
      <div class="fwage__row fwgender" id="fwGender" hidden>
        <h2 class="fwage__h">For</h2>
        <div class="fwseg" role="group" aria-label="Boys or girls">${[['all', 'All kids'], ['boys', 'Boys'], ['girls', 'Girls']].map(([k, t]) => `<button type="button" class="fwseg__b" data-g="${k}" aria-pressed="false">${t}</button>`).join('')}</div>
      </div>
    </section>

    <section class="subinfo" id="fwInfo" aria-live="polite"></section>

    <div class="fwbar">
      <p class="fwcount" id="fwCount" aria-live="polite"></p>
      <button type="button" class="btn btn--outline btn--sm fwfbtn" id="fwOpen" aria-controls="fwSide">${ICON_FILTER} Filters <i class="fwfbtn__n" id="fwOpenN" hidden></i></button>
      <label class="fwsort">Sort by
        <select id="fwSort">${[['featured', 'Featured'], ['price-asc', 'Price: low to high'], ['price-desc', 'Price: high to low'], ['rating', 'Avg. rating'], ['discount', 'Biggest discount'], ['reviews', 'Most reviewed']].map(([k, t]) => `<option value="${k}">${t}</option>`).join('')}</select>
      </label>
    </div>
    <div class="fwtags" id="fwTags" aria-label="Active filters"></div>

    <div class="fwlayout">
      <aside class="fwside" id="fwSide" aria-label="Filters">
        <div class="fwside__head"><h2>Filters</h2><button type="button" class="link-btn" id="fwClearS">Clear all</button><button type="button" class="icon-btn" id="fwClose" aria-label="Close filters">${ICON_X}</button></div>
        <div class="fwside__body">
          <details class="fwf" open><summary>Brand</summary><div class="fwf__b" id="fwBrands"></div></details>
          <details class="fwf" open><summary>Size (UK)</summary><div class="fwf__b" id="fwSizes"></div></details>
          <details class="fwf" open><summary>Price</summary><div class="fwf__b">${PRICES.map(([k, t]) => `<label class="fck"><input type="radio" name="price" value="${k}"><span class="fck__b"></span><span>${t}</span></label>`).join('')}</div></details>
          <details class="fwf"><summary>Customer rating</summary><div class="fwf__b">${[[0, 'Any rating'], [4, '4★ & up'], [4.5, '4.5★ & up']].map(([k, t]) => `<label class="fck"><input type="radio" name="rating" value="${k}"><span class="fck__b"></span><span>${t}</span></label>`).join('')}</div></details>
          <details class="fwf"><summary>Discount</summary><div class="fwf__b">${[[0, 'Any discount'], [20, '20% off or more'], [40, '40% off or more']].map(([k, t]) => `<label class="fck"><input type="radio" name="off" value="${k}"><span class="fck__b"></span><span>${t}</span></label>`).join('')}</div></details>
        </div>
        <div class="fwside__foot"><button type="button" class="btn btn--primary btn--block" id="fwApply">Show styles</button></div>
      </aside>

      <div class="fwmain">
        <div class="grid fwgrid" id="fwGrid"></div>
        <div class="fwmore" id="fwMore"></div>
        <div class="fwempty" id="fwEmpty" hidden>
          <img src="${art(byId['bata-hawaii-flip-flops-m'] || ITEMS[0])}" alt="" width="160" height="160">
          <h2>No footwear matches those filters</h2>
          <p>Try a different age group or size, or clear a filter or two.</p>
          <button type="button" class="btn btn--primary" id="fwReset">Clear all filters</button>
        </div>
      </div>
    </div>

    <section class="fwguide" aria-labelledby="fwGuideH">
      <h2 id="fwGuideH">Size guide</h2>
      <p>Measure your foot from heel to longest toe, add about 1 cm of room for kids, and match it below. Sizes are approximate — brands vary slightly.</p>
      <div class="fwguide__tabs">
        <details class="fwguide__d" open><summary>Kids · by age</summary><div class="fwguide__t"><table class="specs"><thead><tr><th>Age</th><th>UK size</th><th>EU</th><th>Foot length</th></tr></thead><tbody>${['2C', '3C', '4C', '5C', '6C', '7C', '8C', '9C', '10C', '11C', '12C', '13C', '1Y', '2Y', '3Y', '4Y', '5Y', '6Y'].map(z => { const eu = window.FOOTWEAR.euOf(z, []), r = window.FOOTWEAR.footCm(eu); return `<tr><th scope="row">${window.FOOTWEAR.KID_FIT[z]}</th><td>UK ${z}</td><td>${eu}</td><td>${r} cm</td></tr>`; }).join('')}</tbody></table></div></details>
        <details class="fwguide__d"><summary>Women</summary><div class="fwguide__t"><table class="specs"><thead><tr><th>UK size</th><th>EU</th><th>Foot length</th></tr></thead><tbody>${[3, 4, 5, 6, 7, 8].map(z => { const eu = window.FOOTWEAR.euOf(String(z), ['women']); return `<tr><th scope="row">UK ${z}</th><td>${eu}</td><td>${window.FOOTWEAR.footCm(eu)} cm</td></tr>`; }).join('')}</tbody></table></div></details>
        <details class="fwguide__d"><summary>Men</summary><div class="fwguide__t"><table class="specs"><thead><tr><th>UK size</th><th>EU</th><th>Foot length</th></tr></thead><tbody>${[6, 7, 8, 9, 10, 11].map(z => { const eu = window.FOOTWEAR.euOf(String(z), ['men']); return `<tr><th scope="row">UK ${z}</th><td>${eu}</td><td>${window.FOOTWEAR.footCm(eu)} cm</td></tr>`; }).join('')}</tbody></table></div></details>
      </div>
    </section>
    <p class="sample-note">Prices, ratings, sizes and stock are indicative sample content for this design concept — check the brand’s site before buying. Pictures are drawn in code.</p>
    <div class="fwov" id="fwOv" hidden></div>`;

    const $ = id => document.getElementById(id);
    const grid = $('fwGrid'), side = $('fwSide'), ov = $('fwOv');
    const whoBtns = [...mount.querySelectorAll('[data-who]')], typeBtns = [...mount.querySelectorAll('[data-type]')];
    let brandKey = '', sizeKey = '', current = [], rendered = 0;

    /* ---- small renderers ---- */
    const audLabel = p => p.foot.aud.length === 2 ? 'Kids' : { men: 'Men', women: 'Women', boys: 'Boys', girls: 'Girls' }[p.foot.aud[0]];
    const cardFW = (p, i) => {
      const f = p.foot, sz = f.sizes.length > 1 ? `UK ${f.sizes[0]}–${f.sizes[f.sizes.length - 1]}` : `UK ${f.sizes[0]}`;
      const meta = `<p class="card__meta"><span>${audLabel(p)}</span><span>${f.isKid ? f.ageText : T[f.type].label.replace(' & Floaters', '').replace(' & Flip-flops', '').replace(' & Slippers', '').replace(' & Ballerinas', '')}</span><span>${sz}</span></p>`;
      return A.cardHTML(p, i).replace('<div class="rating">', meta + '<div class="rating">').replace('>Add to cart</button>', '>Select size</button>');
    };
    const drawAges = () => {
      const allowed = S.who === 'kids' ? KID_AGES : S.who === 'all' ? AGE_ORDER : GROWN_AGES;
      $('fwAges').innerHTML = allowed.map(a => `<button type="button" class="fwchip" data-age="${a}" aria-pressed="${S.ages.has(a)}"><b>${AGE[a][1].replace(' yrs', '')}</b><span>${AGE[a][0]}</span></button>`).join('');
    };
    const drawBrands = () => {
      const avail = new Set(scope('brand').map(p => p.brand)); S.brands.forEach(b => avail.add(b));
      const names = brandsAll.filter(b => avail.has(b)), key = names.join('|'); if (key === brandKey) return; brandKey = key;
      const q = ($('fwBrandQ') || {}).value || '';
      $('fwBrands').innerHTML = `${names.length > 9 ? `<input type="search" id="fwBrandQ" class="fwf__q" placeholder="Search brands" aria-label="Search brands" autocomplete="off" value="${esc(q)}">` : ''}<div class="fwf__list" id="fwBrandList">${names.map(b => `<label class="fck" data-n="${esc(b.toLowerCase())}"><input type="checkbox" name="brand" value="${esc(b)}"${S.brands.has(b) ? ' checked' : ''}><span class="fck__b"></span><span>${esc(b)}</span></label>`).join('')}</div>`;
      if (q) filterBrandList(q);
    };
    const filterBrandList = q => { q = q.trim().toLowerCase(); mount.querySelectorAll('#fwBrandList .fck').forEach(l => { l.hidden = !!q && !l.dataset.n.includes(q); }); };
    const drawSizes = () => {
      const set = new Set(); scope('size', 'brand', 'price', 'rating', 'off').forEach(p => p.foot.sizes.forEach(z => set.add(z)));
      S.sizes.forEach(z => set.add(z));
      const sizes = [...set].sort((a, b) => sizeOrder(a) - sizeOrder(b)), key = sizes.join('|'); if (key === sizeKey) { return; } sizeKey = key;
      $('fwSizes').innerHTML = `<div class="fwsizes">${sizes.map(z => `<button type="button" class="fsz" data-s="${z}" aria-pressed="${S.sizes.has(z)}" title="${KID_FIT[z] ? 'Fits about ' + KID_FIT[z] : 'UK ' + z}">${z}</button>`).join('')}</div>${sizes.some(z => KID_FIT[z]) ? '<p class="fwf__hint">Kids’ sizes: C = child, Y = youth. The size guide at the bottom shows the age each size fits.</p>' : ''}`;
    };
    const syncControls = () => {
      whoBtns.forEach(b => { const on = b.dataset.who === S.who; b.setAttribute('aria-selected', String(on)); b.classList.toggle('is-active', on); });
      const typeOK = new Set(scope('type', 'brand', 'price', 'size', 'rating', 'off').map(p => p.foot.type));
      typeBtns.forEach(b => { const t = b.dataset.type, on = t === S.type, off = t !== 'all' && !typeOK.has(t); b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; b.disabled = off; b.classList.toggle('is-off', off); });
      $('fwGender').hidden = S.who !== 'kids';
      mount.querySelectorAll('[data-g]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.g === S.gender)));
      $('fwSort').value = S.sort;
      mount.querySelectorAll('input[name=price]').forEach(i => { i.checked = i.value === S.price; });
      mount.querySelectorAll('input[name=rating]').forEach(i => { i.checked = +i.value === S.rating; });
      mount.querySelectorAll('input[name=off]').forEach(i => { i.checked = +i.value === S.off; });
      mount.querySelectorAll('input[name=brand]').forEach(i => { i.checked = S.brands.has(i.value); });
      mount.querySelectorAll('.fsz').forEach(b => b.setAttribute('aria-pressed', String(S.sizes.has(b.dataset.s))));
      mount.querySelectorAll('.fwchip').forEach(b => b.setAttribute('aria-pressed', String(S.ages.has(b.dataset.age))));
    };
    const infoHTML = () => {
      const kids = S.who === 'kids', parts = [];
      if (S.type !== 'all') {
        const [h, tips] = TIPS[S.type];
        return `<div class="subinfo__main"><h2>${esc(T[S.type].label)}</h2><p>${esc(h)}</p></div><div class="subinfo__tips"><h3>How to choose</h3><ul>${tips.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>`;
      }
      const head = S.who === 'men' ? "Men's footwear" : S.who === 'women' ? "Women's footwear" : kids ? "Kids' footwear" : 'All footwear';
      const sub = kids ? 'From first booties to school shoes — pick an age group above to see the right sizes.' : S.who === 'all' ? 'Pick who it is for, then narrow by age, type, brand and size.' : 'Pick a type above, or use the filters to narrow by size, brand and price.';
      const tip = kids ? ['Kids’ feet grow fast — leave about 1 cm at the toe', 'Go by foot length, not age: check the size guide below', 'Hook-and-loop straps are easier for little hands'] : ['Try shoes on in the evening, when feet are a little bigger', 'Pick your size by foot length — brands vary slightly', 'Leather and mesh both break in; avoid anything that pinches on day one'];
      return `<div class="subinfo__main"><h2>${head}</h2><p>${sub}</p></div><div class="subinfo__tips"><h3>Good to know</h3><ul>${tip.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>`;
    };
    const tagsHTML = () => {
      const t = [];
      if (S.who === 'kids' && S.gender !== 'all') t.push(['g', S.gender, S.gender === 'boys' ? 'Boys' : 'Girls']);
      AGE_ORDER.filter(a => S.ages.has(a)).forEach(a => t.push(['age', a, `${AGE[a][0]} ${AGE[a][1]}`]));
      if (S.type !== 'all') t.push(['type', S.type, TYPE_PILL[S.type]]);
      [...S.brands].forEach(b => t.push(['brand', b, b]));
      [...S.sizes].sort((a, b) => sizeOrder(a) - sizeOrder(b)).forEach(z => t.push(['size', z, 'UK ' + z]));
      if (S.price !== 'any') t.push(['price', S.price, PRICES.find(x => x[0] === S.price)[1]]);
      if (S.rating) t.push(['rating', S.rating, S.rating + '★ & up']); if (S.off) t.push(['off', S.off, S.off + '%+ off']);
      return t;
    };
    const drawTags = () => {
      const t = tagsHTML(), box = $('fwTags');
      box.innerHTML = t.length ? t.map(([k, v, l]) => `<button type="button" class="fwtag" data-k="${k}" data-v="${esc(v)}">${esc(l)} ${ICON_X}<span class="sr-only"> — remove filter</span></button>`).join('') + '<button type="button" class="link-btn fwtags__clear" data-clear>Clear all</button>' : '';
      box.hidden = !t.length;
      const n = $('fwOpenN'), cnt = t.filter(x => !['g'].includes(x[0])).length; n.textContent = cnt; n.hidden = !cnt;
      $('fwClearS').hidden = !t.length;
    };

    /* ---- main render ---- */
    function render(animate = true) {
      syncControls(); drawAges(); drawBrands(); drawSizes(); syncControls();
      current = scope().sort(sorters[S.sort]);
      const n = current.length;
      $('fwCount').innerHTML = n ? `<b>${n}</b> ${n === 1 ? 'style' : 'styles'}` : 'No styles';
      $('fwApply').textContent = n ? `Show ${n} ${n === 1 ? 'style' : 'styles'}` : 'No styles match';
      drawTags(); pushUrl();
      const info = $('fwInfo'); const ik = S.type + '|' + S.who; if (info.dataset.k !== ik) { info.dataset.k = ik; info.innerHTML = infoHTML(); info.classList.remove('is-in'); void info.offsetWidth; info.classList.add('is-in'); }
      grid.innerHTML = ''; rendered = 0; more(animate);
      $('fwEmpty').hidden = n > 0; grid.hidden = n === 0;
    }
    function more(animate = true) {
      const next = current.slice(rendered, S.shown); if (!next.length && rendered) return;
      const start = rendered; rendered += next.length;
      grid.insertAdjacentHTML('beforeend', next.map((p, i) => cardFW(p, start + i)).join(''));
      const fresh = [...grid.querySelectorAll('.card')].slice(start);
      fresh.forEach((c, i) => { c.style.setProperty('--d', (Math.min(i, 12) * 45) + 'ms'); c.classList.add('in'); if (animate) c.classList.remove('pop'); });
      if (animate) A.flushPop(fresh);
      const left = current.length - rendered;
      $('fwMore').innerHTML = current.length > PAGE_SIZE ? `<p class="fwmore__t">Showing <b>${rendered}</b> of <b>${current.length}</b></p><div class="fwmore__bar" aria-hidden="true"><i style="--w:${Math.round(rendered / current.length * 100)}%"></i></div>${left > 0 ? `<button type="button" class="btn btn--outline" id="fwMoreBtn">Show ${Math.min(PAGE_SIZE, left)} more</button>` : ''}` : '';
    }
    const reset = (keepWho = true) => { S.gender = 'all'; S.ages.clear(); S.type = 'all'; S.brands.clear(); S.sizes.clear(); S.price = 'any'; S.rating = 0; S.off = 0; if (!keepWho) S.who = 'all'; S.shown = PAGE_SIZE; brandKey = sizeKey = ''; };
    const change = (fn, scroll) => {
      fn(); S.shown = PAGE_SIZE;
      // keep the choices consistent: kid ages with Men/Women make no sense, so drop what no longer applies
      const ok = S.who === 'kids' ? KID_AGES : S.who === 'all' ? AGE_ORDER : GROWN_AGES; [...S.ages].forEach(a => { if (!ok.includes(a)) S.ages.delete(a); });
      if (S.who !== 'kids') S.gender = 'all';
      const typeOK = new Set(scope('type', 'brand', 'price', 'size', 'rating', 'off').map(p => p.foot.type)); if (S.type !== 'all' && !typeOK.has(S.type)) S.type = 'all';
      const cur = typeBtns.find(b => b.dataset.type === S.type);
      render(); if (cur) A.centerTab(cur);
      if (scroll) { const y = $('fwTypes').getBoundingClientRect().top + scrollY - (innerWidth < 761 ? 8 : 132); if (scrollY > y + 40) scrollTo({ top: y, behavior: A.reduceMotion ? 'auto' : 'smooth' }); }
    };
    const tog = (set, v) => set.has(v) ? set.delete(v) : set.add(v);

    /* ---- events ---- */
    $('fwWho').addEventListener('click', e => { const b = e.target.closest('[data-who]'); if (b && b.dataset.who !== S.who) change(() => { S.who = b.dataset.who; S.gender = 'all'; }); });
    $('fwTypes').addEventListener('click', e => { const b = e.target.closest('[data-type]'); if (b && !b.disabled) change(() => { S.type = b.dataset.type; }, true); });
    $('fwTypes').addEventListener('keydown', e => {
      const list = typeBtns.filter(b => !b.disabled), i = list.indexOf(document.activeElement); if (i < 0 || !/Arrow(Left|Right)/.test(e.key)) return;
      e.preventDefault(); const nx = list[(i + (e.key === 'ArrowRight' ? 1 : -1) + list.length) % list.length]; nx.focus(); change(() => { S.type = nx.dataset.type; });
      nx.focus();
    });
    $('fwAges').addEventListener('click', e => { const b = e.target.closest('[data-age]'); if (b) change(() => tog(S.ages, b.dataset.age)); });
    $('fwGender').addEventListener('click', e => { const b = e.target.closest('[data-g]'); if (b) change(() => { S.gender = b.dataset.g; }); });
    $('fwSort').addEventListener('change', e => change(() => { S.sort = e.target.value; }));
    side.addEventListener('change', e => {
      const t = e.target;
      change(() => {
        if (t.name === 'brand') tog(S.brands, t.value); else if (t.name === 'price') S.price = t.value;
        else if (t.name === 'rating') S.rating = +t.value; else if (t.name === 'off') S.off = +t.value;
      });
    });
    side.addEventListener('input', e => { if (e.target.id === 'fwBrandQ') filterBrandList(e.target.value); });
    side.addEventListener('click', e => { const b = e.target.closest('.fsz'); if (b) change(() => tog(S.sizes, b.dataset.s)); });
    $('fwTags').addEventListener('click', e => {
      if (e.target.closest('[data-clear]')) return change(() => reset(true));
      const b = e.target.closest('.fwtag'); if (!b) return; const k = b.dataset.k, v = b.dataset.v;
      change(() => { if (k === 'g') S.gender = 'all'; else if (k === 'age') S.ages.delete(v); else if (k === 'type') S.type = 'all'; else if (k === 'brand') S.brands.delete(v); else if (k === 'size') S.sizes.delete(v); else if (k === 'price') S.price = 'any'; else if (k === 'rating') S.rating = 0; else if (k === 'off') S.off = 0; });
    });
    $('fwClearS').addEventListener('click', () => change(() => reset(true)));
    $('fwReset').addEventListener('click', () => change(() => reset(true)));
    mount.addEventListener('click', e => { if (e.target.id === 'fwMoreBtn') { S.shown += PAGE_SIZE; more(true); } });

    // phone: filters live in a bottom sheet
    const lastFocus = { el: null };
    const openSheet = () => { lastFocus.el = document.activeElement; side.classList.add('is-open'); ov.hidden = false; requestAnimationFrame(() => ov.classList.add('is-on')); document.body.classList.add('is-locked'); $('fwClose').focus({ preventScroll: true }); };
    const closeSheet = () => { side.classList.remove('is-open'); ov.classList.remove('is-on'); document.body.classList.remove('is-locked'); setTimeout(() => { ov.hidden = true; }, 300); if (lastFocus.el) lastFocus.el.focus({ preventScroll: true }); };
    $('fwOpen').addEventListener('click', openSheet); $('fwClose').addEventListener('click', closeSheet); $('fwApply').addEventListener('click', closeSheet); ov.addEventListener('click', closeSheet);
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && side.classList.contains('is-open')) closeSheet(); });
    addEventListener('resize', () => { if (innerWidth > 900 && side.classList.contains('is-open')) closeSheet(); });

    document.querySelectorAll('#catbar a[data-nav="fashion"]').forEach(a => a.classList.add('is-active'));
    render(false);
    if (location.search && S.type !== 'all') setTimeout(() => { const cur = typeBtns.find(b => b.dataset.type === S.type); if (cur) A.centerTab(cur, false); }, 40);
  };
})();