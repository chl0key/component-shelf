import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";import{t as i}from"./use-reduced-motion-DW6ty6mW.js";var a=t(n(),1),o=e(),s=1240,c=82,l=.52,u=2,d=80,f=0,p=1,m=`
attribute vec2 position;
varying vec2 vUv;

void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}
`,h=`
precision mediump float;

varying vec2 vUv;

uniform vec2 uResolution;
uniform float uClock;
uniform float uTravel;
uniform float uOpacity;
uniform float uAxis;
uniform float uForward;
uniform float uSpan;
uniform float uSoftness;
uniform float uBend;
uniform float uFacet;
uniform float uBloom;
uniform vec3 uInk;
uniform vec3 uPearl;
uniform vec3 uWarm;
uniform vec3 uCool;

float saturate(float value) {
  return clamp(value, 0.0, 1.0);
}

float triangleWave(float value) {
  return abs(fract(value) * 2.0 - 1.0);
}

float softRidge(float distance, float width) {
  return exp(-distance * distance / max(width, 0.0001));
}

void main() {
  vec2 uv = vUv;
  vec2 pixel = 1.0 / max(uResolution, vec2(1.0));

  float mainAxis = mix(uv.x, uv.y, uAxis);
  float crossAxis = mix(uv.y, uv.x, uAxis);
  mainAxis = mix(mainAxis, 1.0 - mainAxis, step(0.0, -uForward));

  float time = uClock * 0.42;
  float drift =
      sin(crossAxis * 7.0 + time * 1.8) * 0.024
    + sin(crossAxis * 17.0 - time * 1.1 + 1.6) * 0.010
    + sin((mainAxis + crossAxis) * 11.0 + time * 0.7) * 0.006;
  drift *= uBend;

  float travel = -0.34 + uTravel * 1.68;
  float d = mainAxis - travel - drift;
  float ad = abs(d);

  float field = 1.0 - smoothstep(uSpan, uSpan + uSoftness, ad);
  float inner = 1.0 - smoothstep(uSpan * 0.28, uSpan, ad);
  float frontRidge = softRidge(d - uSpan * 0.34, 0.0017 + pixel.x * 16.0);
  float backRidge = softRidge(d + uSpan * 0.54, 0.0035 + pixel.y * 14.0) * 0.55;

  float facetGrid = triangleWave(crossAxis * uFacet + mainAxis * 2.1 + time * 0.35);
  float facetCuts = smoothstep(0.18, 0.92, facetGrid);
  float diagonal = triangleWave((crossAxis - mainAxis * 0.36) * (uFacet * 0.44) - time * 0.2);
  float caustic = pow(1.0 - diagonal, 4.0) * 0.42 + pow(facetCuts, 2.2) * 0.22;

  float glass = saturate(field * (0.5 + inner * 0.42) + frontRidge * 0.52 + backRidge * 0.2);
  float gateIn = smoothstep(0.02, 0.14, uTravel);
  float gateOut = 1.0 - smoothstep(0.9, 1.0, uTravel);
  float envelope = gateIn * gateOut;

  vec3 base = mix(uCool, uWarm, saturate(crossAxis * 0.82 + drift * 4.5));
  vec3 prism = mix(base, uPearl, inner * 0.36 + frontRidge * 0.5);
  prism = mix(prism, uInk, smoothstep(0.55, 0.0, ad) * 0.1);
  prism += caustic * uBloom * mix(uWarm, uPearl, 0.38);
  prism += frontRidge * uBloom * mix(uWarm, uCool, 0.22) * 0.72;
  prism += backRidge * uBloom * uCool * 0.7;

  float vignette = smoothstep(0.0, 0.025, crossAxis) * smoothstep(1.0, 0.975, crossAxis);
  float alpha = saturate(glass * 0.64 + frontRidge * 0.24 + backRidge * 0.14);
  alpha *= uOpacity * envelope * vignette;

  gl_FragColor = vec4(prism * alpha, alpha);
}
`,g=new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),_={aperture:{bend:.42,bloom:.86,cool:[.92,.78,.66],facet:9.5,ink:[.24,.16,.12],pearl:[1,.96,.88],softness:.076,span:.17,warm:[1,.62,.38]},beam:{bend:.12,bloom:1.08,cool:[.86,.72,.5],facet:18,ink:[.2,.13,.07],pearl:[1,.9,.68],softness:.038,span:.092,warm:[1,.48,.18]},chroma:{bend:.9,bloom:.78,cool:[.38,.86,.84],facet:13.5,ink:[.18,.16,.3],pearl:[.96,.88,1],softness:.082,span:.15,warm:[1,.34,.72]},prism:{bend:.76,bloom:.58,cool:[.28,.78,.86],facet:12,ink:[.2,.16,.26],pearl:[.94,.82,.9],softness:.07,span:.14,warm:[.98,.28,.58]}},v=e=>Math.max(0,Math.min(1,e)),y=e=>{switch(e){case`right`:return{axis:0,forward:-1};case`up`:return{axis:1,forward:1};case`down`:return{axis:1,forward:-1};default:return{axis:0,forward:1}}},b=e=>1-(1-v(e))**3.35,x=e=>{let t=v(e);return t*t*(3-2*t)},S=(e,t,n)=>{let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null},C=e=>{let t=S(e,e.VERTEX_SHADER,m),n=S(e,e.FRAGMENT_SHADER,h);if(!(t&&n))return null;let r=e.createProgram();return r?(e.attachShader(r,t),e.attachShader(r,n),e.linkProgram(r),e.deleteShader(t),e.deleteShader(n),e.getProgramParameter(r,e.LINK_STATUS)?r:(e.deleteProgram(r),null)):null},w=(e,t)=>{let n=e.getBoundingClientRect(),r=Math.min(window.devicePixelRatio||1,u),i=Math.max(1,Math.round(n.width*r)),a=Math.max(1,Math.round(n.height*r));(e.width!==i||e.height!==a)&&(e.width=i,e.height=a),t.viewport(0,0,i,a)},T=(e,t)=>({uAxis:e.getUniformLocation(t,`uAxis`),uBend:e.getUniformLocation(t,`uBend`),uBloom:e.getUniformLocation(t,`uBloom`),uClock:e.getUniformLocation(t,`uClock`),uCool:e.getUniformLocation(t,`uCool`),uFacet:e.getUniformLocation(t,`uFacet`),uForward:e.getUniformLocation(t,`uForward`),uInk:e.getUniformLocation(t,`uInk`),uOpacity:e.getUniformLocation(t,`uOpacity`),uPearl:e.getUniformLocation(t,`uPearl`),uResolution:e.getUniformLocation(t,`uResolution`),uSoftness:e.getUniformLocation(t,`uSoftness`),uSpan:e.getUniformLocation(t,`uSpan`),uTravel:e.getUniformLocation(t,`uTravel`),uWarm:e.getUniformLocation(t,`uWarm`)}),E=(e,t,n)=>{e.uniform3f(t,n[0],n[1],n[2])},D=(e,t)=>{let{gl:n,uniforms:r}=t,i=y(t.direction),a=_[t.tone];w(e,n),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.uniform2f(r.uResolution,e.width,e.height),n.uniform1f(r.uClock,(performance.now()-t.startedAt)/1e3),n.uniform1f(r.uTravel,t.travel),n.uniform1f(r.uOpacity,t.opacity),n.uniform1f(r.uAxis,i.axis),n.uniform1f(r.uForward,i.forward),n.uniform1f(r.uSpan,a.span),n.uniform1f(r.uSoftness,a.softness),n.uniform1f(r.uBend,a.bend),n.uniform1f(r.uFacet,a.facet),n.uniform1f(r.uBloom,a.bloom),E(n,r.uInk,a.ink),E(n,r.uPearl,a.pearl),E(n,r.uWarm,a.warm),E(n,r.uCool,a.cool),n.drawArrays(n.TRIANGLES,0,6)},O=(e,t,n)=>{let r=e.getContext(`webgl`,{alpha:!0,antialias:!1,depth:!1,premultipliedAlpha:!0,preserveDrawingBuffer:!1,stencil:!1});if(!r)return null;let i=C(r);if(!i)return null;let a=r.createBuffer(),o=r.getAttribLocation(i,`position`);r.useProgram(i),r.bindBuffer(r.ARRAY_BUFFER,a),r.bufferData(r.ARRAY_BUFFER,g,r.STATIC_DRAW),r.enableVertexAttribArray(o),r.vertexAttribPointer(o,2,r.FLOAT,!1,0,0),r.enable(r.BLEND),r.blendFunc(r.ONE,r.ONE_MINUS_SRC_ALPHA);let s={animationFrame:0,buffer:a,direction:t,gl:r,opacity:f,program:i,startedAt:performance.now(),tone:n,travel:0,uniforms:T(r,i)},c=!1,l=()=>{c||(D(e,s),s.animationFrame=requestAnimationFrame(l))};return s.animationFrame=requestAnimationFrame(l),{destroy:()=>{c=!0,cancelAnimationFrame(s.animationFrame),s.gl.clear(s.gl.COLOR_BUFFER_BIT),s.buffer&&s.gl.deleteBuffer(s.buffer),s.gl.deleteProgram(s.program)},getTravel:()=>s.travel,setDirection:e=>{s.direction=e},setOpacity:e=>{s.opacity=v(e)},setTone:e=>{s.tone=e},setTravel:e=>{s.travel=v(e)}}},k=({canvasRef:e,direction:t,tone:n})=>{let r=(0,a.useRef)(null);return(0,a.useEffect)(()=>{let i=e.current;if(!i)return;let a=O(i,t,n);return r.current=a,()=>{a?.destroy(),r.current=null}},[e,t,n]),(0,a.useEffect)(()=>{r.current?.setDirection(t),r.current?.setTone(n)},[t,n]),r},A=(e,{direction:t,duration:n,midpoint:r,onComplete:i,onMidpoint:a,outroMs:o})=>{let s=0,c=!1,l=!1,u=performance.now(),m=e.getTravel(),h=Math.max(d,n*(1-m));e.setDirection(t),e.setOpacity(p);let g=()=>{let t=performance.now(),n=()=>{if(l)return;let r=v((performance.now()-t)/o);e.setOpacity(p*(1-x(r))),r<1?s=requestAnimationFrame(n):(e.setOpacity(f),e.setTravel(0),i())};s=requestAnimationFrame(n)},_=()=>{if(l)return;let t=v((performance.now()-u)/h),n=m+(1-m)*b(t);e.setTravel(n),c||n<r||(c=!0,a()),t<1?s=requestAnimationFrame(_):(c||a(),e.setTravel(1),g())};return s=requestAnimationFrame(_),{cancel:()=>{l=!0,cancelAnimationFrame(s)}}},j=({children:e,className:t,direction:n=`left`,duration:u=s,onRest:f,tone:p=`prism`,transitionKey:m})=>{let h=i(),g=(0,a.useRef)(null),_=(0,a.useRef)(null),[v,y]=(0,a.useState)(e),[b,x]=(0,a.useState)(!1),S=(0,a.useRef)(m),C=k({canvasRef:g,direction:n,tone:p});return(0,a.useEffect)(()=>{if(S.current===m){y(e);return}if(S.current=m,_.current?.cancel(),h){y(e),x(!1),f?.();return}let t=C.current;if(!t)y(e),x(!1),f?.();else return x(!0),_.current=A(t,{direction:n,duration:Math.max(d,u),midpoint:l,onComplete:()=>{x(!1),_.current=null,f?.()},onMidpoint:()=>y(e),outroMs:c}),()=>{_.current?.cancel()}},[e,C,n,u,f,h,m]),(0,o.jsxs)(`div`,{className:r(`relative isolate overflow-hidden rounded-2xl bg-background text-foreground`,t),"data-sweeping":b?`true`:`false`,children:[(0,o.jsx)(`div`,{className:`relative z-0`,children:v}),(0,o.jsx)(`canvas`,{className:r(`pointer-events-none absolute inset-0 z-10 h-full w-full transition-opacity duration-75`,b&&!h?`opacity-100`:`opacity-0`),ref:g})]})},M=(e,t)=>`data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${e}"/><stop offset="1" stop-color="${t}"/></linearGradient></defs><rect width="320" height="200" fill="url(#g)"/><circle cx="230" cy="70" r="38" fill="white" fill-opacity="0.35"/><path d="M0 200 L110 110 L190 170 L250 125 L320 180 L320 200 Z" fill="black" fill-opacity="0.18"/></svg>`)}`,N=[M(`#f97316`,`#fde68a`),M(`#0ea5e9`,`#a7f3d0`),M(`#8b5cf6`,`#f9a8d4`)];function P(){let[e,t]=(0,a.useState)(0);return(0,o.jsxs)(`div`,{className:`smooth-scope flex w-[320px] flex-col items-center gap-3`,children:[(0,o.jsx)(j,{className:`w-full overflow-hidden rounded-xl bg-muted`,transitionKey:e,children:(0,o.jsx)(`img`,{alt:`Gradient tile ${e%N.length+1}`,className:`block aspect-[16/10] w-full object-cover`,src:N[e%N.length]})}),(0,o.jsx)(`button`,{className:`rounded-full border border-border px-3 py-1 text-xs text-foreground hover:bg-muted`,onClick:()=>t(e=>e+1),type:`button`,children:`Next image`})]})}export{P as default};