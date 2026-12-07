import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";import{Dt as i,Q as a,W as o,m as s,mt as c,pt as l,r as u,tt as d}from"./three.module-Cgn1SRv3.js";var f=t(n(),1),p=`
  uniform float u_time;
  uniform vec2 u_resolution;
  // Compact 2D Simplex Noise
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289(((x*34.0)+1.0)*x); }
  float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy));
    vec2 x0 = v -   i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
    m = m*m;
    m = m*m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
    vec3 g;
    g.x  = a0.x  * x0.x  + h.x  * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }
  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    uv.x *= u_resolution.x / u_resolution.y;
    vec3 baseColor = vec3(0.012, 0.012, 0.02);
    vec2 st = uv * 0.7;
    st += vec2(snoise(st + u_time * 0.05), snoise(st - u_time * 0.05)) * 0.3;
    float beam = smoothstep(0.1, 0.8, snoise(vec2(st.x + st.y * 1.5 - u_time * 0.15, u_time * 0.02)));
    vec3 glow = mix(vec3(0.15, 0.25, 0.85), vec3(0.4, 0.2, 0.9), snoise(uv * 1.5 + u_time * 0.1) * 0.5 + 0.5);
    gl_FragColor = vec4(baseColor + (glow * beam * 0.7), 1.0);
  }
`;function m(e){let t=new u({canvas:e,alpha:!0,antialias:!1});t.setPixelRatio(Math.min(window.devicePixelRatio,2));let n=new a(-1,1,1,-1,0,1),r=new l,f=new d(2,2),m={u_time:{value:0},u_resolution:{value:new i(1,1)}},h=new c({vertexShader:`void main() { gl_Position = vec4(position, 1.0); }`,fragmentShader:p,uniforms:m});r.add(new o(f,h));let g=new s;return{resize(e,n){t.setSize(e,n,!1),t.getDrawingBufferSize(m.u_resolution.value)},render(){m.u_time.value=g.getElapsedTime(),t.render(r,n)},dispose(){f.dispose(),h.dispose(),t.dispose()}}}var h=e();function g({className:e=``}){let t=(0,f.useRef)(null),n=(0,f.useRef)(null);return(0,f.useEffect)(()=>{let e=t.current,r=n.current;if(!e||!r)return;let i=m(r),a=0,o=!0,s=()=>{i.render(),a=o&&!document.hidden?requestAnimationFrame(s):0},c=()=>{!a&&o&&!document.hidden&&(a=requestAnimationFrame(s))},l=()=>{a&&cancelAnimationFrame(a),a=0},u=()=>{let t=e.getBoundingClientRect();i.resize(Math.max(1,t.width),Math.max(1,t.height)),i.render()},d=new ResizeObserver(u),f=new IntersectionObserver(([e])=>{o=e?.isIntersecting??!0,o?c():l()}),p=()=>document.hidden?l():c();return d.observe(e),f.observe(e),document.addEventListener(`visibilitychange`,p),u(),c(),()=>{l(),d.disconnect(),f.disconnect(),document.removeEventListener(`visibilitychange`,p),i.dispose()}},[]),(0,h.jsx)(`div`,{ref:t,className:r(`relative isolate h-full w-full min-h-0 min-w-0 overflow-hidden bg-[#030306]`,e),children:(0,h.jsx)(`canvas`,{ref:n,className:`absolute inset-0 block h-full w-full`,"aria-hidden":`true`})})}function _(){return(0,h.jsx)(`div`,{className:`relative h-[190px] w-[340px] max-w-full overflow-hidden rounded-xl border border-border`,children:(0,h.jsx)(g,{})})}export{_ as default};