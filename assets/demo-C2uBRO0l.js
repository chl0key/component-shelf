import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";var i=t(n(),1),a=/^(mouse|pointer|touch|click|dblclick|wheel|contextmenu)/;function o(e,t){let n=t.getBoundingClientRect(),r=e=>({identifier:e.identifier,force:e.force,clientX:e.clientX-n.left,clientY:e.clientY-n.top,pageX:e.clientX-n.left,pageY:e.clientY-n.top,screenX:e.clientX-n.left,screenY:e.clientY-n.top}),i=e=>e?Array.from(e).map(r):[];return new Proxy(e,{get(e,t){let r=e;switch(t){case`clientX`:case`pageX`:case`x`:case`screenX`:case`offsetX`:return r.clientX-n.left;case`clientY`:case`pageY`:case`y`:case`screenY`:case`offsetY`:return r.clientY-n.top;case`touches`:return i(r.touches);case`changedTouches`:return i(r.changedTouches);case`targetTouches`:return i(r.targetTouches)}let a=Reflect.get(e,t,e);return typeof a==`function`?a.bind(e):a}})}function s(e,t,n){let r=!1,i=[],s=new Set,c=new Set,l=new Set,u=[],d=[],f=t.addEventListener.bind(t),p=(e,n,r,s)=>{if(n===`message`)return;if(e===window&&n===`resize`){u.push(r);return}let c=a.test(n)?e=>r(o(e,t)):e=>r(e);e===t?f(n,c,s):e.addEventListener(n,c,s),i.push({target:e,type:n,fn:c,opts:s})};t.addEventListener=((e,n,r)=>{if(typeof n!=`function`)return f(e,n,r);p(t,e,n,r)});let m=t.getContext.bind(t);t.getContext=((e,t)=>{let n=m(e,t);return n&&(e===`webgl`||e===`webgl2`||e===`experimental-webgl`)&&d.push(n),n});let h={window:{get innerWidth(){return n.clientWidth},get innerHeight(){return n.clientHeight},get devicePixelRatio(){return Math.min(window.devicePixelRatio||1,2)},matchMedia:e=>window.matchMedia(e),location:{search:``,hash:``,href:``},performance:window.performance,addEventListener:(e,t,n)=>p(window,e,t,n),removeEventListener:()=>{},getComputedStyle:e=>window.getComputedStyle(e)},document:{getElementById:e=>e===`canvas`?t:n.querySelector(`#${e}`),querySelector:e=>/canvas/.test(e)?t:n.querySelector(e),createElement:e=>document.createElement(e),get hidden(){return document.hidden},get body(){return n},get documentElement(){return n},addEventListener:(e,t,n)=>p(document,e,t,n),removeEventListener:()=>{}},requestAnimationFrame:e=>{if(r)return 0;let t=window.requestAnimationFrame(n=>{s.delete(t),r||e(n)});return s.add(t),t},cancelAnimationFrame:e=>{s.delete(e),window.cancelAnimationFrame(e)},setTimeout:(e,t)=>{if(r)return 0;let n=window.setTimeout(()=>{c.delete(n),r||e()},t);return c.add(n),n},clearTimeout:e=>{e!==void 0&&(c.delete(e),window.clearTimeout(e))},setInterval:(e,t)=>{if(r)return 0;let n=window.setInterval(()=>!r&&e(),t);return l.add(n),n},clearInterval:e=>{e!==void 0&&(l.delete(e),window.clearInterval(e))}},g=new ResizeObserver(()=>{let e=new Event(`resize`);u.forEach(t=>t(e))});g.observe(n);try{e(h)}catch(e){console.error(`Radiant shader failed to start`,e)}return()=>{r=!0,g.disconnect(),s.forEach(e=>window.cancelAnimationFrame(e)),c.forEach(e=>window.clearTimeout(e)),l.forEach(e=>window.clearInterval(e)),i.forEach(({target:e,type:t,fn:n,opts:r})=>e.removeEventListener(t,n,r)),d.forEach(e=>e.getExtension(`WEBGL_lose_context`)?.loseContext())}}function c(e){let{window:t,document:n,requestAnimationFrame:r,cancelAnimationFrame:i,setTimeout:a,clearTimeout:o,setInterval:s,clearInterval:c}=e;(function(){var e=n.getElementById(`canvas`),i=t.matchMedia(`(prefers-reduced-motion: reduce)`).matches,a=new URLSearchParams(t.location.search),o=parseFloat(a.get(`p`))||1,s=1,c=1,l=0,u=1,d=e.getContext(`webgl`,{alpha:!1,antialias:!1,preserveDrawingBuffer:!1});if(!d)return;var f=d.getExtension(`OES_texture_float`),p=d.getExtension(`OES_texture_float_linear`),m=null,h=null,g=d.UNSIGNED_BYTE,_=!1;f?(g=d.FLOAT,_=!0):(m=d.getExtension(`OES_texture_half_float`),h=d.getExtension(`OES_texture_half_float_linear`),m&&(g=m.HALF_FLOAT_OES,_=!0));var v=e.clientWidth||512,y=e.clientHeight||512,b=Math.min(1,512/Math.max(v,y)),x=Math.max(128,Math.min(768,Math.round(v*b))),S=Math.max(128,Math.min(768,Math.round(y*b))),C=Math.min(t.devicePixelRatio||1,2)*o,w,T,E=`attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}`,ee=_?`precision highp float;
varying vec2 v_uv;
uniform sampler2D u_state;
uniform vec2 u_texelSize;
uniform float u_feed;
uniform float u_kill;
uniform float u_dt;

