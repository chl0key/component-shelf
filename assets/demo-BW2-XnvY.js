import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";var i=t(n(),1),a=/^(mouse|pointer|touch|click|dblclick|wheel|contextmenu)/;function o(e,t){let n=t.getBoundingClientRect(),r=e=>({identifier:e.identifier,force:e.force,clientX:e.clientX-n.left,clientY:e.clientY-n.top,pageX:e.clientX-n.left,pageY:e.clientY-n.top,screenX:e.clientX-n.left,screenY:e.clientY-n.top}),i=e=>e?Array.from(e).map(r):[];return new Proxy(e,{get(e,t){let r=e;switch(t){case`clientX`:case`pageX`:case`x`:case`screenX`:case`offsetX`:return r.clientX-n.left;case`clientY`:case`pageY`:case`y`:case`screenY`:case`offsetY`:return r.clientY-n.top;case`touches`:return i(r.touches);case`changedTouches`:return i(r.changedTouches);case`targetTouches`:return i(r.targetTouches)}let a=Reflect.get(e,t,e);return typeof a==`function`?a.bind(e):a}})}function s(e,t,n){let r=!1,i=[],s=new Set,c=new Set,l=new Set,u=[],d=[],f=t.addEventListener.bind(t),p=(e,n,r,s)=>{if(n===`message`)return;if(e===window&&n===`resize`){u.push(r);return}let c=a.test(n)?e=>r(o(e,t)):e=>r(e);e===t?f(n,c,s):e.addEventListener(n,c,s),i.push({target:e,type:n,fn:c,opts:s})};t.addEventListener=((e,n,r)=>{if(typeof n!=`function`)return f(e,n,r);p(t,e,n,r)});let m=t.getContext.bind(t);t.getContext=((e,t)=>{let n=m(e,t);return n&&(e===`webgl`||e===`webgl2`||e===`experimental-webgl`)&&d.push(n),n});let h={window:{get innerWidth(){return n.clientWidth},get innerHeight(){return n.clientHeight},get devicePixelRatio(){return Math.min(window.devicePixelRatio||1,2)},matchMedia:e=>window.matchMedia(e),location:{search:``,hash:``,href:``},performance:window.performance,addEventListener:(e,t,n)=>p(window,e,t,n),removeEventListener:()=>{},getComputedStyle:e=>window.getComputedStyle(e)},document:{getElementById:e=>e===`canvas`?t:n.querySelector(`#${e}`),querySelector:e=>/canvas/.test(e)?t:n.querySelector(e),createElement:e=>document.createElement(e),get hidden(){return document.hidden},get body(){return n},get documentElement(){return n},addEventListener:(e,t,n)=>p(document,e,t,n),removeEventListener:()=>{}},requestAnimationFrame:e=>{if(r)return 0;let t=window.requestAnimationFrame(n=>{s.delete(t),r||e(n)});return s.add(t),t},cancelAnimationFrame:e=>{s.delete(e),window.cancelAnimationFrame(e)},setTimeout:(e,t)=>{if(r)return 0;let n=window.setTimeout(()=>{c.delete(n),r||e()},t);return c.add(n),n},clearTimeout:e=>{e!==void 0&&(c.delete(e),window.clearTimeout(e))},setInterval:(e,t)=>{if(r)return 0;let n=window.setInterval(()=>!r&&e(),t);return l.add(n),n},clearInterval:e=>{e!==void 0&&(l.delete(e),window.clearInterval(e))}},g=new ResizeObserver(()=>{let e=new Event(`resize`);u.forEach(t=>t(e))});g.observe(n);try{e(h)}catch(e){console.error(`Radiant shader failed to start`,e)}return()=>{r=!0,g.disconnect(),s.forEach(e=>window.cancelAnimationFrame(e)),c.forEach(e=>window.clearTimeout(e)),l.forEach(e=>window.clearInterval(e)),i.forEach(({target:e,type:t,fn:n,opts:r})=>e.removeEventListener(t,n,r)),d.forEach(e=>e.getExtension(`WEBGL_lose_context`)?.loseContext())}}function c(e){let{window:t,document:n,requestAnimationFrame:r,cancelAnimationFrame:i,setTimeout:a,clearTimeout:o,setInterval:s,clearInterval:c}=e;(function(){var e=n.getElementById(`canvas`),i=t.matchMedia(`(prefers-reduced-motion: reduce)`).matches,a=e.getContext(`webgl`,{alpha:!1,antialias:!1,preserveDrawingBuffer:!1});if(!a)return;var o=.5,s=1,c=`attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }`,l=`precision highp float;
uniform float u_time;
uniform vec2 u_res;
uniform float u_sweep;
uniform float u_intensity;
uniform vec2 u_mouse;

