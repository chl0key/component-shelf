import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";import{t as i}from"./use-reduced-motion-DW6ty6mW.js";var a=t(n(),1),o=e(),s=760,c=.48,l=2,u=`attribute vec2 a; void main(){ gl_Position = vec4(a, 0.0, 1.0); }`,d=`
precision mediump float;
uniform vec2 uRes;
uniform float uTime;
uniform float uProgress;
uniform float uAlpha;
#define PI 3.14159265359

float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

void main(){
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 aspect = vec2(uRes.x / uRes.y, 1.0);
  vec2 p = (uv - 0.5) * aspect;
  float r = length(p);
  float a = atan(p.y, p.x);

  float progress = smoothstep(0.0, 1.0, uProgress);
  float radius = mix(0.05, 0.82, progress);
  float apertureNoise = sin(a * 8.0 + uTime * 0.9) * 0.018 + sin(a * 17.0 - uTime * 0.6) * 0.006;
  float d = r - radius - apertureNoise;

  float exitFade = smoothstep(0.94, 0.58, progress);
  float ring = exp(-d * d * 210.0) * exitFade;
  float innerGlow = smoothstep(radius + 0.18, radius - 0.02, r) * smoothstep(0.0, 0.34, progress) * exitFade;
  float outerFeather = smoothstep(radius + 0.22, radius - 0.04, r) * exitFade * 0.55;
  float grain = hash(floor(uv * uRes / 3.0) + floor(uTime * 18.0)) * 0.045;

  vec3 champagne = vec3(1.0, 0.82, 0.56);
  vec3 rose = vec3(1.0, 0.34, 0.62);
  vec3 cyan = vec3(0.62, 0.92, 1.0);
  vec3 color = mix(champagne, rose, smoothstep(-0.4, 0.4, sin(a * 2.0 + uTime * 0.7)));
  color = mix(color, cyan, ring * 0.38 + smoothstep(0.74, 1.0, progress) * 0.18);

  float highlight = ring * (0.82 + grain) + innerGlow * 0.18 + outerFeather * 0.08;
  float alpha = clamp(highlight * uAlpha, 0.0, 0.88);
  gl_FragColor = vec4(color * alpha + vec3(1.0) * ring * 0.22 * uAlpha, alpha);
}
`,f=new Float32Array([-1,-1,1,-1,-1,1,1,1]),p=e=>Math.max(0,Math.min(1,e)),m=e=>1-(1-e)**3,h=e=>e<.5?4*e**3:1-(-2*e+2)**3/2,g=(e,t,n)=>{let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null},_=(e,t)=>{let n=e.getBoundingClientRect(),r=Math.min(window.devicePixelRatio||1,l),i=Math.max(1,Math.round(n.width*r)),a=Math.max(1,Math.round(n.height*r));(e.width!==i||e.height!==a)&&(e.width=i,e.height=a),t.viewport(0,0,i,a)},v=e=>{let t=e.getContext(`webgl`,{alpha:!0,antialias:!1,premultipliedAlpha:!0});if(!t)return null;let n=g(t,t.VERTEX_SHADER,u),r=g(t,t.FRAGMENT_SHADER,d),i=t.createProgram();if(!(n&&r&&i))return null;if(t.attachShader(i,n),t.attachShader(i,r),t.linkProgram(i),t.deleteShader(n),t.deleteShader(r),!t.getProgramParameter(i,t.LINK_STATUS))return t.deleteProgram(i),null;t.useProgram(i);let a=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,a),t.bufferData(t.ARRAY_BUFFER,f,t.STATIC_DRAW);let o=t.getAttribLocation(i,`a`);t.enableVertexAttribArray(o),t.vertexAttribPointer(o,2,t.FLOAT,!1,0,0),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA);let s=t.getUniformLocation(i,`uRes`),c=t.getUniformLocation(i,`uTime`),l=t.getUniformLocation(i,`uProgress`),m=t.getUniformLocation(i,`uAlpha`),h=performance.now(),v=0,y=0,b=0,x=!1,S=()=>{x||(_(e,t),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.uniform2f(s,e.width,e.height),t.uniform1f(c,(performance.now()-h)/1e3),t.uniform1f(l,v),t.uniform1f(m,y),t.drawArrays(t.TRIANGLE_STRIP,0,4),b=requestAnimationFrame(S))};return b=requestAnimationFrame(S),{destroy:()=>{x=!0,cancelAnimationFrame(b),t.clear(t.COLOR_BUFFER_BIT),a&&t.deleteBuffer(a),t.deleteProgram(i)},getProgress:()=>v,setAlpha:e=>{y=p(e)},setProgress:e=>{v=p(e)}}},y=(e,t,n,r)=>{let i=0,a=!1,o=!1,s=performance.now();e.setAlpha(1);let l=()=>{if(a)return;let u=p((performance.now()-s)/t),d=m(u);if(e.setProgress(d),o||d<c||(o=!0,n()),u<1){i=requestAnimationFrame(l);return}o||n();let f=performance.now(),g=()=>{if(a)return;let t=p((performance.now()-f)/70);e.setAlpha(1-h(t)),t<1?i=requestAnimationFrame(g):(e.setAlpha(0),e.setProgress(0),r())};i=requestAnimationFrame(g)};return i=requestAnimationFrame(l),{cancel:()=>{a=!0,cancelAnimationFrame(i)}}},b=({children:e,className:t,duration:n=s,onRest:c,transitionKey:l})=>{let u=i(),d=(0,a.useRef)(null),f=(0,a.useRef)(null),p=(0,a.useRef)(null),m=(0,a.useRef)(l),[h,g]=(0,a.useState)(e),[_,b]=(0,a.useState)(!1);return(0,a.useEffect)(()=>{let e=d.current;if(!e)return;let t=v(e);return f.current=t,()=>{p.current?.cancel(),t?.destroy(),f.current=null}},[]),(0,a.useEffect)(()=>{if(m.current===l){g(e);return}if(m.current=l,p.current?.cancel(),u){g(e),b(!1),c?.();return}let t=f.current;t?(b(!0),p.current=y(t,n,()=>g(e),()=>{b(!1),p.current=null,c?.()})):(g(e),c?.())},[e,n,c,u,l]),(0,o.jsxs)(`div`,{className:r(`relative isolate overflow-hidden rounded-2xl bg-background text-foreground`,t),"data-transitioning":_?`true`:`false`,children:[(0,o.jsx)(`div`,{className:`relative z-0`,children:h}),(0,o.jsx)(`canvas`,{className:r(`pointer-events-none absolute inset-0 z-10 h-full w-full transition-opacity duration-75`,_&&!u?`opacity-100`:`opacity-0`),ref:d})]})},x=(e,t)=>`data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${e}"/><stop offset="1" stop-color="${t}"/></linearGradient></defs><rect width="320" height="200" fill="url(#g)"/><circle cx="230" cy="70" r="38" fill="white" fill-opacity="0.35"/><path d="M0 200 L110 110 L190 170 L250 125 L320 180 L320 200 Z" fill="black" fill-opacity="0.18"/></svg>`)}`,S=[x(`#f97316`,`#fde68a`),x(`#0ea5e9`,`#a7f3d0`),x(`#8b5cf6`,`#f9a8d4`)];function C(){let[e,t]=(0,a.useState)(0);return(0,o.jsxs)(`div`,{className:`smooth-scope flex w-[320px] flex-col items-center gap-3`,children:[(0,o.jsx)(b,{className:`w-full overflow-hidden rounded-xl bg-muted`,transitionKey:e,children:(0,o.jsx)(`img`,{alt:`Gradient tile ${e%S.length+1}`,className:`block aspect-[16/10] w-full object-cover`,src:S[e%S.length]})}),(0,o.jsx)(`button`,{className:`rounded-full border border-border px-3 py-1 text-xs text-foreground hover:bg-muted`,onClick:()=>t(e=>e+1),type:`button`,children:`Next image`})]})}export{C as default};