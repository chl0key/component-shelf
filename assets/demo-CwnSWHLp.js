import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";var i=t(n(),1),a=/^(mouse|pointer|touch|click|dblclick|wheel|contextmenu)/;function o(e,t){let n=t.getBoundingClientRect(),r=e=>({identifier:e.identifier,force:e.force,clientX:e.clientX-n.left,clientY:e.clientY-n.top,pageX:e.clientX-n.left,pageY:e.clientY-n.top,screenX:e.clientX-n.left,screenY:e.clientY-n.top}),i=e=>e?Array.from(e).map(r):[];return new Proxy(e,{get(e,t){let r=e;switch(t){case`clientX`:case`pageX`:case`x`:case`screenX`:case`offsetX`:return r.clientX-n.left;case`clientY`:case`pageY`:case`y`:case`screenY`:case`offsetY`:return r.clientY-n.top;case`touches`:return i(r.touches);case`changedTouches`:return i(r.changedTouches);case`targetTouches`:return i(r.targetTouches)}let a=Reflect.get(e,t,e);return typeof a==`function`?a.bind(e):a}})}function s(e,t,n){let r=!1,i=[],s=new Set,c=new Set,l=new Set,u=[],d=[],f=t.addEventListener.bind(t),p=(e,n,r,s)=>{if(n===`message`)return;if(e===window&&n===`resize`){u.push(r);return}let c=a.test(n)?e=>r(o(e,t)):e=>r(e);e===t?f(n,c,s):e.addEventListener(n,c,s),i.push({target:e,type:n,fn:c,opts:s})};t.addEventListener=((e,n,r)=>{if(typeof n!=`function`)return f(e,n,r);p(t,e,n,r)});let m=t.getContext.bind(t);t.getContext=((e,t)=>{let n=m(e,t);return n&&(e===`webgl`||e===`webgl2`||e===`experimental-webgl`)&&d.push(n),n});let h={window:{get innerWidth(){return n.clientWidth},get innerHeight(){return n.clientHeight},get devicePixelRatio(){return Math.min(window.devicePixelRatio||1,2)},matchMedia:e=>window.matchMedia(e),location:{search:``,hash:``,href:``},performance:window.performance,addEventListener:(e,t,n)=>p(window,e,t,n),removeEventListener:()=>{},getComputedStyle:e=>window.getComputedStyle(e)},document:{getElementById:e=>e===`canvas`?t:n.querySelector(`#${e}`),querySelector:e=>/canvas/.test(e)?t:n.querySelector(e),createElement:e=>document.createElement(e),get hidden(){return document.hidden},get body(){return n},get documentElement(){return n},addEventListener:(e,t,n)=>p(document,e,t,n),removeEventListener:()=>{}},requestAnimationFrame:e=>{if(r)return 0;let t=window.requestAnimationFrame(n=>{s.delete(t),r||e(n)});return s.add(t),t},cancelAnimationFrame:e=>{s.delete(e),window.cancelAnimationFrame(e)},setTimeout:(e,t)=>{if(r)return 0;let n=window.setTimeout(()=>{c.delete(n),r||e()},t);return c.add(n),n},clearTimeout:e=>{e!==void 0&&(c.delete(e),window.clearTimeout(e))},setInterval:(e,t)=>{if(r)return 0;let n=window.setInterval(()=>!r&&e(),t);return l.add(n),n},clearInterval:e=>{e!==void 0&&(l.delete(e),window.clearInterval(e))}},g=new ResizeObserver(()=>{let e=new Event(`resize`);u.forEach(t=>t(e))});g.observe(n);try{e(h)}catch(e){console.error(`Radiant shader failed to start`,e)}return()=>{r=!0,g.disconnect(),s.forEach(e=>window.cancelAnimationFrame(e)),c.forEach(e=>window.clearTimeout(e)),l.forEach(e=>window.clearInterval(e)),i.forEach(({target:e,type:t,fn:n,opts:r})=>e.removeEventListener(t,n,r)),d.forEach(e=>e.getExtension(`WEBGL_lose_context`)?.loseContext())}}function c(e){let{window:t,document:n,requestAnimationFrame:r,cancelAnimationFrame:i,setTimeout:a,clearTimeout:o,setInterval:s,clearInterval:c}=e;(function(){var e=n.getElementById(`canvas`),i=t.matchMedia(`(prefers-reduced-motion: reduce)`).matches,a=new URLSearchParams(t.location.search),o=parseFloat(a.get(`p`))||1,s=e.getContext(`webgl`,{alpha:!1,antialias:!1,preserveDrawingBuffer:!1});if(!s)return;var c=`attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }`,l=`precision highp float;
uniform float u_time;
uniform vec2 u_res;
uniform float u_crackSpeed;
uniform float u_glowIntensity;
uniform vec2 u_mouse;

#define PI 3.14159265359

// ── Hash primitives ──
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

vec2 hash2(vec2 p) {
  return vec2(
    fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453),
    fract(sin(dot(p, vec2(269.5, 183.3))) * 43758.5453)
  );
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
float fbm(vec2 p) {
  float val = 0.0;
  float amp = 0.5;
  float freq = 1.0;
  for (int i = 0; i < 5; i++) {
    val += amp * noise(p * freq);
    freq *= 2.03;
    amp *= 0.49;
    p += vec2(1.7, 9.2);
  }
  return val;
}

