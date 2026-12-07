import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";var i=t(n(),1),a=/^(mouse|pointer|touch|click|dblclick|wheel|contextmenu)/;function o(e,t){let n=t.getBoundingClientRect(),r=e=>({identifier:e.identifier,force:e.force,clientX:e.clientX-n.left,clientY:e.clientY-n.top,pageX:e.clientX-n.left,pageY:e.clientY-n.top,screenX:e.clientX-n.left,screenY:e.clientY-n.top}),i=e=>e?Array.from(e).map(r):[];return new Proxy(e,{get(e,t){let r=e;switch(t){case`clientX`:case`pageX`:case`x`:case`screenX`:case`offsetX`:return r.clientX-n.left;case`clientY`:case`pageY`:case`y`:case`screenY`:case`offsetY`:return r.clientY-n.top;case`touches`:return i(r.touches);case`changedTouches`:return i(r.changedTouches);case`targetTouches`:return i(r.targetTouches)}let a=Reflect.get(e,t,e);return typeof a==`function`?a.bind(e):a}})}function s(e,t,n){let r=!1,i=[],s=new Set,c=new Set,l=new Set,u=[],d=[],f=t.addEventListener.bind(t),p=(e,n,r,s)=>{if(n===`message`)return;if(e===window&&n===`resize`){u.push(r);return}let c=a.test(n)?e=>r(o(e,t)):e=>r(e);e===t?f(n,c,s):e.addEventListener(n,c,s),i.push({target:e,type:n,fn:c,opts:s})};t.addEventListener=((e,n,r)=>{if(typeof n!=`function`)return f(e,n,r);p(t,e,n,r)});let m=t.getContext.bind(t);t.getContext=((e,t)=>{let n=m(e,t);return n&&(e===`webgl`||e===`webgl2`||e===`experimental-webgl`)&&d.push(n),n});let h={window:{get innerWidth(){return n.clientWidth},get innerHeight(){return n.clientHeight},get devicePixelRatio(){return Math.min(window.devicePixelRatio||1,2)},matchMedia:e=>window.matchMedia(e),location:{search:``,hash:``,href:``},performance:window.performance,addEventListener:(e,t,n)=>p(window,e,t,n),removeEventListener:()=>{},getComputedStyle:e=>window.getComputedStyle(e)},document:{getElementById:e=>e===`canvas`?t:n.querySelector(`#${e}`),querySelector:e=>/canvas/.test(e)?t:n.querySelector(e),createElement:e=>document.createElement(e),get hidden(){return document.hidden},get body(){return n},get documentElement(){return n},addEventListener:(e,t,n)=>p(document,e,t,n),removeEventListener:()=>{}},requestAnimationFrame:e=>{if(r)return 0;let t=window.requestAnimationFrame(n=>{s.delete(t),r||e(n)});return s.add(t),t},cancelAnimationFrame:e=>{s.delete(e),window.cancelAnimationFrame(e)},setTimeout:(e,t)=>{if(r)return 0;let n=window.setTimeout(()=>{c.delete(n),r||e()},t);return c.add(n),n},clearTimeout:e=>{e!==void 0&&(c.delete(e),window.clearTimeout(e))},setInterval:(e,t)=>{if(r)return 0;let n=window.setInterval(()=>!r&&e(),t);return l.add(n),n},clearInterval:e=>{e!==void 0&&(l.delete(e),window.clearInterval(e))}},g=new ResizeObserver(()=>{let e=new Event(`resize`);u.forEach(t=>t(e))});g.observe(n);try{e(h)}catch(e){console.error(`Radiant shader failed to start`,e)}return()=>{r=!0,g.disconnect(),s.forEach(e=>window.cancelAnimationFrame(e)),c.forEach(e=>window.clearTimeout(e)),l.forEach(e=>window.clearInterval(e)),i.forEach(({target:e,type:t,fn:n,opts:r})=>e.removeEventListener(t,n,r)),d.forEach(e=>e.getExtension(`WEBGL_lose_context`)?.loseContext())}}function c(e){let{window:t,document:n,requestAnimationFrame:r,cancelAnimationFrame:i,setTimeout:a,clearTimeout:o,setInterval:s,clearInterval:c}=e;(function(){var e=n.getElementById(`canvas`),i=t.matchMedia(`(prefers-reduced-motion: reduce)`).matches,a=new URLSearchParams(t.location.search),o=parseFloat(a.get(`p`))||1,s=e.getContext(`webgl`,{alpha:!0,antialias:!1,preserveDrawingBuffer:!1});if(!s)return;var c=!1,l=0,u=0,d=0,f=0;e.addEventListener(`mousedown`,function(e){c=!0,l=e.clientX,u=e.clientY}),e.addEventListener(`mousemove`,function(e){if(c){var t=e.clientX-l,n=e.clientY-u;d+=t*.005,f+=n*.005,l=e.clientX,u=e.clientY}}),e.addEventListener(`mouseup`,function(){c=!1}),e.addEventListener(`mouseleave`,function(){c=!1}),e.addEventListener(`touchstart`,function(e){e.touches.length===1&&(c=!0,l=e.touches[0].clientX,u=e.touches[0].clientY)}),e.addEventListener(`touchmove`,function(e){if(c&&e.touches.length===1){e.preventDefault();var t=e.touches[0].clientX-l,n=e.touches[0].clientY-u;d+=t*.005,f+=n*.005,l=e.touches[0].clientX,u=e.touches[0].clientY}},{passive:!1}),e.addEventListener(`touchend`,function(){c=!1});var p=`attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }`,m=`precision highp float;
uniform float u_time;
uniform vec2 u_res;
uniform float u_growthSpeed;
uniform float u_refraction;
uniform float u_rotX;
uniform float u_rotY;
uniform vec2 u_center;
uniform float u_scale;

