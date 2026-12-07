import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";var i=t(n(),1),a=/^(mouse|pointer|touch|click|dblclick|wheel|contextmenu)/;function o(e,t){let n=t.getBoundingClientRect(),r=e=>({identifier:e.identifier,force:e.force,clientX:e.clientX-n.left,clientY:e.clientY-n.top,pageX:e.clientX-n.left,pageY:e.clientY-n.top,screenX:e.clientX-n.left,screenY:e.clientY-n.top}),i=e=>e?Array.from(e).map(r):[];return new Proxy(e,{get(e,t){let r=e;switch(t){case`clientX`:case`pageX`:case`x`:case`screenX`:case`offsetX`:return r.clientX-n.left;case`clientY`:case`pageY`:case`y`:case`screenY`:case`offsetY`:return r.clientY-n.top;case`touches`:return i(r.touches);case`changedTouches`:return i(r.changedTouches);case`targetTouches`:return i(r.targetTouches)}let a=Reflect.get(e,t,e);return typeof a==`function`?a.bind(e):a}})}function s(e,t,n){let r=!1,i=[],s=new Set,c=new Set,l=new Set,u=[],d=[],f=t.addEventListener.bind(t),p=(e,n,r,s)=>{if(n===`message`)return;if(e===window&&n===`resize`){u.push(r);return}let c=a.test(n)?e=>r(o(e,t)):e=>r(e);e===t?f(n,c,s):e.addEventListener(n,c,s),i.push({target:e,type:n,fn:c,opts:s})};t.addEventListener=((e,n,r)=>{if(typeof n!=`function`)return f(e,n,r);p(t,e,n,r)});let m=t.getContext.bind(t);t.getContext=((e,t)=>{let n=m(e,t);return n&&(e===`webgl`||e===`webgl2`||e===`experimental-webgl`)&&d.push(n),n});let h={window:{get innerWidth(){return n.clientWidth},get innerHeight(){return n.clientHeight},get devicePixelRatio(){return Math.min(window.devicePixelRatio||1,2)},matchMedia:e=>window.matchMedia(e),location:{search:``,hash:``,href:``},performance:window.performance,addEventListener:(e,t,n)=>p(window,e,t,n),removeEventListener:()=>{},getComputedStyle:e=>window.getComputedStyle(e)},document:{getElementById:e=>e===`canvas`?t:n.querySelector(`#${e}`),querySelector:e=>/canvas/.test(e)?t:n.querySelector(e),createElement:e=>document.createElement(e),get hidden(){return document.hidden},get body(){return n},get documentElement(){return n},addEventListener:(e,t,n)=>p(document,e,t,n),removeEventListener:()=>{}},requestAnimationFrame:e=>{if(r)return 0;let t=window.requestAnimationFrame(n=>{s.delete(t),r||e(n)});return s.add(t),t},cancelAnimationFrame:e=>{s.delete(e),window.cancelAnimationFrame(e)},setTimeout:(e,t)=>{if(r)return 0;let n=window.setTimeout(()=>{c.delete(n),r||e()},t);return c.add(n),n},clearTimeout:e=>{e!==void 0&&(c.delete(e),window.clearTimeout(e))},setInterval:(e,t)=>{if(r)return 0;let n=window.setInterval(()=>!r&&e(),t);return l.add(n),n},clearInterval:e=>{e!==void 0&&(l.delete(e),window.clearInterval(e))}},g=new ResizeObserver(()=>{let e=new Event(`resize`);u.forEach(t=>t(e))});g.observe(n);try{e(h)}catch(e){console.error(`Radiant shader failed to start`,e)}return()=>{r=!0,g.disconnect(),s.forEach(e=>window.cancelAnimationFrame(e)),c.forEach(e=>window.clearTimeout(e)),l.forEach(e=>window.clearInterval(e)),i.forEach(({target:e,type:t,fn:n,opts:r})=>e.removeEventListener(t,n,r)),d.forEach(e=>e.getExtension(`WEBGL_lose_context`)?.loseContext())}}function c(e){let{window:t,document:n,requestAnimationFrame:r,cancelAnimationFrame:i,setTimeout:a,clearTimeout:o,setInterval:s,clearInterval:c}=e;(function(){var e=n.getElementById(`canvas`),i=t.matchMedia(`(prefers-reduced-motion: reduce)`).matches,a=e.getContext(`webgl`,{alpha:!0,antialias:!1,preserveDrawingBuffer:!1});if(!a)return;var o=.5,s=1,c=!0,l=`attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }`,u=`precision highp float;
uniform float u_time;
uniform vec2 u_res;
uniform float u_crackSpeed;
uniform float u_lightBleed;
uniform vec2 u_mouse;

