import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";var i=t(n(),1),a=/^(mouse|pointer|touch|click|dblclick|wheel|contextmenu)/;function o(e,t){let n=t.getBoundingClientRect(),r=e=>({identifier:e.identifier,force:e.force,clientX:e.clientX-n.left,clientY:e.clientY-n.top,pageX:e.clientX-n.left,pageY:e.clientY-n.top,screenX:e.clientX-n.left,screenY:e.clientY-n.top}),i=e=>e?Array.from(e).map(r):[];return new Proxy(e,{get(e,t){let r=e;switch(t){case`clientX`:case`pageX`:case`x`:case`screenX`:case`offsetX`:return r.clientX-n.left;case`clientY`:case`pageY`:case`y`:case`screenY`:case`offsetY`:return r.clientY-n.top;case`touches`:return i(r.touches);case`changedTouches`:return i(r.changedTouches);case`targetTouches`:return i(r.targetTouches)}let a=Reflect.get(e,t,e);return typeof a==`function`?a.bind(e):a}})}function s(e,t,n){let r=!1,i=[],s=new Set,c=new Set,l=new Set,u=[],d=[],f=t.addEventListener.bind(t),p=(e,n,r,s)=>{if(n===`message`)return;if(e===window&&n===`resize`){u.push(r);return}let c=a.test(n)?e=>r(o(e,t)):e=>r(e);e===t?f(n,c,s):e.addEventListener(n,c,s),i.push({target:e,type:n,fn:c,opts:s})};t.addEventListener=((e,n,r)=>{if(typeof n!=`function`)return f(e,n,r);p(t,e,n,r)});let m=t.getContext.bind(t);t.getContext=((e,t)=>{let n=m(e,t);return n&&(e===`webgl`||e===`webgl2`||e===`experimental-webgl`)&&d.push(n),n});let h={window:{get innerWidth(){return n.clientWidth},get innerHeight(){return n.clientHeight},get devicePixelRatio(){return Math.min(window.devicePixelRatio||1,2)},matchMedia:e=>window.matchMedia(e),location:{search:``,hash:``,href:``},performance:window.performance,addEventListener:(e,t,n)=>p(window,e,t,n),removeEventListener:()=>{},getComputedStyle:e=>window.getComputedStyle(e)},document:{getElementById:e=>e===`canvas`?t:n.querySelector(`#${e}`),querySelector:e=>/canvas/.test(e)?t:n.querySelector(e),createElement:e=>document.createElement(e),get hidden(){return document.hidden},get body(){return n},get documentElement(){return n},addEventListener:(e,t,n)=>p(document,e,t,n),removeEventListener:()=>{}},requestAnimationFrame:e=>{if(r)return 0;let t=window.requestAnimationFrame(n=>{s.delete(t),r||e(n)});return s.add(t),t},cancelAnimationFrame:e=>{s.delete(e),window.cancelAnimationFrame(e)},setTimeout:(e,t)=>{if(r)return 0;let n=window.setTimeout(()=>{c.delete(n),r||e()},t);return c.add(n),n},clearTimeout:e=>{e!==void 0&&(c.delete(e),window.clearTimeout(e))},setInterval:(e,t)=>{if(r)return 0;let n=window.setInterval(()=>!r&&e(),t);return l.add(n),n},clearInterval:e=>{e!==void 0&&(l.delete(e),window.clearInterval(e))}},g=new ResizeObserver(()=>{let e=new Event(`resize`);u.forEach(t=>t(e))});g.observe(n);try{e(h)}catch(e){console.error(`Radiant shader failed to start`,e)}return()=>{r=!0,g.disconnect(),s.forEach(e=>window.cancelAnimationFrame(e)),c.forEach(e=>window.clearTimeout(e)),l.forEach(e=>window.clearInterval(e)),i.forEach(({target:e,type:t,fn:n,opts:r})=>e.removeEventListener(t,n,r)),d.forEach(e=>e.getExtension(`WEBGL_lose_context`)?.loseContext())}}function c(e){let{window:t,document:n,requestAnimationFrame:r,cancelAnimationFrame:i,setTimeout:a,clearTimeout:o,setInterval:s,clearInterval:c}=e;(function(){var e=n.getElementById(`canvas`),i=t.matchMedia(`(prefers-reduced-motion: reduce)`).matches,a=new URLSearchParams(t.location.search),o=parseFloat(a.get(`p`))||1,s=e.getContext(`webgl`,{alpha:!1,antialias:!1,preserveDrawingBuffer:!1});if(!s)return;var c=`attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }`,l=`precision highp float;
uniform float u_time;
uniform vec2 u_res;
uniform float u_strikeInterval;
uniform float u_flashIntensity;
uniform vec2 u_mouse;

