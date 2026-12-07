import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";var i=t(n(),1),a=e();function o(e){if(typeof document>`u`)return{r:255,g:255,b:255,a:.2};let t=document.createElement(`canvas`);t.width=1,t.height=1;let n=t.getContext(`2d`);if(!n)return{r:255,g:255,b:255,a:.2};n.clearRect(0,0,1,1),n.fillStyle=e,n.fillRect(0,0,1,1);let[r,i,a,o]=n.getImageData(0,0,1,1).data;return{r:r/255,g:i/255,b:a/255,a:o/255}}var s=`
precision highp float;

attribute vec2 a_position;
attribute vec2 a_grid_pos;

uniform vec2 u_resolution;
uniform vec2 u_mouse;
uniform float u_time;
uniform float u_cursor_radius;
uniform float u_distortion;
uniform float u_max_scale;
uniform float u_wave_intensity;
uniform float u_base_dot_size;
uniform float u_interactive;
uniform float u_dpr;

varying float v_proximity;
varying vec2 v_center_dist;

void main() {
    vec2 pos = a_position;
    
    // Ambient undulating wave
    float wave = sin(a_grid_pos.x * 0.15 + a_grid_pos.y * 0.15 + u_time * 1.5) * 4.0 * u_wave_intensity;
    pos.y += wave;

    // Cursor proximity & magnetic repulsion
    float dist = distance(pos, u_mouse);
    float normDist = clamp(dist / max(u_cursor_radius, 1.0), 0.0, 1.0);
    float prox = (1.0 - smoothstep(0.0, 1.0, normDist)) * u_interactive;

    // Repulsion along radial vector
    vec2 dir = pos - u_mouse;
    float dirLen = length(dir);
    if (dirLen > 0.001) {
        dir = dir / dirLen;
    } else {
        dir = vec2(0.0, 0.0);
    }
    pos += dir * (prox * 24.0 * u_distortion);

    v_proximity = prox;

    // Point size expansion at cursor center
    float scale = 1.0 + prox * (u_max_scale - 1.0);
    gl_PointSize = u_base_dot_size * 2.0 * scale * u_dpr;

    // Convert pixels to clip space [-1, 1]
    vec2 zeroToOne = pos / u_resolution;
    vec2 zeroToTwo = zeroToOne * 2.0;
    vec2 clipSpace = zeroToTwo - 1.0;
    gl_Position = vec4(clipSpace.x, -clipSpace.y, 0.0, 1.0);
}
`,c=`
precision highp float;

uniform vec4 u_dot_color;
uniform vec4 u_accent_color;

varying float v_proximity;