// ── Domain-warped Voronoi ──
// Returns: x = dist to nearest, y = edge dist (2nd - 1st), z = cell hash
// Neighbor loop unrolled manually to avoid variable array indexing
vec3 kintsugiVoronoi(vec2 p, float t, float warpAmt) {
  // Domain warp the input coordinates
  vec2 warp = vec2(
    fbm(p * 0.8 + t * 0.05),
    fbm(p * 0.8 + vec2(5.2, 1.3) + t * 0.04)
  );
  p += warp * warpAmt;

  vec2 i = floor(p);
  vec2 f = fract(p);
  float minDist = 10.0;
  float secondDist = 10.0;
  vec2 nearestCell = vec2(0.0);

  // Unrolled 5x5 neighbor search for organic crack shapes
  // Row -2
  { vec2 nb = vec2(-2.0, -2.0); vec2 cid = i + nb; vec2 h = hash2(cid); vec2 pt = nb + h * 0.85 + 0.075; pt.x += sin(t * 0.07 + h.x * 20.0) * 0.06; pt.y += cos(t * 0.06 + h.y * 20.0) * 0.06; float d = dot(pt - f, pt - f); if (d < minDist) { secondDist = minDist; minDist = d; nearestCell = cid; } else if (d < secondDist) { secondDist = d; } }
  { vec2 nb = vec2(-1.0, -2.0); vec2 cid = i + nb; vec2 h = hash2(cid); vec2 pt = nb + h * 0.85 + 0.075; pt.x += sin(t * 0.07 + h.x * 20.0) * 0.06; pt.y += cos(t * 0.06 + h.y * 20.0) * 0.06; float d = dot(pt - f, pt - f); if (d < minDist) { secondDist = minDist; minDist = d; nearestCell = cid; } else if (d < secondDist) { secondDist = d; } }
  { vec2 nb = vec2( 0.0, -2.0); vec2 cid = i + nb; vec2 h = hash2(cid); vec2 pt = nb + h * 0.85 + 0.075; pt.x += sin(t * 0.07 + h.x * 20.0) * 0.06; pt.y += cos(t * 0.06 + h.y * 20.0) * 0.06; float d = dot(pt - f, pt - f); if (d < minDist) { secondDist = minDist; minDist = d; nearestCell = cid; } else if (d < secondDist) { secondDist = d; } }
  { vec2 nb = vec2( 1.0, -2.0); vec2 cid = i + nb; vec2 h = hash2(cid); vec2 pt = nb + h * 0.85 + 0.075; pt.x += sin(t * 0.07 + h.x * 20.0) * 0.06; pt.y += cos(t * 0.06 + h.y * 20.0) * 0.06; float d = dot(pt - f, pt - f); if (d < minDist) { secondDist = minDist; minDist = d; nearestCell = cid; } else if (d < secondDist) { secondDist = d; } }
  { vec2 nb = vec2( 2.0, -2.0); vec2 cid = i + nb; vec2 h = hash2(cid); vec2 pt = nb + h * 0.85 + 0.075; pt.x += sin(t * 0.07 + h.x * 20.0) * 0.06; pt.y += cos(t * 0.06 + h.y * 20.0) * 0.06; float d = dot(pt - f, pt - f); if (d < minDist) { secondDist = minDist; minDist = d; nearestCell = cid; } else if (d < secondDist) { secondDist = d; } }
  // Row -1
  { vec2 nb = vec2(-2.0, -1.0); vec2 cid = i + nb; vec2 h = hash2(cid); vec2 pt = nb + h * 0.85 + 0.075; pt.x += sin(t * 0.07 + h.x * 20.0) * 0.06; pt.y += cos(t * 0.06 + h.y * 20.0) * 0.06; float d = dot(pt - f, pt - f); if (d < minDist) { secondDist = minDist; minDist = d; nearestCell = cid; } else if (d < secondDist) { secondDist = d; } }
  { vec2 nb = vec2(-1.0, -1.0); vec2 cid = i + nb; vec2 h = hash2(cid); vec2 pt = nb + h * 0.85 + 0.075; pt.x += sin(t * 0.07 + h.x * 20.0) * 0.06; pt.y += cos(t * 0.06 + h.y * 20.0) * 0.06; float d = dot(pt - f, pt - f); if (d < minDist) { secondDist = minDist; minDist = d; nearestCell = cid; } else if (d < secondDist) { secondDist = d; } }
  { vec2 nb = vec2( 0.0, -1.0); vec2 cid = i + nb; vec2 h = hash2(cid); vec2 pt = nb + h * 0.85 + 0.075; pt.x += sin(t * 0.07 + h.x * 20.0) * 0.06; pt.y += cos(t * 0.06 + h.y * 20.0) * 0.06; float d = dot(pt - f, pt - f); if (d < minDist) { secondDist = minDist; minDist = d; nearestCell = cid; } else if (d < secondDist) { secondDist = d; } }
  { vec2 nb = vec2( 1.0, -1.0); vec2 cid = i + nb; vec2 h = hash2(cid); vec2 pt = nb + h * 0.85 + 0.075; pt.x += sin(t * 0.07 + h.x * 20.0) * 0.06; pt.y += cos(t * 0.06 + h.y * 20.0) * 0.06; float d = dot(pt - f, pt - f); if (d < minDist) { secondDist = minDist; minDist = d; nearestCell = cid; } else if (d < secondDist) { secondDist = d; } }
  { vec2 nb = vec2( 2.0, -1.0); vec2 cid = i + nb; vec2 h = hash2(cid); vec2 pt = nb + h * 0.85 + 0.075; pt.x += sin(t * 0.07 + h.x * 20.0) * 0.06; pt.y += cos(t * 0.06 + h.y * 20.0) * 0.06; float d = dot(pt - f, pt - f); if (d < minDist) { secondDist = minDist; minDist = d; nearestCell = cid; } else if (d < secondDist) { secondDist = d; } }
  // Row 0
  { vec2 nb = vec2(-2.0,  0.0); vec2 cid = i + nb; vec2 h = hash2(cid); vec2 pt = nb + h * 0.85 + 0.075; pt.x += sin(t * 0.07 + h.x * 20.0) * 0.06; pt.y += cos(t * 0.06 + h.y * 20.0) * 0.06; float d = dot(pt - f, pt - f); if (d < minDist) { secondDist = minDist; minDist = d; nearestCell = cid; } else if (d < secondDist) { secondDist = d; } }
  { vec2 nb = vec2(-1.0,  0.0); vec2 cid = i + nb; vec2 h = hash2(cid); vec2 pt = nb + h * 0.85 + 0.075; pt.x += sin(t * 0.07 + h.x * 20.0) * 0.06; pt.y += cos(t * 0.06 + h.y * 20.0) * 0.06; float d = dot(pt - f, pt - f); if (d < minDist) { secondDist = minDist; minDist = d; nearestCell = cid; } else if (d < secondDist) { secondDist = d; } }
  { vec2 nb = vec2( 0.0,  0.0); vec2 cid = i + nb; vec2 h = hash2(cid); vec2 pt = nb + h * 0.85 + 0.075; pt.x += sin(t * 0.07 + h.x * 20.0) * 0.06; pt.y += cos(t * 0.06 + h.y * 20.0) * 0.06; float d = dot(pt - f, pt - f); if (d < minDist) { secondDist = minDist; minDist = d; nearestCell = cid; } else if (d < secondDist) { secondDist = d; } }
  { vec2 nb = vec2( 1.0,  0.0); vec2 cid = i + nb; vec2 h = hash2(cid); vec2 pt = nb + h * 0.85 + 0.075; pt.x += sin(t * 0.07 + h.x * 20.0) * 0.06; pt.y += cos(t * 0.06 + h.y * 20.0) * 0.06; float d = dot(pt - f, pt - f); if (d < minDist) { secondDist = minDist; minDist = d; nearestCell = cid; } else if (d < secondDist) { secondDist = d; } }
  { vec2 nb = vec2( 2.0,  0.0); vec2 cid = i + nb; vec2 h = hash2(cid); vec2 pt = nb + h * 0.85 + 0.075; pt.x += sin(t * 0.07 + h.x * 20.0) * 0.06; pt.y += cos(t * 0.06 + h.y * 20.0) * 0.06; float d = dot(pt - f, pt - f); if (d < minDist) { secondDist = minDist; minDist = d; nearestCell = cid; } else if (d < secondDist) { secondDist = d; } }
  // Row 1
  { vec2 nb = vec2(-2.0,  1.0); vec2 cid = i + nb; vec2 h = hash2(cid); vec2 pt = nb + h * 0.85 + 0.075; pt.x += sin(t * 0.07 + h.x * 20.0) * 0.06; pt.y += cos(t * 0.06 + h.y * 20.0) * 0.06; float d = dot(pt - f, pt - f); if (d < minDist) { secondDist = minDist; minDist = d; nearestCell = cid; } else if (d < secondDist) { secondDist = d; } }
  { vec2 nb = vec2(-1.0,  1.0); vec2 cid = i + nb; vec2 h = hash2(cid); vec2 pt = nb + h * 0.85 + 0.075; pt.x += sin(t * 0.07 + h.x * 20.0) * 0.06; pt.y += cos(t * 0.06 + h.y * 20.0) * 0.06; float d = dot(pt - f, pt - f); if (d < minDist) { secondDist = minDist; minDist = d; nearestCell = cid; } else if (d < secondDist) { secondDist = d; } }
  { vec2 nb = vec2( 0.0,  1.0); vec2 cid = i + nb; vec2 h = hash2(cid); vec2 pt = nb + h * 0.85 + 0.075; pt.x += sin(t * 0.07 + h.x * 20.0) * 0.06; pt.y += cos(t * 0.06 + h.y * 20.0) * 0.06; float d = dot(pt - f, pt - f); if (d < minDist) { secondDist = minDist; minDist = d; nearestCell = cid; } else if (d < secondDist) { secondDist = d; } }
  { vec2 nb = vec2( 1.0,  1.0); vec2 cid = i + nb; vec2 h = hash2(cid); vec2 pt = nb + h * 0.85 + 0.075; pt.x += sin(t * 0.07 + h.x * 20.0) * 0.06; pt.y += cos(t * 0.06 + h.y * 20.0) * 0.06; float d = dot(pt - f, pt - f); if (d < minDist) { secondDist = minDist; minDist = d; nearestCell = cid; } else if (d < secondDist) { secondDist = d; } }
  { vec2 nb = vec2( 2.0,  1.0); vec2 cid = i + nb; vec2 h = hash2(cid); vec2 pt = nb + h * 0.85 + 0.075; pt.x += sin(t * 0.07 + h.x * 20.0) * 0.06; pt.y += cos(t * 0.06 + h.y * 20.0) * 0.06; float d = dot(pt - f, pt - f); if (d < minDist) { secondDist = minDist; minDist = d; nearestCell = cid; } else if (d < secondDist) { secondDist = d; } }
  // Row 2
  { vec2 nb = vec2(-2.0,  2.0); vec2 cid = i + nb; vec2 h = hash2(cid); vec2 pt = nb + h * 0.85 + 0.075; pt.x += sin(t * 0.07 + h.x * 20.0) * 0.06; pt.y += cos(t * 0.06 + h.y * 20.0) * 0.06; float d = dot(pt - f, pt - f); if (d < minDist) { secondDist = minDist; minDist = d; nearestCell = cid; } else if (d < secondDist) { secondDist = d; } }
  { vec2 nb = vec2(-1.0,  2.0); vec2 cid = i + nb; vec2 h = hash2(cid); vec2 pt = nb + h * 0.85 + 0.075; pt.x += sin(t * 0.07 + h.x * 20.0) * 0.06; pt.y += cos(t * 0.06 + h.y * 20.0) * 0.06; float d = dot(pt - f, pt - f); if (d < minDist) { secondDist = minDist; minDist = d; nearestCell = cid; } else if (d < secondDist) { secondDist = d; } }
  { vec2 nb = vec2( 0.0,  2.0); vec2 cid = i + nb; vec2 h = hash2(cid); vec2 pt = nb + h * 0.85 + 0.075; pt.x += sin(t * 0.07 + h.x * 20.0) * 0.06; pt.y += cos(t * 0.06 + h.y * 20.0) * 0.06; float d = dot(pt - f, pt - f); if (d < minDist) { secondDist = minDist; minDist = d; nearestCell = cid; } else if (d < secondDist) { secondDist = d; } }
  { vec2 nb = vec2( 1.0,  2.0); vec2 cid = i + nb; vec2 h = hash2(cid); vec2 pt = nb + h * 0.85 + 0.075; pt.x += sin(t * 0.07 + h.x * 20.0) * 0.06; pt.y += cos(t * 0.06 + h.y * 20.0) * 0.06; float d = dot(pt - f, pt - f); if (d < minDist) { secondDist = minDist; minDist = d; nearestCell = cid; } else if (d < secondDist) { secondDist = d; } }
  { vec2 nb = vec2( 2.0,  2.0); vec2 cid = i + nb; vec2 h = hash2(cid); vec2 pt = nb + h * 0.85 + 0.075; pt.x += sin(t * 0.07 + h.x * 20.0) * 0.06; pt.y += cos(t * 0.06 + h.y * 20.0) * 0.06; float d = dot(pt - f, pt - f); if (d < minDist) { secondDist = minDist; minDist = d; nearestCell = cid; } else if (d < secondDist) { secondDist = d; } }

  float edge = sqrt(secondDist) - sqrt(minDist);
  return vec3(sqrt(minDist), edge, hash(nearestCell));
}