#define PI 3.14159265359
#define TAU 6.28318530718
#define MAX_STEPS 48
#define MAX_DIST 25.0
#define SURF_DIST 0.004

// ── Rotation matrices ──
mat2 rot2(float a) {
  float c = cos(a), s = sin(a);
  return mat2(c, -s, s, c);
}

// ── Hash / noise ──
float hash(float n) { return fract(sin(n) * 43758.5453123); }
float hash2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

float noise(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float n = i.x + i.y * 157.0 + i.z * 113.0;
  return mix(
    mix(mix(hash(n), hash(n + 1.0), f.x),
        mix(hash(n + 157.0), hash(n + 158.0), f.x), f.y),
    mix(mix(hash(n + 113.0), hash(n + 114.0), f.x),
        mix(hash(n + 270.0), hash(n + 271.0), f.x), f.y),
    f.z);
}

// ── SDF primitives ──

// Hexagonal prism: p is position, h.x = radius, h.y = half-height
float sdHexPrism(vec3 p, vec2 h) {
  vec3 q = abs(p);
  float d1 = q.z - h.y;
  float d2 = max(q.x * 0.866025 + q.y * 0.5, q.y) - h.x;
  return min(max(d1, d2), 0.0) + length(max(vec2(d1, d2), 0.0));
}

// Octahedron SDF
float sdOctahedron(vec3 p, float s) {
  p = abs(p);
  float m = p.x + p.y + p.z - s;
  vec3 q;
  if (3.0 * p.x < m) q = p.xyz;
  else if (3.0 * p.y < m) q = p.yzx;
  else if (3.0 * p.z < m) q = p.zxy;
  else return m * 0.57735027;
  float k = clamp(0.5 * (q.z - q.y + s), 0.0, s);
  return length(vec3(q.x, q.y - s + k, q.z - k));
}

// Box SDF
float sdBox(vec3 p, vec3 b) {
  vec3 q = abs(p) - b;
  return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0);
}

// Smooth minimum for crystal cluster blending
float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

// Sharp minimum — preserves facets
float sharpMin(float a, float b, float k) {
  return min(a, b) - max(k - abs(a - b), 0.0) * 0.25 / k;
}

// ── Crystal visibility: u_growthSpeed controls count, quick fade-in on load ──

