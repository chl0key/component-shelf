import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";var i=t(n(),1),a=/^(mouse|pointer|touch|click|dblclick|wheel|contextmenu)/;function o(e,t){let n=t.getBoundingClientRect(),r=e=>({identifier:e.identifier,force:e.force,clientX:e.clientX-n.left,clientY:e.clientY-n.top,pageX:e.clientX-n.left,pageY:e.clientY-n.top,screenX:e.clientX-n.left,screenY:e.clientY-n.top}),i=e=>e?Array.from(e).map(r):[];return new Proxy(e,{get(e,t){let r=e;switch(t){case`clientX`:case`pageX`:case`x`:case`screenX`:case`offsetX`:return r.clientX-n.left;case`clientY`:case`pageY`:case`y`:case`screenY`:case`offsetY`:return r.clientY-n.top;case`touches`:return i(r.touches);case`changedTouches`:return i(r.changedTouches);case`targetTouches`:return i(r.targetTouches)}let a=Reflect.get(e,t,e);return typeof a==`function`?a.bind(e):a}})}function s(e,t,n){let r=!1,i=[],s=new Set,c=new Set,l=new Set,u=[],d=[],f=t.addEventListener.bind(t),p=(e,n,r,s)=>{if(n===`message`)return;if(e===window&&n===`resize`){u.push(r);return}let c=a.test(n)?e=>r(o(e,t)):e=>r(e);e===t?f(n,c,s):e.addEventListener(n,c,s),i.push({target:e,type:n,fn:c,opts:s})};t.addEventListener=((e,n,r)=>{if(typeof n!=`function`)return f(e,n,r);p(t,e,n,r)});let m=t.getContext.bind(t);t.getContext=((e,t)=>{let n=m(e,t);return n&&(e===`webgl`||e===`webgl2`||e===`experimental-webgl`)&&d.push(n),n});let h={window:{get innerWidth(){return n.clientWidth},get innerHeight(){return n.clientHeight},get devicePixelRatio(){return Math.min(window.devicePixelRatio||1,2)},matchMedia:e=>window.matchMedia(e),location:{search:``,hash:``,href:``},performance:window.performance,addEventListener:(e,t,n)=>p(window,e,t,n),removeEventListener:()=>{},getComputedStyle:e=>window.getComputedStyle(e)},document:{getElementById:e=>e===`canvas`?t:n.querySelector(`#${e}`),querySelector:e=>/canvas/.test(e)?t:n.querySelector(e),createElement:e=>document.createElement(e),get hidden(){return document.hidden},get body(){return n},get documentElement(){return n},addEventListener:(e,t,n)=>p(document,e,t,n),removeEventListener:()=>{}},requestAnimationFrame:e=>{if(r)return 0;let t=window.requestAnimationFrame(n=>{s.delete(t),r||e(n)});return s.add(t),t},cancelAnimationFrame:e=>{s.delete(e),window.cancelAnimationFrame(e)},setTimeout:(e,t)=>{if(r)return 0;let n=window.setTimeout(()=>{c.delete(n),r||e()},t);return c.add(n),n},clearTimeout:e=>{e!==void 0&&(c.delete(e),window.clearTimeout(e))},setInterval:(e,t)=>{if(r)return 0;let n=window.setInterval(()=>!r&&e(),t);return l.add(n),n},clearInterval:e=>{e!==void 0&&(l.delete(e),window.clearInterval(e))}},g=new ResizeObserver(()=>{let e=new Event(`resize`);u.forEach(t=>t(e))});g.observe(n);try{e(h)}catch(e){console.error(`Radiant shader failed to start`,e)}return()=>{r=!0,g.disconnect(),s.forEach(e=>window.cancelAnimationFrame(e)),c.forEach(e=>window.clearTimeout(e)),l.forEach(e=>window.clearInterval(e)),i.forEach(({target:e,type:t,fn:n,opts:r})=>e.removeEventListener(t,n,r)),d.forEach(e=>e.getExtension(`WEBGL_lose_context`)?.loseContext())}}function c(e){let{window:t,document:n,requestAnimationFrame:r,cancelAnimationFrame:i,setTimeout:a,clearTimeout:o,setInterval:s,clearInterval:c}=e;(function(){var e=n.getElementById(`canvas`),i=t.matchMedia(`(prefers-reduced-motion: reduce)`).matches,a=new URLSearchParams(t.location.search),o=parseFloat(a.get(`p`))||1,s=e.getContext(`webgl`,{alpha:!0,antialias:!1,preserveDrawingBuffer:!1});if(!s)return;var c=`attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }`,l=`precision highp float;
uniform float u_time;
uniform vec2 u_res;
uniform float u_symmetry;
uniform float u_patternSpeed;
uniform vec2 u_mouse;

