import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./arrow-right-XhQ4XVny.js";import{t as i}from"./utils-Bf1by-XQ.js";var a=t(n(),1),o=`attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;function s(e,t,n,r=!0,i){let a=document.createElement(`canvas`);a.setAttribute(`aria-hidden`,`true`),a.style.cssText=`position:absolute;inset:0;display:block;width:100%;height:100%;`,e.appendChild(a);let s=a.getContext(`webgl`,i);if(!s)return a.remove(),null;let c=(e,t)=>{let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n},l=c(s.VERTEX_SHADER,o),u=c(s.FRAGMENT_SHADER,t),d=s.createProgram();s.attachShader(d,l),s.attachShader(d,u),s.linkProgram(d),s.useProgram(d);let f=s.createBuffer();s.bindBuffer(s.ARRAY_BUFFER,f),s.bufferData(s.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),s.STATIC_DRAW);let p=s.getAttribLocation(d,`p`);s.enableVertexAttribArray(p),s.vertexAttribPointer(p,2,s.FLOAT,!1,0,0);let m={};for(let e of n)m[e]=s.getUniformLocation(d,e);return{gl:s,uniforms:m,resize(){let e=r?Math.min(window.devicePixelRatio||1,2):1,t=Math.max(1,Math.round(a.clientWidth*e)),n=Math.max(1,Math.round(a.clientHeight*e));(a.width!==t||a.height!==n)&&(a.width=t,a.height=n,s.viewport(0,0,t,n)),s.uniform2f(m.u_res??null,t,n)},draw(){s.drawArrays(s.TRIANGLES,0,3)},dispose(){s.deleteBuffer(f),s.deleteShader(l),s.deleteShader(u),s.deleteProgram(d),s.getExtension(`WEBGL_lose_context`)?.loseContext(),a.remove()}}}var c=`
precision mediump float;
uniform vec2 u_res;
uniform float u_time;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.0; a *= 0.5; }
  return v;
}
void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  uv.x *= u_res.x / u_res.y;
  float t = u_time * 0.15;
  vec2 q = vec2(fbm(uv + t), fbm(uv + vec2(1.0) + t));
  vec2 r = vec2(fbm(uv + 1.0*q + vec2(1.7, 9.2) + 0.15*t),
                fbm(uv + 1.0*q + vec2(8.3, 2.8) + 0.126*t));
  float f = fbm(uv + r);
  vec3 col = mix(vec3(0.01, 0.02, 0.03), vec3(0.01, 0.04, 0.07), f);
  col = mix(col, vec3(0.02, 0.07, 0.12), clamp(length(q) * 0.5, 0.0, 1.0));
  vec2 e = gl_FragCoord.xy / u_res * (1.0 - gl_FragCoord.xy / u_res);
  col *= 0.5 + 0.5 * pow(e.x * e.y * 15.0, 0.3);
  gl_FragColor = vec4(col, 1.0);
}
`,l=`precision highp float;
uniform vec2 u_res;
uniform float u_time;
uniform float u_level;
uniform float u_tilt;
uniform float u_slosh;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}
float noise(vec2 p){
  vec2 i=floor(p), f=fract(p);
  vec2 u=f*f*(3.0-2.0*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x),
             mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),u.x),u.y);
}
float fbm(vec2 p){
  float v=0.0; float a=0.5;
  for(int i=0;i<4;i++){ v+=a*noise(p); p=p*2.04+vec2(11.3,7.1); a*=0.5; }
  return v;
}
void main(){
  vec2 uv = gl_FragCoord.xy / u_res;
  float ar = u_res.x / u_res.y;
  float x = uv.x * ar;
  float t = u_time;
  float amp = 0.012 + u_slosh * 0.045;
  float surf = u_level
    + u_tilt * (uv.x - 0.5) * 0.34
    + amp * sin(x * 5.1 + t * 4.6)
    + amp * 0.62 * sin(x * 9.7 + t * (-6.8) + 1.7)
    + amp * 0.38 * sin(x * 14.3 + t * 8.9 + 4.2);
  float d = surf - uv.y;
  vec3 col = mix(vec3(0.03, 0.06, 0.1), vec3(0.05, 0.09, 0.15), uv.y);
  col += vec3(0.02, 0.05, 0.1) * pow(max(0.0, 1.0 - abs(uv.y - 0.88) * 6.0), 2.0);
  float inside = smoothstep(0.0, 0.012, d);
  float depth = clamp(d / max(u_level, 0.001), 0.0, 1.0);
  vec3 liq = mix(vec3(0.0, 0.9, 1.0), vec3(0.02, 0.15, 0.45), depth);
  float caust = fbm(vec2(x * 4.2, (uv.y + t * 0.14) * 4.2));
  liq *= 0.8 + 0.42 * caust;
  liq += vec3(0.02, 0.25, 0.35) * pow(max(0.0, d * 3.0), 1.5) * u_slosh;
  col = mix(col, liq, inside);
  col += vec3(0.4, 0.9, 1.0) * exp(-abs(d) * 80.0) * 0.85;
  col += vec3(0.8, 0.98, 1.0) * exp(-abs(d) * 220.0) * 0.5;
  vec2 e = uv * (1.0 - uv);
  col *= 0.55 + 0.45 * pow(e.x * e.y * 16.0, 0.22);
  gl_FragColor = vec4(col, 1.0);
}`,u=.56;function d(e,t,n){let r=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,i=s(e,c,[`u_res`,`u_time`]),a=s(t,l,[`u_res`,`u_time`,`u_level`,`u_tilt`,`u_slosh`]);a||(n.style.background=`linear-gradient(to top, #0284c7 0%, #06b6d4 52%, #a5f3fc 55%, #050b11 56%)`);let o=u,d=0,f=.4,p=0,m=0,h=null,g=performance.now(),_=performance.now(),v=e=>{let t=n.getBoundingClientRect(),r=(e.clientX-t.left)/Math.max(1,t.width);h!==null&&(f=Math.min(1.4,f+Math.abs(r-h)*2.6)),h=r,m=Math.max(-1,Math.min(1,(r-.5)*2))},y=()=>{h=null,m=0},b=()=>{f=Math.min(1.4,f+.5)},x=()=>{d=1,f=Math.min(1.4,f+.7)};return n.addEventListener(`mousemove`,v),n.addEventListener(`mouseleave`,y),n.addEventListener(`focus`,b),n.addEventListener(`click`,x),{resize(){i?.resize(),a?.resize()},frame(e){let t=Math.min(.05,Math.max(0,(e-g)/1e3));g=e,f*=Math.exp(-1.5*t),d*=Math.exp(-1.1*t),p+=(m-p)*Math.min(1,t*5);let n=u-.36*d;o+=(n-o)*Math.min(1,t*5.5),i&&(i.resize(),i.gl.uniform1f(i.uniforms.u_time,(e-_)/1e3),i.draw()),a&&(a.resize(),a.gl.uniform1f(a.uniforms.u_time,r?2:e/1e3),a.gl.uniform1f(a.uniforms.u_level,o),a.gl.uniform1f(a.uniforms.u_tilt,p),a.gl.uniform1f(a.uniforms.u_slosh,r?.25:f),a.draw())},dispose(){n.removeEventListener(`mousemove`,v),n.removeEventListener(`mouseleave`,y),n.removeEventListener(`focus`,b),n.removeEventListener(`click`,x),i?.dispose(),a?.dispose()}}}var f=e(),p=`invert(1) hue-rotate(180deg) saturate(.92) brightness(1.02)`;function m({label:e=`SURGE`,mode:t=`dark`,className:n,...o}){let s=(0,a.useRef)(null),c=(0,a.useRef)(null),l=(0,a.useRef)(null),u=(0,a.useRef)(null);return(0,a.useEffect)(()=>{let e=s.current,t=c.current,n=l.current,r=u.current;if(!e||!t||!n||!r)return;let i=d(t,n,r),a=0,o=!0,f=e=>{i.frame(e),a=o&&!document.hidden?requestAnimationFrame(f):0},p=()=>{o&&!document.hidden&&!a&&(a=requestAnimationFrame(f))},m=new IntersectionObserver(([e])=>{o=e?.isIntersecting??!0,!o&&a&&(cancelAnimationFrame(a),a=0),p()}),h=new ResizeObserver(()=>i.resize());return m.observe(e),h.observe(e),document.addEventListener(`visibilitychange`,p),p(),()=>{a&&cancelAnimationFrame(a),m.disconnect(),h.disconnect(),document.removeEventListener(`visibilitychange`,p),i.dispose()}},[]),(0,f.jsxs)(`div`,{ref:s,className:i(`relative isolate flex h-full w-full min-h-0 min-w-0 items-center justify-center overflow-hidden`,n),style:{background:t===`light`?`#f4f7fb`:`#03090d`,fontFamily:`'Inter', ui-sans-serif, system-ui, sans-serif`},children:[(0,f.jsx)(`div`,{ref:c,"aria-hidden":`true`,className:`pointer-events-none absolute inset-0 z-0`,style:{filter:t===`dark`?void 0:p}}),(0,f.jsxs)(`button`,{ref:u,type:`button`,className:`relative z-[2] flex h-[70px] w-[250px] flex-none cursor-pointer items-center justify-center overflow-hidden rounded-[18px] border-0 bg-[#050b11] p-0 shadow-[0_22px_44px_rgba(4,24,36,0.35),0_3px_9px_rgba(5,10,15,0.4),inset_0_0_0_1px_rgba(255,255,255,0.05)] transition-all duration-300 ease-out hover:-translate-y-[2px] hover:shadow-[0_28px_56px_rgba(6,182,212,0.25),0_4px_11px_rgba(5,10,15,0.45)] focus-visible:outline-2 focus-visible:outline-offset-[5px] focus-visible:outline-[#06b6d4] active:translate-y-[1px] active:scale-[0.985]`,...o,children:[(0,f.jsx)(`span`,{ref:l,"aria-hidden":`true`,className:`absolute inset-0`}),(0,f.jsxs)(`span`,{className:`pointer-events-none relative z-10 flex items-center gap-2 text-sm font-normal tracking-[0.3em] indent-[0.3em] text-[#e0faff] drop-shadow-[0_1px_10px_rgba(0,18,25,0.85)]`,children:[e,(0,f.jsx)(r,{"aria-hidden":`true`,className:`ml-1 size-[18px] opacity-80`,strokeWidth:1.5})]})]})]})}export{m as t};