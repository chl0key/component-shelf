import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";var i=t(n(),1),a=/^(mouse|pointer|touch|click|dblclick|wheel|contextmenu)/;function o(e,t){let n=t.getBoundingClientRect(),r=e=>({identifier:e.identifier,force:e.force,clientX:e.clientX-n.left,clientY:e.clientY-n.top,pageX:e.clientX-n.left,pageY:e.clientY-n.top,screenX:e.clientX-n.left,screenY:e.clientY-n.top}),i=e=>e?Array.from(e).map(r):[];return new Proxy(e,{get(e,t){let r=e;switch(t){case`clientX`:case`pageX`:case`x`:case`screenX`:case`offsetX`:return r.clientX-n.left;case`clientY`:case`pageY`:case`y`:case`screenY`:case`offsetY`:return r.clientY-n.top;case`touches`:return i(r.touches);case`changedTouches`:return i(r.changedTouches);case`targetTouches`:return i(r.targetTouches)}let a=Reflect.get(e,t,e);return typeof a==`function`?a.bind(e):a}})}function s(e,t,n){let r=!1,i=[],s=new Set,c=new Set,l=new Set,u=[],d=[],f=t.addEventListener.bind(t),p=(e,n,r,s)=>{if(n===`message`)return;if(e===window&&n===`resize`){u.push(r);return}let c=a.test(n)?e=>r(o(e,t)):e=>r(e);e===t?f(n,c,s):e.addEventListener(n,c,s),i.push({target:e,type:n,fn:c,opts:s})};t.addEventListener=((e,n,r)=>{if(typeof n!=`function`)return f(e,n,r);p(t,e,n,r)});let m=t.getContext.bind(t);t.getContext=((e,t)=>{let n=m(e,t);return n&&(e===`webgl`||e===`webgl2`||e===`experimental-webgl`)&&d.push(n),n});let h={window:{get innerWidth(){return n.clientWidth},get innerHeight(){return n.clientHeight},get devicePixelRatio(){return Math.min(window.devicePixelRatio||1,2)},matchMedia:e=>window.matchMedia(e),location:{search:``,hash:``,href:``},performance:window.performance,addEventListener:(e,t,n)=>p(window,e,t,n),removeEventListener:()=>{},getComputedStyle:e=>window.getComputedStyle(e)},document:{getElementById:e=>e===`canvas`?t:n.querySelector(`#${e}`),querySelector:e=>/canvas/.test(e)?t:n.querySelector(e),createElement:e=>document.createElement(e),get hidden(){return document.hidden},get body(){return n},get documentElement(){return n},addEventListener:(e,t,n)=>p(document,e,t,n),removeEventListener:()=>{}},requestAnimationFrame:e=>{if(r)return 0;let t=window.requestAnimationFrame(n=>{s.delete(t),r||e(n)});return s.add(t),t},cancelAnimationFrame:e=>{s.delete(e),window.cancelAnimationFrame(e)},setTimeout:(e,t)=>{if(r)return 0;let n=window.setTimeout(()=>{c.delete(n),r||e()},t);return c.add(n),n},clearTimeout:e=>{e!==void 0&&(c.delete(e),window.clearTimeout(e))},setInterval:(e,t)=>{if(r)return 0;let n=window.setInterval(()=>!r&&e(),t);return l.add(n),n},clearInterval:e=>{e!==void 0&&(l.delete(e),window.clearInterval(e))}},g=new ResizeObserver(()=>{let e=new Event(`resize`);u.forEach(t=>t(e))});g.observe(n);try{e(h)}catch(e){console.error(`Radiant shader failed to start`,e)}return()=>{r=!0,g.disconnect(),s.forEach(e=>window.cancelAnimationFrame(e)),c.forEach(e=>window.clearTimeout(e)),l.forEach(e=>window.clearInterval(e)),i.forEach(({target:e,type:t,fn:n,opts:r})=>e.removeEventListener(t,n,r)),d.forEach(e=>e.getExtension(`WEBGL_lose_context`)?.loseContext())}}function c(e){let{window:t,document:n,requestAnimationFrame:r,cancelAnimationFrame:i,setTimeout:a,clearTimeout:o,setInterval:s,clearInterval:c}=e;(function(){var e=n.getElementById(`canvas`),i=t.matchMedia(`(prefers-reduced-motion: reduce)`).matches,a=new URLSearchParams(t.location.search),o=parseFloat(a.get(`p`))||1,s=e.getContext(`webgl`,{alpha:!0,antialias:!1,preserveDrawingBuffer:!1});if(!s)return;var c=`attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }`,l=`precision highp float;
uniform float u_time;
uniform vec2 u_res;
uniform float u_heatIntensity;
uniform float u_colorVibrancy;
uniform vec2 u_mouse;