#define PI 3.14159265359
#define TAU 6.28318530718

// ── Rotation matrix ──
mat2 rot(float a) {
  float c = cos(a), s = sin(a);
  return mat2(c, -s, s, c);
}

// ── Hash for pseudo-random values ──
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

// ── Smooth noise ──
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

// ── Kaleidoscope UV folding ──
// Folds the UV space into N symmetric mirror segments
vec2 kaleidoscope(vec2 uv, float segments) {
  float angle = atan(uv.y, uv.x);
  float r = length(uv);
  // Fold into segment
  float segAngle = TAU / segments;
  angle = mod(angle, segAngle);
  // Mirror alternate segments for true kaleidoscope
  angle = abs(angle - segAngle * 0.5);
  return vec2(cos(angle), sin(angle)) * r;
}

// ── Sharp geometric stripe pattern ──
float stripePattern(vec2 p, float t) {
  float s1 = step(0.5, fract(p.x * 3.0 + t * 0.3));
  float s2 = step(0.5, fract(p.y * 4.0 - t * 0.2));
  return s1 * 0.5 + s2 * 0.5;
}

// ── Chevron / herringbone pattern ──
float chevronPattern(vec2 p, float t) {
  float y = p.y + t * 0.15;
  float chevron = abs(fract(p.x * 2.0) - 0.5) * 2.0;
  chevron = abs(fract(chevron + y * 3.0) - 0.5) * 2.0;
  return smoothstep(0.3, 0.35, chevron);
}

// ── Diamond / rhombus pattern ──
float diamondPattern(vec2 p, float t) {
  vec2 q = rot(PI * 0.25) * p;
  float d = abs(fract(q.x * 2.5 + t * 0.1) - 0.5) + abs(fract(q.y * 2.5 - t * 0.08) - 0.5);
  return smoothstep(0.4, 0.42, d);
}

// ── Triangle grid pattern ──
float trianglePattern(vec2 p, float t) {
  vec2 q = p * 3.0;
  q.x += floor(q.y) * 0.5;
  vec2 f = fract(q) - 0.5;
  float tri = abs(f.x) + abs(f.y);
  float anim = sin(t * 0.4 + floor(q.x) * 1.3 + floor(q.y) * 0.7) * 0.15;
  return smoothstep(0.45 + anim, 0.47 + anim, tri);
}

