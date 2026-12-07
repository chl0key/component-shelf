import{t as e}from"./smooth-button-IAh5Nh2W.js";import{t}from"./utils-Bf1by-XQ.js";import{t as n}from"./check-DJ_ybLPv.js";import{t as r}from"./copy-DHNT0e_3.js";import{t as i}from"./rotate-ccw-CYO-pEbo.js";import{t as a}from"./thumbs-down-gaWdArXf.js";import{t as o}from"./thumbs-up-CRLBEV-N.js";import{At as s,It as c,Nt as l}from"./index-DlHoi3o8.js";var u=c(l(),1),d=s(),f=1600,p=30,m=`
.ai-message-action {
  opacity: 0;
  transform: translateX(var(--ai-message-slide)) scale(0.9);
  transition:
    opacity 200ms cubic-bezier(.23, 1, .32, 1),
    transform 200ms cubic-bezier(.23, 1, .32, 1),
    background-color 150ms ease,
    color 150ms ease;
}
.ai-message-action-agent { --ai-message-slide: -6px; }
.ai-message-action-user { --ai-message-slide: 6px; }
.ai-message-root:hover .ai-message-action,
.ai-message-root:focus-within .ai-message-action {
  opacity: 1;
  transform: translateX(0) scale(1);
}
.ai-message-pop { animation: ai-message-pop 250ms cubic-bezier(.23, 1, .32, 1); }
@keyframes ai-message-pop {
  0% { transform: scale(1); }
  45% { transform: scale(1.25); }
  100% { transform: scale(1); }
}
@media (prefers-reduced-motion: reduce) {
  .ai-message-action { transition-duration: 0ms; transition-delay: 0ms !important; transform: none; }
  .ai-message-root:hover .ai-message-action,
  .ai-message-root:focus-within .ai-message-action { transform: none; }
  .ai-message-pop { animation: none; }
}
`,h=({avatar:s,bubble:c=!0,children:l,className:h,copyText:g,onRetry:_,onVote:v,from:y=`assistant`,timestamp:b})=>{let[x,S]=(0,u.useState)(!1),[C,w]=(0,u.useState)(null),T=y===`user`;(0,u.useEffect)(()=>{if(!x)return;let e=setTimeout(()=>S(!1),f);return()=>clearTimeout(e)},[x]);let E=[g?{active:x,icon:x?n:r,key:`copy`,label:x?`Copied`:`Copy`,onClick:async()=>{if(g)try{await navigator.clipboard.writeText(g),S(!0)}catch{}}}:null,_?{active:!1,icon:i,key:`retry`,label:`Retry`,onClick:_}:null,v&&!T?{active:C===`up`,icon:o,key:`up`,label:`Good response`,onClick:()=>{w(`up`),v(`up`)}}:null,v&&!T?{active:C===`down`,icon:a,key:`down`,label:`Bad response`,onClick:()=>{w(`down`),v(`down`)}}:null].filter(e=>e!==null);return(0,d.jsxs)(`div`,{className:t(`ai-message-root flex w-full gap-2.5`,T?`flex-row-reverse`:`flex-row`,h),children:[(0,d.jsx)(`style`,{dangerouslySetInnerHTML:{__html:m}}),s?(0,d.jsx)(`div`,{className:`mt-0.5 shrink-0`,children:s}):null,(0,d.jsxs)(`div`,{className:t(`flex min-w-0 flex-col gap-1`,T&&`items-end`),children:[(0,d.jsx)(`div`,{className:t(`w-fit max-w-prose text-sm leading-relaxed`,c&&`rounded-2xl px-3.5 py-2.5`,c&&T&&`rounded-br-md bg-foreground text-background`,c&&!T&&`rounded-bl-md bg-muted text-foreground`,!c&&`text-foreground`),children:l}),(0,d.jsxs)(`div`,{className:t(`flex items-center gap-1 px-1`,T?`flex-row-reverse`:`flex-row`),children:[b?(0,d.jsx)(`span`,{className:`text-muted-foreground text-xs tabular-nums`,children:b}):null,E.map((n,r)=>{let i=n.icon;return(0,d.jsx)(e,{"aria-label":n.label,"aria-pressed":n.active,className:t(`ai-message-action`,T?`ai-message-action-user`:`ai-message-action-agent`,n.active?`text-foreground`:`text-muted-foreground`),onClick:n.onClick,size:`icon-sm`,style:{transitionDelay:`${r*p}ms`},type:`button`,variant:`ghost`,children:(0,d.jsx)(i,{"aria-hidden":`true`,className:n.key===`copy`&&x?`ai-message-pop`:void 0,size:14},n.key===`copy`&&x?`copied`:`idle`)},n.key)})]})]})]})};export{h as t};