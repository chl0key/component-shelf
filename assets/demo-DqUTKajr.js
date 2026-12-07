import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";import{Dt as i,Q as a,W as o,mt as s,pt as c,r as l,tt as u}from"./three.module-Cgn1SRv3.js";var d=t(n(),1),f=`
  void main() {
    gl_Position = vec4(position, 1.0);
  }
`,p=`
  uniform vec2 u_resolution;
  uniform float u_time;
  float random(vec2 st) {
    return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);
  }
  void main() {
    vec2 st = gl_FragCoord.xy / u_resolution.xy;
    float numBars = 11.0;
    float barIndex = floor(st.x * numBars);
    float t = barIndex / (numBars - 1.0);
    // Breathing pulse animation
    float anim = sin(u_time * 0.5 + t * 3.0) * 0.025;
    // Curve for horizon line
    float targetHeight = 0.15 + pow(t, 1.3) * 0.5 + anim;
    // Color gradient: Dark base -> Blue/Pink mid -> Cutoff
    vec3 colorBase = vec3(0.04, 0.04, 0.06);
    vec3 colorMid = mix(vec3(0.1, 0.3, 0.8), vec3(0.8, 0.2, 0.5), st.x);
    vec3 color = mix(colorBase, colorMid, smoothstep(0.1, 0.7, st.y));
    // Stepped horizon cutoff matching body background
    if (st.y > targetHeight) {
      gl_FragColor = vec4(0.965, 0.961, 0.957, 1.0); // #f6f5f4
      return;
    }
    // High-frequency film grain
    float noise = random(st * (u_time * 0.1)) * 0.15;
    gl_FragColor = vec4(color + noise, 1.0);
  }
`;function m(e){let t=new l({canvas:e,alpha:!0,antialias:!1});t.setPixelRatio(Math.min(window.devicePixelRatio,2));let n=new a(-1,1,1,-1,0,1),r=new c,d=new u(2,2),m={u_time:{value:0},u_resolution:{value:new i(1,1)}},h=new s({uniforms:m,vertexShader:f,fragmentShader:p,transparent:!0});r.add(new o(d,h));let g=performance.now();return{resize(e,n){t.setSize(e,n,!1),t.getDrawingBufferSize(m.u_resolution.value)},render(){m.u_time.value=(performance.now()-g)*.001,t.render(r,n)},dispose(){d.dispose(),h.dispose(),t.dispose()}}}var h=e();function g({className:e=``}){let t=(0,d.useRef)(null),n=(0,d.useRef)(null);return(0,d.useEffect)(()=>{let e=t.current,r=n.current;if(!e||!r)return;let i=m(r),a=0,o=!0,s=()=>{i.render(),a=o&&!document.hidden?requestAnimationFrame(s):0},c=()=>{!a&&o&&!document.hidden&&(a=requestAnimationFrame(s))},l=()=>{a&&cancelAnimationFrame(a),a=0},u=()=>{let t=e.getBoundingClientRect();i.resize(Math.max(1,t.width),Math.max(1,t.height)),i.render()},d=new ResizeObserver(u),f=new IntersectionObserver(([e])=>{o=e?.isIntersecting??!0,o?c():l()}),p=()=>document.hidden?l():c();return d.observe(e),f.observe(e),document.addEventListener(`visibilitychange`,p),u(),c(),()=>{l(),d.disconnect(),f.disconnect(),document.removeEventListener(`visibilitychange`,p),i.dispose()}},[]),(0,h.jsx)(`div`,{ref:t,className:r(`relative isolate h-full w-full min-h-0 min-w-0 overflow-hidden bg-[#07080b]`,e),children:(0,h.jsx)(`canvas`,{ref:n,className:`absolute inset-0 block h-full w-full`,"aria-hidden":`true`})})}function _(){return(0,h.jsx)(`div`,{className:`relative h-[190px] w-[340px] max-w-full overflow-hidden rounded-xl border border-border`,children:(0,h.jsx)(g,{})})}export{_ as default};