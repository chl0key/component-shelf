import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";var i=t(n(),1),a=/^(mouse|pointer|touch|click|dblclick|wheel|contextmenu)/;function o(e,t){let n=t.getBoundingClientRect(),r=e=>({identifier:e.identifier,force:e.force,clientX:e.clientX-n.left,clientY:e.clientY-n.top,pageX:e.clientX-n.left,pageY:e.clientY-n.top,screenX:e.clientX-n.left,screenY:e.clientY-n.top}),i=e=>e?Array.from(e).map(r):[];return new Proxy(e,{get(e,t){let r=e;switch(t){case`clientX`:case`pageX`:case`x`:case`screenX`:case`offsetX`:return r.clientX-n.left;case`clientY`:case`pageY`:case`y`:case`screenY`:case`offsetY`:return r.clientY-n.top;case`touches`:return i(r.touches);case`changedTouches`:return i(r.changedTouches);case`targetTouches`:return i(r.targetTouches)}let a=Reflect.get(e,t,e);return typeof a==`function`?a.bind(e):a}})}function s(e,t,n){let r=!1,i=[],s=new Set,c=new Set,l=new Set,u=[],d=[],f=t.addEventListener.bind(t),p=(e,n,r,s)=>{if(n===`message`)return;if(e===window&&n===`resize`){u.push(r);return}let c=a.test(n)?e=>r(o(e,t)):e=>r(e);e===t?f(n,c,s):e.addEventListener(n,c,s),i.push({target:e,type:n,fn:c,opts:s})};t.addEventListener=((e,n,r)=>{if(typeof n!=`function`)return f(e,n,r);p(t,e,n,r)});let m=t.getContext.bind(t);t.getContext=((e,t)=>{let n=m(e,t);return n&&(e===`webgl`||e===`webgl2`||e===`experimental-webgl`)&&d.push(n),n});let h={window:{get innerWidth(){return n.clientWidth},get innerHeight(){return n.clientHeight},get devicePixelRatio(){return Math.min(window.devicePixelRatio||1,2)},matchMedia:e=>window.matchMedia(e),location:{search:``,hash:``,href:``},performance:window.performance,addEventListener:(e,t,n)=>p(window,e,t,n),removeEventListener:()=>{},getComputedStyle:e=>window.getComputedStyle(e)},document:{getElementById:e=>e===`canvas`?t:n.querySelector(`#${e}`),querySelector:e=>/canvas/.test(e)?t:n.querySelector(e),createElement:e=>document.createElement(e),get hidden(){return document.hidden},get body(){return n},get documentElement(){return n},addEventListener:(e,t,n)=>p(document,e,t,n),removeEventListener:()=>{}},requestAnimationFrame:e=>{if(r)return 0;let t=window.requestAnimationFrame(n=>{s.delete(t),r||e(n)});return s.add(t),t},cancelAnimationFrame:e=>{s.delete(e),window.cancelAnimationFrame(e)},setTimeout:(e,t)=>{if(r)return 0;let n=window.setTimeout(()=>{c.delete(n),r||e()},t);return c.add(n),n},clearTimeout:e=>{e!==void 0&&(c.delete(e),window.clearTimeout(e))},setInterval:(e,t)=>{if(r)return 0;let n=window.setInterval(()=>!r&&e(),t);return l.add(n),n},clearInterval:e=>{e!==void 0&&(l.delete(e),window.clearInterval(e))}},g=new ResizeObserver(()=>{let e=new Event(`resize`);u.forEach(t=>t(e))});g.observe(n);try{e(h)}catch(e){console.error(`Radiant shader failed to start`,e)}return()=>{r=!0,g.disconnect(),s.forEach(e=>window.cancelAnimationFrame(e)),c.forEach(e=>window.clearTimeout(e)),l.forEach(e=>window.clearInterval(e)),i.forEach(({target:e,type:t,fn:n,opts:r})=>e.removeEventListener(t,n,r)),d.forEach(e=>e.getExtension(`WEBGL_lose_context`)?.loseContext())}}function c(e){let{window:t,document:n,requestAnimationFrame:r,cancelAnimationFrame:i,setTimeout:a,clearTimeout:o,setInterval:s,clearInterval:c}=e;(function(){var e=n.getElementById(`canvas`),i=t.matchMedia(`(prefers-reduced-motion: reduce)`).matches,a=e.getContext(`webgl`,{alpha:!0,antialias:!1,preserveDrawingBuffer:!1});if(!a)return;var o=`attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }`,s=`precision highp float;
uniform float u_time;
uniform vec2 u_res;
uniform float u_foldSpeed;
uniform float u_layerCount;
uniform vec2 u_mouse;

