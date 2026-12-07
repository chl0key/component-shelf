import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";var i=t(n(),1),a=/^(mouse|pointer|touch|click|dblclick|wheel|contextmenu)/;function o(e,t){let n=t.getBoundingClientRect(),r=e=>({identifier:e.identifier,force:e.force,clientX:e.clientX-n.left,clientY:e.clientY-n.top,pageX:e.clientX-n.left,pageY:e.clientY-n.top,screenX:e.clientX-n.left,screenY:e.clientY-n.top}),i=e=>e?Array.from(e).map(r):[];return new Proxy(e,{get(e,t){let r=e;switch(t){case`clientX`:case`pageX`:case`x`:case`screenX`:case`offsetX`:return r.clientX-n.left;case`clientY`:case`pageY`:case`y`:case`screenY`:case`offsetY`:return r.clientY-n.top;case`touches`:return i(r.touches);case`changedTouches`:return i(r.changedTouches);case`targetTouches`:return i(r.targetTouches)}let a=Reflect.get(e,t,e);return typeof a==`function`?a.bind(e):a}})}function s(e,t,n){let r=!1,i=[],s=new Set,c=new Set,l=new Set,u=[],d=[],f=t.addEventListener.bind(t),p=(e,n,r,s)=>{if(n===`message`)return;if(e===window&&n===`resize`){u.push(r);return}let c=a.test(n)?e=>r(o(e,t)):e=>r(e);e===t?f(n,c,s):e.addEventListener(n,c,s),i.push({target:e,type:n,fn:c,opts:s})};t.addEventListener=((e,n,r)=>{if(typeof n!=`function`)return f(e,n,r);p(t,e,n,r)});let m=t.getContext.bind(t);t.getContext=((e,t)=>{let n=m(e,t);return n&&(e===`webgl`||e===`webgl2`||e===`experimental-webgl`)&&d.push(n),n});let h={window:{get innerWidth(){return n.clientWidth},get innerHeight(){return n.clientHeight},get devicePixelRatio(){return Math.min(window.devicePixelRatio||1,2)},matchMedia:e=>window.matchMedia(e),location:{search:``,hash:``,href:``},performance:window.performance,addEventListener:(e,t,n)=>p(window,e,t,n),removeEventListener:()=>{},getComputedStyle:e=>window.getComputedStyle(e)},document:{getElementById:e=>e===`canvas`?t:n.querySelector(`#${e}`),querySelector:e=>/canvas/.test(e)?t:n.querySelector(e),createElement:e=>document.createElement(e),get hidden(){return document.hidden},get body(){return n},get documentElement(){return n},addEventListener:(e,t,n)=>p(document,e,t,n),removeEventListener:()=>{}},requestAnimationFrame:e=>{if(r)return 0;let t=window.requestAnimationFrame(n=>{s.delete(t),r||e(n)});return s.add(t),t},cancelAnimationFrame:e=>{s.delete(e),window.cancelAnimationFrame(e)},setTimeout:(e,t)=>{if(r)return 0;let n=window.setTimeout(()=>{c.delete(n),r||e()},t);return c.add(n),n},clearTimeout:e=>{e!==void 0&&(c.delete(e),window.clearTimeout(e))},setInterval:(e,t)=>{if(r)return 0;let n=window.setInterval(()=>!r&&e(),t);return l.add(n),n},clearInterval:e=>{e!==void 0&&(l.delete(e),window.clearInterval(e))}},g=new ResizeObserver(()=>{let e=new Event(`resize`);u.forEach(t=>t(e))});g.observe(n);try{e(h)}catch(e){console.error(`Radiant shader failed to start`,e)}return()=>{r=!0,g.disconnect(),s.forEach(e=>window.cancelAnimationFrame(e)),c.forEach(e=>window.clearTimeout(e)),l.forEach(e=>window.clearInterval(e)),i.forEach(({target:e,type:t,fn:n,opts:r})=>e.removeEventListener(t,n,r)),d.forEach(e=>e.getExtension(`WEBGL_lose_context`)?.loseContext())}}function c(e){let{window:t,document:n,requestAnimationFrame:r,cancelAnimationFrame:i,setTimeout:a,clearTimeout:o,setInterval:s,clearInterval:c}=e;(function(){var e=n.getElementById(`canvas`),i=t.matchMedia(`(prefers-reduced-motion: reduce)`).matches,a=new URLSearchParams(t.location.search),o=parseFloat(a.get(`p`))||1,s=e.getContext(`webgl`,{alpha:!0,antialias:!1,preserveDrawingBuffer:!1});if(!s)return;var c=1,l=1,u=`attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }`,d=`precision highp float;
uniform float u_time;
uniform vec2 u_res;
uniform float u_tearSpeed;
uniform float u_glowIntensity;
uniform vec2 u_mouse;

