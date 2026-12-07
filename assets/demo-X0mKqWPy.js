import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";var i=t(n(),1),a=/^(mouse|pointer|touch|click|dblclick|wheel|contextmenu)/;function o(e,t){let n=t.getBoundingClientRect(),r=e=>({identifier:e.identifier,force:e.force,clientX:e.clientX-n.left,clientY:e.clientY-n.top,pageX:e.clientX-n.left,pageY:e.clientY-n.top,screenX:e.clientX-n.left,screenY:e.clientY-n.top}),i=e=>e?Array.from(e).map(r):[];return new Proxy(e,{get(e,t){let r=e;switch(t){case`clientX`:case`pageX`:case`x`:case`screenX`:case`offsetX`:return r.clientX-n.left;case`clientY`:case`pageY`:case`y`:case`screenY`:case`offsetY`:return r.clientY-n.top;case`touches`:return i(r.touches);case`changedTouches`:return i(r.changedTouches);case`targetTouches`:return i(r.targetTouches)}let a=Reflect.get(e,t,e);return typeof a==`function`?a.bind(e):a}})}function s(e,t,n){let r=!1,i=[],s=new Set,c=new Set,l=new Set,u=[],d=[],f=t.addEventListener.bind(t),p=(e,n,r,s)=>{if(n===`message`)return;if(e===window&&n===`resize`){u.push(r);return}let c=a.test(n)?e=>r(o(e,t)):e=>r(e);e===t?f(n,c,s):e.addEventListener(n,c,s),i.push({target:e,type:n,fn:c,opts:s})};t.addEventListener=((e,n,r)=>{if(typeof n!=`function`)return f(e,n,r);p(t,e,n,r)});let m=t.getContext.bind(t);t.getContext=((e,t)=>{let n=m(e,t);return n&&(e===`webgl`||e===`webgl2`||e===`experimental-webgl`)&&d.push(n),n});let h={window:{get innerWidth(){return n.clientWidth},get innerHeight(){return n.clientHeight},get devicePixelRatio(){return Math.min(window.devicePixelRatio||1,2)},matchMedia:e=>window.matchMedia(e),location:{search:``,hash:``,href:``},performance:window.performance,addEventListener:(e,t,n)=>p(window,e,t,n),removeEventListener:()=>{},getComputedStyle:e=>window.getComputedStyle(e)},document:{getElementById:e=>e===`canvas`?t:n.querySelector(`#${e}`),querySelector:e=>/canvas/.test(e)?t:n.querySelector(e),createElement:e=>document.createElement(e),get hidden(){return document.hidden},get body(){return n},get documentElement(){return n},addEventListener:(e,t,n)=>p(document,e,t,n),removeEventListener:()=>{}},requestAnimationFrame:e=>{if(r)return 0;let t=window.requestAnimationFrame(n=>{s.delete(t),r||e(n)});return s.add(t),t},cancelAnimationFrame:e=>{s.delete(e),window.cancelAnimationFrame(e)},setTimeout:(e,t)=>{if(r)return 0;let n=window.setTimeout(()=>{c.delete(n),r||e()},t);return c.add(n),n},clearTimeout:e=>{e!==void 0&&(c.delete(e),window.clearTimeout(e))},setInterval:(e,t)=>{if(r)return 0;let n=window.setInterval(()=>!r&&e(),t);return l.add(n),n},clearInterval:e=>{e!==void 0&&(l.delete(e),window.clearInterval(e))}},g=new ResizeObserver(()=>{let e=new Event(`resize`);u.forEach(t=>t(e))});g.observe(n);try{e(h)}catch(e){console.error(`Radiant shader failed to start`,e)}return()=>{r=!0,g.disconnect(),s.forEach(e=>window.cancelAnimationFrame(e)),c.forEach(e=>window.clearTimeout(e)),l.forEach(e=>window.clearInterval(e)),i.forEach(({target:e,type:t,fn:n,opts:r})=>e.removeEventListener(t,n,r)),d.forEach(e=>e.getExtension(`WEBGL_lose_context`)?.loseContext())}}function c(e){let{window:t,document:n,requestAnimationFrame:r,cancelAnimationFrame:i,setTimeout:a,clearTimeout:o,setInterval:s,clearInterval:c}=e;(function(){var e=n.getElementById(`canvas`),i=t.matchMedia(`(prefers-reduced-motion: reduce)`).matches,a=e.getContext(`webgl`,{alpha:!0,antialias:!1,preserveDrawingBuffer:!1});if(!a)return;var o=`attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }`,s=`precision highp float;
uniform float u_time;
uniform vec2 u_res;
uniform float u_rippleSpeed;
uniform float u_moonGlow;
uniform vec2 u_mouse;
uniform float u_tilt;
uniform float u_waves;

