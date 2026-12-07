import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";var i=t(n(),1),a=/^(mouse|pointer|touch|click|dblclick|wheel|contextmenu)/;function o(e,t){let n=t.getBoundingClientRect(),r=e=>({identifier:e.identifier,force:e.force,clientX:e.clientX-n.left,clientY:e.clientY-n.top,pageX:e.clientX-n.left,pageY:e.clientY-n.top,screenX:e.clientX-n.left,screenY:e.clientY-n.top}),i=e=>e?Array.from(e).map(r):[];return new Proxy(e,{get(e,t){let r=e;switch(t){case`clientX`:case`pageX`:case`x`:case`screenX`:case`offsetX`:return r.clientX-n.left;case`clientY`:case`pageY`:case`y`:case`screenY`:case`offsetY`:return r.clientY-n.top;case`touches`:return i(r.touches);case`changedTouches`:return i(r.changedTouches);case`targetTouches`:return i(r.targetTouches)}let a=Reflect.get(e,t,e);return typeof a==`function`?a.bind(e):a}})}function s(e,t,n){let r=!1,i=[],s=new Set,c=new Set,l=new Set,u=[],d=[],f=t.addEventListener.bind(t),p=(e,n,r,s)=>{if(n===`message`)return;if(e===window&&n===`resize`){u.push(r);return}let c=a.test(n)?e=>r(o(e,t)):e=>r(e);e===t?f(n,c,s):e.addEventListener(n,c,s),i.push({target:e,type:n,fn:c,opts:s})};t.addEventListener=((e,n,r)=>{if(typeof n!=`function`)return f(e,n,r);p(t,e,n,r)});let m=t.getContext.bind(t);t.getContext=((e,t)=>{let n=m(e,t);return n&&(e===`webgl`||e===`webgl2`||e===`experimental-webgl`)&&d.push(n),n});let h={window:{get innerWidth(){return n.clientWidth},get innerHeight(){return n.clientHeight},get devicePixelRatio(){return Math.min(window.devicePixelRatio||1,2)},matchMedia:e=>window.matchMedia(e),location:{search:``,hash:``,href:``},performance:window.performance,addEventListener:(e,t,n)=>p(window,e,t,n),removeEventListener:()=>{},getComputedStyle:e=>window.getComputedStyle(e)},document:{getElementById:e=>e===`canvas`?t:n.querySelector(`#${e}`),querySelector:e=>/canvas/.test(e)?t:n.querySelector(e),createElement:e=>document.createElement(e),get hidden(){return document.hidden},get body(){return n},get documentElement(){return n},addEventListener:(e,t,n)=>p(document,e,t,n),removeEventListener:()=>{}},requestAnimationFrame:e=>{if(r)return 0;let t=window.requestAnimationFrame(n=>{s.delete(t),r||e(n)});return s.add(t),t},cancelAnimationFrame:e=>{s.delete(e),window.cancelAnimationFrame(e)},setTimeout:(e,t)=>{if(r)return 0;let n=window.setTimeout(()=>{c.delete(n),r||e()},t);return c.add(n),n},clearTimeout:e=>{e!==void 0&&(c.delete(e),window.clearTimeout(e))},setInterval:(e,t)=>{if(r)return 0;let n=window.setInterval(()=>!r&&e(),t);return l.add(n),n},clearInterval:e=>{e!==void 0&&(l.delete(e),window.clearInterval(e))}},g=new ResizeObserver(()=>{let e=new Event(`resize`);u.forEach(t=>t(e))});g.observe(n);try{e(h)}catch(e){console.error(`Radiant shader failed to start`,e)}return()=>{r=!0,g.disconnect(),s.forEach(e=>window.cancelAnimationFrame(e)),c.forEach(e=>window.clearTimeout(e)),l.forEach(e=>window.clearInterval(e)),i.forEach(({target:e,type:t,fn:n,opts:r})=>e.removeEventListener(t,n,r)),d.forEach(e=>e.getExtension(`WEBGL_lose_context`)?.loseContext())}}function c(e){let{window:t,document:n,requestAnimationFrame:r,cancelAnimationFrame:i,setTimeout:a,clearTimeout:o,setInterval:s,clearInterval:c}=e;(function(){var e=n.getElementById(`canvas`),i=t.matchMedia(`(prefers-reduced-motion: reduce)`).matches,a=e.getContext(`webgl`,{alpha:!1,antialias:!1,preserveDrawingBuffer:!1});if(!a)return;var o=`attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }`,s=`precision highp float;
uniform float u_time;
uniform vec2 u_res;
uniform float u_burnSpeed;
uniform float u_emberGlow;
uniform vec2 u_mouse;

