import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";var i=t(n(),1),a=/^(mouse|pointer|touch|click|dblclick|wheel|contextmenu)/;function o(e,t){let n=t.getBoundingClientRect(),r=e=>({identifier:e.identifier,force:e.force,clientX:e.clientX-n.left,clientY:e.clientY-n.top,pageX:e.clientX-n.left,pageY:e.clientY-n.top,screenX:e.clientX-n.left,screenY:e.clientY-n.top}),i=e=>e?Array.from(e).map(r):[];return new Proxy(e,{get(e,t){let r=e;switch(t){case`clientX`:case`pageX`:case`x`:case`screenX`:case`offsetX`:return r.clientX-n.left;case`clientY`:case`pageY`:case`y`:case`screenY`:case`offsetY`:return r.clientY-n.top;case`touches`:return i(r.touches);case`changedTouches`:return i(r.changedTouches);case`targetTouches`:return i(r.targetTouches)}let a=Reflect.get(e,t,e);return typeof a==`function`?a.bind(e):a}})}function s(e,t,n){let r=!1,i=[],s=new Set,c=new Set,l=new Set,u=[],d=[],f=t.addEventListener.bind(t),p=(e,n,r,s)=>{if(n===`message`)return;if(e===window&&n===`resize`){u.push(r);return}let c=a.test(n)?e=>r(o(e,t)):e=>r(e);e===t?f(n,c,s):e.addEventListener(n,c,s),i.push({target:e,type:n,fn:c,opts:s})};t.addEventListener=((e,n,r)=>{if(typeof n!=`function`)return f(e,n,r);p(t,e,n,r)});let m=t.getContext.bind(t);t.getContext=((e,t)=>{let n=m(e,t);return n&&(e===`webgl`||e===`webgl2`||e===`experimental-webgl`)&&d.push(n),n});let h={window:{get innerWidth(){return n.clientWidth},get innerHeight(){return n.clientHeight},get devicePixelRatio(){return Math.min(window.devicePixelRatio||1,2)},matchMedia:e=>window.matchMedia(e),location:{search:``,hash:``,href:``},performance:window.performance,addEventListener:(e,t,n)=>p(window,e,t,n),removeEventListener:()=>{},getComputedStyle:e=>window.getComputedStyle(e)},document:{getElementById:e=>e===`canvas`?t:n.querySelector(`#${e}`),querySelector:e=>/canvas/.test(e)?t:n.querySelector(e),createElement:e=>document.createElement(e),get hidden(){return document.hidden},get body(){return n},get documentElement(){return n},addEventListener:(e,t,n)=>p(document,e,t,n),removeEventListener:()=>{}},requestAnimationFrame:e=>{if(r)return 0;let t=window.requestAnimationFrame(n=>{s.delete(t),r||e(n)});return s.add(t),t},cancelAnimationFrame:e=>{s.delete(e),window.cancelAnimationFrame(e)},setTimeout:(e,t)=>{if(r)return 0;let n=window.setTimeout(()=>{c.delete(n),r||e()},t);return c.add(n),n},clearTimeout:e=>{e!==void 0&&(c.delete(e),window.clearTimeout(e))},setInterval:(e,t)=>{if(r)return 0;let n=window.setInterval(()=>!r&&e(),t);return l.add(n),n},clearInterval:e=>{e!==void 0&&(l.delete(e),window.clearInterval(e))}},g=new ResizeObserver(()=>{let e=new Event(`resize`);u.forEach(t=>t(e))});g.observe(n);try{e(h)}catch(e){console.error(`Radiant shader failed to start`,e)}return()=>{r=!0,g.disconnect(),s.forEach(e=>window.cancelAnimationFrame(e)),c.forEach(e=>window.clearTimeout(e)),l.forEach(e=>window.clearInterval(e)),i.forEach(({target:e,type:t,fn:n,opts:r})=>e.removeEventListener(t,n,r)),d.forEach(e=>e.getExtension(`WEBGL_lose_context`)?.loseContext())}}function c(e){let{window:t,document:n,requestAnimationFrame:r,cancelAnimationFrame:i,setTimeout:a,clearTimeout:o,setInterval:s,clearInterval:c}=e;(function(){var e=n.getElementById(`canvas`),i=t.matchMedia(`(prefers-reduced-motion: reduce)`).matches,a=new URLSearchParams(t.location.search),o=parseFloat(a.get(`p`))||1,s=e.getContext(`webgl`,{alpha:!1,antialias:!1,preserveDrawingBuffer:!1});if(!s)return;var c=1,l=1,u=`attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }`,d=`precision highp float;
uniform float u_time;
uniform vec2 u_res;
uniform float u_glitchIntensity;
uniform float u_scanSpeed;
uniform vec2 u_mouse;