// ── Fine crack Voronoi (higher frequency, 3x3 neighborhood) ──
vec3 fineVoronoi(vec2 p, float t) {
  vec2 warp = vec2(
    fbm(p * 1.2 + t * 0.03 + vec2(10.0)),
    fbm(p * 1.2 + t * 0.04 + vec2(20.0, 5.0))
  );
  p += warp * 0.4;

  vec2 i = floor(p);
  vec2 f = fract(p);
  float minDist = 10.0;
  float secondDist = 10.0;
  vec2 nearestCell = vec2(0.0);

  // Unrolled 3x3
  { vec2 nb = vec2(-1.0, -1.0); vec2 cid = i + nb; vec2 h = hash2(cid + vec2(50.0)); vec2 pt = nb + h * 0.8 + 0.1; pt.x += sin(t * 0.05 + h.x * 15.0) * 0.04; pt.y += cos(t * 0.04 + h.y * 15.0) * 0.04; float d = dot(pt - f, pt - f); if (d < minDist) { secondDist = minDist; minDist = d; nearestCell = cid; } else if (d < secondDist) { secondDist = d; } }
  { vec2 nb = vec2( 0.0, -1.0); vec2 cid = i + nb; vec2 h = hash2(cid + vec2(50.0)); vec2 pt = nb + h * 0.8 + 0.1; pt.x += sin(t * 0.05 + h.x * 15.0) * 0.04; pt.y += cos(t * 0.04 + h.y * 15.0) * 0.04; float d = dot(pt - f, pt - f); if (d < minDist) { secondDist = minDist; minDist = d; nearestCell = cid; } else if (d < secondDist) { secondDist = d; } }
  { vec2 nb = vec2( 1.0, -1.0); vec2 cid = i + nb; vec2 h = hash2(cid + vec2(50.0)); vec2 pt = nb + h * 0.8 + 0.1; pt.x += sin(t * 0.05 + h.x * 15.0) * 0.04; pt.y += cos(t * 0.04 + h.y * 15.0) * 0.04; float d = dot(pt - f, pt - f); if (d < minDist) { secondDist = minDist; minDist = d; nearestCell = cid; } else if (d < secondDist) { secondDist = d; } }
  { vec2 nb = vec2(-1.0,  0.0); vec2 cid = i + nb; vec2 h = hash2(cid + vec2(50.0)); vec2 pt = nb + h * 0.8 + 0.1; pt.x += sin(t * 0.05 + h.x * 15.0) * 0.04; pt.y += cos(t * 0.04 + h.y * 15.0) * 0.04; float d = dot(pt - f, pt - f); if (d < minDist) { secondDist = minDist; minDist = d; nearestCell = cid; } else if (d < secondDist) { secondDist = d; } }
  { vec2 nb = vec2( 0.0,  0.0); vec2 cid = i + nb; vec2 h = hash2(cid + vec2(50.0)); vec2 pt = nb + h * 0.8 + 0.1; pt.x += sin(t * 0.05 + h.x * 15.0) * 0.04; pt.y += cos(t * 0.04 + h.y * 15.0) * 0.04; float d = dot(pt - f, pt - f); if (d < minDist) { secondDist = minDist; minDist = d; nearestCell = cid; } else if (d < secondDist) { secondDist = d; } }
  { vec2 nb = vec2( 1.0,  0.0); vec2 cid = i + nb; vec2 h = hash2(cid + vec2(50.0)); vec2 pt = nb + h * 0.8 + 0.1; pt.x += sin(t * 0.05 + h.x * 15.0) * 0.04; pt.y += cos(t * 0.04 + h.y * 15.0) * 0.04; float d = dot(pt - f, pt - f); if (d < minDist) { secondDist = minDist; minDist = d; nearestCell = cid; } else if (d < secondDist) { secondDist = d; } }
  { vec2 nb = vec2(-1.0,  1.0); vec2 cid = i + nb; vec2 h = hash2(cid + vec2(50.0)); vec2 pt = nb + h * 0.8 + 0.1; pt.x += sin(t * 0.05 + h.x * 15.0) * 0.04; pt.y += cos(t * 0.04 + h.y * 15.0) * 0.04; float d = dot(pt - f, pt - f); if (d < minDist) { secondDist = minDist; minDist = d; nearestCell = cid; } else if (d < secondDist) { secondDist = d; } }
  { vec2 nb = vec2( 0.0,  1.0); vec2 cid = i + nb; vec2 h = hash2(cid + vec2(50.0)); vec2 pt = nb + h * 0.8 + 0.1; pt.x += sin(t * 0.05 + h.x * 15.0) * 0.04; pt.y += cos(t * 0.04 + h.y * 15.0) * 0.04; float d = dot(pt - f, pt - f); if (d < minDist) { secondDist = minDist; minDist = d; nearestCell = cid; } else if (d < secondDist) { secondDist = d; } }
  { vec2 nb = vec2( 1.0,  1.0); vec2 cid = i + nb; vec2 h = hash2(cid + vec2(50.0)); vec2 pt = nb + h * 0.8 + 0.1; pt.x += sin(t * 0.05 + h.x * 15.0) * 0.04; pt.y += cos(t * 0.04 + h.y * 15.0) * 0.04; float d = dot(pt - f, pt - f); if (d < minDist) { secondDist = minDist; minDist = d; nearestCell = cid; } else if (d < secondDist) { secondDist = d; } }

  float edge = sqrt(secondDist) - sqrt(minDist);
  return vec3(sqrt(minDist), edge, hash(nearestCell + vec2(50.0)));
}