// ── Single crystal shaft: hex prism with hex pyramid termination ──
float crystalShaft(vec3 p, float radius, float height, float pointiness) {
  // height = total crystal height from base to tip
  float taperLen = min(radius * pointiness, height * 0.4);
  
  // Shift so base is at y=0, crystal grows upward
  p.y -= height * 0.5;
  
  // Hex prism along Y covering full crystal height
  float body = sdHexPrism(p.xzy, vec2(radius, height * 0.5));
  
  // Hex pyramid termination: 6 flat faces converging to a point
  float tipLocal = height * 0.5;
  float slope = radius / taperLen;
  vec3 q = abs(p);
  float hexDist = max(q.x * 0.866025 + q.z * 0.5, q.z);
  float pyramid = hexDist - max(0.0, tipLocal - p.y) * slope;
  
  return max(body, pyramid);
}

// ── Scene: cluster of crystal formations ──
float sceneSDF(vec3 p, float t) {
  float d = MAX_DIST;
  float density = u_growthSpeed;
  float ga = smoothstep(0.0, 2.5, t);  // quick 2.5s fade-in on load
  
  // --- Main crystals (always visible, threshold < 0.5) ---
  
  // Central crystal — tallest
  {
    vec3 cp = p - vec3(0.0, -1.0, 0.0);
    cp.xz = rot2(0.05) * cp.xz;
    d = min(d, crystalShaft(cp, 0.5 * ga, 2.8 * ga, 2.2));
  }
  // Right crystal
  if (density > 0.3) {
    vec3 cp = p - vec3(0.4, -1.0, 0.1);
    cp.xy = rot2(-0.3) * cp.xy;
    cp.xz = rot2(0.2) * cp.xz;
    d = min(d, crystalShaft(cp, 0.4 * ga, 2.2 * ga, 2.0));
  }
  // Left crystal
  if (density > 0.3) {
    vec3 cp = p - vec3(-0.45, -1.0, -0.1);
    cp.xy = rot2(0.35) * cp.xy;
    cp.xz = rot2(-0.3) * cp.xz;
    d = min(d, crystalShaft(cp, 0.38 * ga, 2.0 * ga, 1.9));
  }
  // Back crystal
  if (density > 0.5) {
    vec3 cp = p - vec3(0.1, -1.0, -0.5);
    cp.yz = rot2(-0.3) * cp.yz;
    cp.xz = rot2(0.5) * cp.xz;
    d = min(d, crystalShaft(cp, 0.32 * ga, 1.8 * ga, 2.3));
  }
  // Back-left
  if (density > 0.5) {
    vec3 cp = p - vec3(-0.5, -1.0, -0.4);
    cp.xy = rot2(0.35) * cp.xy;
    cp.yz = rot2(-0.25) * cp.yz;
    d = min(d, crystalShaft(cp, 0.3 * ga, 1.5 * ga, 2.0));
  }
  // Front-left — small
  if (density > 0.8) {
    vec3 cp = p - vec3(-0.35, -1.0, 0.45);
    cp.xy = rot2(0.4) * cp.xy;
    cp.yz = rot2(0.3) * cp.yz;
    d = min(d, crystalShaft(cp, 0.26 * ga, 1.3 * ga, 2.1));
  }
  // Front-right — small
  if (density > 0.8) {
    vec3 cp = p - vec3(0.5, -1.0, 0.35);
    cp.xy = rot2(-0.5) * cp.xy;
    cp.xz = rot2(-0.2) * cp.xz;
    d = min(d, crystalShaft(cp, 0.22 * ga, 1.0 * ga, 2.4));
  }
  
  // --- Accent crystals (density > 1.0) ---
  if (density > 1.0) {
    { vec3 cp = p - vec3(0.65, -1.0, 0.3); cp.xy = rot2(-0.6) * cp.xy; cp.xz = rot2(0.8) * cp.xz;
      d = min(d, crystalShaft(cp, 0.12 * ga, 0.5 * ga, 2.0)); }
    { vec3 cp = p - vec3(-0.6, -1.0, 0.5); cp.xy = rot2(0.55) * cp.xy; cp.xz = rot2(-0.6) * cp.xz;
      d = min(d, crystalShaft(cp, 0.1 * ga, 0.4 * ga, 2.2)); }
    { vec3 cp = p - vec3(0.3, -1.0, -0.6); cp.xy = rot2(-0.4) * cp.xy; cp.yz = rot2(-0.5) * cp.yz;
      d = min(d, crystalShaft(cp, 0.14 * ga, 0.55 * ga, 1.8)); }
    { vec3 cp = p - vec3(-0.25, -1.0, -0.55); cp.xy = rot2(0.5) * cp.xy; cp.yz = rot2(-0.35) * cp.yz;
      d = min(d, crystalShaft(cp, 0.11 * ga, 0.45 * ga, 2.1)); }
  }
  
  // --- Outer ring of medium crystals (density > 1.4) ---
  if (density > 1.4) {
    { vec3 cp = p - vec3(0.8, -1.0, 0.0); cp.xy = rot2(-0.55) * cp.xy; cp.xz = rot2(0.1) * cp.xz;
      d = min(d, crystalShaft(cp, 0.28 * ga, 1.6 * ga, 2.0)); }
    { vec3 cp = p - vec3(-0.7, -1.0, 0.4); cp.xy = rot2(0.5) * cp.xy; cp.xz = rot2(-0.4) * cp.xz;
      d = min(d, crystalShaft(cp, 0.25 * ga, 1.4 * ga, 2.1)); }
    { vec3 cp = p - vec3(0.2, -1.0, 0.75); cp.xy = rot2(-0.2) * cp.xy; cp.yz = rot2(0.5) * cp.yz;
      d = min(d, crystalShaft(cp, 0.22 * ga, 1.2 * ga, 2.3)); }
    { vec3 cp = p - vec3(-0.3, -1.0, -0.7); cp.xy = rot2(0.45) * cp.xy; cp.yz = rot2(-0.4) * cp.yz;
      d = min(d, crystalShaft(cp, 0.24 * ga, 1.3 * ga, 1.9)); }
  }
  
  // --- Dense procedural crystal bed (density > 1.7) ---
  if (density > 1.7) {
    for (int i = 0; i < 8; i++) {
      float fi = float(i);
      float angle = fi * 0.785 + 0.15;
      float dist = 0.65 + sin(fi * 2.7) * 0.2;
      vec3 cp = p - vec3(cos(angle) * dist, -1.0, sin(angle) * dist);
      float tiltAngle = 0.6 + sin(fi * 3.1) * 0.25;
      cp.xy = rot2(cos(angle) * tiltAngle) * cp.xy;
      cp.yz = rot2(sin(angle) * tiltAngle * 0.5) * cp.yz;
      float r = (0.08 + sin(fi * 4.3) * 0.04) * ga;
      float h = (0.4 + sin(fi * 2.1) * 0.15) * ga;
      d = min(d, crystalShaft(cp, r, h, 2.0));
    }
  }
  
  return d;
}

