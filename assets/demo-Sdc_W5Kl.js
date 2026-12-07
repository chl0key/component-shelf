import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";var i=t(n(),1),a=/^(mouse|pointer|touch|click|dblclick|wheel|contextmenu)/;function o(e,t){let n=t.getBoundingClientRect(),r=e=>({identifier:e.identifier,force:e.force,clientX:e.clientX-n.left,clientY:e.clientY-n.top,pageX:e.clientX-n.left,pageY:e.clientY-n.top,screenX:e.clientX-n.left,screenY:e.clientY-n.top}),i=e=>e?Array.from(e).map(r):[];return new Proxy(e,{get(e,t){let r=e;switch(t){case`clientX`:case`pageX`:case`x`:case`screenX`:case`offsetX`:return r.clientX-n.left;case`clientY`:case`pageY`:case`y`:case`screenY`:case`offsetY`:return r.clientY-n.top;case`touches`:return i(r.touches);case`changedTouches`:return i(r.changedTouches);case`targetTouches`:return i(r.targetTouches)}let a=Reflect.get(e,t,e);return typeof a==`function`?a.bind(e):a}})}function s(e,t,n){let r=!1,i=[],s=new Set,c=new Set,l=new Set,u=[],d=[],f=t.addEventListener.bind(t),p=(e,n,r,s)=>{if(n===`message`)return;if(e===window&&n===`resize`){u.push(r);return}let c=a.test(n)?e=>r(o(e,t)):e=>r(e);e===t?f(n,c,s):e.addEventListener(n,c,s),i.push({target:e,type:n,fn:c,opts:s})};t.addEventListener=((e,n,r)=>{if(typeof n!=`function`)return f(e,n,r);p(t,e,n,r)});let m=t.getContext.bind(t);t.getContext=((e,t)=>{let n=m(e,t);return n&&(e===`webgl`||e===`webgl2`||e===`experimental-webgl`)&&d.push(n),n});let h={window:{get innerWidth(){return n.clientWidth},get innerHeight(){return n.clientHeight},get devicePixelRatio(){return Math.min(window.devicePixelRatio||1,2)},matchMedia:e=>window.matchMedia(e),location:{search:``,hash:``,href:``},performance:window.performance,addEventListener:(e,t,n)=>p(window,e,t,n),removeEventListener:()=>{},getComputedStyle:e=>window.getComputedStyle(e)},document:{getElementById:e=>e===`canvas`?t:n.querySelector(`#${e}`),querySelector:e=>/canvas/.test(e)?t:n.querySelector(e),createElement:e=>document.createElement(e),get hidden(){return document.hidden},get body(){return n},get documentElement(){return n},addEventListener:(e,t,n)=>p(document,e,t,n),removeEventListener:()=>{}},requestAnimationFrame:e=>{if(r)return 0;let t=window.requestAnimationFrame(n=>{s.delete(t),r||e(n)});return s.add(t),t},cancelAnimationFrame:e=>{s.delete(e),window.cancelAnimationFrame(e)},setTimeout:(e,t)=>{if(r)return 0;let n=window.setTimeout(()=>{c.delete(n),r||e()},t);return c.add(n),n},clearTimeout:e=>{e!==void 0&&(c.delete(e),window.clearTimeout(e))},setInterval:(e,t)=>{if(r)return 0;let n=window.setInterval(()=>!r&&e(),t);return l.add(n),n},clearInterval:e=>{e!==void 0&&(l.delete(e),window.clearInterval(e))}},g=new ResizeObserver(()=>{let e=new Event(`resize`);u.forEach(t=>t(e))});g.observe(n);try{e(h)}catch(e){console.error(`Radiant shader failed to start`,e)}return()=>{r=!0,g.disconnect(),s.forEach(e=>window.cancelAnimationFrame(e)),c.forEach(e=>window.clearTimeout(e)),l.forEach(e=>window.clearInterval(e)),i.forEach(({target:e,type:t,fn:n,opts:r})=>e.removeEventListener(t,n,r)),d.forEach(e=>e.getExtension(`WEBGL_lose_context`)?.loseContext())}}function c(e){let{window:t,document:n,requestAnimationFrame:r,cancelAnimationFrame:i,setTimeout:a,clearTimeout:o,setInterval:s,clearInterval:c}=e;(function(){var e=n.getElementById(`canvas`),i=t.matchMedia(`(prefers-reduced-motion: reduce)`).matches,a=new URLSearchParams(t.location.search),o=parseFloat(a.get(`p`))||1,s=e.getContext(`webgl`,{alpha:!0,antialias:!1,preserveDrawingBuffer:!1});if(!s)return;var c=`attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }`,l=`precision highp float;
uniform float u_time;
uniform vec2 u_res;
uniform float u_lightSpeed;
uniform float u_tileScale;
uniform float u_animMode;
uniform float u_waveSpeed;
uniform float u_waveDelay;
uniform float u_waveDir;
uniform vec2 u_mouse;
uniform vec2 u_click;
uniform float u_clickTime;

