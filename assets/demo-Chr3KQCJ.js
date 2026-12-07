import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";var r=t(n(),1);function i(...e){return e.filter(Boolean).join(` `)}var a=`
.vc-launcher {
  --vc-bg: var(--card, var(--background, #ffffff));
  --vc-fg: var(--foreground, #0f172a);
  --vc-subtle: var(--muted-foreground, #64748b);
  --vc-border: var(--border, #e2e8f0);
  --vc-shadow: 0 16px 32px -20px rgba(15, 23, 42, 0.35);
  --vc-radius-sm: 12px;
  --vc-radius-md: 14px;
  --vc-radius-pill: 999px;
  --vc-line-height: 1.4;
  --vc-launcher-min-width: 74px;
  --vc-launcher-height: 44px;
  --vc-launcher-action-width: 42px;
  --vc-launcher-handle-hit-size: 32px;
  --vc-launcher-idle-bg: var(--muted, #f8f9fa);
  --vc-launcher-idle-border: var(--border, #dee2e6);
  --vc-launcher-idle-ink: var(--foreground, #495057);
  --vc-launcher-live-bg: #e6fcf5;
  --vc-launcher-live-border: #63e6be;
  --vc-launcher-live-ink: #087f5b;
  --vc-launcher-busy-bg: #fff4e6;
  --vc-launcher-busy-border: #ffc078;
  --vc-launcher-busy-ink: #d9480f;
  --vc-launcher-recording-bg: #fff5f5;
  --vc-launcher-recording-border: #ffa8a8;
  --vc-launcher-recording-ink: #fa5252;
  --vc-launcher-error-bg: #fff5f5;
  --vc-launcher-error-border: #ff8787;
  --vc-launcher-error-ink: #e03131;
}

.vc-launcher {
  background: var(--vc-bg);
  border: 1px solid var(--vc-border);
  box-shadow: var(--vc-shadow);
  color: var(--vc-fg);
  line-height: var(--vc-line-height);
}

.vc-launcher {
  position: relative;
  display: grid;
  grid-template-columns:
    var(--vc-launcher-action-width)
    var(--vc-launcher-handle-hit-size);
  align-items: stretch;
  width: var(--vc-launcher-min-width);
  min-height: var(--vc-launcher-height);
  border-radius: var(--vc-radius-md);
  overflow: hidden;
  padding: 0;
  gap: 0;
  touch-action: none;
  color: var(--vc-launcher-idle-ink);
  background: var(--vc-launcher-idle-bg);
  border-color: var(--vc-launcher-idle-border);
  box-shadow: 0 10px 24px rgba(15, 23, 42, 0.1);
}

.vc-launcher[data-vc-has-handle="false"] {
  grid-template-columns: 1fr;
  width: var(--vc-launcher-height);
}

.vc-launcher[data-vc-launcher-state="live"] {
  color: var(--vc-launcher-live-ink);
  background: var(--vc-launcher-live-bg);
  border-color: var(--vc-launcher-live-border);
  box-shadow: 0 12px 30px rgba(8, 127, 91, 0.12);
}

.vc-launcher[data-vc-launcher-state="connecting"] {
  color: var(--vc-launcher-busy-ink);
  background: var(--vc-launcher-busy-bg);
  border-color: var(--vc-launcher-busy-border);
  box-shadow: 0 12px 28px rgba(217, 72, 15, 0.14);
}

.vc-launcher[data-vc-launcher-state="listening"] {
  color: var(--vc-launcher-recording-ink);
  background: var(--vc-launcher-recording-bg);
  border-color: var(--vc-launcher-recording-border);
  box-shadow: 0 12px 30px rgba(250, 82, 82, 0.16);
}

.vc-launcher[data-vc-launcher-state="busy"] {
  color: var(--vc-launcher-busy-ink);
  background: var(--vc-launcher-busy-bg);
  border-color: var(--vc-launcher-busy-border);
  box-shadow: 0 12px 28px rgba(217, 72, 15, 0.14);
}

.vc-launcher[data-vc-launcher-state="error"] {
  color: var(--vc-launcher-error-ink);
  background: var(--vc-launcher-error-bg);
  border-color: var(--vc-launcher-error-border);
  box-shadow: 0 12px 28px rgba(224, 49, 49, 0.14);
}

.vc-launcher-action,
.vc-launcher-handle {
  position: relative;
  z-index: 1;
  display: inline-flex;
  min-height: 100%;
  height: 100%;
  align-items: center;
  justify-content: center;
  border: 0;
  background: transparent;
  color: inherit;
  cursor: pointer;
  padding: 0;
  appearance: none;
}

.vc-launcher-action {
  min-width: var(--vc-launcher-action-width);
  border-radius: calc(var(--vc-radius-md) - 1px) 0 0 calc(var(--vc-radius-md) - 1px);
}

.vc-launcher[data-vc-has-handle="false"] .vc-launcher-action {
  border-radius: calc(var(--vc-radius-md) - 1px);
}

.vc-launcher-handle {
  min-width: var(--vc-launcher-handle-hit-size);
  border-radius: 0 calc(var(--vc-radius-md) - 1px) calc(var(--vc-radius-md) - 1px) 0;
  touch-action: none;
  color: color-mix(in srgb, currentColor 76%, var(--vc-subtle));
  cursor: grab;
}

.vc-launcher-action:focus-visible,
.vc-launcher-handle:focus-visible {
  outline: none;
  box-shadow: none;
}

.vc-launcher:focus-within {
  box-shadow:
    0 12px 28px rgba(15, 23, 42, 0.14),
    0 0 0 2px color-mix(in srgb, var(--vc-bg) 95%, white),
    0 0 0 4px color-mix(in srgb, currentColor 28%, transparent);
}

.vc-launcher-separator {
  position: absolute;
  top: 8px;
  bottom: 8px;
  left: var(--vc-launcher-action-width);
  width: 1px;
  background: color-mix(in srgb, currentColor 20%, transparent);
  z-index: 1;
  pointer-events: none;
}

.vc-launcher-core {
  display: inline-flex;
  width: 100%;
  height: 100%;
  align-items: center;
  justify-content: center;
  color: inherit;
}

.vc-launcher-indicator {
  display: inline-flex;
  width: 16px;
  height: 16px;
  align-items: center;
  justify-content: center;
  line-height: 1;
}

.vc-launcher-indicator svg {
  display: block;
  width: 16px;
  height: 16px;
  overflow: visible;
}

.vc-launcher-busy-line,
.vc-launcher-connecting-dot {
  transform-box: fill-box;
  transform-origin: center;
}

.vc-launcher-drag-glyph {
  display: inline-flex;
  width: 12px;
  height: 24px;
  align-items: center;
  justify-content: center;
  line-height: 1;
}

.vc-launcher-drag-glyph svg {
  display: block;
  width: 12px;
  height: 24px;
}

.vc-launcher-label,
.vc-launcher-status {
  white-space: nowrap;
}

.vc-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

@media (hover: hover) {
  .vc-launcher-action:hover,
  .vc-launcher-handle:hover {
    background: color-mix(in srgb, currentColor 10%, transparent);
  }
}

.vc-launcher-action:focus-visible,
.vc-launcher-handle:focus-visible {
  background: color-mix(in srgb, currentColor 10%, transparent);
}

@media (prefers-reduced-motion: no-preference) {
  .vc-launcher-indicator--connecting .vc-launcher-connecting-dot {
    animation: vc-launcher-connecting-pulse 1s ease-in-out infinite;
    opacity: 0.38;
  }

  .vc-launcher-indicator--connecting .vc-launcher-connecting-dot--2 {
    animation-delay: 120ms;
  }

  .vc-launcher-indicator--connecting .vc-launcher-connecting-dot--3 {
    animation-delay: 240ms;
  }

  .vc-launcher-indicator--busy .vc-launcher-busy-line {
    animation: vc-launcher-working-sweep 1.05s ease-in-out infinite;
    opacity: 0.42;
  }

  .vc-launcher-indicator--busy .vc-launcher-busy-line--2 {
    animation-delay: 110ms;
  }

  .vc-launcher-indicator--busy .vc-launcher-busy-line--3 {
    animation-delay: 220ms;
  }
}

@keyframes vc-launcher-connecting-pulse {
  0%,
  100% {
    opacity: 0.38;
    transform: translateY(0) scale(0.92);
  }

  40% {
    opacity: 1;
    transform: translateY(-0.75px) scale(1.08);
  }
}

@keyframes vc-launcher-working-sweep {
  0%,
  100% {
    opacity: 0.42;
    transform: scaleX(0.72);
  }

  45% {
    opacity: 1;
    transform: scaleX(1);
  }
}

.vc-launcher[data-vc-has-handle="false"] .vc-launcher-separator {
  display: none;
}

.vc-launcher[data-vc-has-handle="false"] .vc-launcher-handle {
  display: none;
}
`,o=`openai-voice-launcher-styles`;function s(){if(typeof document>`u`||document.getElementById(o))return;let e=document.createElement(`style`);e.id=o,e.textContent=a,document.head.appendChild(e)}var c=e();s();var l={border:0,clip:`rect(0, 0, 0, 0)`,height:`1px`,margin:`-1px`,overflow:`hidden`,padding:0,position:`absolute`,whiteSpace:`nowrap`,width:`1px`};function u(e,t){switch(e){case`busy`:return(0,c.jsxs)(`svg`,{"aria-hidden":`true`,className:i(!t&&`vc-launcher-busy-icon`),viewBox:`0 0 16 16`,children:[(0,c.jsx)(`path`,{className:i(!t&&`vc-launcher-busy-line`,!t&&`vc-launcher-busy-line--1`),d:`M2.25 5.5h11.5`,fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.6`}),(0,c.jsx)(`path`,{className:i(!t&&`vc-launcher-busy-line`,!t&&`vc-launcher-busy-line--2`),d:`M4 8h8`,fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.6`}),(0,c.jsx)(`path`,{className:i(!t&&`vc-launcher-busy-line`,!t&&`vc-launcher-busy-line--3`),d:`M5.75 10.5h4.5`,fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.6`})]});case`connecting`:return(0,c.jsxs)(`svg`,{"aria-hidden":`true`,className:i(!t&&`vc-launcher-connecting-icon`),viewBox:`0 0 16 16`,children:[(0,c.jsx)(`circle`,{className:i(!t&&`vc-launcher-connecting-dot`,!t&&`vc-launcher-connecting-dot--1`),cx:`3`,cy:`8`,fill:`currentColor`,r:`1.25`}),(0,c.jsx)(`circle`,{className:i(!t&&`vc-launcher-connecting-dot`,!t&&`vc-launcher-connecting-dot--2`),cx:`8`,cy:`8`,fill:`currentColor`,r:`1.25`}),(0,c.jsx)(`circle`,{className:i(!t&&`vc-launcher-connecting-dot`,!t&&`vc-launcher-connecting-dot--3`),cx:`13`,cy:`8`,fill:`currentColor`,r:`1.25`})]});case`error`:return(0,c.jsxs)(`svg`,{"aria-hidden":`true`,viewBox:`0 0 16 16`,children:[(0,c.jsx)(`circle`,{cx:`8`,cy:`11.75`,fill:`currentColor`,r:`1`}),(0,c.jsx)(`path`,{d:`M8 3.25v5.75`,fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,strokeWidth:`1.8`})]});case`listening`:return(0,c.jsxs)(`svg`,{"aria-hidden":`true`,viewBox:`0 0 16 16`,children:[(0,c.jsx)(`rect`,{fill:`none`,height:`6.5`,rx:`2.75`,stroke:`currentColor`,strokeWidth:`1.5`,width:`5.5`,x:`5.25`,y:`2.25`}),(0,c.jsx)(`path`,{d:`M3.75 7.75a4.25 4.25 0 0 0 8.5 0M8 12v1.75M5.5 13.75h5`,fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.5`})]});case`live`:return(0,c.jsxs)(`svg`,{"aria-hidden":`true`,viewBox:`0 0 16 16`,children:[(0,c.jsx)(`circle`,{cx:`8`,cy:`8`,fill:`currentColor`,r:`3.25`}),(0,c.jsx)(`circle`,{cx:`8`,cy:`8`,fill:`none`,r:`5.25`,stroke:`currentColor`,strokeOpacity:`0.24`,strokeWidth:`1.5`})]});default:return(0,c.jsx)(`svg`,{"aria-hidden":`true`,viewBox:`0 0 16 16`,children:(0,c.jsx)(`path`,{d:`M5 3.5l6.25 4.5L5 12.5z`,fill:`currentColor`,stroke:`currentColor`,strokeLinejoin:`round`,strokeWidth:`0.6`})})}}function d(){return(0,c.jsxs)(`svg`,{"aria-hidden":`true`,viewBox:`0 0 12 24`,children:[(0,c.jsx)(`circle`,{cx:`4`,cy:`3.75`,fill:`currentColor`,r:`1.1`}),(0,c.jsx)(`circle`,{cx:`8`,cy:`3.75`,fill:`currentColor`,r:`1.1`}),(0,c.jsx)(`circle`,{cx:`4`,cy:`9.25`,fill:`currentColor`,r:`1.1`}),(0,c.jsx)(`circle`,{cx:`8`,cy:`9.25`,fill:`currentColor`,r:`1.1`}),(0,c.jsx)(`circle`,{cx:`4`,cy:`14.75`,fill:`currentColor`,r:`1.1`}),(0,c.jsx)(`circle`,{cx:`8`,cy:`14.75`,fill:`currentColor`,r:`1.1`}),(0,c.jsx)(`circle`,{cx:`4`,cy:`20.25`,fill:`currentColor`,r:`1.1`}),(0,c.jsx)(`circle`,{cx:`8`,cy:`20.25`,fill:`currentColor`,r:`1.1`})]})}var f={busy:`Working`,connecting:`Connecting`,error:`Error`,idle:`Disconnected`,listening:`Listening`,live:`Ready`};function p({state:e,onAction:t,label:n=`Voice`,statusText:r,showHandle:a=!0,onHandlePointerDown:o,className:s,id:p=`voice-launcher`}){let m=`${p}-status`,h=e===`connecting`?`${n} is connecting`:e===`error`?`Retry ${n}`:e===`idle`?`Start ${n}`:`Disconnect ${n}`;return(0,c.jsxs)(`div`,{className:i(`vc-launcher`,s),"data-vc-part":`launcher`,"data-vc-has-handle":String(a),"data-vc-launcher-state":e,children:[(0,c.jsxs)(`button`,{className:`vc-launcher-action`,"data-vc-part":`launcher-action`,"aria-describedby":m,"aria-label":h,onClick:()=>{e!==`connecting`&&t?.()},type:`button`,children:[(0,c.jsx)(`span`,{className:`vc-launcher-core`,"data-vc-part":`launcher-core`,"aria-hidden":`true`,children:(0,c.jsx)(`span`,{className:i(`vc-launcher-indicator`,`vc-launcher-indicator--${e}`),"data-vc-part":`launcher-indicator`,children:u(e,!1)})}),(0,c.jsx)(`span`,{id:m,className:`vc-sr-only vc-launcher-status`,role:`status`,"aria-live":`polite`,"aria-atomic":`true`,style:l,children:r??f[e]}),(0,c.jsx)(`span`,{className:`vc-sr-only vc-launcher-label`,style:l,children:n})]}),a?(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(`span`,{className:`vc-launcher-separator`,"aria-hidden":`true`}),(0,c.jsx)(`button`,{className:`vc-launcher-handle`,"data-vc-part":`launcher-handle`,"aria-label":`Drag widget`,onDoubleClick:e=>e.preventDefault(),onPointerDown:o,type:`button`,children:(0,c.jsx)(`span`,{className:`vc-launcher-drag-glyph`,"aria-hidden":`true`,children:d()})})]}):null]})}var m=[`idle`,`connecting`,`live`,`listening`,`busy`,`error`],h={connecting:{to:`live`,after:1200},listening:{to:`busy`,after:1800},busy:{to:`live`,after:1500}};function g(){let[e,t]=(0,r.useState)(`idle`);return(0,r.useEffect)(()=>{let n=h[e];if(!n)return;let r=setTimeout(()=>t(n.to),n.after);return()=>clearTimeout(r)},[e]),(0,c.jsxs)(`div`,{className:`flex flex-col items-center gap-5`,children:[(0,c.jsxs)(`div`,{className:`flex items-center gap-3`,children:[(0,c.jsx)(p,{id:`voice-demo`,state:e,onAction:()=>t(e=>e===`idle`||e===`error`?`connecting`:e===`live`?`listening`:`idle`)}),(0,c.jsx)(`span`,{className:`w-20 text-xs text-muted-foreground capitalize`,children:e})]}),(0,c.jsx)(`div`,{className:`flex gap-2`,children:m.map(e=>(0,c.jsx)(p,{id:`voice-demo-${e}`,state:e,showHandle:!1,statusText:e},e))})]})}export{g as default};