#define PI 3.14159265359

// ── Hash & noise for fog ──
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float hash3(vec3 p) {
  return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453);
}

// ── 3D value noise ──
float noise3d(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float n000 = hash3(i);
  float n100 = hash3(i + vec3(1.0, 0.0, 0.0));
  float n010 = hash3(i + vec3(0.0, 1.0, 0.0));
  float n110 = hash3(i + vec3(1.0, 1.0, 0.0));
  float n001 = hash3(i + vec3(0.0, 0.0, 1.0));
  float n101 = hash3(i + vec3(1.0, 0.0, 1.0));
  float n011 = hash3(i + vec3(0.0, 1.0, 1.0));
  float n111 = hash3(i + vec3(1.0, 1.0, 1.0));
  float nx00 = mix(n000, n100, f.x);
  float nx10 = mix(n010, n110, f.x);
  float nx01 = mix(n001, n101, f.x);
  float nx11 = mix(n011, n111, f.x);
  float nxy0 = mix(nx00, nx10, f.y);
  float nxy1 = mix(nx01, nx11, f.y);
  return mix(nxy0, nxy1, f.z);
}

// ── FBM (4 octaves) ──
float fbm(vec3 p) {
  float v = 0.0;
  float a = 0.5;
  vec3 shift = vec3(100.0);
  for (int i = 0; i < 4; i++) {
    v += a * noise3d(p);
    p = p * 2.0 + shift;
    a *= 0.5;
  }
  return v;
}

// ── Color palette with hue rotation ──
vec3 coneColor(int idx, float hueShift) {
  vec3 col;
  if (idx == 0) col = vec3(1.0, 0.0, 0.5);
  else if (idx == 1) col = vec3(0.5, 0.05, 1.0);
  else if (idx == 2) col = vec3(0.1, 0.35, 1.0);
  else if (idx == 3) col = vec3(0.85, 0.0, 0.85);
  else if (idx == 4) col = vec3(0.15, 0.2, 1.0);
  else col = vec3(0.0, 0.8, 0.95);

  // Apply slow hue rotation
  float angle = hueShift;
  float cosA = cos(angle);
  float sinA = sin(angle);
  // Approximate hue rotation via luminance-preserving rotation
  float lum = dot(col, vec3(0.299, 0.587, 0.114));
  vec3 grey = vec3(lum);
  vec3 diff = col - grey;
  // Rotate in the plane perpendicular to the luminance axis
  vec3 axis1 = normalize(vec3(1.0, -1.0, 0.0));
  vec3 axis2 = normalize(vec3(0.5, 0.5, -1.0));
  float d1 = dot(diff, axis1);
  float d2 = dot(diff, axis2);
  vec3 rotated = grey + axis1 * (d1 * cosA - d2 * sinA) + axis2 * (d1 * sinA + d2 * cosA);
  return clamp(rotated, 0.0, 1.0);
}

