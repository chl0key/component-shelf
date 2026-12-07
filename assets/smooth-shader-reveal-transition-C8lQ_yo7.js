import{t as e}from"./utils-Bf1by-XQ.js";import{t}from"./use-reduced-motion-DW6ty6mW.js";import{At as n,It as r,Nt as i}from"./index-DlHoi3o8.js";var a=r(i(),1),o=n(),s=1080,c=.5,l=2,u=`attribute vec2 a; void main(){ gl_Position = vec4(a, 0.0, 1.0); }`,d=`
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
float parabola(float x, float k){ return pow(4.0 * x * (1.0 - x), k); }
mat2 rot(float a){ float s = sin(a); float c = cos(a); return mat2(c, -s, s, c); }

vec4 paint(vec2 uv, float mask, vec3 color, float glow){
  float exitFade = smoothstep(1.0, 0.76, uProgress);
  float entryFade = smoothstep(0.0, 0.10, uProgress);
  float alpha = clamp((mask * 0.76 + glow * 0.24) * entryFade * exitFade * uAlpha, 0.0, 0.92);
  return vec4(color * alpha + vec3(1.0) * glow * 0.16 * uAlpha, alpha);
}

void main(){
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 aspect = vec2(uRes.x / uRes.y, 1.0);
  vec2 p = (uv - 0.5) * aspect;
  float progress = smoothstep(0.0, 1.0, uProgress);
  vec3 pink = vec3(1.0, 0.20, 0.58);
  vec3 cyan = vec3(0.12, 0.86, 1.0);
  vec3 gold = vec3(1.0, 0.72, 0.28);
  vec3 mint = vec3(0.45, 1.0, 0.72);

  float mask = 0.0;
  float glow = 0.0;
  vec3 color = mix(pink, cyan, uv.x);

  if (uVariant < 0.5) {
    // Demo 1 — turbulent noise threshold. Chunky, organic gate.
    float n1 = noise(uv * vec2(18.0, 12.0) + uTime * 0.42);
    float n2 = noise(uv * vec2(52.0, 44.0) - uTime * 0.18);
    float threshold = progress * 1.35 - 0.18;
    float gate = smoothstep(threshold - 0.18, threshold + 0.18, uv.x * 0.62 + uv.y * 0.28 + n1 * 0.34 + n2 * 0.08);
    mask = pow(gate * (1.0 - gate) * 4.0, 0.74) + step(0.74, n2) * gate * 0.22;
    glow = exp(-pow(uv.x + n1 * 0.26 - progress, 2.0) * 26.0);
    color = mix(vec3(1.0, 0.10, 0.55), vec3(0.18, 1.0, 0.78), n1);
  } else if (uVariant < 1.5) {
    // Demo 2 — zoom mix. Large central lens, not a sweep.
    float yGate = smoothstep(0.0, 1.0, progress * 2.15 + uv.y - 1.08);
    vec2 z = (uv - 0.5) * mix(1.75, 0.35, yGate) + 0.5;
    float lens = 1.0 - smoothstep(0.12, 0.78, length((z - 0.5) * aspect));
    float seam = exp(-pow(yGate - 0.5, 2.0) * 20.0);
    mask = (lens * 0.72 + seam * 0.42) * parabola(progress, 0.42);
    glow = seam * 0.9 + lens * 0.25;
    color = mix(vec3(1.0, 0.80, 0.34), vec3(0.70, 0.92, 1.0), yGate);
  } else if (uVariant < 2.5) {
    // Demo 3 — noisy circular reveal.
    float n = noise(uv * 9.0 + uTime * 0.25);
    float radius = progress * 1.08 + n * 0.045;
    float d = length(p) - radius * 0.72;
    mask = exp(-d * d * 42.0) + smoothstep(0.08, -0.12, d) * 0.18;
    glow = exp(-d * d * 140.0);
    color = mix(vec3(1.0, 0.22, 0.58), vec3(1.0, 0.75, 0.32), atan(p.y, p.x) / PI * 0.5 + 0.5);
  } else if (uVariant < 3.5) {
    // Demo 4 — displacement wipe. Narrow noisy blade.
    float n = noise(uv * vec2(12.0, 26.0) + vec2(uTime * 0.26, -uTime * 0.12));
    float blade = progress * 1.32 - 0.16 + n * 0.11;
    float edge = blade - uv.x;
    float front = exp(-edge * edge * 120.0);
    float fillSide = smoothstep(-0.03, 0.16, edge) * 0.18;
    mask = front * 0.92 + fillSide;
    glow = front;
    color = mix(vec3(0.12, 0.92, 1.0), vec3(1.0, 1.0, 1.0), front * 0.38);
  } else if (uVariant < 4.5) {
    // Demo 5 — luminance displacement. Horizontal ribbons pulled vertically.
    float lum = noise(uv * 5.0 + vec2(0.0, uTime * 0.22));
    float displacedY = uv.y + progress * (lum - 0.5) * 0.55;
    float ribbons = sin(displacedY * 58.0 + uTime * 1.25) * 0.5 + 0.5;
    float fine = sin(displacedY * 132.0 - uTime * 1.8) * 0.5 + 0.5;
    float window = smoothstep(0.03, 0.5, progress) * smoothstep(1.0, 0.72, progress);
    mask = (smoothstep(0.58, 0.92, ribbons) * 0.74 + smoothstep(0.76, 0.98, fine) * 0.22) * window;
    glow = smoothstep(0.84, 1.0, ribbons) * window;
    color = mix(vec3(1.0, 0.68, 0.22), vec3(1.0, 0.20, 0.62), lum);
  } else if (uVariant < 5.5) {
    // Demo 6 — planetary rotated displacement. Spiral vortex.
    vec2 disp = vec2(noise(uv * 5.5 + uTime * 0.12), noise(uv * 5.5 + 4.2 - uTime * 0.10)) - 0.5;
    vec2 q = rot(PI * 0.25) * (p + disp * 0.44 * parabola(progress, 0.55));
    float ang = atan(q.y, q.x);
    float rr = length(q);
    float arms = sin(ang * 5.0 + rr * 18.0 - uTime * 1.8);
    float core = 1.0 - smoothstep(0.0, 0.42, rr);
    mask = (smoothstep(0.08, 0.92, arms) * 0.72 + core * 0.38) * parabola(progress, 0.58);
    glow = exp(-abs(arms) * 1.5) * parabola(progress, 0.85);
    color = mix(vec3(0.10, 0.88, 1.0), vec3(1.0, 0.66, 0.18), rr + core * 0.35);
  } else if (uVariant < 6.5) {
    // Demo 7 — divided UV stripe displacement. Barcode shutter.
    vec2 divided = fract(uv * vec2(42.0, 1.0));
    float stripeCore = step(0.18, divided.x) * step(divided.x, 0.62);
    float diagonal = uv.x + uv.y * 0.18 + divided.x * 0.06;
    float sweep = smoothstep(-0.10, 1.12, progress * 1.32 - diagonal + 0.18);
    float shutter = stripeCore * sweep * smoothstep(0.04, 0.56, progress) * smoothstep(1.0, 0.78, progress);
    mask = shutter * 0.92;
    glow = stripeCore * exp(-pow(progress - uv.x, 2.0) * 30.0) * 0.86;
    color = mix(vec3(1.0, 0.15, 0.55), vec3(0.12, 0.88, 1.0), divided.x);
  } else {
    // Demo 8 — noise push/pull. Vertical flow with directional pressure.
    float hn = noise(uv * uRes / 115.0 + uTime * 0.12);
    vec2 centerDir = normalize(vec2(0.5) - uv + 0.001);
    float pull = centerDir.y * (1.0 + hn * 0.7) * parabola(progress, 0.62);
    float bands = sin((uv.y + pull * 0.52) * 28.0 + hn * 5.0);
    float pressure = smoothstep(-0.22, 0.96, bands) * parabola(progress, 0.62);
    float verticalGlow = exp(-pow(uv.y - (0.5 + pull * 0.22), 2.0) * 18.0);
    mask = pressure * 0.78 + verticalGlow * 0.22;
    glow = verticalGlow * pressure;
    color = mix(vec3(0.48, 1.0, 0.74), vec3(1.0, 0.22, 0.58), hn);
  }

  gl_FragColor = paint(uv, mask, color, glow);
}
`,f=new Float32Array([-1,-1,1,-1,-1,1,1,1]),p=e=>Math.max(0,Math.min(1,e)),m=e=>1-(1-e)**4,h=e=>e<.5?4*e**3:1-(-2*e+2)**3/2,g=e=>{switch(e){case`noise`:return 0;case`zoom`:return 1;case`circle`:return 2;case`wipe`:return 3;case`luma`:return 4;case`planetary`:return 5;case`stripes`:return 6;default:return 7}},_=(e,t,n)=>{let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null},v=(e,t)=>{let n=e.getBoundingClientRect(),r=Math.min(window.devicePixelRatio||1,l),i=Math.max(1,Math.round(n.width*r)),a=Math.max(1,Math.round(n.height*r));(e.width!==i||e.height!==a)&&(e.width=i,e.height=a),t.viewport(0,0,i,a)},y=(e,t)=>{let n=e.getContext(`webgl`,{alpha:!0,antialias:!1,premultipliedAlpha:!0});if(!n)return null;let r=_(n,n.VERTEX_SHADER,u),i=_(n,n.FRAGMENT_SHADER,d),a=n.createProgram();if(!(r&&i&&a))return null;if(n.attachShader(a,r),n.attachShader(a,i),n.linkProgram(a),n.deleteShader(r),n.deleteShader(i),!n.getProgramParameter(a,n.LINK_STATUS))return n.deleteProgram(a),null;n.useProgram(a);let o=n.createBuffer();n.bindBuffer(n.ARRAY_BUFFER,o),n.bufferData(n.ARRAY_BUFFER,f,n.STATIC_DRAW);let s=n.getAttribLocation(a,`a`);n.enableVertexAttribArray(s),n.vertexAttribPointer(s,2,n.FLOAT,!1,0,0),n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA);let c=n.getUniformLocation(a,`uRes`),l=n.getUniformLocation(a,`uTime`),m=n.getUniformLocation(a,`uProgress`),h=n.getUniformLocation(a,`uAlpha`),y=n.getUniformLocation(a,`uVariant`),b=performance.now(),x=0,S=0,C=t,w=0,T=!1,E=()=>{T||(v(e,n),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.uniform2f(c,e.width,e.height),n.uniform1f(l,(performance.now()-b)/1e3),n.uniform1f(m,x),n.uniform1f(h,S),n.uniform1f(y,g(C)),n.drawArrays(n.TRIANGLE_STRIP,0,4),w=requestAnimationFrame(E))};return w=requestAnimationFrame(E),{destroy:()=>{T=!0,cancelAnimationFrame(w),n.clear(n.COLOR_BUFFER_BIT),o&&n.deleteBuffer(o),n.deleteProgram(a)},setAlpha:e=>{S=p(e)},setProgress:e=>{x=p(e)},setVariant:e=>{C=e}}},b=(e,t,n,r)=>{let i=0,a=!1,o=!1,s=performance.now();e.setAlpha(1);let l=()=>{if(a)return;let u=p((performance.now()-s)/t),d=m(u);if(e.setProgress(d),o||d<c||(o=!0,n()),u<1){i=requestAnimationFrame(l);return}o||n();let f=performance.now(),g=()=>{if(a)return;let t=p((performance.now()-f)/90);e.setAlpha(1-h(t)),t<1?i=requestAnimationFrame(g):(e.setAlpha(0),e.setProgress(0),r())};i=requestAnimationFrame(g)};return i=requestAnimationFrame(l),{cancel:()=>{a=!0,cancelAnimationFrame(i)}}},x=({children:n,className:r,duration:i=s,onRest:c,transitionKey:l,variant:u=`noise`})=>{let d=t(),f=(0,a.useRef)(null),p=(0,a.useRef)(null),m=(0,a.useRef)(null),h=(0,a.useRef)(l),[g,_]=(0,a.useState)(n),[v,x]=(0,a.useState)(!1);return(0,a.useEffect)(()=>{let e=f.current;if(!e)return;let t=y(e,u);return p.current=t,()=>{m.current?.cancel(),t?.destroy(),p.current=null}},[u]),(0,a.useEffect)(()=>{if(h.current===l){_(n);return}if(h.current=l,m.current?.cancel(),d){_(n),x(!1),c?.();return}let e=p.current;e?(e.setVariant(u),x(!0),m.current=b(e,i,()=>_(n),()=>{x(!1),m.current=null,c?.()})):(_(n),c?.())},[n,i,c,d,l,u]),(0,o.jsxs)(`div`,{className:e(`relative isolate overflow-hidden rounded-2xl bg-background text-foreground`,r),"data-transitioning":v?`true`:`false`,children:[(0,o.jsx)(`div`,{className:`relative z-0`,children:g}),(0,o.jsx)(`canvas`,{className:e(`pointer-events-none absolute inset-0 z-10 h-full w-full transition-opacity duration-75`,v&&!d?`opacity-100`:`opacity-0`),ref:f})]})};export{x as t};