import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";var i=t(n(),1),a=/^(mouse|pointer|touch|click|dblclick|wheel|contextmenu)/;function o(e,t){let n=t.getBoundingClientRect(),r=e=>({identifier:e.identifier,force:e.force,clientX:e.clientX-n.left,clientY:e.clientY-n.top,pageX:e.clientX-n.left,pageY:e.clientY-n.top,screenX:e.clientX-n.left,screenY:e.clientY-n.top}),i=e=>e?Array.from(e).map(r):[];return new Proxy(e,{get(e,t){let r=e;switch(t){case`clientX`:case`pageX`:case`x`:case`screenX`:case`offsetX`:return r.clientX-n.left;case`clientY`:case`pageY`:case`y`:case`screenY`:case`offsetY`:return r.clientY-n.top;case`touches`:return i(r.touches);case`changedTouches`:return i(r.changedTouches);case`targetTouches`:return i(r.targetTouches)}let a=Reflect.get(e,t,e);return typeof a==`function`?a.bind(e):a}})}function s(e,t,n){let r=!1,i=[],s=new Set,c=new Set,l=new Set,u=[],d=[],f=t.addEventListener.bind(t),p=(e,n,r,s)=>{if(n===`message`)return;if(e===window&&n===`resize`){u.push(r);return}let c=a.test(n)?e=>r(o(e,t)):e=>r(e);e===t?f(n,c,s):e.addEventListener(n,c,s),i.push({target:e,type:n,fn:c,opts:s})};t.addEventListener=((e,n,r)=>{if(typeof n!=`function`)return f(e,n,r);p(t,e,n,r)});let m=t.getContext.bind(t);t.getContext=((e,t)=>{let n=m(e,t);return n&&(e===`webgl`||e===`webgl2`||e===`experimental-webgl`)&&d.push(n),n});let h={window:{get innerWidth(){return n.clientWidth},get innerHeight(){return n.clientHeight},get devicePixelRatio(){return Math.min(window.devicePixelRatio||1,2)},matchMedia:e=>window.matchMedia(e),location:{search:``,hash:``,href:``},performance:window.performance,addEventListener:(e,t,n)=>p(window,e,t,n),removeEventListener:()=>{},getComputedStyle:e=>window.getComputedStyle(e)},document:{getElementById:e=>e===`canvas`?t:n.querySelector(`#${e}`),querySelector:e=>/canvas/.test(e)?t:n.querySelector(e),createElement:e=>document.createElement(e),get hidden(){return document.hidden},get body(){return n},get documentElement(){return n},addEventListener:(e,t,n)=>p(document,e,t,n),removeEventListener:()=>{}},requestAnimationFrame:e=>{if(r)return 0;let t=window.requestAnimationFrame(n=>{s.delete(t),r||e(n)});return s.add(t),t},cancelAnimationFrame:e=>{s.delete(e),window.cancelAnimationFrame(e)},setTimeout:(e,t)=>{if(r)return 0;let n=window.setTimeout(()=>{c.delete(n),r||e()},t);return c.add(n),n},clearTimeout:e=>{e!==void 0&&(c.delete(e),window.clearTimeout(e))},setInterval:(e,t)=>{if(r)return 0;let n=window.setInterval(()=>!r&&e(),t);return l.add(n),n},clearInterval:e=>{e!==void 0&&(l.delete(e),window.clearInterval(e))}},g=new ResizeObserver(()=>{let e=new Event(`resize`);u.forEach(t=>t(e))});g.observe(n);try{e(h)}catch(e){console.error(`Radiant shader failed to start`,e)}return()=>{r=!0,g.disconnect(),s.forEach(e=>window.cancelAnimationFrame(e)),c.forEach(e=>window.clearTimeout(e)),l.forEach(e=>window.clearInterval(e)),i.forEach(({target:e,type:t,fn:n,opts:r})=>e.removeEventListener(t,n,r)),d.forEach(e=>e.getExtension(`WEBGL_lose_context`)?.loseContext())}}function c(e){let{window:t,document:n,requestAnimationFrame:r,cancelAnimationFrame:i,setTimeout:a,clearTimeout:o,setInterval:s,clearInterval:c}=e;(function(){var e=n.getElementById(`canvas`),i=t.matchMedia(`(prefers-reduced-motion: reduce)`).matches,a=new URLSearchParams(t.location.search),o=parseFloat(a.get(`p`))||1,s=e.getContext(`webgl`,{alpha:!1,antialias:!1,preserveDrawingBuffer:!1});if(!s)return;var c=1,l=.5,u=`attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }`,d=`precision highp float;
uniform float u_time;
uniform vec2 u_res;
uniform float u_ringDensity;
uniform float u_driftSpeed;
uniform vec2 u_mouse;

