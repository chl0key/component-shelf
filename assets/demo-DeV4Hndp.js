import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";var i=t(n(),1),a=/^(mouse|pointer|touch|click|dblclick|wheel|contextmenu)/;function o(e,t){let n=t.getBoundingClientRect(),r=e=>({identifier:e.identifier,force:e.force,clientX:e.clientX-n.left,clientY:e.clientY-n.top,pageX:e.clientX-n.left,pageY:e.clientY-n.top,screenX:e.clientX-n.left,screenY:e.clientY-n.top}),i=e=>e?Array.from(e).map(r):[];return new Proxy(e,{get(e,t){let r=e;switch(t){case`clientX`:case`pageX`:case`x`:case`screenX`:case`offsetX`:return r.clientX-n.left;case`clientY`:case`pageY`:case`y`:case`screenY`:case`offsetY`:return r.clientY-n.top;case`touches`:return i(r.touches);case`changedTouches`:return i(r.changedTouches);case`targetTouches`:return i(r.targetTouches)}let a=Reflect.get(e,t,e);return typeof a==`function`?a.bind(e):a}})}function s(e,t,n){let r=!1,i=[],s=new Set,c=new Set,l=new Set,u=[],d=[],f=t.addEventListener.bind(t),p=(e,n,r,s)=>{if(n===`message`)return;if(e===window&&n===`resize`){u.push(r);return}let c=a.test(n)?e=>r(o(e,t)):e=>r(e);e===t?f(n,c,s):e.addEventListener(n,c,s),i.push({target:e,type:n,fn:c,opts:s})};t.addEventListener=((e,n,r)=>{if(typeof n!=`function`)return f(e,n,r);p(t,e,n,r)});let m=t.getContext.bind(t);t.getContext=((e,t)=>{let n=m(e,t);return n&&(e===`webgl`||e===`webgl2`||e===`experimental-webgl`)&&d.push(n),n});let h={window:{get innerWidth(){return n.clientWidth},get innerHeight(){return n.clientHeight},get devicePixelRatio(){return Math.min(window.devicePixelRatio||1,2)},matchMedia:e=>window.matchMedia(e),location:{search:``,hash:``,href:``},performance:window.performance,addEventListener:(e,t,n)=>p(window,e,t,n),removeEventListener:()=>{},getComputedStyle:e=>window.getComputedStyle(e)},document:{getElementById:e=>e===`canvas`?t:n.querySelector(`#${e}`),querySelector:e=>/canvas/.test(e)?t:n.querySelector(e),createElement:e=>document.createElement(e),get hidden(){return document.hidden},get body(){return n},get documentElement(){return n},addEventListener:(e,t,n)=>p(document,e,t,n),removeEventListener:()=>{}},requestAnimationFrame:e=>{if(r)return 0;let t=window.requestAnimationFrame(n=>{s.delete(t),r||e(n)});return s.add(t),t},cancelAnimationFrame:e=>{s.delete(e),window.cancelAnimationFrame(e)},setTimeout:(e,t)=>{if(r)return 0;let n=window.setTimeout(()=>{c.delete(n),r||e()},t);return c.add(n),n},clearTimeout:e=>{e!==void 0&&(c.delete(e),window.clearTimeout(e))},setInterval:(e,t)=>{if(r)return 0;let n=window.setInterval(()=>!r&&e(),t);return l.add(n),n},clearInterval:e=>{e!==void 0&&(l.delete(e),window.clearInterval(e))}},g=new ResizeObserver(()=>{let e=new Event(`resize`);u.forEach(t=>t(e))});g.observe(n);try{e(h)}catch(e){console.error(`Radiant shader failed to start`,e)}return()=>{r=!0,g.disconnect(),s.forEach(e=>window.cancelAnimationFrame(e)),c.forEach(e=>window.clearTimeout(e)),l.forEach(e=>window.clearInterval(e)),i.forEach(({target:e,type:t,fn:n,opts:r})=>e.removeEventListener(t,n,r)),d.forEach(e=>e.getExtension(`WEBGL_lose_context`)?.loseContext())}}function c(e){let{window:t,document:n,requestAnimationFrame:r,cancelAnimationFrame:i,setTimeout:a,clearTimeout:o,setInterval:s,clearInterval:c}=e;(function(){var e=n.getElementById(`canvas`),i=t.matchMedia(`(prefers-reduced-motion: reduce)`).matches,a=new URLSearchParams(t.location.search),o=parseFloat(a.get(`p`))||1,s=e.getContext(`webgl`,{alpha:!0,antialias:!1,preserveDrawingBuffer:!1});if(!s)return;var c=`attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }`,l=`precision highp float;
uniform float u_time;
uniform vec2 u_res;
uniform float u_rotationSpeed;
uniform float u_complexity;
uniform float u_pattern;
uniform vec2 u_mouse;

