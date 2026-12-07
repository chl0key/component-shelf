import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";var i=t(n(),1),a=`attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`,o=`precision highp float;
uniform float uT;uniform vec2 uR;
uniform float uSmokeScale;uniform float uSmokeStrength;uniform float uSmokeSpeed;
uniform float uHue;uniform float uSaturation;uniform float uGlow;
float hash(vec3 p){p=fract(p*0.3183099+vec3(0.1,0.2,0.3));p*=17.0;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float noise(vec3 x){vec3 i=floor(x);vec3 f=fract(x);f=f*f*(3.0-2.0*f);
 return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
 mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float v=0.0;float a=0.5;for(int i=0;i<5;i++){v+=a*noise(p);p=p*2.03+vec3(1.7);a*=0.5;}return v;}
vec3 gradeColor(vec3 color){
 float luminance=dot(color,vec3(0.2126,0.7152,0.0722));
 color=mix(vec3(luminance),color,uSaturation);
 vec3 axis=normalize(vec3(1.0));
 return max(vec3(0.0),color*cos(uHue)+cross(axis,color)*sin(uHue)+axis*dot(axis,color)*(1.0-cos(uHue)));
}
void main(){
 vec2 uv=(gl_FragCoord.xy-0.5*uR)/min(uR.x,uR.y);
 float r=length(uv);
 float R=0.31;
 vec3 col=vec3(0.0);float alpha=0.0;
 if(r<R){
   float z=sqrt(R*R-r*r);
   vec3 n=normalize(vec3(uv,z));
   float ca=uT*0.15;
   mat3 rot=mat3(cos(ca),0.,sin(ca),0.,1.,0.,-sin(ca),0.,cos(ca));
   vec3 sp=rot*n;
   float smokeTime=uT*uSmokeSpeed;
   float f1=fbm(sp*(2.6*uSmokeScale)+vec3(0.0,smokeTime*0.12,0.0));
   float f2=fbm(sp*(4.5*uSmokeScale)-vec3(smokeTime*0.08,0.0,smokeTime*0.05)+f1*1.8);
   float veil=smoothstep(0.35,0.75,f2);
   vec3 deep=vec3(0.04,0.02,0.12);
   vec3 mid=vec3(0.22,0.16,0.55);
   vec3 bright=vec3(0.62,0.60,0.98);
   col=mix(deep,mid,f1*1.2);
   col=mix(col,bright,clamp(veil*0.65*uSmokeStrength,0.0,1.0));
   float fres=pow(1.0-z/R,2.2);
   col+=vec3(0.55,0.55,1.0)*fres*1.1*uGlow;
   float top=pow(max(dot(n,normalize(vec3(0.0,0.7,0.7))),0.0),3.0);
   col+=vec3(0.45,0.42,0.9)*top*0.35*uGlow;
   alpha=1.0;
 }
 float glow=exp(-(r-R)*14.0);
 if(r>=R){
   glow=clamp(glow,0.0,1.0);
   col=vec3(0.55,0.52,1.0)*glow*0.8*uGlow;
   alpha=glow*0.85;
 } else {
   float rim=smoothstep(R-0.03,R,r);
   col+=vec3(0.6,0.58,1.0)*rim*0.6*uGlow;
 }
 col=gradeColor(col);
 gl_FragColor=vec4(col,alpha);
}`,s=e(),c={speed:1,scale:1,smokeScale:1,smokeStrength:1,smokeSpeed:1,hue:0,saturation:1,glow:1,starDensity:1,starSpeed:1,starSize:1,brightness:1,opacity:1};function l(e,t,n){let r=e.createShader(t);if(!r)throw Error(`Unable to create energy-orb shader`);if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS)){let t=e.getShaderInfoLog(r)??`Energy orb shader compilation failed`;throw console.error(t),Error(t)}return r}function u(e,t){return Math.abs(Math.sin(e*91.173+t*17.719)*43758.5453)%1}function d(e){return Array.from({length:e},(e,t)=>({x:u(t,1),y:u(t,2),depth:.25+u(t,3)*.75,phase:u(t,4)*Math.PI*2,drift:.35+u(t,5)*.65,size:.45+u(t,6)*1.15}))}function f(e){return e-Math.floor(e)}function p({className:e=``,...t}){let n=(0,i.useRef)(null),u=(0,i.useRef)(null),p=(0,i.useRef)(null),m=(0,i.useRef)({...c,...t});m.current={...c,...t},(0,i.useEffect)(()=>{let e=n.current,t=u.current,r=p.current;if(!e||!t||!r)return;let i=t.getContext(`2d`,{alpha:!0}),s=r.getContext(`webgl`,{alpha:!0,premultipliedAlpha:!1,antialias:!0});if(!i||!s)return;let c=l(s,s.VERTEX_SHADER,a),h=l(s,s.FRAGMENT_SHADER,o),g=s.createProgram();if(!g){s.deleteShader(c),s.deleteShader(h);return}if(s.attachShader(g,c),s.attachShader(g,h),s.linkProgram(g),!s.getProgramParameter(g,s.LINK_STATUS)){let e=s.getProgramInfoLog(g)??`Energy orb program link failed`;throw console.error(e),Error(e)}s.useProgram(g);let _=s.createBuffer();s.bindBuffer(s.ARRAY_BUFFER,_),s.bufferData(s.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),s.STATIC_DRAW);let v=s.getAttribLocation(g,`p`);s.enableVertexAttribArray(v),s.vertexAttribPointer(v,2,s.FLOAT,!1,0,0);let y={time:s.getUniformLocation(g,`uT`),resolution:s.getUniformLocation(g,`uR`),smokeScale:s.getUniformLocation(g,`uSmokeScale`),smokeStrength:s.getUniformLocation(g,`uSmokeStrength`),smokeSpeed:s.getUniformLocation(g,`uSmokeSpeed`),hue:s.getUniformLocation(g,`uHue`),saturation:s.getUniformLocation(g,`uSaturation`),glow:s.getUniformLocation(g,`uGlow`)};s.enable(s.BLEND),s.blendFunc(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA),s.clearColor(0,0,0,0);let b=d(180),x=window.matchMedia(`(prefers-reduced-motion: reduce)`),S=x.matches,C=1,w=1,T=1,E=0,D=!0,O=performance.now(),k=()=>{let n=e.getBoundingClientRect();C=Math.max(1,n.width),w=Math.max(1,n.height);let i=Math.min(window.devicePixelRatio||1,2),a=Math.max(1,Math.round(C*i)),o=Math.max(1,Math.round(w*i));(r.width!==a||r.height!==o)&&(r.width=a,r.height=o),s.viewport(0,0,a,o),s.uniform2f(y.resolution,a,o),T=Math.min(window.devicePixelRatio||1,1.5);let c=Math.max(1,Math.round(C*T)),l=Math.max(1,Math.round(w*T));(t.width!==c||t.height!==l)&&(t.width=c,t.height=l)},A=e=>{let n=m.current;i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,t.width,t.height);let r=Math.max(0,n.starDensity),a=Math.min(b.length,Math.round(C*w/4200*r));if(!a)return;i.setTransform(T,0,0,T,0,0),i.globalCompositeOperation=`screen`;let o=S?0:e*Math.max(0,n.starSpeed),s=f((252+n.hue)/360)*360;for(let e=0;e<a;e+=1){let t=b[e],r=f(t.x+o*.0022*t.drift)*C,a=f(t.y-o*8e-4*t.depth+1)*w,c=S?.78:.58+Math.sin(o*(.8+t.depth)+t.phase)*.24,l=Math.max(.08,c*(.22+t.depth*.48)),u=Math.max(.35,t.size*t.depth*Math.max(.25,n.starSize));i.fillStyle=`hsla(${s}, 84%, ${72+t.depth*20}%, ${l})`,i.beginPath(),i.arc(r,a,u,0,Math.PI*2),i.fill()}i.globalCompositeOperation=`source-over`},j=e=>{E=0;let t=m.current,n=(e-O)*.001;A(n),s.uniform1f(y.time,n*t.speed),s.uniform1f(y.smokeScale,Math.max(.01,t.smokeScale)),s.uniform1f(y.smokeStrength,Math.max(0,t.smokeStrength)),s.uniform1f(y.smokeSpeed,Math.max(0,t.smokeSpeed)),s.uniform1f(y.hue,t.hue*Math.PI/180),s.uniform1f(y.saturation,Math.max(0,t.saturation)),s.uniform1f(y.glow,Math.max(0,t.glow)),s.clear(s.COLOR_BUFFER_BIT),s.drawArrays(s.TRIANGLES,0,3),D&&!document.hidden&&(E=requestAnimationFrame(j))},M=()=>{!E&&D&&!document.hidden&&(E=requestAnimationFrame(j))},N=()=>{E&&cancelAnimationFrame(E),E=0},P=()=>{document.hidden?N():M()},F=e=>{S=e.matches},I=new ResizeObserver(k),L=new IntersectionObserver(([e])=>{D=e?.isIntersecting??!0,D?M():N()});return I.observe(e),L.observe(e),document.addEventListener(`visibilitychange`,P),x.addEventListener(`change`,F),k(),M(),()=>{N(),I.disconnect(),L.disconnect(),document.removeEventListener(`visibilitychange`,P),x.removeEventListener(`change`,F),s.deleteBuffer(_),s.deleteShader(c),s.deleteShader(h),s.deleteProgram(g)}},[]);let h=m.current;return(0,s.jsxs)(`div`,{ref:n,className:r(`relative isolate h-full w-full min-h-0 min-w-0 overflow-hidden bg-[#030304]`,e),style:{background:`#05030e`},children:[(0,s.jsx)(`canvas`,{ref:u,className:`absolute inset-0 block h-full w-full`,"aria-hidden":`true`,style:{zIndex:0,pointerEvents:`none`}}),(0,s.jsx)(`canvas`,{ref:p,className:`absolute inset-0 block h-full w-full`,"aria-hidden":`true`,style:{zIndex:1,opacity:h.opacity,filter:`brightness(${h.brightness})`,transform:`scale(${h.scale})`,pointerEvents:`none`}})]})}function m(){return(0,s.jsx)(`div`,{className:`relative h-[190px] w-[340px] max-w-full overflow-hidden rounded-xl border border-border`,children:(0,s.jsx)(p,{})})}export{m as default};