#define PI 3.14159265359
#define TAU 6.28318530718

// ── Pseudo-random hash ──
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

// ── Tile grid with jitter ──
// Returns: xy = local coord within tile, zw = tile ID
vec4 tileGrid(vec2 p, float scale) {
  vec2 sp = p * scale;
  vec2 id = floor(sp);
  vec2 f = fract(sp);

  // Jitter tile boundaries slightly for organic look
  vec2 jitter = hash2(id) * 0.12 - 0.06;
  f -= jitter;

  return vec4(f, id);
}

// ── Per-tile normal (tilted surface) ──
vec3 tileNormal(vec2 id) {
  float h1 = hash(id * 1.731 + 17.3);
  float h2 = hash(id * 2.419 + 31.7);

  // Slight random tilt - each tile angled differently
  float tiltX = (h1 - 0.5) * 0.35;
  float tiltY = (h2 - 0.5) * 0.35;

  return normalize(vec3(tiltX, tiltY, 1.0));
}

// ── Grout detection ──
float groutMask(vec2 f, float groutWidth) {
  vec2 edge = smoothstep(vec2(0.0), vec2(groutWidth), f) *
              smoothstep(vec2(0.0), vec2(groutWidth), vec2(1.0) - f);
  return edge.x * edge.y;
}

// ── Surface micro-roughness within a tile ──
float tileRoughness(vec2 f, vec2 id) {
  // Subtle bumps on tile surface (faceted glass / tesserae)
  float h = hash(id + 99.0);
  float n1 = noise(f * 8.0 + id * 3.7);
  float n2 = noise(f * 16.0 + id * 7.1 + 50.0);
  return n1 * 0.6 + n2 * 0.4;
}

