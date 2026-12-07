import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";var i=t(n(),1),a=/^(mouse|pointer|touch|click|dblclick|wheel|contextmenu)/;function o(e,t){let n=t.getBoundingClientRect(),r=e=>({identifier:e.identifier,force:e.force,clientX:e.clientX-n.left,clientY:e.clientY-n.top,pageX:e.clientX-n.left,pageY:e.clientY-n.top,screenX:e.clientX-n.left,screenY:e.clientY-n.top}),i=e=>e?Array.from(e).map(r):[];return new Proxy(e,{get(e,t){let r=e;switch(t){case`clientX`:case`pageX`:case`x`:case`screenX`:case`offsetX`:return r.clientX-n.left;case`clientY`:case`pageY`:case`y`:case`screenY`:case`offsetY`:return r.clientY-n.top;case`touches`:return i(r.touches);case`changedTouches`:return i(r.changedTouches);case`targetTouches`:return i(r.targetTouches)}let a=Reflect.get(e,t,e);return typeof a==`function`?a.bind(e):a}})}function s(e,t,n){let r=!1,i=[],s=new Set,c=new Set,l=new Set,u=[],d=[],f=t.addEventListener.bind(t),p=(e,n,r,s)=>{if(n===`message`)return;if(e===window&&n===`resize`){u.push(r);return}let c=a.test(n)?e=>r(o(e,t)):e=>r(e);e===t?f(n,c,s):e.addEventListener(n,c,s),i.push({target:e,type:n,fn:c,opts:s})};t.addEventListener=((e,n,r)=>{if(typeof n!=`function`)return f(e,n,r);p(t,e,n,r)});let m=t.getContext.bind(t);t.getContext=((e,t)=>{let n=m(e,t);return n&&(e===`webgl`||e===`webgl2`||e===`experimental-webgl`)&&d.push(n),n});let h={window:{get innerWidth(){return n.clientWidth},get innerHeight(){return n.clientHeight},get devicePixelRatio(){return Math.min(window.devicePixelRatio||1,2)},matchMedia:e=>window.matchMedia(e),location:{search:``,hash:``,href:``},performance:window.performance,addEventListener:(e,t,n)=>p(window,e,t,n),removeEventListener:()=>{},getComputedStyle:e=>window.getComputedStyle(e)},document:{getElementById:e=>e===`canvas`?t:n.querySelector(`#${e}`),querySelector:e=>/canvas/.test(e)?t:n.querySelector(e),createElement:e=>document.createElement(e),get hidden(){return document.hidden},get body(){return n},get documentElement(){return n},addEventListener:(e,t,n)=>p(document,e,t,n),removeEventListener:()=>{}},requestAnimationFrame:e=>{if(r)return 0;let t=window.requestAnimationFrame(n=>{s.delete(t),r||e(n)});return s.add(t),t},cancelAnimationFrame:e=>{s.delete(e),window.cancelAnimationFrame(e)},setTimeout:(e,t)=>{if(r)return 0;let n=window.setTimeout(()=>{c.delete(n),r||e()},t);return c.add(n),n},clearTimeout:e=>{e!==void 0&&(c.delete(e),window.clearTimeout(e))},setInterval:(e,t)=>{if(r)return 0;let n=window.setInterval(()=>!r&&e(),t);return l.add(n),n},clearInterval:e=>{e!==void 0&&(l.delete(e),window.clearInterval(e))}},g=new ResizeObserver(()=>{let e=new Event(`resize`);u.forEach(t=>t(e))});g.observe(n);try{e(h)}catch(e){console.error(`Radiant shader failed to start`,e)}return()=>{r=!0,g.disconnect(),s.forEach(e=>window.cancelAnimationFrame(e)),c.forEach(e=>window.clearTimeout(e)),l.forEach(e=>window.clearInterval(e)),i.forEach(({target:e,type:t,fn:n,opts:r})=>e.removeEventListener(t,n,r)),d.forEach(e=>e.getExtension(`WEBGL_lose_context`)?.loseContext())}}function c(e){let{window:t,document:n,requestAnimationFrame:r,cancelAnimationFrame:i,setTimeout:a,clearTimeout:o,setInterval:s,clearInterval:c}=e;(function(){var e=n.getElementById(`canvas`),i=t.matchMedia(`(prefers-reduced-motion: reduce)`).matches,s=new URLSearchParams(t.location.search),c=parseFloat(s.get(`p`))||1,l=.8,u=1,d=e.getContext(`webgl`,{alpha:!1,antialias:!1,preserveDrawingBuffer:!1,powerPreference:`high-performance`});if(!d){console.error(`no webgl`);return}var f=d.getExtension(`OES_texture_float`);d.getExtension(`OES_texture_float_linear`);var p=d.getExtension(`OES_texture_half_float`);d.getExtension(`OES_texture_half_float_linear`);var m=d.UNSIGNED_BYTE;p&&(m=p.HALF_FLOAT_OES),f&&(m=d.FLOAT),m===d.FLOAT||p&&p.HALF_FLOAT_OES;var h=.3,g=128,_=128,v=800,y=600,ee=`attribute vec2 a_pos;
varying vec2 v_uv;
void main(){
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}`,te=`precision highp float;
varying vec2 v_uv;
uniform sampler2D u_vel;
uniform sampler2D u_qty;
uniform vec2 u_txl;
uniform float u_dt;
uniform float u_diss;
void main(){
  vec2 vel = texture2D(u_vel, v_uv).xy;
  // vel in grid/s → multiply by txl to get UV/s
  vec2 pos = clamp(v_uv - vel * u_txl * u_dt, vec2(0.0), vec2(1.0));
  gl_FragColor = u_diss * texture2D(u_qty, pos);
}`,ne=`precision highp float;
varying vec2 v_uv;
uniform sampler2D u_vel;
uniform vec2 u_txl;
void main(){
  float L = texture2D(u_vel, v_uv - vec2(u_txl.x, 0.0)).x;
  float R = texture2D(u_vel, v_uv + vec2(u_txl.x, 0.0)).x;
  float B = texture2D(u_vel, v_uv - vec2(0.0, u_txl.y)).y;
  float T = texture2D(u_vel, v_uv + vec2(0.0, u_txl.y)).y;
  gl_FragColor = vec4(0.5 * (R - L + T - B), 0.0, 0.0, 1.0);
}`,re=`precision highp float;
varying vec2 v_uv;
uniform sampler2D u_pres;
uniform sampler2D u_div;
uniform vec2 u_txl;
void main(){
  float L = texture2D(u_pres, v_uv - vec2(u_txl.x, 0.0)).x;
  float R = texture2D(u_pres, v_uv + vec2(u_txl.x, 0.0)).x;
  float B = texture2D(u_pres, v_uv - vec2(0.0, u_txl.y)).x;
  float T = texture2D(u_pres, v_uv + vec2(0.0, u_txl.y)).x;
  float d = texture2D(u_div, v_uv).x;
  gl_FragColor = vec4((L + R + B + T - d) * 0.25, 0.0, 0.0, 1.0);
}`,ie=`precision highp float;
varying vec2 v_uv;
uniform sampler2D u_pres;
uniform sampler2D u_vel;
uniform vec2 u_txl;
void main(){
  float L = texture2D(u_pres, v_uv - vec2(u_txl.x, 0.0)).x;
  float R = texture2D(u_pres, v_uv + vec2(u_txl.x, 0.0)).x;
  float B = texture2D(u_pres, v_uv - vec2(0.0, u_txl.y)).x;
  float T = texture2D(u_pres, v_uv + vec2(0.0, u_txl.y)).x;
  vec2 v = texture2D(u_vel, v_uv).xy;
  gl_FragColor = vec4(v - 0.5 * vec2(R - L, T - B), 0.0, 1.0);
}`,ae=`precision highp float;
varying vec2 v_uv;
uniform sampler2D u_vel;
uniform vec2 u_txl;
void main(){
  float L = texture2D(u_vel, v_uv - vec2(u_txl.x, 0.0)).y;
  float R = texture2D(u_vel, v_uv + vec2(u_txl.x, 0.0)).y;
  float B = texture2D(u_vel, v_uv - vec2(0.0, u_txl.y)).x;
  float T = texture2D(u_vel, v_uv + vec2(0.0, u_txl.y)).x;
  gl_FragColor = vec4(0.5 * (R - L - (T - B)), 0.0, 0.0, 1.0);
}`,oe=`precision highp float;
varying vec2 v_uv;
uniform sampler2D u_vel;
uniform sampler2D u_vort;
uniform vec2 u_txl;
uniform float u_curl;
uniform float u_dt;
void main(){
  float L = abs(texture2D(u_vort, v_uv - vec2(u_txl.x, 0.0)).x);
  float R = abs(texture2D(u_vort, v_uv + vec2(u_txl.x, 0.0)).x);
  float B = abs(texture2D(u_vort, v_uv - vec2(0.0, u_txl.y)).x);
  float T = abs(texture2D(u_vort, v_uv + vec2(0.0, u_txl.y)).x);
  float c = texture2D(u_vort, v_uv).x;
  vec2 eta = normalize(vec2(T - B, R - L) + vec2(1e-5));
  vec2 f = u_curl * vec2(eta.y, -eta.x) * c;
  vec2 v = texture2D(u_vel, v_uv).xy;
  gl_FragColor = vec4(v + f * u_dt, 0.0, 1.0);
}`,se=`precision highp float;
varying vec2 v_uv;
uniform sampler2D u_src;
uniform vec2 u_pt;
uniform vec3 u_val;
uniform float u_rad;
uniform float u_asp;
void main(){
  vec2 d = v_uv - u_pt;
  d.x *= u_asp;
  float g = exp(-dot(d,d) / (u_rad * u_rad));
  vec4 base = texture2D(u_src, v_uv);
  gl_FragColor = vec4(base.xyz + g * u_val, 1.0);
}`,ce=`precision highp float;
varying vec2 v_uv;
uniform sampler2D u_dye;
uniform vec2 u_res;
uniform float u_intensity;

