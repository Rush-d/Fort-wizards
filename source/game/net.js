// Crew play. One device is the captain and runs the world; the others join with a four letter code.
// PeerJS only introduces the devices to each other: after that they talk directly, over the home wifi when they share one.
import { Peer } from 'peerjs';
const AB = 'BCDFGHJKLMNPRSTVWXZ', PRE = 'fortwizards8-';
export const code = () => Array.from({ length: 4 }, () => AB[Math.random() * AB.length | 0]).join('');
const opt = () => { const b = new URLSearchParams(location.search).get('broker'); if (!b) return { debug: 0 }; const [host, port] = b.split(':'); return { host, port: +port, path: '/', debug: 0, config: { iceServers: [] } }; };
export const blocked = () => /claude/i.test(location.hostname) || /claude/i.test(document.referrer || '') && window.top !== window;
export class Net {
  constructor() { this.links = new Map(); this.host = true; this.id = 'me'; this.room = ''; this.live = false; this.on = () => {}; this.joined = () => {}; this.left = () => {}; }
  open(room = code(), tries = 0) { // captain
    return new Promise((ok, no) => {
      if (typeof RTCPeerConnection === 'undefined') return no(Error('no-rtc'));
      const p = this.peer = new Peer(PRE + room.toLowerCase(), opt()); let done = 0; const bad = e => { if (done) return; done = 1; p.destroy(); e.type === 'unavailable-id' && tries < 4 ? this.open(code(), tries + 1).then(ok, no) : no(e); };
      const to = setTimeout(() => bad(Error('timeout')), 12000);
      p.on('open', () => { clearTimeout(to); done = 1; this.room = room; this.host = true; this.live = true; ok(room); });
      p.on('error', e => { clearTimeout(to); bad(e); }); p.on('disconnected', () => { if (!p.destroyed && this.live) setTimeout(() => { try { p.reconnect(); } catch {} }, 1500); });
      p.on('connection', c => { const id = 'p' + (Math.random() * 1e6 | 0); c.on('open', () => { if (this.links.size >= 5) { c.send({ t: 'full' }); return setTimeout(() => c.close(), 400); } this.links.set(id, { c, seen: performance.now() }); this.joined(id); });
        c.on('data', m => { const l = this.links.get(id); if (!l || !m || typeof m !== 'object') return; l.seen = performance.now(); this.on(m, id); }); const bye = () => { if (this.links.delete(id)) this.left(id); }; c.on('close', bye); c.on('error', bye); });
    });
  }
  join(room) {
    return new Promise((ok, no) => {
      if (typeof RTCPeerConnection === 'undefined') return no(Error('no-rtc'));
      const p = this.peer = new Peer(undefined, opt()); let done = 0; const bad = e => { if (done) { return; } done = 1; clearTimeout(to); p.destroy(); no(e); }; const to = setTimeout(() => bad(Error('timeout')), 15000);
      p.on('error', bad); p.on('open', () => { const c = p.connect(PRE + room.toLowerCase(), { reliable: true }); c.on('open', () => { clearTimeout(to); done = 1; this.host = false; this.live = true; this.room = room; this.links.set('host', { c, seen: performance.now() }); ok(); });
        c.on('data', m => { const l = this.links.get('host'); if (l) l.seen = performance.now(); m && typeof m === 'object' && this.on(m, 'host'); }); const bye = () => { if (this.links.delete('host')) this.left('host'); }; c.on('close', bye); c.on('error', bye); });
    });
  }
  send(id, m) { const l = this.links.get(id); try { l && l.c.open && l.c.send(m); } catch {} }
  all(m, but) { for (const id of this.links.keys()) if (id !== but) this.send(id, m); }
  busy() { let b = 0; for (const l of this.links.values()) b = Math.max(b, l.c.dataChannel?.bufferedAmount || 0); return b > 60000; }
  sweep(ms = 12000) { const n = performance.now(); for (const [id, l] of this.links) if (n - l.seen > ms) { this.links.delete(id); try { l.c.close(); } catch {} this.left(id); } }
  close() { this.live = false; this.links.clear(); try { this.peer?.destroy(); } catch {} this.peer = null; this.host = true; }
}