// ── Raymarching ──
float march(vec3 ro, vec3 rd, float t) {
  float d = 0.0;
  for (int i = 0; i < MAX_STEPS; i++) {
    vec3 p = ro + rd * d;
    float ds = sceneSDF(p, t);
    d += ds;
    if (ds < SURF_DIST || d > MAX_DIST) break;
  }
  return d;
}

// ── Normal via tetrahedron technique (4 samples instead of 6) ──
vec3 getNormal(vec3 p, float t) {
  const vec2 e = vec2(0.008, -0.008);
  return normalize(
    e.xyy * sceneSDF(p + e.xyy, t) +
    e.yyx * sceneSDF(p + e.yyx, t) +
    e.yxy * sceneSDF(p + e.yxy, t) +
    e.xxx * sceneSDF(p + e.xxx, t)
  );
}

// ── Spectral color for prismatic dispersion ──
vec3 spectral(float t) {
  t = fract(t);
  vec3 c;
  if (t < 0.17) c = mix(vec3(0.4, 0.0, 0.6), vec3(0.15, 0.15, 1.0), t / 0.17);
  else if (t < 0.33) c = mix(vec3(0.15, 0.15, 1.0), vec3(0.0, 0.85, 0.7), (t - 0.17) / 0.16);
  else if (t < 0.5) c = mix(vec3(0.0, 0.85, 0.7), vec3(0.0, 1.0, 0.15), (t - 0.33) / 0.17);
  else if (t < 0.67) c = mix(vec3(0.0, 1.0, 0.15), vec3(1.0, 0.95, 0.0), (t - 0.5) / 0.17);
  else if (t < 0.83) c = mix(vec3(1.0, 0.95, 0.0), vec3(1.0, 0.35, 0.0), (t - 0.67) / 0.16);
  else c = mix(vec3(1.0, 0.35, 0.0), vec3(0.55, 0.0, 0.35), (t - 0.83) / 0.17);
  return c;
}

