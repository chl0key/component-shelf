import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";var i=t(n(),1),a=/^(mouse|pointer|touch|click|dblclick|wheel|contextmenu)/;function o(e,t){let n=t.getBoundingClientRect(),r=e=>({identifier:e.identifier,force:e.force,clientX:e.clientX-n.left,clientY:e.clientY-n.top,pageX:e.clientX-n.left,pageY:e.clientY-n.top,screenX:e.clientX-n.left,screenY:e.clientY-n.top}),i=e=>e?Array.from(e).map(r):[];return new Proxy(e,{get(e,t){let r=e;switch(t){case`clientX`:case`pageX`:case`x`:case`screenX`:case`offsetX`:return r.clientX-n.left;case`clientY`:case`pageY`:case`y`:case`screenY`:case`offsetY`:return r.clientY-n.top;case`touches`:return i(r.touches);case`changedTouches`:return i(r.changedTouches);case`targetTouches`:return i(r.targetTouches)}let a=Reflect.get(e,t,e);return typeof a==`function`?a.bind(e):a}})}function s(e,t,n){let r=!1,i=[],s=new Set,c=new Set,l=new Set,u=[],d=[],f=t.addEventListener.bind(t),p=(e,n,r,s)=>{if(n===`message`)return;if(e===window&&n===`resize`){u.push(r);return}let c=a.test(n)?e=>r(o(e,t)):e=>r(e);e===t?f(n,c,s):e.addEventListener(n,c,s),i.push({target:e,type:n,fn:c,opts:s})};t.addEventListener=((e,n,r)=>{if(typeof n!=`function`)return f(e,n,r);p(t,e,n,r)});let m=t.getContext.bind(t);t.getContext=((e,t)=>{let n=m(e,t);return n&&(e===`webgl`||e===`webgl2`||e===`experimental-webgl`)&&d.push(n),n});let h={window:{get innerWidth(){return n.clientWidth},get innerHeight(){return n.clientHeight},get devicePixelRatio(){return Math.min(window.devicePixelRatio||1,2)},matchMedia:e=>window.matchMedia(e),location:{search:``,hash:``,href:``},performance:window.performance,addEventListener:(e,t,n)=>p(window,e,t,n),removeEventListener:()=>{},getComputedStyle:e=>window.getComputedStyle(e)},document:{getElementById:e=>e===`canvas`?t:n.querySelector(`#${e}`),querySelector:e=>/canvas/.test(e)?t:n.querySelector(e),createElement:e=>document.createElement(e),get hidden(){return document.hidden},get body(){return n},get documentElement(){return n},addEventListener:(e,t,n)=>p(document,e,t,n),removeEventListener:()=>{}},requestAnimationFrame:e=>{if(r)return 0;let t=window.requestAnimationFrame(n=>{s.delete(t),r||e(n)});return s.add(t),t},cancelAnimationFrame:e=>{s.delete(e),window.cancelAnimationFrame(e)},setTimeout:(e,t)=>{if(r)return 0;let n=window.setTimeout(()=>{c.delete(n),r||e()},t);return c.add(n),n},clearTimeout:e=>{e!==void 0&&(c.delete(e),window.clearTimeout(e))},setInterval:(e,t)=>{if(r)return 0;let n=window.setInterval(()=>!r&&e(),t);return l.add(n),n},clearInterval:e=>{e!==void 0&&(l.delete(e),window.clearInterval(e))}},g=new ResizeObserver(()=>{let e=new Event(`resize`);u.forEach(t=>t(e))});g.observe(n);try{e(h)}catch(e){console.error(`Radiant shader failed to start`,e)}return()=>{r=!0,g.disconnect(),s.forEach(e=>window.cancelAnimationFrame(e)),c.forEach(e=>window.clearTimeout(e)),l.forEach(e=>window.clearInterval(e)),i.forEach(({target:e,type:t,fn:n,opts:r})=>e.removeEventListener(t,n,r)),d.forEach(e=>e.getExtension(`WEBGL_lose_context`)?.loseContext())}}function c(e){let{window:t,document:n,requestAnimationFrame:r,cancelAnimationFrame:i,setTimeout:a,clearTimeout:o,setInterval:s,clearInterval:c}=e;(function(){var e=n.getElementById(`canvas`),i=t.matchMedia(`(prefers-reduced-motion: reduce)`).matches,a=new URLSearchParams(t.location.search),o=parseFloat(a.get(`p`))||1,s=e.getContext(`webgl`,{alpha:!0,antialias:!1,preserveDrawingBuffer:!1});if(!s)return;var c=`attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }`,l=`precision highp float;
uniform float u_time;
uniform vec2 u_res;
uniform float u_auroraSpeed;
uniform float u_auroraIntensity;
uniform vec2 u_mouse;

