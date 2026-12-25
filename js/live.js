/* AFTER. — un téléphone par joueur.
   Le téléphone du créateur fait autorité et diffuse l'état complet de la partie.
   Transport 1 (dans Claude) : salle `room` de l'artefact. Transport 2 (site hébergé) : plusieurs relais MQTT publics
   utilisés en même temps, messages chiffrés AES-GCM avec une clé dérivée du mot de la partie. */
(function () {
  'use strict';
  const RELAYS = window.AFTER_RELAYS || ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt', 'wss://test.mosquitto.org:8081/mqtt'];
  const te = new TextEncoder(), td = new TextDecoder();
  const cleanWord = w => String(w || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 14);

  /* client MQTT 3.1.1 minimal, QoS 0 : les messages sont absolus et répétés, une perte se répare seule */
  function wire(url, topic, onMsg, onState) {
    let ws, ping, dead = false, wait = 400, up = false, timer, last = 0;
    const str = s => { const b = te.encode(s); return [b.length >> 8, b.length & 255, ...b]; };
    const pkt = (h, body) => { const L = []; let n = body.length; do { let d = n % 128; n = n >> 7; if (n) d |= 128; L.push(d); } while (n); const o = new Uint8Array(1 + L.length + body.length); o[0] = h; o.set(L, 1); o.set(body, 1 + L.length); return o; };
    const raw = p => { if (ws && ws.readyState === 1) ws.send(p); };
    function state(v) { if (up !== v) { up = v; onState(); } }
    function open() {
      clearTimeout(timer); if (dead) return; let buf = new Uint8Array(0), me;
      try { me = ws = new WebSocket(url, 'mqtt'); } catch (e) { return retry(); }
      ws.binaryType = 'arraybuffer';
      const guard = setTimeout(() => { if (!up && me === ws) try { me.close(); } catch (e) { } }, 7000);
      ws.onopen = () => { last = Date.now(); raw(pkt(0x10, new Uint8Array([...str('MQTT'), 4, 2, 0, 40, ...str('af' + Math.random().toString(36).slice(2, 14))]))); };
      ws.onmessage = e => {
        last = Date.now(); const a = new Uint8Array(e.data), n = new Uint8Array(buf.length + a.length); n.set(buf); n.set(a, buf.length); buf = n;
        for (;;) {
          let i = 1, m = 1, len = 0, d; if (buf.length < 2) return;
          do { if (i >= buf.length) return; d = buf[i++]; len += (d & 127) * m; m *= 128; } while (d & 128);
          if (buf.length < i + len) return; const t = buf[0] >> 4, p = buf.slice(i, i + len); buf = buf.slice(i + len);
          if (t === 2) { if (p[1]) { me.close(); return; } raw(pkt(0x82, new Uint8Array([0, 1, ...str(topic), 0]))); }
          else if (t === 9) { clearTimeout(guard); wait = 400; state(true); clearInterval(ping); ping = setInterval(() => { if (Date.now() - last > 35000) me.close(); else raw(new Uint8Array([0xC0, 0])); }, 12000); }
          else if (t === 3) { const tl = (p[0] << 8) | p[1]; onMsg(p.slice(2 + tl)); }
        }
      };
      ws.onclose = ws.onerror = () => { clearTimeout(guard); if (me !== ws) return; clearInterval(ping); state(false); ws = null; retry(); };
    }
    function retry() { if (dead) return; clearTimeout(timer); timer = setTimeout(open, wait + Math.random() * 300); wait = Math.min(6000, wait * 1.7); }
    open();
    return { send(bytes) { if (!up) return; const h = str(topic), b = new Uint8Array(h.length + bytes.length); b.set(h); b.set(bytes, h.length); raw(pkt(0x30, b)); }, up: () => up, wake() { if (!up) { wait = 400; if (ws) { const w = ws; ws = null; try { w.close(); } catch (e) { } } open(); } }, close() { dead = true; clearTimeout(timer); clearInterval(ping); try { ws && ws.close(); } catch (e) { } } };
  }
  async function relayBus(word, onObj, onState) {
    const base = await crypto.subtle.importKey('raw', te.encode(word), 'PBKDF2', false, ['deriveBits']);
    const bits = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: te.encode('after.party.v1'), iterations: 60000 }, base, 384));
    const key = await crypto.subtle.importKey('raw', bits.slice(0, 32), 'AES-GCM', false, ['encrypt', 'decrypt']);
    const topic = 'aftergame/v1/' + Array.from(bits.slice(32), b => b.toString(16).padStart(2, '0')).join('');
    const got = async b => { try { const p = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(0, 12) }, key, b.slice(12)); onObj(JSON.parse(td.decode(p))); } catch (e) { } };
    const W = RELAYS.map(u => wire(u, topic, got, () => onState(W.filter(w => w.up()).length, W.length)));
    return { async send(o) { const iv = crypto.getRandomValues(new Uint8Array(12)), c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, te.encode(JSON.stringify(o)))), b = new Uint8Array(12 + c.length); b.set(iv); b.set(c, 12); W.forEach(w => w.send(b)); }, up: () => W.filter(w => w.up()).length, wake: () => W.forEach(w => w.wake()), close: () => W.forEach(w => w.close()) };
  }
  let roomNs; const claudeRoom = () => roomNs || (roomNs = (window.claude && window.claude.use) ? Promise.race([window.claude.use('room').catch(() => null), new Promise(r => setTimeout(() => r(null), 12000))]) : Promise.resolve(null));
  async function roomBus(room, word, onObj, onState) {
    const r = await room.join('after-' + word.toLowerCase()); let ok = false;
    const u1 = r.onPeers(c => c.joined.concat(c.updated).forEach(p => { if (!p.sameTab && p.presence && p.presence.m) onObj(p.presence.m); }), () => { ok = false; onState(0, 1); });
    const u2 = r.onConnection(v => { ok = v; onState(v ? 1 : 0, 1); });
    return { send: o => r.presence({ m: o }).catch(() => { }), up: () => ok ? 1 : 0, wake() { }, close() { u1(); u2(); r.leave().catch(() => { }); } };
  }
  /* où peut-on jouer connecté ? 'room' dans Claude (invités), 'relay' sur un site, null sinon */
  const inClaude = () => !!(window.claude && window.claude.use);
  async function available() { if (inClaude()) return (await claudeRoom()) ? 'room' : null; return (window.isSecureContext && window.crypto && crypto.subtle && window.WebSocket) ? 'relay' : null; }
  async function bus(word, onObj, onState) { if (inClaude()) { const r = await claudeRoom(); if (!r) throw { code: 'noroom' }; return roomBus(r, word, onObj, onState); } if (!(window.crypto && crypto.subtle)) throw { code: 'insecure' }; return relayBus(word, onObj, onState); }

  const rid = () => Math.random().toString(36).slice(2, 10);
  /* filtre anti-doublons : chaque émetteur numérote, on ne garde que le plus récent */
  function fresh(map, m) { const k = m.f, a = map[k]; if (a && (m.e < a[0] || (m.e === a[0] && m.n <= a[1]))) return false; map[k] = [m.e, m.n]; return true; }

  /* ——— créateur ——— */
  async function host(word, h) {
    const f = 'h' + rid(), e = Date.now(); let n = 0, b, last = null, timer = null, closed = false, clash = false; const seen = {}, guests = {};
    const push = () => { timer = null; if (b && last && !closed) b.send({ ...last, r: 'h', f, e, n: ++n }); };
    b = await bus(word, m => {
      if (!m || closed) return;
      if (m.r === 'h' && m.f !== f) { if (!m.bye) clash = true; return; }
      if (m.r === 'g' && m.q && m.id === '-' && m.f !== f + 'x') { push(); return; }
      if (m.r !== 'g' || typeof m.id !== 'string' || !/^p[a-z0-9]{3,8}$/.test(m.id) || !fresh(seen, m)) return;
      if (m.bye) { if (guests[m.id]) { guests[m.id].t = 0; h.onGuest(m, true); } return; }
      guests[m.id] = { t: Date.now() }; h.onGuest(m, false); if (m.q) push();
    }, (u, t) => h.onNet(u, t));
    const beat = setInterval(() => { push(); h.onAlive(Object.keys(guests).filter(k => Date.now() - guests[k].t < 11000)); }, 3000);
    return { set(o) { last = o; if (!timer) timer = setTimeout(push, 40); }, clash: () => clash, probe() { b.send({ r: 'g', f: f + 'x', e, n: ++n, id: '-', q: 1 }); }, up: () => b.up(), wake() { b.wake(); push(); }, close() { if (closed) return; last = last || {}; b.send({ r: 'h', f, e, n: ++n, bye: 1 }); closed = true; clearInterval(beat); setTimeout(() => b.close(), 400); } };
  }
  /* ——— invité ——— */
  async function guest(word, me, h) {
    const f = 'g' + rid(), e = Date.now(); let n = 0, b, info = { ...me }, acts = [], ac = me.ac || 0, seenHost = 0, closed = false; const seen = {};
    const push = q => { if (b && !closed) b.send({ r: 'g', f, e, n: ++n, id: info.id, name: info.name, lim: info.lim, a: acts, q: q ? 1 : 0 }); };
    b = await bus(word, m => {
      if (closed || !m || m.r !== 'h' || !fresh(seen, m)) return; if (h.pin && h.pin() && m.sid && h.pin() !== m.sid) return;
      if (m.bye) { seenHost = 0; h.onBye(); return; }
      seenHost = Date.now(); const k = (m.ack || {})[info.id]; if (k != null) acts = acts.filter(a => a[0] > k); h.onState(m);
    }, (u, t) => { h.onNet(u, t); if (u) push(true); });
    push(true);
    const beat = setInterval(() => { push(!seenHost || Date.now() - seenHost > 5000); h.onHost(seenHost ? Date.now() - seenHost : -1); }, 2500), fast = setInterval(() => { if (acts.length) push(); }, 900);
    return { act(k, type, val) { acts.push([++ac, k, type, val]); acts = acts.slice(-8); push(); h.onAc && h.onAc(ac); }, info(o) { Object.assign(info, o); push(); }, pending: () => acts.length, wake() { b.wake(); push(true); }, close() { if (closed) return; b.send({ r: 'g', f, e, n: ++n, id: info.id, bye: 1 }); closed = true; clearInterval(beat); clearInterval(fast); setTimeout(() => b.close(), 400); } };
  }
  window.AFTER_LIVE = { host, guest, available, cleanWord, inClaude, relays: RELAYS };
})();
