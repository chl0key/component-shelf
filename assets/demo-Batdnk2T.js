import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";import{Dt as i,Q as a,W as o,m as s,mt as c,pt as l,r as u,tt as d}from"./three.module-Cgn1SRv3.js";var f=t(n(),1),p=`
  precision highp float;
  uniform float u_time;
  uniform vec2 u_resolution;
  uniform vec2 u_mouse;
  vec3 mod289(vec3 x){return x - floor(x*(1.0/289.0))*289.0;}
  vec2 mod289(vec2 x){return x - floor(x*(1.0/289.0))*289.0;}
  vec3 permute(vec3 x){return mod289(((x*34.0)+1.0)*x);}
  float snoise(vec2 v){
    const vec4 C = vec4(0.211324865405187,0.366025403784439,-0.577350269189626,0.024390243902439);
    vec2 i = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0,0.0) : vec2(0.0,1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
    m = m*m; m = m*m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
    vec3 g;
    g.x = a0.x * x0.x + h.x * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }
  float fbm(vec2 p){
    float v = 0.0; float a = 0.55;
    for(int i=0;i<4;i++){ v += a*snoise(p); p *= 2.05; a *= 0.5; }
    return v;
  }
  void main(){
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    vec2 p = uv;
    p.x *= u_resolution.x / u_resolution.y;
    float t = u_time * 0.05;
    vec2 drift = (u_mouse - 0.5) * 0.12;
    // warp coordinates for fluid motion
    vec2 st = p * 0.85 + drift;
    st += vec2(fbm(st + t), fbm(st - t)) * 0.35;
    vec3 col = vec3(0.005, 0.005, 0.012); // deep zinc base
    // main indigo mass, weighted to the right / upper-right
    vec2 c1 = vec2(u_resolution.x / u_resolution.y * 0.62, 0.85) + drift;
    float d1 = length(p - c1);
    float n1 = fbm(st * 1.4 + t * 2.0);
    float mass = smoothstep(1.15, 0.05, d1 + n1 * 0.32);
    // vertical sweeping tongue of light
    float tongue = smoothstep(0.55, 0.02, abs(p.x - (u_resolution.x/u_resolution.y*0.58) - n1*0.22)) * smoothstep(1.2, 0.1, abs(uv.y - 0.55));
    // secondary far-right glow
    vec2 c2 = vec2(u_resolution.x / u_resolution.y * 1.05, 0.5);
    float d2 = length(p - c2);
    float mass2 = smoothstep(0.9, 0.0, d2 + fbm(st*1.1 - t)*0.25);
    vec3 deepIndigo = vec3(0.05, 0.02, 0.15);
    vec3 purple = vec3(0.2, 0.1, 0.6);
    vec3 hotViolet = vec3(0.5, 0.3, 1.0);
    col = mix(col, deepIndigo, clamp(mass*0.9 + mass2*0.7, 0.0, 1.0));
    col = mix(col, purple, clamp(mass*mass*1.1 + mass2*0.55, 0.0, 1.0));
    col += hotViolet * tongue * mass * 0.85;
    // breathing pulse
    float pulse = 0.92 + 0.08 * sin(u_time * 0.4);
    col *= pulse;
    // vignette
    float vig = smoothstep(1.6, 0.35, length(uv - vec2(0.45, 0.5)));
    col *= mix(0.55, 1.0, vig);
    // keep left side dark for the sans name
    col *= mix(0.35, 1.0, smoothstep(0.0, 0.55, uv.x));
    gl_FragColor = vec4(col, 1.0);
  }
`;function m(e){let t=new u({canvas:e,alpha:!0,antialias:!1});t.setPixelRatio(Math.min(window.devicePixelRatio,2));let n=new l,r=new a(-1,1,1,-1,0,1),f={u_time:{value:0},u_resolution:{value:new i(1,1)},u_mouse:{value:new i(.5,.5)}},m=new d(2,2),h=new c({uniforms:f,vertexShader:`void main(){ gl_Position = vec4(position, 1.0); }`,fragmentShader:p});n.add(new o(m,h));let g={x:.5,y:.5},_=new s;return{resize(e,n){t.setSize(e,n,!1),t.getDrawingBufferSize(f.u_resolution.value)},pointer(e,t){g.x=e,g.y=1-t},render(){f.u_time.value=_.getElapsedTime(),f.u_mouse.value.x+=(g.x-f.u_mouse.value.x)*.03,f.u_mouse.value.y+=(g.y-f.u_mouse.value.y)*.03,t.render(n,r)},dispose(){m.dispose(),h.dispose(),t.dispose()}}}var h=e();function g({className:e=``}){let t=(0,f.useRef)(null),n=(0,f.useRef)(null);return(0,f.useEffect)(()=>{let e=t.current,r=n.current;if(!e||!r)return;let i=m(r),a=0,o=!0,s=()=>{i.render(),a=o&&!document.hidden?requestAnimationFrame(s):0},c=()=>{!a&&o&&!document.hidden&&(a=requestAnimationFrame(s))},l=()=>{a&&cancelAnimationFrame(a),a=0},u=()=>{let t=e.getBoundingClientRect();i.resize(Math.max(1,t.width),Math.max(1,t.height)),i.render()},d=new ResizeObserver(u),f=new IntersectionObserver(([e])=>{o=e?.isIntersecting??!0,o?c():l()}),p=()=>document.hidden?l():c(),h=t=>{let n=e.getBoundingClientRect();i.pointer((t.clientX-n.left)/Math.max(1,n.width),(t.clientY-n.top)/Math.max(1,n.height))};return e.addEventListener(`pointermove`,h),d.observe(e),f.observe(e),document.addEventListener(`visibilitychange`,p),u(),c(),()=>{l(),d.disconnect(),f.disconnect(),document.removeEventListener(`visibilitychange`,p),e.removeEventListener(`pointermove`,h),i.dispose()}},[]),(0,h.jsx)(`div`,{ref:t,className:r(`relative isolate h-full w-full min-h-0 min-w-0 overflow-hidden bg-[#09090b]`,e),children:(0,h.jsx)(`canvas`,{ref:n,className:`absolute inset-0 block h-full w-full`,"aria-hidden":`true`})})}function _(){return(0,h.jsx)(`div`,{className:`relative h-[190px] w-[340px] max-w-full overflow-hidden rounded-xl border border-border`,children:(0,h.jsx)(g,{})})}export{_ as default};