#define PI 3.14159265359
#define NUM_BG_STARS 120

// ── Hash functions ──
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

// ── FBM ──
float fbm(vec2 p, float t, int octaves) {
  float val = 0.0;
  float amp = 0.5;
  float freq = 1.0;
  for (int i = 0; i < 6; i++) {
    if (i >= octaves) break;
    val += amp * noise(p * freq + t * 0.1);
    freq *= 2.1;
    amp *= 0.48;
    p += vec2(1.7, 9.2);
  }
  return val;
}

// ── Aurora ribbon function ──
float auroraRibbon(vec2 uv, float t, float ribbonX, float ribbonWidth, float waveFreq, float waveAmp, float phase) {
  // Horizontal position of the ribbon center, slowly drifting
  float centerX = ribbonX + sin(t * 0.15 + phase) * 0.25;

  // The ribbon undulates with wide, dramatic flowing motion
  float wave1 = sin(uv.y * waveFreq + t * 0.9 + phase) * waveAmp;
  float wave2 = sin(uv.y * waveFreq * 2.3 + t * 1.3 + phase * 1.7) * waveAmp * 0.5;
  float wave3 = sin(uv.y * waveFreq * 0.4 + t * 0.35 + phase * 0.6) * waveAmp * 1.2;
  float wave4 = sin(uv.y * waveFreq * 3.7 + t * 1.8 + phase * 2.3) * waveAmp * 0.2;
  float waveOffset = wave1 + wave2 + wave3 + wave4;

  // Distance from ribbon center
  float dx = uv.x - (centerX + waveOffset);

  // Ribbon profile — wide gaussian falloff
  float ribbon = exp(-dx * dx / (ribbonWidth * ribbonWidth));

  // Brightness varies along the ribbon vertically — shimmer and pulse
  float brightBand = 0.5 + 0.5 * sin(uv.y * 2.5 + t * 0.7 + phase * 2.0);
  brightBand *= 0.5 + 0.5 * sin(uv.y * 5.0 - t * 0.9 + phase);

  // Pulsing shimmer effect
  float shimmer = 0.7 + 0.3 * sin(t * 2.5 + phase * 3.0 + uv.y * 8.0);
  shimmer *= 0.8 + 0.2 * sin(t * 1.7 + phase * 1.1 + uv.x * 6.0);

  // Vertical fade: aurora fills the upper half of the sky
  // Strong presence from y=0.0 up to y=0.7, gentle fade at edges
  float verticalFade = smoothstep(-0.35, -0.05, uv.y) * smoothstep(0.75, 0.35, uv.y);

  // Add fine detail using noise
  float detail = noise(vec2(uv.x * 6.0, uv.y * 10.0 + t * 0.5 + phase));
  detail = 0.6 + 0.4 * detail;

  return ribbon * brightBand * verticalFade * detail * shimmer;
}

// ── Background stars ──
float bgStars(vec2 uv, float t) {
  float stars = 0.0;
  for (int i = 0; i < NUM_BG_STARS; i++) {
    float fi = float(i);
    vec2 pos = vec2(
      hash1(fi * 17.31 + 100.0) * 2.8 - 1.4,
      hash1(fi * 11.97 + 200.0) * 1.4 - 0.3
    );
    float d = length(uv - pos);
    // Twinkling with varied speeds
    float twinkleSpeed = 0.5 + hash1(fi * 3.3 + 300.0) * 2.0;
    float twinkle = 0.3 + 0.7 * sin(t * twinkleSpeed + fi * 2.7);
    twinkle = max(twinkle, 0.0);
    twinkle *= twinkle;
    float size = 0.0008 + hash1(fi * 5.5 + 400.0) * 0.002;
    // Brighter stars
    float brightness = 0.4 + hash1(fi * 7.7 + 500.0) * 0.6;
    stars += smoothstep(size, 0.0, d) * twinkle * brightness;
    // Add subtle glow around brighter stars
    if (brightness > 0.7) {
      stars += smoothstep(size * 5.0, 0.0, d) * twinkle * 0.08;
    }
  }
  return stars;
}

// ── Ice crystal pattern (hexagonal frost) ──
float hexDist(vec2 p) {
  p = abs(p);
  return max(p.x + p.y * 0.577350269, p.y * 1.154700538);
}

