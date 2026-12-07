import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";var i=t(n(),1),a=/^(mouse|pointer|touch|click|dblclick|wheel|contextmenu)/;function o(e,t){let n=t.getBoundingClientRect(),r=e=>({identifier:e.identifier,force:e.force,clientX:e.clientX-n.left,clientY:e.clientY-n.top,pageX:e.clientX-n.left,pageY:e.clientY-n.top,screenX:e.clientX-n.left,screenY:e.clientY-n.top}),i=e=>e?Array.from(e).map(r):[];return new Proxy(e,{get(e,t){let r=e;switch(t){case`clientX`:case`pageX`:case`x`:case`screenX`:case`offsetX`:return r.clientX-n.left;case`clientY`:case`pageY`:case`y`:case`screenY`:case`offsetY`:return r.clientY-n.top;case`touches`:return i(r.touches);case`changedTouches`:return i(r.changedTouches);case`targetTouches`:return i(r.targetTouches)}let a=Reflect.get(e,t,e);return typeof a==`function`?a.bind(e):a}})}function s(e,t,n){let r=!1,i=[],s=new Set,c=new Set,l=new Set,u=[],d=[],f=t.addEventListener.bind(t),p=(e,n,r,s)=>{if(n===`message`)return;if(e===window&&n===`resize`){u.push(r);return}let c=a.test(n)?e=>r(o(e,t)):e=>r(e);e===t?f(n,c,s):e.addEventListener(n,c,s),i.push({target:e,type:n,fn:c,opts:s})};t.addEventListener=((e,n,r)=>{if(typeof n!=`function`)return f(e,n,r);p(t,e,n,r)});let m=t.getContext.bind(t);t.getContext=((e,t)=>{let n=m(e,t);return n&&(e===`webgl`||e===`webgl2`||e===`experimental-webgl`)&&d.push(n),n});let h={window:{get innerWidth(){return n.clientWidth},get innerHeight(){return n.clientHeight},get devicePixelRatio(){return Math.min(window.devicePixelRatio||1,2)},matchMedia:e=>window.matchMedia(e),location:{search:``,hash:``,href:``},performance:window.performance,addEventListener:(e,t,n)=>p(window,e,t,n),removeEventListener:()=>{},getComputedStyle:e=>window.getComputedStyle(e)},document:{getElementById:e=>e===`canvas`?t:n.querySelector(`#${e}`),querySelector:e=>/canvas/.test(e)?t:n.querySelector(e),createElement:e=>document.createElement(e),get hidden(){return document.hidden},get body(){return n},get documentElement(){return n},addEventListener:(e,t,n)=>p(document,e,t,n),removeEventListener:()=>{}},requestAnimationFrame:e=>{if(r)return 0;let t=window.requestAnimationFrame(n=>{s.delete(t),r||e(n)});return s.add(t),t},cancelAnimationFrame:e=>{s.delete(e),window.cancelAnimationFrame(e)},setTimeout:(e,t)=>{if(r)return 0;let n=window.setTimeout(()=>{c.delete(n),r||e()},t);return c.add(n),n},clearTimeout:e=>{e!==void 0&&(c.delete(e),window.clearTimeout(e))},setInterval:(e,t)=>{if(r)return 0;let n=window.setInterval(()=>!r&&e(),t);return l.add(n),n},clearInterval:e=>{e!==void 0&&(l.delete(e),window.clearInterval(e))}},g=new ResizeObserver(()=>{let e=new Event(`resize`);u.forEach(t=>t(e))});g.observe(n);try{e(h)}catch(e){console.error(`Radiant shader failed to start`,e)}return()=>{r=!0,g.disconnect(),s.forEach(e=>window.cancelAnimationFrame(e)),c.forEach(e=>window.clearTimeout(e)),l.forEach(e=>window.clearInterval(e)),i.forEach(({target:e,type:t,fn:n,opts:r})=>e.removeEventListener(t,n,r)),d.forEach(e=>e.getExtension(`WEBGL_lose_context`)?.loseContext())}}function c(e){let{window:t,document:n,requestAnimationFrame:r,cancelAnimationFrame:i,setTimeout:a,clearTimeout:o,setInterval:s,clearInterval:c}=e;(function(){var e=n.getElementById(`canvas`),i=1,a=1,o=1,s=Math.min(t.devicePixelRatio||1,2),c=!1,l=t.matchMedia(`(prefers-reduced-motion: reduce)`).matches;n.addEventListener(`visibilitychange`,function(){c=n.hidden}),t.addEventListener(`message`,function(e){e.data&&(e.data.type===`param`&&(e.data.name===`RAIN_AMOUNT`&&(i=parseFloat(e.data.value)||1),e.data.name===`REFRACTION`&&(a=parseFloat(e.data.value)||1),e.data.name===`WALK_SPEED`&&(o=parseFloat(e.data.value))),e.data.RAIN_AMOUNT!==void 0&&(i=parseFloat(e.data.RAIN_AMOUNT)),e.data.REFRACTION!==void 0&&(a=parseFloat(e.data.REFRACTION)),e.data.WALK_SPEED!==void 0&&(o=parseFloat(e.data.WALK_SPEED)))});function u(e,t,n){e==null?(e=0,t=1):t??(t=e,e=0),typeof t==`function`&&(n=t,t=e,e=0);var r=t-e;return n||=function(e){return e},e+n(Math.random())*r}function d(e){return Math.random()<=e}function f(e,t){var r=n.createElement(`canvas`);return r.width=e,r.height=t,r}var p=64;function m(e){var t=n.createElement(`canvas`);t.width=t.height=e;for(var r=t.getContext(`2d`),i=r.createImageData(e,e),a=i.data,o=e/2,s=e/2,c=0;c<e;c++)for(var l=0;l<e;l++){var u=(l-o)/o,d=(c-s)/s;d*=1+d*.15;var f=Math.sqrt(u*u+d*d);if(!(f>1)){var p=Math.max(0,1-(f/.35)**6)*255,m=(c*e+l)*4;a[m]=a[m+1]=a[m+2]=255,a[m+3]=Math.round(Math.min(255,Math.max(0,p)))}}return r.putImageData(i,0,0),t}function h(e){var t=n.createElement(`canvas`);t.width=t.height=e;for(var r=t.getContext(`2d`),i=r.createImageData(e,e),a=i.data,o=e/2,s=e/2,c=0;c<e;c++)for(var l=0;l<e;l++){var u=(l-o)/o,d=(c-s)/s;d*=1+d*.15;var f=Math.sqrt(u*u+d*d);if(!(f>1)){var p=f>.001?u/f:0,m=f>.001?d/f:0,h=f,g=Math.round(m*60*h+128),_=Math.round(p*60*h+128),v=Math.sqrt(Math.max(0,1-f*f))*255,y=(c*e+l)*4;a[y]=Math.max(0,Math.min(255,g)),a[y+1]=Math.max(0,Math.min(255,_)),a[y+2]=Math.round(v),a[y+3]=255}}return r.putImageData(i,0,0),t}var g=m(p),_=h(p),v=42;function y(){return v=(v*16807+0)%0x7fffffff,(v-1)/0x7ffffffe}function b(e,t,n){var r=e*3,i=f(r,t),a=i.getContext(`2d`);v=42;function o(t,n){n(t-e),n(t),n(t+e)}a.fillStyle=`#0a0812`,a.fillRect(0,0,r,t);for(var s=0;s<10;s++){var c=y()*e+e,l=t*.1+y()*t*.7,u=e*.2+y()*e*.45,d=y(),p=d>.55?20+y()*25:d>.25?260+y()*50:310+y()*30;o(c,function(e){var t=a.createRadialGradient(e,l,0,e,l,u);t.addColorStop(0,`hsla(`+p+`,50%,24%,0.35)`),t.addColorStop(.35,`hsla(`+p+`,40%,16%,0.18)`),t.addColorStop(.7,`hsla(`+p+`,28%,10%,0.06)`),t.addColorStop(1,`hsla(`+p+`,20%,7%,0)`),a.fillStyle=t,a.beginPath(),a.arc(e,l,u,0,Math.PI*2),a.fill()})}for(var s=0;s<30;s++){var m=y()*e+e,h=y()*t,g=y(),_=g<.35?e*.08+y()*e*.18:g<.7?e*.04+y()*e*.08:e*.015+y()*e*.03,b=y(),x,S,C,w;b<.35?(x=22+y()*22,S=75+y()*25,C=55+y()*35,w=.2+y()*.35):b<.55?(x=8+y()*14,S=80+y()*20,C=48+y()*38,w=.18+y()*.3):b<.7?(x=38+y()*20,S=70+y()*30,C=50+y()*35,w=.15+y()*.3):b<.85?(x=200+y()*40,S=50+y()*35,C=45+y()*40,w=.12+y()*.25):(x=310+y()*40,S=50+y()*35,C=50+y()*30,w=.12+y()*.22),_>e*.08&&(h=h*.6+t*.05),o(m,function(e){var t=a.createRadialGradient(e,h,0,e,h,_);t.addColorStop(0,`hsla(`+x+`,`+S+`%,`+C+`%,`+w+`)`),t.addColorStop(.3,`hsla(`+x+`,`+S+`%,`+C+`%,`+w*.6+`)`),t.addColorStop(.6,`hsla(`+x+`,`+S+`%,`+C*.75+`%,`+w*.2+`)`),t.addColorStop(1,`hsla(`+x+`,`+S+`%,`+C*.5+`%,0)`),a.fillStyle=t,a.beginPath(),a.arc(e,h,_,0,Math.PI*2),a.fill()})}for(var s=0;s<8;s++){var T=y()*e+e,E=t*.05+y()*t*.5,D=e*.01+y()*e*.03,O=y()>.25?20+y()*25:190+y()*30;o(T,function(e){var t=a.createRadialGradient(e,E,0,e,E,D);t.addColorStop(0,`hsla(`+O+`,95%,96%,0.9)`),t.addColorStop(.12,`hsla(`+O+`,90%,85%,0.7)`),t.addColorStop(.35,`hsla(`+O+`,85%,65%,0.2)`),t.addColorStop(1,`hsla(`+O+`,75%,50%,0)`),a.fillStyle=t,a.beginPath(),a.arc(e,E,D,0,Math.PI*2),a.fill();var n=D*5,r=a.createRadialGradient(e,E,0,e,E,n);r.addColorStop(0,`hsla(`+O+`,70%,60%,0.12)`),r.addColorStop(.3,`hsla(`+O+`,60%,45%,0.05)`),r.addColorStop(1,`hsla(`+O+`,50%,35%,0)`),a.fillStyle=r,a.beginPath(),a.arc(e,E,n,0,Math.PI*2),a.fill()})}for(var s=0;s<6;s++){var k=y()*e+e,A=t*.2+y()*t*.55,j=e*.03+y()*e*.07,M=y(),N=M>.6?335+y()*35:M>.3?175+y()*40:5+y()*15,P=.15+y()*.25;o(k,function(e){var t=a.createRadialGradient(e,A,0,e,A,j);t.addColorStop(0,`hsla(`+N+`,80%,60%,`+P+`)`),t.addColorStop(.4,`hsla(`+N+`,65%,45%,`+P*.4+`)`),t.addColorStop(1,`hsla(`+N+`,50%,30%,0)`),a.fillStyle=t,a.beginPath(),a.arc(e,A,j,0,Math.PI*2),a.fill()})}if(a.fillStyle=`rgba(30, 18, 10, 0.06)`,a.fillRect(0,0,r,t),n>0){var F=f(r,t);F.getContext(`2d`).drawImage(i,0,0),a.clearRect(0,0,r,t),a.filter=`blur(`+n+`px)`,a.drawImage(F,0,0),a.filter=`none`}var I=f(e,t);return I.getContext(`2d`).drawImage(i,e,0,e,t,0,0,e,t),I}var x=b(256,128,1),S=b(1024,512,4),C=[],w=null;function T(){var e=f(p,p),t=e.getContext(`2d`);C=[];for(var n=0;n<255;n++){var r=f(p,p),i=r.getContext(`2d`);t.clearRect(0,0,p,p),t.globalCompositeOperation=`source-over`,t.drawImage(_,0,0,p,p),t.globalCompositeOperation=`screen`,t.fillStyle=`rgba(0,0,`+n+`,1)`,t.fillRect(0,0,p,p),i.globalCompositeOperation=`source-over`,i.drawImage(g,0,0,p,p),i.globalCompositeOperation=`source-in`,i.drawImage(e,0,0,p,p),C.push(r)}w=f(128,128);var a=w.getContext(`2d`);a.fillStyle=`#000`,a.beginPath(),a.arc(64,64,64,0,Math.PI*2),a.fill()}var E={x:0,y:0,r:0,angle:0,spreadX:0,spreadY:0,warpX:1,warpY:1,momentum:0,momentumX:0,lastSpawn:0,nextSpawn:0,parent:null,isNew:!0,killed:!1,shrink:0},D={minR:10,maxR:32,maxDrops:1800,rainChance:.5,rainLimit:10,dropletsRate:250,dropletsSize:[2,6],dropletsCleaningRadiusMultiplier:.28,raining:!0,globalTimeScale:1,trailRate:.8,autoShrink:!0,spawnArea:[-.1,.95],trailScaleRange:[.25,.35],collisionRadius:.5,collisionRadiusIncrease:2e-4,dropFallMultiplier:1,collisionBoostMultiplier:.05,collisionBoost:1},O=0,k=0,A=1,j,M,N,P,F=1,I=0,L=[],R=0,z=null;function B(){return D.maxR-D.minR}function ee(){return O*k/A}function V(){return Math.sqrt(ee()/786432)}function H(e,t){if(!(C.length<=0)){var n=t.x,r=t.y,i=t.r,a=t.spreadX,o=t.spreadY,s=t.warpX||1,c=(t.warpY||1)+Math.min(.25,t.momentum*.012),l=Math.max(0,Math.min(1,(i-D.minR)/B()*.9));l*=1/((a+o)*.5+1),l=Math.floor(l*(C.length-1));var u=i*2*s*(a+1)*A,d=i*2*c*(o+1)*A;e.globalAlpha=1,e.globalCompositeOperation=`source-over`,t.angle==null?e.drawImage(C[l],(n-i*s*(a+1))*A,(r-i*c*(o+1))*A,u,d):(e.save(),e.translate(n*A,r*A),e.rotate(t.angle-Math.PI/2),e.drawImage(C[l],-u/2,-d/2,u,d),e.restore())}}function U(e,t,n){H(P,{x:e*F,y:t*F,r:n*F,spreadX:0,spreadY:0})}function W(e,t,n){n||=30,P.globalCompositeOperation=`destination-out`,P.drawImage(w,(e-n)*F*A,(t-n)*F*A,n*2*F*A,n*2*F*A*1.5)}function G(e){if(L.length>=D.maxDrops*V())return null;var t={};for(var n in E)E.hasOwnProperty(n)&&(t[n]=E[n]);for(var r in e)e.hasOwnProperty(r)&&(t[r]=e[r]);return t}function te(e){var t=[];if(D.raining)for(var n=D.rainLimit*e*V()*i,r=0,a=O/A/2,o=k/A/2,s=O/A,c=k/A,l=Math.sqrt(a*a+o*o);d(D.rainChance*e*V()*i)&&r<n;){r++;var f=u(D.minR,D.maxR,function(e){return e**3}),p=u(f,s-f),m=u(f,c-f),h=p-a,g=m-o,_=Math.sqrt(h*h+g*g),v=_>.5?Math.atan2(g,h):Math.random()*Math.PI*2,y=Math.min(1,_/l),b=G({x:p,y:m,r:f,angle:v,momentum:.2+y*y*2+(f-D.minR)*.08+u(.5),warpX:.8+Math.random()*.4,warpY:.85+Math.random()*.35,spreadX:1.2,spreadY:1.2});b!=null&&t.push(b)}return t}function ne(e){if(R>0&&(R-=+e,P.globalCompositeOperation=`destination-out`,P.fillStyle=`rgba(0,0,0,`+.05*e+`)`,P.fillRect(0,0,O*F,k*F)),D.raining){I+=D.dropletsRate*e*V()*i;var t=Math.floor(I);for(I-=t;t>0;)if(d(.8)&&t>=4){for(var n=Math.min(t,4+Math.floor(Math.random()*5)),r=u(O/A),a=u(k/A),o=4+Math.random()*8,s=0;s<n;s++){var c=Math.random()*Math.PI*2,l=Math.random()*o;U(r+Math.cos(c)*l,a+Math.sin(c)*l,u(D.dropletsSize[0],D.dropletsSize[1],function(e){return e*e}))}t-=n}else U(u(O/A),u(k/A),u(D.dropletsSize[0],D.dropletsSize[1],function(e){return e*e})),t--}M.drawImage(N,0,0,O,k)}function re(e){var t=[];ne(e);var n=te(e);t=t.concat(n),L.sort(function(e,t){var n=e.y*(O/A)+e.x,r=t.y*(O/A)+t.x;return n>r?1:n===r?0:-1});for(var r=O/A/2,i=k/A/2,a=Math.sqrt(r*r+i*i),o=0;o<L.length;o++){var s=L[o];if(!s.killed){if(d((s.r-D.minR*D.dropFallMultiplier)*(.1/B())*e)&&(s.momentum+=u(s.r/D.maxR*4)),D.autoShrink&&s.r<=D.minR&&d(.05*e)&&(s.shrink+=.01),s.r-=s.shrink*e,s.r<=0)s.killed=!0;else{if(D.raining&&(s.lastSpawn+=s.momentum*e*D.trailRate,s.lastSpawn>s.nextSpawn)){var c=G({x:s.x-Math.cos(s.angle)*(s.r*.01)+u(-s.r,s.r)*.1,y:s.y-Math.sin(s.angle)*(s.r*.01)+u(-s.r,s.r)*.1,r:s.r*u(D.trailScaleRange[0],D.trailScaleRange[1]),angle:s.angle,warpX:.8+Math.random()*.4,warpY:.85+Math.random()*.35,spreadY:s.momentum*.1,parent:s});c!=null&&(t.push(c),s.r*=.97**e,s.lastSpawn=0,s.nextSpawn=u(D.minR,D.maxR)-s.momentum*2*D.trailRate+(D.maxR-s.r))}s.spreadX*=.4**e,s.spreadY*=.7**e;var l=s.x-r,f=s.y-i,p=Math.sqrt(l*l+f*f),m=Math.min(1,p/a);s.momentum+=m*m*.2*e;var h=s.momentum>0;h&&!s.killed&&(s.x+=Math.cos(s.angle)*s.momentum*D.globalTimeScale,s.y+=Math.sin(s.angle)*s.momentum*D.globalTimeScale,(s.x<-s.r||s.x>O/A+s.r||s.y<-s.r||s.y>k/A+s.r)&&(s.killed=!0));var g=(h||s.isNew)&&!s.killed;if(s.isNew=!1,g)for(var _=Math.min(o+70,L.length),v=o+1;v<_;v++){var y=L[v];if(!(s===y||s.r<=y.r||s.parent===y||y.parent===s||y.killed)){var b=y.x-s.x,x=y.y-s.y;if(Math.sqrt(b*b+x*x)<(s.r+y.r)*(D.collisionRadius+s.momentum*D.collisionRadiusIncrease*e)){var S=s.r,C=y.r,w=Math.PI*S*S,T=Math.PI*C*C,E=Math.sqrt((w+T*.8)/Math.PI);E>D.maxR&&(E=D.maxR),s.r=E,s.momentumX+=b*.1,s.spreadX=0,s.spreadY=0,y.killed=!0,s.momentum=Math.max(y.momentum,Math.min(40,s.momentum+E*D.collisionBoostMultiplier+D.collisionBoost))}}}s.momentum-=Math.max(1,D.minR*.5-s.momentum)*.1*e,s.momentum<0&&(s.momentum=0),s.momentumX*=.7**e,s.killed||(t.push(s),h&&D.dropletsRate>0&&W(s.x,s.y,s.r*D.dropletsCleaningRadiusMultiplier),H(M,s))}}}L=t}function ie(){M.clearRect(0,0,O,k);var e=Date.now();z??=e;var t=(e-z)/(1/60*1e3);t>1.1&&(t=1.1),t*=D.globalTimeScale,z=e,re(t)}function ae(e,t,n){O=e,k=t,A=n,j=f(O,k),M=j.getContext(`2d`),N=f(O*F,k*F),P=N.getContext(`2d`),L=[],I=0,z=null,T()}var K=e.getContext(`webgl`,{alpha:!1,antialias:!1});if(!K)return;var oe=`precision mediump float;
attribute vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}`,se=`precision mediump float;