// ── Micro-crack Voronoi (finest detail, 3x3) ──
vec3 microVoronoi(vec2 p, float t) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  float minDist = 10.0;
  float secondDist = 10.0;
  vec2 nearestCell = vec2(0.0);

  { vec2 nb = vec2(-1.0, -1.0); vec2 cid = i + nb; vec2 h = hash2(cid + vec2(200.0)); vec2 pt = nb + h * 0.75 + 0.125; pt.x += sin(t * 0.03 + h.x * 10.0) * 0.03; pt.y += cos(t * 0.025 + h.y * 10.0) * 0.03; float d = dot(pt - f, pt - f); if (d < minDist) { secondDist = minDist; minDist = d; nearestCell = cid; } else if (d < secondDist) { secondDist = d; } }
  { vec2 nb = vec2( 0.0, -1.0); vec2 cid = i + nb; vec2 h = hash2(cid + vec2(200.0)); vec2 pt = nb + h * 0.75 + 0.125; pt.x += sin(t * 0.03 + h.x * 10.0) * 0.03; pt.y += cos(t * 0.025 + h.y * 10.0) * 0.03; float d = dot(pt - f, pt - f); if (d < minDist) { secondDist = minDist; minDist = d; nearestCell = cid; } else if (d < secondDist) { secondDist = d; } }
  { vec2 nb = vec2( 1.0, -1.0); vec2 cid = i + nb; vec2 h = hash2(cid + vec2(200.0)); vec2 pt = nb + h * 0.75 + 0.125; pt.x += sin(t * 0.03 + h.x * 10.0) * 0.03; pt.y += cos(t * 0.025 + h.y * 10.0) * 0.03; float d = dot(pt - f, pt - f); if (d < minDist) { secondDist = minDist; minDist = d; nearestCell = cid; } else if (d < secondDist) { secondDist = d; } }
  { vec2 nb = vec2(-1.0,  0.0); vec2 cid = i + nb; vec2 h = hash2(cid + vec2(200.0)); vec2 pt = nb + h * 0.75 + 0.125; pt.x += sin(t * 0.03 + h.x * 10.0) * 0.03; pt.y += cos(t * 0.025 + h.y * 10.0) * 0.03; float d = dot(pt - f, pt - f); if (d < minDist) { secondDist = minDist; minDist = d; nearestCell = cid; } else if (d < secondDist) { secondDist = d; } }
  { vec2 nb = vec2( 0.0,  0.0); vec2 cid = i + nb; vec2 h = hash2(cid + vec2(200.0)); vec2 pt = nb + h * 0.75 + 0.125; pt.x += sin(t * 0.03 + h.x * 10.0) * 0.03; pt.y += cos(t * 0.025 + h.y * 10.0) * 0.03; float d = dot(pt - f, pt - f); if (d < minDist) { secondDist = minDist; minDist = d; nearestCell = cid; } else if (d < secondDist) { secondDist = d; } }
  { vec2 nb = vec2( 1.0,  0.0); vec2 cid = i + nb; vec2 h = hash2(cid + vec2(200.0)); vec2 pt = nb + h * 0.75 + 0.125; pt.x += sin(t * 0.03 + h.x * 10.0) * 0.03; pt.y += cos(t * 0.025 + h.y * 10.0) * 0.03; float d = dot(pt - f, pt - f); if (d < minDist) { secondDist = minDist; minDist = d; nearestCell = cid; } else if (d < secondDist) { secondDist = d; } }
  { vec2 nb = vec2(-1.0,  1.0); vec2 cid = i + nb; vec2 h = hash2(cid + vec2(200.0)); vec2 pt = nb + h * 0.75 + 0.125; pt.x += sin(t * 0.03 + h.x * 10.0) * 0.03; pt.y += cos(t * 0.025 + h.y * 10.0) * 0.03; float d = dot(pt - f, pt - f); if (d < minDist) { secondDist = minDist; minDist = d; nearestCell = cid; } else if (d < secondDist) { secondDist = d; } }
  { vec2 nb = vec2( 0.0,  1.0); vec2 cid = i + nb; vec2 h = hash2(cid + vec2(200.0)); vec2 pt = nb + h * 0.75 + 0.125; pt.x += sin(t * 0.03 + h.x * 10.0) * 0.03; pt.y += cos(t * 0.025 + h.y * 10.0) * 0.03; float d = dot(pt - f, pt - f); if (d < minDist) { secondDist = minDist; minDist = d; nearestCell = cid; } else if (d < secondDist) { secondDist = d; } }
  { vec2 nb = vec2( 1.0,  1.0); vec2 cid = i + nb; vec2 h = hash2(cid + vec2(200.0)); vec2 pt = nb + h * 0.75 + 0.125; pt.x += sin(t * 0.03 + h.x * 10.0) * 0.03; pt.y += cos(t * 0.025 + h.y * 10.0) * 0.03; float d = dot(pt - f, pt - f); if (d < minDist) { secondDist = minDist; minDist = d; nearestCell = cid; } else if (d < secondDist) { secondDist = d; } }

  float edge = sqrt(secondDist) - sqrt(minDist);
  return vec3(sqrt(minDist), edge, hash(nearestCell + vec2(200.0)));
}

