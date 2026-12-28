/* Physical game sounds. No samples: every sound is a small physics simulation.
   Engine method (cylinder gas + valves + travelling pipe waves) after
   "Firing Order" by Meenic, MIT License, Copyright (c) 2026 Meenic
   https://github.com/Meenic/firing-order - re-implemented here for the browser.

   const snd = new GameSounds();            // call snd.start() from a tap
   snd.play('kick', {size:.5, power:.8});   // also: volume, pan, seed
   const e = snd.engine('car');  e.set({gas:1});  e.set({water:1});  e.stop();   */

/* ---------- 1. ENGINE: runs live, one physics step per audio sample ---------- */
function engineCore() {
  const PA = 101325, R = 287, G = 1.35, PI = Math.PI;
  const SPECS = {
    car:  { cyl: 4, fire: [0, 180, 360, 540], hdr: [.42, .47, .40, .50], litres: 1.6, idle: 900, red: 6800, J: .11, dia: .038,
            ex: [[1.2, .05, 6000, .96], [.45, .13, 2600, .92], [.7, .05, 6000, .96]], drive: 'car', gain: .23 },
    boat: { cyl: 2, fire: [0, 360], hdr: [.35, .6], litres: 1.5, idle: 430, red: 2300, J: .5, dia: .044,
            ex: [[.7, .055, 5000, .96], [.3, .11, 2600, .94], [.35, .05, 5000, .97]], drive: 'prop', vary: .12, bright: 5, gain: .5 },
    kart: { cyl: 1, fire: [0], hdr: [.38], litres: .27, idle: 1500, red: 7600, J: .012, dia: .032,
            ex: [[.25, .09, 4200, .93], [.12, .03, 8000, .97]], drive: 'prop', vary: .06, bright: 2.5, gain: .5 },
    v8:   { cyl: 8, fire: [0, 90, 180, 270, 360, 450, 540, 630], bank: [0, 1, 1, 0, 1, 0, 0, 1],
            hdr: [.62, .78, .55, .85, .70, .60, .90, .66], litres: 6.2, idle: 700, red: 6400, J: .34, dia: .046,
            ex: [[1.3, .07, 7500, .97], [.5, .15, 2800, .93], [.75, .066, 7000, .97]], drive: 'car', vary: .05, gain: .068 }
  };
  class Pipe {                                   // pressure waves running both ways
    constructor(len, dia, c, loss, g, sr, steep) {
      this.S = PI * dia * dia / 4; this.Z = .5 * c / this.S; this.Y = 1 / this.Z;
      this.D = Math.max(3, len / c * sr);
      let n = 16; while (n < this.D * 1.3 + 8) n <<= 1;
      this.f = new Float32Array(n); this.b = new Float32Array(n); this.m = n - 1; this.w = 0;
      this.a = 1 - Math.exp(-2 * PI * loss / sr); this.g = g; this.st = steep; this.sh = 0; this.F = 0; this.B = 0;
    }
    rd(q, d) { const i = d | 0, x = d - i, w = this.w, m = this.m; return q[(w - i) & m] * (1 - x) + q[(w - i - 1) & m] * x; }
    arrive() {                                   // loud crests travel faster: that is the rasp
      let k = this.F * 8.9e-6 * this.st; k = k > .14 ? .14 : k < -.14 ? -.14 : k;
      this.sh += .25 * (k - this.sh);
      const f = this.rd(this.f, Math.max(1, this.D * (1 - this.sh))), b = this.rd(this.b, this.D);
      this.F += this.a * (f * this.g - this.F); this.B += this.a * (b * this.g - this.B);
    }
    send(f, b) { this.f[this.w & this.m] = f; this.b[this.w & this.m] = b; this.w++; }
  }
  class Engine {
    constructor(name, sr) {
      const s = this.s = SPECS[name], n = s.cyl; this.sr = sr; this.dt = 1 / sr;
      this.gas = 0; this.water = 0; this.g = 0; this.wat = 0; this.seed = 7;
      this.om = s.idle * PI / 30; this.th = 0; this.idleT = .06; this.pm = PA * .5;
      this.Vd = s.litres / 1000 / n; const cr = 10, Vc = this.Vd / (cr - 1), N = this.N = 1440;
      this.V = new Float64Array(N + 1); this.dV = new Float64Array(N + 1); this.q = new Float64Array(N + 1);
      this.xa = new Float64Array(N + 1); this.ia = new Float64Array(N + 1);
      const bore = Math.cbrt(4 * this.Vd / PI), lift = (a, o, c) => a <= o || a >= c ? 0 : Math.pow(Math.sin(PI * (a - o) / (c - o)), 1.3);
      const vol = a => { const t = a * PI / 180, sn = Math.sin(t) / 3.4; return Vc + this.Vd / 2 * (1 - Math.cos(t) + 3.4 * (1 - Math.sqrt(1 - sn * sn))); };
      const wie = a => a < -14 ? 0 : 1 - Math.exp(-5 * Math.pow(Math.min(1.2, (a + 14) / 56), 2.6));
      for (let i = 0; i <= N; i++) {
        const a = i / 2, c = a > 360 ? a - 720 : a;
        this.V[i] = vol(a); this.dV[i] = (vol(a + .25) - vol(a - .25)) / (.5 * PI / 180);
        this.q[i] = c > -14 && c < 60 ? (wie(c + .25) - wie(c - .25)) * 2 : 0;
        this.xa[i] = lift(a, 122, 380) * bore * bore * .15; this.ia[i] = lift(a, 344, 592) * bore * bore * .2;
      }
      this.P = new Float64Array(n).fill(PA); this.M = new Float64Array(n).fill(PA * this.Vd / R / 400);
      this.res = new Float64Array(n); this.fr = new Float64Array(n); this.va = new Float64Array(n).fill(1);
      const c = 560, st = 1; this.h = s.hdr.map(l => new Pipe(l, s.dia, c, 12000, .985, sr, st));
      this.banks = s.bank ? 2 : 1; this.x = [];
      for (let b = 0; b < this.banks; b++) this.x.push(s.ex.map(p => new Pipe(p[0] * (1 + b * .03), p[1], 510, p[2], p[3], sr, st)));
      this.tip = [0, 0]; this.last = [0, 0]; this.o1 = 0; this.o2 = 0; this.i1 = 0; this.i2 = 0; this.w1 = 0; this.w2 = 0; this.k1 = 0; this.hp = 0; this.nz = 0;
      this.env = .02; this.b1 = 0; this.v = 0; this.gear = 0; this.cut = 0; this.hold = 0; this.Tq = s.litres * 88;
      this.ratios = [1, .62, .43, .32, .255];
    }
    rnd() { let s = this.seed; s ^= s << 13; s ^= s >>> 17; s ^= s << 5; this.seed = s; return (s >>> 0) / 4294967296; }
    flow(Pc, Tc, V, Pp, Tp, Z, A) {              // gas through a valve, solved implicitly so it never blows up
      if (Pp < .1 * PA) Pp = .1 * PA;
      const d = Pc - Pp, out = d >= 0, Pu = out ? Pc : Pp, Pd = out ? Pp : Pc, Tu = out ? Tc : Tp, rho = Pu / (R * Tu);
      const rat = Math.min(6, Pu / Pd) * (out ? Tp / Tc : 1), comp = G * Pc * this.dt / V, Zt = out ? Z * rat + comp : Z + comp * rat;
      const k = 2 * A * A / rho; let U = .5 * (-k * Zt + Math.sqrt(k * k * Zt * Zt + 4 * k * Math.abs(d)));
      U = Math.min(U, .67 * A * Math.sqrt(R * Tu));
      if (!out) { this.U = -U; return -U * Math.max(.1 * PA, Pp - Z * U) / (R * Tp); }
      this.U = U * rat; return U * rho;
    }
    step() {
      const s = this.s, n = s.cyl, dt = this.dt, om = this.om, rpm = om * 30 / PI;
      this.g += (this.gas - this.g) * dt * 9; this.wat += (this.water - this.wat) * dt * 8;
      if (this.cut > 0) this.cut -= dt; if (this.hold > 0) this.hold -= dt;
      this.idleT += (s.idle - rpm) / s.idle * dt * .12; this.idleT = Math.min(.3, Math.max(.004, this.idleT));
      const damp = Math.max(-.05, Math.min(.12, (s.idle - rpm) / s.idle * .25));
      let thr = Math.min(1, Math.max(.002, this.idleT + damp + (this.cut > 0 ? 0 : this.g))); const fuel = rpm < s.red;
      this.th += om * dt * 180 / PI; if (this.th >= 720) this.th -= 720;
      // manifold: the throttle lets air in, the cylinders suck it out
      const At = this.Vd * n * 1.25 * s.red / 6500 * thr, pr = this.pm / PA;
      let mi = At * PA / Math.sqrt(R * 300) * .68 * (pr < .53 ? 1 : pr < 1 ? Math.sqrt(1 - ((pr - .53) / .47) ** 2) : -.3), suck = 0, tq = 0;
      for (let b = 0; b < this.banks; b++) for (const p of this.x[b]) p.arrive();
      const nj = this.nj || (this.nj = [0, 0]), yj = this.yj || (this.yj = [0, 0]); nj[0] = nj[1] = yj[0] = yj[1] = 0;
      for (let i = 0; i < n; i++) {
        let a = this.th - s.fire[i]; if (a < 0) a += 720; const j = (a * 2) | 0, V = this.V[j], dV = this.dV[j];
        let P = this.P[i], M = this.M[i], T = P * V / (M * R); const h = this.h[i], b = s.bank ? s.bank[i] : 0; h.arrive();
        if (j > 1180 && j < 1200) { this.fr[i] = Math.max(0, M - this.res[i]); this.va[i] = 1 + (s.vary || .03) * 2 * (this.rnd() - .5); }
        if (j > 755 && j < 765) this.res[i] = M * .9;
        P -= G * P * dV * om * dt / V;
        const q = this.q[j]; if (q && fuel) P += (G - 1) / V * this.fr[i] * 1.75e6 * this.va[i] * q * om * dt * 180 / PI;
        P -= (T - 420) * M * R / V * dt * 9;
        const xa = this.xa[j]; let U = 0;
        if (xa > 1e-8) { const m = this.flow(P, T, V, PA + 2 * h.B, 800, h.Z, xa) * dt; U = this.U; P -= G * R * (m > 0 ? T : 800) * m / V; M -= m; }
        const pf = h.B + h.Z * U; h.pf = pf; nj[b] += 2 * h.Y * h.F; yj[b] += h.Y;
        const ia = this.ia[j];
        if (ia > 1e-8) { const m = this.flow(P, T, V, this.pm, 310, 9e4, ia) * dt; P -= G * R * (m > 0 ? T : 310) * m / V; M -= m; suck -= m / dt; }
        this.P[i] = P = Math.min(2e7, Math.max(2e4, P)); this.M[i] = Math.max(1e-7, M); tq += (P - PA) * dV;
      }
      this.pm += R * 310 * G / (this.Vd * n * 1.6) * (mi - suck) * dt; this.pm = Math.min(1.1 * PA, Math.max(.12 * PA, this.pm));
      let ex = 0;
      for (let b = 0; b < this.banks; b++) {     // junctions: header collector, muffler, tip
        const x = this.x[b]; let p = (nj[b] + 2 * x[0].Y * x[0].B) / (yj[b] + x[0].Y);
        for (let i = 0; i < n; i++) if (!s.bank || s.bank[i] === b) this.h[i].send(this.h[i].pf, p - this.h[i].F);
        let f = p - x[0].B;
        for (let k = 0; k < x.length; k++) {
          const c = x[k], d = x[k + 1]; let back, nf = 0;
          if (d) { const pj = 2 * (c.Y * c.F + d.Y * d.B) / (c.Y + d.Y); back = pj - c.F; nf = pj - d.B; }
          else { this.tip[b] += .55 * (c.F - this.tip[b]); back = -.93 * this.tip[b];
            const u = (c.F - back) * c.Y, tn = u * (1 + .16 * (this.nz += .12 * (this.rnd() - .5 - this.nz)) * Math.min(1, Math.abs(u) * 30)); ex += (tn - this.last[b]) * this.sr; this.last[b] = tn; }
          c.send(f, back); f = nf;
        }
      }
      // crankshaft and what it pulls
      const Tq = this.Tq, w = rpm / s.red; let load = Tq * (.13 + .1 * w);
      if (s.drive === 'prop') load += Tq * .78 * w * w;
      else {
        const wheel = this.v * this.ratios[this.gear]; const eng = this.g > .03 || this.v > .14 ? 1 : 0;
        const sl = (w - wheel) * 14, cl = this.cut > 0 ? 0 : eng * Tq * Math.max(-.6, Math.min(.95, sl)) * Math.min(1, Math.max(0, (rpm - s.idle * .8) / s.idle));
        load += cl; this.v = Math.max(0, this.v + dt * (cl / Tq * this.ratios[this.gear] * .62 - .012 * this.v * this.v - .006));
        if (this.hold <= 0) {
          if (w > .93 && this.gear < 4 && this.g > .2) { this.gear++; this.cut = .16; this.hold = .7; }
          else if (w < .4 && this.gear > 0) { this.gear--; this.hold = .45; }
        }
      }
      this.om = Math.max(s.idle * .35 * PI / 30, om + (tq - load) / s.J * dt);
      // what the listener hears: tailpipe + intake gulp + block knock
      this.i1 += .12 * (suck - this.i1); const it = (this.i1 - this.i2) * this.sr; this.i2 = this.i1;
      this.k1 += .25 * (tq / Tq - this.k1); const kn = tq / Tq - this.k1;
      let y = ex * 2.2e-3 + it * 2.2e-3 / s.litres + kn * .12; y *= s.gain;
      this.hp += .004 * (y - this.hp); y -= this.hp;
      this.o1 += .42 * (y - this.o1); this.o2 += .42 * (this.o1 - this.o2); y = this.o2;
      this.b1 += .045 * (y - this.b1); y += (s.bright || 0) * (y - this.b1);     // lift what small speakers can play
      if (this.wat > .001) { const a = 1 - .955 * this.wat; this.w1 += a * (y - this.w1); this.w2 += a * (this.w1 - this.w2); y = this.w2 * (1 + 1.6 * this.wat); }
      // ears adapt: lift the quiet idle, hold the roar down
      this.env += (y * y - this.env) * dt * 6; return y * .62 / Math.pow(this.env + 1e-5, .32);
    }
  }
  return { Engine, SPECS };
}

