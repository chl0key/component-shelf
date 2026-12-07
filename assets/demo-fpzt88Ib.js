import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";import{B as i,Q as a,h as o,l as s,mt as c,pt as l,r as u,rt as d,w as f}from"./three.module-Cgn1SRv3.js";var p=t(n(),1),m=.085,h=Math.max(12,Math.ceil(2.8/m)),g=`
attribute float scale;
varying vec2 vUv;
varying float vScale;
uniform float time;

void main() {
    vUv = position.xy;
    float dist = length(position.xy);
    float animatedScale = scale * (sin(dist * 6.00 - time * 2.5) * 0.5 + 0.5);
    vScale = animatedScale;
    gl_PointSize = animatedScale * 9.00;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,_=`
uniform vec3 color1;
uniform vec3 color2;
varying vec2 vUv;
varying float vScale;

void main() {
    vec2 coord = gl_PointCoord - vec2(0.5);
    if(length(coord) > 0.5) discard;
    vec3 finalColor = mix(color2, color1, (vUv.y + 1.0) * 0.5);
    gl_FragColor = vec4(finalColor, vScale * 0.9);
}
`;function v(e){let t=new u({canvas:e,alpha:!0,antialias:!0}),n=Math.min(window.devicePixelRatio||1,2);t.setPixelRatio(n),t.setClearColor(657930,1);let r=new l,p=new a(-1,1,1,-1,.1,10);p.position.z=1;let v=[],y=[];for(let e=-33;e<=h;e++)for(let t=-33;t<=h;t++)v.push(e*m,t*m,0),y.push(1);let b=new s;b.setAttribute(`position`,new f(v,3)),b.setAttribute(`scale`,new f(y,1));let x=new c({uniforms:{time:{value:0},color1:{value:new o().setHex(0xfbbf24,i)},color2:{value:new o().setHex(0xffffff,i)}},vertexShader:g,fragmentShader:_,transparent:!0}),S=new d(b,x);return r.add(S),{resize(e,n){let r=Math.max(1,e),i=Math.max(1,n);t.setSize(r,i,!1);let a=r/i;p.left=-a,p.right=a,p.bottom=-1,p.top=1,p.updateProjectionMatrix()},render(e){x.uniforms.time.value=e,t.render(r,p)},setPointer(){},dispose(){r.remove(S),b.dispose(),x.dispose(),t.dispose()}}}var y=e();function b({className:e=``}){let t=(0,p.useRef)(null),n=(0,p.useRef)(null);return(0,p.useEffect)(()=>{let e=t.current,r=n.current;if(!e||!r)return;let i=v(r);if(!i)return;let a=performance.now(),o=0,s=!0,c=()=>{let t=e.getBoundingClientRect();i.resize(t.width,t.height)},l=e=>{i.render((e-a)/1e3),o=s&&!document.hidden?requestAnimationFrame(l):0},u=()=>{s&&!document.hidden&&!o&&(o=requestAnimationFrame(l))},d=new ResizeObserver(c),f=new IntersectionObserver(([e])=>{s=e?.isIntersecting??!0,!s&&o&&(cancelAnimationFrame(o),o=0),u()});return d.observe(e),f.observe(e),document.addEventListener(`visibilitychange`,u),c(),o=requestAnimationFrame(l),()=>{o&&cancelAnimationFrame(o),d.disconnect(),f.disconnect(),document.removeEventListener(`visibilitychange`,u),i.dispose()}},[]),(0,y.jsx)(`div`,{ref:t,role:`img`,"aria-label":`Amber to white halftone dots rippling out from the centre`,className:r(`relative isolate h-full w-full min-h-0 min-w-0 overflow-hidden bg-[#0a0a0a]`,e),children:(0,y.jsx)(`canvas`,{ref:n,className:`absolute inset-0 block h-full w-full`})})}function x(){return(0,y.jsx)(`div`,{className:`relative h-[190px] w-[340px] max-w-full overflow-hidden rounded-xl border border-border`,children:(0,y.jsx)(b,{})})}export{x as default};