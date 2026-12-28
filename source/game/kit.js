// Painted building blocks: one builder, one shader, instanced per piece kind.
import * as G from 'three';
import { weld } from './tiles.js'; import { mat, env, shared, merge, lump, tube, V, U } from './engine.js';
const { sin, cos, PI, abs, min, max, random } = Math;
export const CUT = { uCut: { value: 999 }, uFeet: { value: 0 }, uHole: { value: new G.Vector4(0, 0, 1, 0) }, uKn: { value: new G.Vector4(0, 0, 0, 1) }, uKy: { value: -99 }, uKo: { value: 0 } };
export const C = 3; // one building cell is three metres
export const WOOD = 0, STONE = 1, IRON = 2, GLOW = 3, TILE = 4, LEAF = 5, CLOTH = 6;
let sd = 7; const rnd = (a = 1, b) => { sd = (sd * 16807) % 2147483647; const r = sd / 2147483647; return b === undefined ? r * a : a + r * (b - a); };
const M4 = new G.Matrix4(), Q = new G.Quaternion(), E = new G.Euler(0, 0, 0, 'YXZ');
export const at = (g, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1) => g.applyMatrix4(M4.compose(V(x, y, z), Q.setFromEuler(E.set(rx, ry, rz, 'YXZ')), V(s, s, s)));
export class Build {
  constructor() { this.P = []; }
  add(g, col, kind = WOOD, hinge = 0) {
    g = g.index ? g.toNonIndexed() : g;
    const p = g.attributes.position, n = p.count;
    if (!g.attributes.aG) { // grain runs along the longest side
      g.computeBoundingBox(); const s = g.boundingBox.getSize(V(0, 0, 0)), ax = s.x >= s.y && s.x >= s.z ? 0 : s.y >= s.z ? 1 : 2, k = rnd(50), a = new Float32Array(n * 2);
      for (let i = 0; i < n; i++) { const q = [p.getX(i), p.getY(i), p.getZ(i)]; a[i * 2] = q[ax] + k; a[i * 2 + 1] = q[(ax + 1) % 3] + q[(ax + 2) % 3] * .8 + k * 1.7; }
      g.setAttribute('aG', new G.BufferAttribute(a, 2));
    }
    const c = new Float32Array(n * 3), t = new Float32Array(n * 2);
    for (let i = 0; i < n; i++) { c.set(col, i * 3); t[i * 2] = kind; t[i * 2 + 1] = hinge; }
    g.setAttribute('aCol', new G.BufferAttribute(c, 3)); g.setAttribute('aT', new G.BufferAttribute(t, 2));
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'aCol', 'aT', 'aG'].includes(k)) g.deleteAttribute(k);
    this.P.push(g); return this;
  }
  // a hand-cut plank: bevelled, a touch crooked, no two the same
  plank(w, h, d, col, x, y, z, rx = 0, ry = 0, rz = 0, kind = WOOD, hinge = 0) {
    const b = min(.05, w * .22, h * .22, d * .22), s = new G.Shape(), hw = w / 2, hh = h / 2;
    const pts = [[-hw + b, -hh], [hw - b, -hh], [hw, -hh + b], [hw, hh - b], [hw - b, hh], [-hw + b, hh], [-hw, hh - b], [-hw, -hh + b]].map(([a, c]) => [a + rnd(-.012, .012), c + rnd(-.012, .012)]);
    s.moveTo(...pts[0]); pts.slice(1).forEach(q => s.lineTo(...q));
    const g = new G.ExtrudeGeometry(s, { depth: d - b * 2, bevelEnabled: true, bevelThickness: b, bevelSize: 0, bevelSegments: 1, steps: 1 }).translate(0, 0, -d / 2 + b);
    const v = rnd(.84, 1.12), cc = col.map(q => q * v);
    g.deleteAttribute('uv'); const p = g.attributes.position, a = new Float32Array(p.count * 2), k = rnd(60), ax = w >= h && w >= d ? 0 : h >= d ? 1 : 2;
    for (let i = 0; i < p.count; i++) { const q = [p.getX(i), p.getY(i), p.getZ(i)]; a[i * 2] = q[ax] + k; a[i * 2 + 1] = q[(ax + 1) % 3] + q[(ax + 2) % 3] * .8 + k * 1.7; }
    g.setAttribute('aG', new G.BufferAttribute(a, 2));
    return this.add(at(g, x, y, z, rx, ry, rz), cc, kind, hinge);
  }
  stone(w, h, d, x, y, z, col = [.66, .68, .72]) { return this.plank(w, h, d, col, x, y, z, rnd(-.02, .02), rnd(-.03, .03), rnd(-.02, .02), STONE); }
  cyl(a, b, h, n, col, x, y, z, kind = WOOD, rx = 0, ry = 0, rz = 0, hinge = 0) { return this.add(at(new G.CylinderGeometry(a, b, h, n), x, y, z, rx, ry, rz), col, kind, hinge); }
  ball(r, col, x, y, z, kind = WOOD, sy = 1, d = 1) { return this.add(at(new G.IcosahedronGeometry(r, d).scale(1, sy, 1), x, y, z), col, kind); }
  done(raw) { const g = merge(this.P); return raw ? g : weld(g); }
}
const PAINT = `varying vec3 vN, vW, vC, vO; varying vec2 vG, vT; varying vec4 vI;
uniform float uCut, uFeet; uniform vec4 uHole, uKn; uniform float uKy, uKo;
float h1(vec2 p){ return fract(sin(dot(p, vec2(12.98, 78.23))) * 43758.55); }
void main(){ if(vW.y > uCut) discard; if(uKy > -9. && uKo > .5){ vec2 kd = vW.xz - uKn.xy; float ks = dot(kd, uKn.zw); if(vW.y > mix(uCut, uKy, smoothstep(.62, 1.05, ks)) || (dot(kd, kd) < 2.2 && ks > -.45 && vW.y > uKy + 1.9)) discard; } vec3 N = normalize(vN); if(!gl_FrontFacing) N = -N;
  if(uHole.w > 0.){ float r = length(gl_FragCoord.xy - uHole.xy) / uHole.z, d = length(cameraPosition - vW); if(r < 1. && d < uHole.w && !(N.y > .5 && vW.y < uFeet + .35)){ vec2 g = mod(floor(gl_FragCoord.xy), 4.); float b = fract((g.x * 5. + g.y * 11.) / 16.); if(r * r < .62 + b * .38) discard; } }
  vec4 a = texture2D(uNoise, vG * vec2(.11, .9)), b = texture2D(uNoise, vG * vec2(.45, 2.6) + .3), m = texture2D(uNoise, vO.xz * .31 + vO.y * .23); vec3 alb = vC; float br = a.r * .55 + b.g * .45, k = vT.x, px = length(fwidth(vG)), sh = mix(1., .72, cloudSh(vW.xz)); vec3 c;
  if(k > 2.5 && k < 3.5){ c = vC * (1.25 + .18 * sin(uTime * 3.1 + vO.x * 4. + vO.y * 3.)) ; gl_FragColor = vec4(air(c, vW), ALPHA); return; }
  if(k > 9.5){ // textures for walls, floors and roofs, laid out in metres
    float dl = length(cameraPosition - vW), fd = 1. - smoothstep(.030, .15, px); vec3 al = normalize(cross(vec3(0., 1., 0.), N) + vec3(1e-4)); vec2 q, e; vec4 gr = texture2D(uNoise, vG * .23), g2 = texture2D(uNoise, vG * .9);
    if(k < 10.5 || (k > 10.5 && k < 11.5)){ vec2 sz = k < 10.5 ? vec2(.78, .40) : vec2(.44, .19); q = vG / sz; float rw = floor(q.y); q.x += .5 * mod(rw, 2.) + h1(vec2(rw, 3.)) * .35; vec2 id = vec2(floor(q.x), rw); q = fract(q); if(k < 10.5 && h1(id + 7.) > .72){ q.x = fract(q.x * 2.); id.x += .37 * floor(q.x * 2.); } e = (.5 - abs(q - .5)) * sz; float ed = min(e.x, e.y), hh = h1(id); alb *= .80 + .36 * hh; alb = mix(alb, alb * vec3(.86, .95, 1.12), step(.7, h1(id + 2.)) * .8); alb *= .86 + .28 * g2.r; float m = 1. - smoothstep(.012, .040 + px * 1.3, ed); alb = mix(alb, vC * .52 + .03, m * fd * .85); vec2 bv = (q - .5) * 2.; bv = sign(bv) * smoothstep(vec2(.5), vec2(1.), abs(bv)); N = normalize(N + (al * bv.x + vec3(0., 1., 0.) * bv.y) * .42 * fd); br = .35 + .4 * hh; if(k < 10.5) alb = mix(alb, uMoss * (.8 + .4 * g2.g), smoothstep(.62, .76, gr.g * .8 + .35 * exp(-abs(vG.y) * .9)) * .75); }
    else if(k < 12.5){ alb *= .90 + .20 * gr.r; alb *= .95 + .1 * g2.g; float bx = abs(fract(vG.x / 1.72) - .5) * 1.72, by = abs(fract(vG.y / 6.2 + .5) - .5) * 6.2, bz = abs(fract(vG.y / 6.2 + .16) - .5) * 6.2; float tb = min(.86 - bx, min(by, 9.)), w = smoothstep(.15, .135 - px * .8, tb); float ln = texture2D(uNoise, (by < .15 ? vG.xy : vG.yx) * vec2(.12, 1.1)).r; alb = mix(alb, vec3(.44, .25, .14) * (.7 + .7 * ln), w); alb *= 1. - .30 * smoothstep(.24, .15, tb) * (1. - w); br = ln; }
    else if(k < 13.5){ q = vec2(vG.x / 2.1 + h1(vec2(floor(vG.y / .30), 1.)) * 3., vG.y / .30); vec2 id = floor(q); q = fract(q); e = (.5 - abs(q - .5)) * vec2(2.1, .30); float ln = texture2D(uNoise, vec2(vG.x * .16 + id.y * .37, vG.y * 1.5)).r; alb *= (.80 + .30 * h1(id)) * mix(.80, 1.16, smoothstep(.3, .7, ln)); alb *= mix(1., .48, (1. - smoothstep(.004, .022 + px * 1.2, min(e.x, e.y))) * fd); br = ln; }
    else if(k < 14.5){ q = vG / vec2(.42, .44); float rw = floor(q.y); q.x += .5 * mod(rw, 2.); vec2 id = vec2(floor(q.x), rw); q = fract(q); float cur = q.y - .22 * pow(abs(q.x - .5) * 2., 2.4); alb *= .78 + .40 * h1(id); alb *= mix(1., .50, smoothstep(.16 + px, .0, cur) * fd); alb *= 1. - .35 * smoothstep(.86, 1., q.y) * fd; alb *= .9 + .22 * g2.r; N = normalize(N + al * (q.x - .5) * .5 * fd); br = .3 + .5 * h1(id + 4.); }
    else if(k > 15.5){ // warm stone blocks, a dark skirting board and a rail
      float yy = mod(vG.y - .1, 6.2); vec2 sz = vec2(.92, .46); q = vG / sz; float rw = floor(q.y); q.x += .5 * mod(rw, 2.) + h1(vec2(rw, 5.)) * .4; vec2 id = vec2(floor(q.x), rw); q = fract(q); float hh = h1(id); if(hh > .66){ q.x = fract(q.x * 2.); id.x += .5; } e = (.5 - abs(q - .5)) * sz; float rr = .05, cr = length(max(vec2(rr) - e, 0.)); float ed = min(min(e.x, e.y), rr - cr + .0); alb *= mix(vec3(.80, .78, .76), vec3(1.16, 1.12, 1.04), h1(id + 3.)); alb = mix(alb, alb * vec3(1.10, .92, .78), step(.6, h1(id + 9.)) * .45); alb *= .84 + .28 * g2.r; alb *= .90 + .2 * gr.g; float m = 1. - smoothstep(.006, .032 + px * 1.3, ed); alb = mix(alb, vC * vec3(.40, .36, .34), m * fd); vec2 bv = (q - .5) * 2.; bv = sign(bv) * smoothstep(vec2(.62), vec2(1.), abs(bv)); N = normalize(N + (al * bv.x + vec3(0., 1., 0.) * bv.y) * .50 * fd + al * (g2.g - .5) * .3); br = .3 + .5 * hh;
      if(yy < 1.18){ float bw = .46, bx = fract(vG.x / bw), ln = texture2D(uNoise, vec2(vG.y * .13 + floor(vG.x / bw) * .37, vG.x * 1.5)).r; float ge = min(bx, 1. - bx) * bw; vec3 w = vec3(.50, .30, .18) * mix(.80, 1.18, smoothstep(.3, .7, ln)) * (.88 + .24 * h1(vec2(floor(vG.x / bw), 7.))); w *= mix(1., .55, (1. - smoothstep(.004, .020 + px, ge)) * fd); float rl = smoothstep(1.02 - px, 1.02 + px, yy), sk = smoothstep(.24 + px, .24 - px, yy); w = mix(w, vec3(.60, .37, .215) * (.9 + .2 * ln), max(rl, sk)); w *= 1. - .40 * smoothstep(.10, .0, abs(yy - .97)) * (1. - rl) - .3 * smoothstep(.05, .0, abs(yy - .27)) * (1. - sk) * 0.; alb = w; N = normalize(mix(N, normalize(cross(vec3(0., 1., 0.), al) + vec3(0., rl * .4, 0.)) * sign(dot(N, cross(vec3(0., 1., 0.), al)) + 1e-4), 0.)); br = ln; } alb *= mix(.72, 1., smoothstep(1.16, 1.5, yy) + step(yy, 1.18)) * mix(.62, 1., smoothstep(6.05, 4.8, yy)) * mix(.62, 1., smoothstep(0., .5, yy)); c = vec3(0.); }
    else { alb *= .86 + .26 * gr.r; float ck = mod(floor(vG.x / .8) + floor(vG.y / .8), 2.); alb *= mix(.86, 1.08, ck); vec2 f = abs(fract(vG / .8) - .5) * .8; alb *= mix(1., .7, smoothstep(.385 - px, .396, max(f.x, f.y)) * fd); }
    if(!gl_FrontFacing) alb = vC * .6; }
  else if(k < .5){ float gn = texture2D(uNoise, vG * vec2(.045, 1.55) + .7).g, g3 = texture2D(uNoise, vG * vec2(.10, 4.2)).r; alb *= mix(.80, 1.14, smoothstep(.30, .70, gn)); alb *= mix(.92, 1.06, smoothstep(.35, .65, g3)); alb = mix(alb, alb * vec3(.66, .58, .54), smoothstep(.030 + px, .0, abs(gn - .5)) * .42 * (1. - smoothstep(.02, .10, px))); br = gn; }
  else if(k < 1.5){ alb *= mix(.74, 1.18, smoothstep(.3, .7, m.r)); alb = mix(alb, uMoss * (.7 + .5 * m.g), smoothstep(.60, .80, N.y * .42 + m.g * .55) * .8 * (1. - uInd)); br = m.r; }
  else if(k < 2.5){ alb *= mix(.7, 1.3, m.g); br = m.g; }
  else if(k < 4.5){ alb *= mix(.72, 1.18, smoothstep(.3, .7, a.g * .5 + m.r * .5)); br = m.b * .5 + a.r * .5; }
  else { alb *= mix(.75, 1.2, m.r); br = m.r; }
  c = lit(alb, normalize(N + (vec3(b.r, a.g, m.g) - .5) * .28), br, sh); c += alb * (k > 15.5 || (k > 12.5 && k < 13.5) ? mix(vec3(.12, .10, .09) + vec3(.34, .19, .07) * uDusk, vec3(.03), uInd) : k > 14.7 ? vec3(.30, .27, .25) : vec3(.13, .14, .17)); if(k > 12.5 && k < 13.5){ vec3 H = normalize(normalize(cameraPosition - vW) + uSunD); c += uSunC * alb * pow(max(dot(N, H), 0.), 18.) * .6 * gSh; } if(uInd > .01){ vec2 q = vW.xz - uRB.xy; q = abs(vec2(q.x * uRB.z - q.y * uRB.w, q.x * uRB.w + q.y * uRB.z)); float e = uRH.z > .5 ? uRH.x - length(q) : min(uRH.x - q.x, uRH.y - q.y); if(e > -.02 && abs(N.y) > .5 && k > 9.5) c *= mix(1., mix(.50, 1., smoothstep(-.05, 1.25, e)), uInd); if(k > 12.5 && k < 13.5 && N.y > .5){ vec3 E = normalize(cameraPosition - vW); c += alb * shine(vW, vec3(0., 1., 0.), E) * uInd; } } float rim = pow(1. - max(dot(N, normalize(cameraPosition - vW)), 0.), 3.); c += alb * uSunC * .22 * rim + (uHazeF * .10) * rim * (1. - uInd);
  if(uInd < .5){ if(k > 9.5 && k < 15.) c *= mix(vec3(1.), k > 13.5 ? vec3(.66, .64, .74) : vec3(.60, .61, .72), uDusk); else if(k < 9.5) c += alb * .13 * uDusk; } // at night the big walls step back, and what you can use steps forward
  if(k > 1.5 && k < 2.5){ vec3 H = normalize(normalize(cameraPosition - vW) + uSunD); c += uSunC * smoothstep(.86, .97, max(dot(N, H), 0.)) * .5; }
  if(k < 9.5){ float d = vI.x; if(d > .04){ vec4 q = texture2D(uNoise, vO.xy * .22 + vO.zx * .17); float cr = smoothstep(.012 + .05 * d, .0, abs(q.r - .5)) + smoothstep(.01 + .04 * d, .0, abs(q.g - .47)); c = mix(c, vec3(.05, .03, .04), min(cr, 1.) * smoothstep(0., .25, d)); c *= 1. - d * .25; } }
  c += alb * spell(vW, N) * .9; { float h = uTime - vI.y; if(h < .3 && h > 0.) c += vec3(.55, .42, .25) * (1. - h / .3); }
  TINT gl_FragColor = vec4(air(c, vW), ALPHA); }`;
