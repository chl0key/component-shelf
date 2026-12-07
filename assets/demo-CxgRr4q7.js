import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";var r=t(n(),1),i=(e,t=e)=>[e,t],a=[{name:`visa`,displayName:`Visa`,ranges:[i(`4`)],gaps:[4,8,12],lengths:[13,16,19],maskLength:16,cvcLength:3},{name:`mastercard`,displayName:`Mastercard`,ranges:[i(`51`,`55`),i(`2221`,`2720`)],gaps:[4,8,12],lengths:[16],maskLength:16,cvcLength:3},{name:`amex`,displayName:`American Express`,ranges:[i(`34`),i(`37`)],gaps:[4,10],lengths:[15],maskLength:15,cvcLength:4},{name:`discover`,displayName:`Discover`,ranges:[i(`6011`),i(`644`,`649`),i(`65`)],gaps:[4,8,12],lengths:[16,19],maskLength:16,cvcLength:3},{name:`dinersclub`,displayName:`Diners Club`,ranges:[i(`300`,`305`),i(`36`),i(`38`,`39`)],gaps:[4,10],lengths:[14,16,19],maskLength:14,cvcLength:3},{name:`jcb`,displayName:`JCB`,ranges:[i(`3528`,`3589`)],gaps:[4,8,12],lengths:[16,17,18,19],maskLength:16,cvcLength:3},{name:`unionpay`,displayName:`UnionPay`,ranges:[i(`62`)],gaps:[4,8,12],lengths:[16,17,18,19],maskLength:16,cvcLength:3},{name:`maestro`,displayName:`Maestro`,ranges:[i(`5018`),i(`5020`),i(`5038`),i(`5893`),i(`6304`),i(`6759`),i(`6761`,`6763`)],gaps:[4,8,12],lengths:[12,13,14,15,16,17,18,19],maskLength:16,cvcLength:3},{name:`elo`,displayName:`Elo`,ranges:[i(`401178`),i(`401179`),i(`431274`),i(`438935`),i(`451416`),i(`457393`),i(`457631`),i(`457632`),i(`504175`),i(`506699`,`506778`),i(`509000`,`509999`),i(`627780`),i(`636297`),i(`636368`),i(`650031`,`650051`),i(`650405`,`650439`),i(`650485`,`650538`),i(`650541`,`650598`),i(`650700`,`650718`),i(`650720`,`650727`),i(`650901`,`650978`),i(`651652`,`651679`),i(`655000`,`655058`)],gaps:[4,8,12],lengths:[16],maskLength:16,cvcLength:3},{name:`hipercard`,displayName:`Hipercard`,ranges:[i(`606282`)],gaps:[4,8,12],lengths:[16],maskLength:16,cvcLength:3}],o=new Map(a.map(e=>[e.name,e]));function s(e){return o.get(e)}function c(e,[t,n]){let r=Math.min(e.length,t.length);if(r===0)return 0;let i=Number(e.slice(0,r)),a=Number(t.slice(0,r)),o=Number(n.slice(0,r));return i<a||i>o?0:e.length>=t.length?t.length:.5}function l(e){let t=e.replace(/\D/g,``),n=null,r=0;for(let e of a)for(let i of e.ranges){let a=c(t,i);a>r&&(r=a,n=e.name)}return n}var u=[4,8,12],d=16;function f(e,t){let n=e.replace(/\D/g,``);return t===void 0?n:n.slice(0,t)}function p(e,t){let n=[],r=0;for(let i of t){if(e.length<=r)break;n.push(e.slice(r,i)),r=i}return e.length>r&&n.push(e.slice(r)),n.join(` `)}function m(e,t,n=`•`){let r=t?s(t):void 0,i=r?r.maskLength:d,a=f(e,r?r.lengths[r.lengths.length-1]:d);return p(a.length>=i?a:a+n.repeat(i-a.length),r?.gaps??u)}function h(e,t,n=`•`){let r=t?s(t):void 0,i=r?r.maskLength:d,a=f(e,4);return p(n.repeat(Math.max(i-a.length,0))+a,r?.gaps??u)}function g(e,t=`•`){let n=f(e,6),r=n.slice(0,2),i=n.slice(2);return r.length===1&&Number(r)>1&&(i=``,r=`0${r}`),i=i.length===4?i.slice(2):i.slice(0,2),`${r.padEnd(2,t)}/${i.padEnd(2,t)}`}function _(e,t,n=`•`){let r=t?s(t).cvcLength:3;return f(e,r).replace(/\d/g,n).padEnd(r,n)}function v(e,t){return f(e,t?s(t).cvcLength:4)}var y=(e,t={})=>`<svg viewBox="0 0 120 40" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true"><text x="118" y="28" text-anchor="end" font-family="'Avenir Next', 'Segoe UI', sans-serif" font-size="${e.length>=7?15:22}" font-weight="700" letter-spacing="1" ${t.italic?`font-style="italic" `:``}fill="currentColor">${e}</text></svg>`,b=`<svg viewBox="0 0 120 40" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true"><circle cx="85" cy="20" r="15" fill="currentColor" opacity="0.85"/><circle cx="103" cy="20" r="15" fill="currentColor" opacity="0.5"/></svg>`,x={visa:y(`VISA`,{italic:!0}),mastercard:b,amex:y(`AMEX`),discover:y(`DISCOVER`),dinersclub:y(`DINERS`),jcb:y(`JCB`),unionpay:y(`UNIONPAY`),maestro:b,elo:y(`elo`),hipercard:y(`Hipercard`)},S=`
<div class="crd__inner">
  <div class="crd__front">
    <div class="crd__chip"><svg viewBox="0 0 48 36" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true"><rect x="1" y="1" width="46" height="34" rx="6" fill="currentColor" opacity="0.9"/><path d="M1 13h14M1 23h14M33 13h14M33 23h14M24 1v10M24 25v10M15 11h18v14H15z" stroke="rgba(0,0,0,0.45)" stroke-width="1.6" fill="none"/></svg></div>
    <div class="crd__logo"></div>
    <div class="crd__number"></div>
    <div class="crd__meta">
      <span class="crd__meta-item">
        <span class="crd__meta-label crd__meta-label--exp"></span>
        <span class="crd__meta-expiry"></span>
      </span>
      <span class="crd__meta-item">
        <span class="crd__meta-label crd__meta-label--cvc"></span>
        <span class="crd__meta-cvc"></span>
      </span>
    </div>
    <div class="crd__footer">
      <div class="crd__name"></div>
      <div class="crd__expiry">
        <span class="crd__expiry-label"></span>
        <span class="crd__expiry-value"></span>
      </div>
    </div>
    <div class="crd__ring"></div>
  </div>
  <div class="crd__back">
    <div class="crd__stripe"></div>
    <div class="crd__signature"><span class="crd__cvc"></span></div>
    <div class="crd__logo crd__logo--back"></div>
  </div>