void main() {
  vec4 state = texture2D(u_state, v_uv);
  float u = state.r;
  float v = state.g;

  vec2 dx = vec2(u_texelSize.x, 0.0);
  vec2 dy = vec2(0.0, u_texelSize.y);

  // 9-point Laplacian
  float uL = texture2D(u_state, v_uv - dx).r;
  float uR = texture2D(u_state, v_uv + dx).r;
  float uU = texture2D(u_state, v_uv + dy).r;
  float uD = texture2D(u_state, v_uv - dy).r;
  float uTL = texture2D(u_state, v_uv - dx + dy).r;
  float uTR = texture2D(u_state, v_uv + dx + dy).r;
  float uBL = texture2D(u_state, v_uv - dx - dy).r;
  float uBR = texture2D(u_state, v_uv + dx - dy).r;

  float vL = texture2D(u_state, v_uv - dx).g;
  float vR = texture2D(u_state, v_uv + dx).g;
  float vU = texture2D(u_state, v_uv + dy).g;
  float vD = texture2D(u_state, v_uv - dy).g;
  float vTL = texture2D(u_state, v_uv - dx + dy).g;
  float vTR = texture2D(u_state, v_uv + dx + dy).g;
  float vBL = texture2D(u_state, v_uv - dx - dy).g;
  float vBR = texture2D(u_state, v_uv + dx - dy).g;

  float lapU = (uL + uR + uU + uD) * 0.2 + (uTL + uTR + uBL + uBR) * 0.05 - u;
  float lapV = (vL + vR + vU + vD) * 0.2 + (vTL + vTR + vBL + vBR) * 0.05 - v;

  float Du = 0.2097;
  float Dv = 0.105;
  float uvv = u * v * v;

  float newU = u + (Du * lapU - uvv + u_feed * (1.0 - u)) * u_dt;
  float newV = v + (Dv * lapV + uvv - (u_feed + u_kill) * v) * u_dt;

  newU = clamp(newU, 0.0, 1.0);
  newV = clamp(newV, 0.0, 1.0);

  gl_FragColor = vec4(newU, newV, 0.0, 1.0);
}`:`precision highp float;
varying vec2 v_uv;
uniform sampler2D u_state;
uniform vec2 u_texelSize;
uniform float u_feed;
uniform float u_kill;
uniform float u_dt;

// Decode 16-bit value from two 8-bit channels
float decode(float hi, float lo) {
  return hi + lo / 255.0;
}

// Encode float into two 8-bit channels
vec2 encode(float val) {
  float hi = floor(val * 255.0) / 255.0;
  float lo = (val - hi) * 255.0;
  return vec2(hi, lo);
}

float sampleU(vec2 coord) {
  vec4 s = texture2D(u_state, coord);
  return decode(s.r, s.b);
}

