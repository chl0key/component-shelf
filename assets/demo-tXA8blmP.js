import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";var i=t(n(),1),a=/^(mouse|pointer|touch|click|dblclick|wheel|contextmenu)/;function o(e,t){let n=t.getBoundingClientRect(),r=e=>({identifier:e.identifier,force:e.force,clientX:e.clientX-n.left,clientY:e.clientY-n.top,pageX:e.clientX-n.left,pageY:e.clientY-n.top,screenX:e.clientX-n.left,screenY:e.clientY-n.top}),i=e=>e?Array.from(e).map(r):[];return new Proxy(e,{get(e,t){let r=e;switch(t){case`clientX`:case`pageX`:case`x`:case`screenX`:case`offsetX`:return r.clientX-n.left;case`clientY`:case`pageY`:case`y`:case`screenY`:case`offsetY`:return r.clientY-n.top;case`touches`:return i(r.touches);case`changedTouches`:return i(r.changedTouches);case`targetTouches`:return i(r.targetTouches)}let a=Reflect.get(e,t,e);return typeof a==`function`?a.bind(e):a}})}function s(e,t,n){let r=!1,i=[],s=new Set,c=new Set,l=new Set,u=[],d=[],f=t.addEventListener.bind(t),p=(e,n,r,s)=>{if(n===`message`)return;if(e===window&&n===`resize`){u.push(r);return}let c=a.test(n)?e=>r(o(e,t)):e=>r(e);e===t?f(n,c,s):e.addEventListener(n,c,s),i.push({target:e,type:n,fn:c,opts:s})};t.addEventListener=((e,n,r)=>{if(typeof n!=`function`)return f(e,n,r);p(t,e,n,r)});let m=t.getContext.bind(t);t.getContext=((e,t)=>{let n=m(e,t);return n&&(e===`webgl`||e===`webgl2`||e===`experimental-webgl`)&&d.push(n),n});let h={window:{get innerWidth(){return n.clientWidth},get innerHeight(){return n.clientHeight},get devicePixelRatio(){return Math.min(window.devicePixelRatio||1,2)},matchMedia:e=>window.matchMedia(e),location:{search:``,hash:``,href:``},performance:window.performance,addEventListener:(e,t,n)=>p(window,e,t,n),removeEventListener:()=>{},getComputedStyle:e=>window.getComputedStyle(e)},document:{getElementById:e=>e===`canvas`?t:n.querySelector(`#${e}`),querySelector:e=>/canvas/.test(e)?t:n.querySelector(e),createElement:e=>document.createElement(e),get hidden(){return document.hidden},get body(){return n},get documentElement(){return n},addEventListener:(e,t,n)=>p(document,e,t,n),removeEventListener:()=>{}},requestAnimationFrame:e=>{if(r)return 0;let t=window.requestAnimationFrame(n=>{s.delete(t),r||e(n)});return s.add(t),t},cancelAnimationFrame:e=>{s.delete(e),window.cancelAnimationFrame(e)},setTimeout:(e,t)=>{if(r)return 0;let n=window.setTimeout(()=>{c.delete(n),r||e()},t);return c.add(n),n},clearTimeout:e=>{e!==void 0&&(c.delete(e),window.clearTimeout(e))},setInterval:(e,t)=>{if(r)return 0;let n=window.setInterval(()=>!r&&e(),t);return l.add(n),n},clearInterval:e=>{e!==void 0&&(l.delete(e),window.clearInterval(e))}},g=new ResizeObserver(()=>{let e=new Event(`resize`);u.forEach(t=>t(e))});g.observe(n);try{e(h)}catch(e){console.error(`Radiant shader failed to start`,e)}return()=>{r=!0,g.disconnect(),s.forEach(e=>window.cancelAnimationFrame(e)),c.forEach(e=>window.clearTimeout(e)),l.forEach(e=>window.clearInterval(e)),i.forEach(({target:e,type:t,fn:n,opts:r})=>e.removeEventListener(t,n,r)),d.forEach(e=>e.getExtension(`WEBGL_lose_context`)?.loseContext())}}function c(e){let{window:t,document:n,requestAnimationFrame:r,cancelAnimationFrame:i,setTimeout:a,clearTimeout:o,setInterval:s,clearInterval:c}=e;(function(){var e=n.getElementById(`canvas`),i=t.matchMedia(`(prefers-reduced-motion: reduce)`).matches,a=new URLSearchParams(t.location.search),o=parseFloat(a.get(`p`))||1,s=e.getContext(`webgl`,{alpha:!1,antialias:!1,preserveDrawingBuffer:!1});if(!s)return;var c=1,l=1,u=`attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }`,d=`precision highp float;
uniform float u_time;
uniform vec2 u_res;
uniform float u_ditherScale;
uniform float u_bitDepth;
uniform vec2 u_mouse;

