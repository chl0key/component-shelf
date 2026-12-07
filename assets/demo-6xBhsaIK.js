import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";import{a as i,i as a,n as o,r as s,t as c}from"./gem-UFpGTGMO.js";import{t as l}from"./flame-su8vHf5L.js";import{t as u}from"./hexagon-DzwWDtsi.js";import{t as d}from"./layers-Bfjgh4Ua.js";import{t as f}from"./leaf-DYoJkBTG.js";import{t as p}from"./rocket-Dm7lchYf.js";import{t as m}from"./sparkles-rviQJXeT.js";import{t as h}from"./zap-cO8XbbnU.js";var g=t(n(),1),_=e();function v({children:e,className:t,duration:n=20,pauseOnHover:i=!1,direction:a=`left`,fade:o=!0,fadeAmount:s=10,...c}){let l=g.useRef(null),[u,d]=g.useState(!1),f=g.Children.toArray(e),p=a===`up`||a===`down`,m=p?a===`up`?`spell-marquee-scroll-y`:`spell-marquee-scroll-y-reverse`:a===`left`?`spell-marquee-scroll`:`spell-marquee-scroll-reverse`;return(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(`style`,{children:`
        @keyframes spell-marquee-scroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        @keyframes spell-marquee-scroll-reverse {
          from {
            transform: translateX(-50%);
          }
          to {
            transform: translateX(0);
          }
        }

        @keyframes spell-marquee-scroll-y {
          from {
            transform: translateY(0);
          }
          to {
            transform: translateY(-50%);
          }
        }

        @keyframes spell-marquee-scroll-y-reverse {
          from {
            transform: translateY(-50%);
          }
          to {
            transform: translateY(0);
          }
        }

      `}),(0,_.jsx)(`div`,{ref:l,className:r(`flex w-full overflow-hidden`,p&&`flex-col`,t),style:{...o&&{maskImage:p?`linear-gradient(to bottom, transparent 0%, black ${s}%, black ${100-s}%, transparent 100%)`:`linear-gradient(to right, transparent 0%, black ${s}%, black ${100-s}%, transparent 100%)`,WebkitMaskImage:p?`linear-gradient(to bottom, transparent 0%, black ${s}%, black ${100-s}%, transparent 100%)`:`linear-gradient(to right, transparent 0%, black ${s}%, black ${100-s}%, transparent 100%)`}},onMouseEnter:()=>i&&d(!0),onMouseLeave:()=>i&&d(!1),...c,children:(0,_.jsxs)(`div`,{className:r(`marquee-scroller flex shrink-0`,p&&`flex-col`),style:{animation:`${m} ${n}s linear infinite`,animationPlayState:u?`paused`:`running`},children:[f.map((e,t)=>(0,_.jsx)(`div`,{className:r(`flex shrink-0`,p&&`w-full`),children:e},`first-${t}`)),f.map((e,t)=>(0,_.jsx)(`div`,{className:r(`flex shrink-0`,p&&`w-full`),children:e},`second-${t}`))]})})]})}var y=[{Icon:i,label:`Atomic`},{Icon:a,label:`Boxwell`},{Icon:s,label:`Cumulo`},{Icon:o,label:`Quill`},{Icon:l,label:`Ember`},{Icon:c,label:`Facet`},{Icon:u,label:`Hexa`},{Icon:d,label:`Stack`},{Icon:f,label:`Fern`},{Icon:p,label:`Launch`},{Icon:m,label:`Glint`},{Icon:h,label:`Volt`}];function b(){return(0,_.jsx)(v,{className:`flex py-4`,duration:40,children:y.map(({Icon:e,label:t})=>(0,_.jsxs)(`div`,{className:`mx-8 flex h-24 items-center gap-2 opacity-70 pointer-events-none select-none`,children:[(0,_.jsx)(e,{className:`size-8`,"aria-hidden":!0}),(0,_.jsx)(`span`,{className:`text-lg font-semibold tracking-tight`,children:t})]},t))})}export{b as default};