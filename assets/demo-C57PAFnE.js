import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";var i=t(n(),1),a=/^(mouse|pointer|touch|click|dblclick|wheel|contextmenu)/;function o(e,t){let n=t.getBoundingClientRect(),r=e=>({identifier:e.identifier,force:e.force,clientX:e.clientX-n.left,clientY:e.clientY-n.top,pageX:e.clientX-n.left,pageY:e.clientY-n.top,screenX:e.clientX-n.left,screenY:e.clientY-n.top}),i=e=>e?Array.from(e).map(r):[];return new Proxy(e,{get(e,t){let r=e;switch(t){case`clientX`:case`pageX`:case`x`:case`screenX`:case`offsetX`:return r.clientX-n.left;case`clientY`:case`pageY`:case`y`:case`screenY`:case`offsetY`:return r.clientY-n.top;case`touches`:return i(r.touches);case`changedTouches`:return i(r.changedTouches);case`targetTouches`:return i(r.targetTouches)}let a=Reflect.get(e,t,e);return typeof a==`function`?a.bind(e):a}})}function s(e,t,n){let r=!1,i=[],s=new Set,c=new Set,l=new Set,u=[],d=[],f=t.addEventListener.bind(t),p=(e,n,r,s)=>{if(n===`message`)return;if(e===window&&n===`resize`){u.push(r);return}let c=a.test(n)?e=>r(o(e,t)):e=>r(e);e===t?f(n,c,s):e.addEventListener(n,c,s),i.push({target:e,type:n,fn:c,opts:s})};t.addEventListener=((e,n,r)=>{if(typeof n!=`function`)return f(e,n,r);p(t,e,n,r)});let m=t.getContext.bind(t);t.getContext=((e,t)=>{let n=m(e,t);return n&&(e===`webgl`||e===`webgl2`||e===`experimental-webgl`)&&d.push(n),n});let h={window:{get innerWidth(){return n.clientWidth},get innerHeight(){return n.clientHeight},get devicePixelRatio(){return Math.min(window.devicePixelRatio||1,2)},matchMedia:e=>window.matchMedia(e),location:{search:``,hash:``,href:``},performance:window.performance,addEventListener:(e,t,n)=>p(window,e,t,n),removeEventListener:()=>{},getComputedStyle:e=>window.getComputedStyle(e)},document:{getElementById:e=>e===`canvas`?t:n.querySelector(`#${e}`),querySelector:e=>/canvas/.test(e)?t:n.querySelector(e),createElement:e=>document.createElement(e),get hidden(){return document.hidden},get body(){return n},get documentElement(){return n},addEventListener:(e,t,n)=>p(document,e,t,n),removeEventListener:()=>{}},requestAnimationFrame:e=>{if(r)return 0;let t=window.requestAnimationFrame(n=>{s.delete(t),r||e(n)});return s.add(t),t},cancelAnimationFrame:e=>{s.delete(e),window.cancelAnimationFrame(e)},setTimeout:(e,t)=>{if(r)return 0;let n=window.setTimeout(()=>{c.delete(n),r||e()},t);return c.add(n),n},clearTimeout:e=>{e!==void 0&&(c.delete(e),window.clearTimeout(e))},setInterval:(e,t)=>{if(r)return 0;let n=window.setInterval(()=>!r&&e(),t);return l.add(n),n},clearInterval:e=>{e!==void 0&&(l.delete(e),window.clearInterval(e))}},g=new ResizeObserver(()=>{let e=new Event(`resize`);u.forEach(t=>t(e))});g.observe(n);try{e(h)}catch(e){console.error(`Radiant shader failed to start`,e)}return()=>{r=!0,g.disconnect(),s.forEach(e=>window.cancelAnimationFrame(e)),c.forEach(e=>window.clearTimeout(e)),l.forEach(e=>window.clearInterval(e)),i.forEach(({target:e,type:t,fn:n,opts:r})=>e.removeEventListener(t,n,r)),d.forEach(e=>e.getExtension(`WEBGL_lose_context`)?.loseContext())}}function c(e){let{window:t,document:n,requestAnimationFrame:r,cancelAnimationFrame:i,setTimeout:a,clearTimeout:o,setInterval:s,clearInterval:c}=e;(function(){var e=n.getElementById(`canvas`),i=t.matchMedia(`(prefers-reduced-motion: reduce)`).matches,a=new URLSearchParams(t.location.search),o=parseFloat(a.get(`p`))||1,s=e.getContext(`webgl`,{alpha:!1,antialias:!1,preserveDrawingBuffer:!1});if(!s)return;var c=.5,l=1,u=`attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }`,d=`precision highp float;
uniform float u_time;
uniform vec2 u_res;
uniform float u_dripSpeed;
uniform float u_blobCount;
uniform vec2 u_mouse;

