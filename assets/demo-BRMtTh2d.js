import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";var i=t(n(),1),a=/^(mouse|pointer|touch|click|dblclick|wheel|contextmenu)/;function o(e,t){let n=t.getBoundingClientRect(),r=e=>({identifier:e.identifier,force:e.force,clientX:e.clientX-n.left,clientY:e.clientY-n.top,pageX:e.clientX-n.left,pageY:e.clientY-n.top,screenX:e.clientX-n.left,screenY:e.clientY-n.top}),i=e=>e?Array.from(e).map(r):[];return new Proxy(e,{get(e,t){let r=e;switch(t){case`clientX`:case`pageX`:case`x`:case`screenX`:case`offsetX`:return r.clientX-n.left;case`clientY`:case`pageY`:case`y`:case`screenY`:case`offsetY`:return r.clientY-n.top;case`touches`:return i(r.touches);case`changedTouches`:return i(r.changedTouches);case`targetTouches`:return i(r.targetTouches)}let a=Reflect.get(e,t,e);return typeof a==`function`?a.bind(e):a}})}function s(e,t,n){let r=!1,i=[],s=new Set,c=new Set,l=new Set,u=[],d=[],f=t.addEventListener.bind(t),p=(e,n,r,s)=>{if(n===`message`)return;if(e===window&&n===`resize`){u.push(r);return}let c=a.test(n)?e=>r(o(e,t)):e=>r(e);e===t?f(n,c,s):e.addEventListener(n,c,s),i.push({target:e,type:n,fn:c,opts:s})};t.addEventListener=((e,n,r)=>{if(typeof n!=`function`)return f(e,n,r);p(t,e,n,r)});let m=t.getContext.bind(t);t.getContext=((e,t)=>{let n=m(e,t);return n&&(e===`webgl`||e===`webgl2`||e===`experimental-webgl`)&&d.push(n),n});let h={window:{get innerWidth(){return n.clientWidth},get innerHeight(){return n.clientHeight},get devicePixelRatio(){return Math.min(window.devicePixelRatio||1,2)},matchMedia:e=>window.matchMedia(e),location:{search:``,hash:``,href:``},performance:window.performance,addEventListener:(e,t,n)=>p(window,e,t,n),removeEventListener:()=>{},getComputedStyle:e=>window.getComputedStyle(e)},document:{getElementById:e=>e===`canvas`?t:n.querySelector(`#${e}`),querySelector:e=>/canvas/.test(e)?t:n.querySelector(e),createElement:e=>document.createElement(e),get hidden(){return document.hidden},get body(){return n},get documentElement(){return n},addEventListener:(e,t,n)=>p(document,e,t,n),removeEventListener:()=>{}},requestAnimationFrame:e=>{if(r)return 0;let t=window.requestAnimationFrame(n=>{s.delete(t),r||e(n)});return s.add(t),t},cancelAnimationFrame:e=>{s.delete(e),window.cancelAnimationFrame(e)},setTimeout:(e,t)=>{if(r)return 0;let n=window.setTimeout(()=>{c.delete(n),r||e()},t);return c.add(n),n},clearTimeout:e=>{e!==void 0&&(c.delete(e),window.clearTimeout(e))},setInterval:(e,t)=>{if(r)return 0;let n=window.setInterval(()=>!r&&e(),t);return l.add(n),n},clearInterval:e=>{e!==void 0&&(l.delete(e),window.clearInterval(e))}},g=new ResizeObserver(()=>{let e=new Event(`resize`);u.forEach(t=>t(e))});g.observe(n);try{e(h)}catch(e){console.error(`Radiant shader failed to start`,e)}return()=>{r=!0,g.disconnect(),s.forEach(e=>window.cancelAnimationFrame(e)),c.forEach(e=>window.clearTimeout(e)),l.forEach(e=>window.clearInterval(e)),i.forEach(({target:e,type:t,fn:n,opts:r})=>e.removeEventListener(t,n,r)),d.forEach(e=>e.getExtension(`WEBGL_lose_context`)?.loseContext())}}function c(e){let{window:t,document:n,requestAnimationFrame:r,cancelAnimationFrame:i,setTimeout:a,clearTimeout:o,setInterval:s,clearInterval:c}=e;(function(){var e=n.getElementById(`canvas`),i=t.matchMedia(`(prefers-reduced-motion: reduce)`).matches,a=new URLSearchParams(t.location.search),o=parseFloat(a.get(`p`))||1,s=e.getContext(`webgl`,{alpha:!0,antialias:!1,preserveDrawingBuffer:!1});if(!s)return;var c=`attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }`,l=`precision highp float;
uniform float u_time;
uniform vec2 u_res;
uniform float u_layerSpeed;
uniform float u_layerCount;
uniform vec2 u_mouse;

#define PI 3.14159265359
#define TAU 6.28318530718

// ── Hash functions for noise ──
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float hash3(vec3 p) {
  return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453123);
}

// ── Smooth 2D value noise ──
float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

