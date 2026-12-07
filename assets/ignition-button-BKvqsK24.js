import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";var i=t(n(),1),a=`attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;function o(e,t,n,r=!0,i){let o=document.createElement(`canvas`);o.setAttribute(`aria-hidden`,`true`),o.style.cssText=`position:absolute;inset:0;display:block;width:100%;height:100%;`,e.appendChild(o);let s=o.getContext(`webgl`,i);if(!s)return o.remove(),null;let c=(e,t)=>{let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n},l=c(s.VERTEX_SHADER,a),u=c(s.FRAGMENT_SHADER,t),d=s.createProgram();s.attachShader(d,l),s.attachShader(d,u),s.linkProgram(d),s.useProgram(d);let f=s.createBuffer();s.bindBuffer(s.ARRAY_BUFFER,f),s.bufferData(s.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),s.STATIC_DRAW);let p=s.getAttribLocation(d,`p`);s.enableVertexAttribArray(p),s.vertexAttribPointer(p,2,s.FLOAT,!1,0,0);let m={};for(let e of n)m[e]=s.getUniformLocation(d,e);return{gl:s,uniforms:m,resize(){let e=r?Math.min(window.devicePixelRatio||1,2):1,t=Math.max(1,Math.round(o.clientWidth*e)),n=Math.max(1,Math.round(o.clientHeight*e));(o.width!==t||o.height!==n)&&(o.width=t,o.height=n,s.viewport(0,0,t,n)),s.uniform2f(m.u_res??null,t,n)},draw(){s.drawArrays(s.TRIANGLES,0,3)},dispose(){s.deleteBuffer(f),s.deleteShader(l),s.deleteShader(u),s.deleteProgram(d),s.getExtension(`WEBGL_lose_context`)?.loseContext(),o.remove()}}}var s=`
precision highp float;
uniform vec2 u_res;
uniform float u_time;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}
float noise(vec2 p){
  vec2 i=floor(p), f=fract(p);
  vec2 u=f*f*(3.0-2.0*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x),
             mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),u.x),u.y);
}
void main(){
  vec2 uv = gl_FragCoord.xy / u_res;
  float n = noise(uv * 2.5 + vec2(u_time * 0.015, u_time * 0.025));
  n += noise(uv * 5.0 - vec2(u_time * 0.01, u_time * 0.02)) * 0.5;
  vec3 col1 = vec3(0.957, 0.945, 0.918);
  vec3 col2 = vec3(0.925, 0.910, 0.880);
  vec3 finalCol = mix(col1, col2, n * 0.6 + 0.2);
  gl_FragColor = vec4(finalCol, 1.0);
}
`,c=`precision highp float;
uniform vec2 u_res;
uniform float u_time;
uniform float u_warp;
uniform float u_flash;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}
float noise(vec2 p){
  vec2 i=floor(p), f=fract(p);
  vec2 u=f*f*(3.0-2.0*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x),
             mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),u.x),u.y);
}
float fbm(vec2 p){
  float v=0.0; float a=0.5;
  for(int i=0;i<4;i++){ v+=a*noise(p); p=p*2.07+vec2(13.1,5.7); a*=0.5; }
  return v;
}
void main(){
  vec2 sc = gl_FragCoord.xy / u_res;
  vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / u_res.y;
  float r = length(uv);
  float rr = max(r, 0.08);
  float a = atan(uv.y, uv.x);
  float t = u_time;
  vec3 col = vec3(0.012, 0.011, 0.014);
  float hz = fbm(uv * 2.6 + vec2(t * 0.35, 1.7));
  col += vec3(0.13, 0.06, 0.032) * hz * (0.7 + 0.6 * u_warp);
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    float ringN = 26.0 + fi * 9.0;
    vec2 sp = vec2((a / 6.28318 + 0.5) * ringN,
                   (0.3 + fi * 0.22) / rr + t * (2.0 + fi * 1.2));
    vec2 cell = floor(sp);
    vec2 f = fract(sp);
    float h = hash(cell + fi * 17.31);
    float on = step(0.68, h);
    vec2 c = vec2(0.2 + 0.6 * hash(cell + 4.7), 0.5);
    vec2 dlt = f - c;
    float sy = mix(130.0, 8.0, u_warp);
    float star = on * exp(-(dlt.x * dlt.x * 150.0 + dlt.y * dlt.y * sy));
    float tw = 0.7 + 0.3 * sin(h * 81.0 + t * 9.0);
    tw = mix(tw, 1.0, u_warp);
    vec3 sCol = mix(vec3(1.0, 0.94, 0.85), vec3(1.0, 0.6, 0.33), step(0.9, h));
    float fade = smoothstep(0.02, 0.25, r);
    col += sCol * star * tw * fade * (1.1 + 0.7 * u_warp);
  }
  col += vec3(1.0, 0.8, 0.58) * u_warp * 0.32 * exp(-r * 4.0);
  vec2 e = sc * (1.0 - sc);
  col *= 0.3 + 0.7 * pow(e.x * e.y * 16.0, 0.3);
  col = mix(col, vec3(1.0, 0.97, 0.92), clamp(u_flash, 0.0, 1.0));
  gl_FragColor = vec4(col, 1.0);
}`;function l(e,t,n){let r=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,i=o(e,s,[`u_res`,`u_time`]),a=o(t,c,[`u_res`,`u_time`,`u_warp`,`u_flash`]),l=0,u=0,d=0,f=0,p=performance.now(),m=()=>{u=1},h=()=>{u=0},g=()=>{d=1,l=0,f=0};return n.addEventListener(`mouseenter`,m),n.addEventListener(`mouseleave`,h),n.addEventListener(`focus`,m),n.addEventListener(`blur`,h),n.addEventListener(`click`,g),{resize(){i?.resize(),a?.resize()},frame(e){let t=Math.min(.05,Math.max(0,(e-p)/1e3));p=e,l+=(u-l)*Math.min(1,t*2.6),d*=Math.exp(-4.5*t),f+=t*(.05+l*1.35),i&&(i.resize(),i.gl.uniform1f(i.uniforms.u_time,e/1e3),i.draw()),a&&(a.resize(),a.gl.uniform1f(a.uniforms.u_time,r?4:f),a.gl.uniform1f(a.uniforms.u_warp,l),a.gl.uniform1f(a.uniforms.u_flash,d),a.draw())},dispose(){n.removeEventListener(`mouseenter`,m),n.removeEventListener(`mouseleave`,h),n.removeEventListener(`focus`,m),n.removeEventListener(`blur`,h),n.removeEventListener(`click`,g),i?.dispose(),a?.dispose()}}}var u=e(),d=`invert(1) hue-rotate(180deg) saturate(.92) brightness(1.02)`;function f({label:e=`LAUNCH`,mode:t=`dark`,className:n,...a}){let o=(0,i.useRef)(null),s=(0,i.useRef)(null),c=(0,i.useRef)(null),f=(0,i.useRef)(null);return(0,i.useEffect)(()=>{let e=o.current,t=s.current,n=c.current,r=f.current;if(!e||!t||!n||!r)return;let i=l(t,n,r),a=0,u=!0,d=e=>{i.frame(e),a=u&&!document.hidden?requestAnimationFrame(d):0},p=()=>{u&&!document.hidden&&!a&&(a=requestAnimationFrame(d))},m=new IntersectionObserver(([e])=>{u=e?.isIntersecting??!0,!u&&a&&(cancelAnimationFrame(a),a=0),p()}),h=new ResizeObserver(()=>i.resize());return m.observe(e),h.observe(e),document.addEventListener(`visibilitychange`,p),p(),()=>{a&&cancelAnimationFrame(a),m.disconnect(),h.disconnect(),document.removeEventListener(`visibilitychange`,p),i.dispose()}},[]),(0,u.jsxs)(`div`,{ref:o,className:r(`relative isolate flex h-full w-full min-h-0 min-w-0 items-center justify-center overflow-hidden`,n),style:{background:t===`light`?`#f0ede7`:`#121316`,fontFamily:`'Inter', ui-sans-serif, system-ui, sans-serif`},children:[(0,u.jsx)(`div`,{ref:s,"aria-hidden":`true`,className:`pointer-events-none absolute inset-0 z-0`,style:{filter:t===`light`?void 0:d}}),(0,u.jsx)(`button`,{ref:f,type:`button`,className:`group relative z-[2] block h-[78px] w-[264px] flex-none cursor-pointer rounded-[24px] border-0 bg-[linear-gradient(180deg,#3c3f46_0%,#15171b_55%,#2a2d33_100%)] p-[7px] shadow-[0_26px_52px_rgba(15,12,10,.35),0_3px_10px_rgba(0,0,0,.35),inset_0_1px_0_rgba(255,255,255,.14)] outline-none transition-all duration-300 ease-[cubic-bezier(.34,1.4,.5,1)] hover:-translate-y-[2px] hover:shadow-[0_32px_64px_rgba(160,60,12,.3),0_4px_12px_rgba(0,0,0,.4),inset_0_1px_0_rgba(255,255,255,.16)] focus-visible:outline-2 focus-visible:outline-offset-[5px] focus-visible:outline-[#d43d17] active:translate-y-[1px] active:scale-[0.985]`,...a,children:(0,u.jsxs)(`span`,{className:`relative flex h-full w-full items-center justify-center overflow-hidden rounded-[17px] bg-[#06050a] shadow-[inset_0_2px_8px_rgba(0,0,0,.9)]`,children:[(0,u.jsx)(`span`,{ref:c,"aria-hidden":`true`,className:`absolute inset-0`}),(0,u.jsx)(`span`,{className:`pointer-events-none relative z-10 text-sm font-medium tracking-[0.34em] indent-[0.34em] text-[#fdf6ee]`,style:{textShadow:`0 0 14px rgba(255, 170, 100, .55), 0 1px 6px rgba(0, 0, 0, .9)`},children:e})]})})]})}export{f as t};