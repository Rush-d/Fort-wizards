// When two devices cannot reach each other directly (guest wifi, mobile data, strict routers) they meet on a public
// message service over an ordinary secure web connection. Everything is encrypted with a key only these two know.
const Q = new URLSearchParams(location.search).get('relay'), enc = new TextEncoder(), dec = new TextDecoder();
export const BROKERS = Q ? Q.split(',') : ['wss://broker.hivemq.com:8884/mqtt', 'wss://broker.emqx.io:8084/mqtt', 'wss://test.mosquitto.org:8081/mqtt'];
const hex = n => [...crypto.getRandomValues(new Uint8Array(n))].map(b => b.toString(16).padStart(2, '0')).join('');
export const canRelay = () => !!(globalThis.crypto?.subtle && globalThis.WebSocket), ticket = () => ({ t: hex(12), k: hex(16) }), okTicket = r => r && /^[0-9a-f]{24}$/.test(r.t) && /^[0-9a-f]{32}$/.test(r.k);
const cat = (...A) => { const o = new Uint8Array(A.reduce((n, a) => n + a.length, 0)); let i = 0; for (const a of A) { o.set(a, i); i += a.length; } return o; }, str = s => { const b = enc.encode(s); return cat([b.length >> 8, b.length & 255], b); };
const pack = (h, ...B) => { const b = cat(...B), l = []; let n = b.length; do { let d = n % 128; n = n / 128 | 0; if (n) d |= 128; l.push(d); } while (n); return cat([h], l, b); };
const squash = async (b, S) => new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new S('deflate-raw'))).arrayBuffer()), zip = typeof CompressionStream !== 'undefined' && typeof DecompressionStream !== 'undefined';
// one line to one message service: just enough of MQTT to say and hear things
function line(url, sub, up, hear, down) {
  let ws, buf = new Uint8Array(0), ping = 0, off = 0; const end = () => { if (off) return; off = 1; clearInterval(ping); try { ws.close(); } catch {} down(); };
  try { ws = new WebSocket(url, 'mqtt'); } catch { setTimeout(end); return { send() {}, close: end, get wait() { return 0; } }; } ws.binaryType = 'arraybuffer'; const put = b => { if (ws.readyState === 1) ws.send(b); };
  ws.onopen = () => put(pack(0x10, str('MQTT'), [4, 2, 0, 40], str('fw' + hex(8)))); ws.onclose = ws.onerror = end;
  ws.onmessage = e => { buf = cat(buf, new Uint8Array(e.data)); for (;;) { let n = 0, m = 1, i = 1, d; do { if (i >= buf.length) return; d = buf[i++]; n += (d & 127) * m; m *= 128; } while (d & 128); if (n > 4e6) return end(); if (buf.length < i + n) return; const h = buf[0] >> 4, b = buf.slice(i, i + n); buf = buf.slice(i + n);
    if (h === 2) { if (b[1]) return end(); put(pack(0x82, [0, 1], str(sub), [0])); ping = setInterval(() => put(new Uint8Array([0xc0, 0])), 20000); } else if (h === 9) { if (b[2] > 2) return end(); up(); } else if (h === 3) hear(b.slice(2 + (b[0] << 8 | b[1]))); } };
  return { send: (to, b) => put(pack(0x30, str(to), b)), close: end, get wait() { return ws.bufferedAmount; } };
}
// looks like a PeerJS connection to the rest of the game
export class Relay {
  constructor(tk, captain, urls = BROKERS) { this.H = { open: [], data: [], close: [], error: [] }; this.open = false; this.over = 0; this.slow = true; this.cap = captain; this.tk = tk; this.urls = urls; this.L = []; this.out = this.in = Promise.resolve(); const me = this; this.dataChannel = { get bufferedAmount() { return me.pick ? me.pick.wait : 0; } }; this.start(); }
  on(e, f) { this.H[e]?.push(f); return this; } fire(e, x) { for (const f of this.H[e]) f(x); }
  async start() { const key = await crypto.subtle.importKey('raw', Uint8Array.from(this.tk.k.match(/../g), h => parseInt(h, 16)), 'AES-GCM', false, ['encrypt', 'decrypt']); if (this.over) return; this.key = key; const base = 'fortwizards/' + this.tk.t + '/', mine = base + (this.cap ? 'c' : 'g'); this.to = base + (this.cap ? 'g' : 'c');
    this.urls.forEach(u => { const l = line(u, mine, () => { l.up = 1; this.knock(); }, b => { this.in = this.in.then(() => this.hear(l, b)).catch(() => {}); }, () => { l.dead = 1; if (this.pick === l) this.close(1); else if (!this.pick && this.L.length === this.urls.length && this.L.every(q => q.dead)) this.close(1); }); this.L.push(l); });
    this.tm = setInterval(() => this.knock(), 600); this.gu = setTimeout(() => this.open || this.close(1), 15000); }
  // the guest knocks on every service; the first one over which the captain answers is the one both keep
  knock() { if (this.over || this.pick) return clearInterval(this.tm); if (!this.cap) for (const l of this.L) if (l.up && !l.dead) this.put(l, 'K' + (zip ? 1 : 0)); }
  put(l, s) { this.out = this.out.then(async () => { let b = enc.encode(s), z = 0; if (zip && this.zz && b.length > 400) { b = await squash(b, CompressionStream); z = 1; } const iv = crypto.getRandomValues(new Uint8Array(12)); l.send(this.to, cat([z], iv, new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: new Uint8Array([z, this.cap ? 1 : 0]) }, this.key, b)))); }).catch(() => {}); return this.out; }
  async hear(l, b) { if (this.over || b.length < 29) return; let d = new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(1, 13), additionalData: new Uint8Array([b[0], this.cap ? 0 : 1]) }, this.key, b.slice(13))); if (b[0]) d = await squash(d, DecompressionStream); const s = dec.decode(d), k = s[0]; if (this.over) return; if (k === 'K' || k === 'A') this.zz = s[1] === '1';
    if (k === 'K' && this.cap) { if (!this.pick || this.pick === l) this.put(l, 'A' + (zip ? 1 : 0)); } else if (k === 'A' && !this.cap && !this.pick) { this.put(l, 'G'); this.keep(l); } else if (k === 'G' && this.cap && !this.pick) this.keep(l); else if (this.pick === l) { if (k === 'B') this.close(1); else if (k === 'M') this.fire('data', JSON.parse(s.slice(1))); } }
  keep(l) { this.pick = l; this.open = true; clearTimeout(this.gu); clearInterval(this.tm); for (const q of this.L) if (q !== l) q.close(); this.fire('open'); }
  send(m) { if (this.open) this.put(this.pick, 'M' + JSON.stringify(m)); }
  close(quiet) { if (this.over) return; const was = this.open, bye = was && quiet !== 1 ? this.put(this.pick, 'B') : Promise.resolve(); this.over = 1; this.open = false; clearInterval(this.tm); clearTimeout(this.gu); bye.then(() => { for (const l of this.L) l.close(); }); this.fire('close'); }
}
