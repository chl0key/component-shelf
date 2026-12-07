import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";import{a as i,i as a,n as o,r as s,t as c}from"./gem-UFpGTGMO.js";import{t as l}from"./flame-su8vHf5L.js";import{t as u}from"./hexagon-DzwWDtsi.js";import{t as d}from"./layers-Bfjgh4Ua.js";import{t as f}from"./leaf-DYoJkBTG.js";import{t as p}from"./rocket-Dm7lchYf.js";import{t as m}from"./sparkles-rviQJXeT.js";import{t as h}from"./zap-cO8XbbnU.js";var g=t(n(),1),_=e();function v({children:e,stagger:t=.14,count:n,className:i,duration:a=600,interval:o=2500,initialDelay:s=500}){let[c,l]=g.useState(0),[u,d]=g.useState(!1),[f,p]=g.useState(1),m=g.Children.toArray(e),h=n||m.length,v=[];for(let e=0;e<m.length;e+=h)v.push(m.slice(e,e+h));let b=v.length;return g.useEffect(()=>{let e=setTimeout(()=>{d(!0)},s);return()=>{clearTimeout(e)}},[s]),g.useEffect(()=>{if(!u||b===0)return;function e(){l(e=>{let t=(e+1)%b;return p((t+1)%b),t})}let t=setInterval(e,o);return()=>{clearInterval(t)}},[u,o,b]),b===0?null:(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(`style`,{children:`
        @keyframes spell-logos-enter {
          0% {
            transform: translateY(40px);
            filter: blur(4px);
            opacity: 0;
          }
          100% {
            transform: translateY(0);
            filter: blur(0px);
            opacity: 1;
          }
        }

        @keyframes spell-logos-exit {
          0% {
            transform: translateY(0);
            filter: blur(0px);
            opacity: 1;
          }
          100% {
            transform: translateY(-40px);
            filter: blur(4px);
            opacity: 0;
          }
        }
      `}),(0,_.jsx)(`div`,{className:`max-w-[720px] grid place-items-center w-full`,children:v.map((e,n)=>{let o=n===c,s=o||n===f&&u;return(0,_.jsx)(`div`,{className:r(`flex w-full justify-center gap-10`,i),style:{gridArea:`1 / 1`,pointerEvents:s?`auto`:`none`},children:e.map((e,n)=>(0,_.jsx)(y,{state:o?`exit`:`enter`,animate:u&&s,index:n,stagger:t,duration:a,children:e},n))},n)})})]})}function y({children:e,animate:t,index:n,state:r=`enter`,stagger:i=.14,duration:a=500}){let o=n*i,s=a,c={animationDelay:`${o}s`,animationDuration:`${s}ms`,animationFillMode:`both`};if(!t)return r===`enter`?(0,_.jsx)(`div`,{className:`opacity-0`,style:c,children:e}):(0,_.jsx)(`div`,{className:`opacity-100`,style:c,children:e});let l=r===`enter`?`spell-logos-enter`:`spell-logos-exit`;return(0,_.jsx)(`div`,{style:{...c,animationName:l,animationTimingFunction:`ease`},children:e})}var b=[{Icon:i,alt:`Atomic`},{Icon:a,alt:`Boxwell`},{Icon:s,alt:`Cumulo`},{Icon:o,alt:`Quill`},{Icon:l,alt:`Ember`},{Icon:c,alt:`Facet`},{Icon:u,alt:`Hexa`},{Icon:d,alt:`Stack`},{Icon:f,alt:`Fern`},{Icon:p,alt:`Launch`},{Icon:m,alt:`Glint`},{Icon:h,alt:`Volt`}];function x(){return(0,_.jsx)(v,{count:4,className:`gap-6 sm:gap-10`,children:b.map(({Icon:e,alt:t})=>(0,_.jsx)(e,{"aria-label":t,className:`h-24 w-24 p-5 opacity-70 pointer-events-none select-none`},t))})}export{x as default};