float crystalPattern(vec2 uv, float t) {
  float scale = 12.0;
  vec2 p = uv * scale;
  vec2 r = vec2(1.0, 1.732);
  vec2 h = r * 0.5;
  vec2 a = mod(p, r) - h;
  vec2 b = mod(p - h, r) - h;
  vec2 gv = (dot(a, a) < dot(b, b)) ? a : b;
  float hd = hexDist(gv);
  float edge = smoothstep(0.45, 0.40, hd) - smoothstep(0.40, 0.35, hd);
  float angle = atan(gv.y, gv.x);
  float branch = abs(sin(angle * 3.0));
  float branchLine = smoothstep(0.04, 0.0, abs(branch - 0.5) * hd);
  branchLine *= smoothstep(0.0, 0.15, hd) * smoothstep(0.45, 0.25, hd);
  float subBranch = abs(sin(angle * 6.0));
  float subLine = smoothstep(0.03, 0.0, abs(subBranch - 0.5) * hd);
  subLine *= smoothstep(0.1, 0.2, hd) * smoothstep(0.4, 0.3, hd);
  float crystal = edge * 0.6 + branchLine * 0.4 + subLine * 0.2;
  float shimmer = 0.7 + 0.3 * sin(t * 0.2 + hash(floor(p / r)) * 6.28);
  crystal *= shimmer;
  return crystal;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - u_res * 0.5) / min(u_res.x, u_res.y);
  if (u_mouse.x > 0.0) {
    vec2 mNorm = (u_mouse - u_res * 0.5) / min(u_res.x, u_res.y);
    uv += (mNorm - uv) * 0.25;
  }
  vec2 screenUV = gl_FragCoord.xy / u_res;
  float t = u_time * u_auroraSpeed;

  // ── Dark sky background ──
  vec3 col = vec3(0.012, 0.010, 0.022);
  // Slight gradient — lighter near horizon
  col += vec3(0.012, 0.010, 0.018) * smoothstep(0.5, -0.3, uv.y);

  // ── Background stars ──
  float starField = bgStars(uv, u_time);
  vec3 starColor = vec3(0.9, 0.88, 0.8);
  col += starColor * starField;

  // ── Aurora ribbons — 7 layers for visual richness ──

  // Ribbon 1: dominant green curtain, wide and bright
  float r1 = auroraRibbon(uv, t, 0.0, 0.22, 2.5, 0.28, 0.0);
  vec3 r1color = mix(
    vec3(0.15, 0.95, 0.35),
    vec3(0.10, 0.75, 0.55),
    0.5 + 0.5 * sin(uv.y * 3.5 + t * 0.3)
  );
  // Purple at the top edges
  r1color = mix(r1color, vec3(0.55, 0.20, 0.80), smoothstep(0.25, 0.65, uv.y) * 0.4);

  // Ribbon 2: secondary green, offset to the right
  float r2 = auroraRibbon(uv, t * 0.9, 0.35, 0.18, 2.8, 0.24, 2.1);
  vec3 r2color = mix(
    vec3(0.20, 0.90, 0.30),
    vec3(0.30, 0.80, 0.25),
    0.5 + 0.5 * sin(uv.y * 4.0 - t * 0.4 + 1.0)
  );
  r2color = mix(r2color, vec3(0.65, 0.25, 0.75), smoothstep(0.3, 0.6, uv.y) * 0.35);

  // Ribbon 3: purple-magenta curtain on the left
  float r3 = auroraRibbon(uv, t * 0.75, -0.30, 0.16, 3.0, 0.22, 4.3);
  vec3 r3color = mix(
    vec3(0.60, 0.15, 0.70),
    vec3(0.80, 0.20, 0.55),
    0.5 + 0.5 * sin(uv.y * 5.0 + t * 0.2 + 2.0)
  );
  r3color = mix(r3color, vec3(0.20, 0.70, 0.40), smoothstep(0.1, -0.1, uv.y) * 0.3);

  // Ribbon 4: wide background green wash
  float r4 = auroraRibbon(uv, t * 0.6, 0.15, 0.30, 1.8, 0.35, 1.0);
  vec3 r4color = mix(
    vec3(0.10, 0.65, 0.25),
    vec3(0.05, 0.50, 0.35),
    0.5 + 0.5 * sin(uv.y * 2.0 + t * 0.15)
  );

  // Ribbon 5: thin bright accent ribbon
  float r5 = auroraRibbon(uv, t * 1.1, -0.10, 0.10, 3.5, 0.18, 5.7);
  vec3 r5color = mix(
    vec3(0.30, 1.0, 0.50),
    vec3(0.50, 0.30, 0.90),
    0.5 + 0.5 * sin(uv.y * 6.0 + t * 0.5 + 3.0)
  );

  // Ribbon 6: far right purple veil
  float r6 = auroraRibbon(uv, t * 0.65, 0.55, 0.14, 2.2, 0.20, 3.5);
  vec3 r6color = mix(
    vec3(0.45, 0.10, 0.65),
    vec3(0.70, 0.15, 0.50),
    0.5 + 0.5 * sin(uv.y * 3.0 - t * 0.3 + 1.5)
  );

  // Ribbon 7: wide subtle green base layer
  float r7 = auroraRibbon(uv, t * 0.5, -0.20, 0.35, 1.5, 0.30, 6.2);
  vec3 r7color = mix(
    vec3(0.08, 0.55, 0.20),
    vec3(0.12, 0.45, 0.30),
    0.5 + 0.5 * sin(uv.y * 2.5 + t * 0.1 + 4.0)
  );

  // Depth-based intensity layering
  float i1 = r1 * 1.4 * u_auroraIntensity;
  float i2 = r2 * 1.1 * u_auroraIntensity;
  float i3 = r3 * 0.9 * u_auroraIntensity;
  float i4 = r4 * 0.5 * u_auroraIntensity;
  float i5 = r5 * 0.8 * u_auroraIntensity;
  float i6 = r6 * 0.6 * u_auroraIntensity;
  float i7 = r7 * 0.35 * u_auroraIntensity;

  // Additive blending of all aurora light
  vec3 auroraLight = r1color * i1 + r2color * i2 + r3color * i3
                   + r4color * i4 + r5color * i5 + r6color * i6 + r7color * i7;

  // Global pulsing intensity — aurora shimmers and breathes
  float pulse = 0.85 + 0.15 * sin(t * 0.8) * sin(t * 0.53 + 1.0);
  auroraLight *= pulse;

  // Add atmospheric glow around the aurora
  float glowY = smoothstep(-0.3, 0.0, uv.y) * smoothstep(0.75, 0.25, uv.y);
  float totalAurora = i1 + i2 + i3 + i4 + i5 + i6 + i7;
  vec3 atmosphericGlow = mix(
    vec3(0.06, 0.15, 0.06),
    vec3(0.10, 0.05, 0.12),
    0.5 + 0.5 * sin(t * 0.15)
  ) * glowY * min(totalAurora, 2.5) * 0.4;

  col += auroraLight + atmosphericGlow;

  // ── Stars dimmed by aurora light ──
  col -= starColor * starField * clamp(totalAurora * 0.5, 0.0, 1.0);

  // ── Ice crystal ground plane (lower portion) ──
  float groundLine = -0.35;
  float groundFade = smoothstep(groundLine + 0.05, groundLine - 0.15, uv.y);

  if (groundFade > 0.001) {
    float perspY = max(0.001, groundLine - uv.y);
    vec2 crystalUV = vec2(uv.x / (perspY * 2.0 + 0.5), 1.0 / (perspY * 3.0));
    crystalUV.x += t * 0.02;
    float crystal = crystalPattern(crystalUV, u_time);
    vec3 iceColor = vec3(0.06, 0.08, 0.12);
    vec3 iceCrystalColor = vec3(0.18, 0.22, 0.32);
    vec3 iceSurface = mix(iceColor, iceCrystalColor, crystal * 0.5);

    // ── Aurora reflection on ice ──
    vec2 reflUV = vec2(uv.x, -uv.y - groundLine * 2.0);
    float rr1 = auroraRibbon(reflUV, t, 0.0, 0.25, 2.5, 0.28, 0.0) * 0.3;
    float rr2 = auroraRibbon(reflUV, t * 0.9, 0.35, 0.20, 2.8, 0.24, 2.1) * 0.2;
    float rr3 = auroraRibbon(reflUV, t * 0.75, -0.30, 0.18, 3.0, 0.22, 4.3) * 0.15;
    vec3 reflectionColor = r1color * rr1 + r2color * rr2 + r3color * rr3;
    reflectionColor *= u_auroraIntensity * pulse;
    float reflStrength = smoothstep(0.25, 0.0, perspY) * 0.6;
    float sparkle = pow(crystal, 3.0) * reflStrength;
    vec3 sparkleColor = vec3(0.9, 0.85, 0.7) * sparkle * 0.3;
    iceSurface += reflectionColor * reflStrength + sparkleColor;
    col = mix(col, iceSurface, groundFade);
  }

  // ── Horizon glow where sky meets ice ──
  float horizonDist = abs(uv.y - groundLine);
  float horizonGlow = exp(-horizonDist * horizonDist / 0.003);
  vec3 horizonColor = mix(
    vec3(0.10, 0.20, 0.08),
    vec3(0.12, 0.08, 0.18),
    0.5 + 0.5 * sin(t * 0.2)
  ) * min(totalAurora, 3.0) * 0.35 + vec3(0.02, 0.03, 0.04);
  col += horizonColor * horizonGlow;

  // ── Vignette ──
  float dist = length(uv * vec2(0.7, 0.9));
  float vignette = 1.0 - smoothstep(0.5, 1.5, dist);
  col *= 0.7 + vignette * 0.3;

  // ── Ensure no negatives ──
  col = max(col, vec3(0.0));

  // ── Subtle tone curve — boost saturation slightly ──
  col = pow(col, vec3(0.92, 0.95, 0.98));

  gl_FragColor = vec4(col, 1.0);
}`;function u(e,t){var n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),s.getShaderParameter(n,s.COMPILE_STATUS)||console.error(`Shader compile error:`,s.getShaderInfoLog(n)),n}var d=s.createProgram();s.attachShader(d,u(s.VERTEX_SHADER,c)),s.attachShader(d,u(s.FRAGMENT_SHADER,l)),s.linkProgram(d),s.getProgramParameter(d,s.LINK_STATUS)||console.error(`Program link error:`,s.getProgramInfoLog(d)),s.useProgram(d);var f=s.createBuffer();s.bindBuffer(s.ARRAY_BUFFER,f),s.bufferData(s.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),s.STATIC_DRAW);var p=s.getAttribLocation(d,`a_pos`);s.enableVertexAttribArray(p),s.vertexAttribPointer(p,2,s.FLOAT,!1,0,0);var m=s.getUniformLocation(d,`u_time`),h=s.getUniformLocation(d,`u_res`),g=s.getUniformLocation(d,`u_auroraSpeed`),_=s.getUniformLocation(d,`u_auroraIntensity`),v=s.getUniformLocation(d,`u_mouse`),y=-1,b=-1,x=.5,S=1,C=Math.min(t.devicePixelRatio||1,2)*o,w=!0;function T(){w=!1;var t=Math.round(e.clientWidth*C),n=Math.round(e.clientHeight*C);(e.width!==t||e.height!==n)&&(e.width=t,e.height=n,s.viewport(0,0,t,n),s.uniform2f(h,e.width,e.height))}function E(e){w&&T(),s.uniform1f(m,i?0:e*.001),s.uniform1f(g,x),s.uniform1f(_,S),s.uniform2f(v,y,b),s.drawArrays(s.TRIANGLES,0,3),r(E)}t.addEventListener(`resize`,function(){w=!0}),T(),r(E),e.addEventListener(`mousemove`,function(t){y=t.clientX*C,b=(e.clientHeight-t.clientY)*C}),e.addEventListener(`mouseleave`,function(){y=-1,b=-1}),e.addEventListener(`touchstart`,function(t){t.preventDefault();var n=t.touches[0];y=n.clientX*C,b=(e.clientHeight-n.clientY)*C},{passive:!1}),e.addEventListener(`touchmove`,function(t){t.preventDefault();var n=t.touches[0];y=n.clientX*C,b=(e.clientHeight-n.clientY)*C},{passive:!1}),e.addEventListener(`touchend`,function(){y=-1,b=-1}),t.addEventListener(`message`,function(e){if(e.data&&e.data.type===`param`)switch(e.data.name){case`AURORA_SPEED`:x=e.data.value;break;case`AURORA_INTENSITY`:S=e.data.value}})})()}var l=e();function u({className:e,children:t}){let n=(0,i.useRef)(null),a=(0,i.useRef)(null),[o,u]=(0,i.useState)(!1);return(0,i.useEffect)(()=>{let e=n.current;if(!e)return;if(typeof IntersectionObserver>`u`)return u(!0);let t=new IntersectionObserver(([e])=>u(e.isIntersecting));return t.observe(e),()=>t.disconnect()},[]),(0,i.useEffect)(()=>{if(o&&a.current&&n.current)return s(c,a.current,n.current)},[o]),(0,l.jsxs)(`div`,{ref:n,className:r(`relative overflow-hidden`,e),style:{background:`#0a0a0a`},children:[o?(0,l.jsx)(`canvas`,{ref:a,className:`absolute inset-0 block h-full w-full`}):null,t?(0,l.jsx)(`div`,{className:`relative h-full`,children:t}):null]})}function d(){return(0,l.jsx)(u,{className:`h-[200px] w-[360px] rounded-xl`})}export{d as default};