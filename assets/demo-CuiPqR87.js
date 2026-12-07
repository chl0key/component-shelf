import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";var i=t(n(),1),a=/^(mouse|pointer|touch|click|dblclick|wheel|contextmenu)/;function o(e,t){let n=t.getBoundingClientRect(),r=e=>({identifier:e.identifier,force:e.force,clientX:e.clientX-n.left,clientY:e.clientY-n.top,pageX:e.clientX-n.left,pageY:e.clientY-n.top,screenX:e.clientX-n.left,screenY:e.clientY-n.top}),i=e=>e?Array.from(e).map(r):[];return new Proxy(e,{get(e,t){let r=e;switch(t){case`clientX`:case`pageX`:case`x`:case`screenX`:case`offsetX`:return r.clientX-n.left;case`clientY`:case`pageY`:case`y`:case`screenY`:case`offsetY`:return r.clientY-n.top;case`touches`:return i(r.touches);case`changedTouches`:return i(r.changedTouches);case`targetTouches`:return i(r.targetTouches)}let a=Reflect.get(e,t,e);return typeof a==`function`?a.bind(e):a}})}function s(e,t,n){let r=!1,i=[],s=new Set,c=new Set,l=new Set,u=[],d=[],f=t.addEventListener.bind(t),p=(e,n,r,s)=>{if(n===`message`)return;if(e===window&&n===`resize`){u.push(r);return}let c=a.test(n)?e=>r(o(e,t)):e=>r(e);e===t?f(n,c,s):e.addEventListener(n,c,s),i.push({target:e,type:n,fn:c,opts:s})};t.addEventListener=((e,n,r)=>{if(typeof n!=`function`)return f(e,n,r);p(t,e,n,r)});let m=t.getContext.bind(t);t.getContext=((e,t)=>{let n=m(e,t);return n&&(e===`webgl`||e===`webgl2`||e===`experimental-webgl`)&&d.push(n),n});let h={window:{get innerWidth(){return n.clientWidth},get innerHeight(){return n.clientHeight},get devicePixelRatio(){return Math.min(window.devicePixelRatio||1,2)},matchMedia:e=>window.matchMedia(e),location:{search:``,hash:``,href:``},performance:window.performance,addEventListener:(e,t,n)=>p(window,e,t,n),removeEventListener:()=>{},getComputedStyle:e=>window.getComputedStyle(e)},document:{getElementById:e=>e===`canvas`?t:n.querySelector(`#${e}`),querySelector:e=>/canvas/.test(e)?t:n.querySelector(e),createElement:e=>document.createElement(e),get hidden(){return document.hidden},get body(){return n},get documentElement(){return n},addEventListener:(e,t,n)=>p(document,e,t,n),removeEventListener:()=>{}},requestAnimationFrame:e=>{if(r)return 0;let t=window.requestAnimationFrame(n=>{s.delete(t),r||e(n)});return s.add(t),t},cancelAnimationFrame:e=>{s.delete(e),window.cancelAnimationFrame(e)},setTimeout:(e,t)=>{if(r)return 0;let n=window.setTimeout(()=>{c.delete(n),r||e()},t);return c.add(n),n},clearTimeout:e=>{e!==void 0&&(c.delete(e),window.clearTimeout(e))},setInterval:(e,t)=>{if(r)return 0;let n=window.setInterval(()=>!r&&e(),t);return l.add(n),n},clearInterval:e=>{e!==void 0&&(l.delete(e),window.clearInterval(e))}},g=new ResizeObserver(()=>{let e=new Event(`resize`);u.forEach(t=>t(e))});g.observe(n);try{e(h)}catch(e){console.error(`Radiant shader failed to start`,e)}return()=>{r=!0,g.disconnect(),s.forEach(e=>window.cancelAnimationFrame(e)),c.forEach(e=>window.clearTimeout(e)),l.forEach(e=>window.clearInterval(e)),i.forEach(({target:e,type:t,fn:n,opts:r})=>e.removeEventListener(t,n,r)),d.forEach(e=>e.getExtension(`WEBGL_lose_context`)?.loseContext())}}function c(e){let{window:t,document:n,requestAnimationFrame:r,cancelAnimationFrame:i,setTimeout:a,clearTimeout:o,setInterval:s,clearInterval:c}=e;(function(){var e=n.getElementById(`canvas`),i=t.matchMedia(`(prefers-reduced-motion: reduce)`).matches,a=new URLSearchParams(t.location.search),o=parseFloat(a.get(`p`))||1,s=e.getContext(`webgl`,{alpha:!1,antialias:!1,preserveDrawingBuffer:!1});if(!s)return;var c=1,l=.5,u=.5,d=.5,f=!1,p=.5,m=.5,h=Math.min(t.devicePixelRatio||1,2),g=!0,_,v,y=`attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}`,b=`precision highp float;
varying vec2 v_uv;
uniform sampler2D u_prev;
uniform float u_time;
uniform vec2 u_res;
uniform float u_zoomSpeed;
uniform float u_rotSpeed;
uniform vec2 u_mouse;

