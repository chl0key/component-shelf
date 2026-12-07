import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";var i=t(n(),1),a=/^(mouse|pointer|touch|click|dblclick|wheel|contextmenu)/;function o(e,t){let n=t.getBoundingClientRect(),r=e=>({identifier:e.identifier,force:e.force,clientX:e.clientX-n.left,clientY:e.clientY-n.top,pageX:e.clientX-n.left,pageY:e.clientY-n.top,screenX:e.clientX-n.left,screenY:e.clientY-n.top}),i=e=>e?Array.from(e).map(r):[];return new Proxy(e,{get(e,t){let r=e;switch(t){case`clientX`:case`pageX`:case`x`:case`screenX`:case`offsetX`:return r.clientX-n.left;case`clientY`:case`pageY`:case`y`:case`screenY`:case`offsetY`:return r.clientY-n.top;case`touches`:return i(r.touches);case`changedTouches`:return i(r.changedTouches);case`targetTouches`:return i(r.targetTouches)}let a=Reflect.get(e,t,e);return typeof a==`function`?a.bind(e):a}})}function s(e,t,n){let r=!1,i=[],s=new Set,c=new Set,l=new Set,u=[],d=[],f=t.addEventListener.bind(t),p=(e,n,r,s)=>{if(n===`message`)return;if(e===window&&n===`resize`){u.push(r);return}let c=a.test(n)?e=>r(o(e,t)):e=>r(e);e===t?f(n,c,s):e.addEventListener(n,c,s),i.push({target:e,type:n,fn:c,opts:s})};t.addEventListener=((e,n,r)=>{if(typeof n!=`function`)return f(e,n,r);p(t,e,n,r)});let m=t.getContext.bind(t);t.getContext=((e,t)=>{let n=m(e,t);return n&&(e===`webgl`||e===`webgl2`||e===`experimental-webgl`)&&d.push(n),n});let h={window:{get innerWidth(){return n.clientWidth},get innerHeight(){return n.clientHeight},get devicePixelRatio(){return Math.min(window.devicePixelRatio||1,2)},matchMedia:e=>window.matchMedia(e),location:{search:``,hash:``,href:``},performance:window.performance,addEventListener:(e,t,n)=>p(window,e,t,n),removeEventListener:()=>{},getComputedStyle:e=>window.getComputedStyle(e)},document:{getElementById:e=>e===`canvas`?t:n.querySelector(`#${e}`),querySelector:e=>/canvas/.test(e)?t:n.querySelector(e),createElement:e=>document.createElement(e),get hidden(){return document.hidden},get body(){return n},get documentElement(){return n},addEventListener:(e,t,n)=>p(document,e,t,n),removeEventListener:()=>{}},requestAnimationFrame:e=>{if(r)return 0;let t=window.requestAnimationFrame(n=>{s.delete(t),r||e(n)});return s.add(t),t},cancelAnimationFrame:e=>{s.delete(e),window.cancelAnimationFrame(e)},setTimeout:(e,t)=>{if(r)return 0;let n=window.setTimeout(()=>{c.delete(n),r||e()},t);return c.add(n),n},clearTimeout:e=>{e!==void 0&&(c.delete(e),window.clearTimeout(e))},setInterval:(e,t)=>{if(r)return 0;let n=window.setInterval(()=>!r&&e(),t);return l.add(n),n},clearInterval:e=>{e!==void 0&&(l.delete(e),window.clearInterval(e))}},g=new ResizeObserver(()=>{let e=new Event(`resize`);u.forEach(t=>t(e))});g.observe(n);try{e(h)}catch(e){console.error(`Radiant shader failed to start`,e)}return()=>{r=!0,g.disconnect(),s.forEach(e=>window.cancelAnimationFrame(e)),c.forEach(e=>window.clearTimeout(e)),l.forEach(e=>window.clearInterval(e)),i.forEach(({target:e,type:t,fn:n,opts:r})=>e.removeEventListener(t,n,r)),d.forEach(e=>e.getExtension(`WEBGL_lose_context`)?.loseContext())}}function c(e){let{window:t,document:n,requestAnimationFrame:r,cancelAnimationFrame:i,setTimeout:a,clearTimeout:o,setInterval:s,clearInterval:c}=e;(function(){var e=n.getElementById(`canvas`),i=t.matchMedia(`(prefers-reduced-motion: reduce)`).matches,a=e.getContext(`webgl`,{alpha:!1,antialias:!1,preserveDrawingBuffer:!1});if(!a)return;var o=.15,s=0,c=`attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }`,l=`precision highp float;
uniform float u_time;
uniform vec2 u_res;
uniform float u_tunnelSpeed;
uniform float u_spiralIntensity;
uniform vec2 u_mouse;

#define PI 3.14159265359
#define TAU 6.28318530718

// ── Hash for noise ──
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

