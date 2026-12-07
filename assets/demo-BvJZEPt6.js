import{At as e,Nt as t,r as n}from"./index-DlHoi3o8.js";import{t as r}from"./use-reduced-motion-DW6ty6mW.js";import{t as i}from"./check-DJ_ybLPv.js";import{t as a}from"./utils-Bf1by-XQ.js";t();var o={springGentle:{type:`spring`,stiffness:170,damping:26,mass:.9},springSmooth:{type:`spring`,stiffness:200,damping:28,mass:.85},springSnappy:{type:`spring`,stiffness:380,damping:30,mass:.5},springMorph:{type:`spring`,stiffness:220,damping:32,mass:1},springResponsive:{type:`spring`,stiffness:320,damping:24,mass:.7},springSoft:{type:`spring`,stiffness:150,damping:22,mass:.9},easeSoft:{duration:.32,ease:[.22,1,.36,1]},easeFast:{duration:.2,ease:[.2,0,0,1]}},s=e(),c=`
  /* ---------------------------------------------------------------- */
  /* Layer 1 — inner sheen.  Subtle vertical gradient in the same    */
  /* hue as the button.  Defined here (not inline) so the .dark       */
  /* override reliably wins specificity.                              */
  /* ---------------------------------------------------------------- */
  [data-pro-sheen] {
    background-image: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0) 0%,
      rgba(255, 255, 255, 0.04) 50%,
      rgba(255, 255, 255, 0) 100%
    );
  }
  .dark [data-pro-sheen] {
    background-image: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0) 0%,
      rgba(255, 255, 255, 0.5) 50%,
      rgba(255, 255, 255, 0) 100%
    );
  }

  /* ---------------------------------------------------------------- */
  /* Layer 2 — one-pass shimmer (hover only).                         */
  /* Single bright white beam crossing the button on hover, same     */
  /* vocabulary as the existing Button.tsx "gradient" variant.       */
  /* ---------------------------------------------------------------- */
  [data-pro-shimmer] {
    background-image: linear-gradient(
      90deg,
      transparent 0%,
      rgba(255, 255, 255, 0.45) 50%,
      transparent 100%
    );
  }
  .dark [data-pro-shimmer] {
    background-image: linear-gradient(
      90deg,
      transparent 0%,
      rgba(255, 255, 255, 0.7) 50%,
      transparent 100%
    );
  }

  /* ---------------------------------------------------------------- */
  /* Keyframes                                                        */
  /* ---------------------------------------------------------------- */
  @keyframes easyui-pro-shimmer {
    0%   { transform: translateX(-110%); }
    100% { transform: translateX(110%); }
  }

  /* ---------------------------------------------------------------- */
  /* Hover: only the shimmer beam animates.  The inner sheen is       */
  /* always-on, so the "polished metal" surface reads at rest too.    */
  /* ---------------------------------------------------------------- */
  .group\\/cta:hover [data-pro-shimmer] {
    animation: easyui-pro-shimmer 1600ms ease-out forwards;
    opacity: 1;
  }

  /* ---------------------------------------------------------------- */
  /* Reduced motion: disable all motion but keep the static sheen.    */
  /* ---------------------------------------------------------------- */
  @media (prefers-reduced-motion: reduce) {
    @keyframes easyui-pro-shimmer {
      0%, 100% { transform: translateX(-110%); opacity: 0; }
    }
    [data-pro-shimmer] {
      animation: none !important;
      opacity: 0 !important;
    }
  }
`,l={name:`Free`,tagline:`For personal & open-source projects`,price:`$0`,cadence:`Forever`,features:[`All components`,`Copy & paste`,`React + Tailwind`,`MIT licensed`],ctaLabel:`Get started`},u={name:`Pro`,tagline:`For production teams`,price:`$129`,cadence:`One-time payment`,features:[`Everything in Free`,`Premium components`,`Advanced animations`,`Future updates`],ctaLabel:`Get Pro`},d=`rounded-2xl`,f=`shadow-[0_0.5px_1px_rgba(0,0,0,0.05),0_1px_3px_rgba(0,0,0,0.08)]`,p=`dark:shadow-[0_0.5px_1px_rgba(0,0,0,0.4),0_1px_3px_rgba(0,0,0,0.5)]`,m=`shadow-[0_1px_2px_rgba(15,15,20,0.06),0_8px_24px_-12px_rgba(15,15,20,0.18)]`,h=`dark:shadow-[0_1px_2px_rgba(0,0,0,0.4),0_12px_28px_-12px_rgba(0,0,0,0.6)]`,g=a(`group relative flex flex-col w-full min-w-0`,d,`border bg-card`,`p-6 sm:p-8 md:p-10`,`transition-[border-color,background-color,box-shadow] duration-300 ease-out`,`focus-within:ring-2 focus-within:ring-[#3B82F6]/40 focus-within:ring-offset-2 focus-within:ring-offset-bg`),_=a(`border-border text-foreground`,f,p,`hover:border-border`),v=a(`border-[#D4D4D8] bg-white`,`text-[#0A0A0A]`,`dark:border-[#2A2A2A] dark:bg-[#141414] dark:text-[#FAFAFA]`,m,h,`hover:border-[#A1A1AA]`,`dark:hover:border-[#3F3F46]`),y=`text-4xl sm:text-5xl font-semibold tracking-[-0.035em] text-foreground dark:text-white`,b=`text-xs sm:text-sm text-muted-foreground`;function x(e){return typeof e==`string`?{label:e}:e}function S({tier:e,featured:t,reduceMotion:r,className:c}){return(0,s.jsxs)(n.div,{initial:!r&&{opacity:0,y:8},animate:{opacity:1,y:0},transition:{...o.springSmooth,delay:t?.05:0},className:a(g,t?v:_,c),children:[(0,s.jsxs)(`div`,{className:`flex flex-col gap-1.5`,children:[(0,s.jsx)(`div`,{className:`flex items-center gap-2`,children:(0,s.jsx)(`h3`,{className:`text-base font-medium text-foreground dark:text-white`,children:e.name})}),e.tagline&&(0,s.jsx)(`p`,{className:`text-xs sm:text-sm text-muted-foreground leading-relaxed`,children:e.tagline})]}),(0,s.jsxs)(`div`,{className:`mt-6 sm:mt-8 flex items-baseline gap-2 flex-wrap`,children:[(0,s.jsx)(`span`,{className:y,children:e.price}),(0,s.jsx)(`span`,{className:b,children:e.cadence})]}),(0,s.jsx)(`div`,{"aria-hidden":`true`,className:a(`mt-6 sm:mt-8 h-px w-full`,`bg-[#EDEDEF] dark:bg-[#1F1F1F]`)}),(0,s.jsx)(`ul`,{className:`mt-5 sm:mt-6 flex flex-col gap-3 sm:gap-3.5 flex-1`,children:e.features.map((n,r)=>{let o=x(n);return(0,s.jsxs)(`li`,{className:`flex items-start gap-2.5 sm:gap-3 text-xs sm:text-sm text-muted-foreground dark:text-muted-foreground`,children:[(0,s.jsx)(i,{"aria-hidden":`true`,className:a(`mt-0.5 h-4 w-4 shrink-0`,t?`text-[#0A0A0A] dark:text-white`:`text-muted-foreground`),strokeWidth:2.25}),(0,s.jsx)(`span`,{className:`leading-relaxed`,children:o.label})]},`${e.name}-${r}`)})}),(0,s.jsxs)(`button`,{type:`button`,onClick:e.onCtaClick,className:a(`group/cta relative mt-8 sm:mt-10 inline-flex h-11 w-full items-center justify-center overflow-hidden`,`rounded-lg px-5 text-sm font-medium select-none`,`transition-transform duration-200`,`focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-bg`,`active:scale-[0.98]`,`hover:scale-[1.015]`,t?`bg-[#0E0E0E] text-white border border-[#1F1F1F] hover:border-[#3F3F46] hover:bg-[#141414] dark:bg-white dark:text-[#0A0A0A] dark:border-[#E4E4E7] dark:hover:border-[#A1A1AA] dark:hover:bg-[#FAFAFA]`:`bg-transparent text-foreground border border-border hover:bg-foreground hover:border-border dark:text-white dark:border-[#1F1F1F] dark:hover:bg-[#1A1A1A] dark:hover:border-[#4A4A4A]`),children:[t&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(`span`,{"aria-hidden":`true`,"data-pro-sheen":!0,className:`pointer-events-none absolute inset-0 rounded-[inherit]`}),(0,s.jsx)(`span`,{"aria-hidden":`true`,"data-pro-shimmer":!0,className:a(`pointer-events-none absolute inset-0 rounded-[inherit] opacity-0`,`motion-reduce:group-hover/cta:animate-none motion-reduce:group-hover/cta:opacity-0`)})]}),(0,s.jsx)(`span`,{className:`relative z-10`,children:e.ctaLabel})]})]})}var C=({freeTier:e=l,proTier:t=u,reverse:n=!1,columns:i=`auto`,eyebrow:o,heading:d,subheading:f,className:p,...m})=>{let h=r(),g=n?t:e,_=n?e:t,v=n,y=!n;return(0,s.jsxs)(`section`,{"aria-label":`Pricing`,className:a(`w-full`,p),...m,children:[(0,s.jsx)(`style`,{dangerouslySetInnerHTML:{__html:c}}),(o||d||f)&&(0,s.jsxs)(`div`,{className:`mx-auto mb-8 sm:mb-12 max-w-2xl text-center`,children:[o&&(0,s.jsx)(`p`,{className:`mb-3 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground`,children:o}),d&&(0,s.jsx)(`h2`,{className:`text-2xl sm:text-3xl font-semibold tracking-[-0.035em] text-foreground dark:text-white`,children:d}),f&&(0,s.jsx)(`p`,{className:`mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed`,children:f})]}),(0,s.jsxs)(`div`,{className:a(`mx-auto grid w-full max-w-4xl min-w-0 gap-5 sm:gap-6 md:gap-8 items-stretch`,i===2?`grid-cols-2`:i===1?`grid-cols-1`:`grid-cols-1 md:grid-cols-2`),children:[(0,s.jsx)(S,{tier:g,featured:v,reduceMotion:!!h}),(0,s.jsx)(S,{tier:_,featured:y,reduceMotion:!!h})]})]})};function w(){return(0,s.jsx)(`div`,{className:`py-3 sm:py-6 w-full max-w-5xl mx-auto min-w-0`,children:(0,s.jsx)(C,{freeTier:{name:`Free`,tagline:`For personal & open-source projects`,price:`$0`,cadence:`Forever`,features:[`All components`,`Copy & paste`,`React + Tailwind`,`MIT licensed`],ctaLabel:`Get started`},proTier:{name:`Pro`,tagline:`For production teams`,price:`$29`,cadence:`One-time payment`,features:[`Everything in Free`,`Premium components`,`Advanced animations`,`Future updates`],ctaLabel:`Get Pro`}})})}export{w as default};