#define PI 3.14159265359
#define CYCLE_DURATION 7.0

// ── Hash functions ──
float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec2 hash2(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy);
}

// ── Smooth value noise ──
float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

// ── FBM — fractal Brownian motion ──
float fbm(vec2 p, int octaves) {
  float v = 0.0, a = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 8; i++) {
    if (i >= octaves) break;
    v += a * vnoise(p);
    p = rot * p * 2.1 + vec2(1.7, 9.2);
    a *= 0.5;
  }
  return v;
}

// ── High-detail FBM for fibrous tear edges ──
float fibrousFbm(vec2 p) {
  float v = 0.0, a = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 7; i++) {
    v += a * vnoise(p);
    p = rot * p * 2.0 + vec2(3.1, 7.4);
    a *= 0.52;
  }
  return v;
}

// ── Phase calculation ──
// Returns: x = phase (0-1 within current phase)
//          y = phase index (0=calm, 1=tear, 2=open, 3=reform)
vec2 getPhase(float t, float speed) {
  float cycle = CYCLE_DURATION / speed;
  float lt = mod(t, cycle);
  float norm = lt / cycle;

  // Phase durations as fractions: calm 1.5/7, tear 1.5/7, open 2/7, reform 2/7
  float p0 = 1.5 / 7.0;
  float p1 = p0 + 1.5 / 7.0;
  float p2 = p1 + 2.0 / 7.0;
  float p3 = 1.0;

  if (norm < p0) return vec2(norm / p0, 0.0);
  if (norm < p1) return vec2((norm - p0) / (p1 - p0), 1.0);
  if (norm < p2) return vec2((norm - p1) / (p2 - p1), 2.0);
  return vec2((norm - p2) / (p3 - p2), 3.0);
}

// ── Easing functions ──
float easeInQuad(float t) { return t * t; }
float easeOutCubic(float t) { float f = t - 1.0; return f * f * f + 1.0; }
float easeInOutCubic(float t) {
  return t < 0.5 ? 4.0 * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 3.0) / 2.0;
}

// ── Tear line distance ──
// Returns signed distance from the tear line (negative = one side, positive = other)
float tearLine(vec2 uv, float tearProgress, float cycleIndex) {
  // Impact point varies per cycle
  vec2 rnd = hash2(vec2(cycleIndex * 17.31, cycleIndex * 43.71));
  vec2 impactPoint = vec2(rnd.x * 0.6 - 0.3, rnd.y * 0.4 - 0.2);

  // Direction of tear — mostly horizontal with slight angle
  float tearAngle = (rnd.x - 0.5) * 0.5;
  vec2 tearDir = normalize(vec2(cos(tearAngle), sin(tearAngle * 0.3)));

  // Rotate UV relative to impact point
  vec2 relUV = uv - impactPoint;

  // Primary tear axis — a wavy line perpendicular to tear direction
  float along = dot(relUV, tearDir);
  float perp = dot(relUV, vec2(-tearDir.y, tearDir.x));

  // Fibrous, rough edge using multi-octave noise
  float roughness = fibrousFbm(vec2(along * 8.0 + cycleIndex * 7.0, perp * 3.0)) * 0.12;
  roughness += fibrousFbm(vec2(along * 22.0 + cycleIndex * 13.0, perp * 8.0)) * 0.04;
  roughness += vnoise(vec2(along * 50.0 + cycleIndex * 19.0, perp * 15.0)) * 0.015;

  // The tear line itself
  float line = perp + roughness - 0.01;

  return line;
}

