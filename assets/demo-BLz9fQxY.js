import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";var i=t(n(),1),a=e();function o(e){let t=0xdeadbeef,n=0x41c6ce57;for(let r=0;r<e.length;r++){let i=e.charCodeAt(r);t=Math.imul(t^i,0x9e3779b1),n=Math.imul(n^i,0x5f356495)}return t=Math.imul(t^t>>>16,0x85ebca6b),t^=Math.imul(n^n>>>13,0xc2b2ae35),n=Math.imul(n^n>>>16,0x85ebca6b),n^=Math.imul(t^t>>>13,0xc2b2ae35),[t>>>0,n>>>0]}function s(e){return function(){e|=0,e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function c(e){let t=[];for(let n=0;n<4;n++)t.push(e[0]>>n*8&255),t.push(e[1]>>n*8&255);return t.reduce((e,t)=>e+t,0)%360}function l(e,t,n){let r=n*Math.PI/180,i=t*Math.cos(r),a=t*Math.sin(r),o=e+.3963377774*i+.2158037573*a,s=e-.1055613458*i-.0638541728*a,c=e-.0894841775*i-1.291485548*a,l=o*o*o,u=s*s*s,d=c*c*c,f=4.0767416621*l-3.3077115913*u+.2309699292*d,p=-1.2684380046*l+2.6097574011*u-.3413193965*d,m=-.0041960863*l-.7034186147*u+1.707614701*d,h=e=>e<=.0031308?12.92*e:1.055*e**(1/2.4)-.055;return[Math.round(Math.max(0,Math.min(1,h(f)))*255),Math.round(Math.max(0,Math.min(1,h(p)))*255),Math.round(Math.max(0,Math.min(1,h(m)))*255)]}function u(e){let t=c(e);return[l(.8,.18,t),l(.45,.18,t)]}function d(e){let t=o(e),n=s(t[0]),[r,i]=u(t),a=[];for(let e=0;e<8;e++)a.push(n());return{S:t[0]/4294967296,H:c(t)/360,P:[a[0],a[1],a[2],a[3]],Q:[a[4],a[5],a[6],a[7]],C1:[r[0]/255,r[1]/255,r[2]/255],C2:[i[0]/255,i[1]/255,i[2]/255]}}var f=`attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}`,p=`precision mediump float;
uniform vec2 R;
uniform float S,H;
uniform vec4 P,Q;
uniform vec3 C1,C2;
uniform float T;
#define UV (gl_FragCoord.xy/R)

