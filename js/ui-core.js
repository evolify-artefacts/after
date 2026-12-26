/* AFTER. — état, sauvegarde et composants de base */
(function () {
  'use strict';
  const { createElement: h, useState, useEffect, useRef, useMemo, useLayoutEffect } = React, html = htm.bind(h);
  const C = AFTER_CONTENT, E = AFTER_ENGINE, A = AFTER_ART, S = AFTER_SOUND, T = AFTER_T;

  /* ——— stockage local avec repli en mémoire ——— */
  const KEY = 'after.v1'; let mem = null, storeOk = true;
  const store = {
    get() { try { const v = localStorage.getItem(KEY); return v ? JSON.parse(v) : mem; } catch (e) { storeOk = false; return mem; } },
    set(o) { mem = o; try { localStorage.setItem(KEY, JSON.stringify(o)); storeOk = true; } catch (e) { storeOk = false; } },
    wipe() { mem = null; try { localStorage.removeItem(KEY); } catch (e) { } }, ok: () => storeOk
  };
  const DEF = () => ({
    v: 6, lang: /^en/i.test(navigator.language || '') ? 'en' : 'fr', theme: 'auto', sound: true, vol: .6, vib: true, still: false, big: false,
    players: [], groups: [], preset: 'friends', modes: E.PRESETS.friends.modes.slice(), ax: E.axObj(E.PRESETS.friends.ax), excl: [], drink: 'free', auto: true, minutes: 0, events: true, compete: false, order: 'random', seed: '',
    fiveSec: 5, custom: [], hidden: [], favs: [], history: {}, session: null, live: null, guest: null, myName: '', known: {}, explain: true, tone: 'friends', hot: 3, len: 30, clock: true, secs: 0
  });
  function hydrate(o) {
    const d = DEF(); if (!o || typeof o !== 'object') return d; const r = { ...d };
    for (const k in d) if (o[k] !== undefined && o[k] !== null && (d[k] === null || typeof o[k] === typeof d[k]) && Array.isArray(o[k]) === Array.isArray(d[k])) r[k] = o[k];
    r.players = r.players.map(cleanP).filter(Boolean).slice(0, 30); r.groups = r.groups.filter(g => g && typeof g.name === 'string' && Array.isArray(g.players)).map(g => ({ id: String(g.id || rid()), name: g.name.slice(0, 30), players: g.players.map(cleanP).filter(Boolean).slice(0, 30) })).slice(0, 20);
    const vieux = r.modes; if (!(o.v >= 2) && !r.modes.includes('fill') && r.modes.some(m => m === 'who' || m === 'anon')) r.modes.push('fill'); if (!(o.v >= 4)) { if (r.modes.length > 3) ['point', 'move', 'bazar', 'judge'].forEach(m => r.modes.includes(m) || r.modes.push(m)); r.players.forEach(p => { if (p.intimate) p.dark = true; }); r.groups.forEach(g => g.players.forEach(p => { if (p.intimate) p.dark = true; })); } if (!(o.v >= 5)) { const k = { chill: 'meet', icebreaker: 'meet', nofilter: 'party', festival: 'party', dark: 'close', date: 'close', deep: 'close' }[o.preset] || 'friends', p = E.PRESETS[k]; r.preset = r.tone = k; r.modes = p.modes.slice(); r.ax = E.axObj(p.ax); r.hot = p.hot; } if (!(o.v >= 6)) { r.known = {}; r.session = null; if (r.preset !== 'custom' && E.PRESETS[r.preset]) r.modes = E.PRESETS[r.preset].modes.slice(); } r.modes = [...new Set(r.modes.map(C.modeOf).filter(Boolean))]; if (!r.modes.length && vieux.length) r.modes = E.PRESETS.friends.modes.slice(); if (!E.PRESETS[r.tone]) r.tone = 'friends'; r.hot = Math.min(5, Math.max(0, r.hot | 0)); if (r.preset !== 'custom' && !E.PRESETS[r.preset]) r.preset = r.tone; r.len = [0, 15, 30, 60].includes(r.len) ? r.len : 30; r.secs = [0, 5, 10, 15, 20, 25, 30].includes(r.secs) ? r.secs : 0; r.v = 6; r.custom = r.custom.map(x => C.cleanCustom(x)).filter(Boolean); r.ax = { ...d.ax, ...Object.fromEntries(C.AXES.map(a => [a, Math.min(5, Math.max(0, Math.round(+r.ax[a]) || 0))])) };
    r.excl = r.excl.filter(t => C.THEMES.includes(t)); if (r.session && (!Array.isArray(r.session.hist) || !Array.isArray(r.session.players) || r.session.hist.some(h => h.mode !== 'event' && !C.MODES[h.mode]))) r.session = null; return r;
  }
  const rid = () => Math.random().toString(36).slice(2, 7).padEnd(5, 'x');
  const cleanP = p => p && typeof p.name === 'string' && p.name.trim() ? { id: /^p[a-z0-9]{3,8}$/.test(p.id) ? p.id : 'p' + rid(), name: p.name.trim().slice(0, 16), ci: Math.abs(p.ci | 0) % 7, gender: ['m', 'f', 'x', 'o'].includes(p.gender) ? p.gender : '', pron: String(p.pron || '').slice(0, 16), intimate: p.intimate !== false, dark: !!p.dark, flirt: !!p.flirt, physical: p.physical !== false, excl: (Array.isArray(p.excl) ? p.excl : []).filter(t => C.THEMES.includes(t)), dev: p.dev ? 1 : 0, off: p.off ? 1 : 0 } : null;
  const newP = (name, ci) => cleanP({ id: 'p' + rid(), name, ci, dark: true, flirt: true });

  /* ——— langue ——— */
  let LANG = 'fr';
  const setLang = l => { LANG = l; };
  const t = (k, v) => { const e = T[k]; if (!e) return k; let s = e[LANG === 'en' ? 1 : 0]; if (v) for (const x in v) { if (LANG !== 'en') s = s.replace(new RegExp('\\b([dD]e|[qQ]ue) \\{' + x + '\\}', 'g'), (m, w) => /^[aeiouyàâéèêëîïôöûü]/i.test(String(v[x])) ? w[0] + (w.length > 2 ? 'u' : '') + '’' + v[x] : w + ' ' + v[x]); s = s.split('{' + x + '}').join(v[x]); } return LANG === 'en' ? s : C.nbsp(s); };
  const L = a => { const s = a[LANG === 'en' ? 1 : 0]; return LANG === 'en' ? s : C.nbsp(s); };

  /* ——— petits composants ——— */
  const Svg = ({ s, c, st }) => html`<span className=${'sv ' + (c || '')} style=${st} dangerouslySetInnerHTML=${{ __html: s }} />`;
  const Masc = ({ k, c, st }) => { const s = useMemo(() => A.mascot(k), [k]); return html`<${Svg} s=${s} c=${c} st=${st} />`; };
  const Ic = ({ n, fill }) => html`<span dangerouslySetInnerHTML=${{ __html: A.icon(n, fill) }} />`;
  const IB = ({ n, label, onClick, on, fill, cls, disabled }) => html`<button type="button" className=${'ib ' + (on ? 'on ' : '') + (cls || '')} aria-label=${label} title=${label} aria-pressed=${on === undefined ? undefined : !!on} disabled=${disabled} onClick=${onClick}><${Ic} n=${n} fill=${fill} /></button>`;
  const init = n => { const p = String(n).trim().split(/\s+/); return (p.length > 1 ? p[0][0] + p[1][0] : String(n).slice(0, 2)).toUpperCase(); };
  const Av = ({ p, s }) => html`<span className=${'av ' + (s || '')} style=${{ background: A.cols[p.ci % 7] }} aria-hidden="true">${init(p.name)}</span>`;
  const Sw = ({ on, set, title, sub }) => html`<button type="button" className="opt" role="switch" aria-checked=${!!on} onClick=${() => { S.play('click'); set(!on); }}><span className="grow"><b>${title}</b>${sub && html`<br /><span className="sm soft">${sub}</span>`}</span><span className="sw" /></button>`;
  const Chips = ({ list, val, set, multi, label }) => html`<div className="wrap" role=${multi ? 'group' : 'radiogroup'} aria-label=${label}>${list.map(([v, l]) => { const on = multi ? val.includes(v) : val === v; return html`<button type="button" key=${v} className="chip" ...${multi ? { 'aria-pressed': on } : { role: 'radio', 'aria-checked': on }} onClick=${() => { S.play('click'); set(multi ? (on ? val.filter(x => x !== v) : val.concat(v)) : v); }}>${l}</button>`; })}</div>`;
  function Sheet({ onClose, title, children }) {
    const r = useRef(), prev = useRef(document.activeElement);
    useEffect(() => { r.current && r.current.focus(); const k = e => { if (e.key === 'Escape') onClose(); if (e.key === 'Tab') { const f = r.current.querySelectorAll('button:not(:disabled),input,select,textarea,a[href]'); if (!f.length) return; const a = f[0], z = f[f.length - 1]; if (e.shiftKey && (document.activeElement === a || document.activeElement === r.current)) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } } }; addEventListener('keydown', k); return () => { removeEventListener('keydown', k); try { prev.current && prev.current.focus && prev.current.focus(); } catch (e) { } }; }, []);
    return html`<div className="ov" onClick=${e => { if (e.target === e.currentTarget) onClose(); }}><div className="sheet" role="dialog" aria-modal="true" aria-label=${title} tabIndex="-1" ref=${r} style=${{ outline: 'none' }}><div className="grab" /><div className="row"><h2 className="grow">${title}</h2><${IB} n="x" label=${t('close')} onClick=${onClose} /></div>${children}</div></div>`;
  }
  const Bar = ({ back, title, children }) => html`<div className="bar"><${IB} n="back" label=${t('back')} onClick=${back} /><span className="grow" />${children}</div>${title && html`<h1>${title}</h1>`}`;
  function Confetti() { const b = useMemo(() => Array.from({ length: 46 }, (_, i) => ({ left: Math.random() * 100 + '%', background: A.cols[i % 7], '--t': 1.5 + Math.random() * 1.5 + 's', '--x': (Math.random() * 220 - 110) + 'px', '--a': Math.random() * 900 - 450 + 'deg', animationDelay: Math.random() * .3 + 's' })), []); return html`<div className="conf" aria-hidden="true">${b.map((s, i) => html`<i key=${i} style=${s} />`)}</div>`; }
  /* texte qui remplit la place disponible */
  function Fit({ text, max }) {
    const box = useRef(), tx = useRef();
    useLayoutEffect(() => {
      let busy = false;
      const f = () => {
        const b = box.current, e = tx.current; if (!b || !e || busy) return; busy = true;
        b.style.minHeight = '0px'; e.style.overflowWrap = 'normal'; e.style.fontSize = '8px'; const H = b.clientHeight, W = b.clientWidth; if (!W) { busy = false; return; }
        let lo = 20, hi = Math.min(max || 64, Math.max(30, W * .155)); const ok = s => { e.style.fontSize = s + 'px'; return e.offsetHeight <= Math.max(H, 70) && e.scrollWidth <= W + 1; };
        if (!ok(hi)) { for (let i = 0; i < 8; i++) { const m = (lo + hi) / 2; if (ok(m)) lo = m; else hi = m; } if (!ok(lo) && e.scrollWidth > W + 1) e.style.overflowWrap = 'anywhere'; } b.style.minHeight = e.offsetHeight + 'px'; busy = false;
      }; f(); const par = box.current.parentElement, ro = new ResizeObserver(f), mo = new MutationObserver(f); ro.observe(par); mo.observe(par, { childList: true, subtree: true, characterData: true }); document.fonts && document.fonts.ready.then(f); return () => { ro.disconnect(); mo.disconnect(); };
    }, [text, max]);
    return html`<div className="q" ref=${box}><div ref=${tx}>${text}</div></div>`;
  }
  const fmtMoney = n => { try { return new Intl.NumberFormat(LANG === 'en' ? 'en-GB' : 'fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n); } catch (e) { return n + ' €'; } };

  window.UI = { html, useState, useEffect, useRef, useMemo, useLayoutEffect, store, DEF, hydrate, cleanP, newP, rid, t, L, setLang, lang: () => LANG, Svg, Masc, Ic, IB, Av, Sw, Chips, Sheet, Bar, Confetti, Fit, fmtMoney, init };
})();
