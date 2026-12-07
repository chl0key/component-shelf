import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";var i=t(n(),1),a=/^(mouse|pointer|touch|click|dblclick|wheel|contextmenu)/;function o(e,t){let n=t.getBoundingClientRect(),r=e=>({identifier:e.identifier,force:e.force,clientX:e.clientX-n.left,clientY:e.clientY-n.top,pageX:e.clientX-n.left,pageY:e.clientY-n.top,screenX:e.clientX-n.left,screenY:e.clientY-n.top}),i=e=>e?Array.from(e).map(r):[];return new Proxy(e,{get(e,t){let r=e;switch(t){case`clientX`:case`pageX`:case`x`:case`screenX`:case`offsetX`:return r.clientX-n.left;case`clientY`:case`pageY`:case`y`:case`screenY`:case`offsetY`:return r.clientY-n.top;case`touches`:return i(r.touches);case`changedTouches`:return i(r.changedTouches);case`targetTouches`:return i(r.targetTouches)}let a=Reflect.get(e,t,e);return typeof a==`function`?a.bind(e):a}})}function s(e,t,n){let r=!1,i=[],s=new Set,c=new Set,l=new Set,u=[],d=[],f=t.addEventListener.bind(t),p=(e,n,r,s)=>{if(n===`message`)return;if(e===window&&n===`resize`){u.push(r);return}let c=a.test(n)?e=>r(o(e,t)):e=>r(e);e===t?f(n,c,s):e.addEventListener(n,c,s),i.push({target:e,type:n,fn:c,opts:s})};t.addEventListener=((e,n,r)=>{if(typeof n!=`function`)return f(e,n,r);p(t,e,n,r)});let m=t.getContext.bind(t);t.getContext=((e,t)=>{let n=m(e,t);return n&&(e===`webgl`||e===`webgl2`||e===`experimental-webgl`)&&d.push(n),n});let h={window:{get innerWidth(){return n.clientWidth},get innerHeight(){return n.clientHeight},get devicePixelRatio(){return Math.min(window.devicePixelRatio||1,2)},matchMedia:e=>window.matchMedia(e),location:{search:``,hash:``,href:``},performance:window.performance,addEventListener:(e,t,n)=>p(window,e,t,n),removeEventListener:()=>{},getComputedStyle:e=>window.getComputedStyle(e)},document:{getElementById:e=>e===`canvas`?t:n.querySelector(`#${e}`),querySelector:e=>/canvas/.test(e)?t:n.querySelector(e),createElement:e=>document.createElement(e),get hidden(){return document.hidden},get body(){return n},get documentElement(){return n},addEventListener:(e,t,n)=>p(document,e,t,n),removeEventListener:()=>{}},requestAnimationFrame:e=>{if(r)return 0;let t=window.requestAnimationFrame(n=>{s.delete(t),r||e(n)});return s.add(t),t},cancelAnimationFrame:e=>{s.delete(e),window.cancelAnimationFrame(e)},setTimeout:(e,t)=>{if(r)return 0;let n=window.setTimeout(()=>{c.delete(n),r||e()},t);return c.add(n),n},clearTimeout:e=>{e!==void 0&&(c.delete(e),window.clearTimeout(e))},setInterval:(e,t)=>{if(r)return 0;let n=window.setInterval(()=>!r&&e(),t);return l.add(n),n},clearInterval:e=>{e!==void 0&&(l.delete(e),window.clearInterval(e))}},g=new ResizeObserver(()=>{let e=new Event(`resize`);u.forEach(t=>t(e))});g.observe(n);try{e(h)}catch(e){console.error(`Radiant shader failed to start`,e)}return()=>{r=!0,g.disconnect(),s.forEach(e=>window.cancelAnimationFrame(e)),c.forEach(e=>window.clearTimeout(e)),l.forEach(e=>window.clearInterval(e)),i.forEach(({target:e,type:t,fn:n,opts:r})=>e.removeEventListener(t,n,r)),d.forEach(e=>e.getExtension(`WEBGL_lose_context`)?.loseContext())}}function c(e){let{window:t,document:n,requestAnimationFrame:r,cancelAnimationFrame:i,setTimeout:a,clearTimeout:o,setInterval:s,clearInterval:c}=e;(function(){var e=n.getElementById(`canvas`),i=t.matchMedia(`(prefers-reduced-motion: reduce)`).matches,a=e.getContext(`webgl`,{alpha:!1,antialias:!1});if(!a)return;var o=`attribute vec2 a_pos; void main(){gl_Position=vec4(a_pos,0,1);}`,s=`precision highp float;
uniform float u_time;
uniform vec2 u_res;
uniform float u_modeSpeed;
uniform float u_complexity;
uniform vec2 u_mouse;

