const min2 = Math.min;
import { Tiles, planes } from './tiles.js';
import * as G from 'three';
import { mergeGeometries as Ri, mergeVertices as ga } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
const HANDS = {}, MALLET = () => null;
export const POND = { x: -23, z: 6, r: 9.4 };
export function dip(x, z) { const dx = x - POND.x, dz = z - POND.z, a = Math.atan2(dz, dx), d = Math.hypot(dx, dz) / (POND.r * (1 + .13 * Math.sin(a * 3 + 1) + .08 * Math.sin(a * 5))); return d >= 1 ? 0 : 1.7 * Math.min(1, (1 - d) * 2.4) ** 1.3; }
const mn = G.AddEquation, cl = G.AmbientLight, ms = G.AnimationClip, ou = G.Box2, at = G.Box3, dl = G.BufferGeometryLoader, Ho = G.CatmullRomCurve3, lA = G.Color, aB = G.CullFaceNone, bt = G.DataTexture, R0 = G.DataUtils, al = G.DirectionalLight, li = G.DoubleSide, Mt = G.Euler, ph = G.FogExp2, sl = G.HemisphereLight, lu = G.HemisphereLightHelper, vE = G.IncrementStencilOp, hf = G.Int32BufferAttribute, of = G.Int8BufferAttribute, gl = G.LightProbe, ru = G.Line3, el = G.LineDashedMaterial, Ne = G.LinearFilter, $t = G.LinearMipmapLinearFilter, wr = G.LinearMipmapNearestFilter, sa = G.LoadingManager, st = G.Material, fl = G.MaterialLoader, GA = G.Matrix4, mi = G.MeshBasicMaterial, ta = G.MeshStandardMaterial, uB = G.MinEquation, ca = G.MultiplyOperation, rl = G.PointLight, fu = G.PolarGridHelper, it = G.Quaternion, hh = G.RED_GREEN_RGTC2_Format, uE = G.REVISION, th = G.RGBA_ASTC_10x6_Format, sh = G.RGBA_ASTC_12x10_Format, pr = G.RGBA_S3TC_DXT1_Format, hl = G.RectAreaLight, hs = G.RepeatWrapping, hi = G.ShaderLib, cu = G.SkeletonHelper, nn = G.StringKeyframeTrack, So = G.TubeGeometry, br = G.Uint16BufferAttribute, af = G.Uint8ClampedBufferAttribute, sp = G.UniformsUtils, $ = G.Vector2, H = G.Vector3, se = G.Vector4, is = G.ZeroCurvatureEnding;
var Pl = 3,
  NA = {
    uTint: { value: new se(0, 0, 0, 0) },
    uSty: { value: 0 },
    uSun: { value: new H(-0.5, 0.6, 0.6).normalize() },
    uLW: { value: 1 },
    uPR: { value: 1 },
    uTime: { value: 0 },
    uBeat: { value: 0 },
    uNoise: { value: null },
    uKey: { value: new H(0, 0.5, -1).normalize() },
    uKeyC: { value: new lA(0.5, 0.8, 0.9) },
    uAmb: { value: new lA(0.05, 0.07, 0.09) },
    uShade: { value: new lA(0.2, 0.27, 0.5) },
    uLight: { value: new lA(0.8, 1, 1) },
    uInk: { value: new lA(0.01, 0.012, 0.03) },
    uFogC: { value: new lA(0.05, 0.12, 0.14) },
    uFogD: { value: 0.022 },
    uDark: { value: 0 },
    uScroll: { value: 0 },
    uLP: { value: [0, 1, 2, 3].map(() => new se(0, 0, 0, 1)) },
    uLC: { value: [0, 1, 2, 3].map(() => new H()) },
  },
  ZA = (n = 1, A) => (A === void 0 ? Math.random() * n : n + Math.random() * (A - n)),
  Je = (n, A = 0, e = 1) => (n < A ? A : n > e ? e : n),
  pt = (n, A, e) => n + (A - n) * e,
  Cp = {
    out: (n) => 1 - (1 - Je(n)) ** 3,
    out5: (n) => 1 - (1 - Je(n)) ** 5,
    in: (n) => Je(n) ** 3,
    io: (n) => ((n = Je(n)), n * n * (3 - 2 * n)),
    back: (n) => ((n = Je(n) - 1), 1 + 2.7 * n * n * n + 1.7 * n * n),
  };
function Dp() {
  let A = new Uint8Array(262144),
    e = 91,
    t = () => (e = (e * 16807) % 2147483647) / 2147483647,
    i = (c) => {
      let h = new Float32Array(c * c).map(t);
      return (l, f) => {
        let g = (l / 256) * c,
          u = (f / 256) * c,
          B = g | 0,
          w = u | 0,
          d = g - B,
          E = u - w;
        ((d = d * d * (3 - 2 * d)), (E = E * E * (3 - 2 * E)));
        let p = (B + 1) % c,
          x = (w + 1) % c;
        return pt(pt(h[w * c + B], h[w * c + p], d), pt(h[x * c + B], h[x * c + p], d), E);
      };
    },
    s = [4, 8, 16].map(i),
    o = [8, 16].map(i),
    r = [4, 8].map(i);
  for (let c = 0; c < 256; c++)
    for (let h = 0; h < 256; h++) {
      let l = (c * 256 + h) * 4,
        f = 0,
        g = 0,
        u = 0,
        B = 0.5;
      for (let w of s) ((f += w(h, c) * B), (B *= 0.5));
      B = 0.57;
      for (let w of o) ((g += w(h, c) * B), (B *= 0.5));
      B = 0.53;
      for (let w of r) ((u += (1 - Math.abs(w(h, c) * 2 - 1)) * B), (B *= 0.5));
      ((A[l] = Je((f - 0.18) * 1.95) * 255), (A[l + 1] = Je((g - 0.16) * 1.9) * 255), (A[l + 2] = Je(u * 1.05) ** 2 * 255), (A[l + 3] = t() * 255));
    }
  let a = new bt(A, 256, 256);
  return ((a.wrapS = a.wrapT = hs), (a.magFilter = Ne), (a.minFilter = $t), (a.generateMipmaps = !0), (a.needsUpdate = !0), (NA.uNoise.value = a), a);
}
var fQ = `vec3 fin(vec3 c){ c = 1. - exp(-c * 1.35); return pow(c, vec3(.60)); }
`,
  mp = `
attribute vec3 color; attribute float aW;
#ifdef USE_INSTANCING
attribute vec4 iA;
#endif
uniform float uTime, uSty, uSway, uFogD, uScroll; uniform vec4 uLP[4]; uniform vec3 uLC[4]; varying vec3 vW, vN, vC, vO, vL; varying vec4 vI; varying float vF;
void main(){
  vec3 p = position; vC = color; vO = position; vI = vec4(0.);
  #ifdef USE_INSTANCING
  vI = iA;
  #endif
  float s = vI.x * 17.; p.x += (sin(uTime * 5.1 + p.y * 2.3 + s) * .5 + sin(uTime * 9. + p.y * 3.3 + s) * .25) * aW * uSway; p.z += (sin(uTime * 6.3 + p.y * 2.9 + s) * .4 + .7) * aW * uSway;
  vec4 w = vec4(p, 1.); vec3 n = normal;
  #ifdef USE_INSTANCING
  w = instanceMatrix * w; n = mat3(instanceMatrix) * n;
  #endif
  w = modelMatrix * w; vW = w.xyz; vN = normalize(mat3(modelMatrix) * n);
  vL = vec3(0.); for(int i = 0; i < 4; i++){ vec3 L = uLP[i].xyz - vW; float d = length(L) + .01; float a = max(0., 1. - d / (uLP[i].w * 3.4)); vL += uLC[i] * a * a * (max(dot(vN, L / d), 0.) * .9 + .06) * .62; }
  vec4 m = viewMatrix * w; vF = 1. - exp(-pow(max(-m.z - 5., 0.) * uFogD, 1.7)); gl_Position = projectionMatrix * m; if(uSty > 3.5 && uSty < 4.5){ vec2 g = vec2(110., 238.); gl_Position.xy = floor(gl_Position.xy / gl_Position.w * g + .5) / g * gl_Position.w; } }`,
  Ou = `
uniform float uTime, uBeat, uDark, uSty, uRim, uGlow, uDis, uFill, uScroll; uniform vec3 uKey, uKeyC, uFogC, uCol, uEdge, uShade, uLight, uInk; uniform sampler2D uNoise;
varying vec3 vW, vN, vC, vO, vL; varying vec4 vI; varying float vF;
${fQ}
float gone(){ // cut away by a slash, or burning off; > 0 is how close to the burning edge we are
  #ifdef CUT
  if(vI.w > .5){ float a = fract(vI.w * .1) * 10. - 0.; float h = floor(vI.w * .1); float cp = dot(vO.xy - vec2(0., 1.95), vec2(-sin(a), cos(a))); if(h < 1.5 ? cp < 0. : cp > 0.) discard; }
  #endif
  float d = max(uDis, vI.y); if(d <= 0.) return 0.; float c = texture2D(uNoise, vO.xy * .16 + vO.z * .11 + vI.x).r; if(c < d * 1.1) discard; return 1. - smoothstep(d * 1.1, d * 1.1 + .09, c); }
`,
  IM =
    Ou +
    `
void main(){
  float burn = gone(); vec3 N = normalize(vN); if(!gl_FrontFacing) N = -N; vec3 V = normalize(cameraPosition - vW), an = abs(N); vec3 P = vec3(vW.xy, vW.z - uScroll); vec3 alb = uCol * vC; float cut = 1.;
  #ifdef STONE
  { vec2 uv = an.y > .62 ? P.xz : an.x > an.z ? P.zy : P.xy; vec2 b = uv * vec2(.26, .42); float row = floor(b.y); b.x += .5 * mod(row, 2.); vec2 f = fract(b), id = vec2(floor(b.x), row); float h = fract(sin(dot(id, vec2(12.98, 78.2))) * 43758.5); vec2 e = min(f, 1. - f) / vec2(.26, .42); float g = step(.55, h) * (1. - smoothstep(.05, .09, min(e.x, e.y))); cut = 1. - g * .55; alb *= h > .86 ? 1.16 : 1.; } // only some of the blocks are drawn, as an inker would
  #endif
  #ifdef FLOOR
  { vec2 b = P.xz * vec2(.25, .1667); b.x += .5 * mod(floor(b.y), 2.); vec2 f = fract(b), id = floor(b); float h = fract(sin(dot(id, vec2(12.98, 78.2))) * 43758.5); vec2 e = min(f, 1. - f) / vec2(.25, .1667); float w = .045 + .004 * length(cameraPosition - vW); cut = mix(.42, 1., smoothstep(w, w + .05, min(e.x, e.y))); alb *= h > .7 ? 1.14 : h < .2 ? .88 : 1.; }
  #endif
  float ndv = max(dot(N, V), 0.), k = dot(N, uKey), f = dot(N, vec3(-.48, .62, .62));
  float lit = smoothstep(.16, .21, f), hi = smoothstep(.80, .84, f); vec3 tone = mix(uShade * (.85 + uFill * .25), uLight * (.62 + uFill * .30), lit); tone = mix(tone, uLight * (.88 + uFill * .35), hi * .8); vec3 c = alb * tone * cut;
  float s = max(vL.r, max(vL.g, vL.b)); vec3 L = vL / max(s, 1e-3) * (smoothstep(.06, .11, s) * .28 + smoothstep(.26, .32, s) * .40 + smoothstep(.75, .85, s) * .55); c += L * (alb * 1.5 + .05);
  float rm = smoothstep(.56, .62, 1. - ndv) * smoothstep(-.25, .05, k + N.y * .35); c = mix(c, uKeyC * (.55 + .5 * vC.r * .2) + L * .5, clamp(rm * uRim, 0., .92));
  #ifdef FLOOR
  { vec3 Rv = reflect(-V, N); float sr = max(dot(Rv, normalize(vec3(0., .20, -1.))), 0.); c += uKeyC * (smoothstep(.955, .975, sr) * .16 + smoothstep(.985, .992, sr) * .22) * cut * (.8 + uBeat * .5); c += L * .25 * cut; }
  #endif
  if(vC.r > 20.) c = uEdge * (1.6 + uBeat); c += uEdge * uGlow * 1.2 + uEdge * min(vI.z, 1.) * (.12 + smoothstep(.45, .5, 1. - ndv) * 1.4); if(vI.z > 1.5) c = lit > .5 ? vec3(1.25) : vec3(.004); // struck: one frame of pure ink
  if(uSty > 1.5 && uSty < 2.5 || uSty > 3.5 && uSty != 5.){ // light that falls off softly, for the painted, the old console and the real looks
    float rl = step(5.5, uSty); vec2 fu = an.y > .7 ? P.xz : P.xy + P.z * vec2(.6, .3); vec4 nz = texture2D(uNoise, fu * .23), n2 = texture2D(uNoise, fu.yx * .61); vec3 Nn = normalize(N + (vec3(nz.r, n2.g, n2.r) - .5) * .35 * rl);
    float back = max(dot(Nn, normalize(vec3(0., 13., -52.) - vW)), 0.), sky = Nn.y * .5 + .5; vec3 cd = vec3(sign(vW.x) * 5.1, .9, vW.z + 1.2 * sin(vW.z)) - vW; float dl = length(cd); vec3 warm = vec3(1.5, .66, .22) * (max(dot(Nn, cd / dl), 0.) + .10) * (9. + 5. * rl) / (1.2 + dl * dl);
    vec3 am = mix(uShade * .55, uLight * .22, sky) * (1. - rl * .55); vec3 L3 = am + uKeyC * back * mix(.62, .85, rl) + warm + uLight * max(dot(Nn, vec3(-.3, .5, .81)), 0.) * (.13 + .25 * uFill + .12 * (1. - rl)); vec3 al2 = alb * (1. - rl * .38 * (1. - nz.r)); c = al2 * L3 * cut * 1.25 + vL * (al2 * 1.3 + .05); vec3 H = normalize(V + normalize(vec3(0., 13., -52.) - vW)); c += uKeyC * pow(max(dot(Nn, H), 0.), 26.) * .30 * rl + uKeyC * pow(1. - ndv, 3.) * (.10 + .30 * uRim) * (.5 + back);
    #ifdef FLOOR
    c += uKeyC * pow(max(dot(reflect(-V, Nn), normalize(vec3(0., .2, -1.))), 0.), 18.) * .45 * cut;
    #endif
    if(vC.r > 20.) c = uEdge * 2.4; c += uEdge * (uGlow * .9 + min(vI.z, 1.) * .35); }
  if(uSty > 4.5 && uSty < 5.5){ c = uKeyC * .02 + clamp(rm * uRim, 0., 1.) * uKeyC * .30 * step(vW.z, 4.); c += L * alb * .9; if(vC.r > 20.) c = uEdge * 2.6; c += uEdge * min(vI.z, 1.) * .3; }
  c = mix(c, uEdge * 2.6, burn);
  #ifdef NOFOG
  float g = 0.;
  #else
  float g = clamp(vF + (1. - smoothstep(-.5, 4.5, vW.y)) * vF * .45, 0., 1.);
  #endif
  c = mix(c * mix(vec3(1.), uShade * 1.1 + .1, uDark * .8) * (1. - uDark * .42) + L * L * .5 * uDark, uFogC * (1. - uDark * .62), uSty == 5. ? pow(g, .62) : g); gl_FragColor = vec4(fin(c), 1.); }`,
  QM =
    `uniform vec3 uSun; uniform float uPR;
#define DR ` +
    Pl +
    `
` +
    Ou +
    `
float ln(vec2 p, float a, float w){ return abs(fract(dot(p, vec2(cos(a), sin(a))) / w) - .5) * 2.; }
void main(){
  float burn = gone(); vec3 N = normalize(vN); if(!gl_FrontFacing) N = -N; vec3 V = normalize(cameraPosition - vW), an = abs(N); vec3 P = vW, alb = uCol * vC; float cut = 1., ink = 0.; vec2 px = gl_FragCoord.xy / uPR; float ndv = max(dot(N, V), 0.); bool glow = vC.r >= 20.;
  vec2 fu = an.y > .7 ? P.xz : P.xy + P.z * vec2(.6, .3); vec4 nz = texture2D(uNoise, fu * .21); float dist = length(cameraPosition - vW);
  #ifdef FLOOR
  { float w = .02 + .0035 * dist;
  #if DR == 1
    vec2 b = P.xz * vec2(.30, .2); b.x += .5 * mod(floor(b.y), 2.) + (nz.g - .5) * .06; vec2 f = fract(b), id = floor(b), e = min(f, 1. - f) / vec2(.30, .2); float h = fract(sin(dot(id, vec2(12.98, 78.2))) * 43758.5); ink = (1. - smoothstep(w, w + .03, min(e.x, e.y))); ink = max(ink, step(.70, h + nz.r * .35) ); alb *= h < .25 ? 1.2 : 1.;
  #elif DR == 2
    vec2 b = P.xz * vec2(1.05, .85); b.x += .5 * mod(floor(b.y), 2.) + (nz.g - .5) * .5; vec2 f = fract(b) - .5, id = floor(b); float h = fract(sin(dot(id, vec2(12.98, 78.2))) * 43758.5); float d = length(f * vec2(1., 1.1)); ink = smoothstep(.43 - w * .5, .47, d) * .75 * (1. - smoothstep(14., 34., dist)); alb *= .78 + .40 * h; alb = mix(alb, uKeyC * .62, smoothstep(2.6, .4, abs(P.x + sin(P.z * .2) * 1.2)) * .25);
  #elif DR == 3
    float r = P.z * .75 + sin(P.x * .35 + P.z * .12) * 1.6 + nz.r * 2.2; float l = abs(fract(r) - .5) * 2.; float g = texture2D(uNoise, P.xz * .045 + 3.).r; ink = (1. - smoothstep(w * 1.3, w * 1.3 + .05, l)) * step(.50, g) * .55 * (1. - smoothstep(20., 46., dist)); alb = mix(alb, alb * vec3(1.12, 1.05, .92), step(.56, g));
  #elif DR == 4
    alb *= nz.r > .52 ? 1.10 : nz.r < .36 ? .80 : .97; ink = (1. - smoothstep(.0, .10, abs(nz.g - .5) - w * .2)) * .8 * step(.5, nz.b + nz.r * .3) * (1. - smoothstep(20., 44., dist)); ink = max(ink, step(.63, nz.b) * step(ln(px, .5, 7.), .34) * .8);
  #else
    float b = P.x * .62, id = floor(b), f = fract(b), h = fract(sin(id * 12.98) * 43758.5); ink = 1. - smoothstep(w * .6, w * .6 + .02, min(f, 1. - f) / .62); float jz = fract(P.z * .11 + h * 7.); ink = max(ink, 1. - smoothstep(w * .7, w * .7 + .02, min(jz, 1. - jz) / .11)); alb *= .80 + .38 * h; float gr = abs(fract(P.x * 3.2 + nz.r * 1.4 + sin(P.z * .35 + h * 9.) * .35) - .5); ink = max(ink, (1. - smoothstep(.05, .09, gr)) * .35 * step(.45, h + nz.g * .4));
  #endif
  }
  #endif
  float f = dot(N, uSun), k = dot(N, uKey); vec3 c; vec3 I = uInk;
  float s = max(vL.r, max(vL.g, vL.b)); vec3 L = vL / max(s, 1e-3) * (smoothstep(.06, .11, s) * .28 + smoothstep(.26, .32, s) * .40 + smoothstep(.75, .85, s) * .55);
  float rm = smoothstep(.60, .66, 1. - ndv) * smoothstep(-.25, .05, k + N.y * .35);
  #if DR == 1
    float t = f + (nz.r - .5) * .34, lit = smoothstep(.20, .235, t); c = mix(I, alb * uLight * mix(.72, 1., smoothstep(.62, .66, t)), lit); c = mix(c, uKeyC * .85, rm * (1. - lit) * step(.9, uRim)); c += L * alb * 2.2;
  #elif DR == 2
    float lit = smoothstep(-.05, .30, f + (nz.g - .5) * .25); c = alb * mix(uShade, uLight, lit) * (.86 + .28 * nz.r); float h2 = step(ln(px + (nz.rg - .5) * 9., 2.1, 6.5), .24) * step(f, .02) * step(.42, nz.b + .1); c = mix(c, I, h2 * .55 * (1. - smoothstep(9., 24., dist))); c = mix(c, uKeyC * .8, rm * .55); c += L * (alb * 1.5 + .05);
  #elif DR == 3
    float lit = smoothstep(.10, .125, f); c = alb * mix(uShade, uLight, lit); float tk = step(ln(px, .9, 5.), .28) * step(abs(f - .17), .07); c = mix(c, alb * uShade, tk * (1. - smoothstep(8., 30., dist))); c += L * (alb * 1.4 + .04);
  #elif DR == 4
    float v = f * .5 + .5 + (nz.r - .5) * .16; c = alb * mix(uShade, uLight, smoothstep(.46, .52, v)); float a = clamp((.72 - v) * 2.4, 0., .82); float hw = step(ln(px, .72, 5.2), a); hw = max(hw, step(ln(px, 2.35, 5.2), clamp((.46 - v) * 2.6, 0., .8))); hw = max(hw, step(v, .13));
    #ifdef FLOOR
    hw = 0.;
    #endif
    float fa = 1. - smoothstep(18., 48., dist); c = mix(c, I, hw * mix(.35, .95, fa)); c += L * (alb * 1.5 + .06);
  #else
    float lit = smoothstep(.02, .10, f), hi = smoothstep(.70, .76, f); c = alb * mix(uShade, uLight * .84, lit); c = mix(c, alb * uLight * 1.15, hi); vec3 Hf = normalize(V + uSun); float sp = smoothstep(.955, .965, dot(N, Hf));
    #ifndef FLOOR
    c = mix(c, vec3(1.0, .93, .8), sp * .6);
    #endif
    c = mix(c, uKeyC * .8, rm * .45); c += L * (alb * 1.6 + .05); float spot = smoothstep(1.25, .35, length((vW.xz - vec2(0., -5.)) / vec2(8.5, 14.))); c *= mix(.42, 1.12, spot);
  #endif
  c = mix(c, I, clamp(ink, 0., 1.)); if(glow) c = (vC - 20.) * uCol * 1.05;
  c += uEdge * uGlow * 1.2 + uEdge * min(vI.z, 1.) * (.12 + smoothstep(.45, .5, 1. - ndv) * 1.4); if(vI.z > 1.5) c = f > .1 ? vec3(1.25) : vec3(.004);
  c = mix(c, uEdge * 2.6, burn);
  #ifdef NOFOG
  float g = 0.;
  #else
  float g = clamp(vF + (1. - smoothstep(-.5, 4.5, vW.y)) * vF * .45, 0., 1.);
  #if DR != 2 && !defined(FLOOR)
  g = mix(g, floor(g * 5. + .5) / 5., .8);
  #endif
  if(glow) g *= .45;
  #endif
  c = mix(c * (1. - uDark * .45) + L * L * .4 * uDark, uFogC * (1. - uDark * .55), g); gl_FragColor = vec4(fin(c), 1.); }`,
  MM = mp
    .replace("w = modelMatrix * w; vW = w.xyz;", "w = modelMatrix * w; w.y = max(w.y, 0.); w.xz += w.y * uCast; w.y = .02; vW = w.xyz;")
    .replace("uniform float uTime,", "uniform vec2 uCast; uniform float uTime,"),
  RM = { value: new $(0.5, 0.4) },
  vM = { value: new lA(0, 0, 0) };
var FM = mp.replace("attribute float aW;", "attribute float aW; attribute vec3 aH; uniform float uLine, uLW;").replace(
    "vec4 m = viewMatrix * w;",
    `vec3 hn = aH;
  #ifdef USE_INSTANCING
  hn = mat3(instanceMatrix) * hn;
  #endif
  hn = normalize(mat3(modelMatrix) * hn + 1e-5); w.xyz += hn * uLW * uLine * (.35 + .062 * distance(cameraPosition, w.xyz)); vec4 m = viewMatrix * w;`,
  ),
  PM =
    Ou +
    `void main(){ gone(); vec3 c = vI.z > 1.5 ? vec3(.004) : uInk;
  #ifndef NOFOG
  c = mix(c, uFogC * (1. - uDark * .5), vF * .85);
  #endif
  gl_FragColor = vec4(fin(c), 1.); }`;
var HM = new GA(),
  yM = new it(),
  SM = new Mt();
var L = (n, A, e) => new H(n, A, e);
function At(n, A, e, t = 10, i = 6) {
  let s = new Ho(n.map((h) => L(...h))),
    o = new So(s, t, 1, i, !1),
    r = o.attributes.position,
    a = L(0, 0, 0),
    c = L(0, 0, 0);
  for (let h = 0; h <= t; h++) {
    s.getPointAt(h / t, c);
    let l = h / t,
      f = pt(A, e, l) * (1 + 0.18 * Math.sin(l * 19));
    for (let g = 0; g <= i; g++) {
      let u = h * (i + 1) + g;
      (a.fromBufferAttribute(r, u).sub(c).multiplyScalar(f).add(c), r.setXYZ(u, a.x, a.y, a.z));
    }
  }
  return (o.computeVertexNormals(), o);
}
var Et = (n, A, e) => ({ value: new G.Vector3(n, A, e) }),
  te = {
    uSunD: Et(-0.45, 0.72, 0.53),
    uSunC: Et(1, 1, 1),
    uShadeC: Et(0.3, 0.4, 0.6),
    uHazeN: Et(0.6, 0.85, 1),
    uHazeF: Et(0.2, 0.5, 0.9),
    uHz: { value: 1 },
    uGrA: Et(0.1, 0.3, 0.1),
    uGrB: Et(0.5, 0.8, 0.1),
    uRock: Et(0.5, 0.53, 0.55),
    uMoss: Et(0.3, 0.6, 0.1),
    uSnow: { value: 0 },
    uPath: Et(0.7, 0.58, 0.4),
    uZen: Et(0.05, 0.3, 0.8),
    uHor: Et(0.6, 0.85, 1),
    uCloud: Et(1, 1, 1),
    uMtn: Et(0.2, 0.45, 0.8),
    uTreeA: Et(0.03, 0.14, 0.1),
    uTreeB: Et(0.2, 0.45, 0.12),
  };
te.uSunD.value.normalize();
var uQ = { ...te, uTime: NA.uTime, uNoise: NA.uNoise, uLP: NA.uLP, uLC: NA.uLC, uDark: NA.uDark, uTint: NA.uTint,
    uRL: { value: Array.from({ length: 5 }, () => new G.Vector4(0, -99, 0, 1)) }, uRC: { value: Array.from({ length: 5 }, () => new G.Vector3()) }, uRB: { value: new G.Vector4(0, 0, 1, 0) }, uRH: { value: new G.Vector4(1, 1, 0, 0) }, uInd: { value: 0 }, uKM: { value: null }, uKR: { value: new G.Vector4(0, 0, 1, 1) }, uJA: { value: [new G.Vector3(), new G.Vector3()] }, uJB: { value: [new G.Vector3(0, 0, 1), new G.Vector3(0, 0, 1)] }, uJC: { value: [new G.Vector3(), new G.Vector3()] }, uSM: { value: null }, uSD: { value: null }, uSF: { value: null }, uSX: { value: new G.Matrix4() }, uSV: { value: new G.Matrix4() }, uSW: { value: new G.Matrix4() }, uSC: { value: new G.Vector3() }, uSK: { value: 0 }, uDusk: { value: 0 }, uWv: { value: new G.Vector4(0, 0, 0, 0) } },
  Hl = [
    {
      n: "The Green Span",
      sun: [1.1, 1.02, 0.82],
      shade: [0.24, 0.4, 0.52],
      hn: [0.6, 0.86, 1],
      hf: [0.16, 0.47, 0.93],
      hz: 1,
      ga: [0.05, 0.27, 0.1],
      gb: [0.58, 0.84, 0.12],
      rock: [0.52, 0.57, 0.6],
      moss: [0.34, 0.62, 0.12],
      snow: 0,
      path: [0.74, 0.66, 0.52],
      zen: [0.03, 0.3, 0.86],
      hor: [0.5, 0.82, 1],
      cloud: [1, 0.99, 0.95],
      mtn: [0.17, 0.44, 0.84],
      ta: [0.02, 0.16, 0.13],
      tb: [0.24, 0.5, 0.12],
      sd: [-0.45, 0.72, 0.53],
    },
    {
      n: "The Amber Span",
      sun: [1.22, 0.94, 0.62],
      shade: [0.4, 0.3, 0.5],
      hn: [1, 0.78, 0.55],
      hf: [0.8, 0.42, 0.5],
      hz: 1.05,
      ga: [0.3, 0.2, 0.06],
      gb: [0.98, 0.68, 0.15],
      rock: [0.62, 0.5, 0.46],
      moss: [0.68, 0.52, 0.12],
      snow: 0,
      path: [0.86, 0.66, 0.44],
      zen: [0.12, 0.3, 0.62],
      hor: [1, 0.72, 0.42],
      cloud: [1, 0.82, 0.66],
      mtn: [0.6, 0.34, 0.52],
      ta: [0.26, 0.07, 0.05],
      tb: [0.82, 0.34, 0.08],
      sd: [-0.66, 0.42, 0.3],
    },
    {
      n: "The White Span",
      sun: [1.06, 1.04, 1.08],
      shade: [0.32, 0.42, 0.72],
      hn: [0.8, 0.92, 1],
      hf: [0.42, 0.56, 0.92],
      hz: 1.15,
      ga: [0.3, 0.46, 0.62],
      gb: [0.88, 0.96, 1],
      rock: [0.46, 0.52, 0.64],
      moss: [0.9, 0.96, 1],
      snow: 1,
      path: [0.7, 0.72, 0.8],
      zen: [0.1, 0.24, 0.66],
      hor: [0.72, 0.86, 1],
      cloud: [0.95, 0.97, 1],
      mtn: [0.38, 0.52, 0.88],
      ta: [0.04, 0.16, 0.24],
      tb: [0.42, 0.62, 0.7],
      sd: [-0.5, 0.55, 0.5],
    },
  ];
function Ip(n) {
  let A = Hl[n],
    e = (t, i) => t.value.set(...i);
  (e(te.uSunC, A.sun),
    e(te.uShadeC, A.shade),
    e(te.uHazeN, A.hn),
    e(te.uHazeF, A.hf),
    (te.uHz.value = A.hz),
    e(te.uGrA, A.ga),
    e(te.uGrB, A.gb),
    e(te.uRock, A.rock),
    e(te.uMoss, A.moss),
    (te.uSnow.value = A.snow),
    e(te.uPath, A.path),
    e(te.uZen, A.zen),
    e(te.uHor, A.hor),
    e(te.uCloud, A.cloud),
    e(te.uMtn, A.mtn),
    e(te.uTreeA, A.ta),
    e(te.uTreeB, A.tb),
    e(te.uSunD, A.sd),
    te.uSunD.value.normalize(),
    NA.uFogC.value.setRGB(...A.hn),
    NA.uLight.value.setRGB(...A.sun),
    NA.uInk.value.setRGB(0.05, 0.02, 0.06));
}
Dp();
var dQ = `uniform vec3 uSunD, uSunC, uShadeC, uHazeN, uHazeF; uniform float uTime, uHz, uDark, uSnow; uniform vec4 uTint; uniform sampler2D uNoise; uniform vec4 uLP[4]; uniform vec3 uLC[4];
uniform vec4 uRL[5], uRB, uRH; uniform vec3 uRC[5]; uniform float uInd; uniform sampler2D uKM; uniform vec4 uKR; uniform vec3 uJA[2], uJB[2], uJC[2];
vec4 mark(vec2 p){ vec2 u = (p - uKR.xy) / uKR.zw; return textureLod(uKM, u, 0.) * step(abs(u.x - .5), .5) * step(abs(u.y - .5), .5); }
uniform highp sampler2DShadow uSM, uSD, uSF; uniform mat4 uSV, uSW, uSX; uniform float uSK, uDusk; vec3 gW = vec3(0.); float gSh = 1.;
float sunF(vec3 p){ vec3 q = (uSX * vec4(p, 1.)).xyz; vec2 e = abs(q.xy - .5); float m = max(e.x, e.y); if(m > .495 || q.z > .999) return 1.; q.z -= .0030; float t = .00050; float s = textureLod(uSF, q + vec3(-t, -t * .4, 0.), 0.) + textureLod(uSF, q + vec3(t * .4, -t, 0.), 0.) + textureLod(uSF, q + vec3(t, t * .4, 0.), 0.) + textureLod(uSF, q + vec3(-t * .4, t, 0.), 0.); return mix(s * .25, 1., smoothstep(.46, .49, m)); }
float sunA(vec3 p){ vec3 q = (uSV * vec4(p, 1.)).xyz; vec2 e = abs(q.xy - .5); float m = max(e.x, e.y); if(m > .485 || q.z > .999) return sunF(p); q.z -= .0006; float t = .00062; float s = textureLod(uSM, q + vec3(-t, -t * .4, 0.), 0.) + textureLod(uSM, q + vec3(t * .4, -t, 0.), 0.) + textureLod(uSM, q + vec3(t, t * .4, 0.), 0.) + textureLod(uSM, q + vec3(-t * .4, t, 0.), 0.); float k = smoothstep(.36, .48, m); return k > .001 ? mix(s * .25, sunF(p), k) : s * .25; }
float sunB(vec3 p){ vec3 q = (uSW * vec4(p, 1.)).xyz; vec2 e = abs(q.xy - .5); float m = max(e.x, e.y); if(m > .495 || q.z > .999) return 1.; q.z -= .0009; float t = .0011; float s = textureLod(uSD, q + vec3(-t, t * .5, 0.), 0.) + textureLod(uSD, q + vec3(t, t * .5, 0.), 0.) + textureLod(uSD, q + vec3(0., -t, 0.), 0.); return mix(s / 3., 1., smoothstep(.36, .49, m)); }
float sunSh(vec3 p){ return uSK < .01 ? 1. : mix(1., min(sunA(p), sunB(p)), uSK); }
float cloudSh(vec2 p){ return smoothstep(.40, .60, texture2D(uNoise, p * .0055 + uTime * vec2(.0035, .0015)).r); }
vec3 spell(vec3 p, vec3 N){ vec3 s = vec3(0.); for(int i = 0; i < 4; i++){ vec3 L = uLP[i].xyz - p; float d = length(L) + .01, a = max(0., 1. - d / (uLP[i].w * 1.7)); s += uLC[i] * a * a * (.35 + .65 * max(dot(N, L / d), 0.)); } for(int i = 0; i < 2; i++) if(uJC[i].x + uJC[i].z > .01){ vec3 ab = uJB[i] - uJA[i], L = uJA[i] + ab * clamp(dot(p - uJA[i], ab) / (dot(ab, ab) + .01), 0., 1.) - p; float d = length(L) + .01, a = max(0., 1. - d / 5.); s += uJC[i] * a * a * (.40 + .60 * max(dot(N, L / d), 0.)); } return s / (1. + .55 * max(s.r, max(s.g, s.b))); }
vec3 room(vec3 p, vec3 N){ vec3 s = vec3(0.); for(int i = 0; i < 5; i++){ vec3 L = uRL[i].xyz - p; float d = length(L) + .01, a = max(0., 1. - d / uRL[i].w); s += uRC[i] * a * a * (1.9 / (1. + .10 * d * d)) * (.24 + .76 * max(dot(N, L / d), 0.)); } return s / (1. + .22 * max(s.r, s.b)); }
vec3 shine(vec3 p, vec3 N, vec3 E){ vec3 s = vec3(0.); for(int i = 0; i < 2; i++){ vec3 L = uRL[i].xyz - p; float d = length(L) + .01, a = max(0., 1. - d / uRL[i].w); vec3 H = normalize(L / d + E); s += uRC[i] * a * pow(max(dot(N, H), 0.), 26.); } return min(s, vec3(1.6)) * .9; }
vec3 lit(vec3 alb, vec3 N, float brush, float sh){ float l = dot(N, uSunD); l = smoothstep(-.02, .52, l + (brush - .5) * .42); gSh = l > .01 ? sunSh(gW + N * .07) : 0.; l *= sh * gSh; vec3 c = alb * mix(uShadeC * (.80 + .35 * N.y), uSunC, l); if(uInd > .01) c += alb * room(gW, N); return c + alb * vec3(.06, .10, .02) * max(-N.y, 0.) * (1. - uInd); }
float gloom(vec2 p){ return smoothstep(-94., -114., p.y + (textureLod(uNoise, p * .017, 1.).r - .5) * 22.); }
vec3 air(vec3 c, vec3 p){ { float gd = gloom(p.xz); if(gd > .001){ float D0 = length(cameraPosition - p), L0 = dot(c, vec3(.3, .5, .2)); c = mix(c, vec3(L0) * vec3(.52, .78, 1.02), gd * .42) * (1. - .26 * gd); float m0 = gd * (1. - exp(-D0 * .020)) * (.35 + .65 * smoothstep(13., 0., p.y)); c = mix(c, mix(vec3(.30, .47, .56), vec3(.22, .22, .46), uDusk), m0 * .86); } } float d = length(cameraPosition - p) * uHz, f = 1. - exp(-pow(d * .0068, 1.6)); vec3 h = mix(uHazeN, uHazeF, smoothstep(30., 190., d - p.y * .9)); { vec3 v = p - cameraPosition; float w = .5 + .5 * dot(normalize(v.xz + 1e-4), normalize(uSunD.xz)); w *= w * w; h = mix(h, vec3(.66, .80, 1.10), w * .62 * uDusk); f = min(1., f * (1. + w * .7 * uDusk)); } c = mix(c, h * (.92 + .10 * smoothstep(-10., 60., p.y)), clamp(f, 0., .93)); c *= 1. - uDark * .5; float g = dot(c, vec3(.3, .5, .2)); return mix(c, c * .22 + g * uTint.rgb * 1.5, uTint.w); }
`,
  Ye = (n, A, e = {}, t = {}) => new G.ShaderMaterial({ uniforms: { ...uQ, ...e }, vertexShader: n, fragmentShader: dQ + (/varying[^;]*\bvW\b/.test(A) ? A.replace('void main(){', 'void main(){ gW = vW; ') : A), ...t });
