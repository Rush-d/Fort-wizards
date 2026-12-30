// Crew play. One device is the captain and runs the world; the others join with a four letter code.
// PeerJS only introduces the devices to each other: after that they talk directly, over the home wifi when they share one.
// If the captain goes away, the next in line opens the same fort one "generation" later, and everybody else finds them there.
import { Peer } from 'peerjs';
const AB = 'BCDFGHJKLMNPRSTVWXZ', PRE = 'fortwizards8-', now = () => performance.now(), wait = ms => new Promise(r => setTimeout(r, ms));
export const code = () => Array.from({ length: 4 }, () => AB[Math.random() * AB.length | 0]).join('');
const opt = () => { const b = new URLSearchParams(location.search).get('broker'); if (!b) return { debug: 0 }; const [host, port] = b.split(':'); return { host, port: +port, path: '/', debug: 0, config: { iceServers: [] } }; };
// Keep the full generation for handover order, but reuse the eight discoverable addresses.
const pid = (room, gen) => PRE + room.toLowerCase() + (gen % 8 ? '-' + (gen % 8) : '');
export const blocked = () => /claude/i.test(location.hostname) || /claude/i.test(document.referrer || '') && window.top !== window;
export class Net {
  constructor() { this.links = new Map(); this.host = true; this.id = 'me'; this.room = ''; this.gen = 0; this.live = false; this.on = () => {}; this.joined = () => {}; this.left = () => {}; this.sw = 0; }
  open(room = code(), gen = 0, fixed = 0, tries = 0) { // captain
    return new Promise((ok, no) => {
      if (typeof RTCPeerConnection === 'undefined') return no(Error('no-rtc'));
      const p = this.peer = new Peer(pid(room, gen), opt()); let done = 0; const bad = e => { if (done) return; done = 1; p.destroy(); e.type === 'unavailable-id' && !fixed && tries < 4 ? this.open(code(), 0, 0, tries + 1).then(ok, no) : no(e); };
      const to = setTimeout(() => bad(Error('timeout')), 12000);
      p.on('open', () => { clearTimeout(to); if (done || this.peer !== p) return; done = 1; this.room = room; this.gen = gen; this.host = true; this.live = true; ok(room); });
      p.on('error', e => { clearTimeout(to); bad(e); }); p.on('disconnected', () => { if (!p.destroyed && this.live && this.peer === p) setTimeout(() => { try { p.reconnect(); } catch {} }, 1500); });
      p.on('connection', c => { const L = { c, id: 'p' + (Math.random() * 1e6 | 0), seen: now() }; c.on('open', () => { if (this.peer !== p) return c.close(); if (this.links.size >= 5) { c.send({ t: 'full' }); return setTimeout(() => c.close(), 400); } this.links.set(L.id, L); this.joined(L.id); });
        c.on('data', m => { if (this.links.get(L.id) !== L || !m || typeof m !== 'object') return; L.seen = now(); this.on(m, L.id); }); const bye = () => { if (this.links.get(L.id) === L) { this.links.delete(L.id); this.left(L.id); } }; c.on('close', bye); c.on('error', bye); });
    });
  }
  // somebody who was here before comes back under the name we know them by
  rename(id, to) { const L = this.links.get(id), old = this.links.get(to); if (!L || id === to) return id; if (old) { this.links.delete(to); try { old.c.close(); } catch {} } this.links.delete(id); L.id = to; this.links.set(to, L); return to; }
  // knock on several doors at once and take the newest captain who answers
  join(room, gens = [0, 1, 2, 3, 4, 5, 6, 7], ms = 15000) {
    return new Promise((ok, no) => {
      if (typeof RTCPeerConnection === 'undefined') return no(Error('no-rtc'));
      const p = this.peer = new Peer(globalThis.crypto?.randomUUID?.() || undefined, opt()); let done = 0, best = null, pick = 0, gone = 0; const C = []; const bad = e => { if (done) return; done = 1; clearTimeout(to); p.destroy(); no(e); }; const to = setTimeout(() => bad(Error(p.open ? 'link-timeout' : 'broker-timeout')), ms);
      const take = () => { if (done || !best) return; done = 1; clearTimeout(to); if (this.peer !== p) return p.destroy(); const { c, g } = best; for (const q of C) if (q !== c) try { q.close(); } catch {} this.host = false; this.live = true; this.room = room; this.gen = g; const L = { c, seen: now() }; this.links.set('host', L); c.on('data', m => { if (this.links.get('host') !== L) return; L.seen = now(); m && typeof m === 'object' && this.on(m, 'host'); }); const bye = () => { if (this.links.get('host') === L) { this.links.delete('host'); this.left('host'); } }; c.on('close', bye); c.on('error', bye); ok(); };
      p.on('error', e => { if (e.type === 'peer-unavailable') { if (++gone >= gens.length && !best) bad(e); else if (best && !pick) { pick = 1; take(); } return; } bad(e); });
      p.on('open', () => { for (const g of gens) { const c = p.connect(pid(room, g), { reliable: true }); C.push(c); c.on('open', () => { if (done) return; if (!best || g > best.g) best = { c, g }; if (gens.length === 1) take(); else setTimeout(take, 500); }); } });
    });
  }
  // keep knocking until the time is up
  async find(room, gens, ms) { const end = now() + ms; for (;;) { try { await this.join(room, gens, Math.max(1500, Math.min(5500, end - now()))); return true; } catch (e) { this.drop(); if (e?.message === 'no-rtc' || now() > end - 1200) return false; await wait(500); } } }
  send(id, m) { const l = this.links.get(id); try { l && l.c.open && l.c.send(m); } catch {} }
  all(m, but) { for (const id of this.links.keys()) if (id !== but) this.send(id, m); }
  snapshots(make) {
    let packet;
    for (const [id, link] of this.links) {
      if (!link.c.open || (link.c.dataChannel?.bufferedAmount || 0) > 60000) continue;
      this.send(id, packet ??= make());
    }
  }
  sweep(ms = 12000) { const n = now(), slept = n - this.sw > 1500; this.sw = n; for (const [id, l] of this.links) { if (slept) l.seen = n; if (n - l.seen > ms) { this.links.delete(id); try { l.c.close(); } catch {} this.left(id); } } }
  drop(ms = 0) { this.links.clear(); this.live = false; const p = this.peer; this.peer = null; if (!p) return; const k = () => { try { p.destroy(); } catch {} }; ms ? setTimeout(k, ms) : k(); }
  close() { this.drop(this.links.size ? 300 : 0); this.host = true; this.gen = 0; }
}