// ── Kintsugi crack reveal — cracks appear, glow, heal, new ones form ──
float crackReveal(float cellHash, float t) {
  // Each crack region has its own phase
  float phase = cellHash * PI * 2.0;
  float cycle = t * 0.12;
  // Slow breathing: cracks brighten and dim on overlapping cycles
  float reveal = sin(cycle + phase) * 0.5 + 0.5;
  reveal *= sin(cycle * 0.7 + phase * 1.3) * 0.3 + 0.7;
  // Sharpen the reveal curve — more defined on/off
  reveal = smoothstep(0.15, 0.65, reveal);
  return reveal;
}

// ── Gold dust particles near cracks ──
float goldDust(vec2 p, float t, float crackProximity) {
  float dust = 0.0;
  // Layer 1: small particles
  vec2 dp1 = p * 30.0 + vec2(t * 0.2, t * 0.15);
  float d1 = noise(dp1);
  d1 = smoothstep(0.72, 0.78, d1);
  dust += d1 * 0.6;
  // Layer 2: tinier sparkles
  vec2 dp2 = p * 55.0 + vec2(-t * 0.3, t * 0.25);
  float d2 = noise(dp2);
  d2 = smoothstep(0.78, 0.82, d2);
  dust += d2 * 0.4;
  // Layer 3: rare bright motes
  vec2 dp3 = p * 18.0 + vec2(t * 0.08, -t * 0.12);
  float d3 = noise(dp3);
  d3 = smoothstep(0.82, 0.86, d3);
  // Pulsing brightness
  d3 *= 0.5 + 0.5 * sin(t * 2.0 + d3 * 20.0);
  dust += d3 * 0.8;
  // Particles only appear near cracks
  dust *= crackProximity;
  return dust;
}