#define PI 3.14159265359
#define TAU 6.28318530718
#define SQRT3 1.7320508
#define PHI 1.6180339887

// ── Rotation matrix ──
mat2 rot(float a) {
  float c = cos(a), s = sin(a);
  return mat2(c, -s, s, c);
}

// ════════════════════════════════════════════════════════════
// SHARED UTILITIES
// ════════════════════════════════════════════════════════════

// ── Polar fold: mirror UV into 1/N sector ──
vec2 polarFold(vec2 p, float n) {
  float angle = atan(p.y, p.x);
  float sector = TAU / n;
  angle = mod(angle + sector * 0.5, sector) - sector * 0.5;
  angle = abs(angle);
  float r = length(p);
  return vec2(cos(angle), sin(angle)) * r;
}

// ── SDF: line segment ──
float sdSegment(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h);
}

// ── SDF: regular polygon outline ──
float sdPolygon(vec2 p, float r, float n) {
  float angle = atan(p.y, p.x);
  float sector = TAU / n;
  float a = mod(angle + sector * 0.5, sector) - sector * 0.5;
  float rp = length(p);
  vec2 q = vec2(cos(a), abs(sin(a))) * rp;
  vec2 edge = vec2(cos(sector * 0.5), sin(sector * 0.5)) * r;
  vec2 d = q - edge * clamp(dot(q, edge) / dot(edge, edge), 0.0, 1.0);
  return length(d) * sign(q.x * edge.y - q.y * edge.x);
}

// ── SDF: circle ──
float sdCircle(vec2 p, float r) {
  return length(p) - r;
}

// ── Convert SDF distance to glowing line ──
vec3 glowLine(float d, vec3 coreColor, vec3 bloomColor, float lineWidth, float bloomWidth) {
  float core = lineWidth / (abs(d) + lineWidth);
  core = pow(core, 2.0);
  float bloom = bloomWidth / (abs(d) + bloomWidth);
  bloom = pow(bloom, 1.5);
  return coreColor * core + bloomColor * bloom * 0.4;
}

// ════════════════════════════════════════════════════════════
// PATTERN A: RADIANT GEOMETRY (Islamic star patterns)
// ════════════════════════════════════════════════════════════

// ── Star pattern: interlocking star and rosette (6-fold) ──
float starPattern6(vec2 p, float scale, float time) {
  p *= scale;
  float d = 1e9;
  vec2 fp = polarFold(p, 12.0);
  float breathe = 1.0 + 0.03 * sin(time * 0.7);
  vec2 a1 = vec2(0.5 * breathe, 0.0);
  vec2 b1 = vec2(0.35 * breathe, 0.15 * breathe);
  d = min(d, sdSegment(fp, a1, b1));
  vec2 a2 = vec2(0.35 * breathe, 0.15 * breathe);
  vec2 b2 = vec2(0.22 * breathe, 0.0);
  d = min(d, sdSegment(fp, a2, b2));
  vec2 a3 = vec2(0.22 * breathe, 0.0);
  vec2 b3 = vec2(0.12 * breathe, 0.07 * breathe);
  d = min(d, sdSegment(fp, a3, b3));
  vec2 a4 = vec2(0.12 * breathe, 0.07 * breathe);
  vec2 b4 = vec2(0.0, 0.0);
  d = min(d, sdSegment(fp, a4, b4));
  float outerRing = abs(length(p) - 0.5 * breathe);
  d = min(d, outerRing);
  float innerRing = abs(length(p) - 0.22 * breathe);
  d = min(d, innerRing);
  return d / scale;
}