// Hash functions for procedural Voronoi
vec2 hash2(vec2 p) {
  p = vec2(dot(p, vec2(127.1, 311.7)),
           dot(p, vec2(269.5, 183.3)));
  return fract(sin(p) * 43758.5453123);
}

float hash1(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

// Voronoi with distance to nearest edge
// Returns: x = dist to nearest center, y = dist to nearest edge, z = cell id
vec3 voronoi(vec2 p, float t) {
  vec2 n = floor(p);
  vec2 f = fract(p);

  // First pass: find nearest cell center
  float minDist = 8.0;
  vec2 nearestCell = vec2(0.0);
  vec2 nearestPoint = vec2(0.0);

  // 3x3 neighbor search — unrolled to avoid non-constant indexing
  vec2 g;
  vec2 o;
  vec2 diff;
  float d;

  g = vec2(-1.0, -1.0); o = hash2(n + g) * 0.5 + 0.25; o = 0.5 + 0.4 * sin(t * 0.3 + 6.2831 * o); diff = g + o - f; d = dot(diff, diff);
  if (d < minDist) { minDist = d; nearestCell = n + g; nearestPoint = diff; }
  g = vec2(0.0, -1.0); o = hash2(n + g) * 0.5 + 0.25; o = 0.5 + 0.4 * sin(t * 0.3 + 6.2831 * o); diff = g + o - f; d = dot(diff, diff);
  if (d < minDist) { minDist = d; nearestCell = n + g; nearestPoint = diff; }
  g = vec2(1.0, -1.0); o = hash2(n + g) * 0.5 + 0.25; o = 0.5 + 0.4 * sin(t * 0.3 + 6.2831 * o); diff = g + o - f; d = dot(diff, diff);
  if (d < minDist) { minDist = d; nearestCell = n + g; nearestPoint = diff; }

  g = vec2(-1.0, 0.0); o = hash2(n + g) * 0.5 + 0.25; o = 0.5 + 0.4 * sin(t * 0.3 + 6.2831 * o); diff = g + o - f; d = dot(diff, diff);
  if (d < minDist) { minDist = d; nearestCell = n + g; nearestPoint = diff; }
  g = vec2(0.0, 0.0); o = hash2(n + g) * 0.5 + 0.25; o = 0.5 + 0.4 * sin(t * 0.3 + 6.2831 * o); diff = g + o - f; d = dot(diff, diff);
  if (d < minDist) { minDist = d; nearestCell = n + g; nearestPoint = diff; }
  g = vec2(1.0, 0.0); o = hash2(n + g) * 0.5 + 0.25; o = 0.5 + 0.4 * sin(t * 0.3 + 6.2831 * o); diff = g + o - f; d = dot(diff, diff);
  if (d < minDist) { minDist = d; nearestCell = n + g; nearestPoint = diff; }

  g = vec2(-1.0, 1.0); o = hash2(n + g) * 0.5 + 0.25; o = 0.5 + 0.4 * sin(t * 0.3 + 6.2831 * o); diff = g + o - f; d = dot(diff, diff);
  if (d < minDist) { minDist = d; nearestCell = n + g; nearestPoint = diff; }
  g = vec2(0.0, 1.0); o = hash2(n + g) * 0.5 + 0.25; o = 0.5 + 0.4 * sin(t * 0.3 + 6.2831 * o); diff = g + o - f; d = dot(diff, diff);
  if (d < minDist) { minDist = d; nearestCell = n + g; nearestPoint = diff; }
  g = vec2(1.0, 1.0); o = hash2(n + g) * 0.5 + 0.25; o = 0.5 + 0.4 * sin(t * 0.3 + 6.2831 * o); diff = g + o - f; d = dot(diff, diff);
  if (d < minDist) { minDist = d; nearestCell = n + g; nearestPoint = diff; }

  // Second pass: find distance to nearest edge
  float minEdge = 8.0;

  g = vec2(-1.0, -1.0); o = hash2(n + g) * 0.5 + 0.25; o = 0.5 + 0.4 * sin(t * 0.3 + 6.2831 * o); diff = g + o - f;
  if (dot(diff - nearestPoint, diff - nearestPoint) > 0.001) { minEdge = min(minEdge, dot(0.5 * (nearestPoint + diff), normalize(diff - nearestPoint))); }
  g = vec2(0.0, -1.0); o = hash2(n + g) * 0.5 + 0.25; o = 0.5 + 0.4 * sin(t * 0.3 + 6.2831 * o); diff = g + o - f;
  if (dot(diff - nearestPoint, diff - nearestPoint) > 0.001) { minEdge = min(minEdge, dot(0.5 * (nearestPoint + diff), normalize(diff - nearestPoint))); }
  g = vec2(1.0, -1.0); o = hash2(n + g) * 0.5 + 0.25; o = 0.5 + 0.4 * sin(t * 0.3 + 6.2831 * o); diff = g + o - f;
  if (dot(diff - nearestPoint, diff - nearestPoint) > 0.001) { minEdge = min(minEdge, dot(0.5 * (nearestPoint + diff), normalize(diff - nearestPoint))); }

  g = vec2(-1.0, 0.0); o = hash2(n + g) * 0.5 + 0.25; o = 0.5 + 0.4 * sin(t * 0.3 + 6.2831 * o); diff = g + o - f;
  if (dot(diff - nearestPoint, diff - nearestPoint) > 0.001) { minEdge = min(minEdge, dot(0.5 * (nearestPoint + diff), normalize(diff - nearestPoint))); }
  g = vec2(0.0, 0.0); o = hash2(n + g) * 0.5 + 0.25; o = 0.5 + 0.4 * sin(t * 0.3 + 6.2831 * o); diff = g + o - f;
  if (dot(diff - nearestPoint, diff - nearestPoint) > 0.001) { minEdge = min(minEdge, dot(0.5 * (nearestPoint + diff), normalize(diff - nearestPoint))); }
  g = vec2(1.0, 0.0); o = hash2(n + g) * 0.5 + 0.25; o = 0.5 + 0.4 * sin(t * 0.3 + 6.2831 * o); diff = g + o - f;
  if (dot(diff - nearestPoint, diff - nearestPoint) > 0.001) { minEdge = min(minEdge, dot(0.5 * (nearestPoint + diff), normalize(diff - nearestPoint))); }

  g = vec2(-1.0, 1.0); o = hash2(n + g) * 0.5 + 0.25; o = 0.5 + 0.4 * sin(t * 0.3 + 6.2831 * o); diff = g + o - f;
  if (dot(diff - nearestPoint, diff - nearestPoint) > 0.001) { minEdge = min(minEdge, dot(0.5 * (nearestPoint + diff), normalize(diff - nearestPoint))); }
  g = vec2(0.0, 1.0); o = hash2(n + g) * 0.5 + 0.25; o = 0.5 + 0.4 * sin(t * 0.3 + 6.2831 * o); diff = g + o - f;
  if (dot(diff - nearestPoint, diff - nearestPoint) > 0.001) { minEdge = min(minEdge, dot(0.5 * (nearestPoint + diff), normalize(diff - nearestPoint))); }
  g = vec2(1.0, 1.0); o = hash2(n + g) * 0.5 + 0.25; o = 0.5 + 0.4 * sin(t * 0.3 + 6.2831 * o); diff = g + o - f;
  if (dot(diff - nearestPoint, diff - nearestPoint) > 0.001) { minEdge = min(minEdge, dot(0.5 * (nearestPoint + diff), normalize(diff - nearestPoint))); }

  float cellId = hash1(nearestCell);
  return vec3(sqrt(minDist), minEdge, cellId);
}

// Simpler Voronoi for micro fractures (just edge distance)
float voronoiEdge(vec2 p, float t) {
  vec2 n = floor(p);
  vec2 f = fract(p);
  float minDist = 8.0;
  vec2 nearPt = vec2(0.0);
  vec2 g; vec2 o; vec2 diff; float d;

  g = vec2(-1.0, -1.0); o = hash2(n + g); o = 0.5 + 0.35 * sin(t * 0.5 + 6.2831 * o); diff = g + o - f; d = dot(diff, diff);
  if (d < minDist) { minDist = d; nearPt = diff; }
  g = vec2(0.0, -1.0); o = hash2(n + g); o = 0.5 + 0.35 * sin(t * 0.5 + 6.2831 * o); diff = g + o - f; d = dot(diff, diff);
  if (d < minDist) { minDist = d; nearPt = diff; }
  g = vec2(1.0, -1.0); o = hash2(n + g); o = 0.5 + 0.35 * sin(t * 0.5 + 6.2831 * o); diff = g + o - f; d = dot(diff, diff);
  if (d < minDist) { minDist = d; nearPt = diff; }
  g = vec2(-1.0, 0.0); o = hash2(n + g); o = 0.5 + 0.35 * sin(t * 0.5 + 6.2831 * o); diff = g + o - f; d = dot(diff, diff);
  if (d < minDist) { minDist = d; nearPt = diff; }
  g = vec2(0.0, 0.0); o = hash2(n + g); o = 0.5 + 0.35 * sin(t * 0.5 + 6.2831 * o); diff = g + o - f; d = dot(diff, diff);
  if (d < minDist) { minDist = d; nearPt = diff; }
  g = vec2(1.0, 0.0); o = hash2(n + g); o = 0.5 + 0.35 * sin(t * 0.5 + 6.2831 * o); diff = g + o - f; d = dot(diff, diff);
  if (d < minDist) { minDist = d; nearPt = diff; }
  g = vec2(-1.0, 1.0); o = hash2(n + g); o = 0.5 + 0.35 * sin(t * 0.5 + 6.2831 * o); diff = g + o - f; d = dot(diff, diff);
  if (d < minDist) { minDist = d; nearPt = diff; }
  g = vec2(0.0, 1.0); o = hash2(n + g); o = 0.5 + 0.35 * sin(t * 0.5 + 6.2831 * o); diff = g + o - f; d = dot(diff, diff);
  if (d < minDist) { minDist = d; nearPt = diff; }
  g = vec2(1.0, 1.0); o = hash2(n + g); o = 0.5 + 0.35 * sin(t * 0.5 + 6.2831 * o); diff = g + o - f; d = dot(diff, diff);
  if (d < minDist) { minDist = d; nearPt = diff; }

  float minEdge = 8.0;
  g = vec2(-1.0, -1.0); o = hash2(n + g); o = 0.5 + 0.35 * sin(t * 0.5 + 6.2831 * o); diff = g + o - f;
  if (dot(diff - nearPt, diff - nearPt) > 0.001) { minEdge = min(minEdge, dot(0.5 * (nearPt + diff), normalize(diff - nearPt))); }
  g = vec2(0.0, -1.0); o = hash2(n + g); o = 0.5 + 0.35 * sin(t * 0.5 + 6.2831 * o); diff = g + o - f;
  if (dot(diff - nearPt, diff - nearPt) > 0.001) { minEdge = min(minEdge, dot(0.5 * (nearPt + diff), normalize(diff - nearPt))); }
  g = vec2(1.0, -1.0); o = hash2(n + g); o = 0.5 + 0.35 * sin(t * 0.5 + 6.2831 * o); diff = g + o - f;
  if (dot(diff - nearPt, diff - nearPt) > 0.001) { minEdge = min(minEdge, dot(0.5 * (nearPt + diff), normalize(diff - nearPt))); }
  g = vec2(-1.0, 0.0); o = hash2(n + g); o = 0.5 + 0.35 * sin(t * 0.5 + 6.2831 * o); diff = g + o - f;
  if (dot(diff - nearPt, diff - nearPt) > 0.001) { minEdge = min(minEdge, dot(0.5 * (nearPt + diff), normalize(diff - nearPt))); }
  g = vec2(0.0, 0.0); o = hash2(n + g); o = 0.5 + 0.35 * sin(t * 0.5 + 6.2831 * o); diff = g + o - f;
  if (dot(diff - nearPt, diff - nearPt) > 0.001) { minEdge = min(minEdge, dot(0.5 * (nearPt + diff), normalize(diff - nearPt))); }
  g = vec2(1.0, 0.0); o = hash2(n + g); o = 0.5 + 0.35 * sin(t * 0.5 + 6.2831 * o); diff = g + o - f;
  if (dot(diff - nearPt, diff - nearPt) > 0.001) { minEdge = min(minEdge, dot(0.5 * (nearPt + diff), normalize(diff - nearPt))); }
  g = vec2(-1.0, 1.0); o = hash2(n + g); o = 0.5 + 0.35 * sin(t * 0.5 + 6.2831 * o); diff = g + o - f;
  if (dot(diff - nearPt, diff - nearPt) > 0.001) { minEdge = min(minEdge, dot(0.5 * (nearPt + diff), normalize(diff - nearPt))); }
  g = vec2(0.0, 1.0); o = hash2(n + g); o = 0.5 + 0.35 * sin(t * 0.5 + 6.2831 * o); diff = g + o - f;
  if (dot(diff - nearPt, diff - nearPt) > 0.001) { minEdge = min(minEdge, dot(0.5 * (nearPt + diff), normalize(diff - nearPt))); }
  g = vec2(1.0, 1.0); o = hash2(n + g); o = 0.5 + 0.35 * sin(t * 0.5 + 6.2831 * o); diff = g + o - f;
  if (dot(diff - nearPt, diff - nearPt) > 0.001) { minEdge = min(minEdge, dot(0.5 * (nearPt + diff), normalize(diff - nearPt))); }

  return minEdge;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  vec2 mouseOffset = vec2(0.0);
  if (u_mouse.x > 0.0) {
    vec2 mUV = u_mouse / u_res;
    mouseOffset = -(mUV - 0.5) * 0.15;
  }
  vec2 p = (gl_FragCoord.xy - u_res * 0.5) / min(u_res.x, u_res.y);

  float t = u_time * u_crackSpeed;

  // Subtle heat shimmer distortion
  vec2 shimmer = vec2(
    sin(p.y * 12.0 + t * 2.3) * 0.003,
    cos(p.x * 10.0 + t * 1.7) * 0.003
  );
  p += shimmer;

  // Macro Voronoi fractures — foreground layer, stronger parallax
  vec2 macroUV = (p + mouseOffset * 1.0) * 3.5 + 0.5;
  vec3 macro = voronoi(macroUV, t);
  float macroCenterDist = macro.x;
  float macroEdge = macro.y;
  float cellId = macro.z;

  // Micro fractures — background layer, subtler parallax (inverted for depth)
  float microEdge = voronoiEdge((p + mouseOffset * 2.5) * 9.0 + vec2(3.7, 1.2), t * 0.7);

  // Time-varying crack widths
  float crackPulse = 0.5 + 0.3 * sin(t * 1.5) + 0.2 * sin(t * 2.7 + 1.0);
  float macroCrackWidth = 0.04 * crackPulse;
  float microCrackWidth = 0.025 * crackPulse;

  // Crack intensity (how close to a crack edge)
  float macroCrack = 1.0 - smoothstep(0.0, macroCrackWidth, macroEdge);
  float microCrack = 1.0 - smoothstep(0.0, microCrackWidth, microEdge);

  // Combined crack pattern — macro dominates, micro adds detail
  float crack = macroCrack + microCrack * 0.4;
  crack = clamp(crack, 0.0, 1.0);

  // Fresnel-like glow at crack edges (wider glow around cracks)
  float macroGlow = 1.0 - smoothstep(0.0, macroCrackWidth * 4.0, macroEdge);
  float microGlow = 1.0 - smoothstep(0.0, microCrackWidth * 3.0, microEdge);
  float glow = macroGlow * 0.7 + microGlow * 0.3;

  // Per-cell glass color variation (thickness differences)
  float cellThickness = 0.6 + 0.4 * cellId;
  float cellHueShift = cellId * 0.3;

  // Base amber/caramel glass color
  vec3 amber = vec3(0.78, 0.585, 0.424);      // #c8956c
  vec3 caramel = vec3(0.831, 0.647, 0.455);    // #d4a574
  vec3 deepAmber = vec3(0.29, 0.125, 0.0);     // #4a2000

  // Glass surface — varies per cell
  vec3 glassColor = mix(amber, caramel, cellHueShift);
  glassColor = mix(deepAmber, glassColor, cellThickness);

  // Subtle center-to-edge gradient within each cell (thinner at edges)
  float cellGrad = smoothstep(0.0, 0.5, macroCenterDist);
  glassColor = mix(glassColor * 1.1, glassColor * 0.85, cellGrad);

  // Pink/rose gold refraction tint near cracks
  vec3 roseGold = vec3(0.9, 0.65, 0.6);
  float refractTint = glow * (0.3 + 0.2 * sin(cellId * 12.0 + t * 0.8));
  glassColor = mix(glassColor, roseGold, refractTint * 0.25);

  // Light bleeding through cracks
  vec3 crackLight = vec3(1.0, 0.91, 0.75);     // #ffe8c0
  vec3 crackBright = vec3(1.0, 0.96, 0.9);     // #fff5e6
  vec3 lightColor = mix(crackLight, crackBright, crack);

  // Apply crack lighting with light bleed control
  float lightIntensity = crack * u_lightBleed;
  float glowIntensity = glow * u_lightBleed * 0.5;

  // Combine glass surface with crack light
  vec3 col = glassColor;

  // Soft glow around cracks (the light bleed)
  col = mix(col, lightColor * 0.8, glowIntensity);

  // Bright crack lines themselves
  col = mix(col, lightColor, lightIntensity);

  // Add subtle inner glow / subsurface scattering feel
  float sss = 0.5 + 0.5 * sin(p.x * 3.0 + t * 0.5) * sin(p.y * 2.5 + t * 0.3);
  col += vec3(0.05, 0.03, 0.01) * sss * cellThickness;

  // Vignette
  float vig = 1.0 - dot(p * 0.8, p * 0.8);
  vig = smoothstep(0.0, 1.0, vig);
  col *= 0.6 + 0.4 * vig;

  // Tone mapping — keep it warm
  col = pow(col, vec3(0.95));

  gl_FragColor = vec4(col, 1.0);
}`;function d(e,t){var n=a.createShader(e);return a.shaderSource(n,t),a.compileShader(n),a.getShaderParameter(n,a.COMPILE_STATUS)||console.error(a.getShaderInfoLog(n)),n}var f=a.createProgram();a.attachShader(f,d(a.VERTEX_SHADER,l)),a.attachShader(f,d(a.FRAGMENT_SHADER,u)),a.linkProgram(f),a.getProgramParameter(f,a.LINK_STATUS)||console.error(a.getProgramInfoLog(f)),a.useProgram(f);var p=a.createBuffer();a.bindBuffer(a.ARRAY_BUFFER,p),a.bufferData(a.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),a.STATIC_DRAW);var m=a.getAttribLocation(f,`a_pos`);a.enableVertexAttribArray(m),a.vertexAttribPointer(m,2,a.FLOAT,!1,0,0);var h=a.getUniformLocation(f,`u_time`),g=a.getUniformLocation(f,`u_res`),_=a.getUniformLocation(f,`u_crackSpeed`),v=a.getUniformLocation(f,`u_lightBleed`),y=a.getUniformLocation(f,`u_mouse`),b=-1,x=-1,S=Math.min(t.devicePixelRatio||1,2);e.addEventListener(`mousemove`,function(t){b=t.clientX*S,x=(e.clientHeight-t.clientY)*S}),e.addEventListener(`mouseleave`,function(){b=-1,x=-1}),e.addEventListener(`touchstart`,function(t){t.preventDefault();var n=t.touches[0];b=n.clientX*S,x=(e.clientHeight-n.clientY)*S},{passive:!1}),e.addEventListener(`touchmove`,function(t){t.preventDefault();var n=t.touches[0];b=n.clientX*S,x=(e.clientHeight-n.clientY)*S},{passive:!1}),e.addEventListener(`touchend`,function(){b=-1,x=-1});var C=!0;function w(){C=!1;var t=Math.round(e.clientWidth*S),n=Math.round(e.clientHeight*S);(e.width!==t||e.height!==n)&&(e.width=t,e.height=n,a.viewport(0,0,t,n),a.uniform2f(g,e.width,e.height))}function T(e){c&&(C&&w(),a.uniform1f(h,i?0:e*.001),a.uniform1f(_,o),a.uniform1f(v,s),a.uniform2f(y,b,x),a.drawArrays(a.TRIANGLES,0,3),r(T))}t.addEventListener(`resize`,function(){C=!0}),w(),r(T),n.addEventListener(`visibilitychange`,function(){n.hidden?c=!1:(c=!0,r(T))}),t.addEventListener(`message`,function(e){if(e.data&&e.data.type===`param`)switch(e.data.name){case`CRACK_SPEED`:o=e.data.value;break;case`LIGHT_BLEED`:s=e.data.value}})})()}var l=e();function u({className:e,children:t}){let n=(0,i.useRef)(null),a=(0,i.useRef)(null),[o,u]=(0,i.useState)(!1);return(0,i.useEffect)(()=>{let e=n.current;if(!e)return;if(typeof IntersectionObserver>`u`)return u(!0);let t=new IntersectionObserver(([e])=>u(e.isIntersecting));return t.observe(e),()=>t.disconnect()},[]),(0,i.useEffect)(()=>{if(o&&a.current&&n.current)return s(c,a.current,n.current)},[o]),(0,l.jsxs)(`div`,{ref:n,className:r(`relative overflow-hidden`,e),style:{background:`#0a0a0a`},children:[o?(0,l.jsx)(`canvas`,{ref:a,className:`absolute inset-0 block h-full w-full`}):null,t?(0,l.jsx)(`div`,{className:`relative h-full`,children:t}):null]})}function d(){return(0,l.jsx)(u,{className:`h-[200px] w-[360px] rounded-xl`})}export{d as default};