import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";var i=t(n(),1),a=/^(mouse|pointer|touch|click|dblclick|wheel|contextmenu)/;function o(e,t){let n=t.getBoundingClientRect(),r=e=>({identifier:e.identifier,force:e.force,clientX:e.clientX-n.left,clientY:e.clientY-n.top,pageX:e.clientX-n.left,pageY:e.clientY-n.top,screenX:e.clientX-n.left,screenY:e.clientY-n.top}),i=e=>e?Array.from(e).map(r):[];return new Proxy(e,{get(e,t){let r=e;switch(t){case`clientX`:case`pageX`:case`x`:case`screenX`:case`offsetX`:return r.clientX-n.left;case`clientY`:case`pageY`:case`y`:case`screenY`:case`offsetY`:return r.clientY-n.top;case`touches`:return i(r.touches);case`changedTouches`:return i(r.changedTouches);case`targetTouches`:return i(r.targetTouches)}let a=Reflect.get(e,t,e);return typeof a==`function`?a.bind(e):a}})}function s(e,t,n){let r=!1,i=[],s=new Set,c=new Set,l=new Set,u=[],d=[],f=t.addEventListener.bind(t),p=(e,n,r,s)=>{if(n===`message`)return;if(e===window&&n===`resize`){u.push(r);return}let c=a.test(n)?e=>r(o(e,t)):e=>r(e);e===t?f(n,c,s):e.addEventListener(n,c,s),i.push({target:e,type:n,fn:c,opts:s})};t.addEventListener=((e,n,r)=>{if(typeof n!=`function`)return f(e,n,r);p(t,e,n,r)});let m=t.getContext.bind(t);t.getContext=((e,t)=>{let n=m(e,t);return n&&(e===`webgl`||e===`webgl2`||e===`experimental-webgl`)&&d.push(n),n});let h={window:{get innerWidth(){return n.clientWidth},get innerHeight(){return n.clientHeight},get devicePixelRatio(){return Math.min(window.devicePixelRatio||1,2)},matchMedia:e=>window.matchMedia(e),location:{search:``,hash:``,href:``},performance:window.performance,addEventListener:(e,t,n)=>p(window,e,t,n),removeEventListener:()=>{},getComputedStyle:e=>window.getComputedStyle(e)},document:{getElementById:e=>e===`canvas`?t:n.querySelector(`#${e}`),querySelector:e=>/canvas/.test(e)?t:n.querySelector(e),createElement:e=>document.createElement(e),get hidden(){return document.hidden},get body(){return n},get documentElement(){return n},addEventListener:(e,t,n)=>p(document,e,t,n),removeEventListener:()=>{}},requestAnimationFrame:e=>{if(r)return 0;let t=window.requestAnimationFrame(n=>{s.delete(t),r||e(n)});return s.add(t),t},cancelAnimationFrame:e=>{s.delete(e),window.cancelAnimationFrame(e)},setTimeout:(e,t)=>{if(r)return 0;let n=window.setTimeout(()=>{c.delete(n),r||e()},t);return c.add(n),n},clearTimeout:e=>{e!==void 0&&(c.delete(e),window.clearTimeout(e))},setInterval:(e,t)=>{if(r)return 0;let n=window.setInterval(()=>!r&&e(),t);return l.add(n),n},clearInterval:e=>{e!==void 0&&(l.delete(e),window.clearInterval(e))}},g=new ResizeObserver(()=>{let e=new Event(`resize`);u.forEach(t=>t(e))});g.observe(n);try{e(h)}catch(e){console.error(`Radiant shader failed to start`,e)}return()=>{r=!0,g.disconnect(),s.forEach(e=>window.cancelAnimationFrame(e)),c.forEach(e=>window.clearTimeout(e)),l.forEach(e=>window.clearInterval(e)),i.forEach(({target:e,type:t,fn:n,opts:r})=>e.removeEventListener(t,n,r)),d.forEach(e=>e.getExtension(`WEBGL_lose_context`)?.loseContext())}}function c(e){let{window:t,document:n,requestAnimationFrame:r,cancelAnimationFrame:i,setTimeout:a,clearTimeout:o,setInterval:s,clearInterval:c}=e;(function(){var e=n.getElementById(`canvas`),i=t.matchMedia(`(prefers-reduced-motion: reduce)`).matches;parseFloat(new URLSearchParams(t.location.search).get(`p`));var a=e.getContext(`webgl`,{alpha:!0,antialias:!1,preserveDrawingBuffer:!1});if(!a)return;var o=`attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }`,s=`precision highp float;
uniform float u_time;
uniform vec2 u_res;
uniform float u_flowSpeed;
uniform float u_foldDepth;
uniform vec2 u_mouse;