// ── Hash functions ──
float hash11(float p) {
  p = fract(p * 0.1031);
  p *= p + 33.33;
  p *= p + p;
  return fract(p);
}

float hash21(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec2 hash22(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy);
}

// ── Simplex-like value noise ──
float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

// ── FBM ──
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  vec2 shift = vec2(100.0);
  mat2 rot = mat2(cos(0.5), sin(0.5), -sin(0.5), cos(0.5));
  for (int i = 0; i < 5; i++) {
    v += a * vnoise(p);
    p = rot * p * 2.0 + shift;
    a *= 0.5;
  }
  return v;
}

// ── Domain warp for tectonic deformation ──
vec2 tectonicWarp(vec2 uv, float t) {
  float slow = t * 0.15;
  // Large-scale folding
  float warpX = fbm(uv * 1.5 + vec2(slow * 0.7, slow * 0.3)) - 0.5;
  float warpY = fbm(uv * 1.5 + vec2(slow * 0.5 + 50.0, slow * 0.8 + 30.0)) - 0.5;
  // Compression waves
  float compress = sin(uv.x * 2.0 + slow * 0.4) * 0.08;
  // Shearing
  float shear = sin(uv.y * 3.0 + slow * 0.6) * 0.06;
  return vec2(
    uv.x + warpX * 0.25 + shear,
    uv.y + warpY * 0.18 + compress
  );
}

// ── Layer boundary function ──
float layerBoundary(float x, float baseY, float idx, float t) {
  float h1 = hash11(idx * 7.13);
  float h2 = hash11(idx * 13.37);
  float h3 = hash11(idx * 23.71);
  float freq1 = 1.5 + h1 * 2.5;
  float freq2 = 3.0 + h2 * 3.0;
  float amp1 = 0.04 + h1 * 0.06;
  float amp2 = 0.015 + h2 * 0.025;
  float phase1 = t * (0.1 + h3 * 0.15);
  float phase2 = t * (0.08 + h1 * 0.12);
  // Main fold
  float fold = amp1 * sin(x * freq1 + phase1 + h2 * 6.28);
  // Secondary ripple
  fold += amp2 * sin(x * freq2 + phase2 + h3 * 6.28);
  // Noise-based deformation for organic feel
  fold += 0.02 * vnoise(vec2(x * 4.0 + h1 * 100.0, t * 0.2 + idx));
  return baseY + fold;
}

// ── Earth tone palette ──
vec3 stratumColor(float idx, float maxLayers) {
  // 7 earth tone colors
  vec3 colors[7];
  colors[0] = vec3(145.0, 105.0, 60.0) / 255.0;   // Warm umber
  colors[1] = vec3(190.0, 155.0, 105.0) / 255.0;  // Muted amber
  colors[2] = vec3(215.0, 195.0, 155.0) / 255.0;  // Parchment
  colors[3] = vec3(225.0, 205.0, 165.0) / 255.0;  // Pale straw
  colors[4] = vec3(115.0, 85.0, 55.0) / 255.0;    // Dark walnut
  colors[5] = vec3(165.0, 120.0, 75.0) / 255.0;   // Soft sienna
  colors[6] = vec3(230.0, 218.0, 190.0) / 255.0;  // Warm cream
  // Pick from palette using hashed index
  float h = hash11(idx * 17.31 + 3.7);
  int ci = int(mod(floor(h * 7.0), 7.0));
  vec3 base;
  if (ci == 0) base = colors[0];
  else if (ci == 1) base = colors[1];
  else if (ci == 2) base = colors[2];
  else if (ci == 3) base = colors[3];
  else if (ci == 4) base = colors[4];
  else if (ci == 5) base = colors[5];
  else base = colors[6];
  // Slight per-layer variation
  float h2 = hash11(idx * 31.17);
  base += (h2 - 0.5) * 0.06;
  return base;
}