#define PI 3.14159265359
#define WAVE_LAYERS 7

// ── Multi-directional waves with analytical normals ──
vec4 sea(vec2 p, float t) {
  float h = 0.0;
  vec2 dh = vec2(0.0);
  float freq = 1.0;
  float baseAmp = 0.2 * u_waves;
  // Higher intensity = slower amplitude decay = more high-freq energy (choppier)
  float decay = mix(0.55, 0.38, clamp(u_waves / 3.0, 0.0, 1.0));
  float amp = baseAmp;
  float angle = 0.0;
  for (int i = 0; i < WAVE_LAYERS; i++) {
    float c = cos(angle);
    float s = sin(angle);
    // Rotate sampling position per layer (breaks alignment)
    vec2 pp = vec2(c * p.x + s * p.y, -s * p.x + c * p.y);
    float fi = float(i);
    float spd = sqrt(freq) * 0.8;
    // Sample along y of rotated space + per-layer offset
    float phase = (pp.y + fi) * freq - t * spd;
    float sn = sin(phase);
    float cn = cos(phase);
    h += sn * amp;
    // Derivative in rotated space, then rotate back
    float dy = freq * amp * cn;
    dh += vec2(-s * dy, c * dy);
    angle += fi + 1.2;
    freq *= 1.3;
    amp *= decay;
  }
  vec3 N = normalize(vec3(-dh.x, 1.0, -dh.y));
  return vec4(h, N);
}

// ── Moon direction in 3D ──
vec3 moonDir() {
  return normalize(vec3(0.15, 0.35, 1.0));
}

// Simple hash for moon texture
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

// ── Night sky color with textured moon disc ──
vec3 skyColor(vec3 rd) {
  vec3 md = moonDir();
  // Warm base tones — blue scheme hue-rotates these to cool moonlit blue
  vec3 skyDark = vec3(0.06, 0.03, 0.02);
  vec3 skyHoriz = vec3(0.09, 0.05, 0.04);
  vec3 sky = mix(skyHoriz, skyDark, max(rd.y, 0.0));
  vec3 moonCol = vec3(0.98, 0.92, 0.85);
  float moonDot = max(dot(rd, md), 0.0);
  float moonAngle = acos(clamp(moonDot, 0.0, 1.0));
  float moonRadius = 0.04;
  float disc = smoothstep(moonRadius, moonRadius * 0.7, moonAngle);
  // Crater texture — project rd onto moon-tangent plane
  if (disc > 0.0) {
    vec3 up = vec3(0.0, 1.0, 0.0);
    vec3 right = normalize(cross(up, md));
    vec3 mup = cross(md, right);
    vec2 muv = vec2(dot(rd - md, right), dot(rd - md, mup)) * 25.0;
    float crater = hash(floor(muv * 2.0)) * 0.25;
    crater += hash(floor(muv * 4.0)) * 0.15;
    float darkening = 1.0 - crater * smoothstep(moonRadius * 0.9, moonRadius * 0.4, moonAngle);
    // Slight limb darkening
    float limb = smoothstep(0.0, moonRadius, moonAngle);
    darkening *= mix(1.0, 0.7, limb * limb);
    sky += moonCol * disc * 0.85 * darkening;
  }
  // Bloom (scales with moonGlow, disc does not)
  sky += moonCol * 0.25 * pow(moonDot, 40.0) * u_moonGlow;
  sky += moonCol * 1.2 * pow(moonDot, 400.0) * u_moonGlow;
  return sky;
}