uniform sampler2D u_waterMap;
uniform sampler2D u_textureShine;
uniform sampler2D u_textureFg;
uniform sampler2D u_textureBg;

uniform vec2 u_resolution;
uniform vec2 u_parallax;
uniform float u_parallaxFg;
uniform float u_parallaxBg;
uniform float u_textureRatio;
uniform bool u_renderShine;
uniform bool u_renderShadow;
uniform float u_minRefraction;
uniform float u_refractionDelta;
uniform float u_brightness;
uniform float u_alphaMultiply;
uniform float u_alphaSubtract;
uniform float u_time;

vec4 blend(vec4 bg, vec4 fg) {
  vec3 bgm = bg.rgb * bg.a;
  vec3 fgm = fg.rgb * fg.a;
  float ia = 1.0 - fg.a;
  float a = (fg.a + bg.a * ia);
  vec3 rgb;
  if (a != 0.0) {
    rgb = (fgm + bgm * ia) / a;
  } else {
    rgb = vec3(0.0, 0.0, 0.0);
  }
  return vec4(rgb, a);
}

vec2 pixel() {
  return vec2(1.0, 1.0) / u_resolution;
}

vec2 parallax(float v) {
  return u_parallax * pixel() * v;
}

vec2 texCoord() {
  return vec2(gl_FragCoord.x, u_resolution.y - gl_FragCoord.y) / u_resolution;
}