#define PI 3.14159265359
#define TAU 6.28318530718

// ══════════════════════════════════════════
// Hash / noise helpers
// ══════════════════════════════════════════
float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 4; i++) {
    v += a * vnoise(p);
    p = rot * p * 2.0 + vec2(100.0);
    a *= 0.5;
  }
  return v;
}

// ══════════════════════════════════════════
// Bayer 8x8 dithering matrix (float-based, WebGL 1.0 safe)
// ══════════════════════════════════════════
// Standard Bayer 2x2: [[0,2],[3,1]]
// Recursive: M_2N(x,y) = 4*M_N(x%N,y%N) + M_2(x/N,y/N)
float bayer8(vec2 p) {
  vec2 fp = floor(mod(p, 8.0));
  // Encode 8x8 Bayer via 3 recursive levels of 2x2
  // Each level: map (bx, by) -> Bayer2x2 value
  // Bayer2x2(0,0)=0, (1,0)=2, (0,1)=3, (1,1)=1
  float val = 0.0;

  // Level 1: coarsest (4x4 blocks)
  float bx = step(4.0, fp.x);
  float by = step(4.0, fp.y);
  // Bayer2x2 via formula: 2*bx + by - 2*bx*by + 2*by*(1-bx)
  // Simpler: just encode directly
  // (0,0)->0, (1,0)->2, (0,1)->3, (1,1)->1
  float b = bx * 2.0 * (1.0 - by) + (1.0 - bx) * 3.0 * by + bx * by * 1.0;
  val += b * 16.0;

  // Level 2: mid (2x2 blocks within each 4x4)
  float mx = mod(fp.x, 4.0);
  float my = mod(fp.y, 4.0);
  bx = step(2.0, mx);
  by = step(2.0, my);
  b = bx * 2.0 * (1.0 - by) + (1.0 - bx) * 3.0 * by + bx * by * 1.0;
  val += b * 4.0;

  // Level 3: finest (pixel pairs)
  float lx = mod(fp.x, 2.0);
  float ly = mod(fp.y, 2.0);
  bx = step(1.0, lx);
  by = step(1.0, ly);
  b = bx * 2.0 * (1.0 - by) + (1.0 - bx) * 3.0 * by + bx * by * 1.0;
  val += b;

  return val / 64.0;
}

// ══════════════════════════════════════════
// Halftone dot pattern
// ══════════════════════════════════════════
float halftone(vec2 p, float size) {
  vec2 cell = floor(p / size) * size + size * 0.5;
  float d = length(p - cell) / (size * 0.5);
  return clamp(d, 0.0, 1.0);
}

// ══════════════════════════════════════════
// Diagonal line dither pattern
// ══════════════════════════════════════════
float lineDither(vec2 p, float size) {
  float d = mod(p.x + p.y, size) / size;
  return d;
}

// ══════════════════════════════════════════
// Cross-hatch dither pattern
// ══════════════════════════════════════════
float crossHatch(vec2 p, float size) {
  float d1 = mod(p.x + p.y, size) / size;
  float d2 = mod(p.x - p.y, size) / size;
  return min(d1, d2);
}

// ══════════════════════════════════════════
// Dithered quantization
// ══════════════════════════════════════════
float ditherQuantize(float val, float levels, float threshold) {
  float stepped = floor(val * levels) / levels;
  float next = stepped + 1.0 / levels;
  float frac = fract(val * levels);
  return frac > threshold ? next : stepped;
}