float luma(vec3 c){ return dot(c, vec3(0.2126,0.7152,0.0722)); }

void main(){
  vec4 dyeSamp = texture2D(u_dye, v_uv);
  vec3 col = dyeSamp.rgb * u_intensity;

  // Rose-gold metallic rim sheen on pigmented areas
  float pg = luma(col);
  vec2 vn = v_uv * 2.0 - 1.0;
  float rim = max(0.0, dot(normalize(vn + vec2(0.0)), normalize(vec2(0.5, 0.8))));
  rim = pow(rim, 5.0);
  col += vec3(1.0, 0.72, 0.78) * rim * pg * 0.7;

  // Bloom: two-pass cross — tight inner + wide outer for soft diffuse glow
  vec2 bx1 = 3.0 / u_res;
  vec3 b1 = (
    texture2D(u_dye, v_uv + vec2(bx1.x,0.0)).rgb +
    texture2D(u_dye, v_uv - vec2(bx1.x,0.0)).rgb +
    texture2D(u_dye, v_uv + vec2(0.0,bx1.y)).rgb +
    texture2D(u_dye, v_uv - vec2(0.0,bx1.y)).rgb
  ) * 0.25 * u_intensity;
  vec2 bx2 = 7.0 / u_res;
  vec3 b2 = (
    texture2D(u_dye, v_uv + vec2(bx2.x,0.0)).rgb +
    texture2D(u_dye, v_uv - vec2(bx2.x,0.0)).rgb +
    texture2D(u_dye, v_uv + vec2(0.0,bx2.y)).rgb +
    texture2D(u_dye, v_uv - vec2(0.0,bx2.y)).rgb
  ) * 0.25 * u_intensity;
  vec3 b = b1 * 0.6 + b2 * 0.4;
  col += b * max(0.0, luma(b) - 0.40) * 0.35;

  // Vignette
  float vig = pow(1.0 - dot(vn * vec2(0.6,0.75), vn * vec2(0.6,0.75)), 0.5);
  col *= clamp(vig, 0.0, 1.0);

  // Tone map: Reinhard keeps saturation at high values
  col = col / (col + vec3(0.75));

  // Gamma
  col = pow(max(col, vec3(0.0)), vec3(0.9));

  gl_FragColor = vec4(col, 1.0);
}`;function b(e,t){var n=d.createShader(e);return d.shaderSource(n,t),d.compileShader(n),d.getShaderParameter(n,d.COMPILE_STATUS)?n:(console.error(`Shader error:`,d.getShaderInfoLog(n),t.slice(0,80)),null)}function x(e){var t=b(d.VERTEX_SHADER,ee),n=b(d.FRAGMENT_SHADER,e);if(!t||!n)return null;var r=d.createProgram();if(d.attachShader(r,t),d.attachShader(r,n),d.linkProgram(r),!d.getProgramParameter(r,d.LINK_STATUS))return console.error(`Link error:`,d.getProgramInfoLog(r)),null;r.u={};for(var i=d.getProgramParameter(r,d.ACTIVE_UNIFORMS),a=0;a<i;a++){var o=d.getActiveUniform(r,a);r.u[o.name]=d.getUniformLocation(r,o.name)}return r.apos=d.getAttribLocation(r,`a_pos`),r}var S=x(te),C=x(ne),w=x(re),T=x(ie),E=x(ae),D=x(oe),O=x(se),k=x(ce);if(!S||!C||!w||!T||!E||!D||!O||!k){console.error(`lipstick-smear: failed to build programs`);return}var A=d.createBuffer();d.bindBuffer(d.ARRAY_BUFFER,A),d.bufferData(d.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),d.STATIC_DRAW);function j(e){d.useProgram(e),d.bindBuffer(d.ARRAY_BUFFER,A),d.enableVertexAttribArray(e.apos),d.vertexAttribPointer(e.apos,2,d.FLOAT,!1,0,0)}function M(e,t,n,r){e.u[t]!=null&&(d.uniform1i(e.u[t],n),d.activeTexture(d.TEXTURE0+n),d.bindTexture(d.TEXTURE_2D,r))}var N=function(){d.drawArrays(d.TRIANGLES,0,3)};function le(e,t,n){var r=d.createTexture();return d.bindTexture(d.TEXTURE_2D,r),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_MIN_FILTER,d.LINEAR),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_MAG_FILTER,d.LINEAR),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_WRAP_S,d.CLAMP_TO_EDGE),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_WRAP_T,d.CLAMP_TO_EDGE),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,e,t,0,d.RGBA,n,null),r}function P(e,t,n){var r=le(e,t,n),i=d.createFramebuffer();d.bindFramebuffer(d.FRAMEBUFFER,i),d.framebufferTexture2D(d.FRAMEBUFFER,d.COLOR_ATTACHMENT0,d.TEXTURE_2D,r,0);var a=d.checkFramebufferStatus(d.FRAMEBUFFER);return d.bindFramebuffer(d.FRAMEBUFFER,null),a!==d.FRAMEBUFFER_COMPLETE&&console.warn(`FBO incomplete:`,a,`type:`,n),{fbo:i,tex:r,w:e,h:t}}function F(e,t,n){return{a:P(e,t,n),b:P(e,t,n),get read(){return this._r||=this.a},get write(){return this._w||=this.b},swap:function(){var e=this._r;this._r=this._w,this._w=e}}}var I,L,R,z,B;function ue(){var n=Math.min(t.devicePixelRatio||1,2)*c;v=Math.max(1,Math.round(e.clientWidth*n)),y=Math.max(1,Math.round(e.clientHeight*n)),g=Math.max(1,Math.round(v*h)),_=Math.max(1,Math.round(y*h)),e.width=v,e.height=y;var r=m;I=F(g,_,r),L=F(g,_,r),R=F(g,_,r),z=P(g,_,r),B=P(g,_,r)}function V(e){e?(d.bindFramebuffer(d.FRAMEBUFFER,e.fbo),d.viewport(0,0,e.w,e.h)):(d.bindFramebuffer(d.FRAMEBUFFER,null),d.viewport(0,0,v,y))}function de(e){V(e),d.clearColor(0,0,0,0),d.clear(d.COLOR_BUFFER_BIT)}function fe(e,t,n,r,i){j(S),V(n.write),M(S,`u_vel`,0,e.read.tex),M(S,`u_qty`,1,t.read.tex),d.uniform2f(S.u.u_txl,1/g,1/_),d.uniform1f(S.u.u_dt,i),d.uniform1f(S.u.u_diss,r),N(),n.swap()}function pe(e){j(C),V(z),M(C,`u_vel`,0,e.read.tex),d.uniform2f(C.u.u_txl,1/g,1/_),N()}function me(e){de(R.read),de(R.write);for(var t=0;t<e;t++)j(w),V(R.write),M(w,`u_pres`,0,R.read.tex),M(w,`u_div`,1,z.tex),d.uniform2f(w.u.u_txl,1/g,1/_),N(),R.swap()}function he(e){j(T),V(I.write),M(T,`u_pres`,0,R.read.tex),M(T,`u_vel`,1,e.read.tex),d.uniform2f(T.u.u_txl,1/g,1/_),N(),I.swap()}function ge(e,t,n){j(E),V(B),M(E,`u_vel`,0,e.read.tex),d.uniform2f(E.u.u_txl,1/g,1/_),N(),j(D),V(I.write),M(D,`u_vel`,0,e.read.tex),M(D,`u_vort`,1,B.tex),d.uniform2f(D.u.u_txl,1/g,1/_),d.uniform1f(D.u.u_curl,t),d.uniform1f(D.u.u_dt,n),N(),I.swap()}function H(e,t,n,r,i,a,o){j(O),V(e.write),M(O,`u_src`,0,e.read.tex),d.uniform2f(O.u.u_pt,t,n),d.uniform3f(O.u.u_val,r,i,a),d.uniform1f(O.u.u_rad,o),d.uniform1f(O.u.u_asp,g/_),N(),e.swap()}for(var U=[[1,.08,.58],[.86,.08,.24],[1,0,1],[.72,.43,.47],[.95,.18,.45],[.8,.02,.28]],W=[{cx:.22,cy:.35,rx:.18,ry:.28,spd:.28,cBase:0},{cx:.78,cy:.3,rx:.18,ry:.25,spd:.24,cBase:1},{cx:.25,cy:.7,rx:.2,ry:.24,spd:.32,cBase:2},{cx:.75,cy:.72,rx:.18,ry:.24,spd:.26,cBase:3},{cx:.5,cy:.5,rx:.32,ry:.28,spd:.2,cBase:4},{cx:.5,cy:.18,rx:.38,ry:.14,spd:.35,cBase:5}],G=[],K=0;K<W.length;K++){var q=W[K];G.push({cx:q.cx,cy:q.cy,rx:q.rx,ry:q.ry,phase:K/W.length*Math.PI*2,spd:q.spd+Math.random()*.08,velScale:8+Math.random()*6,dyeRad:.055+Math.random()*.035,velRad:.045+Math.random()*.025,cBase:q.cBase,cPhase:Math.random()*Math.PI*2,px:q.cx,py:q.cy})}function _e(e,t){for(var n=0;n<G.length;n++){var r=G[n],i=r.cx+Math.cos(e*r.spd+r.phase)*r.rx,a=r.cy+Math.sin(e*r.spd*.73+r.phase+1.2)*r.ry;i=Math.max(.05,Math.min(.95,i)),a=Math.max(.05,Math.min(.95,a));var o=i-r.px,s=a-r.py,c=Math.sqrt(o*o+s*s)+1e-6,l=o/c*r.velScale,u=s/c*r.velScale,d=Math.sin(e*.28+r.cPhase)*.5+.5,f=U[r.cBase],p=U[(r.cBase+1)%U.length],m=f[0]*(1-d)+p[0]*d,h=f[1]*(1-d)+p[1]*d,g=f[2]*(1-d)+p[2]*d,_=Math.min(t*12,.16);H(I,i,a,l,u,0,r.velRad),H(L,i,a,m*_,h*_,g*_,r.dyeRad),r.px=i,r.py=a}}function ve(){for(var e=[[.15,.2,0],[.5,.18,1],[.85,.22,2],[.12,.55,3],[.45,.5,4],[.8,.48,5],[.2,.8,0],[.55,.78,2],[.88,.75,1],[.35,.35,3],[.65,.65,4],[.5,.9,5]],t=0;t<e.length;t++){var n=e[t][0],r=e[t][1],i=U[e[t][2]%U.length];H(I,n,r,(Math.random()-.5)*8,(Math.random()-.5)*8,0,.1),H(L,n,r,i[0]*.7,i[1]*.7,i[2]*.7,.1)}}var ye=0,J=0,Y=!1;function be(e){var t=Math.max(.994-l*.006,.96),n=Math.max(.998-l*.003,.98),r=Math.max(5,18-l*8);fe(I,I,I,t,e),ge(I,r,e),_e(ye,e),pe(I),me(25),he(I),fe(I,L,L,n,e)}function xe(e){if(!Y&&!i){var t=J?Math.min((e-J)/1e3,.033):.016;J=e,ye+=t,be(t)}V(null),j(k),M(k,`u_dye`,0,L.read.tex),d.uniform2f(k.u.u_res,v,y),d.uniform1f(k.u.u_intensity,u),N(),r(xe)}n.addEventListener(`visibilitychange`,function(){Y=n.hidden,Y||(J=0)});var Se;t.addEventListener(`resize`,function(){o(Se),Se=a(function(){ue(),ve()},250)}),t.addEventListener(`message`,function(e){e.data&&e.data.type===`param`&&(e.data.name===`VISCOSITY`&&(l=Math.max(.1,Math.min(2,+e.data.value||l))),e.data.name===`COLOR_INTENSITY`&&(u=Math.max(.3,Math.min(2,+e.data.value||u))))});var X=!1,Z=0,Q=0;function $(t,n){var r=e.getBoundingClientRect();return{x:(t-r.left)/r.width,y:1-(n-r.top)/r.height}}function Ce(e,t){var n=$(e,t),r=n.x-Z,i=n.y-Q;Z=n.x,Q=n.y;var a=Math.sqrt(r*r+i*i);if(!(a<1e-4)){var o=Math.min(a*200,1)*25;H(I,n.x,n.y,r/a*o,i/a*o,0,.04);var s=U[Math.floor(Math.random()*U.length)],c=.12;H(L,n.x,n.y,s[0]*c,s[1]*c,s[2]*c,.035)}}e.addEventListener(`mousedown`,function(e){X=!0;var t=$(e.clientX,e.clientY);Z=t.x,Q=t.y}),e.addEventListener(`mousemove`,function(e){X&&Ce(e.clientX,e.clientY)}),t.addEventListener(`mouseup`,function(){X=!1}),e.addEventListener(`touchstart`,function(e){e.preventDefault(),X=!0;var t=e.touches[0],n=$(t.clientX,t.clientY);Z=n.x,Q=n.y},{passive:!1}),e.addEventListener(`touchmove`,function(e){if(e.preventDefault(),X){var t=e.touches[0];Ce(t.clientX,t.clientY)}},{passive:!1}),e.addEventListener(`touchend`,function(){X=!1}),ue(),ve(),r(xe)})()}var l=e();function u({className:e,children:t}){let n=(0,i.useRef)(null),a=(0,i.useRef)(null),[o,u]=(0,i.useState)(!1);return(0,i.useEffect)(()=>{let e=n.current;if(!e)return;if(typeof IntersectionObserver>`u`)return u(!0);let t=new IntersectionObserver(([e])=>u(e.isIntersecting));return t.observe(e),()=>t.disconnect()},[]),(0,i.useEffect)(()=>{if(o&&a.current&&n.current)return s(c,a.current,n.current)},[o]),(0,l.jsxs)(`div`,{ref:n,className:r(`relative overflow-hidden`,e),style:{background:`#0a0a0a`},children:[o?(0,l.jsx)(`canvas`,{ref:a,className:`absolute inset-0 block h-full w-full`}):null,t?(0,l.jsx)(`div`,{className:`relative h-full`,children:t}):null]})}function d(){return(0,l.jsx)(u,{className:`h-[200px] w-[360px] rounded-xl`})}export{d as default};