#define PI 3.14159265359
#define MAX_BLOBS 12

// ── Hash for noise / grain ──
float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

// ── Value noise ──
float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

// ── Smooth min for metaball blending (polynomial) ──
// k controls how smoothly the surfaces merge
float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

// ── Metaball field evaluation ──
// Returns the combined metaball field value at point p
// Uses inverse-distance "energy" formulation for classic metaball look
float metaballField(vec2 p, float t, float speed, float count) {
  float energy = 0.0;
  float numBlobs = 4.0 + count * 8.0; // 4 to 12 blobs

  // ── Emitter group 1: Rising blobs from bottom-left ──
  for (int i = 0; i < MAX_BLOBS; i++) {
    if (float(i) >= numBlobs) break;
    float fi = float(i);
    float phase = fi * 1.618 + fi * fi * 0.13; // golden-ratio spacing

    // Base position: spread across bottom, rise upward
    float riseSpeed = (0.3 + 0.4 * fract(fi * 0.618)) * speed;
    float riseCycle = mod(t * riseSpeed + phase * 0.7, 3.5) - 1.0;

    // X position: oscillate laterally as they rise
    float xBase = sin(phase * 2.39996) * 0.45;
    float xWobble = sin(t * speed * 0.8 + phase * 3.1) * 0.12;
    float xDrift = sin(riseCycle * 2.0 + phase) * 0.08;
    float bx = xBase + xWobble + xDrift;

    // Y position: rise from bottom, wrap around
    float by = -0.7 + riseCycle * 0.9;

    // Size varies per blob and pulses gently
    float baseSize = 0.04 + 0.03 * fract(phase * 0.317);
    float pulse = 1.0 + 0.15 * sin(t * speed * 1.5 + phase * 4.7);
    float radius = baseSize * pulse;

    // Metaball contribution: r^2 / d^2 formulation
    float d = length(p - vec2(bx, by));
    energy += (radius * radius) / (d * d + 0.0001);
  }

  return energy;
}

// ── Tendril field: stretched vertical noise that creates trailing wisps ──
float tendrilField(vec2 p, float t, float speed) {
  // Vertically stretched noise for upward-dripping feel
  float n1 = vnoise(vec2(p.x * 6.0, p.y * 2.0 - t * speed * 0.6) + 10.0);
  float n2 = vnoise(vec2(p.x * 12.0 + 3.7, p.y * 4.0 - t * speed * 0.8) + 20.0);
  float n3 = vnoise(vec2(p.x * 3.0 + 7.1, p.y * 1.5 - t * speed * 0.4));

  // Combine: large tendril shapes + fine detail
  float tendrils = n1 * 0.5 + n2 * 0.3 + n3 * 0.2;

  // Sharpen into tendril-like strands
  tendrils = smoothstep(0.35, 0.65, tendrils);

  // Fade tendrils toward top (they dissipate)
  tendrils *= smoothstep(0.6, -0.3, p.y);

  // Stronger at bottom where "drips" originate
  tendrils *= 0.6 + 0.4 * smoothstep(0.0, -0.5, p.y);

  return tendrils;
}

// ── Vignette ──
float vignette(vec2 uv) {
  float d = length(uv * vec2(0.9, 1.0));
  return smoothstep(1.3, 0.4, d);
}