vec2 scaledTexCoord() {
  float ratio = u_resolution.x / u_resolution.y;
  vec2 scale = vec2(1.0, 1.0);
  vec2 offset = vec2(0.0, 0.0);
  float ratioDelta = ratio - u_textureRatio;
  if (ratioDelta >= 0.0) {
    scale.y = (1.0 + ratioDelta);
    offset.y = ratioDelta / 2.0;
  } else {
    scale.x = (1.0 - ratioDelta);
    offset.x = -ratioDelta / 2.0;
  }
  return (texCoord() + offset) / scale;
}

vec4 fgColor(float x, float y) {
  float p2 = u_parallaxFg * 2.0;
  vec2 scale = vec2(
    (u_resolution.x + p2) / u_resolution.x,
    (u_resolution.y + p2) / u_resolution.y
  );
  vec2 scaledTC = texCoord() / scale;
  vec2 offset = vec2(
    (1.0 - (1.0 / scale.x)) / 2.0,
    (1.0 - (1.0 / scale.y)) / 2.0
  );
  return texture2D(u_waterMap,
    (scaledTC + offset) + (pixel() * vec2(x, y)) + parallax(u_parallaxFg)
  );
}

// ── Umbrella structure: ribs, panels, dome curvature ──
vec3 applyUmbrellaRibs(vec3 color, vec2 pos) {
  vec2 center = vec2(0.5, 0.5);
  vec2 dir = pos - center;
  float aspect = u_resolution.x / u_resolution.y;
  dir.x *= aspect;
  float dist = length(dir);
  float ang = atan(dir.y, dir.x);

  float PI = 3.14159265;
  float NUM_RIBS = 8.0;
  float SECTOR = PI * 2.0 / NUM_RIBS;

  // Angular distance to nearest rib
  float secAng = mod(ang + SECTOR * 0.5, SECTOR) - SECTOR * 0.5;

  // Organic wobble — ribs flex under fabric tension + per-rib variation
  float ribIdx = floor((ang + PI) / SECTOR);
  float wobble = sin(dist * 16.0 + ribIdx * 4.7) * 0.018 * dist;
  wobble += sin(dist * 37.0 - ribIdx * 2.3) * 0.008 * dist;
  wobble *= smoothstep(0.0, 0.1, dist);
  secAng += wobble;

  float angDist = abs(secAng);
  float screenDist = angDist * dist;

  // Rib width: thicker near hub, tapers toward tips
  float ribW = mix(0.006, 0.0008, smoothstep(0.0, 0.55, dist));
  float rib = 1.0 - smoothstep(ribW * 0.15, ribW, screenDist);

  // Rib fades out near the very edge (tips are thinner)
  rib *= 1.0 - smoothstep(0.55, 0.75, dist);

  // 3D depth: highlight on one side, shadow on the other
  float side = step(0.0, secAng) * 2.0 - 1.0;
  float highlight = rib * 0.06 * max(0.0, side);
  float shadow = rib * 0.14;

  // Panel billowing: fabric sags between ribs creating curved shadow
  float panelEdge = smoothstep(0.0, SECTOR * 0.35 * max(0.01, dist), screenDist);
  float panelShade = (1.0 - panelEdge * panelEdge) * 0.025 * smoothstep(0.03, 0.25, dist);

  // Alternating panel tint (slightly warmer / cooler)
  float panelIdx = floor((ang + PI) / SECTOR);
  float panelTint = mod(panelIdx, 2.0) * 0.012 - 0.006;

  // Center cap / hub
  float cap = (1.0 - smoothstep(0.008, 0.016, dist)) * 0.18;
  // Small ring around cap
  float ring = (1.0 - abs(dist - 0.02) / 0.004);
  ring = max(0.0, ring) * 0.06;

  // Dome vignette: edges darker from steeper viewing angle
  float vig = smoothstep(0.05, 0.7, dist);
  vig = vig * vig * 0.14;

  float darken = shadow + panelShade + cap + ring + vig;
  color = color * (1.0 - darken) + vec3(highlight + panelTint);

  return color;
}