#define PI 3.14159265359
#define TAU 6.28318530718

// ── Hash ──
float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

// ── SDF primitives ──
float sdHexagon(vec2 p, float r) {
  vec2 q = abs(p);
  return max(q.x - r * 0.866, max(q.x * 0.5 + q.y * 0.866 - r * 0.866, q.y - r * 0.5));
}

float sdTriangle(vec2 p, float r) {
  float k = sqrt(3.0);
  p.x = abs(p.x) - r;
  p.y = p.y + r / k;
  if (p.x + k * p.y > 0.0) p = vec2(p.x - k * p.y, -k * p.x - p.y) / 2.0;
  p.x -= clamp(p.x, -2.0 * r, 0.0);
  return -length(p) * sign(p.y);
}

float sdCircle(vec2 p, float r) {
  return length(p) - r;
}

float sdStar(vec2 p, float r, int n, float m) {
  float an = PI / float(n);
  float en = PI / m;
  vec2 acs = vec2(cos(an), sin(an));
  vec2 ecs = vec2(cos(en), sin(en));
  float bn = mod(atan(p.x, p.y), 2.0 * an) - an;
  p = length(p) * vec2(cos(bn), abs(sin(bn)));
  p -= r * acs;
  p += ecs * clamp(-dot(p, ecs), 0.0, r * acs.y / ecs.y);
  return length(p) * sign(p.x);
}

// ── 2D rotation ──
vec2 rot2(vec2 p, float a) {
  float c = cos(a), s = sin(a);
  return vec2(p.x * c - p.y * s, p.x * s + p.y * c);
}

