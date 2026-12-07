import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";var i=t(n(),1),a=/^(mouse|pointer|touch|click|dblclick|wheel|contextmenu)/;function o(e,t){let n=t.getBoundingClientRect(),r=e=>({identifier:e.identifier,force:e.force,clientX:e.clientX-n.left,clientY:e.clientY-n.top,pageX:e.clientX-n.left,pageY:e.clientY-n.top,screenX:e.clientX-n.left,screenY:e.clientY-n.top}),i=e=>e?Array.from(e).map(r):[];return new Proxy(e,{get(e,t){let r=e;switch(t){case`clientX`:case`pageX`:case`x`:case`screenX`:case`offsetX`:return r.clientX-n.left;case`clientY`:case`pageY`:case`y`:case`screenY`:case`offsetY`:return r.clientY-n.top;case`touches`:return i(r.touches);case`changedTouches`:return i(r.changedTouches);case`targetTouches`:return i(r.targetTouches)}let a=Reflect.get(e,t,e);return typeof a==`function`?a.bind(e):a}})}function s(e,t,n){let r=!1,i=[],s=new Set,c=new Set,l=new Set,u=[],d=[],f=t.addEventListener.bind(t),p=(e,n,r,s)=>{if(n===`message`)return;if(e===window&&n===`resize`){u.push(r);return}let c=a.test(n)?e=>r(o(e,t)):e=>r(e);e===t?f(n,c,s):e.addEventListener(n,c,s),i.push({target:e,type:n,fn:c,opts:s})};t.addEventListener=((e,n,r)=>{if(typeof n!=`function`)return f(e,n,r);p(t,e,n,r)});let m=t.getContext.bind(t);t.getContext=((e,t)=>{let n=m(e,t);return n&&(e===`webgl`||e===`webgl2`||e===`experimental-webgl`)&&d.push(n),n});let h={window:{get innerWidth(){return n.clientWidth},get innerHeight(){return n.clientHeight},get devicePixelRatio(){return Math.min(window.devicePixelRatio||1,2)},matchMedia:e=>window.matchMedia(e),location:{search:``,hash:``,href:``},performance:window.performance,addEventListener:(e,t,n)=>p(window,e,t,n),removeEventListener:()=>{},getComputedStyle:e=>window.getComputedStyle(e)},document:{getElementById:e=>e===`canvas`?t:n.querySelector(`#${e}`),querySelector:e=>/canvas/.test(e)?t:n.querySelector(e),createElement:e=>document.createElement(e),get hidden(){return document.hidden},get body(){return n},get documentElement(){return n},addEventListener:(e,t,n)=>p(document,e,t,n),removeEventListener:()=>{}},requestAnimationFrame:e=>{if(r)return 0;let t=window.requestAnimationFrame(n=>{s.delete(t),r||e(n)});return s.add(t),t},cancelAnimationFrame:e=>{s.delete(e),window.cancelAnimationFrame(e)},setTimeout:(e,t)=>{if(r)return 0;let n=window.setTimeout(()=>{c.delete(n),r||e()},t);return c.add(n),n},clearTimeout:e=>{e!==void 0&&(c.delete(e),window.clearTimeout(e))},setInterval:(e,t)=>{if(r)return 0;let n=window.setInterval(()=>!r&&e(),t);return l.add(n),n},clearInterval:e=>{e!==void 0&&(l.delete(e),window.clearInterval(e))}},g=new ResizeObserver(()=>{let e=new Event(`resize`);u.forEach(t=>t(e))});g.observe(n);try{e(h)}catch(e){console.error(`Radiant shader failed to start`,e)}return()=>{r=!0,g.disconnect(),s.forEach(e=>window.cancelAnimationFrame(e)),c.forEach(e=>window.clearTimeout(e)),l.forEach(e=>window.clearInterval(e)),i.forEach(({target:e,type:t,fn:n,opts:r})=>e.removeEventListener(t,n,r)),d.forEach(e=>e.getExtension(`WEBGL_lose_context`)?.loseContext())}}function c(e){let{window:t,document:n,requestAnimationFrame:r,cancelAnimationFrame:i,setTimeout:a,clearTimeout:o,setInterval:s,clearInterval:c}=e;(function(){var e=n.getElementById(`canvas`),i=1,a=1,o=Math.min(t.devicePixelRatio||1,2),s=!1,c=t.matchMedia(`(prefers-reduced-motion: reduce)`).matches;n.addEventListener(`visibilitychange`,function(){s=n.hidden}),t.addEventListener(`message`,function(e){e.data&&(e.data.type===`param`&&(e.data.name===`RAIN_AMOUNT`&&(i=parseFloat(e.data.value)||1),e.data.name===`REFRACTION`&&(a=parseFloat(e.data.value)||1)),e.data.RAIN_AMOUNT!==void 0&&(i=parseFloat(e.data.RAIN_AMOUNT)),e.data.REFRACTION!==void 0&&(a=parseFloat(e.data.REFRACTION)))});function l(e,t,n){e==null?(e=0,t=1):t??(t=e,e=0),typeof t==`function`&&(n=t,t=e,e=0);var r=t-e;return n||=function(e){return e},e+n(Math.random())*r}function u(e){return Math.random()<=e}function d(e,t){var r=n.createElement(`canvas`);return r.width=e,r.height=t,r}var f=64;function p(e){var t=n.createElement(`canvas`);t.width=t.height=e;for(var r=t.getContext(`2d`),i=r.createImageData(e,e),a=i.data,o=e/2,s=e/2,c=0;c<e;c++)for(var l=0;l<e;l++){var u=(l-o)/o,d=(c-s)/s;d*=1+d*.15;var f=Math.sqrt(u*u+d*d);if(!(f>1)){var p=Math.max(0,1-(f/.35)**6)*255,m=(c*e+l)*4;a[m]=a[m+1]=a[m+2]=255,a[m+3]=Math.round(Math.min(255,Math.max(0,p)))}}return r.putImageData(i,0,0),t}function m(e){var t=n.createElement(`canvas`);t.width=t.height=e;for(var r=t.getContext(`2d`),i=r.createImageData(e,e),a=i.data,o=e/2,s=e/2,c=0;c<e;c++)for(var l=0;l<e;l++){var u=(l-o)/o,d=(c-s)/s;d*=1+d*.15;var f=Math.sqrt(u*u+d*d);if(!(f>1)){var p=f>.001?u/f:0,m=f>.001?d/f:0,h=f,g=Math.round(m*60*h+128),_=Math.round(p*60*h+128),v=Math.sqrt(Math.max(0,1-f*f))*255,y=(c*e+l)*4;a[y]=Math.max(0,Math.min(255,g)),a[y+1]=Math.max(0,Math.min(255,_)),a[y+2]=Math.round(v),a[y+3]=255}}return r.putImageData(i,0,0),t}var h=p(f),g=m(f),_=42;function v(){return _=(_*16807+0)%0x7fffffff,(_-1)/0x7ffffffe}function y(e,t,n){var r=d(e,t),i=r.getContext(`2d`);_=42;var a=i.createLinearGradient(0,0,0,t);a.addColorStop(0,`#0c0a1a`),a.addColorStop(.15,`#1a1228`),a.addColorStop(.35,`#2a1830`),a.addColorStop(.55,`#4a2520`),a.addColorStop(.75,`#6a3818`),a.addColorStop(1,`#8a4a10`),i.fillStyle=a,i.fillRect(0,0,e,t);var o=i.createLinearGradient(0,t*.3,0,t);o.addColorStop(0,`rgba(200, 100, 30, 0)`),o.addColorStop(.3,`rgba(200, 120, 40, 0.15)`),o.addColorStop(.6,`rgba(210, 140, 50, 0.3)`),o.addColorStop(1,`rgba(220, 150, 60, 0.5)`),i.fillStyle=o,i.fillRect(0,0,e,t);for(var s=[`#08060e`,`#0a0812`,`#0c0a16`,`#0e0c1a`],c=0;c<35;c++){var l=v()*e*1.3-e*.15,u=e*.02+v()*e*.12,f=t*.15+v()*t*.55,p=t-f+v()*t*.05;i.fillStyle=s[c%s.length],i.fillRect(l,p,u,f);for(var m=Math.floor(f/(t*.04)),h=Math.floor(u/(e*.02)),g=0;g<m;g++)for(var y=0;y<h;y++)if(v()>.45){var b=l+e*.005+e*.02*y,x=p+t*.01+t*.04*g,S=v();i.fillStyle=S>.3?`rgba(255, 200, 120, `+(.4+v()*.5)+`)`:S>.1?`rgba(255, 160, 80, `+(.3+v()*.4)+`)`:`rgba(180, 220, 255, `+(.2+v()*.3)+`)`,i.fillRect(b,x,e*.008,t*.02)}}for(var C=0;C<80;C++){var w=v()*e,T=t*.1+v()*t*.85,E=e*.02+v()*e*.15,D=v(),O,k,A;D<.45?(O=25+v()*20,k=80+v()*20,A=55+v()*35):D<.7?(O=10+v()*15,k=85+v()*15,A=50+v()*30):D<.85?(O=40+v()*15,k=75+v()*25,A=60+v()*30):D<.93?(O=200+v()*30,k=60+v()*30,A=50+v()*30):(O=330+v()*25,k=65+v()*25,A=55+v()*25);var j=.08+v()*.25,M=i.createRadialGradient(w,T,0,w,T,E);M.addColorStop(0,`hsla(`+O+`,`+k+`%,`+A+`%,`+j*1.3+`)`),M.addColorStop(.3,`hsla(`+O+`,`+k+`%,`+A+`%,`+j*.6+`)`),M.addColorStop(.6,`hsla(`+O+`,`+k+`%,`+A+`%,`+j*.15+`)`),M.addColorStop(1,`hsla(`+O+`,`+k+`%,`+A+`%,0)`),i.fillStyle=M,i.beginPath(),i.arc(w,T,E,0,Math.PI*2),i.fill()}for(var N=0;N<25;N++){var P=v()*e,F=t*.35+v()*t*.6,I=e*.005+v()*e*.03,L=v()>.3?20+v()*25:195+v()*30,R=i.createRadialGradient(P,F,0,P,F,I);R.addColorStop(0,`hsla(`+L+`,95%,90%,0.9)`),R.addColorStop(.2,`hsla(`+L+`,90%,75%,0.45)`),R.addColorStop(.5,`hsla(`+L+`,85%,60%,0.15)`),R.addColorStop(1,`hsla(`+L+`,80%,55%,0)`),i.fillStyle=R,i.beginPath(),i.arc(P,F,I,0,Math.PI*2),i.fill()}var z=i.createLinearGradient(0,t*.5,0,t);if(z.addColorStop(0,`rgba(200, 130, 50, 0)`),z.addColorStop(.5,`rgba(200, 130, 50, 0.06)`),z.addColorStop(1,`rgba(220, 150, 60, 0.12)`),i.fillStyle=z,i.fillRect(0,0,e,t),n>0){var B=d(e,t);B.getContext(`2d`).drawImage(r,0,0),i.clearRect(0,0,e,t),i.filter=`blur(`+n+`px)`,i.drawImage(B,0,0),i.filter=`none`}return r}var b=y(96,64,1),x=y(384,256,8),S=[],C=null;function w(){var e=d(f,f),t=e.getContext(`2d`);S=[];for(var n=0;n<255;n++){var r=d(f,f),i=r.getContext(`2d`);t.clearRect(0,0,f,f),t.globalCompositeOperation=`source-over`,t.drawImage(g,0,0,f,f),t.globalCompositeOperation=`screen`,t.fillStyle=`rgba(0,0,`+n+`,1)`,t.fillRect(0,0,f,f),i.globalCompositeOperation=`source-over`,i.drawImage(h,0,0,f,f),i.globalCompositeOperation=`source-in`,i.drawImage(e,0,0,f,f),S.push(r)}C=d(128,128);var a=C.getContext(`2d`);a.fillStyle=`#000`,a.beginPath(),a.arc(64,64,64,0,Math.PI*2),a.fill()}var T={x:0,y:0,r:0,spreadX:0,spreadY:0,momentum:0,momentumX:0,lastSpawn:0,nextSpawn:0,parent:null,isNew:!0,killed:!1,shrink:0},E={minR:20,maxR:50,maxDrops:900,rainChance:.35,rainLimit:6,dropletsRate:120,dropletsSize:[2,5],dropletsCleaningRadiusMultiplier:.28,raining:!0,globalTimeScale:1,trailRate:1,autoShrink:!0,spawnArea:[-.1,.95],trailScaleRange:[.25,.35],collisionRadius:.45,collisionRadiusIncrease:2e-4,dropFallMultiplier:1,collisionBoostMultiplier:.05,collisionBoost:1},D=0,O=0,k=1,A,j,M,N,P=1,F=0,I=[],L=0,R=null;function z(){return E.maxR-E.minR}function B(){return D*O/k}function V(){return Math.sqrt(B()/786432)}function H(e,t){if(!(S.length<=0)){var n=t.x,r=t.y,i=t.r,a=t.spreadX,o=t.spreadY,s=1,c=1.5,l=Math.max(0,Math.min(1,(i-E.minR)/z()*.9));l*=1/((a+o)*.5+1),l=Math.floor(l*(S.length-1)),e.globalAlpha=1,e.globalCompositeOperation=`source-over`,e.drawImage(S[l],(n-i*s*(a+1))*k,(r-i*c*(o+1))*k,i*2*s*(a+1)*k,i*2*c*(o+1)*k)}}function U(e,t,n){H(N,{x:e*P,y:t*P,r:n*P,spreadX:0,spreadY:0})}function W(e,t,n){n||=30,N.globalCompositeOperation=`destination-out`,N.drawImage(C,(e-n)*P*k,(t-n)*P*k,n*2*P*k,n*2*P*k*1.5)}function G(e){if(I.length>=E.maxDrops*V())return null;var t={};for(var n in T)T.hasOwnProperty(n)&&(t[n]=T[n]);for(var r in e)e.hasOwnProperty(r)&&(t[r]=e[r]);return t}function ee(e){var t=[];if(E.raining)for(var n=E.rainLimit*e*V()*i,r=0;u(E.rainChance*e*V()*i)&&r<n;){r++;var a=l(E.minR,E.maxR,function(e){return e**3}),o=G({x:l(D/k),y:l(O/k*E.spawnArea[0],O/k*E.spawnArea[1]),r:a,momentum:1+(a-E.minR)*.1+l(2),spreadX:1.5,spreadY:1.5});o!=null&&t.push(o)}return t}function te(e){if(L>0&&(L-=+e,N.globalCompositeOperation=`destination-out`,N.fillStyle=`rgba(0,0,0,`+.05*e+`)`,N.fillRect(0,0,D*P,O*P)),E.raining){F+=E.dropletsRate*e*V()*i;var t=Math.floor(F);for(F-=t;t>0;)if(u(.8)&&t>=4){for(var n=Math.min(t,4+Math.floor(Math.random()*5)),r=l(D/k),a=l(O/k),o=4+Math.random()*8,s=0;s<n;s++){var c=Math.random()*Math.PI*2,d=Math.random()*o;U(r+Math.cos(c)*d,a+Math.sin(c)*d,l(E.dropletsSize[0],E.dropletsSize[1],function(e){return e*e}))}t-=n}else U(l(D/k),l(O/k),l(E.dropletsSize[0],E.dropletsSize[1],function(e){return e*e})),t--}j.drawImage(M,0,0,D,O)}function ne(e){var t=[];te(e);var n=ee(e);t=t.concat(n),I.sort(function(e,t){var n=e.y*(D/k)+e.x,r=t.y*(D/k)+t.x;return n>r?1:n===r?0:-1});for(var r=0;r<I.length;r++){var i=I[r];if(!i.killed){if(u((i.r-E.minR*E.dropFallMultiplier)*(.1/z())*e)&&(i.momentum+=l(i.r/E.maxR*4)),E.autoShrink&&i.r<=E.minR&&u(.05*e)&&(i.shrink+=.01),i.r-=i.shrink*e,i.r<=0)i.killed=!0;else{if(E.raining&&(i.lastSpawn+=i.momentum*e*E.trailRate,i.lastSpawn>i.nextSpawn)){var a=G({x:i.x+l(-i.r,i.r)*.1,y:i.y-i.r*.01,r:i.r*l(E.trailScaleRange[0],E.trailScaleRange[1]),spreadY:i.momentum*.1,parent:i});a!=null&&(t.push(a),i.r*=.97**e,i.lastSpawn=0,i.nextSpawn=l(E.minR,E.maxR)-i.momentum*2*E.trailRate+(E.maxR-i.r))}i.spreadX*=.4**e,i.spreadY*=.7**e;var o=i.momentum>0;o&&!i.killed&&(i.y+=i.momentum*E.globalTimeScale,i.x+=i.momentumX*E.globalTimeScale,i.y>O/k+i.r&&(i.killed=!0));var s=(o||i.isNew)&&!i.killed;if(i.isNew=!1,s)for(var c=Math.min(r+70,I.length),d=r+1;d<c;d++){var f=I[d];if(!(i===f||i.r<=f.r||i.parent===f||f.parent===i||f.killed)){var p=f.x-i.x,m=f.y-i.y;if(Math.sqrt(p*p+m*m)<(i.r+f.r)*(E.collisionRadius+i.momentum*E.collisionRadiusIncrease*e)){var h=i.r,g=f.r,_=Math.PI*h*h,v=Math.PI*g*g,y=Math.sqrt((_+v*.8)/Math.PI);y>E.maxR&&(y=E.maxR),i.r=y,i.momentumX+=p*.1,i.spreadX=0,i.spreadY=0,f.killed=!0,i.momentum=Math.max(f.momentum,Math.min(40,i.momentum+y*E.collisionBoostMultiplier+E.collisionBoost))}}}i.momentum-=Math.max(1,E.minR*.5-i.momentum)*.1*e,i.momentum<0&&(i.momentum=0),i.momentumX*=.7**e,i.killed||(t.push(i),o&&E.dropletsRate>0&&W(i.x,i.y,i.r*E.dropletsCleaningRadiusMultiplier),H(j,i))}}}I=t}function re(){j.clearRect(0,0,D,O);var e=Date.now();R??=e;var t=(e-R)/(1/60*1e3);t>1.1&&(t=1.1),t*=E.globalTimeScale,R=e,ne(t)}function ie(e,t,n){D=e,O=t,k=n,A=d(D,O),j=A.getContext(`2d`),M=d(D*P,O*P),N=M.getContext(`2d`),I=[],F=0,R=null,w()}var K=e.getContext(`webgl`,{alpha:!1,antialias:!1});if(!K)return;var ae=`precision mediump float;
attribute vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}`,oe=`precision mediump float;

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

