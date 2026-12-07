import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";var i=t(n(),1),a=/^(mouse|pointer|touch|click|dblclick|wheel|contextmenu)/;function o(e,t){let n=t.getBoundingClientRect(),r=e=>({identifier:e.identifier,force:e.force,clientX:e.clientX-n.left,clientY:e.clientY-n.top,pageX:e.clientX-n.left,pageY:e.clientY-n.top,screenX:e.clientX-n.left,screenY:e.clientY-n.top}),i=e=>e?Array.from(e).map(r):[];return new Proxy(e,{get(e,t){let r=e;switch(t){case`clientX`:case`pageX`:case`x`:case`screenX`:case`offsetX`:return r.clientX-n.left;case`clientY`:case`pageY`:case`y`:case`screenY`:case`offsetY`:return r.clientY-n.top;case`touches`:return i(r.touches);case`changedTouches`:return i(r.changedTouches);case`targetTouches`:return i(r.targetTouches)}let a=Reflect.get(e,t,e);return typeof a==`function`?a.bind(e):a}})}function s(e,t,n){let r=!1,i=[],s=new Set,c=new Set,l=new Set,u=[],d=[],f=t.addEventListener.bind(t),p=(e,n,r,s)=>{if(n===`message`)return;if(e===window&&n===`resize`){u.push(r);return}let c=a.test(n)?e=>r(o(e,t)):e=>r(e);e===t?f(n,c,s):e.addEventListener(n,c,s),i.push({target:e,type:n,fn:c,opts:s})};t.addEventListener=((e,n,r)=>{if(typeof n!=`function`)return f(e,n,r);p(t,e,n,r)});let m=t.getContext.bind(t);t.getContext=((e,t)=>{let n=m(e,t);return n&&(e===`webgl`||e===`webgl2`||e===`experimental-webgl`)&&d.push(n),n});let h={window:{get innerWidth(){return n.clientWidth},get innerHeight(){return n.clientHeight},get devicePixelRatio(){return Math.min(window.devicePixelRatio||1,2)},matchMedia:e=>window.matchMedia(e),location:{search:``,hash:``,href:``},performance:window.performance,addEventListener:(e,t,n)=>p(window,e,t,n),removeEventListener:()=>{},getComputedStyle:e=>window.getComputedStyle(e)},document:{getElementById:e=>e===`canvas`?t:n.querySelector(`#${e}`),querySelector:e=>/canvas/.test(e)?t:n.querySelector(e),createElement:e=>document.createElement(e),get hidden(){return document.hidden},get body(){return n},get documentElement(){return n},addEventListener:(e,t,n)=>p(document,e,t,n),removeEventListener:()=>{}},requestAnimationFrame:e=>{if(r)return 0;let t=window.requestAnimationFrame(n=>{s.delete(t),r||e(n)});return s.add(t),t},cancelAnimationFrame:e=>{s.delete(e),window.cancelAnimationFrame(e)},setTimeout:(e,t)=>{if(r)return 0;let n=window.setTimeout(()=>{c.delete(n),r||e()},t);return c.add(n),n},clearTimeout:e=>{e!==void 0&&(c.delete(e),window.clearTimeout(e))},setInterval:(e,t)=>{if(r)return 0;let n=window.setInterval(()=>!r&&e(),t);return l.add(n),n},clearInterval:e=>{e!==void 0&&(l.delete(e),window.clearInterval(e))}},g=new ResizeObserver(()=>{let e=new Event(`resize`);u.forEach(t=>t(e))});g.observe(n);try{e(h)}catch(e){console.error(`Radiant shader failed to start`,e)}return()=>{r=!0,g.disconnect(),s.forEach(e=>window.cancelAnimationFrame(e)),c.forEach(e=>window.clearTimeout(e)),l.forEach(e=>window.clearInterval(e)),i.forEach(({target:e,type:t,fn:n,opts:r})=>e.removeEventListener(t,n,r)),d.forEach(e=>e.getExtension(`WEBGL_lose_context`)?.loseContext())}}function c(e){let{window:t,document:n,requestAnimationFrame:r,cancelAnimationFrame:i,setTimeout:a,clearTimeout:o,setInterval:s,clearInterval:c}=e;(function(){let e=n.getElementById(`canvas`),a=n.querySelector(`.fallback`),o=e.getContext(`webgl2`,{alpha:!1,antialias:!1,depth:!1,stencil:!1});if(!o||!o.getExtension(`EXT_color_buffer_float`)){a.hidden=!1;return}let s=!!o.getExtension(`OES_texture_float_linear`),c=t.matchMedia(`(prefers-reduced-motion: reduce)`),l={FLOW:1,TURBULENCE:18,WIDTH:.13,SPECTRUM:1,REVERSE:0},u={FLOW:[0,2],TURBULENCE:[0,35],WIDTH:[.06,.25],SPECTRUM:[0,1],REVERSE:[0,1]},d=0,f=0,p=1,m=0,h=0,g,_,v,y,b,x=0,S=0,C=0,w=!1,T=!0,E={x:-1,y:-1,dx:0,dy:0,active:!1},D=[],O=`#version 300 es
      precision highp float;
      precision highp sampler2D;
      in vec2 uv;
      out vec4 color;
      uniform sampler2D source, flow, field;
      uniform vec2 texel;
      uniform float dt, t, aspect, turbulence, jetWidth, spectrum, reverseFlow;
      uniform vec4 pointer;
      uniform float pointerActive;
      vec4 sampleLinear(sampler2D image, vec2 p) {
        ${s?`return texture(image, p);`:`
        vec2 size = vec2(textureSize(image, 0));
        vec2 q = p * size - 0.5, f = fract(q), base = (floor(q) + 0.5) / size;
        return mix(mix(texture(image, base), texture(image, base + vec2(1.,0.) / size), f.x),
          mix(texture(image, base + vec2(0.,1.) / size), texture(image, base + 1. / size), f.x), f.y);`}
      }
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
        return mix(mix(hash(i), hash(i+vec2(1,0)), f.x),
          mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y);
      }
      // Curling coordinate map seeds an already-developed jet on load and resize.
      vec2 seedPosition(vec2 p) {
        for (int i=0; i<12; i++) {
          float n = float(i), x = 0.13 + n * 0.085;
          vec2 center = vec2(x * aspect, 0.5 + sin(n*2.4)*(.065 + x*.14));
          vec2 q = p-center;
          float radius = .065+x*.065;
          float angle = (mod(n,2.)*2.-1.) * 4.8 * exp(-dot(q,q)/(radius*radius));
          p = center + mat2(cos(angle),-sin(angle),sin(angle),cos(angle))*q;
        }
        return p;
      }
    `;function k(e){let t=o.createProgram();for(let[n,r]of[[o.VERTEX_SHADER,`#version 300 es
      in vec2 position;
      out vec2 uv;
      void main() { uv = position * 0.5 + 0.5; gl_Position = vec4(position, 0., 1.); }
    `],[o.FRAGMENT_SHADER,O+e]]){let e=o.createShader(n);if(o.shaderSource(e,r),o.compileShader(e),!o.getShaderParameter(e,o.COMPILE_STATUS))throw Error(o.getShaderInfoLog(e));o.attachShader(t,e),o.deleteShader(e)}if(o.bindAttribLocation(t,0,`position`),o.linkProgram(t),!o.getProgramParameter(t,o.LINK_STATUS))throw Error(o.getProgramInfoLog(t));let n={};for(let e=0;e<o.getProgramParameter(t,o.ACTIVE_UNIFORMS);e++){let r=o.getActiveUniform(t,e).name;n[r]=o.getUniformLocation(t,r)}return{p:t,uniforms:n}}let A;try{A={seedVelocity:k(`void main() {
          vec2 p = vec2(uv.x*aspect, uv.y), v = vec2(30.,0.);
          for (int i=0; i<12; i++) {
            float n=float(i), x=.13+n*.085;
            vec2 d=p-vec2(x*aspect,.5+sin(n*2.4)*(.065+x*.14));
            float r=.065+x*.065;
            v += vec2(-d.y,d.x) * (mod(n,2.)*2.-1.) * 800. * exp(-dot(d,d)/(r*r));
          }
          color=vec4(v,0,1);
        }`),seedDye:k(`void main() {
          vec2 p=seedPosition(vec2(uv.x*aspect,uv.y));
          float y=p.y-.5 + (noise(p*9.)-.5)*.085;
          float w=jetWidth*(.38+uv.x*.95);
          float band=exp(-pow(abs(y)/w, 4.));
          float thread=.65+.24*sin(p.y*230.+noise(p*22.)*5.)+.11*noise(p*95.);
          float d=band*thread*(.95-uv.x*.35);
          color=vec4(d,d*(.5+.5*sin(p.x*14.+p.y*32.)),0,1);
        }`),advectVelocity:k(`void main() {
          vec2 v=texture(flow,uv).xy;
          color=vec4(sampleLinear(source,uv-dt*v*texel).xy/(1.+dt*.12),0,1);
        }`),force:k(`void main() {
          vec2 v=texture(source,uv).xy;
          float center=.5 + sin(t*2.3)*.017 + sin(t*4.7)*.008;
          float j=exp(-pow((uv.y-center)/(jetWidth*.43),4.));
          float inlet=exp(-uv.x*uv.x/0.0025);
          v=mix(v,vec2(85.*j+10.,sin(t*6.+uv.y*20.)*8.*j),inlet*.32);
          // Small alternating shear perturbations make the jet shed eddies.
          v.y+=dt*turbulence*2.5*sin(uv.x*38.-t*5.)*exp(-pow((uv.y-.5)/(jetWidth*1.8),2.));
          if(pointerActive>0.) {
            vec2 d=(uv-pointer.xy)*vec2(aspect,1.);
            float brush=exp(-dot(d,d)/.0035);
            v+=brush*(pointer.zw*900.+vec2(-d.y,d.x)*95.)*dt*60.;
          }
          color=vec4(clamp(v,vec2(-180.),vec2(180.)),0,1);
        }`),curl:k(`void main() {
          float l=texture(source,uv-vec2(texel.x,0)).y;
          float r=texture(source,uv+vec2(texel.x,0)).y;
          float b=texture(source,uv-vec2(0,texel.y)).x;
          float u=texture(source,uv+vec2(0,texel.y)).x;
          color=vec4(.5*(r-l-u+b),0,0,1);
        }`),confine:k(`void main() {
          float l=abs(texture(field,uv-vec2(texel.x,0)).x);
          float r=abs(texture(field,uv+vec2(texel.x,0)).x);
          float b=abs(texture(field,uv-vec2(0,texel.y)).x);
          float u=abs(texture(field,uv+vec2(0,texel.y)).x);
          vec2 n=vec2(u-b,l-r); n/=length(n)+.0001;
          vec2 v=texture(source,uv).xy + n*texture(field,uv).x*turbulence*dt;
          color=vec4(clamp(v,vec2(-180.),vec2(180.)),0,1);
        }`),divergence:k(`void main() {
          float l=texture(source,uv-vec2(texel.x,0)).x;
          float r=texture(source,uv+vec2(texel.x,0)).x;
          float b=texture(source,uv-vec2(0,texel.y)).y;
          float u=texture(source,uv+vec2(0,texel.y)).y;
          color=vec4(.5*(r-l+u-b),0,0,1);
        }`),pressure:k(`void main() {
          float l=texture(source,uv-vec2(texel.x,0)).x;
          float r=texture(source,uv+vec2(texel.x,0)).x;
          float b=texture(source,uv-vec2(0,texel.y)).x;
          float u=texture(source,uv+vec2(0,texel.y)).x;
          color=vec4((l+r+b+u-texture(field,uv).x)*.25,0,0,1);
        }`),project:k(`void main() {
          float l=texture(field,uv-vec2(texel.x,0)).x;
          float r=texture(field,uv+vec2(texel.x,0)).x;
          float b=texture(field,uv-vec2(0,texel.y)).x;
          float u=texture(field,uv+vec2(0,texel.y)).x;
          color=vec4(texture(source,uv).xy-.5*vec2(r-l,u-b),0,1);
        }`),advectDye:k(`void main() {
          vec2 v=sampleLinear(flow,uv).xy;
          vec2 back=uv-dt*v*texel;
          vec2 d=sampleLinear(source,back).xy*exp(-dt*.09);
          float center=.5+sin(t*2.3)*.017+sin(t*4.7)*.008;
          float jet=exp(-pow((uv.y-center)/(jetWidth*.43),4.));
          float stripes=.72+.28*sin(uv.y*280.+t*3.+sin(uv.y*115.-t*2.));
          float inlet=(1.-smoothstep(.015,.045,uv.x))*jet;
          d=mix(d,vec2(stripes,stripes*(.5+.5*sin(t*1.7+uv.y*37.))),inlet);
          if(pointerActive>0.) {
            vec2 p=(uv-pointer.xy)*vec2(aspect,1.);
            d+=exp(-dot(p,p)/.0014)*vec2(.6,.3)*dt*3.;
          }
          // Open inlet/outlet; fade dye before it reaches the top and bottom edges.
          d*=smoothstep(0.,.035,uv.y)*smoothstep(0.,.035,1.-uv.y);
          color=vec4(clamp(d,0.,1.4),0,1);
        }`),display:k(`void main() {
          vec2 displayUV=vec2(mix(uv.x,1.-uv.x,reverseFlow),uv.y);
          vec2 d=sampleLinear(source,displayUV).xy;
          float density=clamp(d.x*1.5,0.,1.);
          vec3 col=vec3(.0392157);
          col=mix(col,vec3(.20,.052,.014),smoothstep(.015,.18,density));
          col=mix(col,vec3(.70,.235,.055),smoothstep(.12,.52,density));
          col=mix(col,vec3(.96,.65,.27),smoothstep(.42,.83,density));
          col=mix(col,vec3(1.,.91,.65),smoothstep(.76,1.,density));
          // A second advected tracer reveals fine layers inside the same density.
          col*=.8+.2*smoothstep(0.,.7,d.y);
          vec3 heat=clamp(1.5-abs(4.*density-vec3(3.,2.,1.)),0.,1.);
          heat=mix(vec3(.012,.024,.45),heat,smoothstep(0.,.09,density));
          color=vec4(mix(col,heat,spectrum),1.);
        }`)}}catch(e){console.error(`Navier–Stokes shader:`,e),a.hidden=!1;return}let j=o.createBuffer();o.bindBuffer(o.ARRAY_BUFFER,j),o.bufferData(o.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),o.STATIC_DRAW),o.enableVertexAttribArray(0),o.vertexAttribPointer(0,2,o.FLOAT,!1,0,0),o.disable(o.BLEND),o.disable(o.DEPTH_TEST);function M(e,t){let n=o.createTexture(),r=o.createFramebuffer();if(o.bindTexture(o.TEXTURE_2D,n),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,s?o.LINEAR:o.NEAREST),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,s?o.LINEAR:o.NEAREST),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),o.texImage2D(o.TEXTURE_2D,0,o.RGBA16F,e,t,0,o.RGBA,o.HALF_FLOAT,null),o.bindFramebuffer(o.FRAMEBUFFER,r),o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,n,0),o.checkFramebufferStatus(o.FRAMEBUFFER)!==o.FRAMEBUFFER_COMPLETE)throw o.deleteTexture(n),o.deleteFramebuffer(r),Error(`Float framebuffer unavailable`);o.clearColor(0,0,0,0),o.clear(o.COLOR_BUFFER_BIT);let i={texture:n,fbo:r,w:e,h:t};return D.push(i),i}function N(e,t){return{read:M(e,t),write:M(e,t),swap(){[this.read,this.write]=[this.write,this.read]}}}function P(e,t,n={},r=0){o.useProgram(e.p);let i=e.uniforms;o.uniform2f(i.texel,1/m,1/h),o.uniform1f(i.dt,r),o.uniform1f(i.t,x),o.uniform1f(i.aspect,p),o.uniform1f(i.turbulence,l.TURBULENCE),o.uniform1f(i.jetWidth,l.WIDTH),o.uniform1f(i.spectrum,l.SPECTRUM);let a=l.REVERSE>=.5;o.uniform1f(i.reverseFlow,+!!a),o.uniform4f(i.pointer,a?1-E.x:E.x,E.y,a?-E.dx:E.dx,E.dy),o.uniform1f(i.pointerActive,+!!E.active);let s=0;for(let[e,t]of Object.entries(n))o.activeTexture(o.TEXTURE0+s),o.bindTexture(o.TEXTURE_2D,t.texture),o.uniform1i(i[e],s++);o.bindFramebuffer(o.FRAMEBUFFER,t?t.fbo:null),o.viewport(0,0,t?t.w:d,t?t.h:f),o.drawArrays(o.TRIANGLES,0,3)}function F(){T=!1;let n=Math.min(t.devicePixelRatio||1,2),r=Math.min(n,Math.sqrt(22e5/(t.innerWidth*t.innerHeight)));d=e.width=Math.max(1,Math.round(t.innerWidth*r)),f=e.height=Math.max(1,Math.round(t.innerHeight*r)),p=d/f;let i=Math.min(192,480/Math.max(p,1)),a=Math.max(1,Math.round(i*p)),s=Math.max(1,Math.round(i));if(a===m&&s===h)return;m=a,h=s;for(let e of D)o.deleteTexture(e.texture),o.deleteFramebuffer(e.fbo);D.length=0,g=N(m,h),v=N(m,h),y=M(m,h),b=M(m,h);let c=Math.min(3,1024/Math.max(m,h));_=N(Math.round(m*c),Math.round(h*c)),P(A.seedVelocity,g.read),P(A.seedDye,_.read)}function I(e){x+=e,P(A.advectVelocity,g.write,{source:g.read,flow:g.read},e),g.swap(),P(A.force,g.write,{source:g.read},e),g.swap(),P(A.curl,y,{source:g.read}),P(A.confine,g.write,{source:g.read,field:y},e),g.swap(),P(A.divergence,b,{source:g.read}),o.bindFramebuffer(o.FRAMEBUFFER,v.read.fbo),o.clear(o.COLOR_BUFFER_BIT);for(let e=0;e<16;e++)P(A.pressure,v.write,{source:v.read,field:b}),v.swap();P(A.project,g.write,{source:g.read,field:v.read}),g.swap(),P(A.advectDye,_.write,{source:_.read,flow:g.read},e),_.swap(),E.dx=E.dy=0}function L(e){if(C=0,w||n.hidden)return;try{T&&F()}catch(e){console.error(e),a.hidden=!1;return}let t=S?Math.min((e-S)/1e3,1/30):1/60;S=e,!c.matches&&l.FLOW>0&&I(t*l.FLOW),P(A.display,null,{source:_.read}),!c.matches&&l.FLOW>0&&(C=r(L))}function R(){C||w||n.hidden||(C=r(L))}function z(e,n){let r=e/t.innerWidth,i=1-n/t.innerHeight;E.active&&(E.dx=Math.max(-.06,Math.min(.06,E.dx+r-E.x)),E.dy=Math.max(-.06,Math.min(.06,E.dy+i-E.y))),E.x=r,E.y=i,E.active=!0,R()}function B(){E.active=!1,E.dx=E.dy=0}e.addEventListener(`mousemove`,e=>z(e.clientX,e.clientY)),e.addEventListener(`mouseleave`,B),e.addEventListener(`touchstart`,e=>{e.preventDefault(),z(e.touches[0].clientX,e.touches[0].clientY)},{passive:!1}),e.addEventListener(`touchmove`,e=>{e.preventDefault(),z(e.touches[0].clientX,e.touches[0].clientY)},{passive:!1}),e.addEventListener(`touchend`,B),e.addEventListener(`touchcancel`,B),t.addEventListener(`resize`,()=>{T=!0,R()}),n.addEventListener(`visibilitychange`,()=>{i(C),C=0,S=0,B(),n.hidden||R()}),c.addEventListener(`change`,()=>{S=0,R()}),t.addEventListener(`message`,e=>{let t=e.data;if(!t||t.type!==`param`||!Object.hasOwn(u,t.name)||!Number.isFinite(t.value))return;let[n,r]=u[t.name];l[t.name]=Math.max(n,Math.min(r,t.value)),c.matches&&t.name===`WIDTH`&&_&&P(A.seedDye,_.read),S=0,R()}),e.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),w=!0,i(C),C=0}),R()})()}var l=e();function u({className:e,children:t}){let n=(0,i.useRef)(null),a=(0,i.useRef)(null),[o,u]=(0,i.useState)(!1);return(0,i.useEffect)(()=>{let e=n.current;if(!e)return;if(typeof IntersectionObserver>`u`)return u(!0);let t=new IntersectionObserver(([e])=>u(e.isIntersecting));return t.observe(e),()=>t.disconnect()},[]),(0,i.useEffect)(()=>{if(o&&a.current&&n.current)return s(c,a.current,n.current)},[o]),(0,l.jsxs)(`div`,{ref:n,className:r(`relative overflow-hidden`,e),style:{background:`#0a0a0a`},children:[o?(0,l.jsx)(`canvas`,{ref:a,className:`absolute inset-0 block h-full w-full`}):null,(0,l.jsx)(`p`,{className:`fallback absolute inset-0 grid place-content-center p-4 text-center text-xs text-white/70`,hidden:!0,children:`This fluid simulation needs WebGL 2. Try a browser with hardware acceleration enabled.`}),t?(0,l.jsx)(`div`,{className:`relative h-full`,children:t}):null]})}function d(){return(0,l.jsx)(u,{className:`h-[200px] w-[360px] rounded-xl`})}export{d as default};