void main(){
  vec2 uv=UV;
  vec2 b1=vec2(P.x,P.y);
  vec2 b2=vec2(P.z,P.w);
  vec2 b3=vec2(Q.x,Q.y);
  vec2 c1=b1+vec2(sin(T*.7+b1.x*6.)*.08, cos(T*.9+b1.y*6.)*.08);
  vec2 c2=b2+vec2(sin(T*.6+2.1)*.1, cos(T*.8+1.3)*.07);
  vec2 c3=b3+vec2(sin(T*.5+4.2)*.07, cos(T*1.1+3.7)*.09);
  float breath=1.+sin(T*1.3)*.06;
  float d1=(1.-length(uv-c1)*1.5)*breath;
  float d2=(1.-length(uv-c2)*1.5)*(1.+sin(T*1.7+1.)*.05);
  float d3=(1.-length(uv-c3)*1.5)*(1.+sin(T*1.1+2.)*.05);
  vec3 col=vec3(0);
  col=1.-(1.-col)*(1.-C1*max(d1,0.));
  col=1.-(1.-col)*(1.-C2*max(d2,0.));
  vec3 c3col=mix(C1,C2,.5+sin(T*.4)*.15);
  col=1.-(1.-col)*(1.-c3col*max(d3,0.));
  col=clamp(col,0.,1.);
  gl_FragColor=vec4(col,1);
}`,m=null,h=null,g=null,_=null,v=null;function y(){if(h||(m=document.createElement(`canvas`),m.width=64,m.height=64,h=m.getContext(`webgl`,{antialias:!1,depth:!1,preserveDrawingBuffer:!0}),!h))return;g=h.createShader(h.VERTEX_SHADER),h.shaderSource(g,f),h.compileShader(g),_=h.createBuffer(),h.bindBuffer(h.ARRAY_BUFFER,_),h.bufferData(h.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),h.STATIC_DRAW);let e=h.createShader(h.FRAGMENT_SHADER);h.shaderSource(e,p),h.compileShader(e),v=h.createProgram(),h.attachShader(v,g),h.attachShader(v,e),h.linkProgram(v)}function b(e,t,n){if(y(),!h||!m||!v||!_)return;let r=e.width,i=e.height;(m.width!==r||m.height!==i)&&(m.width=r,m.height=i),h.viewport(0,0,r,i),h.useProgram(v),h.bindBuffer(h.ARRAY_BUFFER,_);let a=h.getAttribLocation(v,`a`);h.enableVertexAttribArray(a),h.vertexAttribPointer(a,2,h.FLOAT,!1,0,0),h.uniform2f(h.getUniformLocation(v,`R`),r,i),h.uniform1f(h.getUniformLocation(v,`S`),t.S),h.uniform1f(h.getUniformLocation(v,`H`),t.H),h.uniform4fv(h.getUniformLocation(v,`P`),t.P),h.uniform4fv(h.getUniformLocation(v,`Q`),t.Q),h.uniform3fv(h.getUniformLocation(v,`C1`),t.C1),h.uniform3fv(h.getUniformLocation(v,`C2`),t.C2),h.uniform1f(h.getUniformLocation(v,`T`),n),h.drawArrays(h.TRIANGLES,0,6);let o=e.getContext(`2d`);o&&(o.clearRect(0,0,r,i),o.drawImage(m,0,0))}function x({name:e,size:t=32,animated:n=!0,className:o}){let s=(0,i.useRef)(null),c=(0,i.useRef)(0),l=(0,i.useRef)(!1),u=(0,i.useRef)(0),f=(0,i.useRef)(null),[p,m]=(0,i.useState)(!1);(0,i.useEffect)(()=>(m(!0),()=>m(!1)),[]);let h=(0,i.useCallback)(()=>(f.current||=d(e),f.current),[e]);(0,i.useEffect)(()=>{f.current=null},[e]),(0,i.useEffect)(()=>{if(!p)return;let e=s.current;e&&b(e,h(),0)},[e,t,p,h]),(0,i.useEffect)(()=>{if(!n||!p)return;let e=s.current;if(!e)return;let t=null,r=n=>{if(!l.current)return;t===null&&(t=n-u.current*1e3);let i=(n-t)/1e3;u.current=i,b(e,h(),i),c.current=requestAnimationFrame(r)},i=()=>{l.current=!0,t=null,c.current=requestAnimationFrame(r)},a=()=>{l.current=!1,cancelAnimationFrame(c.current),b(e,h(),u.current)};return e.addEventListener(`mouseenter`,i),e.addEventListener(`mouseleave`,a),()=>{e.removeEventListener(`mouseenter`,i),e.removeEventListener(`mouseleave`,a),cancelAnimationFrame(c.current)}},[n,p,h]);let g=p&&window.devicePixelRatio||1;return(0,a.jsx)(`canvas`,{ref:s,width:t*g,height:t*g,className:r(`rounded-full`,o),style:{width:t,height:t}})}var S=[`xxtomm`,`max`,`hugh`,`diana`,`solo`];function C(){return(0,a.jsx)(`div`,{className:`flex items-center gap-3`,children:S.map(e=>(0,a.jsxs)(`div`,{className:`flex flex-col items-center gap-1`,children:[(0,a.jsx)(x,{className:`border`,name:e,size:32}),(0,a.jsx)(`span`,{className:`text-[11px] text-muted-foreground`,children:e})]},e))})}export{C as default};