void main() {
  vec2 walkOffset = vec2(u_time * 0.03, sin(u_time * 0.5) * 0.003);
  vec4 bg = texture2D(u_textureBg, scaledTexCoord() + walkOffset);

  vec4 cur = fgColor(0.0, 0.0);

  float d = cur.b;
  float x = cur.g;
  float y = cur.r;

  float a = clamp(cur.a * u_alphaMultiply - u_alphaSubtract, 0.0, 1.0);

  vec2 refraction = (vec2(x, y) - 0.5) * 2.0;
  vec2 refractionParallax = parallax(u_parallaxBg - u_parallaxFg);
  vec2 refractionPos = scaledTexCoord()
    + (pixel() * refraction * (u_minRefraction + (d * u_refractionDelta)))
    + refractionParallax;

  vec4 tex = texture2D(u_textureFg, refractionPos + walkOffset);

  if (u_renderShine) {
    float maxShine = 490.0;
    float minShine = maxShine * 0.18;
    vec2 shinePos = vec2(0.5, 0.5) + ((1.0 / 512.0) * refraction) * -(minShine + ((maxShine - minShine) * d));
    vec4 shine = texture2D(u_textureShine, shinePos);
    tex = blend(tex, shine);
  }

  vec4 fg = vec4(tex.rgb * u_brightness, a);

  if (u_renderShadow) {
    float borderAlpha = fgColor(0.0, 0.0 - (d * 6.0)).a;
    borderAlpha = borderAlpha * u_alphaMultiply - (u_alphaSubtract + 0.5);
    borderAlpha = clamp(borderAlpha, 0.0, 1.0);
    borderAlpha *= 0.2;
    vec4 border = vec4(0.0, 0.0, 0.0, borderAlpha);
    fg = blend(border, fg);
  }

  vec4 result = blend(bg, fg);
  result.rgb = applyUmbrellaRibs(result.rgb, texCoord());
  gl_FragColor = result;
}`;function q(e,t){var n=K.createShader(e);return K.shaderSource(n,t),K.compileShader(n),K.getShaderParameter(n,K.COMPILE_STATUS)||console.error(`Shader compile error:`,K.getShaderInfoLog(n)),n}var J=K.createProgram();K.attachShader(J,q(K.VERTEX_SHADER,oe)),K.attachShader(J,q(K.FRAGMENT_SHADER,se)),K.linkProgram(J),K.getProgramParameter(J,K.LINK_STATUS)||console.error(`Program link error:`,K.getProgramInfoLog(J)),K.useProgram(J);var ce=new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),Y=K.createBuffer();K.bindBuffer(K.ARRAY_BUFFER,Y),K.bufferData(K.ARRAY_BUFFER,ce,K.STATIC_DRAW);var X=K.getAttribLocation(J,`a_position`);K.enableVertexAttribArray(X),K.vertexAttribPointer(X,2,K.FLOAT,!1,0,0);var Z={resolution:K.getUniformLocation(J,`u_resolution`),textureRatio:K.getUniformLocation(J,`u_textureRatio`),renderShine:K.getUniformLocation(J,`u_renderShine`),renderShadow:K.getUniformLocation(J,`u_renderShadow`),minRefraction:K.getUniformLocation(J,`u_minRefraction`),refractionDelta:K.getUniformLocation(J,`u_refractionDelta`),brightness:K.getUniformLocation(J,`u_brightness`),alphaMultiply:K.getUniformLocation(J,`u_alphaMultiply`),alphaSubtract:K.getUniformLocation(J,`u_alphaSubtract`),parallaxBg:K.getUniformLocation(J,`u_parallaxBg`),parallaxFg:K.getUniformLocation(J,`u_parallaxFg`),parallax:K.getUniformLocation(J,`u_parallax`),time:K.getUniformLocation(J,`u_time`),waterMap:K.getUniformLocation(J,`u_waterMap`),textureShine:K.getUniformLocation(J,`u_textureShine`),textureFg:K.getUniformLocation(J,`u_textureFg`),textureBg:K.getUniformLocation(J,`u_textureBg`)},le=S.width/S.height;function Q(e,t){var n=K.createTexture();return K.activeTexture(K[`TEXTURE`+e]),K.bindTexture(K.TEXTURE_2D,n),K.texParameteri(K.TEXTURE_2D,K.TEXTURE_WRAP_S,K.CLAMP_TO_EDGE),K.texParameteri(K.TEXTURE_2D,K.TEXTURE_WRAP_T,K.CLAMP_TO_EDGE),K.texParameteri(K.TEXTURE_2D,K.TEXTURE_MIN_FILTER,K.LINEAR),K.texParameteri(K.TEXTURE_2D,K.TEXTURE_MAG_FILTER,K.LINEAR),t&&K.texImage2D(K.TEXTURE_2D,0,K.RGBA,K.RGBA,K.UNSIGNED_BYTE,t),n}var ue=Q(0,null);Q(1,f(2,2)),Q(2,x),K.texParameteri(K.TEXTURE_2D,K.TEXTURE_WRAP_S,K.REPEAT),K.texParameteri(K.TEXTURE_2D,K.TEXTURE_WRAP_T,K.REPEAT),Q(3,S),K.texParameteri(K.TEXTURE_2D,K.TEXTURE_WRAP_S,K.REPEAT),K.texParameteri(K.TEXTURE_2D,K.TEXTURE_WRAP_T,K.REPEAT);function de(){var n=t.innerWidth,r=t.innerHeight;e.width=Math.round(n*s),e.height=Math.round(r*s),e.style.width=n+`px`,e.style.height=r+`px`,K.viewport(0,0,e.width,e.height),ae(e.width,e.height,s)}var fe=Date.now();t.addEventListener(`resize`,de),de();function pe(){r(pe),c||l||(ie(),K.activeTexture(K.TEXTURE0),K.bindTexture(K.TEXTURE_2D,ue),K.texImage2D(K.TEXTURE_2D,0,K.RGBA,K.RGBA,K.UNSIGNED_BYTE,j),K.useProgram(J),K.uniform2f(Z.resolution,e.width,e.height),K.uniform1f(Z.textureRatio,le),K.uniform1i(Z.renderShine,0),K.uniform1i(Z.renderShadow,0),K.uniform1f(Z.minRefraction,256*a),K.uniform1f(Z.refractionDelta,256*a),K.uniform1f(Z.brightness,1.04),K.uniform1f(Z.alphaMultiply,6),K.uniform1f(Z.alphaSubtract,3),K.uniform1f(Z.parallaxBg,5),K.uniform1f(Z.parallaxFg,0),K.uniform2f(Z.parallax,0,0),K.uniform1f(Z.time,(Date.now()-fe)*.001*o),K.uniform1i(Z.waterMap,0),K.uniform1i(Z.textureShine,1),K.uniform1i(Z.textureFg,2),K.uniform1i(Z.textureBg,3),K.bindBuffer(K.ARRAY_BUFFER,Y),K.drawArrays(K.TRIANGLES,0,6))}function me(t,n){var r=e.getBoundingClientRect(),i=(t-r.left)/r.width*(O/A),a=(n-r.top)/r.height*(k/A),o=O/A/2,s=k/A/2,c=i-o,l=a-s,d=Math.sqrt(c*c+l*l)>.5?Math.atan2(l,c):Math.random()*Math.PI*2,f=G({x:i,y:a,r:u(D.minR*1.5,D.maxR),angle:d,momentum:1+u(3),warpX:.8+Math.random()*.4,warpY:.85+Math.random()*.35,spreadX:2,spreadY:2});f&&L.push(f);for(var p=0;p<8;p++){var m=Math.random()*Math.PI*2,h=8+Math.random()*20,g=i+Math.cos(m)*h,_=a+Math.sin(m)*h,v=g-o,y=_-s,b=Math.sqrt(v*v+y*y)>.5?Math.atan2(y,v):Math.random()*Math.PI*2,x=G({x:g,y:_,r:u(D.minR*.5,D.minR*1.2),angle:b,momentum:.5+Math.random()*1.5,warpX:.8+Math.random()*.4,warpY:.85+Math.random()*.35,spreadX:1,spreadY:1});x&&L.push(x)}for(var S=0;S<20;S++){var C=Math.random()*Math.PI*2,w=5+Math.random()*20;U(i+Math.cos(C)*w,a+Math.sin(C)*w,u(D.dropletsSize[0],D.dropletsSize[1]))}}var $=!1;function he(t,n){var r=e.getBoundingClientRect();return{x:(t-r.left)/r.width*(O/A),y:(n-r.top)/r.height*(k/A)}}function ge(e,t){var n=he(e,t),r=60*A,i=r*.5,a=r*1.5;W(n.x,n.y,r/A);for(var o=L.length-1;o>=0;o--){var s=L[o],c=s.x-n.x,l=s.y-n.y,u=Math.sqrt(c*c+l*l);if(u<i)L.splice(o,1);else if(u<a){var d=(1-(u-i)/(a-i))*20;s.x+=c/u*d,s.y+=l/u*d*.6}}}e.addEventListener(`mousedown`,function(e){$=!0,me(e.clientX,e.clientY)}),e.addEventListener(`mousemove`,function(e){$&&ge(e.clientX,e.clientY)}),e.addEventListener(`mouseup`,function(){$=!1}),e.addEventListener(`touchstart`,function(e){e.preventDefault(),$=!0,me(e.touches[0].clientX,e.touches[0].clientY)},{passive:!1}),e.addEventListener(`touchmove`,function(e){e.preventDefault(),$&&ge(e.touches[0].clientX,e.touches[0].clientY)},{passive:!1}),e.addEventListener(`touchend`,function(){$=!1}),r(pe)})()}var l=e();function u({className:e,children:t}){let n=(0,i.useRef)(null),a=(0,i.useRef)(null),[o,u]=(0,i.useState)(!1);return(0,i.useEffect)(()=>{let e=n.current;if(!e)return;if(typeof IntersectionObserver>`u`)return u(!0);let t=new IntersectionObserver(([e])=>u(e.isIntersecting));return t.observe(e),()=>t.disconnect()},[]),(0,i.useEffect)(()=>{if(o&&a.current&&n.current)return s(c,a.current,n.current)},[o]),(0,l.jsxs)(`div`,{ref:n,className:r(`relative overflow-hidden`,e),style:{background:`#0a0a0a`},children:[o?(0,l.jsx)(`canvas`,{ref:a,className:`absolute inset-0 block h-full w-full`}):null,t?(0,l.jsx)(`div`,{className:`relative h-full`,children:t}):null]})}function d(){return(0,l.jsx)(u,{className:`h-[200px] w-[360px] rounded-xl`})}export{d as default};