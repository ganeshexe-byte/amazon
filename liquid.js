/* ==========================================================
   liquid.js — the "liquid sweep" transition.
   A coloured wave with a curved edge sweeps across a surface,
   the content underneath changes while it is covered, and the
   wave carries on and uncovers the new content.

   Used for:  1) page-to-page navigation        (whole window)
              2) sign in <-> create account      (login card)
              3) hero slide changes you trigger  (home hero)

   Cost: one small SVG, two <path> elements updated with rAF for
   ~0.9 s, removed afterwards. No layout work, nothing runs idle.
   Respects prefers-reduced-motion (the change just happens).
   ========================================================== */
(() => {
  'use strict';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const NS = 'http://www.w3.org/2000/svg';
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;       // in-out cubic
  const lerp = (a, b, t) => a + (b - a) * t;

  /* One edge of the wave: an S-curve from (x,-5) to (x,105). f pushes the middle sideways. */
  const seg = (x, f) => `C ${x + f} 22, ${x - f * .7} 62, ${x} 105`;
  /* Region covered by the wave at progress p (0..2).
       p 0→1 : the wave grows over the surface (its leading edge travels across)
       p 1→2 : the wave leaves (its trailing edge travels across)
     dir = +1 sweeps left→right, -1 right→left (mirrored). off nudges the edge (used for the rim). */
  function shape(p, dir, off, bend) {
    const A = -24, B = 124, FAR = 164;
    const leaving = p > 1, x = lerp(A, B, ease(leaving ? p - 1 : p)) + off;
    if (dir > 0) return leaving ? `M ${x} -5 ${seg(x, -bend)} L ${FAR} 105 L ${FAR} -5 Z` : `M -64 -5 L ${x} -5 ${seg(x, bend)} L -64 105 Z`;
    const X = 100 - x;
    return leaving ? `M ${X} -5 ${seg(X, bend)} L -64 105 L -64 -5 Z` : `M ${FAR} -5 L ${X} -5 ${seg(X, -bend)} L ${FAR} 105 Z`;
  }

  /* host: positioned element (or null for the whole window).
     opts: dir, color, accent, dur (ms), mid() (runs while fully covered), done(), from ('cover' | 'reveal') */
  function run(host, o = {}) {
    const dir = o.dir || 1, dur = o.dur || 900, color = o.color || '#131921', accent = o.accent || '#ff9900';
    const fixed = !host;
    if (reduce.matches) { o.mid && o.mid(); o.done && o.done(); return { cancel() {} }; }

    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 100 100'); svg.setAttribute('preserveAspectRatio', 'none'); svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('class', 'liq' + (fixed ? ' liq--fixed' : ''));
    const rim = document.createElementNS(NS, 'path'), body = document.createElementNS(NS, 'path');
    rim.setAttribute('fill', accent); body.setAttribute('fill', color);
    svg.append(rim, body); (host || document.body).appendChild(svg);

    const start = o.from === 'reveal' ? 1 : 0, total = o.from === 'reveal' ? 1 : 2;   // progress units to play
    let t0 = null, midDone = o.from === 'reveal', raf, dead = false;
    const draw = p => {
      const bend = 26 * Math.sin(Math.PI * (p % 1 || 1)) * .9 + 6;                 // the edge bends most mid-way
      body.setAttribute('d', shape(p, dir, 0, bend));
      rim.setAttribute('d', shape(p, dir, p <= 1 ? 7 : -7, bend * 1.05));          // thin accent rim, always on the outer side
    };
    draw(start);
    const tick = now => {
      if (dead) return;
      if (t0 == null) t0 = now;
      const p = Math.min(total, (now - t0) / (dur / 2)) + start;                  // dur/2 per half
      if (!midDone && p >= 1) { midDone = true; draw(1); o.mid && o.mid(); }
      draw(Math.min(2, p));
      if (p < start + total) raf = requestAnimationFrame(tick); else { svg.remove(); o.done && o.done(); }
    };
    raf = requestAnimationFrame(tick);
    return { cancel() { dead = true; cancelAnimationFrame(raf); svg.remove(); } };
  }

  /* ---------- page-to-page navigation ---------- */
  const root = document.documentElement, KEY = 'liq';
  let leaving = false;
  const internal = a => {
    if (!a || a.target && a.target !== '_self' || a.hasAttribute('download') || a.dataset.noLiquid != null) return false;
    const u = new URL(a.href, location.href);
    if (u.origin !== location.origin || !/\.html?$|\/$/.test(u.pathname)) return false;
    if (u.pathname === location.pathname && u.search === location.search) return false;      // same page / just a hash
    if (/\/product\.html$/.test(u.pathname)) return false;                                 // product links keep their shared-image morph (view transition)
    return true;
  };
  document.addEventListener('click', e => {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || leaving || reduce.matches) return;
    const a = e.target.closest && e.target.closest('a[href]'); if (!internal(a)) return;
    e.preventDefault(); leaving = true;
    const href = a.href;
    run(null, { dir: 1, dur: 1000, color: '#131921', accent: '#ff9900', mid() { try { sessionStorage.setItem(KEY, '1'); } catch (err) {} location.href = href; } });
    setTimeout(() => { leaving = false; }, 4000);                                          // never get stuck
  });
  // arriving: the head script already painted the cover; carry the wave on and uncover the page
  const arrive = () => {
    let was = false; try { was = sessionStorage.getItem(KEY) === '1'; sessionStorage.removeItem(KEY); } catch (e) {}
    if (was && !reduce.matches) {
      const s = run(null, { dir: 1, dur: 1000, from: 'reveal', color: '#131921', accent: '#ff9900' });
      requestAnimationFrame(() => root.classList.remove('liq-cover'));
    } else root.classList.remove('liq-cover');
  };
  arrive();
  addEventListener('pageshow', e => { if (e.persisted) { leaving = false; root.classList.remove('liq-cover'); document.querySelectorAll('.liq--fixed').forEach(n => n.remove()); } });

  window.Liquid = { run };
})();