import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";var i=t(n(),1),a=/^(mouse|pointer|touch|click|dblclick|wheel|contextmenu)/;function o(e,t){let n=t.getBoundingClientRect(),r=e=>({identifier:e.identifier,force:e.force,clientX:e.clientX-n.left,clientY:e.clientY-n.top,pageX:e.clientX-n.left,pageY:e.clientY-n.top,screenX:e.clientX-n.left,screenY:e.clientY-n.top}),i=e=>e?Array.from(e).map(r):[];return new Proxy(e,{get(e,t){let r=e;switch(t){case`clientX`:case`pageX`:case`x`:case`screenX`:case`offsetX`:return r.clientX-n.left;case`clientY`:case`pageY`:case`y`:case`screenY`:case`offsetY`:return r.clientY-n.top;case`touches`:return i(r.touches);case`changedTouches`:return i(r.changedTouches);case`targetTouches`:return i(r.targetTouches)}let a=Reflect.get(e,t,e);return typeof a==`function`?a.bind(e):a}})}function s(e,t,n){let r=!1,i=[],s=new Set,c=new Set,l=new Set,u=[],d=[],f=t.addEventListener.bind(t),p=(e,n,r,s)=>{if(n===`message`)return;if(e===window&&n===`resize`){u.push(r);return}let c=a.test(n)?e=>r(o(e,t)):e=>r(e);e===t?f(n,c,s):e.addEventListener(n,c,s),i.push({target:e,type:n,fn:c,opts:s})};t.addEventListener=((e,n,r)=>{if(typeof n!=`function`)return f(e,n,r);p(t,e,n,r)});let m=t.getContext.bind(t);t.getContext=((e,t)=>{let n=m(e,t);return n&&(e===`webgl`||e===`webgl2`||e===`experimental-webgl`)&&d.push(n),n});let h={window:{get innerWidth(){return n.clientWidth},get innerHeight(){return n.clientHeight},get devicePixelRatio(){return Math.min(window.devicePixelRatio||1,2)},matchMedia:e=>window.matchMedia(e),location:{search:``,hash:``,href:``},performance:window.performance,addEventListener:(e,t,n)=>p(window,e,t,n),removeEventListener:()=>{},getComputedStyle:e=>window.getComputedStyle(e)},document:{getElementById:e=>e===`canvas`?t:n.querySelector(`#${e}`),querySelector:e=>/canvas/.test(e)?t:n.querySelector(e),createElement:e=>document.createElement(e),get hidden(){return document.hidden},get body(){return n},get documentElement(){return n},addEventListener:(e,t,n)=>p(document,e,t,n),removeEventListener:()=>{}},requestAnimationFrame:e=>{if(r)return 0;let t=window.requestAnimationFrame(n=>{s.delete(t),r||e(n)});return s.add(t),t},cancelAnimationFrame:e=>{s.delete(e),window.cancelAnimationFrame(e)},setTimeout:(e,t)=>{if(r)return 0;let n=window.setTimeout(()=>{c.delete(n),r||e()},t);return c.add(n),n},clearTimeout:e=>{e!==void 0&&(c.delete(e),window.clearTimeout(e))},setInterval:(e,t)=>{if(r)return 0;let n=window.setInterval(()=>!r&&e(),t);return l.add(n),n},clearInterval:e=>{e!==void 0&&(l.delete(e),window.clearInterval(e))}},g=new ResizeObserver(()=>{let e=new Event(`resize`);u.forEach(t=>t(e))});g.observe(n);try{e(h)}catch(e){console.error(`Radiant shader failed to start`,e)}return()=>{r=!0,g.disconnect(),s.forEach(e=>window.cancelAnimationFrame(e)),c.forEach(e=>window.clearTimeout(e)),l.forEach(e=>window.clearInterval(e)),i.forEach(({target:e,type:t,fn:n,opts:r})=>e.removeEventListener(t,n,r)),d.forEach(e=>e.getExtension(`WEBGL_lose_context`)?.loseContext())}}function c(e){let{window:t,document:n,requestAnimationFrame:r,cancelAnimationFrame:i,setTimeout:a,clearTimeout:o,setInterval:s,clearInterval:c}=e;(function(){var e=n.getElementById(`canvas`),i=t.matchMedia(`(prefers-reduced-motion: reduce)`).matches,a=new URLSearchParams(t.location.search),o=parseFloat(a.get(`p`))||1,s=e.getContext(`webgl`,{alpha:!0,antialias:!1,preserveDrawingBuffer:!1});if(!s)return;var c=`attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }`,l=`precision highp float;
uniform float u_time;
uniform vec2 u_res;
uniform float u_waveSpeed;
uniform float u_lineCount;
uniform vec2 u_mouse;

