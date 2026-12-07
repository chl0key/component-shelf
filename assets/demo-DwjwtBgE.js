import{t as e}from"./use-reduced-motion-DW6ty6mW.js";import{t}from"./use-spring-Be-q1Dd8.js";import{t as n}from"./utils-Bf1by-XQ.js";import{n as r}from"./use-animation-CAB00gWs.js";import{t as i}from"./check-DJ_ybLPv.js";import{t as a}from"./circle-pause-LCeJokov.js";import{t as o}from"./eye-DpMrkAHt.js";import{t as s}from"./triangle-exclamation-point-ivObDfYb.js";import{At as c,It as l,Nt as u,r as d}from"./index-DlHoi3o8.js";import{i as f}from"./animation-DhawUrcE.js";import{r as p}from"./smooth-ai-core-DJQ5pgPJ.js";import{n as m}from"./smooth-siri-orb-CoQLWeTS.js";var h=l(u(),1),g={blocked:[17,17,-1,5,11.5],done:[29,29,0,-4,12.5],idle:[30,30,-1.5,-3,11.5],listening:[36,36,0,-10,14],paused:[30,30,-1.5,-3,11.5],review:[29,31,4,-3,11.5],speaking:[30,30,0,-3,11.5],thinking:[21,26,4,-8,11.5]},_=new Set([`idle`,`listening`,`speaking`]),v=[{ms:1400,pose:`listening`},{ms:1300,pose:`thinking`},{ms:2600,pose:`speaking`}],y=2200,b=[`done`,`review`,`blocked`],x=`
.sui-agent-orb-face,
.sui-agent-orb-face-acting {
  position: relative;
  display: inline-grid;
  width: fit-content;
}
.sui-agent-orb-face {
  line-height: 0;
  isolation: isolate;
}
.sui-agent-orb {
  --sui-agent-orb-speed: 16s;
  --sui-agent-orb-halo: oklch(72% 0.2 350 / 0.28);
  position: relative;
  display: block;
  width: var(--sui-agent-orb-size);
  height: var(--sui-agent-orb-size);
  border-radius: 9999px;
  box-shadow: 0 0 calc(var(--sui-agent-orb-size) * 0.22) var(--sui-agent-orb-halo);
  transition: box-shadow 400ms ease-out;
}
.sui-agent-orb-body {
  position: absolute;
  inset: 0;
  overflow: hidden;
  background: oklch(72% 0.09 350);
  border-radius: 9999px;
  box-shadow:
    inset 0 0 0 1px oklch(100% 0 0 / 0.16),
    inset 0 calc(var(--sui-agent-orb-size) * -0.06) calc(var(--sui-agent-orb-size) * 0.12)
    oklch(30% 0.1 350 / 0.35);
  isolation: isolate;
  clip-path: circle(50% at 50% 50%);
  transform: translateZ(0);
}
.sui-agent-orb[data-motion="speaking"] {
  --sui-agent-orb-speed: 7s;
  --sui-agent-orb-halo: oklch(74% 0.2 350 / 0.4);
}
.sui-agent-orb[data-motion="thinking"] {
  --sui-agent-orb-speed: 2.8s;
  --sui-agent-orb-halo: oklch(68% 0.16 338 / 0.38);
}
.sui-agent-orb-layer {
  position: absolute;
  inset: -30%;
  border-radius: 9999px;
  filter: blur(calc(var(--sui-agent-orb-size) * 0.09));
}
.sui-agent-orb-layer-1 {
  background: conic-gradient(
    from 20deg,
    oklch(62% 0.23 350),
    transparent 28%,
    oklch(72% 0.2 350) 48%,
    transparent 72%,
    oklch(62% 0.23 350)
  );
}
.sui-agent-orb-layer-2 {
  background: conic-gradient(
    from 200deg,
    oklch(65% 0.15 325 / 0.85),
    transparent 30%,
    oklch(70% 0.2 354) 55%,
    transparent 80%
  );
  mix-blend-mode: soft-light;
}
.sui-agent-orb-layer-3 {
  inset: 10%;
  background: radial-gradient(
    circle at 45% 60%,
    oklch(80% 0.15 350 / 0.9),
    transparent 60%
  );
}
.sui-agent-orb-sheen {
  position: absolute;
  inset: 0;
  background: radial-gradient(
    circle at 32% 24%,
    oklch(100% 0 0 / 0.45),
    transparent 42%
  );
  border-radius: 9999px;
}
.sui-agent-orb-face-eyes {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  color: oklch(97% 0.02 350);
  pointer-events: none;
  filter: drop-shadow(0 1px 2px oklch(25% 0.08 340 / 0.68))
    drop-shadow(0 0 3px oklch(95% 0.03 350 / 0.28));
}
.sui-agent-orb-face[data-pose="listening"] .sui-agent-orb-face-eyes {
  color: oklch(98% 0.02 344);
}
.sui-agent-orb-face-gaze {
  transform: translate(var(--gaze-x, 0%), var(--gaze-y, 0%));
  transform-origin: 50% 48%;
  transform-box: view-box;
}
.sui-agent-orb-face-gaze g {
  transition: transform 220ms ease-out;
}
.sui-agent-orb-face-gaze rect {
  transition:
    y 220ms ease-out,
    height 220ms ease-out,
    x 220ms ease-out;
}
.sui-agent-orb-cue {
  position: absolute;
  inset-block-start: 0;
  inset-inline-start: calc(100% - 10px);
  z-index: 1;
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  color: var(--color-foreground);
  pointer-events: none;
  background: var(--color-popover);
  border-radius: 8px;
  box-shadow:
    0 0 0 1px oklch(0% 0 0 / 0.08),
    0 4px 12px oklch(0% 0 0 / 0.08);
}
.sui-agent-orb-cue::before {
  position: absolute;
  inset-block-end: 0;
  inset-inline-start: -4px;
  width: 10px;
  height: 8px;
  content: "";
  background: inherit;
  clip-path: polygon(31% 0, 100% 0, 100% 63%, 0 100%);
}
.sui-agent-orb-cue-wave {
  width: 64px;
  height: auto;
  aspect-ratio: 1.86;
}
.sui-agent-orb-cue-wave svg {
  width: 78%;
  height: 66%;
}
.sui-agent-orb-cue[data-tone="blocked"] {
  color: oklch(62% 0.2 30);
}
.sui-agent-orb-cue[data-tone="done"] {
  color: oklch(60% 0.15 150);
}
@media (prefers-reduced-motion: no-preference) {
  .sui-agent-orb-layer-1 {
    animation: sui-agent-orb-spin var(--sui-agent-orb-speed) linear infinite;
  }
  .sui-agent-orb-layer-2 {
    animation: sui-agent-orb-spin calc(var(--sui-agent-orb-speed) * 1.4) linear infinite reverse;
  }
  .sui-agent-orb[data-motion="thinking"] {
    animation: sui-agent-orb-breathe 1.4s ease-in-out infinite;
  }
  .sui-agent-orb-face-acting[data-pose="idle"] .sui-agent-orb-face-gaze {
    animation: sui-agent-orb-blink 6.8s ease-in-out infinite;
  }
  .sui-agent-orb-face-acting[data-pose="listening"] {
    animation: sui-agent-orb-attend 420ms cubic-bezier(0.22, 1, 0.36, 1);
  }
  .sui-agent-orb-face-acting[data-pose="thinking"] {
    animation: sui-agent-orb-ponder 460ms cubic-bezier(0.22, 1, 0.36, 1);
  }
  .sui-agent-orb-face-acting[data-pose="blocked"] {
    animation: sui-agent-orb-recoil 480ms cubic-bezier(0.22, 1, 0.36, 1);
  }
  .sui-agent-orb-face-acting[data-pose="done"] {
    animation: sui-agent-orb-settle 510ms cubic-bezier(0.22, 1, 0.36, 1);
  }
  .sui-agent-orb-cue {
    animation: sui-agent-orb-cue-in 210ms cubic-bezier(0.22, 1, 0.36, 1) both;
  }
}
@keyframes sui-agent-orb-spin {
  to {
    rotate: 360deg;
  }
}
@keyframes sui-agent-orb-breathe {
  50% {
    scale: 1.035;
  }
}
@keyframes sui-agent-orb-blink {
  0%,
  43%,
  47%,
  100% {
    scale: 1 1;
  }
  45% {
    scale: 1 0.12;
  }
}
@keyframes sui-agent-orb-attend {
  38% {
    transform: translate(2%, -2%) rotate(7deg) scale(0.98, 1.04);
  }
}
@keyframes sui-agent-orb-ponder {
  38% {
    transform: rotate(-8deg) scale(0.98, 1.035);
  }
}
@keyframes sui-agent-orb-recoil {
  22% {
    transform: translate(-5%, -2%) rotate(-9deg) scale(1.02, 1.06);
  }
  55% {
    transform: translateX(1%) scale(1.06, 0.94);
  }
}
@keyframes sui-agent-orb-settle {
  25% {
    transform: translateY(2%) scale(1.08, 0.94);
  }
  57% {
    transform: translateY(-6%) scale(0.97, 1.05);
  }
}
@keyframes sui-agent-orb-cue-in {
  from {
    opacity: 0;
    transform: translate(-3px, 2px) scale(0.92);
  }
}
`,S=c();function C({pose:e,size:t}){return(0,S.jsx)(`span`,{className:`sui-agent-orb`,"data-motion":e===`thinking`||e===`speaking`?e:`idle`,style:{"--sui-agent-orb-size":typeof t==`number`?`${t}px`:t},children:(0,S.jsxs)(`span`,{className:`sui-agent-orb-body`,"data-siri-orb-clip":``,children:[(0,S.jsx)(`span`,{className:`sui-agent-orb-layer sui-agent-orb-layer-1`}),(0,S.jsx)(`span`,{className:`sui-agent-orb-layer sui-agent-orb-layer-2`}),(0,S.jsx)(`span`,{className:`sui-agent-orb-layer sui-agent-orb-layer-3`}),(0,S.jsx)(`span`,{className:`sui-agent-orb-sheen`})]})})}var w=`M1 13H51`,T=16,E=.004;function D(e,t){let n=Math.max(0,Math.sin(t*Math.PI*9)),r=.55+.45*Math.sin(t*Math.PI*1.3),i=.32*n*r;for(let n=0;n<e.length;n+=1){let r=n/e.length;e[n]=i*(Math.sin(Math.PI*2*(3*r+t*2.1))+.5*Math.sin(Math.PI*2*(7*r-t*3.7))+.25*Math.sin(Math.PI*2*(13*r+t*5.3)))}return e}function O(e){if(e.length<32)return w;let t=[[1,13]],n=0;for(let r=0;r<T;r+=1){let i=Math.floor(r*e.length/T),a=Math.floor((r+1)*e.length/T),o=i,s=i;for(let t=i+1;t<a;t+=1)(e[t]??0)<(e[o]??0)&&(o=t),(e[t]??0)>(e[s]??0)&&(s=t);let c=Math.min(1,(r+1)/3,(T-r)/3),l=[Math.min(o,s),Math.max(o,s)];for(let[i,a]of l.entries()){let o=e[a]??0;n=Math.max(n,Math.abs(o));let s=Math.max(-9.4,Math.min(9.4,o*25))*c;t.push([1+(r*2+i+1)*50/33,13-s])}}if(n<E)return w;t.push([51,13]);let r=`M1 13`;for(let e=1;e<t.length-1;e+=1){let[n,i]=t[e],[a,o]=t[e+1];r+=`Q${n.toFixed(1)} ${i.toFixed(1)} ${((n+a)/2).toFixed(1)} ${((i+o)/2).toFixed(1)}`}return`${r}L51 13`}var k=30,A=512;function j({reducedMotion:e}){let t=(0,h.useRef)(null);return(0,h.useEffect)(()=>{if(e){t.current?.setAttribute(`d`,w);return}let n=new Float32Array(A),r=performance.now(),i=0,a=-1/0,o=e=>{e-a>=1e3/k&&(a=e,D(n,(e-r)/1e3),t.current?.setAttribute(`d`,O(n))),i=requestAnimationFrame(o)};return i=requestAnimationFrame(o),()=>cancelAnimationFrame(i)},[e]),(0,S.jsx)(`span`,{className:`sui-agent-orb-cue sui-agent-orb-cue-wave`,children:(0,S.jsx)(`svg`,{"aria-hidden":`true`,focusable:`false`,viewBox:`0 0 52 26`,children:(0,S.jsx)(`path`,{d:w,fill:`none`,ref:t,stroke:`currentColor`,strokeLinecap:`round`,strokeWidth:`1.65`})})})}var M=.04;function N(e,t,n=1){(0,h.useEffect)(()=>{let r=e.current;if(!(t&&r))return;let i=matchMedia(`(prefers-reduced-motion: reduce)`),a=matchMedia(`(hover: hover) and (pointer: fine)`),o=new AbortController,s={passive:!0,signal:o.signal},c=0,l=0,u=0,d=0,f=0,p=0,m=null,h=()=>{r.style.setProperty(`--gaze-x`,`${u.toFixed(2)}%`),r.style.setProperty(`--gaze-y`,`${d.toFixed(2)}%`)},g=()=>{cancelAnimationFrame(c),c=0,l=0,u=0,d=0,f=0,p=0,r.style.removeProperty(`--gaze-x`),r.style.removeProperty(`--gaze-y`)},_=e=>{c=0;let t=Math.min(e-(l||e-16),46),n=1-Math.exp(-t/(m?57:112));l=e,u+=(f-u)*n,d+=(p-d)*n,Math.abs(u-f)+Math.abs(d-p)<M?(u=f,d=p,l=0):c=requestAnimationFrame(_),h()},v=()=>{if(i.matches||!a.matches||document.hidden){g();return}let e=r.getBoundingClientRect(),t=m?m.x-e.left-e.width/2:0,o=m?m.y-e.top-e.height/2:0,s=Math.hypot(t,o,Math.max(39,e.width*.51));f=14*n*t/s,p=10.2*n*o/s,!c&&Math.abs(u-f)+Math.abs(d-p)>=M&&(c=requestAnimationFrame(_))},y=()=>{m=null,v()};return window.addEventListener(`pointermove`,e=>{e.pointerType===`mouse`&&(m={x:e.clientX,y:e.clientY},v())},s),document.documentElement.addEventListener(`pointerleave`,y,s),window.addEventListener(`blur`,y,s),window.addEventListener(`scroll`,v,{...s,capture:!0}),window.addEventListener(`resize`,v,s),i.addEventListener(`change`,v,s),a.addEventListener(`change`,v,s),document.addEventListener(`visibilitychange`,y,s),()=>{o.abort(),g()}},[t,e,n])}var P={blocked:s,done:i,paused:a,review:o};function F({pose:e}){let[t,n,r,i,a]=g[e];return(0,S.jsx)(`g`,{transform:`translate(${r} ${i})`,children:[t,n].map((t,n)=>{let r=50+(n===0?-a:a);return e===`done`?(0,S.jsx)(`path`,{d:`M${r-5} 50 Q${r} 36 ${r+5} 50`,fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,strokeWidth:`7`},r):(0,S.jsx)(`rect`,{fill:`currentColor`,height:t,rx:`5`,width:`10`,x:r-5,y:48-t/2},r)})})}function I({ariaLabel:e,className:t,gaze:r=!0,pose:i,reducedMotion:a,size:o}){let s=(0,h.useRef)(null);N(s,r&&!a&&_.has(i),i===`speaking`?.68:1);let c=i in P?P[i]:null;return(0,S.jsxs)(`span`,{"aria-hidden":!e||void 0,"aria-label":e,className:n(`sui-agent-orb-face`,t),"data-pose":i,ref:s,role:`img`,children:[(0,S.jsx)(`style`,{href:`smoothui-agent-orb-face`,precedence:`default`,children:x}),(0,S.jsxs)(`span`,{className:`sui-agent-orb-face-acting`,"data-pose":i,children:[(0,S.jsx)(C,{pose:i,size:o}),(0,S.jsx)(`svg`,{"aria-hidden":`true`,className:`sui-agent-orb-face-eyes`,focusable:`false`,viewBox:`0 0 100 100`,children:(0,S.jsx)(`g`,{className:`sui-agent-orb-face-gaze`,children:(0,S.jsx)(F,{pose:i})})})]},i),i===`speaking`?(0,S.jsx)(j,{reducedMotion:a}):null,c?(0,S.jsx)(`span`,{className:`sui-agent-orb-cue`,"data-tone":i,children:(0,S.jsx)(c,{"aria-hidden":`true`,size:16})}):null]})}var L=100,R=L/2,z=16,B=44,V=11,H=26,U=5.5,W=5.5,G=220,K=[.23,1,.32,1],q=[.4,0,1,1],J=`M0 0C-0.6 -4 5 -5 6 -0.6C7 4.5 1 8 -4 6C-9 4.5 -9.5 -2 -6 -6`,ee=3200,te=2600,ne=.25,re=700,ie=700,Y=[{x:-1,y:-1},{x:1,y:-1},{x:-.6,y:-.4},{x:.8,y:-.9}],X=(e,t=1,n=0,r=0)=>({dy:r,h:e,rotate:n,w:t}),Z=(e,t=1,n=0,r=0)=>({left:X(e,t,n,r),right:X(e,t,-n,r)}),Q={alert:Z(1.2,1.05,0,-1),content:Z(.16,1.25,0,2),cross:Z(.85,1,18),deadpan:Z(.14,1.35),doubtful:{left:X(1,1),right:X(.45,1.1,-14)},focused:Z(.55,1.05),neutral:Z(1),surprised:Z(.5,.55,0,-3),wink:{left:X(1,1),right:X(.12,1.2,0,2)}},ae={done:`content`,error:`cross`,idle:`neutral`,listening:`alert`,streaming:`focused`,thinking:`doubtful`},oe={body:`oklch(65% 0.23 350)`,bodyEdge:`oklch(83% 0.15 350)`,feature:`oklch(98% 0.02 345)`},$=({"aria-label":i,amplitude:a,className:o,colors:s,gaze:c=!0,expression:l,size:u=128,state:g=`idle`})=>{let _=e(),v=p(a),y={...oe,...s},b=(0,h.useRef)(null),x=r(),C=r(),w=r(),T=t(0,{damping:26,stiffness:220}),E=t(0,{damping:26,stiffness:220}),D=typeof u==`number`?`${u}px`:u,O=g===`done`,k=O&&!l,A=g===`thinking`,j=g===`listening`,M=g===`error`,N=!M,P=typeof l==`object`?l:l?Q[l]:Q[ae[g]??`neutral`],F=(0,h.useRef)(!1);(0,h.useEffect)(()=>(F.current=!0,()=>{F.current=!1}),[]);let I=(0,h.useCallback)(async(e=!1)=>{let t={duration:.07,ease:q},n={duration:.16,ease:K};F.current&&(await Promise.all([x.start({scaleY:.08},t),C.start({scaleY:.08},t)]),F.current&&(await Promise.all([x.start({scaleY:1},e?t:n),C.start({scaleY:1},e?t:n)]),e&&await I(!1)))},[x,C]);(0,h.useEffect)(()=>{if(_||!N||k)return;let e,t=!0,n=()=>{e=setTimeout(()=>{t&&I(Math.random()<ne),n()},ee+Math.random()*te)};return n(),()=>{t=!1,clearTimeout(e)}},[I,N,_,k]),(0,h.useEffect)(()=>{if(!c||_||A||!N)return;let e=()=>{T.set(0),E.set(0)},t=e=>{let t=b.current;if(!t||e.pointerType!==`mouse`)return;let n=t.getBoundingClientRect(),r=e.clientX-(n.left+n.width/2),i=e.clientY-(n.top+n.height/2),a=Math.hypot(r,i),o=Math.max(0,1-(a-G)/G),s=W*Math.min(1,o)/Math.max(G/2,a);T.set(r*s),E.set(i*s)},n=t=>{t.relatedTarget||e()};return window.addEventListener(`pointermove`,t,{passive:!0}),window.addEventListener(`pointerout`,n),window.addEventListener(`blur`,e),()=>{window.removeEventListener(`pointermove`,t),window.removeEventListener(`pointerout`,n),window.removeEventListener(`blur`,e),e()}},[c,T,E,A,N,_]),(0,h.useEffect)(()=>{if(!A||_)return;let e,t=!0,n=0,r=()=>{e=setTimeout(()=>{if(!t)return;let e=Y[n%Y.length];n+=1,T.set(e.x*W),E.set(e.y*W),r()},re+Math.random()*ie)};return r(),()=>{t=!1,clearTimeout(e)}},[T,E,A,_]),(0,h.useEffect)(()=>{M&&(T.set(0),E.set(0),_||w.start({rotate:[0,-11,9,-7,5,-3,0],x:[0,-5,4,-3,2,-1,0]},{duration:1.05,ease:[.45,0,.55,1]}))},[w,T,E,M,_]),(0,h.useEffect)(()=>{O&&!_&&w.start({scaleX:[1,1.08,.94,1.04,.99,1],scaleY:[1,.9,1.08,.95,1.02,1],y:[0,3,-9,0,-3,0]},{duration:.85,ease:K,times:[0,.12,.4,.62,.82,1]})},[w,O,_]),(0,h.useEffect)(()=>{if(!_&&j)return v.on(`change`,e=>{w.set({scale:1+e*.07,y:-e*2})})},[v,w,j,_]),(0,h.useEffect)(()=>{!j&&F.current&&w.set({scale:1,y:0})},[w,j]);let X=e=>{let t=e===-1?P.left:P.right,n=e===-1?x:C,r=V*t.w,i=H*t.h,a=R+e*z-r/2,o=B+(H-i)/2+(t.dy??0),s=a+r/2,c=o+i/2;return(0,S.jsx)(d.rect,{animate:n,fill:y.feature,height:Math.max(i,.5),initial:{scaleY:1},rx:Math.min(U*t.w,Math.max(i,.5)/2),style:{rotate:t.rotate??0,transformOrigin:`${s}px ${c}px`,x:T,y:E},transition:_?{duration:0}:{bounce:.1,duration:.25,type:`spring`},width:r,x:a,y:o})},Z=e=>(0,S.jsx)(d.path,{animate:_?void 0:{rotate:360*e},d:J,fill:`none`,stroke:y.feature,strokeLinecap:`round`,strokeWidth:3,style:{scale:1.5,x:R+e*z,y:57},transition:{duration:2.4,ease:f,repeat:1/0}}),$=e=>{let t=R+e*z;return(0,S.jsx)(d.path,{d:`M${t-5} 55 Q${t} 42 ${t+5} 55`,fill:`none`,stroke:y.feature,strokeLinecap:`round`,strokeWidth:7,style:{x:T,y:E}})};return(0,S.jsxs)(`div`,{className:n(`relative block`,o),style:{height:D,width:D},children:[(0,S.jsx)(d.div,{animate:w,"aria-hidden":`true`,className:`absolute inset-[2%]`,children:(0,S.jsx)(m,{amplitude:v,colors:{bg:y.bodyEdge,c1:y.body,c2:y.bodyEdge,c3:`color-mix(in oklab, ${y.body} 68%, oklch(56% 0.19 347))`,c4:`color-mix(in oklab, ${y.bodyEdge} 78%, ${y.body})`},size:`100%`,state:g})}),(0,S.jsxs)(d.svg,{animate:w,"aria-hidden":!i||void 0,"aria-label":i,className:`pointer-events-none absolute inset-0 block size-full overflow-visible`,ref:b,role:i?`img`:void 0,style:{filter:`drop-shadow(0 1px 1px hsl(0 0% 0% / 0.38))`},viewBox:`0 0 ${L} ${L}`,children:[(0,S.jsx)(`title`,{children:i??`AI assistant character`}),!M&&(k?$(-1):X(-1)),!M&&(k?$(1):X(1)),M&&Z(-1),M&&Z(1)]})]})};function se(){let[e,t]=(0,h.useState)(null),n=(0,h.useRef)([]),r=(0,h.useCallback)(()=>{for(let e of n.current)window.clearTimeout(e);n.current=[],t(null)},[]);return(0,h.useEffect)(()=>r,[r]),{play:(0,h.useCallback)(()=>{r();let e=b[Math.floor(Math.random()*b.length)]??`done`,i=[...v,{ms:y,pose:e}],a=0;for(let e of i)n.current.push(window.setTimeout(()=>t(e.pose),a)),a+=e.ms;n.current.push(window.setTimeout(()=>t(null),a))},[r]),playing:e!==null,pose:e,stop:r}}var ce={done:`done`,error:`blocked`,idle:`idle`,listening:`listening`,streaming:`speaking`,thinking:`thinking`};function le({pose:t,state:n=`idle`,...r}){let i=!!e();return t===void 0&&(r.expression||r.amplitude!==void 0||r.colors)?(0,S.jsx)($,{...r,state:n}):(0,S.jsx)(I,{ariaLabel:r[`aria-label`],className:r.className,gaze:r.gaze,pose:t??ce[n],reducedMotion:i,size:r.size??168})}function ue(){let e=se(),t=e.pose??`idle`;return(0,S.jsxs)(`div`,{className:`grid min-h-56 w-full place-items-center`,children:[(0,S.jsx)(`button`,{"aria-label":e.playing?`Stop agent turn`:`Play agent turn`,className:`smooth-focus-ring grid cursor-pointer place-items-center rounded-full outline-none`,onClick:e.playing?e.stop:e.play,type:`button`,children:(0,S.jsx)(le,{gaze:!0,pose:t})}),(0,S.jsxs)(`span`,{className:`sr-only`,role:`status`,children:[`Agent is `,t]})]})}function de(){return(0,S.jsx)(`div`,{className:`smooth-scope flex w-full items-center justify-center`,children:(0,S.jsx)(ue,{})})}export{de as default};