void main() {
  float aspect = u_res.x / u_res.y;
  vec2 uv = -1.0 + 2.0 * gl_FragCoord.xy / u_res;
  uv.x *= aspect;
  float t = u_time * u_rippleSpeed;

  // ── 3D Camera — tilt: 0=horizontal, 0.5=default, 1=top-down ──
  float tiltRad = u_tilt * 0.7;
  vec3 ro = vec3(0.0, 8.0, 0.0);
  vec3 ww = normalize(vec3(0.0, -sin(tiltRad), cos(tiltRad)));
  vec3 uu = normalize(cross(vec3(0.0, 1.0, 0.0), ww));
  vec3 vv = normalize(cross(ww, uu));
  vec3 rd = normalize(uv.x * uu + uv.y * vv + 2.5 * ww);

  vec3 md = moonDir();
  vec3 moonCol = vec3(0.98, 0.92, 0.85);

  // ── Sky (above horizon) ──
  vec3 sky = skyColor(rd);
  vec3 col = sky;

  // ── Ray-plane intersection (water at y=0) ──
  float dsea = -ro.y / rd.y;

  if (dsea > 0.0) {
    vec3 wp = ro + dsea * rd;

    // ── Sample waves ──
    vec4 s = sea(wp.xz, t);
    float h = s.x;
    vec3 nor = s.yzw;

    // ── Mouse ripple — concentric rings that affect normals ──
    if (u_mouse.x > 0.0) {
      vec2 mUV = -1.0 + 2.0 * u_mouse / u_res;
      mUV.x *= aspect;
      vec3 mrd = normalize(mUV.x * uu + mUV.y * vv + 2.5 * ww);
      float mdsea = -ro.y / mrd.y;
      if (mdsea > 0.0) {
        vec3 mwp = ro + mdsea * mrd;
        vec2 mdelta = wp.xz - mwp.xz;
        float md2 = length(mdelta);
        float mfreq = 4.0;
        float mphase = md2 * mfreq - t * 5.0;
        float mamp = exp(-md2 * 0.15) * 0.4 * u_waves;
        h += sin(mphase) * mamp;
        // Analytical normal contribution from mouse ripple
        float mcos = cos(mphase) * mamp * mfreq;
        vec2 mgrad = md2 > 0.01 ? (mdelta / md2) * mcos : vec2(0.0);
        nor = normalize(nor + vec3(-mgrad.x, 0.0, -mgrad.y) * 2.0);
      }
    }
    // Flatten normal with distance (perspective detail fade)
    nor = mix(nor, vec3(0.0, 1.0, 0.0), smoothstep(0.0, 300.0, dsea));

    // ── Fresnel ──
    float fre = clamp(1.0 - dot(-nor, rd), 0.0, 1.0);
    fre = pow(fre, 3.0);

    // ── Diffuse moonlight ──
    float dif = mix(0.25, 1.0, max(dot(nor, md), 0.0));

    // ── Reflection & refraction ──
    vec3 refl = skyColor(reflect(rd, nor));
    vec3 seaCol1 = vec3(0.05, 0.02, 0.01);
    vec3 seaCol2 = vec3(0.10, 0.06, 0.04);
    vec3 refr = seaCol1 + dif * moonCol * seaCol2 * 0.15 * u_moonGlow;

    col = mix(refr, 0.9 * refl, fre);

    // ── Wave crest highlight ──
    float atten = max(1.0 - dsea * dsea * 0.0005, 0.0);
    col += seaCol2 * (wp.y - h) * 1.5 * atten;

    // ── Distance fog (fade to sky at horizon) ──
    col = mix(col, sky, 1.0 - exp(-0.008 * dsea));
  }

  // ── Gamma ──
  col = pow(max(col, vec3(0.0)), vec3(0.85));

  gl_FragColor = vec4(col, 1.0);
}`;function c(e,t){var n=a.createShader(e);return a.shaderSource(n,t),a.compileShader(n),n}var l=a.createProgram();a.attachShader(l,c(a.VERTEX_SHADER,o)),a.attachShader(l,c(a.FRAGMENT_SHADER,s)),a.linkProgram(l),a.useProgram(l);var u=a.createBuffer();a.bindBuffer(a.ARRAY_BUFFER,u),a.bufferData(a.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),a.STATIC_DRAW);var d=a.getAttribLocation(l,`a_pos`);a.enableVertexAttribArray(d),a.vertexAttribPointer(d,2,a.FLOAT,!1,0,0);var f=a.getUniformLocation(l,`u_time`),p=a.getUniformLocation(l,`u_res`),m=a.getUniformLocation(l,`u_rippleSpeed`),h=a.getUniformLocation(l,`u_moonGlow`),g=a.getUniformLocation(l,`u_mouse`),_=a.getUniformLocation(l,`u_tilt`),v=a.getUniformLocation(l,`u_waves`),y=.5,b=1,x=.15,S=1,C=-1,w=-1,T=Math.min(t.devicePixelRatio||1,2),E=!0,D=!0;function O(){E=!1;var t=Math.round(e.clientWidth*T),n=Math.round(e.clientHeight*T);(e.width!==t||e.height!==n)&&(e.width=t,e.height=n,a.viewport(0,0,t,n),a.uniform2f(p,e.width,e.height))}function k(e){D&&(E&&O(),a.uniform1f(f,i?0:e*.001),a.uniform1f(m,y),a.uniform1f(h,b),a.uniform1f(_,x),a.uniform1f(v,S),a.uniform2f(g,C,w),a.drawArrays(a.TRIANGLES,0,3)),r(k)}t.addEventListener(`resize`,function(){E=!0}),O(),r(k),n.addEventListener(`visibilitychange`,function(){D=!n.hidden}),e.addEventListener(`mousemove`,function(t){C=t.clientX*T,w=(e.clientHeight-t.clientY)*T}),e.addEventListener(`mouseleave`,function(){C=-1,w=-1}),e.addEventListener(`touchstart`,function(t){var n=t.touches[0];C=n.clientX*T,w=(e.clientHeight-n.clientY)*T},{passive:!0}),e.addEventListener(`touchmove`,function(t){var n=t.touches[0];C=n.clientX*T,w=(e.clientHeight-n.clientY)*T},{passive:!0}),e.addEventListener(`touchend`,function(){C=-1,w=-1}),t.addEventListener(`message`,function(e){if(e.data&&e.data.type===`param`)switch(e.data.name){case`RIPPLE_SPEED`:y=e.data.value;break;case`MOON_GLOW`:b=e.data.value;break;case`CAMERA_TILT`:x=e.data.value;break;case`WAVE_INTENSITY`:S=e.data.value}})})()}var l=e();function u({className:e,children:t}){let n=(0,i.useRef)(null),a=(0,i.useRef)(null),[o,u]=(0,i.useState)(!1);return(0,i.useEffect)(()=>{let e=n.current;if(!e)return;if(typeof IntersectionObserver>`u`)return u(!0);let t=new IntersectionObserver(([e])=>u(e.isIntersecting));return t.observe(e),()=>t.disconnect()},[]),(0,i.useEffect)(()=>{if(o&&a.current&&n.current)return s(c,a.current,n.current)},[o]),(0,l.jsxs)(`div`,{ref:n,className:r(`relative overflow-hidden`,e),style:{background:`#0a0a0a`},children:[o?(0,l.jsx)(`canvas`,{ref:a,className:`absolute inset-0 block h-full w-full`}):null,t?(0,l.jsx)(`div`,{className:`relative h-full`,children:t}):null]})}function d(){return(0,l.jsx)(u,{className:`h-[200px] w-[360px] rounded-xl`})}export{d as default};