#define S smoothstep
#define PI 3.14159265

// ── Hash for noise ──
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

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

// Rotate 2D
vec2 rot(vec2 p, float a) {
  float c = cos(a), s = sin(a);
  return vec2(p.x * c - p.y * s, p.x * s + p.y * c);
}

// Analytical dipole field line distance.
// Field lines satisfy: r = R_k * sin^2(theta) in polar coords.
// For a pixel at (r, theta), the field line passing through it has R = r / sin^2(theta).
// We quantize R into discrete lines and measure how far this pixel is from the nearest one.
float fieldLineGlow(vec2 lp, float numLines, float t) {
  float r = length(lp);
  if (r < 0.01) return 0.0;
  float theta = atan(abs(lp.y), lp.x);

  // Avoid singularity at theta=0 and theta=PI
  float sinT = sin(theta);
  if (sinT < 0.05) return 0.0;

  // The field line constant for this pixel
  float R = r / (sinT * sinT);

  // Quantize into discrete field lines
  float spacing = 0.8 / numLines;
  float lineIdx = R / spacing;
  float nearest = floor(lineIdx + 0.5) * spacing;

  // Distance in R-space, convert to approximate screen distance
  float dR = abs(R - nearest);
  // dr/dR at this theta: dr = sin^2(theta) * dR
  float screenDist = dR * sinT * sinT;

  // Silk-style glow: thin bright core with edge fade
  float lw = 0.06 * S(0.05, 0.5, r);
  float l = S(lw, 0.0, screenDist - 0.004);

  // Fade at extremities
  float fade = S(0.9, 0.2, r) * S(0.0, 0.05, sinT);

  // Energy pulse flowing along the field lines (theta = path parameter)
  float pulse = pow(sin(theta * 3.0 - t * 1.5) * 0.5 + 0.5, 3.0);
  float brightness = 0.4 + pulse * 0.6;

  return l * fade * brightness;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * u_res.xy) / u_res.y;
  float t = u_time * u_waveSpeed;

  // Poles — mouse rotates the dipole axis
  float poleAngle = 0.0;
  if (u_mouse.x > 0.0) {
    vec2 mUV = (u_mouse - 0.5 * u_res.xy) / u_res.y;
    poleAngle = atan(mUV.y, mUV.x);
  }
  vec2 pole1 = vec2(cos(poleAngle), sin(poleAngle)) * -0.3;
  vec2 pole2 = vec2(cos(poleAngle), sin(poleAngle)) * 0.3;
  vec2 center = vec2(0.0);
  vec2 axis = normalize(pole2 - pole1);

  // Transform uv into dipole-local coords (axis-aligned)
  vec2 lp = uv - center;
  lp = vec2(dot(lp, axis), dot(lp, vec2(-axis.y, axis.x)));

  // Noise perturbation
  float n = noise(vec2(lp.x * 3.0, t * 0.1)) * 0.01;
  lp += vec2(n, n * 0.5);

  float numLines = u_lineCount;

  // Compute glow for both halves of the dipole (y>0 and y<0)
  // Upper half
  float glow1 = fieldLineGlow(lp, numLines, t);
  // Lower half (mirror)
  float glow2 = fieldLineGlow(vec2(lp.x, -lp.y), numLines, t);
  float glow = max(glow1, glow2);


  // Color: warm amber gradient based on position
  float r = length(uv);
  float angle = atan(lp.y, lp.x) / PI;
  vec3 lineCol = vec3(
    0.35 + abs(angle) * 0.55,
    0.25 + abs(angle) * 0.3,
    0.3 + (1.0 - abs(angle)) * 0.1
  );

  vec3 col = glow * lineCol;

  // Subtle glow at poles
  float g1 = 0.006 / (length(uv - pole1) + 0.01);
  float g2 = 0.006 / (length(uv - pole2) + 0.01);
  col += vec3(0.9, 0.6, 0.3) * (g1 + g2) * 0.12;

  // ── Vignette ──
  float vig = 1.0 - dot(uv, uv) * 0.4;
  col *= max(vig, 0.0);

  gl_FragColor = vec4(col, 1.0);
}`;function u(e,t){var n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),s.getShaderParameter(n,s.COMPILE_STATUS)||console.error(`Shader compile error:`,s.getShaderInfoLog(n)),n}var d=s.createProgram();s.attachShader(d,u(s.VERTEX_SHADER,c)),s.attachShader(d,u(s.FRAGMENT_SHADER,l)),s.linkProgram(d),s.getProgramParameter(d,s.LINK_STATUS)||console.error(`Program link error:`,s.getProgramInfoLog(d)),s.useProgram(d);var f=s.createBuffer();s.bindBuffer(s.ARRAY_BUFFER,f),s.bufferData(s.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),s.STATIC_DRAW);var p=s.getAttribLocation(d,`a_pos`);s.enableVertexAttribArray(p),s.vertexAttribPointer(p,2,s.FLOAT,!1,0,0);var m=s.getUniformLocation(d,`u_time`),h=s.getUniformLocation(d,`u_res`),g=s.getUniformLocation(d,`u_waveSpeed`),_=s.getUniformLocation(d,`u_lineCount`),v=s.getUniformLocation(d,`u_mouse`),y=-1,b=-1;e.addEventListener(`mousemove`,function(t){y=t.clientX*C,b=(e.clientHeight-t.clientY)*C}),e.addEventListener(`mouseleave`,function(){y=-1,b=-1}),e.addEventListener(`touchstart`,function(t){t.preventDefault();var n=t.touches[0];y=n.clientX*C,b=(e.clientHeight-n.clientY)*C},{passive:!1}),e.addEventListener(`touchmove`,function(t){t.preventDefault();var n=t.touches[0];y=n.clientX*C,b=(e.clientHeight-n.clientY)*C},{passive:!1}),e.addEventListener(`touchend`,function(){y=-1,b=-1});var x=1,S=8,C=Math.min(t.devicePixelRatio||1,2)*o,w=!0,T=!0;function E(){w=!1;var t=Math.round(e.clientWidth*C),n=Math.round(e.clientHeight*C);(e.width!==t||e.height!==n)&&(e.width=t,e.height=n,s.viewport(0,0,t,n),s.uniform2f(h,e.width,e.height))}function D(e){T&&(w&&E(),s.uniform1f(m,i?0:e*.001),s.uniform1f(g,x),s.uniform1f(_,S),s.uniform2f(v,y,b),s.drawArrays(s.TRIANGLES,0,3)),r(D)}t.addEventListener(`resize`,function(){w=!0}),E(),r(D),n.addEventListener(`visibilitychange`,function(){T=!n.hidden}),t.addEventListener(`message`,function(e){if(e.data&&e.data.type===`param`)switch(e.data.name){case`WAVE_SPEED`:x=e.data.value;break;case`LINE_COUNT`:S=e.data.value}})})()}var l=e();function u({className:e,children:t}){let n=(0,i.useRef)(null),a=(0,i.useRef)(null),[o,u]=(0,i.useState)(!1);return(0,i.useEffect)(()=>{let e=n.current;if(!e)return;if(typeof IntersectionObserver>`u`)return u(!0);let t=new IntersectionObserver(([e])=>u(e.isIntersecting));return t.observe(e),()=>t.disconnect()},[]),(0,i.useEffect)(()=>{if(o&&a.current&&n.current)return s(c,a.current,n.current)},[o]),(0,l.jsxs)(`div`,{ref:n,className:r(`relative overflow-hidden`,e),style:{background:`#0a0a0a`},children:[o?(0,l.jsx)(`canvas`,{ref:a,className:`absolute inset-0 block h-full w-full`}):null,t?(0,l.jsx)(`div`,{className:`relative h-full`,children:t}):null]})}function d(){return(0,l.jsx)(u,{className:`h-[200px] w-[360px] rounded-xl`})}export{d as default};