import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";var i=t(n(),1),a=/^(mouse|pointer|touch|click|dblclick|wheel|contextmenu)/;function o(e,t){let n=t.getBoundingClientRect(),r=e=>({identifier:e.identifier,force:e.force,clientX:e.clientX-n.left,clientY:e.clientY-n.top,pageX:e.clientX-n.left,pageY:e.clientY-n.top,screenX:e.clientX-n.left,screenY:e.clientY-n.top}),i=e=>e?Array.from(e).map(r):[];return new Proxy(e,{get(e,t){let r=e;switch(t){case`clientX`:case`pageX`:case`x`:case`screenX`:case`offsetX`:return r.clientX-n.left;case`clientY`:case`pageY`:case`y`:case`screenY`:case`offsetY`:return r.clientY-n.top;case`touches`:return i(r.touches);case`changedTouches`:return i(r.changedTouches);case`targetTouches`:return i(r.targetTouches)}let a=Reflect.get(e,t,e);return typeof a==`function`?a.bind(e):a}})}function s(e,t,n){let r=!1,i=[],s=new Set,c=new Set,l=new Set,u=[],d=[],f=t.addEventListener.bind(t),p=(e,n,r,s)=>{if(n===`message`)return;if(e===window&&n===`resize`){u.push(r);return}let c=a.test(n)?e=>r(o(e,t)):e=>r(e);e===t?f(n,c,s):e.addEventListener(n,c,s),i.push({target:e,type:n,fn:c,opts:s})};t.addEventListener=((e,n,r)=>{if(typeof n!=`function`)return f(e,n,r);p(t,e,n,r)});let m=t.getContext.bind(t);t.getContext=((e,t)=>{let n=m(e,t);return n&&(e===`webgl`||e===`webgl2`||e===`experimental-webgl`)&&d.push(n),n});let h={window:{get innerWidth(){return n.clientWidth},get innerHeight(){return n.clientHeight},get devicePixelRatio(){return Math.min(window.devicePixelRatio||1,2)},matchMedia:e=>window.matchMedia(e),location:{search:``,hash:``,href:``},performance:window.performance,addEventListener:(e,t,n)=>p(window,e,t,n),removeEventListener:()=>{},getComputedStyle:e=>window.getComputedStyle(e)},document:{getElementById:e=>e===`canvas`?t:n.querySelector(`#${e}`),querySelector:e=>/canvas/.test(e)?t:n.querySelector(e),createElement:e=>document.createElement(e),get hidden(){return document.hidden},get body(){return n},get documentElement(){return n},addEventListener:(e,t,n)=>p(document,e,t,n),removeEventListener:()=>{}},requestAnimationFrame:e=>{if(r)return 0;let t=window.requestAnimationFrame(n=>{s.delete(t),r||e(n)});return s.add(t),t},cancelAnimationFrame:e=>{s.delete(e),window.cancelAnimationFrame(e)},setTimeout:(e,t)=>{if(r)return 0;let n=window.setTimeout(()=>{c.delete(n),r||e()},t);return c.add(n),n},clearTimeout:e=>{e!==void 0&&(c.delete(e),window.clearTimeout(e))},setInterval:(e,t)=>{if(r)return 0;let n=window.setInterval(()=>!r&&e(),t);return l.add(n),n},clearInterval:e=>{e!==void 0&&(l.delete(e),window.clearInterval(e))}},g=new ResizeObserver(()=>{let e=new Event(`resize`);u.forEach(t=>t(e))});g.observe(n);try{e(h)}catch(e){console.error(`Radiant shader failed to start`,e)}return()=>{r=!0,g.disconnect(),s.forEach(e=>window.cancelAnimationFrame(e)),c.forEach(e=>window.clearTimeout(e)),l.forEach(e=>window.clearInterval(e)),i.forEach(({target:e,type:t,fn:n,opts:r})=>e.removeEventListener(t,n,r)),d.forEach(e=>e.getExtension(`WEBGL_lose_context`)?.loseContext())}}function c(e){let{window:t,document:n,requestAnimationFrame:r,cancelAnimationFrame:i,setTimeout:a,clearTimeout:o,setInterval:s,clearInterval:c}=e;(function(){var e=n.getElementById(`canvas`),i=t.matchMedia(`(prefers-reduced-motion: reduce)`).matches,a=e.getContext(`webgl`,{alpha:!1,antialias:!1,preserveDrawingBuffer:!1});if(!a)return;var o=`attribute vec2 a_pos; void main(){gl_Position=vec4(a_pos,0,1);}`,s=`precision highp float;
uniform float u_time;
uniform vec2 u_res;
uniform float u_flowSpeed;
uniform float u_sheenIntensity;
uniform vec2 u_mouse;

