import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";import{$ as i,Dt as a,W as o,_t as s,h as c,m as l,mt as u,pt as d,r as f,tt as p}from"./three.module-Cgn1SRv3.js";var m=t(n(),1),h={cyan:[new c(0,.8,.7),new c(.4,0,.9)],aurora:[new c(1,0,.5),new c(1,.3,0)]},g=`
  vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }
  float snoise(vec2 v){
    const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy) );
    vec2 x0 = v -   i + dot(i, C.xx);
    vec2 i1;
    i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod(i, 289.0);
    vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 )) + i.x + vec3(0.0, i1.x, 1.0 ));
    vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
    m = m*m ; m = m*m ;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
    vec3 g;
    g.x  = a0.x  * x0.x  + h.x  * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }
`,_=`
  uniform float u_time;
  uniform vec2 u_resolution;
  uniform vec3 u_color1;
  uniform vec3 u_color2;
  ${g}
  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    uv.x *= u_resolution.x / u_resolution.y;
    vec3 baseColor = vec3(0.02, 0.02, 0.03);
    vec2 st = uv * 0.5;
    st += vec2(snoise(st + u_time * 0.04), snoise(st - u_time * 0.04)) * 0.4;
    float beam = smoothstep(0.2, 0.9, snoise(vec2(st.x + st.y * 2.0 - u_time * 0.1, u_time * 0.03)));
    vec3 glow = mix(u_color1, u_color2, snoise(uv * 2.0 + u_time * 0.15) * 0.5 + 0.5);
    float dist = distance(gl_FragCoord.xy / u_resolution.xy, vec2(0.5));
    float vignette = smoothstep(1.5, 0.1, dist);
    vec3 edgeColor = vec3(0.01, 0.01, 0.015);
    vec3 colorGlow = mix(baseColor, glow, beam * 0.6);
    gl_FragColor = vec4(mix(edgeColor, colorGlow, vignette), 1.0);
  }
`,v=`
  varying vec3 vNormal;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,y=`
  uniform float u_time;
  uniform vec2 u_resolution;
  uniform vec3 u_color1;
  uniform vec3 u_color2;
  varying vec3 vNormal;
  ${g}
  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    uv += vNormal.xy * 0.2;
    uv.x *= u_resolution.x / u_resolution.y;
    vec3 baseColor = vec3(0.04, 0.04, 0.06);
    vec2 st = uv * 0.6;
    st += vec2(snoise(st + u_time * 0.06), snoise(st - u_time * 0.06)) * 0.35;
    float beam = smoothstep(0.1, 0.9, snoise(vec2(st.x + st.y * 1.8 - u_time * 0.12, u_time * 0.02)));
    vec3 glow = mix(u_color1, u_color2, snoise(uv * 1.8 + u_time * 0.12) * 0.5 + 0.5);
    float fresnel = dot(vec3(0.0, 0.0, 1.0), vNormal);
    fresnel = clamp(1.0 - fresnel, 0.0, 1.0);
    fresnel = pow(fresnel, 2.5);
    vec3 finalColor = mix(baseColor, glow, clamp((beam * 0.5) + (fresnel * 0.8), 0.0, 1.0));
    gl_FragColor = vec4(finalColor, 0.95);
  }
`;function b(e,t=`cyan`){let n=new f({canvas:e,alpha:!0,antialias:!1});n.setPixelRatio(Math.min(window.devicePixelRatio,2));let r=new d,c=new i(45,1,.1,100);c.position.z=12;let[m,g]=h[t]??h.cyan,b={u_time:{value:0},u_resolution:{value:new a(1,1)},u_color1:{value:m.clone()},u_color2:{value:g.clone()}},x=new p(2,2),S=new u({vertexShader:`void main() { gl_Position = vec4(position, 1.0); }`,fragmentShader:_,uniforms:b,depthWrite:!1,depthTest:!1}),C=new o(x,S);C.position.z=-15,C.frustumCulled=!1,r.add(C);let w=new u({vertexShader:v,fragmentShader:y,uniforms:b,transparent:!0}),T=new s(1,64,64),E=[{scale:4.2,x:6.5,y:-1.2,z:-1.5,speed:.002},{scale:1.8,x:-6,y:-4,z:2.5,speed:.004},{scale:1.1,x:-4.5,y:4.2,z:-2,speed:.005},{scale:.75,x:3,y:5.5,z:4,speed:.008}].map(e=>{let t=new o(T,w);return t.scale.set(e.scale,e.scale,e.scale),t.position.set(e.x,e.y,e.z),r.add(t),{mesh:t,baseY:e.y,speed:e.speed,offset:Math.random()*Math.PI*2}}),D=0,O=0,k=1,A=1,j=new l;return{resize(e,t){k=e,A=t,n.setSize(k,A,!1),c.aspect=k/A,c.updateProjectionMatrix();let r=c.position.z-C.position.z,i=c.fov*Math.PI/180,a=2*Math.tan(i/2)*r;C.scale.set(a*c.aspect/2,a/2,1),n.getDrawingBufferSize(b.u_resolution.value)},pointer(e,t){D=(e-.5)*k,O=(t-.5)*A},render(){let e=j.getElapsedTime();b.u_time.value=e,c.position.x+=(D*.005-c.position.x)*.05,c.position.y+=(-O*.005-c.position.y)*.05,c.lookAt(r.position);for(let t of E)t.mesh.position.y=t.baseY+Math.sin(e*t.speed*120+t.offset)*.5,t.mesh.rotation.x=e*t.speed*18,t.mesh.rotation.y=e*t.speed*24;n.render(r,c)},dispose(){x.dispose(),S.dispose(),T.dispose(),w.dispose(),n.dispose()}}}var x=e();function S({className:e=``,palette:t=`cyan`}){let n=(0,m.useRef)(null),i=(0,m.useRef)(null);return(0,m.useEffect)(()=>{let e=n.current,r=i.current;if(!e||!r)return;let a=b(r,t),o=0,s=!0,c=()=>{a.render(),o=s&&!document.hidden?requestAnimationFrame(c):0},l=()=>{!o&&s&&!document.hidden&&(o=requestAnimationFrame(c))},u=()=>{o&&cancelAnimationFrame(o),o=0},d=()=>{let t=e.getBoundingClientRect();a.resize(Math.max(1,t.width),Math.max(1,t.height)),a.render()},f=new ResizeObserver(d),p=new IntersectionObserver(([e])=>{s=e?.isIntersecting??!0,s?l():u()}),m=()=>document.hidden?u():l(),h=t=>{let n=e.getBoundingClientRect();a.pointer((t.clientX-n.left)/Math.max(1,n.width),(t.clientY-n.top)/Math.max(1,n.height))};return e.addEventListener(`pointermove`,h),f.observe(e),p.observe(e),document.addEventListener(`visibilitychange`,m),d(),l(),()=>{u(),f.disconnect(),p.disconnect(),document.removeEventListener(`visibilitychange`,m),e.removeEventListener(`pointermove`,h),a.dispose()}},[t]),(0,x.jsx)(`div`,{ref:n,className:r(`relative isolate h-full w-full min-h-0 min-w-0 overflow-hidden bg-[#050608]`,e),children:(0,x.jsx)(`canvas`,{ref:i,className:`absolute inset-0 block h-full w-full`,"aria-hidden":`true`})})}function C(){return(0,x.jsx)(`div`,{className:`relative h-[190px] w-[340px] max-w-full overflow-hidden rounded-xl border border-border`,children:(0,x.jsx)(S,{})})}export{C as default};