// ── 8-fold star pattern ──
float starPattern8(vec2 p, float scale, float time) {
  p *= scale;
  float d = 1e9;
  vec2 fp = polarFold(p, 16.0);
  float breathe = 1.0 + 0.025 * sin(time * 0.5 + 1.0);
  vec2 a1 = vec2(0.45 * breathe, 0.0);
  vec2 b1 = vec2(0.32 * breathe, 0.13 * breathe);
  d = min(d, sdSegment(fp, a1, b1));
  vec2 a2 = vec2(0.32 * breathe, 0.13 * breathe);
  vec2 b2 = vec2(0.18 * breathe, 0.0);
  d = min(d, sdSegment(fp, a2, b2));
  vec2 a3 = vec2(0.18 * breathe, 0.0);
  vec2 b3 = vec2(0.10 * breathe, 0.06 * breathe);
  d = min(d, sdSegment(fp, a3, b3));
  vec2 a4 = vec2(0.10 * breathe, 0.06 * breathe);
  vec2 b4 = vec2(0.0, 0.0);
  d = min(d, sdSegment(fp, a4, b4));
  float ring1 = abs(length(p) - 0.45 * breathe);
  float ring2 = abs(length(p) - 0.18 * breathe);
  d = min(d, ring1);
  d = min(d, ring2);
  return d / scale;
}

// ── Hexagonal tiling with star motif ──
float hexTileStars(vec2 p, float scale, float time, float rotAngle) {
  p = rot(rotAngle) * p;
  p *= scale;
  vec2 s = vec2(1.0, SQRT3);
  vec2 h = s * 0.5;
  vec2 a = mod(p, s) - h;
  vec2 b = mod(p - h, s) - h;
  vec2 gUV = dot(a, a) < dot(b, b) ? a : b;
  float d = starPattern6(gUV, 1.8, time);
  return d / scale;
}

// ── Square tiling with 8-fold stars ──
float squareTileStars(vec2 p, float scale, float time, float rotAngle) {
  p = rot(rotAngle) * p;
  p *= scale;
  vec2 cell = mod(p + 0.5, 1.0) - 0.5;
  float d = starPattern8(cell, 1.6, time);
  return d / scale;
}

// ── Girih-inspired extended pattern ──
float girihPattern(vec2 p, float scale, float time) {
  p *= scale;
  float d = 1e9;
  float breathe = 1.0 + 0.02 * sin(time * 0.6 + 2.0);
  vec2 fp = polarFold(p, 10.0);
  vec2 a1 = vec2(0.5 * breathe, 0.0);
  vec2 b1 = vec2(0.38 * breathe, 0.18 * breathe);
  d = min(d, sdSegment(fp, a1, b1));
  vec2 a2 = vec2(0.38 * breathe, 0.18 * breathe);
  vec2 b2 = vec2(0.25 * breathe, 0.05 * breathe);
  d = min(d, sdSegment(fp, a2, b2));
  vec2 a3 = vec2(0.25 * breathe, 0.05 * breathe);
  vec2 b3 = vec2(0.15 * breathe, 0.12 * breathe);
  d = min(d, sdSegment(fp, a3, b3));
  vec2 a4 = vec2(0.15 * breathe, 0.12 * breathe);
  vec2 b4 = vec2(0.0, 0.0);
  d = min(d, sdSegment(fp, a4, b4));
  float ring1 = abs(length(p) - 0.5 * breathe);
  float ring2 = abs(length(p) - 0.32 * breathe);
  float ring3 = abs(length(p) - 0.15 * breathe);
  d = min(d, ring1);
  d = min(d, ring2);
  d = min(d, ring3);
  return d / scale;
}