void main() {
  // UV: 0..1 range, y=0 at bottom, y=1 at top
  vec2 fragUV = gl_FragCoord.xy / u_res;
  // Aspect-corrected UV centered at (0.5, 1.0) for top-origin cones
  float aspect = u_res.x / u_res.y;
  vec2 uv = fragUV;
  uv.x = (uv.x - 0.5) * aspect;  // centered horizontally, aspect corrected
  // uv.y goes 0 (bottom) to 1 (top)

  float t = u_time * u_sweep;
  float intensity = u_intensity;

  // ── Mouse attraction: bend beams toward cursor ──
  vec2 mouseUV = vec2(-1.0);
  if (u_mouse.x > 0.0) {
    mouseUV = u_mouse / u_res;
    mouseUV.x = (mouseUV.x - 0.5) * aspect;
  }

  // ── Fog base: 3D FBM noise drifting slowly ──
  vec3 fogCoord = vec3(fragUV * 3.0, t * 0.08);
  fogCoord.y -= t * 0.03;  // slow upward drift
  fogCoord.x += t * 0.015; // slight sideways drift
  float fogDensity = fbm(fogCoord);

  // Second fog layer for more detail
  vec3 fogCoord2 = vec3(fragUV * 6.0 + 50.0, t * 0.12);
  fogCoord2.y -= t * 0.05;
  float fogDetail = fbm(fogCoord2);
  float fog = fogDensity * 0.5 + fogDetail * 0.5;
  fog = fog * fog * 1.5;  // boost contrast for visible wisps

  // ── Accumulate light from all cones ──
  vec3 col = vec3(0.0);

  // Bounded hue oscillation (stays in cool/neon range)
  float hueShift = sin(t * 0.07) * 0.2;

  // Global beat pulse (~1.5 second period)
  float globalBeat = pow(abs(sin(t * PI / 1.5)), 8.0) * 0.2;

  // ── Far layer: 3 cones (indices 0-2) ──
  // These are dimmer, move slower, slightly blurred
  for (int i = 0; i < 3; i++) {
    float fi = float(i);

    // Origin spread along top edge
    float originX = (fi - 1.0) * 0.4 * aspect;  // spread across top
    originX += sin(t * 0.07 + fi * 2.5) * 0.1 * aspect;  // slight drift
    vec2 origin = vec2(originX, 1.05);  // just above top edge

    // Sweep angle: smooth sinusoidal, slower for far layer
    float baseAngle = PI * 0.5;  // pointing downward (toward y=0)
    float sweepAmp = 0.4 + fi * 0.1;
    float sweepFreq = 0.3 + fi * 0.11;
    float theta = sin(t * sweepFreq * 0.7 + fi * 1.9) * sweepAmp;

    // Direction of cone center (pointing downward from top)
    vec2 dir = vec2(sin(theta), -cos(theta));

    // Mouse attraction: smoothly bend beam toward cursor
    if (mouseUV.x > -0.5) {
      vec2 toMouse = mouseUV - origin;
      float mouseAngle = atan(toMouse.x, -toMouse.y);
      float attraction = 0.3 / (1.0 + length(toMouse) * 2.0);
      float angleDiff = mouseAngle - theta;
      // Normalize angle diff to [-PI, PI] to prevent wrapping jumps
      angleDiff = mod(angleDiff + PI, PI * 2.0) - PI;
      float blended = theta + angleDiff * attraction;
      dir = vec2(sin(blended), -cos(blended));
    }

    // Vector from origin to current pixel
    vec2 toPixel = uv - origin;

    // Project onto cone axis
    float along = dot(toPixel, dir);

    // Perpendicular distance from cone axis
    float perp = abs(toPixel.x * dir.y - toPixel.y * dir.x);

    // Wide cone for far layer
    float halfWidth = 0.13 + fi * 0.015;
    float coneWidth = halfWidth * max(along, 0.0) + 0.012;

    // Soft gaussian falloff from center
    float inCone = exp(-perp * perp / (coneWidth * coneWidth * 0.55));

    // Only illuminate in front of origin (along > 0)
    inCone *= smoothstep(0.0, 0.08, along);

    // Distance falloff (dimmer farther from source)
    inCone *= exp(-along * along * 0.15);

    // Fog modulation: light scattering through smoke
    float fogMod = 0.25 + fog * 0.75;
    float volumetric = inCone * fogMod;

    // Far layer: reduced brightness and slightly blurred (wider cone)
    float farOpacity = 0.35;

    vec3 coneCol = coneColor(i, hueShift + fi * 0.15);
    col += coneCol * volumetric * farOpacity * intensity * (1.0 + globalBeat);
  }

  // ── Near layer: 3 cones (indices 3-5) ──
  // Brighter, sharper, faster movement
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    int colorIdx = i + 3;

    // Origin spread along top edge, offset from far layer
    float originX = (fi - 1.0) * 0.5 * aspect + 0.15 * aspect;
    originX += sin(t * 0.1 + fi * 3.1 + 1.0) * 0.08 * aspect;
    vec2 origin = vec2(originX, 1.02);

    // Sweep angle: smooth sinusoidal + beat snaps
    float sweepAmp = 0.5 + fi * 0.08;
    float sweepFreq = 0.4 + fi * 0.13;
    float theta = sin(t * sweepFreq + fi * 2.3 + 0.7) * sweepAmp;

    // Beat snap: smooth rhythmic accent on 1-2 cones at a time
    float beatFreq = 1.8 + fi * 0.4;
    float snap = pow(abs(sin(t * beatFreq)), 6.0);
    // Smooth gate so snaps fade in/out rather than pop
    float snapGate = smoothstep(0.5, 0.85, sin(t * 0.7 + fi * 2.094));
    theta += snap * snapGate * 0.18 * sin(t * beatFreq * 0.5);

    vec2 dir = vec2(sin(theta), -cos(theta));

    // Mouse attraction: smoothly bend beam toward cursor
    if (mouseUV.x > -0.5) {
      vec2 toMouse = mouseUV - origin;
      float mouseAngle = atan(toMouse.x, -toMouse.y);
      float attraction = 0.4 / (1.0 + length(toMouse) * 2.0);
      float angleDiff = mouseAngle - theta;
      angleDiff = mod(angleDiff + PI, PI * 2.0) - PI;
      float blended = theta + angleDiff * attraction;
      dir = vec2(sin(blended), -cos(blended));
    }

    vec2 toPixel = uv - origin;
    float along = dot(toPixel, dir);
    float perp = abs(toPixel.x * dir.y - toPixel.y * dir.x);

    // Wider cone for cinematic spotlights
    float halfWidth = 0.11 + fi * 0.012;
    float coneWidth = halfWidth * max(along, 0.0) + 0.01;

    // Gaussian falloff with bright core
    float inCone = exp(-perp * perp / (coneWidth * coneWidth * 0.4));
    // Bright center line within cone
    float coreLine = exp(-perp * perp / (coneWidth * coneWidth * 0.04));
    inCone = inCone + coreLine * 0.4;
    inCone *= smoothstep(0.0, 0.06, along);
    inCone *= exp(-along * along * 0.1);

    // Fog modulation
    float fogMod = 0.2 + fog * 0.8;
    float volumetric = inCone * fogMod;

    // Near layer: bright
    float nearOpacity = 0.75;

    vec3 coneCol = coneColor(colorIdx, hueShift + fi * 0.15 + 0.5);
    col += coneCol * volumetric * nearOpacity * intensity * (1.0 + globalBeat);
  }

  // ── Intersection bloom: additive blending already handles this ──
  // Where cones overlap, color adds up. Boost those bright areas toward white.
  float brightness = dot(col, vec3(0.299, 0.587, 0.114));
  // Push overlapping areas toward white (desaturate at high brightness)
  float whiteBlend = smoothstep(0.4, 1.2, brightness);
  col = mix(col, vec3(brightness * 1.3), whiteBlend * 0.5);

  // ── Ground haze: fog pooling on the dance floor ──
  float groundHaze = smoothstep(0.2, 0.0, fragUV.y);
  float hazeFog = fbm(vec3(fragUV.x * 4.0, fragUV.y * 2.0, t * 0.05 + 10.0));
  col += col * groundHaze * 0.3;
  // Subtle ambient haze at floor level
  col += vec3(0.06, 0.03, 0.1) * groundHaze * hazeFog * intensity;

  // ── Exponential tone mapping ──
  float exposure = 2.0;
  col = 1.0 - exp(-col * exposure);

  // ── Film grain ──
  float grain = hash(gl_FragCoord.xy + fract(u_time) * 100.0) * 0.04 - 0.02;
  col += grain;

  // ── Vignette (corners only) ──
  vec2 vigUV = fragUV - 0.5;
  float vigDist = dot(vigUV, vigUV);
  float vig = 1.0 - vigDist * 0.8;
  vig = clamp(vig, 0.0, 1.0);
  col *= vig;

  // Clamp to valid range
  col = clamp(col, 0.0, 1.0);

  gl_FragColor = vec4(col, 1.0);
}`;function u(e,t){var n=a.createShader(e);return a.shaderSource(n,t),a.compileShader(n),a.getShaderParameter(n,a.COMPILE_STATUS)||console.error(`Shader compile error:`,a.getShaderInfoLog(n)),n}var d=a.createProgram();a.attachShader(d,u(a.VERTEX_SHADER,c)),a.attachShader(d,u(a.FRAGMENT_SHADER,l)),a.linkProgram(d),a.getProgramParameter(d,a.LINK_STATUS)||console.error(`Program link error:`,a.getProgramInfoLog(d)),a.useProgram(d);var f=a.createBuffer();a.bindBuffer(a.ARRAY_BUFFER,f),a.bufferData(a.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),a.STATIC_DRAW);var p=a.getAttribLocation(d,`a_pos`);a.enableVertexAttribArray(p),a.vertexAttribPointer(p,2,a.FLOAT,!1,0,0);var m=a.getUniformLocation(d,`u_time`),h=a.getUniformLocation(d,`u_res`),g=a.getUniformLocation(d,`u_sweep`),_=a.getUniformLocation(d,`u_intensity`),v=a.getUniformLocation(d,`u_mouse`),y=-1,b=-1;e.addEventListener(`mousemove`,function(t){y=t.clientX*x,b=(e.clientHeight-t.clientY)*x}),e.addEventListener(`mouseleave`,function(){y=-1,b=-1}),e.addEventListener(`touchstart`,function(t){t.preventDefault();var n=t.touches[0];y=n.clientX*x,b=(e.clientHeight-n.clientY)*x},{passive:!1}),e.addEventListener(`touchmove`,function(t){t.preventDefault();var n=t.touches[0];y=n.clientX*x,b=(e.clientHeight-n.clientY)*x},{passive:!1}),e.addEventListener(`touchend`,function(){y=-1,b=-1});var x=Math.min(t.devicePixelRatio||1,2),S=!0;function C(){S=!1;var t=Math.round(e.clientWidth*x),n=Math.round(e.clientHeight*x);(e.width!==t||e.height!==n)&&(e.width=t,e.height=n,a.viewport(0,0,t,n),a.uniform2f(h,e.width,e.height))}var w=!0;function T(e){if(w){S&&C();var t=i?0:e*.001;a.uniform1f(m,t),a.uniform1f(g,o),a.uniform1f(_,s),a.uniform2f(v,y,b),a.drawArrays(a.TRIANGLES,0,3),r(T)}}t.addEventListener(`resize`,function(){S=!0}),C(),r(T),n.addEventListener(`visibilitychange`,function(){n.hidden?w=!1:(w=!0,r(T))}),t.addEventListener(`message`,function(e){if(e.data&&e.data.type===`param`)switch(e.data.name){case`SWEEP_SPEED`:o=e.data.value;break;case`BEAM_INTENSITY`:s=e.data.value}})})()}var l=e();function u({className:e,children:t}){let n=(0,i.useRef)(null),a=(0,i.useRef)(null),[o,u]=(0,i.useState)(!1);return(0,i.useEffect)(()=>{let e=n.current;if(!e)return;if(typeof IntersectionObserver>`u`)return u(!0);let t=new IntersectionObserver(([e])=>u(e.isIntersecting));return t.observe(e),()=>t.disconnect()},[]),(0,i.useEffect)(()=>{if(o&&a.current&&n.current)return s(c,a.current,n.current)},[o]),(0,l.jsxs)(`div`,{ref:n,className:r(`relative overflow-hidden`,e),style:{background:`#0a0a0a`},children:[o?(0,l.jsx)(`canvas`,{ref:a,className:`absolute inset-0 block h-full w-full`}):null,t?(0,l.jsx)(`div`,{className:`relative h-full`,children:t}):null]})}function d(){return(0,l.jsx)(u,{className:`h-[200px] w-[360px] rounded-xl`})}export{d as default};