var wQ = `float h3(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); } float n3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y), mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }
`;
var BQ =
    wQ +
    `float lumps(vec3 q, float s){ return n3(q * 1.9 + s * 31.) * .62 + n3(q * 4.1 + s * 17. + 4.) * .38; }
`,
  YM =
    BQ +
    `attribute vec4 iA, iB; uniform vec3 uC; uniform vec4 uBall; varying vec3 vW, vN, vQ; varying vec4 vK; varying float vL;
void main(){ float R = uBall.x, H = uBall.y, age = uBall.z, kind = iA.w, seed = iB.z; float forth = smoothstep(iB.y - .12, iB.y + .34, age); vec3 c;
  if(kind < .5) c = uC + vec3(0., H, 0.) + vec3(iA.x, iA.y * .72, iA.z) * R * .68 * forth; else if(kind < 1.5) c = uC + vec3(iA.x * R * .15, H * iB.w * forth, iA.z * R * .15); else c = vec3(uC.x, 0., uC.z) + vec3(iA.x, 0., iA.z) * (R * (.55 + .70 * iB.w) * forth + age * R * .16) + vec3(0., R * .08 + age * R * .05, 0.);
  float rad = R * iB.x * (.34 + .66 * forth) * uBall.w; vec3 n = normalize(position), way = kind > .5 && kind < 1.5 ? vec3(cos(seed * 40.), 0., sin(seed * 40.)) : normalize(vec3(iA.x, 0., iA.z) + vec3(1e-3, 0., 0.)), ax = vec3(-way.z, 0., way.x); float an = -age * (.9 + .6 * fract(seed * 5.1));
  vec3 q = n * cos(an) + cross(ax, n) * sin(an) + ax * dot(ax, n) * (1. - cos(an)); vL = lumps(q, seed); vec3 w = c + n * rad * (.70 + .60 * vL); float mine = max(age - iB.y, 0.);
  vN = n; vQ = q; vW = w; vK = vec4(exp(-mine * (.50 + .45 * fract(seed * 3.3)) * (kind > 1.5 ? 1.6 : 1.)), seed, kind, mine); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); }`;
var yl = 900,
  ua = (n) => {
    let A = (n * 2654435761) >>> 0;
    return () => {
      A = (A + 1831565813) | 0;
      let e = Math.imul(A ^ (A >>> 15), 1 | A);
      return ((e = (e + Math.imul(e ^ (e >>> 7), 61 | e)) ^ e), ((e ^ (e >>> 14)) >>> 0) / 4294967296);
    };
  },
  zu = 0.42,
  pQ = (n) => (n < 0.06 ? 2 : n < 0.09 ? 0.35 : n < 0.155 ? 1.4 : n < 0.19 ? 0.3 : n < zu ? 0.95 * (1 - (n - 0.19) / (zu - 0.19)) ** 1.5 : 0),
  EQ = (n) => (n < 0.09 ? 0 : n < 0.19 ? 1 : 2),
  fa = (n, A, e, t, i, s, o, r = 0.8) => {
    let a = (1 << e) + 1,
      c = new Float32Array(a * 3),
      h = (a - 1) * 3;
    (c.set([n.x, n.y, n.z]), c.set([A.x, A.y, A.z], h));
    for (let l = a - 1, f = 0, g = t; l > 1; l >>= 1, f++, g *= 0.62) {
      let u = f < o ? i : s;
      for (let B = l >> 1; B < a - 1; B += l) {
        let w = (B - (l >> 1)) * 3,
          d = (B + (l >> 1)) * 3;
        for (let E = 0; E < 3; E++) c[B * 3 + E] = (c[w + E] + c[d + E]) / 2 + (u() * 2 - 1) * g * (E === 1 ? r : 1);
      }
    }
    return c;
  },
  Sl = class {
    constructor(A) {
      let e = yl * 4,
        t = (this.g = new G.BufferGeometry()),
        i = new Uint16Array(yl * 6);
      for (let s = 0; s < yl; s++) {
        let o = s * 4;
        i.set([o, o + 1, o + 2, o + 1, o + 3, o + 2], s * 6);
      }
      (t.setIndex(new G.BufferAttribute(i, 1)),
        (this.A = [
          ["position", 3],
          ["aO", 3],
          ["aL", 4],
          ["aC", 3],
        ].map(([s, o]) => {
          let r = new G.BufferAttribute(new Float32Array(e * o), o);
          return (r.setUsage(G.DynamicDrawUsage), t.setAttribute(s, r), r);
        })),
        (this.m = new G.Mesh(
          t,
          new G.ShaderMaterial({
            transparent: !0,
            depthWrite: !1,
            side: G.DoubleSide,
            blending: G.CustomBlending,
            blendSrc: G.OneFactor,
            blendDst: G.OneMinusSrcAlphaFactor,
            vertexShader:
              "attribute vec3 aO, aC; attribute vec4 aL; varying float vX; varying vec4 vC; void main(){ mat4 pv = projectionMatrix * viewMatrix; vec4 c = pv * vec4(position, 1.), p = pv * vec4(aO, 1.); float as = projectionMatrix[1][1] / projectionMatrix[0][0]; vec2 d = c.xy / max(c.w, .05) - p.xy / max(p.w, .05); d.x *= as; d = dot(d, d) > 1e-9 ? normalize(d) * aL.w : vec2(1., 0.); vec2 s = vec2(-d.y, d.x) * clamp(aL.y * projectionMatrix[1][1] / max(c.w, .05), .007, .11) * aL.x; s.x /= as; gl_Position = vec4(c.xy + s * c.w, c.zw); vX = aL.x; vC = vec4(aC, aL.z); }",
            fragmentShader:
              "varying float vX; varying vec4 vC; void main(){ float v = vX * vX, core = 1. - smoothstep(.030, .055, v), mid = 1. - smoothstep(.12, .19, v), halo = exp(-v * 4.5) * (1. - v) * (1. - v); vec3 c = vC.rgb * (mid * 1.5 + halo * .8) + vec3(3.6, 3.5, 4.2) * core; gl_FragColor = vec4(c * vC.a, min(1., mid * .8 * vC.a)); }",
          }),
        )),
        (this.m.frustumCulled = !1),
        (this.m.renderOrder = 7),
        A.add(this.m),
        (this.all = []));
    }
    add(A, e, t = {}) {
      let i = {
        a: A.clone(),
        b: e.clone(),
        w: (t.w ?? 0.5) * 0.9,
        c: t.c || [0.5, 0.62, 1.9],
        fork: t.fork ?? 3,
        t: 0,
        d: Math.max(0.12, Math.min(zu, (t.d ?? 0.3) * 1.25)),
        seed: 1 + ((Math.random() * 1e6) | 0),
        k: -1,
        short: (t.d ?? 0.3) < 0.14,
      };
      return (this.all.push(i), i);
    }
    crawl(A, e, t, i, s = 0.34) {
      this.all.push({ crawl: 1, p: A.clone(), r: e, h: t, c: i, t: 0, d: s, seed: 1 + ((Math.random() * 1e6) | 0), k: -1 });
    }
    earth(A, e, t, i = 7) {
      this.all.push({ earth: 1, p: A.clone(), far: e, c: t, many: i, t: 0, d: 0.34, seed: 1 + ((Math.random() * 1e6) | 0), k: -1 });
    }
    strike(A) {
      let e = (A.st = []),
        t = ua(A.seed * 7 + A.k * 131 + 1),
        i = L(0, 0, 0),
        s = L(0, 0, 0),
        o = L(0, 0, 0),
        r = L(0, 0, 0);
      if (A.crawl) {
        let u = t;
        for (let B = 0; B < 5; B++) {
          let w = u() * 6.28,
            d = w + (0.8 + 1.5 * u()) * (u() < 0.5 ? -1 : 1),
            E = A.h * u();
          (o.set(Math.cos(w) * A.r, E, Math.sin(w) * A.r).add(A.p),
            r.set(Math.cos(d) * A.r, Je(E + (u() - 0.5) * A.h, 0, A.h), Math.sin(d) * A.r).add(A.p),
            e.push({ p: fa(o, r, 3, A.r * 0.45, u, u, 0, 1), w0: 0.09, w1: 0.05, k0: 1, k1: 0.6 }));
        }
        return;
      }
      if (A.earth) {
        let u = t,
          B = ua(A.seed),
          w = Math.min(1, 0.5 + 0.3 * A.k);
        for (let d = 0; d < A.many; d++) {
          let E = ((d + B()) / A.many) * 6.28,
            p = A.far * (0.5 + 0.5 * B()) * w;
          (o.copy(A.p).setY(0.1),
            r.set(A.p.x + Math.cos(E) * p, 0.1, A.p.z + Math.sin(E) * p),
            e.push({ p: fa(o, r, 3, p * 0.2, u, u, 0, 0.1), w0: 0.13, w1: 0.04, k0: 1, k1: 0.1 }));
        }
        return;
      }
      let a = A.a.distanceTo(A.b),
        c = a > 9 ? 6 : a > 3 ? 5 : 4,
        h = Je(a * 0.075, 0.12, 1.3),
        l = A.k === 2 ? 0.6 : 1;
      i.subVectors(A.b, A.a).normalize();
      let f = fa(A.a, A.b, c, h, ua(A.seed), t, 3),
        g = f.length / 3;
      e.push({ p: f, w0: A.w * l, w1: A.w * l * 0.8, k0: 1, k1: 1 });
      for (let u = 0, B = A.k === 0 ? A.fork + 1 : Math.max(1, A.fork - A.k); u < B; u++) {
        let w = ua(A.seed + 1e3 + u * 17),
          d = ((g - 1) * (0.15 + 0.65 * w())) | 0,
          E = Je(a * (0.14 + 0.2 * w()), 0.6, 5.5),
          p = 0.4 + 0.6 * w();
        (s
          .set(w() * 2 - 1, w() * 1.6 - 0.8, w() * 2 - 1)
          .addScaledVector(i, -s.dot(i))
          .normalize(),
          o.fromArray(f, d * 3),
          r
            .copy(o)
            .addScaledVector(i, Math.cos(p) * E)
            .addScaledVector(s, Math.sin(p) * E));
        let x = fa(o, r, 4, E * 0.15, w, t, 2);
        if ((e.push({ p: x, w0: A.w * 0.5 * l, w1: A.w * 0.1, k0: 0.8, k1: 0.1 }), A.k === 0 && w() < 0.6)) {
          let y = 5 + ((w() * 6) | 0);
          (o.fromArray(x, y * 3),
            s.set(w() * 2 - 1, w() - 0.6, w() * 2 - 1).normalize(),
            r
              .copy(o)
              .addScaledVector(i, E * 0.3)
              .addScaledVector(s, E * 0.35),
            e.push({ p: fa(o, r, 3, E * 0.07, w, t, 1), w0: A.w * 0.26, w1: A.w * 0.06, k0: 0.6, k1: 0.05 }));
        }
      }
    }
    update(A) {
      let e = 0,
        [t, i, s, o] = this.A.map((r) => r.array);
      for (let r of this.all) {
        if (((r.t += A), r.t >= r.d)) continue;
        let a = r.crawl || r.earth || r.short ? (r.t / 0.05) | 0 : EQ(r.t);
        a !== r.k && ((r.k = a), this.strike(r));
        let c = r.crawl || r.earth || r.short ? (1 - r.t / r.d) ** 0.7 * (0.7 + 0.6 * Math.random()) : pQ(r.t);
        for (let h of r.st) {
          let l = h.p.length / 3;
          for (let f = 0; f < l - 1 && e < yl; f++, e++)
            for (let g = 0; g < 4; g++) {
              let u = g >> 1,
                B = f + u,
                w = B / (l - 1),
                d = e * 4 + g,
                E = u ? B - 1 : B + 1;
              (t.set([h.p[B * 3], h.p[B * 3 + 1], h.p[B * 3 + 2]], d * 3),
                i.set([h.p[E * 3], h.p[E * 3 + 1], h.p[E * 3 + 2]], d * 3),
                s.set([g & 1 ? 1 : -1, pt(h.w0, h.w1, w), c * pt(h.k0, h.k1, w), u ? 1 : -1], d * 4),
                o.set(r.c, d * 3));
            }
        }
      }
      if (((this.all = this.all.filter((r) => r.t < r.d)), this.g.setDrawRange(0, e * 6), (this.m.visible = e > 0), e))
        for (let r of this.A) (r.clearUpdateRanges(), r.addUpdateRange(0, e * 4 * r.itemSize), (r.needsUpdate = !0));
    }
  };
function Qp() {
  let n = document.createElement("canvas");
  ((n.width = 512), (n.height = 256));
  let A = n.getContext("2d"),
    e = ua(77);
  ((A.fillStyle = "#000"), A.fillRect(0, 0, 512, 256), (A.strokeStyle = A.fillStyle = "#fff"), (A.lineCap = "round"), (A.lineWidth = 5));
  for (let i = 0; i < 32; i++) {
    let s = (a, c) => [(i % 8) * 64 + 20 + a * 12, (i >> 3) * 64 + 10 + c * 11],
      o = (a, c) => {
        (A.beginPath(), A.moveTo(...a), A.lineTo(...c), A.stroke());
      },
      r = (e() * 3) | 0;
    o(s(r, 0), s(r, 4));
    for (let a = 0, c = 2 + ((e() * 2) | 0); a < c; a++) {
      let h = (e() * 4) | 0,
        l = (r + 1 + ((e() * 2) | 0)) % 3,
        f = Je(h + (e() < 0.5 ? 1 : -1) * (1 + ((e() * 2) | 0)), 0, 4);
      (o(s(r, h), s(l, f)), e() < 0.35 && o(s(l, f), s(r, Math.min(4, f + 1))));
    }
  }
  let t = new G.CanvasTexture(n);
  return ((t.colorSpace = G.NoColorSpace), (t.generateMipmaps = !1), (t.minFilter = t.magFilter = G.LinearFilter), t);
}
var Mp = `uniform sampler2D tRunes;
float gly(float id, vec2 uv){ if(uv.x < 0. || uv.x > 1. || uv.y < 0. || uv.y > 1.) return 0.; float g = mod(floor(id), 32.); return texture2D(tRunes, (vec2(mod(g, 8.), 3. - floor(g / 8.)) + uv) / vec2(8., 4.)).r; }
float sl(float d, float w, float px){ float ww = max(w, px * .75); return (1. - smoothstep(ww - px * .75, ww + px * .75, d)) * min(1., w / ww); }
float sigil(vec2 c, float sides, float turn, float wr, float px){ float r = length(c); if(r > 1. || wr <= 0.) return 0.; float a = atan(c.y, c.x), seg = 6.2832 / sides, I = sl(abs(r - .965), .024, px) + sl(abs(r - .89), .008, px); float ta = (a + turn * .3) / 6.2832 * 64.; I += sl(abs(fract(ta) - .5) / 64. * 6.2832 * r, .006, px) * step(.90, r) * step(r, .925 + .022 * step(mod(floor(ta), 8.), .5));
  float k1 = (a + turn) / 6.2832 * 20.; I += gly(floor(k1) * 5. + 3., vec2(fract(k1) * 1.16 - .08, (r - .745) / .135)); I += sl(abs(r - .73), .008, px) + sl(abs(r - .69), .007, px) * step(.36, fract((a - turn * .6) / 6.2832 * 24.));
  float a2 = a - turn * .7, f = floor(a2 / seg + .5), al = a2 - f * seg, am = a2 + seg * .5; am -= floor(am / seg + .5) * seg; float dR = length(r * vec2(cos(al), sin(al)) - vec2(.64, 0.)), cl = smoothstep(.088, .1, dR) * step(r, .66); I += sl(abs(r * cos(am) - .64 * cos(seg * .5)), .008, px) * cl; float star = 9., rose = 9.; for(int j = -1; j <= 1; j++){ float aj = al + float(j) * seg; vec2 p = r * vec2(cos(aj), sin(aj)); if(sides > 3.5) star = min(star, abs(p.x - .64 * cos(seg)) + step(seg, abs(aj)) * 9.); rose = min(rose, abs(length(p - vec2(.32, 0.)) - .32)); } if(sides < 3.5) star = abs(r * cos(al) - .64 * cos(seg * .5)); I += sl(star, .007, px) * cl * .9 + sl(rose, .005, px) * cl * step(.37, r) * .6;
  vec2 q = r * vec2(cos(al), sin(al)) - vec2(.64, 0.); I += sl(abs(dR - .088), .008, px) + gly(f * 7. + 11., vec2(q.y, q.x) / .125 + .5) * step(dR, .08); I += sl(abs(r - .36), .009, px) + sl(abs(r - .225), .007, px); float k2 = (a - turn * 1.3) / 6.2832 * 12.; I += gly(floor(k2) * 3. + 17., vec2(fract(k2) * 1.2 - .1, (r - .238) / .1)); I += (1. - smoothstep(.035, .05, r)) * 1.5;
  float z = r > .88 ? 0. : r > .68 ? 1. : r > .345 ? 2. : 3., pz = clamp(wr * 4.6 - z, 0., 1.), af = fract(a / 6.2832 + .27 * z + .5); return I * (step(af, pz) + (1. - step(1., pz)) * step(.001, pz) * exp(-(af - pz) * (af - pz) * 1600.) * 2.5); }
`;
var { sin: Oe, cos: Tt, abs: Ms, min: WM, max: xQ, floor: pa, PI: Fi, hypot: Rp, exp: XM } = Math,
  da = (n, A = 0, e = 1) => (n < A ? A : n > e ? e : n),
  wa = (n, A, e) => n + (A - n) * e,
  sn = (n, A, e) => ((e = da((e - n) / (A - n))), e * e * (3 - 2 * e));
function vp(n) {
  let A = (n * 2654435761) >>> 0;
  return (e = 1, t) => {
    A = (A + 1831565813) | 0;
    let i = Math.imul(A ^ (A >>> 15), 1 | A);
    i = (i + Math.imul(i ^ (i >>> 7), 61 | i)) ^ i;
    let s = ((i ^ (i >>> 14)) >>> 0) / 4294967296;
    return t === void 0 ? s * e : e + s * (t - e);
  };
}
var Ul = (n, A) => {
    let e = Oe(n * 127.1 + A * 311.7) * 43758.5453;
    return e - pa(e);
  },
  Ba = (n, A) => {
    let e = pa(n),
      t = pa(A),
      i = n - e,
      s = A - t;
    return ((i = i * i * (3 - 2 * i)), (s = s * s * (3 - 2 * s)), wa(wa(Ul(e, t), Ul(e + 1, t), i), wa(Ul(e, t + 1), Ul(e + 1, t + 1), i), s));
  },
  To = (n, A) => Ba(n, A) * 0.55 + Ba(n * 2.1 + 7, A * 2.1) * 0.3 + Ba(n * 4.3, A * 4.3 + 3) * 0.15,
  vi = 104,
  Rs = 222,
  Fp = 104,
  bl = 80,
  CQ = 322,
  DQ = `varying vec3 vD; uniform vec3 uZen, uHor, uCloud, uMtn; uniform float uBelow;
float n(vec2 p){ return texture2D(uNoise, p).r; }
float ridge(float a, float k){ return n(vec2(a * .9 * k, .13 * k)) * .62 + n(vec2(a * 2.7 * k, .37)) * .26 + n(vec2(a * 7. * k, .71)) * .12; }
void main(){ vec3 d = normalize(vD); float e = d.y, a = atan(d.x, -d.z) / 6.28318; vec3 c = mix(uHor, uZen, pow(clamp(e * 1.45, 0., 1.), .62));
  c += uSunC * pow(max(dot(d, uSunD), 0.), 7.) * .16; float sg = max(dot(d, uSunD), 0.);
  { // cumulus: heaped on a flat base, a lit top and a blue belly
    vec2 p = vec2(a * 2.6 + uTime * .0009, e * 1.65); float cov = (n(vec2(a * 1.5 + uTime * .0006, e * .55 + .3)) - .5) * 1.0 + .075 - abs(e - .26) * .45; vec2 s = vec2(0., .030); float b = n(p) * .55 + n(p * 2.3 + .4) * .28 + n(p * 4.6) * .13, u = n(p + s) * .55 + n((p + s) * 2.3 + .4) * .28 + n((p + s) * 4.6) * .13; float f = b + cov * .55; float al = smoothstep(.555, .590, f) * smoothstep(.01, .10, e); float li = smoothstep(-.035, .065, b - u + .010); li = mix(li, 1., .25); vec3 cc = mix(mix(uHor, uCloud, .28) * .97, uCloud * .965, li); c = mix(c, cc, al * .96); }
  for(int i = 0; i < 3; i++){ float k = float(i), q = a * (3. - k * .55) + k * .37, r = ridge(q, 1. + k * .25); float gate = smoothstep(.02, .22, abs(a)); float H = mix(.34, .11, k / 2.) * (.25 + 1.25 * r) + .035 * gate * (2. - k) - .012; float px = .0016; float m = smoothstep(-px, px, H - e); if(m > 0.){ float dq = ridge(q + .012, 1. + k * .25) - r; float fac = n(vec2(q * 9. + e * 9., e * 7.)) - .5; float l = smoothstep(-.05, .05, -dq * 1.4 + fac * .16); vec3 far = mix(uHor, uMtn, .55 + k * .16); vec3 body = mix(far * .80, far * 1.08, l); float sn = smoothstep(.0, .025, e - H * (.50 + .55 * n(vec2(q * 6., e * 4.))) ) ; body = mix(body, mix(uHor * .88, vec3(.965), l), sn * (.85 - k * .1)); body = mix(uHor * .97, body, smoothstep(-.05, .13, e + .035) * .75 + .2); c = mix(c, body, m); } }
  c = mix(c, uHazeN * .97, smoothstep(.02, -.07, e)); c = mix(c, uHazeF * .9, smoothstep(-.06, -.5, e)); c = mix(c, vec3(.70, .86, 1.15), pow(sg, 9.) * .55 * uDusk); c = min(c, vec3(.97)); c += vec3(1.5, .95, .5) * (pow(sg, 1400.) * 2.4 + pow(sg, 120.) * .45) * uDusk; c *= 1. - uDark * .5; float g = dot(c, vec3(.3, .5, .2)); c = mix(c, c * .22 + g * uTint.rgb * 1.5, uTint.w); gl_FragColor = vec4(c, 1.); }`,
  mQ = `varying vec3 vW, vN; uniform vec3 uGrA, uGrB, uRock, uMoss, uPath; uniform sampler2D uMap; uniform vec4 uMR;
vec2 h2(vec2 p){ return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5); }
void main(){ vec3 N = normalize(vN); vec4 a = texture2D(uNoise, vW.xz * .021), b = texture2D(uNoise, vW.xz * .13); float br = a.r * .5 + b.r * .5; vec4 M = texture2D(uMap, (vW.xz - uMR.xy) / uMR.zw);
  float steep = 1. - smoothstep(.55, .74, N.y + (b.g - .5) * .30); float sh = mix(1., .52, cloudSh(vW.xz)) ;
  vec3 g = mix(uGrA * 1.25, uGrB * .86, smoothstep(.25, .80, a.r * .45 + b.g * .55)); g = mix(g, uGrB * 1.02, smoothstep(.62, .72, b.r) * .5); { float ti = texture2D(uNoise, vW.xz * .021).g, pt = smoothstep(.40, .62, texture2D(uNoise, vW.xz * .026 + .37).g), f1 = texture2D(uNoise, vW.xz * vec2(.62, .50)).r, f2 = texture2D(uNoise, vW.xz * 1.7).g, dg = length(cameraPosition - vW); vec3 far = mix(uGrB * vec3(.60, .78, .60), uGrB * vec3(1.12, .96, .68), smoothstep(.36, .66, ti)); far = mix(far * .78, far * 1.06, pt); far *= .74 + .30 * f1 + .26 * f2 * smoothstep(60., 14., dg); g = mix(g, far, .72); }
  // the road: flat stones laid long ago, grass coming up between
  if(M.g > .02 && steep < .9){ vec2 q = vW.xz * .98 + (b.rg - .5) * .55, id = floor(q), f = fract(q); float d1 = 9., d2 = 9.; vec2 cid = vec2(0.); for(int j = -1; j <= 1; j++) for(int i = -1; i <= 1; i++){ vec2 o = vec2(float(i), float(j)), r = o + .5 + (h2(id + o) - .5) * .78 - f; float d = max(abs(r.x) * .9 + abs(r.y) * .45, abs(r.y)); if(d < d1){ d2 = d1; d1 = d; cid = id + o; } else if(d < d2) d2 = d; } float hh = h2(cid + 3.).x; float keep = step(hh * .55 + .16, M.g); float pw = length(fwidth(vW.xz)), st = smoothstep(.05 - pw * .5, .10 + pw, d2 - d1) * keep; st = mix(st, .82 * keep, smoothstep(.10, .40, pw)); vec3 dirt = mix(uPath * .60, uPath * .78, b.g); vec3 stone = uPath * (.82 + .32 * hh) * (.90 + .22 * b.r) + vec3(.05, .03, .0) * smoothstep(.30, .10, d2 - d1); stone = mix(stone, uPath * .55, smoothstep(.12, .06, d2 - d1) * .5 * (1. - smoothstep(.06, .25, pw))); g = mix(g, dirt, smoothstep(.40, .62, M.g + (b.r - .5) * .4) * .9); g = mix(g, stone, st); }
  // the cliff: struck downward with a broad brush
  vec3 rk; { float al = vW.x * .55 + vW.z * .62; float s1 = texture2D(uNoise, vec2(al * .055, vW.y * .010)).r, s2 = texture2D(uNoise, vec2(al * .19 + 3., vW.y * .030)).g, s3 = texture2D(uNoise, vec2(al * .5, vW.y * .06)).r; float v = s1 * .5 + s2 * .32 + s3 * .18; rk = uRock * mix(.50, 1.22, smoothstep(.28, .72, v)); rk = mix(rk, uRock * vec3(.50, .62, .80), smoothstep(.55, .35, s1) * .5); float cr = smoothstep(.05, .0, abs(s2 - .47)); rk *= 1. - cr * .38; rk = mix(rk, uMoss * .85, smoothstep(.60, .70, s2 * .6 + a.g * .45 + N.y * .22) * .75); N = normalize(N + vec3(s2 - .5, (s3 - .5) * .5, s1 - .5) * 1.1); }
  vec3 kE = vec3(0.); { vec4 K = mark(vW.xz); if(K.r + K.g + K.b + K.a > .012){ vec4 kn = texture2D(uNoise, vW.xz * .47); float bu = smoothstep(.16, .58, K.r + (b.r - .5) * .30 + (kn.g - .5) * .30) * step(.01, K.r); vec3 as = mix(vec3(.040, .034, .040), vec3(.17, .15, .155), smoothstep(.52, .72, kn.r)); g = mix(g, as, bu * .90); rk = mix(rk, as, bu * .8); float ck = smoothstep(.085, .0, abs(kn.g - .5)); kE = vec3(2.2, .56, .05) * ck * smoothstep(.03, .5, K.g) * (.8 + .2 * sin(uTime * 5. + kn.r * 30.)) + vec3(1.25, .28, .02) * K.g * K.g * .28; float fr = smoothstep(.10, .55, K.b + (kn.r - .5) * .45) * step(.01, K.b) * (1. - K.g); float ed = smoothstep(.03, .0, abs(kn.b - .5)); vec3 ice = mix(vec3(.62, .84, 1.0), vec3(.94, 1.02, 1.06), smoothstep(.4, .62, kn.g) + ed * .5); g = mix(g, ice, fr * .82); float gl = texture2D(uNoise, vW.xz * 2.1).r; kE += vec3(.8, .95, 1.1) * smoothstep(.70, .78, gl) * fr * .8; float z = abs(texture2D(uNoise, vW.xz * .23 + floor(uTime * 7.) * .37).r - .5), z2 = abs(texture2D(uNoise, vW.xz * .43 - floor(uTime * 8.) * .21).g - .5); kE += (vec3(.7, 1.0, 2.5) * smoothstep(.030, .0, z) + vec3(.30, .55, 1.9) * smoothstep(.022, .0, z2)) * smoothstep(.05, .6, K.a) + vec3(.03, .07, .34) * K.a; } } vec3 alb = mix(g, rk, steep); alb = mix(alb, uMoss * (.85 + .4 * b.r), (1. - steep) * smoothstep(5., 11., vW.y)); float n2 = mix(br, b.r, steep); sh *= 1. - M.r * mix(.55, .16, uSK); vec3 c = lit(alb, N, n2, sh); c += alb * spell(vW, N) * 1.7 + kE; gl_FragColor = vec4(air(c, vW), 1.); }`,
  IQ =
    "varying vec3 vW, vN; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",
  Pp = `varying vec3 vW, vN, vO; varying float vK; uniform vec3 uRock, uMoss; uniform float uBrick;
void main(){ vec3 N = normalize(vN), an = abs(N); vec2 uv = an.z > max(an.x, an.y) ? vO.xy : an.x > an.y ? vO.zy : vO.xz; vec4 a = texture2D(uNoise, uv * .043), b = texture2D(uNoise, uv * .21 + .3); vec3 alb = uRock * (1.02 + .25 * (a.r - .5));
  if(uBrick > 0.){ vec2 q = uv * vec2(.36, .62) * uBrick; float r = floor(q.y); q.x += .5 * mod(r, 2.) + a.g * .3; vec2 f = fract(q), e = min(f, 1. - f) / vec2(.36, .62); float hh = fract(sin(dot(vec2(floor(q.x), r), vec2(12.98, 78.2))) * 43758.5); alb *= .78 + .42 * hh; float dl = length(cameraPosition - vW); alb *= mix(1., .52, (1. - smoothstep(.05, .11, min(e.x, e.y))) * (1. - smoothstep(60., 160., dl))); }
  alb = mix(alb, uRock * vec3(.42, .52, .62), smoothstep(.52, .30, texture2D(uNoise, vec2(uv.x * .11, uv.y * .016)).r) * .62); alb *= .88 + .24 * b.r;
  float ms = smoothstep(.42, .62, N.y * .62 + a.g * .38 + b.r * .22) + smoothstep(.62, .70, a.r * .6 + b.g * .5) * .55; alb = mix(alb, uMoss * (.70 + .55 * b.g), clamp(ms + max(vK - 1., 0.) * (.75 + N.y), 0., 1.) * min(vK, 1.)); N = normalize(N + (vec3(b.r, a.g, b.g) - .5) * .5); vec3 c = lit(alb, N, b.r * .5 + a.r * .5, mix(1., .6, cloudSh(vW.xz + vW.y))); c += alb * spell(vW, N); gl_FragColor = vec4(air(c, vW), 1.); }`,
  Hp = (n) =>
    `attribute float aK; varying vec3 vW, vN, vO; varying float vK; void main(){ vK = aK; vec4 w = vec4(position, 1.); vec3 n = normal; ${n ? "w = instanceMatrix * w; n = mat3(instanceMatrix) * n;" : ""} w = modelMatrix * w; vO = ${n ? "position * length(instanceMatrix[1].xyz) + instanceMatrix[3].xyz" : "w.xyz"}; vW = w.xyz; vN = normalize(mat3(modelMatrix) * n); gl_Position = projectionMatrix * viewMatrix * w; }`,
  vs = (n, A = 1) => (
    (n = n.index ? n.toNonIndexed() : n),
    n.deleteAttribute("uv"),
    n.setAttribute("aK", new G.Float32BufferAttribute(new Float32Array(n.attributes.position.count).fill(A), 1)),
    n
  );
