import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";var i=t(n(),1),a=e(),o=12,s=150,c=16,l=30,u=7,d=.25,f=70,p=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,m=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 o;
uniform vec2 uRes;
uniform float uTime;
uniform vec4 uRipples[${o}];
uniform sampler2D uMask;
uniform vec3 uWater;
uniform vec3 uLight;
uniform vec2 uShadow;

const float TAU = 6.28318530718;

vec2 hash(vec2 p) {
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return fract(sin(p) * 43758.5453);
}

// The bright web of light on a pool floor: the edges between drifting
// cells, where the waves focus the sun.
float caustic(vec2 p, float t) {
  vec2 q = p;
  p += 0.34 * vec2(sin(p.y * 1.3 + t * 0.9), cos(p.x * 1.1 - t * 0.7));
  p += 0.12 * vec2(sin(p.y * 3.1 - t), cos(p.x * 2.7 + t * 1.2));
  vec2 n = floor(p);
  vec2 f = fract(p);
  float f1 = 8.0;
  float f2 = 8.0;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = vec2(float(i), float(j));
      vec2 o = 0.5 + 0.42 * sin(t + TAU * hash(n + g));
      vec2 r = g + o - f;
      float d = dot(r, r);
      if (d < f1) {
        f2 = f1;
        f1 = d;
      } else if (d < f2) {
        f2 = d;
      }
    }
  }
  float edge = sqrt(f2) - sqrt(f1);
  // A sharp core and a soft halo, brighter in some patches than others.
  float line = pow(1.0 - smoothstep(0.0, 0.14, edge), 2.0);
  float halo = 1.0 - smoothstep(0.0, 0.32, edge);
  float glint = 0.6 + 0.4 * sin(q.x * 0.55 + t * 0.6) * cos(q.y * 0.45 - t * 0.5);
  return (line * 0.85 + halo * 0.18) * glint;
}