// ── Tear gap width based on progress and position ──
float tearGap(vec2 uv, float tearProgress, float cycleIndex) {
  vec2 rnd = hash2(vec2(cycleIndex * 17.31, cycleIndex * 43.71));
  vec2 impactPoint = vec2(rnd.x * 0.6 - 0.3, rnd.y * 0.4 - 0.2);
  float tearAngle = (rnd.x - 0.5) * 0.5;
  vec2 tearDir = normalize(vec2(cos(tearAngle), sin(tearAngle * 0.3)));

  vec2 relUV = uv - impactPoint;
  float along = dot(relUV, tearDir);
  float distFromImpact = length(relUV);

  // Tear propagates outward from impact
  float propagation = tearProgress * 2.5;
  float reachFactor = smoothstep(propagation, propagation - 0.4, distFromImpact);

  // Gap gets wider near the center, narrower at the propagation front
  float gapWidth = reachFactor * tearProgress * 0.18;
  gapWidth *= smoothstep(0.0, 0.3, tearProgress);

  // Slightly wider at center of tear
  float centerBoost = 1.0 - smoothstep(0.0, 0.8, distFromImpact);
  gapWidth *= 1.0 + centerBoost * 0.5;

  return gapWidth;
}

// ── Paper surface texture ──
vec3 paperSurface(vec2 uv, float t) {
  // Base cream/off-white
  vec3 paperBase = vec3(0.88, 0.85, 0.80);

  // Subtle grain texture
  float grain1 = vnoise(uv * 40.0) * 0.04;
  float grain2 = vnoise(uv * 80.0 + vec2(5.5, 3.3)) * 0.02;
  float grain3 = vnoise(uv * 160.0 + vec2(11.1, 7.7)) * 0.01;
  float grain = grain1 + grain2 + grain3;

  // Fiber direction — subtle streaks
  float fiber = vnoise(vec2(uv.x * 3.0, uv.y * 60.0)) * 0.015;
  fiber += vnoise(vec2(uv.x * 5.0, uv.y * 100.0 + 33.0)) * 0.008;

  // Warm/cool variation across surface
  float warmPatch = fbm(uv * 2.5, 3);
  vec3 warmTint = mix(vec3(0.88, 0.85, 0.80), vec3(0.90, 0.86, 0.78), warmPatch);

  vec3 col = warmTint - grain - fiber;

  // Very subtle shadow variation — like slightly crumpled paper
  float crumple = fbm(uv * 5.0 + t * 0.003, 4);
  col *= 0.95 + crumple * 0.1;

  // Slight darkening at edges — old paper feel
  float edgeDark = smoothstep(0.4, 1.1, length(uv * 0.8));
  col -= edgeDark * 0.06;

  return col;
}