function ko(n, A, e, t, i = 1, s = 1) {
  let o = new G.IcosahedronGeometry(1, A),
    r = o.attributes.position;
  for (let c = 0; c < r.count; c++) {
    let h = r.getX(c),
      l = r.getY(c),
      f = r.getZ(c),
      g = 1 + (To(h * 1.3 + t + f, l * 1.3 + f * 1.7 + t) - 0.5) * e * 2;
    r.setXYZ(c, h * g * n, l * g * n * i, f * g * n);
  }
  (o.deleteAttribute("normal"), o.deleteAttribute("uv"));
  let a = ga(o, 0.001);
  return (a.computeVertexNormals(), vs(a, s));
}
function QQ(n) {
  let A = new G.Shape();
  (A.moveTo(-92, -14), A.lineTo(-92, 46), A.lineTo(92, 46), A.lineTo(92, -14), A.closePath());
  let e = (o, r, a, c) => {
    let h = new G.Path();
    (h.moveTo(o - r, a), h.lineTo(o - r, c), h.absarc(o, c, r, Fi, 0, !0), h.lineTo(o + r, a), h.closePath(), A.holes.push(h));
  };
  e(0, 14.5, -13.9, 18);
  for (let o of [-1, 1]) (e(o * 32, 9.5, -13.9, 24), e(o * 57, 9.5, -13.9, 24), e(o * 82, 9, -13.9, 24), e(o * 18.7, 2.5, 34, 37.5));
  let t = [vs(new G.ExtrudeGeometry(A, { depth: 7, bevelEnabled: !1, curveSegments: 22 }).translate(0, 0, -3.5), 0.9)],
    i = (o, r, a, c, h, l, f = 0) => t.push(vs(new G.BoxGeometry(o, r, a).rotateZ(f).translate(c, h, l))),
    s = (o, r, a, c, h, l) => {
      for (let f = 0; f < c; f++) {
        let g = (Fi * (f + 0.5)) / c,
          u = f === c >> 1 ? 1.25 : 1 + n(0.1),
          B = a + h * 0.5 * u;
        for (let w of [-1, 1]) i(h * u, ((Fi * a) / c) * 0.9, l, o + Tt(g) * B, r + Oe(g) * B, w * 3.6, g);
      }
    };
  s(0, 18, 14.5, 23, 2.4, 1.1);
  for (let o of [-1, 1]) (s(o * 32, 24, 9.5, 15, 1.7, 0.9), s(o * 57, 24, 9.5, 13, 1.7, 0.9));
  for (let o of [-1, 1])
    for (let [r, a] of [
      [18.8, 7],
      [44.5, 4.6],
      [69.5, 4.6],
    ])
      (i(a + 0.8, 2, 9, o * r, 17.4, 0),
        i(a + 1.6, 3.4, 10, o * r, 0.6, 0),
        r < 20 && (i(a + 0.6, 1.4, 8.6, o * r, 32.5, 0), i(a + 1, 5.5, 9, o * r, 47, 0), i(a + 1.8, 1.2, 10, o * r, 50, 0)));
  (i(184, 1.4, 8.6, 0, 44.4, 0), i(184, 1.6, 0.9, 0, 46.6, 3.9), i(184, 1.6, 0.9, 0, 46.6, -3.9));
  for (let o = 0; o < 46; o++) i(1.2, 1.2, 1.2, -90 + o * 4 + n(0.3), 47.9, o % 2 ? 3.9 : -3.9);
  for (let o = 0; o < 26; o++) {
    let r = -88 + o * 7 + n(4);
    t.push(ko(n(1.4, 3.1), 2, 0.5, o, 0.42, 2).translate(r, 47, (o % 2 ? 1 : -1) * 3.6));
  }
  for (let o of [-1, 1])
    for (let r = 0; r < 7; r++)
      t.push(ko(n(1.2, 2.4), 2, 0.5, r + 40, 0.5, 2).translate(o * n(14.5, 24), r % 2 ? 18.7 : n(1, 3), n(3.2, 4.8) * (r % 3 ? 1 : -1)));
  for (let o = 0; o < 15; o++) {
    let r = Fi * (0.08 + (0.84 * o) / 14);
    t.push(ko(n(0.9, 1.7), 2, 0.5, o + 60, 0.6, 2).translate(Tt(r) * 17.2, 18 + Oe(r) * 17.2, 4));
  }
  for (let o = 0; o < 9; o++) {
    let r = n(-80, 80),
      a = new G.CapsuleGeometry(0.35, 1, 2, 5);
    t.push(vs(a.translate(r, 48.4, n(-2, 2)), 0));
  }
  return Ri(t);
}
function MQ(n) {
  let A = [],
    e = (t, i, s, o, r) => {
      let a = new G.PlaneGeometry(r, o, 1, 6).translate(0, -o / 2, 0),
        c = a.attributes.position;
      for (let h = 0; h < c.count; h++) {
        let l = -c.getY(h) / o;
        c.setX(h, c.getX(h) * (1 - l * 0.75) + Oe(l * 5 + t) * 0.18);
      }
      A.push(a.translate(t, i, s));
    };
  for (let t = 0; t < 46; t++) {
    let i = Fi * n(0.1, 0.9);
    e(Tt(i) * 14.4, 18.1 + Oe(i) * 14.4, n(-3, 3.4), n(2, 11) * (t % 6 ? 0.6 : 1), n(0.7, 1.7));
  }
  for (let t = 0; t < 90; t++) e(n(-88, 88), n(44, 47.6), 4.45, n(2, 8), n(0.8, 2.4));
  for (let t = 0; t < 26; t++) {
    let i = t % 2 ? 1 : -1;
    e(i * n(15, 22.6), n(18, 33), 4.6, n(2, 7), n(0.7, 1.6));
  }
  return Ri(A);
}
function RQ(n) {
  let A = [],
    e = [],
    t = [],
    i = (c, h, l, f, g, u, B) => {
      (A.push(c, h, l), e.push(f), t.push(g, u, B));
    };
  for (let c = 0; c < 9; c++) {
    let h = c / 8,
      l = 0.9 + h * 8.6,
      f = wa(2.35, 0.3, h ** 0.82),
      g = wa(1.9, 1.35, h),
      u = n(6);
    for (let B = 0; B < 14; B++) {
      let w = u + (B / 14) * 2 * Fi,
        d = u + ((B + 1) / 14) * 2 * Fi,
        E = (w + d) / 2,
        p = f * n(0.8, 1.18),
        x = -g * n(0.28, 0.46),
        y = 0.5 * f,
        I = [Tt(w) * y, l + g * 0.1, Oe(w) * y],
        M = [Tt(d) * y, l + g * 0.1, Oe(d) * y],
        R = [Tt(E) * p, l + x, Oe(E) * p],
        C = [0, l + g, 0],
        D = (T, b, S, O, k, X) => {
          for (let [z, sA] of [
            [T, O],
            [b, k],
            [S, X],
          ])
            i(...z, sA, Tt(E) * 0.75, 0.62, Oe(E) * 0.75);
        };
      (D(C, M, I, 0.3, 0.42, 0.42), D(I, M, R, 0.4, 0.4, 1));
      let P = [Tt(E) * y * 0.6, l - g * 0.22, Oe(E) * y * 0.6];
      (D(M, I, P, 0, 0, 0), D(I, P, R, 0, 0, 0.35), D(P, M, R, 0, 0, 0.35));
    }
  }
  let r = new G.BufferGeometry();
  (r.setAttribute("position", new G.Float32BufferAttribute(A, 3)),
    r.setAttribute("normal", new G.Float32BufferAttribute(t, 3)),
    r.setAttribute("aC", new G.Float32BufferAttribute(e, 1)));
  let a = new G.CylinderGeometry(0.1, 0.22, 2.4, 6).translate(0, 1, 0).toNonIndexed();
  return (
    a.deleteAttribute("uv"),
    a.setAttribute("aC", new G.Float32BufferAttribute(new Float32Array(a.attributes.position.count).fill(-1), 1)),
    Ri([r, a])
  );
}
var Gl = class {
  constructor(A, e) {
    ((this.scene = A), (this.low = e));
    let t = vp(5),
      i = (this.g = new G.Group());
    A.add(i);
    let s = (R, C) => ((R.frustumCulled = !1), (C || i).add(R), R);
    ((this.sky = s(
      new G.Mesh(
        new G.SphereGeometry(400, 32, 20),
        Ye(
          "varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.); gl_Position = p.xyww; }",
          DQ,
          { uZen: te.uZen, uHor: te.uHor, uCloud: te.uCloud, uMtn: te.uMtn },
          { side: G.BackSide, depthWrite: !1 },
        ),
      ),
    )),
      (this.sky.renderOrder = 5));
    let o = (this.geo = new G.BufferGeometry()),
      r = (vi + 1) * (Rs + 1),
      a = new Uint16Array(vi * Rs * 6);
    (o.setAttribute("position", new G.BufferAttribute(new Float32Array(r * 3), 3)),
      o.setAttribute("normal", new G.BufferAttribute(new Float32Array(r * 3), 3)));
    let c = 0;
    for (let R = 0; R < Rs; R++)
      for (let C = 0; C < vi; C++) {
        let D = R * (vi + 1) + C,
          P = D + vi + 1;
        (a.set([D, D + 1, P, D + 1, P + 1, P], c), (c += 6));
      }
    (o.setIndex(new G.BufferAttribute(a, 1)),
      (this.MW = 256),
      (this.MH = 470),
      (this.md = new Uint8Array(this.MW * this.MH * 4)),
      (this.map = new G.DataTexture(this.md, this.MW, this.MH)),
      (this.map.magFilter = this.map.minFilter = G.LinearFilter));
    let h = (this.uM = { uMap: { value: this.map }, uMR: { value: new G.Vector4(-62, bl, 124, -200) } }),
      l = { uGrA: te.uGrA, uGrB: te.uGrB, uRock: te.uRock, uMoss: te.uMoss, uPath: te.uPath, ...h };
    this.ground = s(new G.Mesh(o, Ye(IQ, mQ, l))); this.ground.renderOrder = 3;
    let f = (this.sm = Ye(Hp(0), Pp, { ...l, uBrick: { value: 1 } })),
      g = QQ(t),
      u = Ye(
        "varying vec3 vW; varying vec2 vQ; uniform float uTime2; void main(){ vQ = uv; vec3 p = position; p.z += sin(uTime * 1.1 + p.x * .7) * .25 * (1. - uv.y); vec4 w = modelMatrix * vec4(p, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }".replace(
          "uniform float uTime2;",
          "uniform float uTime;",
        ),
        "varying vec3 vW; varying vec2 vQ; uniform vec3 uMoss; void main(){ float n = texture2D(uNoise, vec2(vQ.x * .35 + vW.x * .13, vW.y * .10)).r, m = texture2D(uNoise, vec2(vW.x * .4, vW.y * .33)).g; if(m * .7 + n * .4 < .36 + (1. - vQ.y) * .18 || abs(vQ.x - .5) > .30 + n * .3) discard; vec3 c = uMoss * mix(vec3(.30, .48, .45), vec3(1.05, 1.1, .8), smoothstep(.35, .7, m)) * mix(.75, 1.05, vQ.y); gl_FragColor = vec4(air(c, vW), 1.); }",
        { uMoss: te.uMoss },
        { side: G.DoubleSide },
      ),
      B = MQ(t);
    this.spans = [0, 1, 2, 3].map((R) => {
      let C = new G.Group();
      return (s(new G.Mesh(g, f), C), s(new G.Mesh(B, u), C), i.add(C), C);
    });
    let w = RQ(t);
    ((this.NT = e ? 60 : 110),
      (this.trees = s(
        new G.InstancedMesh(
          w,
          Ye(
            "attribute float aC; varying vec3 vW, vN; varying float vC, vR; void main(){ vC = aC; vec3 p = position; float s = instanceMatrix[3].x * 3.1 + instanceMatrix[3].z; vR = fract(s * .37); p.x += sin(uTime * 1.3 + s) * .012 * p.y * p.y * .35; vec4 w = instanceMatrix * vec4(p, 1.); vW = w.xyz; vN = normalize(mat3(instanceMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }".replace(
              "attribute float aC;",
              "attribute float aC; uniform float uTime;",
            ),
            "varying vec3 vW, vN; varying float vC, vR; uniform vec3 uTreeA, uTreeB; void main(){ vec3 c; vec3 N = normalize(vN); float b = texture2D(uNoise, vW.xy * .33 + vW.z * .2).r; if(vC < -.5) c = lit(vec3(.30, .19, .13), N, b, 1.); else { float t = smoothstep(.34, .95, vC + (b - .5) * .7); vec3 a = mix(uTreeA, uTreeB * (.8 + .45 * vR), t); a = mix(a, vec3(.93, .97, 1.), uSnow * smoothstep(.40, .62, vC + b * .3) * .85); c = lit(a, N, b, mix(1., .6, cloudSh(vW.xz))) * (.62 + .5 * smoothstep(-.1, .5, vC)); } c += c * spell(vW, N); gl_FragColor = vec4(air(c, vW), 1.); }",
            { uTreeA: te.uTreeA, uTreeB: te.uTreeB },
          ),
          this.NT,
        ),
      )),
      (this.NR = 90));
    let d = Ye(Hp(1), Pp, { ...l, uBrick: { value: 0 } });
    ((this.rocks = s(new G.InstancedMesh(ko(1, 3, 0.42, 3, 0.78), d, this.NR))),
      (this.ruins = s(
        new G.InstancedMesh(
          Ri([
            vs(new G.CylinderGeometry(0.9, 1, 3.4, 10, 1)),
            vs(new G.BoxGeometry(2.5, 0.6, 2.5).translate(0, -1.8, 0)),
            vs(new G.CylinderGeometry(1.15, 0.95, 0.5, 10).translate(0, 1.8, 0)),
          ]),
          d,
          16,
        ),
      )));
    let E = (this.NG = e ? 11000 : 21000), p = new G.InstancedBufferGeometry(); { const P = [], S = [], X = []; for (const [x, z, h, w, b] of [[-.05, .02, 1, .040, .20], [.06, -.03, .84, .046, -.24], [.02, .07, .66, .050, .12], [-.10, -.05, .76, .044, -.18]]) { const k = S.length; for (let j = 0; j < 3; j++) { const t = j / 3, q = w * (.62 + 1.5 * t - 1.75 * t * t); for (const d of [-1, 1]) { P.push(x * 3 + d * q * 1.3 + b * 1.3 * t * t, t * h, z * 3); S.push(d); } } P.push(x * 3 + b * 1.3, h, z * 3); S.push(0); for (let j = 0; j < 2; j++) { const a = k + j * 2; X.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } X.push(k + 4, k + 5, k + 6); } p.setAttribute("position", new G.Float32BufferAttribute(P, 3)); p.setAttribute("aS", new G.Float32BufferAttribute(S, 1)); p.setIndex(X); }
    let x = new Float32Array(E * 4); for (let R = 0; R < E * 4; R++) x[R] = Math.random(); p.setAttribute("aR", new G.InstancedBufferAttribute(x, 4)); p.instanceCount = E;
    let y = (this.gspan = e ? 46 : 56), I = "uniform vec2 uCam, uNear; uniform sampler2D uMap; uniform vec4 uMR; uniform float uSpan; vec3 plant(vec2 r, float sp, vec2 cc, out vec4 M){ vec2 p = (r - .5) * sp; p = cc + mod(p - cc + sp * .5, sp) - sp * .5; M = texture2D(uMap, (p - uMR.xy) / uMR.zw); return vec3(p.x, M.b * 12., p.y); }";
    ((this.uC = { uGk: { value: 1 }, uCam: { value: new G.Vector2() }, uNear: { value: new G.Vector2() }, uSpan: { value: y }, uFoot: { value: [0, 1, 2, 3].map(() => new G.Vector4(0, -99, 0, 1)) }, ...h }),
      (this.grass = s(new G.Mesh(p, Ye(dQ + `attribute vec4 aR; attribute float aS; uniform vec4 uFoot[4], uWv; uniform vec3 uGrA, uGrB; uniform float uFar, uGk; varying vec3 vC; varying float vS; ${I}
void main(){ vec4 M; vec3 o = plant(aR.xy, uSpan, uCam, M); { vec4 cp = projectionMatrix * (viewMatrix * vec4(o, 1.)); if(cp.w < -.5 || abs(cp.x) > cp.w * 1.06 + 1.6){ gl_Position = vec4(2., 2., 2., 1.); return; } } float r = length(o.xz - cameraPosition.xz), b0 = uFar > .5 ? uSpan / 2.35 : uSpan, rk = fract(aR.z * 57.31), kp = mix(1.16, .46, smoothstep(7., 24., r) * (1. - uFar)) * uGk, gs = smoothstep(kp, kp - .15, rk); if(gs < .02){ gl_Position = vec4(2., 2., 2., 1.); return; } vec4 K = mark(o.xz), n = texture2D(uNoise, o.xz * .045); float lush = smoothstep(.40, .10, M.g + (n.g - .5) * .3) * step(M.a, .45) * gs * smoothstep(uSpan * .46, uSpan * .35, r) * mix(1., smoothstep(b0 * .30, b0 * .43, r), uFar) * smoothstep(-.25, .35, n.r); float gd = gloom(o.xz), pt = smoothstep(.46, .62, textureLod(uNoise, o.xz * .026 + .37, 1.).g); float ht = (mix(.30, .62, pt) + mix(.20, .52, pt) * aR.w * aR.w) * (.8 + .45 * n.r) * (1. + .25 * gd) * lush * smoothstep(.9, 3.6, length(o.xz - cameraPosition.xz) + max(0., cameraPosition.y - 3.)); ht *= 1. - .86 * smoothstep(.14, .50, K.r + (aR.w - .5) * .16); float hd = step(.90, aR.w) * pt * (1. - gd);
  if(ht < .05){ gl_Position = vec4(2., 2., 2., 1.); return; }
  float t = position.y, an = aR.z * 6.283; vec2 cs = vec2(cos(an), sin(an)); float wd = 1. + hd * 1.1 * smoothstep(.55, .7, t) * abs(aS) + .5 * (1. - pt) + uFar * 3.4 + (1. - uFar) * 1.1 * smoothstep(7., 24., r); vec3 p0 = vec3(position.x * (1. + uFar * 2.2) + aS * .030 * (wd - 1.) * 1.6, 0., position.z); vec3 p = vec3(p0.x * cs.x - p0.z * cs.y, 0., p0.x * cs.y + p0.z * cs.x);
  float wv = textureLod(uNoise, o.xz * .016 - uTime * vec2(.040, .020), 2.).r; vec2 b = vec2(.75, .40) * (wv - .34) * 1.5 + vec2(sin(uTime * 2.3 + o.x * 1.7), cos(uTime * 2.1 + o.z * 1.9)) * .06;
  for(int i = 0; i < 4; i++) if(uFoot[i].y > -50.){ vec2 q = o.xz - uFoot[i].xz; float l = length(q); b += q / (l + .05) * smoothstep(uFoot[i].w * 1.15, .15, l) * 1.3; }
  { vec2 q = o.xz - uWv.xy; float l = length(q), s = uWv.w * (smoothstep(4.5, 0., abs(l - uWv.z)) + .35 * step(l, uWv.z)); b += q / (l + .05) * s * 2.4; }
  b *= 1. - .8 * smoothstep(.2, .6, K.b); for(int i = 0; i < 2; i++) if(uJC[i].x + uJC[i].z > .01){ vec2 ab = uJB[i].xz - uJA[i].xz; vec2 q = o.xz - uJA[i].xz - ab * clamp(dot(o.xz - uJA[i].xz, ab) / (dot(ab, ab) + .01), 0., 1.); float l = length(q); b += (q / (l + .05) * 1.1 + ab / (length(ab) + .1) * .8) * smoothstep(2.2, .2, l) * (1. + .3 * sin(uTime * 40. + o.x * 7.)); } b *= min(1., 1.15 / max(length(b), .01)); float st = 1. / sqrt(1. + dot(b, b) * t * .9); vec3 P = vec3(o.x + p.x, o.y - .03 + t * ht * st, o.z + p.z); P.xz += b * t * t * ht * st;
  float ti = textureLod(uNoise, o.xz * .021, 1.).g; vec3 low = uGrA * vec3(.72, .84, 1.02), tip = mix(uGrB * vec3(.78, .98, .72), uGrB * vec3(1.18, 1.04, .84), smoothstep(.36, .66, ti)); tip = mix(tip, vec3(.42, .74, .62) * dot(uGrB, vec3(.4)) * 1.5, smoothstep(.56, .72, n.b) * .55); tip *= .84 + .32 * fract(aR.w * 13.); tip = mix(tip, mix(vec3(1.02, .80, .50), vec3(1.0, .62, .66), step(.5, fract(aR.z * 9.))) * mix(.8, .5, uDusk), hd * .6 * smoothstep(.5, .75, t)); tip = mix(tip, uGrB * vec3(1.25, 1.18, 1.35), smoothstep(.58, .74, wv) * .5); vec3 alb = mix(low, tip, smoothstep(0., 1., t * 1.05)); alb = mix(alb, mix(low, tip, .60), smoothstep(10., 32., r) * .80); { float dn = smoothstep(.38, .80, normalize(cameraPosition - P).y) * smoothstep(9., 20., length(cameraPosition - P)); alb = mix(alb, uGrB * mix(.72, .92, fract(aR.w * 13.)) * vec3(.86, .90, .70), dn * .85); } alb = mix(alb, vec3(.075, .058, .055), smoothstep(.05, .32, K.r) * .92); { float fr = smoothstep(.12, .5, K.b) * (1. - K.g); alb = mix(alb, mix(vec3(.45, .70, .86), vec3(.93, 1.03, 1.08), t), fr * .88); }
  vec3 N = normalize(vec3(-b.x * .5, 1., -b.y * .5)), Vw = normalize(cameraPosition - P); float sh = sunSh(vec3(o.x, o.y + .18, o.z)) * mix(1., .52, cloudSh(o.xz)); float li = clamp(max(dot(N, uSunD), 0.) * 1.9, 0., 1.) * (.72 + .28 * t) * sh; float bk = pow(max(dot(-Vw, uSunD), 0.), 3.);
  vec3 c = alb * mix(uShadeC * 1.05, uSunC, li) + alb * uSunC * vec3(1.25, .95, .40) * bk * t * sh * 1.35; c += alb * spell(P, N) * 1.9; c += vec3(2.1, .52, .05) * smoothstep(.06, .5, K.g) * smoothstep(.25, 1., t) + vec3(.30, .60, 2.1) * smoothstep(.1, .7, K.a) * t * step(.60, fract(aR.w * 7. + floor(uTime * 6.) * .37));
  float bud = step(.962, aR.w) * step(.74, t) * uDusk; c += mix(vec3(1.5, .72, .20), vec3(.50, .75, 1.6), step(.982, aR.w)) * bud * (.7 + .3 * sin(uTime * 1.7 + aR.z * 40.));
  vC = air(c, P); vS = aS; gl_Position = projectionMatrix * viewMatrix * vec4(P, 1.); }`,
        "varying vec3 vC; varying float vS; void main(){ gl_FragColor = vec4(vC * (1.05 - .22 * vS * vS), 1.); }", { uGrA: te.uGrA, uGrB: te.uGrB, ...this.uC, uFar: { value: 0 } }, { side: G.DoubleSide })))));
    { const q = p.clone(); q.instanceCount = Math.round(E * .55); const m = this.grass.material.clone(); Object.assign(m.uniforms, this.grass.material.uniforms); m.uniforms = { ...this.grass.material.uniforms, uFar: { value: 1 }, uSpan: { value: y * 2.35 } }; this.grassF = s(new G.Mesh(q, m)); this.grassF.frustumCulled = false; this.grassF.renderOrder = 4; }
    this.grass.renderOrder = 4;
    {
      let R = e ? 420 : 800,
        C = new G.InstancedBufferGeometry(),
        D = [],
        P = [];
      for (let b = 0; b < 5; b++) {
        let S = (b / 5) * 6.283,
          O = S + 1.05,
          k = (S + O) / 2;
        D.push(
          0,
          0,
          0,
          Tt(O) * 0.8,
          0.22,
          Oe(O) * 0.8,
          Tt(S) * 0.8,
          0.22,
          Oe(S) * 0.8,
          Tt(S) * 0.8,
          0.22,
          Oe(S) * 0.8,
          Tt(O) * 0.8,
          0.22,
          Oe(O) * 0.8,
          Tt(k) * 1.15,
          0.3,
          Oe(k) * 1.15,
        );
      }
      C.setAttribute("position", new G.Float32BufferAttribute(D, 3));
      let T = new Float32Array(R * 4).map(() => Math.random());
      (C.setAttribute("aR", new G.InstancedBufferAttribute(T, 4)),
        (C.instanceCount = R),
        (this.flowers = s(
          new G.Mesh(
            C,
            Ye(
              `attribute vec4 aR; uniform float uTime; uniform sampler2D uNoise; varying vec3 vW; varying vec3 vC; varying float vR; ${I} void main(){ vec4 M; vec3 o = plant(aR.xy, uSpan, uCam, M); float n = texture2D(uNoise, o.xz * .06 + .4).r; float dc = length(o.xz - cameraPosition.xz) * 1.09; float on = step(.50 - aR.z * .10, n) * step(M.g, .16) * step(M.a, .45) * smoothstep(uSpan * .5, uSpan * .4, dc); float wv = texture2D(uNoise, o.xz * .018 - uTime * vec2(.045, .028)).r; vec3 p = position * (.075 + .06 * aR.w) * (1. + dc * .035); p.z += p.y * .6; p.y = p.y * 1.2 + .52 + .42 * aR.w; p.xz += vec2(.75, .45) * (wv - .32) * .8; vR = length(position.xz); float k = fract(aR.w * 7.); float pt = texture2D(uNoise, o.xz * .021).g; vC = pt > .56 ? vec3(.93, .17, .09) : pt > .44 ? vec3(.97, .95, .90) : k > .5 ? vec3(1., .55, .10) : vec3(.98, .84, .20); if(uSn > .5) vC = mix(vec3(.55, .62, .98), vec3(.92, .80, 1.), k); p += o; vW = p; gl_Position = on < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * viewMatrix * vec4(p, 1.); }`.replace(
                "uniform float uTime;",
                "uniform float uTime; uniform float uSn;",
              ),
              "varying vec3 vW, vC; varying float vR; void main(){ vec3 c = mix(vec3(.95, .72, .12), vC, step(.22, vR)) * mix(.80, 1.04, smoothstep(.2, 1., vR)); c *= mix(uShadeC * 1.3, uSunC, mix(1., .55, cloudSh(vW.xz))); c += c * spell(vW, vec3(0., 1., 0.)); gl_FragColor = vec4(air(c, vW), 1.); }",
              { ...this.uC, uSn: te.uSnow },
              { side: G.DoubleSide },
            ),
          ),
        )));
    }
    this.falls = [0, 1].map(() =>
      s(
        new G.Mesh(
          new G.PlaneGeometry(1, 1, 1, 8),
          Ye(
            "varying vec3 vW; varying vec2 vQ; void main(){ vQ = uv; vec3 p = position; p.z += sin(uv.y * 3.) * .3; vec4 w = modelMatrix * vec4(p, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",
            "varying vec3 vW; varying vec2 vQ; void main(){ float n = texture2D(uNoise, vec2(vQ.x * .55, vQ.y * .5 + uTime * .42)).r, m = texture2D(uNoise, vec2(vQ.x * 1.7, vQ.y * .8 + uTime * .75)).g; float e = abs(vQ.x - .5) * 2.; if(n * .5 + m * .3 + .30 < e) discard; vec3 c = mix(uHazeF * 1.05, vec3(.95, .98, 1.), smoothstep(.36, .66, n * .5 + m * .55)); c = mix(vec3(.96), c, smoothstep(.0, .14, vQ.y)); gl_FragColor = vec4(air(c, vW), 1.); }",
            {},
            { side: G.DoubleSide },
          ),
        ),
      ),
    );
    {
      let R = new G.BufferGeometry();
      (R.setAttribute(
        "position",
        new G.Float32BufferAttribute(
          [
            0, 0, -1, 0.28, 0, 0.25, -0.28, 0, 0.25, 0.2, 0, -0.4, 1.9, 0, 0.1, 0.2, 0, 0.35, -0.2, 0, -0.4, -0.2, 0, 0.35, -1.9, 0, 0.1, 1.9, 0, 0.1,
            3.3, 0, 0.8, 0.9, 0, 0.25, -1.9, 0, 0.1, -0.9, 0, 0.25, -3.3, 0, 0.8,
          ],
          3,
        ),
      ),
        (this.birds = s(
          new G.InstancedMesh(
            R,
            Ye(
              "varying vec3 vW; uniform float uTime; void main(){ vec3 p = position; float s = instanceMatrix[3].y, f = sin(uTime * 5. + s * 3.) * smoothstep(-.3, .5, sin(uTime * .5 + s)); p.y += abs(p.x) * f * .55 - abs(p.x) * abs(p.x) * .05; vec4 w = instanceMatrix * vec4(p, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",
              "varying vec3 vW; void main(){ gl_FragColor = vec4(air(vec3(.07, .06, .12), vW), 1.); }",
              {},
              { side: G.DoubleSide },
            ),
            9,
          ),
        )));
    }
    {
      let R = e ? 60 : 120,
        C = new G.InstancedBufferGeometry();
      (C.setAttribute("position", new G.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)),
        C.setIndex([0, 1, 2, 0, 2, 3]),
        C.setAttribute(
          "aR",
          new G.InstancedBufferAttribute(
            new Float32Array(R * 4).map(() => Math.random()),
            4,
          ),
        ),
        (C.instanceCount = R),
        (this.seeds = s(
          new G.Mesh(
            C,
            Ye(
              "attribute vec4 aR; uniform float uTime, uSnow; varying vec2 vQ; varying vec3 vW; void main(){ vQ = position.xy; vec3 v = mix(vec3(.9, .12, .5), vec3(.5, -.9, .3), uSnow), p = aR.xyz * vec3(26., 9., 26.) + v * uTime * (.5 + aR.w); p.xz += sin(uTime * .8 + aR.w * 30.) * .5; vec3 c = cameraPosition; p = c + mod(p - c + vec3(13., 4., 13.), vec3(26., 9., 26.)) - vec3(13., 4., 13.); vW = p; vec4 m = viewMatrix * vec4(p, 1.); m.xy += position.xy * (.012 + .022 * aR.w) * (1. + uSnow * .6); gl_Position = projectionMatrix * m; }",
              "varying vec2 vQ; varying vec3 vW; void main(){ float r = length(vQ); if(r > 1.) discard; gl_FragColor = vec4(vec3(1., .98, .86) * .96, smoothstep(1., .2, r) * .85); }",
              {},
              { transparent: !0, depthWrite: !1 },
            ),
          ),
        )),
        (this.seeds.renderOrder = 4));
    }
    let M = Qp();
    ((this.ward = s(
      new G.Mesh(
        new G.PlaneGeometry(2, 2),
        Ye(
          "varying vec2 vQ; varying vec3 vW; void main(){ vQ = position.xy; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",
          Mp +
            "varying vec2 vQ; varying vec3 vW; uniform float uOpen; uniform vec3 uWc; void main(){ vec2 q = vQ; float r = length(q); float I = sigil(q, 6., uTime * .35, 1., length(fwidth(q))); float n = texture2D(uNoise, q * .5 + uTime * .02).r; float gone = smoothstep(uOpen * 1.5 - .3, uOpen * 1.5, r + (n - .5) * .3); vec3 c = uWc * (1.5 * min(I, 1.5) + (.02 + .07 * n * n) * step(r, 1.) + 1.2 * exp(-pow((r - .965) * 40., 2.))); float ed = uOpen > 0. ? exp(-abs(r + (n - .5) * .3 - uOpen * 1.5 + .15) * 14.) : 0.; c = c * gone + uWc * ed * 3. * step(r, 1.); float a = step(r, 1.) * (.06 + min(I, 1.) * .42) * gone; gl_FragColor = vec4(c, a); }",
          { tRunes: { value: M }, uOpen: { value: 0 }, uWc: { value: L(1.15, 0.72, 0.22) } },
          {
            transparent: !0,
            depthWrite: !1,
            blending: G.CustomBlending,
            blendSrc: G.OneFactor,
            blendDst: G.OneMinusSrcAlphaFactor,
            side: G.DoubleSide,
          },
        ),
      ),
    )),
      (this.ward.renderOrder = 5),
      this.ward.scale.setScalar(14.6));
  }
  // the clearing, then open meadow, then a mouth in the trees and a long lane that snakes away through the dark wood
  px(A) { A += 30; return sn(-86, -112, A) * (Oe((A + 78) * 0.068) * 24 + Oe(A * 0.031 + 1.3) * 5); }
  half(A) { const k = sn(-108, -130, A); return (44 + 6 * Ba(A * 0.05, this.s * 3) - 20 * sn(14, 40, A)) * (1 - k) + (22 + 3 * Ba(A * 0.07, this.s + 4)) * k; }
  trail(z) { return this.px(z) + (Ba(z * 0.055, this.s) - 0.5) * (14 * sn(-26, -44, z) * (1 - sn(-106, -124, z)) + 3 * sn(-106, -124, z)); }
  // the clearing is flat; past its edge the forest floor rolls up into low wooded hills on every side
  height(A, e) {
    let i = xQ(Ms(A - this.px(e)) - this.half(e), -196 - e, e - 35);
    if (i < 0) return -dip(A, e);
    let s = this.s;
    return sn(0, 14, i) * 1.8 + To(A * 0.07, e * 0.07 + s) * 3.4 * sn(0, 12, i) + sn(10, 70, i) * (9 + 9 * To(A * 0.02 + 5, e * 0.02 + s));
  }
  build(A, e) {
    let t = (this.R = vp(A * 7 + 3)),
      i = this.geo,
      s = i.attributes.position,
      o = i.attributes.normal;
    ((this.L = e), (this.s = t(20)), (this.p0 = 0), (this.p0 = Oe(this.s) * 8 + Oe(this.s * 2.3) * 9));
    let r = (2 * Fp) / vi,
      a = CQ / Rs,
      c = 0,
      h = new Float32Array((vi + 1) * (Rs + 1));
    this.cx = (C) => this.px(bl - C * a);
    for (let C = 0; C <= Rs; C++) {
      let D = bl - C * a,
        P = this.px(D);
      for (let T = 0; T <= vi; T++, c++) {
        let b = (T / vi) * 2 - 1,
          S = P + (b * 0.55 + b * b * b * 0.45) * Fp;
        ((h[c] = this.height(S, D)), s.setXYZ(c, S, h[c], D));
      }
    }
    c = 0;
    for (let C = 0; C <= Rs; C++)
      for (let D = 0; D <= vi; D++, c++) {
        let P = s.getX(c),
          T = s.getZ(c),
          b = 0.7,
          S = this.height(P - b, T) - this.height(P + b, T),
          O = this.height(P, T - b) - this.height(P, T + b),
          k = Rp(S, 2 * b, O);
        o.setXYZ(c, S / k, (2 * b) / k, O / k);
      }
    s.needsUpdate = o.needsUpdate = !0;
    let { MW: l, MH: f, md: g } = this,
      u = this.uM.uMR.value;
    (u.set(-56, 40, 112, -240), (this.shade = []));
    let B = new G.Matrix4(),
      w = new G.Quaternion(),
      d = new G.Euler(),
      E = L(1, 1, 1),
      p = L(0, 0, 0);
    this.solid = [];
    let x = 0,
      y = 0,
      I = (C, D, P, T, b, S, O, k, X, z = X, sA = X) => C.setMatrixAt(D, B.compose(p.set(P, T, b), w.setFromEuler(d.set(S, O, k)), E.set(X, z, sA)));
    this.plan = []; { const far = (X, Z, d) => this.plan.every((q) => Rp(q.x - X, q.z - Z) > d), add = (k, X, Z, S, solid) => { this.plan.push({ k, x: X, z: Z, y: this.height(X, Z) - 0.12, s: S, r: t(6.28) }); this.shade.push([X + 1.2 * S, Z - 0.8 * S, (k ? 2.6 : 3.4) * S]); if (solid) this.solid.push({ x: X, z: Z, r: 0.55 * S }); };
      // great oaks shoulder to shoulder round the clearing, then more of them behind
      const out = (X, Z) => Ms(X - this.px(Z)) - this.half(Z);
      for (let n = 0, w = 0; n < 60 && w++ < 4e3;) { let Z = t(-97, 36), D = t() < 0.5 ? -1 : 1, X = D * (this.half(Z) + t(0.5, 6)); if (Z > 26 && t() < 0.7) { X = t(-34, 34); Z = 36 + t(0, 5); } if (!far(X, Z, 6.2)) continue; add(0, X, Z, t(1.15, 1.75), 1); n++; }
      for (let n = 0, w = 0; n < 78 && w++ < 4e3;) { let Z = t(-98, 66), X = t(-86, 86), i = xQ(out(X, Z), Z - 35); if (i < 7 || i > 44 || !far(X, Z, 6.6)) continue; add(0, X, Z, t(1.3, 2.1)); n++; }
      // the dark wood: a thick wall of crooked trees on both sides of the lane, leaning in
      for (let k = 0; k < 2; k++) for (let q = -103; q > -202; q -= 3.3) for (let D of [-1, 1]) { let Z = q + t(-1, 1) - k * 1.6, X = this.px(Z) + D * (this.half(Z) + (k ? t(4.5, 8) : t(-0.4, 1.8))); if (!far(X, Z, 3.1)) continue; add(1, X, Z, t(1.0, 1.7), k ? 0 : 1); }
      // a few stand in the lane itself, so nobody can run straight through
      for (let n = 0, w = 0; n < 6 && w++ < 2e3;) { let Z = t(-188, -120), X = this.px(Z) + t(-1, 1) * (this.half(Z) - 3); if (Ms(X - this.trail(Z)) < 6.5 || !far(X, Z, 5.5) || this.plan.some((q) => q.in && Ms(q.z - Z) < 7)) continue; add(1, X, Z, t(0.8, 1.1), 1); this.plan[this.plan.length - 1].in = 1; n++; }
      for (let n = 0, w = 0; n < 100 && w++ < 6e3;) { let Z = t(-216, -100), X = this.px(Z) + t(-62, 62); if (xQ(out(X, Z), -196 - Z) < 5 || !far(X, Z, 6)) continue; add(1, X, Z, t(1.3, 2.3)); n++; } }
    for (; x < this.NT && y++ < 4e3;) { let C = t(74, -225), b = t(-100, 100), i = xQ(Ms(b - this.px(C)) - this.half(C), -196 - C, C - 35); if (i < 34) continue; let X = t(1.2, 2.1); I(this.trees, x++, b, this.height(b, C) - 0.15, C, 0, t(6.28), 0, X, X * t(1, 1.4)); }
    this.trees.count = x; this.trees.instanceMatrix.needsUpdate = !0;
    for (let C = 0; C < this.NR; C++) {
      let D = t(30, -195),
        P = t() < 0.5 ? -1 : 1,
        T = C % 5 === 0,
        b = T ? t(-2, 8) : t(-7, 12),
        S = T ? t(1.2, 2.9) : t(0.2, 0.8),
        O = this.px(D) + P * (this.half(D) + b);
      (I(this.rocks, C, O, this.height(O, D) + S * 0.12, D, t(0.4), t(6.28), t(0.4), S * t(0.8, 1.3), S * t(0.7, 1.2), S),
        b < 1 && S > 0.5 && (this.solid.push({ x: O, z: D, r: S * 0.95 }), this.shade.push([O + S * 0.5, D - S * 0.3, S * 1.5])));
    }
    [[-35.6, 5, 2.6, 3.4], [-36.4, 9.5, 2.2, 2.6], [-35.4, 1.2, 2.2, 2.4], [-38.5, 5.5, 3.4, 5.0], [-38, 10.6, 2.6, 3.2], [-38, .2, 2.6, 3.4], [-34.2, 8.6, 1.2, 1.1], [-34.0, 2.0, 1.2, 1.2]].forEach(([X, Z, S, H], k) => { I(this.rocks, this.NR - 1 - k, X, H * .30, Z, .1 * k, k * 1.7, 0, S, H * .92, S); this.solid.push({ x: X, z: Z, r: S * .9 }); });
    this.rocks.instanceMatrix.needsUpdate = !0;
    for (let C = 0; C < 16; C++) {
      let D = C < 6 ? -24 - 24 * (C >> 1) + t(-2, 2) : -102 - 17 * ((C - 6) >> 1) + t(-3, 3),
        P = C % 2 ? 1 : -1,
        T = this.px(D) + P * (this.half(D) - t(0.5, 3)),
        b = t() < 0.38,
        S = t(0.7, 1);
      (I(this.ruins, C, T, b ? 0.7 * S : t(-0.6, 1.6) * S, D, b ? 1.5 : t(-0.1, 0.1), t(6.28), b ? 0 : t(-0.12, 0.12), S),
        this.solid.push({ x: T, z: D, r: 1.3 * S }),
        this.shade.push([T + 1.1, D - 0.7, 2.1]));
    }
    this.ruins.instanceMatrix.needsUpdate = !0;
    
    for (let C = 0; C < f; C++) {
      let D = u.y + ((C + 0.5) / f) * u.w,
        P = this.px(D),
        T = this.trail(D) - this.px(D);
      for (let b = 0; b < l; b++) {
        let S = u.x + ((b + 0.5) / l) * u.z,
          O = (C * l + b) * 4,
          k = 0;
        for (let [sA, fA, EA] of this.shade) {
          let OA = (sA - S) ** 2 + (fA - D) ** 2;
          OA < EA * EA && (k = xQ(k, 1 - sn(0.35, 1, Math.sqrt(OA) / EA)));
        }
        let X = this.height(S, D);
        ((g[O] = k * 255), (g[O + 1] = (1 - sn(0.7, 2.7, Ms(S - P - T) * (D < -30 ? 0.42 : 0.72))) * 255 * (D < -26 ? 1 : 0)), (g[O + 2] = da(X / 12) * 255));
        let z = Ms(this.height(S + 0.6, D) - X);
        g[O + 3] = z > 0.75 || X > 11.5 || dip(S, D) > 0.12 ? 255 : 0;
      }
    }
    (this.base = g.slice()), (this.map.needsUpdate = !0);
    let M = (C, D, P, T, b = 1, S = 0) => {
        (C.position.set(D, P, T), C.scale.setScalar(b), (C.rotation.y = S));
      },
      R = this.px(-e);
    ((this.gate = L(this.px(-196), 0, -196)), (this.exit = L(this.px(-122), 0, -122)), (this.back = L(0, 0, 36)), this.spans.forEach((C) => (C.visible = !1)), (this.ward.visible = !1), (this.falls[1].visible = !1), this.falls[0].position.set(-33.1, 2.5, 5.2), this.falls[0].scale.set(3.4, 5.6, 1), (this.falls[0].rotation.y = 1.5),
      (this.fly = Array.from({ length: 9 }, (C, D) => ({
        a: t(6.28),
        r: t(14, 40),
        y: t(16, 38),
        z: -e * t(0.3, 1.3),
        s: t(0.35, 0.9),
        v: t(0.1, 0.2),
      }))));
  }
  hold(A, e) {
    let t = this.px(A.z),
      i = this.half(A.z) - e - 0.3;
    A.x = da(A.x, t - i, t + i);
    for (let s of this.solid) {
      let o = A.x - s.x,
        r = A.z - s.z,
        a = s.r + e,
        c = o * o + r * r;
      if (c < a * a && c > 1e-6) {
        let h = a / Math.sqrt(c);
        ((A.x = s.x + o * h), (A.z = s.z + r * h));
      }
    }
    return A;
  }
  update(A, e, t) {
    let i = L(0, 0, -1).applyQuaternion(e.quaternion);
    ((() => { const T = this.tiles ||= [new Tiles(this.grass, this.gspan, 9), new Tiles(this.grassF, this.gspan * 2.35, 11), new Tiles(this.flowers, this.gspan, 7), ...(this.woods?.fern ? [new Tiles(this.woods.fern, this.gspan, 6)] : [])]; this.later = () => { const G0 = this.uC.uGk, to = (this.gk ?? 1) * (this.indoors ? .5 : 1); G0.value += (to - G0.value) * Math.min(1, A * 1.2); const P = planes(e), c = this.uC.uCam.value; T.forEach((t, k) => t.update(P, c.x, c.y, this.uC.uGk.value, e.position, min2(k, 2))); }; const l = Math.hypot(i.x, i.z) || 1; this.uC.uCam.value.set(e.position.x + i.x / l * this.gspan * 0.32, e.position.z + i.z / l * this.gspan * 0.32); })(),
      this.later(), this.uC.uNear.value.set(e.position.x + i.x * 4.5, e.position.z + i.z * 4.5),
      t?.forEach((c, h) => {
        h < 4 && this.uC.uFoot.value[h].copy(c);
      }));
    let s = new G.Matrix4(),
      o = new G.Quaternion(),
      r = new G.Euler(),
      a = L(1, 1, 1);
    (this.fly.forEach((c, h) => {
      ((c.a += c.v * A),
        r.set(0, -c.a - Fi / 2 - Fi / 2, 0.25),
        s.compose(L(this.gate.x * 0.5 + Tt(c.a) * c.r, c.y + Oe(c.a * 3) * 2, c.z + Oe(c.a) * c.r), o.setFromEuler(r), a.setScalar(c.s)),
        this.birds.setMatrixAt(h, s));
    }),
      (this.birds.instanceMatrix.needsUpdate = !0));
  }
};
var Ea = ["Fire", "Void", "Storm", "Blood", "Light", "Rot"],
  Hn = [1, 3, 2, 0, 4, 5],
  yn = [
    [1.8, 0.78, 0.12],
    [0.95, 0.36, 1.8],
    [0.5, 0.78, 2],
    [1.6, 0.12, 0.2],
    [1.7, 1.25, 0.45],
    [0.62, 1.35, 0.14],
  ],
  yp = {
    0: [
      [0.62, 0.02, 0.07],
      [1.5, 0.16, 0.24],
    ],
    1: [
      [1, 0.36, 0.02],
      [1.36, 0.98, 0.2],
    ],
    2: [
      [0.1, 0.16, 0.8],
      [0.5, 0.9, 1.9],
    ],
    3: [
      [0.24, 0.05, 0.52],
      [1, 0.42, 1.8],
    ],
    4: [
      [0.95, 0.6, 0.16],
      [1.6, 1.35, 0.7],
    ],
    5: [
      [0.12, 0.34, 0.04],
      [0.72, 1.35, 0.16],
    ],
  };
