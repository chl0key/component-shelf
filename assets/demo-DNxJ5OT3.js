import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./sparkles-rviQJXeT.js";import{t as i}from"./arrow-right-XhQ4XVny.js";import{t as a}from"./utils-Bf1by-XQ.js";var o=t(n(),1),s=e(),c=(0,o.forwardRef)(({children:e,...t},n)=>{if(o.isValidElement(e)){let r=e;return o.cloneElement(r,{...t,...r.props,ref:n,className:a(t.className,r.props.className)})}return null});c.displayName=`Slot`;function l({variant:e=`default`,size:t=`default`,className:n}={}){let r=a(`relative cursor-pointer group transition-all duration-200 select-none`,`inline-flex items-center justify-center gap-2 shrink-0`,`rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-sky-400/50`,`text-sm font-semibold whitespace-nowrap`,`disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]`,`[&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0`),i={default:a(`border-0 text-white shadow-sm`,`bg-[linear-gradient(#0c0d0e,#0c0d0e),linear-gradient(#0c0d0e_50%,rgba(12,13,14,0.6)_80%,rgba(12,13,14,0)),linear-gradient(90deg,var(--color-1),var(--color-5),var(--color-3),var(--color-4),var(--color-2))]`,`bg-[length:200%] [background-clip:padding-box,border-box,border-box] [background-origin:border-box]`,`[border:calc(0.125rem)_solid_transparent]`,`hover:brightness-110`,`dark:bg-[linear-gradient(#0c0d0e,#0c0d0e),linear-gradient(#0c0d0e_50%,rgba(12,13,14,0.6)_80%,rgba(12,13,14,0)),linear-gradient(90deg,var(--color-1),var(--color-5),var(--color-3),var(--color-4),var(--color-2))]`),outline:a(`border border-input border-b-transparent text-slate-100 shadow-sm`,`bg-[linear-gradient(#18191c,#18191c),linear-gradient(#18191c_50%,rgba(24,25,28,0.6)_80%,rgba(24,25,28,0)),linear-gradient(90deg,var(--color-1),var(--color-5),var(--color-3),var(--color-4),var(--color-2))]`,`bg-[length:200%] [background-clip:padding-box,border-box,border-box] [background-origin:border-box]`,`hover:brightness-110`)};return a(r,i[e],{default:`h-10 px-5 py-2`,sm:`h-8 px-3.5 text-xs rounded-lg gap-1.5`,lg:`h-12 px-8 text-base rounded-2xl gap-2.5`,icon:`h-10 w-10 p-0 rounded-xl justify-center`}[t],n)}var u=(0,o.forwardRef)(({className:e,variant:t=`default`,size:n=`default`,asChild:r=!1,color1:i=`hsl(0 100% 63%)`,color2:o=`hsl(270 100% 63%)`,color3:u=`hsl(210 100% 63%)`,color4:d=`hsl(195 100% 63%)`,color5:f=`hsl(90 100% 63%)`,speed:p=3,glow:m=!0,style:h,children:g,..._},v)=>{let y=r?c:`button`,b={"--color-1":i,"--color-2":o,"--color-3":u,"--color-4":d,"--color-5":f,"--rainbow-speed":`${p}s`,...h};return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(`style`,{children:`
          @keyframes easyui-rainbow-pan {
            0% {
              background-position: 0% 50%;
            }
            100% {
              background-position: 200% 50%;
            }
          }
          .easyui-rainbow-active {
            animation: easyui-rainbow-pan var(--rainbow-speed, 3s) linear infinite;
          }
          .easyui-rainbow-glow::before {
            content: '';
            position: absolute;
            bottom: -22%;
            left: 50%;
            z-index: -1;
            height: 30%;
            width: 75%;
            transform: translateX(-50%);
            animation: easyui-rainbow-pan var(--rainbow-speed, 3s) linear infinite;
            background: linear-gradient(90deg, var(--color-1), var(--color-5), var(--color-3), var(--color-4), var(--color-2));
            background-size: 200%;
            filter: blur(12px);
            opacity: 0.85;
            transition: opacity 0.3s ease, filter 0.3s ease;
          }
          .easyui-rainbow-glow:hover::before {
            opacity: 1;
            filter: blur(16px);
          }
          @media (prefers-reduced-motion: reduce) {
            .easyui-rainbow-active,
            .easyui-rainbow-glow::before {
              animation: none !important;
            }
          }
        `}),(0,s.jsx)(y,{"data-slot":`button`,ref:v,className:a(`easyui-rainbow-active`,m&&`easyui-rainbow-glow`,l({variant:t,size:n,className:e})),style:b,..._,children:g})]})});u.displayName=`RainbowButton`;var d=()=>{let[e,t]=(0,o.useState)(`default`),[n,c]=(0,o.useState)(`default`),[l,d]=(0,o.useState)(3),[f,p]=(0,o.useState)(!0),[m,h]=(0,o.useState)(0);return(0,s.jsxs)(`div`,{className:`w-full flex flex-col gap-4`,children:[(0,s.jsxs)(`div`,{className:`flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 p-2.5 sm:p-3 rounded-xl bg-[#202020] border border-[#363636] text-xs`,children:[(0,s.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2 sm:gap-3`,children:[(0,s.jsx)(`div`,{className:`flex items-center gap-1 p-1 rounded-lg bg-[#242424] border border-[#363636]`,children:[`default`,`outline`].map(n=>(0,s.jsx)(`button`,{type:`button`,onClick:()=>t(n),className:a(`px-2.5 sm:px-3 py-1 rounded-md text-[10px] sm:text-[11px] font-medium transition-all cursor-pointer`,e===n?`bg-white text-black font-semibold shadow-sm`:`text-[#A3A3A3] hover:text-white`),children:n},n))}),(0,s.jsx)(`div`,{className:`flex items-center gap-1 p-1 rounded-lg bg-[#242424] border border-[#363636]`,children:[`sm`,`default`,`lg`].map(e=>(0,s.jsx)(`button`,{type:`button`,onClick:()=>c(e),className:a(`px-2 sm:px-2.5 py-1 rounded-md text-[10px] sm:text-[11px] font-medium uppercase transition-all cursor-pointer`,n===e?`bg-white text-black font-semibold shadow-sm`:`text-[#A3A3A3] hover:text-white`),children:e},e))})]}),(0,s.jsxs)(`div`,{className:`flex flex-wrap items-center gap-3 sm:gap-4 text-[#A3A3A3]`,children:[(0,s.jsxs)(`label`,{className:`flex items-center gap-1.5 cursor-pointer text-[11px] sm:text-xs`,children:[(0,s.jsx)(`input`,{type:`checkbox`,checked:f,onChange:e=>p(e.target.checked),className:`rounded accent-white cursor-pointer`}),(0,s.jsx)(`span`,{children:`Ambient Glow`})]}),(0,s.jsxs)(`label`,{className:`flex items-center gap-1.5 text-[11px] sm:text-xs`,children:[(0,s.jsx)(`span`,{children:`Speed:`}),(0,s.jsx)(`input`,{type:`range`,min:1,max:6,value:l,onChange:e=>d(Number(e.target.value)),className:`w-14 sm:w-16 accent-white cursor-pointer`}),(0,s.jsxs)(`span`,{className:`font-mono text-[11px] text-[#F5F5F5] w-4`,children:[l,`s`]})]})]})]}),(0,s.jsxs)(`div`,{className:`relative w-full min-h-[260px] sm:min-h-[280px] rounded-2xl overflow-hidden border border-[#363636] bg-[#151515] flex flex-col items-center justify-center p-6 sm:p-8 gap-6 shadow-2xl select-none`,children:[(0,s.jsxs)(`div`,{className:`flex flex-wrap items-center justify-center gap-3 sm:gap-4`,children:[(0,s.jsxs)(u,{variant:e,size:n,speed:l,glow:f,onClick:()=>h(e=>e+1),children:[(0,s.jsx)(r,{className:`w-4 h-4 text-white`}),(0,s.jsx)(`span`,{children:`Get Unlimited Access`})]}),(0,s.jsxs)(u,{variant:`outline`,size:n,speed:l,glow:f,onClick:()=>h(e=>e+1),children:[(0,s.jsx)(`span`,{children:`Explore Documentation`}),(0,s.jsx)(i,{className:`w-4 h-4`})]})]}),m>0&&(0,s.jsxs)(`span`,{className:`text-xs font-mono text-[#F5F5F5] bg-[#242424] border border-[#363636] px-3 py-1 rounded-full`,children:[`Clicked `,m,` `,m===1?`time`:`times`]})]})]})};export{d as default};