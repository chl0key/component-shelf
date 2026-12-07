import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";var i=t(n(),1),a=/^(mouse|pointer|touch|click|dblclick|wheel|contextmenu)/;function o(e,t){let n=t.getBoundingClientRect(),r=e=>({identifier:e.identifier,force:e.force,clientX:e.clientX-n.left,clientY:e.clientY-n.top,pageX:e.clientX-n.left,pageY:e.clientY-n.top,screenX:e.clientX-n.left,screenY:e.clientY-n.top}),i=e=>e?Array.from(e).map(r):[];return new Proxy(e,{get(e,t){let r=e;switch(t){case`clientX`:case`pageX`:case`x`:case`screenX`:case`offsetX`:return r.clientX-n.left;case`clientY`:case`pageY`:case`y`:case`screenY`:case`offsetY`:return r.clientY-n.top;case`touches`:return i(r.touches);case`changedTouches`:return i(r.changedTouches);case`targetTouches`:return i(r.targetTouches)}let a=Reflect.get(e,t,e);return typeof a==`function`?a.bind(e):a}})}function s(e,t,n){let r=!1,i=[],s=new Set,c=new Set,l=new Set,u=[],d=[],f=t.addEventListener.bind(t),p=(e,n,r,s)=>{if(n===`message`)return;if(e===window&&n===`resize`){u.push(r);return}let c=a.test(n)?e=>r(o(e,t)):e=>r(e);e===t?f(n,c,s):e.addEventListener(n,c,s),i.push({target:e,type:n,fn:c,opts:s})};t.addEventListener=((e,n,r)=>{if(typeof n!=`function`)return f(e,n,r);p(t,e,n,r)});let m=t.getContext.bind(t);t.getContext=((e,t)=>{let n=m(e,t);return n&&(e===`webgl`||e===`webgl2`||e===`experimental-webgl`)&&d.push(n),n});let h={window:{get innerWidth(){return n.clientWidth},get innerHeight(){return n.clientHeight},get devicePixelRatio(){return Math.min(window.devicePixelRatio||1,2)},matchMedia:e=>window.matchMedia(e),location:{search:``,hash:``,href:``},performance:window.performance,addEventListener:(e,t,n)=>p(window,e,t,n),removeEventListener:()=>{},getComputedStyle:e=>window.getComputedStyle(e)},document:{getElementById:e=>e===`canvas`?t:n.querySelector(`#${e}`),querySelector:e=>/canvas/.test(e)?t:n.querySelector(e),createElement:e=>document.createElement(e),get hidden(){return document.hidden},get body(){return n},get documentElement(){return n},addEventListener:(e,t,n)=>p(document,e,t,n),removeEventListener:()=>{}},requestAnimationFrame:e=>{if(r)return 0;let t=window.requestAnimationFrame(n=>{s.delete(t),r||e(n)});return s.add(t),t},cancelAnimationFrame:e=>{s.delete(e),window.cancelAnimationFrame(e)},setTimeout:(e,t)=>{if(r)return 0;let n=window.setTimeout(()=>{c.delete(n),r||e()},t);return c.add(n),n},clearTimeout:e=>{e!==void 0&&(c.delete(e),window.clearTimeout(e))},setInterval:(e,t)=>{if(r)return 0;let n=window.setInterval(()=>!r&&e(),t);return l.add(n),n},clearInterval:e=>{e!==void 0&&(l.delete(e),window.clearInterval(e))}},g=new ResizeObserver(()=>{let e=new Event(`resize`);u.forEach(t=>t(e))});g.observe(n);try{e(h)}catch(e){console.error(`Radiant shader failed to start`,e)}return()=>{r=!0,g.disconnect(),s.forEach(e=>window.cancelAnimationFrame(e)),c.forEach(e=>window.clearTimeout(e)),l.forEach(e=>window.clearInterval(e)),i.forEach(({target:e,type:t,fn:n,opts:r})=>e.removeEventListener(t,n,r)),d.forEach(e=>e.getExtension(`WEBGL_lose_context`)?.loseContext())}}function c(e){let{window:t,document:n,requestAnimationFrame:r,cancelAnimationFrame:i,setTimeout:a,clearTimeout:o,setInterval:s,clearInterval:c}=e;(function(){var e=n.getElementById(`canvas`),i=t.matchMedia(`(prefers-reduced-motion: reduce)`).matches,a=new URLSearchParams(t.location.search),o=parseFloat(a.get(`p`))||1,s=e.getContext(`webgl`,{alpha:!0,antialias:!1,preserveDrawingBuffer:!1});if(!s)return;var c=`attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }`,l=`precision highp float;
uniform float u_time;
uniform vec2 u_res;
uniform float u_waveSpeed;
uniform float u_lineCount;
uniform float u_amplitude;
uniform float u_rotation;
uniform vec2 u_mouse;
uniform float u_dragAngle;