var Fs = {
  "00": "Pyre",
  11: "Crush",
  22: "Volley",
  33: "Red Thorns",
  44: "Seven Spears",
  55: "Blight",
  "01": "Black Sun",
  "02": "Firestorm",
  "03": "Boil",
  "04": "Sunfall",
  "05": "Marsh Gas",
  12: "Cage",
  13: "Siphon",
  14: "Eclipse",
  15: "The Rift",
  23: "Conductor",
  24: "Verdict",
  25: "Hive",
  34: "Stigmata",
  35: "Blister",
  45: "Bloom",
};
var Vu = {
  fist: {
    s: 2.0791175201535226,
    n: 10660,
    p: HANDS.b29,
    N: HANDS.b30,
    c: HANDS.b31,
    i: HANDS.b32,
  },
  palm: {
    s: 2.329458713531494,
    n: 9622,
    p: HANDS.b33,
    N: HANDS.b34,
    c: HANDS.b35,
    i: HANDS.b36,
  },
};
var { sin: xa, cos: vQ, PI: Ps, min: ti, max: Sn, abs: FQ } = Math,
  Tl = (n) => Uint8Array.from(atob(n), (A) => A.charCodeAt(0)).buffer,
  Sp = (n) => {
    let A = new G.BufferGeometry(),
      e = new Int16Array(Tl(n.p)),
      t = new Float32Array(e.length);
    for (let i = 0; i < e.length; i++) t[i] = (e[i] / 32767) * n.s;
    return (
      A.setAttribute("position", new G.BufferAttribute(t, 3)),
      A.setAttribute("normal", new G.BufferAttribute(new Int8Array(Tl(n.N)), 3, !0)),
      A.setAttribute("aC", new G.BufferAttribute(new Uint8Array(Tl(n.c)), 4, !0)),
      A.setIndex(new G.BufferAttribute(new Uint16Array(Tl(n.i)), 1)),
      A
    );
  },
  PQ =
    "attribute vec4 aC; varying vec3 vN, vW, vO; varying vec4 vC; void main(){ vO = position; vC = aC; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",
  Up = `uniform vec3 uOP, uOC; vec3 near(vec3 alb, vec3 N, float ao, float b){ vec3 V = normalize(cameraPosition - vW); vec3 Ld = normalize(uSunD + V * .25); float l = smoothstep(-.12, .62, dot(N, Ld) + (b - .5) * .30) * mix(.55, 1., ao); vec3 c = alb * mix(uShadeC * vec3(1.02, .80, .80) * 1.05, uSunC * 1.08, l) * mix(.42, 1., ao); vec3 L = uOP - vW; float d = length(L); float g = max(dot(N, L / d), 0.) * .8 + .2; c += alb * uOC * g / (1. + d * d * 6.); c += (uHazeF * .35 + .06) * pow(1. - max(dot(N, V), 0.), 3.) * ao; c += alb * spell(vW, N) * .5; c *= 1. - uDark * .25; return mix(c, c * .5 + dot(c, vec3(.33)) * uTint.rgb, uTint.w * .5); }
`,
  HQ =
    `varying vec3 vN, vW, vO; varying vec4 vC;
` +
    Up +
    `void main(){ vec3 N = normalize(vN); vec4 n = texture2D(uNoise, vO.xy * .55 + vO.z * .4), m = texture2D(uNoise, vO.zy * 1.9 + vO.x); float ao = vC.r; vec3 skin = mix(vec3(.74, .42, .25), vec3(.95, .69, .46), smoothstep(.30, .85, ao * .7 + n.r * .4)); skin = mix(skin, vec3(.74, .34, .22), smoothstep(.75, .35, ao) * .5); skin = mix(skin, vec3(1.0, .78, .62), vC.b * .75);
  vec3 lea = mix(vec3(.24, .13, .09), vec3(.55, .34, .20), smoothstep(.45, .95, ao) * .75 + n.g * .3) * (.82 + .35 * m.r); vec3 c = near(mix(skin, lea, vC.g), N, ao, n.r * .6 + m.g * .4); gl_FragColor = vec4(min(c, vec3(1.4)), 1.); }`,
  yQ =
    "attribute vec2 aM; varying vec3 vN, vW, vO; varying vec2 vM; void main(){ vO = position; vM = aM; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",
  SQ =
    `varying vec3 vN, vW, vO; varying vec2 vM; uniform vec3 uHot; uniform float uHeat;
` +
    Up +
    `void main(){ vec3 N = normalize(vN), V = normalize(cameraPosition - vW); vec4 n = texture2D(uNoise, vO.xy * .62 + vO.z * .5), m = texture2D(uNoise, vec2(vO.x * 1.6 + vO.z * 1.3, vO.y * .5)); vec3 a; float ao = vM.y;
  if(vM.x < .5){ a = mix(vec3(.34, .38, .43), vec3(.70, .73, .75), smoothstep(.28, .72, m.r * .6 + n.g * .5)); vec4 fr = texture2D(uNoise, vO.xy * 2.1 + vO.z * 1.7); float ru = smoothstep(.62, .74, n.r * .52 + fr.g * .30 + (1. - ao) * .5) * .8; a = mix(a, mix(vec3(.36, .18, .11), vec3(.62, .34, .19), fr.r), ru * .9); float sc = smoothstep(.02, .0, abs(m.g - .5)); a = mix(a, vec3(.95), sc * .35); }
  else if(vM.x > 2.5){ a = mix(vec3(.50, .26, .12), vec3(.98, .66, .34), smoothstep(.25, .8, texture2D(uNoise, vec2(vO.x * .35, vO.y * 2.2 + vO.z * 2.2)).r * .7 + n.g * .3)); a *= .72 + .28 * ao; } else if(vM.x < 1.5){ a = mix(vec3(.30, .15, .08), vec3(.70, .42, .20), smoothstep(.3, 1., ao) * .7 + n.g * .3); } else a = mix(vec3(.42, .46, .50), vec3(.92, .94, .95), ao);
  vec3 c = near(a, normalize(N + (vec3(m.r, n.r, n.g) - .5) * .28), ao, n.g); if(vM.x != 1. && vM.x < 2.5){ vec3 H = normalize(V + uSunD); c += uSunC * smoothstep(.90, .985, max(dot(N, H), 0.)) * .45; } float cr = smoothstep(.055, .0, abs(n.r - .5)) + smoothstep(.04, .0, abs(m.g - .52)) * .7; float up = smoothstep(.2, 1.4, vO.y); c += uHot * uHeat * up * (cr * 1.6 + .25 + pow(1. - max(dot(N, V), 0.), 2.) * .9); gl_FragColor = vec4(c, 1.); }`;
function UQ() { return MALLET({ Ri, L }); }
var bQ = `uniform vec3 uA, uB, uA2, uB2; uniform float uOn, uFl; uniform int uKa, uKb; varying vec3 vN, vW, vO; vec2 W2(int k, vec3 p, float t){ // x: heat, y: spark
    vec4 a = texture2D(uNoise, p.xy * .42 + p.z * .3 + t * vec2(.05, -.13)), b = texture2D(uNoise, p.yz * .8 - t * vec2(.11, .04) + a.r * .4); if(k == 1) return vec2(smoothstep(.35, .8, a.r * .55 + b.g * .55), smoothstep(.12, .0, abs(b.r - .5)));
    if(k == 2){ float c = smoothstep(.035, .0, abs(b.r - .5)) + smoothstep(.03, .0, abs(a.g - .5)); return vec2(.25 + .25 * a.r + c * .5, c); } if(k == 3){ float r = length(p.xy); float s = texture2D(uNoise, vec2(atan(p.y, p.x) / 6.283 + r * .5 - t * .16, r * .5)).r; return vec2(s * smoothstep(.2, .6, r) * 1.2, step(r, .34) * -1.); }
    if(k == 0){ return vec2(smoothstep(.3, .7, a.r) * .7, smoothstep(.70, .85, b.r)); } if(k == 4){ float r = texture2D(uNoise, vec2(atan(p.y, p.x) / 6.283 * 2., t * .1)).b; return vec2(.6 + .5 * r * (1. - length(p.xy)), smoothstep(.5, .0, length(p.xy))); } return vec2(smoothstep(.38, .75, b.g) * .85, smoothstep(.76, .84, a.g)); }
  void main(){ vec3 N = normalize(vN), V = normalize(cameraPosition - vW); float f = max(dot(N, V), 0.), rim = 1. - f; float t = uTime; vec3 q = vO - V * .0; vec2 a = W2(uKa, q * 1.1, t), b = W2(uKb, q.yzx * 1.1 + 3., t * 1.1); vec3 ca = mix(uA * .55, uA2, clamp(a.x, 0., 1.)) + max(a.y, 0.) * uA2 * .45, cb = mix(uB * .55, uB2, clamp(b.x, 0., 1.)) + max(b.y, 0.) * uB2 * .45; if(a.y < 0.) ca = vec3(.015, .0, .03); if(b.y < 0. && uKa != uKb) cb = vec3(.015, .0, .03);
    float sw = .49 + (texture2D(uNoise, q.xy * .30 + vec2(sin(t * .7), cos(t * .6)) * .12).r - .5) * .42 + q.y * .30 * cos(t * .35) + q.x * .30 * sin(t * .35); float m = uKa == uKb ? 0. : smoothstep(.44, .54, sw); vec3 c = mix(ca, cb, m); c += (uKa == uKb ? 0. : 1.) * exp(-pow((sw - .49) * 22., 2.)) * vec3(1.2); c += vec3(1.2, 1.1, 1.) * pow(f, 9.) * .55 * (uKa == 3 && uKb == 3 ? .0 : 1.); vec3 rc = mix(uA2, uB2, .5 + .5 * q.y); c = mix(c, rc * 1.35, smoothstep(.55, .95, rim)); vec3 H = normalize(normalize(vec3(-.4, .9, .3)) + V); c += vec3(1.) * smoothstep(.965, .985, dot(N, H)) * .9; c += vec3(.8) * smoothstep(.0, .03, .05 - abs(length((N - V * f).xy - vec2(.2, .62)) - .12)) * 0.; gl_FragColor = vec4(c * uOn + uFl, 1.); }`,
  GQ =
    "uniform vec3 uA2, uB2; uniform float uOn; varying vec2 vQ; void main(){ float r = length(vQ), a = atan(vQ.y, vQ.x) / 6.283; float n = texture2D(uNoise, vec2(a * 2., uTime * .12 - r * .3)).r, n2 = texture2D(uNoise, vec2(a * 3. + .5, uTime * .2 - r * .5)).g; float g = pow(max(1. - r, 0.), 2.6) * .55 + smoothstep(.20 + n * .5, .24, r) * smoothstep(.54, .72, n2) * pow(max(1. - r, 0.), 1.5) * .8; vec3 c = mix(uA2, uB2, n) * g * uOn; gl_FragColor = vec4(c, g * .25 * uOn); }",
  kl = class {
    constructor(A) {
      this.cam = A;
      let e = (this.scene = new G.Scene());
      this.view = new G.PerspectiveCamera(50, 1, 0.05, 30);
      let t = (this.oc = { uOP: { value: L(0, 0, 0) }, uOC: { value: L(1, 0.5, 0.1) } }),
        i = Ye(PQ, HQ, t);
      this.iron = Ye(yQ, SQ, { ...t, uHot: { value: L(1, 0.4, 0.1) }, uHeat: { value: 0 } });
      let s = (this.L = new G.Group()),
        o = (this.R = new G.Group());
      e.add(s, o);
      let r = (h, ...l) =>
        l.forEach((f) => {
          ((f.frustumCulled = !1), h.add(f));
        });
      (r(s, new G.Mesh(Sp(Vu.fist), i), new G.Mesh(UQ(), this.iron)), r(o, new G.Mesh(Sp(Vu.palm), i)));
      let a = (h, l, f, g, u) => {
        let B = L(...h),
          w = L(...l)
            .sub(B)
            .normalize(),
          d = new G.CylinderGeometry(g, f, 4, 20, 1, !0).translate(0, 1.85, 0),
          E = d.attributes.position.count,
          p = new Float32Array(E * 4);
        for (let x = 0; x < E; x++) p.set([0.85, u, 0, 0], x * 4);
        return (
          d.setAttribute("aC", new G.BufferAttribute(p, 4)),
          d.applyQuaternion(new G.Quaternion().setFromUnitVectors(L(0, 1, 0), w)).translate(...l),
          new G.Mesh(d, i)
        );
      };
      (r(s, a([-0.46, -0.42, 0.34], [-0.95, -1.75, 1.25], 0.37, 0.6, 1)), r(o, a([0.03, -0.09, 0.6], [0.35, -0.85, 2], 0.322, 0.52, 0)));
      let c = (this.ou = {
        uA: { value: L(1, 1, 1) },
        uB: { value: L(1, 1, 1) },
        uA2: { value: L(1, 1, 1) },
        uB2: { value: L(1, 1, 1) },
        uOn: { value: 1 },
        uFl: { value: 0 },
        uKa: { value: 1 },
        uKb: { value: 1 },
      });
      ((this.orb = new G.Mesh(
        new G.SphereGeometry(1, 40, 28),
        Ye(
          "varying vec3 vN, vW, vO; void main(){ vO = position; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",
          bQ,
          c,
        ),
      )),
        (this.halo = new G.Mesh(
          new G.PlaneGeometry(2, 2),
          Ye(
            "varying vec2 vQ; void main(){ vQ = position.xy; vec4 m = viewMatrix * modelMatrix * vec4(0., 0., 0., 1.); float s = length(modelMatrix[0].xyz); m.xy += position.xy * s; gl_Position = projectionMatrix * m; }",
            GQ,
            c,
            { transparent: !0, depthWrite: !1, blending: G.CustomBlending, blendSrc: G.OneFactor, blendDst: G.OneMinusSrcAlphaFactor },
          ),
        )),
        (this.halo.renderOrder = 3),
        r(o, this.orb),
        r(e, this.halo),
        (this.sw = { t: 9, d: 1, k: 0 }),
        (this.th = 9),
        (this.raise = 0),
        (this.orbS = 1),
        (this.size = 1),
        (this.bob = 0),
        (this.sway = L(0, 0, 0)),
        (this.rec = 0),
        (this.hit = 0));
    }
    weather(A, e, t) {
      ((A = Hn[A]), (e = Hn[e]));
      let i = this.ou,
        s = (o, r, a) => o.value.set(...r).multiplyScalar(a);
      (s(i.uA, t[A][0], 1),
        s(i.uA2, t[A][1], 1),
        s(i.uB, t[e][0], 1),
        s(i.uB2, t[e][1], 1),
        (i.uKa.value = A),
        (i.uKb.value = e),
        this.oc.uOC.value
          .set(...t[A][1])
          .add(L(...t[e][1]))
          .multiplyScalar(0.55),
        this.iron.uniforms.uHot.value.copy(this.oc.uOC.value));
    }
    palmW(A) {
      let e = this.orb.getWorldPosition(A || L(0, 0, 0));
      return this.out(e);
    }
    out(A) {
      let e = A.clone().applyMatrix4(this.view.matrixWorldInverse),
        t = Math.tan((this.cam.fov * Ps) / 360) / Math.tan((this.view.fov * Ps) / 360);
      return ((e.x *= t), (e.y *= t), e.multiplyScalar(0.52), e.applyMatrix4(this.cam.matrixWorld));
    }
    headW() {
      return this.out(L(0, 2.2, 0).applyMatrix4(this.L.matrixWorld));
    }
    update(A, e) {
      let t = this.view,
        i = this.cam.aspect;
      ((t.aspect = i),
        (t.fov = i < 0.8 ? 56 : 44),
        t.position.copy(this.cam.position),
        t.quaternion.copy(this.cam.quaternion),
        t.updateProjectionMatrix(),
        t.updateMatrixWorld(),
        (this.L.matrixAutoUpdate = this.R.matrixAutoUpdate = !0));
      let s = Math.tan((t.fov * Ps) / 360) * i,
        o = ti(s / 0.27, 2.3),
        r = NA.uTime.value;
      this.bob += e.speed * A * 1.55;
      let a = xa(this.bob) * ti(1, e.speed / 5),
        c = FQ(vQ(this.bob)) * ti(1, e.speed / 5),
        h = 1 - Math.exp(-A * 9);
      ((this.sway.x += (e.yawV * 0.035 - this.sway.x) * h), (this.sway.y += (e.pitV * 0.035 - this.sway.y) * h));
      let l = (this.zs = Sn(0.7, ti(1, o * 0.8))),
        f = ti(1.3, 0.44 * o),
        g = xa(r * 1.4) * 0.018,
        u = this.sw;
      ((u.t += A), (this.rec *= Math.exp(-A * 7)), (this.hit *= Math.exp(-A * 9)));
      let B = [-f - 0.06, -0.78 - 0.2 * l + g, -2.55],
        w = [0.1, 0.1, 0.1],
        d = (k, X, z) => k.map((sA, fA) => sA + (X[fA] - sA) * z),
        E = u.t / u.d,
        p = [
          [-f * 0.55, -0.35, -2.2],
          [0.75, 0.1, 0.35],
        ],
        x = [
          [-0.12, -1.25, -2.7],
          [-1.45, 0, -0.1],
        ],
        y = [
          [-f * 1.25, -0.55, -2.2],
          [0.35, 0.5, 0.95],
        ],
        I = [
          [f * 0.85, -0.95, -2.4],
          [-0.75, -0.35, -1.55],
        ],
        M = [
          [f * 0.7, -0.5, -2.1],
          [0.4, -0.7, -0.85],
        ],
        R = [
          [-f * 1, -1.05, -2.4],
          [-0.65, 0.5, 1.25],
        ],
        C = (k) => k * k * (3 - 2 * k),
        D = (k, X) => ti(1, Sn(0, (E - k) / (X - k)));
      if ((this.raise > 0 && ((B = d(B, p[0], C(this.raise))), (w = d(w, p[1], C(this.raise)))), E < 1)) {
        let [k, X] = u.k === 2 ? [p, x] : u.k ? [M, R] : [y, I],
          z = C(D(0, 0.22)),
          sA = 1 - (1 - D(0.22, 0.42)) ** 3,
          fA = C(D(0.58, 1));
        ((B = d(d(d(B, k[0], z), X[0], sA), B, fA)), (w = d(d(d(w, k[1], z), X[1], sA), w, fA)));
      }
      (this.L.position.set(B[0] + a * 0.035 - this.sway.x, B[1] - c * 0.05 + this.sway.y - this.hit * 0.12, B[2]).applyMatrix4(t.matrixWorld),
        this.L.quaternion
          .setFromEuler(new G.Euler(w[0] + this.sway.y * 0.3, w[1], w[2] + a * 0.02 + this.sway.x * 0.5, "YXZ"))
          .premultiply(t.quaternion),
        this.L.scale.setScalar(0.5 * l),
        (this.th += A));
      let P = this.th < 0.5 ? Math.sin(ti(1, this.th / 0.5) ** 0.45 * Ps) : 0,
        T = e.charge || 0,
        b = T * 0.012 * (xa(r * 61) + xa(r * 47));
      (this.R.position
        .set(
          f * (o < 1 ? 0.8 : 0.98) - P * 0.22 * ti(1, f) - a * 0.035 - this.sway.x + b,
          -0.8 - c * 0.05 + this.sway.y + g * 1.3 + P * 0.34 - this.hit * 0.12 + T * 0.05,
          -2.25 - P * 0.75,
        )
        .applyMatrix4(t.matrixWorld),
        this.R.quaternion.setFromEuler(new G.Euler(0.52 + P * 0.75, 0.52 - P * 0.25, -0.12 + a * 0.02, "YXZ")).premultiply(t.quaternion),
        this.R.scale.setScalar(0.52 * l),
        (this.orbS += ((e.ready ? 1 : 0) - this.orbS) * (1 - Math.exp(-A * (e.ready ? 13 : 60)))));
      let S = Sn(1e-4, this.orbS * (0.5 + 0.2 * T + 0.012 * xa(r * 3)));
      (this.orb.position.set(0.02 + b, 0.5 + 0.1 * T, -0.12),
        this.orb.scale.setScalar(S),
        this.orb.rotation.set(r * 0.15, r * 0.25, 0),
        this.R.updateMatrixWorld(),
        this.L.updateMatrixWorld(),
        this.orb.getWorldPosition(this.halo.position),
        this.halo.scale.setScalar(Sn(1e-4, S * 0.52 * l * (2.6 + 0.8 * T))),
        this.halo.updateMatrixWorld(),
        (this.ou.uFl.value = Sn(0, e.pulse || 0)),
        this.oc.uOP.value.copy(this.halo.position),
        (this.ou.uOn.value = 1 + T * 0.35));
      let O = ti(1, this.orbS);
      (this.oc.uOC.value.setLength(Sn(0.01, 0.75 * O * (1 + T))),
        (this.iron.uniforms.uHeat.value += ((e.heat || 0) - this.iron.uniforms.uHeat.value) * h));
    }
  };
var { sin: ht, cos: Pi, PI: Oo, min: TQ, max: Yo, abs: Ss, hypot: Hs, atan2: bp, random: Da } = Math,
  ys = 9,
  ii = (n, A = 0, e = 1) => (n < A ? A : n > e ? e : n),
  Yl = (n, A, e) => n + (A - n) * e,
  kQ = (n) => n * n * (3 - 2 * n),
  ye = (n, A) => n + Da() * (A - n),
  de = [0.23, 0.2, 0.3],
  xt = [0.3, 0.21, 0.22],
  bs = [0.93, 0.87, 0.74],
  Us = [0.8, 0.2, 0.12],
  Ol = [9, 9, 9],
  Gs = [0.4, 0.42, 0.48],
  Xu = class {
    constructor() {
      this.P = [];
    }
    add(A, e, t, i = 0) {
      e = e.index ? e : ga(e, 0.001);
      for (let a of Object.keys(e.attributes)) a !== "position" && a !== "normal" && e.deleteAttribute(a);
      let s = e.attributes.position.count,
        o = new Float32Array(s * 3),
        r = new Float32Array(s * 2);
      for (let a = 0; a < s; a++) (o.set(t, a * 3), (r[a * 2] = A), (r[a * 2 + 1] = i));
      return (e.setAttribute("aCol", new G.BufferAttribute(o, 3)), e.setAttribute("aB", new G.BufferAttribute(r, 2)), this.P.push(e), this);
    }
    done() {
      return Ri(this.P);
    }
  },
  me = (n, A, e, t, i = 0.38, s = 2) => {
    let o = ko(1, s, i, t);
    o.deleteAttribute("aK");
    let r = ga(o.deleteAttribute("normal") && o, 0.001);
    return (r.scale(n, A, e), r.computeVertexNormals(), r);
  },
  JA = (n, A = 0, e = 0, t = 0, i = 0, s = 0, o = 0) =>
    n.applyMatrix4(new G.Matrix4().compose(L(A, e, t), new G.Quaternion().setFromEuler(new G.Euler(i, s, o)), L(1, 1, 1))),
  Ca = (n, A, e = 6) => new G.ConeGeometry(n, A, e),
  on = (n, A, e) => {
    let t = new G.BoxGeometry(n, A, e, 2, 2, 1),
      i = t.attributes.position;
    for (let s = 0; s < i.count; s++) i.setXYZ(s, i.getX(s) * (1 + ht(i.getY(s) * 9) * 0.03), i.getY(s), i.getZ(s));
    return t;
  };
function No(n, A, e, t, i = {}) {
  let s = i.y || 0,
    o = i.z || 0,
    r = new G.SphereGeometry(1, 18, 14),
    a = r.attributes.position;
  for (let c = 0; c < a.count; c++) {
    let h = a.getX(c),
      l = a.getY(c),
      f = a.getZ(c),
      g = (l + 1) / 2,
      u = i.long ? 0.42 + 0.58 * g ** 0.8 : 0.72 + 0.28 * ht(g * 3);
    h *= u;
    let B = l > 0.1 && l < 0.42 ? 0.12 : 0;
    ((f = f > 0 ? f * 0.42 + B * (1 - Ss(h)) + (Ss(h) < 0.16 && l < 0.2 && l > -0.5 ? 0.14 : 0) : f * 0.25), a.setXYZ(c, h * e, l * t, f * e));
  }
  (r.computeVertexNormals(), n.add(A, JA(r, 0, s, o), bs, 1));
  for (let c of [-1, 1])
    (n.add(
      A,
      JA(
        new G.SphereGeometry(1, 10, 8).scale(e * 0.235, t * 0.13, e * 0.1),
        c * e * 0.4,
        s + t * 0.02,
        o + e * 0.37,
        0,
        c * 0.3,
        c * (i.sad ? -0.35 : 0.35),
      ),
      [0.05, 0.03, 0.06],
      1,
    ),
      n.add(A, JA(new G.SphereGeometry(1, 8, 6).scale(e * 0.165, t * 0.1, e * 0.09), c * e * 0.4, s + t * 0.02, o + e * 0.43, 0, 0, c * 0.3), Ol, 1),
      n.add(A, JA(on(e * 0.1, t * 0.55, e * 0.05), c * e * 0.4, s - t * 0.42, o + e * 0.28, 0.25, c * 0.45, 0), Us, 1));
  n.add(A, JA(on(e * 0.62, t * 0.07, e * 0.08), 0, s - t * 0.58, o + e * 0.33, 0.3), [0.05, 0.03, 0.06], 1);
  for (let c of [-1, 1])
    n.add(
      A,
      JA(on(e * 0.55, t * 0.1, e * 0.16), c * e * 0.36, s + t * 0.24, o + e * 0.4, 0, c * 0.3, c * (i.sad ? -0.28 : 0.28)),
      [0.7, 0.6, 0.48],
      1,
    );
  n.add(A, JA(on(e * 0.09, t * 0.5, e * 0.05), 0, s + t * 0.55, o + e * 0.36, -0.45), Us, 1);
}
var Jo = (n, A, e, t, i = de) => n.add(A, At(e, t, t * 0.12, 10, 6), i),
  Jl = {
    husk: {
      h: 2.35,
      r: 0.62,
      hp: 54,
      sp: 3.7,
      reach: 2.5,
      dmg: 14,
      wind: 0.72,
      bones: [
        [0, 0.95, 0, -1],
        [0, 0.92, 0.22, 0],
        [-0.6, 0.68, 0, 0],
        [0.6, 0.68, 0, 0],
        [-0.06, -0.62, 0.04, 2],
        [0.06, -0.62, 0.04, 3],
        [-0.26, -0.05, 0, 0],
        [0.26, -0.05, 0, 0],
        [0, 0, 0, 0],
      ],
      make(n) {
        (n.add(0, JA(me(0.62, 0.62, 0.48, 1), 0, 0.38, -0.02), de), n.add(0, JA(me(0.4, 0.34, 0.36, 2), 0, -0.06, 0), xt));
        for (let A of [-1, 1]) {
          (n.add(0, JA(me(0.34, 0.3, 0.34, 3 + A), A * 0.54, 0.74, -0.06), de),
            Jo(
              n,
              1,
              [
                [A * 0.2, 0.32, 0],
                [A * 0.55, 0.62, -0.05],
                [A * 0.62, 1.05, 0.1],
                [A * 0.42, 1.32, 0.22],
              ],
              0.1,
              xt,
            ),
            Jo(
              n,
              1,
              [
                [A * 0.54, 0.64, -0.05],
                [A * 0.85, 0.8, 0],
                [A * 0.95, 1.05, 0.1],
              ],
              0.05,
              xt,
            ));
          let e = A < 0 ? 2 : 3;
          (n.add(
            e,
            At(
              [
                [0, 0, 0],
                [A * 0.1, -0.32, 0],
                [A * 0.06, -0.62, 0.04],
              ],
              0.17,
              0.13,
              6,
              7,
            ),
            xt,
          ),
            n.add(
              e + 2,
              At(
                [
                  [0, 0, 0],
                  [A * 0.06, -0.3, 0.08],
                  [0, -0.55, 0.2],
                ],
                0.16,
                0.22,
                6,
                7,
              ),
              de,
            ),
            n.add(e + 2, JA(me(0.25, 0.27, 0.25, 8), 0, -0.68, 0.24), de));
          for (let i = -1; i < 2; i++) n.add(e + 2, JA(Ca(0.055, 0.42), i * 0.13, -0.92, 0.36, 2.75, 0, 0), bs, 1);
          let t = A < 0 ? 6 : 7;
          (n.add(
            t,
            At(
              [
                [0, 0, 0],
                [A * 0.06, -0.42, 0.08],
                [0, -0.82, 0],
              ],
              0.21,
              0.16,
              6,
              7,
            ),
            xt,
          ),
            n.add(t, JA(me(0.24, 0.13, 0.32, 5), 0, -0.82, 0.1), de));
        }
        (n.add(1, JA(me(0.28, 0.32, 0.28, 9), 0, 0.12, -0.06), de), No(n, 1, 0.42, 0.5, { y: 0.12, z: 0.14, long: 1 }));
      },
    },
    sling: {
      h: 2.9,
      r: 0.5,
      hp: 40,
      sp: 2.9,
      reach: 17,
      dmg: 12,
      wind: 0.95,
      bones: [
        [0, 1.35, 0, -1],
        [0, 1.02, 0.12, 0],
        [-0.36, 0.82, 0, 0],
        [0.36, 0.82, 0, 0],
        [0, -0.8, 0, 2],
        [0, -0.8, 0, 3],
        [-0.16, 0, 0, 0],
        [0.16, 0, 0, 0],
        [0, 0, 0, 0],
      ],
      make(n) {
        (n.add(0, JA(me(0.32, 0.6, 0.28, 11), 0, 0.42, 0), xt), n.add(0, JA(me(0.4, 0.24, 0.3, 12), 0, 0.82, -0.04), de));
        for (let A = 0; A < 7; A++) {
          let e = (A / 7) * 6.28;
          n.add(0, JA(Ca(0.1, 0.75, 4), Pi(e) * 0.24, -0.18, ht(e) * 0.2, Oo + Pi(e) * 0, 0, 0), A % 2 ? Us : xt, 1);
        }
        for (let A of [-1, 1]) {
          let e = A < 0 ? 2 : 3,
            t = A < 0 ? 6 : 7;
          (n.add(
            e,
            At(
              [
                [0, 0, 0],
                [A * 0.12, -0.4, 0],
                [0, -0.8, 0],
              ],
              0.1,
              0.08,
              6,
              6,
            ),
            xt,
          ),
            n.add(
              e + 2,
              At(
                [
                  [0, 0, 0],
                  [A * 0.05, -0.4, 0.06],
                  [0, -0.8, 0.1],
                ],
                0.09,
                0.06,
                6,
                6,
              ),
              de,
            ));
          for (let i = -1; i < 2; i++)
            n.add(
              e + 2,
              At(
                [
                  [0, -0.78, 0.1],
                  [i * 0.1, -0.95, 0.15],
                  [i * 0.13, -1.1, 0.26],
                ],
                0.04,
                0.012,
                4,
                5,
              ),
              de,
            );
          (n.add(
            t,
            At(
              [
                [0, 0, 0],
                [A * 0.07, -0.65, 0.14],
                [0, -1.28, 0],
              ],
              0.13,
              0.08,
              8,
              6,
            ),
            xt,
          ),
            n.add(t, JA(me(0.13, 0.08, 0.24, 5), 0, -1.29, 0.1), de));
          for (let [i, s] of [
            [
              [
                [A * 0.1, 0.4, 0],
                [A * 0.35, 0.9, -0.1],
                [A * 0.75, 1.2, 0],
                [A * 0.85, 1.6, 0.15],
              ],
              0.07,
            ],
            [
              [
                [A * 0.35, 0.9, -0.1],
                [A * 0.28, 1.25, 0.05],
                [A * 0.4, 1.5, 0.1],
              ],
              0.045,
            ],
            [
              [
                [A * 0.75, 1.2, 0],
                [A * 1.05, 1.25, 0.1],
                [A * 1.2, 1.45, 0.2],
              ],
              0.04,
            ],
          ])
            Jo(n, 1, i, s, bs);
        }
        (n.add(1, JA(me(0.2, 0.26, 0.22, 9), 0, 0.15, -0.02), de), No(n, 1, 0.3, 0.52, { y: 0.12, z: 0.1, long: 1, sad: 1 }));
      },
    },
    slab: {
      h: 2.9,
      r: 0.95,
      hp: 115,
      sp: 2.5,
      reach: 2.9,
      dmg: 19,
      wind: 0.95,
      bones: [
        [0, 1, 0, -1],
        [0, 1.18, 0.35, 0],
        [-0.92, 0.92, 0.05, 0],
        [0.92, 0.92, 0.05, 0],
        [0, -0.65, 0.05, 2],
        [0, -0.65, 0.05, 3],
        [-0.42, -0.05, 0, 0],
        [0.42, -0.05, 0, 0],
        [0, 0, 0, 4],
      ],
      make(n) {
        (n.add(0, JA(me(0.98, 0.78, 0.7, 21), 0, 0.55, -0.05), de),
          n.add(0, JA(me(0.62, 0.4, 0.52, 22), 0, -0.02, 0), xt),
          n.add(0, JA(me(0.7, 0.3, 0.55, 23), 0, 1.2, -0.28), Gs));
        for (let A of [-1, 1]) {
          let e = A < 0 ? 2 : 3,
            t = A < 0 ? 6 : 7;
          (n.add(0, JA(me(0.42, 0.36, 0.42, 24 + A), A * 0.88, 0.98, 0), Gs),
            n.add(
              e,
              At(
                [
                  [0, 0, 0],
                  [A * 0.12, -0.35, 0],
                  [0, -0.65, 0.05],
                ],
                0.26,
                0.21,
                6,
                7,
              ),
              xt,
            ),
            n.add(
              e + 2,
              At(
                [
                  [0, 0, 0],
                  [0, -0.35, 0.1],
                  [0, -0.6, 0.3],
                ],
                0.22,
                0.27,
                6,
                7,
              ),
              de,
            ),
            n.add(e + 2, JA(me(0.32, 0.32, 0.32, 6), 0, -0.72, 0.34), de),
            n.add(
              t,
              At(
                [
                  [0, 0, 0],
                  [A * 0.06, -0.45, 0.05],
                  [0, -0.88, 0],
                ],
                0.31,
                0.27,
                6,
                7,
              ),
              xt,
            ),
            n.add(t, JA(me(0.35, 0.15, 0.44, 5), 0, -0.88, 0.1), de),
            Jo(
              n,
              1,
              [
                [A * 0.25, 0.1, 0],
                [A * 0.62, 0.05, 0.1],
                [A * 0.82, 0.3, 0.3],
              ],
              0.13,
              bs,
            ));
        }
        n.add(8, JA(on(1.55, 2.15, 0.22), 0.15, -0.35, 0.62), Gs, 1);
        for (let A = 0; A < 4; A++) n.add(8, JA(on(1.62, 0.14, 0.28), 0.15, 0.55 - A * 0.6, 0.62), [0.52, 0.36, 0.24], 1);
        (n.add(8, JA(new G.OctahedronGeometry(0.24).scale(1, 1.3, 0.5), 0.15, -0.35, 0.78), Ol, 1),
          n.add(1, JA(me(0.32, 0.28, 0.32, 9), 0, 0, -0.06), de),
          No(n, 1, 0.46, 0.4, { y: 0, z: 0.15 }));
      },
    },
    pot: {
      h: 1,
      r: 0.5,
      hp: 13,
      sp: 5,
      reach: 1.7,
      dmg: 20,
      wind: 0.55,
      bones: [
        [0, 0.55, 0, -1],
        [0, 0, 0, 0],
        [0, 0, 0, 0],
        [0, 0, 0, 0],
        [0, 0, 0, 0],
        [0, 0, 0, 0],
        [-0.2, -0.2, 0, 0],
        [0.2, -0.2, 0, 0],
        [0, 0.35, 0, 0],
      ],
      make(n) {
        (n.add(0, me(0.46, 0.44, 0.46, 31, 0.22), de), No(n, 0, 0.34, 0.34, { y: 0.02, z: 0.3 }));
        for (let A of [-1, 1])
          (n.add(
            A < 0 ? 6 : 7,
            At(
              [
                [0, 0, 0],
                [A * 0.1, -0.2, 0.05],
                [A * 0.04, -0.36, 0.08],
              ],
              0.1,
              0.07,
              5,
              6,
            ),
            xt,
          ),
            n.add(A < 0 ? 6 : 7, JA(me(0.12, 0.06, 0.18, 5), A * 0.04, -0.34, 0.12), de));
        for (let A = 0; A < 6; A++) {
          let e = (A / 6) * 6.28;
          n.add(8, JA(Ca(0.1, 0.5, 4), Pi(e) * 0.12, 0.22, ht(e) * 0.12, ht(e) * 0.5, 0, -Pi(e) * 0.5), A % 2 ? Us : [1, 0.62, 0.16], 1);
        }
        n.add(8, JA(new G.SphereGeometry(0.13, 8, 6), 0, 0.14, 0), Ol, 1);
      },
    },
    kite: {
      h: 1,
      r: 0.7,
      fly: 4.6,
      hp: 32,
      sp: 6.5,
      reach: 12,
      dmg: 13,
      wind: 0.8,
      bones: [
        [0, 0.4, 0, -1],
        [0, 0.1, 0.55, 0],
        [-0.22, 0.05, 0.05, 0],
        [0.22, 0.05, 0.05, 0],
        [-1.15, 0, 0, 2],
        [1.15, 0, 0, 3],
        [-0.12, -0.12, -0.1, 0],
        [0.12, -0.12, -0.1, 0],
        [0, 0, -0.5, 0],
      ],
      make(n) {
        n.add(0, me(0.3, 0.27, 0.62, 41, 0.25), de);
        let A = (e, t, i, s, o, r, a) => {
          let c = Ca(o, s, 4)
            .scale(1, 1, 0.22)
            .translate(0, s / 2, 0);
          n.add(e, JA(c, t, 0, i, -Oo / 2, r, 0), a, 1);
        };
        for (let e of [-1, 1]) {
          let t = e < 0 ? 2 : 3;
          (n.add(
            t,
            At(
              [
                [0, 0, 0],
                [e * 0.6, 0.06, 0.08],
                [e * 1.15, 0, 0],
              ],
              0.12,
              0.07,
              6,
              6,
            ),
            de,
          ),
            n.add(
              t + 2,
              At(
                [
                  [0, 0, 0],
                  [e * 0.6, 0.02, -0.08],
                  [e * 1.2, 0, -0.35],
                ],
                0.07,
                0.02,
                6,
                6,
              ),
              de,
            ));
          for (let i = 0; i < 6; i++) A(t, e * (0.12 + i * 0.19), 0.06, 0.85 + i * 0.05, 0.17, e * -0.05 * i, i % 3 === 1 ? Us : de);
          for (let i = 0; i < 6; i++) A(t + 2, e * (0.05 + i * 0.21), -0.02 * i, 1.05 - i * 0.06, 0.15, -e * (0.1 + i * 0.13), i % 3 === 1 ? Us : de);
          n.add(
            e < 0 ? 6 : 7,
            At(
              [
                [0, 0, 0],
                [0, -0.2, 0.1],
                [0, -0.34, 0],
              ],
              0.05,
              0.03,
              4,
              5,
            ),
            bs,
          );
        }
        for (let e = -2; e < 3; e++) A(8, e * 0.08, 0, 0.9, 0.12, -e * 0.22, e % 2 ? Us : de);
        (n.add(1, JA(me(0.2, 0.2, 0.22, 9), 0, 0, 0), de),
          No(n, 1, 0.25, 0.28, { y: 0, z: 0.1 }),
          n.add(1, JA(Ca(0.1, 0.42, 5), 0, -0.08, 0.36, Oo / 2 + 0.25), [1, 0.68, 0.2], 1));
      },
    },
  };