// ── Hash functions ──
float hash21(vec2 p) {
  p = fract(p * vec2(443.897, 441.423));
  p += dot(p, p + 19.19);
  return fract(p.x * p.y);
}

vec2 hash22(vec2 p) {
  vec3 a = fract(p.xyx * vec3(443.897, 441.423, 437.195));
  a += dot(a, a.yzx + 19.19);
  return fract((a.xx + a.yz) * a.zy);
}

// ── Value noise ──
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

// ── FBM with domain warping ──
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  vec2 shift = vec2(100.0);
  mat2 rot = mat2(0.866, 0.5, -0.5, 0.866);
  for (int i = 0; i < 6; i++) {
    v += a * noise(p);
    p = rot * p * 2.0 + shift;
    a *= 0.5;
  }
  return v;
}

// ── Domain-warped noise for organic burn patterns ──
float warpedNoise(vec2 p, float t) {
  // First warp layer
  vec2 q = vec2(
    fbm(p + vec2(0.0, 0.0)),
    fbm(p + vec2(5.2, 1.3))
  );

  // Second warp layer with slow time evolution
  vec2 r = vec2(
    fbm(p + 4.0 * q + vec2(1.7, 9.2) + 0.05 * t),
    fbm(p + 4.0 * q + vec2(8.3, 2.8) + 0.06 * t)
  );

  return fbm(p + 4.0 * r);
}

// ── Ember / hot background noise ──
float emberNoise(vec2 p, float t) {
  float n1 = noise(p * 3.0 + vec2(t * 0.3, t * 0.2));
  float n2 = noise(p * 7.0 - vec2(t * 0.5, t * 0.15));
  float n3 = noise(p * 15.0 + vec2(t * 0.8, -t * 0.4));
  return n1 * 0.5 + n2 * 0.35 + n3 * 0.15;
}

// ── Film grain ──
float filmGrain(vec2 uv, float t) {
  float grain = hash21(uv * u_res * 0.5 + fract(t * 137.0));
  return grain;
}