void main() {
  vec2 uv = v_uv;
  float aspect = u_res.x / u_res.y;
  float t = u_time;

  // ── Mouse offset for tunnel center ──
  vec2 mouseOffset = (u_mouse - 0.5) * 0.15;

  // ── Feedback sampling: zoom in + rotate from previous frame ──
  vec2 center = vec2(0.5) + mouseOffset;
  vec2 fromCenter = uv - center;

  // Correct for aspect ratio when rotating
  fromCenter.x *= aspect;

  // Zoom: scale UV toward center (2-3% per frame, modulated)
  float zoomAmt = 0.02 + 0.008 * sin(t * 0.3);
  zoomAmt *= u_zoomSpeed;
  float zoom = 1.0 - zoomAmt;
  fromCenter *= zoom;

  // Rotation: small rotation per frame
  float rotAmt = 0.008 + 0.004 * sin(t * 0.5);
  rotAmt *= u_rotSpeed;
  // Smoothly alternate rotation direction
  rotAmt *= sin(t * 0.07);
  fromCenter = rot2(fromCenter, rotAmt);

  // Undo aspect correction
  fromCenter.x /= aspect;

  vec2 feedbackUV = fromCenter + center;

  // Sample previous frame with slight color channel offset for chromatic drift
  float chromShift = 0.002;
  vec2 rUV = feedbackUV + vec2(chromShift, 0.0);
  vec2 gUV = feedbackUV;
  vec2 bUV = feedbackUV - vec2(chromShift, 0.0);

  vec3 feedback = vec3(
    texture2D(u_prev, rUV).r,
    texture2D(u_prev, gUV).g,
    texture2D(u_prev, bUV).b
  );

  // ── Color cycling: hue-shift the feedback so older rings drift through colors ──
  // Shift warm amber toward cyan → teal → back to amber over many frames
  float hueShift = 0.012;
  // Rotate RGB channels slightly: approximate hue rotation in RGB space
  // Using a simplified rotation matrix around the (1,1,1) axis
  float cs = cos(hueShift), sn = sin(hueShift);
  float oneThird = 1.0 / 3.0;
  float sqrtThird = 0.57735;
  mat3 hueMatrix = mat3(
    cs + oneThird * (1.0 - cs),          oneThird * (1.0 - cs) - sqrtThird * sn, oneThird * (1.0 - cs) + sqrtThird * sn,
    oneThird * (1.0 - cs) + sqrtThird * sn, cs + oneThird * (1.0 - cs),          oneThird * (1.0 - cs) - sqrtThird * sn,
    oneThird * (1.0 - cs) - sqrtThird * sn, oneThird * (1.0 - cs) + sqrtThird * sn, cs + oneThird * (1.0 - cs)
  );
  feedback = hueMatrix * feedback;

  // ── Decay: darken feedback slightly so it doesn't blow out ──
  feedback *= 0.96;

  // Clamp feedback from areas outside texture
  float inBounds = step(0.0, feedbackUV.x) * step(feedbackUV.x, 1.0) *
                   step(0.0, feedbackUV.y) * step(feedbackUV.y, 1.0);
  feedback *= inBounds;

  // ── Geometric seed shapes at center ──
  // These are composited on top of the feedback each frame
  vec2 seedCenter = vec2(0.5) + mouseOffset * 0.5;
  vec2 sp = uv - seedCenter;
  sp.x *= aspect;

  // Mouse affects seed shape size
  float mouseDist = length(u_mouse - 0.5);
  float seedScale = 0.06 + mouseDist * 0.04;

  // Cycle through shapes over time
  float shapeCycle = mod(t * 0.15, 4.0);
  float shapeBlend = fract(shapeCycle);
  float shapeSmooth = shapeBlend * shapeBlend * (3.0 - 2.0 * shapeBlend);
  int shapeA = int(mod(floor(shapeCycle), 4.0));

  // Rotate the seed shapes slowly
  float seedRot = t * 0.3 * u_rotSpeed;
  vec2 rsp = rot2(sp, seedRot);

  // Pulsing size
  float pulse = seedScale * (0.85 + 0.15 * sin(t * 2.0));

  // Calculate SDFs for different shapes
  float dHex = sdHexagon(rsp, pulse);
  float dTri = sdTriangle(rsp, pulse * 1.3);
  float dCirc = sdCircle(rsp, pulse * 0.7);
  float dStar = sdStar(rsp, pulse * 0.9, 5, 2.5);

  // Blend between current and next shape
  float d1, d2;
  if (shapeA == 0) { d1 = dHex; d2 = dTri; }
  else if (shapeA == 1) { d1 = dTri; d2 = dCirc; }
  else if (shapeA == 2) { d1 = dCirc; d2 = dStar; }
  else { d1 = dStar; d2 = dHex; }
  float d = mix(d1, d2, shapeSmooth);

  // Sharp shape edge with slight glow
  float shape = 1.0 - smoothstep(-0.003, 0.003, d);
  float shapeGlow = 1.0 - smoothstep(0.0, 0.025, d);

  // ── Secondary ring shapes at larger radius ──
  float ringRadius = pulse * 2.8 + 0.02 * sin(t * 1.5);
  float ringThickness = 0.004 + 0.002 * sin(t * 3.0);
  float ringDist = abs(length(rsp) - ringRadius);
  float ring = 1.0 - smoothstep(0.0, ringThickness, ringDist);

  // Second ring
  float ring2Radius = pulse * 4.5;
  float ring2Dist = abs(length(rsp) - ring2Radius);
  float ring2 = 1.0 - smoothstep(0.0, ringThickness * 0.5, ring2Dist);

  // ── Rotating dot pattern around center ──
  float dotAngle = atan(sp.y, sp.x) + t * 0.5;
  float dotRadius = length(sp);
  float numDots = 6.0;
  float dotPattern = step(0.95, cos(dotAngle * numDots) * 0.5 + 0.5) *
                     step(0.03, dotRadius) * step(dotRadius, 0.05);

  // ── Seed colors: warm amber/cyan holographic palette ──
  // Main shape: bright warm amber core
  vec3 seedColor = vec3(0.95, 0.65, 0.25) * shape;
  // Shape glow: softer amber halo
  seedColor += vec3(0.7, 0.45, 0.15) * shapeGlow * 0.5;
  // Ring: holographic cyan
  seedColor += vec3(0.15, 0.75, 0.85) * ring * 0.8;
  // Second ring: dimmer, shifted color
  seedColor += vec3(0.5, 0.35, 0.65) * ring2 * 0.4;
  // Dot accents
  seedColor += vec3(1.0, 0.85, 0.5) * dotPattern * 0.6;

  // ── Occasional bright flash/burst seed to inject energy ──
  float burstPhase = mod(t * 0.4, 1.0);
  float burst = smoothstep(0.0, 0.05, burstPhase) * smoothstep(0.15, 0.05, burstPhase);
  float burstShape = 1.0 - smoothstep(0.0, pulse * 1.5, length(sp));
  seedColor += vec3(1.0, 0.9, 0.6) * burst * burstShape * 0.5;

  // ── Composite: add seed shapes on top of feedback ──
  vec3 color = feedback + seedColor;

  gl_FragColor = vec4(color, 1.0);
}`,x=`precision highp float;
varying vec2 v_uv;
uniform sampler2D u_scene;
uniform float u_time;
uniform vec2 u_res;