void main() {
  vec2 px = vec2(vUv.x, 1.0 - vUv.y) * uRes;
  vec2 bend = vec2(0.0);
  float focus = 0.0;
  for (int k = 0; k < ${o}; k++) {
    vec4 r = uRipples[k];
    float age = uTime - r.z;
    if (r.w <= 0.0 || age < 0.0 || age > 4.0) {
      continue;
    }
    vec2 d = px - r.xy;
    float dist = length(d);
    float x = dist - age * 240.0;
    float env = r.w * exp(-age * 0.8) * exp(-x * x / 2600.0) / (1.0 + dist * 0.002);
    bend += (d / max(dist, 1.0)) * sin(x * 0.085) * env * 26.0;
    focus += cos(x * 0.085) * env;
  }
  vec2 uv = (px + bend) / ${s}.0;
  float t = uTime * 0.5;
  float c = caustic(uv, t);
  // A fainter, finer web drifting under the first gives the floor depth.
  c = max(c, caustic(uv * 1.9 + 7.3, t * 0.8 + 3.0) * 0.22);
  // A ring's crest focuses light like a lens and its trough spreads it, so
  // each ring shows as a bright band with a dim one beside it.
  c = clamp(c * (1.0 + focus * 1.2) + focus * 0.4, 0.0, 1.0);

  // Whatever floats on the surface blocks the light under it. The water
  // bends the shadow the same way it bends the light.
  vec2 sway = vec2(sin(uTime * 0.7), cos(uTime * 0.55)) * 2.5;
  vec2 s = (px - uShadow - bend * 1.4 - sway) / uRes;
  float shade = texture(uMask, s).r;

  vec3 floor = uWater * (1.0 - shade * 0.08);
  vec3 col = mix(floor, uLight, c * (1.0 - shade * 0.9));
  o = vec4(col, 1.0);
}`;function h(e,t,n){let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null}function g(e,t){t.clearRect(0,0,1,1),t.fillStyle=e,t.fillRect(0,0,1,1);let[n,r,i]=t.getImageData(0,0,1,1).data;return[n/255,r/255,i/255]}function _(e){let t=h(e,e.VERTEX_SHADER,p),n=h(e,e.FRAGMENT_SHADER,m),r=e.createProgram();if(!(t&&n&&r)||(e.attachShader(r,t),e.attachShader(r,n),e.bindAttribLocation(r,0,`aPos`),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS)))return null;let i=t=>e.getUniformLocation(r,t),a={res:i(`uRes`),time:i(`uTime`),ripples:i(`uRipples`),mask:i(`uMask`),water:i(`uWater`),light:i(`uLight`),shadow:i(`uShadow`)},o=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,o),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let s=e.createTexture();return e.bindTexture(e.TEXTURE_2D,s),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,e.R8,1,1,0,e.RED,e.UNSIGNED_BYTE,new Uint8Array([0])),e.useProgram(r),e.uniform1i(a.mask,0),e.uniform2f(a.shadow,c,l),{resize:(t,n,r,i)=>{e.viewport(0,0,t,n),e.uniform2f(a.res,r,i)},setMask:t=>{e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,s),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t)},setColors:(t,n)=>{e.uniform3f(a.water,t[0],t[1],t[2]),e.uniform3f(a.light,n[0],n[1],n[2])},setRipples:t=>{e.uniform4fv(a.ripples,t)},draw:t=>{e.uniform1f(a.time,t),e.drawArrays(e.TRIANGLE_STRIP,0,4)},destroy:()=>{e.deleteTexture(s),e.deleteBuffer(o),e.deleteProgram(r),e.deleteShader(t),e.deleteShader(n)}}}function v(e,t){let n=t.getBoundingClientRect();e.width=Math.max(1,Math.round(n.width)),e.height=Math.max(1,Math.round(n.height));let r=e.getContext(`2d`);if(r){r.fillStyle=`black`,r.fillRect(0,0,e.width,e.height),r.filter=`blur(${u}px)`,r.fillStyle=`white`;for(let e of t.querySelectorAll(`[data-shadow]`)){let t=e.getBoundingClientRect(),i=t.left-n.left,a=t.top-n.top;if(e.dataset.shadow===`text`){let n=getComputedStyle(e);r.font=`${n.fontWeight} ${n.fontSize} ${n.fontFamily}`,r.letterSpacing=n.letterSpacing,r.textBaseline=`alphabetic`;let o=e.textContent??``,s=r.measureText(o),c=a+(t.height+s.fontBoundingBoxAscent-s.fontBoundingBoxDescent)/2;r.fillText(o,i,c)}else{let n=Number.parseFloat(getComputedStyle(e).borderRadius)||0;r.beginPath(),r.roundRect(i,a,t.width,t.height,n),r.fill()}}}}function y({title:e=`Swim before work.`,children:t,interactive:n=!0,className:s}){let c=(0,i.useRef)(null),l=(0,i.useRef)(null),u=(0,i.useRef)(null),p=(0,i.useRef)(null);(0,i.useEffect)(()=>{let e=c.current,t=l.current,r=t?.getContext(`webgl2`,{alpha:!1,antialias:!1,depth:!1}),i=document.createElement(`canvas`).getContext(`2d`,{willReadFrequently:!0}),a=r?_(r):null;if(!(e&&t&&i&&a))return;let s=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,m=document.createElement(`canvas`),h=new Float32Array(48),y=performance.now(),b=()=>(performance.now()-y)/1e3,x=0,S=0,C=!0,w=``,T=0,E=0,D={x:0,y:0,t:0,wake:0},O=(e,t,n)=>{h.set([e,t,b(),n],x*4),x=(x+1)%o,a.setRipples(h)},k=()=>{let e=getComputedStyle(u.current).color,t=getComputedStyle(p.current).color,n=`${e}|${t}`;return n!==w&&(w=n,a.setColors(g(e,i),g(t,i)),!0)},A=()=>{let n=e.getBoundingClientRect();if(T=n.width,E=n.height,T<2||E<2)return;let r=Math.min(window.devicePixelRatio||1,1.5);t.width=Math.round(T*r),t.height=Math.round(E*r),a.resize(t.width,t.height,T,E),v(m,e),a.setMask(m),a.draw(s?8:b())},j=()=>{S=0,C&&(a.draw(b()),S=requestAnimationFrame(j))},M=()=>{!S&&C&&!s&&(S=requestAnimationFrame(j))};k(),a.setRipples(h),A(),t.style.opacity=`1`,M();let N=window.setTimeout(()=>{!s&&n&&O(T*.68,E*.3,1.1)},500);document.fonts?.ready.then(()=>{c.current&&A()});let P=new ResizeObserver(()=>A());P.observe(e);let F=!0,I=new IntersectionObserver(([e])=>{F=e.isIntersecting,C=F&&document.visibilityState===`visible`,M()});I.observe(e);let L=()=>{C=F&&document.visibilityState===`visible`,M()};document.addEventListener(`visibilitychange`,L);let R=window.setInterval(()=>{C&&k()&&(s||!S)&&a.draw(s?8:b())},500),z=t=>{let n=e.getBoundingClientRect();return{x:t.clientX-n.left,y:t.clientY-n.top}},B=e=>{let t=z(e),n=e.timeStamp,r=Math.max(1,n-D.t),i=Math.hypot(t.x-D.x,t.y-D.y)/r;D.t&&i>d&&n-D.wake>f&&(O(t.x,t.y,Math.min(.45,i*.25)),D.wake=n),D.x=t.x,D.y=t.y,D.t=n},V=()=>{D.t=0},H=e=>{if(e.target.closest(`a, button, input, textarea`))return;let t=z(e);O(t.x,t.y,1.4)};return n&&!s&&(e.addEventListener(`pointermove`,B),e.addEventListener(`pointerleave`,V),e.addEventListener(`pointerdown`,H)),()=>{cancelAnimationFrame(S),window.clearTimeout(N),window.clearInterval(R),P.disconnect(),I.disconnect(),document.removeEventListener(`visibilitychange`,L),e.removeEventListener(`pointermove`,B),e.removeEventListener(`pointerleave`,V),e.removeEventListener(`pointerdown`,H),a.destroy()}},[n]);let m=e.split(` `);return(0,a.jsxs)(`div`,{className:r(`relative min-h-[560px] w-full touch-pan-y overflow-hidden bg-[#cde5e4] text-zinc-900 dark:bg-[#06201f] dark:text-zinc-50`,s),ref:c,children:[(0,a.jsx)(`span`,{className:`hidden text-[#cde5e4] dark:text-[#06201f]`,ref:u}),(0,a.jsx)(`span`,{className:`hidden text-white dark:text-[#3ea89d]`,ref:p}),(0,a.jsx)(`div`,{"aria-hidden":`true`,className:`pointer-events-none absolute inset-0`,children:(0,a.jsx)(`canvas`,{className:`h-full w-full opacity-0 transition-opacity duration-700 ease-out`,ref:l})}),(0,a.jsxs)(`div`,{className:`relative flex min-h-[560px] flex-col items-center justify-center gap-6 px-6 py-16 text-center`,children:[(0,a.jsx)(`h2`,{className:`max-w-3xl text-balance font-semibold text-5xl tracking-[-0.045em] sm:text-7xl`,children:m.map((e,t)=>(0,a.jsxs)(`span`,{children:[(0,a.jsx)(`span`,{"data-shadow":`text`,children:e}),t<m.length-1?` `:null]},`${e}-${t.toString()}`))}),t===void 0?(0,a.jsx)(b,{}):t]})]})}function b(){return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(`p`,{className:`max-w-md text-balance text-base text-zinc-600 leading-relaxed dark:text-zinc-300`,children:`Book a lane at any of 40 city pools. Lanes open at 6am, and the first swim is on us.`}),(0,a.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,a.jsx)(`a`,{className:`inline-flex h-10 items-center rounded-full bg-zinc-900 px-5 font-medium text-sm text-white transition-colors duration-150 hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200`,"data-shadow":`box`,href:`#book`,children:`Book a lane`}),(0,a.jsx)(`a`,{className:`inline-flex h-10 items-center rounded-full px-4 font-medium text-sm text-zinc-700 transition-colors duration-150 hover:bg-zinc-900/5 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-zinc-50`,href:`#pools`,children:`Find a pool`})]})]})}function x(){return(0,a.jsx)(y,{})}export{x as default};