// ── Glow underneath — living plasma nebula ──
vec3 underGlow(vec2 uv, float t, float intensity) {
  // Deep background — rich dark purple-black
  vec3 deep = vec3(0.04, 0.01, 0.06);

  // ── Domain-warped FBM for flowing plasma ──
  // First warp layer — slow, large-scale flow
  vec2 warp1 = vec2(
    fbm(uv * 2.0 + vec2(t * 0.06, t * 0.04), 4),
    fbm(uv * 2.0 + vec2(t * 0.05 + 5.2, t * 0.03 + 1.3), 4)
  );
  // Second warp layer — feeds back into itself for organic swirl
  vec2 warp2 = vec2(
    fbm(uv * 3.0 + warp1 * 1.8 + vec2(t * 0.04 + 1.7, 0.0), 4),
    fbm(uv * 3.0 + warp1 * 1.8 + vec2(0.0, t * 0.035 + 9.2), 4)
  );
  // Final warped coordinate
  float plasma = fbm(uv * 2.5 + warp2 * 1.5, 5);

  // ── Color palette — deep purples, hot pinks, amber golds ──
  // Map plasma value to a rich multi-stop gradient
  vec3 c1 = vec3(0.12, 0.02, 0.18);
  vec3 c2 = vec3(0.55, 0.05, 0.45);
  vec3 c3 = vec3(0.95, 0.25, 0.35);
  vec3 c4 = vec3(1.0, 0.60, 0.12);
  vec3 c5 = vec3(1.0, 0.90, 0.50);
  float p = clamp(plasma, 0.0, 1.0);
  vec3 nebula = p < 0.25 ? mix(c1, c2, p / 0.25)
    : p < 0.5 ? mix(c2, c3, (p - 0.25) / 0.25)
    : p < 0.75 ? mix(c3, c4, (p - 0.5) / 0.25)
    : mix(c4, c5, (p - 0.75) / 0.25);

  // ── Flowing veins / rivers of light ──
  // Use ridged noise: take abs of centered noise for vein-like shapes
  vec2 veinUV = uv * 5.0 + warp1 * 2.0 + vec2(t * 0.07, -t * 0.05);
  float vein = fbm(veinUV, 5);
  vein = 1.0 - abs(vein * 2.0 - 1.0);
  vein = pow(vein, 4.0);
  // Second vein layer at different scale/angle
  vec2 veinUV2 = uv * 8.0 + warp2 * 1.5 + vec2(-t * 0.05, t * 0.06);
  float vein2 = fbm(veinUV2, 4);
  vein2 = 1.0 - abs(vein2 * 2.0 - 1.0);
  vein2 = pow(vein2, 5.0);
  // Color veins — hot pinks and amber
  vec3 veinCol = vec3(1.0, 0.45, 0.6) * vein * 0.7
               + vec3(1.0, 0.7, 0.2) * vein2 * 0.5;

  // ── Sparkle / star points ──
  // High-frequency noise field, thresholded for bright dots
  vec2 sparkleUV = uv * 25.0 + vec2(t * 0.1, -t * 0.08);
  float sparkleNoise = vnoise(sparkleUV);
  // Animate twinkle per-cell using the cell position
  vec2 sparkleCell = floor(sparkleUV);
  float twinklePhase = hash(sparkleCell) * 6.28;
  float twinkle = sin(t * (1.5 + hash(sparkleCell + 0.5) * 3.0) + twinklePhase);
  twinkle = twinkle * 0.5 + 0.5;
  // Only the brightest noise peaks become sparkles
  float sparkle = smoothstep(0.78, 0.92, sparkleNoise) * twinkle;
  sparkle = pow(sparkle, 2.0) * 1.5;
  vec3 sparkleCol = mix(vec3(1.0, 0.85, 0.95), vec3(1.0, 0.95, 0.7), hash(sparkleCell + 1.0));

  // ── Animated glow centers for depth ──
  vec2 glowUV = uv + vec2(sin(t * 0.15) * 0.12, cos(t * 0.12) * 0.1);
  float g1 = exp(-dot(glowUV, glowUV) * 1.5);
  vec2 g2uv = glowUV - vec2(0.25 + sin(t * 0.1) * 0.05, -0.2);
  float g2 = exp(-dot(g2uv, g2uv) * 2.2);
  vec2 g3uv = glowUV + vec2(0.3, 0.25 + cos(t * 0.08) * 0.05);
  float g3 = exp(-dot(g3uv, g3uv) * 2.8);
  // Glow colors: amber core, magenta side, purple fill
  vec3 glowCenters = vec3(1.0, 0.6, 0.15) * g1 * 0.5
                   + vec3(0.75, 0.15, 0.55) * g2 * 0.4
                   + vec3(0.4, 0.1, 0.5) * g3 * 0.3;

  // ── Pulsating energy ──
  float pulse = sin(t * 0.8) * 0.1 + sin(t * 1.3 + 1.5) * 0.06;
  pulse += sin(t * 0.3) * 0.04;

  // ── Combine all layers ──
  vec3 glow = deep;
  glow += nebula * 0.7;
  glow += glowCenters;
  glow += veinCol * intensity;
  glow += sparkleCol * sparkle * intensity;
  glow *= (1.0 + pulse) * intensity;

  return glow;
}

