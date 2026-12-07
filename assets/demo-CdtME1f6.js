import{At as e,It as t,Nt as n,r}from"./index-DlHoi3o8.js";import{t as i}from"./use-reduced-motion-DW6ty6mW.js";import{Dt as a,Q as o,R as s,St as c,W as l,X as u,h as d,kt as f,mt as p,p as m,pt as h,r as g,tt as _,u as v}from"./three.module-Cgn1SRv3.js";import{t as y}from"./utils-Bf1by-XQ.js";var b=t(n(),1),x=e(),S=e=>{let t=window.matchMedia(`(prefers-reduced-motion: reduce)`);return t.addEventListener(`change`,e),()=>t.removeEventListener(`change`,e)};function C(){return(0,b.useSyncExternalStore)(S,()=>window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,()=>!0)}var w;function T(){if(w!==void 0)return w;try{let e=document.createElement(`canvas`).getContext(`webgl2`);w=!!e,e?.getExtension(`WEBGL_lose_context`)?.loseContext()}catch{w=!1}return w}var E=()=>()=>{},D=class extends b.Component{state={failed:!1};static getDerivedStateFromError(){return{failed:!0}}render(){return this.state.failed?this.props.fallback:this.props.children}};function O({children:e,className:t,style:n,imageSrc:r,label:i=`ObsidianUI visual effect`}){let a=(0,b.useSyncExternalStore)(E,T,()=>!1),o=(0,x.jsx)(`div`,{role:`img`,"aria-label":i,className:`absolute inset-0 bg-cover bg-center`,style:{backgroundImage:r?`url(${JSON.stringify(r)})`:void 0}});return(0,x.jsxs)(`div`,{className:y(`relative isolate h-[28rem] w-full overflow-hidden bg-black`,t),style:{containerType:`size`,...n},children:[o,a&&(0,x.jsx)(D,{fallback:o,children:e})]})}function k({className:e,size:t=20,color:n=`currentColor`,duration:a=1.5,style:o,...s}){let c=`gooey-${(0,b.useId)().replace(/:/g,``)}`,l=i();return(0,x.jsxs)(r.div,{role:`status`,"aria-label":`Loading`,className:y(`flex items-center justify-center`,e),style:o,...s,children:[(0,x.jsx)(`svg`,{"aria-hidden":`true`,focusable:`false`,className:`absolute h-0 w-0`,children:(0,x.jsx)(`defs`,{children:(0,x.jsxs)(`filter`,{id:c,children:[(0,x.jsx)(`feGaussianBlur`,{in:`SourceGraphic`,stdDeviation:`3`,result:`blur`}),(0,x.jsx)(`feColorMatrix`,{in:`blur`,mode:`matrix`,values:`1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7`,result:`gooey`}),(0,x.jsx)(`feBlend`,{in:`SourceGraphic`,in2:`gooey`})]})})}),(0,x.jsx)(`span`,{"aria-hidden":`true`,className:`flex gap-1`,style:{filter:`url(#${c})`},children:[0,1,2].map(e=>(0,x.jsx)(r.span,{className:`rounded-full`,style:{width:t,height:t,backgroundColor:n},animate:l?void 0:{x:[0,15,0,-15,0],scale:[1,1.2,1,1.2,1]},transition:{duration:a,ease:`easeInOut`,repeat:1/0,delay:e*.2}},e))})]})}var A={cellSize:.75,zoomLevel:1.25,lerpFactor:.075,borderColor:`rgba(255, 255, 255, 0.15)`,backgroundColor:`rgba(0, 0, 0, 1)`,textColor:`rgba(128, 128, 128, 1)`,hoverColor:`rgba(255, 255, 255, 0)`},j=[{title:`Motion Study`,year:2024},{title:`Idle Form`,year:2023},{title:`Blur Signal`,year:2024},{title:`Still Drift`,year:2023},{title:`Tidewalk`,year:2024},{title:`Core Motion`,year:2022},{title:`White Bloom`,year:2024},{title:`Backrun`,year:2023},{title:`Rushline`,year:2024},{title:`Afterimage`,year:2023},{title:`Shadowhead`,year:2022},{title:`Opal Lace`,year:2024},{title:`Glassprint`,year:2024},{title:`Redshift`,year:2023},{title:`White Noise`,year:2023},{title:`Twin Field`,year:2024},{title:`Petalloop`,year:2023},{title:`Ghostwalk`,year:2024},{title:`Heatwave`,year:2023},{title:`Sky Drift`,year:2024},{title:`Spindle`,year:2022},{title:`Pacer`,year:2023},{title:`Stride`,year:2024},{title:`Cryo Pulse`,year:2022},{title:`Velvet Blur`,year:2024}],M=[12,28,45,160,190,210,230,260,285,310,335,350,95,120,140,175,200,220,245,270,295,320,5,60,80].map((e,t)=>{let n=`<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(${e} 70% 62%)"/><stop offset="1" stop-color="hsl(${(e+40+t*7)%360} 55% 28%)"/></linearGradient><radialGradient id="r" cx="0.3" cy="0.3" r="0.7"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><rect width="512" height="512" fill="url(#g)"/><rect width="512" height="512" fill="url(#r)"/></svg>`;return`data:image/svg+xml;charset=utf-8,${encodeURIComponent(n)}`}),N=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,P=`
  uniform vec2 uOffset;
  uniform vec2 uResolution;
  uniform vec4 uBorderColor;
  uniform vec4 uHoverColor;
  uniform vec4 uBackgroundColor;
  uniform vec2 uMousePos;
  uniform float uZoom;
  uniform float uCellSize;
  uniform float uTextureCount;
  uniform sampler2D uImageAtlas;
  uniform sampler2D uTextAtlas;
  varying vec2 vUv;

  void main() {
    vec2 screenUV = (vUv - 0.5) * 2.0;
    float radius = length(screenUV);
    float distortion = 1.0 - 0.08 * radius * radius;
    vec2 distortedUV = screenUV * distortion;
    vec2 aspectRatio = vec2(uResolution.x / uResolution.y, 1.0);
    vec2 worldCoord = distortedUV * aspectRatio;
    worldCoord *= uZoom;
    worldCoord += uOffset;
    vec2 cellPos = worldCoord / uCellSize;
    vec2 cellId = floor(cellPos);
    vec2 cellUV = fract(cellPos);
    vec2 mouseScreenUV = (uMousePos / uResolution) * 2.0 - 1.0;
    mouseScreenUV.y = -mouseScreenUV.y;
    float mouseRadius = length(mouseScreenUV);
    float mouseDistortion = 1.0 - 0.08 * mouseRadius * mouseRadius;
    vec2 mouseDistortedUV = mouseScreenUV * mouseDistortion;
    vec2 mouseWorldCoord = mouseDistortedUV * aspectRatio;
    mouseWorldCoord *= uZoom;
    mouseWorldCoord += uOffset;
    vec2 mouseCellPos = mouseWorldCoord / uCellSize;
    vec2 mouseCellId = floor(mouseCellPos);
    vec2 cellCenter = cellId + 0.5;
    vec2 mouseCellCenter = mouseCellId + 0.5;
    float cellDistance = length(cellCenter - mouseCellCenter);
    float hoverIntensity = 1.0 - smoothstep(0.4, 0.7, cellDistance);
    bool isHovered = hoverIntensity > 0.0 && uMousePos.x >= 0.0;
    vec3 backgroundColor = uBackgroundColor.rgb;
    if (isHovered) {
      backgroundColor = mix(uBackgroundColor.rgb, uHoverColor.rgb, hoverIntensity * uHoverColor.a);
    }
    float lineWidth = 0.005;
    float gridX = smoothstep(0.0, lineWidth, cellUV.x) * smoothstep(0.0, lineWidth, 1.0 - cellUV.x);
    float gridY = smoothstep(0.0, lineWidth, cellUV.y) * smoothstep(0.0, lineWidth, 1.0 - cellUV.y);
    float gridMask = gridX * gridY;
    float imageSize = 0.6;
    float imageBorder = (1.0 - imageSize) * 0.5;
    vec2 imageUV = (cellUV - imageBorder) / imageSize;
    float edgeSmooth = 0.01;
    vec2 imageMask = smoothstep(-edgeSmooth, edgeSmooth, imageUV) *
                    smoothstep(-edgeSmooth, edgeSmooth, 1.0 - imageUV);
    float imageAlpha = imageMask.x * imageMask.y;
    bool inImageArea = imageUV.x >= 0.0 && imageUV.x <= 1.0 && imageUV.y >= 0.0 && imageUV.y <= 1.0;
    float textHeight = 0.08;
    float textY = 0.88;
    bool inTextArea = cellUV.x >= 0.05 && cellUV.x <= 0.95 && cellUV.y >= textY && cellUV.y <= (textY + textHeight);
    float texIndex = mod(cellId.x + cellId.y * 3.0, uTextureCount);
    vec3 color = backgroundColor;
    if (inImageArea && imageAlpha > 0.0) {
      float atlasSize = ceil(sqrt(uTextureCount));
      vec2 atlasPos = vec2(mod(texIndex, atlasSize), floor(texIndex / atlasSize));
      vec2 atlasUV = (atlasPos + imageUV) / atlasSize;
      atlasUV.y = 1.0 - atlasUV.y;
      vec3 imageColor = texture2D(uImageAtlas, atlasUV).rgb;
      color = mix(color, imageColor, imageAlpha);
    }
    if (inTextArea) {
      vec2 textCoord = vec2((cellUV.x - 0.05) / 0.9, (cellUV.y - textY) / textHeight);
      textCoord.y = 1.0 - textCoord.y;
      float atlasSize = ceil(sqrt(uTextureCount));
      vec2 atlasPos = vec2(mod(texIndex, atlasSize), floor(texIndex / atlasSize));
      vec2 atlasUV = (atlasPos + textCoord) / atlasSize;
      vec4 textColor = texture2D(uTextAtlas, atlasUV);
      color = mix(backgroundColor, textColor.rgb, textColor.a);
    }
    vec3 borderRGB = uBorderColor.rgb;
    float borderAlpha = uBorderColor.a;
    color = mix(color, borderRGB, (1.0 - gridMask) * borderAlpha);
    float fade = 1.0 - smoothstep(1.2, 1.8, radius);
    gl_FragColor = vec4(color * fade, 1.0);
  }
`;function F(e){let t=e.match(/rgba?\(([^)]+)\)/);if(!t)return[1,1,1,1];let n=t[1].split(`,`);return[parseFloat(n[0])/255,parseFloat(n[1])/255,parseFloat(n[2])/255,parseFloat(n[3]??`1`)]}function I(e,t,n){let r=document.createElement(`canvas`);r.width=2048,r.height=256;let i=r.getContext(`2d`);i&&(i.clearRect(0,0,2048,256),i.font=`80px monospace`,i.fillStyle=n,i.textBaseline=`middle`,i.imageSmoothingEnabled=!1,i.textAlign=`left`,i.fillText(String(e).toUpperCase(),30,128),i.textAlign=`right`,i.fillText(String(t),2018,128));let a=new v(r);return a.wrapS=m,a.wrapT=m,a.minFilter=u,a.magFilter=u,a.flipY=!1,a.generateMipmaps=!1,a}function L(){let e=document.createElement(`canvas`);e.width=e.height=512;let t=e.getContext(`2d`);return t&&(t.fillStyle=`#111`,t.fillRect(0,0,512,512)),new v(e)}function R(e){return new Promise(t=>{let n=new Image,r=0;/^https?:\/\//.test(e)&&(n.crossOrigin=`anonymous`),n.decoding=`async`,n.onload=async()=>{try{await n.decode()}catch{}let e=new c(n);e.wrapS=m,e.wrapT=m,e.minFilter=s,e.magFilter=s,e.flipY=!1,e.needsUpdate=!0,t(e)},n.onerror=()=>{r===0?(r=1,n.src=`${e}${e.includes(`?`)?`&`:`?`}retry=1`):t(null)},n.src=e})}function z(e,t=!1){let n=Math.ceil(Math.sqrt(e.length)),r=document.createElement(`canvas`);r.width=r.height=n*512;let i=r.getContext(`2d`);if(i){t?i.clearRect(0,0,r.width,r.height):(i.fillStyle=`black`,i.fillRect(0,0,r.width,r.height));let a=e.find(e=>e.source?.data??e.image),o=a?.source?.data??a?.image;e.forEach((e,t)=>{let r=t%n*512,a=Math.floor(t/n)*512,s=e.source?.data??e.image;if(s)try{i.drawImage(s,r,a,512,512)}catch{o&&i.drawImage(o,r,a,512,512)}})}let a=new v(r);return a.wrapS=m,a.wrapT=m,a.minFilter=s,a.magFilter=s,a.flipY=!1,a}function B({images:e,items:t,cellSize:n,zoomLevel:r,showHint:i,reducedMotion:s}){let c=(0,b.useRef)(null),[u,m]=(0,b.useState)(!1);return(0,b.useEffect)(()=>{let i=c.current;if(!i)return;m(!1);let u=!1,v=0,y,b,x,S,C,w,T=[],E={isDragging:!1,previousPointer:{x:0,y:0},offset:{x:0,y:0},targetOffset:{x:0,y:0},mousePosition:{x:-1,y:-1},zoom:1,targetZoom:1},D=new h,O=new o(-1,1,1,-1,.1,10);O.position.z=1,y=new g({antialias:!0,alpha:!1}),y.setSize(i.clientWidth,i.clientHeight),y.setPixelRatio(Math.min(window.devicePixelRatio||1,2));let k=F(A.backgroundColor);y.setClearColor(new d(k[0],k[1],k[2]),k[3]),y.domElement.style.display=`block`,y.domElement.style.width=`100%`,y.domElement.style.height=`100%`,y.domElement.style.touchAction=`none`,i.appendChild(y.domElement);let j=s?1:A.lerpFactor,M=s?1:r,B=()=>{v=requestAnimationFrame(B),E.offset.x+=(E.targetOffset.x-E.offset.x)*j,E.offset.y+=(E.targetOffset.y-E.offset.y)*j,E.zoom+=(E.targetZoom-E.zoom)*j,b?.material.uniforms&&(b.material.uniforms.uOffset.value.set(E.offset.x,E.offset.y),b.material.uniforms.uZoom.value=E.zoom),y.render(D,O)},V=e=>{let t=y.domElement.getBoundingClientRect();E.mousePosition.x=e.clientX-t.left,E.mousePosition.y=e.clientY-t.top,b?.material.uniforms.uMousePos.value.set(E.mousePosition.x,E.mousePosition.y)},H=(e,t)=>{E.isDragging=!0,E.previousPointer.x=e,E.previousPointer.y=t},U=(e,t)=>{if(!E.isDragging)return;let n=e-E.previousPointer.x,r=t-E.previousPointer.y;(Math.abs(n)>2||Math.abs(r)>2)&&E.targetZoom===1&&(E.targetZoom=M),E.targetOffset.x-=n*.003,E.targetOffset.y+=r*.003,E.previousPointer.x=e,E.previousPointer.y=t},W=()=>{E.isDragging=!1,E.targetZoom=1},G=e=>{e.preventDefault(),i.setPointerCapture?.(e.pointerId),H(e.clientX,e.clientY)},K=e=>{V(e),U(e.clientX,e.clientY)},q=e=>{i.hasPointerCapture?.(e.pointerId)&&i.releasePointerCapture(e.pointerId),W()},J=()=>{E.mousePosition.x=E.mousePosition.y=-1,b?.material.uniforms.uMousePos.value.set(-1,-1),W()},Y=()=>{let e=i.clientWidth,t=i.clientHeight;e&&t&&(O.updateProjectionMatrix(),y.setSize(e,t),y.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),b?.material.uniforms.uResolution.value.set(e,t))};return(async()=>{let r=await Promise.all(e.map(e=>R(e)));if(u){r.forEach(e=>e?.dispose());return}let o=r.find(Boolean)??L(),s=r.map(e=>e??o);T.push(...new Set(s));let c=t.map(e=>I(e.title,e.year,A.textColor));if(T.push(...c),C=z(s,!1),w=z(c,!0),u)return;let d={uOffset:{value:new a(0,0)},uResolution:{value:new a(i.clientWidth,i.clientHeight)},uBorderColor:{value:new f(...F(A.borderColor))},uHoverColor:{value:new f(...F(A.hoverColor))},uBackgroundColor:{value:new f(...F(A.backgroundColor))},uMousePos:{value:new a(-1,-1)},uZoom:{value:1},uCellSize:{value:n},uTextureCount:{value:e.length},uImageAtlas:{value:C},uTextAtlas:{value:w}};x=new _(2,2),S=new p({vertexShader:N,fragmentShader:P,uniforms:d}),b=new l(x,S),D.add(b),i.addEventListener(`pointerdown`,G),i.addEventListener(`pointermove`,K),i.addEventListener(`pointerup`,q),i.addEventListener(`pointercancel`,q),i.addEventListener(`pointerleave`,J),window.addEventListener(`resize`,Y),B(),m(!0)})(),()=>{u=!0,cancelAnimationFrame(v),i.removeEventListener(`pointerdown`,G),i.removeEventListener(`pointermove`,K),i.removeEventListener(`pointerup`,q),i.removeEventListener(`pointercancel`,q),i.removeEventListener(`pointerleave`,J),window.removeEventListener(`resize`,Y),T.forEach(e=>e.dispose()),C?.dispose(),w?.dispose(),x?.dispose(),S?.dispose(),y?.dispose(),y?.domElement?.parentNode===i&&i.removeChild(y.domElement)}},[e,t,n,r,s]),(0,x.jsxs)(`div`,{className:`absolute inset-0 cursor-grab active:cursor-grabbing`,style:{touchAction:`none`},children:[(0,x.jsx)(`div`,{ref:c,className:`absolute inset-0`,style:{opacity:+!!u}}),u?null:(0,x.jsx)(`div`,{className:`absolute inset-0 z-20 flex items-center justify-center bg-black text-white`,role:`status`,"aria-live":`polite`,children:(0,x.jsx)(k,{})}),u&&i?(0,x.jsx)(`div`,{className:`pointer-events-none absolute bottom-6 left-1/2 z-10 -translate-x-1/2 font-mono text-[0.6rem] uppercase tracking-[0.2em] text-white/20`,children:`drag to explore`}):null]})}function V({images:e=M,items:t=j,cellSize:n=A.cellSize,zoomLevel:r=A.zoomLevel,showHint:i=!0,className:a,style:o}={}){let s=C(),c=e.length?e:M,l=c.map((e,n)=>t[n%t.length]??{title:`Study ${n+1}`,year:`2024`});return(0,x.jsx)(O,{className:y(`bg-black`,a),style:o,label:`ObsidianUI Art Gallery`,children:(0,x.jsx)(B,{images:c,items:l,cellSize:n,zoomLevel:r,showHint:i,reducedMotion:s})})}function H(){return(0,x.jsx)(V,{className:`h-[26rem] rounded-xl`})}export{H as default};