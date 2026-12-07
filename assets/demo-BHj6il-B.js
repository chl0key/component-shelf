import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";import{Q as i,c as a,l as o,mt as s,pt as c,r as l,rt as u}from"./three.module-Cgn1SRv3.js";var d=t(n(),1),f=`
  attribute float aSeed;
  attribute float aAng;
  attribute float aRad;
  uniform float uTime;
  uniform float uScale;
  uniform float uAspect;
  varying float vHeat;
  varying float vFlick;
  varying float vCore;
  float hash(float n){ return fract(sin(n*12.9898)*43758.5453); }
  void main(){
    float life = hash(aSeed*7.31);
    float u = fract(uTime*(0.045 + life*0.06) + aSeed);
    float rmax = 0.58 + aRad*0.48;
    float r = max(rmax*(1.0 - u*0.82), 0.018);
    float omega = (0.55 + life*0.55) / (r*0.9 + 0.12);
    float spiral = (rmax - r)*5.2;
    float theta = aAng + uTime*omega*0.34 + spiral;
    float t1 = sin(theta*3.0 + aSeed*10.0 + uTime*0.8);
    float t2 = sin(r*9.0 - uTime*1.1 + aSeed*4.0);
    r += t1*0.022 + t2*0.016;
    float cx = 0.20, cy = 0.06;
    float x = cx + (cos(theta)*r)/uAspect;
    float y = cy + sin(theta)*r;
    y += u*0.11 + sin(uTime*5.0 + aSeed*30.0)*0.006;
    x += sin(uTime*3.3 + aSeed*22.0)*0.004/uAspect;
    vCore  = 1.0 - smoothstep(0.0, 0.17, r);
    vHeat  = clamp(pow(1.0-u, 1.3) * (0.5 + 0.5*(1.0-r)), 0.0, 1.0);
    vFlick = 0.55 + 0.45*sin(uTime*9.0 + aSeed*40.0);
    float sz = (0.7 + hash(aSeed*12.3)*2.7) * (0.45 + vHeat*1.55 + vCore*1.4);
    gl_Position = vec4(x, y, 0.0, 1.0);
    gl_PointSize = sz * uScale;
  }
`,p=`
  precision mediump float;
  varying float vHeat;
  varying float vFlick;
  varying float vCore;
  void main(){
    vec2 p = gl_PointCoord*2.0 - 1.0;
    float d = dot(p,p);
    if(d>1.0) discard;
    float core = (1.0-d); core *= core;
    vec3 crimson = vec3(0.72,0.10,0.03);
    vec3 amber   = vec3(1.0,0.55,0.12);
    vec3 white   = vec3(1.0,0.93,0.78);
    vec3 c = mix(crimson, amber, vHeat);
    c = mix(c, white, vCore*0.85);
    float a = core*(0.28 + 0.85*vHeat)*vFlick + core*vCore*0.55;
    gl_FragColor = vec4(c*(1.0 + vHeat*0.5 + vCore*0.7), a);
  }
`,m=.5;function h(e,t=12e3){let n=new l({canvas:e,antialias:!1,alpha:!0,powerPreference:`high-performance`});n.setPixelRatio(1),n.setClearColor(0,0);let r=new c,d=new i(-1,1,1,-1,0,1),h=new Float32Array(t),g=new Float32Array(t),_=new Float32Array(t);for(let e=0;e<t;e++)h[e]=Math.random(),g[e]=Math.random()*Math.PI*2,_[e]=Math.sqrt(Math.random());let v=new o;v.setAttribute(`position`,new a(new Float32Array(t*3),3)),v.setAttribute(`aSeed`,new a(h,1)),v.setAttribute(`aAng`,new a(g,1)),v.setAttribute(`aRad`,new a(_,1));let y={uTime:{value:0},uScale:{value:1},uAspect:{value:1.6}},b=new s({uniforms:y,vertexShader:f,fragmentShader:p,transparent:!0,depthTest:!1,depthWrite:!1,blending:2}),x=new u(v,b);x.frustumCulled=!1,r.add(x);let S=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;S&&(y.uTime.value=9.1);let C=performance.now();return{resize(e,t){n.setSize(Math.max(1,Math.round(e*m)),Math.max(1,Math.round(t*m)),!1),y.uAspect.value=Math.max(.6,e/t),y.uScale.value=Math.max(.6,t*m/900)},render(){let e=performance.now(),t=Math.min(.05,(e-C)/1e3);C=e,S||(y.uTime.value+=t),n.render(r,d)},dispose(){v.dispose(),b.dispose(),n.dispose()}}}var g=e();function _({className:e=``}){let t=(0,d.useRef)(null),n=(0,d.useRef)(null);return(0,d.useEffect)(()=>{let e=t.current,r=n.current;if(!e||!r)return;let i=h(r),a=0,o=!0,s=()=>{i.render(),a=o&&!document.hidden?requestAnimationFrame(s):0},c=()=>{!a&&o&&!document.hidden&&(a=requestAnimationFrame(s))},l=()=>{a&&cancelAnimationFrame(a),a=0},u=()=>{let t=e.getBoundingClientRect();i.resize(Math.max(1,t.width),Math.max(1,t.height)),i.render()},d=new ResizeObserver(u),f=new IntersectionObserver(([e])=>{o=e?.isIntersecting??!0,o?c():l()}),p=()=>document.hidden?l():c();return d.observe(e),f.observe(e),document.addEventListener(`visibilitychange`,p),u(),c(),()=>{l(),d.disconnect(),f.disconnect(),document.removeEventListener(`visibilitychange`,p),i.dispose()}},[]),(0,g.jsx)(`div`,{ref:t,className:r(`relative isolate h-full w-full min-h-0 min-w-0 overflow-hidden bg-[#080503]`,e),children:(0,g.jsx)(`canvas`,{ref:n,className:`absolute inset-0 block h-full w-full mix-blend-screen`,"aria-hidden":`true`})})}function v(){return(0,g.jsx)(`div`,{className:`relative h-[190px] w-[340px] max-w-full overflow-hidden rounded-xl border border-border`,children:(0,g.jsx)(_,{})})}export{v as default};