// ── Hash / noise primitives ──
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

// ── Fractal Brownian motion ──
float fbm(vec2 p, float t) {
  float val = 0.0;
  float amp = 0.5;
  float freq = 1.0;
  for (int i = 0; i < 6; i++) {
    val += amp * snoise(p * freq + t * 0.25);
    freq *= 2.05;
    amp *= 0.5;
    p += vec2(1.7, 9.2);
  }
  return val;
}

// ── Domain-warped fbm for organic heat flow ──
float warpedFbm(vec2 p, float t) {
  vec2 q = vec2(fbm(p + vec2(0.0, 0.0), t),
               fbm(p + vec2(5.2, 1.3), t));
  vec2 r = vec2(fbm(p + 3.0 * q + vec2(1.7, 9.2), t * 1.15),
               fbm(p + 3.0 * q + vec2(8.3, 2.8), t * 1.15));
  return fbm(p + 2.5 * r, t * 0.9);
}

// ── Heat shimmer distortion field ──
vec2 heatDistortion(vec2 uv, float t, float intensity) {
  // Multiple octaves of rising heat waves
  // Heat rises: dominant vertical motion, slower horizontal drift
  float n1 = snoise(vec2(uv.x * 3.0, uv.y * 6.0 - t * 1.8)) * 0.5;
  float n2 = snoise(vec2(uv.x * 5.0 + 1.3, uv.y * 10.0 - t * 2.5 + 3.7)) * 0.3;
  float n3 = snoise(vec2(uv.x * 8.0 - 2.1, uv.y * 4.0 - t * 1.2 + 7.1)) * 0.2;

  // Horizontal shimmer (less intense, more wavy)
  float h1 = snoise(vec2(uv.x * 4.0 + t * 0.8, uv.y * 7.0 - t * 1.5)) * 0.4;
  float h2 = snoise(vec2(uv.x * 7.0 - t * 0.5, uv.y * 3.0 + 2.3)) * 0.25;

  vec2 distort;
  distort.x = (h1 + h2) * intensity * 0.025;
  distort.y = (n1 + n2 + n3) * intensity * 0.018;

  return distort;
}

// ── Tropical color palette ──
vec3 tropicalColor(float t, float vibrancy) {
  // Warm base: deep magenta, hot orange, electric amber, warm teal
  vec3 a = vec3(0.55, 0.3, 0.25);
  vec3 b = vec3(0.45, 0.35, 0.3);
  vec3 c = vec3(1.0, 0.8, 0.7);
  vec3 d = vec3(0.0, 0.15, 0.35);
  vec3 col = a + b * cos(6.28318 * (c * t + d));
  // Boost saturation with vibrancy
  float luminance = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(vec3(luminance), col, 1.0 + vibrancy * 0.6);
  return col;
}