Jl.boss = {
  h: 9.5,
  r: 2.7,
  hp: 620,
  sp: 2.4,
  reach: 8,
  dmg: 20,
  wind: 1.15,
  big: 1,
  bones: [
    [0, 3.6, 0, -1],
    [0, 3.6, 1, 0],
    [-2.9, 3, 0, 0],
    [2.9, 3, 0, 0],
    [0, -2.3, 0.1, 2],
    [0, -2.3, 0.1, 3],
    [-1.2, -0.2, 0, 0],
    [1.2, -0.2, 0, 0],
    [0, 3.6, -0.6, 0],
  ],
  make(n) {
    (n.add(0, JA(me(2.7, 2, 1.9, 51), 0, 2, -0.1), de),
      n.add(0, JA(me(1.7, 1.1, 1.4, 52), 0, 0.2, 0), xt),
      n.add(0, JA(me(2.3, 0.9, 1.6, 53), 0, 3.4, -0.6), Gs),
      n.add(0, JA(new G.OctahedronGeometry(0.62).scale(1, 1.4, 0.6), 0, 1.7, 1.75), Ol, 1));
    for (let A = 0; A < 6; A++) {
      let e = (A / 6) * 6.28 + 0.5;
      n.add(0, JA(on(0.35, 0.95, 0.3), Pi(e) * 1.05, 1.7 + ht(e) * 1.15, 1.62, 0, 0, e - Oo / 2), Gs, 1);
    }
    for (let A of [-1, 1]) {
      let e = A < 0 ? 2 : 3,
        t = A < 0 ? 6 : 7;
      (n.add(e, JA(me(1.15, 0.95, 1.1, 54 + A), 0, 0.1, 0), Gs),
        n.add(
          e,
          At(
            [
              [0, 0, 0],
              [A * 0.35, -1.2, 0],
              [0, -2.3, 0.1],
            ],
            0.72,
            0.55,
            8,
            8,
          ),
          xt,
        ),
        n.add(
          e + 2,
          At(
            [
              [0, 0, 0],
              [0, -1, 0.2],
              [0, -1.9, 0.6],
            ],
            0.62,
            0.85,
            8,
            8,
          ),
          de,
        ),
        n.add(e + 2, JA(me(1, 1, 1, 56), 0, -2.3, 0.7), Gs));
      for (let i = -1; i < 2; i++) n.add(e + 2, JA(on(0.42, 0.8, 0.5), i * 0.55, -2.95, 1.05, 0.5), de);
      (n.add(
        t,
        At(
          [
            [0, 0, 0],
            [A * 0.2, -1.6, 0.15],
            [0, -3.1, 0],
          ],
          0.95,
          0.8,
          8,
          8,
        ),
        xt,
      ),
        n.add(t, JA(me(1.1, 0.5, 1.35, 5), 0, -3.1, 0.3), de));
    }
    for (let A = 0; A < 9; A++) {
      let e = (Oo * (A + 0.5)) / 9;
      n.add(8, JA(on(0.92, 0.66, 0.8), Pi(e) * 2.1, 0.5 + ht(e) * 2.1, 0, 0, 0, e), [0.62, 0.64, 0.66], 1);
    }
    (Jo(
      n,
      8,
      [
        [-2.1, 0.5, 0],
        [-2.9, 1.2, 0],
        [-3.1, 2.4, 0.3],
      ],
      0.28,
      bs,
    ),
      Jo(
        n,
        8,
        [
          [2.1, 0.5, 0],
          [2.9, 1.2, 0],
          [3.1, 2.4, 0.3],
        ],
        0.28,
        bs,
      ),
      n.add(1, JA(me(0.95, 1, 0.9, 9), 0, 0.2, -0.2), de),
      No(n, 1, 1.25, 1.35, { y: 0.25, z: 0.45 }));
  },
};
var YQ = `attribute vec3 aCol; attribute vec2 aB; uniform mat4 uB[${ys}]; varying vec3 vN, vW, vO, vC; varying float vM; void main(){ mat4 m = uB[int(aB.x + .5)]; vec4 w = m * vec4(position, 1.); vW = w.xyz; vO = position + aB.x * 3.; vC = aCol; vM = aB.y; vN = normalize(mat3(m) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`,
  LQ = `varying vec3 vN, vW, vO, vC; varying float vM; uniform vec3 uEye, uMoss, uHitC; uniform float uHit, uGone, uFlare; uniform vec4 uSt;
void main(){ vec4 a = texture2D(uNoise, vO.xy * .42 + vO.z * .3), b = texture2D(uNoise, vO.yz * .9 + vO.x * .7); if(uGone > 0. && a.r * .6 + b.g * .4 < uGone) discard; vec3 N = normalize(vN), V = normalize(cameraPosition - vW); vec3 c; float rim = pow(1. - max(dot(N, V), 0.), 2.4);
  if(vC.r > 5.) c = uEye * (.82 + uFlare * 1.5 + .10 * sin(uTime * 5.)); else { vec3 al = vC * mix(.70, 1.25, smoothstep(.3, .7, a.r * .6 + b.g * .4)); if(vM < .5) al = mix(al, uMoss * .85, smoothstep(.52, .70, N.y * .60 + b.r * .42)); else al *= 1. - .35 * smoothstep(.04, .0, abs(a.g - .5)); c = lit(al, normalize(N + (vec3(a.r, b.r, b.g) - .5) * .45), b.r, 1.); c += (uHazeF * .32 + .05) * rim; c += al * spell(vW, N) * 1.3; }
  c = mix(c, vec3(.03, .02, .03) + vec3(2.2, .7, .08) * smoothstep(.05, .0, abs(a.r - .5)), uSt.x * .8); c += vec3(.25, .45, 1.6) * rim * uSt.y * step(.45, fract(uTime * 13.)); c = mix(c, vec3(.42, .02, .05), uSt.z * .55 * smoothstep(.45, .6, b.r)); c = mix(c, vec3(.20, .42, .05), uSt.w * .6 * smoothstep(.4, .6, a.g));
  c = mix(c, uHitC * 1.5, uHit * (.45 + .55 * rim)); if(uGone > 0.) c += uEye * 2. * smoothstep(.10, .0, a.r * .6 + b.g * .4 - uGone); vec3 q = air(c, vW); gl_FragColor = vec4(uGone >= 0. ? q : c, 1.); }`,
  Gp = () => new G.Matrix4(),
  Lo = Gp(),
  Ll = new G.Quaternion(),
  Nl = new G.Euler(),
  Ku = L(1, 1, 1),
  Wu = L(0, 0, 0),
  ma = class n {
    constructor(A, e) {
      ((this.scene = A),
        (this.G = e),
        (this.L = []),
        (this.geo = {}),
        (this.pool = {}),
        (this.proto = Ye(YQ, LQ, {
          uB: { value: [] },
          uMoss: te.uMoss,
          uEye: { value: L(1, 1, 1) },
          uHitC: { value: L(1, 1, 1) },
          uHit: { value: 0 },
          uGone: { value: 0 },
          uFlare: { value: 0 },
          uSt: { value: new G.Vector4() },
        })));
      for (let i in Jl) {
        let s = new Xu();
        (Jl[i].make(s), (this.geo[i] = s.done()), (this.pool[i] = []));
      }
      ((this.blob = new G.InstancedMesh(
        new G.PlaneGeometry(2, 2).rotateX(-Oo / 2),
        Ye(
          "varying vec2 vQ; varying vec3 vW; void main(){ vQ = position.xz; vec4 w = instanceMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",
          "varying vec2 vQ; varying vec3 vW; void main(){ float r = length(vQ), n = texture2D(uNoise, vW.xz * .3).r; gl_FragColor = vec4(.02, .05, .12, smoothstep(1., .55, r + (n - .5) * .3) * .55); }",
          {},
          { transparent: !0, depthWrite: !1 },
        ),
        24,
      )),
        (this.blob.frustumCulled = !1),
        (this.blob.renderOrder = 1),
        A.add(this.blob),
        (this.shots = []));
      let t = me(0.34, 0.34, 0.34, 77);
      (t.setAttribute("aCol", new G.Float32BufferAttribute(new Float32Array(t.attributes.position.count * 3).fill(0.3), 3)), (this.sg = t));
    }
    mesh(A) {
      let e = this.pool[A].find((t) => !t.visible);
      if (!e) {
        let t = this.proto.uniforms,
          i = new G.ShaderMaterial({
            vertexShader: this.proto.vertexShader,
            fragmentShader: this.proto.fragmentShader,
            side: A === "kite" ? G.DoubleSide : G.FrontSide,
            uniforms: {
              ...t,
              uB: { value: Array.from({ length: ys }, Gp) },
              uEye: { value: L(1, 1, 1) },
              uHitC: { value: L(1, 1, 1) },
              uHit: { value: 0 },
              uGone: { value: 0 },
              uFlare: { value: 0 },
              uSt: { value: new G.Vector4() },
            },
          });
        ((e = new G.Mesh(this.geo[A], i)), (e.frustumCulled = !1), this.scene.add(e), this.pool[A].push(e));
      }
      return ((e.visible = !0), e);
    }
    spawn(A, e, t, i, s = {}) {
      let o = Jl[A],
        r = this.mesh(A),
        a = s.s || ye(0.94, 1.08),
        c = {
          kind: A,
          K: o,
          m: r,
          u: r.material.uniforms,
          p: L(e, 0, t),
          v: L(0, 0, 0),
          y: 0,
          ry: 0,
          s: a,
          el: i,
          hp: o.hp * (s.hp || 1),
          max: o.hp * (s.hp || 1),
          dmg: o.dmg * (s.dmg || 1),
          st: "rise",
          t: -(s.at || 0),
          ph: Da() * 6,
          hurt: 0,
          hx: 0,
          hz: 0,
          stun: 0,
          lift: 0,
          liftTo: 0,
          dot: [0, 0, 0, 0],
          cd: ye(0.6, 1.8),
          on: 1,
          r: o.r * a,
          fy: o.fly || 0,
          pose: {},
          id: ++n.n,
          tier: s.tier || 0,
        };
      return (
        c.u.uEye.value.set(...yn[i]).multiplyScalar(1.1),
        (c.u.uGone.value = 0),
        (c.u.uHit.value = 0),
        (c.u.uFlare.value = 0),
        c.u.uSt.value.set(0, 0, 0, 0),
        (c.B = Array.from({ length: ys }, () => [0, 0, 0])),
        this.face(c, 1),
        this.L.push(c),
        c
      );
    }
    face(A, e) {
      let t = this.G.pos,
        s = bp(t.x - A.p.x, t.z - A.p.z) - A.ry;
      return ((s = bp(ht(s), Pi(s))), (A.ry += s * e), Ss(s));
    }
    mid(A) {
      return L(A.p.x, A.p.y + A.y + A.K.h * 0.52 * A.s, A.p.z);
    }
    head(A) {
      return L(A.p.x, A.p.y + A.y + A.K.h * 0.95 * A.s, A.p.z);
    }
    clear() {
      for (let A of this.L) A.m.visible = !1;
      this.L = [];
      for (let A of this.shots) this.scene.remove(A.m);
      this.shots = [];
    }
    get alive() {
      return this.L.filter((A) => A.on);
    }
    kill(A, e, t, i) {
      ((A.on = 0), (A.st = "dead"), (A.t = 0));
      let s = A.K.big ? 14 : 1,
        o = this.mid(A),
        r = (A.parts = []);
      for (let a = 0; a < ys; a++) {
        let c = A.u.uB.value[a],
          h = L(0, 0, 0).setFromMatrixPosition(c),
          l = new G.Quaternion(),
          f = L(1, 1, 1);
        c.decompose(h, l, f);
        let g = h.clone().sub(o);
        r.push({
          p: h,
          q: l,
          s: f,
          v: L(
            e.x * t * ye(0.5, 1.2) + g.x * ye(2, 5) + ye(-2, 2),
            ye(3, 7) + t * 0.25 + (A.K.big ? 4 : 0),
            e.z * t * ye(0.5, 1.2) + g.z * ye(2, 5) + ye(-2, 2),
          ),
          w: L(ye(-1, 1), ye(-1, 1), ye(-1, 1)).normalize(),
          k: ye(4, 12),
        });
      }
    }
    shoot(A, e, t, i, s, o = 1, r) {
      let a = new G.Mesh(
        this.sg,
        (this.rockM ||= Ye(
          "varying vec3 vN, vW, vO; void main(){ vO = position; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",
          "varying vec3 vN, vW, vO; uniform vec3 uE; void main(){ vec4 a = texture2D(uNoise, vO.xy * 1.1 + vO.z); vec3 N = normalize(vN), V = normalize(cameraPosition - vW); vec3 c = lit(vec3(.26, .23, .33), N, a.r, 1.); c += uE * (smoothstep(.09, .0, abs(a.r - .5)) * 1.8 + pow(1. - max(dot(N, V), 0.), 2.) * .9); gl_FragColor = vec4(c, 1.); }",
          { uE: { value: L(1.8, 0.8, 0.2) } },
        )),
      );
      (a.own || ((a.material = this.rockM.clone()), (a.material.uniforms = { ...this.rockM.uniforms, uE: { value: L(...yn[s]) } }), (a.own = 1)),
        a.scale.setScalar(1.1 * o),
        a.position.copy(A),
        this.scene.add(a));
      let c = e.clone().sub(A),
        h = c.length();
      (c.divideScalar(h).multiplyScalar(t), (c.y += ((2.2 * h) / t) * 0.5 * 2));
      let l = { m: a, p: a.position, v: c, g: 4.4, t: 0, dmg: i, el: s, big: o, mine: 0, from: r };
      return (this.shots.push(l), l);
    }
    update(A) {
      let e = this.G,
        t = e.pos,
        i = 0;
      for (let r of this.L) r.on && (r.st === "wind" || r.st === "hit") && i++;
      let s = 0,
        o = (this.feet = []);
      for (let r of this.L) {
        if (((r.t += A), !r.on)) {
          this.dead(r, A);
          continue;
        }
        let a = r.K,
          c = r.B,
          h = r.u;
        ((r.hurt = Yo(0, r.hurt - A * 5)), (h.uHit.value = r.hurt ** 1.5));
        let l = t.x - r.p.x,
          f = t.z - r.p.z,
          g = Hs(l, f),
          u = l / (g || 1),
          B = f / (g || 1);
        for (let I = 0; I < 4; I++) r.dot[I] > 0 && ((r.dot[I] -= A), (r.dt = (r.dt || 0) - A));
        if (r.dot.some((I) => I > 0) && r.dt <= 0) {
          r.dt = 0.5;
          let I = r.dot.findIndex((M) => M > 0);
          if ((e.hurt(r, e.dotDmg * (I === 0 ? 1 : I === 3 ? 1.1 : 0.8) * (a.big ? 1.4 : 1), [0, 2, 3, 5][I], { soft: 1 }), !r.on)) continue;
        }
        (h.uSt.value.set(ii(r.dot[0]), ii(r.dot[1] + r.stun), ii(r.dot[2]), ii(r.dot[3])),
          r.dot[0] > 0 &&
            Da() < A * 14 &&
            e.fx.S.put(
              this.mid(r).add(L(ye(-0.4, 0.4) * r.r, ye(-0.6, 0.7) * a.h * 0.4, ye(-0.4, 0.4) * r.r)),
              L(0, 0.5, 0),
              0.6,
              ye(0.18, 0.34) * (a.big ? 2 : 1),
              1,
              { rise: 1.2, q: 6 },
            ),
          r.dot[3] > 0 &&
            Da() < A * 6 &&
            e.fx.S.put(this.mid(r).add(L(ye(-0.4, 0.4), ye(-0.4, 0.7), ye(-0.4, 0.4))), L(0, 0.4, 0), 0.9, ye(0.14, 0.26), 5, {
              rise: 0.8,
              q: 6,
              hot: 0.6,
            }),
          (r.stun = Yo(0, r.stun - A)),
          (r.hx *= Math.exp(-A * 7)),
          (r.hz *= Math.exp(-A * 7)),
          (r.lift = Yo(0, r.lift - A)));
        let w = r.stun > 0 || r.lift > 0,
          d = r.lift > 0 ? r.liftTo : a.fly ? (r.st === "dive" ? 0.5 : r.stun > 0 ? 0.3 : r.fy + ht(r.t * 1.7 + r.ph) * 0.5) : 0;
        if (
          (r.lift <= 0 && r.y > d && !a.fly
            ? ((r.vy = (r.vy || 0) - 24 * A),
              (r.y = Yo(d, r.y + r.vy * A)),
              r.y === d && r.vy < -5 && (e.fx.dust(r.p, r.r), (r.vy = 0), e.hurt(r, 6, r.el, { soft: 1 })))
            : ((r.y += (d - r.y) * (1 - Math.exp(-A * 5))), (r.vy = 0)),
          !r.on)
        )
          continue;
        let E = 0,
          p = 0,
          x = 0,
          y = a.reach * (a.fly || r.kind === "sling" ? 1 : r.s);
        if (r.st === "rise") r.t > 0.85 && ((r.st = "go"), (r.t = 0));
        else if (w) r.st !== "go" && ((r.st = "go"), (r.cd = 0.5));
        else if (r.st === "go") {
          let I = this.face(r, 1 - Math.exp(-A * (a.big ? 2.2 : 5)));
          r.cd -= A;
          let M = r.kind === "sling" || a.fly,
            R = u,
            C = B,
            D = 1;
          if (M) {
            let T = a.fly ? 8.5 : 12,
              b = g > T + 2 ? 1 : g < T - 3 ? -1 : 0,
              S = r.id % 2 ? 1 : -1;
            ((R = u * b + -B * S * 0.55), (C = B * b + u * S * 0.55), (D = 1));
          } else g < y * 0.72 && (D = 0);
          for (let T of this.L)
            if (T !== r && T.on) {
              let b = r.p.x - T.p.x,
                S = r.p.z - T.p.z,
                O = Hs(b, S),
                k = r.r + T.r + 0.5;
              O < k && O > 0.01 && ((R += (b / O) * (1 - O / k) * 2), (C += (S / O) * (1 - O / k) * 2));
            }
          let P = a.sp * D * (r.slow > 0 ? 0.4 : 1) * (1 + 0.04 * r.tier);
          ((r.slow = Yo(0, (r.slow || 0) - A)),
            (r.p.x += R * P * A),
            (r.p.z += C * P * A),
            (E = D),
            (r.ph += A * P * (a.big ? 0.8 : 2.1)),
            a.big
              ? e.boss(r, g, A)
              : r.cd <= 0 &&
                g < y &&
                I < 0.5 &&
                (i < e.tokens || r.kind === "pot") &&
                !e.over &&
                ((r.st = "wind"), (r.t = 0), i++, g < 16 && e.audio.sfx("rise", 0.16, 0, r.kind === "pot" ? 2.2 : 1.5)));
        } else if (r.st === "wind") {
          let I = a.wind / (1 + 0.03 * r.tier);
          ((p = ii(r.t / I)),
            this.face(r, 1 - Math.exp(-A * 3.2 * (1 - p * 0.7))),
            r.kind === "pot" && ((r.p.x += u * 3 * A), (r.p.z += B * 3 * A)),
            r.t >= I && ((r.st = a.fly ? "dive" : "hit"), (r.t = 0), (r.done = 0), a.fly && ((r.dv = L(u, 0, B)), (r.dd = g + 5))));
        } else if (r.st === "dive") {
          let I = 13 * A;
          ((r.p.x += r.dv.x * I),
            (r.p.z += r.dv.z * I),
            (r.dd -= I),
            (p = 1),
            !r.done && g < 1.7 && ((r.done = 1), e.wound(r.dmg, r.p)),
            r.dd < 0 && ((r.st = "go"), (r.cd = ye(2.4, 4))));
        } else if (r.st === "hit") {
          if (((x = ii(r.t / 0.16)), (p = 1 - ii(r.t / 0.1)), !r.done && r.t > 0.09))
            if (((r.done = 1), a.big)) e.bossHit(r);
            else if (r.kind === "sling") {
              let I = this.head(r).add(L(u * 0.6, 0.1, B * 0.6));
              (this.shoot(I, L(t.x, 1.45, t.z), 14, r.dmg, r.el, 1, r), e.audio.sfx("miss", 0.8, 0, 0.7));
            } else if (r.kind === "pot") {
              (e.fx.boom(this.mid(r), 1.7, r.el), g < 3 && e.wound(r.dmg, r.p), e.hurt(r, 999, r.el, { soft: 1 }));
              for (let I of this.L) I.on && I.p.distanceTo(r.p) < 3 && e.hurt(I, 22, r.el, { push: 6 });
              continue;
            } else
              (e.audio.sfx("miss", 0.7, 0, 0.8),
                g < y + 0.5 && this.ahead(r) > 0.3 && e.wound(r.dmg, r.p),
                r.kind === "slab" && (e.fx.dust(r.p.clone().add(L(u * 1.6, 0, B * 1.6)), 1.4), e.shake(0.25)));
          r.t > (a.big ? 1 : 0.62) && ((r.st = "go"), (r.t = 0), (r.cd = r.kind === "sling" ? ye(2.2, 3.4) : a.big ? 1.1 : ye(1.1, 2.2)));
        }
        if (r.on) {
          if (((r.p.x += r.hx * A), (r.p.z += r.hz * A), a.fly || e.world.hold(r.p, r.r * 0.8), !a.fly && !a.big && r.st !== "rise" && r.lift <= 0)) {
            let I = r.r + 0.55,
              M = r.p.x - t.x,
              R = r.p.z - t.z,
              C = Hs(M, R);
            C < I && C > 0.01 && ((r.p.x = t.x + (M / C) * I), (r.p.z = t.z + (R / C) * I));
          }
          if (((h.uFlare.value = p), this.pose(r, A, E, p, x, w), s < 24)) {
            let I = r.r * 1.5 * (1 - TQ(0.6, r.y * 0.1)) * (r.st === "rise" ? ii(r.t / 0.5) : 1);
            this.blob.setMatrixAt(s++, Lo.compose(Wu.set(r.p.x + 0.25, 0.05, r.p.z - 0.15), Ll.identity(), Ku.set(I, 1, I)));
          }
          a.fly || o.push(new G.Vector4(r.p.x, 0, r.p.z, r.r * 1.7));
        }
      }
      for (
        this.blob.count = s,
          this.blob.instanceMatrix.needsUpdate = !0,
          this.L = this.L.filter((r) => r.on || r.m.visible),
          o.sort((r, a) => Hs(r.x - t.x, r.z - t.z) - Hs(a.x - t.x, a.z - t.z));
        o.length < 4;
      )
        o.push(new G.Vector4(0, -99, 0, 1));
      for (let r of this.shots) {
        ((r.t += A),
          r.p.addScaledVector(r.v, A),
          (r.v.y -= r.g * A),
          (r.m.rotation.x += A * 9),
          (r.m.rotation.y += A * 5),
          Da() < A * 40 && e.fx.S.put(r.p.clone(), L(0, 0, 0), 0.35, 0.16 * r.big, [1, 3, 2, 0, 4, 5][r.el], { q: 30, hot: 0.9 }));
        let a = r.t > 5 || r.p.y < 0.1;
        if (r.mine) {
          for (let c of this.L)
            if (c.on && r.p.distanceTo(this.mid(c)) < c.r + 1 + (c.K.big ? 1.6 : 0)) {
              (e.batHit(c, r), (a = 1));
              break;
            }
        } else Hs(r.p.x - t.x, r.p.z - t.z) < 0.75 * r.big ** 0.5 && r.p.y < 2.6 && (e.wound(r.dmg, r.p), (a = 1));
        a &&
          ((r.gone = 1),
          this.scene.remove(r.m),
          e.fx.S.burst(r.p.clone().setY(Yo(0.3, r.p.y)), 0.6 * r.big, [1, 3, 2, 0, 4, 5][r.el], { n: 6, d: 0.5 }),
          e.fx.dust(r.p, 0.5));
      }
      this.shots = this.shots.filter((r) => !r.gone);
    }
    ahead(A) {
      let e = this.G.pos,
        t = e.x - A.p.x,
        i = e.z - A.p.z,
        s = Hs(t, i) || 1;
      return (t * ht(A.ry) + i * Pi(A.ry)) / s;
    }
    pose(A, e, t, i, s, o) {
      let r = A.B,
        a = A.K,
        c = 1 - Math.exp(-e * (s > 0 ? 38 : 13)),
        h = A.t,
        l = ht(A.ph) * t,
        f = Pi(A.ph) * t,
        g = Array.from({ length: ys }, () => [0, 0, 0]),
        u = 0,
        B = 0,
        w = kQ(i);
      if (
        ((g[0] = [0.12 + Ss(f) * 0.04, l * 0.1, l * 0.06]),
        (g[1] = [-0.08 + ht(A.id + NA.uTime.value * 1.6) * 0.05, -l * 0.1, ht(A.id * 2 + NA.uTime.value) * 0.08]),
        (g[2] = [l * 0.55, 0, -0.12]),
        (g[3] = [-l * 0.55, 0, 0.12]),
        (g[4] = [-0.35, 0, 0]),
        (g[5] = [-0.35, 0, 0]),
        (g[6] = [-l * 0.75, 0, 0]),
        (g[7] = [l * 0.75, 0, 0]),
        (u = Ss(f) * 0.06 * a.h * 0.4),
        A.kind === "sling")
      )
        ((g[2] = [-0.5 - 0.2 * l, 0, -0.2]),
          (g[4] = [-1.1, 0, 0]),
          i > 0 && ((g[3] = [-2.7 * w, 0, 0.25]), (g[5] = [-0.8, 0, 0]), (g[0] = [-0.28 * w, 0.5 * w, 0])),
          s > 0 && ((g[3] = [Yl(-2.7, -0.6, s), 0, 0]), (g[5] = [0, 0, 0]), (g[0] = [0.45 * s, -0.4 * s, 0])));
      else if (A.kind === "slab")
        ((g[2] = [-0.55 + l * 0.1, 0.35, -0.05]),
          (g[4] = [-0.75, 0, 0]),
          (g[8] = [1.18, -0.35, 0]),
          i > 0 && ((g[3] = [-2.9 * w, 0, 0.3]), (g[0] = [-0.25 * w, -0.35 * w, 0]), (g[5] = [-0.5, 0, 0])),
          s > 0 && ((g[3] = [Yl(-2.9, -0.5, s), 0, 0]), (g[5] = [-0.1, 0, 0]), (g[0] = [0.5 * s, 0.3 * s, 0])));
      else if (A.kind === "pot") ((g[0] = [0.1 + i * ht(h * 50) * 0.1, l * 0.2, l * 0.25]), (g[8] = [0, 0, l * 0.3]), (u = Ss(f) * 0.22));
      else if (a.fly) {
        let p = ht(h * (A.st === "dive" ? 3 : 7) + A.ph) * (A.st === "dive" ? 0.1 : 0.55);
        ((g[0] = [A.st === "dive" ? 0.35 : i > 0 ? -0.5 * w : 0.05, 0, A.st === "go" ? 0.15 : 0]),
          (g[2] = [0, A.st === "dive" ? 0.4 : 0, -p - (A.st === "dive" ? -0.2 : 0.1)]),
          (g[3] = [0, A.st === "dive" ? -0.4 : 0, p + (A.st === "dive" ? -0.2 : 0.1)]),
          (g[4] = [0, A.st === "dive" ? 0.4 : 0, -p * 0.8 + 0.1]),
          (g[5] = [0, A.st === "dive" ? -0.4 : 0, p * 0.8 - 0.1]),
          (g[6] = g[7] = [0.8, 0, 0]),
          (g[1] = [-0.1, 0, 0]));
      } else {
        let p = a.big ? A.mode !== "throw" : A.id % 2;
        if (
          (i > 0 &&
            ((g[3] = [-2.75 * w, 0, 0.35]),
            (g[5] = [-0.7 * w, 0, 0]),
            p && ((g[2] = [-2.75 * w, 0, -0.35]), (g[4] = [-0.7 * w, 0, 0])),
            (g[0] = [-0.32 * w, p ? 0 : 0.45 * w, 0])),
          s > 0)
        ) {
          let x = a.big ? ii((h - 0.5) / 0.5) : ii((h - 0.3) / 0.3);
          ((g[3] = [Yl(-2.75, -0.45, s), 0, 0.1]),
            (g[5] = [-0.15, 0, 0]),
            p && ((g[2] = [Yl(-2.75, -0.45, s), 0, -0.1]), (g[4] = [-0.15, 0, 0])),
            (g[0] = [0.62 * s * (1 - x), p ? 0 : -0.35 * s * (1 - x), 0]),
            (B = 0.5 * s * (1 - x) * A.s));
        }
      }
      if (o) {
        let p = ht(NA.uTime.value * 37 + A.id) * 0.12;
        ((g[0] = [-0.35 + p, p, 0.1]),
          (g[1] = [-0.5, p * 2, 0.2]),
          (g[2] = [-0.6 + p, 0, -1]),
          (g[3] = [-0.6 - p, 0, 1]),
          (g[6] = [0.35 + p, 0, 0]),
          (g[7] = [-0.1 - p, 0, 0]));
      }
      A.hurt > 0 && ((g[0][0] -= A.hurt * 0.4), (g[1][0] -= A.hurt * 0.5), (g[0][1] += A.hurt * 0.3 * (A.id % 2 ? 1 : -1)));
      for (let p = 0; p < ys; p++) for (let x = 0; x < 3; x++) r[p][x] += (g[p][x] - r[p][x]) * c;
      let d = A.y + u;
      if (A.st === "rise") {
        let p = ii(A.t / 0.8),
          x = 1 - (1 - p) ** 3;
        d -= a.fly ? -(1 - x) * 9 : (1 - x) * a.h * A.s * 1.1;
      }
      let E = A.u.uB.value;
      for (let p = 0; p < ys; p++) {
        let x = a.bones[p];
        (x[3] < 0
          ? (Lo.compose(
              Wu.set(A.p.x + ht(A.ry) * B, A.p.y + d + x[1] * A.s, A.p.z + Pi(A.ry) * B),
              Ll.setFromEuler(Nl.set(0, A.ry, 0)),
              Ku.setScalar(A.s),
            ),
            E[p].copy(Lo).multiply(Lo.makeRotationFromEuler(Nl.set(...r[p], "YXZ"))))
          : (Lo.compose(Wu.set(x[0], x[1], x[2]), Ll.setFromEuler(Nl.set(...r[p], "XYZ")), Ku.setScalar(1)), E[p].multiplyMatrices(E[x[3]], Lo)),
          (Nl.order = "XYZ"));
      }
    }
    dead(A, e) {
      let t = A.u.uB.value,
        i = A.K.big,
        s = i ? 2.6 : 1.25;
      ((A.u.uHit.value *= Math.exp(-e * 5)),
        (A.u.uGone.value = ii((A.t - s * 0.45) / (s * 0.55)) * 1.02 + 0.001),
        (A.u.uFlare.value = 0),
        A.parts.forEach((o, r) => {
          ((o.v.y -= 19 * e),
            o.p.addScaledVector(o.v, e),
            o.p.y < 0.22 * A.s && ((o.p.y = 0.22 * A.s), (o.v.y = Ss(o.v.y) * 0.35), (o.v.x *= 0.6), (o.v.z *= 0.6), (o.k *= 0.5)),
            o.q.premultiply(Ll.setFromAxisAngle(o.w, o.k * e)),
            t[r].compose(o.p, o.q, o.s));
        }),
        A.t > s && (A.m.visible = !1));
    }
  };
ma.n = 0;
var NQ = `float h3(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); } float n3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y), mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }
`,
  Zu = [
    [
      [0.62, 0.012, 0.07],
      [1.65, 0.1, 0.2],
      [3.2, 1.5, 1.3],
    ],
    [
      [1, 0.3, 0.02],
      [1.38, 0.76, 0.05],
      [2.3, 2.1, 1.1],
    ],
    [
      [0.1, 0.11, 0.72],
      [0.42, 0.66, 2.3],
      [2.5, 2.9, 4.2],
    ],
    [
      [0.22, 0.03, 0.46],
      [0.95, 0.34, 1.9],
      [2.7, 2, 3.8],
    ],
    [
      [0.7, 0.33, 0.05],
      [1.55, 1.02, 0.3],
      [3.2, 2.8, 1.9],
    ],
    [
      [0.1, 0.22, 0.02],
      [0.44, 0.78, 0.07],
      [1.9, 2.1, 0.85],
    ],
    [
      [0.05, 0.28, 0.4],
      [0.5, 1.2, 1.5],
      [2.2, 3, 3.2],
    ],
    [
      [0.17, 0.14, 0.13],
      [0.3, 0.25, 0.22],
      [0.5, 0.42, 0.36],
    ],
  ];