// ── Fresnel approximation ──
float fresnel(vec3 rd, vec3 n, float ior) {
  float cosI = abs(dot(rd, n));
  float r0 = (1.0 - ior) / (1.0 + ior);
  r0 = r0 * r0;
  return r0 + (1.0 - r0) * pow(1.0 - cosI, 5.0);
}

// ── Interior refraction march for internal color ──
vec3 internalColor(vec3 p, vec3 rd, vec3 n, float t) {
  float ior = 1.55;  // quartz IOR
  vec3 refractDir = refract(rd, n, 1.0 / ior);
  if (length(refractDir) < 0.01) refractDir = reflect(rd, n);
  
  // Estimate internal path length from single interior sample (smooth, no streaks)
  float sd = sceneSDF(p - n * 0.3, t);
  float pathLen = clamp(-sd * 3.0 + 0.3, 0.1, 1.0);
  
  // Prismatic color based on refracted path length + direction
  float specPhase = pathLen * 2.0 + dot(refractDir, vec3(1.0, 0.5, 0.3)) * 0.25;
  specPhase += t * 0.15;
  
  // Chromatic dispersion: separate R/G/B slightly
  float cr = pathLen * 1.95 + dot(refractDir, vec3(1.0, 0.3, 0.2)) * 0.55;
  float cg = pathLen * 2.0 + dot(refractDir, vec3(0.3, 1.0, 0.2)) * 0.55;
  float cb = pathLen * 2.05 + dot(refractDir, vec3(0.2, 0.3, 1.0)) * 0.55;
  
  vec3 prism = vec3(
    spectral(cr * 0.3 + t * 0.05).r,
    spectral(cg * 0.3 + t * 0.05).g,
    spectral(cb * 0.3 + t * 0.05).b
  );
  
  // Absorption — deeper = warmer amber
  vec3 absorption = exp(-pathLen * vec3(0.15, 0.7, 1.8));
  
  return prism * 0.3 + absorption * 0.7;
}

// ── Soft shadow for depth ──
float softShadow(vec3 ro, vec3 rd, float tmin, float tmax, float k, float t) {
  float res = 1.0;
  float d = tmin;
  for (int i = 0; i < 20; i++) {
    float h = sceneSDF(ro + rd * d, t);
    res = min(res, k * h / d);
    d += clamp(h, 0.01, 0.2);
    if (h < 0.001 || d > tmax) break;
  }
  return clamp(res, 0.0, 1.0);
}

// ── Ambient occlusion ──
float ao(vec3 p, vec3 n, float t) {
  float h1 = 0.05, h2 = 0.2;
  float d1 = sceneSDF(p + n * h1, t);
  float d2 = sceneSDF(p + n * h2, t);
  return clamp(1.0 - 1.5 * ((h1 - d1) + (h2 - d2) * 0.5), 0.0, 1.0);
}

// ── Facet sparkle — highlights at sharp edges ──
float facetSparkle(vec3 p, vec3 n, vec3 rd, vec3 lightDir, float t) {
  // Detect edges via SDF gradient discontinuity (3 SDF calls instead of 18)
  float e = 0.005;
  float d0 = sceneSDF(p, t);
  float dx = sceneSDF(p + vec3(e, 0, 0), t);
  float dy = sceneSDF(p + vec3(0, e, 0), t);
  float edginess = abs(dx - d0) + abs(dy - d0);
  edginess = smoothstep(0.001, 0.008, edginess);
  
  // Specular highlight at edges
  vec3 h = normalize(lightDir - rd);
  float spec = pow(max(dot(n, h), 0.0), 200.0);
  
  // Animated sparkle
  float flicker = sin(dot(p, vec3(13.7, 7.3, 11.1)) * 50.0 + t * 3.0) * 0.5 + 0.5;
  flicker *= sin(dot(p, vec3(5.3, 17.1, 3.7)) * 30.0 + t * 5.0) * 0.5 + 0.5;
  
  return (spec * 3.0 + edginess * flicker * 0.8) * smoothstep(0.1, 0.3, edginess);
}