float hash(vec2 p){
  vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
  p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
}

float chladni(vec2 p, float n, float m){
  float pi=3.14159265;
  return cos(n*pi*p.x)*cos(m*pi*p.y) - cos(m*pi*p.x)*cos(n*pi*p.y);
}

// Get mode pair using time — no arrays needed
vec2 getMode(float idx){
  // 6 beautiful Chladni mode pairs
  if(idx<1.0) return vec2(1.0,2.0);
  if(idx<2.0) return vec2(2.0,3.0);
  if(idx<3.0) return vec2(3.0,5.0);
  if(idx<4.0) return vec2(1.0,4.0);
  if(idx<5.0) return vec2(2.0,5.0);
  return vec2(3.0,4.0);
}

void main(){
  vec2 uv=(gl_FragCoord.xy-u_res*0.5)/min(u_res.x,u_res.y);
  float t=u_time*u_modeSpeed;

  vec2 p=uv*2.0;

  // Mouse-driven node shift
  if (u_mouse.x > 0.0) {
    vec2 mouseNorm = (u_mouse - u_res * 0.5) / min(u_res.x, u_res.y);
    p += mouseNorm * 1.5;
  }

  // Circular plate
  float plateDist=length(uv);
  float plateMask=smoothstep(0.52,0.47,plateDist);

  // Cycle through modes
  float modeTime=t*0.15;
  float modeIdx=mod(modeTime,6.0);
  float idx0=floor(modeIdx);
  float idx1=mod(idx0+1.0,6.0);
  float blend=fract(modeIdx);
  blend=blend*blend*(3.0-2.0*blend);

  vec2 mode0=getMode(idx0);
  vec2 mode1=getMode(idx1);

  float cScale=u_complexity/5.0;

  float c0=chladni(p,mode0.x*cScale,mode0.y*cScale);
  float c1=chladni(p,mode1.x*cScale,mode1.y*cScale);
  float c=mix(c0,c1,blend);

  // Secondary pattern for richness
  float cb0=chladni(p+0.03,mode0.x*cScale+0.5,mode0.y*cScale+0.5);
  float cb1=chladni(p+0.03,mode1.x*cScale+0.5,mode1.y*cScale+0.5);
  float cb=mix(cb0,cb1,blend);

  // Sand on nodal lines — use smoothstep for wide, visible lines
  float w=0.3+0.1*sin(t*0.5);
  float sand=1.0-smoothstep(0.0,w,abs(c));
  float sand2=(1.0-smoothstep(0.0,w*1.3,abs(cb)))*0.35;
  sand=max(sand,sand2);
  sand=pow(sand,0.6);

  // Grain texture
  float grain=hash(gl_FragCoord.xy+fract(t*0.1)*100.0);
  float grainMask=smoothstep(0.1,0.4,sand);
  sand*=0.8+0.2*grain*grainMask;

  // Color
  vec3 plate=vec3(0.03,0.025,0.02);
  vec3 sandCol=mix(vec3(0.65,0.45,0.22),vec3(0.95,0.78,0.40),sand);

  // Bloom
  float bloom=1.0-smoothstep(0.0,w*2.5,abs(c));

  vec3 col=mix(plate,sandCol,sand);
  col+=vec3(0.25,0.17,0.07)*bloom*0.4;

  // Plate reflection
  float reflAngle=atan(uv.y,uv.x)+t*0.05;
  float refl=0.02*(0.5+0.5*sin(reflAngle*3.0))*smoothstep(0.55,0.2,plateDist);
  col+=vec3(0.12,0.10,0.06)*refl*(1.0-sand);

  // Edge glow
  float edge=smoothstep(0.5,0.43,plateDist)*smoothstep(0.38,0.46,plateDist);
  col+=vec3(0.10,0.07,0.03)*edge;

  col*=plateMask;
  col+=vec3(0.008,0.006,0.004)*(1.0-plateMask);

  // Vignette
  float vig=1.0-smoothstep(0.3,0.85,plateDist);
  col*=0.75+0.25*vig;

  // Grain
  col+=(hash(gl_FragCoord.xy+t*73.0)-0.5)*0.012;
  col=pow(max(col,0.0),vec3(0.95));

  gl_FragColor=vec4(clamp(col,0.0,1.0),1.0);
}`;function c(e,t){var n=a.createShader(e);return a.shaderSource(n,t),a.compileShader(n),a.getShaderParameter(n,a.COMPILE_STATUS)||console.error(`Shader error:`,a.getShaderInfoLog(n)),n}var l=a.createProgram();a.attachShader(l,c(a.VERTEX_SHADER,o)),a.attachShader(l,c(a.FRAGMENT_SHADER,s)),a.linkProgram(l),a.getProgramParameter(l,a.LINK_STATUS)||console.error(`Link error:`,a.getProgramInfoLog(l)),a.useProgram(l);var u=a.createBuffer();a.bindBuffer(a.ARRAY_BUFFER,u),a.bufferData(a.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),a.STATIC_DRAW);var d=a.getAttribLocation(l,`a_pos`);a.enableVertexAttribArray(d),a.vertexAttribPointer(d,2,a.FLOAT,!1,0,0);var f=a.getUniformLocation(l,`u_time`),p=a.getUniformLocation(l,`u_res`),m=a.getUniformLocation(l,`u_modeSpeed`),h=a.getUniformLocation(l,`u_complexity`),g=a.getUniformLocation(l,`u_mouse`),_=.5,v=5,y=-1,b=-1,x=Math.min(t.devicePixelRatio||1,2),S=!0,C=!0;function w(){S=!1;var t=Math.round(e.clientWidth*x),n=Math.round(e.clientHeight*x);(e.width!==t||e.height!==n)&&(e.width=t,e.height=n,a.viewport(0,0,t,n),a.uniform2f(p,e.width,e.height))}function T(e){C&&(S&&w(),a.uniform1f(f,i?0:e*.001),a.uniform1f(m,_),a.uniform1f(h,v),a.uniform2f(g,y,b),a.drawArrays(a.TRIANGLES,0,3),r(T))}t.addEventListener(`resize`,function(){S=!0}),w(),r(T),n.addEventListener(`visibilitychange`,function(){n.hidden?C=!1:(C=!0,r(T))}),e.addEventListener(`mousemove`,function(t){y=t.clientX*x,b=(e.clientHeight-t.clientY)*x}),e.addEventListener(`mouseleave`,function(){y=-1,b=-1}),e.addEventListener(`touchstart`,function(t){var n=t.touches[0];y=n.clientX*x,b=(e.clientHeight-n.clientY)*x},{passive:!0}),e.addEventListener(`touchmove`,function(t){var n=t.touches[0];y=n.clientX*x,b=(e.clientHeight-n.clientY)*x},{passive:!0}),e.addEventListener(`touchend`,function(){y=-1,b=-1}),t.addEventListener(`message`,function(e){if(e.data&&e.data.type===`param`)switch(e.data.name){case`MODE_SPEED`:_=e.data.value;break;case`COMPLEXITY`:v=e.data.value}})})()}var l=e();function u({className:e,children:t}){let n=(0,i.useRef)(null),a=(0,i.useRef)(null),[o,u]=(0,i.useState)(!1);return(0,i.useEffect)(()=>{let e=n.current;if(!e)return;if(typeof IntersectionObserver>`u`)return u(!0);let t=new IntersectionObserver(([e])=>u(e.isIntersecting));return t.observe(e),()=>t.disconnect()},[]),(0,i.useEffect)(()=>{if(o&&a.current&&n.current)return s(c,a.current,n.current)},[o]),(0,l.jsxs)(`div`,{ref:n,className:r(`relative overflow-hidden`,e),style:{background:`#0a0a0a`},children:[o?(0,l.jsx)(`canvas`,{ref:a,className:`absolute inset-0 block h-full w-full`}):null,t?(0,l.jsx)(`div`,{className:`relative h-full`,children:t}):null]})}function d(){return(0,l.jsx)(u,{className:`h-[200px] w-[360px] rounded-xl`})}export{d as default};