float sampleV(vec2 coord) {
  vec4 s = texture2D(u_state, coord);
  return decode(s.g, s.a);
}

void main() {
  float u = sampleU(v_uv);
  float v = sampleV(v_uv);

  vec2 dx = vec2(u_texelSize.x, 0.0);
  vec2 dy = vec2(0.0, u_texelSize.y);

  float uL = sampleU(v_uv - dx);
  float uR = sampleU(v_uv + dx);
  float uU = sampleU(v_uv + dy);
  float uD = sampleU(v_uv - dy);
  float uTL = sampleU(v_uv - dx + dy);
  float uTR = sampleU(v_uv + dx + dy);
  float uBL = sampleU(v_uv - dx - dy);
  float uBR = sampleU(v_uv + dx - dy);

  float vL = sampleV(v_uv - dx);
  float vR = sampleV(v_uv + dx);
  float vU = sampleV(v_uv + dy);
  float vD = sampleV(v_uv - dy);
  float vTL = sampleV(v_uv - dx + dy);
  float vTR = sampleV(v_uv + dx + dy);
  float vBL = sampleV(v_uv - dx - dy);
  float vBR = sampleV(v_uv + dx - dy);

  float lapU = (uL + uR + uU + uD) * 0.2 + (uTL + uTR + uBL + uBR) * 0.05 - u;
  float lapV = (vL + vR + vU + vD) * 0.2 + (vTL + vTR + vBL + vBR) * 0.05 - v;

  float Du = 0.2097;
  float Dv = 0.105;
  float uvv = u * v * v;

  float newU = u + (Du * lapU - uvv + u_feed * (1.0 - u)) * u_dt;
  float newV = v + (Dv * lapV + uvv - (u_feed + u_kill) * v) * u_dt;

  newU = clamp(newU, 0.0, 1.0);
  newV = clamp(newV, 0.0, 1.0);

  vec2 encU = encode(newU);
  vec2 encV = encode(newV);
  gl_FragColor = vec4(encU.x, encV.x, encU.y, encV.y);
}`,te=_?`precision highp float;
varying vec2 v_uv;
uniform sampler2D u_state;
uniform vec2 u_seedPos;
uniform float u_seedRadius;
uniform float u_seedActive;
uniform float u_mode;

void main() {
  vec4 state = texture2D(u_state, v_uv);
  if (u_seedActive > 0.5) {
    float dist = length(v_uv - u_seedPos);
    if (dist < u_seedRadius) {
      float falloff = smoothstep(u_seedRadius, u_seedRadius * 0.2, dist);
      if (u_mode < 0.5) {
        // Seed mode: introduce v chemical
        state.r = mix(state.r, 0.5, falloff);
        state.g = mix(state.g, 0.25 + falloff * 0.2, falloff);
      } else {
        // Clear mode: kill v, restore u (pop event)
        state.r = mix(state.r, 1.0, falloff);
        state.g = mix(state.g, 0.0, falloff);
      }
    }
  }
  gl_FragColor = state;
}`:`precision highp float;
varying vec2 v_uv;
uniform sampler2D u_state;
uniform vec2 u_seedPos;
uniform float u_seedRadius;
uniform float u_seedActive;
uniform float u_mode;

float decode(float hi, float lo) {
  return hi + lo / 255.0;
}
vec2 encode(float val) {
  float hi = floor(val * 255.0) / 255.0;
  float lo = (val - hi) * 255.0;
  return vec2(hi, lo);
}

void main() {
  vec4 state = texture2D(u_state, v_uv);
  float u = decode(state.r, state.b);
  float v = decode(state.g, state.a);
  if (u_seedActive > 0.5) {
    float dist = length(v_uv - u_seedPos);
    if (dist < u_seedRadius) {
      float falloff = smoothstep(u_seedRadius, u_seedRadius * 0.2, dist);
      if (u_mode < 0.5) {
        u = mix(u, 0.5, falloff);
        v = mix(v, 0.25 + falloff * 0.2, falloff);
      } else {
        u = mix(u, 1.0, falloff);
        v = mix(v, 0.0, falloff);
      }
    }
  }
  vec2 encU = encode(u);
  vec2 encV = encode(v);
  gl_FragColor = vec4(encU.x, encV.x, encU.y, encV.y);
}`,ne=`precision highp float;
varying vec2 v_uv;
uniform sampler2D u_tex;
uniform vec2 u_dir;
uniform vec2 u_texelSize;

