import{At as e,It as t,Mt as n,Nt as r}from"./index-DlHoi3o8.js";var i=t(r(),1),a=t(n(),1);function o(...e){return e.filter(Boolean).join(` `)}var s=`
@keyframes vc-ghost-cursor-trail {
  0% {
    opacity: 0.2;
    transform: translate3d(-6px, 8px, 0) scaleX(0.92);
  }

  50% {
    opacity: 0.7;
    transform: translate3d(-16px, 10px, 0) scaleX(1.04);
  }

  100% {
    opacity: 0.2;
    transform: translate3d(-8px, 8px, 0) scaleX(0.92);
  }
}

@keyframes vc-ghost-cursor-halo {
  0% {
    opacity: 0.35;
    transform: scale(0.92);
  }

  50% {
    opacity: 0.8;
    transform: scale(1.08);
  }

  100% {
    opacity: 0.35;
    transform: scale(0.92);
  }
}

@keyframes vc-ghost-cursor-target-pulse {
  0% {
    box-shadow:
      0 0 0 0 rgba(61, 221, 255, 0.34),
      0 0 0 0 rgba(61, 221, 255, 0.2);
  }

  100% {
    box-shadow:
      0 0 0 3px rgba(61, 221, 255, 0.28),
      0 0 0 8px rgba(61, 221, 255, 0.12);
  }
}

.vc-ghost-cursor {
  --vc-ghost-cursor-duration: 0ms;
  --vc-ghost-cursor-fade: 1;
  --vc-ghost-cursor-timing: cubic-bezier(0.22, 0.84, 0.26, 1);
  --vc-ghost-cursor-x: 0px;
  --vc-ghost-cursor-y: 0px;
  left: 0;
  opacity: 0;
  pointer-events: none;
  position: fixed;
  top: 0;
  transform: translate3d(var(--vc-ghost-cursor-x), var(--vc-ghost-cursor-y), 0) scale(0.92);
  transform-origin: top left;
  transition:
    transform var(--vc-ghost-cursor-duration) var(--vc-ghost-cursor-timing),
    opacity 140ms ease,
    filter 180ms ease;
  will-change: transform, opacity, filter;
  z-index: calc(var(--vc-z-index, 60) + 20);
}

.vc-ghost-cursor[data-phase="traveling"],
.vc-ghost-cursor[data-phase="arrived"],
.vc-ghost-cursor[data-phase="error"] {
  opacity: var(--vc-ghost-cursor-fade);
  transform: translate3d(var(--vc-ghost-cursor-x), var(--vc-ghost-cursor-y), 0) scale(1);
}

.vc-ghost-cursor[data-role="satellite"] {
  z-index: calc(var(--vc-z-index, 60) + 19);
}

.vc-ghost-cursor[data-phase="error"] {
  filter: drop-shadow(0 4px 10px rgba(185, 84, 45, 0.22));
}

.vc-ghost-cursor__trail,
.vc-ghost-cursor__halo,
.vc-ghost-cursor__pointer,
.vc-ghost-cursor__core {
  position: absolute;
}

.vc-ghost-cursor__halo {
  background: radial-gradient(
    circle,
    rgba(127, 233, 255, 0.2) 0%,
    rgba(127, 233, 255, 0.08) 52%,
    transparent 76%
  );
  border-radius: var(--vc-radius-pill, 999px);
  filter: blur(4px);
  height: 24px;
  left: -5px;
  opacity: 0;
  top: -4px;
  transform: scale(0.7);
  transform-origin: center;
  transition:
    opacity 150ms ease,
    transform 220ms cubic-bezier(0.22, 0.84, 0.26, 1),
    background 180ms ease;
  width: 24px;
}

.vc-ghost-cursor__trail {
  background: linear-gradient(
    90deg,
    rgba(91, 219, 255, 0) 0%,
    rgba(91, 219, 255, 0.14) 48%,
    rgba(223, 248, 255, 0.42) 100%
  );
  border-radius: var(--vc-radius-pill, 999px);
  filter: blur(3px);
  height: 8px;
  left: -18px;
  opacity: 0;
  top: 6px;
  transform: scaleX(0.25);
  transform-origin: right center;
  transition:
    opacity 120ms ease,
    transform var(--vc-ghost-cursor-duration) var(--vc-ghost-cursor-timing);
  width: 22px;
}

.vc-ghost-cursor__pointer {
  background: linear-gradient(180deg, rgba(16, 24, 39, 0.95) 0%, rgba(17, 24, 39, 0.9) 100%);
  clip-path: polygon(0 0, 0 100%, 30% 74%, 44% 100%, 57% 94%, 45% 67%, 100% 67%);
  filter: drop-shadow(0 1px 0 rgba(255, 255, 255, 0.22))
    drop-shadow(0 4px 10px rgba(15, 23, 42, 0.25));
  height: 26px;
  transform: rotate(-7deg) scale(0.96);
  transform-origin: 6px 5px;
  transition:
    transform 180ms cubic-bezier(0.22, 0.84, 0.26, 1),
    filter 160ms ease;
  width: 18px;
}

.vc-ghost-cursor__pointer::before,
.vc-ghost-cursor__pointer::after {
  clip-path: inherit;
  content: "";
  position: absolute;
}

.vc-ghost-cursor__pointer::before {
  background: linear-gradient(180deg, #ffffff 0%, #f5f8ff 58%, #dde6f4 100%);
  inset: 1px;
}

.vc-ghost-cursor__pointer::after {
  background: linear-gradient(180deg, rgba(127, 233, 255, 0.9) 0%, rgba(127, 233, 255, 0.08) 100%);
  inset: 3px 4px 7px 5px;
  opacity: 0.9;
  transform: translateX(1px);
}

.vc-ghost-cursor__core {
  background: linear-gradient(180deg, rgba(151, 240, 255, 0.95) 0%, rgba(151, 240, 255, 0.1) 100%);
  border-radius: var(--vc-radius-pill, 999px);
  box-shadow: 0 0 5px rgba(151, 240, 255, 0.4);
  height: 10px;
  left: 6px;
  opacity: 0.55;
  top: 7px;
  transform: rotate(-1deg) scaleY(0.94);
  transform-origin: top center;
  transition:
    transform 180ms cubic-bezier(0.22, 0.84, 0.26, 1),
    opacity 140ms ease,
    background 180ms ease,
    box-shadow 180ms ease;
  width: 2px;
}

.vc-ghost-cursor[data-phase="traveling"] .vc-ghost-cursor__trail {
  opacity: 0.85;
  transform: scaleX(1);
}

.vc-ghost-cursor[data-phase="traveling"] .vc-ghost-cursor__halo,
.vc-ghost-cursor[data-phase="arrived"] .vc-ghost-cursor__halo,
.vc-ghost-cursor[data-phase="error"] .vc-ghost-cursor__halo {
  opacity: 1;
}

.vc-ghost-cursor[data-phase="traveling"] .vc-ghost-cursor__halo {
  transform: scale(0.95);
}

.vc-ghost-cursor[data-phase="arrived"] .vc-ghost-cursor__halo {
  transform: scale(1.02);
}

.vc-ghost-cursor[data-phase="arrived"] .vc-ghost-cursor__pointer,
.vc-ghost-cursor[data-phase="error"] .vc-ghost-cursor__pointer {
  transform: rotate(-7deg) scale(1);
}

.vc-ghost-cursor[data-phase="arrived"] .vc-ghost-cursor__core,
.vc-ghost-cursor[data-phase="error"] .vc-ghost-cursor__core {
  opacity: 0.72;
  transform: rotate(0deg) scaleY(1);
}

.vc-ghost-cursor[data-phase="error"] .vc-ghost-cursor__pointer {
  background: linear-gradient(180deg, rgba(99, 43, 25, 0.94) 0%, rgba(82, 32, 18, 0.9) 100%);
  filter: drop-shadow(0 1px 0 rgba(255, 247, 242, 0.2))
    drop-shadow(0 4px 10px rgba(140, 63, 33, 0.2));
}

.vc-ghost-cursor[data-phase="error"] .vc-ghost-cursor__pointer::before {
  background: linear-gradient(180deg, #fff6f2 0%, #ffe1d4 60%, #f1c4b1 100%);
}

.vc-ghost-cursor[data-phase="error"] .vc-ghost-cursor__pointer::after,
.vc-ghost-cursor[data-phase="error"] .vc-ghost-cursor__core {
  background: linear-gradient(180deg, rgba(255, 184, 134, 0.9) 0%, rgba(255, 184, 134, 0.08) 100%);
  box-shadow: 0 0 6px rgba(255, 184, 134, 0.35);
}

.vc-ghost-cursor[data-phase="error"] .vc-ghost-cursor__halo {
  background: radial-gradient(
    circle,
    rgba(255, 184, 134, 0.2) 0%,
    rgba(255, 184, 134, 0.07) 52%,
    transparent 76%
  );
}

.vc-ghost-cursor-target-active {
  animation: vc-ghost-cursor-target-pulse 180ms ease-out forwards;
  box-shadow:
    0 0 0 3px rgba(61, 221, 255, 0.28),
    0 0 0 8px rgba(61, 221, 255, 0.12);
}

@media (prefers-reduced-motion: reduce) {
  .vc-ghost-cursor,
  .vc-ghost-cursor__trail,
  .vc-ghost-cursor__halo,
  .vc-ghost-cursor__pointer,
  .vc-ghost-cursor__core,
  .vc-ghost-cursor-target-active {
    animation: none !important;
    transition-duration: 0s !important;
  }
}
`,c=`openai-ghost-cursor-styles`;function l(){if(typeof document>`u`||document.getElementById(c))return;let e=document.createElement(`style`);e.id=c,e.textContent=s,document.head.appendChild(e)}var u=e(),d=`vc-ghost-cursor-target-active`,f=72,p=320,m=560,h=180,g=5e3,_=220,v=260,y=130,b=220,x=80,S=200;function C(e){return new Promise(t=>{window.setTimeout(t,e)})}function w(){return typeof window>`u`||typeof window.requestAnimationFrame!=`function`?Promise.resolve():new Promise(e=>{window.requestAnimationFrame(()=>{e()})})}function T(e,t,n){return Math.min(n,Math.max(t,e))}function E(e,t){return{x:e,y:t}}function D(e){return{easing:e?.easing??`smooth`,from:e?.from??`pointer`}}function O(){return typeof window>`u`?{x:0,y:0}:{x:Math.max(window.innerWidth-84,0),y:Math.max(window.innerHeight-84,0)}}function k(e){let t=e.getBoundingClientRect();return e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement?{x:t.left+Math.min(28,t.width*.18),y:t.top+t.height/2}:{x:t.left+t.width/2,y:t.top+t.height/2}}function A(e){let t=e.element??null,n=e.point??(t?k(t):null);return n?{element:t,pulseElement:e.pulseElement??t,point:n}:null}function j(e,t){let n=e.getBoundingClientRect(),r=window.innerWidth,i=window.innerHeight;return n.top<t||n.left<t||n.bottom>i-t||n.right>r-t}function M(e,t){return T(p+Math.hypot(t.x-e.x,t.y-e.y)*.18,p,m)}function N(e,t){return T(y+Math.hypot(t.x-e.x,t.y-e.y)*.12,y,b)}function P(e){if(e.length===0)return null;let t=e.map(e=>{let t=e.getBoundingClientRect();return{element:e,x:t.left+t.width/2,y:t.top+t.height/2}}),n=t.reduce((e,n)=>({x:e.x+n.x/t.length,y:e.y+n.y/t.length}),{x:0,y:0});return t.reduce((e,t)=>{if(!e)return t;let r=Math.hypot(e.x-n.x,e.y-n.y);return Math.hypot(t.x-n.x,t.y-n.y)<r?t:e},t[0]).element}function F({idleHideMs:e=g,scrollSettleMs:t=_,viewportPadding:n=f}={}){let[r,a]=(0,i.useState)(()=>({main:{id:`main`,role:`main`,phase:`hidden`,position:O(),durationMs:0,easing:`smooth`},satellites:[]})),o=(0,i.useRef)(null),s=(0,i.useRef)(null),c=(0,i.useRef)(Promise.resolve()),l=(0,i.useRef)([]),u=(0,i.useRef)(null),p=(0,i.useRef)(!1),m=(0,i.useCallback)(()=>{u.current!==null&&(window.clearTimeout(u.current),u.current=null)},[]),y=(0,i.useCallback)(()=>{if(l.current.length!==0){for(let e of l.current)e.classList.remove(d);l.current=[]}},[]),b=(0,i.useCallback)(()=>{a(e=>({main:{...e.main,phase:`hidden`,durationMs:h},satellites:[]}))},[]),T=(0,i.useCallback)(()=>{m(),u.current=window.setTimeout(()=>{b()},e)},[m,b,e]),k=(0,i.useCallback)(()=>{m(),y(),b()},[y,m,b]),F=(0,i.useCallback)(async(e,t=h)=>{y();let n=[...new Set(e.filter(e=>!!e))];if(n.length!==0){l.current=n;for(let e of n)e.classList.add(d);await C(t);for(let e of n)e.classList.remove(d);l.current===n&&(l.current=[])}},[y]),I=(0,i.useCallback)((e=`pointer`)=>typeof e==`object`?e:e===`previous`&&s.current?s.current:o.current?o.current:O(),[]),L=(0,i.useCallback)((e,t,n,r=`smooth`)=>{s.current=t,a(i=>({main:{...i.main,easing:r,phase:e,position:t,durationMs:n},satellites:[]}))},[]),R=(0,i.useCallback)(async(e,t,n,r)=>{L(`traveling`,e,0,r),n<=0?L(`traveling`,t,0,r):(await w(),L(`traveling`,t,n,r),await C(n))},[L]);(0,i.useEffect)(()=>{if(typeof window>`u`)return;let e=window.matchMedia(`(prefers-reduced-motion: reduce)`),t=()=>{p.current=e.matches},n=e=>{o.current=E(e.clientX,e.clientY)},r=()=>{o.current=null};return t(),e.addEventListener(`change`,t),window.addEventListener(`pointermove`,n),window.addEventListener(`blur`,r),()=>{e.removeEventListener(`change`,t),window.removeEventListener(`pointermove`,n),window.removeEventListener(`blur`,r)}},[]),(0,i.useEffect)(()=>{if(typeof window>`u`||typeof document>`u`)return;let e={passive:!0},t={capture:!0,passive:!0};return window.addEventListener(`wheel`,k,e),window.addEventListener(`touchmove`,k,e),window.addEventListener(`scroll`,k,e),document.addEventListener(`scroll`,k,t),()=>{window.removeEventListener(`wheel`,k,e),window.removeEventListener(`touchmove`,k,e),window.removeEventListener(`scroll`,k,e),document.removeEventListener(`scroll`,k,t)}},[k]),(0,i.useEffect)(()=>()=>{m(),y()},[y,m]);let z=(0,i.useCallback)(async(e,r,i)=>{m(),y();let a=D(i),o=A(e);if(!o)return r();let s=o.element,c=o.pulseElement,l=o.point;if(p.current)try{let e=await r();return L(`arrived`,l,h),await F([c]),await C(v),T(),e}catch(e){throw L(`error`,l,h),T(),await C(h),e}s&&j(s,n)&&(s.scrollIntoView({behavior:`smooth`,block:`center`,inline:`center`}),await C(t));let u=A(e)??o,d=I(a.from),f=M(d,u.point);await R(d,u.point,f,a.easing);try{let e=await r();return L(`arrived`,u.point,h),await F([u.pulseElement]),await C(v),T(),e}catch(e){throw L(`error`,u.point,h),T(),await C(h),e}},[R,y,m,F,I,T,t,L,n]),B=(0,i.useCallback)(async(e,r,i,a)=>{m(),y();let o=D(a),s=e.map((e,t)=>A(r(e,t)??{})),c=s.flatMap(e=>e?.element?[e.element]:[]);!p.current&&c.some(e=>j(e,n))&&(P(c)?.scrollIntoView({behavior:`smooth`,block:`center`,inline:`center`}),await C(t),s=e.map((e,t)=>A(r(e,t)??{})));let l=[],u=I(o.from),d=!1;for(let[t,n]of e.entries()){let e=s[t];if(!e)l.push(await i(n,t));else{if(d=!0,p.current)L(`arrived`,e.point,x);else{let t=N(u,e.point);await R(u,e.point,t,o.easing),L(`arrived`,e.point,x)}u=e.point;try{l.push(await i(n,t))}catch(t){throw L(`error`,e.point,h),await C(h),t}await F([e.pulseElement],x)}}return d?(await C(S),b(),l):(b(),l)},[R,y,m,b,F,I,t,L,n]),V=(0,i.useCallback)(e=>{let t=c.current.then(e,e);return c.current=t.then(()=>void 0,()=>void 0),t},[]),H=(0,i.useCallback)(async(e,t,n)=>V(()=>z(e,t,n)),[V,z]),U=(0,i.useCallback)(async(e,t,n,r)=>V(()=>B(e,t,n,r)),[V,B]);return{cursorState:r,hide:(0,i.useCallback)(()=>{k()},[k]),run:H,runEach:U}}l();function I({state:e,className:t}){let n=e=>(0,u.jsxs)(`div`,{"aria-hidden":`true`,className:o(`vc-ghost-cursor`,t),"data-phase":e.phase,"data-role":e.role,style:{"--vc-ghost-cursor-duration":`${e.durationMs}ms`,"--vc-ghost-cursor-fade":`${e.fade??1}`,"--vc-ghost-cursor-timing":e.easing===`expressive`?`cubic-bezier(0.16, 1.18, 0.3, 1)`:`cubic-bezier(0.22, 0.84, 0.26, 1)`,"--vc-ghost-cursor-x":`${e.position.x}px`,"--vc-ghost-cursor-y":`${e.position.y}px`},children:[(0,u.jsx)(`span`,{className:`vc-ghost-cursor__halo`}),(0,u.jsx)(`span`,{className:`vc-ghost-cursor__trail`}),(0,u.jsx)(`span`,{className:`vc-ghost-cursor__pointer`,children:(0,u.jsx)(`span`,{className:`vc-ghost-cursor__core`})})]},e.id),r=e.main.phase===`hidden`?null:e.main;return(0,u.jsxs)(u.Fragment,{children:[r?n(r):null,e.satellites.map(n)]})}var L=[`Book the venue`,`Send invites`,`Order the cake`];function R(){let{cursorState:e,runEach:t}=F({viewportPadding:0,idleHideMs:1600}),n=(0,i.useRef)([]),[r,o]=(0,i.useState)(()=>L.map(()=>!1)),[s,c]=(0,i.useState)(!1);return(0,u.jsxs)(`div`,{className:`flex w-[280px] flex-col gap-2`,children:[(0,u.jsx)(`ul`,{className:`flex flex-col gap-1.5`,children:L.map((e,t)=>(0,u.jsx)(`li`,{children:(0,u.jsxs)(`button`,{ref:e=>{n.current[t]=e},type:`button`,onClick:()=>o(e=>e.map((e,n)=>n===t?!e:e)),className:`flex w-full items-center gap-2 rounded-lg border border-border bg-background px-3 py-1.5 text-left text-sm text-foreground`,children:[(0,u.jsx)(`span`,{className:`grid size-4 place-items-center rounded border text-[10px] ${r[t]?`border-primary bg-primary text-primary-foreground`:`border-border`}`,children:r[t]?`✓`:``}),(0,u.jsx)(`span`,{className:r[t]?`text-muted-foreground line-through`:``,children:e})]})},e))}),(0,u.jsx)(`button`,{type:`button`,onClick:async()=>{if(s)return;c(!0);let e=!r.some(Boolean);await t(L,(e,t)=>({element:n.current[t]}),(t,n)=>o(t=>t.map((t,r)=>r===n?e:t))),c(!1)},disabled:s,className:`self-start rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground disabled:opacity-60`,children:s?`Agent working…`:`Let the agent do it`}),typeof document<`u`?(0,a.createPortal)((0,u.jsx)(I,{state:e}),document.body):null]})}export{R as default};