// --- Simplex noise ---
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec2 mod289v2(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                     -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod289v2(i);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

// Smooth FBM — 3 octaves for organic warping
float smoothFbm(vec2 p, float t) {
  float val = 0.0;
  float amp = 0.55;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 3; i++) {
    val += amp * snoise(p + t * 0.1);
    p = rot * p * 1.9;
    amp *= 0.42;
  }
  return val;
}

// Silk fabric height field
// Folds run predominantly along one direction (like draped fabric)
// with gentle cross-folds and organic variation
float silkHeight(vec2 uv, float t) {
  // Rotate into fabric-aligned coordinates — folds run diagonally
  float angle = 0.45;
  float ca = cos(angle); float sa = sin(angle);
  vec2 fuv = vec2(ca * uv.x + sa * uv.y, -sa * uv.x + ca * uv.y);

  // Primary folds — long parallel ridges across the fabric
  // These are the dominant feature of draped silk
  float folds = sin(fuv.y * 4.0 + t * 0.3) * 0.30;
  folds += sin(fuv.y * 6.5 + t * 0.45 + 1.0) * 0.16;
  folds += sin(fuv.y * 10.0 + t * 0.55 + 2.5) * 0.07;
  folds += sin(fuv.y * 14.0 + t * 0.7 + 4.0) * 0.03;

  // Slow modulation along the fold direction — folds gather and spread
  float gather = sin(fuv.x * 0.8 + t * 0.15) * 0.4 + 0.6;
  folds *= gather;

  // Gentle cross-folds (much weaker than main folds)
  float cross = sin(fuv.x * 2.0 + fuv.y * 0.5 + t * 0.25 + 3.0) * 0.06;
  cross += sin(fuv.x * 3.5 - fuv.y * 0.8 + t * 0.35 + 5.0) * 0.04;

  // Large billowing motion — the whole fabric breathes
  float billow = sin(uv.x * 0.9 + uv.y * 0.6 + t * 0.2) * 0.15;
  billow += sin(uv.x * 0.5 - uv.y * 1.1 + t * 0.18 + 2.0) * 0.12;

  // Organic noise — very low frequency for natural drape variation
  float organic = smoothFbm(uv * 0.3, t * 0.4) * 0.1;

  return folds + cross + billow + organic;
}