#define PI 3.14159265359

// ── Hash helpers ──
float hash(float n) {
  return fract(sin(n) * 43758.5453123);
}

float hash2(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

// ── Value noise ──
float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash2(i), hash2(i + vec2(1.0, 0.0)), f.x),
    mix(hash2(i + vec2(0.0, 1.0)), hash2(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

// ── FBM noise (4 octaves — balanced detail vs perf) ──
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  vec2 shift = vec2(100.0);
  mat2 rot = mat2(cos(0.5), sin(0.5), -sin(0.5), cos(0.5));
  for (int i = 0; i < 4; i++) {
    v += a * vnoise(p);
    p = rot * p * 2.0 + shift;
    a *= 0.5;
  }
  return v;
}

// ── Glitch timing — rhythmic bursts ──
// Returns a glitch envelope that pulses in controlled bursts
float glitchEnvelope(float t) {
  // Slow rhythm: bursts every ~3-4 seconds
  float slow = sin(t * 0.7) * sin(t * 1.1);
  // Medium rhythm: sub-pulses within bursts
  float med = sin(t * 3.3) * 0.5 + 0.5;
  // Fast crackle during bursts
  float fast = step(0.88, hash(floor(t * 12.0)));
  // Combine: active with frequent bursts
  float envelope = smoothstep(0.15, 0.5, slow) * (0.5 + 0.5 * med);
  // Add sharp spikes
  envelope += fast * 0.7;
  return clamp(envelope, 0.0, 1.0);
}

// ── Horizontal glitch band offset ──
float glitchBand(float y, float t, float intensity) {
  float env = glitchEnvelope(t);
  if (env < 0.1) return 0.0;

  // Multiple glitch band layers at different scales
  float band1 = step(0.8, vnoise(vec2(y * 15.0, floor(t * 8.0)))) * 0.14;
  float band2 = step(0.85, vnoise(vec2(y * 40.0, floor(t * 15.0)))) * 0.07;
  float band3 = step(0.82, vnoise(vec2(y * 5.0, floor(t * 4.0)))) * 0.25;

  // Direction: some bands go left, some right
  float dir = sign(vnoise(vec2(y * 20.0, floor(t * 6.0))) - 0.5);

  return (band1 + band2 + band3) * dir * env * intensity;
}

// ── Noise burst rectangles ──
float noiseBurst(vec2 uv, float t) {
  float env = glitchEnvelope(t + 1.5);
  if (env < 0.3) return 0.0;

  // Random rectangular region
  float blockT = floor(t * 6.0);
  float bx = hash(blockT * 7.3) * 0.8 - 0.4;
  float by = hash(blockT * 11.7) * 0.8 - 0.4;
  float bw = hash(blockT * 3.1) * 0.3 + 0.05;
  float bh = hash(blockT * 5.9) * 0.1 + 0.02;

  float inBlock = step(bx, uv.x) * step(uv.x, bx + bw) *
                  step(by, uv.y) * step(uv.y, by + bh);

  // High-frequency noise inside the block
  float n = hash2(floor(uv * 300.0) + blockT * 100.0);
  return inBlock * n * env * 1.0;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  vec2 centeredUV = (gl_FragCoord.xy - u_res * 0.5) / u_res.y;
  float t = u_time;
  float glitchI = u_glitchIntensity;
  float scanS = u_scanSpeed;

  // ── Mouse influence: glitch epicenter ──
  vec2 mouseNorm = vec2(0.5, 0.5);
  float mouseInfluence = 0.0;
  if (u_mouse.x >= 0.0) {
    mouseNorm = u_mouse / u_res;
    mouseNorm.y = 1.0 - mouseNorm.y;
    float mouseDist = length(uv - mouseNorm);
    mouseInfluence = exp(-mouseDist * 3.0);
  }

  // ── Layer 4: Horizontal glitch band displacement ──
  float bandOffset = glitchBand(uv.y, t, glitchI);
  // Mouse proximity amplifies glitch bands
  bandOffset *= (1.0 + mouseInfluence * 2.0);

  // Apply band displacement to UV
  vec2 glitchedUV = uv;
  glitchedUV.x += bandOffset;

  // ── Layer 3: Chromatic aberration ──
  // Base offset pulses and occasionally jumps
  float chromBase = 0.008 + 0.006 * sin(t * 1.2);
  // Glitch spikes in chromatic aberration
  float chromSpike = glitchEnvelope(t) * 0.035 * glitchI;
  // Sharp jumps
  float chromJump = step(0.92, hash(floor(t * 5.0))) * 0.05 * glitchI;
  float chromAmount = chromBase + chromSpike + chromJump;
  // Mouse increases chromatic aberration near cursor
  chromAmount *= (1.0 + mouseInfluence * 1.5);

  // R shifts left, B shifts right
  vec2 uvR = glitchedUV + vec2(-chromAmount, 0.0);
  vec2 uvG = glitchedUV;
  vec2 uvB = glitchedUV + vec2(chromAmount, 0.0);

  // Also add slight vertical separation
  uvR.y += chromAmount * 0.5;
  uvB.y -= chromAmount * 0.5;

  // ── Layer 1: Base flowing abstract shapes ──
  // Organic holographic blobs using layered FBM noise
  float slowT = t * 0.15;

  // Sample base pattern at each channel offset
  // Pattern: morphing organic blobs
  float patR = fbm(uvR * 3.0 + vec2(slowT, slowT * 0.7));
  patR += fbm(uvR * 5.0 - vec2(slowT * 0.5, slowT * 1.2)) * 0.5;
  patR += fbm(uvR * 1.5 + vec2(slowT * 0.3, -slowT * 0.4)) * 0.7;
  patR += fbm(uvR * 10.0 + vec2(slowT * 1.5, -slowT * 0.8)) * 0.15;

  float patG = fbm(uvG * 3.0 + vec2(slowT, slowT * 0.7));
  patG += fbm(uvG * 5.0 - vec2(slowT * 0.5, slowT * 1.2)) * 0.5;
  patG += fbm(uvG * 1.5 + vec2(slowT * 0.3, -slowT * 0.4)) * 0.7;
  patG += fbm(uvG * 10.0 + vec2(slowT * 1.5, -slowT * 0.8)) * 0.15;

  float patB = fbm(uvB * 3.0 + vec2(slowT, slowT * 0.7));
  patB += fbm(uvB * 5.0 - vec2(slowT * 0.5, slowT * 1.2)) * 0.5;
  patB += fbm(uvB * 1.5 + vec2(slowT * 0.3, -slowT * 0.4)) * 0.7;
  patB += fbm(uvB * 10.0 + vec2(slowT * 1.5, -slowT * 0.8)) * 0.15;

  // Normalize patterns
  patR = patR / 2.45;
  patG = patG / 2.45;
  patB = patB / 2.45;

  // Shape the patterns into sharply defined blobs
  patR = smoothstep(0.35, 0.55, patR);
  patG = smoothstep(0.35, 0.55, patG);
  patB = smoothstep(0.35, 0.55, patB);

  // Push contrast further — darks darker, brights brighter
  patR = patR * patR * (3.0 - 2.0 * patR);
  patG = patG * patG * (3.0 - 2.0 * patG);
  patB = patB * patB * (3.0 - 2.0 * patB);

  // ── Layer 6: Holographic color shift ──
  // Cycle through cyan -> magenta -> yellow like a holographic sticker
  float hueShift = t * 0.2;
  float hue1 = sin(hueShift) * 0.5 + 0.5;
  float hue2 = sin(hueShift + 2.094) * 0.5 + 0.5;
  float hue3 = sin(hueShift + 4.189) * 0.5 + 0.5;

  // Spatial variation in hue (like light catching at different angles)
  float spatialHue = sin(centeredUV.x * 4.0 + centeredUV.y * 3.0 + t * 0.3) * 0.5 + 0.5;

  // Base holographic palette: vivid cyan/magenta/white
  vec3 col1 = vec3(0.0, 1.0, 1.2);  // electric cyan (HDR push)
  vec3 col2 = vec3(1.2, 0.1, 0.9);  // hot magenta (HDR push)
  vec3 col3 = vec3(1.2, 1.25, 1.3); // bright white (HDR push)
  vec3 col4 = vec3(1.0, 0.95, 0.2); // yellow

  // Mix palette based on time and position
  vec3 palette = mix(col1, col2, hue1 * spatialHue);
  palette = mix(palette, col3, hue2 * 0.3);
  palette = mix(palette, col4, hue3 * spatialHue * 0.4);

  // Apply palette with per-channel separation
  vec3 baseColor;
  baseColor.r = patR * palette.r;
  baseColor.g = patG * palette.g;
  baseColor.b = patB * palette.b;

  // Add bright spots where all channels align — near white highlights
  float alignment = patR * patG * patB;
  baseColor += vec3(0.9, 0.95, 1.0) * pow(alignment, 1.5) * 1.2;

  // ── Layer 2: Scanline overlay ──
  // Multiple scanline layers at different densities and speeds
  float scanY = gl_FragCoord.y;

  // Fine scanlines — every 2-3 pixels, sharp
  float fineScan = sin(scanY * PI * 0.8) * 0.5 + 0.5;
  fineScan = pow(fineScan, 1.5); // sharpen

  // Medium scanlines — scrolling upward, per-channel at different speeds
  float medScanR = sin((scanY + t * 60.0 * scanS) * 0.15) * 0.5 + 0.5;
  float medScanG = sin((scanY + t * 75.0 * scanS) * 0.15) * 0.5 + 0.5;
  float medScanB = sin((scanY + t * 55.0 * scanS) * 0.15) * 0.5 + 0.5;

  // Broad scan bands — slow sweep
  float broadScan = sin((scanY + t * 30.0 * scanS) * 0.03) * 0.5 + 0.5;
  broadScan = smoothstep(0.3, 0.7, broadScan);

  // Combine scanlines — deeper cuts for visible lines
  float scanR = mix(0.45, 1.0, fineScan) * mix(0.7, 1.0, medScanR) * mix(0.6, 1.0, broadScan);
  float scanG = mix(0.45, 1.0, fineScan) * mix(0.7, 1.0, medScanG) * mix(0.6, 1.0, broadScan);
  float scanB = mix(0.45, 1.0, fineScan) * mix(0.7, 1.0, medScanB) * mix(0.6, 1.0, broadScan);

  // Bright scan line — a single bright line that sweeps up periodically
  float brightScanPos = mod(t * 40.0 * scanS, u_res.y);
  float brightScan = exp(-abs(scanY - brightScanPos) * 0.12) * 0.7;

  baseColor.r *= scanR;
  baseColor.g *= scanG;
  baseColor.b *= scanB;
  baseColor += vec3(0.3, 0.8, 1.0) * brightScan;

  // ── Layer 5: Interlace flicker ──
  float interlace = mod(scanY + floor(t * 30.0), 2.0);
  float interlaceFlicker = mix(0.78, 1.0, interlace);
  // Occasional full-line flicker
  float lineFlicker = 1.0 - step(0.95, hash(floor(scanY * 0.5) + floor(t * 20.0) * 100.0)) * 0.5;
  baseColor *= interlaceFlicker * lineFlicker;

  // ── Layer 7: Noise burst artifacts ──
  float burst = noiseBurst(centeredUV, t);
  vec3 burstColor = vec3(0.5, 0.9, 1.0) * burst;
  baseColor += burstColor * glitchI;

  // ── Layer 8: Edge glow ──
  // Where holographic "volume" meets dark background
  // Use the gradient of the base pattern as edge detection
  float patCenter = fbm(glitchedUV * 3.0 + vec2(slowT, slowT * 0.7));
  float patDx = fbm((glitchedUV + vec2(0.005, 0.0)) * 3.0 + vec2(slowT, slowT * 0.7));
  float patDy = fbm((glitchedUV + vec2(0.0, 0.005)) * 3.0 + vec2(slowT, slowT * 0.7));
  float edgeStrength = length(vec2(patDx - patCenter, patDy - patCenter)) * 20.0;
  edgeStrength = smoothstep(0.2, 0.8, edgeStrength);
  vec3 edgeColor = mix(vec3(0.2, 0.9, 1.2), vec3(1.2, 0.3, 1.0), spatialHue) * edgeStrength * 0.6;
  baseColor += edgeColor;

  // ── Holographic shimmer — position-dependent brightness ──
  float shimmer = sin(centeredUV.x * 20.0 + centeredUV.y * 15.0 + t * 2.0) * 0.15 + 0.85;
  shimmer *= sin(centeredUV.x * 8.0 - centeredUV.y * 12.0 + t * 1.3) * 0.1 + 0.9;
  baseColor *= shimmer;

  // ── Overall intensity modulation — moments of clarity ──
  float clarity = sin(t * 0.4) * 0.15 + 0.85;
  baseColor *= clarity;

  // ── Layer 9: Vignette — pull corners to deep blue-black ──
  float vDist = length(centeredUV * vec2(1.0, 0.85));
  float vignette = 1.0 - smoothstep(0.45, 1.1, vDist);
  vec3 vignetteColor = vec3(0.02, 0.03, 0.06);
  baseColor = mix(vignetteColor, baseColor, vignette);

  // ── Film grain for texture ──
  float grain = (hash2(gl_FragCoord.xy + fract(t * 43.0) * 1000.0) - 0.5) * 0.06;
  baseColor += grain;

  // ── Tone mapping — S-curve with strong contrast ──
  baseColor = baseColor / (baseColor + vec3(0.65));
  baseColor = pow(baseColor, vec3(0.95));

  baseColor = max(baseColor, vec3(0.0));

  gl_FragColor = vec4(baseColor, 1.0);
}`;function f(e,t){var n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),s.getShaderParameter(n,s.COMPILE_STATUS)||console.error(`Shader compile error:`,s.getShaderInfoLog(n)),n}var p=s.createProgram();s.attachShader(p,f(s.VERTEX_SHADER,u)),s.attachShader(p,f(s.FRAGMENT_SHADER,d)),s.linkProgram(p),s.getProgramParameter(p,s.LINK_STATUS)||console.error(`Program link error:`,s.getProgramInfoLog(p)),s.useProgram(p);var m=s.createBuffer();s.bindBuffer(s.ARRAY_BUFFER,m),s.bufferData(s.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),s.STATIC_DRAW);var h=s.getAttribLocation(p,`a_pos`);s.enableVertexAttribArray(h),s.vertexAttribPointer(h,2,s.FLOAT,!1,0,0);var g=s.getUniformLocation(p,`u_time`),_=s.getUniformLocation(p,`u_res`),v=s.getUniformLocation(p,`u_glitchIntensity`),y=s.getUniformLocation(p,`u_scanSpeed`),b=s.getUniformLocation(p,`u_mouse`),x=-1,S=-1,C=-1,w=-1,T=!1;function E(n,r){var i=Math.min(t.devicePixelRatio||1,2)/o;return{x:n*i,y:(e.clientHeight-r)*i}}e.addEventListener(`mousemove`,function(e){var t=E(e.clientX,e.clientY);x=t.x,S=t.y,T=!0}),e.addEventListener(`mouseleave`,function(){T=!1}),e.addEventListener(`touchstart`,function(e){var t=e.touches[0],n=E(t.clientX,t.clientY);x=n.x,S=n.y,T=!0},{passive:!0}),e.addEventListener(`touchmove`,function(e){e.preventDefault();var t=e.touches[0],n=E(t.clientX,t.clientY);x=n.x,S=n.y,T=!0},{passive:!1}),e.addEventListener(`touchend`,function(){T=!1});var D=Math.min(t.devicePixelRatio||1,2),O=!0;function k(){O=!1;var t=1/o,n=Math.round(e.clientWidth*D*t),r=Math.round(e.clientHeight*D*t);(e.width!==n||e.height!==r)&&(e.width=n,e.height=r,s.viewport(0,0,n,r),s.uniform2f(_,e.width,e.height))}var A=!0;function j(e){A&&(O&&k(),T?(C<0&&(C=x,w=S),C+=(x-C)*.08,w+=(S-w)*.08):(C=-1,w=-1),s.uniform1f(g,i?0:e*.001),s.uniform1f(v,c),s.uniform1f(y,l),s.uniform2f(b,C,w),s.drawArrays(s.TRIANGLES,0,3)),r(j)}t.addEventListener(`resize`,function(){O=!0}),k(),r(j),n.addEventListener(`visibilitychange`,function(){A=!n.hidden}),t.addEventListener(`message`,function(e){if(e.data&&e.data.type===`param`)switch(e.data.name){case`GLITCH_INTENSITY`:c=e.data.value;break;case`SCAN_SPEED`:l=e.data.value}})})()}var l=e();function u({className:e,children:t}){let n=(0,i.useRef)(null),a=(0,i.useRef)(null),[o,u]=(0,i.useState)(!1);return(0,i.useEffect)(()=>{let e=n.current;if(!e)return;if(typeof IntersectionObserver>`u`)return u(!0);let t=new IntersectionObserver(([e])=>u(e.isIntersecting));return t.observe(e),()=>t.disconnect()},[]),(0,i.useEffect)(()=>{if(o&&a.current&&n.current)return s(c,a.current,n.current)},[o]),(0,l.jsxs)(`div`,{ref:n,className:r(`relative overflow-hidden`,e),style:{background:`#0a0a0a`},children:[o?(0,l.jsx)(`canvas`,{ref:a,className:`absolute inset-0 block h-full w-full`}):null,t?(0,l.jsx)(`div`,{className:`relative h-full`,children:t}):null]})}function d(){return(0,l.jsx)(u,{className:`h-[200px] w-[360px] rounded-xl`})}export{d as default};