/* ---------- 2. ONE-SHOTS: simulated once, then played as a buffer ---------- */
const PhysicalSounds = (() => {
  const PI = Math.PI, C = 343, lerp = (a, b, t) => a + (b - a) * t, xl = (a, b, t) => a * Math.pow(b / a, t);
  const rng = s => { s = (s * 2654435761 | 0) || 1; for (let i = 0; i < 6; i++) { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; } return () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return (s >>> 0) / 4294967296; }; };
  const buf = (sr, t) => new Float32Array(Math.ceil(sr * t));
  // One vibrating mode of a solid body, struck by the force signal f from sample i0.
  function mode(o, sr, f, hz, t60, g, i0 = 0) {
    if (hz > sr * .45 || hz < 15) return; const r = Math.exp(-6.91 / (t60 * sr)), a = 2 * r * Math.cos(2 * PI * hz / sr), b = r * r;
    g *= 2 * PI * hz / sr; let y1 = 0, y2 = 0; const n = Math.min(o.length - i0, f.length + Math.ceil(t60 * 1.1 * sr));
    for (let i = 0; i < n; i++) { const y = a * y1 - b * y2 + (i < f.length ? f[i] * g : 0); y2 = y1; y1 = y; o[i0 + i] += y; }
  }
  // Hertz contact: two bodies squash together and spring apart. Harder hit = shorter = brighter.
  function hit(sr, m, k, v, damp = .15) {
    const f = [], sub = 4, dt = 1 / sr / sub; let x = 0, u = v, mx = 0;
    for (let i = 0; i < sr * .03; i++) { let F = 0; for (let j = 0; j < sub; j++) { F = x > 0 ? Math.max(0, k * Math.pow(x, 1.5) * (1 + damp * u)) : 0; u -= F / m * dt; x += u * dt; } f.push(F); mx = Math.max(mx, F); if (x <= 0 && i > 1) break; }
    return Float32Array.from(f, q => q / mx);
  }
  // Shock wave from a spark or blast: sharp rise, linear fall, sharp return.
  function nwave(o, sr, t, dur, a) {
    const i0 = Math.floor(t * sr), n = Math.max(2, dur * sr);
    for (let i = 0; i <= n; i++) if (i0 + i >= 0 && i0 + i < o.length) o[i0 + i] += a * (1 - 2 * i / n);
  }
  // A bubble rings at 3.26/radius Hz (Minnaert) and rises in pitch near the surface.
  function bubble(o, sr, t, rad, a, rise = .1) {
    const f = 3.26 / rad, d = .13 / rad + .0072 * Math.pow(rad, -1.5), i0 = Math.floor(t * sr), n = Math.min(o.length - i0, Math.ceil(7 / d * sr)); let p = 0;
    for (let i = 0; i < n; i++) { const s = i / sr; p += 2 * PI * f * (1 + rise * d * s) / sr; o[i0 + i] += a * Math.sin(p) * Math.exp(-d * s) * Math.min(1, i / 12); }
  }
  function lpv(x, sr, fc) { let z = 0, z2 = 0; for (let i = 0; i < x.length; i++) { const a = 1 - Math.exp(-2 * PI * fc(i / sr) / sr); z += a * (x[i] - z); z2 += a * (z - z2); x[i] = z2; } return x; }
  function noise(sr, t, r, env) { const o = buf(sr, t); for (let i = 0; i < o.length; i++) o[i] = (r() * 2 - 1) * env(i / sr); return o; }
  function add(o, x, g = 1, i0 = 0) { const n = Math.min(x.length, o.length - i0); for (let i = 0; i < n; i++) o[i0 + i] += x[i] * g; return o; }
  function level(x) { let m = 1e-9; for (const v of x) m = Math.max(m, Math.abs(v)); for (let i = 0; i < x.length; i++) x[i] /= m; return x; }
  function band(x, sr, f, q) { const w = 2 * PI * f / sr, al = Math.sin(w) / 2 / q, a0 = 1 + al, b = al / a0, a1 = -2 * Math.cos(w) / a0, a2 = (1 - al) / a0; let z1 = 0, z2 = 0; const o = new Float32Array(x.length); for (let i = 0; i < x.length; i++) { const y = b * x[i] + z1; z1 = -a1 * y + z2; z2 = -b * x[i] - a2 * y; o[i] = y; } return o; }
  // Swinging blade: air sheds vortices at 0.2 x speed / thickness.
  function swish(sr, t, r, vmax, thick, peak) {
    const o = buf(sr, t); let l = 0, b = 0;
    for (let i = 0; i < o.length; i++) { const s = i / sr / t, e = Math.exp(-(((s - peak) / .17) ** 2)), v = vmax * (.25 + .75 * e), f = Math.min(sr * .2, .2 * v / thick), w = 2 * Math.sin(PI * f / sr);
      const x = (r() * 2 - 1) * e * e; l += w * b; const h = x - l - .45 * b; b += w * h; o[i] = b; }
    return level(o);
  }
  function planks(o, sr, r, t0, n, span, sz, g) {
    for (let k = 0; k < n; k++) {
      const t = t0 + span * Math.pow(r(), 2.2), L = xl(.18, .9, sz) * (.4 + r() * .9), f = 34 / (L * L) * .6 + 130, F = hit(sr, .05, 4e6 * (1 + 3 * r()), 3), a = g * (.25 + r()) * Math.exp(-2.2 * (t - t0) / span);
      [1, 2.76, 5.4, 8.93, 13.3].forEach((m, i) => mode(o, sr, F, f * m * (1 + .04 * r()), .16 / (1 + i * .55), a / (1 + i * .5), Math.floor(t * sr)));
    }
  }

  const make = {
    // ---- Fort Wizards: a small throat (buzzing folds, four resonances) shouting nonsense
    voice(sr, p, r) { const GRW = { grr: .85, roar: .7, snarl: .75, argh: .4 }, W = { whee: [[0, 300, 560, .1], [.18, 330, 2300, 1], [.75, 300, 2500, .9]], aah: [[0, 760, 1250, .3], [.12, 820, 1200, 1], [.7, 700, 1100, .6]], ow: [[0, 800, 1200, 1], [.13, 640, 980, .9], [.3, 340, 780, .4]], oi: [[0, 480, 820, .8], [.12, 520, 900, 1], [.27, 320, 2200, .7]], ha: [[0, 780, 1300, 0], [.04, 800, 1300, 1], [.12, 760, 1280, .1], [.17, 800, 1300, 1], [.25, 760, 1280, .1], [.3, 800, 1300, .9], [.4, 700, 1200, 0]], cake: [[0, 500, 1900, 0], [.03, 520, 1900, 1], [.2, 360, 2300, .9], [.24, 330, 2100, .02], [.29, 330, 2000, .02], [.3, 400, 1500, .4], [.36, 380, 1400, 0]], bla: [[0, 340, 1000, .5], [.08, 760, 1200, 1], [.16, 400, 1900, .8], [.24, 600, 900, 1], [.32, 340, 2100, .8], [.42, 700, 1300, .7]], uh: [[0, 420, 900, .7], [.08, 520, 1000, 1], [.2, 400, 820, .3]], grr: [[0, 300, 900, .5], [.10, 420, 1000, 1], [.34, 460, 1050, .9], [.5, 320, 900, .3]], roar: [[0, 380, 800, .4], [.14, 700, 1100, 1], [.55, 620, 1000, .95], [.85, 360, 800, .4]], snarl: [[0, 360, 1500, .6], [.07, 560, 1700, 1], [.2, 420, 1300, .7], [.27, 600, 1600, 1], [.42, 340, 1200, .3]], argh: [[0, 620, 1000, .6], [.08, 780, 1150, 1], [.32, 600, 1000, .8], [.5, 400, 900, .3]], yelp: [[0, 520, 1500, .8], [.05, 760, 1700, 1], [.18, 480, 1400, .3]] }, P = { grr: [.62, .55, .5], roar: [.6, .82, .5], snarl: [.8, .72, .6], argh: [1.15, 1.0, .62], yelp: [1.9, 2.3, 1.5], whee: [1, 1.9, 2.2], aah: [1.5, 1.35, .8], ow: [1.7, 1.2, .8], oi: [1, 1.15, 1.6], ha: [1.4, 1.5, 1.2], cake: [1.1, 1.6, 1.3], bla: [1, 1.4, 1.1], uh: [1.1, 1.2, .8] }, k = p.say || 'aah', K = W[k], T = K[K.length - 1][0] + .12, o = buf(sr, T), f0 = xl(250, 88, p.size), tract = xl(1.38, .74, p.size), ph0 = r() * 9; let ph = 0, n = 0; const src = buf(sr, T);
      for (let i = 0; i < o.length; i++) { const t = i / sr, u = t / T, q = P[k], c = u < .5 ? lerp(q[0], q[1], u * 2) : lerp(q[1], q[2], u * 2 - 1), f = f0 * c * (1 + .035 * Math.sin(t * 38 + ph0) + .02 * (r() - .5)); ph += f / sr; if (ph > 1) ph -= 1; const g = ph < .6 ? Math.sin(PI * ph / .6) ** 2 * (1 - ph * .6) : 0; n += .3 * ((r() * 2 - 1) - n); const gr = GRW[k] || 0; let e = 0; for (let j = 0; j < K.length; j++) { if (t >= K[j][0]) { const N = K[j + 1]; e = N ? lerp(K[j][3], N[3], Math.min(1, (t - K[j][0]) / (N[0] - K[j][0]))) : K[j][3] * Math.max(0, 1 - (t - K[j][0]) / .12); } } src[i] = (g - .28 + n * (lerp(.10, .45, p.power * .5) + gr * .5)) * e * (1 - gr * (.5 + .5 * Math.sin(t * 2 * PI * 31 + 2 * Math.sin(t * 90)))); }
      const form = (get, bw, gain) => { let y1 = 0, y2 = 0; for (let i = 0; i < o.length; i++) { const t = i / sr; let f = get(K[0]); for (let j = 0; j < K.length - 1; j++) if (t >= K[j][0]) f = lerp(get(K[j]), get(K[j + 1]), Math.min(1, (t - K[j][0]) / (K[j + 1][0] - K[j][0]))); f = Math.min(sr * .4, f * tract); const R = Math.exp(-PI * bw / sr), b = 2 * R * Math.cos(2 * PI * f / sr), y = src[i] * (1 - R) * 2 + b * y1 - R * R * y2; y2 = y1; y1 = y; o[i] += y * gain; } };
      form(q => q[1], 90, 1); form(q => q[2], 120, .75); form(() => 2900, 190, .34); form(() => 3900, 260, .18); return o; },
    chime(sr, p, r) { const o = buf(sr, 1.7), F = hit(sr, .003, 5e7, 1.2), S = [0, 4, 7, 12, 16, 19, 24], n = Math.round(lerp(2, 6, p.power)); for (let k = 0; k < n; k++) { const f = xl(1250, 520, p.size) * 2 ** (S[k] / 12); [1, 2.76, 5.4].forEach((m, i) => mode(o, sr, F, f * m, .9 / (1 + i), (1 - k * .06) / (1 + i * 1.8), Math.floor((.004 + k * .068) * sr))); } return o; },
    marimba(sr, p, r) { const o = buf(sr, .8), F = hit(sr, .02, 9e5, 1); [1, 3.93, 9.2].forEach((m, i) => mode(o, sr, F, xl(880, 220, p.size) * m, .42 / (1 + i * 2), 1 / (1 + i * 2.2))); return o; },
    bubblepop(sr, p, r) { const o = buf(sr, .4); bubble(o, sr, .004, xl(.0035, .014, p.size), 1, .5); bubble(o, sr, .05, xl(.002, .008, p.size), .55, .7); nwave(o, sr, .001, .0011, .5); return o; },
    bloop(sr, p, r) { const o = buf(sr, .7); for (let k = 0; k < 4; k++) bubble(o, sr, .01 + k * .07, xl(.004, .017, p.size) * (1 - k * .16), .9 - k * .12, .55); return o; },
    jelly(sr, p, r) { const T = .9, o = buf(sr, T); let ph = 0; for (let i = 0; i < o.length; i++) { const t = i / sr, w = Math.exp(-t * 4.2), f = xl(190, 74, p.size) * (1 + .55 * w * Math.sin(2 * PI * 9.5 * t)); ph += f / sr; o[i] = (Math.sin(2 * PI * ph) + .35 * Math.sin(4 * PI * ph)) * w * Math.min(1, t * 160); } for (let k = 0; k < 14; k++) bubble(o, sr, .01 + .4 * r() * r(), xl(.003, .009, r()), .16, .4); return o; },
    thwap(sr, p, r) { const o = buf(sr, .55), F = hit(sr, .6, 2e5, 6); mode(o, sr, F, xl(150, 72, p.size), .16, 1.6); mode(o, sr, F, xl(310, 170, p.size), .09, .8); add(o, lpv(noise(sr, .12, r, t => Math.exp(-t * 60)), sr, () => 2600), .8); return o; },
    sproing(sr, p, r) { const T = 1.1, o = buf(sr, T); let a = 0; for (let i = 0; i < o.length; i++) { const t = i / sr, d = Math.exp(-t * 3.6), f = xl(210, 95, p.size) * (1 + 1.1 * (1 - Math.exp(-t * 7)) + .38 * d * Math.sin(2 * PI * (15 + 14 * t) * t)); a += f / sr; o[i] = d * Math.min(1, t * 300) * (Math.sin(2 * PI * a) + .5 * Math.sin(2 * PI * a * 2.01) + .26 * Math.sin(2 * PI * a * 3.03)); } return o; },
    cluck(sr, p, r) { const o = buf(sr, .75), N = 3 + (r() * 2 | 0); let t = 0; for (let k = 0; k < N; k++) { const last = k === N - 1, L = last ? .24 : .07, f0 = last ? 560 : 430 + r() * 60, i0 = t * sr | 0; let a = 0; for (let i = 0; i < L * sr && i0 + i < o.length; i++) { const u = i / sr / L; a += f0 * (last ? 1 + .75 * Math.sin(PI * u) : 1 + .3 * u) / sr; const w = a % 1; o[i0 + i] += ((w < .4 ? 1 : -.65) * .5 + .5 * Math.sin(2 * PI * a * 2)) * Math.sin(PI * u) ** .6 * (last ? 1 : .7); } t += L + .055; } return add(band(o, sr, 1500, 1.1), o, .22); },
    hiss(sr, p, r) { const T = 1.7, x = noise(sr, T, r, t => Math.min(1, t / .02) * (Math.exp(-t * 2.4) + .5 * Math.exp(-t * 14))), o = buf(sr, T); let l = 0, q = 0, a = 0; for (let i = 0; i < o.length; i++) { const t = i / sr, f = 2600 + 2200 * Math.exp(-t * 5), w = 2 * Math.sin(PI * Math.min(f, sr * .22) / sr); l += w * q; const h = x[i] - l - .7 * q; q += w * h; a += 2 * PI * (1900 + 500 * Math.exp(-t * 4) + 30 * Math.sin(t * 40)) / sr; o[i] = q * .8 + Math.sin(a) * .035 * Math.min(1, t * 6) * Math.exp(-t * 2.6); } return o; },
    woomp(sr, p, r) { const T = 1.9, o = buf(sr, T); let a = 0, b = 0; for (let i = 0; i < o.length; i++) { const t = i / sr, u = t / T, f = 95 + 210 * u * u + 14 * Math.sin(t * 2 * PI * 6.5); a += 2 * PI * f / sr; b += 2 * PI * f * 1.505 / sr; o[i] = (Math.sin(a + .9 * Math.sin(b)) * .8 + Math.sin(a * 2) * .2) * Math.min(1, t * 9) * Math.sin(PI * Math.min(1, u * 1.0)) ** .5; } return o; },
    whirl(sr, p, r) { const T = 2.4, x = noise(sr, T, r, () => 1), o = buf(sr, T); let l = 0, b = 0; for (let i = 0; i < o.length; i++) { const t = i / sr, u = t / T, f = 380 + 900 * (.5 - .5 * Math.cos(2 * PI * t * 3.2)) * Math.sin(PI * u) + 300 * u, w = 2 * Math.sin(PI * f / sr); l += w * b; const h = x[i] - l - .16 * b; b += w * h; o[i] = b * Math.sin(PI * u) ** .8; } return o; },
    place(sr, p, r) { const o = buf(sr, .5), F = hit(sr, .08, 5e6, 3); [1, 2.6, 4.9].forEach((m, i) => mode(o, sr, F, xl(520, 230, p.size) * m, .10 / (1 + i * .5), 1 / (1 + i * .6))); mode(o, sr, hit(sr, .004, 4e7, 1.5), 1568, .28, .22, sr * .05 | 0); return o; },
    pluck(sr, p, r) { const o = buf(sr, .6); mode(o, sr, hit(sr, .002, 3e7, 1), 1046 * xl(1.5, .7, p.size), .22, .5); add(o, noise(sr, .06, r, t => Math.exp(-t * 90)), .28); bubble(o, sr, .02, .006, .6, .6); return o; },
    chop(sr, p, r) { const o = buf(sr, .6), F = hit(sr, .5, 3e7, 5); [1, 2.4, 4.1, 6.3].forEach((m, i) => mode(o, sr, F, 210 * m, .09, 1 / (1 + i * .4))); planks(o, sr, r, .004, 4, .05, .2, .5); return o; },
    fanfare(sr, p, r) { const o = buf(sr, 2.4), F = hit(sr, .02, 9e5, 1), G2 = hit(sr, .003, 5e7, 1.2); [[0, 523], [.13, 659], [.26, 784], [.42, 1046], [.42, 659], [.62, 784], [.76, 1046], [.76, 1318], [.76, 1568]].forEach(([t, f]) => { const i = Math.floor((t + .003) * sr); mode(o, sr, F, f, .55, 1, i); mode(o, sr, F, f * 3.93, .14, .4, i); mode(o, sr, G2, f * 2, .9, .35, i); }); return o; },
    sad(sr, p, r) { const o = buf(sr, 1.5); let a = 0; for (let i = 0; i < o.length; i++) { const t = i / sr, k = Math.min(3, t / .27 | 0), f = [311, 294, 277, 262][k] * (k === 3 ? 1 + .035 * Math.sin(t * 34) : 1), u = k === 3 ? (t - .81) / .65 : (t / .27) % 1; a += f / sr; const w = a % 1; o[i] = (w * 2 - 1) * Math.max(0, 1 - u ** 3) * Math.min(1, u * 14); } return lpv(o, sr, t => 900 + 700 * Math.abs(Math.sin(t * 11.6))); },
    kick(sr, p, r) {                             // foot squashes a leather ball full of air
      const o = buf(sr, .45), a = xl(.085, .15, p.size), F = hit(sr, .35, xl(5e5, 6e6, p.power), xl(6, 28, p.power), .01), c = .11 / a;
      [[92, .13, 1.1], [178, .1, 1.1], [330, .07, 1.2], [560, .05, 1.1], [1034, .045, .8], [1660, .03, .5]].forEach(m => mode(o, sr, F, m[0] * c * (.97 + .06 * r()), m[1], m[2]));
      const s = noise(sr, .012, r, t => Math.exp(-t * 500)); level(o); return add(o, lpv(s, sr, () => xl(2500, 7000, p.power)), lerp(.15, .8, p.power));
    },
    post(sr, p, r) {                             // steel tube ringing in bending modes
      const o = buf(sr, 1.9), L = xl(2.2, 4.6, p.size), f0 = PI * .041 * 5100 / 8 / L / L, F = hit(sr, .3, xl(3e6, 6e7, p.power), xl(5, 20, p.power), .01);
      const x = .3 + .15 * r(); for (let n = 1; n < 13; n++) mode(o, sr, F, f0 * (2 * n + 1) ** 2, 1.7 / (1 + n * .16), Math.abs(Math.cos(n * PI * x)) * (.35 + n * .3));
      [1240, 1255, 3480].forEach((f, i) => mode(o, sr, F, f, .5, .8 - i * .2)); level(o); return add(o, level(make.kick(sr, p, r)), .55);
    },
    whistle(sr, p, r) {                          // air jet over a chamber, chopped by the rattling pea
      const T = lerp(.35, 1.1, p.power), o = buf(sr, T + .08), f0 = xl(3400, 2350, p.size); let ph = 0, ph2 = 0, pea = 0, A = 0, n = 0;
      for (let i = 0; i < o.length; i++) { const t = i / sr, blow = Math.min(1, t / .02) * (t > T ? Math.exp(-(t - T) * 90) : 1); pea += 2 * PI * (38 + 9 * Math.sin(t * 13)) / sr; const q = .5 + .5 * Math.sin(pea + .8 * Math.sin(pea * .37));
        A += (blow * (1 - .62 * q) - A) * 400 / sr; const f = f0 * (1 + .035 * q) * (.94 + .06 * blow); ph += 2 * PI * f / sr; ph2 += 2 * PI * f * 1.073 / sr; n += .5 * (r() * 2 - 1 - n);
        o[i] = A * (Math.sin(ph) + .7 * Math.sin(ph2) + .16 * Math.sin(2 * ph) + .35 * n); } return o;
    },
    crowd(sr, p, r) {                            // many throats: vocal cords pulsing into vowel-shaped mouths
      const T = 3, o = buf(sr, T), N = Math.round(xl(22, 70, p.size)), form = [[[730, 5], [1090, 8], [2440, 10]], [[570, 5], [840, 8], [2410, 10]], [[660, 5], [1720, 9], [2410, 10]]];
      const g = form.map(() => buf(sr, T));
      for (let k = 0; k < N; k++) { const kid = r() < .5, f0 = (kid ? 260 : 135) * (1 + .5 * r()), st = r() * .3, len = lerp(1.1, 2.1, r()), b = g[k % 3], a = .4 + r(), vr = 4 + 3 * r(), vp = r() * 6; let ph = r();
        for (let i = Math.floor(st * sr); i < b.length; i++) { const t = i / sr - st, e = Math.min(1, t / .14) * (t > len ? Math.exp(-(t - len) * 5) : 1), f = f0 * (1 + .45 * p.power * Math.min(1, t / .35)) * (1 + .02 * Math.sin(vp + vr * 6.28 * t)) * (1 - .1 * Math.max(0, t - 1)); ph += f / sr; if (ph >= 1) ph -= 1; b[i] += a * e * (ph < .4 ? Math.sin(PI * ph / .4) ** 2 : ph < .5 ? -1.2 * (ph - .4) / .1 : -.35) ; } }
      g.forEach((b, i) => { for (const [f, q] of form[i]) add(o, band(b, sr, f, q)); }); level(o);
      const air = noise(sr, T, r, t => Math.min(1, t / .3) * Math.exp(-Math.max(0, t - 1.4) * 1.7)); return add(o, level(band(air, sr, 1300, .8)), .3);
    },
    popgun(sr, p, r) {                           // squeezed air in a tube, then the cork lets go
      const L = xl(.09, .3, p.size), D = L / C * sr, o = buf(sr, .4), n = Math.ceil(D) + 4, q = new Float32Array(n).fill(1); let w = 0, z = 0, lo = 0;
      for (let i = 0; i < o.length; i++) { const d = D * 1, a = Math.floor(d), x = q[(w - a + n * 9) % n]; z += .5 * (x - z); q[w] = -.9 * z; w = (w + 1) % n; const y = z * 1.9; o[i] = (y - lo) * 3; lo = y; }
      lpv(o, sr, () => xl(2200, 5000, p.power)); [1, 3, 5].forEach((m, i) => mode(o, sr, hit(sr, .02, 4e6, 8), C / 4 / L * m, .06 / (1 + i), 2.5 / (1 + i))); level(o); add(o, noise(sr, .1, r, t => Math.exp(-t * 90)), .05 + .13 * p.power); return add(o, swish(sr, .3, r, 30, .012, .25), .06);
    },
    coin(sr, p, r) {                             // metal disc bouncing, each bounce sooner than the last
      const o = buf(sr, 1.5), f = xl(4200, 1500, p.size), ms = [1, 1.02, 2.33, 2.36, 4.1, 6.2]; let t = 0, v = 1, gap = lerp(.1, .26, p.power);
      for (let k = 0; k < 9 && t < 1.2; k++) { const F = hit(sr, .006, 8e8, 1.5 * v); ms.forEach((m, i) => mode(o, sr, F, f * m, .5 / (1 + i * .3), v * (.4 + r()) / (1 + i * .3), Math.floor(t * sr))); t += gap; gap *= .66; v *= .7; } return o;
    },
    spring(sr, p, r) {                           // twanged ruler: free end gets shorter, pitch climbs
      const T = 1, o = buf(sr, T), f0 = xl(95, 38, p.size); let p1 = 0, c = 0;
      for (let i = 0; i < o.length; i++) { const t = i / sr, f = f0 * (1 + lerp(2, 5, p.power) * t / T), e = Math.exp(-t * 4.2); p1 += f / sr; const y = Math.sin(2 * PI * p1) * e, b = y > .12 * e ? 1 : 0; c += .3 * (b - c); o[i] = y * .35 + c * e * .5 + Math.sin(2 * PI * p1 * 6.27) * e * .55 + Math.sin(2 * PI * p1 * 17.5) * e * e * .25; } return o;
    },
    lightning(sr, p, r) {                        // jagged channel: each bit's shock arrives when distance says so
      const T = 3.2, o = buf(sr, T), near = xl(90, 14, p.power), seg = 700, ds = xl(.35, 1.3, p.size); let x = near, y = 0, z = 0, dx = 0, dy = 0, t0 = near * .8 / C; const q = [];
      for (let i = 0; i < seg; i++) { dx = dx * .8 + (r() - .5) * 1.3; dy = dy * .8 + (r() - .5) * 1.3; const l = Math.hypot(dx, dy, 1), ux = dx / l, uy = dy / l; x += ux * ds; y += uy * ds; z += ds / l; const d = Math.hypot(x, y, z); q.push([d, Math.abs(ux * x + uy * y + z / l) / d]); }
      t0 = Math.min(...q.map(a => a[0])) / C - .002;
      for (const [d, c] of q) nwave(o, sr, d / C - t0, .0006 + .000035 * d + .003 * r() * r(), (1.05 - c) * near / d * (.5 + r()));
      lpv(o, sr, t => 14000 / (1 + t * 14)); const e = o.slice(); add(o, lpv(e.slice(), sr, () => 700), .5, Math.floor(.19 * sr)); add(o, lpv(e, sr, () => 380), .55, Math.floor(.47 * sr)); level(o); for (let i = 0; i < o.length; i++) o[i] = Math.tanh(o[i] * 5); const h = o.slice(); for (let i = 1; i < h.length; i++) h[i] = o[i] - .94 * o[i - 1]; return add(o, level(h), .8);
    },
    arc(sr, p, r) {                              // electric beam: sparks re-striking ~100 times a second
      const T = lerp(.5, 1.4, p.power), o = buf(sr, T + .1), hz = xl(150, 65, p.size); let t = 0;
      while (t < T) { const e = Math.min(1, t / .015) * (t > T - .1 ? (T - t) / .1 : 1); for (let k = 0; k < 7; k++) nwave(o, sr, t + k * k * .00022 * (1 + r()), .00012 + .0006 * r(), e * (.4 + r()) * (r() < .5 ? 1 : .7)); if (r() < .06) nwave(o, sr, t, .0022, e * 2); t += (1 / hz) * (.86 + .28 * r()) * (r() < .04 ? 2 : .5); }
      const b = o.slice(); add(o, band(b, sr, 2600, 3), 1.2); return add(o, band(b, sr, hz * 4, 4), 1.6);
    },
    explosion(sr, p, r) {                        // blast wave, its echo off the ground, the fireball's rumble, falling debris
      const T = 2.6, o = buf(sr, T), tau = xl(.006, .03, p.size), blast = (i0, a) => { for (let i = 0; i < tau * 9 * sr; i++) { const t = i / sr / tau; if (i0 + i < o.length) o[i0 + i] += a * (1 - t) * Math.exp(-1.1 * t) * Math.min(1, (i + 1) / 3); } };
      blast(0, 1); blast(Math.floor(.011 * sr), .6); blast(Math.floor(.13 * sr), .22);
      const dk = xl(5, 1.9, p.size), rm = noise(sr, T, r, t => (1 - Math.exp(-t * 90)) * Math.exp(-t * dk)); lpv(rm, sr, t => 60 + xl(1400, 5200, p.power) * Math.exp(-t * 6)); add(o, level(rm), 1.05);
      let q = 0; for (let i = 0; i < sr * .7; i++) { const t = i / sr; q += 2 * PI * (xl(75, 38, p.size) * (1 + 1.6 * Math.exp(-t * 14))) / sr; o[i] += .8 * Math.sin(q) * Math.exp(-t * 5) * Math.min(1, i / 60); }
      const d = buf(sr, T); planks(d, sr, r, .16, Math.round(6 + 16 * p.size), 1.5, .3, 1); add(o, level(d), .16); const dr = xl(1.6, 4, p.power); for (let i = 0; i < o.length; i++) o[i] = Math.tanh(o[i] * dr); return o;
    },
    fireball(sr, p, r) {                         // flame pockets popping at random, flying past you (Doppler)
      const T = 1.5, x = buf(sr, T + .3), w0 = xl(.0012, .0042, p.size); for (let k = 0; k < 2600; k++) { const t = r() * T, i0 = Math.floor(t * sr), w = w0 * (.35 + 1.5 * r() * r()), n = Math.ceil(w * 3 * sr), a = (r() < .5 ? -1 : 1) * (.3 + r()); for (let i = -n; i <= n; i++) if (i0 + i >= 0 && i0 + i < x.length) { const u = i / sr / w; x[i0 + i] += a * (1 - u * u) * Math.exp(-u * u / 2); } }
      const o = buf(sr, T), v = xl(18, 55, p.power); for (let i = 0; i < o.length; i++) { const t = i / sr, d = Math.hypot(3, v * (t - .55)), q = Math.max(0, t + .1 - (d - 3) / C) * sr, j = q | 0; o[i] = (x[j] + (x[j + 1] - x[j]) * (q - j)) * Math.pow(3 / d, .9) * Math.min(1, t / .06) * Math.min(1, (T - t) / .3); }
      level(o); const e = o.slice(); for (let i = 1; i < e.length; i++) e[i] = o[i] - .97 * o[i - 1]; add(o, level(lpv(e, sr, () => 3800)), .9); return add(o, swish(sr, T, r, v * 1.6, .02, .37), .3);
    },
    slice(sr, p, r) {                            // blade sheds vortices, then splits the wood
      const o = buf(sr, .95), T = lerp(.34, .2, p.power); add(o, swish(sr, T, r, xl(25, 75, p.power), xl(.003, .012, p.size), .8), .75);
      const i0 = Math.floor(T * .84 * sr), F = hit(sr, .1, 9e7, 8), b = buf(sr, .95); [2050, 3310, 4870, 7150].forEach((f, i) => mode(b, sr, F, f * xl(1.3, .7, p.size), .6 / (1 + i * .4), 1 / (1 + i * .5), i0)); planks(b, sr, r, T * .84, 9, .16, p.size, 3); return add(o, level(b), .95);
    },
    wood(sr, p, r) {                             // ladder breaks: many fibres snapping, each plank rings
      const o = buf(sr, 1.3), F = hit(sr, 2, 3e6, 4); [70, 118, 190].forEach((f, i) => mode(o, sr, F, f * xl(1.5, .75, p.size), .16, 1.4)); level(o); const b = buf(sr, 1.3); planks(b, sr, r, .004, Math.round(xl(12, 48, p.power)), .7, p.size, 1); return add(o, level(b), 1.1);
    },
    ice(sr, p, r) {                              // crystal splits; small pieces ring high, land and bounce
      const o = buf(sr, 1.7), c = noise(sr, .03, r, t => Math.exp(-t * 220)); add(o, c, .9); const N = Math.round(xl(14, 46, p.power)), b = buf(sr, 1.7);
      for (let k = 0; k < N; k++) { let t = k < N * .4 ? r() * .03 : .05 + r() * .7, v = .3 + r(), gap = .05 + .1 * r(); const f = xl(3400, 1100, p.size) * xl(.6, 2.6, r()), F = hit(sr, .004, 6e8, 2); for (let j = 0; j < 3; j++) { [1, 2.76, 5.4].forEach((m, i) => mode(b, sr, F, f * m, .28 / (1 + i * .5), v * Math.exp(-t * 2) / (1 + i * .8), Math.floor(t * sr))); t += gap; gap *= .6; v *= .45; } } return add(o, level(b), .9);
    },
    splash(sr, p, r) {                           // slap, the air hole snapping shut, then hundreds of bubbles
      const T = 1.7, o = buf(sr, T), s = noise(sr, .25, r, t => Math.exp(-t * xl(60, 18, p.size))); add(o, level(lpv(s, sr, t => 700 + 6000 * Math.exp(-t * 30))), lerp(.3, .8, p.power));
      const R = xl(.006, .028, p.size), b = buf(sr, T); bubble(b, sr, .07 + R * 3, R, 1.3, .25); bubble(b, sr, .11 + R * 4, R * .7, .8, .3); const N = Math.round(xl(90, 420, p.power)); for (let k = 0; k < N; k++) { const q = r(); bubble(b, sr, .03 + 1.3 * Math.pow(r(), 1.8), xl(.0007, .006, q * q), .1 + .28 * r() * q, .15 * r()); } return add(o, level(b), .9);
    },
    bubbles(sr, p, r) {                          // breathing out underwater
      const T = 1.5, o = buf(sr, T), N = Math.round(xl(16, 60, p.power)); for (let k = 0; k < N; k++) { const q = r(); bubble(o, sr, 1.2 * Math.pow(r(), 1.3), xl(.0022, .011, q) * xl(.7, 1.7, p.size), .3 + q, .3 * r()); } return o;
    },
    clang(sr, p, r) {                            // scrap plate: bending modes that never line up into a note
      const o = buf(sr, 2), f0 = xl(240, 62, p.size), F = hit(sr, .4, xl(3e7, 9e8, p.power), 5); for (let m = 1; m < 7; m++) for (let n = 1; n < 6; n++) { const f = f0 * (m * m + n * n * 1.9) / 2.9 * (.98 + .04 * r()); mode(o, sr, F, f, 1.5 / (1 + f / 1500), (.25 + r()) / Math.sqrt(m * n)); } return o;
    },
    reel(sr, p, r) {                             // line runs out: a pawl clicks over the gear, slowing down
      const T = lerp(.7, 1.7, p.power), o = buf(sr, T + .1); let t = 0; const F = hit(sr, .002, 9e7, 1.5); while (t < T) { const u = t / T, hz = lerp(105, 14, u * u) * xl(1.3, .75, p.size) * Math.min(1, .35 + t * 6); [2350, 3900, 6100].forEach((f, i) => mode(o, sr, F, f * xl(1.25, .75, p.size), .018, (.7 + .5 * r()) / (1 + i * .4), Math.floor(t * sr))); t += 1 / hz; } return o;
    }
  };
  function render(name, sr = 44100, opt = {}) {
    const p = { size: .5, power: .6, ...opt }, x = make[name](sr, p, rng(opt.seed || 1)); let z = 0, l = 0; const a = Math.exp(-2 * PI * 28 / sr);
    for (let i = 0; i < x.length; i++) { const y = a * (z + x[i] - l); l = x[i]; z = y; x[i] = y; }
    level(x);
    if (/kick|explosion|fireball|post|wood|lightning/.test(name)) { let q = 0; const c = 1 - Math.exp(-2 * PI * 420 / sr); for (let i = 0; i < x.length; i++) { const t = Math.tanh(x[i] * 2.6); q += c * (t - q); x[i] = t * .55 + (t - q) * 1.5; } level(x); }   // small-speaker lift
    const n = Math.min(x.length, sr * .03 | 0); for (let i = 0; i < n; i++) x[x.length - 1 - i] *= i / n; for (let i = 0; i < x.length; i++) x[i] *= .9; return x;
  }
  return { render, names: Object.keys(make) };
})();