// ── Radiant Geometry: full composite ──
vec3 radiantGeometry(vec2 uv, float t, float rotSpeed, float complexity) {
  vec3 col = vec3(0.02, 0.015, 0.01);
  
  // LAYER 1: Large hexagonal star tiling
  float rot1 = t * rotSpeed * 0.04;
  float d1 = hexTileStars(uv, 2.5 * complexity, t, rot1);
  vec3 dimGold = vec3(0.25, 0.18, 0.08);
  vec3 medGold = vec3(0.55, 0.40, 0.18);
  col += glowLine(d1, medGold * 0.7, dimGold, 0.0015, 0.012);
  
  // LAYER 2: Square 8-fold tiling
  float rot2 = -t * rotSpeed * 0.06;
  float d2 = squareTileStars(uv, 3.5 * complexity, t, rot2);
  vec3 brightGold = vec3(0.78, 0.58, 0.24);
  col += glowLine(d2, brightGold * 0.6, dimGold * 0.8, 0.0012, 0.010);
  
  // LAYER 3: Girih decagonal overlay
  float rot3 = t * rotSpeed * 0.09;
  float d3 = girihPattern(uv, 4.0 * complexity, t);
  vec2 uvRot3 = rot(rot3) * uv;
  float d3r = girihPattern(uvRot3, 4.0 * complexity, t);
  vec3 coreGlow = vec3(1.0, 0.82, 0.55);
  col += glowLine(d3r, coreGlow * 0.4, medGold * 0.5, 0.001, 0.008);
  
  // LAYER 4: Central rosette
  float centralRot = t * rotSpeed * 0.03;
  vec2 centralUV = rot(centralRot) * uv;
  float dCentral = starPattern8(centralUV, 2.2, t);
  float centralFade = smoothstep(0.5, 0.15, length(uv));
  vec3 hotGold = vec3(1.0, 0.92, 0.72);
  col += glowLine(dCentral, hotGold * 0.5, coreGlow * 0.3, 0.002, 0.018) * centralFade;
  
  // LAYER 5: Second hexagonal layer
  float rot5 = -t * rotSpeed * 0.035;
  float d5 = hexTileStars(uv, 3.0 * complexity, t, rot5);
  col += glowLine(d5, medGold * 0.45, dimGold * 0.5, 0.001, 0.008);
  
  // LAYER 6: Fine concentric ring lattice
  float r = length(uv);
  float breathe = 1.0 + 0.04 * sin(t * 0.4);
  float ringD = 1e9;
  float rScale = 0.12 * breathe;
  float pr0 = abs(sdPolygon(rot(t * rotSpeed * 0.02) * uv, rScale * 1.0, 6.0));
  float pr1 = abs(sdPolygon(rot(-t * rotSpeed * 0.025) * uv, rScale * 2.0, 8.0));
  float pr2 = abs(sdPolygon(rot(t * rotSpeed * 0.015) * uv, rScale * 3.0, 12.0));
  float pr3 = abs(sdPolygon(rot(-t * rotSpeed * 0.018) * uv, rScale * 4.0, 6.0));
  ringD = min(ringD, pr0);
  ringD = min(ringD, pr1);
  ringD = min(ringD, pr2);
  ringD = min(ringD, pr3);
  col += glowLine(ringD, brightGold * 0.3, dimGold * 0.3, 0.001, 0.006);
  
  // Ambient: radial warm glow
  float centerGlow = exp(-r * r * 4.0) * 0.08;
  col += vec3(0.55, 0.40, 0.18) * centerGlow;
  
  // Subtle pulse
  float pulse = 0.92 + 0.08 * sin(t * 0.3);
  col *= pulse;
  
  // Vignette
  float vig = 1.0 - r * r * 0.6;
  vig = max(vig, 0.0);
  col *= (0.5 + vig * 0.5);
  
  return col;
}

// ════════════════════════════════════════════════════════════
// PATTERN B: GOLDEN THRONE (Sacred geometry mandala)
// ════════════════════════════════════════════════════════════

// ── Golden color palette ──
vec3 gold(float t) {
  vec3 a = vec3(0.45, 0.32, 0.14);
  vec3 b = vec3(0.45, 0.35, 0.2);
  vec3 c = vec3(1.0, 0.8, 0.5);
  vec3 d = vec3(0.0, 0.1, 0.25);
  return a + b * cos(TAU * (c * t + d));
}

// ── Hexagonal distance ──
float hexDist(vec2 p) {
  p = abs(p);
  return max(p.x + p.y * 0.577350269, p.y * 1.154700538);
}

// ── Triangle distance ──
float triDist(vec2 p) {
  float k = sqrt(3.0);
  p.x = abs(p.x) - 1.0;
  p.y = p.y + 1.0 / k;
  if (p.x + k * p.y > 0.0) p = vec2(p.x - k * p.y, -k * p.x - p.y) / 2.0;
  p.x -= clamp(p.x, -2.0, 0.0);
  return -length(p) * sign(p.y);
}

