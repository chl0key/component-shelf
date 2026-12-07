import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";var i=t(n(),1),a=e(),o=`https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1800&q=80&auto=format&fit=crop`,s=.75,c=.5,l=140,u=7.5,d=9,f=.25,p=.6,m=64,h=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,g=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 o;
uniform sampler2D uScene;
uniform sampler2D uWater;
uniform sampler2D uClear;
uniform vec4 uCover;
uniform vec2 uRes;
uniform vec3 uFog;
uniform float uFogAmount;

vec2 hash(vec2 p) {
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return fract(sin(p) * 43758.5453);
}

// Fine mist on the pane, one droplet per small cell, drawn here so it stays
// sharp at any size.
float mist(vec2 px, out vec2 normal) {
  vec2 cell = floor(px / 7.0);
  if (hash(cell + 7.7).x > 0.55) {
    normal = vec2(0.0);
    return 0.0;
  }
  vec2 h = hash(cell);
  vec2 center = (cell + 0.2 + 0.6 * h) * 7.0;
  float r = 0.6 + 1.7 * pow(hash(cell + 3.1).x, 3.0);
  vec2 d = (px - center) / r;
  normal = d;
  return sqrt(max(0.0, 1.0 - dot(d, d)));
}

vec3 scene(vec2 uv, float lod) {
  return textureLod(uScene, uv * uCover.xy + uCover.zw, lod).rgb;
}

float shine(vec2 n, float thick) {
  vec3 l = normalize(vec3(-0.45, 0.55, 0.7));
  return pow(max(dot(normalize(vec3(n.x, -n.y, thick + 0.15)), l), 0.0), 36.0);
}

