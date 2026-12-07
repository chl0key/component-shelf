import{t as e}from"./moon-BP8tE0uM.js";import{t}from"./sun-DGU912AO.js";import{t as n}from"./use-reduced-motion-DW6ty6mW.js";import{At as r,It as i,Nt as a,l as o,r as s}from"./index-DlHoi3o8.js";import{t as c}from"./utils-Bf1by-XQ.js";var l=i(a(),1),u=[.16,1,.3,1],d=`cubic-bezier(0.16, 1, 0.3, 1)`,f={type:`spring`,stiffness:460,damping:30,mass:.55},p=r(),m=f,h={duration:.16,ease:u},g=f,_={duration:.14,ease:u},v=`blur(2px)`,y=`blur(3px)`,b={blur:{initial:{opacity:0,scale:.25,filter:v},animate:{opacity:1,scale:1,filter:`blur(0px)`,transition:m},exit:{opacity:0,scale:.25,filter:v,transition:h}},roll:{initial:{opacity:0,y:12,filter:y},animate:{opacity:1,y:0,filter:`blur(0px)`,transition:g},exit:{opacity:0,y:-12,filter:y,transition:_}}};function x({value:e,children:t,animation:r=`blur`,className:i}){let a=n(),l=r===`cascade`?`roll`:r;return(0,p.jsx)(`span`,{className:c(`relative inline-grid shrink-0 place-items-center overflow-hidden`,i),children:(0,p.jsx)(o,{mode:`popLayout`,initial:!1,children:(0,p.jsx)(s.span,{"aria-hidden":!0,variants:b[l],initial:!a&&`initial`,animate:a?{opacity:1,filter:`blur(0px)`,scale:1,y:0}:`animate`,exit:a?void 0:`exit`,className:`col-start-1 row-start-1 inline-flex items-center justify-center will-change-[opacity,filter,transform]`,children:t},`${r}-${e}`)})})}var S=(0,l.createContext)({messages:{}});function C(e,t){return t?new Intl.NumberFormat(t).format(e):String(e)}function w(e,t,n){let{locale:r,messages:i}=(0,l.useContext)(S),a=i[e],o=n?JSON.stringify(n):``,s=(0,l.useMemo)(()=>o?JSON.parse(o):void 0,[o]);return(0,l.useCallback)((e,n)=>{let i=s?.[e]??a?.[e]??t[e];return n?i.replace(/\{(\w+)\}/g,(e,t)=>{let i=n[t];return i===void 0?e:typeof i==`number`?C(i,r):i}):i},[t,s,r,a])}function T(){if(typeof document>`u`)return`light`;let e=document.documentElement.getAttribute(`data-theme`);return e===`light`||e===`dark`?e:window.matchMedia(`(prefers-color-scheme: dark)`).matches?`dark`:`light`}function E(){let[e,t]=(0,l.useState)(T);return(0,l.useEffect)(()=>{let e=()=>t(T()),n=new MutationObserver(e);n.observe(document.documentElement,{attributes:!0,attributeFilter:[`data-theme`]});let r=window.matchMedia(`(prefers-color-scheme: dark)`);return r.addEventListener(`change`,e),()=>{n.disconnect(),r.removeEventListener(`change`,e)}},[]),{theme:e,resolvedTheme:e,setTheme:e=>{document.documentElement.setAttribute(`data-theme`,e);try{localStorage.setItem(`shelf-theme`,e)}catch{}}}}var D={switchToLight:`Switch to light mode`,switchToDark:`Switch to dark mode`},O=`beui-theme-toggle-vt`,k=`cubic-bezier(0.4, 0, 0.2, 1)`,A=`
html[data-beui-vt="rect"]::view-transition-old(root) {
  animation: none;
  mix-blend-mode: normal;
}
html[data-beui-vt="rect"]::view-transition-new(root) {
  mix-blend-mode: normal;
  animation: beui-rect-reveal 400ms ease-out;
}
html[data-beui-vt="circle"]::view-transition-old(root),
html[data-beui-vt="circle-blur"]::view-transition-old(root) {
  animation: none;
  mix-blend-mode: normal;
}
html[data-beui-vt="circle"]::view-transition-new(root) {
  mix-blend-mode: normal;
  animation: beui-circle-reveal 700ms ${k};
}
html[data-beui-vt="circle-blur"]::view-transition-new(root) {
  mix-blend-mode: normal;
  animation: beui-circle-blur-reveal 700ms ${k};
}
html[data-beui-vt="blinds"]::view-transition-old(root) {
  animation: none;
  mix-blend-mode: normal;
}
/* Slats: a masked band widens inside every 72px tile, so the new theme opens
   across the page like a shutter. The band edge has to be a registered custom
   property - mask-image itself is not animatable, but it re-resolves every
   frame the property ticks. mask-size fixes the tile at 72px rather than
   letting a repeating gradient's last stop define it, which is what keeps the
   20px soft edge from dragging the tile wider than the slat and leaving a
   feathered gap that never closes; it also means both ends land clean, fully
   transparent at -20px and fully opaque at 72px. Falling back to no mask
   (unregistered property, so the var is invalid) reveals the page in one
   step. */
@property --beui-vt-slat {
  syntax: "<length>";
  inherits: false;
  initial-value: 72px;
}
html[data-beui-vt="blinds"]::view-transition-new(root) {
  mix-blend-mode: normal;
  mask-image: linear-gradient(
    90deg,
    #000 0 var(--beui-vt-slat),
    transparent calc(var(--beui-vt-slat) + 20px)
  );
  mask-size: 72px 100%;
  mask-repeat: repeat;
  animation: beui-blinds-reveal 700ms ${d};
}
@keyframes beui-rect-reveal {
  from { clip-path: var(--beui-vt-from, inset(100% 0 0 0)); }
  to   { clip-path: inset(0 0 0 0); }
}
@keyframes beui-circle-reveal {
  from { clip-path: circle(0% at var(--beui-vt-origin, 50% 100%)); }
  to   { clip-path: circle(150% at var(--beui-vt-origin, 50% 100%)); }
}
@keyframes beui-circle-blur-reveal {
  from { clip-path: circle(0% at var(--beui-vt-origin, 50% 100%)); filter: blur(8px); }
  to   { clip-path: circle(150% at var(--beui-vt-origin, 50% 100%)); filter: blur(0px); }
}
@keyframes beui-blinds-reveal {
  from { --beui-vt-slat: -20px; }
  to   { --beui-vt-slat: 72px; }
}
`,j={"top-left":`inset(0 100% 100% 0)`,"top-right":`inset(0 0 100% 100%)`,"bottom-left":`inset(100% 100% 0 0)`,"bottom-right":`inset(100% 0 0 100%)`,center:`inset(50% 50% 50% 50%)`,"bottom-up":`inset(100% 0 0 0)`},M={"top-left":`0% 0%`,"top-right":`100% 0%`,"bottom-left":`0% 100%`,"bottom-right":`100% 100%`,center:`50% 50%`,"bottom-up":`50% 100%`};function N({variant:e=`rectangle`,start:t=`bottom-up`}={}){let{setTheme:r,resolvedTheme:i}=E(),a=n()??!1,[o,s]=(0,l.useState)(!1);(0,l.useEffect)(()=>s(!0),[]),(0,l.useEffect)(()=>{if(document.getElementById(O))return;let e=document.createElement(`style`);e.id=O,e.textContent=A,document.head.appendChild(e)},[]);let c=o&&i===`dark`;return{isDark:c,mounted:o,toggle:()=>{let n=c?`light`:`dark`;if(a||!(`startViewTransition`in document)){r(n);return}let i=document.documentElement;e===`rectangle`?(i.style.setProperty(`--beui-vt-from`,j[t]),i.dataset.beuiVt=`rect`):e===`blinds`?i.dataset.beuiVt=`blinds`:(i.style.setProperty(`--beui-vt-origin`,M[t]),i.dataset.beuiVt=e),document.startViewTransition(()=>r(n)).finished.finally(()=>{delete i.dataset.beuiVt})}}}function P({variant:n=`rectangle`,start:r=`bottom-up`,className:i,iconClassName:a,labels:o,...s}){let l=w(`themeToggle`,D,o),{isDark:u,mounted:d,toggle:f}=N({variant:n,start:r});return(0,p.jsx)(`button`,{type:`button`,"aria-label":l(d&&u?`switchToLight`:`switchToDark`),onClick:f,className:c(`flex items-center justify-center`,i),...s,children:d?(0,p.jsx)(x,{value:u?`dark`:`light`,animation:`blur`,className:a,children:u?(0,p.jsx)(t,{className:a}):(0,p.jsx)(e,{className:a})}):(0,p.jsx)(`span`,{className:a,"aria-hidden":`true`})})}var F=[{variant:`rectangle`,label:`Rectangle`},{variant:`circle`,label:`Circle`},{variant:`circle-blur`,label:`Circle blur`},{variant:`blinds`,label:`Blinds`}];function I(){return(0,p.jsx)(`div`,{className:`flex h-full w-full items-center justify-center gap-5`,children:F.map(({variant:e,label:t})=>(0,p.jsxs)(`div`,{className:`flex flex-col items-center gap-2`,children:[(0,p.jsx)(P,{variant:e,start:`bottom-up`,className:`rounded-full border border-border bg-background p-2.5`,iconClassName:`h-5 w-5`}),(0,p.jsx)(`span`,{className:`text-[11px] text-muted-foreground`,children:t})]},e))})}export{I as default};