// ── Mandala layer ──
float mandalaLayer(vec2 uv, float time, float layer, float totalLayers, float rotSpd) {
  float t = layer / totalLayers;
  float radius = 0.08 + t * 0.38;
  float speed = rotSpd * (1.5 - t * 1.2);
  float direction = mod(layer, 2.0) < 1.0 ? 1.0 : -1.0;
  float rot_angle = time * speed * direction + layer * PHI;
  vec2 p = rot(rot_angle) * uv;
  float d = 1e9;
  float symmetry = 6.0 + floor(layer * 1.5);
  float angle = atan(p.y, p.x);
  float r = length(p);
  float sector = TAU / symmetry;
  float a = mod(angle + sector * 0.5, sector) - sector * 0.5;
  vec2 sp = vec2(cos(a), sin(a)) * r;
  float ring = abs(r - radius) - 0.003 * (1.0 + t);
  d = min(d, ring);
  float petalR = radius * 0.35 / PHI;
  vec2 petalCenter = vec2(radius, 0.0);
  float petal = abs(length(sp - petalCenter) - petalR) - 0.002;
  d = min(d, petal);
  vec2 innerPetalCenter = vec2(radius * 0.65, 0.0);
  float innerPetalR = radius * 0.25;
  float innerPetal = abs(length(sp - innerPetalCenter) - innerPetalR) - 0.0015;
  d = min(d, innerPetal);
  float spoke = abs(sp.y) - 0.001;
  float spokeMask = smoothstep(radius - 0.05, radius - 0.01, r) * smoothstep(radius + 0.05, radius + 0.01, r);
  d = min(d, spoke / max(spokeMask, 0.001));
  float hexR = 0.012 + t * 0.008;
  vec2 hexPos = vec2(radius, 0.0);
  float hex = hexDist(sp - hexPos) - hexR;
  d = min(d, hex);
  if (layer > 1.0) {
    vec2 triPos = vec2(radius * 0.5, 0.0);
    vec2 tp = (sp - triPos) * 60.0;
    float tri = triDist(tp) / 60.0;
    d = min(d, tri);
  }
  return d;
}

// ── Golden ratio spiral arms ──
float goldenSpiral(vec2 uv, float time, float rotSpd) {
  float r = length(uv);
  float a = atan(uv.y, uv.x);
  float spiralPhase = log(max(r, 0.001)) / log(PHI) * PI * 0.5;
  float spiralD = abs(mod(a - spiralPhase + time * rotSpd * 0.2 + PI, TAU) - PI);
  spiralD = min(spiralD, abs(mod(a - spiralPhase + time * rotSpd * 0.2 + PI + PI, TAU) - PI));
  float fade = smoothstep(0.0, 0.05, r) * smoothstep(0.5, 0.35, r);
  return spiralD * fade + (1.0 - fade);
}

// ── Fractal detail ──
float fractalDetail(vec2 uv, float time, float rotSpd) {
  float d = 1e9;
  float scale = 1.0;
  float intensity = 0.0;
  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    vec2 p = uv * scale;
    p = rot(time * rotSpd * (0.1 + fi * 0.05) * (mod(fi, 2.0) < 1.0 ? 1.0 : -1.0)) * p;
    float hexSize = 0.15 / scale;
    vec2 hexUV = p;
    float hx = hexDist(mod(hexUV + hexSize, hexSize * 2.0) - hexSize);
    float hexLine = abs(hx - hexSize * 0.4) - 0.001 * scale;
    intensity += smoothstep(0.003, 0.0, hexLine) * (0.15 / (1.0 + fi));
    scale *= PHI;
  }
  return intensity;
}

