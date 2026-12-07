import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./use-reduced-motion-DW6ty6mW.js";var i=t(n(),1),a=/^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i;function o(e){let t=a.exec(e);return t?[1,2,3].map(e=>Number.parseInt(t[e]??`0`,16)/255):[0,0,0]}function s(e,t,n,r){return t+(e-t)*Math.exp(-r*n)}function c(e,t,n,r){for(let[i,a]of e.entries()){let e=t[i];if(e)for(let t=0;t<3;t+=1)a[t]=s(a[t]??0,e[t]??0,n,r)}}function l(e,t,n){return n<=0?0:((e+t)%n+n)%n}var u=`
attribute vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`,d=`
precision mediump float;

uniform vec2 uSize;
uniform vec2 uCenter;
uniform float uRadius;
uniform float uTime;
uniform float uDark;
uniform float uGlow;
uniform vec3 uA;
uniform vec3 uB;
uniform vec3 uC;

const float TAU = 6.2831853;

vec3 swirl(float k) {
  k = fract(k) * 3.0;
  return k < 1.0 ? mix(uA, uB, k) : k < 2.0 ? mix(uB, uC, k - 1.0) : mix(uC, uA, k - 2.0);
}

void main() {
  vec2 px = vec2(gl_FragCoord.x, uSize.y - gl_FragCoord.y);
  vec2 d = (px - uCenter) / uRadius;
  d.y *= 1.25;
  float r = length(d);
  float angle = atan(d.y, d.x) / TAU;
  float wobble = 0.06 * sin(angle * TAU * 3.0 + uTime * 1.3);
  float mask = exp(-pow(r * (1.0 + wobble), 2.0) * 1.6);
  vec3 color = swirl(angle + uTime * 0.12 + r * 0.35);

  if (uGlow > 0.5) {
    float alpha = min(1.0, mask * 1.2);
    gl_FragColor = vec4(color * alpha, alpha);
    return;
  }
  vec3 onLight = color * mask;
  vec3 onDark = mix(vec3(1.0), color, mask);
  gl_FragColor = vec4(mix(onLight, onDark, uDark), 1.0);
}
`,f=2,p=11,m=7;function h(e,t,n){let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:null):null}function g(e,t){let n=e.getContext(`webgl`,{alpha:t,antialias:!1,premultipliedAlpha:!0});if(!n)return null;let r=h(n,n.VERTEX_SHADER,u),i=h(n,n.FRAGMENT_SHADER,d),a=n.createProgram();if(!(r&&i&&a))return null;n.attachShader(a,r),n.attachShader(a,i),n.linkProgram(a),n.useProgram.bind(n)(a);let o=n.createBuffer();n.bindBuffer(n.ARRAY_BUFFER,o),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),n.STATIC_DRAW);let s=n.getAttribLocation(a,`aPosition`);n.enableVertexAttribArray(s),n.vertexAttribPointer(s,2,n.FLOAT,!1,0,0);let c=e=>n.getUniformLocation(a,e),l={a:c(`uA`),b:c(`uB`),c:c(`uC`),center:c(`uCenter`),dark:c(`uDark`),glow:c(`uGlow`),radius:c(`uRadius`),size:c(`uSize`),time:c(`uTime`)};return{dispose(){n.deleteProgram(a),n.deleteShader(r),n.deleteShader(i),n.deleteBuffer(o)},draw(r,i){let[a,o,s]=r.colors;n.uniform2f(l.size,e.width,e.height),n.uniform2f(l.center,r.x*i,r.y*i),n.uniform1f(l.radius,r.radius*i),n.uniform1f(l.time,r.time),n.uniform1f(l.dark,+!!r.dark),n.uniform1f(l.glow,+!!t),n.uniform3fv(l.a,a??[0,0,0]),n.uniform3fv(l.b,o??[0,0,0]),n.uniform3fv(l.c,s??[0,0,0]),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.drawArrays(n.TRIANGLES,0,3)},resize(t,r){e.width=t,e.height=r,n.viewport(0,0,t,r)}}}function _(e,t){let{blendRef:n,glowRef:r}=e,a=(0,i.useRef)(t);(0,i.useEffect)(()=>{a.current=t}),(0,i.useEffect)(()=>{let e=n.current,t=r.current,i=e?.parentElement;if(!(e&&t&&i))return;let l=g(e,!1),u=g(t,!0);if(!(l&&u))return;let d=1,h=()=>{d=Math.min(window.devicePixelRatio||1,f);let e=Math.max(1,Math.round(i.clientWidth*d)),t=Math.max(1,Math.round(i.clientHeight*d));u.resize(e,t),l.resize(e,t)};h();let _=new ResizeObserver(h);_.observe(i);let v=!0,y=new IntersectionObserver(([e])=>{v=e?.isIntersecting??!0});y.observe(i);let b=null,x=0,S=performance.now(),C=e=>{x=requestAnimationFrame(C);let t=Math.min(.05,(e-S)/1e3);S=e;let n=a.current;if(!(v&&n))return;b??={colors:n.palette.map(o),dark:n.dark,radius:n.radius,time:0,x:n.x,y:n.y};let r=n.reducedMotion?1:t,i=n.radius*(n.pressed?1.18:1);b.x=s(b.x,n.x,r,p),b.y=s(b.y,n.y,r,p),b.radius=s(b.radius,i,r,p),c(b.colors,n.palette.map(o),r,m),b.dark=n.dark,n.reducedMotion||(b.time+=t),u.draw(b,d),l.draw(b,d)};return x=requestAnimationFrame(C),()=>{cancelAnimationFrame(x),_.disconnect(),y.disconnect(),u.dispose(),l.dispose()}},[n,r])}var v=e();function y({activeId:e,blend:t=!0,className:n,dark:a=!1,items:o,label:s=`Shader tint`,onActiveChange:c,radius:u=1.3}){let[d,f]=(0,i.useState)(o[0]?.id),[p,m]=(0,i.useState)(!1),h=(0,i.useRef)(null),g=(0,i.useRef)(new Map),y=(0,i.useRef)(null),b=(0,i.useRef)(null),x=!!r(),S=o.find(({id:t})=>t===(e??d))??o[0],[C,w]=(0,i.useState)(),T=S?.id;(0,i.useLayoutEffect)(()=>{let e=h.current,t=T?g.current.get(T):void 0;if(!(t&&e))return;let n=()=>w({width:t.offsetWidth,x:t.offsetLeft+t.offsetWidth/2,y:t.offsetTop+t.offsetHeight/2});n();let r=new ResizeObserver(n);r.observe(e),r.observe(t);for(let{id:e}of o){let n=g.current.get(e);n&&n!==t&&r.observe(n)}return()=>r.disconnect()},[T,o]),_({blendRef:b,glowRef:y},S&&C?{dark:a,palette:S.palette,pressed:p,radius:C.width*1.15*u,reducedMotion:x,x:C.x,y:C.y}:null);let E=e=>{T!==e&&(f(e),c?.(e))},D=(e,t)=>{if(e.key!==`ArrowLeft`&&e.key!==`ArrowRight`)return;e.preventDefault();let n=o[l(t,e.key===`ArrowLeft`?-1:1,o.length)];n&&g.current.get(n.id)?.focus()},O=a?`darken`:`lighten`;return(0,v.jsxs)(`fieldset`,{className:n,children:[(0,v.jsx)(`legend`,{className:`sr-only`,children:s}),(0,v.jsxs)(`div`,{className:`relative isolate flex flex-wrap justify-center gap-3 overflow-hidden rounded-3xl bg-[var(--color-smooth-200,oklch(0.955_0_0))] p-3 ring-1 ring-foreground/8 sm:gap-6 sm:p-6`,ref:h,children:[(0,v.jsx)(`canvas`,{className:`pointer-events-none absolute inset-0 size-full`,inert:!0,ref:y}),o.map(({id:e,label:t,mark:n},r)=>(0,v.jsx)(`button`,{"aria-label":t,"aria-pressed":e===T,className:`smooth-focus-ring relative grid size-12 shrink-0 touch-manipulation select-none place-items-center rounded-full bg-background outline-none ring-1 ring-foreground/8 transition-transform active:scale-[0.97] motion-reduce:transform-none motion-reduce:transition-none sm:size-14`,onClick:()=>E(e),onFocus:()=>E(e),onKeyDown:e=>D(e,r),onPointerCancel:()=>m(!1),onPointerDown:()=>m(!0),onPointerEnter:t=>{t.pointerType===`mouse`&&E(e)},onPointerLeave:()=>m(!1),onPointerUp:()=>m(!1),ref:t=>{t?g.current.set(e,t):g.current.delete(e)},type:`button`,children:(0,v.jsx)(`span`,{className:`grid size-8 place-items-center [&>svg]:size-full`,children:n})},e)),(0,v.jsx)(`canvas`,{className:`pointer-events-none absolute inset-0 size-full`,inert:!0,ref:b,style:{mixBlendMode:t?O:`normal`}})]})]})}var b=({letter:e})=>(0,v.jsx)(`span`,{className:`grid size-6 place-items-center rounded-md bg-foreground text-[11px] font-bold text-background`,children:e}),x=[{id:`sunset`,label:`Sunset`,mark:(0,v.jsx)(b,{letter:`S`}),palette:[`#ff7a59`,`#ff4fa3`,`#8b5cf6`]},{id:`ember`,label:`Ember`,mark:(0,v.jsx)(b,{letter:`E`}),palette:[`#ffb020`,`#ff5a36`,`#e0368a`]},{id:`tide`,label:`Tide`,mark:(0,v.jsx)(b,{letter:`T`}),palette:[`#335cff`,`#3fb6ff`,`#7c5cff`]},{id:`meadow`,label:`Meadow`,mark:(0,v.jsx)(b,{letter:`M`}),palette:[`#2fd5a0`,`#9be15d`,`#3aa0ff`]}];function S(){let e=()=>{let e=document.documentElement.getAttribute(`data-theme`);return e?e===`dark`:window.matchMedia(`(prefers-color-scheme: dark)`).matches},[t,n]=(0,i.useState)(e);return(0,i.useEffect)(()=>{let t=new MutationObserver(()=>n(e()));return t.observe(document.documentElement,{attributeFilter:[`data-theme`],attributes:!0}),()=>t.disconnect()},[]),t}function C(){let e=S();return(0,v.jsx)(`div`,{className:`smooth-scope grid min-h-56 place-items-center px-4`,children:(0,v.jsx)(y,{dark:e,items:x})})}export{C as default};