#define PI 3.14159265359

float hash12(vec2 p){
  vec3 p3=fract(vec3(p.xyx)*0.1031);
  p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
}

float vnoise(vec2 p){
  vec2 i=floor(p);
  vec2 f=fract(p);
  f=f*f*(3.0-2.0*f);
  float a=hash12(i);
  float b=hash12(i+vec2(1.0,0.0));
  float c=hash12(i+vec2(0.0,1.0));
  float d=hash12(i+vec2(1.0,1.0));
  return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);
}

float fbm3(vec2 p){
  float v=0.0, a=0.5;
  mat2 rot=mat2(0.8,-0.6,0.6,0.8);
  for(int i=0;i<3;i++){
    v+=a*vnoise(p);
    p=rot*p*2.0;
    a*=0.5;
  }
  return v;
}

// 2-octave fbm for back layers (cheaper)
float fbm2(vec2 p){
  float v=0.5*vnoise(p);
  p=mat2(0.8,-0.6,0.6,0.8)*p*2.0;
  v+=0.25*vnoise(p);
  return v;
}

vec2 domainWarp(vec2 p, float t, float scale, float seed){
  return vec2(
    fbm3(p*scale+vec2(1.7+seed,9.2)+t*0.15),
    fbm3(p*scale+vec2(8.3,2.8+seed)-t*0.12)
  );
}

// Cheaper warp for back layers
vec2 domainWarpLite(vec2 p, float t, float scale, float seed){
  return vec2(
    fbm2(p*scale+vec2(1.7+seed,9.2)+t*0.15),
    fbm2(p*scale+vec2(8.3,2.8+seed)-t*0.12)
  );
}

// Per-layer fold: returns vec3(height, gradient.xy)
vec3 fabricFold(vec2 p, float t, float seed, float freq, float flow){
  float ts=t*flow;
  vec2 warp=domainWarp(p+seed*3.7, ts, 1.2, seed);
  vec2 wp=p+warp*0.55;
  float h=0.0; vec2 g=vec2(0.0);

  float f1x=freq*0.7, f1y=freq*0.4;
  float ph1=wp.x*f1x+wp.y*f1y+ts*0.3+seed*2.1;
  h+=sin(ph1)*0.35; g+=cos(ph1)*0.35*vec2(f1x,f1y);

  float f2x=-freq*0.3, f2y=freq*0.9;
  float ph2=wp.x*f2x+wp.y*f2y+ts*0.25+seed*1.3;
  h+=sin(ph2)*0.25; g+=cos(ph2)*0.25*vec2(f2x,f2y);

  float f3=freq*0.6;
  float ph3=(wp.x+wp.y)*f3+ts*0.2+seed*4.5;
  h+=sin(ph3)*0.18; g+=cos(ph3)*0.18*vec2(f3,f3);

  float f4x=freq*1.8, f4y=freq*1.2;
  float ph4=wp.x*f4x+wp.y*f4y-ts*0.35+seed*0.7;
  h+=sin(ph4)*0.08; g+=cos(ph4)*0.08*vec2(f4x,f4y);

  h+=vnoise(wp*freq*0.9+seed*10.0+ts*0.04)*0.12-0.06;
  return vec3(h, g);
}