void main() {
  vec2 uv = (gl_FragCoord.xy - u_res * 0.5) / u_res.y;
  float aspect = u_res.x / u_res.y;
  float t = u_time;
  float speed = u_dripSpeed;
  float count = u_blobCount;

  // ── Background: deep dark with subtle warm radial gradient ──
  float bgDist = length(uv * vec2(0.8, 1.0));
  vec3 col = vec3(0.025, 0.018, 0.015) * (1.0 - bgDist * 0.3);
  col = max(col, vec3(0.0));

  // ── Mouse-driven drip source ──
  float mouseField = 0.0;
  if (u_mouse.x > 0.0) {
    vec2 mUV = (u_mouse - u_res * 0.5) / u_res.y;
    float mr = 0.06;
    float md = length(uv - mUV);
    mouseField = (mr * mr) / (md * md + 0.0001);
    // Add smaller orbiting blobs around mouse
    for (int i = 0; i < 3; i++) {
      float fi = float(i);
      float angle = t * speed * 1.5 + fi * 2.094;
      vec2 offset = vec2(cos(angle), sin(angle)) * 0.08;
      float smr = 0.03;
      float smd = length(uv - mUV - offset);
      mouseField += (smr * smr) / (smd * smd + 0.0001);
    }
  }

  // ── Evaluate metaball field ──
  float field = metaballField(uv, t, speed, count) + mouseField;

  // ── Tendril contribution: adds to the field ──
  float tendrils = tendrilField(uv, t, speed);

  // Combine: metaballs are the main blobs, tendrils add trailing wisps
  // tendrils contribute a fraction of metaball energy
  float combinedField = field + tendrils * 0.6;

  // ── Isosurface thresholds for layered coloring ──
  // The metaball "surface" is where field crosses a threshold
  float threshold = 1.0;

  // Outer glow: neon halo around the blob surfaces
  float outerGlow = smoothstep(threshold * 0.15, threshold * 0.5, combinedField);

  // Surface: sharper blob boundary for neon look
  float surface = smoothstep(threshold * 0.4, threshold * 0.7, combinedField);

  // Inner: brighter core inside the blobs
  float inner = smoothstep(threshold * 0.8, threshold * 1.8, combinedField);

  // Hot core: brightest center
  float core = smoothstep(threshold * 2.0, threshold * 4.0, combinedField);

  // ── Color palette: vibrant neon amber (HDR values > 1.0 for bloom) ──
  // Deep amber glow (outermost)
  vec3 glowColor = vec3(1.2, 0.55, 0.10);

  // Bright neon surface
  vec3 surfaceColor = vec3(2.5, 1.3, 0.40);

  // Intense inner
  vec3 innerColor = vec3(3.5, 2.0, 0.70);

  // White-hot core
  vec3 coreColor = vec3(5.0, 4.0, 2.5);

  // ── Compose the blob color ──
  // Start with glow — push hard for neon effect
  vec3 blobCol = glowColor * outerGlow * 1.0;

  // Add surface color
  blobCol = mix(blobCol, surfaceColor, surface * 0.95);

  // Brighten inner areas
  blobCol = mix(blobCol, innerColor, inner * 0.95);

  // Hot core highlights
  blobCol = mix(blobCol, coreColor, core * 1.0);

  // ── Surface edge highlight: rim lighting effect ──
  // Brighter at the edge of the surface (where gradient is steep)
  float edgeBand = surface * (1.0 - inner);
  blobCol += vec3(1.8, 1.0, 0.3) * edgeBand * 0.8;

  // ── Tendril coloring: slightly different from main blobs ──
  float tendrilVis = tendrils * (1.0 - surface * 0.5);
  vec3 tendrilColor = vec3(1.4, 0.7, 0.20) * tendrilVis * 0.7;
  blobCol += tendrilColor;

  // ── Add blob color to scene ──
  col += blobCol;

  // ── Ambient upward-flowing noise: background movement ──
  float ambientFlow = vnoise(vec2(uv.x * 3.0, uv.y * 1.5 - t * speed * 0.2) + 50.0);
  ambientFlow = smoothstep(0.4, 0.6, ambientFlow) * 0.06;
  col += vec3(0.2, 0.12, 0.06) * ambientFlow;

  // ── Subtle secondary blobs: small, fast, for liveliness ──
  float microField = 0.0;
  for (int i = 0; i < 5; i++) {
    float fi = float(i);
    float phase = fi * 2.39996 + 100.0;
    float mSpeed = (0.5 + 0.3 * fract(phase * 0.618)) * speed;
    float mCycle = mod(t * mSpeed + phase, 2.8) - 0.8;
    float mx = sin(phase * 1.7) * 0.5 + sin(t * speed + phase * 2.3) * 0.1;
    float my = -0.6 + mCycle * 0.8;
    float mr = 0.015 + 0.01 * sin(t * speed * 2.0 + phase);
    float md = length(uv - vec2(mx, my));
    microField += (mr * mr) / (md * md + 0.0001);
  }
  float microSurface = smoothstep(0.8, 1.5, microField);
  float microCore = smoothstep(1.5, 3.0, microField);
  col += vec3(1.8, 1.0, 0.30) * microSurface * 0.7;
  col += vec3(3.0, 2.2, 1.0) * microCore * 0.8;

  // ── Film grain ──
  float grain = (hash(gl_FragCoord.xy + fract(t * 43.758) * 1000.0) - 0.5) * 0.025;
  col += grain;

  // ── Vignette ──
  col *= vignette(uv);

  // ── Tone mapping: ACES filmic (preserves bright neon punch) ──
  col = max(col, vec3(0.0));
  col = col * (2.51 * col + 0.03) / (col * (2.43 * col + 0.59) + 0.14);
  col = pow(col, vec3(0.90));

  // ── Warm shadow push ──
  float lum = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(col, col * vec3(1.06, 0.97, 0.90), smoothstep(0.05, 0.0, lum) * 0.3);

  gl_FragColor = vec4(col, 1.0);
}`;function f(e,t){var n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),s.getShaderParameter(n,s.COMPILE_STATUS)||console.error(`Shader compile error:`,s.getShaderInfoLog(n)),n}var p=s.createProgram();s.attachShader(p,f(s.VERTEX_SHADER,u)),s.attachShader(p,f(s.FRAGMENT_SHADER,d)),s.linkProgram(p),s.getProgramParameter(p,s.LINK_STATUS)||console.error(`Program link error:`,s.getProgramInfoLog(p)),s.useProgram(p);var m=s.createBuffer();s.bindBuffer(s.ARRAY_BUFFER,m),s.bufferData(s.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),s.STATIC_DRAW);var h=s.getAttribLocation(p,`a_pos`);s.enableVertexAttribArray(h),s.vertexAttribPointer(h,2,s.FLOAT,!1,0,0);var g=s.getUniformLocation(p,`u_time`),_=s.getUniformLocation(p,`u_res`),v=s.getUniformLocation(p,`u_dripSpeed`),y=s.getUniformLocation(p,`u_blobCount`),b=s.getUniformLocation(p,`u_mouse`),x=Math.min(t.devicePixelRatio||1,2),S=-1,C=-1;e.addEventListener(`mousemove`,function(t){S=t.clientX*x,C=(e.clientHeight-t.clientY)*x}),e.addEventListener(`mouseleave`,function(){S=-1,C=-1});var w=!0;function T(){w=!1;var t=1/o,n=Math.round(e.clientWidth*x*t),r=Math.round(e.clientHeight*x*t);(e.width!==n||e.height!==r)&&(e.width=n,e.height=r,s.viewport(0,0,n,r),s.uniform2f(_,e.width,e.height))}var E=!0;function D(e){E&&(w&&T(),s.uniform1f(g,i?0:e*.001),s.uniform1f(v,c),s.uniform1f(y,l),s.uniform2f(b,S,C),s.drawArrays(s.TRIANGLES,0,3)),r(D)}t.addEventListener(`resize`,function(){w=!0}),T(),r(D),n.addEventListener(`visibilitychange`,function(){E=!n.hidden}),t.addEventListener(`message`,function(e){if(e.data&&e.data.type===`param`)switch(e.data.name){case`DRIP_SPEED`:c=e.data.value;break;case`BLOB_COUNT`:l=e.data.value}})})()}var l=e();function u({className:e,children:t}){let n=(0,i.useRef)(null),a=(0,i.useRef)(null),[o,u]=(0,i.useState)(!1);return(0,i.useEffect)(()=>{let e=n.current;if(!e)return;if(typeof IntersectionObserver>`u`)return u(!0);let t=new IntersectionObserver(([e])=>u(e.isIntersecting));return t.observe(e),()=>t.disconnect()},[]),(0,i.useEffect)(()=>{if(o&&a.current&&n.current)return s(c,a.current,n.current)},[o]),(0,l.jsxs)(`div`,{ref:n,className:r(`relative overflow-hidden`,e),style:{background:`#0a0a0a`},children:[o?(0,l.jsx)(`canvas`,{ref:a,className:`absolute inset-0 block h-full w-full`}):null,t?(0,l.jsx)(`div`,{className:`relative h-full`,children:t}):null]})}function d(){return(0,l.jsx)(u,{className:`h-[200px] w-[360px] rounded-xl`})}export{d as default};