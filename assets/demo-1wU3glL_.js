import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";var i=t(n(),1),a=/^(mouse|pointer|touch|click|dblclick|wheel|contextmenu)/;function o(e,t){let n=t.getBoundingClientRect(),r=e=>({identifier:e.identifier,force:e.force,clientX:e.clientX-n.left,clientY:e.clientY-n.top,pageX:e.clientX-n.left,pageY:e.clientY-n.top,screenX:e.clientX-n.left,screenY:e.clientY-n.top}),i=e=>e?Array.from(e).map(r):[];return new Proxy(e,{get(e,t){let r=e;switch(t){case`clientX`:case`pageX`:case`x`:case`screenX`:case`offsetX`:return r.clientX-n.left;case`clientY`:case`pageY`:case`y`:case`screenY`:case`offsetY`:return r.clientY-n.top;case`touches`:return i(r.touches);case`changedTouches`:return i(r.changedTouches);case`targetTouches`:return i(r.targetTouches)}let a=Reflect.get(e,t,e);return typeof a==`function`?a.bind(e):a}})}function s(e,t,n){let r=!1,i=[],s=new Set,c=new Set,l=new Set,u=[],d=[],f=t.addEventListener.bind(t),p=(e,n,r,s)=>{if(n===`message`)return;if(e===window&&n===`resize`){u.push(r);return}let c=a.test(n)?e=>r(o(e,t)):e=>r(e);e===t?f(n,c,s):e.addEventListener(n,c,s),i.push({target:e,type:n,fn:c,opts:s})};t.addEventListener=((e,n,r)=>{if(typeof n!=`function`)return f(e,n,r);p(t,e,n,r)});let m=t.getContext.bind(t);t.getContext=((e,t)=>{let n=m(e,t);return n&&(e===`webgl`||e===`webgl2`||e===`experimental-webgl`)&&d.push(n),n});let h={window:{get innerWidth(){return n.clientWidth},get innerHeight(){return n.clientHeight},get devicePixelRatio(){return Math.min(window.devicePixelRatio||1,2)},matchMedia:e=>window.matchMedia(e),location:{search:``,hash:``,href:``},performance:window.performance,addEventListener:(e,t,n)=>p(window,e,t,n),removeEventListener:()=>{},getComputedStyle:e=>window.getComputedStyle(e)},document:{getElementById:e=>e===`canvas`?t:n.querySelector(`#${e}`),querySelector:e=>/canvas/.test(e)?t:n.querySelector(e),createElement:e=>document.createElement(e),get hidden(){return document.hidden},get body(){return n},get documentElement(){return n},addEventListener:(e,t,n)=>p(document,e,t,n),removeEventListener:()=>{}},requestAnimationFrame:e=>{if(r)return 0;let t=window.requestAnimationFrame(n=>{s.delete(t),r||e(n)});return s.add(t),t},cancelAnimationFrame:e=>{s.delete(e),window.cancelAnimationFrame(e)},setTimeout:(e,t)=>{if(r)return 0;let n=window.setTimeout(()=>{c.delete(n),r||e()},t);return c.add(n),n},clearTimeout:e=>{e!==void 0&&(c.delete(e),window.clearTimeout(e))},setInterval:(e,t)=>{if(r)return 0;let n=window.setInterval(()=>!r&&e(),t);return l.add(n),n},clearInterval:e=>{e!==void 0&&(l.delete(e),window.clearInterval(e))}},g=new ResizeObserver(()=>{let e=new Event(`resize`);u.forEach(t=>t(e))});g.observe(n);try{e(h)}catch(e){console.error(`Radiant shader failed to start`,e)}return()=>{r=!0,g.disconnect(),s.forEach(e=>window.cancelAnimationFrame(e)),c.forEach(e=>window.clearTimeout(e)),l.forEach(e=>window.clearInterval(e)),i.forEach(({target:e,type:t,fn:n,opts:r})=>e.removeEventListener(t,n,r)),d.forEach(e=>e.getExtension(`WEBGL_lose_context`)?.loseContext())}}function c(e){let{window:t,document:n,requestAnimationFrame:r,cancelAnimationFrame:i,setTimeout:a,clearTimeout:o,setInterval:s,clearInterval:c}=e;(function(){var e=n.getElementById(`canvas`),i=t.matchMedia(`(prefers-reduced-motion: reduce)`).matches,a=new URLSearchParams(t.location.search),o=parseFloat(a.get(`p`))||1,s=e.getContext(`webgl`,{alpha:!0,antialias:!1,preserveDrawingBuffer:!1});if(!s)return;var c=`attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }`,l=`precision highp float;
uniform float u_time;
uniform vec2 u_res;
uniform float u_flowSpeed;
uniform float u_viscosity;
uniform vec2 u_mouse;

