// Forts live on every device that has played in them. Each copy remembers its history, so we can tell which one is ahead.
const K = 'fw6:', rid = () => Math.random().toString(36).slice(2, 8) + Math.random().toString(36).slice(2, 6);
const last = r => r.h[r.h.length - 1] || ['', 0], good = r => r && typeof r === 'object' && typeof r.id === 'string' && Array.isArray(r.h) && Array.isArray(r.e) && r.S;
// does a already hold everything that is in b?
export const holds = (a, b) => { const [s, n] = last(b); return a.h.some(q => q[0] === s && q[1] >= n); };
export const list = () => { const L = []; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (!k?.startsWith(K)) continue; try { const r = JSON.parse(localStorage.getItem(k)); if (good(r)) L.push({ ...r, key: k.slice(K.length) }); } catch {} } } catch {} return L.sort((a, b) => b.at - a.at); };
export const put = r => { try { const { key, nc, wait, ...o } = r; localStorage.setItem(K + key, JSON.stringify(o)); return true; } catch { return false; } };
export const del = key => { try { localStorage.removeItem(K + key); } catch {} };
export const fresh = name => ({ key: rid(), id: rid(), name, h: [], at: Date.now() });
// a new evening with a captain starts a new chapter, but only once something has really changed
export const chapter = f => { f.nc = 1; return f; };
export const tick = f => { if (f.nc || !f.h.length) { f.nc = 0; f.h = [...f.h.map(q => [...q]), [rid(), 0]].slice(-60); } last(f)[1]++; f.at = Date.now(); return f; };
export const meta = f => ({ id: f.id, name: f.name, h: f.h, at: f.at });
const clean = m => ({ id: String(m?.id || rid()).slice(0, 24), name: String(m?.name || 'Our fort').slice(0, 30), h: (Array.isArray(m?.h) ? m.h : []).slice(-60).map(q => [String(q?.[0]).slice(0, 24), +q?.[1] || 0]), at: +m?.at || Date.now() });
// joining somebody: write over our older copy of the same fort, but never over one that has something theirs lacks
export const adopt = m => { const f = clean(m), mine = list().filter(r => r.id === f.id), old = mine.find(r => holds(f, r)); return { fort: { ...f, key: old?.key || rid() }, ahead: mine.some(r => !holds(f, r) && (holds(r, f) || f.h.length > 1 && holds(r, { h: f.h.slice(0, -1) }))), split: mine.some(r => !holds(f, r)) }; };
export const follow = (f, m) => Object.assign(f, clean(m));
