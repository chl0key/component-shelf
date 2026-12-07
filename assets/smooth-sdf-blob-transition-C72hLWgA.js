import{t as e}from"./utils-Bf1by-XQ.js";import{t}from"./use-reduced-motion-DW6ty6mW.js";import{At as n,It as r,Nt as i}from"./index-DlHoi3o8.js";var a=r(i(),1),o=n(),s=1120,c=.5,l=2,u=`attribute vec2 a; void main(){ gl_Position = vec4(a, 0.0, 1.0); }`,d=`
precision mediump float;
uniform vec2 uRes;
uniform float uTime;
uniform float uProgress;
uniform float uAlpha;
uniform float uVariant;
#define PI 3.14159265359

float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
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

float circleSdf(vec2 p, vec2 c, float r){ return length(p - c) - r; }
float smin(float a, float b, float k){
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

void main(){
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 aspect = vec2(uRes.x / uRes.y, 1.0);
  vec2 p = (uv - 0.5) * aspect;
  float progress = smoothstep(0.0, 1.0, uProgress);
  float grow = smoothstep(0.0, 0.86, progress);
  float exitFade = smoothstep(1.0, 0.72, progress);

  float wobble = noise(uv * 7.0 + uTime * 0.18) * 0.035;
  float ringNoise = noise(vec2(atan(p.y, p.x) * 2.0, uTime * 0.18)) * 0.075;
  float dCircle = circleSdf(p, vec2(0.0), 0.04 + grow * 0.64);
  float dWarped = circleSdf(p, vec2(0.0), 0.04 + grow * 0.62 + ringNoise * smoothstep(0.08, 0.96, progress));

  float m0 = circleSdf(p, vec2(-0.26, -0.08), 0.06 + grow * 0.42 + wobble);
  float m1 = circleSdf(p, vec2(0.24, 0.12), 0.06 + grow * 0.40 - wobble * 0.5);
  float dMerge = smin(m0, m1, 0.18);

  float angle = atan(p.y, p.x);
  float sector3 = 2.0 * PI / 3.0;
  float sector5 = 2.0 * PI / 5.0;
  float a3 = floor((angle + PI) / sector3 + 0.5) * sector3 - PI;
  float a5 = floor((angle + PI) / sector5 + 0.5) * sector5 - PI;
  float r0 = 0.17 + grow * 0.24;
  float r1 = 0.30 + grow * 0.18;
  float dR0 = circleSdf(p, vec2(cos(a3), sin(a3)) * r0, 0.04 + grow * 0.22 + wobble * 0.4);
  float dR1 = circleSdf(p, vec2(cos(a5), sin(a5)) * r1, 0.035 + grow * 0.18);
  float dRadial = smin(dR0, dR1, 0.14);

  float f0 = circleSdf(p, vec2(-0.28, -0.10), 0.08 + grow * 0.46 + wobble);
  float f1 = circleSdf(p, vec2(0.00, 0.16), 0.06 + grow * 0.42 - wobble * 0.5);
  float f2 = circleSdf(p, vec2(0.30, -0.06), 0.05 + grow * 0.40 + wobble * 0.6);
  float f3 = circleSdf(p, vec2(-0.02, -0.30), 0.04 + grow * 0.34);
  float dFinal = smin(smin(f0, f1, 0.18), smin(f2, f3, 0.16), 0.20);
  dFinal = smin(dFinal, dRadial, 0.16);

  float d = dFinal;
  if (uVariant < 0.5) {
    d = dCircle;
  } else if (uVariant < 1.5) {
    d = dWarped;
  } else if (uVariant < 2.5) {
    d = dMerge;
  } else if (uVariant < 3.5) {
    d = dRadial;
  }

  float edge = exp(-d * d * 160.0) * exitFade;
  float fill = smoothstep(0.08, -0.10, d) * smoothstep(0.0, 0.18, progress) * exitFade;
  float cell = hash(floor((uv + noise(uv * 11.0) * 0.01) * uRes / 7.0) + floor(uTime * 10.0));
  float flecks = step(0.78, cell) * edge * 0.22 * smoothstep(1.5, 4.0, uVariant);

  vec3 rose = vec3(1.0, 0.23, 0.58);
  vec3 apricot = vec3(1.0, 0.70, 0.38);
  vec3 mint = vec3(0.42, 0.94, 0.78);
  vec3 color = mix(rose, apricot, smoothstep(-0.35, 0.35, p.x + noise(uv * 5.0) * 0.18));
  color = mix(color, mint, smoothstep(0.12, 0.7, p.y + grow * 0.16));

  float alpha = (fill * 0.24 + edge * 0.72 + flecks) * uAlpha;
  gl_FragColor = vec4(color * alpha + vec3(1.0) * edge * 0.18 * uAlpha, clamp(alpha, 0.0, 0.9));
}
`,f=new Float32Array([-1,-1,1,-1,-1,1,1,1]),p=e=>Math.max(0,Math.min(1,e)),m=e=>1-(1-e)**4,h=e=>e<.5?4*e**3:1-(-2*e+2)**3/2,g=(e,t,n)=>{let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null},_=(e,t)=>{let n=e.getBoundingClientRect(),r=Math.min(window.devicePixelRatio||1,l),i=Math.max(1,Math.round(n.width*r)),a=Math.max(1,Math.round(n.height*r));(e.width!==i||e.height!==a)&&(e.width=i,e.height=a),t.viewport(0,0,i,a)},v=e=>{switch(e){case`circle`:return 0;case`warped`:return 1;case`merge`:return 2;case`radial`:return 3;default:return 4}},y=(e,t)=>{let n=e.getContext(`webgl`,{alpha:!0,antialias:!1,premultipliedAlpha:!0});if(!n)return null;let r=g(n,n.VERTEX_SHADER,u),i=g(n,n.FRAGMENT_SHADER,d),a=n.createProgram();if(!(r&&i&&a))return null;if(n.attachShader(a,r),n.attachShader(a,i),n.linkProgram(a),n.deleteShader(r),n.deleteShader(i),!n.getProgramParameter(a,n.LINK_STATUS))return n.deleteProgram(a),null;n.useProgram(a);let o=n.createBuffer();n.bindBuffer(n.ARRAY_BUFFER,o),n.bufferData(n.ARRAY_BUFFER,f,n.STATIC_DRAW);let s=n.getAttribLocation(a,`a`);n.enableVertexAttribArray(s),n.vertexAttribPointer(s,2,n.FLOAT,!1,0,0),n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA);let c=n.getUniformLocation(a,`uRes`),l=n.getUniformLocation(a,`uTime`),m=n.getUniformLocation(a,`uProgress`),h=n.getUniformLocation(a,`uAlpha`),y=n.getUniformLocation(a,`uVariant`),b=performance.now(),x=0,S=0,C=t,w=0,T=!1,E=()=>{T||(_(e,n),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.uniform2f(c,e.width,e.height),n.uniform1f(l,(performance.now()-b)/1e3),n.uniform1f(m,x),n.uniform1f(h,S),n.uniform1f(y,v(C)),n.drawArrays(n.TRIANGLE_STRIP,0,4),w=requestAnimationFrame(E))};return w=requestAnimationFrame(E),{destroy:()=>{T=!0,cancelAnimationFrame(w),n.clear(n.COLOR_BUFFER_BIT),o&&n.deleteBuffer(o),n.deleteProgram(a)},setAlpha:e=>{S=p(e)},setProgress:e=>{x=p(e)},setVariant:e=>{C=e}}},b=(e,t,n,r)=>{let i=0,a=!1,o=!1,s=performance.now();e.setAlpha(1);let l=()=>{if(a)return;let u=p((performance.now()-s)/t),d=m(u);if(e.setProgress(d),o||d<c||(o=!0,n()),u<1){i=requestAnimationFrame(l);return}o||n();let f=performance.now(),g=()=>{if(a)return;let t=p((performance.now()-f)/90);e.setAlpha(1-h(t)),t<1?i=requestAnimationFrame(g):(e.setAlpha(0),e.setProgress(0),r())};i=requestAnimationFrame(g)};return i=requestAnimationFrame(l),{cancel:()=>{a=!0,cancelAnimationFrame(i)}}},x=({children:n,className:r,duration:i=s,onRest:c,transitionKey:l,variant:u=`final`})=>{let d=t(),f=(0,a.useRef)(null),p=(0,a.useRef)(null),m=(0,a.useRef)(null),h=(0,a.useRef)(l),[g,_]=(0,a.useState)(n),[v,x]=(0,a.useState)(!1);return(0,a.useEffect)(()=>{let e=f.current;if(!e)return;let t=y(e,u);return p.current=t,()=>{m.current?.cancel(),t?.destroy(),p.current=null}},[u]),(0,a.useEffect)(()=>{if(h.current===l){_(n);return}if(h.current=l,m.current?.cancel(),d){_(n),x(!1),c?.();return}let e=p.current;e?(e.setVariant(u),x(!0),m.current=b(e,i,()=>_(n),()=>{x(!1),m.current=null,c?.()})):(_(n),c?.())},[n,i,c,d,l,u]),(0,o.jsxs)(`div`,{className:e(`relative isolate overflow-hidden rounded-2xl bg-background text-foreground`,r),"data-transitioning":v?`true`:`false`,children:[(0,o.jsx)(`div`,{className:`relative z-0`,children:g}),(0,o.jsx)(`canvas`,{className:e(`pointer-events-none absolute inset-0 z-10 h-full w-full transition-opacity duration-75`,v&&!d?`opacity-100`:`opacity-0`),ref:f})]})};export{x as t};