// ── Golden Throne: full composite ──
vec3 goldenThrone(vec2 uv, float t, float rotSpeed, float complexity) {
  vec3 col = vec3(0.0);
  float r = length(uv);
  
  // Object mask
  float objectRadius = 0.48;
  float objectFade = smoothstep(objectRadius, objectRadius * 0.7, r);
  
  // Map complexity: radiant-geometry range [0.3..2.0] -> golden-throne range [2..8]
  float gtComplexity = 2.0 + (complexity - 0.3) * (6.0 / 1.7);
  gtComplexity = clamp(gtComplexity, 2.0, 8.0);
  
  // Build mandala layers
  float totalGlow = 0.0;
  for (int i = 0; i < 8; i++) {
    if (float(i) >= gtComplexity) break;
    float fi = float(i);
    float layerD = mandalaLayer(uv, t, fi, gtComplexity, rotSpeed);
    float lineGlow = 0.0025 / (abs(layerD) + 0.0025);
    float bloom = 0.008 / (abs(layerD) + 0.008) * 0.3;
    float layerIntensity = (lineGlow + bloom);
    float colorT = fi / gtComplexity + t * 0.02;
    vec3 layerColor = gold(colorT);
    float brightness = 1.0 - fi / gtComplexity * 0.5;
    col += layerColor * layerIntensity * brightness * 0.6;
    totalGlow += layerIntensity * brightness;
  }
  
  // Golden ratio spiral arms
  float spiral = goldenSpiral(uv, t, rotSpeed);
  float spiralGlow = 0.015 / (spiral + 0.015);
  col += gold(0.7 + t * 0.01) * spiralGlow * 0.25;
  
  // Fractal hexagonal detail overlay
  float fractal = fractalDetail(uv, t, rotSpeed);
  col += gold(0.3 + t * 0.03) * fractal * 0.4;
  
  // Central glowing point
  float centerPulse = 0.8 + 0.2 * sin(t * 1.5);
  float centerGlow = 0.01 / (r * r + 0.01) * centerPulse;
  vec3 centerColor = vec3(1.0, 0.92, 0.7);
  col += centerColor * centerGlow * 0.08;
  
  // Secondary center ring pulse
  float ringPulse = 0.9 + 0.1 * sin(t * 2.3 + 1.0);
  float innerRing = abs(r - 0.03 * ringPulse) - 0.002;
  float innerRingGlow = 0.003 / (abs(innerRing) + 0.003);
  col += vec3(1.0, 0.88, 0.6) * innerRingGlow * 0.3;
  
  // Outer boundary ring
  float outerRing = abs(r - objectRadius + 0.01) - 0.003;
  float outerGlow = 0.004 / (abs(outerRing) + 0.004);
  col += gold(0.5 + t * 0.015) * outerGlow * 0.35;
  
  // Second outer ring
  float outerRing2 = abs(r - objectRadius + 0.035) - 0.002;
  float outerGlow2 = 0.003 / (abs(outerRing2) + 0.003);
  col += gold(0.6) * outerGlow2 * 0.2;
  
  // Decorative dots at outer ring intersections
  float dotAngle = atan(uv.y, uv.x);
  float dotSymmetry = 12.0;
  float dotA = mod(dotAngle + PI / dotSymmetry, TAU / dotSymmetry) - PI / dotSymmetry;
  vec2 dotP = vec2(cos(dotA), sin(dotA)) * r;
  vec2 dotCenter = vec2(objectRadius - 0.01, 0.0);
  float dotD = length(dotP - dotCenter) - 0.008;
  float dotGlow = 0.004 / (abs(dotD) + 0.004);
  col += vec3(1.0, 0.9, 0.65) * dotGlow * 0.3;
  
  // Apply object mask
  col *= objectFade;
  
  // Subtle warm ambient glow
  float ambientGlow = exp(-r * r * 6.0) * 0.06;
  col += vec3(0.3, 0.2, 0.08) * ambientGlow;
  
  return col;
}

// ════════════════════════════════════════════════════════════
// MAIN: blend between patterns
// ════════════════════════════════════════════════════════════

