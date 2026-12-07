import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";import{Dt as i,Q as a,W as o,mt as s,pt as c,r as l,tt as u}from"./three.module-Cgn1SRv3.js";var d=t(n(),1),f=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 1.0);
}
`,p=`
uniform float uTime;
uniform vec2 uResolution;
uniform vec2 uMouse;
uniform float uGridScale;
uniform float uMouseAmount;
uniform float uPulseSpeed;
uniform float uRadius;
uniform float uOpacity;
varying vec2 vUv;
void main() {
  vec2 uv = gl_FragCoord.xy / uResolution.xy;
  float aspect = uResolution.x / uResolution.y;
  uv.x *= aspect;
  uv += uMouse * uMouseAmount;
  vec2 grid = fract(uv * uGridScale);
  vec2 id = floor(uv * uGridScale);
  float dist = length(grid - vec2(0.5));
  float pulse = sin(uTime * uPulseSpeed + id.x * 0.05 + id.y * 0.05) * 0.5 + 0.5;
  float radius = 0.08 + pulse * uRadius;
  float alpha = smoothstep(radius, radius - 0.05, dist);
  vec2 center = vec2(0.5 * aspect, 0.5);
  float depthFade = smoothstep(1.2, 0.1, length(uv - center));
  vec3 color = vec3(0.0, 0.9, 1.0) * pulse;
  gl_FragColor = vec4(color, alpha * depthFade * uOpacity);
}
`,m=e(),h={speed:1,gridScale:60,mouseAmount:.04,pulseSpeed:.4,radius:.15,opacity:.35,hue:0};function g({className:e=``,...t}){let n=(0,d.useRef)(null),g=(0,d.useRef)(null),_=(0,d.useRef)({...h,...t});return _.current={...h,...t},(0,d.useEffect)(()=>{let e=n.current,t=g.current;if(!e||!t)return;let r=new l({canvas:t,antialias:!0,alpha:!0});r.setPixelRatio(Math.min(window.devicePixelRatio,2));let d=new c,m=new a(-1,1,1,-1,.1,10);m.position.z=1;let h={uTime:{value:0},uResolution:{value:new i},uMouse:{value:new i},uGridScale:{value:60},uMouseAmount:{value:.04},uPulseSpeed:{value:.4},uRadius:{value:.15},uOpacity:{value:.35}},v=new u(2,2),y=new s({uniforms:h,vertexShader:f,fragmentShader:p,transparent:!0,depthWrite:!1});d.add(new o(v,y));let b=new i,x=new i,S=0,C=!0,w=performance.now(),T=e=>{let n=t.getBoundingClientRect();x.x=(e.clientX-n.left)/Math.max(1,n.width)*2-1,x.y=-((e.clientY-n.top)/Math.max(1,n.height)*2-1)},E=()=>{let t=e.getBoundingClientRect();r.setSize(t.width,t.height,!1),h.uResolution.value.set(t.width,t.height)},D=e=>{let t=_.current;b.lerp(x,.05),h.uTime.value=(e-w)*.001*t.speed,h.uMouse.value=b,h.uGridScale.value=t.gridScale,h.uMouseAmount.value=t.mouseAmount,h.uPulseSpeed.value=t.pulseSpeed,h.uRadius.value=t.radius,h.uOpacity.value=t.opacity,r.render(d,m),S=C&&!document.hidden?requestAnimationFrame(D):0},O=new ResizeObserver(E),k=new IntersectionObserver(([e])=>{C=e?.isIntersecting??!0,C&&!S&&(S=requestAnimationFrame(D)),!C&&S&&(cancelAnimationFrame(S),S=0)});return O.observe(e),k.observe(e),t.addEventListener(`pointermove`,T,{passive:!0}),E(),S=requestAnimationFrame(D),()=>{S&&cancelAnimationFrame(S),O.disconnect(),k.disconnect(),t.removeEventListener(`pointermove`,T),v.dispose(),y.dispose(),r.dispose()}},[]),(0,m.jsx)(`div`,{ref:n,className:r(`relative isolate h-full w-full min-h-0 min-w-0 overflow-hidden bg-[#030304]`,e),children:(0,m.jsx)(`canvas`,{ref:g,className:`absolute inset-0 block h-full w-full`,style:{filter:`hue-rotate(${_.current.hue}deg)`}})})}function _(){return(0,m.jsx)(`div`,{className:`relative h-[190px] w-[340px] max-w-full overflow-hidden rounded-xl border border-border`,children:(0,m.jsx)(g,{opacity:.6})})}export{_ as default};