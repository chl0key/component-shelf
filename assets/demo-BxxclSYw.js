import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";var i=t(n(),1),a=/^(mouse|pointer|touch|click|dblclick|wheel|contextmenu)/;function o(e,t){let n=t.getBoundingClientRect(),r=e=>({identifier:e.identifier,force:e.force,clientX:e.clientX-n.left,clientY:e.clientY-n.top,pageX:e.clientX-n.left,pageY:e.clientY-n.top,screenX:e.clientX-n.left,screenY:e.clientY-n.top}),i=e=>e?Array.from(e).map(r):[];return new Proxy(e,{get(e,t){let r=e;switch(t){case`clientX`:case`pageX`:case`x`:case`screenX`:case`offsetX`:return r.clientX-n.left;case`clientY`:case`pageY`:case`y`:case`screenY`:case`offsetY`:return r.clientY-n.top;case`touches`:return i(r.touches);case`changedTouches`:return i(r.changedTouches);case`targetTouches`:return i(r.targetTouches)}let a=Reflect.get(e,t,e);return typeof a==`function`?a.bind(e):a}})}function s(e,t,n){let r=!1,i=[],s=new Set,c=new Set,l=new Set,u=[],d=[],f=t.addEventListener.bind(t),p=(e,n,r,s)=>{if(n===`message`)return;if(e===window&&n===`resize`){u.push(r);return}let c=a.test(n)?e=>r(o(e,t)):e=>r(e);e===t?f(n,c,s):e.addEventListener(n,c,s),i.push({target:e,type:n,fn:c,opts:s})};t.addEventListener=((e,n,r)=>{if(typeof n!=`function`)return f(e,n,r);p(t,e,n,r)});let m=t.getContext.bind(t);t.getContext=((e,t)=>{let n=m(e,t);return n&&(e===`webgl`||e===`webgl2`||e===`experimental-webgl`)&&d.push(n),n});let h={window:{get innerWidth(){return n.clientWidth},get innerHeight(){return n.clientHeight},get devicePixelRatio(){return Math.min(window.devicePixelRatio||1,2)},matchMedia:e=>window.matchMedia(e),location:{search:``,hash:``,href:``},performance:window.performance,addEventListener:(e,t,n)=>p(window,e,t,n),removeEventListener:()=>{},getComputedStyle:e=>window.getComputedStyle(e)},document:{getElementById:e=>e===`canvas`?t:n.querySelector(`#${e}`),querySelector:e=>/canvas/.test(e)?t:n.querySelector(e),createElement:e=>document.createElement(e),get hidden(){return document.hidden},get body(){return n},get documentElement(){return n},addEventListener:(e,t,n)=>p(document,e,t,n),removeEventListener:()=>{}},requestAnimationFrame:e=>{if(r)return 0;let t=window.requestAnimationFrame(n=>{s.delete(t),r||e(n)});return s.add(t),t},cancelAnimationFrame:e=>{s.delete(e),window.cancelAnimationFrame(e)},setTimeout:(e,t)=>{if(r)return 0;let n=window.setTimeout(()=>{c.delete(n),r||e()},t);return c.add(n),n},clearTimeout:e=>{e!==void 0&&(c.delete(e),window.clearTimeout(e))},setInterval:(e,t)=>{if(r)return 0;let n=window.setInterval(()=>!r&&e(),t);return l.add(n),n},clearInterval:e=>{e!==void 0&&(l.delete(e),window.clearInterval(e))}},g=new ResizeObserver(()=>{let e=new Event(`resize`);u.forEach(t=>t(e))});g.observe(n);try{e(h)}catch(e){console.error(`Radiant shader failed to start`,e)}return()=>{r=!0,g.disconnect(),s.forEach(e=>window.cancelAnimationFrame(e)),c.forEach(e=>window.clearTimeout(e)),l.forEach(e=>window.clearInterval(e)),i.forEach(({target:e,type:t,fn:n,opts:r})=>e.removeEventListener(t,n,r)),d.forEach(e=>e.getExtension(`WEBGL_lose_context`)?.loseContext())}}function c(e){let{window:t,document:n,requestAnimationFrame:r,cancelAnimationFrame:i,setTimeout:a,clearTimeout:o,setInterval:s,clearInterval:c}=e;(function(){var e=n.getElementById(`canvas`),i=t.matchMedia(`(prefers-reduced-motion: reduce)`).matches,a=new URLSearchParams(t.location.search),o=parseFloat(a.get(`p`))||1,s=e.getContext(`webgl`,{alpha:!1,antialias:!1,preserveDrawingBuffer:!1});if(!s)return;var c=`attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }`,l=`precision highp float;
uniform float u_time;
uniform vec2 u_res;
uniform float u_driftSpeed;
uniform float u_grain;
uniform vec2 u_mouse;