// ── FBM (fractal Brownian motion) ──
float fbm(vec2 p) {
  float val = 0.0;
  float amp = 0.5;
  float freq = 1.0;
  for (int i = 0; i < 5; i++) {
    val += amp * vnoise(p * freq);
    freq *= 2.0;
    amp *= 0.5;
  }
  return val;
}

// ── Domain-warped noise for organic flowing shapes ──
float warpedNoise(vec2 p, float t, float seed) {
  vec2 q = vec2(
    fbm(p + vec2(seed * 1.7, seed * 2.3) + t * 0.15),
    fbm(p + vec2(seed * 3.1 + 5.2, seed * 1.3 + 1.3) + t * 0.12)
  );
  vec2 r = vec2(
    fbm(p + 4.0 * q + vec2(1.7, 9.2) + t * 0.08),
    fbm(p + 4.0 * q + vec2(8.3, 2.8) + t * 0.1)
  );
  return fbm(p + 3.5 * r);
}

// ── Rotation matrix ──
mat2 rot2(float a) {
  float c = cos(a), s = sin(a);
  return mat2(c, -s, s, c);
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  vec2 aspect = vec2(u_res.x / u_res.y, 1.0);
  vec2 p = uv * aspect;
  float t = u_time * u_layerSpeed;

  // Mouse-driven veil shift
  vec2 mouseShift = vec2(0.0);
  if (u_mouse.x > 0.0) {
    vec2 mUV = u_mouse / u_res;
    mouseShift = (mUV - 0.5) * aspect * 0.3;
  }

  // ── Warm amber palette colors per layer ──
  // From deepest (darkest) to frontmost (brightest)
  // Layer 0: deep sepia
  // Layer 1: warm brown
  // Layer 2: copper
  // Layer 3: amber gold
  // Layer 4: bright amber
  // Layer 5: pale gold
  // Layer 6: warm cream

  // ── Accumulate color from back to front ──
  vec3 col = vec3(0.012, 0.01, 0.008); // Dark background base

  int maxLayers = 7;

  for (int i = 0; i < 7; i++) {
    if (float(i) >= u_layerCount) break;

    float fi = float(i);
    float layerFrac = fi / max(u_layerCount - 1.0, 1.0);

    // ── Each layer has unique movement ──
    // Different speed, direction, and scale per layer
    float speed = 0.3 + fi * 0.12;
    float scale = 1.8 + fi * 0.7;
    float angle = fi * 0.7 + 0.3;

    // Parallax offset — deeper layers move slower
    float parallax = 0.3 + layerFrac * 0.7;

    // Direction of drift per layer
    vec2 drift = vec2(
      cos(angle) * speed * t * parallax,
      sin(angle) * speed * t * parallax * 0.7
    );

    // Rotate coordinates slightly per layer for variety
    vec2 lp = (p - 0.5 * aspect + mouseShift * (0.5 + layerFrac * 0.5)) * rot2(fi * 0.4 + t * 0.02 * (fi - 2.5)) + 0.5 * aspect;
    lp = lp * scale + drift;

    // ── Domain-warped noise for flowing veil shape ──
    float n = warpedNoise(lp, t * (0.8 + fi * 0.15), fi * 3.7 + 1.0);

    // ── Shape the veil: soft edges, flowing contours ──
    // Use smoothstep to create soft, curtain-like regions
    float veil = smoothstep(0.25, 0.55, n);
    veil *= smoothstep(0.85, 0.6, n);
    // Broaden some veils for variety
    float broad = smoothstep(0.2, 0.7, n) * 0.5;
    veil = max(veil, broad);

    // ── Occasional transparency fade — reveals deeper layers ──
    // Each layer periodically becomes more transparent
    float fadePhase = t * 0.15 + fi * 1.3;
    float fadeCycle = sin(fadePhase) * 0.5 + 0.5;
    // Occasionally dip to near-zero opacity
    float reveal = smoothstep(0.0, 0.3, fadeCycle);
    // Mix between partial and full transparency
    float opacity = mix(0.08, 0.55, reveal);

    // Deeper layers slightly more opaque to build depth
    opacity *= (0.6 + 0.4 * (1.0 - layerFrac));

    // ── Layer color from the warm amber family ──
    vec3 layerColor;
    if (i == 0) {
      layerColor = vec3(0.12, 0.07, 0.04); // deep sepia
    } else if (i == 1) {
      layerColor = vec3(0.22, 0.12, 0.06); // warm brown
    } else if (i == 2) {
      layerColor = vec3(0.45, 0.25, 0.12); // copper
    } else if (i == 3) {
      layerColor = vec3(0.65, 0.42, 0.15); // amber gold
    } else if (i == 4) {
      layerColor = vec3(0.78, 0.55, 0.22); // bright amber
    } else if (i == 5) {
      layerColor = vec3(0.85, 0.65, 0.35); // pale gold
    } else {
      layerColor = vec3(0.9, 0.75, 0.5); // warm cream
    }

    // ── Subtle color variation within each layer ──
    float colorShift = sin(n * 6.0 + t * 0.3 + fi * 2.0) * 0.05;
    layerColor += colorShift;

    // ── Add subtle inner glow at veil edges ──
    float edgeGlow = smoothstep(0.0, 0.15, veil) * smoothstep(0.5, 0.25, veil);
    vec3 glowColor = layerColor * 1.4 + vec3(0.1, 0.06, 0.02);
    layerColor = mix(layerColor, glowColor, edgeGlow * 0.5);

    // ── Composite this layer over the accumulated color ──
    float alpha = veil * opacity;
    col = mix(col, layerColor, alpha);
  }

  // ── Subtle overall atmospheric glow ──
  // Warm center glow to add depth
  vec2 center = (uv - 0.5) * aspect;
  float centerDist = length(center);
  float atmosGlow = exp(-centerDist * centerDist * 2.0) * 0.04;
  col += vec3(0.6, 0.4, 0.2) * atmosGlow;

  // ── Subtle breathing pulse on the whole image ──
  float breathe = sin(u_time * 0.2) * 0.02 + 1.0;
  col *= breathe;

  // ── Tone mapping (subtle, keep the dark mood) ──
  col = col / (col + 0.5) * 1.1;

  // ── Slight warmth push ──
  col = pow(col, vec3(0.95, 0.98, 1.05));

  // ── Soft vignette ──
  float vig = 1.0 - dot(center / aspect, center / aspect) * 0.6;
  vig = smoothstep(0.0, 1.0, vig);
  col *= vig;

  gl_FragColor = vec4(col, 1.0);
}`;function u(e,t){var n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),s.getShaderParameter(n,s.COMPILE_STATUS)||console.error(`Shader compile error:`,s.getShaderInfoLog(n)),n}var d=s.createProgram();s.attachShader(d,u(s.VERTEX_SHADER,c)),s.attachShader(d,u(s.FRAGMENT_SHADER,l)),s.linkProgram(d),s.getProgramParameter(d,s.LINK_STATUS)||console.error(`Program link error:`,s.getProgramInfoLog(d)),s.useProgram(d);var f=s.createBuffer();s.bindBuffer(s.ARRAY_BUFFER,f),s.bufferData(s.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),s.STATIC_DRAW);var p=s.getAttribLocation(d,`a_pos`);s.enableVertexAttribArray(p),s.vertexAttribPointer(p,2,s.FLOAT,!1,0,0);var m=s.getUniformLocation(d,`u_time`),h=s.getUniformLocation(d,`u_res`),g=s.getUniformLocation(d,`u_layerSpeed`),_=s.getUniformLocation(d,`u_layerCount`),v=s.getUniformLocation(d,`u_mouse`),y=.5,b=5,x=-1,S=-1;e.addEventListener(`mousemove`,function(t){x=t.clientX*C,S=(e.clientHeight-t.clientY)*C}),e.addEventListener(`mouseleave`,function(){x=-1,S=-1}),e.addEventListener(`touchstart`,function(t){t.preventDefault();var n=t.touches[0];x=n.clientX*C,S=(e.clientHeight-n.clientY)*C},{passive:!1}),e.addEventListener(`touchmove`,function(t){t.preventDefault();var n=t.touches[0];x=n.clientX*C,S=(e.clientHeight-n.clientY)*C},{passive:!1}),e.addEventListener(`touchend`,function(){x=-1,S=-1});var C=Math.min(t.devicePixelRatio||1,2)*o,w=!0;function T(){w=!1;var t=Math.round(e.clientWidth*C),n=Math.round(e.clientHeight*C);(e.width!==t||e.height!==n)&&(e.width=t,e.height=n,s.viewport(0,0,t,n),s.uniform2f(h,e.width,e.height))}function E(e){w&&T(),s.uniform1f(m,i?0:e*.001),s.uniform1f(g,y),s.uniform1f(_,b),s.uniform2f(v,x,S),s.drawArrays(s.TRIANGLES,0,3),r(E)}t.addEventListener(`resize`,function(){w=!0}),T(),r(E),t.addEventListener(`message`,function(e){if(e.data&&e.data.type===`param`)switch(e.data.name){case`LAYER_SPEED`:y=e.data.value;break;case`LAYER_COUNT`:b=e.data.value}})})()}var l=e();function u({className:e,children:t}){let n=(0,i.useRef)(null),a=(0,i.useRef)(null),[o,u]=(0,i.useState)(!1);return(0,i.useEffect)(()=>{let e=n.current;if(!e)return;if(typeof IntersectionObserver>`u`)return u(!0);let t=new IntersectionObserver(([e])=>u(e.isIntersecting));return t.observe(e),()=>t.disconnect()},[]),(0,i.useEffect)(()=>{if(o&&a.current&&n.current)return s(c,a.current,n.current)},[o]),(0,l.jsxs)(`div`,{ref:n,className:r(`relative overflow-hidden`,e),style:{background:`#0a0a0a`},children:[o?(0,l.jsx)(`canvas`,{ref:a,className:`absolute inset-0 block h-full w-full`}):null,t?(0,l.jsx)(`div`,{className:`relative h-full`,children:t}):null]})}function d(){return(0,l.jsx)(u,{className:`h-[200px] w-[360px] rounded-xl`})}export{d as default};