// Surface normal via central differences
vec3 silkNormal(vec2 uv, float t) {
  float eps = 0.003;
  float hC = silkHeight(uv, t);
  float hR = silkHeight(uv + vec2(eps, 0.0), t);
  float hU = silkHeight(uv + vec2(0.0, eps), t);
  // The z-component controls how steep the normals feel
  // Lower = sharper highlights, higher = softer
  return normalize(vec3(hC - hR, hC - hU, eps * 1.0));
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  float aspect = u_res.x / u_res.y;
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5) * 3.2;

  float t = u_time * u_flowSpeed;

  // Gentle domain warp for organic movement
  vec2 warp = vec2(
    snoise(p * 0.18 + t * 0.05 + vec2(0.0, 4.7)),
    snoise(p * 0.18 + t * 0.04 + vec2(8.3, 0.0))
  ) * 0.25;
  vec2 sp = p + warp;

  // Height and normal of the silk surface
  float h = silkHeight(sp, t) * u_foldDepth;
  vec3 N = silkNormal(sp, t);

  // ── Lighting — warm two-point setup ──
  // Mouse controls light direction for shimmering silk highlights
  vec3 L1 = normalize(vec3(0.3, 0.5, 0.75));
  if (u_mouse.x > 0.0) {
    vec2 mUV = u_mouse / u_res - 0.5;
    L1 = normalize(vec3(mUV.x * 1.5, mUV.y * 1.5, 0.75));
  }
  vec3 L2 = normalize(vec3(-0.5, -0.3, 0.65));
  vec3 V = vec3(0.0, 0.0, 1.0);

  // Diffuse
  float d1 = max(dot(N, L1), 0.0);
  float d2 = max(dot(N, L2), 0.0);

  // Wrapped diffuse for softer fill
  float wd1 = max(0.0, (dot(N, L1) + 0.3) / 1.3);

  // Specular lobes — silk has broad sheen + sharp glint
  vec3 H1 = normalize(L1 + V);
  vec3 H2 = normalize(L2 + V);

  // Broad silk sheen
  float sheen1 = pow(max(dot(N, H1), 0.0), 3.0) * 0.4;
  float sheen2 = pow(max(dot(N, H2), 0.0), 4.0) * 0.2;

  // Medium specular
  float spec1 = pow(max(dot(N, H1), 0.0), 18.0);
  float spec2 = pow(max(dot(N, H2), 0.0), 22.0);

  // Sharp glint on fold peaks
  float spark = pow(max(dot(N, H1), 0.0), 90.0);

  // Fresnel rim
  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.0);

  // ── Color palette — luxurious warm silk ──
  vec3 deepAmber    = vec3(0.45, 0.22, 0.08);
  vec3 richGold     = vec3(0.70, 0.50, 0.16);
  vec3 warmBurgundy = vec3(0.32, 0.07, 0.09);
  vec3 deepRose     = vec3(0.48, 0.16, 0.14);
  vec3 lightSilk    = vec3(1.0, 0.88, 0.55);
  vec3 pearlHL      = vec3(1.0, 0.94, 0.75);

  // Smoothly varying base color across fabric
  float cm1 = smoothstep(-0.3, 0.4, h);
  float cm2 = snoise(sp * 0.25 + t * 0.02 + vec2(13.0, 7.0)) * 0.5 + 0.5;
  float cm3 = snoise(sp * 0.15 + vec2(3.0, 11.0)) * 0.5 + 0.5;

  vec3 baseColor = mix(warmBurgundy, deepAmber, cm1);
  baseColor = mix(baseColor, richGold, cm2 * 0.5);
  baseColor = mix(baseColor, deepRose, cm3 * 0.2);

  // ── Compose final color ──
  vec3 col = baseColor * 0.15; // ambient

  // Primary warm key light
  vec3 lc1 = vec3(1.0, 0.87, 0.58);
  col += baseColor * wd1 * 0.5 * lc1;
  col += baseColor * sheen1 * lc1;
  col += lightSilk * spec1 * 0.6;
  col += pearlHL * spark * 0.5;

  // Secondary cooler fill
  vec3 lc2 = vec3(0.6, 0.5, 0.72);
  col += baseColor * d2 * 0.18 * lc2;
  col += baseColor * sheen2 * lc2;
  col += vec3(0.75, 0.65, 0.85) * spec2 * 0.2;

  // Fresnel edge glow
  col += pearlHL * fresnel * 0.1;

  // ── Traveling shimmer along fold ridges ──
  float angle2 = 0.45;
  float ca2 = cos(angle2); float sa2 = sin(angle2);
  float foldDir = ca2 * sp.x + sa2 * sp.y;
  float shim = sin(foldDir * 4.0 - t * 1.5) * 0.5 + 0.5;
  shim = pow(shim, 18.0);
  col += pearlHL * shim * (spec1 + sheen1 * 0.3) * 0.5;

  // ── Fold shadows — darken valleys ──
  float valley = smoothstep(0.05, -0.25, h);
  col *= 1.0 - valley * 0.5;

  // Deep shadow in lowest folds
  float deepSh = smoothstep(-0.1, -0.45, h);
  col = mix(col, vec3(0.05, 0.02, 0.025), deepSh * 0.45);

  // ── Subtle iridescence ──
  col.r += fresnel * 0.06;
  col.b += fresnel * 0.03;

  // ── Vignette ──
  vec2 vc = uv - 0.5;
  float vig = 1.0 - dot(vc, vc) * 1.4;
  vig = smoothstep(0.0, 1.0, vig);
  col *= vig;

  // Tone mapping + gamma
  col = col / (col + vec3(0.6));
  col = pow(col, vec3(0.9));

  // Floor to near-black
  col = max(col, vec3(0.018, 0.015, 0.013));

  gl_FragColor = vec4(col, 1.0);
}`;function c(e,t){var n=a.createShader(e);return a.shaderSource(n,t),a.compileShader(n),a.getShaderParameter(n,a.COMPILE_STATUS)||console.error(a.getShaderInfoLog(n)),n}var l=a.createProgram();a.attachShader(l,c(a.VERTEX_SHADER,o)),a.attachShader(l,c(a.FRAGMENT_SHADER,s)),a.linkProgram(l),a.useProgram(l);var u=a.createBuffer();a.bindBuffer(a.ARRAY_BUFFER,u),a.bufferData(a.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),a.STATIC_DRAW);var d=a.getAttribLocation(l,`a_pos`);a.enableVertexAttribArray(d),a.vertexAttribPointer(d,2,a.FLOAT,!1,0,0);var f=a.getUniformLocation(l,`u_time`),p=a.getUniformLocation(l,`u_res`),m=a.getUniformLocation(l,`u_flowSpeed`),h=a.getUniformLocation(l,`u_foldDepth`),g=a.getUniformLocation(l,`u_mouse`),_=.8,v=1,y=-1,b=-1;e.addEventListener(`mousemove`,function(t){y=t.clientX*x,b=(e.clientHeight-t.clientY)*x}),e.addEventListener(`mouseleave`,function(){y=-1,b=-1}),e.addEventListener(`touchstart`,function(t){t.preventDefault();var n=t.touches[0];y=n.clientX*x,b=(e.clientHeight-n.clientY)*x},{passive:!1}),e.addEventListener(`touchmove`,function(t){t.preventDefault();var n=t.touches[0];y=n.clientX*x,b=(e.clientHeight-n.clientY)*x},{passive:!1}),e.addEventListener(`touchend`,function(){y=-1,b=-1});var x=Math.min(t.devicePixelRatio||1,2),S=!0;function C(){S=!1;var t=Math.round(e.clientWidth*x),n=Math.round(e.clientHeight*x);(e.width!==t||e.height!==n)&&(e.width=t,e.height=n,a.viewport(0,0,t,n),a.uniform2f(p,e.width,e.height))}function w(e){S&&C(),a.uniform1f(f,i?0:e*.001),a.uniform1f(m,_),a.uniform1f(h,v),a.uniform2f(g,y,b),a.drawArrays(a.TRIANGLES,0,3),r(w)}t.addEventListener(`resize`,function(){S=!0}),C(),r(w),t.addEventListener(`message`,function(e){if(e.data&&e.data.type===`param`)switch(e.data.name){case`FLOW_SPEED`:_=e.data.value;break;case`FOLD_DEPTH`:v=e.data.value}})})()}var l=e();function u({className:e,children:t}){let n=(0,i.useRef)(null),a=(0,i.useRef)(null),[o,u]=(0,i.useState)(!1);return(0,i.useEffect)(()=>{let e=n.current;if(!e)return;if(typeof IntersectionObserver>`u`)return u(!0);let t=new IntersectionObserver(([e])=>u(e.isIntersecting));return t.observe(e),()=>t.disconnect()},[]),(0,i.useEffect)(()=>{if(o&&a.current&&n.current)return s(c,a.current,n.current)},[o]),(0,l.jsxs)(`div`,{ref:n,className:r(`relative overflow-hidden`,e),style:{background:`#0a0a0a`},children:[o?(0,l.jsx)(`canvas`,{ref:a,className:`absolute inset-0 block h-full w-full`}):null,t?(0,l.jsx)(`div`,{className:`relative h-full`,children:t}):null]})}function d(){return(0,l.jsx)(u,{className:`h-[200px] w-[360px] rounded-xl`})}export{d as default};