#define PI 3.14159265359

float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

void main() {
  vec2 uv = v_uv;
  float t = u_time;

  vec3 col = texture2D(u_scene, uv).rgb;

  // ── Bloom: 13-tap cross sampling for glow effect ──
  vec2 texel = 1.0 / u_res;
  vec3 bloom = col * 0.2;
  // Horizontal samples
  bloom += texture2D(u_scene, uv + vec2(texel.x * 2.0, 0.0)).rgb * 0.15;
  bloom += texture2D(u_scene, uv - vec2(texel.x * 2.0, 0.0)).rgb * 0.15;
  bloom += texture2D(u_scene, uv + vec2(texel.x * 5.0, 0.0)).rgb * 0.1;
  bloom += texture2D(u_scene, uv - vec2(texel.x * 5.0, 0.0)).rgb * 0.1;
  // Vertical samples
  bloom += texture2D(u_scene, uv + vec2(0.0, texel.y * 2.0)).rgb * 0.15;
  bloom += texture2D(u_scene, uv - vec2(0.0, texel.y * 2.0)).rgb * 0.15;
  bloom += texture2D(u_scene, uv + vec2(0.0, texel.y * 5.0)).rgb * 0.1;
  bloom += texture2D(u_scene, uv - vec2(0.0, texel.y * 5.0)).rgb * 0.1;
  // Diagonal samples for rounder glow
  bloom += texture2D(u_scene, uv + texel * 3.5).rgb * 0.08;
  bloom += texture2D(u_scene, uv - texel * 3.5).rgb * 0.08;
  bloom += texture2D(u_scene, uv + vec2(texel.x, -texel.y) * 3.5).rgb * 0.08;
  bloom += texture2D(u_scene, uv + vec2(-texel.x, texel.y) * 3.5).rgb * 0.08;
  bloom /= 1.52;

  // Add bloom (only the bright excess)
  vec3 bloomExcess = max(bloom - 0.25, 0.0);
  col += bloomExcess * 0.5;

  // ── Scanlines: horizontal lines scrolling at different rate ──
  float scanY = gl_FragCoord.y;

  // Fine scanlines — subtle CRT effect
  float fineScan = sin(scanY * PI * 0.5) * 0.5 + 0.5;
  fineScan = pow(fineScan, 2.0);
  float scanDarken = mix(0.75, 1.0, fineScan);

  // Scrolling broad scan band
  float scrollScan = sin((scanY * 0.02 + t * 15.0) * 0.5) * 0.5 + 0.5;
  scrollScan = smoothstep(0.3, 0.7, scrollScan);
  scanDarken *= mix(0.85, 1.0, scrollScan);

  // Bright sweep line
  float sweepPos = mod(t * 50.0, u_res.y * 1.5) - u_res.y * 0.25;
  float sweep = exp(-abs(scanY - sweepPos) * 0.06) * 0.25;

  col *= scanDarken;
  col += vec3(0.4, 0.65, 0.75) * sweep;

  // ── Vignette: dark edges, bright center ──
  vec2 vigUV = uv * 2.0 - 1.0;
  float vig = 1.0 - dot(vigUV * 0.55, vigUV * 0.55);
  vig = clamp(vig, 0.0, 1.0);
  vig = vig * vig;
  col *= 0.2 + vig * 0.8;

  // ── Center glow: bright where seed shapes appear ──
  float centerDist = length(vigUV);
  float centerGlow = exp(-centerDist * centerDist * 2.0) * 0.08;
  col += vec3(0.8, 0.55, 0.25) * centerGlow;

  // ── Film grain ──
  float grain = (hash(gl_FragCoord.xy + fract(t * 43.0) * 1000.0) - 0.5) * 0.04;
  col += grain;

  // ── Tone mapping (Reinhard) ──
  col = col / (1.0 + col * 0.2);

  // ── Gamma ──
  col = pow(max(col, vec3(0.0)), vec3(0.95));

  gl_FragColor = vec4(col, 1.0);
}`;function S(e,t){var n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),s.getShaderParameter(n,s.COMPILE_STATUS)||console.error(`Shader compile error:`,s.getShaderInfoLog(n)),n}function C(e,t){var n=s.createProgram();return s.attachShader(n,S(s.VERTEX_SHADER,e)),s.attachShader(n,S(s.FRAGMENT_SHADER,t)),s.linkProgram(n),s.getProgramParameter(n,s.LINK_STATUS)||console.error(`Program link error:`,s.getProgramInfoLog(n)),n}var w=C(y,b),T=C(y,x),E={prev:s.getUniformLocation(w,`u_prev`),time:s.getUniformLocation(w,`u_time`),res:s.getUniformLocation(w,`u_res`),zoomSpeed:s.getUniformLocation(w,`u_zoomSpeed`),rotSpeed:s.getUniformLocation(w,`u_rotSpeed`),mouse:s.getUniformLocation(w,`u_mouse`)},D={scene:s.getUniformLocation(T,`u_scene`),time:s.getUniformLocation(T,`u_time`),res:s.getUniformLocation(T,`u_res`)},O=s.createBuffer();s.bindBuffer(s.ARRAY_BUFFER,O),s.bufferData(s.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),s.STATIC_DRAW);function k(e){var t=s.getAttribLocation(e,`a_pos`);s.enableVertexAttribArray(t),s.vertexAttribPointer(t,2,s.FLOAT,!1,0,0)}var A,j,M,N;function P(e,t){var n=s.createTexture();s.bindTexture(s.TEXTURE_2D,n),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,e,t,0,s.RGBA,s.UNSIGNED_BYTE,null);var r=s.createFramebuffer();s.bindFramebuffer(s.FRAMEBUFFER,r),s.framebufferTexture2D(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,n,0);var i=s.checkFramebufferStatus(s.FRAMEBUFFER);return i!==s.FRAMEBUFFER_COMPLETE&&console.error(`FBO incomplete:`,i),s.bindFramebuffer(s.FRAMEBUFFER,null),{fbo:r,tex:n}}function F(){var t=1/o;M=Math.round(e.clientWidth*h*t),N=Math.round(e.clientHeight*h*t);var n=1920;if(M>n||N>n){var r=n/Math.max(M,N);M=Math.round(M*r),N=Math.round(N*r)}A&&(s.deleteTexture(A.tex),s.deleteFramebuffer(A.fbo),s.deleteTexture(j.tex),s.deleteFramebuffer(j.fbo)),A=P(M,N),j=P(M,N),s.bindFramebuffer(s.FRAMEBUFFER,A.fbo),s.viewport(0,0,M,N),s.clearColor(0,0,0,1),s.clear(s.COLOR_BUFFER_BIT),s.bindFramebuffer(s.FRAMEBUFFER,j.fbo),s.clear(s.COLOR_BUFFER_BIT),s.bindFramebuffer(s.FRAMEBUFFER,null)}function I(){g=!1;var t=1/o,n=Math.round(e.clientWidth*h*t),r=Math.round(e.clientHeight*h*t);(e.width!==n||e.height!==r)&&(e.width=n,e.height=r,_=n,v=r,F())}I();function L(t,n){return{x:t/e.clientWidth,y:1-n/e.clientHeight}}e.addEventListener(`mousemove`,function(e){var t=L(e.clientX,e.clientY);p=t.x,m=t.y,f=!0}),e.addEventListener(`mouseleave`,function(){f=!1}),e.addEventListener(`touchstart`,function(e){var t=e.touches[0],n=L(t.clientX,t.clientY);p=n.x,m=n.y,f=!0},{passive:!0}),e.addEventListener(`touchmove`,function(e){e.preventDefault();var t=e.touches[0],n=L(t.clientX,t.clientY);p=n.x,m=n.y,f=!0},{passive:!1}),e.addEventListener(`touchend`,function(){f=!1});var R=!0,z=0,B=0;function V(e){if(!R)r(V);else{g&&I(),B||=e,B=e;var t=i?0:e*.001;f?(u+=(p-u)*.06,d+=(m-d)*.06):(u+=(.5-u)*.02,d+=(.5-d)*.02);var n=z===0?A:j,a=z===0?j:A;s.bindFramebuffer(s.FRAMEBUFFER,a.fbo),s.viewport(0,0,M,N),s.useProgram(w),s.bindBuffer(s.ARRAY_BUFFER,O),k(w),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,n.tex),s.uniform1i(E.prev,0),s.uniform1f(E.time,t),s.uniform2f(E.res,M,N),s.uniform1f(E.zoomSpeed,c),s.uniform1f(E.rotSpeed,l),s.uniform2f(E.mouse,u,d),s.drawArrays(s.TRIANGLES,0,3),z=1-z,s.bindFramebuffer(s.FRAMEBUFFER,null),s.viewport(0,0,_,v),s.useProgram(T),s.bindBuffer(s.ARRAY_BUFFER,O),k(T),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,a.tex),s.uniform1i(D.scene,0),s.uniform1f(D.time,t),s.uniform2f(D.res,_,v),s.drawArrays(s.TRIANGLES,0,3),r(V)}}r(V),t.addEventListener(`resize`,function(){g=!0}),n.addEventListener(`visibilitychange`,function(){R=!n.hidden,R&&(B=0)}),t.addEventListener(`message`,function(e){if(e.data&&e.data.type===`param`)switch(e.data.name){case`ZOOM_SPEED`:c=e.data.value;break;case`ROTATION_SPEED`:l=e.data.value}})})()}var l=e();function u({className:e,children:t}){let n=(0,i.useRef)(null),a=(0,i.useRef)(null),[o,u]=(0,i.useState)(!1);return(0,i.useEffect)(()=>{let e=n.current;if(!e)return;if(typeof IntersectionObserver>`u`)return u(!0);let t=new IntersectionObserver(([e])=>u(e.isIntersecting));return t.observe(e),()=>t.disconnect()},[]),(0,i.useEffect)(()=>{if(o&&a.current&&n.current)return s(c,a.current,n.current)},[o]),(0,l.jsxs)(`div`,{ref:n,className:r(`relative overflow-hidden`,e),style:{background:`#0a0a0a`},children:[o?(0,l.jsx)(`canvas`,{ref:a,className:`absolute inset-0 block h-full w-full`}):null,t?(0,l.jsx)(`div`,{className:`relative h-full`,children:t}):null]})}function d(){return(0,l.jsx)(u,{className:`h-[200px] w-[360px] rounded-xl`})}export{d as default};