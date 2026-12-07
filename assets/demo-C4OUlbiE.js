import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";import{$ as i,Dt as a,G as o,L as s,M as c,N as l,O as u,Ot as d,R as f,Tt as p,U as m,W as h,_t as g,at as _,c as v,et as y,f as b,h as x,i as S,kt as ee,l as C,lt as te,m as w,mt as T,ot as E,p as D,pt as O,r as ne,rt as k,tt as re,u as A,w as j,z as M}from"./three.module-Cgn1SRv3.js";var N=t(n(),1);function P(e){let t=globalThis.window,n=globalThis.document,r=[],N=[],P=new Set,F=new Set,I=[],L=!0,R=!1;function z(e){if(R)return 0;if(!L)return I.push(e),0;let n=t.requestAnimationFrame(function(t){F.delete(n),R||e(t)});return F.add(n),n}function B(e,n){let r=t.setTimeout(function(){P.delete(r),R||e()},n);return P.add(r),r}let V={THREE:S,get innerWidth(){return Math.max(1,e.clientWidth)},get innerHeight(){return Math.max(1,e.clientHeight)},get devicePixelRatio(){return t.devicePixelRatio},matchMedia(e){return t.matchMedia(e)},addEventListener(e,n,i){e===`resize`?N.push(n):(t.addEventListener(e,n,i),r.push([t,e,n,i]))},removeEventListener(e,n,r){t.removeEventListener(e,n,r)}};function H(){let t=e.clientWidth;return t<=900&&e.clientHeight>t*.75}let U={get matches(){return H()},addEventListener(){},removeEventListener(){}};V.matchMedia=function(e){return e===`(max-width: 900px)`?U:t.matchMedia(e)};let W={getElementById(t){return t===`scene`?e.querySelector(`[data-sylva-scene]`):t===`hero`?e:t===`stage`?e.querySelector(`[data-sylva-stage]`):null},querySelector(t){return e.querySelector(t)},querySelectorAll(t){return e.querySelectorAll(t)},createElement(e){return n.createElement(e)},createTextNode(e){return n.createTextNode(e)},addEventListener(e,t,i){e!==`visibilitychange`&&(n.addEventListener(e,t,i),r.push([n,e,t,i]))},get hidden(){return n.hidden},get body(){return e},get fonts(){return n.fonts},get activeElement(){return n.activeElement}},ie=t.location,ae={};function oe(){let t=Math.max(1,e.clientWidth),n=H(),r=n?t/760:Math.min(t,1900)/1600,i=e.querySelector(`[data-sylva-stage]`),a=e.querySelector(`[data-sylva-floor]`);e.style.setProperty(`--u`,r+`px`),i&&Object.assign(i.style,n?{position:`relative`,left:`auto`,top:`auto`,margin:`0`,width:`100%`,height:1625*r+`px`}:{position:`absolute`,left:`50%`,top:`50%`,margin:-440*r+`px 0 0 `+-800*r+`px`,width:1600*r+`px`,height:880*r+`px`}),a&&(a.style.background=n?`radial-gradient(90% 30% at 50% 74%, rgba(238,243,231,.40) 0%, rgba(238,243,231,.14) 46%, rgba(238,243,231,0) 82%), linear-gradient(180deg, rgba(238,243,231,0) 62%, rgba(238,243,231,.05) 100%)`:`radial-gradient(72% 44% at 50% 117%, rgba(238,243,231,.50) 0%, rgba(238,243,231,.21) 42%, rgba(238,243,231,.04) 72%, rgba(238,243,231,0) 88%), linear-gradient(180deg, rgba(238,243,231,0) 54%, rgba(238,243,231,.03) 78%, rgba(238,243,231,.085) 100%)`)}oe();var G=V.matchMedia(`(prefers-reduced-motion: reduce)`).matches,se=`.dock,.headline,.lede,.pill,.play-wrap,.stat--a,.stat--b,.card--about,.knob-float,.card--stove,.scroll`,ce={x:0,y:0},K={x:0,y:0},le=W.getElementById(`hero`),ue=null,de=null,fe=!1,pe=!1;function me(){fe||(fe=!0,(function e(){z(e),ge()})())}var he=0;function ge(){var e=performance.now(),t=he?Math.min((e-he)/1e3,.05):.016;if(he=e,et(t),tt(t),Xe=!1,pe){K.x+=(ce.x-K.x)*.055,K.y+=(ce.y-K.y)*.055;var n=Math.round(K.x*1e3)/1e3,r=Math.round(K.y*1e3)/1e3;(n!==ue||r!==de)&&(ue=n,de=r,le.style.setProperty(`--px`,n),le.style.setProperty(`--py`,r))}Ee&&Be&&Bn()}function _e(){if(me(),!(G||pe)){pe=!0;for(var e=W.querySelectorAll(se),t=0;t<e.length;t++)e[t].classList.add(`par`);V.addEventListener(`pointermove`,function(e){if(e.pointerType!==`touch`){ce.x=e.clientX/V.innerWidth*2-1,ce.y=e.clientY/V.innerHeight*2-1;var t=ye.getBoundingClientRect();it.x=(e.clientX-t.left)/t.width*2-1,it.y=-((e.clientY-t.top)/t.height)*2+1}},{passive:!0}),V.addEventListener(`pointerleave`,function(){ce.x=ce.y=0,it.x=10})}}var ve=W.getElementById(`scene`),ye=W.getElementById(`hero`),be=W.getElementById(`stage`),xe=V.matchMedia(`(max-width: 900px)`),Se={w:1900,left:-180,top:306,aspect:2800/1377},Ce={w:1120,left:-290,top:555,aspect:2800/1377},we={w:1150,left:-40,top:320,aspect:1600/757,z:-260},Te={w:780,left:-110,top:600,aspect:1600/757,z:-260},Ee,q,J,De,Oe,ke,Ae,je,Me=1,Ne=1,Pe=1400,Fe=null,Ie=!1,Le=0,Re=3e3,ze=3.4,Be=null,Ve=!1,He=12,Ue=1450,We=!1;function Ge(){if(!(G||We)){We=!0;for(var e=W.querySelectorAll(`.portal`),t=0;t<e.length;t++)Ke(e[t])}}function Ke(e){var t=e.querySelector(`img`),n=e.querySelector(`.pixel-reveal`),r=e.querySelector(`.portal-media`);if(!t||!n||!r)return;var i=parseFloat(e.getAttribute(`data-delay`))||1080;function a(){B(function(){var e=n.getBoundingClientRect();if(!e.width||!e.height)return;var i=Math.min(V.devicePixelRatio||1,2);n.width=Math.max(1,Math.round(e.width*i)),n.height=Math.max(1,Math.round(e.height*i));var a=n.getContext(`2d`);a.setTransform(i,0,0,i,0,0);var o=52,s=Math.max(18,Math.round(o*e.height/e.width)),c=W.createElement(`canvas`);c.width=o,c.height=s;var l=c.getContext(`2d`,{willReadFrequently:!0}),u=null;try{l.drawImage(t,0,0,o,s),u=l.getImageData(0,0,o,s).data}catch{}var d=-r.offsetLeft,f=r.offsetWidth,p=e.width;n.style.opacity=`1`;var m=performance.now();function h(t){var r=Math.min(1,(t-m)/Ue),i=(Math.floor(r*He)/He*f-d)/p,c=r<.88?1:(1-r)/.12;a.clearRect(0,0,e.width,e.height);for(var l=0;l<s;l++)for(var g=0;g<o;g++){var _=(g+.5)/o-i;if(!(_<-.16||_>.16)){var v=1-Math.abs(_)/.16,y=.68+.32*Math.sin(g*2.71+l*1.93+r*26),b=Math.max(0,v*y*c);if(!(b<.08)){var x=220,S=238,ee=202;if(u){var C=(l*o+g)*4;x=Math.min(255,u[C]*1.18+20),S=Math.min(255,u[C+1]*1.18+24),ee=Math.min(255,u[C+2]*1.12+14)}var te=(g+.5)*e.width/o,w=(l+.5)*e.height/s,T=(1-v)*5;te+=Math.sin(l*3.17+g)*T,w+=Math.cos(g*2.41-l)*T;var E=(.55+v*1.25)*Math.max(.75,p/300);a.fillStyle=`rgba(`+Math.round(x)+`,`+Math.round(S)+`,`+Math.round(ee)+`,`+b*.92+`)`,a.beginPath(),a.arc(te,w,E,0,Math.PI*2),a.fill()}}}r<1?z(h):(a.clearRect(0,0,e.width,e.height),n.style.opacity=`0`)}z(h)},i)}t.complete&&t.naturalWidth?a():t.addEventListener(`load`,a,{once:!0})}var Y={root:null,items:[],on:!1,live:!1,key:!1,dirty:!1,u:1},X={items:[],on:!1,dirty:!1},qe=0,Je=0,Ye=!1,Xe=!1;function Ze(){return!G&&V.matchMedia(`(hover:hover) and (pointer:fine)`).matches}function Qe(){if(Y.root){Y.on=Ze(),Y.u=be.getBoundingClientRect().width/(xe.matches?760:1600);for(var e=0;e<Y.items.length;e++){var t=Y.items[e];t.el.style.width=t.el.style.height=t.el.style.transform=``,t.el.dataset.near=`false`,t.v=t.vel=t.target=0}for(e=0;e<Y.items.length;e++){var n=Y.items[e].el.getBoundingClientRect();Y.items[e].w=n.width,Y.items[e].h=n.height}Y.live=!1,Y.dirty=!0,Xe=Ye}}function $e(){Y.live=!1,Y.dirty=!0;for(var e=0;e<Y.items.length;e++)Y.items[e].target=0,Y.items[e].el.dataset.near=`false`}function et(e){if(Y.root&&Y.on){if(Ye&&Xe&&!Y.key){var t=Y.root.getBoundingClientRect();if(qe>t.left-48&&qe<t.right+48&&Je>t.top-44&&Je<t.bottom+104){for(var n=0;n<Y.items.length;n++){var r=Y.items[n],i=r.el.getBoundingClientRect(),a=ot(1-Math.abs(qe-(i.left+i.width*.5))/(128*Y.u));r.target=a*a*(3-2*a),r.el.dataset.near=r.target>.08?`true`:`false`}Y.live=!0,Y.dirty=!0}else Y.live&&$e()}if(Y.dirty){var o=!1;for(n=0;n<Y.items.length;n++){r=Y.items[n],r.vel+=(r.target-r.v)*190*e,r.vel*=Math.exp(-23*e),r.v+=r.vel*e,Math.abs(r.target-r.v)<.001&&Math.abs(r.vel)<.004?(r.v=r.target,r.vel=0):o=!0;var s=Math.min(Math.max(r.v,0),1.08),c=r.el.classList.contains(`dock-mark`),l=c?14*Y.u:Math.min(18*Y.u,r.w*.24),u=c?14*Y.u:16*Y.u;r.el.style.width=(r.w+l*s).toFixed(2)+`px`,r.el.style.height=(r.h+u*s).toFixed(2)+`px`,r.el.style.transform=`translateY(`+(s*3.5*Y.u).toFixed(2)+`px)`}o||(Y.dirty=!1)}}}function tt(e){if(X.on){if(Ye&&Xe){for(var t=0;t<X.items.length;t++){var n=X.items[t],r=n.el.getBoundingClientRect(),i=r.left+r.width*.5,a=r.top+r.height*.5,o=Math.max(r.left-qe,0,qe-r.right),s=Math.max(r.top-Je,0,Je-r.bottom),c=Math.sqrt(o*o+s*s);n.tAng=c===0?Math.atan2(2/Math.max(r.height,1),-2/Math.max(r.width,1))+(qe-i)/Math.max(r.width*.5,1)*.3+(a-Je)/Math.max(r.height*.5,1)*.15:Math.atan2(a-Je,qe-i);var l=ot(1-c/(n.reach*Y.u));n.tBr=Math.max(l*l*(3-2*l),n.focused?.9:0)}X.dirty=!0}if(X.dirty){var u=!1;for(t=0;t<X.items.length;t++){n=X.items[t];var d=(n.tAng-n.ang+Math.PI*3)%(Math.PI*2)-Math.PI;n.ang+=d*(1-Math.exp(-e*8)),n.br+=(n.tBr-n.br)*(1-Math.exp(-e*9)),Math.abs(d)<.001&&Math.abs(n.tBr-n.br)<.002?(n.ang=n.tAng,n.br=n.tBr):u=!0,n.el.style.setProperty(`--spec-angle`,n.ang.toFixed(4)+`rad`),n.el.style.setProperty(`--spec-bright`,(ot(n.br)*.92).toFixed(3))}u||(X.dirty=!1)}}}function nt(){var e=W.querySelector(`.dock`);if(e){Y.root=e,Y.items=[].map.call(e.querySelectorAll(`[data-dock]`),function(e){return{el:e,w:0,h:0,v:0,vel:0,target:0}}),X.items=[].map.call(W.querySelectorAll(`[data-spec]`),function(e){return{el:e,ang:2.4,tAng:2.4,br:0,tBr:0,focused:!1,reach:e.classList.contains(`dock`)?250:185}}),X.on=Ze(),Qe(),W.fonts&&W.fonts.ready&&W.fonts.ready.then(Qe),V.addEventListener(`resize`,Qe),V.addEventListener(`pointermove`,function(e){e.pointerType!==`touch`&&(qe=e.clientX,Je=e.clientY,Ye=!0,Xe=!0,Y.key=!1,Y.dirty=X.dirty=!0)},{passive:!0}),V.addEventListener(`pointerleave`,function(){Ye=!1,$e();for(var e=0;e<X.items.length;e++)X.items[e].tBr=X.items[e].focused?.9:0;X.dirty=!0}),e.addEventListener(`focusin`,function(e){var t=e.target.closest(`[data-dock]`);if(t&&Y.on){var n=Y.items.map(function(e){return e.el}).indexOf(t);Y.items.forEach(function(e,t){e.target=t===n?1:Math.abs(t-n)===1?.24:0,e.el.dataset.near=e.target>.08?`true`:`false`}),Y.live=!1,Y.key=!0,Y.dirty=!0}}),e.addEventListener(`focusout`,function(){z(function(){e.contains(W.activeElement)||(Y.key=!1,$e())})});for(var t=0;t<X.items.length;t++)(function(e){e.el.addEventListener(`focusin`,function(){e.focused=!0,X.dirty=!0}),e.el.addEventListener(`focusout`,function(){e.focused=!1,X.dirty=!0})})(X.items[t]);e.addEventListener(`click`,function(e){var t=e.target.closest(`[data-dock]`);if(t){if(e.preventDefault(),!t.classList.contains(`dock-mark`)){for(var n=0;n<Y.items.length;n++)Y.items[n].el.classList.remove(`is-active`);t.classList.add(`is-active`)}Tn(e.clientX,e.clientY)}})}}function rt(){Ve||(Ve=!0,W.body.offsetHeight,W.body.classList.add(`is-ready`),_e(),Ge(),nt(),B(function(){W.body.classList.add(`intro-done`)},G?0:2900))}var it={x:10,y:10};if(!V.THREE){rt();return}var Z=(function(){var e=0x3f9a1c7b;return function(){e|=0,e=e+0x6d2b79f5|0;var t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}})();function Q(e,t){return e+(t-e)*Z()}function at(e,t,n){var r=Math.min(Math.max((n-e)/(t-e),0),1);return r*r*(3-2*r)}function ot(e){return e<0?0:e>1?1:e}function st(e,t){var n=Math.imul(e|0,374761393)+Math.imul(t|0,668265263);return n=Math.imul(n^n>>>13,0x4bf19f61),((n^n>>>16)>>>0)/4294967296}function ct(e,t){var n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=st(n,r),l=st(n+1,r),u=st(n,r+1),d=st(n+1,r+1),f=c+(l-c)*o;return f+(u+(d-u)*o-f)*s}function lt(e,t){for(var n=0,r=.5,i,a,o=0;o<4;o++)n+=r*ct(e,t),i=.8*e+.6*t,a=-.6*e+.8*t,e=i*2.07+3.1,t=a*2.07-1.7,r*=.5;return n/.9375}var ut=new d(0,1,0),$=Math.PI*2,dt=10;function ft(e){var t=dt/e;return function(e,n,r){return new d((e-.5)*dt,(.5-n)*t,r||0)}}function pt(e,t){for(var n=[],r=[],i=[],a=0;a<=t;a++)n.push(e.getPointAt(a/t)),r.push(e.getTangentAt(a/t).normalize());var o=Math.abs(r[0].y)<.9?ut:new d(1,0,0);for(i.push(new d().crossVectors(r[0],o).normalize()),a=1;a<=t;a++){var s=new d().crossVectors(r[a-1],r[a]),c=i[a-1].clone();s.lengthSq()>1e-12&&(s.normalize(),c.applyAxisAngle(s,Math.acos(Math.min(1,Math.max(-1,r[a-1].dot(r[a])))))),i.push(c.normalize())}return{pts:n,tans:r,nrms:i}}function mt(e,t,n){var r=t.y+t.z*(.1+.42*n)-t.x*(.05+.45*n),i=lt(e.x*2.3+4.4,e.z*2.3-e.y*1.9)-.5,a=lt(e.x*.95+21,e.z*.95-e.y*.8)-.5,o=lt(e.x*.52+9.3,e.z*.52+e.y*.44);return at(.16,.7,r+i*.4+a*.52)*at(.1,.5,o)}function ht(e){return .66+.48*lt(e.x*2.4-2.2,e.z*2.4+e.y*2)+.18*lt(e.x*7.3+5.1,e.z*7.3-e.y*4.4)-.09}function gt(e){return function(t){var n=ot(t)*(e.length-1),r=Math.min(e.length-2,Math.floor(n));return e[r]+(e[r+1]-e[r])*(n-r)}}function _t(e,t,n){var r=t.map(function(t){return e(t[0],t[1],t[2])}),i=new b(r,!1,`centripetal`,.5),a=n.rw,o=n.moss;if(n.rt){var s=gt(n.rt);a=function(e){return s(e)*.52*Dt(e,.05,.024)},o=function(e){return s(e)*.88}}return{curve:i,segs:n.segs,radial:n.radial,rw:a,moss:o,blade:n.blade||function(e){return o(e)*.055+.014},sink:n.sink||0,vScale:n.vScale,fr:pt(i,n.segs),len:i.getLength()}}var vt=new d,yt=new d,bt=new d,xt=new d;function St(e,t){var n=ot(t)*e.segs,r=Math.min(e.segs-1,Math.floor(n)),i=n-r;vt.copy(e.fr.pts[r]).lerp(e.fr.pts[r+1],i),e.sink&&(vt.y-=e.moss(t)*e.sink),yt.copy(e.fr.tans[r]).lerp(e.fr.tans[r+1],i).normalize(),bt.copy(e.fr.nrms[r]).lerp(e.fr.nrms[r+1],i),bt.addScaledVector(yt,-bt.dot(yt)).normalize(),xt.crossVectors(yt,bt).normalize()}function Ct(e,t,n,r,i){St(e,t);var a=Math.min(1,Math.abs(yt.y)*1.15),o=Math.cos(n),s=Math.sin(n);i.set(bt.x*o+xt.x*s,bt.y*o+xt.y*s,bt.z*o+xt.z*s).normalize();var c=e.rw(t);r.copy(vt).addScaledVector(i,c);var l=mt(r,i,a),u=c+e.moss(t)*l*ht(r);return r.copy(vt).addScaledVector(i,u),l}function wt(e,t){for(var n=e.segs,r=e.radial,i=t.pos.length/3,a=new Float32Array((n+1)*(r+1)*3),o=new Float32Array((n+1)*(r+1)*3),s=new Float32Array((n+1)*(r+1)),c=new d,l=new d,u=0,f,p;u<=n;u++)for(f=0;f<=r;f++){var m=Ct(e,u/n,f/r*$,c,l);p=(u*(r+1)+f)*3,a[p]=c.x,a[p+1]=c.y,a[p+2]=c.z,s[u*(r+1)+f]=m}var h=new d,g=new d,_=new d,v=new d;function y(e,t,i){e=Math.min(n,Math.max(0,e)),t=(t+r)%r;var o=(e*(r+1)+t)*3;return i.set(a[o],a[o+1],a[o+2])}for(u=0;u<=n;u++)for(f=0;f<=r;f++)y(u+1,f,h),y(u-1,f,g),_.subVectors(h,g),y(u,f+1,h),y(u,f-1,g),v.subVectors(h,g),l.crossVectors(v,_),l.lengthSq()<1e-12?Ct(e,u/n,f/r*$,c,l):l.normalize(),p=(u*(r+1)+f)*3,t.pos.push(a[p],a[p+1],a[p+2]),t.nor.push(l.x,l.y,l.z),t.inf.push(1-Math.abs(f/r*2-1),u/n*e.vScale,s[u*(r+1)+f]),o[p]=l.x,o[p+1]=l.y,o[p+2]=l.z;for(u=0;u<n;u++)for(f=0;f<r;f++){var b=i+u*(r+1)+f,x=b+r+1;t.idx.push(b,x,b+1,x,x+1,b+1)}e.grid=a,e.gnrm=o,e.gcaps=s,e.S=n,e.R=r}function Tt(e,t,n){var r=e.S,i=e.R,a=e.grid,o=e.gnrm,s=e.gcaps;if(!a)return 0;for(var c=r*i,l=new Float64Array(c),u=0,d,f,p,m,h,g,_,v,y,b=0,x;b<r;b++)for(x=0;x<i;x++){var S=(b*(i+1)+x)*3,ee=S+3,C=((b+1)*(i+1)+x)*3;d=a[ee]-a[S],f=a[ee+1]-a[S+1],p=a[ee+2]-a[S+2],m=a[C]-a[S],h=a[C+1]-a[S+1],g=a[C+2]-a[S+2],_=f*g-p*h,v=p*m-d*g,y=d*h-f*m;var te=Math.sqrt(_*_+v*v+y*y),w=.25*(s[b*(i+1)+x]+s[b*(i+1)+x+1]+s[(b+1)*(i+1)+x]+s[(b+1)*(i+1)+x+1]);u+=te*w*w,l[b*i+x]=u}if(u<=0)return 0;for(var T=0,E=0;E<t;E++){for(var D=Z()*u,O=0,ne=c-1;O<ne;){var k=O+ne>>1;l[k]<D?O=k+1:ne=k}b=O/i|0,x=O-b*i;var re=Z(),A=Z(),j=b*(i+1)+x,M=j+1,N=j+i+1,P=N+1,F=(1-re)*(1-A),I=re*(1-A),L=(1-re)*A,R=re*A,z=s[j]*F+s[M]*I+s[N]*L+s[P]*R;if(!(z<.05)){var B=j*3,V=M*3,H=N*3,U=P*3,W=a[B]*F+a[V]*I+a[H]*L+a[U]*R,ie=a[B+1]*F+a[V+1]*I+a[H+1]*L+a[U+1]*R,ae=a[B+2]*F+a[V+2]*I+a[H+2]*L+a[U+2]*R,oe=o[B]*F+o[V]*I+o[H]*L+o[U]*R,G=o[B+1]*F+o[V+1]*I+o[H+1]*L+o[U+1]*R,se=o[B+2]*F+o[V+2]*I+o[H+2]*L+o[U+2]*R,ce=Math.sqrt(oe*oe+G*G+se*se)||1;n.off.push(W,ie,ae),n.nrm.push(oe/ce,G/ce,se/ce);var K=Z()<.06?Q(1.4,1.9):1;n.rnd.push(Z()*$,e.blade((b+A)/r)*(.45+.6*z)*(.58+.5*Z())*K,(Z()-.5)*1.15,Z()),n.aux.push(lt(W*.85+17,ae*.85-ie*.7)*.62+lt(W*5.6-3.3,ae*5.6+ie*2.1)*.38),T++}}return T}function Et(e,t,n,r,i,a){var o=new d().crossVectors(n,ut);o.lengthSq()<1e-6&&o.set(1,0,0),o.normalize();var s=new d().crossVectors(o,n).normalize(),c=a===0?Q(.1,.46):Q(-.34,.42),l=Q(-.26,.26);function u(e,i,a){return t.clone().addScaledVector(n,r*e).addScaledVector(s,r*i).addScaledVector(o,r*a)}var f=[t.clone(),u(.32,c*.3,l*.7),u(.68,c*.85,l*.24),u(1,c,l*.44)],p=new b(f,!1,`centripetal`,.5),m=i*.52,h={curve:p,segs:a===0?16:11,radial:a===0?9:7,rw:function(e){return(i+(m-i)*e)*(1-.86*at(.9,1,e))},moss:function(e){return(i+(m-i)*e)*.95*(1-.55*e)},blade:function(e){return(i+(m-i)*e)*.3*(1-.55*e)+.035},vScale:r*7};if(h.fr=pt(p,h.segs),h.len=p.getLength(),e.push(h),!(a>=1))for(var g=Math.round(Q(1,2)),_=0;_<g;_++){var v=.34+_/Math.max(g,1)*.5+Q(-.06,.06),y=p.getPointAt(Math.min(v,.98)),x=p.getTangentAt(Math.min(v,.98)).normalize(),S=new d().crossVectors(x,ut);S.lengthSq()<1e-6&&S.set(1,0,0),S.normalize().applyAxisAngle(x,Z()*$),Et(e,y,x.clone().applyAxisAngle(S,Q(.45,1.05)).addScaledVector(ut,.16).normalize(),r*Q(.5,.74),(i+(m-i)*v)*Q(.58,.78),a+1)}}var Dt=function(e,t,n){return 1+t*Math.sin(e*23+1.3)+n*Math.sin(e*57+.4)+n*.5*Math.sin(e*103+2.2)};function Ot(){var e=ft(Se.aspect),t=[];t.push(_t(e,[[-.075,.845,-.62],[0,.79,-.38],[.107,.695,.04],[.196,.588,.28],[.25,.566,.34],[.304,.603,.22],[.411,.733,-.1],[.5,.779,-.28],[.585,.742,-.05],[.696,.661,.2],[.75,.672,.14],[.85,.64,-.08],[.93,.626,-.3],[1.03,.634,-.55],[1.09,.638,-.7]],{segs:300,radial:26,vScale:30,rt:[.575,.59,.63,.68,.695,.615,.58,.48,.55,.55,.52],sink:.5}));var n=gt([.3,.28,.26,.25,.24,.23,.22]),r=gt([.24,.24,.23,.22,.21,.2,.19]);t.push(_t(e,[[.532,.86,.2],[.572,.7,.28],[.612,.54,.34],[.652,.39,.33],[.69,.263,.26],[.722,.18,.15],[.752,.163,.02]],{segs:130,radial:20,vScale:22,rw:function(e){return n(e)*Dt(e,.05,.022)},moss:r}));var i=gt([.23,.25,.27,.3,.33,.36,.4]),a=gt([.19,.2,.21,.22,.24,.25,.26]);return t.push(_t(e,[[.706,.176,-.02],[.74,.158,.02],[.772,.245,-.08],[.797,.4,-.18],[.816,.57,-.22],[.836,.76,-.18],[.858,.95,-.08],[.888,1.18,.04]],{segs:150,radial:20,vScale:22,rw:function(e){return i(e)*Dt(e,.05,.022)},moss:a})),t}function kt(){return[_t(ft(we.aspect),[[-.06,.88,-.35],[.1,.762,-.05],[.21,.698,.22],[.3,.57,.3],[.41,.467,.18],[.5,.5,-.05],[.6,.622,-.22],[.72,.748,-.26],[.8,.788,-.08],[.9,.66,.14],[.99,.454,.28]],{segs:220,radial:20,vScale:26,rt:[.76,.9,.9,.96,.925,.95,1.02,1.02,.99,1.1,1.3],sink:.5})]}var At=`uniform vec3 uKeyDir, uKeyCol, uFillDir, uFillCol, uAmbCol, uHazeCol;
uniform float uHaze, uFog, uMaskOn, uHazeLift;
uniform vec4 uMask;
vec3 litSurface(vec3 N, vec3 albedo, float ao){
  float k = max(dot(N, uKeyDir), 0.0);
  float f = max(dot(N, uFillDir), 0.0);
  float sky = 0.5 + 0.5 * N.y;
  return albedo * (uKeyCol * (0.09 + 1.05 * k) + uFillCol * (0.04 + 0.34 * f) + uAmbCol * (0.35 + 0.65 * sky)) * ao;
}
vec3 aerial(vec3 c, float h){
  float amt = clamp(uFog + uHaze * smoothstep(0.05, 0.95, h), 0.0, 1.0);
  float gain = smoothstep(0.003, 0.075, dot(c, vec3(0.30, 0.59, 0.11)));
  return mix(c, uHazeCol, amt * mix(uHazeLift, 1.0, gain));
}
uniform vec3 uScanO;
uniform float uScanR, uScanOn;
bool unscanned(vec3 w, float lag){
  if (uScanOn < 0.5) return false;
  float wob = sin(w.y * 0.011 + w.x * 0.007) * 36.0 + sin(w.z * 0.021 + w.y * 0.013) * 17.0;
  return distance(w, uScanO) > uScanR - lag + wob;
}
float maskAt(vec3 lp, float boxH){
  if (uMaskOn < 0.5) return 1.0;
  float e = 1.0 - smoothstep(uMask.x, uMask.y, lp.x);
  float l = smoothstep(uMask.z, uMask.w, lp.y / boxH + 0.5);
  return clamp(e * l, 0.0, 1.0);
}`,jt=`vec2 hash22(vec2 p){
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
}
float gnoise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(dot(hash22(i + vec2(0,0)), f - vec2(0,0)),
                 dot(hash22(i + vec2(1,0)), f - vec2(1,0)), u.x),
             mix(dot(hash22(i + vec2(0,1)), f - vec2(0,1)),
                 dot(hash22(i + vec2(1,1)), f - vec2(1,1)), u.x), u.y);
}
const mat2 ROT = mat2(0.80, 0.60, -0.60, 0.80);
float gfbm(vec2 p){ float a = 0.5, s = 0.0; for (int i = 0; i < 5; i++){ s += a * gnoise(p); p = ROT * p * 2.03; a *= 0.5; } return s; }
float ridged(vec2 p){ float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++){ s += a * (1.0 - abs(gnoise(p) * 2.0)); p = ROT * p * 2.11; a *= 0.5; } return s; }`,Mt=`uniform float uTime;
uniform float uWind;
vec3 windOffset(vec3 p){
  float ph = p.x * 0.42 + p.y * 0.30 + p.z * 0.70;
  float a = 0.030 * uWind;
  return vec3((sin(uTime * 0.58 + ph) + 0.45 * sin(uTime * 1.37 + ph * 2.3)) * a,
              sin(uTime * 0.79 + ph * 1.7) * a * 0.42,
              sin(uTime * 0.51 + ph * 0.9) * a * 0.55);
}`;function Nt(e){return new T({uniforms:e.uniforms,extensions:{derivatives:!0},vertexShader:Mt+`attribute vec3 inf;
varying vec3 vN; varying vec3 vW; varying vec3 vInf; varying float vH; varying vec3 vL;
uniform float uBoxH;
void main(){
  vInf = inf;
  vN = normalize(normal);
  vec3 p = position + windOffset(position) * (0.35 + 0.65 * inf.z);
  vL = p;
  vH = clamp(p.y / uBoxH + 0.5, 0.0, 1.0);
  vec4 wp = modelMatrix * vec4(p, 1.0);
  vW = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,fragmentShader:jt+At+`precision highp float;
uniform float uAlpha; uniform float uBoxH;
varying vec3 vN; varying vec3 vW; varying vec3 vInf; varying float vH; varying vec3 vL;
vec2 barkDomain(vec2 uv){ return vec2(uv.x * 7.0, uv.y * 0.62); }
float barkHeight(vec2 uv){
  vec2 q = barkDomain(uv);
  vec2 w = vec2(gfbm(q * 0.5), gfbm(q * 0.5 + 9.1));
  vec2 p = q + w * 0.60;
  float ridge = ridged(p);
  float plate = smoothstep(-0.25, 0.45, gfbm(q * 0.34));
  float crack = smoothstep(0.30, 0.86, ridged(p * 1.9 + 4.0));
  float fine  = gfbm(p * 5.5) * 0.5 + 0.5;
  return (ridge - 0.5) * 1.85 * mix(0.35, 1.0, plate) - crack * 0.42 + fine * 0.20;
}
vec3 bumped(vec3 N, vec3 p, float h, float k){
  vec3 dpx = dFdx(p), dpy = dFdy(p);
  float dhx = dFdx(h) * k, dhy = dFdy(h) * k;
  vec3 r1 = cross(dpy, N), r2 = cross(N, dpx);
  float det = dot(dpx, r1);
  vec3 grad = sign(det) * (dhx * r1 + dhy * r2);
  return normalize(abs(det) * N - grad);
}
void main(){
  if (unscanned(vW, 520.0)) discard;
  vec2 uv = vInf.xy;
  float cap = vInf.z;
  float m = smoothstep(0.05, 0.42, cap);
  vec3 N = normalize(vN);
  float h = barkHeight(uv);
  N = bumped(N, vW, h, mix(0.26, 0.06, m));
  vec2 q = barkDomain(uv);
  float grain  = gfbm(q * 1.25) * 0.5 + 0.5;
  float mottle = gfbm(q * 0.28 + 21.0) * 0.5 + 0.5;
  float crack  = smoothstep(0.30, 0.86, ridged(q * 1.9 + 4.0));
  vec3 silver = mix(vec3(0.020, 0.019, 0.018), vec3(0.290, 0.283, 0.264), grain);
  vec3 umber  = mix(vec3(0.024, 0.019, 0.016), vec3(0.175, 0.140, 0.110), grain);
  vec3 wood   = mix(silver, umber, mottle * 0.78);
  wood *= 1.0 - 0.70 * crack;
  float mo = gfbm(vec2(vW.x * 2.6, vW.z * 2.6 + vW.y * 1.9)) * 0.5 + 0.5;
  vec3 moss = mix(vec3(0.0204, 0.0311, 0.0050), vec3(0.0914, 0.1392, 0.0227), mo);
  moss *= 0.80 + 0.42 * cap;
  vec3 col = mix(wood, moss, m);
  float lich = smoothstep(0.56, 0.84, gfbm(q * 0.62 + 31.0) * 0.5 + 0.5);
  lich *= (1.0 - m) * smoothstep(-0.10, 0.70, N.y) * smoothstep(0.15, 0.50, h);
  col = mix(col, vec3(0.162, 0.176, 0.132), lich * 0.78);
  float contact = smoothstep(0.0, 0.16, cap) * (1.0 - smoothstep(0.16, 0.60, cap));
  col *= 1.0 - 0.48 * contact;
  float ao = mix(0.30, 1.02, smoothstep(-0.40, 0.62, h)) * mix(1.0, 0.86, m);
  vec3 lit = litSurface(N, col, ao);
  vec3 V = normalize(cameraPosition - vW);
  lit += col * uAmbCol * pow(1.0 - max(dot(N, V), 0.0), 4.0) * 0.85;
  float spec = pow(max(dot(reflect(-uKeyDir, N), V), 0.0), 20.0);
  lit += uKeyCol * spec * 0.045 * (1.0 - m) * ao;
  float a = uAlpha * maskAt(vL, uBoxH);
  if (a < 0.004) discard;
  gl_FragColor = vec4(aerial(lit, vH), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,transparent:e.transparent===!0,depthWrite:e.depthWrite!==!1,side:2})}function Pt(e){return new T({uniforms:e.uniforms,side:2,transparent:e.transparent===!0,depthWrite:e.depthWrite!==!1,vertexShader:Mt+`attribute vec3 offset;
attribute vec3 nrm;
attribute vec4 rnd;
attribute float aux;
uniform vec3 uMouse;
uniform float uMouseR;
uniform float uBoxH;
varying float vT; varying float vShade; varying float vDark;
varying float vTone; varying float vH; varying vec3 vN; varying vec3 vW; varying vec3 vL;
void main(){
  float t = uv.y; vT = t;
  float len = rnd.y;
  vec3 ref = abs(nrm.y) < 0.95 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
  vec3 T0 = normalize(cross(nrm, ref));
  vec3 B0 = cross(nrm, T0);
  float ca = cos(rnd.x), sa = sin(rnd.x);
  vec3 widthDir = T0 * ca + B0 * sa;
  vec3 leanDir  = T0 * -sa + B0 * ca;
  float bend = t * t;
  float gust = (sin(uTime * 1.75 + offset.x * 1.6 + rnd.x) * 0.12
             +  sin(uTime * 0.85 + offset.x * 0.55) * 0.07) * uWind;
  vec3 world = offset + windOffset(offset)
             + nrm * (t * len)
             + widthDir * (position.x * len * 0.62)
             + leanDir * (rnd.z * 0.42 * len) * bend
             + (T0 * gust + B0 * gust * 0.6) * bend * len * 1.6;
  vec3 toB = offset - uMouse;
  float infl = smoothstep(uMouseR, 0.0, length(toB * vec3(1.0, 1.0, 0.30)));
  infl *= infl;
  vec3 push = toB - nrm * dot(toB, nrm);
  float pl = length(push);
  push = pl > 0.0001 ? push / pl : T0;
  world += push * infl * bend * len * 2.2;
  world -= nrm * infl * bend * len * 1.0;
  vDark = infl;
  vShade = (0.66 + 0.34 * rnd.w) * (0.82 + 0.18 * sin(rnd.x * 2.0));
  vShade *= 0.46 + 0.54 * clamp(nrm.y * 0.5 + 0.62, 0.0, 1.0);
  vTone = smoothstep(0.16, 0.86, aux);
  vN = normalize(mix(nrm, normalize(leanDir * rnd.z + nrm), 0.35));
  vL = world;
  vH = clamp(world.y / uBoxH + 0.5, 0.0, 1.0);
  vec4 wp = modelMatrix * vec4(world, 1.0);
  vW = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,fragmentShader:At+`precision highp float;
uniform float uAlpha; uniform float uBoxH;
varying float vT; varying float vShade; varying float vDark;
varying float vTone; varying float vH; varying vec3 vN; varying vec3 vW; varying vec3 vL;
void main(){
  if (unscanned(vW, 520.0)) discard;
  vec3 deep = vec3(0.0126, 0.0192, 0.0031);
  vec3 mid  = vec3(0.0488, 0.0744, 0.0121);
  vec3 tip  = vec3(0.1222, 0.1860, 0.0304);
  vec3 tipHi = vec3(0.2600, 0.3900, 0.0640);
  vec3 col = mix(deep, mid, smoothstep(0.0, 0.62, vT));
  col = mix(col, tip, smoothstep(0.38, 1.0, vT) * (0.35 + 0.65 * vTone));
  col *= 0.62 + 0.72 * vTone;
  col *= vShade;
  col *= 1.0 - vDark * 0.55;
  vec3 N = normalize(vN);
  vec3 lit = litSurface(N, col, mix(0.40, 1.10, smoothstep(0.0, 0.88, vT)) * (0.70 + 0.52 * vTone));
  lit += tipHi * smoothstep(0.68, 1.0, vT) * vTone
       * (0.30 + 0.70 * max(dot(N, uKeyDir), 0.0)) * 0.95;
  vec3 V = normalize(cameraPosition - vW);
  lit += col * uKeyCol * pow(max(dot(V, -uKeyDir), 0.0), 2.2) * 0.55 * vT;
  float a = uAlpha * maskAt(vL, uBoxH);
  if (a < 0.004) discard;
  gl_FragColor = vec4(aerial(lit, vH), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`})}function Ft(){var e=[],t=[],n=[],r=13,i=3;function a(e,t){return t.set(0,e*(1.06-.44*e*e),.36*e*e),t}for(var o=new d,s=new d,c=1;c<=r;c++){var u=c/(r+.6);a(u,o);for(var f=.36*Math.sin(Math.PI*u**.62)**.75*(1-.18*u),p=-1;p<=1;p+=2){for(var m=e.length/3,h=0;h<=i;h++){var g=h/i,_=.088*f*Math.sin(Math.PI*Math.min(g*1.25,1))**.7*(1-.35*g);a(u+g*f*.34,s);var v=p*g*f,y=s.y-.22*f*g*g,b=s.z+.06*f*g;e.push(v,y-_,b,v,y+_,b),t.push(g,0,g,1)}for(var x=0;x<i;x++){var S=m+x*2;n.push(S,S+1,S+2,S+1,S+3,S+2)}}}for(var ee=e.length/3,te=0;te<=8;te++){var w=te/8;a(w,o),e.push(-.011*(1-.6*w),o.y,o.z,.011*(1-.6*w),o.y,o.z),t.push(.5,0,.5,1)}for(var T=0;T<8;T++){var E=ee+T*2;n.push(E,E+1,E+2,E+1,E+3,E+2)}var D=new l;D.setAttribute(`position`,new j(e,3)),D.setAttribute(`uv`,new j(t,2)),D.setIndex(n);var O=new C;return O.setAttribute(`position`,D.getAttribute(`position`)),O.setIndex(n),O.computeVertexNormals(),D.setAttribute(`normal`,O.getAttribute(`normal`)),D}function It(e){return new T({uniforms:e.uniforms,side:2,vertexShader:Mt+`attribute vec3 iPos;
attribute vec4 iQuat;
attribute vec2 iRnd;
uniform float uBoxH;
varying vec2 vUv; varying vec3 vN; varying vec3 vW; varying float vH; varying float vTint; varying vec3 vL;
vec3 qrot(vec4 q, vec3 v){ return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
void main(){
  vUv = uv; vTint = iRnd.y;
  vec3 local = qrot(iQuat, position * iRnd.x);
  vN = normalize(qrot(iQuat, normal));
  float sway = sin(uTime * 1.15 + iRnd.y * 6.28) * 0.055 * uWind;
  local += vec3(sway, 0.0, sway * 0.45) * clamp(position.y, 0.0, 1.2) * iRnd.x;
  vec3 p = iPos + windOffset(iPos) + local;
  vL = p;
  vH = clamp(p.y / uBoxH + 0.5, 0.0, 1.0);
  vec4 wp = modelMatrix * vec4(p, 1.0);
  vW = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,fragmentShader:At+`precision highp float;
uniform float uAlpha; uniform float uBoxH;
varying vec2 vUv; varying vec3 vN; varying vec3 vW; varying float vH; varying float vTint; varying vec3 vL;
void main(){
  if (unscanned(vW, 520.0)) discard;
  vec3 N = normalize(vN);
  if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(cameraPosition - vW);
  vec3 base = mix(vec3(0.0270, 0.0450, 0.0099), vec3(0.0690, 0.1150, 0.0253), vTint);
  base *= 0.80 + 0.30 * smoothstep(0.0, 0.8, vUv.x);
  vec3 lit = litSurface(N, base, 0.9);
  lit += base * uKeyCol * pow(max(dot(V, -uKeyDir), 0.0), 2.0) * 1.05;
  float a = uAlpha * maskAt(vL, uBoxH);
  if (a < 0.004) discard;
  gl_FragColor = vec4(aerial(lit, vH), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`})}var Lt=[];function Rt(e,t){if(e.grid){var n=e.S,r=e.R,i=e.grid,a,o,s,c,l=Math.max(2,Math.round(n/52)),u=Math.max(2,Math.round(r/9));for(a=0;a<=n;a+=l)for(o=0;o<r;o++)s=(a*(r+1)+o)*3,c=s+3,t.push(i[s],i[s+1],i[s+2],i[c],i[c+1],i[c+2]);for(o=0;o<r;o+=u)for(a=0;a<n;a++)s=(a*(r+1)+o)*3,c=((a+1)*(r+1)+o)*3,t.push(i[s],i[s+1],i[s+2],i[c],i[c+1],i[c+2])}}function zt(){return new T({uniforms:{uScanO:qt,uScanR:Jt,uWire:Xt,uTime:Ut},transparent:!0,depthWrite:!1,depthTest:!1,blending:2,vertexShader:`varying vec3 vW;
void main(){
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vW = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,fragmentShader:`precision highp float;
uniform vec3 uScanO;
uniform float uScanR, uWire, uTime;
varying vec3 vW;
void main(){
  float d = distance(vW, uScanO);
  float rim   = exp(-pow((d - uScanR) / 135.0, 2.0));
  float trail = smoothstep(uScanR, uScanR - 950.0, d);
  float a = (rim * 1.60 + trail * 0.34) * uWire;
  if (a < 0.004) discard;
  a *= 0.66 + 0.34 * sin(d * 0.045 - uTime * 7.0);
  vec3 col = mix(vec3(0.30, 0.72, 0.46), vec3(0.86, 1.00, 0.90), rim);
  gl_FragColor = vec4(col, clamp(a, 0.0, 1.0));
}`})}var Bt=null;function Vt(){if(Bt)return Bt;var e=W.createElement(`canvas`);e.width=e.height=64;for(var t=e.getContext(`2d`),n=[[32,22,7.4],[22,33,6],[42,33,6.2],[27,44,5],[39,45,5.4],[32,33,4.4],[46,22,4.2],[18,22,4]],r=0;r<n.length;r++){var i=n[r][0],a=n[r][1],o=n[r][2];t.save(),t.translate(i,a),t.rotate(r*1.31);for(var s=0;s<5;s++)t.save(),t.rotate(s/5*$),t.fillStyle=`rgba(255,255,251,`+(.72+o/7.4*.28)+`)`,t.beginPath(),t.ellipse(0,-o*.55,o*.34,o*.55,0,0,$),t.fill(),t.restore();t.fillStyle=`#f0e7bd`,t.beginPath(),t.arc(0,0,o*.24,0,$),t.fill(),t.restore()}return Bt=new A(e),Bt.minFilter=M,Bt.generateMipmaps=!0,Bt}function Ht(e){return new T({uniforms:e.uniforms,transparent:!0,depthWrite:!1,side:2,vertexShader:Mt+`attribute vec3 iPos;
attribute vec2 iRnd;
uniform float uBoxH;
varying vec2 vUv; varying float vH; varying vec3 vL; varying vec3 vW;
void main(){
  vUv = uv;
  vec3 p = iPos + windOffset(iPos) * 1.6;
  p += vec3(sin(uTime * 1.5 + iRnd.y * 6.28), 0.0, 0.0) * 0.020 * uWind;
  vL = p;
  vH = clamp(p.y / uBoxH + 0.5, 0.0, 1.0);
  vW = (modelMatrix * vec4(p, 1.0)).xyz;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  float ws = length(modelMatrix[0].xyz);
  mv.xy += position.xy * iRnd.x * ws;
  gl_Position = projectionMatrix * mv;
}`,fragmentShader:At+`precision highp float;
uniform sampler2D uMap;
uniform float uAlpha; uniform float uBoxH;
varying vec2 vUv; varying float vH; varying vec3 vL; varying vec3 vW;
void main(){
  if (unscanned(vW, 520.0)) discard;
  vec4 t = texture2D(uMap, vUv);
  if (t.a < 0.14) discard;
  vec3 col = t.rgb * t.rgb * (uKeyCol * 0.62 + uAmbCol * 0.9);
  gl_FragColor = vec4(aerial(col, vH), t.a * uAlpha * maskAt(vL, uBoxH));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`})}var Ut={value:0},Wt={value:+!G},Gt={value:new d(9999,9999,9999)},Kt={value:new d(9999,9999,9999)},qt={value:new d(-900,-260,240)},Jt={value:0},Yt={value:0},Xt={value:0},Zt=new d(-.3,.92,.28).normalize(),Qt=new d(.12,-.86,.5).normalize();function $t(e){var t={uTime:Ut,uWind:Wt,uKeyDir:{value:Zt.clone()},uKeyCol:{value:new x(1.14,1.06,.88)},uFillDir:{value:Qt.clone()},uFillCol:{value:new x(.78,.78,.62)},uAmbCol:{value:new x(.086,.09,.08)},uHazeCol:{value:new x(.176,.195,.145)},uHaze:{value:.14},uHazeLift:{value:.2},uFog:{value:0},uAlpha:{value:1},uBoxH:{value:dt/Se.aspect},uMask:{value:new ee(0,1,0,1)},uMaskOn:{value:0},uScanO:qt,uScanR:Jt,uScanOn:Yt,uMouse:{value:Gt.value},uMouseR:{value:1.5}};for(var n in e)e.hasOwnProperty(n)&&(t[n]=e[n]);return t}function en(){for(var e=3,t=[],n=[],r=[],i=0;i<=e;i++){var a=i/e,o=.5*(1-a*a);t.push(-o,a,0,o,a,0),n.push(0,a,1,a)}for(t[t.length-6]=0,t[t.length-3]=0,i=0;i<e;i++){var s=i*2,c=s+1,u=s+2,d=s+3;r.push(s,c,u,c,d,u)}var f=new l;return f.setAttribute(`position`,new j(t,3)),f.setAttribute(`uv`,new j(n,2)),f.setIndex(r),f}function tn(e,t){for(var n=new u,r=$t({uBoxH:{value:dt/t.aspect},uHaze:{value:t.haze},uFog:{value:t.fog},uHazeCol:{value:new x().fromArray(t.hazeCol||[.176,.195,.145])},uHazeLift:{value:t.hazeLift===void 0?.2:t.hazeLift},uAlpha:{value:t.alpha},uMask:{value:new ee(t.mask?t.mask[0]:0,t.mask?t.mask[1]:1,t.mask?t.mask[2]:0,t.mask?t.mask[3]:1)},uMaskOn:{value:+!!t.mask},uMouse:{value:t.mouse.value},uMouseR:{value:t.mouseR}}),i=!!t.mask||t.alpha<1,a={pos:[],nor:[],inf:[],idx:[]},o=0;o<e.length;o++)wt(e[o],a);var f=new C;f.setAttribute(`position`,new j(a.pos,3)),f.setAttribute(`normal`,new j(a.nor,3)),f.setAttribute(`inf`,new j(a.inf,3)),f.setIndex(a.idx);var p=new h(f,Nt({uniforms:r,transparent:i,depthWrite:!0}));p.frustumCulled=!1,p.renderOrder=t.order,n.add(p);var m={off:[],nrm:[],rnd:[],aux:[]},g=0;for(o=0;o<e.length;o++)g+=e[o].len;for(o=0;o<e.length;o++)Tt(e[o],Math.round(t.blades*e[o].len/g),m);var _=en();_.setAttribute(`offset`,new c(new Float32Array(m.off),3)),_.setAttribute(`nrm`,new c(new Float32Array(m.nrm),3)),_.setAttribute(`rnd`,new c(new Float32Array(m.rnd),4)),_.setAttribute(`aux`,new c(new Float32Array(m.aux),1)),_.instanceCount=m.off.length/3;var v=new h(_,Pt({uniforms:r,transparent:i,depthWrite:!0}));v.frustumCulled=!1,v.renderOrder=t.order+.1,n.add(v);var y=e.slice(0,t.mainLimbs||e.length),b=t.mask?t.mask[0]+.25:1e9,S=[],te=[],w=[],T=[],D=[],O=new d,ne=new d,k=new E,re=new d,A,M=0;for(A=0;M<t.ferns&&A<t.ferns*60;A++)Ct(y[Math.floor(Z()*y.length)],Z(),Z()*$,O,ne)<.55||O.x>b||ne.y<.25||(re.copy(ne).addScaledVector(ut,.18).addScaledVector(new d(Q(-.62,.62),Q(-.2,.05),Q(.15,.75)),1).normalize(),k.setFromUnitVectors(ut,re),k.multiply(new E().setFromAxisAngle(ut,Z()*$)),S.push(O.x,O.y,O.z),te.push(k.x,k.y,k.z,k.w),w.push(Q(t.fernSize[0],t.fernSize[1]),Z()),M++);for(M=0,A=0;M<t.flowers&&A<t.flowers*60;A++)for(var N=y[Math.floor(Z()*y.length)],P=Z(),F=Z()*$,I=0;I<9&&M<t.flowers;I++)Ct(N,ot(P+Q(-.008,.008)),F+Q(-.24,.24),O,ne)<.45||O.x>b||(O.addScaledVector(ne,Q(.02,.16)),T.push(O.x,O.y,O.z),D.push(Q(t.flowerSize[0],t.flowerSize[1]),Z()),M++);if(S.length){var L=Ft();L.setAttribute(`iPos`,new c(new Float32Array(S),3)),L.setAttribute(`iQuat`,new c(new Float32Array(te),4)),L.setAttribute(`iRnd`,new c(new Float32Array(w),2)),L.instanceCount=S.length/3;var R=new h(L,It({uniforms:r}));R.frustumCulled=!1,R.renderOrder=t.order+.2,n.add(R)}if(T.length){var z=new l;z.setAttribute(`position`,new j([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),z.setAttribute(`uv`,new j([0,0,1,0,1,1,0,1],2)),z.setIndex([0,1,2,0,2,3]),z.setAttribute(`iPos`,new c(new Float32Array(T),3)),z.setAttribute(`iRnd`,new c(new Float32Array(D),2)),z.instanceCount=T.length/3;var B=Ht({uniforms:r});B.uniforms.uMap={value:Vt()};var V=new h(z,B);V.frustumCulled=!1,V.renderOrder=t.order+.3,n.add(V)}if(t.wire){var H=[];for(o=0;o<e.length;o++)Rt(e[o],H);if(H.length){var U=new C;U.setAttribute(`position`,new j(H,3));var W=new s(U,zt());W.frustumCulled=!1,W.renderOrder=8,n.add(W),Lt.push(W)}}for(o=0;o<e.length;o++)e[o].grid=e[o].gnrm=e[o].gcaps=null;return n.userData={uni:r,blades:_.instanceCount},n}function nn(e,t){var n=W.createElement(`canvas`);n.width=n.height=e;var r=n.getContext(`2d`),i=r.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);t.forEach(function(e){i.addColorStop(e[0],e[1])}),r.fillStyle=i,r.fillRect(0,0,e,e);var a=new A(n);return a.minFilter=f,a}function rn(){var e=xe.matches||V.innerWidth*V.innerHeight<62e4,t=e?7e4:19e4,n=e?2e4:6e4,r=/[?&]blades=(\d+)/.exec(ie.search);r&&(t=+r[1],n=Math.round(r[1]*.21)),Ee=new ne({canvas:ve,alpha:!0,antialias:!e}),Ee.setClearColor(0,0),Ee.setPixelRatio(Math.min(V.devicePixelRatio||1,e?1.6:2)),Ee.toneMapping=4,Ee.toneMappingExposure=1.3,q=new O,J=new i(40,1,10,8e3),J.position.set(0,0,Pe);for(var a=Ot(),o=a.length,s=new d,c=new d,l=[],u=0;u<14;u++){var f=Z(),p=a[f<.62?0:f<.82?1:2],m=Q(.04,.96);if(Ct(p,m,Z()*$,s,c),!(c.y<-.35)){St(p,m);var h=c.clone().multiplyScalar(Q(.5,1.2)).addScaledVector(yt,Q(-.6,1.5)).addScaledVector(ut,Q(-.5,.55)).normalize();s.addScaledVector(c,-p.rw(m)*.55),Et(l,s.clone(),h,Q(.28,.72),p.rw(m)*Q(.22,.4),0)}}a=a.concat(l),De=tn(a,{aspect:Se.aspect,haze:.15,fog:0,alpha:1,order:2,blades:t,ferns:e?26:46,flowers:e?120:260,fernSize:[.22,.5],flowerSize:[.055,.118],mainLimbs:o,wire:!0,mouse:Gt,mouseR:1.2}),q.add(De),e||(Dn=jn(De,a,De.userData.uni)),Oe=tn(kt(),{aspect:we.aspect,haze:.16,fog:.26,alpha:1,order:0,hazeCol:[.15,.164,.12],hazeLift:.92,blades:n,ferns:e?8:16,flowers:e?40:90,fernSize:[.26,.56],flowerSize:[.034,.062],mask:[.4,3.4,0,.42],wire:!0,mouse:Kt,mouseR:1.4}),q.add(Oe),an(),Mn(),V.addEventListener(`resize`,Mn),Be=new w,!G&&!W.hidden&&(Yt.value=1,Jt.value=0,Ie=!0),Bn(),me()}function an(){var e=new re(1,1,1,1);Ae=new h(e,new o({map:nn(256,[[0,`rgba(12,16,10,0.62)`],[.45,`rgba(12,16,10,0.26)`],[1,`rgba(12,16,10,0)`]]),transparent:!0,depthWrite:!1,depthTest:!1})),Ae.renderOrder=1,Ae.position.z=-70,q.add(Ae),je=new h(e,new o({map:nn(256,[[0,`rgba(226,236,212,0.30)`],[.42,`rgba(214,226,200,0.10)`],[1,`rgba(214,226,200,0)`]]),transparent:!0,depthWrite:!1,depthTest:!1,blending:2})),je.renderOrder=-1,je.position.z=-320,q.add(je);for(var t=xe.matches||V.innerWidth*V.innerHeight<62e4?1500:4200,n=new Float32Array(t*3),r=new Float32Array(t*4),i=0;i<t;i++)n[i*3]=(Math.random()-.5)*3400,n[i*3+1]=(Math.random()-.5)*1500,n[i*3+2]=-380+Math.random()*1e3,r[i*4]=Math.random()*6.283,r[i*4+1]=.25+Math.random()*.9,r[i*4+2]=.4+Math.random()*1.4,r[i*4+3]=.7+1.05*Math.random()**2.2;var a=new C;a.setAttribute(`position`,new v(n,3)),a.setAttribute(`seed`,new v(r,4)),Fe=nn(64,[[0,`rgba(255,255,255,1)`],[.35,`rgba(236,244,224,0.5)`],[1,`rgba(236,244,224,0)`]]),ke=new k(a,new T({uniforms:{uTime:Ut,uMap:{value:Fe},uSize:{value:9},uScale:{value:440}},transparent:!0,depthWrite:!1,depthTest:!0,blending:2,vertexShader:`attribute vec4 seed;
uniform float uTime, uSize, uScale;
varying float vFade;
void main(){
  float ph = seed.x, sp = seed.y, am = seed.z;
  vec3 p = position;
  p.x += sin(uTime * sp * 0.35 + ph) * 34.0 * am;
  float climb = mod(uTime * 11.0 * sp + ph * 60.0, 1500.0) - 750.0;
  p.y += climb;
  p.z += cos(uTime * sp * 0.28 + ph) * 24.0 * am;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = uSize * seed.w * (uScale / max(-mv.z, 1.0));
  float edge = 1.0 - abs(climb) / 750.0;
  float twinkle = 0.55 + 0.45 * sin(uTime * (0.7 + sp * 1.6) + ph * 3.1);
  vFade = clamp(edge * 3.0, 0.0, 1.0) * twinkle;
  gl_Position = projectionMatrix * mv;
}`,fragmentShader:`precision highp float;
uniform sampler2D uMap;
varying float vFade;
void main(){
  vec4 t = texture2D(uMap, gl_PointCoord);
  gl_FragColor = vec4(t.rgb, t.a * vFade * 0.52);
}`})),ke.frustumCulled=!1,ke.renderOrder=6,q.add(ke),bn()}var on=620,sn=1.6,cn=null,ln,un,dn,fn,pn=0,mn=0,hn=!1,gn=new y(new d(0,0,1),-240),_n=new d,vn=new d(9999,0,0),yn=new d;function bn(){if(!G){ln=new Float32Array(on*3),un=new Float32Array(on*3),dn=new Float32Array(on),fn=new Float32Array(on*2);for(var e=0;e<on;e++)dn[e]=-999;var t=new C;t.setAttribute(`position`,new v(ln,3)),t.setAttribute(`aVel`,new v(un,3)),t.setAttribute(`aBirth`,new v(dn,1)),t.setAttribute(`aRnd`,new v(fn,2)),cn=new k(t,new T({uniforms:{uTime:Ut,uMap:{value:Fe},uSize:{value:13},uScale:{value:440},uLife:{value:sn}},transparent:!0,depthWrite:!1,depthTest:!1,blending:2,vertexShader:`attribute vec3 aVel;
attribute float aBirth;
attribute vec2 aRnd;
uniform float uTime, uSize, uScale, uLife;
varying float vA;
void main(){
  float age = uTime - aBirth;
  if (age < 0.0 || age > uLife) { vA = 0.0; gl_PointSize = 0.0; gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  float u = age / uLife;
  vec3 p = position + aVel * age * (1.0 - 0.34 * u)
         + vec3(sin(aRnd.y * 6.28 + age * 2.6) * 22.0 * u, 46.0 * age, 0.0);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = uSize * aRnd.x * (uScale / max(-mv.z, 1.0)) * (0.45 + 0.55 * (1.0 - u));
  vA = smoothstep(0.0, 0.09, u) * (1.0 - smoothstep(0.40, 1.0, u));
  gl_Position = projectionMatrix * mv;
}`,fragmentShader:`precision highp float;
uniform sampler2D uMap;
varying float vA;
void main(){
  vec4 t = texture2D(uMap, gl_PointCoord);
  gl_FragColor = vec4(t.rgb, t.a * vA * 0.85);
}`})),cn.frustumCulled=!1,cn.renderOrder=7,q.add(cn)}}function xn(e,t){var n=t||1,r=pn;pn=(pn+1)%on;var i=r*3;ln[i]=e.x+Q(-15,15)*n,ln[i+1]=e.y+Q(-15,15)*n,ln[i+2]=e.z+Q(-45,45),un[i]=Q(-38,38)*n,un[i+1]=(Q(2,64)+22*(n-1))*n,un[i+2]=Q(-26,26)*n,dn[r]=Ut.value,fn[r*2]=Q(.5,1.15),fn[r*2+1]=Z(),hn=!0}function Sn(){if(cn&&hn){var e=cn.geometry.attributes;e.position.needsUpdate=e.aVel.needsUpdate=e.aBirth.needsUpdate=e.aRnd.needsUpdate=!0,hn=!1}}var Cn={x:0,y:0},wn=new d;function Tn(e,t){if(cn&&J&&!G){var n=ye.getBoundingClientRect();if(Cn.x=(e-n.left)/n.width*2-1,Cn.y=-((t-n.top)/n.height)*2+1,Nn.setFromCamera(Cn,J),Nn.ray.intersectPlane(gn,wn)){for(var r=0;r<52;r++)xn(wn,2.5);Sn()}}}function En(e){if(cn){if(!Ln||!Nn.ray.intersectPlane(gn,_n))vn.x=9999;else if(vn.x>9e3)vn.copy(_n);else{for(var t=_n.distanceTo(vn),n=Math.min(14,Math.floor(t/7)),r=1;r<=n;r++)yn.lerpVectors(vn,_n,r/n),xn(yn);n>0?(vn.copy(_n),mn=0):(mn+=e,mn>.055&&(xn(_n),mn=0)),Sn()}}}var Dn=null;function On(e){for(var t=30,n=10,r=[],i=[],a=[],o=0,s;o<t;o++){var c=o/(t-1),l,u,d;for(e?(d=.78,l=-.06-.26*c,u=(.54+.48*c)*Math.max(0,1-c**2.2)**.55,u*=1+.035*Math.cos(c*22)):(d=.95,l=.1+.32*c-.14*c*c,u=(.56+.46*c)*Math.max(0,1-c**2.6)**.55),u*=.26+.74*at(0,.32,c),u=Math.max(u,.014),s=0;s<n;s++){var f=s/(n-1),p=.03*Math.sin(Math.PI*f)*(1-.35*c);r.push(.018+c*d,p,l-u*f),i.push(c,f)}}for(o=0;o<t-1;o++)for(s=0;s<n-1;s++){var m=o*n+s,h=m+n;a.push(m,h,m+1,h,h+1,m+1)}var g=new C;return g.setAttribute(`position`,new j(r,3)),g.setAttribute(`uv`,new j(i,2)),g.setIndex(a),g.computeVertexNormals(),g}function kn(){var e=256,t=W.createElement(`canvas`);t.width=t.height=e;var n=t.getContext(`2d`),r=n.createImageData(e,e),i=r.data;function a(e,t){var n=Math.sin(e*127.1+t*311.7)*43758.5453123,r=Math.sin(e*269.5+t*183.3)*43758.5453123;return[(n-Math.floor(n))*2-1,(r-Math.floor(r))*2-1]}function o(e,t){var n=Math.floor(e),r=Math.floor(t),i=e-n,o=t-r,s=i*i*(3-2*i),c=o*o*(3-2*o),l=a(n,r),u=a(n+1,r),d=a(n,r+1),f=a(n+1,r+1),p=l[0]*i+l[1]*o,m=u[0]*(i-1)+u[1]*o,h=d[0]*i+d[1]*(o-1),g=f[0]*(i-1)+f[1]*(o-1),_=p+(m-p)*s;return _+(h+(g-h)*s-_)*c}function s(e,t,n){for(var r=0,i=.5,a=0;a<n;a++){r+=i*o(e,t);var s=.8*e+.6*t,c=-.6*e+.8*t;e=s*2.03,t=c*2.03,i*=.5}return r}for(var c=function(e){return Math.max(0,Math.min(255,Math.round((e*.5+.5)*255)))},l=0;l<e;l++)for(var u=l/(e-1),d=0;d<e;d++){var f=d/(e-1),p=(l*e+d)*4;i[p]=c(s(u*70,f*16,4)),i[p+1]=c(o(u*165,f*52)),i[p+2]=c(s(f*4.5,u*3,3)),i[p+3]=c(s(f*6.5+4,u*4.5,3))}n.putImageData(r,0,0);var m=new A(t);return m.flipY=!1,m.wrapS=m.wrapT=D,m}function An(e,t,n,r){return new T({uniforms:{uKeyDir:r.uKeyDir,uKeyCol:r.uKeyCol,uAmbCol:r.uAmbCol,uBend:t,uHind:{value:+!!e},uTex:{value:n}},side:2,extensions:{derivatives:!0},vertexShader:`uniform float uBend;
varying vec2 vUv; varying vec3 vN; varying vec3 vW;
void main(){
  vUv = uv;
  vec3 p = position;
  float s = uv.x;
  p.y += uBend * s * s;
  p.z += uBend * s * s * (uv.y - 0.45) * 0.35;
  vN = normalize(normalMatrix * normal);
  vec4 wp = modelMatrix * vec4(p, 1.0);
  vW = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,fragmentShader:`precision highp float;
uniform vec3 uKeyDir, uKeyCol, uAmbCol;
uniform float uHind;
uniform sampler2D uTex;
varying vec2 vUv; varying vec3 vN; varying vec3 vW;
void main(){
  float s = vUv.x, u = vUv.y;
  vec3 N = normalize(vN);
  if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(cameraPosition - vW);
  float facing = abs(dot(N, V));
  vec3 face = vec3(0.330, 0.560, 0.042);
  vec3 edge = vec3(0.062, 0.190, 0.014);
  vec3 wing = mix(edge, face, pow(facing, 0.65));
  wing *= 0.62 + 0.72 * smoothstep(0.02, 0.46, s) * (1.0 - 0.34 * smoothstep(0.45, 1.0, u));
  vec4 tx = texture2D(uTex, vUv);
  float rows = tx.r, grain = tx.g, mottle = tx.b, shim = tx.a;
  wing *= 0.78 + 0.44 * mottle;
  wing = mix(wing * vec3(0.46, 1.14, 0.30), wing * vec3(1.34, 1.06, 0.16), shim);
  vec3 dark  = vec3(0.030, 0.026, 0.014);
  vec3 cream = vec3(0.520, 0.500, 0.290);
  vec3 amber = vec3(0.400, 0.270, 0.045);
  float border = max(smoothstep(0.60, 0.74, s), smoothstep(0.78, 0.94, u));
  vec3 c = mix(wing, dark, border);
  float vp = pow(u, 0.72) * 5.2 + s * 0.55 + (mottle - 0.5) * 0.22;
  float vk = abs(fract(vp) - 0.5) * 2.0;
  float aa = fwidth(vp) * 2.0 + 0.045;
  float vw = 0.050 * (1.0 - 0.42 * s);
  float vein = 1.0 - smoothstep(vw, vw + aa, vk);
  c = mix(c, vec3(0.430, 0.400, 0.180), vein * 0.26 * (1.0 - border * 0.85));
  float lunBand = exp(-pow((border - 0.58) / 0.20, 2.0));
  float edgeT = u * 0.62 + s * 0.58;
  float lun = exp(-pow((fract(edgeT * 7.0) - 0.5) * 4.2, 2.0));
  c = mix(c, mix(cream, amber, uHind), border * lunBand * lun * 0.90);
  float ap1 = exp(-pow((s - 0.86) / 0.085, 2.0)) * exp(-pow((u - 0.15) / 0.100, 2.0));
  float ap2 = exp(-pow((s - 0.66) / 0.070, 2.0)) * exp(-pow((u - 0.07) / 0.075, 2.0));
  c = mix(c, cream, (1.0 - uHind) * clamp(ap1 + ap2 * 0.75, 0.0, 1.0) * 0.42);
  c *= 0.88 + 0.25 * rows;
  c *= 0.935 + 0.13 * grain;
  float rim = clamp(smoothstep(0.93, 1.0, s) + smoothstep(0.955, 1.0, u), 0.0, 1.0);
  c = mix(c, vec3(0.230, 0.215, 0.150), rim * 0.55);
  float wrap = dot(N, uKeyDir) * 0.5 + 0.5;
  vec3 lit = c * (uKeyCol * (0.34 + 1.05 * wrap) + uAmbCol * (0.5 + 0.5 * N.y) * 1.5);
  float back = pow(max(dot(V, -uKeyDir), 0.0), 2.4);
  lit += mix(vec3(0.86, 0.78, 0.20), vec3(0.34, 0.60, 0.12), border) * back * 0.42;
  float sheen = pow(max(dot(reflect(-uKeyDir, N), V), 0.0), 26.0);
  lit += vec3(0.86, 0.96, 0.52) * sheen * 0.34 * (1.0 - border);
  gl_FragColor = vec4(lit, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`})}function jn(e,t,n){var r=new u,i={fore:{value:0},hind:{value:0}},a=kn(),s=On(!1),c=On(!0),l=An(!1,i.fore,a,n),f=An(!0,i.hind,a,n),v=new h(s,l),y=new h(s,l),b=new h(c,f),x=new h(c,f);y.scale.x=-1,x.scale.x=-1,v.position.set(.012,.012,0),y.position.copy(v.position),b.position.set(.01,0,0),x.position.copy(b.position),r.add(v,y,b,x);var S=new T({uniforms:{uKeyDir:n.uKeyDir,uKeyCol:n.uKeyCol,uAmbCol:n.uAmbCol},vertexShader:`varying vec3 vN; varying vec3 vW; varying vec3 vP;
void main(){
  vN = normalize(normalMatrix * normal); vP = position;
  vec4 wp = modelMatrix * vec4(position, 1.0); vW = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,fragmentShader:jt+`precision highp float;
uniform vec3 uKeyDir, uKeyCol, uAmbCol;
varying vec3 vN; varying vec3 vW; varying vec3 vP;
void main(){
  vec3 N = normalize(vN);
  float band = 0.5 + 0.5 * sin(vP.z * 150.0);
  float furry = smoothstep(-0.02, 0.10, vP.z);
  vec3 base = mix(vec3(0.020, 0.019, 0.011), vec3(0.070, 0.064, 0.030), band * (1.0 - furry * 0.5));
  float fleck = smoothstep(0.86, 0.99, sin(vP.z * 120.0) * sin(atan(vP.y, vP.x) * 7.0) * 0.5 + 0.5);
  base = mix(base, vec3(0.46, 0.44, 0.24), fleck * 0.75);
  float fur = gfbm(vec2(atan(vP.y, vP.x) * 9.0, vP.z * 70.0)) * 0.5 + 0.5;
  base *= mix(1.0, 0.62 + 0.85 * fur, furry);
  float d = max(dot(N, uKeyDir), 0.0);
  vec3 col = base * (uKeyCol * (0.24 + 1.35 * d) + uAmbCol * (0.5 + 0.5 * N.y) * 1.8);
  vec3 V = normalize(cameraPosition - vW);
  col += uKeyCol * pow(max(dot(reflect(-uKeyDir, N), V), 0.0), 22.0) * 0.05;
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`});(function(){for(var e=30,t=9,n=[],i=[],a=0,s;a<=e;a++){var c=a/e,l=.014+.026*Math.sin(Math.PI*c**.8);l+=.02*Math.exp(-(((c-.7)/.14)**2)),l+=.013*Math.exp(-(((c-.97)/.05)**2));var u=-.55+c*.72;for(s=0;s<=t;s++){var f=s/t*$;n.push(Math.cos(f)*l,Math.sin(f)*l*.9,u)}}for(a=0;a<e;a++)for(s=0;s<t;s++){var m=a*(t+1)+s,v=m+t+1;i.push(m,v,m+1,v,v+1,m+1)}var y=new C;y.setAttribute(`position`,new j(n,3)),y.setIndex(i),y.computeVertexNormals(),r.add(new h(y,S)),[1,-1].forEach(function(e){var t=new h(new g(.052,12,9),S);t.position.set(.03*e,.026,.02),t.scale.set(1.15,.62,1.5),t.rotation.z=-.35*e,r.add(t)});var b=new o({color:1511944});[1,-1].forEach(function(e){var t=new _(new d(.01*e,.02,.15),new d(.062*e,.075,.3),new d(.105*e,.11,.43));r.add(new h(new p(t,12,.0042,5,!1),b));var n=new h(new g(.013,8,6),b);n.position.copy(t.getPointAt(1)),n.scale.z=1.9,r.add(n)})})(),r.scale.setScalar(.205),r.renderOrder=5,r.traverse(function(e){e.frustumCulled=!1}),e.add(r);for(var ee=t[0],te=new d,w=new d,D=new d,O=new d,ne=.29,k=-2,re=0;re<64;re++){Ct(ee,ne,re/64*$,D,O);var A=O.y+O.z*.42;A>k&&(k=A,te.copy(D),w.copy(O))}var M=te.clone().addScaledVector(w,.16),N={pos:M.clone().add(new d(-1,1.1,.5)),vel:new d(.5,0,0),acc:new d,tgt:new d,mode:`cruise`,timer:4,settle:0,bank:0,flap:0},P={x0:M.x-1.5,x1:M.x+2.1,y0:M.y-.1,y1:M.y+1.35,z0:M.z-.25,z1:M.z+.95};function F(){N.tgt.set(Q(P.x0+.3,P.x1-.3),Q(M.y+.35,P.y1-.2),Q(P.z0+.2,P.z1-.15))}F();var I=new E;(function(){var t=new d(0,0,Pe);e.worldToLocal(t);var n=t.sub(M).normalize(),r=new d(0,1,0).addScaledVector(n,-n.y).normalize(),i=new d().crossVectors(n,r).normalize();I.setFromRotationMatrix(new m().makeBasis(i,n,r)),I.multiply(new E().setFromAxisAngle(new d(1,0,0),-.1)),I.multiply(new E().setFromAxisAngle(new d(0,1,0),.14))})();var L=.62,R=0,z=new d,B=new d(0,1,0),V=new d,H=new d,U=new d,W=new d,ie=new d,ae=new m,oe=new E,G=new E,se=new d(1,0,0),ce=new d(0,0,1);function K(e){var t=2.2,n=.3;N.pos.x<P.x0+n&&(e.x+=t*(P.x0+n-N.pos.x)),N.pos.x>P.x1-n&&(e.x-=t*(N.pos.x-P.x1+n)),N.pos.y<P.y0+n&&(e.y+=t*(P.y0+n-N.pos.y)),N.pos.y>P.y1-n&&(e.y-=t*(N.pos.y-P.y1+n)),N.pos.z<P.z0+n&&(e.z+=t*(P.z0+n-N.pos.z)),N.pos.z>P.z1-n&&(e.z-=t*(N.pos.z-P.z1+n))}return function(e,t){var n=Gt.value,a=0;n.x<999&&(z.set(n.x-N.pos.x,n.y-N.pos.y,(n.z-N.pos.z)*.3),a=ot(1-z.length()/L),a*=a),R+=(a-R)*(1-(a>R?1e-7:.22)**e),N.timer-=e,N.mode===`cruise`?N.timer<=0&&(N.mode=`approach`,N.timer=14):N.mode===`approach`?(N.pos.distanceTo(M)<.12||N.timer<=0)&&(N.mode=`landed`,N.timer=Q(7,10)):N.mode===`landed`?(N.timer<=0||R>.3)&&(N.mode=`takeoff`,N.timer=2.2,R>.3&&(B.copy(N.pos).sub(n).setZ(0).normalize(),N.tgt.set(Math.min(P.x1-.3,Math.max(P.x0+.3,N.pos.x+B.x*1.5)),Math.min(P.y1-.2,M.y+.9),Math.min(P.z1-.15,Math.max(P.z0+.2,N.pos.z+.4))))):N.mode===`takeoff`&&N.timer<=0&&(N.mode=`cruise`,N.timer=Q(5,8.5),F());var o=N.mode===`landed`;N.settle+=(+!!o-N.settle)*Math.min(1,e*(o?3.4:4.5)),N.settle=Math.min(N.settle,1-R);var s=8.6+Math.sin(t*.7)*.9+(.34-(8.6+Math.sin(t*.7)*.9))*N.settle;s*=1+R*1.15,N.flap+=e*s*$;var c=Math.sin(N.flap),l=(c<0?-1:1)*Math.abs(c)**.72,u=20+48*l,d=(u+(15+7*l+R*30-u)*N.settle)*Math.PI/180,f=Math.cos(N.flap)*s;v.rotation.z=d,y.rotation.z=-d,b.rotation.z=d*.95-.03,x.rotation.z=-(d*.95-.03),i.fore.value=-f*.01,i.hind.value=-f*.013;var p=N.mode===`approach`?M:N.tgt;V.copy(p).sub(N.pos);var m=V.length(),h=Math.min(1.5,.22+m*1.1),g=V.normalize().multiplyScalar(h),_=N.mode===`approach`?Math.min(1,m*.8):1;g.x+=(Math.sin(t*3.1)+.6*Math.sin(t*7.7+1.1))*.2*_,g.y+=(Math.sin(t*1.9+1.7)+.55*Math.sin(t*4.6))*.4*_,g.z+=Math.sin(t*2.7+3.4)*.24*_,N.mode===`takeoff`&&(g.y+=.7,g.z+=.35),R>.002&&(B.copy(N.pos).sub(n),B.z*=.3,B.lengthSq()>1e-6&&g.addScaledVector(B.normalize(),R*2.3)),K(g),H.copy(N.vel),N.vel.lerp(g,1-.03**e),N.acc.copy(N.vel).sub(H).divideScalar(Math.max(e,1e-4)),N.pos.addScaledVector(N.vel,e),N.settle>.001&&(N.pos.lerp(M,Math.min(1,e*6*N.settle)),N.vel.multiplyScalar(1-Math.min(1,e*6*N.settle))),ie.copy(N.vel),ie.lengthSq()<1e-6&&ie.set(0,0,1),ie.normalize(),U.crossVectors(ie,ut),U.lengthSq()<1e-6&&U.set(1,0,0),U.normalize(),W.crossVectors(U,ie).normalize();var S=U.dot(N.acc);N.bank+=(Math.max(-1.15,Math.min(1.15,-S*.4))-N.bank)*Math.min(1,e*5),ae.makeBasis(U,W,ie),oe.setFromRotationMatrix(ae),G.setFromAxisAngle(ce,N.bank+Math.sin(t*.83)*.3+Math.sin(N.flap)*.05+Math.sin(t*21)*R*.16),oe.multiply(G),G.setFromAxisAngle(se,Math.sin(N.flap)*.1-.06),oe.multiply(G),r.quaternion.copy(oe).slerp(I,N.settle),r.position.copy(N.pos),r.position.y+=Math.sin(N.flap-.9)*.022*(1-N.settle)}}function Mn(){Me=ye.clientWidth,Ne=ye.clientHeight,Ee.setSize(Me,Ne,!1),J.fov=2*Math.atan(Ne/2/Pe)*180/Math.PI,J.aspect=Me/Ne,J.updateProjectionMatrix();var e=xe.matches,t=be.getBoundingClientRect(),n=ye.getBoundingClientRect(),r=t.width/(e?760:1600),i=t.left-n.left,o=t.top-n.top;function s(e){return i+e*r-Me/2}function c(e){return Ne/2-(o+e*r)}var l=e?Ce:Se,u=e?Te:we,d=Math.max(1,Me/t.width);function f(e,t,n,i,a){var o=t.w/t.aspect,l=t.w*r*d/dt,u=(Pe-a)/Pe,f=(n-.5)*dt,p=(.5-i)*(dt/t.aspect),m=s(t.left+n*t.w),h=c(t.top+i*o);return e.scale.setScalar(l*u),e.position.set((m-f*l)*u,(h-p*l)*u,a),{x:m,y:h,s:l,boxH:o*r*d}}f(De,l,.732,.06,0),f(Oe,u,.41,.32,u.z);var p=l.w*r*d,m=p/l.aspect,h=s(l.left+.5*l.w),g=c(l.top+.5*(l.w/l.aspect));Ae.scale.set(p*1.02,m*.72,1),Ae.position.set(h,g-m*.4,-70),je.scale.set(p*1.15,m*1.5,1),je.position.set(h-p*.06,g-m*.18,-320),De.updateMatrixWorld(!0),qt.value.set(-5.2,-.9,1.8),De.localToWorld(qt.value),Re=Math.hypot(Me,Ne)*1.3+900,ke.material.uniforms.uSize.value=Math.max(5,9*r);var _=Ee.getDrawingBufferSize(new a).y*.5;ke.material.uniforms.uScale.value=_,cn&&(cn.material.uniforms.uScale.value=_,cn.material.uniforms.uSize.value=Math.max(7,13*r))}var Nn=new te,Pn=new y(new d(0,0,1),0),Fn=new d,In=new d,Ln=!1;function Rn(e){it.x>2||G?Ln=!1:(Nn.setFromCamera(it,J),Ln=!!Nn.ray.intersectPlane(Pn,Fn)),[[De,Gt],[Oe,Kt]].forEach(function(t){var n=t[0],r=t[1];n&&(Ln?(In.copy(Fn),n.worldToLocal(In),r.value.x>999?r.value.copy(In):r.value.lerp(In,1-2e-4**e)):r.value.set(9999,9999,9999))})}var zn=0;function Bn(){var e=Math.min(Be.getDelta(),.05);if(G||(Ut.value+=e),J.position.x=-K.x*26,J.position.y=K.y*16,J.lookAt(J.position.x*.42,J.position.y*.42,0),G||(De.rotation.y=K.x*.055,De.rotation.x=K.y*.026,De.rotation.z=Math.sin(Ut.value*.22)*.0022,Oe.rotation.y=K.x*.03),Ie){Le+=e/ze;var t=Math.min(1,Le);if(Jt.value=(1-(1-t)**1.35)*Re,Xt.value=Math.min(1,t/.06)*(1-at(.72,1,t)),t>=1){Ie=!1,Yt.value=0,Xt.value=0;for(var n=0;n<Lt.length;n++){var r=Lt[n];r.parent&&r.parent.remove(r),r.geometry.dispose(),r.material.dispose()}Lt.length=0}}Dn&&!G&&Dn(e,Ut.value),Rn(e),En(e),Ee.render(q,J),++zn===2&&(V.__ready=!0)}return rt(),z(function(){z(function(){try{rn()}catch(e){console.error(e)}})}),B(rt,4e3),ae.dispose=function(){q&&q.traverse(function(e){e.geometry&&e.geometry.dispose();var t=e.material;(Array.isArray(t)?t:t?[t]:[]).forEach(function(e){for(var t in e){var n=e[t];n&&n.isTexture&&n.dispose()}if(e.uniforms)for(var r in e.uniforms){var i=e.uniforms[r]&&e.uniforms[r].value;i&&i.isTexture&&i.dispose()}e.dispose()})}),q&&q.background&&q.background.isTexture&&q.background.dispose(),Ee&&(Ee.dispose(),Ee.forceContextLoss())},{resize(){oe(),N.forEach(function(e){e()})},setActive(e){e===L||R||(L=e,e&&I.splice(0).forEach(function(e){z(e)}))},dispose(){R=!0,I.length=0,F.forEach(function(e){t.cancelAnimationFrame(e)}),P.forEach(function(e){t.clearTimeout(e)}),r.forEach(function(e){e[0].removeEventListener(e[1],e[2],e[3])}),ae.dispose&&ae.dispose()}}}var F=e();function I({className:e=``}){let t=(0,N.useRef)(null);return(0,N.useEffect)(()=>{let e=t.current;if(!e)return;let n;try{n=P(e)}catch(e){console.error(e);return}let r=!0,i=()=>n.setActive(r&&!document.hidden),a=new ResizeObserver(()=>n.resize()),o=new IntersectionObserver(([e])=>{r=e?.isIntersecting??!0,i()});return a.observe(e),o.observe(e),document.addEventListener(`visibilitychange`,i),()=>{a.disconnect(),o.disconnect(),document.removeEventListener(`visibilitychange`,i),n.dispose(),e.classList.remove(`is-ready`,`intro-done`)}},[]),(0,F.jsxs)(`div`,{ref:t,role:`img`,"aria-label":`Sylva Living Green with ferns, flowers, pollen, and a butterfly`,className:r(`relative isolate h-full w-full min-h-0 min-w-0 overflow-hidden`,e),style:{background:`radial-gradient(64% 52% at 27% 84%, rgba(232,238,222,.085) 0%, rgba(232,238,222,0) 72%), radial-gradient(70% 60% at 92% 8%, rgba(24,28,20,.10) 0%, rgba(24,28,20,0) 68%), #4a4d44`},children:[(0,F.jsx)(`div`,{"data-sylva-floor":``,className:`pointer-events-none absolute inset-0 z-0`}),(0,F.jsx)(`canvas`,{"data-sylva-scene":``,className:`pointer-events-none absolute inset-0 z-[3] block h-full w-full opacity-0 transition-opacity duration-[450ms] ease-out motion-reduce:transition-none [.is-ready>&]:opacity-100`}),(0,F.jsx)(`div`,{"data-sylva-stage":``,"aria-hidden":`true`})]})}function L(){return(0,F.jsx)(`div`,{className:`relative h-[190px] w-[340px] max-w-full overflow-hidden rounded-xl border border-border`,children:(0,F.jsx)(I,{})})}export{L as default};