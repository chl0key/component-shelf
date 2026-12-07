import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";import{Dt as i,Q as a,W as o,mt as s,pt as c,r as l,tt as u}from"./three.module-Cgn1SRv3.js";var d=t(n(),1),f=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 1.0);
}
`,p=`
uniform float u_time;
uniform vec2 u_resolution;
uniform float u_wave_scale;
uniform float u_variation;
uniform float u_glow;
uniform float u_vignette;
varying vec2 vUv;
float hash(float n) { return fract(sin(n) * 1e4); }
float noise(float x) {
  float i = floor(x);
  float f = fract(x);
  float u = f * f * (3.0 - 2.0 * f);
  return mix(hash(i), hash(i + 1.0), u);
}
void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  float yPos = st.y;
  float wave1 = sin(st.x * 3.0 + u_time * 0.5) * 0.1 * u_wave_scale;
  float wave2 = sin(st.x * 5.0 - u_time * 0.3) * 0.05 * u_wave_scale;
  float combinedWave = wave1 + wave2;
  float intensity = smoothstep(0.4, -0.1, yPos + combinedWave);
  float variation = noise(st.x * 2.0 + u_time * 0.1) * 0.5 + 0.5;
  intensity *= variation * 1.5 * u_variation;
  vec3 color = vec3(0.0, 0.02, 0.0);
  vec3 glowColor1 = vec3(0.05, 0.8, 0.2);
  vec3 glowColor2 = vec3(0.0, 1.0, 0.5);
  vec3 finalGlow = mix(glowColor1, glowColor2, st.x + sin(u_time*0.2)*0.5);
  color += finalGlow * pow(intensity, 1.5) * 1.2 * u_glow;
  float vignette = mix(1.0, smoothstep(1.2, 0.5, length(st - vec2(0.5, 0.0))), u_vignette);
  color *= vignette;
  gl_FragColor = vec4(color, 1.0);
}
`,m=e(),h={speed:1,waveScale:1,variation:1,glow:1,vignette:1,hue:0};function g({className:e=``,...t}){let n=(0,d.useRef)(null),g=(0,d.useRef)(null),_=(0,d.useRef)({...h,...t});return _.current={...h,...t},(0,d.useEffect)(()=>{let e=n.current,t=g.current;if(!e||!t)return;let r=new c,d=new a(-1,1,1,-1,0,1),m=new l({canvas:t,alpha:!0,antialias:!0});m.setPixelRatio(Math.min(window.devicePixelRatio,2));let h={u_time:{value:0},u_resolution:{value:new i(1,1)},u_wave_scale:{value:1},u_variation:{value:1},u_glow:{value:1},u_vignette:{value:1}},v=new s({vertexShader:f,fragmentShader:p,uniforms:h,depthWrite:!1,depthTest:!1}),y=new u(2,2);r.add(new o(y,v));let b=0,x=!0,S=performance.now(),C=()=>{let t=e.getBoundingClientRect();m.setSize(t.width,t.height,!1),h.u_resolution.value.set(t.width,t.height)},w=e=>{let t=_.current;h.u_time.value=(e-S)*.001*t.speed,h.u_wave_scale.value=t.waveScale,h.u_variation.value=t.variation,h.u_glow.value=t.glow,h.u_vignette.value=t.vignette,m.render(r,d),b=x&&!document.hidden?requestAnimationFrame(w):0},T=new ResizeObserver(C),E=new IntersectionObserver(([e])=>{x=e?.isIntersecting??!0,x&&!b&&(b=requestAnimationFrame(w)),!x&&b&&(cancelAnimationFrame(b),b=0)});return T.observe(e),E.observe(e),C(),b=requestAnimationFrame(w),()=>{b&&cancelAnimationFrame(b),T.disconnect(),E.disconnect(),y.dispose(),v.dispose(),m.dispose()}},[]),(0,m.jsx)(`div`,{ref:n,className:r(`relative isolate h-full w-full min-h-0 min-w-0 overflow-hidden bg-[#030304]`,e),children:(0,m.jsx)(`canvas`,{ref:g,className:`absolute inset-0 block h-full w-full`,style:{filter:`hue-rotate(${_.current.hue}deg)`}})})}function _(){return(0,m.jsx)(`div`,{className:`relative h-[190px] w-[340px] max-w-full overflow-hidden rounded-xl border border-border`,children:(0,m.jsx)(g,{})})}export{_ as default};