#define PI 3.14159265359

// ── Hash for pseudo-random ──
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

// ── FBM with viscosity-controlled octave decay ──
float fbm(vec2 p, float t, float visc) {
  float val = 0.0;
  float amp = 0.5;
  float freq = 1.0;
  float decay = 0.45 + visc * 0.2;
  for (int i = 0; i < 6; i++) {
    val += amp * noise(p * freq + t);
    freq *= 2.0 + visc * 0.3;
    amp *= decay;
    p += vec2(1.7, 9.2);
  }
  return val;
}

// ── Domain warping for viscous flow ──
float warpedField(vec2 p, float t, float visc) {
  // First warp layer — large slow currents
  vec2 q = vec2(
    fbm(p + vec2(0.0, 0.0), t * 0.5, visc),
    fbm(p + vec2(5.2, 1.3), t * 0.5, visc)
  );
  
  // Second warp — medium flow detail
  vec2 r = vec2(
    fbm(p + 3.0 * q + vec2(1.7, 9.2), t * 0.7, visc),
    fbm(p + 3.0 * q + vec2(8.3, 2.8), t * 0.7, visc)
  );
  
  // Third warp — fine ripples and tension effects
  float f = fbm(p + 2.5 * r, t * 0.4, visc);
  
  // Combine warp magnitudes for surface detail
  return f + length(q) * 0.4 + length(r) * 0.3;
}

// ── Metaball-like surface bumps ──
float metaballs(vec2 p, float t) {
  float val = 0.0;
  for (int i = 0; i < 7; i++) {
    float fi = float(i);
    vec2 center = vec2(
      sin(t * 0.3 + fi * 2.1) * 0.6 + cos(t * 0.2 + fi * 1.3) * 0.3,
      cos(t * 0.25 + fi * 1.7) * 0.6 + sin(t * 0.15 + fi * 2.5) * 0.3
    );
    float radius = 0.15 + 0.1 * sin(t * 0.4 + fi * 3.0);
    float d = length(p - center);
    val += radius / (d + 0.05);
  }
  return val;
}

// ── Surface normal estimation for lighting ──
vec3 getNormal(vec2 p, float t, float visc, float warpCenter) {
  float eps = 0.005;
  float hC = warpCenter + metaballs(p, t) * 0.08;
  float hR = warpedField(p + vec2(eps, 0.0), t, visc) + metaballs(p + vec2(eps, 0.0), t) * 0.08;
  float hU = warpedField(p + vec2(0.0, eps), t, visc) + metaballs(p + vec2(0.0, eps), t) * 0.08;
  
  vec3 n = normalize(vec3(
    (hC - hR) / eps,
    (hC - hU) / eps,
    1.0
  ));
  return n;
}

// ── Fresnel approximation ──
float fresnel(float cosTheta, float f0) {
  return f0 + (1.0 - f0) * pow(1.0 - cosTheta, 5.0);
}

