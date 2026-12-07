import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";var i=t(n(),1),a=e(),o=128,s=512,c=20,l=.35,u=1.2,d=22,f=.06,p=1200,m=5e3,h=5200,g=.0018,_=.0035,v=`#version 300 es
in vec2 aPos;
out vec2 vUv;
out vec2 vL;
out vec2 vR;
out vec2 vT;
out vec2 vB;
uniform vec2 texel;
void main() {
  vUv = aPos * 0.5 + 0.5;
  vL = vUv - vec2(texel.x, 0.0);
  vR = vUv + vec2(texel.x, 0.0);
  vT = vUv + vec2(0.0, texel.y);
  vB = vUv - vec2(0.0, texel.y);
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,y=`#version 300 es
precision highp float;
precision highp sampler2D;
in vec2 vUv;
in vec2 vL;
in vec2 vR;
in vec2 vT;
in vec2 vB;
out vec4 o;
`,b={splat:`${y}
uniform sampler2D uTarget;
uniform float aspect;
uniform vec3 color;
uniform vec2 point;
uniform float radius;
void main() {
  vec2 p = vUv - point;
  p.x *= aspect;
  vec3 s = exp(-dot(p, p) / radius) * color;
  o = vec4(texture(uTarget, vUv).xyz + s, 1.0);
}`,advect:`${y}
uniform sampler2D uVelocity;
uniform sampler2D uSource;
uniform vec2 simTexel;
uniform float dt;
uniform float fade;
void main() {
  vec2 coord = vUv - dt * texture(uVelocity, vUv).xy * simTexel;
  o = texture(uSource, coord) / (1.0 + fade * dt);
}`,divergence:`${y}
uniform sampler2D uVelocity;
void main() {
  float l = texture(uVelocity, vL).x;
  float r = texture(uVelocity, vR).x;
  float t = texture(uVelocity, vT).y;
  float b = texture(uVelocity, vB).y;
  vec2 c = texture(uVelocity, vUv).xy;
  if (vL.x < 0.0) { l = -c.x; }
  if (vR.x > 1.0) { r = -c.x; }
  if (vT.y > 1.0) { t = -c.y; }
  if (vB.y < 0.0) { b = -c.y; }
  o = vec4(0.5 * (r - l + t - b), 0.0, 0.0, 1.0);
}`,curl:`${y}
uniform sampler2D uVelocity;
void main() {
  float l = texture(uVelocity, vL).y;
  float r = texture(uVelocity, vR).y;
  float t = texture(uVelocity, vT).x;
  float b = texture(uVelocity, vB).x;
  o = vec4(0.5 * (r - l - t + b), 0.0, 0.0, 1.0);
}`,vorticity:`${y}
uniform sampler2D uVelocity;
uniform sampler2D uCurl;
uniform float curl;
uniform float dt;
void main() {
  float l = texture(uCurl, vL).x;
  float r = texture(uCurl, vR).x;
  float t = texture(uCurl, vT).x;
  float b = texture(uCurl, vB).x;
  float c = texture(uCurl, vUv).x;
  vec2 force = 0.5 * vec2(abs(t) - abs(b), abs(r) - abs(l));
  force /= length(force) + 0.0001;
  force *= curl * c;
  force.y *= -1.0;
  vec2 v = texture(uVelocity, vUv).xy + force * dt;
  o = vec4(clamp(v, -1000.0, 1000.0), 0.0, 1.0);
}`,pressure:`${y}
uniform sampler2D uPressure;
uniform sampler2D uDivergence;
void main() {
  float l = texture(uPressure, vL).x;
  float r = texture(uPressure, vR).x;
  float t = texture(uPressure, vT).x;
  float b = texture(uPressure, vB).x;
  float d = texture(uDivergence, vUv).x;
  o = vec4((l + r + b + t - d) * 0.25, 0.0, 0.0, 1.0);
}`,gradient:`${y}
uniform sampler2D uPressure;
uniform sampler2D uVelocity;
void main() {
  float l = texture(uPressure, vL).x;
  float r = texture(uPressure, vR).x;
  float t = texture(uPressure, vT).x;
  float b = texture(uPressure, vB).x;
  vec2 v = texture(uVelocity, vUv).xy - vec2(r - l, t - b);
  o = vec4(v, 0.0, 1.0);
}`,scale:`${y}
uniform sampler2D uTarget;
uniform float value;
void main() {
  o = value * texture(uTarget, vUv);
}`,gather:`${y}
uniform sampler2D uDye;
uniform sampler2D uMask;
uniform float rate;
void main() {
  vec4 d = texture(uDye, vUv);
  float m = texture(uMask, vUv).r;
  o = vec4(mix(d.r, m, rate), d.g, 0.0, 1.0);
}`,display:`${y}
uniform sampler2D uDye;
uniform vec3 paper;
uniform vec3 ink;
uniform vec3 accent;
void main() {
  vec4 d = texture(uDye, vUv);
  // A soft knee, so thin washes stay pale and dense ink goes solid.
  float a = smoothstep(0.02, 0.85, d.r);
  float b = smoothstep(0.02, 0.85, d.g);
  vec3 c = mix(paper, ink, a);
  c = mix(c, accent, b * 0.92);
  o = vec4(c, 1.0);
}`};function x(e,t,n){let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null}function S(e,t,n){let r=x(e,e.FRAGMENT_SHADER,n),i=e.createProgram();if(!(r&&i)||(e.attachShader(i,t),e.attachShader(i,r),e.bindAttribLocation(i,0,`aPos`),e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS)))return null;let a={},o=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let t=0;t<o;t++){let n=e.getActiveUniform(i,t);n&&(a[n.name]=e.getUniformLocation(i,n.name))}return{program:i,uniforms:a}}function C(e,t){t.clearRect(0,0,1,1),t.fillStyle=e,t.fillRect(0,0,1,1);let[n,r,i]=t.getImageData(0,0,1,1).data;return[n/255,r/255,i/255]}function w(e){if(!e.getExtension(`EXT_color_buffer_float`))return null;e.getExtension(`OES_texture_float_linear`);let t=x(e,e.VERTEX_SHADER,v);if(!t)return null;let n={};for(let r of Object.keys(b)){let i=S(e,t,b[r]);if(!i)return null;n[r]=i}let r=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let i=[],a=[],f=(t,n,r,o)=>{let s=e.createTexture();e.bindTexture(e.TEXTURE_2D,s),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,r,t,n,0,o,e.HALF_FLOAT,null);let c=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,c),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,s,0),e.viewport(0,0,t,n),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT),i.push(s),a.push(c),{tex:s,fbo:c,w:t,h:n}},p=(e,t,n,r)=>{let i={read:f(e,t,n,r),write:f(e,t,n,r),swap:()=>{let e=i.read;i.read=i.write,i.write=e}};return i},m,h,g,_,y,C=1,w=e.createTexture();e.bindTexture(e.TEXTURE_2D,w),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,e.R8,1,1,0,e.RED,e.UNSIGNED_BYTE,new Uint8Array([0]));let T=()=>{for(let t of i)e.deleteTexture(t);for(let t of a)e.deleteFramebuffer(t);i.length=0,a.length=0},E=e=>C>=1?[Math.round(e*C),e]:[e,Math.round(e/C)],D=0,O=(t,r)=>{let i=n[t];return e.useProgram(i.program),e.uniform2f(i.uniforms.texel,r[0],r[1]),D=0,i},k=(t,n,r)=>{e.activeTexture(e.TEXTURE0+D),e.bindTexture(e.TEXTURE_2D,r),e.uniform1i(t.uniforms[n],D),D++},A=(t,n,r)=>{e.bindFramebuffer(e.FRAMEBUFFER,t?t.fbo:null),e.viewport(0,0,t?t.w:n??1,t?t.h:r??1),e.drawArrays(e.TRIANGLE_STRIP,0,4)},j=[1,1,1],M=[0,0,0],N=[0,0,0],P=1,F=1;return{resize(t,n){P=t,F=n,C=t/n,T();let[r,i]=E(o),[a,c]=E(s);m=p(r,i,e.RG16F,e.RG),g=p(r,i,e.R16F,e.RED),_=f(r,i,e.R16F,e.RED),y=f(r,i,e.R16F,e.RED),h=p(a,c,e.RGBA16F,e.RGBA)},setMask(t){e.bindTexture(e.TEXTURE_2D,w),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.texImage2D(e.TEXTURE_2D,0,e.R8,e.RED,e.UNSIGNED_BYTE,t),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1)},setColors(e,t,n){j=e,M=t,N=n},splat(t,n,r,i,a,o){let s=o*(C>1?C:1),c=O(`splat`,[1/m.read.w,1/m.read.h]);k(c,`uTarget`,m.read.tex),e.uniform1f(c.uniforms.aspect,C),e.uniform2f(c.uniforms.point,t,n),e.uniform3f(c.uniforms.color,r,i,0),e.uniform1f(c.uniforms.radius,s),A(m.write),m.swap(),(a[0]||a[1])&&(c=O(`splat`,[1/h.read.w,1/h.read.h]),k(c,`uTarget`,h.read.tex),e.uniform1f(c.uniforms.aspect,C),e.uniform2f(c.uniforms.point,t,n),e.uniform3f(c.uniforms.color,a[0],a[1],0),e.uniform1f(c.uniforms.radius,s),A(h.write),h.swap())},step(t,n){let r=[1/m.read.w,1/m.read.h],i=O(`curl`,r);k(i,`uVelocity`,m.read.tex),A(y),i=O(`vorticity`,r),k(i,`uVelocity`,m.read.tex),k(i,`uCurl`,y.tex),e.uniform1f(i.uniforms.curl,d),e.uniform1f(i.uniforms.dt,t),A(m.write),m.swap(),i=O(`divergence`,r),k(i,`uVelocity`,m.read.tex),A(_),i=O(`scale`,r),k(i,`uTarget`,g.read.tex),e.uniform1f(i.uniforms.value,.8),A(g.write),g.swap();for(let e=0;e<c;e++)i=O(`pressure`,r),k(i,`uPressure`,g.read.tex),k(i,`uDivergence`,_.tex),A(g.write),g.swap();i=O(`gradient`,r),k(i,`uPressure`,g.read.tex),k(i,`uVelocity`,m.read.tex),A(m.write),m.swap(),i=O(`advect`,r),k(i,`uVelocity`,m.read.tex),k(i,`uSource`,m.read.tex),e.uniform2f(i.uniforms.simTexel,r[0],r[1]),e.uniform1f(i.uniforms.dt,t),e.uniform1f(i.uniforms.fade,u),A(m.write),m.swap(),i=O(`advect`,[1/h.read.w,1/h.read.h]),k(i,`uVelocity`,m.read.tex),k(i,`uSource`,h.read.tex),e.uniform2f(i.uniforms.simTexel,r[0],r[1]),e.uniform1f(i.uniforms.dt,t),e.uniform1f(i.uniforms.fade,l),A(h.write),h.swap(),n>0&&(i=O(`scale`,r),k(i,`uTarget`,m.read.tex),e.uniform1f(i.uniforms.value,1-n),A(m.write),m.swap(),i=O(`gather`,[1/h.read.w,1/h.read.h]),k(i,`uDye`,h.read.tex),k(i,`uMask`,w),e.uniform1f(i.uniforms.rate,n),A(h.write),h.swap())},draw(){let t=O(`display`,[1/h.read.w,1/h.read.h]);k(t,`uDye`,h.read.tex),e.uniform3fv(t.uniforms.paper,j),e.uniform3fv(t.uniforms.ink,M),e.uniform3fv(t.uniforms.accent,N),A(null,P,F)},destroy(){T(),e.deleteTexture(w),e.deleteBuffer(r);for(let t of Object.values(n))e.deleteProgram(t.program);e.deleteShader(t)}}}function T(e,t){return{size:Math.max(44,Math.min(e*.13,t*.24,140)),center:t*.4}}function E(e,t,n,r,i){let a=s/Math.min(n,r);e.width=Math.round(n*a),e.height=Math.round(r*a);let o=e.getContext(`2d`);if(!o)return;let{size:c,center:l}=T(n,r);o.setTransform(a,0,0,a,0,0),o.fillStyle=`black`,o.fillRect(0,0,n,r),o.font=`650 ${c}px ${i}`,o.letterSpacing=`${-c*.045}px`,o.textAlign=`center`,o.textBaseline=`middle`,o.filter=`blur(${Math.max(1,c*.012)}px)`,o.fillStyle=`white`,o.fillText(t,n/2,l,n-32)}function D({text:e=`Write freely.`,accent:t,children:n,interactive:o=!0,className:s}){let c=(0,i.useRef)(null),l=(0,i.useRef)(null),u=(0,i.useRef)(null),d=(0,i.useRef)(null),[v,y]=(0,i.useState)(!1),[b,x]=(0,i.useState)(null);return(0,i.useEffect)(()=>{let n=c.current,r=l.current,i=r?.getContext(`webgl2`,{alpha:!1,antialias:!1,depth:!1,preserveDrawingBuffer:!1}),a=document.createElement(`canvas`).getContext(`2d`,{willReadFrequently:!0});if(!(n&&r&&a))return;let s=i?w(i):null;if(!s){y(!0);return}let v=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,b=document.createElement(`canvas`),S=0,D=0,O=0,k=0,A=!0,j=``,M=-1/0,N=performance.now(),P=performance.now(),F={x:0,y:0,on:!1,down:!1,moved:0},I=()=>{let e=getComputedStyle(u.current).color,n=getComputedStyle(d.current).color,r=`${e}|${n}|${t}`;if(r===j)return!1;j=r;let i=C(n,a);return s.setColors(C(e,a),i,t?C(t,a):i),!0},L=()=>{let t=n.getBoundingClientRect();if(S=t.width,D=t.height,S<2||D<2)return;let i=Math.min(window.devicePixelRatio||1,2);r.width=Math.round(S*i),r.height=Math.round(D*i),s.resize(r.width,r.height),E(b,e,S,D,getComputedStyle(n).fontFamily),s.setMask(b);let{size:a,center:o}=T(S,D);x(o+a*.62),s.step(1/60,+!!v),s.draw()},R=()=>{let{size:e,center:t}=T(S,D),n=1-t/D;for(let t=0;t<9;t++){let r=.2+.6*(t+Math.random()*.6)/9,i=(Math.random()-.5)*e*.6/D;s.splat(r,n+i,(Math.random()-.5)*320,(Math.random()-.5)*320,[.45,0],_*(.6+Math.random()))}},z=e=>{if(O=0,!A)return;let t=Math.min((e-(k||e-16))/1e3,1/30);k=e,(F.down||F.moved>e-100)&&(N=e);let n=e-M,r=0;n>p&&(r=f*Math.min(1,(n-p)/1500));let i=e-P;i<1500&&(r=Math.max(r,.012+i/1500*f)),s.step(t,r),s.draw(),(e-N<m||i<4e3)&&(O=requestAnimationFrame(z))},B=()=>{!O&&A&&!v&&(k=0,O=requestAnimationFrame(z))};I(),L(),r.style.opacity=`1`,v||(R(),B());let V=new ResizeObserver(()=>{let e=n.getBoundingClientRect();(Math.abs(e.width-S)>1||Math.abs(e.height-D)>1)&&(L(),N=performance.now(),M=-1/0,B())});V.observe(n);let H=!0,U=new IntersectionObserver(([e])=>{H=e.isIntersecting,A=H&&document.visibilityState===`visible`,B()});U.observe(n);let W=()=>{A=H&&document.visibilityState===`visible`,B()};document.addEventListener(`visibilitychange`,W);let G=window.setInterval(()=>{A&&I()&&!O&&s.draw()},500),K=e=>{let t=n.getBoundingClientRect();return{x:(e.clientX-t.left)/t.width,y:1-(e.clientY-t.top)/t.height}},q=e=>{let t=K(e);if(F.on){let e=t.x-F.x,n=t.y-F.y;(e||n)&&(s.splat(t.x,t.y,e*h,n*h,F.down?[0,.08]:[0,0],g),M=performance.now(),F.moved=M)}F.x=t.x,F.y=t.y,F.on=!0,B()},J=()=>{F.on=!1,F.down=!1},Y=e=>{if(e.target.closest(`a, button, input, textarea`))return;let t=K(e);F.down=!0,F.on=!0,F.x=t.x,F.y=t.y,s.splat(t.x,t.y,0,0,[0,.65],_);for(let e=0;e<8;e++){let n=e/8*Math.PI*2,r=.012;s.splat(t.x+Math.cos(n)*r*(D/S),t.y+Math.sin(n)*r,Math.cos(n)*420,Math.sin(n)*420,[0,0],g*.6)}M=performance.now(),N=M,B()},X=()=>{F.down=!1};return o&&!v&&(n.addEventListener(`pointermove`,q),n.addEventListener(`pointerleave`,J),n.addEventListener(`pointerdown`,Y),n.addEventListener(`pointerup`,X),n.addEventListener(`pointercancel`,X)),()=>{cancelAnimationFrame(O),V.disconnect(),U.disconnect(),document.removeEventListener(`visibilitychange`,W),window.clearInterval(G),n.removeEventListener(`pointermove`,q),n.removeEventListener(`pointerleave`,J),n.removeEventListener(`pointerdown`,Y),n.removeEventListener(`pointerup`,X),n.removeEventListener(`pointercancel`,X),s.destroy()}},[e,t,o]),(0,a.jsxs)(`div`,{className:r(`relative min-h-[560px] w-full touch-pan-y overflow-hidden bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100`,s),ref:c,children:[(0,a.jsx)(`span`,{className:`hidden text-white dark:text-zinc-950`,ref:u}),(0,a.jsx)(`span`,{className:`hidden text-zinc-900 dark:text-zinc-100`,ref:d}),(0,a.jsx)(`div`,{"aria-hidden":`true`,className:`pointer-events-none absolute inset-0`,children:(0,a.jsx)(`canvas`,{className:`h-full w-full opacity-0 transition-opacity duration-500 ease-out`,ref:l})}),(0,a.jsx)(`h2`,{className:r(v?`absolute inset-x-0 top-[40%] -translate-y-1/2 text-balance px-6 text-center font-semibold text-5xl tracking-tight sm:text-7xl`:`sr-only`),children:e}),(0,a.jsx)(`div`,{className:`pointer-events-none absolute inset-x-0 flex justify-center px-6`,style:{top:b??`62%`},children:n===void 0?(0,a.jsx)(O,{}):n})]})}function O(){return(0,a.jsxs)(`div`,{className:`flex max-w-md flex-col items-center gap-6 text-center`,children:[(0,a.jsx)(`p`,{className:`text-balance text-base text-zinc-500 leading-relaxed dark:text-zinc-400`,children:`A quiet page for first drafts. Nothing to set up, nothing to sync. Stir the ink and it settles back.`}),(0,a.jsxs)(`div`,{className:`pointer-events-auto flex items-center gap-2`,children:[(0,a.jsx)(`a`,{className:`inline-flex h-10 items-center rounded-full bg-zinc-900 px-5 font-medium text-sm text-white transition-colors duration-150 hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300`,href:`#start`,children:`Start writing`}),(0,a.jsx)(`a`,{className:`inline-flex h-10 items-center rounded-full px-4 font-medium text-sm text-zinc-600 transition-colors duration-150 hover:bg-zinc-900/5 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-zinc-100`,href:`#tour`,children:`See how it works`})]})]})}function k(){return(0,a.jsx)(D,{})}export{k as default};