// ── Value noise ──
float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  float aspect = u_res.x / u_res.y;

  // Center UV, correct aspect
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

  float t = u_time;
  float scrollSpeed = u_tunnelSpeed;

  // ── Polar coordinates ──
  float r = length(p);
  float theta = atan(p.y, p.x);

  // ── Steady tunnel depth — NO dolly-zoom, fixed FOV ──
  float depth = 1.0 / (r + 0.04);

  // ── Rotation: auto drift + mouse drag offset ──
  float rotAngle = t * 0.02 + sin(t * 0.07) * 0.15 + u_mouse.x;
  float thetaRot = theta + rotAngle;

  // ── Tunnel texture coordinates ──
  // u = angle (wrapping), v = depth (scrolling forward steadily)
  float tu = thetaRot / TAU;
  float tv = depth - t * scrollSpeed;

  // ── Ring segments ──
  float ringFreq = 10.0;
  float ringCoord = tv * ringFreq / TAU;
  float ringPhase = fract(ringCoord);
  float ringId = floor(ringCoord);

  // Primary rings — clean sharp edges
  float ring = smoothstep(0.0, 0.06, ringPhase) * smoothstep(0.5, 0.44, ringPhase);

  // Secondary thinner accent rings between primaries
  float ringPhase2 = fract(ringCoord * 2.0);
  float ring2 = smoothstep(0.0, 0.03, ringPhase2) * smoothstep(0.5, 0.47, ringPhase2);

  // ── Angular segments (line divisions around the tunnel) ──
  float angSegments = 16.0;
  float angPhase = fract(tu * angSegments);
  float angLine = smoothstep(0.0, 0.025, angPhase) * smoothstep(1.0, 0.975, angPhase);

  // ── Combine into tunnel structure ──
  float structure = ring * angLine;
  // Add thin rings as subtle accent
  structure = max(structure, ring2 * 0.25 * angLine);

  // ── Wave-based ring illumination ──
  // Multiple slow waves propagating outward at different speeds
  // Wave 1: primary outward pulse
  float wave1 = sin(ringId * 0.5 - t * 0.8) * 0.5 + 0.5;
  wave1 = pow(wave1, 3.0);

  // Wave 2: slower, wider inward pulse (counter-direction)
  float wave2 = sin(ringId * 0.3 + t * 0.5) * 0.5 + 0.5;
  wave2 = pow(wave2, 4.0);

  // Wave 3: very slow breathing that lights groups of rings
  float wave3 = sin(ringId * 0.15 - t * 0.35) * 0.5 + 0.5;
  wave3 = pow(wave3, 2.0);

  // Compose ring brightness from overlapping waves
  float ringBrightness = 0.15 + wave1 * 0.5 + wave2 * 0.35 + wave3 * 0.25;
  ringBrightness = clamp(ringBrightness, 0.0, 1.5);

  // Occasional bright flash on specific rings (sparse)
  float flash = pow(max(0.0, sin(ringId * 7.3 - t * 1.2)), 12.0);
  ringBrightness += flash * 0.8;

  structure *= ringBrightness;

  // ── Depth fog: fade rings into void at distance ──
  float depthFade = exp(-r * 3.0);
  // Near the center (deep void), fade to black
  float voidFade = smoothstep(0.0, 0.12, r);
  structure *= depthFade * voidFade;

  // ── Neon edge highlights on ring edges ──
  float edgeHighlight = smoothstep(0.06, 0.02, abs(ringPhase - 0.01));
  edgeHighlight += smoothstep(0.06, 0.02, abs(ringPhase - 0.48));
  edgeHighlight *= angLine * depthFade * voidFade;

  // ── Color scheme — richer palette ──
  // Deep crimson base
  vec3 crimson = vec3(0.80, 0.067, 0.20);
  // Dark purple
  vec3 darkPurple = vec3(0.133, 0.0, 0.20);
  // Neon red accent
  vec3 neonRed = vec3(1.0, 0.133, 0.267);
  // Warm amber highlight
  vec3 amber = vec3(0.784, 0.584, 0.424);
  // Deep magenta for variety
  vec3 magenta = vec3(0.6, 0.05, 0.35);
  // Burnt orange for warm accents
  vec3 burntOrange = vec3(0.85, 0.35, 0.1);

  // ── Per-ring color variation ──
  // Each ring gets a slightly different hue based on its ID
  float colorSel = fract(ringId * 0.618033); // golden ratio spacing
  float colorShift = sin(ringId * 1.7 + t * 0.2) * 0.5 + 0.5;

  // Base tunnel color blends crimson and purple by radius
  float colorDepth = smoothstep(0.0, 0.5, r);
  vec3 tunnelColor = mix(darkPurple, crimson, colorDepth);

  // Vary individual ring colors
  tunnelColor = mix(tunnelColor, magenta, colorSel * 0.3);
  tunnelColor = mix(tunnelColor, crimson * 1.3, colorShift * 0.25);

  // Amber tint on wave-lit rings
  float amberAmount = wave1 * wave3;
  tunnelColor = mix(tunnelColor, amber * 0.8, amberAmount * 0.3);

  // Burnt orange on flash rings
  tunnelColor = mix(tunnelColor, burntOrange, flash * 0.5);

  // ── Edge highlight color varies too ──
  vec3 edgeColor = mix(neonRed, amber, wave2 * 0.4);
  edgeColor = mix(edgeColor, magenta * 1.5, flash * 0.3);

  // ── Composite ──
  vec3 col = vec3(0.0);

  // Base tunnel structure
  col += tunnelColor * structure;

  // Edge highlights with varied color
  col += edgeColor * edgeHighlight * 0.5;

  // Amber glow on bright pulsing rings
  col += amber * wave1 * structure * 0.3;

  // Flash rings get a bright white-amber spike
  col += mix(amber, vec3(1.0, 0.9, 0.7), 0.5) * flash * structure * 0.5;

  // ── Subtle ambient glow from the tunnel void ──
  float ambientGlow = exp(-r * 5.0) * (1.0 - smoothstep(0.0, 0.08, r));
  col += darkPurple * ambientGlow * 0.08;

  // ── Very faint atmospheric haze deeper in tunnel ──
  float haze = exp(-r * 6.0) * 0.02;
  col += mix(darkPurple, crimson * 0.5, 0.3) * haze;

  // ── Vignette ──
  float vig = 1.0 - smoothstep(0.3, 1.1, r);
  col *= 0.55 + 0.45 * vig;

  // ── Film grain ──
  float grain = (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233)) + fract(u_time * 0.1) * 100.0) * 43758.5453) - 0.5) * 0.02;
  col += grain;

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`;function u(e,t){var n=a.createShader(e);return a.shaderSource(n,t),a.compileShader(n),a.getShaderParameter(n,a.COMPILE_STATUS)||console.error(`Shader compile error:`,a.getShaderInfoLog(n)),n}var d=a.createProgram();a.attachShader(d,u(a.VERTEX_SHADER,c)),a.attachShader(d,u(a.FRAGMENT_SHADER,l)),a.linkProgram(d),a.getProgramParameter(d,a.LINK_STATUS)||console.error(`Program link error:`,a.getProgramInfoLog(d)),a.useProgram(d);var f=a.createBuffer();a.bindBuffer(a.ARRAY_BUFFER,f),a.bufferData(a.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),a.STATIC_DRAW);var p=a.getAttribLocation(d,`a_pos`);a.enableVertexAttribArray(p),a.vertexAttribPointer(p,2,a.FLOAT,!1,0,0);var m=a.getUniformLocation(d,`u_time`),h=a.getUniformLocation(d,`u_res`),g=a.getUniformLocation(d,`u_tunnelSpeed`),_=a.getUniformLocation(d,`u_spiralIntensity`),v=a.getUniformLocation(d,`u_mouse`),y=0,b=!1,x=0,S=Math.min(t.devicePixelRatio||1,2);e.addEventListener(`mousedown`,function(e){b=!0,x=e.clientX}),e.addEventListener(`mousemove`,function(e){b&&(y+=(e.clientX-x)*.005,x=e.clientX)}),e.addEventListener(`mouseup`,function(){b=!1}),e.addEventListener(`touchstart`,function(e){e.preventDefault(),b=!0,x=e.touches[0].clientX},{passive:!1}),e.addEventListener(`touchmove`,function(e){e.preventDefault(),b&&(y+=(e.touches[0].clientX-x)*.005,x=e.touches[0].clientX)},{passive:!1}),e.addEventListener(`touchend`,function(){b=!1});var C=!0,w=!0;function T(){C=!1;var t=Math.round(e.clientWidth*S),n=Math.round(e.clientHeight*S);(e.width!==t||e.height!==n)&&(e.width=t,e.height=n,a.viewport(0,0,t,n),a.uniform2f(h,e.width,e.height))}function E(e){if(w){C&&T();var t=i?0:e*.001;a.uniform1f(m,t),a.uniform1f(g,o),a.uniform1f(_,s),a.uniform2f(v,y,0),a.drawArrays(a.TRIANGLES,0,3),r(E)}}t.addEventListener(`resize`,function(){C=!0}),T(),r(E),n.addEventListener(`visibilitychange`,function(){n.hidden?w=!1:(w=!0,r(E))}),t.addEventListener(`message`,function(e){if(e.data&&e.data.type===`param`)switch(e.data.name){case`TUNNEL_SPEED`:o=e.data.value;break;case`SPIRAL_INTENSITY`:s=e.data.value}})})()}var l=e();function u({className:e,children:t}){let n=(0,i.useRef)(null),a=(0,i.useRef)(null),[o,u]=(0,i.useState)(!1);return(0,i.useEffect)(()=>{let e=n.current;if(!e)return;if(typeof IntersectionObserver>`u`)return u(!0);let t=new IntersectionObserver(([e])=>u(e.isIntersecting));return t.observe(e),()=>t.disconnect()},[]),(0,i.useEffect)(()=>{if(o&&a.current&&n.current)return s(c,a.current,n.current)},[o]),(0,l.jsxs)(`div`,{ref:n,className:r(`relative overflow-hidden`,e),style:{background:`#0a0a0a`},children:[o?(0,l.jsx)(`canvas`,{ref:a,className:`absolute inset-0 block h-full w-full`}):null,t?(0,l.jsx)(`div`,{className:`relative h-full`,children:t}):null]})}function d(){return(0,l.jsx)(u,{className:`h-[200px] w-[360px] rounded-xl`})}export{d as default};