void main() {
    vec2 coord = gl_PointCoord - vec2(0.5);
    float dist = length(coord);
    if (dist > 0.5) {
        discard;
    }

    // Soft antialiased border
    float alpha = smoothstep(0.5, 0.38, dist);

    // Color transition from base dot color to illuminated accent
    vec4 finalColor = mix(u_dot_color, u_accent_color, v_proximity);
    gl_FragColor = vec4(finalColor.rgb, finalColor.a * alpha);
}
`;function l(e,t,n){let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null}var u=({children:e,className:t,dotColor:n=`rgba(255, 255, 255, 0.15)`,accentColor:u=`#00F0FF`,dotSize:d=1.5,spacing:f=22,cursorRadius:p=180,distortionStrength:m=.35,maxScale:h=2.2,waveIntensity:g=.25,speed:_=1,interactive:v=!0,overlay:y=!0,paused:b=!1,style:x,...S})=>{let C=(0,i.useRef)(null),w=(0,i.useRef)(null),[T,E]=(0,i.useState)(!1),D=(0,i.useRef)({x:-9999,y:-9999}),O=(0,i.useRef)({x:-9999,y:-9999}),k=(0,i.useRef)(!1);return(0,i.useEffect)(()=>{if(typeof window>`u`)return;let e=window.matchMedia(`(prefers-reduced-motion: reduce)`);E(e.matches);let t=e=>E(e.matches);return e.addEventListener(`change`,t),()=>e.removeEventListener(`change`,t)},[]),(0,i.useEffect)(()=>{let e=w.current,t=C.current;if(!e||!t)return;let r,i=null;try{i=e.getContext(`webgl`,{alpha:!0,antialias:!0,powerPreference:`high-performance`})}catch{i=null}let a=Math.max(10,f),y=Math.max(.5,d),x=Math.max(40,p),S=o(n),E=o(u),k=0,A=0,j=1,M=0,N=null,P=null,F=null,I=null,L=null,R=null,z=null,B=null,V=null,H=null,U=null,W=null,G=null,K=null,q=null,J=-1,Y=-1;if(i){let e=l(i,i.VERTEX_SHADER,s),t=l(i,i.FRAGMENT_SHADER,c);e&&t?(F=i.createProgram(),F&&(i.attachShader(F,e),i.attachShader(F,t),i.linkProgram(F),i.getProgramParameter(F,i.LINK_STATUS)?(i.useProgram(F),J=i.getAttribLocation(F,`a_position`),Y=i.getAttribLocation(F,`a_grid_pos`),I=i.getUniformLocation(F,`u_resolution`),L=i.getUniformLocation(F,`u_mouse`),R=i.getUniformLocation(F,`u_time`),z=i.getUniformLocation(F,`u_cursor_radius`),B=i.getUniformLocation(F,`u_distortion`),V=i.getUniformLocation(F,`u_max_scale`),H=i.getUniformLocation(F,`u_wave_intensity`),U=i.getUniformLocation(F,`u_base_dot_size`),W=i.getUniformLocation(F,`u_interactive`),G=i.getUniformLocation(F,`u_dpr`),K=i.getUniformLocation(F,`u_dot_color`),q=i.getUniformLocation(F,`u_accent_color`),N=i.createBuffer(),P=i.createBuffer()):i=null)):i=null}let ee=(t,n)=>{k=t,A=n,j=Math.min(window.devicePixelRatio||1,2),e.width=Math.floor(t*j),e.height=Math.floor(n*j),e.style.width=`${t}px`,e.style.height=`${n}px`;let r=Math.ceil(t/a)+2,o=Math.ceil(n/a)+2;M=r*o;let s=new Float32Array(M*2),c=new Float32Array(M*2),l=t%a/2-a/2,u=n%a/2-a/2,d=0;for(let e=0;e<o;e++){let t=u+e*a;for(let n=0;n<r;n++){let r=l+n*a;s[d*2]=r,s[d*2+1]=t,c[d*2]=n,c[d*2+1]=e,d++}}i&&N&&P&&(i.viewport(0,0,e.width,e.height),i.bindBuffer(i.ARRAY_BUFFER,N),i.bufferData(i.ARRAY_BUFFER,s,i.STATIC_DRAW),i.bindBuffer(i.ARRAY_BUFFER,P),i.bufferData(i.ARRAY_BUFFER,c,i.STATIC_DRAW))},X=t.getBoundingClientRect();X.width>0&&X.height>0&&ee(X.width,X.height);let te=new ResizeObserver(e=>{for(let t of e){let{width:e,height:n}=t.contentRect;e>0&&n>0&&ee(e,n)}});te.observe(t);let ne=performance.now(),re=ne,Z=(t=performance.now())=>{let o=Math.min(.064,(t-re)/1e3);re=t;let s=(t-ne)*.001*_,c=1-Math.exp(-14*o);if(O.current.x+=(D.current.x-O.current.x)*c,O.current.y+=(D.current.y-O.current.y)*c,i&&F&&N&&P)i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.enable(i.BLEND),i.blendFunc(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA),i.useProgram(F),i.uniform2f(I,k,A),i.uniform2f(L,O.current.x,O.current.y),i.uniform1f(R,T?0:s),i.uniform1f(z,x),i.uniform1f(B,m),i.uniform1f(V,h),i.uniform1f(H,T?0:g),i.uniform1f(U,y),i.uniform1f(W,v&&!T?1:0),i.uniform1f(G,j),i.uniform4f(K,S.r,S.g,S.b,S.a),i.uniform4f(q,E.r,E.g,E.b,E.a),i.bindBuffer(i.ARRAY_BUFFER,N),i.enableVertexAttribArray(J),i.vertexAttribPointer(J,2,i.FLOAT,!1,0,0),i.bindBuffer(i.ARRAY_BUFFER,P),i.enableVertexAttribArray(Y),i.vertexAttribPointer(Y,2,i.FLOAT,!1,0,0),i.drawArrays(i.POINTS,0,M);else{let t=e.getContext(`2d`);if(t){t.setTransform(j,0,0,j,0,0),t.clearRect(0,0,k,A);let e=Math.ceil(k/a)+2,r=Math.ceil(A/a)+2,i=k%a/2-a/2,o=A%a/2-a/2,c=O.current.x,l=O.current.y;for(let d=0;d<r;d++){let r=o+d*a;for(let o=0;o<e;o++){let e=i+o*a,f=r;if(!T){let e=Math.sin(o*.15+d*.15+s*1.5)*4*g;f+=e}let p=Math.hypot(e-c,f-l),_=0;if(v&&!T&&p<x){_=1-p/x;let t=Math.atan2(f-l,e-c);e+=Math.cos(t)*(_*24*m),f+=Math.sin(t)*(_*24*m)}let b=1+_*(h-1),C=y*b;t.beginPath(),t.arc(e,f,C,0,Math.PI*2),_>.01?(t.fillStyle=u,t.globalAlpha=S.a+_*(E.a-S.a)):(t.fillStyle=n,t.globalAlpha=S.a),t.fill()}}t.globalAlpha=1}}r=!Q||b||T?0:requestAnimationFrame(Z)},Q=!0,$;return typeof IntersectionObserver==`function`&&($=new IntersectionObserver(([e])=>{let t=!e||e.isIntersecting||e.intersectionRatio>0;t!==Q&&(Q=t,Q&&!b&&!T?r||=requestAnimationFrame(Z):!Q&&r&&(cancelAnimationFrame(r),r=0))},{rootMargin:`100px 0px`}),$.observe(t)),Z(performance.now()),()=>{te.disconnect(),$?.disconnect(),r&&cancelAnimationFrame(r),i&&(N&&i.deleteBuffer(N),P&&i.deleteBuffer(P),F&&i.deleteProgram(F))}},[n,u,d,f,p,m,h,g,_,v,T,b]),(0,a.jsxs)(`div`,{ref:C,onPointerMove:e=>{if(!v||T)return;let t=C.current?.getBoundingClientRect();t&&(D.current={x:e.clientX-t.left,y:e.clientY-t.top},k.current=!0)},onPointerLeave:()=>{v&&(k.current=!1,D.current={x:-9999,y:-9999})},className:r(`relative w-full overflow-hidden isolate select-none`,t),style:x,...S,children:[(0,a.jsx)(`canvas`,{ref:w,"aria-hidden":`true`,className:`pointer-events-none absolute inset-0 z-0 block h-full w-full`}),y&&(0,a.jsx)(`div`,{"aria-hidden":`true`,className:`pointer-events-none absolute inset-0 z-[1] select-none bg-radial from-transparent via-transparent to-background/50`}),e&&(0,a.jsx)(`div`,{className:`relative z-10 h-full w-full flex items-center justify-center`,children:e})]})},d=()=>{let[e,t]=(0,i.useState)(`#F5F5F5`),[n,o]=(0,i.useState)(20),[s,c]=(0,i.useState)(160);return(0,a.jsxs)(`div`,{className:`w-full flex flex-col gap-4`,children:[(0,a.jsxs)(`div`,{className:`flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 p-2.5 sm:p-3 rounded-xl bg-[#202020] border border-[#363636] text-xs`,children:[(0,a.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[(0,a.jsx)(`span`,{className:`text-[#A3A3A3] font-medium text-[11px] sm:text-xs`,children:`Accent:`}),(0,a.jsx)(`div`,{className:`flex items-center gap-1.5 flex-wrap`,children:[{label:`White`,value:`#F5F5F5`},{label:`Neutral Gray`,value:`#A3A3A3`},{label:`Cyan Tint`,value:`#00F0FF`},{label:`Emerald Tint`,value:`#10B981`},{label:`Amber Tint`,value:`#F59E0B`}].map(n=>(0,a.jsx)(`button`,{type:`button`,onClick:()=>t(n.value),className:r(`w-5 h-5 rounded-full border transition-all cursor-pointer`,e===n.value?`scale-110 ring-2 ring-white/50 border-white`:`border-white/20 opacity-70 hover:opacity-100`),style:{backgroundColor:n.value},title:n.label},n.value))})]}),(0,a.jsxs)(`div`,{className:`flex flex-wrap items-center gap-3 sm:gap-4 text-[#A3A3A3]`,children:[(0,a.jsxs)(`label`,{className:`flex items-center gap-1.5 text-[11px] sm:text-xs`,children:[(0,a.jsx)(`span`,{children:`Spacing:`}),(0,a.jsx)(`input`,{type:`range`,min:14,max:30,value:n,onChange:e=>o(Number(e.target.value)),className:`w-16 sm:w-20 accent-white cursor-pointer`}),(0,a.jsx)(`span`,{className:`font-mono text-[11px] text-[#F5F5F5] w-5`,children:n})]}),(0,a.jsxs)(`label`,{className:`flex items-center gap-1.5 text-[11px] sm:text-xs`,children:[(0,a.jsx)(`span`,{children:`Radius:`}),(0,a.jsx)(`input`,{type:`range`,min:100,max:240,value:s,onChange:e=>c(Number(e.target.value)),className:`w-16 sm:w-20 accent-white cursor-pointer`}),(0,a.jsx)(`span`,{className:`font-mono text-[11px] text-[#F5F5F5] w-6`,children:s})]})]})]}),(0,a.jsx)(`div`,{className:`relative w-full h-[380px] rounded-2xl overflow-hidden border border-[#363636] bg-[#151515] shadow-2xl`,children:(0,a.jsx)(u,{dotColor:`rgba(255, 255, 255, 0.14)`,accentColor:e,spacing:n,dotSize:1.5,cursorRadius:s,distortionStrength:.4,maxScale:2.4,className:`h-full w-full flex items-center justify-center`,children:(0,a.jsxs)(`div`,{className:`relative z-10 flex flex-col items-center justify-center text-center p-6 max-w-lg mx-auto pointer-events-none select-none`,children:[(0,a.jsx)(`span`,{className:`text-[11px] font-mono uppercase tracking-wider px-3 py-1 rounded-md border border-[#363636] bg-[#242424]/90 text-[#A3A3A3] mb-3 backdrop-blur-md shadow-sm`,children:`Point Primitive Dot Matrix`}),(0,a.jsx)(`h3`,{className:`text-2xl sm:text-4xl font-bold tracking-tight text-[#F5F5F5]`,children:`Interactive Dot Shader`}),(0,a.jsx)(`p`,{className:`mt-2 text-xs sm:text-sm text-[#A3A3A3] max-w-md`,children:`Move your pointer across the canvas to experience magnetic cursor repulsion and proximity illumination.`})]})})})]})};export{d as default};