// ── Grain texture per layer — washi paper fibers ──
float grainTexture(vec2 uv, float layerIdx) {
  float h = hash11(layerIdx * 41.93);
  float h2 = hash11(layerIdx * 67.19);
  float intensity = 0.0;
  // Primary fiber direction per layer (varies by layer)
  float fiberAngle = h * 3.14 * 0.3;
  float ca = cos(fiberAngle), sa = sin(fiberAngle);
  vec2 rotUV = vec2(uv.x * ca - uv.y * sa, uv.x * sa + uv.y * ca);
  // Long directional fibers (stretched noise)
  float fiber1 = vnoise(vec2(rotUV.x * 120.0, rotUV.y * 18.0) + layerIdx * 30.0);
  float fiber2 = vnoise(vec2(rotUV.x * 80.0, rotUV.y * 12.0) + layerIdx * 50.0 + 100.0);
  intensity = fiber1 * 0.08 + fiber2 * 0.05;
  // Softer cross-fibers
  float cross = vnoise(vec2(rotUV.x * 15.0, rotUV.y * 70.0) + layerIdx * 40.0);
  intensity += cross * 0.03;
  // Subtle overall paper texture
  intensity += vnoise(uv * 50.0 + layerIdx * 25.0) * 0.025;
  return intensity - 0.04;
}

// ── Crystalline sparkles ──
float sparkle(vec2 uv, float t, float layerIdx) {
  float h = hash11(layerIdx * 53.71);
  // Only some layers have crystals
  if (h < 0.4) return 0.0;
  float density = 60.0 + h * 80.0;
  vec2 cell = floor(uv * density);
  vec2 cellHash = hash22(cell + layerIdx * 7.0);
  // Position within cell
  vec2 cellUV = fract(uv * density);
  vec2 sparklePos = cellHash;
  float dist = length(cellUV - sparklePos);
  // Time-varying twinkle
  float phase = cellHash.x * 6.28 + cellHash.y * 3.14;
  float twinkle = sin(t * (2.0 + cellHash.x * 4.0) + phase);
  float threshold = 0.7 + twinkle * 0.25;
  float sparkleVal = smoothstep(threshold, threshold + 0.05, cellHash.x * cellHash.y + 0.3);
  // Sharp point of light
  sparkleVal *= smoothstep(0.06, 0.01, dist);
  return sparkleVal * 0.8;
}

// ── Cross-cutting faults ──
float faultDisplacement(vec2 uv, float t) {
  float totalDisp = 0.0;
  // 3 fault lines
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    float h1 = hash11(fi * 71.13 + 5.0);
    float h2 = hash11(fi * 97.31 + 11.0);
    float h3 = hash11(fi * 37.71 + 17.0);
    // Fault line: diagonal line across the view
    float angle = 0.5 + h1 * 1.2;  // 30-90 degrees
    float offset = h2 * 2.0 - 1.0;
    float ca = cos(angle), sa = sin(angle);
    float lineVal = (uv.x - 0.5) * ca + (uv.y - 0.5) * sa + offset * 0.3;
    // Add noise to make fault line irregular
    lineVal += vnoise(vec2(uv.x * 8.0 + fi * 50.0, uv.y * 8.0 + t * 0.05)) * 0.02;
    // Sharp step with thin transition
    float faultWidth = 0.003 + h3 * 0.004;
    float side = smoothstep(-faultWidth, faultWidth, lineVal);
    // Displacement amount varies slowly with time
    float dispAmount = (0.01 + h3 * 0.02) * sin(t * 0.08 + fi * 2.0);
    totalDisp += side * dispAmount;
  }
  return totalDisp;
}