#define PI 3.14159265359
#define TAU 6.28318530718

// ── Hash for grain texture ──
float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

// ── Concentric ring pattern from a center point ──
// Returns a value in [-1, 1] based on sine of distance
float rings(vec2 uv, vec2 center, float freq) {
  float d = length(uv - center);
  return sin(d * freq);
}

void main() {
  vec2 uv = (gl_FragCoord.xy - u_res * 0.5) / min(u_res.x, u_res.y);
  float t = u_time;
  float drift = u_driftSpeed;
  float density = u_ringDensity;

  // ── Ring frequency — controls how tight the concentric circles are ──
  float baseFreq = 60.0 * density;

  // ── Subtle breathing — ring spacing pulses slowly ──
  float breathe = 1.0 + 0.04 * sin(t * 0.3) + 0.02 * sin(t * 0.17 + 1.0);
  float freq = baseFreq * breathe;

  // ── Center points — 4 sources orbiting at different speeds and radii ──
  // Each center drifts in a unique elliptical/Lissajous path
  float d = drift;

  vec2 c0 = vec2(
    0.22 * cos(t * d * 0.31 + 0.0),
    0.18 * sin(t * d * 0.43 + 0.0)
  );

  vec2 c1 = vec2(
    0.25 * cos(t * d * 0.23 + 2.1),
    0.20 * sin(t * d * 0.37 + 1.4)
  );

  vec2 c2 = vec2(
    0.19 * sin(t * d * 0.41 + 4.2),
    0.24 * cos(t * d * 0.29 + 3.1)
  );

  vec2 c3 = vec2(
    0.21 * cos(t * d * 0.19 + 5.7),
    0.17 * sin(t * d * 0.47 + 0.8)
  );

  // ── Mouse-driven 5th center — shifts one pattern layer ──
  if (u_mouse.x > 0.0) {
    vec2 mUV = (u_mouse - u_res * 0.5) / min(u_res.x, u_res.y);
    c3 = mUV;
  }

  // ── Each center generates rings at a slightly different frequency ──
  // The frequency differences are what create the moiré beats
  float f0 = freq;
  float f1 = freq * 1.07;
  float f2 = freq * 0.93;
  float f3 = freq * 1.13;

  // ── Compute ring patterns ──
  float r0 = rings(uv, c0, f0);
  float r1 = rings(uv, c1, f1);
  float r2 = rings(uv, c2, f2);
  float r3 = rings(uv, c3, f3);

  // ── Combine ring patterns through multiplication ──
  // Multiplying sine patterns produces sum and difference frequencies,
  // which is exactly the moiré interference effect
  float moire = r0 * r1 * r2 * r3;

  // ── Also compute additive blend for a secondary interference layer ──
  float additive = (r0 + r1 + r2 + r3) * 0.25;

  // ── Blend multiplicative and additive for richer pattern ──
  float pattern = moire * 0.7 + additive * 0.3;

  // ── Normalize pattern to [0, 1] range ──
  // Multiplicative moiré ranges roughly [-1, 1], additive too
  float intensity = pattern * 0.5 + 0.5;
  intensity = clamp(intensity, 0.0, 1.0);

  // ── Color mapping ──
  // Map interference intensity through a cool blue-violet-teal palette

  // Dark zones: deep warm-black
  vec3 darkColor = vec3(0.05, 0.035, 0.025);

  // Mid zones: deep amber-brown
  vec3 midColor = vec3(0.35, 0.22, 0.12);

  // Bright interference zones: warm amber
  vec3 brightColor = vec3(0.65, 0.42, 0.22);

  // Peak interference: bright gold-white
  vec3 peakColor = vec3(0.9, 0.78, 0.55);

  // ── Three-stop gradient through the palette ──
  vec3 col;
  if (intensity < 0.35) {
    col = mix(darkColor, midColor, intensity / 0.35);
  } else if (intensity < 0.65) {
    col = mix(midColor, brightColor, (intensity - 0.35) / 0.3);
  } else {
    col = mix(brightColor, peakColor, (intensity - 0.65) / 0.35);
  }

  // ── Add subtle luminance boost at interference peaks ──
  // Where the multiplicative pattern hits strong peaks, push toward warm white
  float peakMask = smoothstep(0.7, 1.0, intensity);
  col += peakColor * peakMask * 0.15;

  // ── Secondary interference shimmer ──
  // Use pairwise products for additional subtle patterns
  float shimmer = r0 * r2 * 0.5 + 0.5;
  shimmer = smoothstep(0.4, 0.8, shimmer);
  col += vec3(0.12, 0.08, 0.04) * shimmer * 0.2;

  // ── Vignette — darken edges to focus attention on center ──
  float vig = 1.0 - dot(uv * 0.9, uv * 0.9);
  vig = clamp(vig, 0.0, 1.0);
  vig = pow(vig, 0.5);
  col *= vig;

  // ── Fine grain — subtle noise overlay for tactile quality ──
  float grain = (hash(gl_FragCoord.xy + fract(t * 37.0) * 1000.0) - 0.5) * 0.03;
  col += grain;

  // ── Tone mapping — keep blacks deep ──
  col = max(col, vec3(0.0));
  col = col / (1.0 + col * 0.2);

  gl_FragColor = vec4(col, 1.0);
}`;function f(e,t){var n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),s.getShaderParameter(n,s.COMPILE_STATUS)||console.error(`Shader compile error:`,s.getShaderInfoLog(n)),n}var p=s.createProgram();s.attachShader(p,f(s.VERTEX_SHADER,u)),s.attachShader(p,f(s.FRAGMENT_SHADER,d)),s.linkProgram(p),s.getProgramParameter(p,s.LINK_STATUS)||console.error(`Program link error:`,s.getProgramInfoLog(p)),s.useProgram(p);var m=s.createBuffer();s.bindBuffer(s.ARRAY_BUFFER,m),s.bufferData(s.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),s.STATIC_DRAW);var h=s.getAttribLocation(p,`a_pos`);s.enableVertexAttribArray(h),s.vertexAttribPointer(h,2,s.FLOAT,!1,0,0);var g=s.getUniformLocation(p,`u_time`),_=s.getUniformLocation(p,`u_res`),v=s.getUniformLocation(p,`u_ringDensity`),y=s.getUniformLocation(p,`u_driftSpeed`),b=s.getUniformLocation(p,`u_mouse`),x=Math.min(t.devicePixelRatio||1,2),S=-1,C=-1;e.addEventListener(`mousemove`,function(t){S=t.clientX*x,C=(e.clientHeight-t.clientY)*x}),e.addEventListener(`mouseleave`,function(){S=-1,C=-1});var w=!0;function T(){w=!1;var t=1/o,n=Math.round(e.clientWidth*x*t),r=Math.round(e.clientHeight*x*t);(e.width!==n||e.height!==r)&&(e.width=n,e.height=r,s.viewport(0,0,n,r),s.uniform2f(_,e.width,e.height))}var E=!0;function D(e){E&&(w&&T(),s.uniform1f(g,i?0:e*.001),s.uniform1f(v,c),s.uniform1f(y,l),s.uniform2f(b,S,C),s.drawArrays(s.TRIANGLES,0,3)),r(D)}t.addEventListener(`resize`,function(){w=!0}),T(),r(D),n.addEventListener(`visibilitychange`,function(){E=!n.hidden}),t.addEventListener(`message`,function(e){if(e.data&&e.data.type===`param`)switch(e.data.name){case`RING_DENSITY`:c=e.data.value;break;case`DRIFT_SPEED`:l=e.data.value}})})()}var l=e();function u({className:e,children:t}){let n=(0,i.useRef)(null),a=(0,i.useRef)(null),[o,u]=(0,i.useState)(!1);return(0,i.useEffect)(()=>{let e=n.current;if(!e)return;if(typeof IntersectionObserver>`u`)return u(!0);let t=new IntersectionObserver(([e])=>u(e.isIntersecting));return t.observe(e),()=>t.disconnect()},[]),(0,i.useEffect)(()=>{if(o&&a.current&&n.current)return s(c,a.current,n.current)},[o]),(0,l.jsxs)(`div`,{ref:n,className:r(`relative overflow-hidden`,e),style:{background:`#0a0a0a`},children:[o?(0,l.jsx)(`canvas`,{ref:a,className:`absolute inset-0 block h-full w-full`}):null,t?(0,l.jsx)(`div`,{className:`relative h-full`,children:t}):null]})}function d(){return(0,l.jsx)(u,{className:`h-[200px] w-[360px] rounded-xl`})}export{d as default};