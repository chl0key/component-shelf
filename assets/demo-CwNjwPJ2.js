import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";import{B as i,Dt as a,Q as o,W as s,h as c,mt as l,pt as u,r as d,tt as f}from"./three.module-Cgn1SRv3.js";import{t as p}from"./flow-field-46Zlt3Rm.js";import{t as m}from"./cloud-field-1CKma7mw.js";import{t as h}from"./bell-field-Bee_GGoM.js";import{t as g}from"./stream-convergence-DrbqoQ2I.js";var _=t(n(),1),v=`
varying vec2 vUv;
void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
}
`,y=`
uniform float u_time;
uniform vec2 u_resolution;
uniform vec2 u_mouse;
uniform vec3 u_colorCore;
uniform vec3 u_colorFringe;
uniform float u_isLightMode;
varying vec2 vUv;

vec2 hash( vec2 p ) {
    p = vec2( dot(p,vec2(127.1,311.7)), dot(p,vec2(269.5,183.3)) );
    return -1.0 + 2.0*fract(sin(p)*43758.5453123);
}
float noise( in vec2 p ) {
    const float K1 = 0.366025404;
    const float K2 = 0.211324865;
    vec2 i = floor( p + (p.x+p.y)*K1 );
    vec2 a = p - i + (i.x+i.y)*K2;
    vec2 o = (a.x>a.y) ? vec2(1.0,0.0) : vec2(0.0,1.0);
    vec2 b = a - o + K2;
    vec2 c = a - 1.0 + 2.0*K2;
    vec3 h = max( 0.5-vec3(dot(a,a), dot(b,b), dot(c,c) ), 0.0 );
    vec3 n = h*h*h*h*vec3( dot(a,hash(i+0.0)), dot(b,hash(i+o)), dot(c,hash(i+1.0)));
    return dot( n, vec3(70.0) );
}

float sdArc(vec2 p, vec2 center, float radius, float width, float warp) {
    p.y += sin(p.x * 2.0 + u_time * 0.3) * warp;
    p.x += noise(p * 1.5 + u_time * 0.1) * (warp * 0.8);
    float d = length(p - center) - radius;
    return abs(d) - width;
}

void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    vec2 st = uv;
    st.x *= u_resolution.x / u_resolution.y;

    vec2 mouseOffset = (u_mouse - 0.5) * 0.05;
    st += mouseOffset;

    // Center organic form behind the content area
    vec2 center = vec2(0.5, 0.5);

    float d1 = sdArc(st, center, 0.6, 0.02, 0.15);
    float d2 = sdArc(st, center, 0.65, 0.06, 0.2);

    float coreGlow = exp(-d1 * 30.0);
    float fringeGlow = exp(-d2 * 10.0);
    float wash = smoothstep(1.5, -0.5, length(st - center)) * 0.15;

    vec3 finalColor = vec3(0.0);
    finalColor += u_colorCore * coreGlow;
    finalColor += u_colorFringe * fringeGlow;
    finalColor += u_colorFringe * wash * (sin(u_time * 0.5) * 0.2 + 0.8);

    float alpha = clamp(coreGlow + fringeGlow + wash, 0.0, 1.0);
    finalColor = vec3(1.0) - exp(-finalColor * 1.5);

    if(u_isLightMode > 0.5) {
        alpha = clamp((coreGlow * 1.2 + fringeGlow + wash * 0.4), 0.0, 0.4);
    }

    gl_FragColor = vec4(finalColor, alpha * 0.6);
}
`;function b(e){let t=new d({canvas:e,antialias:!0,alpha:!0});t.setPixelRatio(Math.min(window.devicePixelRatio||1,2));let n=new u,r=new o(-1,1,1,-1,.1,10);r.position.z=1;let p=new f(2,2),m=new l({vertexShader:v,fragmentShader:y,uniforms:{u_time:{value:0},u_resolution:{value:new a(1,1)},u_mouse:{value:new a(.5,.5)},u_colorCore:{value:new c().setHex(0xffffff,i)},u_colorFringe:{value:new c().setHex(1981066,i)},u_isLightMode:{value:0}},transparent:!0,blending:2}),h=new s(p,m);n.add(h);let g=new a(.5,.5),_=new a;return{resize(e,n){t.setSize(Math.max(1,e),Math.max(1,n),!1),t.getDrawingBufferSize(_),m.uniforms.u_resolution.value.copy(_)},render(e){m.uniforms.u_time.value=e,m.uniforms.u_mouse.value.lerp(g,.03),t.render(n,r)},setPointer(e,t){g.set(e,t)},dispose(){n.remove(h),p.dispose(),m.dispose(),t.dispose()}}}var x=e();function S({className:e=``}){let t=(0,_.useRef)(null),n=(0,_.useRef)(null);return(0,_.useEffect)(()=>{let e=t.current,r=n.current;if(!e||!r)return;let i=b(r);if(!i)return;let a=performance.now(),o=0,s=!0,c=()=>{let t=e.getBoundingClientRect();i.resize(t.width,t.height)},l=e=>{i.render((e-a)/1e3),o=s&&!document.hidden?requestAnimationFrame(l):0},u=()=>{s&&!document.hidden&&!o&&(o=requestAnimationFrame(l))},d=new ResizeObserver(c),f=new IntersectionObserver(([e])=>{s=e?.isIntersecting??!0,!s&&o&&(cancelAnimationFrame(o),o=0),u()}),p=t=>{let n=e.getBoundingClientRect();i.setPointer((t.clientX-n.left)/Math.max(1,n.width),1-(t.clientY-n.top)/Math.max(1,n.height))},m=()=>i.setPointer(.5,.5);return e.addEventListener(`pointermove`,p),e.addEventListener(`pointerleave`,m),d.observe(e),f.observe(e),document.addEventListener(`visibilitychange`,u),c(),o=requestAnimationFrame(l),()=>{o&&cancelAnimationFrame(o),d.disconnect(),f.disconnect(),document.removeEventListener(`visibilitychange`,u),e.removeEventListener(`pointermove`,p),e.removeEventListener(`pointerleave`,m),i.dispose()}},[]),(0,x.jsx)(`div`,{ref:t,role:`img`,"aria-label":`A glowing blue arc drifting like a portal edge`,className:r(`relative isolate h-full w-full min-h-0 min-w-0 overflow-hidden bg-[#05060a]`,e),children:(0,x.jsx)(`canvas`,{ref:n,className:`absolute inset-0 block h-full w-full mix-blend-screen`})})}function C({variant:e=`portal-field`,className:t=``}){return e===`flow-field`?(0,x.jsx)(p,{className:t}):e===`cloud-field`?(0,x.jsx)(m,{className:t}):e===`bell-field`?(0,x.jsx)(h,{className:t}):e===`stream-convergence`?(0,x.jsx)(g,{className:t}):(0,x.jsx)(S,{className:t})}function w(){return(0,x.jsx)(`div`,{className:`relative h-[190px] w-[340px] max-w-full overflow-hidden rounded-xl border border-border`,children:(0,x.jsx)(C,{})})}export{w as default};