var JQ =
    NQ +
    `attribute vec4 aA, aB, aC, aD, aE; uniform float uNow; uniform vec3 uPal[24]; varying vec3 vW, vN, vQ, vLo, vMi, vHo; varying vec4 vK; varying float vL; varying vec3 vO;
void main(){ float sec = uNow - aA.w, a = sec / aB.w; if(sec < 0. || a > 1.){ gl_Position = vec4(2., 2., 2., 1.); return; } float age = a * 4.9, seed = aC.z, forth = 1. - exp(-sec * aE.z); vec3 T = aB.xyz, c;
  if(aE.y != 0.){ float an = aE.y * a, k = 1. - a * a; vec3 ax = normalize(aD.xyz); c = aA.xyz + (T * cos(an) + cross(ax, T) * sin(an)) * k; } else c = aA.xyz + T * (forth + a * .12) + vec3(0., aD.w * (1. - exp(-a * 2.6)), 0.);
  float rad = aC.x * (.30 + .70 * forth) * (1. + a * .16); if(aE.y != 0.) rad *= smoothstep(0., .18, a) * (1. - a * a * .8);
  vec3 n = normalize(position), way = normalize(T + vec3(1e-3, 1e-3, 0.)), rx = normalize(cross(vec3(0., 1., .01), way) + vec3(1e-4)); float r = -age * (.7 + .5 * fract(seed * 5.1)) / max(aC.y, 1.); vec3 q = n * cos(r) + cross(rx, n) * sin(r) + rx * dot(rx, n) * (1. - cos(r)); vL = n3(q * 1.9 + seed * 31.) * .62 + n3(q * 4.1 + seed * 17. + 4.) * .38;
  vec3 o = n * rad * (.70 + .60 * vL), N = n; if(aC.y > 1.01){ vec3 ax = normalize(aD.xyz); o += ax * dot(ax, o) * (aC.y - 1.); N = normalize(n - ax * dot(ax, n) * (1. - 1. / aC.y)); } vec3 w = c + o; float mine = max(age - .02, 0.);
  int p = int(aC.w + .5) * 3; vLo = uPal[p]; vMi = uPal[p + 1]; vHo = uPal[p + 2]; vN = N; vQ = q; vW = w; vO = aA.xyz; vK = vec4(exp(-mine * (.50 + .45 * fract(seed * 3.3)) / max(aE.x, .05)) * min(1., aE.x + .25), seed, a, mine); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); }`,
  OQ =
    "#define DR " +
    Pl +
    `
#define DW ` +
    [".40, .36", ".33, .27", ".24, .20", ".36, .30", ".46, .42"][Pl - 1] +
    `
uniform float uPR; uniform sampler2D uNoise; uniform vec3 uFogC, uInk, uLight; uniform float uSty; varying vec3 vW, vN, vQ, vLo, vMi, vHo, vO; varying vec4 vK; varying float vL;
void main(){ float heat = vK.x, seed = vK.y, age = vK.z * 4.9; vec3 N = normalize(vN), V = normalize(cameraPosition - vW); vec2 u1 = vQ.xy * .22 + vQ.z * vec2(.17, -.13) + seed; float a = texture2D(uNoise, u1).r, b = texture2D(uNoise, u1 * 2.3 + age * .03).g;
  float gone = smoothstep(1.7, 4.5, age + (fract(seed * 7.) - .5) * 1.1); if(b * .55 + vL * .45 < gone * 1.05) discard;
  float inner = max(dot(N, normalize(vO - vW + vec3(0., .001, 0.))), 0.), temp = heat * 1.10 + .55 * exp(-vK.w * 6.) * step(.3, heat) + .5 * inner * heat; temp -= max(vL - .42, 0.) * 2.6 * (1. - .72 * heat); temp += max(.42 - vL, 0.) * 1.7 * heat;
  float crack = 1. - smoothstep(.015, .06, abs(a - .5)); crack = max(crack, .7 * (1. - smoothstep(.02, .07, abs(b - .5)))); temp += crack * heat * .8 + (b - .5) * .4 * heat; float e = fwidth(temp) * 1.2 + .006; bool soft = uSty > 5.5 || (uSty > 1.5 && uSty < 2.5); if(soft) e = .09;
  float lit = smoothstep(soft ? .2 : .50, soft ? .9 : .55, N.y * .5 + vL * .45 + .12); vec3 fog = pow(uFogC, vec3(.65)); vec3 smoke = mix(vLo * .05 + uInk + .012, mix(vLo * .26 + uLight * .07, fog * .8 + .05, gone * .8), lit); smoke = mix(smoke, vLo * .9, smoothstep(.35, .5, inner) * smoothstep(.05, .2, heat));
  #if DR == 1
  smoke = mix(uInk, vLo * .10 + uLight * .10, step(.60, N.y * .5 + vL * .5 + .1));
  #elif DR == 2
  smoke = mix(uFogC * .22, uFogC * .85 + .05, lit); smoke = mix(smoke, uFogC, gone * .4);
  #elif DR == 3
  smoke = mix(vec3(.16, .075, .20), vec3(.50, .27, .30), lit); e = fwidth(temp) * .8 + .002;
  #elif DR == 4
  smoke = mix(vec3(.10, .095, .09), vec3(.42, .39, .35), lit); { vec2 px = gl_FragCoord.xy / uPR; float hh = abs(fract(dot(px, vec2(.75, .66)) / 5.2) - .5) * 2.; smoke = mix(smoke, uInk, step(hh, .5) * (1. - lit)); }
  #elif DR == 5
  smoke = mix(vec3(.05, .02, .07), vec3(.20, .11, .17), lit);
  #endif
  vec3 c = mix(smoke, vLo, smoothstep(.20 - e, .20 + e, temp)); c = mix(c, vMi, smoothstep(.38 - e, .38 + e, temp)); c = mix(c, mix(vMi * 1.1, vHo, .26), smoothstep(.68 - e, .68 + e, temp)); c = mix(c, vHo, smoothstep(1.06 - e, 1.06 + e, temp));
  c = mix(c, uInk * .5, smoothstep(DW, dot(N, V)) * (1. - smoothstep(.62, 1.0, temp)) * (soft || uSty > 3.5 ? 0. : 1.)); gl_FragColor = vec4(c, 1.); }`,
  zl = class {
    constructor(A, e = 380) {
      ((this.max = e), (this.now = 1), (this.i = 0), (this.hi = 0), (this.end = 0));
      let t = (this.g = new G.InstancedBufferGeometry());
      (t.setAttribute("position", new G.IcosahedronGeometry(1, 3).getAttribute("position")),
        (this.A = ["aA", "aB", "aC", "aD", "aE"].map((i) => {
          let s = new G.InstancedBufferAttribute(new Float32Array(e * 4).fill(i === "aB" ? 1 : -9), 4);
          return (s.setUsage(G.DynamicDrawUsage), t.setAttribute(i, s), s);
        })),
        (t.instanceCount = 0),
        (this.u = {
          uNow: { value: 1 },
          uPal: { value: Zu.flat().map((i) => L(...i)) },
          uNoise: NA.uNoise,
          uFogC: NA.uFogC,
          uInk: NA.uInk,
          uLight: NA.uLight,
          uSty: NA.uSty,
          uPR: NA.uPR,
        }),
        (this.m = new G.Mesh(t, new G.ShaderMaterial({ vertexShader: JQ, fragmentShader: OQ, uniforms: this.u }))),
        (this.m.frustumCulled = !1),
        A.add(this.m));
    }
    hue(A) {
      let [e, t] = A,
        i = this.u.uPal.value;
      (i[18].set(...t).multiplyScalar(0.85), i[19].set(...e).multiplyScalar(1.15), i[20].set(...e.map((s) => s * 1.3 + 1.5)));
    }
    put(A, e, t, i, s, { at: o = 0, str: r = 1, ax: a, rise: c = 0, hot: h = 1, swirl: l = 0, q: f = 15 } = {}) {
      let g = this.i,
        u = g * 4,
        [B, w, d, E, p] = this.A.map((I) => I.array),
        x = this.now + o;
      ((this.i = (g + 1) % this.max),
        (this.hi = Math.max(this.hi, g + 1)),
        (this.end = Math.max(this.end, x + t)),
        (B[u] = A.x),
        (B[u + 1] = A.y),
        (B[u + 2] = A.z),
        (B[u + 3] = x),
        (w[u] = e.x),
        (w[u + 1] = e.y),
        (w[u + 2] = e.z),
        (w[u + 3] = t),
        (d[u] = i),
        (d[u + 1] = r),
        (d[u + 2] = Math.random()),
        (d[u + 3] = s));
      let y = a || zQ;
      ((E[u] = y.x),
        (E[u + 1] = y.y),
        (E[u + 2] = y.z),
        (E[u + 3] = c),
        (p[u] = h),
        (p[u + 1] = l),
        (p[u + 2] = f),
        (p[u + 3] = 0),
        (this.dirty = 1));
    }
    update(A) {
      if (
        ((this.u.uNow.value = this.now += A),
        this.now > this.end && (this.i = this.hi = 0),
        (this.g.instanceCount = this.hi),
        (this.m.visible = this.hi > 0),
        this.dirty)
      ) {
        for (let e of this.A) e.needsUpdate = !0;
        this.dirty = 0;
      }
    }
    clear() {
      ((this.i = this.hi = 0), (this.end = 0), this.A[0].array.fill(-9), (this.A[0].needsUpdate = !0));
      for (let A = 0; A < this.max; A++) this.A[0].array[A * 4 + 3] = -99;
    }
    burst(A, e, t, { n: i = 15, d: s = 0.95, rise: o = 0.5, at: r = 0, hot: a = 1, wide: c = 1 } = {}) {
      for (let h = 0; h < i; h++) {
        let l = ((h + ZA(0, 0.6)) / i) * 6.283 * 2.4,
          f = -0.45 + 1.45 * ZA(1),
          g = Math.sqrt(Math.max(0, 1 - Math.min(1, Math.abs(f)) ** 2));
        this.put(A, L(Math.cos(l) * g * e * 0.7 * c, f * e * 0.52, Math.sin(l) * g * e * 0.6), s * ZA(0.8, 1.05), e * ZA(0.36, 0.58), t, {
          at: r + ZA(0, 0.05) * s,
          rise: e * o,
          hot: a,
        });
      }
    }
    crescent(A, e, t, i, s, o, { n: r = 15, d: a = 0.55, at: c = 0, sweep: h = 0.09, z: l = 0, hot: f = 1, push: g = 0.22 } = {}) {
      for (let u = 0; u < r; u++) {
        let B = u / (r - 1),
          w = pt(t, i, B),
          d = Math.sin(Math.PI * Je(B * 0.94 + 0.03)) ** 0.75,
          E = Math.cos(w),
          p = Math.sin(w),
          x = Math.sign(i - t);
        this.put(
          L(A.x + E * e, A.y + p * e, A.z + l * (B - 0.5)),
          L(E * e * g - p * x * e * 0.16, p * e * g + E * x * e * 0.16, 0.1),
          a * pt(0.8, 1.1, B),
          s * (0.25 + 0.85 * d),
          o,
          { at: c + B * h, str: 2.5, ax: L(-p, E, 0), hot: f, q: 18 },
        );
      }
    }
    bolt(A, e, t, i, { d: s = 0.42, at: o = 0, fork: r = 2, k: a = 14 } = {}) {
      let c = e.clone().sub(A),
        h = c.length(),
        l = [A.clone()];
      for (let g = 1; g < a; g++) {
        let u = A.clone().addScaledVector(c, g / a),
          B = h * 0.055 * (g % 2 ? 1 : -1);
        ((u.x += B * ZA(0.4, 1.3)), (u.y += ZA(-0.03, 0.03) * h), (u.z += ZA(-0.04, 0.04) * h), l.push(u));
      }
      l.push(e.clone());
      let f = (g, u, B, w) => {
        let d = u.clone().sub(g),
          E = d.length();
        this.put(g.clone().addScaledVector(d, 0.5), L(0, 0, 0), s * ZA(0.75, 1.1), B, i, {
          at: w,
          str: Math.max(1.2, (E * 0.62) / B),
          ax: d.divideScalar(E),
          q: 60,
          hot: 1.05,
        });
      };
      for (let g = 0; g < a; g++) f(l[g], l[g + 1], t * pt(1.15, 0.75, g / a), o + g * 0.004);
      for (let g = 0; g < r; g++) {
        let u = l[2 + (ZA(a - 5) | 0)],
          B = c
            .clone()
            .normalize()
            .multiplyScalar(h * 0.09),
          w = ZA(1) < 0.5 ? -1 : 1;
        for (let d = 0; d < 4; d++) {
          let E = u.clone().add(B);
          ((E.x += w * h * ZA(0.03, 0.1)), (E.y += ZA(-0.02, 0.05) * h), f(u, E, t * (0.55 - d * 0.11), o + 0.02), (u = E));
        }
      }
    }
    roots(A, e, t, i, s = 6, o = 0) {
      for (let r = 0; r < s; r++) {
        let a = (r / s) * 6.283 + ZA(-0.3, 0.3),
          c = L(A.x, 0.12, A.z);
        for (let h = 0; h < 4; h++) {
          a += ZA(-0.6, 0.6);
          let l = e / 4,
            f = L(Math.cos(a), 0, Math.sin(a) * 0.8);
          (this.put(c.clone().addScaledVector(f, l * 0.5), L(0, 0, 0), ZA(0.35, 0.6), t * (1 - h * 0.2), i, {
            at: o + h * 0.02,
            str: (l * 0.6) / (t * (1 - h * 0.2)),
            ax: f,
            q: 60,
          }),
            c.addScaledVector(f, l));
        }
      }
    }
    ring(A, e, t, i, s, { n: o = 20, d: r = 0.8, at: a = 0, rise: c = 0.15, hot: h = 1, arc: l = 6.283, a0: f = 0 } = {}) {
      for (let g = 0; g < o; g++) {
        let u = f + (g / o) * l + ZA(-0.1, 0.1),
          B = Math.cos(u),
          w = Math.sin(u);
        this.put(L(A.x + B * e, A.y + i * 0.3, A.z + w * e), L(B * (t - e), 0, w * (t - e)), r * ZA(0.8, 1.1), i * ZA(0.7, 1.15), s, {
          at: a,
          rise: i * c * 6,
          hot: h,
          q: 5.5,
        });
      }
    }
    pillar(A, e, t, i, s, { n: o = 13, d: r = 1, at: a = 0, hot: c = 1, over: h = 0.35 } = {}) {
      for (let l = 0; l < o; l++) {
        let f = l * 2.4,
          g = l / o;
        this.put(
          L(A.x + Math.cos(f) * e, A.y, A.z + Math.sin(f) * e * 0.7),
          L(Math.cos(f) * e * 0.25, t * g * 0.35, Math.sin(f) * e * 0.2),
          r * ZA(0.75, 1.05),
          i * ZA(0.7, 1.15) * (1 - g * 0.35),
          s,
          { at: a + g * h, rise: t * (0.5 + 0.5 * g), hot: c, q: 9 },
        );
      }
    }
    whirl(A, e, t, i, { n: s = 24, d: o = 0.8, span: r = 0.6, at: a = 0, turns: c = 6, tilt: h = 0.5, hot: l = 1 } = {}) {
      let f = L(0, Math.cos(h), Math.sin(h)).normalize(),
        g = L(1, 0, 0),
        u = L(0, 0, 0).crossVectors(f, g);
      for (let B = 0; B < s; B++) {
        let w = ZA(6.283),
          d = e * ZA(0.75, 1.15);
        this.put(
          A,
          L(0, 0, 0)
            .addScaledVector(g, Math.cos(w) * d)
            .addScaledVector(u, Math.sin(w) * d),
          o * ZA(0.8, 1.1),
          t * ZA(0.6, 1.2),
          i,
          { at: a + (B / s) * r, swirl: c, ax: f, hot: l },
        );
      }
    }
    thorns(A, e, t, i, { n: s = 7, r: o = 0.6, d: r = 0.8, at: a = 0, lean: c = 0.3 } = {}) {
      for (let h = 0; h < s; h++) {
        let l = (h / s) * 6.283 + ZA(-0.2, 0.2),
          f = Math.cos(l),
          g = Math.sin(l),
          u = e * ZA(0.7, 1.15),
          B = L(f * c, 1, g * c * 0.6).normalize();
        this.put(L(A.x + f * o, -0.1, A.z + g * o * 0.7), B.clone().multiplyScalar(u * 0.5), r * ZA(0.85, 1.05), t * ZA(0.8, 1.1), i, {
          at: a + h * 0.012,
          str: (u * 0.55) / t,
          ax: B,
          q: 24,
        });
      }
    }
    ward(A, e, t, i, { n: s = 9, d: o = 1, at: r = 0 } = {}) {
      for (let a = 0; a < s; a++) {
        let c = Math.PI + ((a + 0.5) / s) * Math.PI,
          h = 0.35 + (a % 3) * 0.55;
        this.put(L(A.x, h, A.z), L(Math.cos(c) * e, 0, Math.sin(c) * e * 0.8), o * ZA(0.85, 1.1), t * ZA(0.85, 1.1), i, {
          at: r + a * 0.018,
          rise: 0.25,
          str: 1.35,
          q: 11,
          hot: 0.85,
        });
      }
    }
  },
  zQ = L(0, 1, 0);
var Tp = { value: Zu.flat().map((n) => L(...n)) },
  Ts = 44,
  ks = 8,
  ju = 0;
var qu = 2,
  kp = 3,
  Ia = 4;
var Ys = 0,
  Yp = 1,
  _u = 2;
var Wl = 0,
  Lp = 1,
  Xl = 2;
var Np = 4,
  Zl = 5;
var jl = 8;
var ql = `uniform sampler2D uNoise; uniform vec3 uPal[24], uInk; uniform float uDark; vec3 band(float t, int p, float e){ vec3 lo = uPal[p * 3], mi = uPal[p * 3 + 1], ho = uPal[p * 3 + 2]; vec3 c = mix(lo * .05 + uInk, lo * .75, smoothstep(.16 - e, .16 + e, t)); c = mix(c, mi, smoothstep(.40 - e, .40 + e, t)); c = mix(c, mix(mi, ho, .45), smoothstep(.70 - e, .70 + e, t)); return mix(c, ho, smoothstep(1.0 - e, 1.0 + e, t)); }
float h1(float n){ return fract(sin(n * 91.7) * 4375.5); }
`,
  Vl = () => ({ uNoise: NA.uNoise, uInk: NA.uInk, uDark: NA.uDark, uTime: NA.uTime, uPal: Tp }),
  VQ = `attribute vec3 aC, aU; uniform float uAge, uHead, uTail, uSt, uThin; uniform vec3 uMove; varying float vU, vE, vF; varying vec3 vN, vW;
void main(){ vU = aU.x; vE = aU.y; vF = aU.z; float g = 1.; if(uSt > 1.5 && uSt < 2.5) g = pow(clamp((uHead - vU) * 5., 0., 1.), .7); if(uSt > 2.5 && uSt < 3.5 || uSt > 4.5) g = min(1., min((uHead - vU) * 7., (vU - uTail) * 5.)); g = max(g, 0.); float th = pow(max(1. - uAge, 0.), uThin); vec3 p = aC + position * g * th + uMove; vN = normal; vW = p; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,
  KQ =
    ql +
    `uniform float uAge, uHead, uTail, uSt, uSeed, uLen, uTime; uniform int uP; varying float vU, vE, vF; varying vec3 vN, vW;
void main(){ if(vU > uHead || vU < uTail) discard; vec3 V = normalize(cameraPosition - vW), N = normalize(vN); if(uSt > .5 && uSt < 1.5) N = normalize(cross(dFdx(vW), dFdy(vW))); if(dot(N, V) < 0.) N = -N; float a = uAge, fr = dot(N, V), L = uLen; float n1 = texture2D(uNoise, vec2(vU * L * .11 + uSeed, vE * .40 + uSeed * 3.)).r, n2 = texture2D(uNoise, vec2(vU * L * .022 + uSeed * 2., vE * .75 + vF * .12 + uSeed)).g, t = 0., e = .012, al = 1.;
  if(uSt < .5){ float o = vE * .5 + .5; t = 1.30 - a * 1.55 - (1. - o) * 1.25 - (n2 - .5) * 1.5 * (.55 + a) + .5 * smoothstep(.10, 0., uHead - vU) * step(uHead, 1.) + vF * .12; float gone = smoothstep(.16, 1., a) * 1.35; if(n2 * .72 + o * .42 + vU * .12 < gone) discard; }
  else if(uSt < 1.5){ t = 1.22 - a * .35 - smoothstep(.35, .95, 1. - fr) * .72 + (N.x * .5 + N.y * .3) * .25; e = .004; }
  else if(uSt < 2.5){ float cr = 1. - smoothstep(.0, .05, abs(n1 - .5)); t = .06 + .20 * step(.35, N.y * .6 + N.x * .4) + 1.5 * smoothstep(.20, .0, uHead - vU) * (1. - smoothstep(.15, .4, a)) + cr * 1.15 * (1. - smoothstep(.35, .8, a)); float gone = smoothstep(.62, 1., a) * 1.1; if(n1 < gone) discard; }
  else if(uSt < 3.5){ t = 1.2 - (n2 - .5) * 2.0 - (1. - fr) * .9 - a * .3 + smoothstep(.12, 0., uHead - vU) * .5; }
  else if(uSt < 4.5){ float s = texture2D(uNoise, vec2(vE * .55 + uSeed, vU * .05 - uTime * .05)).g, k = (1. - a) * smoothstep(0., .12, a + .06); t = .55 + s * .7 - abs(vE) * .35 - vU * .25; al = step(.36 + a * .3, s + (1. - vU) * .28) * k * .66 * smoothstep(1., .72, vU); if(al < .02) discard; }
  else { float hi = smoothstep(.86, .88, dot(N, normalize(vec3(-.45, .75, .5)))); t = .24 + .30 * step(.05, N.y * .8 + N.x * -.3) + hi * 1.2 - (1. - fr) * .25; }
  gl_FragColor = vec4(band(t, uP, e + fwidth(t) * .8), al); }`,
  WQ = "varying vec2 vQ; void main(){ vQ = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
  XQ =
    ql +
    `uniform float uAge, uSeed, uNn, uTime; uniform int uK, uP; varying vec2 vQ; const float TAU = 6.28318;
void main(){ float r = length(vQ), an = atan(vQ.y, vQ.x) / TAU + .5, a = uAge, t = -1., al = 1., o = 1. - pow(1. - min(a * 5., 1.), 3.); vec4 n = texture2D(uNoise, vQ * .35 + uSeed), rn = texture2D(uNoise, vec2(an * 2., uSeed));
  if(uK == 0){ float q = an * uNn, k = floor(q), f = abs(fract(q) - .5) * 2.; float ln = mix(.45, 1., h1(k + floor(uSeed * 50.))); float R = mix(.24, ln, pow(1. - f, 2.2)) * mix(.55, 1., min(a * 9., 1.)); float d = 1. - r / R; if(d < 0. || r < R * smoothstep(.28, 1., a) * 1.05) discard; t = .30 + d * 2.0 - a * .55; }
  else if(uK == 1){ float g = 1. - pow(1. - min(a * 6., 1.), 3.), best = 0.; for(int j = 0; j < 2; j++){ float m = uNn * (j == 0 ? 1. : 1.7), q = an * m + (texture2D(uNoise, vec2(r * .9 + float(j) * .37, floor(an * m) * .13 + uSeed)).a - .5) * 0. + (texture2D(uNoise, vec2(r * 1.5, uSeed + float(j) * .4)).r - .5) * 2.4 * r + (abs(fract(r * 5. + h1(floor(an * m))) - .5) - .25) * .35, k = floor(q), ln = mix(.35, 1., h1(k + float(j) * 17. + floor(uSeed * 40.))) * g * (j == 0 ? 1. : .62); float d = abs(fract(q) - .5) / m * TAU * max(r, .04), w = .050 * (1. - r / ln) * (j == 0 ? 1. : .6); if(r < ln) best = max(best, 1. - d / max(w, .0001)); } best = max(best, 1. - r / (.13 * g)); if(best <= 0.) discard; t = best * 2.1 - a * 1.7 + .05; al = smoothstep(1., .8, a); }
  else if(uK == 2){ float ro = an + uTime * .02, q = ro * uNn, k = floor(q), f = abs(fract(q) - .5) * 2., ev = mod(k, 2.); float R = mix(1., .68, ev) * o, w = 1. - smoothstep(.5, 1., a); float body = r < .30 * o ? 1. - r / (.30 * o) : -1.; float ray = r > .37 * o && r < R ? (1. - (r - .37 * o) / (R - .37 * o)) * .62 * w - f * .5 + .05 : -1.; float rg = r > .325 * o && r < .35 * o ? .5 * w : -1.; float d = max(max(body, ray), rg); if(d < 0.) discard; t = .42 + d * 1.5 - a * .4; al = smoothstep(1., .7, a); }
  else if(uK == 3){ float cl = 1. - smoothstep(.7, 1., a), R0 = .30 * cl * o; if(r < R0){ gl_FragColor = vec4(0., 0., 0., 1.); return; } float s = an * uNn + .55 / (r + .12) * uNn * .5 - uTime * 1.6 + uSeed, f = fract(s); float d = f * (1. - r) + (texture2D(uNoise, vec2(s * .2, r * .5)).g - .5) * .5; float ed = (1. - smoothstep(.35, 1.0 * o * cl + .001, r)); if(d < .30 - ed * .22 || r > o * cl) discard; t = d * 1.5 + (1. - smoothstep(R0, R0 + .16, r)) * 1.1 - .1; }
  else if(uK == 4){ float R = (.86 * o + (n.r - .5) * .5) * (1. - smoothstep(.75, 1., a) * .4); float d = R - r; if(d < 0. || n.g < smoothstep(.55, 1., a) * 1.1) discard; vec2 g = vQ * 4.5 + uSeed, id = floor(g), fq = fract(g) - .5; float h = h1(id.x * 7.3 + id.y * 13.1), br = .42 * fract(uTime * .6 + h) * step(.35, h), dl = length(fq + (vec2(h, fract(h * 7.)) - .5) * .25); float bub = 1. - smoothstep(.0, .06, abs(dl - br)); t = .22 + (1. - smoothstep(.0, .07, d)) * .75 + bub * .7 * step(.1, d) - a * .15; }
  else if(uK == 5){ float R = 1. - pow(1. - a, 3.); R *= .97; float w = (.022 + .105 * (1. - a)) * (.65 + .6 * rn.r); float d = R - r; if(d < 0. || d > w || rn.g < smoothstep(.35, 1., a) * 1.05) discard; t = 1.5 * (1. - d / w) * (1. - a * .6) + .1; }
  else if(uK == 6){ vec2 p = vQ; float hw = p.y > .1 ? .72 : .72 * sqrt(max(0., 1. - pow((.1 - p.y) / 1.02, 1.7))); float top = .86 + .08 * cos(p.x * 4.4); float d = min(hw - abs(p.x), top - p.y); if(d < 0. || p.y > -1. + 2. * o + .0 || n.r < smoothstep(.55, 1., a) * 1.1) discard; float cr = min(abs(p.x), abs(p.y - .22)); t = .05 + .9 * step(d, .10) + .5 * step(d, .035) + step(cr, .055) * step(.16, d) * 1.05 + .15 * step(p.x, 0.); t *= 1. - a * .35; }
  else if(uK == 7){ vec2 p = vQ; float op = o * (1. - smoothstep(.8, 1., a)); float h = .46 * op * (1. - p.x * p.x); float d = h - abs(p.y); float lash = -1.; if(p.y > 0. || p.y < 0.){ float q = p.x * 4.5, f = abs(fract(q) - .5) * 2.; lash = (.30 * op * (1. - abs(p.x)) - (abs(p.y) - h)) * step(.08, abs(p.y) - h) - f * .22; } float pr = length(p * vec2(1., 1.)); if(d < 0. && lash < 0.) discard; if(d < 0.) t = .75; else { t = d < .07 ? 1.1 : .12; if(pr < .30) t = .85 + (1. - pr / .30) * .5; if(abs(p.x) < .06 && pr < .28) t = 0.; } }
  else if(uK == 8){ float s = texture2D(uNoise, vec2(an * 3., uSeed)).r, s2 = texture2D(uNoise, vec2(an * 9., uSeed + .3)).g; float R = (.30 + .70 * pow(clamp(s * .6 + s2 * .55, 0., 1.), 2.4)) * o; float d = R - r; vec2 g = vQ * 6. + uSeed * 3., id = floor(g); float h = h1(id.x * 3.1 + id.y * 17.7), dr = .30 * h * step(.55, h) - length(fract(g) - .5); if(r > .95 * o || r < .3) dr = -1.; if(max(d, dr) < 0. || n.g < smoothstep(.6, 1., a) * 1.1) discard; t = .30 + .35 * step(.06, d) * (1. - a) + step(.72, n.b) * .8 * (1. - a) + (1. - min(a * 5., 1.)) * .9; }
  else { float d1 = .86 - r, d2 = length(vQ - vec2(.40, .20)) - .74; float d = min(d1, d2); if(d < 0. || n.r < smoothstep(.6, 1., a) * 1.1 || vQ.y > 1. - 0. + 0. * o || an > o * 1.05) discard; t = .45 + smoothstep(.10, .0, d1) * .75 + d * .4; }
  gl_FragColor = vec4(band(t, uP, .008 + fwidth(t) * .8), al); }`,
  ZQ = `attribute vec2 aG; uniform float uAge, uSeed, uR, uH, uNn; varying float vY, vAn; varying vec3 vN, vW; float h1(float n){ return fract(sin(n * 91.7) * 4375.5); }