void main() {
  vec2 uv = vUv;
  vec4 w = texture(uWater, uv);
  vec2 n = w.rg * 2.0 - 1.0;
  float thick = w.b;
  float clear = texture(uClear, uv).r;

  // Fogged glass: the view goes soft and pale. Wiped glass is clear.
  vec3 soft = mix(scene(uv, 5.0), uFog, uFogAmount);
  vec3 glass = mix(soft, scene(uv, 0.6), clear);

  // A drop is a tiny lens: it shows the view sharp and upside down.
  vec2 aspect = vec2(uRes.y / uRes.x, 1.0);
  vec2 bent = uv + vec2(-n.x, n.y) * aspect * 0.07 * (0.5 + thick);
  vec3 drop = mix(scene(bent, 0.4), soft, 0.18);
  drop *= mix(0.8, 1.05, smoothstep(0.0, 0.6, thick));
  drop += shine(n, thick) * 0.55;
  float a = smoothstep(0.02, 0.18, thick);
  vec3 col = mix(glass, drop, a);

  // Fine mist: beads too small to show the view, they just catch light.
  // Wiping takes them off, and they come back with the fog.
  vec2 mn;
  float m = mist(vec2(uv.x, 1.0 - uv.y) * uRes, mn) * (1.0 - clear);
  vec3 bead = mix(glass, scene(uv - mn * 0.004, 1.0), 0.5);
  bead = bead * mix(0.92, 1.06, m) + shine(mn, m) * 0.35;
  col = mix(col, bead, smoothstep(0.05, 0.4, m) * (1.0 - a) * 0.75);

  o = vec4(col, 1.0);
}`;function _(e,t,n){let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null}function v(e,t){t.clearRect(0,0,1,1),t.fillStyle=e,t.fillRect(0,0,1,1);let[n,r,i]=t.getImageData(0,0,1,1).data;return[n/255,r/255,i/255]}function y(){let e=document.createElement(`canvas`);e.width=64,e.height=64;let t=e.getContext(`2d`);if(!t)return e;let n=t.createImageData(64,64);for(let e=0;e<64;e++)for(let t=0;t<64;t++){let r=(t+.5)/64*2-1,i=(e+.5)/64*2-1,a=Math.hypot(r,i),o=(e*64+t)*4,s=Math.min(1,Math.max(0,(1-a)/.12));n.data[o]=128+r*127,n.data[o+1]=128+i*127,n.data[o+2]=Math.sqrt(Math.max(0,1-a*a))*255,n.data[o+3]=s*255}return t.putImageData(n,0,0),e}function b(e,t){let n=e.createTexture();return e.activeTexture(e.TEXTURE0+t),e.bindTexture(e.TEXTURE_2D,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array([128,128,0,255])),n}function x(e){let t=_(e,e.VERTEX_SHADER,h),n=_(e,e.FRAGMENT_SHADER,g),r=e.createProgram();if(!(t&&n&&r)||(e.attachShader(r,t),e.attachShader(r,n),e.bindAttribLocation(r,0,`aPos`),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS)))return null;let i=t=>e.getUniformLocation(r,t),a=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,a),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0);let o=b(e,0),s=b(e,1),c=b(e,2),l=1;e.useProgram(r),e.uniform1i(i(`uScene`),0),e.uniform1i(i(`uWater`),1),e.uniform1i(i(`uClear`),2),e.uniform4f(i(`uCover`),1,1,0,0);let u=(t,n)=>{let r=t/n/l,a=r>1?1:r,o=r>1?1/r:1;e.uniform4f(i(`uCover`),a,o,.5-a/2,.5-o/2)};return{resize:(t,n,r,a)=>{e.viewport(0,0,t,n),e.uniform2f(i(`uRes`),r,a)},setScene:(t,n,r)=>{l=t.naturalWidth/t.naturalHeight,e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,o),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),u(n,r)},setCover:u,setFog:(t,n)=>{e.uniform3f(i(`uFog`),t[0],t[1],t[2]),e.uniform1f(i(`uFogAmount`),n)},upload:(t,n)=>{e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,s),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,c),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,n)},draw:()=>{e.drawArrays(e.TRIANGLE_STRIP,0,4)},destroy:()=>{e.deleteTexture(o),e.deleteTexture(s),e.deleteTexture(c),e.deleteBuffer(a),e.deleteProgram(r),e.deleteShader(t),e.deleteShader(n)}}}function S(e,t){return{x:Math.random()*e,y:Math.random()*t*.95,r:2.5+Math.random()**2*6,vy:0,drift:(Math.random()-.5)*.6,trail:0}}function C(e,t){for(let n of t){if(n===e||n.r<=0)continue;let t=(e.r+n.r)*.8;Math.abs(n.x-e.x)<t&&Math.abs(n.y-e.y)<t&&Math.hypot(n.x-e.x,n.y-e.y)<t&&(e.r=Math.min(16,Math.hypot(e.r,n.r*.9)),n.r=0)}}function w(e,t,n,r){let i=[];for(let a of e){if(a.r<u)continue;let o=140+a.r*22;a.vy+=(o-a.vy)*Math.min(1,t*(Math.random()<.06?.4:3));let s=a.vy*t;a.y+=s,a.x+=a.drift*s*.25+(Math.random()-.5)*.4,a.trail+=s,r.beginPath(),r.arc(a.x*c,a.y*c,a.r*.7*c,0,7),r.fill(),a.trail>a.r*3&&(a.trail=-Math.random()*a.r*4,a.r*=.985,i.push({x:a.x+(Math.random()-.5)*2,y:a.y-a.r*1.2,r:a.r*(.14+Math.random()*.14),vy:0,drift:0,trail:0})),C(a,e),a.y-a.r>n&&(a.r=0)}return i}function ee(e,t,n,r,i){e.setTransform(1,0,0,1,0,0),e.fillStyle=`rgb(128, 128, 0)`,e.fillRect(0,0,r*s,i*s),e.setTransform(s,0,0,s,0,0);for(let r of t){let t=r.vy>20?1.25:1;e.drawImage(n,r.x-r.r,r.y-r.r*t,r.r*2,r.r*2*t)}}function T({src:e=o,title:t=`Stay in when it rains.`,children:n,rain:u=.6,interactive:h=!0,className:g}){let _=(0,i.useRef)(null),b=(0,i.useRef)(null),C=(0,i.useRef)(null);return(0,i.useEffect)(()=>{let t=_.current,n=b.current,r=n?.getContext(`webgl2`,{alpha:!1,antialias:!1,depth:!1}),i=document.createElement(`canvas`).getContext(`2d`,{willReadFrequently:!0}),a=r?x(r):null,o=document.createElement(`canvas`),g=document.createElement(`canvas`),T=o.getContext(`2d`),E=g.getContext(`2d`);if(!(t&&n&&i&&a&&T&&E))return;let D=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,O=y(),k=[],A=0,j=0,M=0,N=0,P=!0,F=0,I=0,L=``,R={down:!1,x:0,y:0},z=()=>{let e=getComputedStyle(C.current).color;return e!==L&&(L=e,a.setFog(v(e,i),p),!0)},B=()=>{ee(T,k,O,A,j),a.upload(o,g),a.draw()},V=()=>{let e=t.getBoundingClientRect(),r=Math.abs(e.width-A)>1||Math.abs(e.height-j)>1;if(A=e.width,j=e.height,A<2||j<2)return;let i=Math.min(window.devicePixelRatio||1,1.5);if(n.width=Math.round(A*i),n.height=Math.round(j*i),a.resize(n.width,n.height,A,j),a.setCover(A,j),o.width=Math.round(A*s),o.height=Math.round(j*s),g.width=Math.round(A*c),g.height=Math.round(j*c),E.fillStyle=`black`,E.fillRect(0,0,g.width,g.height),r||k.length===0){k=[];let e=Math.round(20+u*40);for(let t=0;t<e;t++){let e=S(A,j);e.r=Math.min(e.r,7),k.push(e)}}B()},H=e=>{if(M=0,!P)return;let t=Math.min((e-(N||e-16))/1e3,.05);for(N=e,F+=t*(4+u*22);F>1;)if(--F,k.length<l)k.push(S(A,j));else{let e=k[Math.floor(Math.random()*k.length)];e.r=Math.min(14,e.r+1.2)}let n=w(k,t,j,E);k=k.filter(e=>e.r>.6).concat(n),I+=t,I>f&&(E.fillStyle=`rgba(0, 0, 0, ${I/d*2.4})`,E.fillRect(0,0,g.width,g.height),E.fillStyle=`white`,I=0),B(),M=requestAnimationFrame(H)},U=()=>{!M&&P&&!D&&(N=0,M=requestAnimationFrame(H))};z(),V(),n.style.opacity=`1`,U();let W=new Image;W.crossOrigin=`anonymous`,W.decoding=`async`,W.onload=()=>{a.setScene(W,A,j),t.dataset.loaded=`true`,D&&B()},W.src=e;let G=new ResizeObserver(()=>V());G.observe(t);let K=!0,q=new IntersectionObserver(([e])=>{K=e.isIntersecting,P=K&&document.visibilityState===`visible`,U()});q.observe(t);let J=()=>{P=K&&document.visibilityState===`visible`,U()};document.addEventListener(`visibilitychange`,J);let te=window.setInterval(()=>{P&&z()&&D&&B()},500),Y=e=>{let n=t.getBoundingClientRect();return{x:e.clientX-n.left,y:e.clientY-n.top}},X=(e,t)=>{E.strokeStyle=`white`,E.lineCap=`round`,E.lineWidth=m*c,E.filter=`blur(3px)`,E.beginPath(),E.moveTo(R.x*c,R.y*c),E.lineTo(e*c,t*c),E.stroke(),E.filter=`none`;let n=m/2;for(let r of k)Math.hypot(r.x-e,r.y-t)<n+r.r*.5&&(r.r=0);R.x=e,R.y=t,D&&B()},Z=e=>{if(e.target.closest(`a, button, input, textarea`))return;let t=Y(e);R.down=!0,R.x=t.x,R.y=t.y,X(t.x,t.y)},Q=e=>{if(R.down){let t=Y(e);X(t.x,t.y)}},$=()=>{R.down=!1};return h&&(t.addEventListener(`pointerdown`,Z),t.addEventListener(`pointermove`,Q),window.addEventListener(`pointerup`,$),window.addEventListener(`pointercancel`,$)),()=>{cancelAnimationFrame(M),W.onload=null,window.clearInterval(te),G.disconnect(),q.disconnect(),document.removeEventListener(`visibilitychange`,J),t.removeEventListener(`pointerdown`,Z),t.removeEventListener(`pointermove`,Q),window.removeEventListener(`pointerup`,$),window.removeEventListener(`pointercancel`,$),a.destroy()}},[e,u,h]),(0,a.jsxs)(`div`,{className:r(`relative min-h-[560px] w-full touch-pan-y select-none overflow-hidden bg-zinc-200 text-zinc-900 dark:bg-zinc-900 dark:text-zinc-50`,g),ref:_,children:[(0,a.jsx)(`span`,{className:`hidden text-[#e9edef] dark:text-[#14181b]`,ref:C}),(0,a.jsx)(`div`,{"aria-hidden":`true`,className:`pointer-events-none absolute inset-0`,children:(0,a.jsx)(`canvas`,{className:`h-full w-full opacity-0 transition-opacity duration-700 ease-out`,ref:b})}),(0,a.jsxs)(`div`,{className:`relative flex min-h-[560px] flex-col items-center justify-center gap-6 px-6 py-16 text-center`,children:[(0,a.jsx)(`h2`,{className:`max-w-3xl text-balance font-semibold text-5xl tracking-[-0.045em] sm:text-7xl`,children:t}),n===void 0?(0,a.jsx)(E,{}):n]})]})}function E(){return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(`p`,{className:`max-w-md text-balance text-base text-zinc-700 leading-relaxed dark:text-zinc-300`,children:`Cabins two hours from the city, with a wood stove, a deep bath and no signal. Wipe the glass to look outside.`}),(0,a.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,a.jsx)(`a`,{className:`inline-flex h-10 items-center rounded-full bg-zinc-900 px-5 font-medium text-sm text-white transition-colors duration-150 hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200`,href:`#book`,children:`Find a weekend`}),(0,a.jsx)(`a`,{className:`inline-flex h-10 items-center rounded-full px-4 font-medium text-sm text-zinc-700 transition-colors duration-150 hover:bg-zinc-900/5 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-zinc-50`,href:`#cabins`,children:`See the cabins`})]})]})}function D(){return(0,a.jsx)(T,{})}export{D as default};