#define PI 3.14159265359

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
float fbm(vec2 p, int octaves) {
  float val = 0.0;
  float amp = 0.5;
  float freq = 1.0;
  for (int i = 0; i < 7; i++) {
    if (i >= octaves) break;
    val += amp * noise(p * freq);
    freq *= 2.03;
    amp *= 0.5;
    p += vec2(1.7, 9.2);
  }
  return val;
}

// ── Domain-warped storm clouds ──
float stormClouds(vec2 p, float t) {
  vec2 drift = vec2(t * 0.03, t * 0.015);
  vec2 pp = p + drift;
  vec2 q = vec2(
    fbm(pp, 5),
    fbm(pp + vec2(5.2, 1.3), 5)
  );
  vec2 r = vec2(
    fbm(pp + 3.0 * q + vec2(1.7, 9.2) + t * 0.05, 6),
    fbm(pp + 3.0 * q + vec2(8.3, 2.8) + t * 0.03, 6)
  );
  float f = fbm(pp + 2.5 * r, 7);
  return f * 0.5 + length(q) * 0.3 + length(r) * 0.2;
}

// ── Point-to-segment distance ──
float segDist(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h);
}

// ── Lightning bolt: fractal jagged path with branches ──
float lightningBolt(vec2 uv, float seed, float startX, float endX) {
  float minD = 100.0;

  // Main bolt from top to bottom of screen
  float prevX = startX;
  float prevY = -0.6;

  for (int i = 1; i <= 14; i++) {
    float fi = float(i);
    float frac = fi / 14.0;

    // Jagged lateral displacement
    float jit = hash1(seed * 13.37 + fi * 7.91) * 2.0 - 1.0;
    float jit2 = hash1(seed * 29.13 + fi * 3.17) * 2.0 - 1.0;
    float disp = jit * 0.15 * (1.0 - frac * 0.4) + jit2 * 0.05;

    float targetX = mix(startX, endX, frac);
    float curX = targetX + disp;
    float curY = mix(-0.6, 0.55, frac);

    float d = segDist(uv, vec2(prevX, prevY), vec2(curX, curY));
    minD = min(minD, d);

    // Branches
    float roll = hash1(seed * 5.71 + fi * 11.3);
    if (roll > 0.45 && i > 1 && i < 13) {
      float side = (hash1(seed * 3.3 + fi * 9.1) > 0.5) ? 1.0 : -1.0;
      float bLen = 0.08 + hash1(seed * 7.7 + fi * 2.3) * 0.12;
      float bAng = 0.5 + hash1(seed * 2.2 + fi * 5.5) * 0.6;

      float bpx = curX;
      float bpy = curY;
      for (int j = 1; j <= 5; j++) {
        float fj = float(j);
        float bj = hash1(seed * 17.1 + fi * 3.7 + fj * 11.9) * 2.0 - 1.0;
        float bnx = bpx + side * bLen * 0.2 + bj * 0.025;
        float bny = bpy + bLen * 0.2 * bAng;
        float bd = segDist(uv, vec2(bpx, bpy), vec2(bnx, bny));
        minD = min(minD, bd * 1.5);
        bpx = bnx;
        bpy = bny;
      }

      // Sub-branch fork
      if (hash1(seed * 9.9 + fi * 4.1) > 0.55) {
        float sbx = curX + side * bLen * 0.12;
        float sby = curY + bLen * 0.12 * bAng;
        for (int k = 1; k <= 3; k++) {
          float fk = float(k);
          float sbj = hash1(seed * 23.7 + fi * 7.3 + fk * 5.1) * 2.0 - 1.0;
          float sbnx = sbx - side * 0.025 + sbj * 0.015;
          float sbny = sby + 0.035;
          float sbd = segDist(uv, vec2(sbx, sby), vec2(sbnx, sbny));
          minD = min(minD, sbd * 2.2);
          sbx = sbnx;
          sby = sbny;
        }
      }
    }

    prevX = curX;
    prevY = curY;
  }

  return minD;
}

