import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";import{t as i}from"./use-reduced-motion-DW6ty6mW.js";var a=t(n(),1),o=e(),s=1040,c=.5,l=2,u=`attribute vec2 a; void main(){ gl_Position = vec4(a, 0.0, 1.0); }`,d=`
precision mediump float;
uniform vec2 uRes;
uniform float uTime;
uniform float uProgress;
uniform float uAlpha;
#define PI 3.14159265359

float hash(vec2 p){ return fract(sin(dot(p, vec2(41.0, 289.0))) * 45758.5453); }
float noise(vec2 p){
  vec2 i = floor(p);
  vec2 f = fract(p);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
}

void main(){
  vec2 uv = gl_FragCoord.xy / uRes;
  float p = smoothstep(0.0, 1.0, uProgress);
  float field = uv.x * 0.62 + uv.y * 0.38;
  float n = noise(uv * 10.0 + vec2(uTime * 0.28, -uTime * 0.18));
  float wave = sin((uv.y + n * 0.12) * 28.0 + uTime * 2.2) * 0.018;
  float front = p * 1.42 - 0.2;
  float d = field + wave - front;

  float curtain = exp(-d * d * 34.0);
  float softGrain = noise(uv * 34.0 + uTime * 0.18) * 0.055;
  float chroma = exp(-(d + 0.045) * (d + 0.045) * 52.0) + exp(-(d - 0.045) * (d - 0.045) * 52.0);
  float exitFade = smoothstep(1.0, 0.74, p);
  float entryFade = smoothstep(0.0, 0.16, p);

  vec3 brandPink = vec3(1.0, 0.32, 0.64);
  vec3 champagne = vec3(1.0, 0.82, 0.56);
  vec3 seafoam = vec3(0.52, 0.90, 0.78);
  vec3 porcelain = vec3(1.0, 0.97, 0.90);
  vec3 color = mix(brandPink, champagne, smoothstep(-0.18, 0.18, sin((uv.y + n) * PI * 2.0)));
  color = mix(color, seafoam, smoothstep(0.2, 1.0, chroma) * 0.34);
  color = mix(color, porcelain, 0.16);

  float alpha = (curtain * 0.72 + chroma * 0.18 + softGrain * curtain) * entryFade * exitFade * uAlpha;
  gl_FragColor = vec4(color * alpha, clamp(alpha, 0.0, 0.86));
}
`,f=new Float32Array([-1,-1,1,-1,-1,1,1,1]),p=e=>Math.max(0,Math.min(1,e)),m=e=>1-(1-e)**4,h=e=>e<.5?4*e**3:1-(-2*e+2)**3/2,g=(e,t,n)=>{let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null},_=(e,t)=>{let n=e.getBoundingClientRect(),r=Math.min(window.devicePixelRatio||1,l),i=Math.max(1,Math.round(n.width*r)),a=Math.max(1,Math.round(n.height*r));(e.width!==i||e.height!==a)&&(e.width=i,e.height=a),t.viewport(0,0,i,a)},v=e=>{let t=e.getContext(`webgl`,{alpha:!0,antialias:!1,premultipliedAlpha:!0});if(!t)return null;let n=g(t,t.VERTEX_SHADER,u),r=g(t,t.FRAGMENT_SHADER,d),i=t.createProgram();if(!(n&&r&&i))return null;if(t.attachShader(i,n),t.attachShader(i,r),t.linkProgram(i),t.deleteShader(n),t.deleteShader(r),!t.getProgramParameter(i,t.LINK_STATUS))return t.deleteProgram(i),null;t.useProgram(i);let a=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,a),t.bufferData(t.ARRAY_BUFFER,f,t.STATIC_DRAW);let o=t.getAttribLocation(i,`a`);t.enableVertexAttribArray(o),t.vertexAttribPointer(o,2,t.FLOAT,!1,0,0),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA);let s=t.getUniformLocation(i,`uRes`),c=t.getUniformLocation(i,`uTime`),l=t.getUniformLocation(i,`uProgress`),m=t.getUniformLocation(i,`uAlpha`),h=performance.now(),v=0,y=0,b=0,x=!1,S=()=>{x||(_(e,t),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.uniform2f(s,e.width,e.height),t.uniform1f(c,(performance.now()-h)/1e3),t.uniform1f(l,v),t.uniform1f(m,y),t.drawArrays(t.TRIANGLE_STRIP,0,4),b=requestAnimationFrame(S))};return b=requestAnimationFrame(S),{destroy:()=>{x=!0,cancelAnimationFrame(b),t.clear(t.COLOR_BUFFER_BIT),a&&t.deleteBuffer(a),t.deleteProgram(i)},setAlpha:e=>{y=p(e)},setProgress:e=>{v=p(e)}}},y=(e,t,n,r)=>{let i=0,a=!1,o=!1,s=performance.now();e.setAlpha(1);let l=()=>{if(a)return;let u=p((performance.now()-s)/t),d=m(u);if(e.setProgress(d),o||d<c||(o=!0,n()),u<1){i=requestAnimationFrame(l);return}o||n();let f=performance.now(),g=()=>{if(a)return;let t=p((performance.now()-f)/90);e.setAlpha(1-h(t)),t<1?i=requestAnimationFrame(g):(e.setAlpha(0),e.setProgress(0),r())};i=requestAnimationFrame(g)};return i=requestAnimationFrame(l),{cancel:()=>{a=!0,cancelAnimationFrame(i)}}},b=({children:e,className:t,duration:n=s,onRest:c,transitionKey:l})=>{let u=i(),d=(0,a.useRef)(null),f=(0,a.useRef)(null),p=(0,a.useRef)(null),m=(0,a.useRef)(l),[h,g]=(0,a.useState)(e),[_,b]=(0,a.useState)(!1);return(0,a.useEffect)(()=>{let e=d.current;if(!e)return;let t=v(e);return f.current=t,()=>{p.current?.cancel(),t?.destroy(),f.current=null}},[]),(0,a.useEffect)(()=>{if(m.current===l){g(e);return}if(m.current=l,p.current?.cancel(),u){g(e),b(!1),c?.();return}let t=f.current;t?(b(!0),p.current=y(t,n,()=>g(e),()=>{b(!1),p.current=null,c?.()})):(g(e),c?.())},[e,n,c,u,l]),(0,o.jsxs)(`div`,{className:r(`relative isolate overflow-hidden rounded-2xl bg-background text-foreground`,t),"data-transitioning":_?`true`:`false`,children:[(0,o.jsx)(`div`,{className:`relative z-0`,children:h}),(0,o.jsx)(`canvas`,{className:r(`pointer-events-none absolute inset-0 z-10 h-full w-full transition-opacity duration-75`,_&&!u?`opacity-100`:`opacity-0`),ref:d})]})},x=(e,t)=>`data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${e}"/><stop offset="1" stop-color="${t}"/></linearGradient></defs><rect width="320" height="200" fill="url(#g)"/><circle cx="230" cy="70" r="38" fill="white" fill-opacity="0.35"/><path d="M0 200 L110 110 L190 170 L250 125 L320 180 L320 200 Z" fill="black" fill-opacity="0.18"/></svg>`)}`,S=[x(`#f97316`,`#fde68a`),x(`#0ea5e9`,`#a7f3d0`),x(`#8b5cf6`,`#f9a8d4`)];function C(){let[e,t]=(0,a.useState)(0);return(0,o.jsxs)(`div`,{className:`smooth-scope flex w-[320px] flex-col items-center gap-3`,children:[(0,o.jsx)(b,{className:`w-full overflow-hidden rounded-xl bg-muted`,transitionKey:e,children:(0,o.jsx)(`img`,{alt:`Gradient tile ${e%S.length+1}`,className:`block aspect-[16/10] w-full object-cover`,src:S[e%S.length]})}),(0,o.jsx)(`button`,{className:`rounded-full border border-border px-3 py-1 text-xs text-foreground hover:bg-muted`,onClick:()=>t(e=>e+1),type:`button`,children:`Next image`})]})}export{C as default};