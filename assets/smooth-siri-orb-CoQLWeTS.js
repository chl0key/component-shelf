import{t as e}from"./utils-Bf1by-XQ.js";import{t}from"./use-transform-XQQ69rIA.js";import{t as n}from"./use-reduced-motion-DW6ty6mW.js";import{At as r,r as i}from"./index-DlHoi3o8.js";import{n as a,r as o}from"./smooth-ai-core-DJQ5pgPJ.js";var s=r(),c=50,l=/^\d+(?:\.\d+)?px$/,u=30,ee=100,te=.008,ne=1,re=.015,d=4,f=.004,p=1.2,m=.008,h=1.5,g=.004,_=.05,ie=.008,ae=.1,oe=.004,v=.5,y=.008,b=2,x=`0%`,S=`5%`,C=`15%`,w=`25%`,T=1.1,E=1.2,D=1.3,O=.45,k=.12,A=[0,-3,3,0],j=.18,M=[.645,.045,.355,1],N=.55,P=.06,F=1.5,I=12,se=[1,1.035,1],L=5.5,R={bounce:.1,duration:.25,type:`spring`},z=({size:r=`192px`,className:z,colors:B,animationDuration:V=20,amplitude:H,state:U=`idle`,surfaceOnly:W=!1})=>{let G=n(),K=o(H),q=a(U),J={bg:`oklch(94% 0.04 348)`,c1:`oklch(72% 0.22 350)`,c2:`oklch(83% 0.13 350)`,c3:`oklch(60% 0.23 350)`,c4:`oklch(75% 0.20 340)`,...B},Y=J.c2,X=l.test(r)?Number.parseFloat(r):128,ce=X<c?Math.max(X*te,ne):Math.max(X*re,d),Z=X<c?Math.max(X*f,p):Math.max(X*m,h),le=X<c?Math.max(X*g,_):Math.max(X*ie,ae),ue=X<c?Math.max(X*oe,v):Math.max(X*y,b),Q=(e=>e<u?x:e<c?S:e<ee?C:w)(X),de=(e=>e<u?T:e<c?Math.max(Z*E,D):Z)(X),$=G?0:q.reactivity,fe=t(K,e=>{let t=1-e*$*O;return`${ce*t}px`}),pe=t(K,e=>q.scale+e*$*k),me=G?V:V/q.speed,he=Math.max(X*P,F),ge=I/(1+q.speed)*2;return(0,s.jsxs)(i.div,{animate:G||W?{scale:1,x:0}:U===`error`?{scale:1,x:A}:q.motif===`breathe`?{scale:se,x:0}:{scale:1,x:0},className:e(`relative`,z),style:{"--orb-size":r,height:r,width:r},transition:G||W?{duration:0}:U===`error`?{duration:j,ease:M}:q.motif===`breathe`?{duration:L,ease:M,repeat:1/0}:R,children:[(0,s.jsx)(i.div,{animate:{opacity:q.glow*N},className:`absolute rounded-full`,style:{background:`radial-gradient(circle closest-side, ${Y} 0%, color-mix(in srgb, ${Y} 20%, transparent) 58%, transparent 100%)`,inset:`-24%`,pointerEvents:`none`},transition:G?{duration:0}:R}),(0,s.jsx)(i.div,{className:`siri-orb-clip`,"data-siri-orb-clip":``,style:{scale:W?1:pe},children:(0,s.jsxs)(i.div,{className:`siri-orb`,style:{"--animation-duration":`${me}s`,"--bg":J.bg,"--blur-amount":fe,"--c1":J.c1,"--c2":J.c2,"--c3":J.c3,"--c4":J.c4,"--contrast-amount":de,"--dot-mask":Q===`0%`?`none`:`radial-gradient(black ${Q}, transparent 75%)`,"--dot-size":`${le}px`,"--drift-duration":`${ge}s`,"--rim":`${he}px`,"--shadow-spread":`${ue}px`,filter:`saturate(${q.saturation}) hue-rotate(${q.hueRotate}deg)`,height:`100%`,width:`100%`},children:[(0,s.jsx)(`span`,{"aria-hidden":`true`,className:`siri-orb-layer siri-orb-sheen`}),(0,s.jsx)(`span`,{"aria-hidden":`true`,className:`siri-orb-layer siri-orb-rim`}),(0,s.jsx)(`style`,{children:`
        @property --smoothui-siri-angle {
          syntax: "<angle>";
          inherits: false;
          initial-value: 0deg;
        }

        /* Keep the compositor clip separate from the animated filters. A
           border radius alone does not clip promoted children in WebKit. */
        .siri-orb-clip {
          position: absolute;
          inset: 0;
          border-radius: 50%;
          overflow: hidden;
          -webkit-clip-path: circle(50% at 50% 50%);
          clip-path: circle(50% at 50% 50%);
          isolation: isolate;
        }

        .siri-orb {
          background: var(--bg);
          display: grid;
          grid-template-areas: "stack";
          overflow: hidden;
          border-radius: 50%;
          position: relative;
          isolation: isolate;
        }

        .siri-orb::before,
        .siri-orb::after,
        .siri-orb > .siri-orb-layer {
          content: "";
          display: block;
          grid-area: stack;
          width: 100%;
          height: 100%;
          border-radius: 50%;
        }

        /* Glassy highlight that drifts, so the sheen never sits still enough to
           read as a printed-on gradient. */
        .siri-orb-sheen {
          background:
            radial-gradient(circle at 30% 24%, hsl(0 0% 100% / 0.32), transparent 34%),
            radial-gradient(circle at 72% 80%, hsl(0 0% 100% / 0.07), transparent 48%);
          mix-blend-mode: screen;
          animation: siri-drift var(--drift-duration) ease-in-out infinite alternate;
        }

        /* Lit top edge, shaded bottom, thin inner ring. */
        .siri-orb-rim {
          box-shadow:
            inset 0 0 0 1px hsl(0 0% 100% / 0.16),
            inset 0 calc(var(--rim) * 1) calc(var(--rim) * 2) hsl(0 0% 100% / 0.22),
            inset 0 calc(var(--rim) * -1.2) calc(var(--rim) * 2.4) hsl(0 0% 0% / 0.4);
          pointer-events: none;
        }

        @keyframes siri-drift {
          0% { transform: translate(-6%, -4%) scale(1.05); }
          100% { transform: translate(7%, 6%) scale(1.12); }
        }

        .siri-orb::before {
          background:
            conic-gradient(
              from calc(var(--smoothui-siri-angle) * 2) at 25% 70%,
              var(--c3),
              transparent 20% 80%,
              var(--c3)
            ),
            conic-gradient(
              from calc(var(--smoothui-siri-angle) * 2) at 45% 75%,
              var(--c2),
              transparent 30% 60%,
              var(--c2)
            ),
            conic-gradient(
              from calc(var(--smoothui-siri-angle) * -3) at 80% 20%,
              var(--c1),
              transparent 40% 60%,
              var(--c1)
            ),
            conic-gradient(
              from calc(var(--smoothui-siri-angle) * 1.5) at 60% 35%,
              var(--c4),
              transparent 25% 75%,
              var(--c4)
            ),
            conic-gradient(
              from calc(var(--smoothui-siri-angle) * 2) at 15% 5%,
              var(--c2),
              transparent 10% 90%,
              var(--c2)
            ),
            conic-gradient(
              from calc(var(--smoothui-siri-angle) * 1) at 20% 80%,
              var(--c1),
              transparent 10% 90%,
              var(--c1)
            ),
            conic-gradient(
              from calc(var(--smoothui-siri-angle) * -2) at 85% 10%,
              var(--c3),
              transparent 20% 80%,
              var(--c3)
            );
          box-shadow: inset var(--bg) 0 0 var(--shadow-spread)
            calc(var(--shadow-spread) * 0.2);
          /* The saturate() pass is what keeps the colour alive after the blur
             and the overlaid dot pattern have both eaten into it. */
          filter: blur(var(--blur-amount)) contrast(var(--contrast-amount))
            saturate(1.4);
          animation: smoothui-siri-spin var(--animation-duration) linear infinite;
        }

        .siri-orb::after {
          background-image: radial-gradient(
            circle at center,
            var(--bg) var(--dot-size),
            transparent var(--dot-size)
          );
          background-size: calc(var(--dot-size) * 2) calc(var(--dot-size) * 2);
          opacity: 0.24;
          pointer-events: none;
          mask-image: var(--dot-mask);
        }

        @keyframes smoothui-siri-spin {
          to {
            --smoothui-siri-angle: 360deg;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .siri-orb::before,
          .siri-orb-sheen {
            animation: none;
          }
        }
      `})]})})]})};function B(e){return(0,s.jsx)(z,{...e,surfaceOnly:!0})}function V(e){return(0,s.jsx)(z,{...e})}export{B as n,V as t};