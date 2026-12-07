import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";var i=t(n(),1),a=e(),o=({children:e=`Click Me`,onClick:t,disabled:n,className:o})=>{let[s,c]=i.useState(!1);return(0,a.jsxs)(`button`,{onClick:t,disabled:n,onMouseDown:()=>c(!0),onMouseUp:()=>c(!1),onMouseLeave:()=>c(!1),className:r(`rare-neu relative cursor-pointer rounded-full transition-all duration-300 outline-none [-webkit-tap-highlight-color:transparent]`,`bg-[var(--neu-bg)] shadow-[var(--neu-outer)]`,o),children:[(0,a.jsx)(`style`,{children:`
        .rare-neu {
          --neu-bg: #e5e5e5;
          --neu-outer: -0.15em -0.15em 0.15em -0.075em rgba(255,255,255,1), 0.0375em 0.0375em 0.0675em 0 rgba(0,0,0,0.15);
          --neu-sheen: linear-gradient(-135deg, rgba(0,0,0,0.2), transparent 20%, transparent 100%);
          --neu-sheen-blend: multiply;
          --neu-drop: 0 0.05em 0.05em -0.01em rgba(0,0,0,0.2), 0 0.01em 0.01em -0.01em rgba(0,0,0,0.1), 0.15em 0.3em 0.1em -0.01em rgba(0,0,0,0.05);
          --neu-face: linear-gradient(135deg, rgba(240,240,240,1), rgba(210,210,210,1));
          --neu-inset-rest: inset -0.05em -0.05em 0.05em 0 rgba(0,0,0,0.1), inset 0.025em 0.05em 0.1em 0 rgba(255,255,255,1);
          --neu-inset-press: inset 0.1em 0.15em 0.05em 0 rgba(0,0,0,0.1), inset -0.025em -0.03em 0.05em 0.025em rgba(255,255,255,0.5);
          --neu-ink-from: #262626;
          --neu-ink-to: #525252;
        }
        @media (prefers-color-scheme: dark) {
          :root:not([data-theme="light"]) .rare-neu { DARK }
        }
        :root[data-theme="dark"] .rare-neu { DARK }
      `.replace(/DARK/g,`--neu-bg: #171717;
          --neu-outer: -0.15em -0.15em 0.15em -0.075em rgba(255,255,255,0.05), 0.0375em 0.0375em 0.0675em 0 rgba(0,0,0,0.5);
          --neu-sheen: linear-gradient(-135deg, rgba(255,255,255,0.1), transparent 20%, transparent 100%);
          --neu-sheen-blend: overlay;
          --neu-drop: 0 0.05em 0.05em -0.01em rgba(0,0,0,0.5), 0 0.01em 0.01em -0.01em rgba(0,0,0,0.3), 0.15em 0.3em 0.1em -0.01em rgba(0,0,0,0.2);
          --neu-face: linear-gradient(135deg, rgba(40,40,40,1), rgba(20,20,20,1));
          --neu-inset-rest: inset -0.05em -0.05em 0.05em 0 rgba(0,0,0,0.5), inset 0.025em 0.05em 0.1em 0 rgba(255,255,255,0.1);
          --neu-inset-press: inset 0.1em 0.15em 0.05em 0 rgba(0,0,0,0.5), inset -0.025em -0.03em 0.05em 0.025em rgba(255,255,255,0.1);
          --neu-ink-from: #f5f5f5;
          --neu-ink-to: #d4d4d4;`)}),(0,a.jsx)(`div`,{className:r(`pointer-events-none absolute inset-0 rounded-full`,`top-[-0.15em] left-[-0.15em] h-[calc(100%+0.3em)] w-[calc(100%+0.3em)]`,`opacity-25 blur-[0.0125em]`),style:{background:`var(--neu-sheen)`,mixBlendMode:`var(--neu-sheen-blend)`}}),(0,a.jsx)(`div`,{className:`relative rounded-full transition-all duration-300`,style:{boxShadow:s?`0 0 0 0 rgba(0,0,0,0.2)`:`var(--neu-drop)`},children:(0,a.jsx)(`div`,{className:r(`relative overflow-hidden rounded-full px-6 py-4 transition-all duration-250`,s?`scale-[0.975]`:`scale-100`),style:{background:`var(--neu-face)`,boxShadow:s?`var(--neu-inset-press)`:`var(--neu-inset-rest)`},children:(0,a.jsx)(`span`,{className:r(`relative block bg-clip-text text-sm font-medium tracking-tight text-transparent drop-shadow-sm transition-transform duration-250 select-none`,s?`scale-[0.975]`:`scale-100`),style:{backgroundImage:`linear-gradient(to bottom right, var(--neu-ink-from), var(--neu-ink-to))`},children:e})})})]})};function s(){return(0,a.jsx)(o,{children:`Press me`})}export{s as default};