// ── Hash for noise ──
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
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

#define S smoothstep

mat2 rot2(float a) { float c=cos(a),s=sin(a); return mat2(c,-s,s,c); }

// ── Single vertical curtain line ──
vec3 curtainLine(vec2 uv, float speed, float freq, vec3 c, float t) {
  // Sine displacement on x based on y position (vertical flow)
  uv.x += S(1.0, 0.0, abs(uv.y)) * sin(t * speed + uv.y * freq) * 0.2;
  float lw = 0.06 * S(0.2, 0.9, abs(uv.y));
  float l = S(max(lw, 1e-4), 0.0, abs(uv.x) - 0.004);
  // Edge fade top/bottom instead of left/right
  float fade = S(1.0, 0.3, abs(uv.y));
  return l * c * fade;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * u_res.xy) / u_res.y;
  uv = rot2(u_dragAngle + u_rotation) * uv;
  // Base from sliders, mouse modifies on top
  float mouseAmp = u_amplitude;
  float mouseFreq = 1.0;
  if (u_mouse.x > 0.0) {
    vec2 mUV = u_mouse / u_res;
    mouseAmp *= 0.3 + mUV.y * 1.4;
    mouseFreq = 0.5 + mUV.x * 1.0;
  }
  float t = u_time * u_waveSpeed;
  int lineCount = int(u_lineCount);

  vec3 col = vec3(0.0);

  for (int i = 0; i < 12; i++) {
    if (i >= lineCount) break;
    float fi = float(i);
    float frac = fi / max(u_lineCount - 1.0, 1.0);

    float speed = (0.6 + frac * 0.5) * mouseFreq;
    float freq = (4.0 + frac * 2.0) * mouseAmp;

    // Color: warm amber at base (bottom), cool teal at top
    vec3 warmAmber = vec3(0.85, 0.55, 0.25);
    vec3 coolTeal = vec3(0.2, 0.6, 0.65);
    // Blend per-line from amber to teal
    vec3 lineCol = mix(warmAmber, coolTeal, frac) * (0.5 + frac * 0.5);

    // Also blend per-pixel based on vertical position
    float yBlend = S(-0.4, 0.5, uv.y);
    vec3 pixelCol = mix(warmAmber, coolTeal, yBlend) * (0.4 + frac * 0.6);
    lineCol = mix(lineCol, pixelCol, 0.6);

    // Slow lateral drift
    float drift = sin(t * 0.15 + fi * 1.3) * 0.03;

    float nOff = noise(vec2(uv.y * 2.0 + fi * 3.7, t * 0.1 + fi)) * 0.015;

    col += curtainLine(uv + vec2(nOff + drift, 0.0), speed, freq, lineCol, t);
  }

  // ── Vignette ──
  float vig = 1.0 - dot(uv, uv) * 0.4;
  col *= max(vig, 0.0);

  gl_FragColor = vec4(col, 1.0);
}`;function u(e,t){var n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),s.getShaderParameter(n,s.COMPILE_STATUS)||console.error(`Shader compile error:`,s.getShaderInfoLog(n)),n}var d=s.createProgram();s.attachShader(d,u(s.VERTEX_SHADER,c)),s.attachShader(d,u(s.FRAGMENT_SHADER,l)),s.linkProgram(d),s.getProgramParameter(d,s.LINK_STATUS)||console.error(`Program link error:`,s.getProgramInfoLog(d)),s.useProgram(d);var f=s.createBuffer();s.bindBuffer(s.ARRAY_BUFFER,f),s.bufferData(s.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),s.STATIC_DRAW);var p=s.getAttribLocation(d,`a_pos`);s.enableVertexAttribArray(p),s.vertexAttribPointer(p,2,s.FLOAT,!1,0,0);var m=s.getUniformLocation(d,`u_time`),h=s.getUniformLocation(d,`u_res`),g=s.getUniformLocation(d,`u_waveSpeed`),_=s.getUniformLocation(d,`u_lineCount`),v=s.getUniformLocation(d,`u_amplitude`),y=s.getUniformLocation(d,`u_rotation`),b=s.getUniformLocation(d,`u_mouse`),x=s.getUniformLocation(d,`u_dragAngle`),S=-1,C=-1,w=0,T=!1,E=0,D=1,O=6,k=1,A=0,j=Math.min(t.devicePixelRatio||1,2)*o,M=!0,N=!0;function P(){M=!1;var t=Math.round(e.clientWidth*j),n=Math.round(e.clientHeight*j);(e.width!==t||e.height!==n)&&(e.width=t,e.height=n,s.viewport(0,0,t,n),s.uniform2f(h,e.width,e.height))}function F(e){N&&(M&&P(),s.uniform1f(m,i?0:e*.001),s.uniform1f(g,D),s.uniform1f(_,O),s.uniform1f(v,k),s.uniform1f(y,A),s.uniform2f(b,S,C),s.uniform1f(x,w),s.drawArrays(s.TRIANGLES,0,3)),r(F)}t.addEventListener(`resize`,function(){M=!0}),P(),r(F),e.addEventListener(`mousedown`,function(e){T=!0,E=e.clientX}),e.addEventListener(`mousemove`,function(t){S=t.clientX*j,C=(e.clientHeight-t.clientY)*j,T&&(w+=(t.clientX-E)*.004,E=t.clientX)}),e.addEventListener(`mouseup`,function(){T=!1}),e.addEventListener(`mouseleave`,function(){S=-1,C=-1,T=!1}),e.addEventListener(`touchstart`,function(t){t.preventDefault(),T=!0;var n=t.touches[0];E=n.clientX,S=n.clientX*j,C=(e.clientHeight-n.clientY)*j},{passive:!1}),e.addEventListener(`touchmove`,function(t){t.preventDefault();var n=t.touches[0];S=n.clientX*j,C=(e.clientHeight-n.clientY)*j,T&&(w+=(n.clientX-E)*.004,E=n.clientX)},{passive:!1}),e.addEventListener(`touchend`,function(){T=!1}),e.addEventListener(`touchend`,function(){S=-1,C=-1}),n.addEventListener(`visibilitychange`,function(){N=!n.hidden}),t.addEventListener(`message`,function(e){if(e.data&&e.data.type===`param`)switch(e.data.name){case`WAVE_SPEED`:D=e.data.value;break;case`LINE_COUNT`:O=e.data.value;break;case`AMPLITUDE`:k=e.data.value;break;case`ROTATION`:A=e.data.value}})})()}var l=e();function u({className:e,children:t}){let n=(0,i.useRef)(null),a=(0,i.useRef)(null),[o,u]=(0,i.useState)(!1);return(0,i.useEffect)(()=>{let e=n.current;if(!e)return;if(typeof IntersectionObserver>`u`)return u(!0);let t=new IntersectionObserver(([e])=>u(e.isIntersecting));return t.observe(e),()=>t.disconnect()},[]),(0,i.useEffect)(()=>{if(o&&a.current&&n.current)return s(c,a.current,n.current)},[o]),(0,l.jsxs)(`div`,{ref:n,className:r(`relative overflow-hidden`,e),style:{background:`#0a0a0a`},children:[o?(0,l.jsx)(`canvas`,{ref:a,className:`absolute inset-0 block h-full w-full`}):null,t?(0,l.jsx)(`div`,{className:`relative h-full`,children:t}):null]})}function d(){return(0,l.jsx)(u,{className:`h-[200px] w-[360px] rounded-xl`})}export{d as default};