// ── Palette: warm gold, deep amber, bright copper, hot pink ──
vec3 palette(float t, float patIdx) {
  // Five key colors that cycle
  vec3 c0 = vec3(0.85, 0.65, 0.15);  // warm gold
  vec3 c1 = vec3(0.60, 0.30, 0.08);  // deep amber
  vec3 c2 = vec3(0.90, 0.50, 0.18);  // bright copper
  vec3 c3 = vec3(0.92, 0.25, 0.45);  // hot pink
  vec3 c4 = vec3(1.00, 0.78, 0.30);  // bright gold
  
  float phase = fract(t + patIdx * 0.2);
  vec3 col;
  if (phase < 0.2) {
    col = mix(c0, c1, phase / 0.2);
  } else if (phase < 0.4) {
    col = mix(c1, c2, (phase - 0.2) / 0.2);
  } else if (phase < 0.6) {
    col = mix(c2, c3, (phase - 0.4) / 0.2);
  } else if (phase < 0.8) {
    col = mix(c3, c4, (phase - 0.6) / 0.2);
  } else {
    col = mix(c4, c0, (phase - 0.8) / 0.2);
  }
  return col;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - u_res * 0.5) / min(u_res.x, u_res.y);
  float t = u_time * u_patternSpeed;
  float segments = u_symmetry;
  
  // ── Rotation: auto + drag offset ──
  float globalRot = t * 0.12 + u_mouse.x;
  uv = rot(globalRot) * uv;
  
  float r = length(uv);
  
  // ── Apply kaleidoscope folding ──
  vec2 kuv = kaleidoscope(uv, segments);
  
  // ── Animate the pattern space ──
  // Radial zoom that breathes in and out
  float zoomPulse = 1.0 + sin(t * 0.35) * 0.15;
  kuv *= zoomPulse;
  
  // Slowly drift the pattern origin for evolution
  kuv += vec2(t * 0.05, t * 0.03);
  
  // ── Layer 1: Chevron textile pattern ──
  float chev = chevronPattern(kuv * 1.2, t);
  
  // ── Layer 2: Diamond facets ──
  float diam = diamondPattern(kuv * 0.8 + vec2(t * 0.02), t * 1.2);
  
  // ── Layer 3: Stripes (fashion runway stripes) ──
  vec2 stripeUV = rot(t * 0.08) * kuv;
  float stripe = stripePattern(stripeUV * 1.5, t);
  
  // ── Layer 4: Triangle tessellation ──
  float tri = trianglePattern(kuv * 0.9 + vec2(sin(t * 0.2) * 0.3), t);
  
  // ── Morph between patterns over time ──
  // Smoothly crossfade between the four pattern layers
  float morphPhase = fract(t * 0.06);
  float m0 = smoothstep(0.0, 0.1, morphPhase) * smoothstep(0.35, 0.25, morphPhase);
  float m1 = smoothstep(0.2, 0.3, morphPhase) * smoothstep(0.55, 0.45, morphPhase);
  float m2 = smoothstep(0.4, 0.5, morphPhase) * smoothstep(0.75, 0.65, morphPhase);
  float m3 = smoothstep(0.6, 0.7, morphPhase) * smoothstep(0.95, 0.85, morphPhase);
  // Ensure there is always something visible
  float mSum = m0 + m1 + m2 + m3;
  if (mSum < 0.3) {
    m0 = max(m0, 0.3);
    m1 = max(m1, 0.2);
  }
  
  float pattern = chev * m0 + diam * m1 + stripe * m2 + tri * m3;
  // Add a persistent base layer so patterns never fully vanish
  float basePat = diamondPattern(kuv * 1.1, t * 0.7) * 0.35;
  pattern = max(pattern, basePat);
  
  // ── Second kaleidoscope fold at different scale for depth ──
  vec2 kuv2 = kaleidoscope(uv * 1.3, segments + 2.0);
  kuv2 *= 1.0 + sin(t * 0.25) * 0.1;
  kuv2 += vec2(t * 0.03, -t * 0.04);
  float innerPattern = chevronPattern(kuv2, t * 0.8) * 0.4;
  innerPattern += trianglePattern(kuv2 * 1.2, t * 0.6) * 0.3;
  
  // ── Color assignment ──
  // Primary pattern color shifts over time
  float colorPhase = t * 0.04 + r * 0.5;
  vec3 col1 = palette(colorPhase, 0.0);
  vec3 col2 = palette(colorPhase + 0.3, 1.0);
  vec3 col3 = palette(colorPhase + 0.6, 2.0);
  
  // Build the color from pattern layers
  vec3 col = vec3(0.02, 0.015, 0.01); // Dark base
  
  // Primary kaleidoscope pattern
  col = mix(col, col1 * 1.1, pattern * 0.7);
  
  // Inner detail pattern with second color
  col = mix(col, col2, innerPattern * 0.5);
  
  // ── Geometric edge highlights ──
  // Emphasize the fold lines of the kaleidoscope
  float foldAngle = atan(uv.y, uv.x);
  float segAngle = TAU / segments;
  float foldDist = abs(sin(foldAngle * segments * 0.5));
  float foldLine = smoothstep(0.02, 0.0, 1.0 - foldDist) * 0.6;
  // Animate the fold brightness
  foldLine *= 0.5 + 0.5 * sin(t * 0.5 + r * 4.0);
  col += col3 * foldLine;
  
  // ── Radial gradient layers for depth ──
  // Concentric rings that pulse
  float rings = sin(r * 12.0 - t * 1.5) * 0.5 + 0.5;
  rings = smoothstep(0.4, 0.6, rings) * 0.15;
  col += palette(colorPhase + 0.5, 3.0) * rings * (1.0 - r);
  
  // ── Bright center focal point ──
  float centerGlow = exp(-r * r * 8.0);
  vec3 centerColor = mix(
    vec3(1.0, 0.85, 0.45),  // bright gold
    vec3(1.0, 0.55, 0.65),  // warm pink-gold
    sin(t * 0.3) * 0.5 + 0.5
  );
  col += centerColor * centerGlow * 0.7;
  
  // ── Secondary center detail — mandala star ──
  float starAngle = atan(uv.y, uv.x);
  float star = abs(sin(starAngle * segments * 0.5 + t * 0.4));
  star = pow(star, 8.0) * exp(-r * 3.0);
  col += vec3(1.0, 0.9, 0.6) * star * 0.4;
  
  // ── Hot pink accent flashes ──
  // Fashion-bold color pops that appear and disappear
  float pinkFlash = sin(t * 0.7 + r * 6.0) * cos(foldAngle * 3.0 + t * 0.4);
  pinkFlash = pow(max(pinkFlash, 0.0), 6.0) * 0.8;
  col += vec3(0.95, 0.2, 0.5) * pinkFlash * (1.0 - r * 0.5);
  
  // ── Outer fade — mandala dissolves at edges ──
  float edgeFade = smoothstep(0.9, 0.5, r);
  col *= edgeFade;
  
  // ── Subtle noise texture for fabric feel ──
  float tex = noise(gl_FragCoord.xy * 0.5) * 0.04 - 0.02;
  col += tex;
  
  // ── Tone mapping ──
  col = col / (1.0 + col * 0.3);
  
  // ── Warmth push ──
  col = pow(max(col, vec3(0.0)), vec3(0.92, 0.96, 1.06));
  
  // ── Vignette ──
  float vig = 1.0 - dot(uv, uv) * 0.4;
  col *= max(vig, 0.0);
  
  gl_FragColor = vec4(col, 1.0);
}`;function u(e,t){var n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),s.getShaderParameter(n,s.COMPILE_STATUS)||console.error(`Shader compile error:`,s.getShaderInfoLog(n)),n}var d=s.createProgram();s.attachShader(d,u(s.VERTEX_SHADER,c)),s.attachShader(d,u(s.FRAGMENT_SHADER,l)),s.linkProgram(d),s.getProgramParameter(d,s.LINK_STATUS)||console.error(`Program link error:`,s.getProgramInfoLog(d)),s.useProgram(d);var f=s.createBuffer();s.bindBuffer(s.ARRAY_BUFFER,f),s.bufferData(s.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),s.STATIC_DRAW);var p=s.getAttribLocation(d,`a_pos`);s.enableVertexAttribArray(p),s.vertexAttribPointer(p,2,s.FLOAT,!1,0,0);var m=s.getUniformLocation(d,`u_time`),h=s.getUniformLocation(d,`u_res`),g=s.getUniformLocation(d,`u_symmetry`),_=s.getUniformLocation(d,`u_patternSpeed`),v=s.getUniformLocation(d,`u_mouse`),y=0,b=!1,x=0,S=8,C=.5,w=Math.min(t.devicePixelRatio||1,2)*o,T=!0;function E(){T=!1;var t=Math.round(e.clientWidth*w),n=Math.round(e.clientHeight*w);(e.width!==t||e.height!==n)&&(e.width=t,e.height=n,s.viewport(0,0,t,n),s.uniform2f(h,e.width,e.height))}function D(e){T&&E(),s.uniform1f(m,i?0:e*.001),s.uniform1f(g,S),s.uniform1f(_,C),s.uniform2f(v,y,0),s.drawArrays(s.TRIANGLES,0,3),r(D)}t.addEventListener(`resize`,function(){T=!0}),E(),r(D),e.addEventListener(`mousedown`,function(e){b=!0,x=e.clientX}),e.addEventListener(`mousemove`,function(e){b&&(y+=(e.clientX-x)*.005,x=e.clientX)}),e.addEventListener(`mouseup`,function(){b=!1}),e.addEventListener(`touchstart`,function(e){e.preventDefault(),b=!0,x=e.touches[0].clientX},{passive:!1}),e.addEventListener(`touchmove`,function(e){e.preventDefault(),b&&(y+=(e.touches[0].clientX-x)*.005,x=e.touches[0].clientX)},{passive:!1}),e.addEventListener(`touchend`,function(){b=!1}),t.addEventListener(`message`,function(e){if(e.data&&e.data.type===`param`)switch(e.data.name){case`SYMMETRY`:S=e.data.value;break;case`PATTERN_SPEED`:C=e.data.value}})})()}var l=e();function u({className:e,children:t}){let n=(0,i.useRef)(null),a=(0,i.useRef)(null),[o,u]=(0,i.useState)(!1);return(0,i.useEffect)(()=>{let e=n.current;if(!e)return;if(typeof IntersectionObserver>`u`)return u(!0);let t=new IntersectionObserver(([e])=>u(e.isIntersecting));return t.observe(e),()=>t.disconnect()},[]),(0,i.useEffect)(()=>{if(o&&a.current&&n.current)return s(c,a.current,n.current)},[o]),(0,l.jsxs)(`div`,{ref:n,className:r(`relative overflow-hidden`,e),style:{background:`#0a0a0a`},children:[o?(0,l.jsx)(`canvas`,{ref:a,className:`absolute inset-0 block h-full w-full`}):null,t?(0,l.jsx)(`div`,{className:`relative h-full`,children:t}):null]})}function d(){return(0,l.jsx)(u,{className:`h-[200px] w-[360px] rounded-xl`})}export{d as default};