</div>
<div class="crd__glare"></div>`;function C(e,t={}){let n={number:t.number??``,name:t.name??``,expiry:t.expiry??``,cvc:t.cvc??``,focused:t.focused??null,variant:t.variant??`sunset`,tilt:t.tilt??!1,brand:t.brand,last4:t.last4??``,layout:t.layout??`form`,copyable:t.copyable??!1,classNames:t.classNames},r=t.placeholders?.name??`FULL NAME`,i=t.locale?.validThru??`valid thru`,a=t.locale?.exp??`Exp`,o=t.locale?.cvc??`CVC`,c=t.locale?.copy??`Click to copy`,u=t.locale?.copied??`Copied`,d=t.onCopy,p={...x,...t.logos},y={number:`Copy card number`,expiry:`Copy expiry date`,cvc:`Copy security code`},b=document.createElement(`div`);b.setAttribute(`role`,`img`),b.innerHTML=S,e.appendChild(b);let C=e=>b.querySelector(e),w={number:C(`.crd__number`),name:C(`.crd__name`),expiry:C(`.crd__expiry`),expiryLabel:C(`.crd__expiry-label`),expiryValue:C(`.crd__expiry-value`),cvc:C(`.crd__cvc`),metaExpiry:C(`.crd__meta-expiry`),metaCvc:C(`.crd__meta-cvc`),logoFront:C(`.crd__logo`),logoBack:C(`.crd__logo--back`),ring:C(`.crd__ring`),inner:C(`.crd__inner`),front:C(`.crd__front`),back:C(`.crd__back`),chip:C(`.crd__chip`),footer:C(`.crd__footer`),meta:C(`.crd__meta`)},T={inner:{el:w.inner,base:`crd__inner`},front:{el:w.front,base:`crd__front`},back:{el:w.back,base:`crd__back`},chip:{el:w.chip,base:`crd__chip`},logo:{el:w.logoFront,base:`crd__logo`},number:{el:w.number,base:`crd__number`},footer:{el:w.footer,base:`crd__footer`},expiry:{el:w.expiry,base:`crd__expiry`},expiryLabel:{el:w.expiryLabel,base:`crd__expiry-label`},expiryValue:{el:w.expiryValue,base:`crd__expiry-value`},meta:{el:w.meta,base:`crd__meta`},metaExpiry:{el:w.metaExpiry,base:`crd__meta-expiry`},metaCvc:{el:w.metaCvc,base:`crd__meta-cvc`},cvc:{el:w.cvc,base:`crd__cvc`}},E=(e,t)=>{let r=n.classNames?.[t];return r?`${e} ${r}`:e};w.expiryLabel.textContent=i,C(`.crd__meta-label--exp`).textContent=a,C(`.crd__meta-label--cvc`).textContent=o;let D;function O(){let e={number:w.number,name:w.name,expiry:w.expiry},t=n.focused&&n.focused!==`cvc`?e[n.focused]:void 0,r=t?.offsetWidth??0;if(!t||!r){!D&&w.ring.classList.contains(`crd__ring--on`)&&(D=setTimeout(()=>{D=void 0,w.ring.classList.remove(`crd__ring--on`)},90));return}D&&=(clearTimeout(D),void 0);let i=w.ring.classList.contains(`crd__ring--on`);i||w.ring.classList.add(`crd__ring--instant`),w.ring.style.transform=`translate(${t.offsetLeft}px, ${t.offsetTop}px)`,w.ring.style.width=`${r}px`,w.ring.style.height=`${t.offsetHeight}px`,w.ring.classList.add(`crd__ring--on`),i||(w.ring.offsetWidth,w.ring.classList.remove(`crd__ring--instant`))}let k=!1;function A(e){if(!n.tilt)return;let t=b.getBoundingClientRect();if(!t.width||!t.height)return;let r=Math.min(1,Math.max(0,(e.clientX-t.left)/t.width)),i=Math.min(1,Math.max(0,(e.clientY-t.top)/t.height));k=!0,b.classList.add(`crd--tilt-hover`),b.style.setProperty(`--crd-tilt-ry`,`${((r-.5)*12).toFixed(2)}deg`),b.style.setProperty(`--crd-tilt-rx`,`${((.5-i)*12).toFixed(2)}deg`),b.style.setProperty(`--crd-tilt-gx`,`${(r*100).toFixed(1)}%`),b.style.setProperty(`--crd-tilt-gy`,`${(i*100).toFixed(1)}%`)}function j(){k=!1,b.classList.remove(`crd--tilt-hover`),b.style.setProperty(`--crd-tilt-rx`,`0deg`),b.style.setProperty(`--crd-tilt-ry`,`0deg`)}b.addEventListener(`pointermove`,A),b.addEventListener(`pointerleave`,j);let M=new Map;function N(e,t,n){n?(e.dataset.crdCopy=t,e.setAttribute(`role`,`button`),e.setAttribute(`tabindex`,`0`),e.setAttribute(`aria-label`,y[t]),e.dataset.copyLabel=c,e.dataset.copiedLabel=u):e.dataset.crdCopy&&(delete e.dataset.crdCopy,delete e.dataset.copyLabel,delete e.dataset.copiedLabel,delete e.dataset.copied,e.removeAttribute(`role`),e.removeAttribute(`tabindex`),e.removeAttribute(`aria-label`))}function P(e){return e===`number`?f(n.number):e===`expiry`?g(n.expiry):v(n.cvc,I)}function F(e){let t=e.dataset.crdCopy;if(!t)return;let n=P(t);if(!n)return;let r=navigator?.clipboard,i=()=>{e.dataset.copied=``;let r=M.get(e);r&&clearTimeout(r),M.set(e,setTimeout(()=>{delete e.dataset.copied,M.delete(e)},1200)),d?.(t,n)};r?.writeText?r.writeText(n).then(i,()=>{}):i()}b.addEventListener(`click`,e=>{let t=e.target?.closest(`[data-crd-copy]`);t&&b.contains(t)&&F(t)}),b.addEventListener(`keydown`,e=>{if(e.key!==`Enter`&&e.key!==` `)return;let t=e.target?.closest(`[data-crd-copy]`);t&&b.contains(t)&&(e.preventDefault(),F(t))});let I=null,L,R=(t.focused??null)===`cvc`,z=!1;b.addEventListener(`animationend`,e=>{e.animationName===`crd-lift`&&e.target===b&&(z=!1,b.classList.remove(`crd--flipping`))});function B(){I=n.brand===void 0?l(n.number):n.brand;let e=n.focused===`cvc`&&n.layout!==`display`;e!==R&&(R=e,z&&(b.classList.remove(`crd--flipping`),b.offsetWidth),z=!0),!n.tilt&&k&&j(),b.className=[`crd`,I?`crd--brand-${I}`:`crd--unknown`,n.variant&&n.variant!==`gradient`?`crd--v-${n.variant}`:``,n.layout===`display`?`crd--l-display`:``,n.tilt?`crd--tilt`:``,k?`crd--tilt-hover`:``,R?`crd--flipped`:``,z?`crd--flipping`:``,n.focused?`crd--focus-${n.focused}`:``,n.classNames?.root??``].filter(Boolean).join(` `);for(let[e,t]of Object.entries(T))t&&(t.el.className=E(t.base,e));w.number.textContent=!n.number&&n.last4?h(n.last4,I):m(n.number,I);let t=n.name.trim();w.name.textContent=t||(n.layout===`display`?``:r),w.name.className=E(t?`crd__name`:`crd__name crd__name--placeholder`,`name`),w.expiryValue.textContent=g(n.expiry),w.cvc.textContent=n.cvc?v(n.cvc,I):_(``,I),w.metaExpiry.textContent=g(n.expiry),w.metaCvc.textContent=n.cvc?v(n.cvc,I):_(``,I);let i=n.layout===`display`&&!!n.copyable;if(N(w.number,`number`,i&&!!n.number.trim()),N(w.metaExpiry,`expiry`,i&&!!n.expiry.trim()),N(w.metaCvc,`cvc`,i&&!!n.cvc.trim()),I!==L){let e=I?p[I]:``;w.logoFront.innerHTML=e,w.logoBack.innerHTML=e,L=I}let a=I?s(I).displayName:`Payment`;b.setAttribute(`aria-label`,`${a} card preview`),O()}return B(),{update(e){Object.assign(n,e),B()},get brand(){return I},get element(){return b},destroy(){D&&clearTimeout(D);for(let e of M.values())clearTimeout(e);b.remove()}}}var w=`/* crd-ui — card visualization styles.
   Customize via the custom properties below; brand themes via .crd--brand-*. */