void main() {
  vec3 sum = vec3(0.0);
  sum += texture2D(u_tex, v_uv - 6.0 * u_dir * u_texelSize).rgb * 0.0044;
  sum += texture2D(u_tex, v_uv - 5.0 * u_dir * u_texelSize).rgb * 0.0115;
  sum += texture2D(u_tex, v_uv - 4.0 * u_dir * u_texelSize).rgb * 0.0257;
  sum += texture2D(u_tex, v_uv - 3.0 * u_dir * u_texelSize).rgb * 0.0488;
  sum += texture2D(u_tex, v_uv - 2.0 * u_dir * u_texelSize).rgb * 0.0799;
  sum += texture2D(u_tex, v_uv - 1.0 * u_dir * u_texelSize).rgb * 0.1133;
  sum += texture2D(u_tex, v_uv).rgb * 0.1340;
  sum += texture2D(u_tex, v_uv + 1.0 * u_dir * u_texelSize).rgb * 0.1133;
  sum += texture2D(u_tex, v_uv + 2.0 * u_dir * u_texelSize).rgb * 0.0799;
  sum += texture2D(u_tex, v_uv + 3.0 * u_dir * u_texelSize).rgb * 0.0488;
  sum += texture2D(u_tex, v_uv + 4.0 * u_dir * u_texelSize).rgb * 0.0257;
  sum += texture2D(u_tex, v_uv + 5.0 * u_dir * u_texelSize).rgb * 0.0115;
  sum += texture2D(u_tex, v_uv + 6.0 * u_dir * u_texelSize).rgb * 0.0044;
  gl_FragColor = vec4(sum, 1.0);
}`,re=`precision highp float;
varying vec2 v_uv;
uniform sampler2D u_state;
uniform float u_useFloat;

float decodeV(vec4 s) {
  if (u_useFloat > 0.5) return s.g;
  return s.g + s.a / 255.0;
}

void main() {
  vec4 state = texture2D(u_state, v_uv);
  float v = decodeV(state);
  // Only pass through bright areas for bloom
  float bright = smoothstep(0.15, 0.5, v) * v;
  gl_FragColor = vec4(bright, bright, bright, 1.0);
}`,ie=`precision highp float;
varying vec2 v_uv;
uniform sampler2D u_state;
uniform sampler2D u_bloom;
uniform float u_time;
uniform vec2 u_res;
uniform vec2 u_simTexel;
uniform float u_warmth;
uniform float u_bgBright;
uniform float u_useFloat;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float decodeV(vec4 s) {
  if (u_useFloat > 0.5) return s.g;
  return s.g + s.a / 255.0;
}

vec3 palette(float t) {
  // 10-stop stained glass ember palette
  // Low t = background between patterns, high t = deep inside patterns
  vec3 c0 = vec3(0.04, 0.025, 0.06);
  vec3 c1 = vec3(0.07, 0.035, 0.09);
  vec3 c2 = vec3(0.12, 0.04, 0.08);
  vec3 c3 = vec3(0.18, 0.03, 0.06);
  vec3 c4 = vec3(0.40, 0.06, 0.02);
  vec3 c5 = vec3(0.62, 0.18, 0.03);
  vec3 c6 = vec3(0.82, 0.38, 0.06);
  vec3 c7 = vec3(0.92, 0.58, 0.12);
  vec3 c8 = vec3(0.88, 0.52, 0.18);
  vec3 c9 = vec3(1.0, 0.88, 0.55);

  // Apply warmth shift
  float w = (u_warmth - 1.0) * 0.4;
  c5 += vec3(0.08, 0.03, 0.0) * w;
  c6 += vec3(0.1, 0.06, 0.0) * w;
  c7 += vec3(0.05, 0.08, 0.0) * w;

  vec3 col;
  if (t < 0.03) {
    col = mix(c0, c1, t / 0.03);
  } else if (t < 0.08) {
    col = mix(c1, c2, (t - 0.03) / 0.05);
  } else if (t < 0.15) {
    col = mix(c2, c3, (t - 0.08) / 0.07);
  } else if (t < 0.25) {
    col = mix(c3, c4, (t - 0.15) / 0.10);
  } else if (t < 0.38) {
    col = mix(c4, c5, (t - 0.25) / 0.13);
  } else if (t < 0.52) {
    col = mix(c5, c6, (t - 0.38) / 0.14);
  } else if (t < 0.66) {
    col = mix(c6, c7, (t - 0.52) / 0.14);
  } else if (t < 0.80) {
    col = mix(c7, c8, (t - 0.66) / 0.14);
  } else if (t < 0.92) {
    col = mix(c8, c9, (t - 0.80) / 0.12);
  } else {
    col = mix(c9, vec3(1.0, 0.95, 0.80), (t - 0.92) / 0.08);
  }
  return col;
}

