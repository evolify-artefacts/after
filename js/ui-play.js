/* AFTER. — la carte en jeu et toutes les mécaniques. G décrit la manche vue depuis CE téléphone. */
(function () {
  'use strict';
  const { html, useState, useEffect, useRef, useMemo, t, L, Svg, Masc, Ic, IB, Av, Fit, fmtMoney } = UI;
  const C = AFTER_CONTENT, A = AFTER_ART, S = AFTER_SOUND, MODES = C.MODES;

  /* ——— lecture de la manche ——— */
  const P = (G, id) => G.players.find(p => p.id === id) || { id, name: (G.names && G.names[id]) || '?', ci: 0, gender: '' };
  const N = (G, id) => P(G, id).name;
  const env = (G, k) => ({ lang: UI.lang(), name: id => N(G, id), gender: id => P(G, id).gender, map: k.map, vars: k.vars, group: G.group, teamA: t('tA'), teamB: t('tB') });
  const text = (G, k) => { const c = G.card(k.card); return c ? C.resolve(UI.lang() === 'en' ? c.en : c.fr, env(G, k)) : ''; };
  /* ce téléphone peut-il agir pour ce joueur ? */
  const can = (G, id) => !G.live || G.me === id || (G.host && !(P(G, id).dev));
  const here = G => G.players.filter(p => !p.off);

  function ballot(G) {
    const i = G.inst, u = G.u, all = here(G).map(p => p.id), ids = x => x.filter(Boolean), but = x => { const r = all.filter(p => !x.includes(p)); return r.length ? r : all; };
    if (i.ev && ['wild', 'side', 'secret', 'compliment', 'rule', 'reverse', 'flash', 'hotseat'].includes(i.ev)) return null;
    if (i.ev === 'team') return { kind: 'opt', opts: [['A', t('tA')], ['B', t('tB')]], voters: all, q: t('duelW') };
    const deck = i.card && G.card(i.card) ? G.card(i.card).deck : i.mode;
    switch (deck) {
      case 'point': case 'who': return { kind: 'player', ids: all, voters: all };
      case 'wyr': { const [a, b] = text(G, i).split('##'); return { kind: 'ab', opts: [['A', a], ['B', b]], voters: all }; }
      case 'never': return { kind: 'opt', opts: [['1', t('o_done')], ['0', t('o_never')]], voters: all };
      case 'flag': return { kind: 'opt', two: 1, opts: [['g', t('o_green'), 'fg'], ['b', t('o_beige'), 'fb'], ['r', t('o_red'), 'fr'], ['d', t('o_dep'), 'fd']], voters: all };
      case 'yesno': return { kind: 'opt', two: 1, opts: [['1', t('o_yes')], ['0', t('o_no')]], voters: all };
      case 'hot': return { kind: 'scale', voters: all, named: 1 };
      case 'price': return { kind: 'amount', voters: all, named: 1 };
      case 'duel': return { kind: 'player', ids: i.active, voters: but(i.active), q: t('duelW') };
      case 'clash': return u.step === 'vote' ? { kind: 'player', ids: i.active, voters: but(i.active), q: t('duelW') } : null;
      case 'anon': return u.step === 'guess' ? { kind: 'player', ids: u.an.who, voters: all, q: t('anWho') } : { kind: 'text', max: 60, voters: all, q: t('anW') };
      case 'fill': return u.step === 'guess' ? { kind: 'opt', opts: u.an.list.map((e, k) => [String(k), e.x]), voters: all, q: t('fiQ') } : { kind: 'text', max: 80, voters: all, q: t('fiW') };
      case 'judge': return u.step === 'guess' ? null : { kind: 'text', max: 80, voters: but([i.active[0]]), q: t('juW', { n: N(G, i.active[0]) }) };
      case 'court': return { kind: 'opt', two: 1, opts: [['1', t('o_guilty'), 'fr'], ['0', t('o_inno'), 'fg']], voters: but([i.active[0]]), q: t('crVer') };
      case 'guess': return { kind: 'text', voters: G.live ? all : [i.active[0], ...but([i.active[0]])], named: 1 };
      case 'lie': return u.stm ? { kind: 'opt', opts: u.stm.map((s, k) => [String(k), s]), voters: but([i.active[0]]), q: t('lieQ') } : null;
      case 'impostor': return u.step === 'vote' ? { kind: 'player', ids: i.order, voters: i.order.filter(x => all.includes(x)), q: t('impVote') } : null;
    } return null;
  }
  const voters = (G, b) => G.live ? b.voters.filter(id => P(G, id).dev && !P(G, id).off) : b.voters;

  /* ——— un bulletin ——— */
  let own = null; /* ce que CE téléphone vient d’écrire : on ne vote pas pour soi */
  function Ballot({ G, b, val, onVal, big }) {
    const [x, setX] = useState(''); const tap = v => { if (b.kind === 'text') own = { k: G.inst.k, v }; S.play('click'); S.buzz(10); onVal(v); };
    if (b.kind === 'player') return html`<div className="pgrid">${b.ids.map(id => html`<button type="button" key=${id} aria-pressed=${val === id} onClick=${() => tap(id)}><${Av} p=${P(G, id)} s="s" /><span>${N(G, id)}</span></button>`)}</div>`;
    if (b.kind === 'scale') return html`<div className="scale" role="group">${Array.from({ length: 10 }, (_, i) => html`<button type="button" key=${i} aria-pressed=${val === i + 1} onClick=${() => tap(i + 1)}>${i + 1}</button>`)}</div>`;
    if (b.kind === 'amount' || b.kind === 'text') {
      const num = b.kind === 'amount', v = num ? Math.min(999999999, parseInt(String(x).replace(/\D/g, ''), 10)) : x.trim().slice(0, b.max || 40), ok = num ? v >= 0 : v.length > 0;
      if (val != null && !big) return html`<div className="ans" style=${{ background: 'var(--ink)', color: 'var(--cream)' }}><span>${num ? (val < 0 ? t('never$') : fmtMoney(val)) : val}</span><${IB} n="edit" label=${t('change')} onClick=${() => { setX(num ? (val < 0 ? '' : String(val)) : val); onVal(null); }} /></div>`;
      return html`<form className="col" onSubmit=${e => { e.preventDefault(); if (ok) tap(v); }}><input autoComplete="off" aria-label=${t(num ? 'amount' : 'text')} placeholder=${t(num ? 'amount' : 'text')} inputMode=${num ? 'numeric' : 'text'} maxLength=${num ? 11 : b.max || 40} value=${x} onChange=${e => setX(e.target.value)} /><button className="btn full" disabled=${!ok}>${t('valid')}${num && ok ? ' · ' + fmtMoney(v) : ''}</button>${num && html`<button type="button" className="lnk" onClick=${() => tap(-1)}>${t('never$')}</button>`}</form>`;
    }
    return html`<div className=${'opts ' + (b.two ? 'g2' : '')}>${b.opts.map(([v, l, c], i) => html`<button type="button" key=${v} className=${'ans ' + (c || '') + (b.kind === 'ab' ? ' ab' : '')} aria-pressed=${val === v} disabled=${G.live && G.inst.mode === 'fill' && own && own.k === G.inst.k && own.v === l} onClick=${() => tap(v)}><span>${l}</span>${G.live && G.inst.mode === 'fill' && own && own.k === G.inst.k && own.v === l ? html`<small>${t('fiMine')}</small>` : null}</button>`)}</div>`;
  }
  /* ——— résultats, communs à tous les votes ——— */
  function tallyOf(b, votes, tal) { const n = {}; if (votes) Object.values(votes).forEach(v => { if (v != null) n[v] = (n[v] || 0) + 1; }); if (tal) for (const k in tal) n[k] = (n[k] || 0) + tal[k]; return n; }
  const tops = n => { const m = Math.max(0, ...Object.values(n)); return m ? Object.keys(n).filter(k => n[k] === m) : []; };
  /* qui a choisi quoi : seulement les manches annoncées, jamais un comptage à voix haute */
  const shows = (G, b) => !!G.inst.show && !(G.u.an);
  const By = ({ G, ids, pl }) => ids.length ? html`<small className="by">${pl ? t('byV') + ' ' : ''}${ids.slice(0, 8).map(id => N(G, id)).join(', ')}${ids.length > 8 ? ' +' + (ids.length - 8) : ''}</small>` : null;
  const Open = () => html`<p className="open"><${Ic} n="eye" />${t('openV')}</p>`;
  function Results({ G, b }) {
    const u = G.u, votes = u.votes || {}, n = tallyOf(b, votes, u.tal), tot = Object.values(n).reduce((a, x) => a + x, 0), top = tops(n);
    useEffect(() => { S.play('reveal'); S.buzz([20, 40, 30]); }, []);
    if (b.kind === 'amount') { const e = Object.entries(votes).filter(x => x[1] != null).sort((x, y) => (x[1] < 0 ? 1e12 : x[1]) - (y[1] < 0 ? 1e12 : y[1])), m = Math.max(1, ...e.map(x => x[1])); return html`<div className="opts">${e.map(([id, v], i) => html`<div className=${'ans ' + (i === 0 && v >= 0 ? 'win' : '')} key=${id}><i style=${{ transform: `scaleX(${v < 0 ? 1 : Math.max(.04, Math.log10(v + 1) / Math.log10(m + 1))})` }} /><span className="row"><${Av} p=${P(G, id)} s="s" />${N(G, id)}</span><span className="n">${v < 0 ? t('o_never') : fmtMoney(v)}</span></div>`)}</div>`; }
    if (b.kind === 'text') { const a = G.inst.active[0], tr = votes[a]; return html`<div className="col">${tr != null && html`<div className="ans win"><span><small>${t('gTrue', { n: N(G, a) })}</small><br />${tr}</span></div>`}<div className="opts">${Object.entries(votes).filter(x => x[0] !== a && x[1] != null).map(([id, v]) => html`<button type="button" key=${id} className=${'ans ' + ((u.right || []).includes(id) ? 'win' : '')} disabled=${!G.host} style=${{ opacity: 1 }} onClick=${() => G.act('right', id)}><span className="row"><${Av} p=${P(G, id)} s="s" /><span>${v}</span></span><span className="n">${(u.right || []).includes(id) ? '✓' : ''}</span></button>`)}</div>${G.host && html`<p className="sm center">${t('gRight')}</p>`}</div>`; }
    if (b.kind === 'scale') { const vals = Object.entries(votes).filter(x => x[1] != null), all = []; for (const k in n) for (let i = 0; i < n[k]; i++) all.push(+k); const avg = all.length ? all.reduce((a, x) => a + x, 0) / all.length : 0; const far = vals.length > 2 ? vals.slice().sort((x, y) => Math.abs(y[1] - avg) - Math.abs(x[1] - avg))[0] : null; return html`<div className="col center"><div className="huge">${avg.toFixed(1).replace('.', UI.lang() === 'en' ? '.' : ',')}</div><p className="ins">${t('avg')}</p>${!shows(G, b) && html`<div className="scale" aria-hidden="true">${Array.from({ length: 10 }, (_, i) => html`<button key=${i} tabIndex="-1" aria-pressed=${!!n[i + 1]}>${i + 1}${n[i + 1] > 1 ? html`<sup>×${n[i + 1]}</sup>` : null}</button>`)}</div>`}${far && Math.abs(far[1] - avg) > 1.5 && html`<p><b>${t('lonely', { n: N(G, far[0]) })}</b></p>`}${shows(G, b) && html`<div className="opts notes">${Object.keys(n).sort((x, y) => y - x).map(k => html`<div className="ans" key=${k}><b>${k}</b><span>${vals.filter(x => String(x[1]) === k).map(x => N(G, x[0])).join(', ')}</span></div>`)}</div>`}</div>`; }
    const lieIx = G.inst.mode === 'lie' ? u.lie : null, imp = G.inst.mode === 'impostor' ? G.inst.imp : u.an && u.an.list[u.ix || 0] ? u.an.list[u.ix || 0].by : null;
    const rows = b.kind === 'player' ? b.ids.filter(id => n[id] || b.ids.length < 5 || id === imp).sort((x, y) => (n[y] || 0) - (n[x] || 0)).slice(0, 6).map(id => [id, N(G, id), '', id]) : b.opts;
    return html`<div className="col">${top.length > 1 && lieIx == null && imp == null && html`<p className="center"><b>${t('tie')}</b></p>`}<div className="opts">${rows.map(([v, l, c, id]) => { const k = n[v] || 0, win = lieIx != null ? String(lieIx) === v : imp ? imp === v : top.includes(v) && top.length < rows.length; return html`<div key=${v} className=${'ans ' + (b.kind === 'ab' ? 'ab ' : '') + (win ? 'win' : c || '')}><i style=${{ transform: `scaleX(${tot ? k / tot : 0})` }} /><span className="row">${id && html`<${Av} p=${P(G, id)} s="s" />`}<span>${l}${shows(G, b) && html`<${By} G=${G} pl=${b.kind === 'player'} ids=${Object.keys(votes).filter(x => String(votes[x]) === v)} />`}</span></span><span className="n">${b.kind === 'player' ? k : Math.round(tot ? k / tot * 100 : 0) + ' %'}</span></div>`; })}</div></div>`;
  }
  /* ——— vote sur téléphone partagé : on compte à voix haute, ou bulletin secret ——— */
  function Tally({ G, b }) {
    const u = G.u, n = u.tal || {}, tot = Object.values(n).reduce((a, x) => a + x, 0), top = tops(n), add = v => { S.play('pop'); S.buzz(8); G.act('tally', v); }, full = tot >= b.voters.length;
    if (b.kind === 'player') return html`<div className="pgrid">${b.ids.map(id => html`<button type="button" key=${id} aria-pressed=${top.includes(id)} onClick=${() => add(id)}><${Av} p=${P(G, id)} s="s" /><span>${N(G, id)}</span>${n[id] ? html`<span className="n">${n[id]}</span>` : null}</button>`)}</div>`;
    if (b.kind === 'scale') { const s = Object.entries(n).reduce((a, [k, x]) => a + k * x, 0); return html`<div className="col"><div className="scale">${Array.from({ length: 10 }, (_, i) => html`<button type="button" key=${i} disabled=${full} aria-pressed=${!!n[i + 1]} onClick=${() => add(i + 1)}>${i + 1}${n[i + 1] > 1 ? html`<sup>×${n[i + 1]}</sup>` : null}</button>`)}</div>${tot > 0 && html`<p className="center"><b>${t('avg')} ${(s / tot).toFixed(1).replace('.', UI.lang() === 'en' ? '.' : ',')}</b> · ${tot}/${b.voters.length}</p>`}</div>`; }
    return html`<div className=${'opts ' + (b.two ? 'g2' : '')} style=${b.kind === 'ab' ? { flex: 1 } : null}>${b.opts.map(([v, l, c], i) => html`<button type="button" key=${v} disabled=${full && !n[v]} className=${'ans ' + (c || '') + (b.kind === 'ab' ? ' ab ' + (i ? 'b' : '') : '')} onClick=${() => !full && add(v)}><i style=${{ transform: `scaleX(${tot ? (n[v] || 0) / tot : 0})` }} /><span>${l}</span>${tot ? html`<span className="n">${Math.round((n[v] || 0) / tot * 100)} %</span>` : null}</button>`)}</div>`;
  }
  function Vote({ G, b, title }) {
    const u = G.u, [sec, setSec] = useState(false), V = voters(G, b), done = V.filter(id => u.votes && u.votes[id] != null).length, seen = u.vd || [], got = G.host ? done : seen.length;
    const last = useRef(got); useEffect(() => { if (got > last.current) S.play('pop'); last.current = got; }, [got]);
    if (u.rev) return html`<${Results} G=${G} b=${b} />`;
    if (G.live) {
      const mine = G.me && V.includes(G.me), val = G.my !== undefined ? G.my : (u.votes || {})[G.me];
      return html`<div className="col">${title && html`<p className="ins">${title}</p>`}${shows(G, b) && html`<${Open} />`}${mine ? html`<${Ballot} G=${G} b=${b} val=${val} onVal=${v => G.act('vote', v)} />` : html`<p className="center ins">${t(G.inst.mode === 'judge' ? 'juWait' : 'notVoter')}</p>`}
        <div className="stat" aria-live="polite">${mine && val != null ? (G.pending ? t('sending') : t('sent') + ' ✓') : null}</div><div className="dotz" aria-label=${t('voted', { a: got, b: V.length })}>${V.map((id, i) => html`<i key=${id} className=${i < got ? 'on' : ''} />`)}</div>
        ${G.host && got > 0 && got < V.length && html`<button className="btn alt full" onClick=${() => G.act('reveal')}>${t('reveal')} · ${got}/${V.length}</button>`}</div>`;
    }
    const tot = Object.values(u.tal || {}).reduce((a, x) => a + x, 0), open = b.kind === 'amount' || b.kind === 'text';
    return html`<div className="col" style=${b.kind === 'ab' ? { flex: 1 } : null}>${title && html`<p className="ins">${title}</p>`}${!open && html`<${Tally} G=${G} b=${b} />`}
      <div className="wrap">${G.inst.mode === 'who' && html`<${Count} G=${G} />`}${G.inst.mode === 'point' && html`<${Count} G=${G} big=${1} />`}<button type="button" className="chip" onClick=${() => setSec(true)}><${Ic} n="eye" />${t(b.kind === 'amount' ? 'secretAmt' : b.kind === 'text' ? 'gW' : shows(G, b) ? 'secretN' : 'secret')}</button>${tot > 0 && html`<button type="button" className="chip" onClick=${() => G.act('retally')}>${t('reset')}</button>`}</div>
      ${sec && html`<${SecretVote} G=${G} b=${b} title=${title} onDone=${v => { setSec(false); if (v) G.act('setvotes', v); }} />`}</div>`;
  }
  /* un téléphone, plusieurs votants : passage de main en main */
  function SecretVote({ G, b, title, onDone }) {
    const [i, setI] = useState(0), [open, setOpen] = useState(false), [val, setVal] = useState(null), [votes, setVotes] = useState({}), id = b.voters[i], q = G.inst.mode === 'impostor' ? '' : b.kind === 'ab' ? '' : text(G, G.inst);
    const next = v => { const o = { ...votes, [id]: v }; setVotes(o); setOpen(false); setVal(null); if (i + 1 >= b.voters.length) onDone(o); else setI(i + 1); };
    const direct = b.kind === 'amount' || b.kind === 'text';
    return html`<div className="cover" style=${{ '--m': A.cols[P(G, id).ci % 7] }} role="dialog" aria-modal="true">${!open ? html`<p>${i + 1} / ${b.voters.length}</p><p className="ins">${t('give')}</p><${Av} p=${P(G, id)} s="l" /><h1>${N(G, id)}</h1><p className="ins">${t('noPeek')}</p><button className="btn" onClick=${() => setOpen(true)}>${t('iam', { n: N(G, id) })}</button>${i > 0 && html`<button className="lnk" onClick=${() => onDone(votes)}>${t('stopNow')}</button>`}<button className="lnk" onClick=${() => onDone(null)}>${t('cancel')}</button><p className="sm ins">${t('local')}</p>`
      : html`<div className="wd col"><h2>${q || title || ''}</h2>${shows(G, b) && !direct && html`<${Open} />`}<${Ballot} key=${id} G=${G} b=${b} val=${val} big=${1} onVal=${v => { if (direct) next(v); else setVal(v); }} />${!direct && html`<button className="btn full" disabled=${val == null} onClick=${() => next(val)}>${t('valid')}</button>`}</div>`}</div>`;
  }
  function Count({ G, big }) {
    const cd = G.u.cd, [n, setN] = useState(0), done = useRef(G.u.cd);
    useEffect(() => { if (!cd || cd === done.current) return; done.current = cd; let k = 3; setN(3); S.play('tick'); const iv = setInterval(() => { k--; setN(k > 0 ? k : -1); S.play(k > 0 ? 'tick' : 'reveal'); if (k <= 0) { clearInterval(iv); S.buzz(60); setTimeout(() => setN(0), 1300); } }, 800); return () => clearInterval(iv); }, [cd]);
    return html`<button type="button" className=${big ? 'btn full' : 'chip'} onClick=${() => G.act('cd')}><${Ic} n="bolt" />${t('count')}</button>${n !== 0 && html`<div className="cover" style=${{ '--m': 'var(--lime)' }} aria-live="assertive"><div className="huge" key=${n}>${n > 0 ? n : t('point')}</div></div>`}`;
  }

  /* ——— pièce ——— */
  const Peek = ({ G, id, label, color, children }) => { const [on, setOn] = useState(false); return !on ? html`<button className="btn full" onClick=${() => setOn(true)}><${Ic} n="eye" />${label}</button>` : html`<div className="cover" style=${{ '--m': color }} role="dialog" aria-modal="true">${children(() => setOn(false))}</div>`; };
  function Coin({ G }) {
    const i = G.inst, u = G.u, a = i.active[0], c = G.card(i.card), rule = G.set.coinRule, res = u.coin || [], needOk = c.ax.s >= 2 || c.ax.p >= 4, [land, setLand] = useState(!!u.coinSeen);
    const flips = res.length, on = flips > 0; useEffect(() => { if (!flips) { setLand(false); return; } setLand(false); S.play('coin'); const x = setTimeout(() => { setLand(true); S.play('click'); S.buzz(30); }, document.body.classList.contains('still') ? 50 : 1950); return () => clearTimeout(x); }, [flips]);
    const lastRes = res[flips - 1], more = rule === 'two' && lastRes === 'T' && flips < 2, show = rule === 'all' ? on : rule === 'heads' ? lastRes === 'H' : rule === 'two' ? flips === 2 && res.every(x => x === 'T') : lastRes === 'T';
    const others = here(G).filter(p => p.id !== a);
    if (!u.named) {
      if (!can(G, a)) return html`<div className="q"><div style=${{ fontSize: 'clamp(26px,8vw,40px)' }}>${t('coinWait', { n: N(G, a) })}</div></div>`;
      const pickName = close => html`<div className="wd col"><p className="ins">${t('coinHold')}</p><h1>${text(G, i)}</h1><p className="ins">${t('coinWho')}</p><div className="pgrid">${others.map(p => html`<button type="button" key=${p.id} onClick=${() => { S.play('pop'); G.act('named', p.id); close(); }}><${Av} p=${p} s="s" /><span>${p.name}</span></button>`)}</div></div>`;
      return html`<div className="q"><div style=${{ fontSize: 'clamp(28px,8.500vw,44px)' }}>${t('coin1', { n: N(G, a) })}</div></div><p className="ins">${G.live ? t('coinHold') : t('noPeek')}</p><${Peek} label=${G.live ? t('coinHold').split(',')[0] : t('iam', { n: N(G, a) })} color="var(--butter)">${pickName}<//>`;
    }
    return html`<p className="d" style=${{ fontSize: 24 }}>${t('coinNamed', { a: N(G, a), b: N(G, u.named) })}</p>
      <div className="coin" role="img" aria-label=${land ? t(lastRes === 'T' ? 'tails' : 'heads') : ''}><div key=${flips} className=${on ? 'fly' : ''} style=${{ '--r': (lastRes === 'T' ? 1980 : 1800) + 'deg' }}><${Svg} s=${A.coinFace(1)} /><${Svg} c="bk" s=${A.coinFace(0)} /></div></div>
      ${!on && html`<p className="center ins">${t('coinTurn', { n: N(G, u.named) })}</p>`}
      ${(!on || (land && more)) && can(G, u.named) && html`<button className="btn full" onClick=${() => G.act('flip')}>${t('coinFlip')}</button>`}
      ${on && land && !more && html`<p className="center d" style=${{ fontSize: 26 }}>${rule === 'all' ? '' : t(lastRes === 'T' ? 'tails' : 'heads')}</p>${!show ? html`<p className="center"><b>${t('coinKeep')}</b></p>` : needOk && u.ok === undefined ? (can(G, u.named) ? html`<p className="center ins">${t('coinOk', { n: N(G, u.named) })}</p><div className="two"><button className="btn" onClick=${() => G.act('ok', true)}>${t('coinYes')}</button><button className="btn alt" onClick=${() => G.act('ok', false)}>${t('coinNo')}</button></div>` : html`<p className="center ins">${t('coinOk', { n: N(G, u.named) })}</p>`) : needOk && !u.ok ? html`<p className="center"><b>${t('coinKeep')}</b></p>` : html`<div className="fol"><small>${t('coinShow')}</small><p className="d" style=${{ fontSize: 'clamp(20px,6vw,30px)' }}>${text(G, i)}</p></div>`}`}`;
  }

  /* ——— bouteille ——— */
  function Bottle({ G }) {
    const i = G.inst, u = G.u, ids = (i.circle || here(G).map(p => p.id)), n = ids.length, two = i.active.length > 1, spun = u.spun || 0, need = two ? 2 : 1, [rot, setRot] = useState(0), [busy, setBusy] = useState(false), [lit, setLit] = useState(spun), tm = useRef();
    const ang = k => k / n * 360, still = document.body.classList.contains('still') || matchMedia('(prefers-reduced-motion:reduce)').matches;
    useEffect(() => { if (spun <= lit) return; const k = ids.indexOf(i.active[spun - 1]); setBusy(true); setRot(r => Math.ceil(r / 360) * 360 + 360 * 5 + ang(k) + (i.jit || 0) * (360 / n) * .8); S.play('bottle'); tm.current = setTimeout(() => { setBusy(false); setLit(spun); S.play('reveal'); S.buzz([20, 30, 60]); if (spun >= need) setTimeout(() => G.act('landed'), 900); }, still ? 60 : 3650); return () => clearTimeout(tm.current); }, [spun]);
    const sz = Math.max(24, Math.min(50, 640 / n)), first = i.active[0];
    return html`<div className="circle">${ids.map((id, k) => { const a = ang(k) * Math.PI / 180, on = i.active.slice(0, lit).includes(id); return html`<div key=${id} className=${'pp ' + (on ? 'on' : '')} style=${{ left: 50 + 42 * Math.sin(a) + '%', top: 50 - 42 * Math.cos(a) + '%' }}><span className="av" style=${{ width: sz, height: sz, fontSize: sz * .36, background: A.cols[P(G, id).ci % 7] }}>${UI.init(N(G, id))}</span>${(n < 13 || on) && html`<span>${N(G, id)}</span>`}</div>`; })}<div className="bot"><div style=${{ transform: `rotate(${rot}deg)` }}><${Svg} s=${A.bottle()} /></div></div></div>
      <p className="center d" style=${{ fontSize: 22, minHeight: 26 }} aria-live="polite">${lit ? t('picked') + (UI.lang() === 'en' ? ': ' : ' : ') + i.active.slice(0, lit).map(x => N(G, x)).join(' ' + t('and') + ' ') : ''}</p>
      ${G.host || (G.live && spun && can(G, first)) ? html`<button className="btn full" disabled=${busy || spun >= need} onClick=${() => G.act('spin')}>${spun ? t('spin2') : t('spin')}</button>` : null}`;
  }

  /* ——— chrono ——— */
  function Timer({ G, secs, onEnd, children }) {
    const run = G.u.run, [left, setLeft] = useState(secs), [over, setOver] = useState(false);
    useEffect(() => { if (!run) { setLeft(secs); setOver(false); return; } setOver(false); const s = performance.now(); let lastT = secs, raf; const f = () => { const l = Math.max(0, secs - (performance.now() - s) / 1000); setLeft(l); if (Math.ceil(l) < lastT && l > 0) { lastT = Math.ceil(l); S.play('tick'); } if (l <= 0) { setOver(true); S.play('end'); S.buzz([80, 40, 80]); onEnd && onEnd(); } else raf = setTimeout(f, 60); }; f(); return () => clearTimeout(raf); }, [run]);
    const R = 54, c = 2 * Math.PI * R;
    return html`<div className="timer" role="timer" aria-label=${Math.ceil(left)}><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r=${R} fill="none" stroke="rgba(23,20,28,.15)" strokeWidth="11" /><circle cx="60" cy="60" r=${R} fill="none" stroke="#17141C" strokeWidth="11" strokeLinecap="round" strokeDasharray=${c} strokeDashoffset=${c * (1 - left / secs)} /></svg><b>${Math.ceil(left)}</b></div>${over ? children : html`<button className="btn full" disabled=${!!run} onClick=${() => G.act('run')}>${t('start')}</button>`}`;
  }

  /* ——— chrono de réponse : un temps idéal par jeu, ou celui choisi au curseur ——— */
  const IDEAL = { point: 10, who: 10, never: 10, yesno: 5, flag: 10, wyr: 15, price: 15, hot: 15, move: 15, tod: 30, dark: 25, deep: 30, story: 30, bottle: 30, duel: 30 };
  const clockSecs = G => { const i = G.inst, m = i.mode; if (!G.set.clock || !IDEAL[m] || i.ev && i.ev !== 'plot' || (m === 'tod' && !i.choice) || (m === 'bottle' && !G.u.landed) || G.u.rev) return 0; return G.set.secs || IDEAL[m]; };
  function Clock({ secs }) {
    const [k, setK] = useState(0), [left, setLeft] = useState(secs);
    useEffect(() => { let n = secs, iv; setLeft(secs); const go = setTimeout(() => { iv = setInterval(() => { n--; setLeft(n); if (n > 0 && n <= 3) S.play('tick'); if (n <= 0) { clearInterval(iv); S.play('end'); S.buzz([80, 40, 80]); } }, 1000); }, 1800); return () => { clearTimeout(go); clearInterval(iv); }; }, [k, secs]);
    return html`<button type="button" className=${'clk ' + (left <= 0 ? 'out' : left <= 3 ? 'hot' : '')} aria-label=${t('clkR') + ', ' + left + ' s'} onClick=${() => { S.play('click'); setK(k + 1); }}><i style=${{ transform: `scaleX(${Math.max(0, left / secs)})` }} /><b>${left > 0 ? left + ' s' : t('timeup')}</b></button>`;
  }

  /* ——— classement ——— */
  function Rank({ G }) {
    const i = G.inst, c = G.card(i.card), pl = c.itemsFr[0] === '@players', src = UI.lang() === 'en' ? c.itemsEn : c.itemsFr, lab = x => pl ? N(G, x) : UI.lang() === 'en' ? src[x] : C.nbsp(src[x]), u = G.u, mine = can(G, i.active[0]) || G.host, items = i.order || [];
    const [d, setD] = useState(null), ord = u.order || items, box = useRef();
    if (c.blind) {
      const pos = u.place || {}, k = Object.keys(pos).length, cur = items[k];
      return html`${cur !== undefined ? html`<div className="ans win"><span><small>${t('blindNow')}</small><br />${lab(cur)}</span><span className="n">${k + 1}/${items.length}</span></div>` : html`<p className="center"><b>${t('rankOk')}</b></p>`}<ol className="rk">${items.map((_, s) => pos[s] !== undefined ? html`<li key=${s} style=${{ cursor: 'default' }}><span className="n">${s + 1}</span><span className="grow">${lab(pos[s])}</span></li>` : html`<button type="button" className="slot" key=${s} disabled=${!mine || cur === undefined} onClick=${() => { S.play('pop'); G.act('place', [s, cur]); }}>${s + 1}</button>`)}</ol>`;
    }
    const mv = (a, b) => { if (b < 0 || b >= ord.length || a === b) return; const o = ord.slice(); o.splice(b, 0, o.splice(a, 1)[0]); S.play('click'); G.act('order', o); };
    const H = 62, down = (e, k) => { if (!mine || e.target.closest('button')) return; e.currentTarget.setPointerCapture(e.pointerId); setD({ k, y: e.clientY, dy: 0 }); }, move = e => { if (d) setD({ ...d, dy: e.clientY - d.y }); }, up = () => { if (d) { const to = Math.max(0, Math.min(ord.length - 1, d.k + Math.round(d.dy / H))); setD(null); mv(d.k, to); } };
    const to = d ? Math.max(0, Math.min(ord.length - 1, d.k + Math.round(d.dy / H))) : -1;
    return html`<p className="sm ins">${t('rankTop')}</p><ol className="rk" ref=${box}>${ord.map((x, k) => html`<li key=${x} className=${d && d.k === k ? 'drag' : ''} style=${{ transform: d ? (d.k === k ? `translateY(${d.dy}px) scale(1.03)` : k > d.k && k <= to ? `translateY(-${H}px)` : k < d.k && k >= to ? `translateY(${H}px)` : '') : '' }} onPointerDown=${e => { e.stopPropagation(); down(e, k); }} onPointerMove=${move} onPointerUp=${up} onPointerCancel=${() => setD(null)}><span className="n">${k + 1}</span><span className="grow">${lab(x)}</span>${mine && html`<${IB} n="up" label=${t('mUp') + ' : ' + lab(x)} disabled=${k === 0} onClick=${() => mv(k, k - 1)} /><${IB} n="down" label=${t('mDown') + ' : ' + lab(x)} disabled=${k === ord.length - 1} onClick=${() => mv(k, k + 1)} />`}</li>`)}</ol><p className="sm ins">${t('rankBot')}</p>`;
  }

  /* ——— trois vérités, un mensonge ——— */
  function Lie({ G, b }) {
    const i = G.inst, a = i.active[0], u = G.u, [w, setW] = useState(false), [x, setX] = useState(['', '', '', '']), [f, setF] = useState(null), ok = x.every(s => s.trim()) && f !== null;
    if (u.stm) return html`<${Vote} G=${G} b=${b} title=${t('lieQ')} />`;
    if (!can(G, a)) return html`<p className="ins">${t('chooses', { n: N(G, a) })}</p>`;
    return html`<button className="btn alt full" onClick=${() => setW(true)}>${t('lieW')}</button>${w && html`<div className="cover" style=${{ '--m': 'var(--lav)' }} role="dialog" aria-modal="true"><div className="wd col"><h2>${t('lieD')}</h2>${x.map((s, k) => html`<div className="row" key=${k}><input maxLength="90" aria-label=${t('lieN', { n: k + 1 })} placeholder=${t('lieN', { n: k + 1 })} value=${s} style=${{ fontSize: 16, textAlign: 'left' }} onChange=${e => setX(x.map((y, j) => j === k ? e.target.value : y))} /><button type="button" className="chip" style=${{ flex: 'none' }} aria-pressed=${f === k} onClick=${() => setF(k)}>${t('lieFake')}</button></div>`)}<p className="sm ins">${t('lieMem')}</p><button className="btn full" disabled=${!ok} onClick=${() => { G.act('stm', { l: x.map(s => s.trim()), f }); setW(false); }}>${t('valid')}</button><button className="lnk" onClick=${() => setW(false)}>${t('lieO')}</button></div></div>`}`;
  }

  /* ——— imposteur ——— */
  function Impostor({ G, b }) {
    const i = G.inst, u = G.u, w = AFTER_WORDS.find(x => x.id === i.pair), W = (UI.lang() === 'en' ? w.en : w.fr), good = W[i.flip], bad = W[1 - i.flip], noW = G.set.impNoWord, [k, setK] = useState(-1), [see, setSee] = useState(false);
    const word = id => id === i.imp ? (noW ? null : bad) : good;
    const face = id => html`${word(id) ? html`<p className="ins">${t('impWord')}</p><h1 style=${{ fontSize: 'clamp(38px,12vw,64px)' }}>${word(id)}</h1>` : html`<h1>${t('impNone')}</h1>`}`;
    if (u.rev) return html`<div className="q"><div style=${{ fontSize: 'clamp(26px,8vw,42px)' }}>${t('impWas', { n: N(G, i.imp) })}</div></div><p className="ins">${t('impWords', { a: good, b: noW ? '…' : bad })}</p><${Results} G=${G} b=${{ kind: 'player', ids: i.order }} />`;
    if (u.step === 'vote') return html`<${Vote} G=${G} b=${b} title=${t('impVote')} />`;
    const starter = i.order[0], live = G.live && G.me && P(G, G.me).dev;
    return html`<div className="q"><div style=${{ fontSize: 'clamp(24px,7.200vw,38px)' }}>${u.step === 'clue' || G.live ? t('impClue', { n: N(G, starter) }) : t(noW ? 'impD0' : 'impD')}</div></div>
      ${live && html`<${Peek} label=${t('impSee')} color="var(--lav)">${close => html`${face(G.me)}<button className="btn" onClick=${close}>${t('impHide')}</button>`}<//>`}
      ${!G.live && u.step !== 'clue' && html`<button className="btn full" onClick=${() => { setK(0); setSee(false); }}>${t('impDeal')}</button>`}
      ${(G.host && (u.step === 'clue' || G.live)) && html`<button className="btn ${G.live ? 'alt' : ''} full" onClick=${() => G.act('step', 'vote')}>${t('impVote')}</button>`}
      ${k >= 0 && html`<div className="cover" style=${{ '--m': A.cols[P(G, i.order[k]).ci % 7] }} role="dialog" aria-modal="true">${!see ? html`<p>${k + 1} / ${i.order.length}</p><p className="ins">${t('give')}</p><${Av} p=${P(G, i.order[k])} s="l" /><h1>${N(G, i.order[k])}</h1><button className="btn" onClick=${() => setSee(true)}>${t('impSee')}</button>` : html`${face(i.order[k])}<button className="btn" onClick=${() => { setSee(false); if (k + 1 < i.order.length) setK(k + 1); else { setK(-1); G.act('step', 'clue'); } }}>${t('impHide')}</button>`}</div>`}`;
  }
  /* ——— le clash : 20 secondes chacun, puis vote ——— */
  function Clash({ G, b }) {
    const u = G.u, k = u.ix || 0, a = G.inst.active, id = a[k], ctl = G.host || a.includes(G.me);
    if (u.step === 'vote') { const n = tallyOf(b, u.votes, u.tal); return html`<${Vote} G=${G} b=${b} title=${t('duelW')} />${tops(n).length === 1 && (u.rev || !G.live) && html`<div className="fol">${t('clEnd')}</div>`}`; }
    return html`<p className="d center" style=${{ fontSize: 'clamp(22px,6.500vw,32px)' }}>${t('clGo', { n: N(G, id) })}</p><${Timer} key=${k} G=${G} secs=${20} />${ctl && html`<button type="button" className="btn alt full" onClick=${() => G.act('turn')}>${k === 0 ? t('clNext', { n: N(G, a[1]) }) : t('clVote')}</button>`}`;
  }
  /* ——— confessions anonymes ——— */
  function Anon({ G, b }) {
    const u = G.u, k = u.ix || 0, [sec, setSec] = useState(false);
    if (u.step !== 'guess') return G.live ? html`<${Vote} G=${G} b=${b} title=${t('anW')} /><p className="sm ins center">${t('anMem')}</p>` : html`<button className="btn full" onClick=${() => setSec(true)}><${Ic} n="eye" />${t('anWrite')}</button><p className="sm ins center">${t('anMem')}</p>${sec && html`<${SecretVote} G=${G} b=${b} title=${t('anW')} onDone=${v => { setSec(false); if (v) G.act('setvotes', v); }} />`}`;
    const e = u.an.list[k], tot = u.an.n; if (!e) return html`<p className="d center" style=${{ fontSize: 28 }}>${t('anLast')}</p>`;
    const good = u.rev ? Object.values(u.votes || {}).filter(v => v === e.by).length : 0;
    return html`<div className="fol" key=${k} style=${{ background: 'var(--ink)', color: 'var(--cream)', padding: '18px 18px' }}><small>${k + 1} / ${tot}</small><p className="d" style=${{ fontSize: 'clamp(21px,6.200vw,32px)', overflowWrap: 'anywhere' }}>« ${e.x} »</p></div>
      ${u.rev ? html`<p className="d center" style=${{ fontSize: 'clamp(24px,7vw,36px)' }}>${t('anWas', { n: N(G, e.by) })}</p>${G.live && Object.keys(u.votes || {}).length ? good ? html`<${Results} G=${G} b=${b} />` : html`<p className="center"><b>${t('anNone')}</b></p>` : null}${G.host && html`<button className="btn full" onClick=${() => G.act('anonnext')}>${k + 1 < tot ? t('anNext') : t('ok')}</button>`}`
      : html`<${G.live ? Vote : Tally} key=${'v' + k} G=${G} b=${b} title=${t('anWho')} />${!G.live && html`<button className="btn full" onClick=${() => G.act('reveal')}>${t('reveal')}</button>`}`}`;
  }
  /* ——— phrases à trou : on écrit, on vote, puis les auteurs tombent ——— */
  function Fill({ G, b }) {
    const u = G.u, [sec, setSec] = useState(false);
    useEffect(() => { if (u.rev) { S.play('reveal'); S.buzz([20, 40, 30]); } }, [u.rev]);
    if (u.step !== 'guess') return html`${G.live ? html`<${Vote} G=${G} b=${b} title=${t('fiW')} />` : html`<button className="btn full" onClick=${() => setSec(true)}><${Ic} n="edit" />${t('anWrite')}</button>`}<p className="sm ins center">${t('fiMem')}</p>${sec && html`<${SecretVote} G=${G} b=${b} title=${t('fiW')} onDone=${v => { setSec(false); if (v) G.act('setvotes', v); }} />`}`;
    if (!u.rev) return html`${!G.live && html`<p className="ins">${t('fiQ')}</p>`}<${G.live ? Vote : Tally} key="v" G=${G} b=${b} title=${t('fiQ')} />${!G.live && html`<button className="btn full" onClick=${() => G.act('reveal')}>${t('reveal')}</button>`}`;
    const n = tallyOf(b, u.votes, u.tal), top = tops(n), rows = u.an.list.map((e, k) => ({ ...e, k: String(k), n: n[k] || 0 })).sort((x, y) => y.n - x.n);
    return html`<div className="opts">${rows.map(e => html`<div key=${e.k} className=${'ans ' + (top.includes(e.k) ? 'win' : '')}><span style=${{ overflowWrap: 'anywhere' }}>${e.x}<br /><small>${N(G, e.by)}</small></span><span className="n">${e.n}</span></div>`)}</div>`;
  }
  /* ——— gage : tiré au sort, sans alcool ——— */
  function Gage({ G }) {
    const g = G.u.gage, ctl = G.host || (G.inst.active || []).includes(G.me); useEffect(() => { if (g) { S.play('reveal'); S.buzz([20, 40, 30]); } }, [g && g.k]);
    return html`${g && html`<div className="fol" key=${g.k}><small>${g.p ? t('gaFor', { n: N(G, g.p) }) : t('gaT')}</small><p className="d" style=${{ fontSize: 'clamp(19px,5.600vw,26px)' }}>${L(AFTER_GAGES[g.i])}</p></div>`}${ctl && html`<button type="button" className="btn alt full" onClick=${() => G.act('gage')}>${t(g ? 'gaAgain' : 'gaDraw')}</button>`}`;
  }
  /* ——— le chouchou : on écrit sur quelqu'un, cette personne choisit ——— */
  function Judge({ G, b }) {
    const u = G.u, a = G.inst.active[0], [sec, setSec] = useState(false), w = t('juW', { n: N(G, a) });
    if (u.step !== 'guess') return html`${G.live ? html`<${Vote} G=${G} b=${b} title=${w} />` : html`<button className="btn full" onClick=${() => setSec(true)}><${Ic} n="edit" />${t('anWrite')}</button>`}<p className="sm ins center">${t('juMem')}</p>${sec && html`<${SecretVote} G=${G} b=${b} title=${w} onDone=${v => { setSec(false); if (v) G.act('setvotes', v); }} />`}`;
    const mine = can(G, a) && !u.rev, win = u.rev && u.votes ? u.votes[a] : null;
    return html`${!u.rev && html`<p className="ins">${t(mine ? 'juPick' : 'juPickW', { n: N(G, a) })}</p>`}<div className="opts">${u.an.list.map((e, k) => html`<button type="button" key=${k} className=${'ans ' + (win === String(k) ? 'win' : '')} disabled=${!mine} style=${{ opacity: 1 }} onClick=${() => { S.play('click'); G.act('pick', String(k)); }}><span style=${{ overflowWrap: 'anywhere' }}>${e.x}${u.rev && html`<br /><small>${N(G, e.by)}</small>`}</span>${win === String(k) && html`<span className="n">✓</span>`}</button>`)}</div>${u.rev && html`<${Gage} G=${G} />`}`;
  }
  function Court({ G, b }) {
    const i = G.inst, u = G.u, r = i.roles || {}, Role = ([id, l]) => html`<div className="row" key=${l}><${Av} p=${P(G, id)} s="s" /><b>${N(G, id)}</b><span className="ins">${l}</span></div>`, n = tallyOf(b, u.votes, u.tal), top = tops(n);
    return html`<div className="roles">${[[i.active[0], t('crAcc')], [r.pros, t('crPro')], [r.def, t('crDef')]].filter(x => x[0]).map(Role)}</div><${Vote} G=${G} b=${b} title=${t('crJury')} />${(u.rev || (!G.live && Object.values(n).reduce((a, x) => a + x, 0) >= b.voters.length)) && html`<div className="fol">${top.length === 1 && top[0] === '1' ? L(AFTER_T.pen.map(s => s.split(';')[i.pen || 0])) : top.length > 1 ? t('tie') : t('free1')}</div>`}`;
  }
  function Multi({ G }) {
    const i = G.inst, k = G.u.ix || 0, m = i.multi[k], a = i.active[0], mine = can(G, a) || G.host, flash = i.ev === 'flash'; const nx = v => { S.play('pop'); G.act('ix', k + 1); };
    if (!m) return html`<div className="q"><div style=${{ fontSize: 40 }}>${t('done')} !</div></div>`;
    return html`<p className="ins">${t('ev_' + i.ev + 'D', { n: N(G, a) })}</p><${Fit} key=${k} text=${text(G, { ...m, active: [a] })} max=${48} /><p className="center"><b>${k + 1} / ${i.multi.length}</b></p>${mine && (flash ? html`<div className="two"><button className="btn" onClick=${nx}>${t('o_yes')}</button><button className="btn" onClick=${nx}>${t('o_no')}</button></div>` : html`<div className="two"><button className="btn alt" onClick=${nx}>${t('pass')}</button><button className="btn" onClick=${nx}>${t('next')}</button></div>`)}`;
  }

  /* ——— corps de carte ——— */
  function Body({ G }) {
    const i = G.inst, u = G.u, b = ballot(G), a = i.active && i.active[0], E = AFTER_EVENTS;
    if (i.ev === 'reverse') return html`<${Fit} text=${t('ev_reverseD')} />`;
    if (i.ev === 'wild') return html`<${Fit} text=${t('ev_wildD', { n: N(G, a) })} max=${44} />${can(G, a) || G.host ? html`<div className="pgrid">${i.options.map(m => html`<button type="button" key=${m} onClick=${() => G.act('wild', m)}>${L(MODES[m].name)}</button>`)}</div>` : null}`;
    if (i.ev === 'side') return html`<${Fit} text=${L(E.side[i.i])} />`;
    if (i.ev === 'rule') return html`<${Fit} text=${L(E.rule[i.i])} /><p className="ins">${t('ev_ruleD')}</p>`;
    if (i.ev === 'compliment') return html`<${Fit} text=${C.resolve(E.compliment[i.i][UI.lang() === 'en' ? 1 : 0], env(G, i))} />`;
    if (i.ev === 'secret') return can(G, a) ? html`<${Fit} text=${t('ev_secretD', { n: N(G, a) })} max=${44} /><${Peek} label=${t('misSee')} color="var(--mint)">${close => html`<${Masc} k="impostor" /><h1>${L(E.secret[i.i])}</h1><button className="btn" onClick=${close}>${t('impHide')}</button>`}<//>` : html`<${Fit} text=${t('misWait', { n: N(G, a) })} max=${44} />`;
    if (i.ev === 'team') return html`<div className="two">${i.teams.map((g, k) => html`<div className="fol" key=${k}><b>${t(k ? 'tB' : 'tA')}</b><br />${g.map(id => N(G, id)).join(', ')}</div>`)}</div><${Fit} text=${C.resolve(E.team[i.i][UI.lang() === 'en' ? 1 : 0], env(G, i))} max=${40} /><${Vote} G=${G} b=${b} title=${t('duelW')} />`;
    if (i.multi) return html`<${Multi} G=${G} />`;
    if (i.mode === 'impostor') return html`<${Impostor} G=${G} b=${b} />`;
    if (i.mode === 'tod' && !i.choice) { const ks = Object.keys(i.alt); return can(G, a) ? html`<${Fit} text=${t('choose')} /><div className="col">${ks.map(k => html`<button key=${k} className="btn full" onClick=${() => G.act('side', k)}>${t(k)}</button>`)}${ks.length > 1 && html`<button className="btn alt full" onClick=${() => G.act('side', 'random')}>${t('random')}</button>`}</div>` : html`<${Fit} text=${t('chooses', { n: N(G, a) })} />`; }
    if (i.mode === 'bottle' && !u.landed) return html`<${Bottle} G=${G} />`;
    const c = G.card(i.card); if (!c) return html`<p>…</p>`;
    if (c.deck === 'coin') return html`<${Coin} G=${G} />`;
    const tx = text(G, i), F = m => html`<${Fit} text=${tx} max=${m} />`;
    const suite = html`<${Follow} G=${G} c=${c} b=${b} />`;
    if (c.deck === 'wyr') return html`<${Vote} G=${G} b=${b} />${suite}`;
    if (c.deck === 'rank') return html`${html`<p className="d" style=${{ fontSize: 'clamp(20px,5.600vw,26px)' }}>${tx}</p>`}${c.blind && html`<p className="ins">${t('blindD')}</p>`}<${Rank} G=${G} />`;
    if (c.deck === 'five') return html`${F(44)}<${Timer} G=${G} secs=${G.set.fiveSec}>${G.host || can(G, a) ? u.res === undefined ? html`<div className="two"><button className="btn" onClick=${() => G.act('res', true)}>${t('done')}</button><button className="btn alt" onClick=${() => G.act('res', false)}>${t('fail')}</button></div>` : html`<p className="center d" style=${{ fontSize: 28 }}>${t(u.res ? 'done' : 'fail')}</p>` : html`<p className="center"><b>${t('timeup')}</b></p>`}<//>`;
    if (c.deck === 'lie') return html`${F(40)}<p className="ins">${L([c.instFr, c.instEn])}</p><${Lie} G=${G} b=${b} />${suite}`;
    if (c.deck === 'court') return html`${F(38)}<${Court} G=${G} b=${b} />${suite}`;
    if (c.deck === 'clash') return html`${F(44)}<${Clash} G=${G} b=${b} />${suite}`;
    if (c.deck === 'anon') return html`${F(u.step === 'guess' ? 30 : 54)}<${Anon} G=${G} b=${b} />`;
    if (c.deck === 'judge') return html`${F(u.step === 'guess' ? 32 : 50)}<${Judge} G=${G} b=${b} />`;
    if (c.deck === 'bazar') return html`${F(46)}<${Gage} G=${G} />`;
    if (c.deck === 'fill') return html`${F(u.step === 'guess' ? 32 : 50)}<${Fill} G=${G} b=${b} />`;
    if (c.deck === 'guess') return html`${F(44)}<p className="ins">${t('gQ', { n: N(G, a) })}</p><${Vote} G=${G} b=${b} />${suite}`;
    const ins = c.deck === 'never' && G.set.drink === 'free' ? t('d_never_free') : c.deck === 'never' && G.set.drink === 'points' ? t('d_never_points') : L([c.instFr, c.instEn]);
    return html`${F()}${!(G.live && b) && !u.rev && html`<p className="ins">${ins}</p>`}${b && html`<${Vote} G=${G} b=${b} title=${b.q} />`}<${Follow} G=${G} c=${c} b=${b} />`;
  }
  /* relance : tirée par l'hôte parmi celles qui collent au vote ; {T} la personne la plus désignée, {S} la seule de son avis */
  const dit = new Set(), APRES = ['duel', 'clash', 'court', 'lie', 'guess', 'price'];
  function cibles(G, b, deck) {
    const u = G.u, n = b ? tallyOf(b, u.rev || !G.live ? u.votes : null, u.tal) : {}, tot = Object.values(n).reduce((a, x) => a + x, 0), top = b && b.kind === 'player' ? tops(n) : [], r = { tot, T: top.length === 1 && n[top[0]] > 1 ? top[0] : null, S: null };
    if (b && u.rev && shows(G, b) && ['wyr', 'yesno', 'flag', 'never'].includes(deck)) { const V = Object.entries(u.votes || {}).filter(x => x[1] != null), L1 = V.filter(x => n[x[1]] === 1); if (V.length > 2 && L1.length === 1 && (deck !== 'never' || L1[0][1] === '1')) r.S = L1[0][0]; }
    return r;
  }
  function Follow({ G, c, b }) {
    const f = c.followups, k = G.u.fo, box = useRef(), r = cibles(G, b, c.deck);
    useEffect(() => { if (k && box.current) box.current.scrollIntoView({ block: 'nearest', behavior: document.body.classList.contains('still') ? 'auto' : 'smooth' }); }, [k && k.i]);
    if (!f.length) return null;
    const go = () => {
      const qui = x => /\{T\}/.test(x) ? r.T : /\{S\}/.test(x) ? r.S : '', ok = f.map((x, i) => i).filter(i => qui(f[i][0]) !== null && (!k || k.i !== i));
      let L0 = ok.filter(i => !dit.has(f[i][0])); if (!L0.length) { ok.forEach(i => dit.delete(f[i][0])); L0 = ok; } if (!L0.length) return;
      const vis = L0.filter(i => qui(f[i][0])), L1 = vis.length && Math.random() < .6 ? vis : L0, i = L1[Math.floor(Math.random() * L1.length)]; dit.add(f[i][0]); S.play('pop'); G.act('fo', { i, p: qui(f[i][0]) || null });
    };
    const x = k && f[k.i], tx = x && L(x).replace(/\{[TS]\}/g, () => N(G, k.p)), wait = (G.live && b && !G.u.rev) || (APRES.includes(c.deck) && !r.tot);
    return html`${x && html`<div className="fol" ref=${box} key=${k.i}>${UI.lang() === 'en' ? tx : C.nbsp(tx)}</div>`}${G.host && !wait && html`<div><button type="button" className="chip" onClick=${go}><${Ic} n="chat" />${t('relance')}</button></div>`}`;
  }

  /* où est le téléphone, et qui le tient */
  function Where({ G }) {
    const i = G.inst, R = AFTER_RULES[i.mode], a = i.active || []; let k = R && R.pos;
    if (i.mode === 'bottle' && G.u.landed) k = a.length > 1 ? 'between' : 'give'; if (i.mode === 'event') k = i.ev === 'secret' ? 'secret' : a.length > 1 ? 'between' : a.length ? 'give' : 'table'; if (i.ev === 'double') k = 'between'; if (i.ev === 'flash' || i.ev === 'hotseat') k = 'other';
    if (G.u.step === 'guess') k = i.mode === 'judge' && !G.u.rev ? 'give' : 'table'; if (i.mode === 'coin' && G.u.named) return html`<p className="where"><${Ic} n="phone" />${L(AFTER_POS.give).replace('{n}', N(G, G.u.named))}</p>`;
    if (G.live) return null; if (k === 'between' && a.length < 2) k = 'give'; if (!k || (/give|secret|other/.test(k) && !a.length)) k = 'table';
    return html`<p className="where"><${Ic} n="phone" />${L(AFTER_POS[k]).replace('{n}', N(G, a[0])).replace('{m}', a[1] ? N(G, a[1]) : '')}</p>`;
  }
  function HowTo({ mode, live, first, game, onOk, onNever }) {
    const R = AFTER_RULES[mode], fam = MODES[mode].fam, gr = (first || game) && AFTER_GAME_RULES[fam], mk = gr ? C.GROUPS.find(g => g.k === fam).mk : mode, st = gr || (live ? R.many : R.one);
    return html`<div className="howto"><${Masc} k=${mk} c="hm" /><div>${first && html`<p className="ins">${t('newG')}</p>`}${!game && html`<h2>${L(MODES[mode].name)}</h2>`}</div><ol className="steps">${st.map((s, k) => html`<li key=${k}><b>${k + 1}</b><span>${L(s)}</span></li>`)}</ol>${onOk && html`<button className="btn go full" onClick=${onOk}>${t('gotIt')}</button>`}${onNever && html`<button className="lnk" onClick=${onNever}>${t('noHow')}</button>`}</div>`;
  }

  /* ——— la carte ——— */
  function PlayCard({ G, dir, onSwipe, tools, intro, onHow }) {
    const i = G.inst, mk = i.mode === 'event' ? ({ secret: 'impostor', wild: 'chaos', compliment: 'guess', team: 'duel', flash: 'yesno', hotseat: 'dark' }[i.ev] || 'event') : i.mode, act = i.mode === 'bottle' && !G.u.landed ? [] : (i.active || []), r = useRef(), st = useRef(null), [dx, setDx] = useState(0);
    const mine = G.me && act.includes(G.me) && G.live;
    useEffect(() => { if (mine) { S.buzz([40, 60, 40]); S.play('join'); } }, [i.k, mine]);
    const pd = e => { if (e.pointerType === 'mouse' && e.button) return; if (e.target.closest('button:not(.mkb),input,textarea,select,.rk,.circle')) return; st.current = { x: e.clientX, y: e.clientY, id: e.pointerId, on: false }; };
    const pm = e => { const s = st.current; if (!s || !onSwipe) return; const x = e.clientX - s.x, y = e.clientY - s.y; if (!s.on) { if (Math.abs(x) < 14 || Math.abs(x) < Math.abs(y) * 1.4) return; s.on = true; try { r.current.setPointerCapture(s.id); } catch (e) { } } setDx(x); };
    const pu = () => { const s = st.current; st.current = null; if (s && s.on && Math.abs(dx) > 86 && onSwipe) onSwipe(dx < 0 ? 1 : -1); setDx(0); };
    const who = act.length ? (mine && act.length === 1 ? t('yours', { n: N(G, act[0]) }) : act.length > 1 ? act.map(x => N(G, x)).join(i.mode === 'duel' || i.mode === 'clash' || i.variant === 'duel' ? ' ' + t('vs') + ' ' : ' ' + t('and') + ' ') : t('forP', { n: N(G, act[0]) })) : i.mode === 'bottle' ? '' : t('forAll');
    return html`<div className="card enter" ref=${r} style=${{ '--from': dir < 0 ? '-60%' : '60%', '--rot': dir < 0 ? '-7deg' : '7deg', transform: dx ? `translateX(${dx}px) rotate(${dx / 28}deg)` : '', transition: dx ? 'none' : 'transform .25s' }} onPointerDown=${pd} onPointerMove=${pm} onPointerUp=${pu} onPointerCancel=${pu}>${intro && html`<div className="cin">${intro}</div>`}${!intro && html`<${React.Fragment}>
      <div className="cin"><div className="chead"><div className="grow col" style=${{ gap: 8 }}>${i.ev && html`<span className="evt">${t('ev_' + i.ev)}</span>`}${i.mode === 'bottle' && G.u.landed && html`<span className="evt">${t('bv_' + i.variant)}</span>`}<div className="forp">${act.length > 0 && html`<span className="avs row" style=${{ gap: 0 }}>${act.map(x => html`<${Av} key=${x} p=${P(G, x)} />`)}</span>`}<span>${who}</span></div>${i.ev && ['plot', 'double', 'gvote', 'lore', 'comeback'].includes(i.ev) && html`<p className="sm ins">${t('ev_' + i.ev + 'D')}</p>`}</div>${onHow && AFTER_RULES[i.mode] ? html`<button type="button" className="mkb" aria-label=${t('how')} onClick=${onHow} onContextMenu=${e => { e.preventDefault(); onHow(); }}><${Masc} k=${mk} c="mk" /></button>` : html`<${Masc} k=${mk} c="mk" />`}</div><${Where} G=${G} /><${Body} G=${G} /></div>${tools}<//>`}</div>`;
  }
  window.PLAY = { Clock, clockSecs, PlayCard, HowTo, ballot, voters, tallyOf, tops, text, P, N, here };
})();