// Lighter fold for back layers (no 5th wave, no vnoise detail, cheaper warp)
vec3 fabricFoldLite(vec2 p, float t, float seed, float freq, float flow){
  float ts=t*flow;
  vec2 warp=domainWarpLite(p+seed*3.7, ts, 1.2, seed);
  vec2 wp=p+warp*0.55;
  float h=0.0; vec2 g=vec2(0.0);
  float f1x=freq*0.7, f1y=freq*0.4;
  float ph1=wp.x*f1x+wp.y*f1y+ts*0.3+seed*2.1;
  h+=sin(ph1)*0.35; g+=cos(ph1)*0.35*vec2(f1x,f1y);
  float f2x=-freq*0.3, f2y=freq*0.9;
  float ph2=wp.x*f2x+wp.y*f2y+ts*0.25+seed*1.3;
  h+=sin(ph2)*0.25; g+=cos(ph2)*0.25*vec2(f2x,f2y);
  float f3=freq*0.6;
  float ph3=(wp.x+wp.y)*f3+ts*0.2+seed*4.5;
  h+=sin(ph3)*0.18; g+=cos(ph3)*0.18*vec2(f3,f3);
  float f4x=freq*1.8, f4y=freq*1.2;
  float ph4=wp.x*f4x+wp.y*f4y-ts*0.35+seed*0.7;
  h+=sin(ph4)*0.08; g+=cos(ph4)*0.08*vec2(f4x,f4y);
  return vec3(h, g);
}

// Kajiya-Kay anisotropic specular
float kajiyaSpec(vec2 grad, vec3 L, vec3 V, float shine){
  float gl2=dot(grad,grad);
  if(gl2<0.0001) return 0.0;
  vec2 tg=vec2(-grad.y, grad.x)/sqrt(gl2);
  vec3 T=normalize(vec3(tg, 0.0));
  vec3 H=normalize(L+V);
  float TdH=dot(T,H);
  return pow(sqrt(max(1.0-TdH*TdH, 0.0)), shine);
}

// Shade one fabric layer
vec4 shadeLayer(
  vec2 p, float t,
  float seed, float freq, float flow,
  vec3 darkCol, vec3 midCol, vec3 brightCol, vec3 specCol,
  float opacity, float shine,
  vec3 L1, vec3 L2, vec3 V,
  float sheenMul
){
  vec3 fold=opacity<0.35 ? fabricFoldLite(p, t, seed, freq, flow) : fabricFold(p, t, seed, freq, flow);
  float h=fold.x;
  vec2 grad=fold.yz;
  vec3 N=normalize(vec3(-grad*1.8, 1.0));

  // Lighting — strong directional contrast
  float NdL1=max(dot(N, L1), 0.0);
  float NdL2=max(dot(N, L2), 0.0);
  float lit=NdL1*0.75+NdL2*0.12;

  // Fold depth
  float depth=smoothstep(-0.8, 0.4, h);

  // Three-tone fabric shading: dark valleys -> mid -> bright lit peaks
  float shade=lit*depth;
  float midBlend=smoothstep(0.0, 0.35, shade);
  float brightBlend=smoothstep(0.25, 0.7, shade);
  vec3 fabric=mix(darkCol, midCol, midBlend);
  fabric=mix(fabric, brightCol, brightBlend*0.5);

  // Anisotropic specular streaks — sharp silk sheen
  float sp=kajiyaSpec(grad, L1, V, shine)*0.9;
  sp+=kajiyaSpec(grad, L2, V, shine*0.6)*0.15;
  sp*=sheenMul;
  float specPow=sp*sp*sp;
  fabric+=specCol*specPow*0.9;

  // Translucent backlight at peaks
  float trans=smoothstep(0.3, 0.9, depth)*lit*0.08;
  fabric+=vec3(0.45, 0.28, 0.15)*trans;

  // Sparkle — extremely rare, only where specular is strong
  float sparkle=hash12(floor(p*500.0+t*0.7));
  sparkle=step(0.9992, sparkle)*specPow*20.0*sheenMul;
  fabric+=specCol*min(sparkle, 2.0);

  // Alpha: opaque in valleys, can thin at bright peaks
  float alpha=opacity*(0.65+depth*0.35);
  return vec4(fabric, alpha);
}