// ── Sprocket hole indicators (film strip detail) ──
float sprocketHoles(vec2 uv) {
  float edge = 0.0;
  // Left edge holes
  if (uv.x < 0.06) {
    float y = fract(uv.y * 8.0);
    float hole = smoothstep(0.08, 0.06, length(vec2(uv.x - 0.03, y - 0.5) * vec2(1.0, 1.5)));
    edge = hole * 0.15;
  }
  // Right edge holes
  if (uv.x > 0.94) {
    float y = fract(uv.y * 8.0);
    float hole = smoothstep(0.08, 0.06, length(vec2(uv.x - 0.97, y - 0.5) * vec2(1.0, 1.5)));
    edge = max(edge, hole * 0.15);
  }
  return edge;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  float t = u_time;

  // ── Burn cycle ──
  // Cycle period: burns spread then reset
  float cycleDuration = 12.0 / max(u_burnSpeed, 0.1);
  float cycleT = mod(t, cycleDuration);
  float cyclePhase = cycleT / cycleDuration;

  // Threshold decreases over time (more area burns)
  // Starts high (~0.85) → goes to low (~0.15)
  // Uses smoothstep for gradual start, aggressive mid, gentle end
  float burnThreshold = mix(0.88, 0.08, smoothstep(0.0, 0.85, cyclePhase));

  // Fade everything to black at end of cycle for clean reset
  float resetFade = smoothstep(0.88, 1.0, cyclePhase);
  // Fade in at start of cycle
  float startFade = smoothstep(0.0, 0.05, cyclePhase);

  // ── Compute burn pattern (domain-warped noise) ──
  // Use aspect-corrected coordinates for the noise
  float aspect = u_res.x / u_res.y;
  // Shift burn origin toward mouse position
  vec2 burnUV = uv;
  if (u_mouse.x > 0.0) {
    vec2 mouseNorm = u_mouse / u_res;
    burnUV += (mouseNorm - vec2(0.5)) * 0.4;
  }
  vec2 noiseUV = burnUV * vec2(aspect, 1.0) * 2.5;

  // Slow evolution offset per cycle so pattern differs
  float cycleIndex = floor(t / cycleDuration);
  vec2 cycleOffset = vec2(cycleIndex * 7.31, cycleIndex * 3.17);

  float burnNoise = warpedNoise(noiseUV + cycleOffset, cycleT * u_burnSpeed * 0.3);

  // ── Burn regions ──
  // Where noise > threshold, film is burned away
  float burnAmount = smoothstep(burnThreshold, burnThreshold - 0.12, burnNoise);

  // Edge detection: the glow zone around the burn frontier
  float edgeWidth = 0.06;
  float edgeInner = smoothstep(burnThreshold, burnThreshold - edgeWidth, burnNoise);
  float edgeOuter = smoothstep(burnThreshold + edgeWidth * 0.5, burnThreshold, burnNoise);
  float edgeMask = edgeInner * (1.0 - burnAmount * 0.7);

  // Narrow bright edge right at the burn frontier
  float hotEdge = smoothstep(burnThreshold + 0.01, burnThreshold - 0.01, burnNoise)
                - smoothstep(burnThreshold - 0.01, burnThreshold - 0.04, burnNoise);
  hotEdge = max(hotEdge, 0.0);

  // ── Film base (unburned areas) ──
  // Very dark with subtle film grain
  float grain = filmGrain(uv, t);
  float grainStrength = 0.035;
  vec3 filmBase = vec3(0.035, 0.03, 0.028);
  filmBase += (grain - 0.5) * grainStrength;

  // Subtle film texture - slight horizontal scan lines
  float scanline = sin(uv.y * u_res.y * 0.5) * 0.5 + 0.5;
  filmBase *= 0.95 + scanline * 0.05;

  // Sprocket holes on edges
  float sprocket = sprocketHoles(uv);
  filmBase += sprocket;

  // ── Burn edge glow ──
  // White-hot at the frontier, fading through orange to amber
  vec3 whiteHot = vec3(1.0, 0.88, 0.67);    // #ffe0aa
  vec3 orangeGlow = vec3(1.0, 0.533, 0.2);   // #ff8833
  vec3 amberEdge = vec3(0.784, 0.584, 0.424); // #c8956c
  vec3 deepAmber = vec3(0.5, 0.25, 0.08);

  // Gradient from white-hot center to amber edge
  vec3 edgeColor = mix(amberEdge, orangeGlow, smoothstep(0.0, 0.5, edgeMask));
  edgeColor = mix(edgeColor, whiteHot, hotEdge);

  // Add secondary noise to edge for organic irregularity
  float edgeNoise = noise(noiseUV * 8.0 + cycleOffset + t * 0.5);
  edgeColor *= 0.8 + edgeNoise * 0.4;

  // Pulsing intensity on the edge
  float edgePulse = 0.85 + 0.15 * sin(t * 3.0 + burnNoise * 10.0);
  edgeColor *= edgePulse;

  // ── Ember field (visible through burn holes) ──
  float ember = emberNoise(noiseUV, t);

  // Color: deep ember red/black with occasional bright orange spots
  vec3 emberDark = vec3(0.1, 0.02, 0.0);     // near black
  vec3 emberRed = vec3(0.4, 0.04, 0.0);       // #661100
  vec3 emberOrange = vec3(0.85, 0.35, 0.05);   // bright ember
  vec3 emberWhite = vec3(1.0, 0.7, 0.3);       // hottest spots

  vec3 emberColor = mix(emberDark, emberRed, smoothstep(0.2, 0.5, ember));
  emberColor = mix(emberColor, emberOrange, smoothstep(0.55, 0.75, ember));
  emberColor = mix(emberColor, emberWhite, smoothstep(0.8, 0.95, ember) * 0.5);

  // Embers pulse and shift
  float emberPulse = 0.7 + 0.3 * sin(t * 2.0 + ember * 8.0 + burnNoise * 5.0);
  emberColor *= emberPulse * u_emberGlow;

  // Embers are brighter near the burn edge (oxygen feeding the fire)
  float edgeProximity = smoothstep(0.3, 0.0, abs(burnNoise - burnThreshold + 0.15));
  emberColor += orangeGlow * edgeProximity * 0.4 * u_emberGlow;

  // ── Compose layers ──
  vec3 col = filmBase;

  // Pre-heat glow: subtle amber warming ahead of burn front
  float preheat = smoothstep(burnThreshold + 0.15, burnThreshold + 0.02, burnNoise);
  preheat *= (1.0 - burnAmount);
  col += deepAmber * preheat * 0.4;

  // Blend in embers where burned through
  col = mix(col, emberColor, burnAmount);

  // Add bright edge glow on top
  col += edgeColor * edgeMask * 1.8;

  // Extra white-hot bloom at the very edge
  col += whiteHot * hotEdge * 1.2;

  // ── Curling burn pattern detail ──
  // Small-scale noise adds crispy curling edges
  float curl = noise(noiseUV * 20.0 + cycleOffset);
  float curlEdge = smoothstep(burnThreshold + 0.03, burnThreshold - 0.02, burnNoise);
  curlEdge *= (1.0 - burnAmount * 0.8);
  col += vec3(0.6, 0.3, 0.1) * curl * curlEdge * 0.3;

  // ── Floating sparks / embers ──
  // Small bright points that drift upward near burn edges
  for (float i = 0.0; i < 4.0; i++) {
    vec2 sparkUV = uv * vec2(aspect, 1.0);
    float sparkScale = 30.0 + i * 15.0;
    vec2 sparkPos = sparkUV * sparkScale;
    sparkPos.y -= t * (1.5 + i * 0.8);
    sparkPos.x += sin(t * (1.0 + i * 0.3) + i * 3.0) * 0.5;

    vec2 sparkId = floor(sparkPos);
    vec2 sparkFrac = fract(sparkPos) - 0.5;

    float sparkHash = hash21(sparkId + i * 100.0);
    // Only some cells have sparks, and only near burn areas
    float sparkActive = step(0.85, sparkHash);

    vec2 sparkOffset = hash22(sparkId + i * 50.0) - 0.5;
    float sparkDist = length(sparkFrac - sparkOffset * 0.3);
    float sparkSize = 0.03 + sparkHash * 0.02;
    float spark = smoothstep(sparkSize, sparkSize * 0.2, sparkDist);

    // Sparks flicker
    float sparkFlicker = sin(t * 15.0 + sparkHash * 50.0) * 0.5 + 0.5;
    spark *= sparkFlicker * sparkActive;

    // Only show sparks near burn regions
    float nearBurn = smoothstep(0.6, 0.3, abs(burnNoise - burnThreshold));
    spark *= nearBurn;

    vec3 sparkColor = mix(orangeGlow, whiteHot, sparkHash);
    col += sparkColor * spark * 0.6 * u_emberGlow;
  }

  // ── Vignette ──
  vec2 vc = uv - 0.5;
  float vig = 1.0 - dot(vc, vc) * 1.6;
  vig = clamp(vig, 0.0, 1.0);
  vig = pow(vig, 0.6);
  col *= vig;

  // ── Cycle fades ──
  col *= startFade;
  col *= 1.0 - resetFade;

  // ── Subtle overall film warmth ──
  col = mix(col, col * vec3(1.05, 0.95, 0.85), 0.15);

  // ── Tone mapping (keep embers punchy) ──
  col = col / (1.0 + col * 0.2);

  // ── Gamma ──
  col = pow(max(col, 0.0), vec3(0.95));

  gl_FragColor = vec4(col, 1.0);
}`;function c(e,t){var n=a.createShader(e);return a.shaderSource(n,t),a.compileShader(n),a.getShaderParameter(n,a.COMPILE_STATUS)||console.error(a.getShaderInfoLog(n)),n}var l=a.createProgram();a.attachShader(l,c(a.VERTEX_SHADER,o)),a.attachShader(l,c(a.FRAGMENT_SHADER,s)),a.linkProgram(l),a.getProgramParameter(l,a.LINK_STATUS)||console.error(a.getProgramInfoLog(l)),a.useProgram(l);var u=a.createBuffer();a.bindBuffer(a.ARRAY_BUFFER,u),a.bufferData(a.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),a.STATIC_DRAW);var d=a.getAttribLocation(l,`a_pos`);a.enableVertexAttribArray(d),a.vertexAttribPointer(d,2,a.FLOAT,!1,0,0);var f=a.getUniformLocation(l,`u_time`),p=a.getUniformLocation(l,`u_res`),m=a.getUniformLocation(l,`u_burnSpeed`),h=a.getUniformLocation(l,`u_emberGlow`),g=a.getUniformLocation(l,`u_mouse`),_=.5,v=1,y=-1,b=-1;e.addEventListener(`mousemove`,function(t){y=t.clientX*x,b=(e.clientHeight-t.clientY)*x}),e.addEventListener(`mouseleave`,function(){y=-1,b=-1}),e.addEventListener(`touchstart`,function(t){t.preventDefault();var n=t.touches[0];y=n.clientX*x,b=(e.clientHeight-n.clientY)*x},{passive:!1}),e.addEventListener(`touchmove`,function(t){t.preventDefault();var n=t.touches[0];y=n.clientX*x,b=(e.clientHeight-n.clientY)*x},{passive:!1}),e.addEventListener(`touchend`,function(){y=-1,b=-1});var x=Math.min(t.devicePixelRatio||1,2),S=!0;function C(){S=!1;var t=Math.round(e.clientWidth*x),n=Math.round(e.clientHeight*x);(e.width!==t||e.height!==n)&&(e.width=t,e.height=n,a.viewport(0,0,t,n),a.uniform2f(p,e.width,e.height))}var w=!0;function T(e){if(w){S&&C();var t=i?0:e*.001;a.uniform1f(f,t),a.uniform1f(m,_),a.uniform1f(h,v),a.uniform2f(g,y,b),a.drawArrays(a.TRIANGLES,0,3),r(T)}}t.addEventListener(`resize`,function(){S=!0}),C(),r(T),n.addEventListener(`visibilitychange`,function(){n.hidden?w=!1:(w=!0,r(T))}),t.addEventListener(`message`,function(e){if(e.data&&e.data.type===`param`)switch(e.data.name){case`BURN_SPEED`:_=e.data.value;break;case`EMBER_GLOW`:v=e.data.value}})})()}var l=e();function u({className:e,children:t}){let n=(0,i.useRef)(null),a=(0,i.useRef)(null),[o,u]=(0,i.useState)(!1);return(0,i.useEffect)(()=>{let e=n.current;if(!e)return;if(typeof IntersectionObserver>`u`)return u(!0);let t=new IntersectionObserver(([e])=>u(e.isIntersecting));return t.observe(e),()=>t.disconnect()},[]),(0,i.useEffect)(()=>{if(o&&a.current&&n.current)return s(c,a.current,n.current)},[o]),(0,l.jsxs)(`div`,{ref:n,className:r(`relative overflow-hidden`,e),style:{background:`#0a0a0a`},children:[o?(0,l.jsx)(`canvas`,{ref:a,className:`absolute inset-0 block h-full w-full`}):null,t?(0,l.jsx)(`div`,{className:`relative h-full`,children:t}):null]})}function d(){return(0,l.jsx)(u,{className:`h-[200px] w-[360px] rounded-xl`})}export{d as default};