void main() {
  vec4 bg = texture2D(u_textureBg, scaledTexCoord() + parallax(u_parallaxBg));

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

  vec4 tex = texture2D(u_textureFg, refractionPos);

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

  gl_FragColor = blend(bg, fg);
}`;function q(e,t){var n=K.createShader(e);return K.shaderSource(n,t),K.compileShader(n),K.getShaderParameter(n,K.COMPILE_STATUS)||console.error(`Shader compile error:`,K.getShaderInfoLog(n)),n}var J=K.createProgram();K.attachShader(J,q(K.VERTEX_SHADER,ae)),K.attachShader(J,q(K.FRAGMENT_SHADER,oe)),K.linkProgram(J),K.getProgramParameter(J,K.LINK_STATUS)||console.error(`Program link error:`,K.getProgramInfoLog(J)),K.useProgram(J);var se=new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),Y=K.createBuffer();K.bindBuffer(K.ARRAY_BUFFER,Y),K.bufferData(K.ARRAY_BUFFER,se,K.STATIC_DRAW);var X=K.getAttribLocation(J,`a_position`);K.enableVertexAttribArray(X),K.vertexAttribPointer(X,2,K.FLOAT,!1,0,0);var Z={resolution:K.getUniformLocation(J,`u_resolution`),textureRatio:K.getUniformLocation(J,`u_textureRatio`),renderShine:K.getUniformLocation(J,`u_renderShine`),renderShadow:K.getUniformLocation(J,`u_renderShadow`),minRefraction:K.getUniformLocation(J,`u_minRefraction`),refractionDelta:K.getUniformLocation(J,`u_refractionDelta`),brightness:K.getUniformLocation(J,`u_brightness`),alphaMultiply:K.getUniformLocation(J,`u_alphaMultiply`),alphaSubtract:K.getUniformLocation(J,`u_alphaSubtract`),parallaxBg:K.getUniformLocation(J,`u_parallaxBg`),parallaxFg:K.getUniformLocation(J,`u_parallaxFg`),parallax:K.getUniformLocation(J,`u_parallax`),waterMap:K.getUniformLocation(J,`u_waterMap`),textureShine:K.getUniformLocation(J,`u_textureShine`),textureFg:K.getUniformLocation(J,`u_textureFg`),textureBg:K.getUniformLocation(J,`u_textureBg`)},ce=x.width/x.height;function Q(e,t){var n=K.createTexture();return K.activeTexture(K[`TEXTURE`+e]),K.bindTexture(K.TEXTURE_2D,n),K.texParameteri(K.TEXTURE_2D,K.TEXTURE_WRAP_S,K.CLAMP_TO_EDGE),K.texParameteri(K.TEXTURE_2D,K.TEXTURE_WRAP_T,K.CLAMP_TO_EDGE),K.texParameteri(K.TEXTURE_2D,K.TEXTURE_MIN_FILTER,K.LINEAR),K.texParameteri(K.TEXTURE_2D,K.TEXTURE_MAG_FILTER,K.LINEAR),t&&K.texImage2D(K.TEXTURE_2D,0,K.RGBA,K.RGBA,K.UNSIGNED_BYTE,t),n}var le=Q(0,null);Q(1,d(2,2)),Q(2,b),Q(3,x);function ue(){var n=t.innerWidth,r=t.innerHeight;e.width=Math.round(n*o),e.height=Math.round(r*o),e.style.width=n+`px`,e.style.height=r+`px`,K.viewport(0,0,e.width,e.height),ie(e.width,e.height,o)}t.addEventListener(`resize`,ue),ue();function de(){r(de),s||c||(re(),K.activeTexture(K.TEXTURE0),K.bindTexture(K.TEXTURE_2D,le),K.texImage2D(K.TEXTURE_2D,0,K.RGBA,K.RGBA,K.UNSIGNED_BYTE,A),K.useProgram(J),K.uniform2f(Z.resolution,e.width,e.height),K.uniform1f(Z.textureRatio,ce),K.uniform1i(Z.renderShine,0),K.uniform1i(Z.renderShadow,0),K.uniform1f(Z.minRefraction,256*a),K.uniform1f(Z.refractionDelta,256*a),K.uniform1f(Z.brightness,1.04),K.uniform1f(Z.alphaMultiply,6),K.uniform1f(Z.alphaSubtract,3),K.uniform1f(Z.parallaxBg,5),K.uniform1f(Z.parallaxFg,20),K.uniform2f(Z.parallax,0,0),K.uniform1i(Z.waterMap,0),K.uniform1i(Z.textureShine,1),K.uniform1i(Z.textureFg,2),K.uniform1i(Z.textureBg,3),K.bindBuffer(K.ARRAY_BUFFER,Y),K.drawArrays(K.TRIANGLES,0,6))}function fe(t,n){var r=e.getBoundingClientRect(),i=(t-r.left)/r.width*(D/k),a=(n-r.top)/r.height*(O/k),o=G({x:i,y:a,r:l(E.minR*1.5,E.maxR),momentum:1+l(3),spreadX:2,spreadY:2});o&&I.push(o);for(var s=0;s<8;s++){var c=Math.random()*Math.PI*2,u=10+Math.random()*30,d=l(E.minR*.5,E.minR*1.2),f=G({x:i+Math.cos(c)*u,y:a+Math.sin(c)*u,r:d,momentum:.5+Math.random()*1.5,spreadX:1,spreadY:1});f&&I.push(f)}for(var p=0;p<20;p++){var m=Math.random()*Math.PI*2,h=5+Math.random()*25;U(i+Math.cos(m)*h,a+Math.sin(m)*h,l(E.dropletsSize[0],E.dropletsSize[1]))}}var $=!1;function pe(t,n){var r=e.getBoundingClientRect();return{x:(t-r.left)/r.width*(D/k),y:(n-r.top)/r.height*(O/k)}}function me(e,t){var n=pe(e,t),r=60*k,i=r*.5,a=r*1.5;W(n.x,n.y,r/k);for(var o=I.length-1;o>=0;o--){var s=I[o],c=s.x-n.x,l=s.y-n.y,u=Math.sqrt(c*c+l*l);if(u<i)I.splice(o,1);else if(u<a){var d=(1-(u-i)/(a-i))*20;s.x+=c/u*d,s.y+=l/u*d*.6}}}e.addEventListener(`mousedown`,function(e){$=!0,fe(e.clientX,e.clientY)}),e.addEventListener(`mousemove`,function(e){$&&me(e.clientX,e.clientY)}),e.addEventListener(`mouseup`,function(){$=!1}),e.addEventListener(`touchstart`,function(e){e.preventDefault(),$=!0,fe(e.touches[0].clientX,e.touches[0].clientY)},{passive:!1}),e.addEventListener(`touchmove`,function(e){e.preventDefault(),$&&me(e.touches[0].clientX,e.touches[0].clientY)},{passive:!1}),e.addEventListener(`touchend`,function(){$=!1}),r(de)})()}var l=e();function u({className:e,children:t}){let n=(0,i.useRef)(null),a=(0,i.useRef)(null),[o,u]=(0,i.useState)(!1);return(0,i.useEffect)(()=>{let e=n.current;if(!e)return;if(typeof IntersectionObserver>`u`)return u(!0);let t=new IntersectionObserver(([e])=>u(e.isIntersecting));return t.observe(e),()=>t.disconnect()},[]),(0,i.useEffect)(()=>{if(o&&a.current&&n.current)return s(c,a.current,n.current)},[o]),(0,l.jsxs)(`div`,{ref:n,className:r(`relative overflow-hidden`,e),style:{background:`#0a0a0a`},children:[o?(0,l.jsx)(`canvas`,{ref:a,className:`absolute inset-0 block h-full w-full`}):null,t?(0,l.jsx)(`div`,{className:`relative h-full`,children:t}):null]})}function d(){return(0,l.jsx)(u,{className:`h-[200px] w-[360px] rounded-xl`})}export{d as default};