void main(){
  vec2 uv=gl_FragCoord.xy/u_res;
  float aspect=u_res.x/u_res.y;
  vec2 p=(uv-0.5)*vec2(aspect, 1.0);


  float t=u_time*u_flowSpeed;

  // Primary light — follows cursor for shimmering highlights
  vec3 L1=normalize(vec3(
    0.4+sin(t*0.07)*0.3,
    0.9+cos(t*0.09)*0.15,
    0.8
  ));
  if (u_mouse.x > 0.0) {
    vec2 mUV = u_mouse / u_res - 0.5;
    L1 = normalize(vec3(mUV.x * 2.0, mUV.y * 2.0 + 0.5, 0.8));
  }
  vec3 L2=normalize(vec3(
    -0.7+cos(t*0.06)*0.2,
    -0.3+sin(t*0.08)*0.15,
    0.6
  ));
  vec3 V=vec3(0.0, 0.0, 1.0);

  // Background — deep dark with purple tint
  float bgD=length(p);
  vec3 bg=mix(
    vec3(0.055, 0.03, 0.075),
    vec3(0.012, 0.006, 0.02),
    smoothstep(0.0, 1.0, bgD)
  );
  bg+=vec3(0.025, 0.012, 0.035)*exp(-bgD*bgD*2.0);

  // Layer 1: Deep — warm gold/champagne (slowest, most transparent)
  vec4 ly1=shadeLayer(
    p*0.8+vec2(0.15, t*0.015), t,
    0.0, 2.0, 0.5,
    vec3(0.10, 0.06, 0.02),
    vec3(0.50, 0.38, 0.15),
    vec3(0.80, 0.65, 0.32),
    vec3(1.0, 0.92, 0.65),
    0.30, 26.0,
    L1, L2, V,
    u_sheenIntensity*0.7
  );

  // Layer 2: Middle — rose pink
  vec4 ly2=shadeLayer(
    p*1.0+vec2(t*0.012, -0.1), t,
    1.0, 3.2, 0.75,
    vec3(0.08, 0.03, 0.04),
    vec3(0.42, 0.18, 0.22),
    vec3(0.72, 0.38, 0.42),
    vec3(1.0, 0.82, 0.86),
    0.38, 40.0,
    L1, L2, V,
    u_sheenIntensity*0.9
  );

  // Layer 3: Front — soft lavender (fastest, most opaque)
  vec4 ly3=shadeLayer(
    p*1.2+vec2(-t*0.008, t*0.02), t,
    2.0, 4.5, 1.0,
    vec3(0.06, 0.04, 0.10),
    vec3(0.30, 0.22, 0.45),
    vec3(0.58, 0.48, 0.72),
    vec3(1.0, 0.90, 0.97),
    0.50, 55.0,
    L1, L2, V,
    u_sheenIntensity
  );

  // Composite back-to-front
  vec3 col=bg;
  col=mix(col, ly1.rgb, ly1.a);
  col+=vec3(0.35, 0.18, 0.08)*ly1.a*ly2.a*0.08;
  col=mix(col, ly2.rgb, ly2.a);
  col+=vec3(0.30, 0.15, 0.25)*ly2.a*ly3.a*0.06;
  col+=vec3(0.40, 0.25, 0.12)*ly1.a*ly2.a*ly3.a*0.04;
  col=mix(col, ly3.rgb, ly3.a);

  // Subtle backlight glow
  float cov=(ly1.a+ly2.a+ly3.a)*0.333;
  col+=vec3(0.35, 0.20, 0.12)*cov*0.04;

  // Vignette
  float vig=1.0-smoothstep(0.25, 1.15, length(p*vec2(0.85,1.0)));
  col*=0.6+0.4*vig;

  // Saturation boost
  float lum=dot(col, vec3(0.299, 0.587, 0.114));
  col=mix(vec3(lum), col, 1.35);

  // Tone mapping (ACES)
  col=col*(2.51*col+0.03)/(col*(2.43*col+0.59)+0.14);

  // Gamma
  col=pow(max(col,0.0), vec3(0.4545));

  // Film grain
  float grain=hash12(gl_FragCoord.xy+fract(u_time*7.13)*100.0);
  col+=(grain-0.5)*0.015;

  gl_FragColor=vec4(clamp(col,0.0,1.0), 1.0);
}`;function c(e,t){var n=a.createShader(e);return a.shaderSource(n,t),a.compileShader(n),a.getShaderParameter(n,a.COMPILE_STATUS)||console.error(`Shader error:`,a.getShaderInfoLog(n)),n}var l=a.createProgram();a.attachShader(l,c(a.VERTEX_SHADER,o)),a.attachShader(l,c(a.FRAGMENT_SHADER,s)),a.linkProgram(l),a.getProgramParameter(l,a.LINK_STATUS)||console.error(`Link error:`,a.getProgramInfoLog(l)),a.useProgram(l);var u=a.createBuffer();a.bindBuffer(a.ARRAY_BUFFER,u),a.bufferData(a.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),a.STATIC_DRAW);var d=a.getAttribLocation(l,`a_pos`);a.enableVertexAttribArray(d),a.vertexAttribPointer(d,2,a.FLOAT,!1,0,0);var f=a.getUniformLocation(l,`u_time`),p=a.getUniformLocation(l,`u_res`),m=a.getUniformLocation(l,`u_flowSpeed`),h=a.getUniformLocation(l,`u_sheenIntensity`),g=a.getUniformLocation(l,`u_mouse`),_=.4,v=1,y=1,b=-1,x=-1;e.addEventListener(`mousemove`,function(t){b=t.clientX*y,x=(e.clientHeight-t.clientY)*y}),e.addEventListener(`mouseleave`,function(){b=-1,x=-1});var S=!0,C=!0;function w(){S=!1;var t=Math.round(e.clientWidth*y),n=Math.round(e.clientHeight*y);(e.width!==t||e.height!==n)&&(e.width=t,e.height=n,a.viewport(0,0,t,n),a.uniform2f(p,e.width,e.height))}function T(e){C&&(S&&w(),a.uniform1f(f,i?0:e*.001),a.uniform1f(m,_),a.uniform1f(h,v),a.uniform2f(g,b,x),a.drawArrays(a.TRIANGLES,0,3),r(T))}t.addEventListener(`resize`,function(){S=!0}),w(),r(T),n.addEventListener(`visibilitychange`,function(){n.hidden?C=!1:(C=!0,r(T))}),new IntersectionObserver(function(e){e.forEach(function(e){e.isIntersecting?C||(C=!0,r(T)):C=!1})}).observe(e),t.addEventListener(`message`,function(e){if(e.data&&e.data.type===`param`)switch(e.data.name){case`FLOW_SPEED`:_=e.data.value;break;case`SHEEN_INTENSITY`:v=e.data.value}})})()}var l=e();function u({className:e,children:t}){let n=(0,i.useRef)(null),a=(0,i.useRef)(null),[o,u]=(0,i.useState)(!1);return(0,i.useEffect)(()=>{let e=n.current;if(!e)return;if(typeof IntersectionObserver>`u`)return u(!0);let t=new IntersectionObserver(([e])=>u(e.isIntersecting));return t.observe(e),()=>t.disconnect()},[]),(0,i.useEffect)(()=>{if(o&&a.current&&n.current)return s(c,a.current,n.current)},[o]),(0,l.jsxs)(`div`,{ref:n,className:r(`relative overflow-hidden`,e),style:{background:`#0a0a0a`},children:[o?(0,l.jsx)(`canvas`,{ref:a,className:`absolute inset-0 block h-full w-full`}):null,t?(0,l.jsx)(`div`,{className:`relative h-full`,children:t}):null]})}function d(){return(0,l.jsx)(u,{className:`h-[200px] w-[360px] rounded-xl`})}export{d as default};