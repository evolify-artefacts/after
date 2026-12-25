/* AFTER. — images à partager, dessinées sur canvas */
(function () {
  'use strict';
  const FMT = { story: [1080, 1920], square: [1080, 1080], portrait: [1080, 1350], wide: [1200, 630] };
  const A = window.AFTER_ART;
  const img = svg => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.replace('<svg', '<svg width="600" height="600"')); });
  const imgW = (svg, w, h) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.replace('<svg', `<svg width="${w}" height="${h}"`)); });
  function lines(c, t, w) { const o = []; let l = ''; for (const x of String(t).split(/ +/)) { const n = l ? l + ' ' + x : x; if (l && c.measureText(n).width > w) { o.push(l); l = x; } else l = n; } o.push(l); return o; }
  function fit(c, t, w, h, max, wt) { for (let s = max; s > 20; s -= 2) { c.font = `${wt || 850} ${s}px Anybody, 'Arial Black', sans-serif`; const L = lines(c, t, w); if (L.length * s * 1.08 <= h && L.every(x => c.measureText(x).width <= w)) return [s, L]; } return [22, lines(c, t, w)]; }
  /* d : {bg, title, kicker, foot, mascots:[clé]} */
  async function draw(fmt, d) {
    const [W, H] = FMT[fmt], cv = document.createElement('canvas'); cv.width = W; cv.height = H; const c = cv.getContext('2d');
    try { await Promise.all([document.fonts.load("850 60px Anybody"), document.fonts.load("650 30px 'Instrument Sans'")]); } catch (e) { }
    const wide = W > H, pad = wide ? 60 : 84; c.fillStyle = d.bg; c.fillRect(0, 0, W, H);
    c.save(); c.translate(W * .5, H * 1.02); c.rotate(-.07); c.fillStyle = 'rgba(23,20,28,.1)'; c.fillRect(-W, -H * (wide ? .3 : .27), W * 2, H); c.restore();
    c.textBaseline = 'alphabetic'; c.fillStyle = A.INK;
    const lw = wide ? 210 : 300, word = await imgW(A.word(A.INK, { mono: 1, bg: d.bg }), 422, 88); c.drawImage(word, pad, wide ? 44 : fmt === 'story' ? 150 : 74, lw, lw * 88 / 422);
    const ms = d.mascots.slice(0, wide ? 2 : 3), big = wide ? 300 : fmt === 'story' ? 470 : 330, tx = pad, tw = wide ? W * .6 : W - pad * 2;
    let y = wide ? 150 : fmt === 'story' ? 380 : 220; const bottom = wide ? H - 90 : H - big - (fmt === 'story' ? 190 : 80);
    if (d.kicker) { c.font = `650 ${wide ? 28 : 38}px 'Instrument Sans', sans-serif`; lines(c, d.kicker, tw).forEach(l => { y += wide ? 34 : 46; c.fillText(l, tx, y); }); y += 18; }
    const [s, L] = fit(c, d.title, tw, bottom - y - 20, wide ? 74 : 122); L.forEach(l => { y += s * 1.06; c.fillText(l, tx, y); });
    if (d.sub) { c.font = `650 ${wide ? 28 : 40}px 'Instrument Sans', sans-serif`; y += 22; lines(c, d.sub, tw).forEach(l => { y += wide ? 36 : 50; if (y < bottom + 40) c.fillText(l, tx, y); }); }
    for (let i = 0; i < ms.length; i++) { const m = await img(A.mascot(ms[i])), z = big * (i === 0 ? 1 : .72); if (wide) c.drawImage(m, W - pad - z + (i ? -210 : 20), i ? 70 : H - z - 30, z, z); else c.drawImage(m, i === 0 ? W / 2 - z / 2 : i === 1 ? -20 : W - z + 20, H - z - (fmt === 'story' ? (i ? 170 : 130) : (i ? 24 : 30)), z, z); }
    return cv;
  }
  const blob = cv => new Promise(r => cv.toBlob(r, 'image/png'));
  let dl; const downloads = () => dl || (dl = window.claude && window.claude.use ? window.claude.use('downloads').catch(() => null) : Promise.resolve(null));
  async function save(name, data) {
    if (window.claude && window.claude.use) { const d = await downloads(); if (!d) return false; try { await d.save({ filename: name, data }); return true; } catch (e) { return e && e.code === 'declined' ? null : false; } }
    try { const b = data instanceof Blob ? data : new Blob([data], { type: 'application/json' }), u = URL.createObjectURL(b), a = document.createElement('a'); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); return true; } catch (e) { return false; }
  }
  const canShare = () => !(window.claude && window.claude.use) && !!navigator.share && !!navigator.canShare;
  async function share(b, text) { try { const f = new File([b], 'after.png', { type: 'image/png' }); if (navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], text }); return true; } } catch (e) { return e && e.name === 'AbortError' ? null : false; } return false; }
  function qr(text) { const q = window.qrcode(0, 'M'); q.addData(text); q.make(); const n = q.getModuleCount(); let p = ''; for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) p += `M${c} ${r}h1v1h-1z`; return `<svg viewBox="-1 -1 ${n + 2} ${n + 2}" shape-rendering="crispEdges" role="img" aria-label="QR code"><path fill="#17141C" d="${p}"/></svg>`; }
  window.AFTER_SHARE = { FMT, draw, blob, save, share, canShare, qr };
})();