void main() {
  vec2 uv = (gl_FragCoord.xy - u_res * 0.5) / min(u_res.x, u_res.y);
  vec2 screenUv = gl_FragCoord.xy / u_res;
  float t = u_time * u_flowSpeed;
  float visc = u_viscosity;
  
  // ── Compute the height field (domain-warped + metaballs) ──
  float field = warpedField(uv * 2.0, t, visc);
  float meta = metaballs(uv, t);
  
  // Surface height — combines warped noise and metaball bulges
  float height = field + meta * 0.08;
  
  // ── Surface normal for lighting ──
  vec3 normal = getNormal(uv * 2.0, t, visc, field);
  
  // ── View and light setup — mouse controls primary light direction ──
  vec3 viewDir = normalize(vec3(0.0, 0.0, 1.0));
  vec3 lightDir1 = normalize(vec3(0.4, 0.5, 0.9));
  vec3 lightDir2 = normalize(vec3(-0.6, -0.3, 0.7));
  vec3 lightDir3 = normalize(vec3(0.0, 0.8, 0.5));
  // Mouse creates a visible bump/dent in the gold surface
  if (u_mouse.x > 0.0) {
    vec2 mUV = (u_mouse - u_res * 0.5) / min(u_res.x, u_res.y);
    vec2 toMouse = uv - mUV;
    float md = length(toMouse);
    float bump = exp(-md * md * 25.0);
    // Strong normal perturbation — creates bright specular ring
    normal = normalize(normal + vec3(toMouse * bump * 12.0, 0.0));
    // Also dimple the height to affect the field-based coloring
    height += bump * 0.3;
  }
  
  // ── Gold material properties ──
  vec3 goldBase = vec3(0.83, 0.61, 0.22);
  vec3 goldBright = vec3(1.0, 0.84, 0.45);
  vec3 goldDeep = vec3(0.55, 0.35, 0.08);
  vec3 goldShadow = vec3(0.18, 0.10, 0.02);
  vec3 whiteHot = vec3(1.0, 0.97, 0.88);
  
  // Gold F0 (metallic reflectance at normal incidence)
  float f0 = 0.8;
  
  // ── Diffuse-like term (metallic surfaces color their reflections) ──
  float NdotL1 = max(dot(normal, lightDir1), 0.0);
  float NdotL2 = max(dot(normal, lightDir2), 0.0);
  float NdotL3 = max(dot(normal, lightDir3), 0.0);
  
  // ── Specular highlights (Blinn-Phong for each light) ──
  vec3 halfVec1 = normalize(lightDir1 + viewDir);
  vec3 halfVec2 = normalize(lightDir2 + viewDir);
  vec3 halfVec3 = normalize(lightDir3 + viewDir);
  
  float spec1 = pow(max(dot(normal, halfVec1), 0.0), 120.0);
  float spec2 = pow(max(dot(normal, halfVec2), 0.0), 80.0);
  float spec3 = pow(max(dot(normal, halfVec3), 0.0), 200.0);
  
  // ── Fresnel ──
  float NdotV = max(dot(normal, viewDir), 0.0);
  float fres = fresnel(NdotV, f0);
  
  // ── Build the color ──
  
  // Base gold tone varies with the surface field
  float fieldNorm = smoothstep(0.3, 1.8, field);
  vec3 baseColor = mix(goldShadow, goldDeep, smoothstep(0.0, 0.3, fieldNorm));
  baseColor = mix(baseColor, goldBase, smoothstep(0.3, 0.6, fieldNorm));
  baseColor = mix(baseColor, goldBright, smoothstep(0.6, 0.9, fieldNorm));
  
  // Metallic diffuse: gold-tinted light response
  vec3 diffuse = baseColor * (NdotL1 * 0.5 + NdotL2 * 0.3 + NdotL3 * 0.2);
  
  // Metallic specular: gold-tinted highlights with white-hot peaks
  vec3 specColor1 = mix(goldBright, whiteHot, spec1);
  vec3 specColor2 = mix(goldBright, whiteHot, spec2 * 0.5);
  vec3 specColor3 = mix(goldBright, whiteHot, spec3);
  
  vec3 specular = specColor1 * spec1 * 1.2
                + specColor2 * spec2 * 0.6
                + specColor3 * spec3 * 1.5;
  
  // ── Fake environment reflection ──
  // Gradient-based: reflects a warm gradient from a fake environment
  vec2 reflUv = normal.xy * 0.5 + 0.5;
  vec3 envRefl = mix(
    vec3(0.12, 0.07, 0.02),
    vec3(0.45, 0.30, 0.12),
    reflUv.y
  );
  envRefl = mix(envRefl, vec3(0.7, 0.55, 0.25), smoothstep(0.6, 1.0, reflUv.y));
  
  // ── Combine lighting ──
  vec3 col = diffuse * 0.4 + specular * fres + envRefl * fres * 0.5;
  
  // ── Ambient: warm gold fill light ──
  col += baseColor * 0.12;
  
  // ── Surface tension ripples: bright edges where metaballs meet ──
  float metaGrad = abs(meta - 3.5);
  float tensionLine = smoothstep(0.5, 0.0, metaGrad) * 0.3;
  col += goldBright * tensionLine;
  
  // ── Subtle ripple highlights from fine noise ──
  float ripple = noise(uv * 15.0 + t * 2.0);
  ripple = ripple * ripple;
  float rippleHighlight = smoothstep(0.6, 0.9, ripple) * 0.08;
  col += whiteHot * rippleHighlight * fres;
  
  // ── Radial vignette: dark edges where gold thins, bright center ──
  float dist = length(uv);
  float vignette = 1.0 - smoothstep(0.3, 1.2, dist);
  col *= 0.35 + vignette * 0.65;
  
  // ── Central pooling glow ──
  float poolGlow = smoothstep(0.8, 0.0, dist) * 0.15;
  col += goldBright * poolGlow;
  
  // ── Tone mapping (ACES-like) ──
  col = col * (2.51 * col + 0.03) / (col * (2.43 * col + 0.59) + 0.14);
  
  // ── Slight warmth push ──
  col = pow(col, vec3(0.95, 1.0, 1.08));
  
  gl_FragColor = vec4(col, 1.0);
}`;function u(e,t){var n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),s.getShaderParameter(n,s.COMPILE_STATUS)||console.error(`Shader compile error:`,s.getShaderInfoLog(n)),n}var d=s.createProgram();s.attachShader(d,u(s.VERTEX_SHADER,c)),s.attachShader(d,u(s.FRAGMENT_SHADER,l)),s.linkProgram(d),s.getProgramParameter(d,s.LINK_STATUS)||console.error(`Program link error:`,s.getProgramInfoLog(d)),s.useProgram(d);var f=s.createBuffer();s.bindBuffer(s.ARRAY_BUFFER,f),s.bufferData(s.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),s.STATIC_DRAW);var p=s.getAttribLocation(d,`a_pos`);s.enableVertexAttribArray(p),s.vertexAttribPointer(p,2,s.FLOAT,!1,0,0);var m=s.getUniformLocation(d,`u_time`),h=s.getUniformLocation(d,`u_res`),g=s.getUniformLocation(d,`u_flowSpeed`),_=s.getUniformLocation(d,`u_viscosity`),v=s.getUniformLocation(d,`u_mouse`),y=.4,b=.6,x=Math.min(t.devicePixelRatio||1,2)*o,S=-1,C=-1;e.addEventListener(`mousemove`,function(t){S=t.clientX*x,C=(e.clientHeight-t.clientY)*x}),e.addEventListener(`mouseleave`,function(){S=-1,C=-1}),e.addEventListener(`touchstart`,function(t){t.preventDefault();var n=t.touches[0];S=n.clientX*x,C=(e.clientHeight-n.clientY)*x},{passive:!1}),e.addEventListener(`touchmove`,function(t){t.preventDefault();var n=t.touches[0];S=n.clientX*x,C=(e.clientHeight-n.clientY)*x},{passive:!1}),e.addEventListener(`touchend`,function(){S=-1,C=-1});var w=!0;function T(){w=!1;var t=Math.round(e.clientWidth*x),n=Math.round(e.clientHeight*x);(e.width!==t||e.height!==n)&&(e.width=t,e.height=n,s.viewport(0,0,t,n),s.uniform2f(h,e.width,e.height))}function E(e){w&&T(),s.uniform1f(m,i?0:e*.001),s.uniform1f(g,y),s.uniform1f(_,b),s.uniform2f(v,S,C),s.drawArrays(s.TRIANGLES,0,3),r(E)}t.addEventListener(`resize`,function(){w=!0}),T(),r(E),t.addEventListener(`message`,function(e){if(e.data&&e.data.type===`param`)switch(e.data.name){case`FLOW_SPEED`:y=e.data.value;break;case`VISCOSITY`:b=e.data.value}})})()}var l=e();function u({className:e,children:t}){let n=(0,i.useRef)(null),a=(0,i.useRef)(null),[o,u]=(0,i.useState)(!1);return(0,i.useEffect)(()=>{let e=n.current;if(!e)return;if(typeof IntersectionObserver>`u`)return u(!0);let t=new IntersectionObserver(([e])=>u(e.isIntersecting));return t.observe(e),()=>t.disconnect()},[]),(0,i.useEffect)(()=>{if(o&&a.current&&n.current)return s(c,a.current,n.current)},[o]),(0,l.jsxs)(`div`,{ref:n,className:r(`relative overflow-hidden`,e),style:{background:`#0a0a0a`},children:[o?(0,l.jsx)(`canvas`,{ref:a,className:`absolute inset-0 block h-full w-full`}):null,t?(0,l.jsx)(`div`,{className:`relative h-full`,children:t}):null]})}function d(){return(0,l.jsx)(u,{className:`h-[200px] w-[360px] rounded-xl`})}export{d as default};