// ══════════════════════════════════════════
// Base gradient field — slowly morphing multi-center gradients
// ══════════════════════════════════════════
vec3 baseGradient(vec2 uv, float t) {
  // Slowly rotating coordinate system
  float angle = t * 0.05;
  mat2 rot = mat2(cos(angle), sin(angle), -sin(angle), cos(angle));
  vec2 ruv = rot * uv;

  // Multiple gradient centers drifting slowly
  vec2 c1 = vec2(0.35 * sin(t * 0.07), 0.25 * cos(t * 0.09));
  vec2 c2 = vec2(-0.3 * cos(t * 0.06 + 1.0), 0.3 * sin(t * 0.08 + 2.0));
  vec2 c3 = vec2(0.2 * sin(t * 0.11 + 3.0), -0.35 * cos(t * 0.05 + 1.5));

  // Radial distances from each center
  float d1 = length(ruv - c1);
  float d2 = length(ruv - c2);
  float d3 = length(ruv - c3);

  // Angular component for swirling
  float a1 = atan(ruv.y - c1.y, ruv.x - c1.x);
  float a2 = atan(ruv.y - c2.y, ruv.x - c2.x);

  // Combine into flowing gradient field
  float g1 = sin(d1 * 3.0 - t * 0.15 + a1 * 0.5) * 0.5 + 0.5;
  float g2 = cos(d2 * 2.5 + t * 0.12 - a2 * 0.3) * 0.5 + 0.5;
  float g3 = sin(d3 * 4.0 + t * 0.1 + d1 * 2.0) * 0.5 + 0.5;

  // FBM warp for organic feel
  float warp = fbm(ruv * 2.0 + t * 0.05) * 0.3;

  float f = g1 * 0.4 + g2 * 0.35 + g3 * 0.25 + warp;
  f = clamp(f, 0.0, 1.0);

  // Warm amber palette
  // Dark background -> deep amber -> warm gold -> bright cream
  vec3 col0 = vec3(0.04, 0.03, 0.02);  // near-black warm
  vec3 col1 = vec3(0.30, 0.15, 0.06);  // deep amber
  vec3 col2 = vec3(0.70, 0.40, 0.15);  // warm gold
  vec3 col3 = vec3(0.92, 0.75, 0.45);  // bright cream-gold

  vec3 col;
  if (f < 0.33) {
    col = mix(col0, col1, f / 0.33);
  } else if (f < 0.66) {
    col = mix(col1, col2, (f - 0.33) / 0.33);
  } else {
    col = mix(col2, col3, (f - 0.66) / 0.34);
  }

  return col;
}