/* ---------- 3. PLAYER ---------- */
class GameSounds {
  constructor() { this.ctx = null; this.cache = {}; this.n = 1; }
  start() {
    if (!this.ctx) { const c = this.ctx = new (self.AudioContext || self.webkitAudioContext)({ latencyHint: 'interactive' }); const k = this.out = c.createDynamicsCompressor(); k.threshold.value = -10; k.ratio.value = 6; k.attack.value = .002; k.release.value = .12; k.connect(c.destination); }
    if (this.ctx.state !== 'running') this.ctx.resume(); return this;
  }
  // Keeps up to 4 versions of each sound, so repeats differ and the CPU stays idle.
  play(name, { volume = 1, pan = 0, seed, ...p } = {}) {
    this.start(); const s = seed || 1 + (this.n++ % 4), key = [name, s, p.size, p.power].join(); let b = this.cache[key];
    if (!b) { const x = PhysicalSounds.render(name, this.ctx.sampleRate, { ...p, seed: s }); b = this.cache[key] = this.ctx.createBuffer(1, x.length, this.ctx.sampleRate); b.getChannelData(0).set(x); const ks = Object.keys(this.cache); if (ks.length > 120) delete this.cache[ks[0]]; }
    const c = this.ctx, src = c.createBufferSource(), g = c.createGain(); src.buffer = b; src.playbackRate.value = seed ? 1 : .97 + Math.random() * .06; g.gain.value = volume; src.connect(g); let o = g;
    if (pan && c.createStereoPanner) { o = c.createStereoPanner(); o.pan.value = pan; g.connect(o); } o.connect(this.out); src.start(); return src;
  }
  engine(name, onState) {
    this.start(); const c = this.ctx, g = c.createGain(); g.gain.value = 0; g.connect(this.out); g.gain.linearRampToValueAtTime(.8, c.currentTime + .15);
    let node, dead = false, st = { gas: 0, water: 0 }; const tell = m => { Object.assign(st, m); if (node && node.port) node.port.postMessage(m); else if (node) Object.assign(node.e, m); };
    const local = () => { if (dead) return; const e = new (engineCore().Engine)(name, c.sampleRate); node = c.createScriptProcessor(1024, 0, 1); node.e = Object.assign(e, st); node.onaudioprocess = ev => { const o = ev.outputBuffer.getChannelData(0); for (let i = 0; i < o.length; i++) o[i] = Math.tanh(e.step()); if (onState) onState(GameSounds.state(e)); }; node.connect(g); };
    if (c.audioWorklet) {
      const src = `const {Engine}=(${engineCore})();const state=${GameSounds.state.toString().replace(/^(static )?state/, 'function')};registerProcessor('phys-engine',class extends AudioWorkletProcessor{constructor(o){super();this.e=new Engine(o.processorOptions.name,sampleRate);this.k=0;this.on=true;this.port.onmessage=m=>{if(m.data.stop)this.on=false;else Object.assign(this.e,m.data)}}process(_,o){const b=o[0][0];for(let i=0;i<b.length;i++)b[i]=Math.tanh(this.e.step());if(++this.k%8===0)this.port.postMessage(state(this.e));return this.on}})`;
      this.mod = this.mod || c.audioWorklet.addModule(URL.createObjectURL(new Blob([src], { type: 'text/javascript' })));
      this.mod.then(() => { if (dead) return; node = new AudioWorkletNode(c, 'phys-engine', { numberOfInputs: 0, outputChannelCount: [1], processorOptions: { name } }); node.port.postMessage(st); if (onState) node.port.onmessage = m => onState(m.data); node.connect(g); }).catch(local);
    } else local();
    return { set: tell, stop() { dead = true; g.gain.cancelScheduledValues(c.currentTime); g.gain.setTargetAtTime(0, c.currentTime, .05); setTimeout(() => { if (node) { if (node.port) node.port.postMessage({ stop: 1 }); node.onaudioprocess = null; node.disconnect(); } g.disconnect(); }, 350); } };
  }
  static state(e) { return { rpm: e.om * 30 / Math.PI, th: e.th, gear: e.gear, P: Array.from(e.P), h: e.h.map(p => p.F + p.B), x: e.x.map(b => b.map(p => p.F + p.B)) }; }
}
export { PhysicalSounds, GameSounds };