void main() {
  vec2 fragCoord = gl_FragCoord.xy;
  vec2 p = (fragCoord - u_res * 0.5) / min(u_res.x, u_res.y);
  vec2 mouseShift = vec2(0.0);
  if (u_mouse.x > 0.0) {
    vec2 mNorm = (u_mouse / u_res - 0.5);
    mouseShift = -mNorm * 0.12;
  }
  float t = u_time * u_crackSpeed;

  // ────────────────────────────────────────────
  // 1. MULTI-SCALE VORONOI CRACK NETWORK
  //    Each layer shifts differently for parallax depth
  // ────────────────────────────────────────────

  // Large primary cracks — foreground, least shift
  vec3 coarse = kintsugiVoronoi((p + mouseShift * 0.8) * 2.5, t, 0.6);
  float coarseEdge = coarse.y;
  float coarseCellHash = coarse.z;

  // Medium secondary cracks — middle depth
  vec3 medium = fineVoronoi((p + mouseShift * 1.8) * 5.5, t);
  float mediumEdge = medium.y;
  float mediumCellHash = medium.z;

  // Fine hairline cracks — deepest, most shift
  vec3 micro = microVoronoi((p + mouseShift * 3.0) * 14.0, t);
  float microEdge = micro.y;

  // ────────────────────────────────────────────
  // 2. CRACK REVEAL ANIMATION
  // Cracks appear, glow bright, then heal away
  // ────────────────────────────────────────────

  float coarseReveal = crackReveal(coarseCellHash, t);
  float mediumReveal = crackReveal(mediumCellHash, t * 1.3 + 1.0);
  // Micro-cracks follow the coarse ones
  float microReveal = mix(coarseReveal, mediumReveal, 0.5);

  // ────────────────────────────────────────────
  // 3. CRACK LINE INTENSITIES
  // Narrow bright core + wide soft glow falloff
  // ────────────────────────────────────────────

  // Coarse cracks: widest gold lines
  float coarseCrack = smoothstep(0.08, 0.0, coarseEdge) * coarseReveal;
  float coarseGlow  = smoothstep(0.22, 0.0, coarseEdge) * coarseReveal;
  float coarseBloom = smoothstep(0.45, 0.0, coarseEdge) * coarseReveal;

  // Medium cracks: thinner, subtler
  float medCrack = smoothstep(0.06, 0.0, mediumEdge) * mediumReveal * 0.7;
  float medGlow  = smoothstep(0.16, 0.0, mediumEdge) * mediumReveal * 0.5;

  // Micro-cracks: hairline, very subtle
  float microCrack = smoothstep(0.04, 0.0, microEdge) * microReveal * 0.25;
  float microGlow  = smoothstep(0.10, 0.0, microEdge) * microReveal * 0.15;

  // Combined crack intensities
  float crackCore = max(coarseCrack, max(medCrack, microCrack));
  float crackGlow = max(coarseGlow, max(medGlow, microGlow));
  float crackBloom = coarseBloom;

  // ────────────────────────────────────────────
  // 4. DARK CERAMIC SURFACE
  // Subtle texture on the plates between cracks
  // ────────────────────────────────────────────

  // Base dark surface color
  vec3 darkBase = vec3(0.03, 0.025, 0.02);
  vec3 darkTex  = vec3(0.06, 0.045, 0.03);

  // Subtle ceramic grain per Voronoi cell
  float grain = fbm(p * 8.0 + coarseCellHash * 40.0);
  float fineGrain = noise(p * 30.0 + mediumCellHash * 60.0) * 0.5;

  // Surface varies subtly per plate
  float plateTone = 0.3 + grain * 0.4 + fineGrain * 0.3;
  vec3 surface = mix(darkBase, darkTex, plateTone);

  // Plate edge highlight — subtle depth cue
  vec3 plateHighlight = vec3(0.10, 0.07, 0.04);
  float edgeHighlight = smoothstep(0.5, 0.15, coarse.x) * 0.3;
  surface += plateHighlight * edgeHighlight;

  // ────────────────────────────────────────────
  // 5. GOLDEN CRACK COLORING
  // Bright molten gold core, warm amber falloff
  // ────────────────────────────────────────────

  vec3 goldCore   = vec3(1.0, 0.82, 0.55);
  vec3 goldEdge   = vec3(0.78, 0.58, 0.24);
  vec3 goldHot    = vec3(1.0, 0.92, 0.72);

  // Molten gold flowing along cracks — turbulence texture
  float flowTurb = fbm(p * 6.0 + t * vec2(0.08, -0.06));
  float flowTurb2 = fbm(p * 10.0 + t * vec2(-0.05, 0.07) + vec2(30.0));
  float moltenFlow = flowTurb * 0.6 + flowTurb2 * 0.4;

  // Gold temperature varies along the crack
  float goldTemp = crackCore * (0.6 + moltenFlow * 0.4);
  goldTemp = clamp(goldTemp, 0.0, 1.0);

  // Gold color gradient: edge -> core -> hot center
  vec3 goldColor = mix(goldEdge, goldCore, smoothstep(0.2, 0.6, goldTemp));
  goldColor = mix(goldColor, goldHot, smoothstep(0.6, 1.0, goldTemp));

  // Emissive brightness for the crack core
  float emissive = smoothstep(0.3, 1.0, crackCore);
  goldColor += goldHot * emissive * emissive * 0.5;

  // ────────────────────────────────────────────
  // 6. COMPOSITE: SURFACE + GOLD
  // ────────────────────────────────────────────

  // Warm glow cast onto surface near cracks
  vec3 warmCast = goldEdge * crackGlow * 0.4 * u_glowIntensity;
  surface += warmCast;

  // Wider bloom — very subtle amber haze near cracks
  surface += vec3(0.12, 0.08, 0.03) * crackBloom * 0.25 * u_glowIntensity;

  // Blend gold into surface where cracks exist
  float blendFactor = smoothstep(0.0, 0.12, crackCore);
  vec3 col = mix(surface, goldColor, blendFactor);

  // Additional glow layer on top (additive)
  col += goldEdge * crackGlow * 0.3 * u_glowIntensity;

  // ────────────────────────────────────────────
  // 7. GOLD DUST PARTICLES
  // Tiny floating motes near crack lines
  // ────────────────────────────────────────────

  float crackProximity = smoothstep(0.5, 0.0, coarseEdge) * coarseReveal;
  crackProximity = max(crackProximity, smoothstep(0.3, 0.0, mediumEdge) * mediumReveal * 0.5);
  float dust = goldDust(p, u_time, crackProximity);
  col += goldHot * dust * 0.35 * u_glowIntensity;

  // ────────────────────────────────────────────
  // 8. SUBSURFACE WARMTH
  // Faint gold glow beneath the surface even where cracks are fading
  // ────────────────────────────────────────────

  float subsurface = crackBloom * 0.15 * u_glowIntensity;
  col += vec3(0.08, 0.05, 0.02) * subsurface;

  // Slow global breathing — the gold pulses gently
  float breathe = sin(u_time * 0.15) * 0.08 + 0.92;
  col *= breathe;

  // ────────────────────────────────────────────
  // 9. VIGNETTE
  // ────────────────────────────────────────────

  float edgeDist = length(p * vec2(1.0, 1.1));
  float vignette = 1.0 - smoothstep(0.4, 1.3, edgeDist);
  col *= 0.5 + vignette * 0.5;

  // ────────────────────────────────────────────
  // 10. TONE MAPPING + COLOR GRADING
  // ────────────────────────────────────────────

  // Soft tone map to preserve dark mood
  col = col / (1.0 + col * 0.15);

  // Push warm — darks stay neutral, golds stay rich
  col = pow(col, vec3(0.95, 1.0, 1.1));

  // Slight contrast enhancement
  col = clamp(col, 0.0, 1.0);
  col = col * col * (3.0 - 2.0 * col) * 0.7 + col * 0.3;

  gl_FragColor = vec4(col, 1.0);
}`;function u(e,t){var n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),s.getShaderParameter(n,s.COMPILE_STATUS)||console.error(`Shader compile error:`,s.getShaderInfoLog(n)),n}var d=s.createProgram();s.attachShader(d,u(s.VERTEX_SHADER,c)),s.attachShader(d,u(s.FRAGMENT_SHADER,l)),s.linkProgram(d),s.getProgramParameter(d,s.LINK_STATUS)||console.error(`Program link error:`,s.getProgramInfoLog(d)),s.useProgram(d);var f=s.createBuffer();s.bindBuffer(s.ARRAY_BUFFER,f),s.bufferData(s.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),s.STATIC_DRAW);var p=s.getAttribLocation(d,`a_pos`);s.enableVertexAttribArray(p),s.vertexAttribPointer(p,2,s.FLOAT,!1,0,0);var m=s.getUniformLocation(d,`u_time`),h=s.getUniformLocation(d,`u_res`),g=s.getUniformLocation(d,`u_crackSpeed`),_=s.getUniformLocation(d,`u_glowIntensity`),v=s.getUniformLocation(d,`u_mouse`),y=-1,b=-1,x=.3,S=1,C=Math.min(t.devicePixelRatio||1,2)*o,w=!0;function T(){w=!1;var t=Math.round(e.clientWidth*C),n=Math.round(e.clientHeight*C);(e.width!==t||e.height!==n)&&(e.width=t,e.height=n,s.viewport(0,0,t,n),s.uniform2f(h,e.width,e.height))}var E=!1;function D(e){E||(w&&T(),s.uniform1f(m,i?0:e*.001),s.uniform1f(g,x),s.uniform1f(_,S),s.uniform2f(v,y,b),s.drawArrays(s.TRIANGLES,0,3)),r(D)}t.addEventListener(`resize`,function(){w=!0}),T(),r(D),n.addEventListener(`visibilitychange`,function(){E=n.hidden}),e.addEventListener(`mousemove`,function(t){y=t.clientX*C,b=(e.clientHeight-t.clientY)*C}),e.addEventListener(`mouseleave`,function(){y=-1,b=-1}),e.addEventListener(`touchstart`,function(t){t.preventDefault();var n=t.touches[0];y=n.clientX*C,b=(e.clientHeight-n.clientY)*C},{passive:!1}),e.addEventListener(`touchmove`,function(t){t.preventDefault();var n=t.touches[0];y=n.clientX*C,b=(e.clientHeight-n.clientY)*C},{passive:!1}),e.addEventListener(`touchend`,function(){y=-1,b=-1}),t.addEventListener(`message`,function(e){if(e.data&&e.data.type===`param`)switch(e.data.name){case`CRACK_SPEED`:x=e.data.value;break;case`GLOW_INTENSITY`:S=e.data.value}})})()}var l=e();function u({className:e,children:t}){let n=(0,i.useRef)(null),a=(0,i.useRef)(null),[o,u]=(0,i.useState)(!1);return(0,i.useEffect)(()=>{let e=n.current;if(!e)return;if(typeof IntersectionObserver>`u`)return u(!0);let t=new IntersectionObserver(([e])=>u(e.isIntersecting));return t.observe(e),()=>t.disconnect()},[]),(0,i.useEffect)(()=>{if(o&&a.current&&n.current)return s(c,a.current,n.current)},[o]),(0,l.jsxs)(`div`,{ref:n,className:r(`relative overflow-hidden`,e),style:{background:`#0a0a0a`},children:[o?(0,l.jsx)(`canvas`,{ref:a,className:`absolute inset-0 block h-full w-full`}):null,t?(0,l.jsx)(`div`,{className:`relative h-full`,children:t}):null]})}function d(){return(0,l.jsx)(u,{className:`h-[200px] w-[360px] rounded-xl`})}export{d as default};