vec3 magentaOrange(float t, float vibrancy) {
  vec3 a = vec3(0.6, 0.2, 0.35);
  vec3 b = vec3(0.4, 0.3, 0.25);
  vec3 c = vec3(1.2, 1.0, 0.6);
  vec3 d = vec3(0.1, 0.25, 0.45);
  vec3 col = a + b * cos(6.28318 * (c * t + d));
  float luminance = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(vec3(luminance), col, 1.0 + vibrancy * 0.5);
  return col;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  vec2 heatCenter = vec2(0.5);
  if (u_mouse.x > 0.0) {
    vec2 mUV = u_mouse / u_res;
    heatCenter = mix(vec2(0.5), mUV, 0.3);
  }
  vec2 p = (gl_FragCoord.xy - u_res * heatCenter) / min(u_res.x, u_res.y);
  float t = u_time;

  // ── Heat distortion ──
  vec2 distort = heatDistortion(uv, t, u_heatIntensity);

  // ── Chromatic aberration: offset RGB channels differently ──
  float aberration = u_heatIntensity * 0.012;
  // Each channel gets a different distortion direction
  vec2 uvR = uv + distort * 1.3 + vec2(aberration, aberration * 0.5);
  vec2 uvG = uv + distort * 1.0;
  vec2 uvB = uv + distort * 0.7 - vec2(aberration * 0.8, aberration * 0.3);

  // Convert back to centered coords for noise sampling
  vec2 pR = (uvR * u_res - u_res * 0.5) / min(u_res.x, u_res.y);
  vec2 pG = (uvG * u_res - u_res * 0.5) / min(u_res.x, u_res.y);
  vec2 pB = (uvB * u_res - u_res * 0.5) / min(u_res.x, u_res.y);

  // ── Base pattern: domain-warped noise in tropical colors ──
  float warpR = warpedFbm(pR * 1.5, t * 0.3);
  float warpG = warpedFbm(pG * 1.5, t * 0.3 + 0.7);
  float warpB = warpedFbm(pB * 1.5, t * 0.3 + 1.4);

  // ── Layer 1: Deep flowing heat base ──
  vec3 baseColor;
  baseColor.r = tropicalColor(warpR * 0.8 + t * 0.05, u_colorVibrancy).r;
  baseColor.g = tropicalColor(warpG * 0.8 + t * 0.05 + 0.33, u_colorVibrancy).g;
  baseColor.b = magentaOrange(warpB * 0.8 + t * 0.05 + 0.66, u_colorVibrancy).b;

  // ── Layer 2: Hot magenta/orange undercurrent ──
  float flow1 = snoise(p * 2.5 + vec2(t * 0.4, -t * 0.3));
  float flow2 = snoise(p * 3.8 + vec2(-t * 0.35, t * 0.25));
  float flowMask = smoothstep(-0.2, 0.6, flow1 * flow2);

  vec3 hotLayer = magentaOrange(flow1 * 0.5 + t * 0.08, u_colorVibrancy);
  hotLayer *= vec3(1.1, 0.7, 0.9); // push toward hot orange-magenta
  baseColor = mix(baseColor, hotLayer, flowMask * 0.4 * u_colorVibrancy);

  // ── Layer 3: Warm teal accents (subtle, deep) ──
  float tealNoise = snoise(p * 4.0 + vec2(t * 0.2, t * 0.15 + 5.0));
  float tealMask = smoothstep(0.3, 0.8, tealNoise) * 0.15 * u_colorVibrancy;
  baseColor = mix(baseColor, vec3(0.1, 0.45, 0.4), tealMask);

  // ── Color blooms: periodic bursts of vivid color ──
  // Bloom 1: slow, large
  float bloomTime1 = sin(t * 0.4) * 0.5 + 0.5;
  bloomTime1 = pow(bloomTime1, 6.0); // sharp peak
  vec2 bloomCenter1 = vec2(
    snoise(vec2(t * 0.13, 0.0)) * 0.4,
    snoise(vec2(0.0, t * 0.11 + 3.0)) * 0.4
  );
  float bloomDist1 = length(p - bloomCenter1);
  float bloom1 = bloomTime1 * smoothstep(0.5, 0.0, bloomDist1);
  vec3 bloomColor1 = vec3(0.95, 0.4, 0.2); // hot orange burst

  // Bloom 2: faster, smaller, magenta
  float bloomTime2 = sin(t * 0.7 + 2.1) * 0.5 + 0.5;
  bloomTime2 = pow(bloomTime2, 8.0);
  vec2 bloomCenter2 = vec2(
    snoise(vec2(t * 0.17 + 7.0, 2.0)) * 0.35,
    snoise(vec2(3.0, t * 0.14 + 5.0)) * 0.35
  );
  float bloomDist2 = length(p - bloomCenter2);
  float bloom2 = bloomTime2 * smoothstep(0.35, 0.0, bloomDist2);
  vec3 bloomColor2 = vec3(0.85, 0.15, 0.5); // deep magenta burst

  // Bloom 3: amber intensity spike
  float bloomTime3 = sin(t * 0.55 + 4.3) * 0.5 + 0.5;
  bloomTime3 = pow(bloomTime3, 7.0);
  vec2 bloomCenter3 = vec2(
    snoise(vec2(t * 0.1 + 12.0, 8.0)) * 0.3,
    snoise(vec2(6.0, t * 0.09 + 10.0)) * 0.3
  );
  float bloomDist3 = length(p - bloomCenter3);
  float bloom3 = bloomTime3 * smoothstep(0.45, 0.0, bloomDist3);
  vec3 bloomColor3 = vec3(1.0, 0.65, 0.1); // electric amber burst

  // Apply blooms additively
  baseColor += bloomColor1 * bloom1 * 0.7 * u_colorVibrancy;
  baseColor += bloomColor2 * bloom2 * 0.6 * u_colorVibrancy;
  baseColor += bloomColor3 * bloom3 * 0.5 * u_colorVibrancy;

  // ── Intensity spikes: occasional wave of extra heat ──
  float spike = pow(sin(t * 0.25) * 0.5 + 0.5, 12.0);
  float spikeWave = snoise(p * 1.5 - vec2(0.0, t * 0.8)) * 0.5 + 0.5;
  baseColor += vec3(0.2, 0.08, 0.03) * spike * spikeWave * u_heatIntensity;

  // ── Heat haze highlight: bright shimmering lines ──
  float haze = snoise(vec2(p.x * 6.0, p.y * 12.0 - t * 2.0));
  float hazeLines = pow(smoothstep(0.4, 0.9, haze), 3.0);
  baseColor += vec3(0.15, 0.08, 0.04) * hazeLines * u_heatIntensity * 0.5;

  // ── Grounding: dark base with warm amber DNA ──
  // Ensure darks are truly dark, anchor to the project palette
  float luminance = dot(baseColor, vec3(0.299, 0.587, 0.114));
  vec3 amberTint = vec3(0.78, 0.58, 0.42) * luminance;
  baseColor = mix(baseColor, amberTint, 0.12);

  // ── Vignette: hot center fading to dark edges ──
  float vig = 1.0 - dot(p, p) * 0.5;
  vig = clamp(vig, 0.0, 1.0);
  vig = pow(vig, 0.7);
  baseColor *= vig;

  // ── Tone mapping: prevent blowout ──
  baseColor = baseColor / (1.0 + baseColor * 0.25);

  // ── Final contrast and warmth ──
  baseColor = pow(baseColor, vec3(0.95));
  baseColor *= vec3(1.05, 0.97, 0.88); // warm final push

  gl_FragColor = vec4(baseColor, 1.0);
}`;function u(e,t){var n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),s.getShaderParameter(n,s.COMPILE_STATUS)||console.error(`Shader compile error:`,s.getShaderInfoLog(n)),n}var d=s.createProgram();s.attachShader(d,u(s.VERTEX_SHADER,c)),s.attachShader(d,u(s.FRAGMENT_SHADER,l)),s.linkProgram(d),s.getProgramParameter(d,s.LINK_STATUS)||console.error(`Program link error:`,s.getProgramInfoLog(d)),s.useProgram(d);var f=s.createBuffer();s.bindBuffer(s.ARRAY_BUFFER,f),s.bufferData(s.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),s.STATIC_DRAW);var p=s.getAttribLocation(d,`a_pos`);s.enableVertexAttribArray(p),s.vertexAttribPointer(p,2,s.FLOAT,!1,0,0);var m=s.getUniformLocation(d,`u_time`),h=s.getUniformLocation(d,`u_res`),g=s.getUniformLocation(d,`u_heatIntensity`),_=s.getUniformLocation(d,`u_colorVibrancy`),v=s.getUniformLocation(d,`u_mouse`),y=1,b=.8,x=-1,S=-1;e.addEventListener(`mousemove`,function(t){x=t.clientX*C,S=(e.clientHeight-t.clientY)*C}),e.addEventListener(`mouseleave`,function(){x=-1,S=-1}),e.addEventListener(`touchstart`,function(t){t.preventDefault();var n=t.touches[0];x=n.clientX*C,S=(e.clientHeight-n.clientY)*C},{passive:!1}),e.addEventListener(`touchmove`,function(t){t.preventDefault();var n=t.touches[0];x=n.clientX*C,S=(e.clientHeight-n.clientY)*C},{passive:!1}),e.addEventListener(`touchend`,function(){x=-1,S=-1});var C=Math.min(t.devicePixelRatio||1,2)*o,w=!0;function T(){w=!1;var t=Math.round(e.clientWidth*C),n=Math.round(e.clientHeight*C);(e.width!==t||e.height!==n)&&(e.width=t,e.height=n,s.viewport(0,0,t,n),s.uniform2f(h,e.width,e.height))}function E(e){w&&T(),s.uniform1f(m,i?0:e*.001),s.uniform1f(g,y),s.uniform1f(_,b),s.uniform2f(v,x,S),s.drawArrays(s.TRIANGLES,0,3),r(E)}t.addEventListener(`resize`,function(){w=!0}),T(),r(E),t.addEventListener(`message`,function(e){if(e.data&&e.data.type===`param`)switch(e.data.name){case`HEAT_INTENSITY`:y=e.data.value;break;case`COLOR_VIBRANCY`:b=e.data.value}})})()}var l=e();function u({className:e,children:t}){let n=(0,i.useRef)(null),a=(0,i.useRef)(null),[o,u]=(0,i.useState)(!1);return(0,i.useEffect)(()=>{let e=n.current;if(!e)return;if(typeof IntersectionObserver>`u`)return u(!0);let t=new IntersectionObserver(([e])=>u(e.isIntersecting));return t.observe(e),()=>t.disconnect()},[]),(0,i.useEffect)(()=>{if(o&&a.current&&n.current)return s(c,a.current,n.current)},[o]),(0,l.jsxs)(`div`,{ref:n,className:r(`relative overflow-hidden`,e),style:{background:`#0a0a0a`},children:[o?(0,l.jsx)(`canvas`,{ref:a,className:`absolute inset-0 block h-full w-full`}):null,t?(0,l.jsx)(`div`,{className:`relative h-full`,children:t}):null]})}function d(){return(0,l.jsx)(u,{className:`h-[200px] w-[360px] rounded-xl`})}export{d as default};