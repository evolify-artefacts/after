/* AFTER. — moteur de jeu : tirage pondéré, équité, limites individuelles, événements. Aucun accès au DOM. */
(function () {
  'use strict';
  const C = window.AFTER_CONTENT, { AXES, MODES } = C;

  /* ——— aléatoire à graine (mulberry32), état gardé dans la partie ——— */
  function rnd(s) { s.rng = (s.rng + 0x6D2B79F5) >>> 0; let t = s.rng; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
  const ri = (s, n) => Math.floor(rnd(s) * n);
  const pick = (s, a) => a[ri(s, a.length)];
  function shuffle(s, a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = ri(s, i + 1);[a[i], a[j]] = [a[j], a[i]]; } return a; }
  function wpick(s, a, w) { let t = 0; const ws = a.map(x => { const v = Math.max(0, w(x)); t += v; return v; }); if (!t) return a.length ? pick(s, a) : null; let r = rnd(s) * t; for (let i = 0; i < a.length; i++) { r -= ws[i]; if (r < 0) return a[i]; } return a[a.length - 1]; }
  function hashSeed(str) { let h = 2166136261; for (const c of String(str)) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
  function trueSeed() { try { const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0]; } catch (e) { return (Date.now() ^ Math.random() * 1e9) >>> 0; } }

  /* avec qui on joue : le mélange de jeux, l'intensité, et la place des questions intimes (hot, 0 à 5) */
  const PRESETS = {
    work: { ax: [5, 0, 3, 3, 3, 2, 4], hot: 0, modes: ['point', 'who', 'yesno', 'never', 'wyr', 'judge', 'fill', 'bazar', 'tod', 'flag', 'hot', 'clash', 'coin', 'move', 'story', 'rank', 'lie', 'impostor', 'court', 'duel', 'guess', 'price', 'five'] },
    meet: { ax: [5, 2, 4, 4, 4, 3, 4], hot: 1, modes: ['move', 'point', 'who', 'wyr', 'yesno', 'never', 'tod', 'fill', 'judge', 'five', 'guess', 'rank', 'lie', 'flag', 'price', 'story'] },
    friends: { ax: [5, 4, 5, 5, 5, 4, 5], hot: 3, modes: ['point', 'who', 'move', 'tod', 'never', 'fill', 'judge', 'bazar', 'clash', 'duel', 'coin', 'anon', 'wyr', 'price', 'flag', 'story', 'court', 'yesno', 'five', 'guess', 'impostor'] },
    party: { ax: [5, 5, 5, 5, 4, 5, 5], hot: 4, modes: ['point', 'move', 'bazar', 'never', 'tod', 'bottle', 'who', 'clash', 'duel', 'coin', 'anon', 'fill', 'judge', 'five', 'yesno', 'wyr', 'court', 'dark'] },
    close: { ax: [5, 5, 5, 5, 5, 4, 4], hot: 5, modes: ['dark', 'tod', 'never', 'wyr', 'yesno', 'flag', 'price', 'story', 'deep', 'bottle', 'point', 'coin', 'anon', 'move'] }
  };
  const HOT_AX = [0, 2, 4, 5, 5, 5], HOT_SHARE = [0, 0, .1, .22, .4, .62];
  const axObj = a => { const o = {}; AXES.forEach((k, i) => o[k] = a[i]); return o; };

  function create(o) {
    const seed = o.seed ? hashSeed(o.seed) : trueSeed();
    return {
      v: 1, id: 's' + seed.toString(36) + Date.now().toString(36), seed: o.seed || seed.toString(36), seeded: !!o.seed, rng: seed,
      players: o.players.map(p => ({ ...p })), names: Object.fromEntries(o.players.map(p => [p.id, p.name])), group: o.group || '',
      modes: o.modes.slice(), ax: { ...o.ax }, excl: (o.excl || []).slice(), drink: o.drink || 'free', compete: !!o.compete, auto: !!o.auto, minutes: o.minutes || 0, len: o.len || 0, tone: o.tone || '', hot: o.hot == null ? null : o.hot, only: !!o.only, gk: o.gk || '',
      order: o.order || 'random', events: o.events !== false, coinRule: o.coinRule || 'tails', fiveSec: o.fiveSec || 5, impNoWord: !!o.impNoWord,
      phase: 0, phaseManual: false, dir: 1, started: o.now || Date.now(), counts: {}, pts: {}, votes: {}, wins: {}, seen: {}, hist: [], idx: -1, n: 0, lastEv: 0, recentVars: [], rule: null, missions: [], likes: {}, k: 0
    };
  }

  /* ——— limites ——— */
  function allows(p, c, active) {
    if ((p.excl || []).some(t => c.themes.includes(t))) return false;
    if (c.ax.s >= 1 && p.intimate === false) return false;
    if (c.ax.s >= 3 && !p.dark) return false;
    if (c.flirt && !p.flirt) return false;
    if (active && c.ax.a >= 3 && p.physical === false) return false;
    return true;
  }
  const everyone = c => c.constraints.everyoneMustAllow;
  function groupOk(s, c, ctx) {
    if (s.tone === 'work') { if (!c.work && !c.clean) return false; } else if (c.work) return false;
    if (c.flirt && s.hot != null && s.hot < 3) return false;
    if (AXES.some(a => c.ax[a] > s.ax[a])) return false;
    if (c.themes.some(t => s.excl.includes(t))) return false;
    if (ctx.hidden && ctx.hidden.has(c.id)) return false;
    return true;
  }
  const present = s => s.players.filter(p => !p.off);
  /* cartes entre filles et mecs : il faut du monde des deux côtés ; « ne veut pas dire » n’est jamais visé */
  const GEN = { F: 'f', M: 'm' };
  function genderOk(s, c, taken) {
    if (!c.need) return true; const P = present(s);
    if (['f', 'm'].some(g => P.filter(p => p.gender === g).length < c.need[g])) return false;
    return c.letters.every(l => !GEN[l] || P.some(p => p.gender === GEN[l] && !(taken || []).includes(p.id) && allows(p, c, false)));
  }
  function castable(s, c) {
    const P = present(s); if (P.length < c.minPlayers || !genderOk(s, c)) return false;
    if (everyone(c) && !P.every(p => allows(p, c, false))) return false;
    const act = P.filter(p => allows(p, c, true)).length, any = P.filter(p => allows(p, c, false)).length;
    return act >= c.activeN && any >= c.activeN + c.extra;
  }
  function modesOn(s) {
    const n = present(s).length; let m = s.modes.slice();
    if (m.includes('chaos')) { const d = s.tone !== 'work' && (m.includes('dark') || (s.ax.s >= 3 && s.players.some(p => p.dark))); m = Object.keys(MODES).filter(k => k !== 'chaos' && (k !== 'dark' || d)); }
    return m.filter(k => MODES[k] && MODES[k].min <= n);
  }
  /* pendant un même tirage, chaque paquet n'est calculé qu'une fois ; « mark » le remet à zéro */
  let memo = null; const parJeu = new WeakMap();
  /* les cartes d'un jeu, triées une seule fois */
  function ofMode(ctx, mode) { let o = parJeu.get(ctx.cards); if (!o) parJeu.set(ctx.cards, o = {}); return o[mode] || (o[mode] = ctx.cards.filter(c => mode === 'bottle' ? c.deck === 'bottle' : MODES[mode].decks.includes(c.deck))); }
  /* reste-t-il une carte ? on s'arrête à la première trouvée */
  const any = (s, ctx, mode, seenToo) => ofMode(ctx, mode).some(c => (seenToo || !s.seen[c.id]) && groupOk(s, c, ctx) && castable(s, c));
  function pool(s, ctx, mode, seenToo) {
    const m = MODES[mode], k = mode + (seenToo ? '+' : ''), M = memo && memo.s === s ? memo.m : null;
    if (M && M[k]) return M[k];
    const r = ofMode(ctx, mode).filter(c => (seenToo || !s.seen[c.id]) && groupOk(s, c, ctx) && castable(s, c));
    if (M) M[k] = r; return r;
  }
  function wordPool(s, seenToo) { return window.AFTER_WORDS.filter(w => seenToo || !s.seen[w.id]); }

  /* ——— phases ——— */
  const PH = [
    { cap: { s: 1, p: 2, g: 3, d: 2 }, w: { who: 1.6, point: 1.8, move: 2, never: 1.4, wyr: 1.5, yesno: 1.5, hot: 1.3, coin: .4, court: .4, dark: .1, deep: .3, impostor: .5 } },
    { cap: { s: 2, p: 3, d: 3 }, w: { clash: 1.3, fill: 1.4, judge: 1.3, bazar: 1.4, anon: 1.2, story: 1.5, duel: 1.5, who: 1.2, point: 1.6, move: 1.5, price: 1.3, five: 1.3, dark: .8 } },
    { cap: {}, w: { coin: 1.7, fill: 1.5, judge: 1.5, bazar: 1.5, clash: 1.6, anon: 1.7, impostor: 1.6, court: 1.6, lie: 1.5, wyr: 1.3, bottle: 1.4, dark: .8 } },
    { cap: {}, w: { dark: 1.8, anon: 1.6, coin: 1.4, deep: 1.5, tod: 1.3, never: 1.2, five: .5 } },
    { cap: {}, w: { deep: 1.8, story: 1.7, guess: 1.4, rank: 1.2, impostor: .3, five: .5 } }
  ];
  function autoPhase(s, now) {
    if (!s.auto || s.phaseManual) return s.phase;
    const f = s.minutes ? ((now || Date.now()) - s.started) / 60000 / s.minutes : s.n / (s.len || 40);
    return f < .15 ? 0 : f < .42 ? 1 : f < .68 ? 2 : f < .9 ? 3 : 4;
  }

  /* ——— tirage d’une carte ——— */
  const heat = c => Math.max(c.ax.s, c.ax.p, c.ax.g, c.ax.d);
  function chooseCard(s, ctx, cards) {
    if (!cards.length) return null;
    /* la part de questions intimes suit l'ambiance choisie, et monte un peu avec la soirée */
    if (s.hot != null) { const H = cards.filter(c => c.ax.s >= 3), R = cards.filter(c => c.ax.s < 3); if (H.length && R.length) cards = rnd(s) < Math.min(.9, HOT_SHARE[s.hot] * (s.auto ? [.6, .9, 1.05, 1.2, 1.2][s.phase] : 1)) ? H : R; }
    if (s.auto) { const cap = PH[s.phase].cap; const soft = cards.filter(c => Object.keys(cap).every(a => (a === 's' && s.hot != null) || c.ax[a] <= cap[a] + (s.ax.s >= 4 ? 2 : 0))); if (soft.length >= Math.min(6, cards.length)) cards = soft; }
    const last = s.hist.slice(-2).map(h => h.heat || 0), hot = last.length && last[last.length - 1] >= 4;
    return wpick(s, cards, c => {
      let w = c.weight * (c.proc ? .7 : 1) * (c.custom ? 8 : 1), fit = 0, tot = 0;
      AXES.forEach(a => { fit += c.ax[a] * s.ax[a]; tot += c.ax[a] * 5; }); w *= .5 + fit / (tot || 1);
      if (!s.seeded && ctx.history) w *= 1 / (1 + 2.5 * (ctx.history[c.id] || 0));
      const l = s.likes; if (l['m:' + c.mode]) w *= Math.max(.4, Math.min(2, 1 + .15 * l['m:' + c.mode]));
      if (ctx.favs && ctx.favs.has(c.id)) w *= .8;
      if (hot && s.ax.s < 5) w *= heat(c) >= 4 ? .3 : 1.2;
      if (c.need) w *= 1.6; if (c.work) w *= 4;
      return w;
    });
  }
  function drawVars(s, c) {
    const v = {}; c.vars.forEach(n => { const L = C.VARS[n].length; let i = ri(s, L), t = 0; while (s.recentVars.includes(n + i) && t++ < 8) i = ri(s, L); v[n] = i; s.recentVars.push(n + i); }); s.recentVars = s.recentVars.slice(-24); return v;
  }
  /* équité : toujours parmi les moins sollicités ; à égalité, hasard ou tour de table */
  function fairest(s, list) {
    if (list.length > 1 && s.lastP != null && list.length > 1) { const o = list.filter(p => p.id !== s.lastP); if (o.length) list = o; }
    const m = Math.min(...list.map(p => s.counts[p.id] || 0)); let L = list.filter(p => (s.counts[p.id] || 0) === m);
    if (s.order === 'table') { const N = s.players.length, at = Math.max(0, s.players.findIndex(p => p.id === s.lastP)); for (let i = 1; i <= N; i++) { const p = s.players[(at + s.dir * i + N * 2) % N]; if (L.includes(p)) return p; } }
    return pick(s, L);
  }
  function castCard(s, c, fixed) {
    const P = present(s), used = [], active = [];
    const map = {}, letters = c.letters.slice();
    for (const l of ['F', 'M']) if (letters.includes(l)) { const L = P.filter(x => x.gender === GEN[l] && !used.includes(x.id) && !(fixed || []).includes(x.id) && allows(x, c, false)); if (!L.length) return null; const p = pick(s, L); used.push(p.id); map[l] = p.id; letters.splice(letters.indexOf(l), 1); }
    for (let i = 0; i < c.activeN; i++) {
      let p = fixed && fixed[i] ? P.find(x => x.id === fixed[i]) : null;
      if (p && !allows(p, c, true)) return null;
      if (!p) { const L = P.filter(x => !used.includes(x.id) && !(fixed || []).includes(x.id) && allows(x, c, true)); if (!L.length) return null; p = fairest(s, L); }
      used.push(p.id); active.push(p.id);
    }
    const solo = MODES[c.mode].cast === 'solo' || c.activeN === 0;
    if (!solo) { ['A', 'B'].slice(0, c.activeN).forEach((l, i) => { map[l] = active[i]; const k = letters.indexOf(l); if (k >= 0) letters.splice(k, 1); }); }
    for (const l of letters) { const L = P.filter(x => !used.includes(x.id) && allows(x, c, false)); if (!L.length) return null; const p = c.activeN ? pick(s, L) : fairest(s, L); used.push(p.id); map[l] = p.id; }
    return { card: c.id, active, map, vars: drawVars(s, c), named: c.letters.map(l => map[l]).filter(x => x && !active.includes(x)) };
  }
  function charge(s, ids, w) { ids.forEach(id => { s.counts[id] = (s.counts[id] || 0) + (w || 1); }); if (ids.length) s.lastP = ids[ids.length - 1]; }
  const mark = (s, id) => { if (memo) memo.m = {}; s.seen[id] = 1; };

  function buildMode(s, ctx, mode, seenToo) {
    const inst = { mode };
    if (mode === 'impostor') {
      const w = wpick(s, wordPool(s, seenToo), x => 1 / (1 + (s.seeded ? 0 : (ctx.history && ctx.history[x.id]) || 0))); if (!w) return null;
      mark(s, w.id); const P = present(s); inst.pair = w.id; inst.flip = ri(s, 2); inst.imp = pick(s, P).id; inst.order = shuffle(s, P.map(p => p.id));
      inst.active = []; inst.map = {}; inst.vars = {}; inst.heat = 1; return inst;
    }
    if (mode === 'bottle') {
      const P = present(s), last = s.lastBottle, L = P.length > 2 ? P.filter(p => p.id !== last) : P, a = pick(s, L); s.lastBottle = a.id;
      const others = P.filter(p => p.id !== a.id), b = pick(s, others);
      const opts = [];
      const tryDeck = (variant, f, w, fx) => { const cs = ctx.cards.filter(c => f(c) && groupOk(s, c, ctx) && castable(s, c) && (seenToo || !s.seen[c.id]) && genderOk(s, c, fx) && allows(a, c, true) && (fx.length < 2 || allows(b, c, true))); if (cs.length) opts.push({ variant, cs, w, fx }); };
      tryDeck('truth', c => c.deck === 'truth', 2, [a.id]); tryDeck('action', c => c.deck === 'action', 1.6, [a.id]); tryDeck('story', c => c.deck === 'story', 1, [a.id]);
      tryDeck('duel', c => c.deck === 'duel', 1.2, [a.id, b.id]); tryDeck('compliment', c => c.variant === 'compliment', 1, [a.id, b.id]); tryDeck('cross', c => c.variant === 'cross', 1.6, [a.id, b.id]);
      tryDeck('flirt', c => c.variant === 'flirt', 1.6, [a.id, b.id]);
      if (!opts.length) return null;
      const o = wpick(s, opts, x => x.w), c = chooseCard(s, ctx, o.cs), k = castCard(s, c, o.fx); if (!k) return null;
      mark(s, c.id); charge(s, k.active); return { ...inst, ...k, variant: o.variant, circle: P.map(p => p.id), jit: rnd(s) * .5 - .25, heat: heat(c) };
    }
    if (mode === 'tod') {
      const T = pool(s, ctx, 'tod', seenToo), t = chooseCard(s, ctx, T.filter(c => c.deck === 'truth')), a0 = T.filter(c => c.deck === 'action');
      const first = t || chooseCard(s, ctx, a0); if (!first) return null;
      const k1 = castCard(s, first); if (!k1) return null; const who = k1.active[0], alt = {}; alt[first.deck] = k1;
      if (first.deck === 'truth') { const pl = s.players.find(p => p.id === who), a = chooseCard(s, ctx, a0.filter(c => allows(pl, c, true) && genderOk(s, c, [who]))); if (a) { const k2 = castCard(s, a, [who]); if (k2) alt.action = k2; } }
      charge(s, [who]); return { ...inst, active: [who], map: {}, vars: {}, card: null, alt, heat: heat(first) };
    }
    const c = chooseCard(s, ctx, pool(s, ctx, mode, seenToo)); if (!c) return null;
    const k = castCard(s, c); if (!k) return null; mark(s, c.id); charge(s, k.active);
    if (!k.active.length) charge(s, k.named, .5);
    const out = { ...inst, ...k, heat: heat(c) };
    if (c.deck === 'rank') out.order = c.itemsFr[0] === '@players' ? shuffle(s, present(s).map(p => p.id)).slice(0, 6) : shuffle(s, c.itemsFr.map((_, i) => i));
    if (mode === 'court') { const o = shuffle(s, present(s).filter(p => p.id !== k.active[0]).map(p => p.id)); out.roles = { pros: o[0], def: o[1] || null }; out.pen = ri(s, 6); }
    return out;
  }
  function availableModes(s, ctx, seenToo) { return modesOn(s).filter(m => m === 'impostor' ? wordPool(s, seenToo).length : any(s, ctx, m, seenToo)); }
  /* ——— les jeux : une famille est un seul jeu, toutes ses cartes sont dans le même paquet ——— */
  const FAM = Object.fromEntries(C.GROUPS.map(g => [g.k, g])), famOf = m => MODES[m].fam;
  /* dans un jeu : on tire au poids du paquet, et la variante (pièce, bouteille, prix…) sort une fois sur cinq, jamais deux fois de suite */
  function inFam(s, ctx, L) {
    const x = (FAM[famOf(L[0])] || {}).x, h = s.hist.slice(-2).map(i => i.mode), core = L.filter(m => m !== x);
    if (!core.length) return L[0];
    if (L.includes(x) && !h.includes(x) && s.hist.length && rnd(s) < .28) return x;
    const size = m => m === 'impostor' ? 60 : m === 'lie' ? 45 : pool(s, ctx, m, false).length + 12;
    return wpick(s, core, m => size(m) * (h.length > 1 && h[0] === m && h[1] === m ? .35 : 1));
  }
  /* un mélange de jeux : on reste deux fois sur trois sur le même, quatre cartes de suite au plus */
  function chooseMode(s, ctx, avail, ban) {
    const fams = [...new Set(avail.map(famOf))], h = s.hist.slice(-7).map(x => x.mode).filter(m => MODES[m]).slice(-4).map(famOf), last = h[h.length - 1], chaos = s.modes.includes('chaos');
    if (fams.length > 1) {
      if (!chaos && !ban && fams.includes(last) && !(h.length === 4 && h.every(f => f === last)) && rnd(s) < .66) return inFam(s, ctx, avail.filter(m => famOf(m) === last));
      let L = fams.filter(f => f !== last); const f = wpick(s, L, k => {
        const ms = avail.filter(m => famOf(m) === k); let w = Math.max(...ms.map(m => (m === 'dark' && s.hot != null ? [0, 0, .3, .5, 1.2, 2.4][s.hot] : MODES[m].w) * (s.auto ? (PH[s.phase].w[m] || 1) : 1))) * (h.includes(k) ? .4 : 1);
        if (chaos && !s.hist.some(x => MODES[x.mode] && famOf(x.mode) === k)) w *= 3; /* tous les jeux doivent passer */
        const l = ms.reduce((a, m) => a + (s.likes['m:' + m] || 0), 0); if (l) w *= Math.max(.4, Math.min(2, 1 + .15 * l)); return w;
      }); return inFam(s, ctx, avail.filter(m => famOf(m) === f));
    }
    return inFam(s, ctx, avail);
  }

  /* ——— événements ——— */
  const EV = ['plot', 'reverse', 'double', 'wild', 'side', 'gvote', 'secret', 'flash', 'compliment', 'lore', 'hotseat', 'team', 'comeback', 'rule'];
  const evi = (s, list) => { const ok = list.map((x, i) => i).filter(i => s.tone !== 'work' || C.isClean(list[i][0])); return ok.length ? ok[ri(s, ok.length)] : ri(s, list.length); };
  function buildEvent(s, ctx, avail, forced) {
    const P = present(s), E = window.AFTER_EVENTS, n = P.length, ax = s.ax;
    const drawFrom = (deck, fixed, k) => { const cs = ctx.cards.filter(c => c.deck === deck && groupOk(s, c, ctx) && castable(s, c) && !s.seen[c.id] && (!fixed || allows(P.find(p => p.id === fixed), c, true))); const out = []; for (let i = 0; i < k && cs.length; i++) { const c = chooseCard(s, ctx, cs); cs.splice(cs.indexOf(c), 1); const z = castCard(s, c, fixed ? [fixed] : null); if (z) out.push(z); } return out; };
    const can = {
      plot: () => new Set(avail.map(famOf)).size > 2, reverse: () => s.order === 'table' && n > 2, double: () => avail.includes('tod') || avail.includes('story'), wild: () => new Set(avail.map(famOf)).size > 2, side: () => ax.a >= 2, gvote: () => avail.includes('who'),
      secret: () => ax.a >= 1 && ax.h >= 2 && n > 2, flash: () => n >= 2, compliment: () => n > 2 && ax.d >= 1, lore: () => avail.includes('story'), hotseat: () => avail.includes('tod') || avail.includes('deep'), team: () => n >= 4 && ax.c >= 2 && ax.a >= 2,
      comeback: () => ctx.favs && ctx.cards.some(c => ctx.favs.has(c.id) && s.seen[c.id] && groupOk(s, c, ctx) && castable(s, c)), rule: () => !s.rule && ax.h >= 2
    };
    const opts = forced ? [forced] : shuffle(s, EV.filter(e => can[e]() && e !== s.lastEvType));
    for (const ev of opts) {
      let r = null; const base = { ev, mode: 'event', active: [], map: {}, vars: {}, heat: 1 };
      if (ev === 'plot') { const cnt = {}; s.hist.forEach(h => { const k = MODES[h.mode] ? famOf(h.mode) : ''; cnt[k] = (cnt[k] || 0) + 1; }); const k = [...new Set(avail.map(famOf))].sort((a, b) => (cnt[a] || 0) - (cnt[b] || 0))[0], m = inFam(s, ctx, avail.filter(x => famOf(x) === k)); r = buildMode(s, ctx, m); if (r) r.ev = 'plot'; }
      else if (ev === 'reverse') { s.dir *= -1; r = base; }
      else if (ev === 'double') { const z = drawFrom(!avail.includes('tod') ? 'story' : avail.includes('story') ? pick(s, ['story', 'truth']) : 'truth', null, 1)[0]; if (z) { const c = ctx.byId(z.card), L = P.filter(p => !z.active.includes(p.id) && !Object.values(z.map).includes(p.id) && allows(p, c, true)); if (L.length) { const b = fairest(s, L); z.active.push(b.id); mark(s, c.id); charge(s, z.active); r = { ...base, ...z, mode: c.mode, choice: c.deck, heat: heat(c) }; } } }
      else if (ev === 'wild') { const p = fairest(s, P); charge(s, [p.id], .5); r = { ...base, active: [p.id], options: shuffle(s, [...new Set(avail.map(famOf))]).slice(0, 6).map(k => pick(s, avail.filter(m => famOf(m) === k))) }; }
      else if (ev === 'side' || ev === 'secret') { const L = P.filter(p => p.physical !== false); if (L.length) { const p = fairest(s, L), i = evi(s, E[ev]); charge(s, [p.id]); r = { ...base, active: [p.id], i }; if (ev === 'secret') s.missions.push({ p: p.id, i, done: false }); } }
      else if (ev === 'gvote') { r = buildMode(s, ctx, 'who'); if (r) { r.ev = 'gvote'; r.vote = true; } }
      else if (ev === 'flash') { const p = fairest(s, P), q = drawFrom('yesno', null, 3); if (q.length === 3) { q.forEach(x => mark(s, x.card)); charge(s, [p.id]); q.forEach(x => { if (Object.values(x.map).includes(p.id)) { const o = P.filter(z => z.id !== p.id && Object.keys(x.map).every(l => allows(z, ctx.byId(x.card), false))); if (o.length) x.map.A = pick(s, o).id; } }); r = { ...base, active: [p.id], multi: q }; } }
      else if (ev === 'compliment') { const i = evi(s, E.compliment), a = fairest(s, P), b = pick(s, P.filter(p => p !== a)); charge(s, [a.id]); r = { ...base, active: i === 3 ? [a.id, b.id] : [a.id], map: { A: a.id, B: b.id }, i }; }
      else if (ev === 'lore') { r = buildMode(s, ctx, 'story'); if (r) r.ev = 'lore'; }
      else if (ev === 'hotseat') { const p = fairest(s, P), q = drawFrom('truth', p.id, 3); if (q.length === 3) { q.forEach(x => mark(s, x.card)); charge(s, [p.id], 1.5); r = { ...base, active: [p.id], multi: q }; } }
      else if (ev === 'team') { const o = shuffle(s, P.map(p => p.id)), h = Math.ceil(o.length / 2), i = evi(s, E.team); r = { ...base, teams: [o.slice(0, h), o.slice(h)], i, vars: { OBJECT: ri(s, C.VARS.OBJECT.length), LOCATION: ri(s, C.VARS.LOCATION.length) } }; }
      else if (ev === 'comeback') { const cs = ctx.cards.filter(c => ctx.favs.has(c.id) && s.seen[c.id] && groupOk(s, c, ctx) && castable(s, c)); if (cs.length) { const c = pick(s, cs), z = castCard(s, c); if (z) { charge(s, z.active); r = { ...base, ...z, mode: c.mode, heat: heat(c), order: c.deck === 'rank' ? (c.itemsFr[0] === '@players' ? shuffle(s, P.map(p => p.id)).slice(0, 6) : shuffle(s, c.itemsFr.map((_, i) => i))) : undefined }; if (c.mode === 'tod') r.choice = c.deck; if (c.mode === 'bottle' || c.mode === 'court') r = null; } } }
      else if (ev === 'rule') { const i = evi(s, E.rule); s.rule = { i, until: s.n + 7 }; r = { ...base, i }; }
      if (r) return r;
    }
    return null;
  }

  /* ——— avancer / reculer ——— */
  /* de temps en temps, le vote montre qui a choisi quoi : tiré ici pour être le même sur tous les téléphones, et annoncé avant de voter */
  const NAMED = ['point', 'who', 'wyr', 'never', 'flag', 'yesno', 'hot', 'duel', 'clash', 'court', 'lie', 'impostor'];
  function push(s, inst) {
    if (NAMED.includes(inst.mode)) { const l = s.hist.filter(x => NAMED.includes(x.mode)).slice(-3); if ((l.length === 3 && !l.some(x => x.show)) || (!(l.length && l[l.length - 1].show && l.length > 1 && l[l.length - 2].show) && rnd(s) < .35)) inst.show = 1; }
    inst.k = ++s.k; s.n++; s.hist.push(inst); s.idx = s.hist.length - 1;
    if (s.rule && s.n >= s.rule.until) s.rule = null; return { ok: true };
  }
  function next(s, ctx, now) { memo = { s, m: {} }; try { return draw(s, ctx, now); } finally { memo = null; } }
  function draw(s, ctx, now) {
    if (s.idx < s.hist.length - 1) { s.idx++; return { ok: true }; }
    s.phase = autoPhase(s, now);
    let avail = availableModes(s, ctx, false); const only = s.only || (s.modes.length === 1 && s.modes[0] !== 'chaos');
    /* un seul jeu choisi : on reste sur ce jeu, quitte à remélanger ses cartes */
    if (!avail.length && only && availableModes(s, ctx, true).length) { s.hist.forEach(h => { delete s.seen[h.card]; if (h.pair) delete s.seen[h.pair]; }); s.seen = {}; memo.m = {}; avail = availableModes(s, ctx, false); }
    if (!avail.length) return { exhausted: availableModes(s, ctx, true).length ? 'seen' : 'none' };
    const chaos = s.modes.includes('chaos');
    if (s.events && !only && avail.length > 1 && s.n >= 5 && s.n - s.lastEv >= (chaos ? 4 : 7) && rnd(s) < (chaos ? .4 : .28)) {
      const e = buildEvent(s, ctx, avail); if (e) { s.lastEv = s.n; s.lastEvType = e.ev; return push(s, e); }
    }
    let left = avail.slice();
    while (left.length) { const m = chooseMode(s, ctx, left, left.length < avail.length), r = buildMode(s, ctx, m); if (r) return push(s, r); left = left.filter(x => x !== m); }
    return { exhausted: 'seen' };
  }
  const prev = s => { if (s.idx > 0) { s.idx--; return true; } return false; };
  function playMode(s, ctx, mode) { const r = buildMode(s, ctx, mode) || buildMode(s, ctx, mode, true); if (r) { s.idx = s.hist.length - 1; push(s, r); return true; } return false; }
  function chooseSide(s, side) { const i = s.hist[s.idx]; if (!i || !i.alt) return; if (side === 'random') side = pick(s, Object.keys(i.alt)); const k = i.alt[side]; if (!k) return; i.choice = side; i.card = k.card; i.map = k.map; i.vars = k.vars; mark(s, k.card); }
  function playFavs(s, ctx) { const cs = ctx.cards.filter(c => ctx.favs.has(c.id) && groupOk(s, c, ctx) && castable(s, c)); cs.forEach(c => delete s.seen[c.id]); return cs.length; }
  const resetDeck = s => { s.seen = {}; };

  /* ——— joueurs en cours de partie ——— */
  function addPlayer(s, p) { const v = s.players.map(x => s.counts[x.id] || 0); s.players.push({ ...p }); s.names[p.id] = p.name; s.counts[p.id] = v.length ? Math.min(...v) : 0; }
  const involved = i => i ? [...(i.active || []), ...Object.values(i.map || {}), ...(i.circle || []), ...(i.mode === 'impostor' ? i.order : []), ...(i.roles ? Object.values(i.roles) : []), ...(i.teams ? i.teams.flat() : []), ...(i.multi || []).flatMap(m => Object.values(m.map)), ...Object.values(i.alt || {}).flatMap(k => Object.values(k.map)), ...((i.order || []).filter(x => typeof x === 'string'))] : [];
  function redraw(s, ctx) { const i = s.hist[s.idx]; if (!i) return; s.hist.splice(s.idx, 1); s.idx = s.hist.length - 1; s.n--; return next(s, ctx); }
  function removePlayer(s, ctx, id) {
    if (s.players.length <= 2) return false;
    const cur = s.hist[s.idx]; s.players = s.players.filter(p => p.id !== id); s.missions = s.missions.filter(m => m.p !== id);
    if (cur && involved(cur).includes(id)) redraw(s, ctx); return true;
  }
  /* une limite modifiée en cours de partie retire aussitôt la carte affichée si elle ne passe plus */
  function recheck(s, ctx) {
    const i = s.hist[s.idx]; if (!i) return false;
    const bad = [i.card, ...(i.multi || []).map(m => m.card), ...Object.values(i.alt || {}).map(k => k.card)].filter(Boolean).some(id => { const c = ctx.byId(id); return !c || !groupOk(s, c, ctx) || !castable(s, c) || (i.active || []).some(p => { const pl = s.players.find(x => x.id === p); return pl && !allows(pl, c, true); }) || Object.values(i.map || {}).some(p => { const pl = s.players.find(x => x.id === p); return pl && !allows(pl, c, false); }); });
    if (bad) redraw(s, ctx); return bad;
  }
  /* ——— mémoire des votes : totaux connus de tous, et choix nominatifs seulement quand les noms ont été affichés ——— */
  const duoKey = (a, b) => a < b ? a + '|' + b : b + '|' + a;
  function record(s, i, o) {
    const S = s.st || (s.st = { p: {}, duo: {}, big: null, split: null }), n = o.n, tot = Object.values(n).reduce((a, x) => a + x, 0); if (!tot) return;
    const me = id => S.p[id] || (S.p[id] = { f: 0, alone: 0, done: 0, never: 0 }), snap = () => ({ card: i.card, map: { ...i.map }, vars: { ...i.vars } }), rows = Object.entries(n).sort((a, b) => b[1] - a[1]);
    if (o.deck === 'point' || o.deck === 'who') {
      S.pt = (S.pt || 0) + 1; rows.forEach(([id, x]) => { if (s.names[id]) me(id).f += x; });
      if (tot >= 3 && rows[0][1] > 1 && (!rows[1] || rows[1][1] < rows[0][1]) && s.names[rows[0][0]]) { const v = rows[0][1] / tot + rows[0][1] / 100; if (!S.big || v >= S.big.v) S.big = { v, a: rows[0][0], n: rows[0][1], t: tot, ...snap() }; }
      return;
    }
    if (!['wyr', 'yesno', 'flag', 'never'].includes(o.deck)) return;
    if (tot >= 4 && rows.length > 1) { const a = rows[0][1], b = rows[1][1], v = b / tot + tot / 1000; if (b / tot >= .4 && (!S.split || v >= S.split.v)) S.split = { v, n: a, t: b, ...snap() }; }
    if (!o.votes) return; const V = Object.entries(o.votes).filter(x => x[1] != null && s.names[x[0]]); if (V.length < 2) return;
    V.forEach(([id, x]) => { if (V.length > 2 && n[x] === 1) me(id).alone++; if (o.deck === 'never') { if (x === '1') me(id).done++; else me(id).never++; } });
    for (let a = 0; a < V.length; a++) for (let b = a + 1; b < V.length; b++) { const k = duoKey(V[a][0], V[b][0]), d = S.duo[k] || (S.duo[k] = [0, 0]); d[1]++; if (V[a][1] === V[b][1]) d[0]++; }
  }
  /* titres mérités d'abord, le reste au hasard ; « why » garde la preuve */
  function awards(s) {
    const S = s.st || { p: {}, duo: {} }, P = s.players, aw = {}, why = {}, best = (f, min) => { const e = P.filter(p => !aw[p.id]).map(p => [p.id, f(S.p[p.id] || { f: 0, alone: 0, done: 0, never: 0 }, p.id)]).sort((a, b) => b[1] - a[1])[0]; return e && e[1] >= min ? e : null; };
    const give = (k, e) => { if (e) { aw[e[0]] = k; why[e[0]] = { k, n: e[1] }; } };
    if (s.bluff && P.some(p => p.id === s.bluff)) give('bluff', [s.bluff, 1]);
    give('main', best(x => x.f, 3)); give('mvp', best((x, id) => s.pts[id] || 0, 1)); give('case', best(x => x.done, 2)); give('law', best(x => x.alone, 1)); give('champ', best((x, id) => s.wins[id] || 0, 1)); give('saint', best(x => x.done ? 0 : x.never, 3)); if (S.pt >= 4 && P.length > 2) give('ghost', best(x => x.f ? 0 : S.pt, 1));
    const rest = shuffle(s, ['story', 'plot', 'chaos', 'meme', 'philo', 'unex', 'armor', 'lore']); P.forEach((p, i) => { if (!aw[p.id]) aw[p.id] = rest[i % rest.length]; });
    const duo = Object.entries(S.duo).map(([k, v]) => [...k.split('|'), ...v]).filter(d => d[3] >= 3 && d.slice(0, 2).every(id => P.some(p => p.id === id))), facts = [];
    if (S.big && P.some(p => p.id === S.big.a)) facts.push({ k: 'big', ...S.big });
    const hi = duo.slice().sort((a, b) => b[2] / b[3] - a[2] / a[3] || b[3] - a[3])[0], lo = duo.filter(d => d !== hi).sort((a, b) => a[2] / a[3] - b[2] / b[3] || b[3] - a[3])[0];
    if (hi && hi[2] / hi[3] >= .6) facts.push({ k: 'twins', a: hi[0], b: hi[1], n: hi[2], t: hi[3] });
    if (lo && lo[2] / lo[3] <= .4) facts.push({ k: 'opp', a: lo[0], b: lo[1], n: lo[2], t: lo[3] });
    if (S.split) facts.push({ k: 'split', ...S.split });
    return { aw, why, facts };
  }
  const award = (s, id, n) => { s.pts[id] = (s.pts[id] || 0) + (n || 1); };
  function eligibleCount(s, ctx) { return ctx.cards.filter(c => modesOn(s).some(m => MODES[m].decks.includes(c.deck)) && groupOk(s, c, ctx) && castable(s, c)).length; }

  const api = { PRESETS, HOT_AX, EV, famOf, axObj, create, next, prev, playMode, chooseSide, playFavs, resetDeck, addPlayer, removePlayer, recheck, redraw, allows, groupOk, castable, modesOn, availableModes, pool, buildEvent, push, award, record, awards, eligibleCount, involved, autoPhase, rnd, shuffle, hashSeed };
  window.AFTER_ENGINE = api; if (typeof module !== 'undefined') module.exports = api;
})();