/* The public knobs (--crd-*) are never declared on .crd itself — they are only
   read, with the default supplied as the var() fallback. A declaration here
   would beat any inherited value, so this is what lets a knob set anywhere
   (an ancestor, a utility class, an inline style) actually reach the card.
   Brand and variant themes feed the private --_crd-*-theme slots instead, so
   a user value still takes precedence over them. */
.crd {
  --_crd-width: var(--crd-width, 290px);
  --_crd-radius: var(--crd-radius, 14px);
  --_crd-font: var(--crd-font, 'Avenir Next', 'Segoe UI', ui-sans-serif, sans-serif);
  --_crd-color: var(--crd-color, var(--_crd-color-theme, #fff));
  --_crd-bg: var(--crd-bg, var(--_crd-bg-theme, linear-gradient(135deg, #43464b, #1e2126)));
  --_crd-shadow: var(--crd-shadow, 0 8px 24px rgba(0, 0, 0, 0.28));
  --_crd-flip-duration: var(--crd-flip-duration, 0.75s);

  width: var(--_crd-width);
  aspect-ratio: 1.586; /* ISO/IEC 7810 ID-1 */
  perspective: 1000px;
  font-family: var(--_crd-font);
  color: var(--_crd-color);
}

/* Brand themes */
.crd--brand-visa      { --_crd-bg-theme: linear-gradient(135deg, #0f509e, #1399cd); }
.crd--brand-mastercard{ --_crd-bg-theme: linear-gradient(135deg, #354057, #191c22); }
.crd--brand-amex      { --_crd-bg-theme: linear-gradient(135deg, #106d90, #4ba6c3); }
.crd--brand-discover  { --_crd-bg-theme: linear-gradient(135deg, #d05e28, #f2a33c); }
.crd--brand-dinersclub{ --_crd-bg-theme: linear-gradient(135deg, #33526f, #6f9ab8); }
.crd--brand-jcb       { --_crd-bg-theme: linear-gradient(135deg, #1d6b48, #37a26a); }
.crd--brand-unionpay  { --_crd-bg-theme: linear-gradient(135deg, #274b70, #b23a48); }
.crd--brand-maestro   { --_crd-bg-theme: linear-gradient(135deg, #45327a, #7a5fb8); }
.crd--brand-elo       { --_crd-bg-theme: linear-gradient(135deg, #2d2d2d, #565656); }
.crd--brand-hipercard { --_crd-bg-theme: linear-gradient(135deg, #8a1a2b, #c34a5a); }

/* ---- Variants ----
   Brand-agnostic finishes selected via the \`variant\` option; they override
   the per-brand gradient (the brand still shows through its logo). Layered
   CSS gradients + an SVG grain layer, no external assets. */

.crd {
  --crd-noise-light: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.07 0'/%3E%3C/filter%3E%3Crect width='240' height='240' filter='url(%23n)'/%3E%3C/svg%3E");
  --crd-noise-dark: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0'/%3E%3C/filter%3E%3Crect width='240' height='240' filter='url(%23n)'/%3E%3C/svg%3E");
}

/* Ember: warm grainy bloom over a dark crown, number on a dark band,
   light lower body. */
.crd--v-ember {
  --_crd-color-theme: #17181c;
  --_crd-bg-theme:
    var(--crd-noise-light),
    linear-gradient(180deg, rgba(10, 10, 12, 0.95) 0%, rgba(26, 19, 10, 0.85) 16%, rgba(140, 95, 30, 0.32) 32%, transparent 50%),
    radial-gradient(90% 46% at 50% 24%, rgba(255, 176, 64, 0.6), rgba(255, 150, 40, 0.14) 58%, transparent 74%),
    linear-gradient(180deg, transparent 37%, #101013 37%, #101013 61%, transparent 61%),
    linear-gradient(180deg, #d9d6d0 0%, #f0efeb 100%);
}

.crd--v-ember .crd__number {
  color: #f5f5f2;
}

.crd--v-ember .crd__logo {
  color: #f2f2ef;
}

/* The back logo sits on the light lower body, not the dark crown. */
.crd--v-ember .crd__logo--back {
  color: #17181c;
}

.crd--v-ember .crd__name,
.crd--v-ember .crd__expiry {
  text-shadow: none;
}

.crd--v-ember .crd__ring {
  box-shadow: 0 0 0 1.5px rgba(255, 165, 60, 0.9);
}

/* Holo: iridescent interference over near-black — two offset ripple fields
   crossing over soft color blooms. */
.crd--v-holo {
  --_crd-color-theme: #f4f4f6;
  --_crd-bg-theme:
    var(--crd-noise-light),
    repeating-radial-gradient(circle at 18% 30%, rgba(255, 255, 255, 0.1) 0 1.5px, transparent 1.5px 5px),
    repeating-radial-gradient(circle at 82% 70%, rgba(255, 255, 255, 0.08) 0 1.5px, transparent 1.5px 6px),
    radial-gradient(75% 90% at 22% 24%, rgba(64, 224, 208, 0.5), transparent 60%),
    radial-gradient(70% 80% at 78% 30%, rgba(186, 120, 255, 0.45), transparent 60%),
    radial-gradient(80% 90% at 60% 85%, rgba(255, 230, 120, 0.35), transparent 60%),
    radial-gradient(70% 80% at 20% 80%, rgba(90, 160, 255, 0.4), transparent 60%),
    linear-gradient(160deg, #16161c, #101014);
}

/* Porcelain: near-white with faint pastel washes, dark type. */
.crd--v-porcelain {
  --_crd-color-theme: #1d1d1f;
  --_crd-bg-theme:
    var(--crd-noise-dark),
    radial-gradient(60% 70% at 12% 88%, rgba(255, 205, 120, 0.35), transparent 65%),
    radial-gradient(55% 65% at 45% 65%, rgba(255, 140, 160, 0.22), transparent 65%),
    radial-gradient(60% 75% at 88% 45%, rgba(130, 160, 255, 0.28), transparent 65%),
    linear-gradient(180deg, #fbfafa, #f2f1f3);
}

.crd--v-porcelain .crd__number,
.crd--v-porcelain .crd__name,
.crd--v-porcelain .crd__expiry {
  text-shadow: none;
}

.crd--v-porcelain .crd__ring {
  box-shadow: 0 0 0 1.5px rgba(0, 0, 0, 0.45);
}

/* Sunset (default): blooms on cream, name on a dark base band. The bloom
   palette adapts to the detected brand via the custom properties below. */
.crd--v-sunset {
  --_crd-color-theme: #17171a;
  --crd-sunset-a: rgba(255, 170, 40, 0.75);
  --crd-sunset-b: rgba(70, 190, 255, 0.65);
  --crd-sunset-c: rgba(255, 120, 190, 0.5);
  --crd-sunset-ring: rgba(255, 140, 0, 0.9);
  --_crd-bg-theme:
    var(--crd-noise-light),
    linear-gradient(180deg, transparent 64%, #131316 64%),
    radial-gradient(55% 60% at 38% 34%, var(--crd-sunset-a), transparent 68%),
    radial-gradient(50% 65% at 78% 38%, var(--crd-sunset-b), transparent 66%),
    radial-gradient(45% 55% at 85% 78%, var(--crd-sunset-c), transparent 65%),
    linear-gradient(180deg, #f6efe4, #f1eae2);
}

.crd--v-sunset .crd__number {
  text-shadow: none;
}

.crd--v-sunset .crd__name,
.crd--v-sunset .crd__expiry {
  color: #f4f4f2;
}

/* The back logo sits on the dark base band. */
.crd--v-sunset .crd__logo--back {
  color: #f4f4f2;
}

.crd--v-sunset .crd__ring {
  box-shadow: 0 0 0 1.5px var(--crd-sunset-ring);
}

/* Brand-tinted sunset blooms */
.crd--v-sunset.crd--brand-visa {
  --crd-sunset-a: rgba(35, 95, 220, 0.6);
  --crd-sunset-b: rgba(95, 200, 255, 0.55);
  --crd-sunset-c: rgba(150, 125, 255, 0.4);
  --crd-sunset-ring: rgba(35, 95, 220, 0.9);
}

.crd--v-sunset.crd--brand-mastercard {
  --crd-sunset-a: rgba(255, 95, 40, 0.65);
  --crd-sunset-b: rgba(255, 185, 40, 0.6);
  --crd-sunset-c: rgba(230, 60, 60, 0.4);
  --crd-sunset-ring: rgba(240, 90, 35, 0.9);
}

.crd--v-sunset.crd--brand-amex {
  --crd-sunset-a: rgba(35, 140, 195, 0.6);
  --crd-sunset-b: rgba(110, 220, 230, 0.5);
  --crd-sunset-c: rgba(60, 115, 220, 0.4);
  --crd-sunset-ring: rgba(35, 140, 195, 0.9);
}

.crd--v-sunset.crd--brand-discover {
  --crd-sunset-a: rgba(255, 135, 30, 0.7);
  --crd-sunset-b: rgba(255, 205, 85, 0.55);
  --crd-sunset-c: rgba(250, 105, 60, 0.45);
  --crd-sunset-ring: rgba(245, 125, 30, 0.9);
}

.crd--v-sunset.crd--brand-dinersclub {
  --crd-sunset-a: rgba(70, 110, 165, 0.55);
  --crd-sunset-b: rgba(140, 185, 225, 0.5);
  --crd-sunset-c: rgba(100, 140, 255, 0.35);
  --crd-sunset-ring: rgba(70, 110, 165, 0.9);
}

.crd--v-sunset.crd--brand-jcb {
  --crd-sunset-a: rgba(45, 165, 95, 0.6);
  --crd-sunset-b: rgba(65, 130, 230, 0.5);
  --crd-sunset-c: rgba(230, 75, 95, 0.4);
  --crd-sunset-ring: rgba(45, 165, 95, 0.9);
}

.crd--v-sunset.crd--brand-unionpay {
  --crd-sunset-a: rgba(220, 65, 75, 0.55);
  --crd-sunset-b: rgba(45, 155, 165, 0.5);
  --crd-sunset-c: rgba(55, 95, 175, 0.4);
  --crd-sunset-ring: rgba(220, 65, 75, 0.9);
}

.crd--v-sunset.crd--brand-maestro {
  --crd-sunset-a: rgba(10, 95, 205, 0.55);
  --crd-sunset-b: rgba(240, 75, 60, 0.5);
  --crd-sunset-c: rgba(255, 155, 60, 0.4);
  --crd-sunset-ring: rgba(10, 95, 205, 0.9);
}

.crd--v-sunset.crd--brand-elo {
  --crd-sunset-a: rgba(255, 200, 45, 0.6);
  --crd-sunset-b: rgba(235, 65, 60, 0.5);
  --crd-sunset-c: rgba(45, 85, 205, 0.4);
  --crd-sunset-ring: rgba(235, 65, 60, 0.9);
}

.crd--v-sunset.crd--brand-hipercard {
  --crd-sunset-a: rgba(200, 45, 65, 0.6);
  --crd-sunset-b: rgba(255, 115, 95, 0.5);
  --crd-sunset-c: rgba(255, 65, 105, 0.35);
  --crd-sunset-ring: rgba(200, 45, 65, 0.9);
}

/* Graphite: brushed near-black with fine vertical pinstripes and a deep
   left edge. */
.crd--v-graphite {
  --_crd-color-theme: #e8e9ec;
  --_crd-bg-theme:
    var(--crd-noise-light),
    linear-gradient(90deg, rgba(5, 6, 8, 0.9) 0%, rgba(5, 6, 8, 0.75) 10%, transparent 13%),
    repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.045) 0 1px, transparent 1px 7px),
    linear-gradient(115deg, #262930 0%, #1a1c21 45%, #23262c 70%, #16181c 100%);
}

.crd__inner {
  position: relative;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  /* Springy rotation: overshoots ~180° and settles back. */
  transition: transform var(--_crd-flip-duration) cubic-bezier(0.34, 1.3, 0.5, 1);
}

.crd--flipped .crd__inner {
  transform: rotateY(180deg);
}

/* ---- Flip choreography ----
   .crd--flipping is added transiently by the core on every flip: the card
   jumps off the surface in an arc with a wrist-flick tilt, its shadow
   deepens while airborne, and a light sheen sweeps across the faces. */

.crd--flipping {
  animation: crd-lift var(--_crd-flip-duration) cubic-bezier(0.4, 0, 0.2, 1);
}

@keyframes crd-lift {
  0% {
    transform: translateY(0) scale(1) rotate(0deg);
  }
  35% {
    transform: translateY(-7%) scale(1.06) rotate(-2.5deg);
  }
  70% {
    transform: translateY(-4%) scale(1.04) rotate(1.2deg);
  }
  100% {
    transform: translateY(0) scale(1) rotate(0deg);
  }
}

.crd--flipping .crd__front,
.crd--flipping .crd__back {
  animation: crd-airborne-shadow var(--_crd-flip-duration) cubic-bezier(0.4, 0, 0.2, 1);
}

@keyframes crd-airborne-shadow {
  0%,
  100% {
    box-shadow: var(--_crd-shadow);
  }
  45% {
    box-shadow: 0 34px 54px rgba(0, 0, 0, 0.45);
  }
}

/* Sheen layer: parked fully transparent, swept during the flip. */
.crd__front::after,
.crd__back::after {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(
    105deg,
    transparent 38%,
    rgba(255, 255, 255, 0.32) 48%,
    rgba(255, 255, 255, 0.08) 53%,
    transparent 62%
  );
  background-size: 260% 100%;
  background-position: 135% 0;
}

.crd--flipping .crd__front::after,
.crd--flipping .crd__back::after {
  animation: crd-sheen var(--_crd-flip-duration) ease;
}

@keyframes crd-sheen {
  from {
    background-position: 135% 0;
  }
  to {
    background-position: -35% 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .crd__inner {
    transition: none;
  }

  .crd--flipping,
  .crd--flipping .crd__front,
  .crd--flipping .crd__back,
  .crd--flipping .crd__front::after,
  .crd--flipping .crd__back::after {
    animation: none;
  }
}

/* ---- Hover tilt (opt-in via the \`tilt\` option) ----
   Adapted from Transitions.dev's card tilt: the pointer position (written by
   the core into --crd-tilt-* custom properties) rotates the card in 3D and
   drives a cursor-tracked glare. A faster transition while hovering makes the
   tilt follow the cursor; on leave it eases slowly back to flat. */

.crd--tilt {
  position: relative;
  touch-action: none;
  transform: perspective(1000px) rotateX(var(--crd-tilt-rx, 0deg))
    rotateY(var(--crd-tilt-ry, 0deg));
  transition: transform 1000ms cubic-bezier(0.22, 1, 0.36, 1);
  will-change: transform;
}

.crd--tilt.crd--tilt-hover {
  transition: transform 400ms cubic-bezier(0.22, 1, 0.36, 1);
}

/* Cursor-tracked glare: layered soft circles that add like light (screen
   blend) at the pointer position. Only shown while tilt is on and hovered. */
.crd__glare {
  position: absolute;
  inset: 0;
  border-radius: var(--_crd-radius);
  pointer-events: none;
  opacity: 0;
  z-index: 3;
  mix-blend-mode: screen;
  background:
    radial-gradient(
      circle 95px at var(--crd-tilt-gx, 50%) var(--crd-tilt-gy, 50%),
      rgba(255, 255, 255, 0.48),
      rgba(255, 255, 255, 0.06) 52%,
      rgba(255, 255, 255, 0) 84%
    ),
    radial-gradient(
      circle 200px at var(--crd-tilt-gx, 50%) var(--crd-tilt-gy, 50%),
      rgba(255, 255, 255, 0.22),
      rgba(255, 255, 255, 0.04) 58%,
      rgba(255, 255, 255, 0) 78%
    ),
    radial-gradient(
      circle 360px at var(--crd-tilt-gx, 50%) var(--crd-tilt-gy, 50%),
      rgba(255, 255, 255, 0.1),
      rgba(255, 255, 255, 0) 88%
    );
  transition: opacity 300ms cubic-bezier(0.22, 1, 0.36, 1);
}

.crd--tilt.crd--tilt-hover .crd__glare {
  opacity: 0.32;
}

@media (prefers-reduced-motion: reduce) {
  .crd--tilt {
    transform: none !important;
    transition: none !important;
  }

  .crd__glare {
    display: none;
  }
}

/* The tilt tracks a cursor, so it's a hover-only enhancement: on touch devices
   it's flattened, the glare hidden, and touch-action restored — otherwise the
   pointer-driven tilt fires erratically on tap and its touch-action:none
   swallows scroll gestures over the card. */
@media (hover: none) {
  .crd--tilt {
    transform: none !important;
    transition: none !important;
    touch-action: auto;
  }

  .crd--tilt .crd__glare {
    display: none;
  }
}

.crd__front,
.crd__back {
  position: absolute;
  inset: 0;
  border-radius: var(--_crd-radius);
  background: var(--_crd-bg);
  box-shadow: var(--_crd-shadow);
  backface-visibility: hidden;
  overflow: hidden;
  padding: 6.5%;
  box-sizing: border-box;
}

.crd__back {
  transform: rotateY(180deg);
  padding: 0;
}

/* ---- Front ---- */

.crd__chip {
  width: 15%;
  color: #d4b26a;
}

.crd__chip svg,
.crd__logo svg {
  display: block;
  width: 100%;
  height: auto;
}

.crd__logo {
  position: absolute;
  top: 6.5%;
  right: 6.5%;
  width: 26%;
  color: var(--_crd-color);
}

.crd__number {
  margin-top: 9%;
  font-size: calc(var(--_crd-width) / 17.5);
  letter-spacing: 0.08em;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  text-shadow: 0 1px 1px rgba(0, 0, 0, 0.3);
}

.crd__footer {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 4%;
  margin-top: 8%;
}

.crd__name {
  font-size: calc(var(--_crd-width) / 24);
  text-transform: uppercase;
  letter-spacing: 0.06em;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.crd__name--placeholder {
  opacity: 0.55;
}

.crd__expiry {
  text-align: right;
  flex-shrink: 0;
}

.crd__expiry-label {
  display: block;
  font-size: calc(var(--_crd-width) / 41);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  opacity: 0.65;
}

.crd__expiry-value {
  font-size: calc(var(--_crd-width) / 24);
  font-variant-numeric: tabular-nums;
}

/* ---- Display layout ----
   Presents an existing card (dashboards): expiry and CVC sit on a meta row on
   the front, under the number. Hidden by default; the layout='display' class
   reveals it and hides the form-mode expiry in the footer. */

.crd__meta {
  display: none;
}

.crd--l-display .crd__meta {
  display: flex;
  gap: 9%;
  margin-top: 6%;
}

.crd__meta-item {
  display: inline-flex;
  align-items: baseline;
  gap: 0.5em;
}

.crd__meta-label {
  font-size: calc(var(--_crd-width) / 30);
  letter-spacing: 0.02em;
  opacity: 0.55;
}

.crd__meta-expiry,
.crd__meta-cvc {
  font-size: calc(var(--_crd-width) / 22);
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.05em;
}

.crd--l-display .crd__footer .crd__expiry {
  display: none;
}

.crd--l-display .crd__footer {
  margin-top: 5%;
}

/* Copyable fields: a subtle hover affordance and a transient "Copied" bubble.
   The number/expiry already carry padding + radius from the focus-ring block;
   the meta values get their own so the hover pill wraps them snugly. */
[data-crd-copy] {
  position: relative;
  cursor: pointer;
  border-radius: 6px;
  transition: background 0.15s ease-out;
}

.crd__meta-expiry[data-crd-copy],
.crd__meta-cvc[data-crd-copy] {
  padding: 1px 5px;
  margin: -1px -5px;
}

[data-crd-copy]:hover,
[data-crd-copy]:focus-visible {
  background: rgba(255, 255, 255, 0.14);
  outline: none;
}

/* Shared bubble above the field: 'Click to copy' on hover, 'Copied' after a
   copy. One ::after, its content swapped by state. */
[data-crd-copy]::after {
  content: attr(data-copy-label);
  position: absolute;
  bottom: calc(100% + 6px);
  left: 50%;
  transform: translateX(-50%);
  padding: 0.15em 0.5em;
  border-radius: 5px;
  background: rgba(20, 20, 24, 0.92);
  color: #fff;
  font-size: calc(var(--_crd-width) / 30);
  font-weight: 500;
  letter-spacing: 0.02em;
  white-space: nowrap;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.15s ease-out;
}

[data-crd-copy]:hover::after,
[data-crd-copy]:focus-visible::after {
  opacity: 1;
}

/* The copied state wins over hover (later rule) and fades itself out. */
[data-crd-copy][data-copied]::after {
  content: attr(data-copied-label);
  opacity: 1;
  animation: crd-copied 1.2s ease-out forwards;
}

@keyframes crd-copied {
  0%,
  80% {
    opacity: 1;
  }
  100% {
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  [data-crd-copy]::after {
    transition: none;
  }
  [data-crd-copy][data-copied]::after {
    animation: none;
  }
}

/* ---- Focus ring ----
   A single ring element travels between the focused sections, sliding and
   resizing with a spring — the core keeps its transform/size in sync. */

.crd__number,
.crd__name,
.crd__expiry {
  border-radius: 6px;
  padding: 2px 6px;
  margin-left: -6px;
}

.crd__ring {
  position: absolute;
  top: 0;
  left: 0;
  width: 0;
  height: 0;
  border-radius: 8px;
  box-shadow: 0 0 0 1.5px rgba(255, 255, 255, 0.7);
  opacity: 0;
  pointer-events: none;
  transition:
    transform 0.4s cubic-bezier(0.3, 1.35, 0.45, 1),
    width 0.4s cubic-bezier(0.3, 1.35, 0.45, 1),
    height 0.4s cubic-bezier(0.3, 1.35, 0.45, 1),
    opacity 0.18s ease;
}

.crd__ring--on {
  opacity: 1;
}

/* Applied for one frame when the ring (re)appears, so it materializes on the
   new section instead of sliding in from a stale position. */
.crd__ring--instant {
  transition: opacity 0.18s ease;
}

@media (prefers-reduced-motion: reduce) {
  .crd__ring {
    transition: opacity 0.18s ease;
  }
}

/* ---- Back ---- */

.crd__stripe {
  margin-top: 8%;
  height: 18%;
  background: rgba(0, 0, 0, 0.55);
}

.crd__signature {
  margin: 6% 6.5% 0;
  height: 16%;
  border-radius: 5px;
  background: repeating-linear-gradient(
    0deg,
    rgba(255, 255, 255, 0.85),
    rgba(255, 255, 255, 0.85) 3px,
    rgba(220, 220, 220, 0.85) 3px,
    rgba(220, 220, 220, 0.85) 6px
  );
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding: 0 3%;
  box-sizing: border-box;
}

.crd__cvc {
  color: #333;
  font-size: calc(var(--_crd-width) / 26);
  font-style: italic;
  letter-spacing: 0.15em;
  font-variant-numeric: tabular-nums;
}

/* The back has no traveling ring, so CVC focus highlights the signature
   strip itself — same stroke as the front ring. */
.crd__signature {
  transition: box-shadow 0.18s ease;
}

.crd--focus-cvc .crd__signature {
  box-shadow: 0 0 0 1.5px rgba(255, 255, 255, 0.7);
}

.crd__logo--back {
  top: auto;
  bottom: 6.5%;
  width: 20%;
  opacity: 0.85;
}
`,T=e();function E({number:e=``,name:t=``,expiry:n=``,cvc:i=``,focused:a=null,variant:o=`sunset`,tilt:s=!1,brand:c,last4:l=``,layout:u=`form`,copyable:d=!1,classNames:f,placeholders:p,locale:m,logos:h,onBrandChange:g,onCopy:_,className:v}){let y=(0,r.useRef)(null),b=(0,r.useRef)(null),x=(0,r.useRef)(null),S=(0,r.useRef)(g);S.current=g;let E=(0,r.useRef)(_);E.current=_;let D=(0,r.useRef)({placeholders:p,locale:m,logos:h,onCopy:(e,t)=>E.current?.(e,t)});return(0,r.useEffect)(()=>{let e=y.current;if(!e)return;let t=C(e,D.current);return b.current=t,()=>{b.current=null,t.destroy()}},[]),(0,r.useEffect)(()=>{let r=b.current;if(!r)return;let p=[v,f?.root].filter(Boolean).join(` `);r.update({number:e,name:t,expiry:n,cvc:i,focused:a,variant:o,tilt:s,brand:c,last4:l,layout:u,copyable:d,classNames:p?{...f,root:p}:f}),r.brand!==x.current&&(x.current=r.brand,S.current?.(r.brand))},[e,t,n,i,a,o,s,c,l,u,d,f,v]),(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(`style`,{children:w}),(0,T.jsx)(`div`,{ref:y})]})}var D=[`4242 4242 4242 4242`,`5555 5555 5555 4444`,`3782 822463 10005`];function O(){let[e,t]=(0,r.useState)(0),[n,i]=(0,r.useState)(!1);return(0,T.jsxs)(`div`,{className:`flex flex-col items-center gap-3`,children:[(0,T.jsx)(E,{number:D[e],name:`Chloe Keywell`,expiry:`09/29`,cvc:`123`,focused:n?`cvc`:null,variant:`sunset`,tilt:!0,className:`[--crd-width:240px]`}),(0,T.jsxs)(`div`,{className:`flex gap-2 text-xs`,children:[(0,T.jsx)(`button`,{type:`button`,onClick:()=>t((e+1)%D.length),className:`rounded-full border border-border px-3 py-1 text-foreground hover:bg-muted`,children:`Next brand`}),(0,T.jsx)(`button`,{type:`button`,onClick:()=>i(e=>!e),className:`rounded-full border border-border px-3 py-1 text-foreground hover:bg-muted`,children:`Flip`})]})]})}export{O as default};