const VERT = `attribute vec3 aCol; attribute vec2 aG, aT; ATTR varying vec3 vN, vW, vC, vO; varying vec2 vG, vT; varying vec4 vI; uniform float uTime, uSwing;
void main(){ vI = INST; vC = aCol; vG = aG; vT = aT; vec3 p = position, n = normal;
  if(aT.y > .5 && aT.y < 1.5){ float an = vI.w * 1.75, c = cos(an), s = sin(an); p.x += .78; p.xz = mat2(c, s, -s, c) * p.xz; p.x -= .78; n.xz = mat2(c, s, -s, c) * n.xz; } // a door swings on its hinge
  if(aT.y > 1.5){ p.z += sin(uTime * 3.4 + p.x * 3. + p.y) * .13 * clamp(p.x - .1, 0., 2.); p.y += sin(uTime * 2.6 + p.x * 2.) * .05 * p.x; } // cloth in the wind
  float g = clamp((uTime - vI.z) / .42, 0., 1.), e = g - 1.; float s = 1. + 2.7 * e * e * e + 1.7 * e * e; p *= vec3(1. + (1. - s) * .25, max(s, .02), 1. + (1. - s) * .25);
  float h = uTime - vI.y; if(h > 0. && h < .7) p.xz += vec2(sin(h * 47.), cos(h * 41.)) * .10 * exp(-h * 6.) * (.4 + p.y * .4);
  vec4 w = MODEL * vec4(p, 1.); vO = w.xyz; vW = w.xyz; vN = normalize(mat3(MODEL) * n); gl_Position = projectionMatrix * viewMatrix * w; }`;