void main() {
  // Sample v chemical
  vec4 state = texture2D(u_state, v_uv);
  float val = decodeV(state);

  // Shape the v value: pull down the mid/high range so filled areas are darker
  // This makes the pattern read as dark channels with glowing edges, not bright worms
  float t = val;
  t = pow(t, 2.5);
  t = clamp(t * 1.5, 0.0, 1.0);

  vec3 col = palette(t);

  // Sobel edge detection on v for rim lighting
  float sL  = decodeV(texture2D(u_state, v_uv - vec2(u_simTexel.x, 0.0)));
  float sR  = decodeV(texture2D(u_state, v_uv + vec2(u_simTexel.x, 0.0)));
  float sU  = decodeV(texture2D(u_state, v_uv + vec2(0.0, u_simTexel.y)));
  float sD  = decodeV(texture2D(u_state, v_uv - vec2(0.0, u_simTexel.y)));
  float sTL = decodeV(texture2D(u_state, v_uv + vec2(-u_simTexel.x, u_simTexel.y)));
  float sTR = decodeV(texture2D(u_state, v_uv + vec2( u_simTexel.x, u_simTexel.y)));
  float sBL = decodeV(texture2D(u_state, v_uv + vec2(-u_simTexel.x,-u_simTexel.y)));
  float sBR = decodeV(texture2D(u_state, v_uv + vec2( u_simTexel.x,-u_simTexel.y)));

  // Sobel operators
  float gx = -sTL - 2.0*sL - sBL + sTR + 2.0*sR + sBR;
  float gy = -sTL - 2.0*sU - sTR + sBL + 2.0*sD + sBR;
  float grad = length(vec2(gx, gy)) * 5.0;
  grad = clamp(grad, 0.0, 1.0);

  // Brighter, warmer gold rim lighting on edges
  // Strong edge glow — this is the primary visual element
  vec3 rimColor = vec3(1.0, 0.75, 0.22);
  col += rimColor * grad * 1.2 * u_warmth;
  // Secondary cooler rim for depth
  col += vec3(0.4, 0.25, 0.6) * grad * 0.15;

  // Background brightness: lift the entire image toward a bg color
  // At bgBright=0: original dark look. At bgBright=1: bg is white, patterns stay visible on top.
  vec3 bgCol = mix(vec3(0.02, 0.01, 0.03), vec3(1.0, 1.0, 1.0), u_bgBright);
  // Use additive-style blend: bg lifts the floor, pattern detail rides on top
  col = bgCol + col * (1.0 - u_bgBright * 0.3);

  // Add bloom
  vec3 bloom = texture2D(u_bloom, v_uv).rgb;
  vec3 bloomTinted = palette(clamp(bloom.r * 2.5, 0.0, 1.0));
  col += bloomTinted * 0.4 * u_warmth;

  // Film grain
  vec2 grainUV = v_uv * u_res;
  float grain = hash(grainUV + vec2(fract(u_time * 7.3), fract(u_time * 11.1)));
  grain = (grain - 0.5) * 0.03;
  col += grain;

  // Vignette
  vec2 vigUV = v_uv * 2.0 - 1.0;
  float vig = 1.0 - dot(vigUV * 0.5, vigUV * 0.5);
  vig = clamp(vig, 0.0, 1.0);
  vig = vig * vig;
  col *= 0.3 + vig * 0.7;

  // Tone mapping (Reinhard)
  col = col / (1.0 + col * 0.15);

  // Gamma
  col = pow(col, vec3(0.95));

  gl_FragColor = vec4(col, 1.0);
}`;function ae(e,t){var n=d.createShader(e);return d.shaderSource(n,t),d.compileShader(n),d.getShaderParameter(n,d.COMPILE_STATUS)||console.error(`Shader compile error:`,d.getShaderInfoLog(n)),n}function D(e,t){var n=d.createProgram();return d.attachShader(n,ae(d.VERTEX_SHADER,e)),d.attachShader(n,ae(d.FRAGMENT_SHADER,t)),d.linkProgram(n),d.getProgramParameter(n,d.LINK_STATUS)||console.error(`Program link error:`,d.getProgramInfoLog(n)),n}var O=D(E,ee),k=D(E,te),A=D(E,ne),j=D(E,re),M=D(E,ie),N={state:d.getUniformLocation(O,`u_state`),texelSize:d.getUniformLocation(O,`u_texelSize`),feed:d.getUniformLocation(O,`u_feed`),kill:d.getUniformLocation(O,`u_kill`),dt:d.getUniformLocation(O,`u_dt`)},P={state:d.getUniformLocation(k,`u_state`),seedPos:d.getUniformLocation(k,`u_seedPos`),seedRadius:d.getUniformLocation(k,`u_seedRadius`),seedActive:d.getUniformLocation(k,`u_seedActive`),mode:d.getUniformLocation(k,`u_mode`)},F={tex:d.getUniformLocation(A,`u_tex`),dir:d.getUniformLocation(A,`u_dir`),texelSize:d.getUniformLocation(A,`u_texelSize`)},I={state:d.getUniformLocation(j,`u_state`),useFloat:d.getUniformLocation(j,`u_useFloat`)},L={state:d.getUniformLocation(M,`u_state`),bloom:d.getUniformLocation(M,`u_bloom`),time:d.getUniformLocation(M,`u_time`),res:d.getUniformLocation(M,`u_res`),simTexel:d.getUniformLocation(M,`u_simTexel`),warmth:d.getUniformLocation(M,`u_warmth`),bgBright:d.getUniformLocation(M,`u_bgBright`),useFloat:d.getUniformLocation(M,`u_useFloat`)},oe=d.createBuffer();d.bindBuffer(d.ARRAY_BUFFER,oe),d.bufferData(d.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),d.STATIC_DRAW);function se(e){var t=d.getAttribLocation(e,`a_pos`);d.enableVertexAttribArray(t),d.vertexAttribPointer(t,2,d.FLOAT,!1,0,0)}function R(e,t,n,r,i){var a=i||d.CLAMP_TO_EDGE,o=d.createTexture();d.bindTexture(d.TEXTURE_2D,o),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_MIN_FILTER,r),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_MAG_FILTER,r),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_WRAP_S,a),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_WRAP_T,a),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,e,t,0,d.RGBA,n,null);var s=d.createFramebuffer();d.bindFramebuffer(d.FRAMEBUFFER,s),d.framebufferTexture2D(d.FRAMEBUFFER,d.COLOR_ATTACHMENT0,d.TEXTURE_2D,o,0);var c=d.checkFramebufferStatus(d.FRAMEBUFFER);return c!==d.FRAMEBUFFER_COMPLETE&&console.error(`FBO incomplete:`,c),d.bindFramebuffer(d.FRAMEBUFFER,null),{fbo:s,tex:o,width:e,height:t}}var z=_&&(p||h)?d.LINEAR:d.NEAREST,B,V,H,U,W;function ce(){var e=g;B=R(x,S,e,z,d.CLAMP_TO_EDGE),d.bindFramebuffer(d.FRAMEBUFFER,B.fbo);var t=d.checkFramebufferStatus(d.FRAMEBUFFER);d.bindFramebuffer(d.FRAMEBUFFER,null),t!==d.FRAMEBUFFER_COMPLETE&&e!==d.UNSIGNED_BYTE&&(e=d.UNSIGNED_BYTE,_=!1,z=d.LINEAR,d.deleteTexture(B.tex),d.deleteFramebuffer(B.fbo),B=R(x,S,e,z,d.CLAMP_TO_EDGE)),V=R(x,S,e,z,d.CLAMP_TO_EDGE);var n=Math.floor(x/2),r=Math.floor(S/2);H=R(n,r,d.UNSIGNED_BYTE,d.LINEAR),U=R(n,r,d.UNSIGNED_BYTE,d.LINEAR),W=R(n,r,d.UNSIGNED_BYTE,d.LINEAR)}function le(){for(var e=x*S*4,t=_?new Float32Array(e):new Uint8Array(e),n=0;n<x*S;n++){var r=n*4;_?(t[r]=1,t[r+1]=0,t[r+2]=0,t[r+3]=1):(t[r]=255,t[r+1]=0,t[r+2]=0,t[r+3]=0)}for(var i=150,a=0;a<i;a++)for(var o=Math.floor(Math.random()*x),s=Math.floor(Math.random()*S),c=3+Math.floor(Math.random()*10),l=-c;l<=c;l++)for(var u=-c;u<=c;u++)if(u*u+l*l<=c*c){var f=(o+u+x)%x,r=((s+l+S)%S*x+f)*4,p=.25+Math.random()*.15,m=.5+Math.random()*.1;if(_)t[r]=m,t[r+1]=p;else{var h=Math.floor(m*255)/255,v=(m-h)*255,y=Math.floor(p*255)/255,b=(p-y)*255;t[r]=Math.floor(h*255),t[r+1]=Math.floor(y*255),t[r+2]=Math.floor(v*255),t[r+3]=Math.floor(b*255)}}d.bindTexture(d.TEXTURE_2D,B.tex),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,x,S,0,d.RGBA,_?g:d.UNSIGNED_BYTE,t),d.bindTexture(d.TEXTURE_2D,V.tex),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,x,S,0,d.RGBA,_?g:d.UNSIGNED_BYTE,t)}function ue(){w=Math.round(e.clientWidth*C),T=Math.round(e.clientHeight*C),(e.width!==w||e.height!==T)&&(e.width=w,e.height=T)}ue(),ce(),le();function G(e,t,n,r){t?d.bindFramebuffer(d.FRAMEBUFFER,t.fbo):d.bindFramebuffer(d.FRAMEBUFFER,null),d.viewport(0,0,n,r),d.bindBuffer(d.ARRAY_BUFFER,oe),se(e),d.drawArrays(d.TRIANGLES,0,3)}var K=0,de=0,q=!1,J=0,Y=0,X=!1,Z=2+Math.random()*2;t.addEventListener(`resize`,function(){X=!0});function Q(e,t,n,r){var i=K===0?B:V,a=K===0?V:B;d.useProgram(k),d.activeTexture(d.TEXTURE0),d.bindTexture(d.TEXTURE_2D,i.tex),d.uniform1i(P.state,0),d.uniform2f(P.seedPos,e,t),d.uniform1f(P.seedRadius,n),d.uniform1f(P.seedActive,1),d.uniform1f(P.mode,r),G(k,a,x,S),K=1-K}function $(e){if(q)r($);else{X&&(X=!1,ue()),J||=e;var t=Math.min((e-J)/1e3,.05);J=e,i&&(t*=.1);var n=e*.001;Y+=t;var a=.0545+Math.sin(Y*.03)*.002,o=.062+Math.sin(Y*.023+1.5)*.001,f=Math.round(18*s);f=Math.max(4,Math.min(24,f)),d.useProgram(O),d.uniform2f(N.texelSize,1/x,1/S),d.uniform1f(N.dt,1),d.uniform1f(N.feed,a),d.uniform1f(N.kill,o);for(var p=0;p<f;p++){var m=K===0?B:V,h=K===0?V:B;d.activeTexture(d.TEXTURE0),d.bindTexture(d.TEXTURE_2D,m.tex),d.uniform1i(N.state,0),G(O,h,x,S),K=1-K}if(Z-=t,Z<=0){for(var g=2+Math.floor(Math.random()*3),v=0;v<g;v++)Q(.05+Math.random()*.9,.05+Math.random()*.9,.08+Math.random()*.15,1);Z=(.8+Math.random()*1)/u}var y=K===0?B:V,b=H.width,C=H.height;d.useProgram(j),d.activeTexture(d.TEXTURE0),d.bindTexture(d.TEXTURE_2D,y.tex),d.uniform1i(I.state,0),d.uniform1f(I.useFloat,+!!_),G(j,W,b,C),d.useProgram(A),d.activeTexture(d.TEXTURE0),d.bindTexture(d.TEXTURE_2D,W.tex),d.uniform1i(F.tex,0),d.uniform2f(F.dir,1,0),d.uniform2f(F.texelSize,1/b,1/C),G(A,H,b,C),d.activeTexture(d.TEXTURE0),d.bindTexture(d.TEXTURE_2D,H.tex),d.uniform1i(F.tex,0),d.uniform2f(F.dir,0,1),d.uniform2f(F.texelSize,1/b,1/C),G(A,U,b,C),d.activeTexture(d.TEXTURE0),d.bindTexture(d.TEXTURE_2D,U.tex),d.uniform2f(F.dir,1,0),d.uniform2f(F.texelSize,2/b,2/C),G(A,H,b,C),d.activeTexture(d.TEXTURE0),d.bindTexture(d.TEXTURE_2D,H.tex),d.uniform2f(F.dir,0,1),d.uniform2f(F.texelSize,2/b,2/C),G(A,U,b,C),d.useProgram(M),d.activeTexture(d.TEXTURE0),d.bindTexture(d.TEXTURE_2D,y.tex),d.uniform1i(L.state,0),d.activeTexture(d.TEXTURE1),d.bindTexture(d.TEXTURE_2D,U.tex),d.uniform1i(L.bloom,1),d.uniform1f(L.time,n),d.uniform2f(L.res,w,T),d.uniform2f(L.simTexel,1/x,1/S),d.uniform1f(L.warmth,c),d.uniform1f(L.bgBright,l),d.uniform1f(L.useFloat,+!!_),G(M,null,w,T),de++,r($)}}r($),n.addEventListener(`visibilitychange`,function(){q=n.hidden,q||(J=0)});function fe(t,n){var r=e.getBoundingClientRect(),i=(t-r.left)/r.width,a=1-(n-r.top)/r.height;i=Math.max(.02,Math.min(.98,i)),a=Math.max(.02,Math.min(.98,a)),Q(i,a,.06+Math.random()*.06,0);for(var o=0;o<2;o++)Q(i+(Math.random()-.5)*.12,a+(Math.random()-.5)*.12,.04+Math.random()*.05,0)}e.addEventListener(`click`,function(e){fe(e.clientX,e.clientY)}),e.addEventListener(`touchstart`,function(e){e.preventDefault();var t=e.touches[0];fe(t.clientX,t.clientY)},{passive:!1}),t.addEventListener(`message`,function(e){if(e.data&&e.data.type===`param`)switch(e.data.name){case`PATTERN_SPEED`:s=e.data.value;break;case`WARMTH`:c=e.data.value;break;case`POP_RATE`:u=e.data.value}})})()}var l=e();function u({className:e,children:t}){let n=(0,i.useRef)(null),a=(0,i.useRef)(null),[o,u]=(0,i.useState)(!1);return(0,i.useEffect)(()=>{let e=n.current;if(!e)return;if(typeof IntersectionObserver>`u`)return u(!0);let t=new IntersectionObserver(([e])=>u(e.isIntersecting));return t.observe(e),()=>t.disconnect()},[]),(0,i.useEffect)(()=>{if(o&&a.current&&n.current)return s(c,a.current,n.current)},[o]),(0,l.jsxs)(`div`,{ref:n,className:r(`relative overflow-hidden`,e),style:{background:`#0a0a0a`},children:[o?(0,l.jsx)(`canvas`,{ref:a,className:`absolute inset-0 block h-full w-full`}):null,t?(0,l.jsx)(`div`,{className:`relative h-full`,children:t}):null]})}function d(){return(0,l.jsx)(u,{className:`h-[200px] w-[360px] rounded-xl`})}export{d as default};