void main() {
  vec2 origin = u_scale > 0.0 ? u_center : vec2(0.5);
  float sc = u_scale > 0.0 ? u_scale : 1.0;
  vec2 uv = (gl_FragCoord.xy - u_res * origin) / (min(u_res.x, u_res.y) * sc);
  float t = u_time;
  float slowT = t * 0.2;
  
  // ── Camera: slowly orbiting the crystal cluster ──
  float camAngle = slowT * 0.3 + u_rotX;
  float camRadius = 5.5;
  float camHeight = clamp(1.0 + sin(slowT * 0.4) * 0.4 + u_rotY, -1.5, 4.0);
  vec3 ro = vec3(
    sin(camAngle) * camRadius,
    camHeight,
    cos(camAngle) * camRadius
  );
  vec3 target = vec3(0.0, -0.3, 0.0);
  
  // Look-at camera matrix
  vec3 fwd = normalize(target - ro);
  vec3 right = normalize(cross(fwd, vec3(0, 1, 0)));
  vec3 up = cross(right, fwd);
  vec3 rd = normalize(fwd * 1.1 + right * uv.x + up * uv.y);
  
  // ── Lights ──
  vec3 light1Dir = normalize(vec3(0.8, 1.2, 0.6));
  vec3 light1Col = vec3(1.0, 0.92, 0.8) * 1.5;
  vec3 light2Dir = normalize(vec3(-0.5, 0.3, -0.8));
  vec3 light2Col = vec3(0.6, 0.7, 1.0) * 0.6;
  vec3 light3Dir = normalize(vec3(0.0, -0.5, 1.0));
  vec3 light3Col = vec3(0.9, 0.75, 0.5) * 0.4;
  
  // ── March ──
  float d = march(ro, rd, t);
  
  // ── Background ──
  // Dramatic background with crystal glow
  vec3 col = vec3(0.025, 0.02, 0.028);
  // Warm radial glow centered on crystal cluster
  vec2 center = (vec2(0.5, 0.45) - 0.5) * 2.0;  // slightly above center
  float glowDist = length(uv - center * 0.1);
  col += vec3(0.12, 0.07, 0.04) * exp(-glowDist * 1.5);
  // Subtle color gradient top to bottom
  col += vec3(0.02, 0.015, 0.03) * (1.0 - uv.y);
  // Strong vignette
  float vig = 1.0 - dot(uv, uv) * 0.6;
  col *= vig;
  
  if (d < MAX_DIST) {
    vec3 p = ro + rd * d;
    vec3 n = getNormal(p, t);
    
    // ── Lighting ──
    float diff1 = max(dot(n, light1Dir), 0.0);
    float diff2 = max(dot(n, light2Dir), 0.0);
    float diff3 = max(dot(n, light3Dir), 0.0);
    
    // Specular (high power for glassy facets)
    vec3 h1 = normalize(light1Dir - rd);
    vec3 h2 = normalize(light2Dir - rd);
    float spec1 = pow(max(dot(n, h1), 0.0), 90.0);
    float spec2 = pow(max(dot(n, h2), 0.0), 60.0);
    
    // Fresnel for crystal transparency/reflection balance
    float fres = fresnel(rd, n, 1.55);
    
    // Ambient occlusion
    float occ = ao(p, n, t);
    
    // Quick shadow estimate
    float sha = smoothstep(0.0, 0.5, sceneSDF(p + light1Dir * 0.3, t));
    
    {
      // ── Crystal material ──
      
      // Base crystal color: warm amber with depth gradient
      float heightFade = smoothstep(-1.2, 1.5, p.y);
      vec3 crystalBase = mix(vec3(0.8, 0.35, 0.12), vec3(1.0, 0.55, 0.22), heightFade);
      crystalBase += noise(p * 6.0 + t * 0.1) * vec3(0.1, 0.05, -0.05);
      
      // Internal refraction colors
      vec3 interior = internalColor(p, rd, n, t);
      interior *= u_refraction;
      
      // Reflected environment (fake — sample noise as environment)
      vec3 refl = reflect(rd, n);
      float envNoise = noise(refl * 3.0 + t * 0.1);
      vec3 envColor = mix(
        vec3(0.2, 0.12, 0.06),
        vec3(0.5, 0.35, 0.18),
        envNoise
      );
      // Prismatic sheen on reflections (controlled by Prismatic slider)
      envColor += spectral(dot(refl, vec3(0.5, 1.0, 0.3)) * 0.5 + t * 0.05) * 0.3 * u_refraction;
      
      // Combine: fresnel blend between refraction and reflection (clamped)
      vec3 crystalCol = mix(interior, envColor, fres * 0.5);
      
      // Diffuse contribution (subsurface-like for translucent crystal)
      vec3 diffuse = crystalBase * (diff1 * light1Col * sha + diff2 * light2Col + diff3 * light3Col);
      
      // Specular highlights — bright white-amber on facets
      vec3 specular = light1Col * spec1 * sha + light2Col * spec2;
      
      // Facet sparkles — position-based flicker on specular highlights
      float sFlicker = sin(dot(p, vec3(13.7, 7.3, 11.1)) * 50.0 + t * 3.0) * 0.5 + 0.5;
      float sparkle = spec1 * sFlicker;
      vec3 sparkleCol = mix(vec3(1.0, 0.95, 0.85), spectral(dot(p, vec3(3.1, 7.3, 5.7)) + t * 0.3), 0.4);
      
      // ── Growth striations — subtle lines along crystal faces ──
      float striation = sin(dot(p, n) * 80.0 + noise(p * 12.0) * 6.0) * 0.5 + 0.5;
      striation = smoothstep(0.3, 0.7, striation) * 0.15;
      crystalCol *= 1.0 + striation;
      
      // ── Compose crystal appearance ──
      col = diffuse * 0.15 + crystalCol * 0.75 + specular * 0.7 + sparkleCol * sparkle * 0.5;
      col *= occ;
      
      // ── Rim light — warm crystal edge glow ──
      float rim = pow(1.0 - max(dot(-rd, n), 0.0), 3.0);
      col += crystalBase * rim * 0.35;
      
      // ── Prismatic edge shimmer — rainbow at facet boundaries ──
      float edgeShimmer = fres * pow(max(dot(n, light1Dir), 0.0), 0.5);
      vec3 prismEdge = spectral(dot(p, vec3(3.0, 5.0, 7.0)) * 0.4 + dot(n, rd) * 2.0 + t * 0.08);
      col += prismEdge * edgeShimmer * 0.35 * u_refraction;
      
      // ── Prismatic caustics ──
      float caustic = pow(max(sin(dot(p, vec3(5.0, 3.0, 7.0)) * 4.0 + t * 1.5), 0.0), 8.0);
      col += spectral(dot(p, vec3(2.1, 5.3, 3.7)) * 0.5 + t * 0.1) * caustic * 0.12 * u_refraction;
      
      // ── Translucency: backlight glow through crystal ──
      float backLight = pow(clamp(dot(rd, light1Dir), 0.0, 1.0), 2.0);
      col += crystalBase * backLight * 0.6;
      
      // ── Subsurface scattering: wrap lighting for depth ──
      float wrap = max(dot(n, light1Dir) * 0.5 + 0.5, 0.0);
      col += crystalBase * wrap * 0.1 * (1.0 - heightFade);
    }
  }
  
  // ── Floating dust / sparkle particles ──
  {
    for (int i = 0; i < 8; i++) {
      float fi = float(i);
      vec3 sparkPos = vec3(
        sin(fi * 2.37 + t * 0.15) * 2.0,
        sin(fi * 1.73 + t * 0.1) * 1.5 + 0.5,
        cos(fi * 3.11 + t * 0.12) * 2.0
      );
      float distToRay = length(cross(sparkPos - ro, rd));
      float depthAlongRay = dot(sparkPos - ro, rd);
      if (depthAlongRay > 0.0 && depthAlongRay < d) {
        float brightness = exp(-distToRay * 80.0) * 0.6;
        float flicker = sin(t * 3.0 + fi * 5.0) * 0.5 + 0.5;
        col += vec3(1.0, 0.9, 0.7) * brightness * flicker;
      }
    }
  }
  
  // ── Tone mapping (ACES-ish) ──
  col = col * (2.51 * col + 0.03) / (col * (2.43 * col + 0.59) + 0.14);
  
  // ── Slight warmth bias ──
  col = pow(col, vec3(0.94, 0.97, 1.04));
  
  // ── Final gamma ──
  col = pow(col, vec3(1.0 / 2.2));
  
  gl_FragColor = vec4(col, 1.0);
}`;function h(e,t){var n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),s.getShaderParameter(n,s.COMPILE_STATUS)||console.error(`Shader compile error:`,s.getShaderInfoLog(n)),n}var g=s.createProgram();s.attachShader(g,h(s.VERTEX_SHADER,p)),s.attachShader(g,h(s.FRAGMENT_SHADER,m)),s.linkProgram(g),s.getProgramParameter(g,s.LINK_STATUS)||console.error(`Program link error:`,s.getProgramInfoLog(g)),s.useProgram(g);var _=s.createBuffer();s.bindBuffer(s.ARRAY_BUFFER,_),s.bufferData(s.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),s.STATIC_DRAW);var v=s.getAttribLocation(g,`a_pos`);s.enableVertexAttribArray(v),s.vertexAttribPointer(v,2,s.FLOAT,!1,0,0);var y=s.getUniformLocation(g,`u_time`),b=s.getUniformLocation(g,`u_res`),x=s.getUniformLocation(g,`u_growthSpeed`),S=s.getUniformLocation(g,`u_refraction`),C=s.getUniformLocation(g,`u_rotX`),w=s.getUniformLocation(g,`u_rotY`),T=s.getUniformLocation(g,`u_center`),E=s.getUniformLocation(g,`u_scale`),D=0,O=0,k=0,A=1,j=1,M=0,N=0,P=Math.min(t.devicePixelRatio||1,2)*o,F=!0;function I(){F=!1;var t=Math.round(e.clientWidth*P),n=Math.round(e.clientHeight*P);(e.width!==t||e.height!==n)&&(e.width=t,e.height=n,s.viewport(0,0,t,n),s.uniform2f(b,e.width,e.height))}function L(e){F&&I(),s.uniform1f(y,i?0:e*.001),s.uniform1f(x,A),s.uniform1f(S,j),s.uniform1f(C,d+M),s.uniform1f(w,f+N),s.uniform2f(T,D,O),s.uniform1f(E,k),s.drawArrays(s.TRIANGLES,0,3),r(L)}t.addEventListener(`resize`,function(){F=!0}),I(),r(L),n.addEventListener(`visibilitychange`,function(){n.hidden}),t.addEventListener(`message`,function(e){if(e.data&&e.data.type===`param`)switch(e.data.name){case`GROWTH_SPEED`:A=e.data.value;break;case`REFRACTION`:j=e.data.value;break;case`TILT_X`:M=e.data.value;break;case`TILT_Y`:N=e.data.value;break;case`CENTER_X`:D=e.data.value;break;case`CENTER_Y`:O=e.data.value;break;case`SCALE`:k=e.data.value}})})()}var l=e();function u({className:e,children:t}){let n=(0,i.useRef)(null),a=(0,i.useRef)(null),[o,u]=(0,i.useState)(!1);return(0,i.useEffect)(()=>{let e=n.current;if(!e)return;if(typeof IntersectionObserver>`u`)return u(!0);let t=new IntersectionObserver(([e])=>u(e.isIntersecting));return t.observe(e),()=>t.disconnect()},[]),(0,i.useEffect)(()=>{if(o&&a.current&&n.current)return s(c,a.current,n.current)},[o]),(0,l.jsxs)(`div`,{ref:n,className:r(`relative overflow-hidden`,e),style:{background:`#0a0a0a`},children:[o?(0,l.jsx)(`canvas`,{ref:a,className:`absolute inset-0 block h-full w-full`}):null,t?(0,l.jsx)(`div`,{className:`relative h-full`,children:t}):null]})}function d(){return(0,l.jsx)(u,{className:`h-[200px] w-[360px] rounded-xl`})}export{d as default};