const mk = (inst, ghost) => mat(
  VERT.replace('ATTR', inst ? 'attribute vec4 iA;' : 'uniform vec4 uI;').replace('INST', inst ? 'iA' : 'uI').replaceAll('MODEL', inst ? '(modelMatrix * instanceMatrix)' : 'modelMatrix'),
  'uniform vec3 uMoss, uGh; ' + PAINT.replaceAll('ALPHA', ghost ? '.62' : '1.').replace('TINT', ghost ? 'c = mix(c, uGh * (.6 + .5 * dot(N, uSunD)), .55);' : ''),
  { ...CUT, uMoss: env.uMoss, uI: { value: new G.Vector4(0, -9, -9, 0) }, uGh: { value: V(.3, 1, .5) } }, ghost ? { transparent: true, depthWrite: true, side: G.DoubleSide } : { side: G.DoubleSide });
export const paintInst = () => mk(1), paint = () => mk(0), ghostMat = () => mk(0, 1);
export class Bank { // one instanced mesh for each kind of piece. The full list is kept here; only what can be seen is sent to be drawn
  constructor(scene, geo, n, m, raw) {
    this.n = n; this.g = geo; this.a = new G.InstancedBufferAttribute(new Float32Array(n * 4), 4); this.a.setUsage(G.DynamicDrawUsage); geo.setAttribute('iA', this.a);
    this.m = new G.InstancedMesh(geo, m, n); this.m.frustumCulled = false; this.m.count = 0; this.free = []; this.top = 0; scene.add(this.m); this.raw = raw; this.X = raw ? this.m.instanceMatrix.array : new Float32Array(n * 16); this.Y = raw ? this.a.array : new Float32Array(n * 4); this.m.instanceMatrix.setUsage(G.DynamicDrawUsage); if (!raw) { this.m.setMatrixAt = (i, x) => x.toArray(this.X, i * 16); Bank.all.push(this); } geo.computeBoundingSphere(); this.r = geo.boundingSphere.radius + geo.boundingSphere.center.length() + .3; }
  put(mx, dmg = 0, hit = -9, born = -9, open = 0) { const i = this.free.length ? this.free.pop() : this.top < this.n ? this.top++ : -1; if (i < 0) return -1; this.m.setMatrixAt(i, mx); this.Y.set([dmg, hit, born, open], i * 4); if (this.raw) { this.m.count = this.top; this.m.instanceMatrix.needsUpdate = this.a.needsUpdate = true; } return i; }
  del(i) { if (i < 0) return; this.m.setMatrixAt(i, Z0); if (this.raw) this.m.instanceMatrix.needsUpdate = true; this.free.push(i); }
  set(i, k, v) { this.Y[i * 4 + k] = v; if (this.raw) this.a.needsUpdate = true; }
  clear() { this.free = []; this.top = this.m.count = 0; }
  pack(F) { const X = this.X, Y = this.Y, d = this.m.instanceMatrix.array, a = this.a.array; let n = 0; for (let i = 0; i < this.top; i++) { const k = i * 16, s = Math.max(Math.hypot(X[k], X[k + 1], X[k + 2]), Math.hypot(X[k + 4], X[k + 5], X[k + 6]), Math.hypot(X[k + 8], X[k + 9], X[k + 10])); if (s < .001) continue; SP.center.set(X[k + 12], X[k + 13], X[k + 14]); SP.radius = this.r * s; if (!F.intersectsSphere(SP)) continue; for (let j = 0; j < 16; j++) d[n * 16 + j] = X[k + j]; for (let j = 0; j < 4; j++) a[n * 4 + j] = Y[i * 4 + j]; n++; } this.m.count = n; if (n) this.m.instanceMatrix.needsUpdate = this.a.needsUpdate = true; }
}
Bank.all = []; const SP = new G.Sphere();
const Z0 = new G.Matrix4().makeScale(0, 0, 0);
export { rnd };