void main() {
  vec2 uv = (gl_FragCoord.xy - u_res * 0.5) / min(u_res.x, u_res.y);
  // Drag rotation offset
  uv = rot(u_mouse.x) * uv;
  float t = u_time;
  float rotSpeed = u_rotationSpeed;
  float complexity = u_complexity;
  float pat = clamp(u_pattern, 0.0, 1.0);
  
  vec3 col;
  
  if (pat < 0.001) {
    col = radiantGeometry(uv, t, rotSpeed, complexity);
  } else if (pat > 0.999) {
    col = goldenThrone(uv, t, rotSpeed, complexity);
  } else {
    // Additive layer: both patterns visible, slider controls balance
    vec3 colA = radiantGeometry(uv, t, rotSpeed, complexity);
    vec3 colB = goldenThrone(uv, t, rotSpeed, complexity);
    col = colA * (1.0 - pat * 0.5) + colB * pat;
  }
  
  // ── Shared tone mapping ──
  col = col / (1.0 + col * 0.3);
  
  // ── Shared warmth boost ──
  col = pow(col, vec3(0.95, 0.98, 1.06));
  
  gl_FragColor = vec4(col, 1.0);
}`;function u(e,t){var n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),s.getShaderParameter(n,s.COMPILE_STATUS)||console.error(`Shader compile error:`,s.getShaderInfoLog(n)),n}var d=s.createProgram();s.attachShader(d,u(s.VERTEX_SHADER,c)),s.attachShader(d,u(s.FRAGMENT_SHADER,l)),s.linkProgram(d),s.getProgramParameter(d,s.LINK_STATUS)||console.error(`Program link error:`,s.getProgramInfoLog(d)),s.useProgram(d);var f=s.createBuffer();s.bindBuffer(s.ARRAY_BUFFER,f),s.bufferData(s.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),s.STATIC_DRAW);var p=s.getAttribLocation(d,`a_pos`);s.enableVertexAttribArray(p),s.vertexAttribPointer(p,2,s.FLOAT,!1,0,0);var m=s.getUniformLocation(d,`u_time`),h=s.getUniformLocation(d,`u_res`),g=s.getUniformLocation(d,`u_rotationSpeed`),_=s.getUniformLocation(d,`u_complexity`),v=s.getUniformLocation(d,`u_pattern`),y=s.getUniformLocation(d,`u_mouse`),b=.3,x=1,S=0,C=0,w=!1,T=0,E=Math.min(t.devicePixelRatio||1,2)*o;e.addEventListener(`mousedown`,function(e){w=!0,T=e.clientX}),e.addEventListener(`mousemove`,function(e){w&&(C+=(e.clientX-T)*.003,T=e.clientX)}),e.addEventListener(`mouseup`,function(){w=!1}),e.addEventListener(`touchstart`,function(e){e.preventDefault(),w=!0,T=e.touches[0].clientX},{passive:!1}),e.addEventListener(`touchmove`,function(e){e.preventDefault(),w&&(C+=(e.touches[0].clientX-T)*.003,T=e.touches[0].clientX)},{passive:!1}),e.addEventListener(`touchend`,function(){w=!1});var D=!0,O=!1;function k(){D=!1;var t=Math.round(e.clientWidth*E),n=Math.round(e.clientHeight*E);(e.width!==t||e.height!==n)&&(e.width=t,e.height=n,s.viewport(0,0,t,n),s.uniform2f(h,e.width,e.height))}function A(e){O||(D&&k(),s.uniform1f(m,i?0:e*.001),s.uniform1f(g,b),s.uniform1f(_,x),s.uniform1f(v,S),s.uniform2f(y,C,0),s.drawArrays(s.TRIANGLES,0,3)),r(A)}t.addEventListener(`resize`,function(){D=!0}),k(),r(A),n.addEventListener(`visibilitychange`,function(){O=n.hidden}),t.addEventListener(`message`,function(e){if(e.data&&e.data.type===`param`)switch(e.data.name){case`ROTATION_SPEED`:b=e.data.value;break;case`PATTERN_COMPLEXITY`:x=e.data.value;break;case`PATTERN`:S=e.data.value}})})()}var l=e();function u({className:e,children:t}){let n=(0,i.useRef)(null),a=(0,i.useRef)(null),[o,u]=(0,i.useState)(!1);return(0,i.useEffect)(()=>{let e=n.current;if(!e)return;if(typeof IntersectionObserver>`u`)return u(!0);let t=new IntersectionObserver(([e])=>u(e.isIntersecting));return t.observe(e),()=>t.disconnect()},[]),(0,i.useEffect)(()=>{if(o&&a.current&&n.current)return s(c,a.current,n.current)},[o]),(0,l.jsxs)(`div`,{ref:n,className:r(`relative overflow-hidden`,e),style:{background:`#0a0a0a`},children:[o?(0,l.jsx)(`canvas`,{ref:a,className:`absolute inset-0 block h-full w-full`}):null,t?(0,l.jsx)(`div`,{className:`relative h-full`,children:t}):null]})}function d(){return(0,l.jsx)(u,{className:`h-[200px] w-[360px] rounded-xl`})}export{d as default};