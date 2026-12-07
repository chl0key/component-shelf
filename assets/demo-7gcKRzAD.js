import{t as e}from"./utils-Bf1by-XQ.js";import{t}from"./use-reduced-motion-DW6ty6mW.js";import{At as n,It as r,Nt as i}from"./index-DlHoi3o8.js";var a=r(i(),1),o=n(),s=1,c=1,l=2,u=1e3,d=.05,f=.08,p=2,m=.5,h=9,g=100,_=18,v=`300% 100%`,y=.5,b={chrome:0,gold:1,mercury:2,oil:3},x={chrome:`conic-gradient(from 210deg at 50% 50%, #0b0d10, #8f9aa8, #e9eef5, #6f7b8c, #cfd7e2, #14181d, #b9c3cf, #0b0d10)`,gold:`conic-gradient(from 210deg at 50% 50%, #3a2708, #b3832a, #f6dd8f, #8a5f16, #ffeeb5, #2a1c05, #d9a842, #3a2708)`,mercury:`conic-gradient(from 200deg at 50% 50%, #10141a, #7f8b99, #dbe4ee, #55606d, #ffffff, #1b2028, #a6b2c0, #10141a)`,oil:`conic-gradient(from 190deg at 50% 50%, #1b1035, #3f7fd6, #38d0c0, #b9e05f, #f2a03d, #e0509b, #6b3fd6, #1b1035)`},S={chrome:`linear-gradient(100deg, #4a545f 0%, #e9eef5 16%, #8f9aa8 32%, #ffffff 46%, #6f7b8c 62%, #dfe6ef 78%, #3c454f 100%)`,gold:`linear-gradient(100deg, #7a5410 0%, #f6dd8f 16%, #b3832a 32%, #fff6d0 46%, #8a5f16 62%, #edc862 78%, #6a460b 100%)`,mercury:`linear-gradient(100deg, #55606d 0%, #dbe4ee 16%, #8f9aa8 32%, #ffffff 46%, #6b7684 62%, #cfd9e5 78%, #454f5b 100%)`,oil:`linear-gradient(100deg, #3f7fd6 0%, #38d0c0 16%, #b9e05f 32%, #f2a03d 46%, #e0509b 62%, #6b3fd6 78%, #3f7fd6 100%)`},C=`#version 300 es
in vec2 a;
void main(){ gl_Position = vec4(a, 0.0, 1.0); }`,w=`#version 300 es
precision highp float;
out vec4 fragColor;
uniform vec2 uRes;
uniform float uTime;
uniform float uDistortion;
uniform float uVariant;
uniform vec2 uPointer;

float hash(vec2 p){
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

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

float fbm(vec2 p){
  float value = 0.0;
  float amplitude = 0.5;
  mat2 turn = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 4; i++){
    value += amplitude * noise(p);
    p = turn * p;
    amplitude *= 0.5;
  }
  return value;
}

void main(){
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 aspect = vec2(uRes.x / uRes.y, 1.0);
  vec2 p = (uv - 0.5) * aspect * 2.2;
  vec2 push = uPointer * 0.55;
  float warp = clamp(uDistortion, 0.0, 3.0);

  vec2 q = vec2(fbm(p + push), fbm(p + vec2(5.2, 1.3) - push));
  vec2 flow = p + warp * 3.2 * q;
  vec2 r = vec2(
    fbm(flow + vec2(1.7, 9.2) + uTime * 0.17),
    fbm(flow + vec2(8.3, 2.8) - uTime * 0.13)
  );

  vec2 base = p + warp * 2.8 * r;
  float eps = 0.006;
  float h = fbm(base);
  float hx = fbm(base + vec2(eps, 0.0));
  float hy = fbm(base + vec2(0.0, eps));
  vec3 n = normalize(vec3((h - hx) / eps * 0.05, (h - hy) / eps * 0.05, 1.0));

  vec3 view = normalize(vec3((uv - 0.5) * aspect, 1.0));
  vec3 refl = reflect(view, n);
  float f = clamp(refl.y * 0.5 + 0.5, 0.0, 1.0);
  float sideways = clamp(refl.x * 0.5 + 0.5, 0.0, 1.0);

  vec3 lo = vec3(0.04, 0.05, 0.07);
  vec3 hi = vec3(0.90, 0.94, 0.99);
  vec3 tint = vec3(0.58, 0.68, 0.85);

  if (uVariant > 0.5 && uVariant < 1.5) {
    lo = vec3(0.16, 0.10, 0.02);
    hi = vec3(1.00, 0.90, 0.62);
    tint = vec3(0.82, 0.58, 0.14);
  } else if (uVariant > 1.5 && uVariant < 2.5) {
    lo = vec3(0.06, 0.08, 0.10);
    hi = vec3(1.00, 1.00, 1.00);
    tint = vec3(0.50, 0.58, 0.68);
  } else if (uVariant > 2.5) {
    lo = vec3(0.05, 0.03, 0.14);
    hi = vec3(0.85, 0.92, 1.00);
    tint = vec3(0.35, 0.55, 0.90);
  }

  vec3 col = mix(lo, hi, smoothstep(0.04, 0.96, f));
  col = mix(col, tint, pow(sideways, 2.0) * 0.55);

  float spec = pow(max(dot(n, normalize(vec3(0.35, 0.75, 0.55))), 0.0), 42.0);
  float fresnel = pow(1.0 - clamp(n.z, 0.0, 1.0), 3.0);
  col += spec * 0.85 + fresnel * 0.20;

  if (uVariant > 2.5) {
    vec3 sheen = 0.5 + 0.5 * cos(6.28318 * (f + h * 0.75 + vec3(0.0, 0.33, 0.67)));
    col = mix(col, sheen, 0.72);
  }

  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`,T=new Float32Array([-1,-1,1,-1,-1,1,1,1]),E=(e,t,n)=>{let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null},D=(e,t)=>{let n=e.getBoundingClientRect(),r=Math.min(window.devicePixelRatio||1,l),i=Math.max(1,Math.round(n.width*r)),a=Math.max(1,Math.round(n.height*r));(e.width!==i||e.height!==a)&&(e.width=i,e.height=a),t.viewport(0,0,i,a)},O=(e,t,n,r)=>{let i=e.getContext(`webgl2`,{alpha:!1,antialias:!1,powerPreference:`low-power`});if(!i)return null;let a=E(i,i.VERTEX_SHADER,C),o=E(i,i.FRAGMENT_SHADER,w),s=i.createProgram();if(!(a&&o&&s))return null;if(i.attachShader(s,a),i.attachShader(s,o),i.linkProgram(s),i.deleteShader(a),i.deleteShader(o),!i.getProgramParameter(s,i.LINK_STATUS))return i.deleteProgram(s),null;i.useProgram(s);let c=i.createBuffer();i.bindBuffer(i.ARRAY_BUFFER,c),i.bufferData(i.ARRAY_BUFFER,T,i.STATIC_DRAW);let l=i.getAttribLocation(s,`a`);i.enableVertexAttribArray(l),i.vertexAttribPointer(l,2,i.FLOAT,!1,0,0);let p=i.getUniformLocation(s,`uRes`),m=i.getUniformLocation(s,`uTime`),h=i.getUniformLocation(s,`uDistortion`),g=i.getUniformLocation(s,`uVariant`),_=i.getUniformLocation(s,`uPointer`),v=t,y=n,x=r,S=0,O=performance.now(),k=0,A=!1,j=!1,M=0,N=0,P=0,F=0,I=()=>{D(e,i),i.uniform2f(p,e.width,e.height),i.uniform1f(m,S),i.uniform1f(h,x),i.uniform1f(g,b[v]),i.uniform2f(_,M,N),i.drawArrays(i.TRIANGLE_STRIP,0,4)},L=()=>{if(j)return;let e=performance.now(),t=Math.min((e-O)/u,d);O=e,S+=t*y,M+=(P-M)*f,N+=(F-N)*f,I(),k=requestAnimationFrame(L)};return I(),{destroy:()=>{j=!0,cancelAnimationFrame(k),c&&i.deleteBuffer(c),i.deleteProgram(s),i.getExtension(`WEBGL_lose_context`)?.loseContext()},setDistortion:e=>{x=e},setPointer:(e,t)=>{P=e,F=t},setRunning:e=>{j||e===A||(A=e,A?(O=performance.now(),k=requestAnimationFrame(L)):(cancelAnimationFrame(k),I()))},setSpeed:e=>{y=e},setVariant:e=>{v=e}}},k=({children:n,className:r,distortion:i=c,maskText:l=!1,paused:d=!1,pointerInfluence:f=!0,speed:b=s,variant:C=`chrome`})=>{let w=t(),T=(0,a.useRef)(null),E=(0,a.useRef)(null),D=(0,a.useRef)(null),k=(0,a.useRef)(null),A=(0,a.useRef)({x:0,y:0}),[j,M]=(0,a.useState)(!0),[N,P]=(0,a.useState)(!0),F=!(l||w)&&j,I=!(d||w)&&N;if((0,a.useEffect)(()=>{let e=T.current;if(!e)return;let t=new IntersectionObserver(e=>{for(let t of e)P(t.isIntersecting)});return t.observe(e),()=>t.disconnect()},[]),(0,a.useEffect)(()=>{if(!F)return;let e=E.current;if(!e)return;let t=O(e,C,b,i);if(!t)M(!1);else return k.current=t,()=>{t.destroy(),k.current=null}},[F]),(0,a.useEffect)(()=>{let e=k.current;e&&(e.setVariant(C),e.setSpeed(b),e.setDistortion(i))},[i,b,C]),(0,a.useEffect)(()=>{k.current?.setRunning(I)},[I]),(0,a.useEffect)(()=>{let e=T.current;if(!(e&&f)||w||!window.matchMedia(`(hover: hover) and (pointer: fine)`).matches)return;let t=t=>{let n=e.getBoundingClientRect(),r=((t.clientX-n.left)/n.width-m)*p,i=(m-(t.clientY-n.top)/n.height)*p;A.current={x:r,y:i},k.current?.setPointer(r,i)},n=()=>{A.current={x:0,y:0},k.current?.setPointer(0,0)};return e.addEventListener(`pointermove`,t),e.addEventListener(`pointerleave`,n),()=>{e.removeEventListener(`pointermove`,t),e.removeEventListener(`pointerleave`,n)}},[f,w]),(0,a.useEffect)(()=>{let e=D.current;if(!(l&&e)||w||d||!N)return;let t=0,n=performance.now(),r=()=>{let i=(performance.now()-n)/u*Math.max(b,0)/h%1,a=f?A.current.x*_:0;e.style.backgroundPosition=`${i*g+a}% 50%`,t=requestAnimationFrame(r)};return t=requestAnimationFrame(r),()=>cancelAnimationFrame(t)},[N,l,d,f,w,b]),l){let t={backgroundClip:`text`,backgroundImage:S[C],backgroundPosition:`${g*y}% 50%`,backgroundSize:v,color:`transparent`,WebkitBackgroundClip:`text`,WebkitTextFillColor:`transparent`};return(0,o.jsx)(`span`,{className:e(`inline-block`,r),ref:e=>{T.current=e},children:(0,o.jsx)(`span`,{ref:D,style:t,children:n})})}return(0,o.jsxs)(`div`,{className:e(`relative isolate overflow-hidden rounded-2xl bg-background`,r),ref:e=>{T.current=e},children:[F?(0,o.jsx)(`div`,{"aria-hidden":`true`,className:`absolute inset-0 z-0`,children:(0,o.jsx)(`canvas`,{className:`h-full w-full`,ref:E})}):(0,o.jsx)(`div`,{"aria-hidden":`true`,className:`absolute inset-0 z-0`,style:{backgroundImage:x[C]}}),(0,o.jsx)(`div`,{className:`relative z-10`,children:n})]})};function A(){let[e,t]=(0,a.useState)(!1);return(0,o.jsxs)(`div`,{className:`mx-auto flex w-full max-w-sm flex-col items-center gap-3 px-4`,children:[(0,o.jsx)(k,{className:`h-48 w-full rounded-2xl`,distortion:1.15,pointerInfluence:!0,speed:.9,variant:e?`gold`:`chrome`}),(0,o.jsx)(`button`,{"aria-pressed":e,className:`smooth-focus-ring rounded-full bg-[var(--color-card,var(--background))] px-3 py-2 text-sm outline-none hover:bg-[var(--color-secondary,var(--muted))]`,onClick:()=>t(e=>!e),type:`button`,children:`Gold finish`})]})}function j(){return(0,o.jsx)(`div`,{className:`smooth-scope flex w-full items-center justify-center`,children:(0,o.jsx)(A,{})})}export{j as default};