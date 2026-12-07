import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{i as r,n as i}from"./builder-jJZm2Nkk.js";import{t as a}from"./shapes-nXsb6fzS.js";import{t as o}from"./utils-Bf1by-XQ.js";var s=t(n(),1);function c(e,t,n,r){let o=new i(e,{tier:`lo`,grain:!1});return o.layer(`rest`,()=>{for(let e of r)o.stroke([[-24,e.y],[t+24,e.y]],e.pen,{...a,width:e.width,alpha:e.alpha})}),`<svg xmlns='http://www.w3.org/2000/svg' width='${t}' height='${n}' viewBox='0 0 ${t} ${n}'>${o.toSvg({w:t,h:n,pad:0}).svg.replace(/(fill|stroke)="var\(--ll-[a-z-]+\)"/g,`$1="black"`).replace(/"/g,`'`)}</svg>`}function l(e){return`url("data:image/svg+xml,${e.replace(/%/g,`%25`).replace(/#/g,`%23`).replace(/</g,`%3C`).replace(/>/g,`%3E`).replace(/\s+/g,` `)}")`}var u;function d(){if(u)return u;let e=c(`table-rule`,960,8,[{y:4,pen:r(`pencil`,{W:1.3})}]),t=c(`table-head`,960,12,[{y:3.3,pen:r(`ink`,{W:2.3,halo:0})},{y:8.5,pen:`ink.fine`}]);return u={rule:l(e),head:l(t),capStart:l(f(!1)),capEnd:l(f(!0))},u}function f(e){return`<svg xmlns='http://www.w3.org/2000/svg' width='18' height='40' viewBox='0 0 18 40' preserveAspectRatio='none'><path fill='black' d='${e?`M0 0 L12 0 Q17 0 17 6 L17 34 Q17 40 12 40 L0 40 Z`:`M18 0 L6 0 Q1 0 1 6 L1 34 Q1 40 6 40 L18 40 Z`}'/></svg>`}var p=e(),m;function h(){if(m)return m;let e=d();return m=`@layer components {
:root { --ll-tbl-rule: ${e.rule}; --ll-tbl-head: ${e.head}; --ll-tbl-cap-a: ${e.capStart}; --ll-tbl-cap-b: ${e.capEnd}; }
[data-slot="table"] {
  isolation: isolate; border-collapse: separate; border-spacing: 0;
  --ll-tbl-img: var(--ll-tbl-rule); --ll-tbl-h: 8px;
  --ll-fade-s: linear-gradient(90deg, transparent, black 14px); --ll-fade-e: linear-gradient(90deg, black calc(100% - 26px), transparent);
  --ll-fade-se: linear-gradient(90deg, transparent, black 14px, black calc(100% - 26px), transparent);
}
[data-slot="table"]:dir(rtl) {
  --ll-fade-s: linear-gradient(270deg, transparent, black 14px); --ll-fade-e: linear-gradient(270deg, black calc(100% - 26px), transparent);
  --ll-fade-se: linear-gradient(270deg, transparent, black 14px, black calc(100% - 26px), transparent);
}
[data-slot="table-row"] { --ll-rx: 0px; }
[data-slot="table-row"]:nth-child(4n + 2) { --ll-rx: -330px; }
[data-slot="table-row"]:nth-child(4n + 3) { --ll-rx: -610px; }
[data-slot="table-row"]:nth-child(4n) { --ll-rx: -140px; }
[data-slot="table-row"] > :is(td, th) { position: relative; --ll-cx: 0px; }
[data-slot="table-row"] > :is(td, th):nth-child(5n + 2) { --ll-cx: -173px; }
[data-slot="table-row"] > :is(td, th):nth-child(5n + 3) { --ll-cx: -419px; }
[data-slot="table-row"] > :is(td, th):nth-child(5n + 4) { --ll-cx: -71px; }
[data-slot="table-row"] > :is(td, th):nth-child(5n) { --ll-cx: -617px; }
[data-slot="table-row"] > :is(td, th)::after {
  content: ""; position: absolute; inset-inline: 0; bottom: -4px; height: var(--ll-tbl-h); pointer-events: none;
  background-color: var(--ll-pencil-mark);
  mask-image: var(--ll-tbl-img); mask-size: 960px var(--ll-tbl-h); mask-repeat: repeat-x; mask-position: calc(var(--ll-rx) + var(--ll-cx)) 0;
}
[data-slot="table-row"] > :is(td, th):is(:first-child, :last-child)::after {
  mask-size: 960px var(--ll-tbl-h), 100% 100%; mask-repeat: repeat-x, no-repeat; mask-position: calc(var(--ll-rx) + var(--ll-cx)) 0, 0 0; mask-composite: intersect;
}
[data-slot="table-row"] > :is(td, th):first-child::after { mask-image: var(--ll-tbl-img), var(--ll-fade-s); }
[data-slot="table-row"] > :is(td, th):last-child::after { mask-image: var(--ll-tbl-img), var(--ll-fade-e); }
[data-slot="table-row"] > :is(td, th):only-child::after { mask-image: var(--ll-tbl-img), var(--ll-fade-se); }
[data-slot="table-body"] > [data-slot="table-row"]:last-child > :is(td, th)::after { display: none; }
[data-slot="table-header"] > [data-slot="table-row"] { --ll-tbl-img: var(--ll-tbl-head); --ll-tbl-h: 12px; }
[data-slot="table-header"] > [data-slot="table-row"] > :is(td, th)::after { bottom: -6px; background-color: var(--ll-ink-soft); }
[data-slot="table-footer"] > [data-slot="table-row"] > :is(td, th)::after { display: none; }
[data-slot="table-footer"] > [data-slot="table-row"]:first-child { --ll-tbl-img: var(--ll-tbl-head); --ll-tbl-h: 12px; }
[data-slot="table-footer"] > [data-slot="table-row"]:first-child > :is(td, th)::after {
  display: block; top: -6px; bottom: auto; background-color: var(--ll-ink-soft); scale: 1 -1;
}
[data-slot="table-body"] > [data-slot="table-row"] > :is(td, th)::before {
  content: ""; position: absolute; inset-inline: 0; inset-block: 5px; z-index: -1; pointer-events: none; opacity: 0;
  background-color: var(--ll-hi-select); mask-image: linear-gradient(black, black);
  transition: opacity var(--ll-dur-hover) var(--ll-ease-out);
}
[data-slot="table-body"] > [data-slot="table-row"] > :is(td, th):first-child::before {
  inset-inline-start: -4px; mask-image: var(--ll-tbl-cap-a), linear-gradient(black, black);
  mask-size: 18px 100%, calc(100% - 15px) 100%; mask-position: left top, right top; mask-repeat: no-repeat;
}
[data-slot="table-body"] > [data-slot="table-row"] > :is(td, th):last-child::before {
  inset-inline-end: -4px; mask-image: linear-gradient(black, black), var(--ll-tbl-cap-b);
  mask-size: calc(100% - 15px) 100%, 18px 100%; mask-position: left top, right top; mask-repeat: no-repeat;
}
[data-slot="table-body"] > [data-slot="table-row"] > :is(td, th):only-child::before {
  mask-image: var(--ll-tbl-cap-a), linear-gradient(black, black), var(--ll-tbl-cap-b);
  mask-size: 18px 100%, calc(100% - 30px) 100%, 18px 100%; mask-position: left top, center, right top; mask-repeat: no-repeat;
}
[data-slot="table-body"] > [data-slot="table-row"] > :is(td, th):dir(rtl):first-child::before {
  mask-image: linear-gradient(black, black), var(--ll-tbl-cap-b); mask-size: calc(100% - 15px) 100%, 18px 100%;
}
[data-slot="table-body"] > [data-slot="table-row"] > :is(td, th):dir(rtl):last-child::before {
  mask-image: var(--ll-tbl-cap-a), linear-gradient(black, black); mask-size: 18px 100%, calc(100% - 15px) 100%;
}
[data-slot="table-body"] > [data-slot="table-row"] > :is(td, th):dir(rtl):only-child::before {
  mask-image: var(--ll-tbl-cap-a), linear-gradient(black, black), var(--ll-tbl-cap-b); mask-size: 18px 100%, calc(100% - 30px) 100%, 18px 100%;
}
@media (hover: hover) { [data-slot="table-body"] > [data-slot="table-row"]:hover > :is(td, th)::before { opacity: 0.4; } }
[data-slot="table-body"] > [data-slot="table-row"]:has([aria-expanded="true"]) > :is(td, th)::before { opacity: 0.4; }
[data-slot="table-body"] > [data-slot="table-row"]:is([data-state="selected"], [aria-selected="true"]) > :is(td, th)::before { opacity: 1; }
[data-density="calm"] [data-slot="table-row"] > :is(td, th)::after { mask-image: none; height: 1px; bottom: 0; background-color: var(--ll-line-soft, var(--ll-pencil-mark)); opacity: 0.7; }
[data-density="calm"] [data-slot="table-header"] > [data-slot="table-row"] > :is(td, th)::after { height: 2px; bottom: -1px; background-color: var(--ll-ink-soft); opacity: 1; }
[data-density="calm"] [data-slot="table-footer"] > [data-slot="table-row"]:first-child > :is(td, th)::after { top: -1px; bottom: auto; }
[data-density="calm"] [data-slot="table-body"] > [data-slot="table-row"] > :is(td, th):is(*, :first-child, :last-child, :only-child, :dir(rtl))::before { mask-image: none; border-radius: 1px; inset-block: 2px; inset-inline: 0; }
@media (forced-colors: active) {
  [data-slot="table-row"] > :is(td, th)::before, [data-slot="table-row"] > :is(td, th)::after { display: none; }
  [data-slot="table-head"], [data-slot="table-cell"] { border-bottom: 1px solid CanvasText; }
  [data-slot="table-row"]:is([data-state="selected"], [aria-selected="true"]) > [data-slot="table-cell"] { background-color: Highlight; color: HighlightText; forced-color-adjust: none; }
}
}`}var g=s.createContext(null);function _(e){let t=s.useContext(g);if(!t)throw Error(`<${e}> must be rendered inside <Table>.`);return t}function v({className:e,containerClassName:t,sticky:n=!1,...r}){let i=s.useMemo(()=>({sticky:n}),[n]);return(0,p.jsxs)(`div`,{"data-slot":`table-container`,className:o(`relative -m-3 w-[calc(100%+1.5rem)] max-w-none overflow-x-auto p-3`,t),children:[(0,p.jsx)(`style`,{href:`ll-table`,precedence:`low`,children:h()}),(0,p.jsx)(g.Provider,{value:i,children:(0,p.jsx)(`table`,{"data-slot":`table`,"data-sticky":n?``:void 0,className:o(`group/table w-full caption-bottom text-[15px]`,e),...r})})]})}function y({className:e,...t}){let{sticky:n}=_(`TableHeader`);return(0,p.jsx)(`thead`,{"data-slot":`table-header`,className:o(n&&`sticky top-0 z-(--ll-z-sticky) bg-(--ll-table-bg,var(--ll-card))`,e),...t})}function b({className:e,...t}){return _(`TableBody`),(0,p.jsx)(`tbody`,{"data-slot":`table-body`,className:o(e),...t})}function x({className:e,...t}){return _(`TableRow`),(0,p.jsx)(`tr`,{"data-slot":`table-row`,className:o(`h-11 compact:h-9 calm:h-8`,e),...t})}function S({className:e,...t}){return _(`TableHead`),(0,p.jsx)(`th`,{"data-slot":`table-head`,className:o(`px-3 text-start align-middle font-script text-[19px] leading-none font-semibold whitespace-nowrap text-ink-you aria-[sort=ascending]:text-ink aria-[sort=descending]:text-ink calm:font-hand calm:text-sm calm:font-bold calm:text-ink-soft [&:has([role=checkbox])]:pe-0 [&>[role=checkbox]]:align-middle`,e),...t})}function C({className:e,...t}){return _(`TableCell`),(0,p.jsx)(`td`,{"data-slot":`table-cell`,className:o(`px-3 py-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pe-0 [&>[role=checkbox]]:align-middle`,e),...t})}function w({className:e,...t}){return _(`TableCaption`),(0,p.jsx)(`caption`,{"data-slot":`table-caption`,className:o(`mt-4 font-script text-lg text-muted-foreground`,e),...t})}function T(){return(0,p.jsxs)(v,{children:[(0,p.jsx)(w,{children:`A list of your recent invoices.`}),(0,p.jsx)(y,{children:(0,p.jsxs)(x,{children:[(0,p.jsx)(S,{children:`Invoice`}),(0,p.jsx)(S,{className:`text-end`,children:`Amount`})]})}),(0,p.jsx)(b,{children:(0,p.jsxs)(x,{"data-state":`selected`,children:[(0,p.jsx)(C,{className:`font-bold`,children:`INV001`}),(0,p.jsx)(C,{className:`text-end`,children:`$250.00`})]})})]})}function E(){return(0,p.jsx)(`div`,{className:`ll-scope min-w-[360px] rounded-xl p-6`,children:(0,p.jsx)(T,{})})}export{E as default};