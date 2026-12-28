// The first screen: what holds the words Play, Dress up and Join a friend.
// The thing itself is part of the 3D world. The words are page text laid over it, so they stay sharp on every phone.
import * as G from 'three';
import { V, tube } from './engine.js';
import { Build, at, WOOD, IRON, CLOTH, LEAF } from './kit.js';
const { sin, cos, PI, min, hypot } = Math, TAU = PI * 2;
const post = [.46, .28, .17], gold = [1.05, .76, .30], cream = [1.02, .95, .80], ink = '#33203a';
const S = p => `<svg viewBox="0 0 32 32" aria-hidden="true">${p}</svg>`;
export const ICON = {
  play: S('<path d="M9 5.500c0-1.800 1.900-2.900 3.400-2l15 9.700c1.500.9 1.500 3 0 3.900l-15 9.500c-1.500.9-3.400-.1-3.400-1.900z" fill="currentColor"/>'),
  dress: S('<path d="M17 2l3 6 2 12H9l3-10z" fill="currentColor"/><path d="M3 23c4-3 22-3 26 0 1 3-6 6-13 6S2 26 3 23z" fill="currentColor"/>'),
  join: S('<circle cx="11" cy="9" r="5.500" fill="currentColor"/><path d="M1 27c0-7 4-10 10-10s10 3 10 10z" fill="currentColor"/><circle cx="23" cy="11" r="4.500" fill="currentColor"/><path d="M19.500 18c6-2 11 1 11.500 8h-7c0-3-1.500-6-4.500-8z" fill="currentColor"/>'),
  fresh: S('<path d="M5 28V11h4v3h4v-3h6v3h4v-3h4v17h-8v-6a3 3 0 0 0-6 0v6zM15 10V2l8 3-6 2.500V10z" fill="currentColor"/>') };
const round = (w, h, r, d, b = .03) => { const s = new G.Shape(), x = w / 2 - b, y = h / 2 - b; r = min(r, y, x); s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.absarc(x - r, -y + r, r, -PI / 2, 0); s.lineTo(x, y - r); s.absarc(x - r, y - r, r, 0, PI / 2); s.lineTo(-x + r, y); s.absarc(-x + r, y - r, r, PI / 2, PI); s.lineTo(-x, -y + r); s.absarc(-x + r, -y + r, r, PI, PI * 1.5); return new G.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 3, curveSegments: 8 }); };
const bloom = (b, x, y, z, c, s = 1) => { for (let k = 0; k < 5; k++) { const a = k / 5 * TAU; b.add(at(new G.SphereGeometry(.036 * s, 7, 5), x + sin(a) * .045 * s, y + cos(a) * .045 * s, z), c, CLOTH); } b.ball(.028 * s, gold, x, y, z + .025 * s, CLOTH, 1, 1); };

// level boards, all one size, pale faces and nothing in the way of the words
export function signpost(mesh, owl) { const s = new G.Group(), b = new Build();
  b.add(at(new G.CylinderGeometry(.36, .44, .16, 18), 0, .05, 0), [.36, .24, .17], LEAF); for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; b.stone(.28, .20 + (i % 3) * .03, .20, sin(a) * .43, .08, cos(a) * .43); }
  [[.24, .24, [1, .52, .66]], [-.24, .24, [1, .84, .36]], [0, .32, [.98, .97, .92]]].forEach(([x, z, c]) => { b.cyl(.010, .012, .26, 5, [.30, .60, .24], x, .22, z, LEAF); bloom(b, x, .38, z + .02, c, 1.25); });
  b.add(tube([[0, .05, 0], [0, 1.4, 0], [0, 2.86, 0]], .115, .10, 8, 12), post, WOOD); for (const d of [-1, 1]) for (let i = 0; i < 4; i++) b.plank(.42, .05, .17, [.52, .26, .68], d * .17, 2.92, (i - 1.5) * .165, 0, 0, -d * .55); b.ball(.055, gold, 0, 3.06, .34, IRON, 1, 2); mesh(b, s);
  if (owl) { const o = owl.clone(); o.position.set(0, 3.03, .05); s.add(o); s.owl = o; }
  const rows = [['play', .52, 2.48, [.93, .52, .12]], ['dress', .46, 1.93, [.50, .27, .70]], ['join', .46, 1.41, [.10, .48, .52]], ['fresh', .42, .91, [.28, .50, .18]]].map(([k, h, y, c]) => { const g = new G.Group(), q = new Build(), w = 1.74; q.add(round(w, h, .12, .07).translate(0, 0, .10), c, CLOTH); q.add(round(w - .11, h - .11, .08, .03, .015).translate(0, 0, .19), cream, CLOTH); mesh(q, g); g.position.y = y; s.add(g); return { k, g, w: w - .24, h: h - .10, z: .25, W: w, H: h, col: ink, ic: `rgb(${c.map(v => v * 205 | 0)})` }; });
  return { s, rows, lay: (p, m, t) => { m.set(p ? -.84 : -1.05, 0, 0); s.position.set(p ? .57 : .72, 0, -.1); s.rotation.y = 0; s.scale.setScalar(p ? .96 : 1.02); } }; }

// lay page text over a flat piece of the world: where its middle is, and which way its two sides run
const c0 = V(), cx = V(), cy = V();
export function pin(q, cam) { const e = q.e, W = innerWidth / 2, H = innerHeight / 2; const P = (v, x, y) => { v.set(x, y, q.z).applyMatrix4(q.g.matrixWorld).project(cam); v.x = v.x * W + W; v.y = H - v.y * H; return v; }; q.g.updateWorldMatrix(true, false); P(c0, 0, 0); P(cx, q.w / 2, 0); P(cy, 0, -q.h / 2); const w = hypot(cx.x - c0.x, cx.y - c0.y) * 2, h = hypot(cy.x - c0.x, cy.y - c0.y) * 2; if (!q.r) { e.style.fontSize = '100px'; q.r = e.offsetWidth / 100 || 1; } const f = Math.round(min(h * .74, w * .97 / q.r) * 2) / 2, k = [(cx.x - c0.x) * 2 / w, (cx.y - c0.y) * 2 / w, (cy.x - c0.x) * 2 / h, (cy.y - c0.y) * 2 / h].map(v => v.toFixed(3)), s = f + '|' + k + '|' + c0.x.toFixed(1) + '|' + c0.y.toFixed(1); if (q.s2 === s) return; q.s2 = s; e.style.fontSize = f + 'px'; e.style.transform = `matrix(${k},${c0.x.toFixed(1)},${c0.y.toFixed(1)}) translate(-50%,-50%)`; }