// ── Wave flip: configurable direction, speed, delay ──
// dir: 0=left-to-right, 1=right-to-left, 2=top-to-bottom, 3=bottom-to-top
vec2 waveFlip(vec2 tileCenter, float rawTime, vec2 aspect) {
  float sweepDur = u_waveSpeed;
  float cycleDur = sweepDur + u_waveDelay;
  float cycleT = mod(rawTime, cycleDur);
  float waveCount = floor(rawTime / cycleDur);
  float isOddWave = mod(waveCount, 2.0);
  
  // Ease-in-out cubic for smooth sweep
  float sweepRaw = clamp(cycleT / sweepDur, 0.0, 1.0);
  float sweep = sweepRaw * sweepRaw * (3.0 - 2.0 * sweepRaw);
  
  // Direction: project tile position onto wave axis
  float dir = floor(u_waveDir + 0.5);
  float axisLen = aspect.x;
  float tilePos = tileCenter.x;
  if (dir == 1.0) { tilePos = aspect.x - tileCenter.x; }
  else if (dir == 2.0) { tilePos = 1.0 - tileCenter.y; axisLen = 1.0; }
  else if (dir == 3.0) { tilePos = tileCenter.y; axisLen = 1.0; }
  
  float waveX = sweep * (axisLen + 0.6) - 0.3;
  
  // Per-tile stagger
  float tileRand = hash(tileCenter * 31.7 + vec2(17.3, 59.1));
  float stagger = tileRand * 0.06;
  float dist = tilePos - waveX + stagger;
  
  // Wide wave front
  float flipProgress = smoothstep(0.5, -0.3, dist);
  float flipAngle = (isOddWave + flipProgress) * PI;
  
  // Transition intensity
  float inTransition = smoothstep(0.6, 0.0, abs(dist + 0.1));
  return vec2(flipAngle, inTransition);
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  vec2 aspect = vec2(u_res.x / u_res.y, 1.0);
  vec2 p = uv * aspect;
  float t = u_time * u_lightSpeed;

  // ── Tile grid ──
  float scale = 18.0 * u_tileScale;
  vec4 tile = tileGrid(p, scale);
  vec2 f = tile.xy;
  vec2 id = tile.zw;

  // ── Grout ──
  float groutW = 0.06;
  float tMask = groutMask(f, groutW);

  // ── Per-tile properties ──
  float tileHash = hash(id);
  float tileHash2 = hash(id + 200.0);
  float tileHash3 = hash(id + 400.0);
  vec3 N = tileNormal(id);

  // Add micro-surface variation within tile
  float roughness = tileRoughness(f, id);
  N = normalize(N + vec3(
    (roughness - 0.5) * 0.12,
    (noise(f * 12.0 + id * 5.3) - 0.5) * 0.12,
    0.0
  ));

  // ── Wave flip animation with 3D perspective ──
  vec2 tileCenter = (id + 0.5) / scale;
  vec2 flipData = waveFlip(tileCenter, u_time, aspect);
  float flipAngle = flipData.x * u_animMode;
  float inTransition = flipData.y * u_animMode;

  // Click-triggered radial flip wave (use raw pixel position for distance)
  if (u_clickTime > 0.0) {
    vec2 clickP = u_click / u_res * aspect;
    vec2 pixelP = gl_FragCoord.xy / u_res * aspect;
    float clickAge = u_time - u_clickTime;
    float radDist = length(pixelP - clickP);
    float waveFront = clickAge * 1.2;
    float inWave = smoothstep(waveFront + 0.15, waveFront - 0.1, radDist);
    inWave *= smoothstep(0.0, 0.1, clickAge) * smoothstep(3.0, 1.5, clickAge);
    float clickFlip = inWave * PI;
    flipAngle += clickFlip;
    inTransition = max(inTransition, inWave);
  }

  float cosFlip = cos(flipAngle);
  float abscos = abs(cosFlip);
  float dir = floor(u_waveDir + 0.5);
  bool flipVertical = (dir == 2.0 || dir == 3.0);

  // 3D perspective: compress tile along flip axis
  if (flipVertical) {
    f.y = (f.y - 0.5) / max(abscos, 0.04) + 0.5;
  } else {
    f.x = (f.x - 0.5) / max(abscos, 0.04) + 0.5;
  }
  float inBounds = step(0.0, f.x) * step(f.x, 1.0) * step(0.0, f.y) * step(f.y, 1.0);
  tMask *= inBounds;

  // Back side: cosFlip < 0
  float isBack = step(cosFlip, 0.0);

  // Rotate normal around flip axis (Y for horizontal, X for vertical)
  float sinFlip = sin(flipAngle);
  vec3 flippedN;
  if (flipVertical) {
    flippedN = vec3(N.x, N.y * cosFlip + N.z * sinFlip, -N.y * sinFlip + N.z * cosFlip);
  } else {
    flippedN = vec3(N.x * cosFlip + N.z * sinFlip, N.y, -N.x * sinFlip + N.z * cosFlip);
  }
  N = normalize(mix(N, flippedN, u_animMode));

  // Back side: generate fresh normal facing camera with different variation
  if (isBack > 0.5) {
    vec3 backN = tileNormal(id + 500.0);
    float backRough = tileRoughness(f, id + 500.0);
    backN = normalize(backN + vec3(
      (backRough - 0.5) * 0.15,
      (noise(f * 14.0 + id * 3.7) - 0.5) * 0.15,
      0.0
    ));
    N = backN;
    roughness = backRough;
  }

  // ── Moving light sources ──
  // Light 1: main overhead sweep (slow figure-eight)
  vec3 light1Pos = vec3(
    aspect.x * 0.5 + sin(t * 0.7) * aspect.x * 0.4,
    0.5 + cos(t * 0.53) * 0.4,
    0.8 + sin(t * 0.31) * 0.15
  );

  // Light 2: secondary, slower, offset orbit
  vec3 light2Pos = vec3(
    aspect.x * 0.5 + cos(t * 0.43 + 2.0) * aspect.x * 0.35,
    0.5 + sin(t * 0.37 + 1.5) * 0.35,
    0.7 + cos(t * 0.29) * 0.1
  );

  // Light 3: gentle background fill, very slow
  vec3 light3Pos = vec3(
    aspect.x * 0.5 + sin(t * 0.19 + 4.0) * aspect.x * 0.25,
    0.5 + cos(t * 0.23 + 3.0) * 0.25,
    1.2
  );

  // ── Per-tile specular calculation ──
  vec3 tileWorldPos = vec3(p, 0.0);
  vec3 viewDir = normalize(vec3(aspect.x * 0.5, 0.5, 1.5) - tileWorldPos);

  // Light 1 specular
  vec3 L1 = normalize(light1Pos - tileWorldPos);
  vec3 H1 = normalize(L1 + viewDir);
  float NdotH1 = max(dot(N, H1), 0.0);
  float spec1 = pow(NdotH1, 80.0 + tileHash * 60.0);
  float diff1 = max(dot(N, L1), 0.0);

  // Light 2 specular
  vec3 L2 = normalize(light2Pos - tileWorldPos);
  vec3 H2 = normalize(L2 + viewDir);
  float NdotH2 = max(dot(N, H2), 0.0);
  float spec2 = pow(NdotH2, 60.0 + tileHash2 * 80.0);
  float diff2 = max(dot(N, L2), 0.0);

  // Light 3 specular (broader, softer)
  vec3 L3 = normalize(light3Pos - tileWorldPos);
  vec3 H3 = normalize(L3 + viewDir);
  float NdotH3 = max(dot(N, H3), 0.0);
  float spec3 = pow(NdotH3, 30.0 + tileHash3 * 20.0);
  float diff3 = max(dot(N, L3), 0.0);

  // Combined specular
  float specTotal = spec1 * 1.2 + spec2 * 0.9 + spec3 * 0.4;
  float diffTotal = diff1 * 0.5 + diff2 * 0.35 + diff3 * 0.25;

  // ── Slow breathing / pulsing ──
  float breathe = 1.0 + sin(t * 0.6) * 0.08 + sin(t * 0.37 + 1.0) * 0.05;
  specTotal *= breathe;
  diffTotal *= breathe;

  // ── Wave flip: 3D shading + golden flash on back side ──
  float flipFlash = isBack * smoothstep(0.3, 0.7, inTransition);
  float flipGlow = inTransition * inTransition * 0.3;

  // ── Per-tile shimmer (individual tiles catch light at random moments) ──
  float shimmerPhase = tileHash * TAU + t * (0.8 + tileHash2 * 1.5);
  float shimmer = pow(max(sin(shimmerPhase), 0.0), 16.0);
  // Second shimmer layer for more organic feel
  float shimmer2Phase = tileHash3 * TAU + t * (0.5 + tileHash * 0.7) + 2.0;
  float shimmer2 = pow(max(sin(shimmer2Phase), 0.0), 24.0);
  // Blend shimmer: reduce original shimmer when in wave flip mode
  float shimmerBlend = 1.0 - u_animMode;
  float shimmerTotal = (shimmer * 0.6 + shimmer2 * 0.4) * shimmerBlend;

  // ── Gold color palette ──
  vec3 groutColor = vec3(0.03, 0.02, 0.01);
  vec3 darkGold   = vec3(0.12, 0.09, 0.05);
  vec3 medGold    = vec3(0.45, 0.32, 0.14);
  vec3 brightGold = vec3(0.78, 0.58, 0.24);
  vec3 flashGold  = vec3(1.0, 0.85, 0.55);
  vec3 hotGold    = vec3(1.0, 0.95, 0.80);

  // ── Per-tile base color variation ──
  // Each tile has a slightly different base tone
  float baseVar = tileHash;
  vec3 tileBase = mix(darkGold, medGold, smoothstep(0.0, 0.5, baseVar));
  tileBase = mix(tileBase, brightGold, smoothstep(0.5, 0.85, baseVar));

  // Subtle warm/cool variation per tile
  tileBase *= 0.9 + tileHash2 * 0.2;

  // ── Build tile color with lighting ──
  vec3 tileColor = tileBase;

  // Diffuse lighting adds warmth
  tileColor += tileBase * diffTotal * 0.6;

  // Specular highlights: gold to white-hot
  vec3 specColor = mix(brightGold, flashGold, smoothstep(0.0, 0.5, specTotal));
  specColor = mix(specColor, hotGold, smoothstep(0.5, 1.0, specTotal));
  tileColor += specColor * specTotal * 1.4;

  // Shimmer flashes (brief bright catches)
  vec3 shimmerColor = mix(flashGold, hotGold, shimmerTotal);
  tileColor += shimmerColor * shimmerTotal * 0.7;

  // ── Wave flip: 3D depth shading ──
  float flipShade = mix(1.0, abscos * 0.7 + 0.3, inTransition);
  tileColor *= flipShade;
  // Back side: warmer golden tint to differentiate front/back
  tileColor = mix(tileColor, tileColor * vec3(1.2, 1.05, 0.85), isBack * 0.6);
  // Edge-on glow (thin bright line at the moment of flip)
  float edgeOnGlow = pow(1.0 - abscos, 4.0) * inTransition;
  tileColor += medGold * edgeOnGlow * 0.25 * u_animMode;

  // ── Micro-facet sparkle within tiles ──
  // Small bright point when roughness noise aligns with light
  float microSpec = pow(roughness, 4.0) * specTotal * 3.0;
  tileColor += flashGold * microSpec * 0.3;

  // ── Edge highlighting: tiles catch more light at beveled edges ──
  float edgeDist = min(min(f.x, 1.0 - f.x), min(f.y, 1.0 - f.y));
  float edgeHighlight = smoothstep(0.15, 0.05, edgeDist);
  tileColor += brightGold * edgeHighlight * (diffTotal + specTotal * 0.5) * 0.15;

  // ── Composite: tile or grout ──
  vec3 col = mix(groutColor, tileColor, tMask);

  // ── Subtle grout depth: darker where grout is deeper ──
  float groutDepth = 1.0 - tMask;
  col -= vec3(0.01, 0.008, 0.005) * groutDepth * (1.0 - smoothstep(0.0, 0.03, edgeDist));

  // ── Global warm glow: light pools that move across the wall ──
  float glow1 = smoothstep(0.7, 0.0, length(p - light1Pos.xy));
  float glow2 = smoothstep(0.6, 0.0, length(p - light2Pos.xy));
  col += medGold * glow1 * 0.06;
  col += medGold * glow2 * 0.04;

  // ── Vignette for depth and focus ──
  vec2 vigUv = uv * 2.0 - 1.0;
  float vig = 1.0 - dot(vigUv, vigUv) * 0.35;
  vig = max(vig, 0.0);
  vig = smoothstep(0.0, 1.0, vig);
  col *= 0.5 + vig * 0.5;

  // ── Tone mapping (ACES-like for rich highlights) ──
  col = col * (2.51 * col + 0.03) / (col * (2.43 * col + 0.59) + 0.14);

  // ── Slight warmth push ──
  col = pow(col, vec3(0.95, 1.0, 1.1));

  gl_FragColor = vec4(col, 1.0);
}`;function u(e,t){var n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),s.getShaderParameter(n,s.COMPILE_STATUS)||console.error(`Shader compile error:`,s.getShaderInfoLog(n)),n}var d=s.createProgram();s.attachShader(d,u(s.VERTEX_SHADER,c)),s.attachShader(d,u(s.FRAGMENT_SHADER,l)),s.linkProgram(d),s.getProgramParameter(d,s.LINK_STATUS)||console.error(`Program link error:`,s.getProgramInfoLog(d)),s.useProgram(d);var f=s.createBuffer();s.bindBuffer(s.ARRAY_BUFFER,f),s.bufferData(s.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),s.STATIC_DRAW);var p=s.getAttribLocation(d,`a_pos`);s.enableVertexAttribArray(p),s.vertexAttribPointer(p,2,s.FLOAT,!1,0,0);var m=s.getUniformLocation(d,`u_time`),h=s.getUniformLocation(d,`u_res`),g=s.getUniformLocation(d,`u_lightSpeed`),_=s.getUniformLocation(d,`u_tileScale`),v=s.getUniformLocation(d,`u_animMode`),y=s.getUniformLocation(d,`u_waveSpeed`),b=s.getUniformLocation(d,`u_waveDelay`),x=s.getUniformLocation(d,`u_waveDir`),S=s.getUniformLocation(d,`u_mouse`),C=s.getUniformLocation(d,`u_click`),w=s.getUniformLocation(d,`u_clickTime`),T=-1,E=-1,D=0,O=0,k=-10,A=.4,j=1,M=1,N=4,P=1.5,F=0,I=Math.min(t.devicePixelRatio||1,2)*o,L=!0;function R(){L=!1;var t=Math.round(e.clientWidth*I),n=Math.round(e.clientHeight*I);(e.width!==t||e.height!==n)&&(e.width=t,e.height=n,s.viewport(0,0,t,n),s.uniform2f(h,e.width,e.height))}function z(e){L&&R(),s.uniform1f(m,i?0:e*.001),s.uniform1f(g,A),s.uniform1f(_,j),s.uniform1f(v,M),s.uniform1f(y,N),s.uniform1f(b,P),s.uniform1f(x,F),s.uniform2f(S,T,E),s.uniform2f(C,D,O),s.uniform1f(w,k),s.drawArrays(s.TRIANGLES,0,3),r(z)}t.addEventListener(`resize`,function(){L=!0}),R(),r(z),e.addEventListener(`click`,function(t){D=t.clientX*I,O=(e.clientHeight-t.clientY)*I,k=performance.now()*.001}),e.addEventListener(`mousemove`,function(t){T=t.clientX*I,E=(e.clientHeight-t.clientY)*I}),e.addEventListener(`mouseleave`,function(){T=-1,E=-1}),e.addEventListener(`touchstart`,function(t){t.preventDefault();var n=t.touches[0];T=n.clientX*I,E=(e.clientHeight-n.clientY)*I},{passive:!1}),e.addEventListener(`touchmove`,function(t){t.preventDefault();var n=t.touches[0];T=n.clientX*I,E=(e.clientHeight-n.clientY)*I},{passive:!1}),e.addEventListener(`touchend`,function(){T=-1,E=-1}),n.addEventListener(`visibilitychange`,function(){n.hidden||r(z)}),t.addEventListener(`message`,function(e){if(e.data&&e.data.type===`param`)switch(e.data.name){case`LIGHT_SPEED`:A=e.data.value;break;case`TILE_SCALE`:j=e.data.value;break;case`ANIM_MODE`:M=e.data.value;break;case`WAVE_SPEED`:N=e.data.value;break;case`WAVE_DELAY`:P=e.data.value;break;case`WAVE_DIR`:F=e.data.value}})})()}var l=e();function u({className:e,children:t}){let n=(0,i.useRef)(null),a=(0,i.useRef)(null),[o,u]=(0,i.useState)(!1);return(0,i.useEffect)(()=>{let e=n.current;if(!e)return;if(typeof IntersectionObserver>`u`)return u(!0);let t=new IntersectionObserver(([e])=>u(e.isIntersecting));return t.observe(e),()=>t.disconnect()},[]),(0,i.useEffect)(()=>{if(o&&a.current&&n.current)return s(c,a.current,n.current)},[o]),(0,l.jsxs)(`div`,{ref:n,className:r(`relative overflow-hidden`,e),style:{background:`#0a0a0a`},children:[o?(0,l.jsx)(`canvas`,{ref:a,className:`absolute inset-0 block h-full w-full`}):null,t?(0,l.jsx)(`div`,{className:`relative h-full`,children:t}):null]})}function d(){return(0,l.jsx)(u,{className:`h-[200px] w-[360px] rounded-xl`})}export{d as default};