// ── Get bolt parameters for a given index ──
void boltParams(int idx, float interval, out float birth, out float seed, out float sx, out float ex) {
  float fi = float(idx);
  birth = fi * interval + hash1(fi * 17.31 + 42.0) * interval * 0.5;
  seed = fi * 7.13 + 1.0;
  sx = (hash1(fi * 13.37 + 100.0) - 0.5) * 0.8;
  ex = sx + (hash1(fi * 9.91 + 200.0) - 0.5) * 0.35;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - u_res * 0.5) / min(u_res.x, u_res.y);
  vec2 screenUV = gl_FragCoord.xy / u_res;
  float t = u_time;

  // Mouse as lightning strike target
  vec2 mouseTarget = vec2(0.0);
  float mouseActive = 0.0;
  if (u_mouse.x > 0.0) {
    vec2 mUV = u_mouse / u_res;
    mouseTarget = (mUV - 0.5) * vec2(u_res.x / u_res.y, 1.0);
    mouseActive = 1.0;
  }

  // ── Storm sky ──
  vec3 skyTop = vec3(0.015, 0.008, 0.05);
  vec3 skyMid = vec3(0.025, 0.018, 0.07);
  vec3 skyBot = vec3(0.01, 0.012, 0.035);
  vec3 sky = mix(skyTop, skyMid, smoothstep(0.0, 0.5, screenUV.y));
  sky = mix(sky, skyBot, smoothstep(0.5, 1.0, screenUV.y));

  // ── Storm clouds ──
  float cloud1 = stormClouds(uv * 1.8, t);
  float cloud2 = stormClouds(uv * 2.4 + vec2(3.7, 1.2), t * 1.1);
  float cloudDensity = smoothstep(0.3, 0.75, cloud1) * 0.6 + smoothstep(0.35, 0.8, cloud2) * 0.4;

  // Denser clouds in upper portion
  float heightBias = smoothstep(0.85, 0.0, screenUV.y);
  cloudDensity *= 0.4 + heightBias * 0.6;

  vec3 cloudDark = vec3(0.025, 0.02, 0.055);
  vec3 cloudMid = vec3(0.055, 0.045, 0.09);
  vec3 cloudLight = vec3(0.09, 0.07, 0.13);
  vec3 cloudColor = mix(cloudDark, cloudMid, smoothstep(0.1, 0.4, cloudDensity));
  cloudColor = mix(cloudColor, cloudLight, smoothstep(0.4, 0.8, cloudDensity));

  vec3 col = mix(sky, cloudColor, cloudDensity * 0.85);

  // ── Lightning system ──
  float interval = u_strikeInterval;
  float totalFlash = 0.0;
  vec3 boltLight = vec3(0.0);

  // Cycle through bolt slots
  float period = interval * 60.0;
  float ct = mod(t, period);
  int cycle = int(floor(ct / interval));

  for (int i = -2; i <= 5; i++) {
    int bi = cycle + i;
    if (bi < 0) continue;

    float birth, seed, sx, ex;
    boltParams(bi, interval, birth, seed, sx, ex);

    if (mouseActive > 0.5) {
      ex = mix(ex, mouseTarget.x, 0.6);
      sx = mix(sx, mouseTarget.x, 0.3);
    }
    float age = ct - birth;
    if (age < -0.01 || age > 1.5) continue;
    if (age < 0.0) age = 0.0;

    // Flash lifecycle
    float flash = 0.0;
    if (age < 0.06) {
      flash = 1.0;
    } else if (age < 0.12) {
      flash = 0.4 + 0.6 * smoothstep(0.12, 0.06, age);
    } else if (age < 0.22) {
      // Restrike
      float rs = smoothstep(0.12, 0.16, age) * smoothstep(0.22, 0.16, age);
      flash = 0.15 + rs * 0.7;
    } else if (age < 0.7) {
      flash = 0.15 * smoothstep(0.7, 0.22, age);
    }

    float boltVis = smoothstep(0.45, 0.0, age);

    if (boltVis > 0.001) {
      float d = lightningBolt(uv, seed, sx, ex);

      // Outer atmospheric bloom
      float outer = exp(-d * d / 0.012) * boltVis * flash;
      boltLight += vec3(0.25, 0.25, 0.7) * outer * 0.6;

      // Mid glow
      float mid = exp(-d * d / 0.003) * boltVis * flash;
      boltLight += vec3(0.5, 0.6, 1.0) * mid;

      // Hot white core
      float core = exp(-d * d / 0.0004) * boltVis;
      float coreI = flash;
      if (age > 0.06 && age < 0.4) {
        float flk = 0.5 + 0.5 * sin(age * 130.0 + seed * 10.0);
        flk *= 0.5 + 0.5 * sin(age * 73.0 + seed * 7.0);
        coreI *= 0.4 + flk * 0.6;
      }
      boltLight += vec3(1.0, 0.97, 0.92) * core * coreI * 3.0;

      // Super bright center
      float inner = exp(-d * d / 0.00006) * boltVis * flash;
      boltLight += vec3(1.0) * inner * 4.0;
    }

    // Cloud illumination
    if (flash > 0.01) {
      vec2 bc = vec2(sx, -0.1);
      float dc = length(uv - bc);

      // Wide area illumination
      float illum = exp(-dc * dc / 0.45) * flash;
      illum *= 0.25 + cloudDensity * 0.75;
      vec3 illumCol = mix(vec3(0.12, 0.1, 0.22), vec3(0.35, 0.3, 0.55), cloudDensity);
      col += illumCol * illum * 2.2;

      // Close white illumination
      float close = exp(-dc * dc / 0.08) * flash;
      col += vec3(0.25, 0.22, 0.32) * close * cloudDensity * 1.5;

      // Ground illumination (bottom of screen)
      float groundDist = length(uv - vec2(ex, 0.55));
      float groundGlow = exp(-groundDist * groundDist / 0.1) * flash;
      col += vec3(0.15, 0.13, 0.22) * groundGlow * 0.8;

      totalFlash += flash * 0.5;
    }

    // Chromatic aberration shake on fresh strikes
    if (age < 0.1) {
      float shake = smoothstep(0.1, 0.0, age) * 0.35;
      float sn = hash1(seed + floor(age * 60.0)) * 2.0 - 1.0;
      col.r += sn * shake * 0.06;
      col.b -= sn * shake * 0.04;
    }
  }

  col += boltLight;

  // Global screen flash
  totalFlash = min(totalFlash, 1.0);
  col += vec3(0.1, 0.08, 0.16) * totalFlash * u_flashIntensity;

  // ── Sheet lightning (distant cloud flashes) ──
  float st = t * 0.8;
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    float ss = fi * 31.7 + 100.0;
    float sc = hash1(ss + floor(st + fi * 0.37));
    float sa = fract(st + fi * 0.37);

    if (sc > 0.65) {
      float sf = smoothstep(0.04, 0.0, sa) + smoothstep(0.12, 0.04, sa) * 0.35;
      vec2 sp = vec2(
        (hash1(ss + 1.0) - 0.5) * 1.4,
        (hash1(ss + 2.0) - 0.5) * 0.5 - 0.15
      );
      float sd = length(uv - sp);
      float sg = exp(-sd * sd / 0.2) * sf;
      col += vec3(0.07, 0.05, 0.14) * sg * (0.5 + cloudDensity * 1.5);
    }
  }

  // ── Rain ──
  vec2 rainUV = gl_FragCoord.xy / min(u_res.x, u_res.y);
  vec2 rc = vec2(rainUV.x + rainUV.y * 0.12, rainUV.y);
  rc.y += t * 3.0;
  rc.x += t * 0.35;

  float rain = 0.0;
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    float scale = 35.0 + fi * 20.0;
    vec2 rv = rc * scale + vec2(fi * 7.3, fi * 11.1);
    float ry = fract(rv.y);
    float rx = floor(rv.x);
    float rs = hash1(rx * 13.7 + fi * 31.0);
    if (rs > 0.65) {
      float streak = smoothstep(0.0, 0.008, ry) * smoothstep(0.12 + rs * 0.08, 0.008, ry);
      rain += streak * (0.018 + fi * 0.006);
    }
  }
  col += vec3(0.35, 0.38, 0.5) * rain * (0.25 + totalFlash * 2.5);

  // ── Vignette ──
  float vd = length(uv);
  float vig = 1.0 - smoothstep(0.35, 1.3, vd);
  col *= 0.5 + vig * 0.5;

  // ── Tone mapping ──
  col = col / (1.0 + col);
  col.r = pow(col.r, 1.05);
  col.b = pow(col.b, 0.93);
  col = max(col, vec3(0.0));

  gl_FragColor = vec4(col, 1.0);
}`;function u(e,t){var n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),s.getShaderParameter(n,s.COMPILE_STATUS)||console.error(`Shader compile error:`,s.getShaderInfoLog(n)),n}var d=s.createProgram();s.attachShader(d,u(s.VERTEX_SHADER,c)),s.attachShader(d,u(s.FRAGMENT_SHADER,l)),s.linkProgram(d),s.getProgramParameter(d,s.LINK_STATUS)||console.error(`Program link error:`,s.getProgramInfoLog(d)),s.useProgram(d);var f=s.createBuffer();s.bindBuffer(s.ARRAY_BUFFER,f),s.bufferData(s.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),s.STATIC_DRAW);var p=s.getAttribLocation(d,`a_pos`);s.enableVertexAttribArray(p),s.vertexAttribPointer(p,2,s.FLOAT,!1,0,0);var m=s.getUniformLocation(d,`u_time`),h=s.getUniformLocation(d,`u_res`),g=s.getUniformLocation(d,`u_strikeInterval`),_=s.getUniformLocation(d,`u_flashIntensity`),v=s.getUniformLocation(d,`u_mouse`),y=1.5,b=1,x=-1,S=-1;e.addEventListener(`mousemove`,function(t){x=t.clientX*C,S=(e.clientHeight-t.clientY)*C}),e.addEventListener(`mouseleave`,function(){x=-1,S=-1}),e.addEventListener(`touchstart`,function(t){t.preventDefault();var n=t.touches[0];x=n.clientX*C,S=(e.clientHeight-n.clientY)*C},{passive:!1}),e.addEventListener(`touchmove`,function(t){t.preventDefault();var n=t.touches[0];x=n.clientX*C,S=(e.clientHeight-n.clientY)*C},{passive:!1}),e.addEventListener(`touchend`,function(){x=-1,S=-1});var C=Math.min(t.devicePixelRatio||1,2)*o,w=!0;function T(){w=!1;var t=Math.round(e.clientWidth*C),n=Math.round(e.clientHeight*C);(e.width!==t||e.height!==n)&&(e.width=t,e.height=n,s.viewport(0,0,t,n),s.uniform2f(h,e.width,e.height))}var E=performance.now()*.001;function D(e){w&&T();var t=e*.001-E;s.uniform1f(m,i?0:t),s.uniform1f(g,y),s.uniform1f(_,b),s.uniform2f(v,x,S),s.drawArrays(s.TRIANGLES,0,3),r(D)}t.addEventListener(`resize`,function(){w=!0}),T(),r(D),t.addEventListener(`message`,function(e){if(e.data&&e.data.type===`param`)switch(e.data.name){case`STRIKE_INTERVAL`:y=e.data.value;break;case`FLASH_INTENSITY`:b=e.data.value}})})()}var l=e();function u({className:e,children:t}){let n=(0,i.useRef)(null),a=(0,i.useRef)(null),[o,u]=(0,i.useState)(!1);return(0,i.useEffect)(()=>{let e=n.current;if(!e)return;if(typeof IntersectionObserver>`u`)return u(!0);let t=new IntersectionObserver(([e])=>u(e.isIntersecting));return t.observe(e),()=>t.disconnect()},[]),(0,i.useEffect)(()=>{if(o&&a.current&&n.current)return s(c,a.current,n.current)},[o]),(0,l.jsxs)(`div`,{ref:n,className:r(`relative overflow-hidden`,e),style:{background:`#0a0a0a`},children:[o?(0,l.jsx)(`canvas`,{ref:a,className:`absolute inset-0 block h-full w-full`}):null,t?(0,l.jsx)(`div`,{className:`relative h-full`,children:t}):null]})}function d(){return(0,l.jsx)(u,{className:`h-[200px] w-[360px] rounded-xl`})}export{d as default};