// ── Edge glow — light leaking from tear edges ──
vec3 edgeGlow(float tearDist, float gapWidth, float tearProgress, float intensity) {
  float absDist = abs(tearDist);

  // Inner glow — bright white-amber right at the edge
  float innerGlow = smoothstep(gapWidth * 0.8, 0.0, absDist);
  innerGlow = pow(innerGlow, 1.5);
  vec3 inner = vec3(1.0, 0.85, 0.6) * innerGlow * 1.2;

  // Mid glow — warm amber bleed into paper
  float midGlow = smoothstep(gapWidth * 2.5, gapWidth * 0.3, absDist);
  midGlow = pow(midGlow, 2.0);
  vec3 mid = vec3(0.8, 0.4, 0.15) * midGlow * 0.6;

  // Outer glow — subtle purple-warm far bleed
  float outerGlow = smoothstep(gapWidth * 5.0, gapWidth, absDist);
  outerGlow = pow(outerGlow, 3.0);
  vec3 outer = vec3(0.5, 0.15, 0.3) * outerGlow * 0.25;

  return (inner + mid + outer) * tearProgress * intensity;
}

// ── Paper curl effect near tear edges ──
vec3 paperCurl(vec3 paperCol, float tearDist, float gapWidth, float tearProgress) {
  float absDist = abs(tearDist);
  float curlZone = smoothstep(gapWidth * 3.0, gapWidth * 0.5, absDist);

  // Curl creates a shadow on one side, highlight on the other
  float side = sign(tearDist);
  float shadow = curlZone * smoothstep(gapWidth * 2.0, gapWidth * 0.8, absDist) * 0.3;
  float highlight = curlZone * smoothstep(gapWidth * 1.5, gapWidth * 0.6, absDist) * 0.15;

  // Shadow on the underside of curl
  paperCol -= shadow * (0.5 + 0.5 * side) * tearProgress;
  // Highlight on the top of curl
  paperCol += highlight * (0.5 - 0.5 * side) * tearProgress;

  // Warm light illuminating the curled edge from below
  float warmLight = curlZone * tearProgress * 0.2;
  paperCol += vec3(0.15, 0.06, 0.02) * warmLight;

  return paperCol;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - u_res * 0.5) / min(u_res.x, u_res.y);
  // Mouse parallax — inverted, per-layer depth
  vec2 mouseShift = vec2(0.0);
  if (u_mouse.x > 0.0) {
    mouseShift = -((u_mouse / u_res) - 0.5) * 0.15;
  }
  float t = u_time;
  float speed = u_tearSpeed;
  float glowInt = u_glowIntensity;

  // ── Determine animation phase ──
  float cycle = CYCLE_DURATION / speed;
  float cycleIndex = floor(t / cycle);
  vec2 phase = getPhase(t, speed);
  float phaseT = phase.x;
  float phaseId = phase.y;

  // ── Calculate tear progress (0 = no tear, 1 = fully open) ──
  float tearProgress = 0.0;
  if (phaseId < 0.5) {
    // Calm — no tear, but subtle breathing
    tearProgress = 0.0;
  } else if (phaseId < 1.5) {
    // Tear phase — accelerating crack propagation
    tearProgress = easeInQuad(phaseT);
  } else if (phaseId < 2.5) {
    // Open — fully torn, slight settling
    tearProgress = 1.0;
  } else {
    // Reform — paper slides back together
    tearProgress = 1.0 - easeInOutCubic(phaseT);
  }

  // ── Tear geometry ──
  float tearDist = tearLine(uv, tearProgress, cycleIndex);
  float gapWidth = tearGap(uv, tearProgress, cycleIndex);

  // Is this pixel in the gap?
  float inGap = smoothstep(gapWidth * 0.5 + 0.003, gapWidth * 0.5 - 0.003, abs(tearDist));
  inGap *= step(0.01, tearProgress);

  // ── Compute paper separation offset ──
  float separationAmount = tearProgress * 0.03;
  float side = sign(tearDist);
  vec2 paperOffset = vec2(0.0);

  // During open phase, add slight extra separation and settle
  if (phaseId > 1.5 && phaseId < 2.5) {
    float settle = sin(phaseT * PI) * 0.005;
    separationAmount += settle;
  }

  // Get the tear direction for this cycle to offset paper correctly
  vec2 rnd = hash2(vec2(cycleIndex * 17.31, cycleIndex * 43.71));
  float tearAngle = (rnd.x - 0.5) * 0.5;
  vec2 tearPerp = vec2(-sin(tearAngle * 0.3), cos(tearAngle * 0.3));
  paperOffset = tearPerp * side * separationAmount;

  // ── Render paper surface with offset ──
  vec3 paper = paperSurface(uv + paperOffset, t);

  // ── Apply curl effect ──
  paper = paperCurl(paper, tearDist, max(gapWidth, 0.01), tearProgress);

  // ── Render the glow underneath (parallax — deeper layer shifts more) ──
  vec3 glow = underGlow(uv + mouseShift * 2.0, t, glowInt);

  // ── Edge glow bleeding onto paper ──
  vec3 eGlow = edgeGlow(tearDist, max(gapWidth, 0.005), tearProgress, glowInt);

  // ── Composite: paper on top, glow visible through gap ──
  vec3 col = mix(paper + eGlow, glow, inGap);

  // ── During calm phase, add very subtle hint of something beneath ──
  if (phaseId < 0.5) {
    float breathe = sin(phaseT * PI * 2.0) * 0.02 + 0.01;
    float centerGlow = exp(-dot(uv, uv) * 4.0);
    col += vec3(0.15, 0.06, 0.08) * centerGlow * breathe * glowInt;

    // Subtle creak — paper shifts very slightly
    float creak = sin(phaseT * PI) * 0.003;
    col = paperSurface(uv + vec2(creak, 0.0), t);
    col += vec3(0.15, 0.06, 0.08) * centerGlow * breathe * glowInt;
  }

  // ── Crack formation hint just before tear ──
  if (phaseId < 0.5 && phaseT > 0.7) {
    float crackHint = (phaseT - 0.7) / 0.3;
    crackHint = easeInQuad(crackHint);
    float crackLine = tearLine(uv, 0.01, cycleIndex);
    float crackVis = smoothstep(0.008, 0.0, abs(crackLine)) * crackHint * 0.3;
    col -= crackVis * 0.15;
    // Hint of light through crack
    col += vec3(0.4, 0.15, 0.1) * crackVis * glowInt;
  }

  // ── Vignette ──
  float vig = length(uv * vec2(0.8, 0.9));
  float vignette = 1.0 - smoothstep(0.5, 1.3, vig);
  vignette = vignette * 0.8 + 0.2;
  col *= vignette;

  // ── Film grain ──
  float filmGrain = (hash(gl_FragCoord.xy + fract(t * 43.0) * 1000.0) - 0.5) * 0.025;
  col += filmGrain;

  // ── Tone mapping ──
  col = max(col, vec3(0.0));
  // Subtle warm shadows
  float lum = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(col, col * vec3(1.05, 0.95, 0.9), smoothstep(0.1, 0.0, lum) * 0.3);

  gl_FragColor = vec4(col, 1.0);
}`;function f(e,t){var n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),s.getShaderParameter(n,s.COMPILE_STATUS)||console.error(`Shader compile error:`,s.getShaderInfoLog(n)),n}var p=s.createProgram();s.attachShader(p,f(s.VERTEX_SHADER,u)),s.attachShader(p,f(s.FRAGMENT_SHADER,d)),s.linkProgram(p),s.getProgramParameter(p,s.LINK_STATUS)||console.error(`Program link error:`,s.getProgramInfoLog(p)),s.useProgram(p);var m=s.createBuffer();s.bindBuffer(s.ARRAY_BUFFER,m),s.bufferData(s.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),s.STATIC_DRAW);var h=s.getAttribLocation(p,`a_pos`);s.enableVertexAttribArray(h),s.vertexAttribPointer(h,2,s.FLOAT,!1,0,0);var g=s.getUniformLocation(p,`u_time`),_=s.getUniformLocation(p,`u_res`),v=s.getUniformLocation(p,`u_tearSpeed`),y=s.getUniformLocation(p,`u_glowIntensity`),b=s.getUniformLocation(p,`u_mouse`),x=-1,S=-1;e.addEventListener(`mousemove`,function(t){x=t.clientX*C,S=(e.clientHeight-t.clientY)*C}),e.addEventListener(`mouseleave`,function(){x=-1,S=-1}),e.addEventListener(`touchstart`,function(t){t.preventDefault();var n=t.touches[0];x=n.clientX*C,S=(e.clientHeight-n.clientY)*C},{passive:!1}),e.addEventListener(`touchmove`,function(t){t.preventDefault();var n=t.touches[0];x=n.clientX*C,S=(e.clientHeight-n.clientY)*C},{passive:!1}),e.addEventListener(`touchend`,function(){x=-1,S=-1});var C=Math.min(t.devicePixelRatio||1,2),w=!0;function T(){w=!1;var t=1/o,n=Math.round(e.clientWidth*C*t),r=Math.round(e.clientHeight*C*t);(e.width!==n||e.height!==r)&&(e.width=n,e.height=r,s.viewport(0,0,n,r),s.uniform2f(_,e.width,e.height))}var E=!0;function D(e){E&&(w&&T(),s.uniform1f(g,i?0:e*.001),s.uniform1f(v,c),s.uniform1f(y,l),s.uniform2f(b,x,S),s.drawArrays(s.TRIANGLES,0,3)),r(D)}t.addEventListener(`resize`,function(){w=!0}),T(),r(D),n.addEventListener(`visibilitychange`,function(){E=!n.hidden}),typeof IntersectionObserver<`u`&&new IntersectionObserver(function(e){e.forEach(function(e){E=e.isIntersecting&&!n.hidden})},{threshold:.1}).observe(e),t.addEventListener(`message`,function(e){if(e.data&&e.data.type===`param`)switch(e.data.name){case`TEAR_SPEED`:c=e.data.value;break;case`GLOW_INTENSITY`:l=e.data.value}})})()}var l=e();function u({className:e,children:t}){let n=(0,i.useRef)(null),a=(0,i.useRef)(null),[o,u]=(0,i.useState)(!1);return(0,i.useEffect)(()=>{let e=n.current;if(!e)return;if(typeof IntersectionObserver>`u`)return u(!0);let t=new IntersectionObserver(([e])=>u(e.isIntersecting));return t.observe(e),()=>t.disconnect()},[]),(0,i.useEffect)(()=>{if(o&&a.current&&n.current)return s(c,a.current,n.current)},[o]),(0,l.jsxs)(`div`,{ref:n,className:r(`relative overflow-hidden`,e),style:{background:`#0a0a0a`},children:[o?(0,l.jsx)(`canvas`,{ref:a,className:`absolute inset-0 block h-full w-full`}):null,t?(0,l.jsx)(`div`,{className:`relative h-full`,children:t}):null]})}function d(){return(0,l.jsx)(u,{className:`h-[200px] w-[360px] rounded-xl`})}export{d as default};