#define PI 3.14159265359
#define NUM_PRIMARY 5
#define NUM_SECONDARY 7

// ── Hash for noise ──
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float hash1(float n) {
  return fract(sin(n) * 43758.5453123);
}

// ── Smooth value noise ──
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

// ── Gaussian orb: exponential distance falloff ──
vec3 orb(vec2 uv, vec2 center, vec3 color, float radius, float intensity) {
  float d = length(uv - center);
  float k = 1.0 / (radius * radius);
  float glow = exp(-d * d * k) * intensity;
  return color * glow;
}

// ── Film grain ──
float filmGrain(vec2 uv, float t) {
  vec2 seed = uv * vec2(1973.0, 9277.0) + vec2(t * 311.7, t * 127.1);
  return fract(sin(dot(seed, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - u_res * 0.5) / min(u_res.x, u_res.y);
  float aspect = u_res.x / u_res.y;
  float t = u_time * u_driftSpeed;


  // ── Layer 1: Pure black background ──
  vec3 col = vec3(0.0);

  // ── Layer 2: Primary color orbs (5 large, soft) ──

  // Orb colors — VIVID, near-max saturation
  vec3 cobalt    = vec3(0.03, 0.10, 1.00);
  vec3 orange    = vec3(1.00, 0.42, 0.03);
  vec3 whiteBlue = vec3(0.85, 0.93, 1.00);
  vec3 amber     = vec3(1.00, 0.70, 0.08);
  vec3 teal      = vec3(0.03, 0.65, 0.65);

  // Noise perturbation for organic drift
  float n1 = noise(vec2(t * 0.37, 1.0)) * 2.0 - 1.0;
  float n2 = noise(vec2(t * 0.41, 2.3)) * 2.0 - 1.0;
  float n3 = noise(vec2(t * 0.33, 3.7)) * 2.0 - 1.0;
  float n4 = noise(vec2(t * 0.29, 5.1)) * 2.0 - 1.0;
  float n5 = noise(vec2(t * 0.43, 6.9)) * 2.0 - 1.0;
  float n6 = noise(vec2(t * 0.31, 8.2)) * 2.0 - 1.0;
  float n7 = noise(vec2(t * 0.39, 9.5)) * 2.0 - 1.0;
  float n8 = noise(vec2(t * 0.27, 10.8)) * 2.0 - 1.0;
  float n9 = noise(vec2(t * 0.35, 12.1)) * 2.0 - 1.0;
  float n10 = noise(vec2(t * 0.45, 13.4)) * 2.0 - 1.0;

  // Primary orb 1: Deep cobalt blue - wide elliptical orbit
  vec2 p1 = vec2(
    cos(t * 0.23 + 0.0) * 0.55 + n1 * 0.08,
    sin(t * 0.17 + 0.0) * 0.35 + n2 * 0.06
  );
  col += orb(uv, p1, cobalt, 0.30, 1.6);

  // Primary orb 2: Warm burnt orange - opposing orbit
  vec2 p2 = vec2(
    cos(t * 0.19 + 2.1) * 0.50 + n3 * 0.09,
    sin(t * 0.25 + 1.4) * 0.38 + n4 * 0.07
  );
  col += orb(uv, p2, orange, 0.28, 1.5);

  // Primary orb 3: Cool white-blue - slow vertical drift
  vec2 p3 = vec2(
    cos(t * 0.15 + 4.2) * 0.42 + n5 * 0.07,
    sin(t * 0.21 + 3.0) * 0.45 + n6 * 0.06
  );
  col += orb(uv, p3, whiteBlue, 0.26, 1.2);

  // Primary orb 4: Amber gold - figure-eight drift
  vec2 p4 = vec2(
    sin(t * 0.17 + 1.0) * cos(t * 0.11 + 0.5) * 0.55 + n7 * 0.08,
    sin(t * 0.13 + 2.5) * 0.35 + n8 * 0.06
  );
  col += orb(uv, p4, amber, 0.27, 1.3);

  // Primary orb 5: Subtle teal - slow large ellipse
  vec2 p5 = vec2(
    cos(t * 0.13 + 5.5) * 0.48 + n9 * 0.07,
    sin(t * 0.19 + 4.8) * 0.30 + n10 * 0.08
  );
  col += orb(uv, p5, teal, 0.32, 1.2);

  // ── Layer 3: Secondary smaller dimmer orbs for depth ──

  // Secondary orb colors: muted versions and blends
  vec3 dimCobalt = vec3(0.08, 0.15, 0.50);
  vec3 dimOrange = vec3(0.60, 0.28, 0.08);
  vec3 dimWhite  = vec3(0.50, 0.55, 0.70);
  vec3 dimAmber  = vec3(0.65, 0.42, 0.15);
  vec3 dimTeal   = vec3(0.08, 0.35, 0.35);
  vec3 dimViolet = vec3(0.25, 0.15, 0.50);
  vec3 dimRose   = vec3(0.55, 0.25, 0.30);

  float sn1 = noise(vec2(t * 0.51, 20.0)) * 2.0 - 1.0;
  float sn2 = noise(vec2(t * 0.47, 21.3)) * 2.0 - 1.0;
  float sn3 = noise(vec2(t * 0.53, 22.7)) * 2.0 - 1.0;
  float sn4 = noise(vec2(t * 0.43, 24.1)) * 2.0 - 1.0;
  float sn5 = noise(vec2(t * 0.49, 25.5)) * 2.0 - 1.0;
  float sn6 = noise(vec2(t * 0.55, 26.9)) * 2.0 - 1.0;
  float sn7 = noise(vec2(t * 0.41, 28.3)) * 2.0 - 1.0;
  float sn8 = noise(vec2(t * 0.57, 29.7)) * 2.0 - 1.0;
  float sn9 = noise(vec2(t * 0.39, 31.1)) * 2.0 - 1.0;
  float sn10 = noise(vec2(t * 0.61, 32.5)) * 2.0 - 1.0;
  float sn11 = noise(vec2(t * 0.37, 33.9)) * 2.0 - 1.0;
  float sn12 = noise(vec2(t * 0.59, 35.3)) * 2.0 - 1.0;
  float sn13 = noise(vec2(t * 0.45, 36.7)) * 2.0 - 1.0;
  float sn14 = noise(vec2(t * 0.63, 38.1)) * 2.0 - 1.0;

  vec2 s1 = vec2(
    cos(t * 0.31 + 0.7) * 0.45 + sn1 * 0.08,
    sin(t * 0.27 + 1.2) * 0.35 + sn2 * 0.07
  );
  col += orb(uv, s1, dimCobalt, 0.18, 0.20);

  vec2 s2 = vec2(
    cos(t * 0.25 + 3.1) * 0.60 + sn3 * 0.09,
    sin(t * 0.33 + 2.5) * 0.42 + sn4 * 0.06
  );
  col += orb(uv, s2, dimOrange, 0.16, 0.18);

  vec2 s3 = vec2(
    cos(t * 0.29 + 5.3) * 0.55 + sn5 * 0.07,
    sin(t * 0.23 + 4.1) * 0.45 + sn6 * 0.08
  );
  col += orb(uv, s3, dimWhite, 0.14, 0.15);

  vec2 s4 = vec2(
    sin(t * 0.21 + 1.8) * 0.58 + sn7 * 0.06,
    cos(t * 0.29 + 0.3) * 0.40 + sn8 * 0.07
  );
  col += orb(uv, s4, dimAmber, 0.17, 0.18);

  vec2 s5 = vec2(
    cos(t * 0.35 + 2.9) * 0.52 + sn9 * 0.08,
    sin(t * 0.19 + 5.7) * 0.48 + sn10 * 0.06
  );
  col += orb(uv, s5, dimTeal, 0.15, 0.15);

  vec2 s6 = vec2(
    cos(t * 0.17 + 4.5) * 0.62 + sn11 * 0.07,
    sin(t * 0.31 + 3.3) * 0.38 + sn12 * 0.09
  );
  col += orb(uv, s6, dimViolet, 0.16, 0.15);

  vec2 s7 = vec2(
    sin(t * 0.27 + 6.1) * cos(t * 0.15 + 0.8) * 0.50 + sn13 * 0.06,
    cos(t * 0.23 + 5.0) * 0.42 + sn14 * 0.08
  );
  col += orb(uv, s7, dimRose, 0.14, 0.12);



  // ── Layer 5: Vignette ──
  float vd = length(uv * vec2(1.1, 1.0));
  float vignette = 1.0 - smoothstep(0.5, 1.1, vd);
  col *= vignette;

  // Clamp to avoid artifacts
  col = max(col, vec3(0.0));

  // Minimal tone mapping — just a soft knee to avoid hard clipping
  // where overlap creates values > 1, gently compress; otherwise pass through
  col = mix(col, sqrt(col), smoothstep(0.6, 1.5, col));

  // Mouse: brighten blooms near cursor + add warm glow
  if (u_mouse.x > 0.0) {
    vec2 mUV = (u_mouse - u_res * 0.5) / min(u_res.x, u_res.y);
    float mDist = length(uv - mUV);
    float attract = exp(-mDist * mDist * 4.0);
    col *= 1.0 + attract * 1.5;
    col += vec3(0.8, 0.6, 0.9) * attract * 0.08;
  }
  // ── Film grain (applied in display space, after tone mapping) ──
  float grain = fract(sin(dot(gl_FragCoord.xy + fract(u_time) * 100.0, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
  col += grain * 0.3 * u_grain;
  gl_FragColor = vec4(col, 1.0);
}`;function u(e,t){var n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),s.getShaderParameter(n,s.COMPILE_STATUS)||console.error(`Shader compile error:`,s.getShaderInfoLog(n)),n}var d=s.createProgram();s.attachShader(d,u(s.VERTEX_SHADER,c)),s.attachShader(d,u(s.FRAGMENT_SHADER,l)),s.linkProgram(d),s.getProgramParameter(d,s.LINK_STATUS)||console.error(`Program link error:`,s.getProgramInfoLog(d)),s.useProgram(d);var f=s.createBuffer();s.bindBuffer(s.ARRAY_BUFFER,f),s.bufferData(s.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),s.STATIC_DRAW);var p=s.getAttribLocation(d,`a_pos`);s.enableVertexAttribArray(p),s.vertexAttribPointer(p,2,s.FLOAT,!1,0,0);var m=s.getUniformLocation(d,`u_time`),h=s.getUniformLocation(d,`u_res`),g=s.getUniformLocation(d,`u_driftSpeed`),_=s.getUniformLocation(d,`u_grain`),v=s.getUniformLocation(d,`u_mouse`),y=.5,b=.5,x=-1,S=-1,C=Math.min(t.devicePixelRatio||1,2)*o,w=!0;function T(){w=!1;var t=Math.round(e.clientWidth*C),n=Math.round(e.clientHeight*C);(e.width!==t||e.height!==n)&&(e.width=t,e.height=n,s.viewport(0,0,t,n),s.uniform2f(h,e.width,e.height))}var E=!1;function D(e){E||(w&&T(),s.uniform1f(m,i?0:e*.001),s.uniform1f(g,y),s.uniform1f(_,b),s.uniform2f(v,x,S),s.drawArrays(s.TRIANGLES,0,3)),r(D)}t.addEventListener(`resize`,function(){w=!0}),T(),r(D),n.addEventListener(`visibilitychange`,function(){E=n.hidden}),e.addEventListener(`mousemove`,function(t){x=t.clientX*C,S=(e.clientHeight-t.clientY)*C}),e.addEventListener(`mouseleave`,function(){x=-1,S=-1}),e.addEventListener(`touchstart`,function(t){var n=t.touches[0];x=n.clientX*C,S=(e.clientHeight-n.clientY)*C},{passive:!0}),e.addEventListener(`touchmove`,function(t){var n=t.touches[0];x=n.clientX*C,S=(e.clientHeight-n.clientY)*C},{passive:!0}),e.addEventListener(`touchend`,function(){x=-1,S=-1}),t.addEventListener(`message`,function(e){if(e.data&&e.data.type===`param`)switch(e.data.name){case`DRIFT_SPEED`:y=e.data.value;break;case`GRAIN_AMOUNT`:b=e.data.value}})})()}var l=e();function u({className:e,children:t}){let n=(0,i.useRef)(null),a=(0,i.useRef)(null),[o,u]=(0,i.useState)(!1);return(0,i.useEffect)(()=>{let e=n.current;if(!e)return;if(typeof IntersectionObserver>`u`)return u(!0);let t=new IntersectionObserver(([e])=>u(e.isIntersecting));return t.observe(e),()=>t.disconnect()},[]),(0,i.useEffect)(()=>{if(o&&a.current&&n.current)return s(c,a.current,n.current)},[o]),(0,l.jsxs)(`div`,{ref:n,className:r(`relative overflow-hidden`,e),style:{background:`#0a0a0a`},children:[o?(0,l.jsx)(`canvas`,{ref:a,className:`absolute inset-0 block h-full w-full`}):null,t?(0,l.jsx)(`div`,{className:`relative h-full`,children:t}):null]})}function d(){return(0,l.jsx)(u,{className:`h-[200px] w-[360px] rounded-xl`})}export{d as default};