// ══════════════════════════════════════════
// Main
// ══════════════════════════════════════════
void main() {
  vec2 fragCoord = gl_FragCoord.xy;
  vec2 uv = (fragCoord - u_res * 0.5) / min(u_res.x, u_res.y);
  float t = u_time;
  float ditherSc = u_ditherScale;
  float bitD = u_bitDepth;

  // ── Mouse interaction ──
  // Mouse reveals "analog truth" — smooth gradients in a radius
  float mouseReveal = 0.0;
  vec2 mouseUV = vec2(-10.0);
  if (u_mouse.x >= 0.0) {
    mouseUV = (u_mouse - u_res * 0.5) / min(u_res.x, u_res.y);
    float mouseDist = length(uv - mouseUV);
    // Smooth reveal radius
    mouseReveal = 1.0 - smoothstep(0.06, 0.18, mouseDist);
  }

  // ── Layer 1: Base gradient field ──
  vec3 smoothColor = baseGradient(uv, t);

  // ── Pixel coordinates for dither patterns ──
  // Scale by ditherScale — larger = bigger dither cells
  vec2 ditherCoord = fragCoord / ditherSc;

  // ── Layer 2 & 3: Pattern transition regions ──
  // Different areas of canvas use different dither algorithms
  // Morphing between them based on FBM noise + time
  float regionNoise = fbm(uv * 1.5 + t * 0.04);
  float regionNoise2 = fbm(uv * 2.0 - t * 0.03 + vec2(50.0));

  // Four zones that drift and blend
  float zoneBayer = smoothstep(0.3, 0.6, regionNoise);
  float zoneHalftone = smoothstep(0.4, 0.7, regionNoise2);
  float zoneLine = smoothstep(0.35, 0.65, sin(regionNoise * TAU + t * 0.2) * 0.5 + 0.5);
  float zoneCross = 1.0 - zoneBayer;

  // Normalize zone weights
  float totalWeight = zoneBayer + zoneHalftone + zoneLine + zoneCross + 0.001;
  zoneBayer /= totalWeight;
  zoneHalftone /= totalWeight;
  zoneLine /= totalWeight;
  zoneCross /= totalWeight;

  // ── Layer 4: Bit-depth wave ──
  // A traveling wavefront that changes quantization levels
  // Creates visible "resolution bands" sweeping across canvas
  float waveAngle = t * 0.08;
  vec2 waveDir = vec2(cos(waveAngle), sin(waveAngle));
  float wavePos = dot(uv, waveDir);

  // Multiple overlapping waves at different speeds/angles
  float wave1 = sin(wavePos * 4.0 - t * 0.3) * 0.5 + 0.5;
  float wave2 = sin(dot(uv, vec2(sin(t * 0.05), cos(t * 0.07))) * 6.0 + t * 0.2) * 0.5 + 0.5;
  float waveMix = wave1 * 0.6 + wave2 * 0.4;

  // Map wave to quantization levels: low bits (2-4) to high bits (16-32)
  // bitD parameter scales the whole range
  float baseLevels = mix(2.0, 32.0, waveMix) * bitD;
  baseLevels = max(baseLevels, 2.0);

  // ── Layer 5: Chromatic dither separation ──
  // R, G, B channels use slightly offset dither matrices
  vec2 offsetR = vec2(0.0, 0.0);
  vec2 offsetG = vec2(2.7, 1.3);
  vec2 offsetB = vec2(-1.5, 3.1);

  float threshR = bayer8(ditherCoord + offsetR) * zoneBayer
                + halftone(ditherCoord + offsetR, 8.0) * zoneHalftone
                + lineDither(ditherCoord + offsetR, 6.0) * zoneLine
                + crossHatch(ditherCoord + offsetR, 6.0) * zoneCross;

  float threshG = bayer8(ditherCoord + offsetG) * zoneBayer
                + halftone(ditherCoord + offsetG, 8.0) * zoneHalftone
                + lineDither(ditherCoord + offsetG, 6.0) * zoneLine
                + crossHatch(ditherCoord + offsetG, 6.0) * zoneCross;

  float threshB = bayer8(ditherCoord + offsetB) * zoneBayer
                + halftone(ditherCoord + offsetB, 8.0) * zoneHalftone
                + lineDither(ditherCoord + offsetB, 6.0) * zoneLine
                + crossHatch(ditherCoord + offsetB, 6.0) * zoneCross;

  // ── Apply dithered quantization per channel ──
  // Slightly different quantization levels per channel for color fringing
  float levelsR = baseLevels;
  float levelsG = baseLevels * 1.15;
  float levelsB = baseLevels * 0.85;

  vec3 ditheredColor;
  ditheredColor.r = ditherQuantize(smoothColor.r, levelsR, threshR);
  ditheredColor.g = ditherQuantize(smoothColor.g, levelsG, threshG);
  ditheredColor.b = ditherQuantize(smoothColor.b, levelsB, threshB);

  // ── Near the mouse: halftone circles override other patterns ──
  // Creates a distinct visual zone around cursor
  if (u_mouse.x >= 0.0) {
    float mouseD = length(uv - mouseUV);
    float ringZone = smoothstep(0.18, 0.25, mouseD) * (1.0 - smoothstep(0.25, 0.38, mouseD));
    // In the ring zone, use pure halftone with higher bit depth
    float ringHalftone = halftone(ditherCoord, 6.0);
    vec3 ringDithered;
    float ringLevels = baseLevels * 2.0;
    ringDithered.r = ditherQuantize(smoothColor.r, ringLevels, ringHalftone);
    ringDithered.g = ditherQuantize(smoothColor.g, ringLevels, ringHalftone);
    ringDithered.b = ditherQuantize(smoothColor.b, ringLevels, ringHalftone);
    ditheredColor = mix(ditheredColor, ringDithered, ringZone);
  }

  // ── Blend between dithered and smooth based on mouse reveal ──
  vec3 finalColor = mix(ditheredColor, smoothColor, mouseReveal);

  // ── Subtle edge emphasis ──
  // Emphasize transitions between bit-depth bands
  float bandEdge = abs(fract(waveMix * 4.0) - 0.5) * 2.0;
  bandEdge = smoothstep(0.85, 1.0, bandEdge);
  finalColor += vec3(0.08, 0.05, 0.02) * bandEdge * (1.0 - mouseReveal);

  // ── Vignette ──
  float vig = 1.0 - dot(uv * 0.85, uv * 0.85);
  vig = clamp(vig, 0.0, 1.0);
  vig = pow(vig, 0.4);
  finalColor *= vig;

  // ── Film grain — very subtle ──
  float grain = (hash(fragCoord + fract(t * 41.0) * 1000.0) - 0.5) * 0.02;
  finalColor += grain;

  // ── Keep blacks deep ──
  finalColor = max(finalColor, vec3(0.0));

  gl_FragColor = vec4(finalColor, 1.0);
}`;function f(e,t){var n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),s.getShaderParameter(n,s.COMPILE_STATUS)||console.error(`Shader compile error:`,s.getShaderInfoLog(n)),n}var p=s.createProgram();s.attachShader(p,f(s.VERTEX_SHADER,u)),s.attachShader(p,f(s.FRAGMENT_SHADER,d)),s.linkProgram(p),s.getProgramParameter(p,s.LINK_STATUS)||console.error(`Program link error:`,s.getProgramInfoLog(p)),s.useProgram(p);var m=s.createBuffer();s.bindBuffer(s.ARRAY_BUFFER,m),s.bufferData(s.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),s.STATIC_DRAW);var h=s.getAttribLocation(p,`a_pos`);s.enableVertexAttribArray(h),s.vertexAttribPointer(h,2,s.FLOAT,!1,0,0);var g=s.getUniformLocation(p,`u_time`),_=s.getUniformLocation(p,`u_res`),v=s.getUniformLocation(p,`u_ditherScale`),y=s.getUniformLocation(p,`u_bitDepth`),b=s.getUniformLocation(p,`u_mouse`),x=-1,S=-1,C=-1,w=-1,T=!1;function E(n,r){var i=Math.min(t.devicePixelRatio||1,2)/o;return{x:n*i,y:(e.clientHeight-r)*i}}e.addEventListener(`mousemove`,function(e){var t=E(e.clientX,e.clientY);x=t.x,S=t.y,T=!0}),e.addEventListener(`mouseleave`,function(){T=!1}),e.addEventListener(`touchstart`,function(e){var t=e.touches[0],n=E(t.clientX,t.clientY);x=n.x,S=n.y,T=!0},{passive:!0}),e.addEventListener(`touchmove`,function(e){e.preventDefault();var t=e.touches[0],n=E(t.clientX,t.clientY);x=n.x,S=n.y,T=!0},{passive:!1}),e.addEventListener(`touchend`,function(){T=!1});var D=Math.min(t.devicePixelRatio||1,2),O=!0;function k(){O=!1;var t=1/o,n=Math.round(e.clientWidth*D*t),r=Math.round(e.clientHeight*D*t);(e.width!==n||e.height!==r)&&(e.width=n,e.height=r,s.viewport(0,0,n,r),s.uniform2f(_,e.width,e.height))}var A=!0;function j(e){A&&(O&&k(),T?(C<0&&(C=x,w=S),C+=(x-C)*.1,w+=(S-w)*.1):(C=-1,w=-1),s.uniform1f(g,i?0:e*.001),s.uniform1f(v,c),s.uniform1f(y,l),s.uniform2f(b,C,w),s.drawArrays(s.TRIANGLES,0,3)),r(j)}t.addEventListener(`resize`,function(){O=!0}),k(),r(j),n.addEventListener(`visibilitychange`,function(){A=!n.hidden}),t.addEventListener(`message`,function(e){if(e.data&&e.data.type===`param`)switch(e.data.name){case`DITHER_SCALE`:c=e.data.value;break;case`BIT_DEPTH`:l=e.data.value}})})()}var l=e();function u({className:e,children:t}){let n=(0,i.useRef)(null),a=(0,i.useRef)(null),[o,u]=(0,i.useState)(!1);return(0,i.useEffect)(()=>{let e=n.current;if(!e)return;if(typeof IntersectionObserver>`u`)return u(!0);let t=new IntersectionObserver(([e])=>u(e.isIntersecting));return t.observe(e),()=>t.disconnect()},[]),(0,i.useEffect)(()=>{if(o&&a.current&&n.current)return s(c,a.current,n.current)},[o]),(0,l.jsxs)(`div`,{ref:n,className:r(`relative overflow-hidden`,e),style:{background:`#0a0a0a`},children:[o?(0,l.jsx)(`canvas`,{ref:a,className:`absolute inset-0 block h-full w-full`}):null,t?(0,l.jsx)(`div`,{className:`relative h-full`,children:t}):null]})}function d(){return(0,l.jsx)(u,{className:`h-[200px] w-[360px] rounded-xl`})}export{d as default};