// ── Fault line visibility (thin dark lines) ──
float faultLine(vec2 uv, float t) {
  float line = 0.0;
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    float h1 = hash11(fi * 71.13 + 5.0);
    float h2 = hash11(fi * 97.31 + 11.0);
    float angle = 0.5 + h1 * 1.2;
    float offset = h2 * 2.0 - 1.0;
    float ca = cos(angle), sa = sin(angle);
    float lineVal = (uv.x - 0.5) * ca + (uv.y - 0.5) * sa + offset * 0.3;
    lineVal += vnoise(vec2(uv.x * 8.0 + fi * 50.0, uv.y * 8.0 + t * 0.05)) * 0.02;
    // Thin dark line at fault
    float faultVis = 1.0 - smoothstep(0.0, 0.004, abs(lineVal));
    line = max(line, faultVis * 0.4);
  }
  return line;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  float aspect = u_res.x / u_res.y;
  vec2 uvAspect = vec2(uv.x * aspect, uv.y);

  float t = u_time * u_foldSpeed;
  float layerCount = floor(u_layerCount);

  // Apply tectonic domain warp
  vec2 warped = tectonicWarp(uvAspect, t);

  // Mouse parallax offset (each layer shifts differently)
  vec2 mOff = vec2(0.0);
  if (u_mouse.x >= 0.0) {
    mOff = (u_mouse - 0.5) * vec2(-0.12, -0.06);
  }

  // Determine which layer this pixel is in
  float layerSpacing = 1.0 / (layerCount + 1.0);
  float currentLayer = -1.0;
  float layerPos = 0.0;  // 0-1 position within current layer

  // Compute boundaries and find current layer
  float prevBound = -0.2;  // below screen
  for (int i = 0; i < 24; i++) {
    if (float(i) >= layerCount) break;
    float fi = float(i);
    float baseY = (fi + 1.0) * layerSpacing;
    // Per-layer parallax: deeper layers shift more
    float layerDepth = fi / layerCount;
    float px = warped.x + mOff.x * (0.3 + layerDepth * 1.5);
    float bound = layerBoundary(px, baseY, fi, t);
    bound += mOff.y * (0.1 + layerDepth * 0.4);
    if (warped.y >= prevBound && warped.y < bound) {
      currentLayer = fi;
      float thickness = bound - prevBound;
      layerPos = (warped.y - prevBound) / max(thickness, 0.001);
      break;
    }
    prevBound = bound;
  }
  // Top layer catches everything above last boundary
  if (currentLayer < 0.0) {
    currentLayer = layerCount;
    layerPos = 0.5;
  }

  // Get stratum color
  vec3 col = stratumColor(currentLayer, layerCount);

  // Add grain texture
  float grain = grainTexture(warped, currentLayer);
  col += grain;

  // Subtle shading at layer boundaries (darker at edges, lighter in middle)
  float edgeShade = smoothstep(0.0, 0.15, layerPos) * smoothstep(1.0, 0.85, layerPos);
  col *= 0.85 + 0.15 * edgeShade;

  // Paper edge shadow — soft shadow at bottom of each layer
  float edgeShadow = smoothstep(0.0, 0.08, layerPos);
  col *= 0.82 + 0.18 * edgeShadow;
  // Slight highlight at top edge (paper catching light)
  float topHighlight = smoothstep(1.0, 0.92, layerPos);
  col += vec3(0.04, 0.035, 0.025) * (1.0 - topHighlight);

  // Subtle vignette
  float vig = 1.0 - 0.3 * length((uv - 0.5) * 1.5);
  col *= vig;

  // Overall paper texture overlay (uniform across all layers)
  float paperTex = vnoise(gl_FragCoord.xy * 0.15) * 0.03;
  paperTex += (hash21(gl_FragCoord.xy + fract(u_time * 0.1) * 1000.0) - 0.5) * 0.015;
  col += paperTex;

  // Slightly desaturate for natural dyed paper feel
  float lum = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(vec3(lum), col, 0.82);

  // Warm tone adjustment
  col = pow(col, vec3(0.95, 1.0, 1.08));

  gl_FragColor = vec4(col, 1.0);
}`;function c(e,t){var n=a.createShader(e);return a.shaderSource(n,t),a.compileShader(n),a.getShaderParameter(n,a.COMPILE_STATUS)||console.error(a.getShaderInfoLog(n)),n}var l=a.createProgram();a.attachShader(l,c(a.VERTEX_SHADER,o)),a.attachShader(l,c(a.FRAGMENT_SHADER,s)),a.linkProgram(l),a.useProgram(l);var u=a.createBuffer();a.bindBuffer(a.ARRAY_BUFFER,u),a.bufferData(a.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),a.STATIC_DRAW);var d=a.getAttribLocation(l,`a_pos`);a.enableVertexAttribArray(d),a.vertexAttribPointer(d,2,a.FLOAT,!1,0,0);var f=a.getUniformLocation(l,`u_time`),p=a.getUniformLocation(l,`u_res`),m=a.getUniformLocation(l,`u_foldSpeed`),h=a.getUniformLocation(l,`u_layerCount`),g=a.getUniformLocation(l,`u_mouse`),_=.5,v=16,y=-1,b=-1,x=-1,S=-1,C=Math.min(t.devicePixelRatio||1,2),w=!0,T=!0;function E(){w=!1;var t=Math.round(e.clientWidth*C),n=Math.round(e.clientHeight*C);(e.width!==t||e.height!==n)&&(e.width=t,e.height=n,a.viewport(0,0,t,n),a.uniform2f(p,e.width,e.height))}function D(e){T&&(w&&E(),a.uniform1f(f,i?0:e*.001),a.uniform1f(m,_),a.uniform1f(h,v),y>=0?(x+=(y-x)*.06,S+=(b-S)*.06):(x=-1,S=-1),a.uniform2f(g,x,S),a.drawArrays(a.TRIANGLES,0,3)),r(D)}t.addEventListener(`resize`,function(){w=!0}),E(),r(D),e.addEventListener(`mousemove`,function(t){y=t.clientX/e.clientWidth,b=1-t.clientY/e.clientHeight}),e.addEventListener(`mouseleave`,function(){y=-1,b=-1}),e.addEventListener(`touchstart`,function(t){t.preventDefault();var n=t.touches[0];y=n.clientX/e.clientWidth,b=1-n.clientY/e.clientHeight},{passive:!1}),e.addEventListener(`touchmove`,function(t){t.preventDefault();var n=t.touches[0];y=n.clientX/e.clientWidth,b=1-n.clientY/e.clientHeight},{passive:!1}),e.addEventListener(`touchend`,function(){y=-1,b=-1}),n.addEventListener(`visibilitychange`,function(){T=!n.hidden}),t.addEventListener(`message`,function(e){if(e.data&&e.data.type===`param`)switch(e.data.name){case`FOLD_SPEED`:_=e.data.value;break;case`LAYER_COUNT`:v=e.data.value}})})()}var l=e();function u({className:e,children:t}){let n=(0,i.useRef)(null),a=(0,i.useRef)(null),[o,u]=(0,i.useState)(!1);return(0,i.useEffect)(()=>{let e=n.current;if(!e)return;if(typeof IntersectionObserver>`u`)return u(!0);let t=new IntersectionObserver(([e])=>u(e.isIntersecting));return t.observe(e),()=>t.disconnect()},[]),(0,i.useEffect)(()=>{if(o&&a.current&&n.current)return s(c,a.current,n.current)},[o]),(0,l.jsxs)(`div`,{ref:n,className:r(`relative overflow-hidden`,e),style:{background:`#0a0a0a`},children:[o?(0,l.jsx)(`canvas`,{ref:a,className:`absolute inset-0 block h-full w-full`}):null,t?(0,l.jsx)(`div`,{className:`relative h-full`,children:t}):null]})}function d(){return(0,l.jsx)(u,{className:`h-[200px] w-[360px] rounded-xl`})}export{d as default};