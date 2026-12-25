/* AFTER. — sons synthétisés (Web Audio) et vibrations. Silencieux par défaut tant qu'on n'a pas touché l'écran. */
(function () {
  'use strict';
  let ac = null, vol = .6, on = true, vib = true;
  function ctx() { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); return ac; } catch (e) { return null; } }
  function tone(f0, f1, t, d, type, g) { const c = ctx(); if (!c) return; const o = c.createOscillator(), a = c.createGain(), s = c.currentTime + t; o.type = type || 'sine'; o.frequency.setValueAtTime(f0, s); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), s + d); a.gain.setValueAtTime(.0001, s); a.gain.linearRampToValueAtTime((g || .25) * vol, s + .008); a.gain.exponentialRampToValueAtTime(.0001, s + d); o.connect(a).connect(c.destination); o.start(s); o.stop(s + d + .02); }
  function noise(t, d, f, g) { const c = ctx(); if (!c) return; const n = Math.floor(c.sampleRate * d), b = c.createBuffer(1, n, c.sampleRate), x = b.getChannelData(0); for (let i = 0; i < n; i++) x[i] = (Math.random() * 2 - 1) * (1 - i / n); const s = c.createBufferSource(), q = c.createBiquadFilter(), a = c.createGain(); s.buffer = b; q.type = 'bandpass'; q.frequency.value = f; q.Q.value = 1.2; a.gain.value = (g || .2) * vol; s.connect(q).connect(a).connect(c.destination); s.start(c.currentTime + t); }
  const S = {
    pop: () => tone(320, 640, 0, .09, 'sine', .3), swipe: () => noise(0, .14, 1800, .25), click: () => tone(900, 700, 0, .035, 'square', .06),
    coin: () => { [0, .09, .2, .34].forEach((t, i) => tone(2100 + i * 160, 2000 + i * 160, t, .18, 'triangle', .16)); }, bottle: () => { for (let i = 0, t = 0; i < 16; i++) { t += .05 + i * i * .0009; noise(t, .05, 700 + i * 20, .22); } },
    suspense: () => { tone(110, 104, 0, .9, 'sawtooth', .07); tone(165, 156, .1, .8, 'sawtooth', .05); }, reveal: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, f, i * .07, .22, 'triangle', .2)),
    tick: () => tone(1200, 1100, 0, .04, 'square', .08), end: () => { tone(300, 120, 0, .4, 'sawtooth', .16); }, win: () => [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, f * 1.01, i * .09, .3, 'square', .09)),
    plot: () => { tone(200, 900, 0, .25, 'sawtooth', .1); tone(900, 300, .25, .3, 'square', .08); }, join: () => { tone(440, 660, 0, .1, 'triangle', .22); tone(660, 880, .1, .14, 'triangle', .22); }
  };
  window.AFTER_SOUND = { play(n) { if (on && vol > 0) { try { S[n] && S[n](); } catch (e) { } } }, buzz(p) { if (vib) { try { navigator.vibrate && navigator.vibrate(p || 12); } catch (e) { } } }, set(o) { on = o.sound; vol = o.vol; vib = o.vib; } };
})();