void main(){ float an = aG.x * 6.28318, y = aG.y, a = uAge, q = aG.x * uNn, k = floor(q + .5), f = 1. - abs(q - k) * 2.; k = mod(k, uNn); float sp = .30 + .85 * pow(max(f, 0.), 1.6) * (.45 + .55 * h1(k + floor(uSeed * 60.))); float up = pow(sin(min(a * 1.15 + .06, 1.) * 3.14159), .7), out_ = 1. - pow(1. - a, 3.); float r = uR * (.30 + .70 * out_) * (1. + y * y * (.35 + .5 * a)), h = uH * sp * up * y; vec3 p = vec3(cos(an) * r, h, sin(an) * r * .85); vN = normalize(vec3(cos(an), .55 - y * .5, sin(an))); vec4 w = modelMatrix * vec4(p, 1.); vY = y; vAn = aG.x; vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
  jQ =
    ql +
    `uniform float uAge, uSeed; uniform int uP; varying float vY, vAn; varying vec3 vN, vW;
void main(){ vec3 N = normalize(vN), V = normalize(cameraPosition - vW); float ins = gl_FrontFacing ? 1. : 0.; if(ins < .5) N = -N; float n = texture2D(uNoise, vec2(vAn * 4. + uSeed, vY * .5 - uAge * .4)).g; if(n + (1. - vY) * .3 < smoothstep(.45, 1., uAge) * 1.35) discard; float hi = smoothstep(.80, .83, dot(N, normalize(vec3(-.4, .5, .75)))); float t = .22 + .28 * step(.45, n + vY * .25) + smoothstep(.70, 1., vY) * .55 + hi * .65 + (1. - min(uAge * 5., 1.)) * .8 - (1. - ins) * .18; gl_FragColor = vec4(band(t, uP, .01 + fwidth(t) * .8), 1.); }`,
  qQ = `attribute vec4 aA, aB, aS, aD; uniform float uNow; varying vec3 vN, vW, vO; varying vec4 vK; mat3 rot(vec3 a, float s){ float c = cos(s), i = 1. - c, k = sin(s); return mat3(a.x * a.x * i + c, a.x * a.y * i + a.z * k, a.x * a.z * i - a.y * k, a.x * a.y * i - a.z * k, a.y * a.y * i + c, a.y * a.z * i + a.x * k, a.x * a.z * i + a.y * k, a.y * a.z * i - a.x * k, a.z * a.z * i + c); }
void main(){ float s = uNow - aA.w, t = s / aB.w; if(s < 0. || t > 1.){ gl_Position = vec4(2., 2., 2., 1.); return; } vec3 p, v = aB.xyz; float md = aD.y, sz = aS.x; if(md < .5){ float dr = 1.6, e = (1. - exp(-dr * s)) / dr; p = aA.xyz + v * e + vec3(0., -.5 * aD.x * s * s, 0.); v = v * exp(-dr * s) + vec3(0., -aD.x * s, 0.); if(p.y < .06){ p.y = .06; v *= .05; } sz *= min(1., (1. - t) * 3.5); }
  else if(md < 1.5){ float k = 1. - t * t, an = t * 3.4; p = aA.xyz + rot(vec3(0., .5, .866), an) * v * k; v = -v; sz *= min(1., t * 6.) * (.25 + .75 * k); } else { p = aA.xyz + v * (1. - pow(1. - t, 2.)); sz *= t < .78 ? 1. - pow(1. - t / .78, 3.) : 1. + (t - .78) * 1.8; }
  vec3 q = position; vN = normal; float vl = length(v); if(aD.z < .5){ vec3 ax = normalize(vec3(fract(aS.z * 3.) - .5, fract(aS.z * 7.) - .5, fract(aS.z * 13.) - .5) + .01); mat3 R = rot(ax, aS.z * 40. + s * (4. + 9. * fract(aS.z * 5.))); q.y *= aS.y; q = R * q; vN = R * vN; } else if(vl > .01){ vec3 d = v / vl, sd = normalize(cross(d, vec3(.01, .02, 1.))), u2 = cross(sd, d); float st = 1. + min(vl * .09, 2.4) * aS.y; q = sd * q.x + d * q.y * st + u2 * q.z; vN = sd * vN.x + d * vN.y + u2 * vN.z; }
  vec3 w = p + q * sz; vW = w; vO = position; vK = vec4(t, aS.w, aD.w, aS.z); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); }`,
  _Q = (n) =>
    "#define SH " +
    n +
    `
` +
    ql +
    `varying vec3 vN, vW, vO; varying vec4 vK;
void main(){ vec3 V = normalize(cameraPosition - vW), N = normalize(vN); if(SH == 0) N = normalize(cross(dFdx(vW), dFdy(vW))); if(dot(N, V) < 0.) N = -N; float a = vK.x, hot = vK.z, fr = dot(N, V), t; int p = int(vK.y + .5);
  #if SH == 0
  t = hot * (1.35 - a * 1.5) + (N.x * -.5 + N.y * .7) * .28 - .02;
  #elif SH == 1
  t = .28 + .26 * step(.0, N.y) + smoothstep(.84, .87, dot(N, normalize(vec3(-.45, .7, .55)))) + hot * (1. - a) * .8 - (1. - fr) * .25;
  #elif SH == 2
  t = .45 + hot * .7 * (1. - a) + vO.y * .4 + .2 * step(0., vO.x);
  #else
  if(a > .78 && fract(atan(vO.x, vO.y) * 2.4 + vK.w) < (a - .78) * 5.5) discard; t = .10 + smoothstep(.62, .40, fr) * .75 + smoothstep(.90, .93, dot(N, normalize(vec3(-.45, .7, .55)))) + a * a * .55;
  #endif
  gl_FragColor = vec4(band(t, p, .01 + fwidth(t) * .8), 1.); }`,
  $Q = [L(0, 0, 0), L(0, 0, 0), L(0, 0, 0), L(0, 0, 0)],
  Kl = class {
    constructor(A, e) {
      ((this.scene = A),
        (this.now = 1),
        (this.k = e ? 0.55 : 1),
        (this.L = []),
        (this.sw = []),
        (this.dc = []),
        (this.cr = []),
        (this.sh = [0, 1, 2, 3].map((t) => this.bank(t, e ? 90 : 170))));
    }
    free(A, e) {
      let t = A.find((i) => !i.on);
      return (t || (A.length > 46 ? (t = A.reduce((i, s) => (s.t / s.d > i.t / i.d ? s : i))) : ((t = e()), A.push(t))), t);
    }
    sweep(A, { w: e = 0.3, t, pal: i = 0, st: s = ju, d: o = 0.6, hd: r = 0.1, tail: a, side: c, mv: h, thin: l = 0, len: f } = {}) {
      let g = this.free(this.sw, () => {
          let M = new G.BufferGeometry(),
            R = (Ts + 1) * (ks + 1),
            C = [];
          for (let [b, S] of [
            ["position", 3],
            ["normal", 3],
            ["aC", 3],
            ["aU", 3],
          ]) {
            let O = new G.BufferAttribute(new Float32Array(R * S), S);
            (O.setUsage(G.DynamicDrawUsage), M.setAttribute(b, O));
          }
          for (let b = 0; b < Ts; b++)
            for (let S = 0; S < ks; S++) {
              let O = b * (ks + 1) + S,
                k = O + ks + 1;
              C.push(O, O + 1, k, O + 1, k + 1, k);
            }
          M.setIndex(C);
          let D = {
              ...Vl(),
              uAge: { value: 0 },
              uHead: { value: 0 },
              uTail: { value: 0 },
              uSt: { value: 0 },
              uThin: { value: 0 },
              uSeed: { value: 0 },
              uLen: { value: 1 },
              uP: { value: 0 },
              uMove: { value: L(0, 0, 0) },
            },
            P = (b) =>
              new G.ShaderMaterial({ vertexShader: VQ, fragmentShader: KQ, uniforms: D, side: G.DoubleSide, transparent: b, depthWrite: !b }),
            T = new G.Mesh(M, P(!1));
          return ((T.frustumCulled = !1), this.scene.add(T), { m: T, u: D, solid: T.material, clear: P(!0) });
        }),
        u =
          typeof A == "function"
            ? A
            : (M) => {
                let R = M * (A.length - 1),
                  C = Math.min(A.length - 2, R | 0);
                return L(0, 0, 0).lerpVectors(A[C], A[C + 1], R - C);
              },
        B = g.m.geometry.attributes,
        w = [],
        [d, E, p, x] = $Q,
        y = 0;
      for (let M = 0; M <= Ts; M++) (w.push(u(M / Ts)), M && (y += w[M].distanceTo(w[M - 1])));
      x.set(0, 0, 0);
      for (let M = 0; M <= Ts; M++) {
        let R = M / Ts;
        (d.subVectors(w[Math.min(Ts, M + 1)], w[Math.max(0, M - 1)]).normalize(),
          c ? E.copy(typeof c == "function" ? c(R, w[M]) : c) : E.copy(x.lengthSq() ? x : Math.abs(d.y) > 0.9 ? L(1, 0, 0) : L(0, 1, 0)),
          E.addScaledVector(d, -E.dot(d)).normalize(),
          x.copy(E),
          p.crossVectors(d, E).normalize());
        let C = typeof e == "function" ? e(R) : e,
          D = t === void 0 ? C * 0.34 : typeof t == "function" ? t(R) : t;
        for (let P = 0; P <= ks; P++) {
          let T = (P / ks) * 6.28318,
            b = Math.cos(T),
            S = Math.sin(T),
            O = M * (ks + 1) + P;
          B.position.setXYZ(O, E.x * b * C + p.x * S * D, E.y * b * C + p.y * S * D, E.z * b * C + p.z * S * D);
          let k = b * D,
            X = S * C,
            z = Math.hypot(k, X) || 1;
          (B.normal.setXYZ(O, (E.x * k + p.x * X) / z, (E.y * k + p.y * X) / z, (E.z * k + p.z * X) / z),
            B.aC.setXYZ(O, w[M].x, w[M].y, w[M].z),
            B.aU.setXYZ(O, R, b, S));
        }
      }
      for (let M in B) B[M].needsUpdate = !0;
      Object.assign(g, { on: 1, t: 0, d: o, hd: r, tail: a, mv: h, lin: 0 });
      let I = g.u;
      return (
        (I.uAge.value = 0),
        (I.uHead.value = 0),
        (I.uTail.value = -0.01),
        (I.uSt.value = s),
        (I.uThin.value = l),
        (I.uSeed.value = Math.random()),
        (I.uLen.value = f || y),
        (I.uP.value = i),
        I.uMove.value.set(0, 0, 0),
        (g.m.material = s === Ia ? g.clear : g.solid),
        (g.m.renderOrder = s === Ia ? 6 : 0),
        (g.m.visible = !0),
        g
      );
    }
    decal(A, e, t, i, s = 0.8, { flat: o = 0, rot: r = 0, n: a = 9, asp: c = 1, to: h, order: l = 5, tilt: f = 0, grow: g = 0, top: u = 0 } = {}) {
      let B = this.free(this.dc, () => {
        let d = { ...Vl(), uAge: { value: 0 }, uSeed: { value: 0 }, uNn: { value: 9 }, uK: { value: 0 }, uP: { value: 0 } },
          E = new G.Mesh(
            (this.quad ||= new G.PlaneGeometry(2, 2)),
            new G.ShaderMaterial({ vertexShader: WQ, fragmentShader: XQ, uniforms: d, transparent: !0, depthWrite: !1, side: G.DoubleSide }),
          );
        return ((E.frustumCulled = !1), this.scene.add(E), { m: E, u: d });
      });
      Object.assign(B, { on: 1, t: 0, d: s, flat: o, rot: r, s: t, asp: c, p: e.clone(), to: h, tilt: f, grow: g });
      let w = B.u;
      return (
        (w.uK.value = A),
        (w.uP.value = i),
        (w.uSeed.value = Math.random()),
        (w.uNn.value = a),
        (w.uAge.value = 0),
        (B.m.material.depthTest = !u),
        (B.m.renderOrder = o ? 5 : l < 0 ? l : l + 3),
        (B.m.visible = !0),
        this.pose(B),
        B
      );
    }
    pose(A) {
      let e = A.t / A.d;
      A.to ? A.m.position.lerpVectors(A.p, A.to, e) : A.m.position.copy(A.p);
      let t = A.s * (1 + A.grow * e);
      (A.m.scale.set(t, t * A.asp, 1),
        A.flat
          ? A.m.rotation.set(-Math.PI / 2, 0, A.rot)
          : this.cam && (A.m.quaternion.copy(this.cam.quaternion), A.tilt && A.m.rotateX(A.tilt), A.rot && A.m.rotateZ(A.rot)));
    }
    crown(A, e, t, i, s = 0.7, o = 11) {
      let r = this.free(this.cr, () => {
        let c = new G.BufferGeometry(),
          h = 66,
          l = 7,
          f = [],
          g = [];
        for (let w = 0; w <= l; w++) for (let d = 0; d <= h; d++) f.push(d / h, w / l);
        for (let w = 0; w < l; w++)
          for (let d = 0; d < h; d++) {
            let E = w * (h + 1) + d,
              p = E + h + 1;
            g.push(E, p, E + 1, E + 1, p, p + 1);
          }
        (c.setAttribute("aG", new G.Float32BufferAttribute(f, 2)),
          c.setAttribute("position", new G.Float32BufferAttribute(new Float32Array((f.length / 2) * 3), 3)),
          c.setIndex(g));
        let u = { ...Vl(), uAge: { value: 0 }, uSeed: { value: 0 }, uR: { value: 1 }, uH: { value: 1 }, uNn: { value: 9 }, uP: { value: 0 } },
          B = new G.Mesh(c, new G.ShaderMaterial({ vertexShader: ZQ, fragmentShader: jQ, uniforms: u, side: G.DoubleSide }));
        return ((B.frustumCulled = !1), this.scene.add(B), { m: B, u });
      });
      (Object.assign(r, { on: 1, t: 0, d: s }), r.m.position.copy(A), (r.m.visible = !0));
      let a = r.u;
      return ((a.uR.value = e), (a.uH.value = t), (a.uP.value = i), (a.uSeed.value = Math.random()), (a.uNn.value = o), (a.uAge.value = 0), r);
    }
    bank(A, e) {
      let t = [
          () => new G.ConeGeometry(0.34, 1.7, 4, 1),
          () => {
            let a = new G.SphereGeometry(0.5, 9, 8),
              c = a.attributes.position;
            for (let h = 0; h < c.count; h++) {
              let l = c.getY(h);
              if (l < 0) {
                let f = 1 + l * 1.3;
                (c.setX(h, c.getX(h) * f), c.setZ(h, c.getZ(h) * f), c.setY(h, l * 1.9));
              }
            }
            return (a.computeVertexNormals(), a);
          },
          () => {
            let a = new G.SphereGeometry(0.5, 8, 6),
              c = a.attributes.position;
            for (let h = 0; h < c.count; h++) {
              let l = c.getY(h);
              (c.setZ(h, c.getZ(h) * 0.14 + l * l * 0.5), c.setX(h, c.getX(h) * (0.75 - l * 0.5)), c.setY(h, l * 1.7));
            }
            return (a.computeVertexNormals(), a);
          },
          () => new G.IcosahedronGeometry(1, 3),
        ][A](),
        i = new G.InstancedBufferGeometry();
      ((i.index = t.index), i.setAttribute("position", t.attributes.position), i.setAttribute("normal", t.attributes.normal));
      let s = ["aA", "aB", "aS", "aD"].map((a) => {
        let c = new G.InstancedBufferAttribute(new Float32Array(e * 4).fill(a === "aB" ? 1 : a === "aA" ? -99 : 0), 4);
        return (c.setUsage(G.DynamicDrawUsage), i.setAttribute(a, c), c);
      });
      i.instanceCount = 0;
      let o = { ...Vl(), uNow: { value: 1 } },
        r = new G.Mesh(i, new G.ShaderMaterial({ vertexShader: qQ, fragmentShader: _Q(A), uniforms: o, side: G.DoubleSide }));
      return ((r.frustumCulled = !1), this.scene.add(r), { m: r, g: i, u: o, A: s, n: e, i: 0, hi: 0, end: 0 });
    }
    bit(A, e, t, i, s, o, { str: r = 1, g: a = 14, mode: c = 0, hot: h = 1, at: l = 0 } = {}) {
      let f = this.sh[A],
        g = f.i,
        u = g * 4,
        [B, w, d, E] = f.A.map((p) => p.array);
      ((f.i = (g + 1) % f.n),
        (f.hi = Math.max(f.hi, g + 1)),
        (f.end = Math.max(f.end, this.now + l + i)),
        B.set([e.x, e.y, e.z, this.now + l], u),
        w.set([t.x, t.y, t.z, i], u),
        d.set([s, r, Math.random(), o], u),
        E.set([a, c, A === Ys || A === _u ? 0 : 1, h], u),
        (f.dirty = 1));
    }
    spray(A, e, t, i, s, o, { s: r = 0.2, life: a = 0.9, dir: c, wide: h = 1, ...l } = {}) {
      t = Math.ceil(t * this.k);
      for (let f = 0; f < t; f++) {
        let g = ZA(6.283),
          u = ZA(0.35, 1) * i,
          B = L(Math.cos(g) * u * h, s * ZA(0.35, 1.1), Math.sin(g) * u * 0.8);
        (c && B.addScaledVector(c, i * ZA(0.4, 1.2)),
          this.bit(A, L(e.x + ZA(-0.2, 0.2), e.y + ZA(-0.2, 0.3), e.z + ZA(-0.2, 0.2)), B, a * ZA(0.65, 1.1), r * ZA(0.55, 1.35), o, l));
      }
    }
    update(A, e) {
      ((this.cam = e), (this.now += A));
      for (let t of this.sw)
        if (t.on) {
          t.t += A;
          let i = t.t / t.d;
          if (i >= 1) {
            ((t.on = 0), (t.m.visible = !1));
            continue;
          }
          let s = t.u;
          ((s.uAge.value = i),
            (s.uHead.value = t.lin ? Math.min(1.03, t.t / t.lin) : 1.03 * (t.hd ? 1 - (1 - Math.min(1, t.t / t.hd)) ** 2 : 1)),
            (s.uTail.value = t.tail ? Je((t.t - t.tail[0]) / t.tail[1], -0.01, 1.02) : -0.01),
            t.mv && s.uMove.value.copy(t.mv).multiplyScalar(Cp.out(i)));
        }
      for (let t of this.dc)
        if (t.on) {
          if (((t.t += A), t.t >= t.d)) {
            ((t.on = 0), (t.m.visible = !1));
            continue;
          }
          ((t.u.uAge.value = t.t / t.d), this.pose(t));
        }
      for (let t of this.cr)
        if (t.on) {
          if (((t.t += A), t.t >= t.d)) {
            ((t.on = 0), (t.m.visible = !1));
            continue;
          }
          t.u.uAge.value = t.t / t.d;
        }
      for (let t of this.sh)
        if (((t.u.uNow.value = this.now), this.now > t.end && (t.i = t.hi = 0), (t.g.instanceCount = t.hi), (t.m.visible = t.hi > 0), t.dirty)) {
          for (let i of t.A) i.needsUpdate = !0;
          t.dirty = 0;
        }
    }
    clear() {
      for (let A of [this.sw, this.dc, this.cr]) for (let e of A) ((e.on = 0), (e.m.visible = !1));
      for (let A of this.sh) ((A.i = A.hi = 0), (A.end = 0), (A.m.visible = !1), (A.g.instanceCount = 0));
    }
    hallHue(A, e) {
      Tp.value[18 + A].copy(e);
    }
  };
var _l = (n) => {
  let A = new G.CatmullRomCurve3(n);
  return (e) => A.getPoint(Je(e));
};
var { sin: Hi, cos: rn, PI: $u, min: Un, max: Vt, abs: MR, random: an, hypot: Jp, atan2: RR } = Math,
  IA = (n = 1, A) => (A === void 0 ? an() * n : n + an() * (A - n)),
  Qa = (n, A = 0, e = 1) => (n < A ? A : n > e ? e : n),
  AM = (n) => 1 - (1 - n) ** 3;
var vR = L(0, 1, 0),
  [Rt, zo, lt, be, vt, bn] = [0, 1, 2, 3, 4, 5],
  $l = class {
    constructor(A, e, t) {
      ((this.G = e),
        (this.low = t),
        (this.S = new zl(A, t ? 300 : 460)),
        (this.Fm = new Kl(A, t)),
        (this.B = new Sl(A)),
        (this.run = []),
        (this.t = 0),
        (this.li = [0, 1, 2, 3].map(() => ({ t: 9, d: 1, i: 0, c: [0, 0, 0] }))),
        (this.clouds = []));
    }
    at(A, e) {
      this.run.push({ a: this.t + A, f: e });
    }
    go(A, e, t, i) {
      this.run.push({ a: this.t + A, d: e, g: t, end: i });
    }
    tick(A, e) {
      this.t += A;
      let t = this.run;
      this.run = [];
      for (let i of t) {
        if (this.t < i.a) {
          this.run.push(i);
          continue;
        }
        if (i.f) i.f();
        else {
          let s = Qa((this.t - i.a) / i.d);
          (i.g(s, A), s >= 1 ? i.end?.() : this.run.push(i));
        }
      }
      (this.S.update(A),
        this.Fm.update(A, e),
        this.B.update(A),
        this.li.forEach((i, s) => {
          i.t += A;
          let o = Vt(0, 1 - i.t / i.d);
          NA.uLC.value[s].set(...i.c).multiplyScalar(i.i * o * o);
        }));
      for (let i of this.clouds) {
        if (((i.t += A), an() < A * (this.low ? 14 : 26))) {
          let s = IA(6.28),
            o = i.r * Math.sqrt(an());
          this.S.put(
            L(i.p.x + rn(s) * o, 0.3, i.p.z + Hi(s) * o),
            L(IA(-0.4, 0.4), IA(0.2, 0.8), IA(-0.4, 0.4)),
            IA(1.1, 1.9),
            IA(0.55, 1.15),
            i.pal,
            { rise: 0.9, q: 3, hot: i.hot ?? 0.8 },
          );
        }
        if (((i.tk = (i.tk || 0) - A), i.tk < 0)) {
          i.tk = 0.4;
          for (let s of this.near(i.p, i.r + 0.4)) i.on(s);
        }
      }
      this.clouds = this.clouds.filter((i) => i.t < i.d);
    }
    clear() {
      ((this.run = []),
        (this.clouds = []),
        this.S.clear(),
        this.Fm.clear(),
        (this.B.all = []),
        this.li.forEach((A) => {
          A.t = 9;
        }),
        (this.G.post.bhK = 0),
        (NA.uTint.value.w = 0));
    }
    s(A, e = 0.8, t = 1, i = 0) {
      this.G.audio.sfx(A, e, i, t);
    }
    near(A, e) {
      return this.G.foes.L.filter((t) => t.on && t.st !== "rise" && Jp(t.p.x - A.x, t.p.z - A.z) < e + t.r);
    }
    hit(A, e, t, i) {
      this.G.hurt(A, e * this.pow, t, i);
    }
    mid(A) {
      return this.G.foes.mid(A);
    }
    light(A, e, t, i, s) {
      let o = this.li[0];
      for (let r of this.li) r.t / r.d > o.t / o.d && (o = r);
      (Object.assign(o, { t: 0, d: s, i: t * 0.27, c: yn[e] }), NA.uLP.value[this.li.indexOf(o)].set(A.x, A.y + 1, A.z, i * 0.72));
    }
    night(A, e, t) {
      if (this.who && this.who.quiet) return;
      e *= 0.6;
      let i = NA.uTint.value,
        s = yn[A];
      (i.set(...s.map((o) => o * 0.55), Vt(i.w, 0)),
        this.go(
          0,
          t,
          (o) => {
            i.w = e * 0.72 * (o < 0.15 ? o / 0.15 : 1 - ((o - 0.15) / 0.85) ** 2);
          },
          () => {
            i.w = 0;
          },
        ));
    }
    dust(A, e) {
      this.S.ring(L(A.x, 0.1, A.z), e * 0.4, e * 1.6, e * 0.22, 7, { n: 9, d: 0.7, hot: 0.1 });
    }
    bits(A, e, t, i, s, o = 0.16, r = Yp) {
      this.Fm.spray(r, A, e, t, i, Hn[s], { s: o, life: 1, g: 16 });
    }
    boom(A, e, t = Rt) {
      this.G.blast(A, e);
      let i = Hn[t];
      (this.S.burst(A, e, i, { n: ((this.low ? 9 : 13) + e * 3) | 0, d: 0.7 + e * 0.13, rise: 0.55 }),
        this.S.ring(L(A.x, 0.1, A.z), e * 0.3, e * 1.45, e * 0.24, i, { n: this.low ? 9 : 15, d: 0.7 }),
        this.Fm.decal(Wl, A, e * 2, i, 0.22, { rot: IA(6), n: 11 }),
        this.bits(A, 9 + e * 4, 7 + e * 2, 6 + e, t, 0.13, Ys),
        this.light(A, t, 5 + e, 8 + e * 2.4, 0.6),
        this.G.post.shock(A, 0.4 + e * 0.22, 0.45),
        this.G.shake(0.12 + e * 0.1, A));
    }
    comet(A, e, t, i, s, o, r = 0.1) {
      let a = Hn[s],
        c = this.S,
        h = 0,
        l = A.distanceTo(e);
      this.go(
        0,
        t,
        (f, g) => {
          let u = A.clone().lerp(e, f);
          ((u.y += Hi(f * $u) * l * r), (h += g));
          let B = i * Un(1, 0.35 + f * 3);
          for (; h > 0.016;)
            ((h -= 0.016),
              c.put(u.clone(), L(0, 0, 0), 0.1, B, a, { hot: 1.4, q: 60 }),
              an() < 0.6 &&
                c.put(
                  u.clone().add(L(IA(-0.2, 0.2) * B, IA(-0.2, 0.2) * B, 0)),
                  A.clone()
                    .sub(e)
                    .multiplyScalar(0.03)
                    .add(L(IA(-0.3, 0.3), IA(-0.2, 0.4), 0)),
                  IA(0.3, 0.5),
                  B * IA(0.4, 0.8),
                  a,
                  { hot: 0.95, rise: 0.3 },
                ));
          this.light(u, s, 3, 9, 0.12);
        },
        () => o(e.clone()),
      );
    }
    bolt(A, e, t = 0.4, i = 0.32, s, o = 3) {
      return this.B.add(A, e, { w: t, d: i, fork: o, c: s || [0.42, 0.6, 2.3] });
    }
    hole(A, e, t) {
      let i = this.G.post,
        s = (this.hid = (this.hid || 0) + 1);
      this.go(
        0,
        e,
        (o) => {
          if (this.hid !== s) return;
          let r = o * e;
          ((i.bhP = A), (i.bhK = 1), (i.bhG = 1), (i.bhR = t * Un(1, AM(Qa(r / 0.25))) * Qa((e - r) / 0.1, 0.01, 1)));
        },
        () => {
          this.hid === s && (i.bhK = 0);
        },
      );
    }
    pull(A, e, t, i, s = 1.2) {
      this.go(0, t, (o, r) => { for (let a of this.near(A, e)) this.G.pull(a, A, i, s, r); this.G.pullLoose(A, e, i); });
    }
    spear(A, e, t, i, s = 4) {
      let o = L(A.x + IA(-5, 5), e, A.z + IA(-5, 3));
      return this.Fm.sweep([o, A.clone()], { w: t, t, pal: s, st: Ia, d: i, hd: 0.07 });
    }
    shaftV(A, e, t, i = 4) {
      this.Fm.sweep([L(A.x, 26, A.z), L(A.x, 0, A.z)], { w: e, t: e, pal: i, st: Ia, d: t, hd: 0.06, side: L(1, 0, 0) });
    }
    slash(A, e, t, i, s = 0.55) {
      let o = this.G.cam.quaternion,
        r = L(1, 0, 0).applyQuaternion(o),
        a = L(0, 1, 0).applyQuaternion(o),
        c = L(0, 0, 1).applyQuaternion(o),
        h = (l) => {
          let f = t + (l - 0.5) * 2.7;
          return A.clone()
            .addScaledVector(r, rn(f) * e)
            .addScaledVector(a, Hi(f) * e * 0.8)
            .addScaledVector(c, -rn((l - 0.5) * 2.7) * e * 0.3);
        };
      this.Fm.sweep(h, {
        w: (l) => s * Hi($u * Qa(l, 0.02, 0.98)) ** 0.7 + 0.02,
        t: 0.05,
        pal: Hn[i],
        st: ju,
        d: 0.5,
        hd: 0.11,
        side: (l, f) => f.clone().sub(A),
      });
    }
    cast(A, e, t, i, s, o = 1, r = 0, who = this.G.self) {
      this.who = who;
      let a = A <= e ? "" + A + e : "" + e + A,
        c = this.G;
      ((this.pow = (0.75 + 0.55 * o) * c.might(A, e) * (who.scale || 1)),
        (this.k = o),
        (this.wide = (1 + 0.28 * (o - 1)) * (who.wide || 1)),
        (i = i.clone()));
      let h = L(i.x, 0.05, i.z),
        l = this.pow,
        f = this.wide,
        g =
          (w) =>
          (...d) => {
            ((this.pow = l), (this.wide = f), (this.who = who), w(...d));
          },
        u = this.at,
        B = this.go;
      ((this.at = (w, d) => u.call(this, w, g(d))), (this.go = (w, d, E, p) => B.call(this, w, d, g(E), p && g(p))));
      try {
        (who.me && c.post.kick(0.18 + 0.15 * o), this["x" + a](t, i, h, s, t.distanceTo(i), r));
      } finally {
        (delete this.at, delete this.go);
      }
      return a;
    }
    fly(A) {
      return Qa(A / 34, 0.1, 0.75);
    }
    x00(A, e, t, i, s, o) {
      (this.s("rise", 0.35, 1.6),
        this.comet(A, o ? t : e, o ? 0.05 : this.fly(s), 0.34 * this.k ** 0.5, Rt, (r) => {
          let a = 2.7 * this.wide;
          (this.s("pyre" + (this.k > 1.5 ? 3 : (1 + IA(2)) | 0), 1, 0.95),
            this.boom(r.setY(Vt(r.y * 0.6, 0.8)), a),
            this.Fm.decal(jl, t, a * 0.9, 1, 2.4, { flat: 1 }));
          for (let c of this.near(r, a * 1.15)) this.hit(c, 34, Rt, { push: 7, from: r, burn: 3 });
          if ((this.G.mods.embers && this.fire(t, a * 0.8), this.k > 1.7))
            for (let c = 0; c < 4; c++)
              this.at(0.12 + c * 0.08, () => {
                let h = t.clone().add(L(IA(-3, 3), 1, IA(-3, 3)));
                (this.boom(h, 1.7), this.s("pyre2", 0.5, 1.2));
                for (let l of this.near(h, 2)) this.hit(l, 12, Rt, { push: 4, from: h });
              });
        }));
    }
    fire(A, e) {
      this.clouds.push({
        p: A.clone(),
        r: e,
        t: 0,
        d: 3.2,
        pal: 1,
        hot: 1,
        on: (t) => {
          ((t.dot[0] = Vt(t.dot[0], 1.5)), this.G.hurt(t, 4 * this.G.might(Rt, Rt), Rt, { soft: 1 }));
        },
      });
    }
    x11(A, e, t) {
      let i = L(t.x, 2.3, t.z),
        s = 6.5 * this.wide;
      (this.s("void", 1, 0.9),
        this.night(zo, 0.55, 1.6),
        this.hole(i, 1.25, 0.34 * this.wide),
        this.pull(i, s, 1.2, 8, 1.9),
        this.S.whirl(i, 3.6, 0.3, 3, { n: this.low ? 16 : 30, d: 0.8, span: 0.7 }),
        this.at(1.22, () => {
          (this.s("titan", 1, 0.8), this.boom(i.clone().setY(1.4), 2.6 * this.wide, zo), this.G.post.shock(i, 1.5, 0.6), this.G.shake(0.5, i));
          for (let o of this.near(i, 3.4 * this.wide)) this.hit(o, 40, zo, { push: 9, up: 1, from: i, stun: 0.4 });
        }));
    }
    chain(A, e, t, i, s, o = lt, r = {}) {
      let a = new Set(),
        c = A,
        h = e,
        l = 0;
      for (; h && l < t;) {
        a.add(h);
        let f = this.mid(h),
          g = h,
          u = c,
          B = l;
        (this.at(B * 0.055, () => {
          (this.bolt(u, f, s * (B ? 0.7 : 1), 0.34, null, B ? 1 : 4),
            this.B.crawl(L(f.x, f.y - 1, f.z), 0.7 * g.r + 0.3, 2, [0.42, 0.6, 2.3]),
            this.bits(f, 8, 9, 6, lt, 0.1, Ys),
            this.light(f, lt, 5, 9, 0.3),
            this.hit(g, i * (B ? 0.8 : 1), lt, { stun: 0.35, push: 2, from: A, ...r }));
        }),
          (c = f),
          l++,
          (h = null));
        let w = 8.5 * this.wide;
        for (let d of this.G.foes.alive)
          if (!a.has(d)) {
            let E = this.mid(d).distanceTo(f);
            E < w && ((w = E), (h = d));
          }
      }
      return l;
    }
    x22(A, e, t, i) {
      (this.s("storm" + ((1 + IA(3)) | 0), 1, 1.05), this.G.post.flash([0.35, 0.5, 1.3], 0.35), this.light(A, lt, 4, 7, 0.25));
      let s = 3 + (this.G.mods.fork || 0) + (this.k > 1.5 ? 2 : 0);
      i
        ? (this.chain(A, i, s, 25, 0.42),
          this.k > 1.5 &&
            this.at(0.22, () => {
              (this.s("storm3", 0.8, 0.8), this.chain(L(e.x, 24, e.z), i, s, 18, 0.6));
            }))
        : (this.bolt(A, e, 0.4, 0.34, null, 5), this.B.earth(t, 4, [0.42, 0.6, 2.3], 6), this.bits(e, 8, 8, 5, lt, 0.1, Ys));
    }
    line(A, e, t, i, s) {
      let o = L(e.x - A.x, 0, e.z - A.z);
      o.length() < 0.1 && o.set(0, 0, -1);
      let r = o.length();
      o.normalize();
      let a = Un(3.4, r * 0.5),
        c = Vt(r + 3, 8) - a;
      for (let h = 1; h <= t; h++) this.at(h * i, () => s(L(A.x + o.x * (a + (c * h) / t), 0, A.z + o.z * (a + (c * h) / t)), h));
      return o;
    }
    x33(A, e, t) {
      this.s("blood1", 0.9, 0.7);
      let i = new Set();
      this.line(A, t, 9, 0.035, (s, o) => {
        (this.S.thorns(s, 1.1 + Un(o, 5) * 0.36 + (o % 3) * 0.3, 0.18, 0, { n: 5, r: 0.5, d: 1, lean: 0.35 }),
          o % 2 &&
            this.Fm.sweep(_l([s.clone(), s.clone().add(L(IA(-0.5, 0.5), 1.6, IA(-0.4, 0.4))), s.clone().add(L(IA(-1, 1), 3.4, IA(-0.8, 0.8)))]), {
              w: (r) => 0.26 * (1 - r) + 0.02,
              pal: 0,
              st: qu,
              d: 1,
              hd: 0.14,
              thin: 0.5,
            }),
          this.bits(s.clone().setY(0.6), 5, 5, 7, be, 0.16),
          o % 3 === 0 && (this.s("blood2", 0.6, IA(0.8, 1.2)), this.light(s, be, 4, 7, 0.4), this.G.shake(0.12, s)));
        for (let r of this.near(s, 1.5 * this.wide))
          i.has(r) || (i.add(r), this.hit(r, 32, be, { up: 1, push: 3, from: A, bleed: 3 }), this.G.heal(this.who, 2));
      });
    }
    x44(A, e, t) {
      (this.s("bell", 0.6, 1.3), this.night(vt, 0.35, 1.3));
      let i = this.near(t, 6.5 * this.wide),
        s = 7;
      for (let o = 0; o < s; o++)
        this.at(0.12 + o * 0.085, () => {
          let r = i.filter((c) => c.on)[o % Vt(1, i.filter((c) => c.on).length)],
            a = r ? this.mid(r) : t.clone().add(L(IA(-2, 2), 0.1, IA(-2, 2)));
          (this.spear(a, 22, 0.22, 0.75),
            this.s("swords", 0.5, 1 + o * 0.06),
            this.Fm.decal(Wl, a, 1.7, 4, 0.25, { rot: IA(6), n: 8 }),
            this.light(a, vt, 4, 8, 0.3),
            this.bits(a, 5, 7, 5, vt, 0.1, Ys),
            r && this.hit(r, 14, vt, { push: 1.5, from: A, stun: 0.15 }));
        });
    }
    x55(A, e, t, i, s, o) {
      (this.s("fall", 0.6, 1.4),
        this.comet(A, o ? t : e, o ? 0.05 : this.fly(s), 0.28, bn, () => {
          let r = 3.3 * this.wide;
          (this.s("blood3", 0.6, 0.6),
            this.S.burst(t.clone().setY(0.8), r * 0.7, 5, { n: 14, d: 1.4, hot: 0.7 }),
            this.Fm.decal(Np, t, r, 5, 5, { flat: 1 }),
            this.light(t, bn, 3, 9, 1.2),
            this.clouds.push({
              p: t,
              r,
              t: 0,
              d: 5,
              pal: 5,
              on: (a) => {
                ((a.dot[3] = Vt(a.dot[3], 2.5)), this.G.hurt(a, 4.5 * this.pw55, bn, { soft: 1 }), (a.slow = 0.5));
              },
            }),
            (this.pw55 = this.pow));
        }));
    }
    x01(A, e, t) {
      let i = L(t.x, 2.4, t.z),
        s = 7 * this.wide;
      (this.s("void", 1, 0.75), this.night(Rt, 0.5, 1.3), this.hole(i, 1, 0.4), this.pull(i, s, 0.98, 9.5, 1.6));
      for (let o = 0; o < (this.low ? 22 : 40); o++) {
        let r = IA(6.28),
          a = IA(2.4, 5),
          c = i.clone().add(L(rn(r) * a, IA(-1.4, 1.8), Hi(r) * a));
        this.S.put(c, i.clone().sub(c), IA(0.5, 0.75), IA(0.25, 0.5), 1, { at: IA(0, 0.45), hot: 1.2, q: 3.2 });
      }
      this.at(1, () => {
        (this.s("titan", 1.1, 0.7),
          this.s("pyre3", 1.1, 0.7),
          this.boom(i.setY(1.4), 4.2 * this.wide),
          this.G.post.shock(i, 1.8, 0.7),
          this.G.post.kick(1.2, i),
          this.G.shake(0.8, i),
          this.Fm.decal(jl, t, 4, 1, 3, { flat: 1 }));
        for (let o of this.near(i, 5 * this.wide)) this.hit(o, 52, Rt, { push: 13, up: 1, from: i, burn: 3 });
      });
    }
    x02(A, e, t, i, s, o) {
      (this.s("rise", 0.4, 1.4),
        this.comet(A, o ? t : e, o ? 0.05 : this.fly(s) * 0.8, 0.32, Rt, (r) => {
          (this.s("pyre1", 0.9, 1.1), this.boom(r, 1.7 * this.wide));
          for (let c of this.near(r, 2.4)) this.hit(c, 18, Rt, { push: 4, from: r, burn: 2 });
          let a = 6;
          for (let c = 0; c < a; c++)
            this.at(0.14 + c * 0.11, () => {
              let h = this.near(t, 7 * this.wide),
                l = h[IA(h.length) | 0],
                f = l ? l.p.clone() : t.clone().add(L(IA(-4, 4), 0, IA(-4, 4)));
              (this.bolt(L(f.x + IA(-4, 4), 24, f.z - 4), f.clone().setY(0.2), 0.5, 0.34, [1.3, 0.55, 0.5], 4),
                this.s("storm" + (1 + (c % 3)), 0.7, IA(0.9, 1.2)),
                this.boom(f.setY(0.8), 1.35 * this.wide));
              for (let g of this.near(f, 1.9 * this.wide)) this.hit(g, 13, c % 2 ? lt : Rt, { push: 4, from: f, stun: 0.2 });
            });
        }));
    }
    x03(A, e, t) {
      (this.s("blood2", 0.8, 0.5), this.night(be, 0.3, 0.9));
      let i = this.near(t, 5 * this.wide);
      (this.Fm.decal(Zl, t, 5 * this.wide, 0, 0.6, { flat: 1 }),
        i.forEach((s, o) => {
          ((s.stun = Vt(s.stun, 0.6 + o * 0.12)),
            this.go(
              0,
              0.5 + o * 0.12,
              () => {
                an() < 0.5 &&
                  this.S.put(this.mid(s).add(L(IA(-0.5, 0.5), IA(-0.7, 0.7), IA(-0.5, 0.5))), L(0, 0.4, 0), 0.3, IA(0.2, 0.4), 0, { hot: 1.2 });
              },
              () => {
                if (!s.on) return;
                let r = this.mid(s);
                (this.s("blood3", 0.9, IA(0.7, 0.9)),
                  this.s("pyre2", 0.6, 1.3),
                  this.boom(r, 1.8, be),
                  this.S.burst(r, 1.4, 1, { n: 8, d: 0.6 }),
                  this.bits(r, 12, 8, 8, be, 0.2),
                  this.Fm.decal(jl, L(r.x, 0.06, r.z), 2, 0, 3, { flat: 1 }));
                for (let a of this.near(r, 2)) this.hit(a, a === s ? 36 : 12, be, { push: 5, from: r, burn: 2 });
                this.G.heal(this.who, 2);
              },
            ));
        }),
        i.length || this.boom(t.clone().setY(0.8), 1.4, be));
    }
    x04(A, e, t, i) {
      (this.s("bell", 0.7, 0.9), this.s("rise", 0.5, 0.7), this.night(vt, 0.4, 1.9));
      let s = t.clone();
      this.at(0.25, () => {
        (this.s("pyre3", 0.8, 0.8), this.shaftV(s, 1.5 * this.wide, 1.5, 4), this.shaftV(s, 0.6 * this.wide, 1.5, 1));
      });
      let o = 0;
      this.go(0.28, 1.25, (r, a) => {
        if (((o -= a), o < 0)) {
          ((o = 0.15),
            this.S.ring(s, 0.4, 2.6 * this.wide, 0.42, 1, { n: 8, d: 0.7 }),
            this.bits(s.clone().setY(0.4), 6, 9, 8, Rt, 0.12, Ys),
            this.light(s, vt, 7, 14, 0.25),
            this.G.shake(0.12, s));
          for (let c of this.near(s, 2.5 * this.wide)) this.hit(c, 8.5, an() < 0.5 ? Rt : vt, { push: 0.5, from: s, burn: 2 });
        }
      });
    }
    x05(A, e, t, i, s, o) {
      (this.s("fall", 0.7, 1),
        this.comet(A, o ? t : e, o ? 0.05 : this.fly(s), 0.28, bn, () => {
          let r = 3.8 * this.wide;
          for (let a = 0; a < 16; a++) {
            let c = IA(6.28),
              h = r * Math.sqrt(an());
            this.S.put(L(t.x + rn(c) * h * 0.3, 0.5, t.z + Hi(c) * h * 0.3), L(rn(c) * h * 0.8, IA(0.2, 1), Hi(c) * h * 0.8), 0.9, IA(0.6, 1.1), 5, {
              hot: 0.6,
              q: 5,
            });
          }
          for (let a = 0; a < 7; a++)
            this.at(0.55 + a * 0.075, () => {
              let c = a * 2.4,
                h = r * (a / 7) ** 0.6,
                l = L(t.x + rn(c) * h, 0.9, t.z + Hi(c) * h);
              (this.boom(l, 1.75 * this.wide), this.s("pyre" + (1 + (a % 3)), 0.75, IA(0.8, 1.15)));
              for (let f of this.near(l, 2.1 * this.wide)) this.hit(f, 14, a % 2 ? Rt : bn, { push: 5, from: l, burn: 2 });
            });
        }));
    }
    x12(A, e, t) {
      let i = L(t.x, 2.6, t.z),
        s = this.near(t, 5 * this.wide);
      (this.s("void", 0.8, 1.3),
        this.s("storm1", 0.8, 0.7),
        this.night(lt, 0.35, 1.8),
        this.hole(i, 1.9, 0.14),
        s.forEach((o) => {
          (o.K.big || ((o.lift = 1.9), (o.liftTo = 1.7)), (o.stun = Vt(o.stun, o.K.big ? 1 : 2.4)));
        }));
      for (let o = 0; o < 8; o++)
        this.at(o * 0.23, () => {
          let r = o * 2.4;
          (this.B.crawl(L(t.x, 0.3, t.z), 3.2 * this.wide, 4, [0.6, 0.4, 2.3], 0.26),
            this.bolt(i, L(t.x + rn(r) * 3.4, 0.1, t.z + Hi(r) * 3.4), 0.22, 0.24, [0.6, 0.45, 2.3], 1),
            this.light(i, lt, 3, 9, 0.25));
          for (let a of s) a.on && (this.bolt(i, this.mid(a), 0.2, 0.2, null, 0), this.hit(a, 6.5, o % 2 ? lt : zo, { soft: o % 2 }));
          o % 2 && this.s("storm2", 0.3, 1.5);
        });
    }
    drain(A, e, t, i, s, o) {
      for (let r = 0; r < t; r++)
        this.at(r * e, () => {
          if (!A.on) return;
          let a = this.mid(A),
            c = this.who.palm(),
            h = a
              .clone()
              .lerp(c, 0.5)
              .add(L(IA(-1, 1), IA(0.4, 1.6), IA(-1, 1)));
          (this.Fm.sweep(_l([a, h, c]), { w: (l) => 0.13 * (1 - l * 0.6), pal: 0, st: kp, d: 0.42, hd: 0.18, tail: [0.12, 0.26] }),
            this.bits(a, 5, 4, 4, be, 0.14),
            this.hit(A, i, s, { push: -1.5, from: c }),
            this.G.heal(this.who, o),
            this.s("blood1", 0.35, IA(1.1, 1.4)));
        });
    }
    x13(A, e, t) {
      (this.s("void", 0.7, 1.4), this.night(be, 0.35, 1));
      let i = this.near(t, 5.5 * this.wide).slice(0, 5);
      (i.forEach((s) => this.drain(s, 0.2, 4, 8, be, 1.2)), i.length || this.bits(e, 8, 4, 4, be));
    }
    x14(A, e) {
      let t = this.who.pos();
      (this.s("bell", 1, 0.6), this.s("void", 0.7, 0.7), this.night(vt, 0.8, 1.3));
      let i = this.who.ahead(13).setY(9.5);
      (this.Fm.decal(Xl, i, 4.6, 4, 1.5, { top: 1, order: 6 }),
        this.at(0.42, () => {
          (this.s("titan", 0.8, 1.1),
            this.G.post.flash([1, 0.8, 0.4], 0.8),
            this.G.post.shock(i, 1.8, 0.8),
            this.S.ring(L(t.x, 0.2, t.z), 1.5, 15, 0.6, 4, { n: 30, d: 0.9, hot: 1.1 }),
            this.Fm.decal(Zl, L(t.x, 0.12, t.z), 16, 4, 0.9, { flat: 1 }),
            this.G.shake(0.5));
          for (let s of this.near(t, 17 * this.wide)) {
            this.hit(s, 27, vt, { push: 6, from: t, stun: 1.1 });
            let o = this.mid(s);
            this.at(0.02, () => this.Fm.decal(Wl, o, 1.7, 4, 0.3, { rot: IA(6) }));
          }
        }));
    }
    x15(A, e, t) {
      (this.s("titan", 0.7, 0.8), this.s("void", 0.6, 0.7));
      let i = new Set();
      this.line(A, t, 8, 0.04, (s, o) => {
        (this.S.put(s.clone(), L(0, 0.3, 0), 1.4, 0.3 + Un(o, 5) * 0.05, 3, { hot: 1.1, str: 1.6, ax: L(1, 0, 0) }),
          this.S.thorns(s, 0.7 + Un(o, 5) * 0.16, 0.13, 5, { n: 3, r: 0.6, d: 1.1 }),
          this.Fm.decal(Lp, L(s.x, 0.07, s.z), 2, 3, 2.6, { flat: 1, rot: IA(6), n: 7 }),
          this.G.shake(0.08, s),
          o % 3 === 0 && this.light(s, zo, 4, 8, 0.6));
        for (let r of this.near(s, 1.8 * this.wide))
          i.has(r) || (i.add(r), this.hit(r, 28, zo, { up: 0.6, push: 1, from: A, stun: 0.9 }), (r.dot[3] = 4), (r.slow = 4));
      });
    }
    x23(A, e, t, i) {
      if ((this.s("storm2", 1, 0.8), this.night(lt, 0.3, 0.7), !i)) {
        this.bolt(A, e, 0.4);
        return;
      }
      let s = this.mid(i);
      (this.bolt(A, s, 0.5, 0.34, null, 3),
        this.hit(i, 22, lt, { stun: 0.5, bleed: 3, from: A }),
        this.near(i.p, 9 * this.wide)
          .filter((o) => o !== i)
          .slice(0, 7)
          .forEach((o, r) =>
            this.at(0.07 + r * 0.05, () => {
              let a = this.mid(o);
              (this.bolt(i.on ? this.mid(i) : s, a, 0.34, 0.32, [1.6, 0.4, 1], 2),
                this.bits(a, 7, 6, 6, be, 0.15),
                this.light(a, be, 3, 7, 0.3),
                this.hit(o, 22, r % 2 ? lt : be, { stun: 0.4, push: 3, from: s, bleed: 3 }));
            }),
          ),
        this.G.heal(this.who, 2));
    }
    x24(A, e, t, i) {
      (this.s("rise", 0.7, 0.8),
        this.night(lt, 0.55, 1.4),
        this.Fm.decal(Xl, L(t.x, 0.12, t.z), 3.2 * this.wide, 4, 0.7, { flat: 1 }),
        this.Fm.decal(Zl, L(t.x, 15, t.z), 4, 2, 0.8, { top: 1 }),
        this.at(0.52, () => {
          let s = i && i.on ? i.p.clone().setY(0) : t;
          (this.s("storm3", 1.2, 0.6), this.s("titan", 0.8, 1.1));
          for (let o = 0; o < 3; o++) this.bolt(L(s.x + IA(-3, 3), 26, s.z + IA(-3, 3)), s, 0.95 - o * 0.2, 0.42, [0.7, 0.75, 2.1], 5);
          (this.shaftV(s, 1, 0.7, 2),
            this.B.earth(s, 6, [0.5, 0.7, 2.3], 10),
            this.boom(s.clone().setY(0.9), 2.2 * this.wide, lt),
            this.G.post.flash([0.6, 0.7, 1.2], 0.8),
            this.G.post.kick(1, s),
            this.G.shake(0.6, s));
          for (let o of this.near(s, 2.9 * this.wide)) this.hit(o, 62, an() < 0.5 ? lt : vt, { push: 7, from: s, stun: 0.8 });
        }));
    }
    x25(A, e, t) {
      this.s("fall", 0.6, 1.5);
      let i = 9,
        s = t;
      for (let o = 0; o < i; o++) {
        let r = null,
          a = A.clone(),
          c = L(IA(-5, 5), IA(3, 7), IA(-5, 5)).add(e.clone().sub(A).normalize().multiplyScalar(6)),
          h = 0;
        this.go(o * 0.05, 2.2, (l, f) => {
          if (h) return;
          if (!r || !r.on) {
            let w = this.G.foes.alive.filter((d) => d.p.distanceTo(s) < 16);
            r = w[(o + (IA(3) | 0)) % Vt(1, w.length)];
          }
          let u = (r ? this.mid(r) : s.clone().setY(1.5)).clone().sub(a),
            B = u.length();
          (c.multiplyScalar(1 - f * 3.2).addScaledVector(u.normalize(), f * 62),
            a.addScaledVector(c, f),
            this.S.put(a.clone(), L(0, 0, 0), 0.22, 0.15, o % 2 ? 5 : 2, { hot: 1.3, q: 60 }),
            r &&
              B < 0.9 &&
              ((h = 1),
              this.hit(r, 10, o % 2 ? bn : lt, { push: 1.5, from: A, rot: 2 }),
              this.S.burst(a, 0.55, o % 2 ? 5 : 2, { n: 5, d: 0.4 }),
              this.s("storm1", 0.22, IA(1.5, 2.1))));
        });
      }
    }
    x34(A, e, t, i) {
      let s = i ? this.mid(i) : e,
        o = 2.3 * this.wide;
      [
        [0.6, 0],
        [2.5, 0.18],
      ].forEach(([r, a], c) =>
        this.at(0.06 + a, () => {
          (this.s(c ? "blood3" : "blood1", 1, 0.9),
            this.s("swords", 0.5, 1.2),
            this.slash(s, o, r, c ? vt : be),
            this.G.post.cut(s, r + $u / 2 - 0.9, 0.016, 0.3, c ? [1.5, 1.1, 0.5] : [1.5, 0.2, 0.25]),
            this.bits(s, 12, 9, 6, be, 0.18),
            this.light(s, c ? vt : be, 5, 9, 0.35),
            this.G.shake(0.25, s));
          for (let h of this.near(t, o * 1.35)) (this.hit(h, 25, c ? vt : be, { push: 4, from: A, bleed: 2 }), this.G.heal(this.who, 1.5));
        }),
      );
    }
    x35(A, e, t, i, s) {
      (this.s("blood2", 0.7, 1.2),
        this.comet(A, e, this.fly(s) * 0.8, 0.24, be, () => {
          for (let o of this.near(t, 2.6 * this.wide)) (this.hit(o, 14, be, { from: A, push: 2 }), this.infect(o, 3));
          (this.S.burst(e, 1.5, 5, { n: 10, d: 0.8 }), this.bits(e, 9, 6, 6, be, 0.18));
        }));
    }
    infect(A, e) {
      ((A.dot[3] = 5), (A.dot[2] = 5));
      let t = this.pow;
      A.pop = () => {
        A.pop = null;
        let i = this.mid(A);
        ((this.pow = t), this.s("blood3", 0.9, 0.7), this.boom(i, 2.2, bn), this.bits(i, 14, 8, 8, be, 0.2));
        for (let s of this.near(i, 4)) s !== A && (this.hit(s, 22, bn, { push: 4, from: i }), e > 0 && s.on && this.infect(s, e - 1));
      };
    }
    x45(A, e, t) {
      let i = 4 * this.wide;
      (this.s("bell", 0.7, 1.5),
        this.s("fall", 0.4, 1.8),
        this.Fm.decal(Xl, L(t.x, 0.1, t.z), i, 4, 2.6, { flat: 1, n: 12 }),
        this.light(t, vt, 4, 12, 1.4));
      for (let s = 0; s < 14; s++)
        this.at(s * 0.03, () => {
          let o = s * 2.4,
            r = i * Math.sqrt(s / 14),
            a = L(t.x + rn(o) * r, 0, t.z + Hi(o) * r);
          (this.Fm.sweep(_l([a, a.clone().add(L(IA(-0.3, 0.3), 0.8, 0)), a.clone().add(L(IA(-0.7, 0.7), IA(1.3, 2.2), IA(-0.5, 0.5)))]), {
            w: (c) => 0.11 * (1 - c) + 0.02,
            pal: 5,
            st: qu,
            d: 2.2,
            hd: 0.25,
            thin: 0.4,
          }),
            this.at(0.2, () => this.Fm.spray(_u, a.clone().setY(1.7), 7, 1.6, 3.4, 4, { s: 0.32, life: 1.8, g: 2.6 })));
        });
      for (let s of this.near(t, i)) ((s.slow = 4), (s.stun = Vt(s.stun, s.K.big ? 0.3 : 1.7)), this.hit(s, 17, vt, { from: A, rot: 4 }));
      this.G.heal(this.who, 9 * this.k);
    }
  };
var Ad = { bloom: 0.55 };
var { max: UR, min: bR } = Math;
var Op = `uniform sampler2D tS, uNz; uniform vec2 uC; uniform float uAs, uR, uK, uTm, uN, uGo; varying vec2 vQ;
void main(){ vec2 as = vec2(uAs, 1.), d = (vQ - uC) * as / max(uR, 1e-4); float L0 = length(d); if(uK < .001 || L0 > 17.){ gl_FragColor = vec4(texture2D(tS, vQ).rgb, 1.); return; }
  vec3 p = vec3(d, -13.), vl = vec3(0., 0., 1.), col = vec3(0.); float tr = 1.; vec3 nn = normalize(vec3(.20, .94, .27)), e1 = normalize(cross(nn, vec3(0., 0., 1.))), e2 = cross(nn, e1); vec3 hh = cross(p, vl); float h2 = dot(hh, hh), sd = dot(p, nn); bool in_ = false;
  for(int i = 0; i < 64; i++){ if(float(i) > uN) break; float r = length(p); if(r < 1.0){ in_ = true; break; } if(p.z > 13. || r > 20.) break; float dt = clamp(r * .20, .07, 1.5); vec3 o = p; vl += -1.5 * h2 * p / pow(r, 5.) * dt * uK; p += vl * dt; float s2 = dot(p, nn);
    if(s2 * sd < 0.){ vec3 q = mix(o, p, sd / (sd - s2)); float rr = length(q); if(rr > 2.0 && rr < 7.8){ float an = atan(dot(q, e2), dot(q, e1)) / 6.28318; float sw = an * 2. + uTm * 2.2 / pow(rr, 1.1); float n1 = texture2D(uNz, vec2(sw, rr * .16)).r, n2 = texture2D(uNz, vec2(sw * 3. + .3, rr * .55)).g; float dn = smoothstep(2.0, 2.5, rr) * (1. - smoothstep(4.2, 7.8, rr)) * smoothstep(.18, .75, n1 * .55 + n2 * .6) * uGo; vec3 od = normalize(cross(nn, q)); float bm = pow(1. / (1. - .52 * dot(od, -normalize(vl))), 3.); vec3 hc = mix(vec3(3.4, 2.7, 3.3), vec3(1.35, .38, 1.9), smoothstep(2.1, 4.2, rr)); hc = mix(hc, vec3(.42, .06, .75), smoothstep(4., 7.2, rr)); col += tr * hc * dn * min(bm, 2.6) * .42; tr *= 1. - min(dn * 1.15, .94); } } sd = s2; }
  vec3 bg = vec3(0.); if(!in_){ vec2 q = p.xy + vl.xy / max(vl.z, .15) * 9.; q = mix(d, q, smoothstep(17., 9., L0)); vec2 uv = uC + q * uR / as; uv = 1. - abs(1. - mod(uv, 2.)); bg = texture2D(tS, uv).rgb * mix(1., .55, uK * smoothstep(12., 2., L0)); } gl_FragColor = vec4(col + bg * tr, 1.); }`;
var eM = "varying vec2 vQ; void main(){ vQ = uv; gl_Position = vec4(position.xy, 0., 1.); }",
  tM = new G.OrthographicCamera(-1, 1, 1, -1, 0, 1),
  ae = (n) => ({ value: n }),
  Ls = (n = 0, A = 0) => new G.Vector2(n, A),
  Ma = (n, A) => {
    let e = new G.ShaderMaterial({ vertexShader: eM, fragmentShader: n, uniforms: A, depthTest: !1, depthWrite: !1 }),
      t = new G.Scene();
    return (t.add(new G.Mesh(new G.PlaneGeometry(2, 2), e)), { s: t, u: A });
  },
  iM =
    "uniform sampler2D tS; uniform vec2 uP; varying vec2 vQ; void main(){ vec3 c = texture2D(tS, vQ).rgb * .22; c += (texture2D(tS, vQ + uP * 1.4).rgb + texture2D(tS, vQ - uP * 1.4).rgb) * .22 + (texture2D(tS, vQ + uP * 3.3).rgb + texture2D(tS, vQ - uP * 3.3).rgb) * .12 + (texture2D(tS, vQ + uP * 5.6).rgb + texture2D(tS, vQ - uP * 5.6).rgb) * .05; gl_FragColor = vec4(c, 1.); }",
  nM = `uniform sampler2D tS, tB, tW; uniform float uAb, uImp, uTime, uHurt, uFade, uZoom, uLow, uAs, uCutG, uCutK, uDuo; uniform vec3 uFl, uCutC, uRayC; uniform vec2 uSun; uniform vec2 uZC; uniform vec4 uCut, uHole, uShk; varying vec2 vQ;
float h2(vec2 p){ return fract(sin(dot(p, vec2(12.98, 78.2))) * 43758.5); } vec3 S(vec2 q){ vec3 c = texture2D(tS, q).rgb; return c.r + c.g + c.b >= 0. && c.r + c.g + c.b < 1e4 ? c : vec3(0.); } float L(vec3 c){ return dot(c, vec3(.3, .55, .15)); }
void main(){ vec2 as = vec2(uAs, 1.), q = mix(vQ, uZC, uZoom * .07); float gap = 0., hl = 9.; vec2 ld = uCut.zw, ln = vec2(-ld.y, ld.x), cp = (vQ - uCut.xy) * as; float sd = 9., al = 0.;
  if(uCutK > .001){ sd = dot(cp, ln); al = dot(cp, ld); float g = uCutG * (1. - smoothstep(.35, 1.25, abs(al))); gap = 1. - smoothstep(g * .82, g + .0008, abs(sd)); q -= (ln * sign(sd) * g + ld * sign(sd) * uCutG * .55) / as; }
  if(uShk.w > .0005){ vec2 d = (vQ - uShk.xy) * as; float r = length(d), w = (r - uShk.z) / .045; q -= d / (r + .001) * exp(-w * w) * uShk.w / as; }
  if(uHole.w > .001){ vec2 d = (vQ - uHole.xy) * as; hl = length(d); float R = uHole.z; float b = R * R / max(hl, R * .4) * 1.15 * uHole.w * (1. - smoothstep(R * 2.5, R * 6., hl)); q -= d / max(hl, .001) * b / as; }
  vec3 c = max(S(q), vec3(0.)); if(uAb > .001){ vec2 d = (q - uZC) * uAb; c.r = S(q + d).r; c.b = S(q - d).b; } vec3 gw = texture2D(tB, q).rgb * ${Ad.bloom.toFixed(3)} + texture2D(tW, q).rgb * ${Ad.bloom.toFixed(3)}; c += gw; if(uRayC.x > .004){ vec2 d = (uSun - q) * .105; vec3 ry = vec3(0.); vec2 rq = q; float w = 1.; for(int i = 0; i < 9; i++){ rq += d; ry += texture2D(tB, rq).rgb * w; w *= .88; } c += ry * uRayC * (1. - smoothstep(.1, .95, length((uSun - q) * as))); }
  if(uHole.w > .001){ float R = uHole.z, px = .002; c *= smoothstep(R - px, R + px, hl); float o = (hl - R * 1.05) / (R * .045 + .0012); c += (vec3(3.2, 2.6, 3.4) * exp(-o * o) + vec3(.7, .25, 1.5) * exp(-max(hl - R, 0.) / (R * .55)) * .55 * step(R, hl)) * uHole.w; }
  float m = max(c.r, max(c.g, c.b)); if(m > .86){ float over = m - .86, k = .86 + .14 * (1. - exp(-over * 2.2)); c = mix(c / m * k, vec3(k), 1. - exp(-max(m - 1.2, 0.) * .32)); }
  float l = L(c); c = mix(vec3(l), c, 1.12); c = mix(c, c * c * (3. - 2. * c), .22); vec2 g = (vQ - vec2(.5, .56)) * vec2(1., .92); float vi = dot(g, g); c *= 1. - smoothstep(.16, .62, vi) * .30; c = mix(c, vec3(.55, .02, .03) * (.35 + l), clamp(uHurt + uLow * .55, 0., 1.) * smoothstep(.06, .34, vi)); c += uFl;
  if(uDuo > .5){ vec2 px = vec2(.0016 / uAs, .0016); float e = smoothstep(.10, .26, abs(L(S(q + vec2(px.x, 0.))) - L(S(q - vec2(px.x, 0.)))) + abs(L(S(q + vec2(0., px.y))) - L(S(q - vec2(0., px.y))))); vec3 I = vec3(.035, .02, .10), G = vec3(1., .80, .44), T = vec3(1., .97, .88); if(uDuo < 1.5) c = mix(mix(I, vec3(.34, .16, .52), step(.22, l)), G, step(.50, l)); else if(uDuo < 2.5) c = mix(T, I, max(step(l, .34), e * .8)); else c = mix(mix(I * .4, vec3(.16, .08, .30), step(.42, l)), G, e); }
  if(uCutK > .001){ float fr = floor(uTime * 26.), gl = exp(-abs(sd) / (.006 + uCutG * .9)) * (1. - smoothstep(.4, 1.3, abs(al))) * uCutK; float ray = .55 + .45 * step(.5, h2(vec2(floor(al * 60.), fr))); c += uCutC * gl * ray * 1.1; float sv = 0.; for(int i = 0; i < 12; i++){ float f = float(i), h = h2(vec2(f, 3.3 + uCut.x * 7.)), k = h2(vec2(f, 8.1 + uCut.y * 5.)), s = k < .5 ? -1. : 1.; vec2 pc = ld * (h - .5) * 1.5 + ln * s * (.01 + (.03 + .32 * fract(k * 7.) * fract(k * 7.)) * (1. - uCutK) * (uCutG * 14. + .5)); float ti = (h2(vec2(f, 5.5)) - .5) * .9; vec2 dr = ld * cos(ti) + ln * sin(ti), w = cp - pc; sv = max(sv, step(abs(dot(w, dr)) / (.03 + .08 * h2(vec2(f, 6.6))) + abs(dot(w, vec2(-dr.y, dr.x))) / (.0035 + .004 * h), 1.)); } c = mix(c, min(uCutC + .55, vec3(1.)), max(sv * step(.12, uCutK), 0.)); vec3 gc = mix(vec3(1., .98, .94), min(uCutC, vec3(1.)), smoothstep(.30, .42, abs(sd) / max(uCutG * (1. - smoothstep(.35, 1.25, abs(al))), .0006))); c = mix(c, gc, gap); }
  if(uImp > .5){ vec2 d = (vQ - uZC) * as; float r = length(d), ce = floor(atan(d.y, d.x) * 34.), b = step(.40, l); b = mix(b, 1. - b, step(.66, h2(vec2(ce, 3.))) * step(.16 + .3 * h2(vec2(ce, 9.)), r)); b = max(b, step(r, uImp < 1.5 ? .09 : .15)); c = uImp < 1.5 ? mix(vec3(.015, .0, .03), vec3(.98, .95, .90), b) : mix(vec3(.90, .06, .10), vec3(.02, .0, .02), b); }
  gl_FragColor = vec4(clamp(c, 0., 1.) * uFade, 1.); }`,
  Ag = class {
    constructor(A, e) {
      ((this.r = A), (this.calm = !1), (this.zoom = 0), (this.ab = 0), (this.size = Ls()));
      let t = A.getContext(),
        i = t.getExtension("EXT_color_buffer_float") || t.getExtension("EXT_color_buffer_half_float");
      this.hdr = !!i;
      let s = (o) => new G.WebGLRenderTarget(4, 4, { depthBuffer: !1, type: i ? G.HalfFloatType : G.UnsignedByteType, ...o });
      ((this.main = s({ depthBuffer: !0, samples: e })),
        (this.a = s()),
        (this.b = s()),
        (this.c = s()),
        (this.d = s()),
        (this.e = s()),
        (this.d1 = Ma(
          `uniform sampler2D tS; uniform vec2 uP; varying vec2 vQ; vec3 k(vec2 p){ vec3 c = texture2D(tS, p).rgb; if(!(c.r + c.g + c.b >= 0. && c.r + c.g + c.b < 1e4)) return vec3(0.); c = clamp(c, vec3(0.), vec3(3.)); return max(c - ${i ? ".97" : ".80"}, 0.); } void main(){ gl_FragColor = vec4((k(vQ + uP) + k(vQ - uP) + k(vQ + uP * vec2(1., -1.)) + k(vQ + uP * vec2(-1., 1.))) * .25, 1.); }`,
          { tS: ae(this.main.texture), uP: ae(Ls()) },
        )),
        (this.p = [
          [this.a, this.b],
          [this.b, this.c],
          [this.c, this.d],
          [this.d, this.e],
        ].map(([o, r]) => ({ ...Ma(iM, { tS: ae(o.texture), uP: ae(Ls()) }), t: r }))),
        (this.fin = Ma(nM, {
          tS: ae(this.main.texture),
          tB: ae(this.c.texture),
          tW: ae(this.e.texture),
          uTime: NA.uTime,
          uAb: ae(0),
          uImp: ae(0),
          uHurt: ae(0),
          uLow: ae(0),
          uFade: ae(1),
          uZoom: ae(0),
          uZC: ae(Ls(0.5, 0.6)),
          uFl: ae(new G.Vector3()),
          uAs: ae(1),
          uCut: ae(new G.Vector4(0.5, 0.5, 1, 0)),
          uCutG: ae(0),
          uCutK: ae(0),
          uCutC: ae(new G.Vector3(1, 1, 1)),
          uHole: ae(new G.Vector4(0, 0, 0, 0)),
          uShk: ae(new G.Vector4(0, 0, 0, 0)),
          uDuo: ae(0),
          uSun: ae(Ls(0.5, 0.7)),
          uRayC: ae(new G.Vector3(0.2, 0.2, 0.2)),
        })),
        (this.hp = Ma(Op, {
          tS: ae(this.main.texture),
          uNz: NA.uNoise,
          uC: ae(Ls(0.5, 0.5)),
          uAs: ae(1),
          uR: ae(0.1),
          uK: ae(0),
          uTm: NA.uTime,
          uN: ae(60),
          uGo: ae(0),
        })),
        (this.warp = s()),
        (this.bhK = 0),
        (this.bhR = 1),
        (this.bhG = 0),
        (this.imp = []),
        (this.duo = []),
        (this.fl = new G.Vector3()),
        (this.cu = null),
        (this.sh = null),
        this.resize());
    }
    resize() {
      let A = this.size;
      (this.r.getDrawingBufferSize(A), this.main.setSize(A.x, A.y), this.warp.setSize(A.x, A.y), (this.hp.u.uAs.value = A.x / A.y));
      let e = (t, i) => t.setSize(Math.max(1, A.x >> i), Math.max(1, A.y >> i));
      (e(this.a, 2),
        e(this.b, 3),
        e(this.c, 3),
        e(this.d, 5),
        e(this.e, 5),
        this.d1.u.uP.value.set(1 / A.x, 1 / A.y),
        this.p[0].u.uP.value.set(8 / A.x, 0),
        this.p[1].u.uP.value.set(0, 8 / A.y),
        this.p[2].u.uP.value.set(28 / A.x, 0),
        this.p[3].u.uP.value.set(0, 30 / A.y),
        (this.fin.u.uAs.value = A.x / A.y));
    }
    scr(A) {
      let e = A.clone().project(this.camera);
      return [e.x * 0.5 + 0.5, e.y * 0.5 + 0.5];
    }
    rad(A, e) {
      return (e / Math.max(0.1, A.distanceTo(this.camera.position)) / Math.tan((this.camera.fov * Math.PI) / 360)) * 0.5;
    }
    cut(A, e, t, i, s) {
      this.calm && (t *= 0.4);
      let [o, r] = this.scr(A),
        a = this.fin.u;
      (a.uCut.value.set(o, r, Math.cos(e), Math.sin(e)), a.uCutC.value.set(...s), (this.cu = { t: 0, d: i, gap: t }));
    }
    hole(A, e, t = 1) {
      let i = this.fin.u.uHole.value;
      if (!A) {
        i.w = 0;
        return;
      }
      let [s, o] = this.scr(A);
      i.set(s, o, this.rad(A, e), t);
    }
    shock(A, e = 1, t = 0.5) {
      if (this.sh && this.sh.k * (1 - this.sh.t / this.sh.d) > e) return;
      let [i, s] = this.scr(A);
      (this.fin.u.uShk.value.set(i, s, 0, 0), (this.sh = { t: 0, d: t, k: this.calm ? e * 0.3 : e }));
    }
    lens() {}
    kick(A, e) {
      if (((this.ab = Math.max(this.ab, A * 0.012)), (this.zoom = Math.max(this.zoom, A * (this.calm ? 0.25 : 1))), e)) {
        let [t, i] = this.scr(e);
        this.fin.u.uZC.value.set(Je(t, 0.1, 0.9), Je(i, 0.1, 0.9));
      }
    }
    flash(A, e) {
      ((e *= this.calm ? 0.03 : 0.10), this.fl.set(Math.min(A[0], 1.4) * e, Math.min(A[1], 1.4) * e, Math.min(A[2], 1.4) * e));
    }
    impact(A) {
      this.calm ||
        A < 2 ||
        performance.now() - (this.li || 0) < 900 ||
        ((this.li = performance.now()),
        (this.imp = [
          [1, 0.05],
          [2, 0.05],
        ]));
    }
    beats(A) {
      this.calm || (this.duo = A.map((e) => [...e]));
    }
    hurt() {
      this.fin.u.uHurt.value = 0.9;
    }
    tick(A) {
      let e = this.fin.u;
      ((this.ab = pt(this.ab, 0, 1 - Math.exp(-A * 10))),
        (e.uAb.value = this.ab),
        (this.zoom = pt(this.zoom, 0, 1 - Math.exp(-A * 11))),
        (e.uZoom.value = this.zoom),
        this.fl.multiplyScalar(Math.exp(-A * 8)),
        e.uFl.value.copy(this.fl),
        (e.uHurt.value = Math.max(0, e.uHurt.value - A * 1.8)));
      let t = (o, r) => {
        o.length ? ((r.value = o[0][0]), (o[0][1] -= A), o[0][1] <= 0 && o.shift()) : (r.value = 0);
      };
      (t(this.imp, e.uImp), t(this.duo, e.uDuo));
      let i = this.cu;
      if (i) {
        i.t += A;
        let o = i.t / i.d;
        o >= 1
          ? ((this.cu = null), (e.uCutK.value = e.uCutG.value = 0))
          : ((e.uCutK.value = 1 - o), (e.uCutG.value = i.gap * (o < 0.12 ? 0.55 + o * 3.75 : (1 - (o - 0.12) / 0.88) ** 2.4)));
      } else e.uCutK.value = e.uCutG.value = 0;
      let s = this.sh;
      if (s) {
        s.t += A;
        let o = s.t / s.d;
        o >= 1
          ? ((this.sh = null), (e.uShk.value.w = 0))
          : ((e.uShk.value.z = 0.03 + (1 - (1 - o) ** 2) * (0.3 + 0.22 * s.k)), (e.uShk.value.w = 0.03 * s.k * (1 - o)));
      }
    }
    render(A, e) {
      if (((this.camera = e), this.sun)) {
        let [r, a] = this.scr(this.sun);
        this.fin.u.uSun.value.set(r, a);
      }
      let t = this.r,
        i = (r, a) => {
          (t.setRenderTarget(r), t.render(a, tM));
        };
      (t.setRenderTarget(this.main), t.render(A, e), this.over && ((t.autoClear = !1), t.clearDepth(), t.render(...this.over()), (t.autoClear = !0)));
      let s = this.bhK > 0.001 || this.warmHole,
        o = s ? this.warp.texture : this.main.texture;
      if (s) {
        let r = this.hp.u,
          a = this.bhP || new G.Vector3(0, 4, -8),
          [c, h] = this.scr(a);
        (r.uC.value.set(c, h),
          (r.uR.value = Math.max(5e-4, this.rad(a, this.bhR))),
          (r.uK.value = this.bhK),
          (r.uGo.value = this.bhG),
          i(this.warp, this.hp.s));
      }
      ((this.d1.u.tS.value = o), (this.fin.u.tS.value = o), i(this.a, this.d1.s));
      for (let r of this.p) i(r.t, r.s);
      if (this.sty) {
        ((this.L ||= new G.WebGLRenderTarget(4, 4, { depthBuffer: !1 })),
          (this.L.width !== this.size.x || this.L.height !== this.size.y) && this.L.setSize(this.size.x, this.size.y),
          i(this.L, this.fin.s),
          (this.st ||= {}));
        let r = (this.st[this.sty] ||= Ma(sM[this.sty], { tS: ae(this.L.texture), uNoise: NA.uNoise, uPx: ae(Ls()), uTime: NA.uTime }));
        (r.u.uPx.value.set(1 / this.size.x, 1 / this.size.y), i(null, r.s));
      } else i(null, this.fin.s);
    }
  },
  Vo = `uniform sampler2D tS, uNoise; uniform vec2 uPx; uniform float uTime; varying vec2 vQ; float lu(vec3 c){ return dot(c, vec3(.3, .55, .15)); } vec3 T(vec2 p){ return texture2D(tS, p).rgb; } float edge(float w){ vec2 d = uPx * w; float a = lu(T(vQ + vec2(-d.x, d.y))), b = lu(T(vQ + vec2(0., d.y))), c = lu(T(vQ + d)), e = lu(T(vQ - vec2(d.x, 0.))), f = lu(T(vQ + vec2(d.x, 0.))), g = lu(T(vQ - d)), h = lu(T(vQ - vec2(0., d.y))), i = lu(T(vQ + vec2(d.x, -d.y))); return length(vec2(c + 2. * f + i - a - 2. * e - g, a + 2. * b + c - g - 2. * h - i)); }
`,
  sM = {
    1:
      Vo +
      `void main(){ vec3 c = T(vQ); vec2 px = vQ / uPx; float l = lu(c), mx = max(c.r, max(c.g, c.b)), mn = min(c.r, min(c.g, c.b)), sa = (mx - mn) / (mx + .001); l = pow(clamp(l * 1.18, 0., 1.), .82); float wob = (texture2D(uNoise, px * .0009).r - .5) * 26.; float k = .20;
    float a1 = .5 + .5 * sin((px.x * .55 + px.y * .84 + wob) * 1.05), a2 = .5 + .5 * sin((px.x * .86 - px.y * .5 + wob) * 1.05), a3 = .5 + .5 * sin((px.y + wob * .6) * 1.05); float ink = smoothstep(.0, .16, a1 - (l * 1.9 - .22)); ink = max(ink, smoothstep(.0, .16, a2 - (l * 3.1 - .12))); ink = max(ink, smoothstep(.0, .2, a3 - l * 6.)); ink = max(ink, smoothstep(.34, .55, edge(1.2))); float n = texture2D(uNoise, px * .004).r; vec3 paper = vec3(.905, .845, .715) * (.93 + .12 * n);
    float hot = smoothstep(.50, .66, sa) * smoothstep(.55, .75, mx) * step(c.b, c.r * .75); vec3 ac = mix(vec3(.72, .07, .05), vec3(.93, .62, .16), smoothstep(.30, .55, c.g)); paper = mix(paper, ac, hot); gl_FragColor = vec4(mix(paper, vec3(.075, .055, .06), clamp(ink, 0., 1.) * (1. - hot * .35)), 1.); }`,
    2:
      Vo +
      `void main(){ vec4 n = texture2D(uNoise, vQ * vec2(1.3, 2.6)); float an = n.r * 6.28; vec2 dx = vec2(cos(an), sin(an)), dy = vec2(-dx.y, dx.x); vec3 m[4]; vec3 s[4]; for(int k = 0; k < 4; k++){ m[k] = vec3(0.); s[k] = vec3(0.); vec2 sg = vec2(k == 0 || k == 3 ? -1. : 1., k < 2 ? -1. : 1.); for(int i = 0; i < 6; i++) for(int j = 0; j < 4; j++){ vec2 o = dx * float(i) * sg.x * 1.55 + dy * float(j) * sg.y * 1.1; vec3 c = T(vQ + o * uPx); m[k] += c; s[k] += c * c; } } float best = 1e9; vec3 o = vec3(0.); for(int k = 0; k < 4; k++){ vec3 a = m[k] / 24., q = abs(s[k] / 24. - a * a); float v = q.r + q.g + q.b; if(v < best){ best = v; o = a; } }
    vec2 px = vQ / uPx; float st = texture2D(uNoise, vec2(dot(px, dx) * .0035, dot(px, dy) * .022)).r; o *= .90 + .20 * st; float l = lu(o); o = mix(vec3(l), o, 1.3); o = mix(o, o * o * (3. - 2. * o), .35); o = mix(o, o * vec3(1.06, .99, .88) + vec3(.025, .012, 0.), .7); gl_FragColor = vec4(o, 1.); }`,
    3:
      Vo +
      `vec2 h2(vec2 p){ return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5); } void main(){ vec2 px = vQ / uPx, g = px / 21., id = floor(g), f = fract(g); float d1 = 9., d2 = 9.; vec2 c1 = vec2(0.); for(int j = -1; j <= 1; j++) for(int i = -1; i <= 1; i++){ vec2 o = vec2(float(i), float(j)), h = o + h2(id + o) * .86 + .07 - f; float d = dot(h, h); if(d < d1){ d2 = d1; d1 = d; c1 = h; } else if(d < d2) d2 = d; } vec2 cp = (g + c1) * 21. * uPx; vec3 c = T(cp) * .5 + T(cp + uPx * vec2(4., 3.)) * .25 + T(cp - uPx * vec2(3., 4.)) * .25; float l = lu(c); c = mix(vec3(l), c, 1.75); c = pow(max(c, 0.), vec3(.78)) * 1.12; float sh = h2(floor(g + c1)).x; c *= .80 + .38 * sh; c += c * .28 * smoothstep(.5, .0, length(f + vec2(-.3, -.75)) * .6);
    float ld = smoothstep(.015, .065, sqrt(d2) - sqrt(d1)); ld *= 1. - smoothstep(.38, .62, edge(2.6)); gl_FragColor = vec4(mix(vec3(.018, .012, .03), c, ld), 1.); }`,
    4:
      Vo +
      "float by(vec2 p){ vec2 a = mod(floor(p), 4.); float x = a.x, y = a.y; float m = mod(x + y * 2., 4.), k = mod(floor(x * .5) + y, 2.); return (mod(x, 2.) * 8. + mod(y + x, 2.) * 4. + mod(floor(y * .5) + floor(x * .5), 2.) * 2. + mod(floor(y * .5), 2.)) / 16.; } void main(){ float s = 1. / uPx.x / 156.; vec2 px = floor(vQ / uPx / s), q = (px + .5) * s * uPx; vec3 c = T(q); float l = lu(c); c = mix(vec3(l), c, 1.35); c = mix(c, c * c * (3. - 2. * c), .75) * 1.1; c = floor(c * 13. + by(px) * .95) / 13.; gl_FragColor = vec4(c, 1.); }",
    5:
      Vo +
      "void main(){ vec3 c = T(vQ); float l = lu(c); c = mix(vec3(l), c, 1.15); c = mix(c, c * c * (3. - 2. * c), .55); gl_FragColor = vec4(c, 1.); }",
    6:
      Vo +
      "void main(){ vec3 c = T(vQ); float l = lu(c); c = mix(vec3(l), c, .92); c = mix(c, c * c * (3. - 2. * c), .65); c = mix(c * vec3(.88, .97, 1.08), c * vec3(1.06, 1., .92), smoothstep(.15, .7, l)); vec2 g = vQ - vec2(.5, .55); c *= 1. - dot(g, g) * .8; gl_FragColor = vec4(c, 1.); }",
  };
var oM = [
    "bell",
    "blood1",
    "blood2",
    "blood3",
    "die",
    "fall",
    "hurt",
    "miss",
    "open",
    "pyre1",
    "pyre2",
    "pyre3",
    "rise",
    "storm1",
    "storm2",
    "storm3",
    "swords",
    "tick",
    "titan",
    "void",
    "wyrm",
  ],
  eg = class {
    constructor() {
      ((this.b = {}), (this.m = {}), (this.vol = { music: 0.8, sfx: 0.85 }));
    }
    start() {
      if (!this.c) {
        let A = (this.c = new (window.AudioContext || window.webkitAudioContext)()),
          e = A.createDynamicsCompressor();
        ((e.threshold.value = -4),
          (e.ratio.value = 10),
          (e.attack.value = 0.003),
          (e.release.value = 0.15),
          e.connect(A.destination),
          (this.mus = A.createGain()),
          (this.duck = A.createGain()),
          this.mus.connect(this.duck),
          this.duck.connect(e),
          (this.fx = A.createGain()),
          this.fx.connect(e),
          this.volumes(),
          document.addEventListener("visibilitychange", () => {
            document.hidden ? A.suspend() : A.resume();
          }));
      }
      return (this.c.state !== "running" && this.c.resume(), this);
    }
    volumes() {
      this.c && ((this.mus.gain.value = this.vol.music * 0.62), (this.fx.gain.value = this.vol.sfx * 0.8));
    }
    async get(A) {
      let e = await fetch(A);
      if (!e.ok) throw new Error(A + " " + e.status);
      let t = await e.arrayBuffer();
      return new Promise((i, s) => this.c.decodeAudioData(t, i, s));
    }
    loadSfx() {
      return (this.sp ||= Promise.all(
        oM.map((A) =>
          this.get(`audio/${A}.mp3`)
            .then((e) => {
              this.b[A] = e;
              let t = e.getChannelData(0),
                i = 0;
              for (; i < t.length && Math.abs(t[i]) < 0.02;) i++;
              e.off = Math.max(0, i / e.sampleRate - 0.003);
            })
            .catch((e) => console.warn(e.message)),
        ),
      ));
    }
    load(A, e) {
      let t = A + (e ? "B" : "");
      return (this.m[t] ||= Promise.all((e ? ["boss"] : ["1", "2"]).map((i) => this.get(`audio/${A}_${i}.mp3`))).catch((i) => {
        throw ((this.m[t] = null), i);
      }));
    }
    async play(A, e = !1) {
      let t = A + (e ? "B" : "");
      if (!this.c || this.now === t) return;
      ((this.now = t), this.stop(1.2));
      let i;
      try {
        i = await this.load(A, e);
      } catch (a) {
        (console.warn(a.message), (this.now = null));
        return;
      }
      if (this.now !== t) return;
      let s = this.c,
        o = s.currentTime + 0.1,
        r = s.createGain();
      (r.gain.setValueAtTime(0, o),
        r.gain.linearRampToValueAtTime(1, o + 1.5),
        r.connect(this.mus),
        (this.src = {
          g: r,
          n: i.map((a) => {
            let c = s.createBufferSource();
            return ((c.buffer = a), (c.loop = !0), (c.loopStart = 0.55), (c.loopEnd = a.duration - 3), c.connect(r), c.start(o, 0.55), c);
          }),
        }));
    }
    stop(A = 1) {
      let e = this.src;
      if (!e) return;
      this.src = null;
      let t = this.c.currentTime;
      (e.g.gain.cancelScheduledValues(t), e.g.gain.setValueAtTime(e.g.gain.value, t), e.g.gain.linearRampToValueAtTime(0, t + A));
      for (let i of e.n) i.stop(t + A + 0.05);
    }
    sfx(A, e = 1, t = 0, i = 1) {
      let s = this.b[A],
        o = this.c;
      if (!s || !o) return;
      let r = o.createBufferSource(),
        a = o.createGain();
      ((r.buffer = s), (r.playbackRate.value = i * (0.97 + Math.random() * 0.06)), (a.gain.value = e), r.connect(a));
      let c = a;
      if (
        (t && o.createStereoPanner && ((c = o.createStereoPanner()), (c.pan.value = t), a.connect(c)),
        c.connect(this.fx),
        r.start(0, s.off || 0),
        e > 0.85)
      ) {
        let h = this.duck.gain,
          l = o.currentTime;
        (h.cancelScheduledValues(l), h.setValueAtTime(0.55, l), h.linearRampToValueAtTime(1, l + 0.8));
      }
    }
  };
export { Mp as SIGIL, NA as U, te as env, uQ as shared, Hl as LOOKS, Ip as setLook, Ye as mat, Gl as World, kl as Hands, $l as Spells, Ag as Post, eg as Sound, yn as GLOW, yp as TWO, Hn as PAL, Tp as PALS, ko as rock, me as lump, JA as put, At as tube, on as plank, Ca as cone, Ri as merge, ga as weld, L as V, _l as curve, Ba as noise, vp as rng, Jl as HUSKS, Xu as Limbs };
