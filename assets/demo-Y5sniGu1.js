import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";import{t as i}from"./use-reduced-motion-DW6ty6mW.js";var a=t(n(),1),o=e(),s=2,c=6,l=8,u=1,d=1e3,f=.6,p=977,m=255,h=4,g=1,_=.5,v=1,y=[`var(--color-green, oklch(0.78 0.16 148))`,`var(--color-blue, oklch(0.79 0.11 196))`,`var(--color-brand, oklch(0.70 0.17 318))`],b=[[.399,.826,.48],[.323,.817,.822],[.79,.471,.886]],x=`#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`,S=`#version 300 es
precision highp float;

out vec4 fragColor;

uniform vec2 uRes;
uniform float uTime;
uniform float uBands;
uniform float uSpeed;
uniform float uBlur;
uniform float uIntensity;
uniform float uDirection;
uniform float uGrain;
uniform float uSeed;
uniform float uPixel;
uniform int uColorCount;
uniform vec3 uColors[6];

const int MAX_BANDS = 8;

float hash21(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

// Grain hash: the per-frame seed is folded in so the pattern is reborn every
// frame instead of sitting on the screen like dust on the glass.
float grainHash(vec2 p, float seed) {
  return fract(sin(dot(p, vec2(12.9898, 78.233)) + seed * 1.6180339) * 43758.5453123);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

// Two-octave detail, normalised to 0..1. Used where a second octave changes
// the silhouette; anything that only needs a slow scalar uses sines instead,
// because every octave is four more transcendentals per fragment.
float fbm2(vec2 p) {
  float value = vnoise(p) * 0.5 + vnoise(p * 2.07 + 9.31) * 0.25;
  return value * 1.3333333;
}

// Three-octave meander for the ribbon path, normalised to 0..1.
float fbm3(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;
  for (int i = 0; i < 3; i++) {
    value += amplitude * vnoise(p);
    p = p * 2.03 + 7.13;
    amplitude *= 0.5;
  }
  return value * 1.1428571;
}

vec3 bandColor(int index) {
  int count = max(uColorCount, 1);
  int slot = index - (index / count) * count;
  return uColors[slot];
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float flow = mix(1.0, -1.0, uDirection);
  float y = mix(uv.y, 1.0 - uv.y, uDirection);

  // Vertical falloff: dense near the base, dissolving towards the far edge
  // the way a real aurora thins out as it climbs.
  float rise = smoothstep(-0.10, 0.26, y);
  float fade = 1.0 - smoothstep(0.16, 1.08, y);
  float envelope = rise * fade * fade;

  vec3 accum = vec3(0.0);
  float alpha = 0.0;
  float bandCount = clamp(uBands, 1.0, float(MAX_BANDS));
  float spacing = 0.92 / bandCount;
  float t = uTime * uSpeed;

  for (int i = 0; i < MAX_BANDS; i++) {
    if (float(i) >= bandCount) {
      break;
    }
    float fi = float(i);
    float seed = fi * 13.37;

    // Path: a three-octave meander, a faster single-octave wobble and a slow
    // sine fold, all evaluated per height, so each ribbon folds along its own
    // length instead of sliding across as a rigid bar.
    float driftA = fbm3(vec2(y * 1.35 + seed, t * 0.16 + seed)) - 0.5;
    float driftB = vnoise(vec2(y * 3.40 - seed, t * 0.27 + seed * 0.5)) - 0.5;
    float fold = sin(y * 4.1 + t * 0.42 * flow + seed) * 0.045;
    float center = 0.04 + spacing * (fi + 0.5) + driftA * 0.52 + driftB * 0.18 + fold;

    // Width and softness vary ALONG the ribbon, pinching towards both ends.
    float widthNoise = fbm2(vec2(y * 2.7 + seed * 2.0, t * 0.22 + seed));
    float pinch = smoothstep(0.0, 0.22, y) * (1.0 - smoothstep(0.55, 1.08, y));
    float width = (0.010 + uBlur * 0.052)
      * mix(0.30, 1.85, widthNoise)
      * (0.45 + 0.75 * pinch);
    width = max(width, 0.0025);

    // A bright narrow core wrapped in a much wider halo that falls off at the
    // edges, rather than one flat gaussian per ribbon.
    float dx = (uv.x - center) / width;
    float d2 = dx * dx;
    float core = exp(-d2 * 2.60);
    float halo = exp(-d2 * 0.22);
    float ribbon = core * 1.30 + halo * 0.34;

    // Fine vertical striations scrolling along the flow direction, and a slow
    // brightness swell. The swell is two sines, not another noise octave.
    float rays = 0.45 + 0.85 * fbm2(vec2(uv.x * 13.0 + seed, y * 1.7 - flow * t * 0.55));
    float breathe = 0.78 + 0.22 * sin(t * 0.31 + seed) * cos(t * 0.17 + seed * 0.7);

    float weight = ribbon * envelope * rays * breathe * 0.46;
    vec3 hot = mix(bandColor(i), vec3(1.0), clamp(core * 0.42, 0.0, 0.45));
    accum += hot * weight;
    alpha += weight;
  }

  // Ground haze so the ribbons sit inside atmosphere rather than on nothing.
  float haze = envelope * (1.0 - smoothstep(0.0, 0.58, y)) * 0.10;
  accum += bandColor(0) * haze;
  alpha += haze;

  alpha = clamp(alpha * uIntensity, 0.0, 1.0);
  accum = max(accum * uIntensity, vec3(0.0));

  if (uGrain > 0.0) {
    // One grain cell per CSS pixel. Two hashes averaged give a triangular
    // distribution, which reads far more photographic than a flat one, and
    // costs two extra sines rather than a whole extra noise octave.
    vec2 cell = floor(gl_FragCoord.xy / max(uPixel, 1.0));
    float g = grainHash(cell, uSeed) + grainHash(cell + vec2(41.7, 17.3), uSeed + 7.31) - 1.0;
    float amp = uGrain * 0.42;

    // Modulate the light where there is light...
    accum *= 1.0 + g * amp * 1.10;

    // ...then lay a symmetric veil over the WHOLE surface. Positive grain adds
    // light; negative grain adds coverage with no colour, which darkens the
    // backdrop through the premultiplied blend. Without the second half the
    // grain would only ever brighten, and empty areas would stay glassy.
    float bright = max(g, 0.0) * amp * 0.48;
    float dark = max(-g, 0.0) * amp * 0.34;
    accum += vec3(bright);
    alpha = clamp(alpha + bright + dark, 0.0, 1.0);
  }

  fragColor = vec4(max(accum, vec3(0.0)), alpha);
}`,C=new Float32Array([-1,-1,1,-1,-1,1,1,1]),w=(e,t,n)=>Math.max(t,Math.min(n,e)),T=e=>e.trim().startsWith(`--`)?`var(${e.trim()})`:e.trim(),E=e=>typeof e==`boolean`?e?f:0:w(e,0,1),D=(e,t)=>{let n=document.createElement(`span`);n.style.display=`none`,t.append(n);let r=document.createElement(`canvas`);r.width=1,r.height=1;let i=r.getContext(`2d`,{willReadFrequently:!0}),a=e.map((e,t)=>{let r=b[t%b.length];if(!i)return r;n.style.color=``,n.style.color=T(e);let a=window.getComputedStyle(n).color;if(!a)return r;i.clearRect(0,0,1,1),i.fillStyle=`#000000`,i.fillStyle=a,i.fillRect(0,0,1,1);let{data:o}=i.getImageData(0,0,1,1);return[o[0]/m,o[1]/m,o[2]/m]});return n.remove(),a},O=(e,t,n)=>{let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null},k=e=>{let t=e.getContext(`webgl2`,{alpha:!0,antialias:!1,premultipliedAlpha:!0});if(!t)return null;let n=O(t,t.VERTEX_SHADER,x),r=O(t,t.FRAGMENT_SHADER,S),i=t.createProgram();if(!(n&&r&&i))return null;if(t.attachShader(i,n),t.attachShader(i,r),t.linkProgram(i),t.deleteShader(n),t.deleteShader(r),!t.getProgramParameter(i,t.LINK_STATUS))return t.deleteProgram(i),null;t.useProgram(i);let a=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,a),t.bufferData(t.ARRAY_BUFFER,C,t.STATIC_DRAW);let o=t.getAttribLocation(i,`aPosition`);t.enableVertexAttribArray(o),t.vertexAttribPointer(o,2,t.FLOAT,!1,0,0),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA);let l=t.getUniformLocation(i,`uRes`),u=t.getUniformLocation(i,`uTime`),f=t.getUniformLocation(i,`uBands`),m=t.getUniformLocation(i,`uSpeed`),y=t.getUniformLocation(i,`uBlur`),T=t.getUniformLocation(i,`uIntensity`),E=t.getUniformLocation(i,`uDirection`),D=t.getUniformLocation(i,`uGrain`),k=t.getUniformLocation(i,`uSeed`),A=t.getUniformLocation(i,`uPixel`),j=t.getUniformLocation(i,`uColorCount`),M=t.getUniformLocation(i,`uColors`),N=new Float32Array(18),P=performance.now(),F={bands:h,blur:_,colors:b,direction:0,grain:0,intensity:v,speed:g},I=b.length,L=1,R=0,z=0,B=!1,V=!1,H=()=>{I=w(F.colors.length,1,c);for(let e=0;e<I;e++){let t=F.colors[e]??b[0];N[e*3]=t[0],N[e*3+1]=t[1],N[e*3+2]=t[2]}};H();let U=()=>{let n=e.getBoundingClientRect(),r=Math.min(window.devicePixelRatio||1,s);L=r;let i=Math.max(1,Math.round(n.width*r)),a=Math.max(1,Math.round(n.height*r));(e.width!==i||e.height!==a)&&(e.width=i,e.height=a,t.viewport(0,0,i,a))},W=()=>{V||(R=(R+1)%p,t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.uniform2f(l,e.width,e.height),t.uniform1f(u,(performance.now()-P)/d),t.uniform1f(f,F.bands),t.uniform1f(m,F.speed),t.uniform1f(y,F.blur),t.uniform1f(T,F.intensity),t.uniform1f(E,F.direction),t.uniform1f(D,F.grain),t.uniform1f(k,R),t.uniform1f(A,L),t.uniform1i(j,I),t.uniform3fv(M,N),t.drawArrays(t.TRIANGLE_STRIP,0,4))},G=()=>{!V&&B&&(W(),z=requestAnimationFrame(G))};return U(),{destroy:()=>{V=!0,B=!1,cancelAnimationFrame(z),a&&t.deleteBuffer(a),t.deleteProgram(i)},render:()=>{U(),W()},resize:()=>{U(),B||W()},setRunning:e=>{V||B===e||(B=e,e?z=requestAnimationFrame(G):cancelAnimationFrame(z))},setSettings:e=>{F=e,H()}}},A=({bands:e=h,blur:t=_,children:n,className:s,colors:c=y,direction:d=`up`,intensity:f=v,noise:p=0,paused:m=!1,speed:x=g})=>{let S=i(),C=(0,a.useRef)(null),O=(0,a.useRef)(null),A=(0,a.useRef)(null),[j,M]=(0,a.useState)(!0),[N,P]=(0,a.useState)(!1),[F,I]=(0,a.useState)(b),L=c.join(`|`),R=E(p);(0,a.useEffect)(()=>{let e=C.current;e&&I(D(L.split(`|`),e))},[L]),(0,a.useEffect)(()=>{let e=O.current;if(!e)return;let t=k(e);if(A.current=t,M(t!==null),!t)return;let n=new ResizeObserver(()=>t.resize());return n.observe(e),()=>{n.disconnect(),t.destroy(),A.current=null}},[]),(0,a.useEffect)(()=>{let e=C.current;if(!(e&&j))return;let t=!0,n=()=>{P(t&&document.visibilityState===`visible`)},r=new IntersectionObserver(e=>{t=e.some(e=>e.isIntersecting),n()});return r.observe(e),document.addEventListener(`visibilitychange`,n),n(),()=>{r.disconnect(),document.removeEventListener(`visibilitychange`,n)}},[j]),(0,a.useEffect)(()=>{let n=A.current;n&&(n.setSettings({bands:w(Math.round(e),u,l),blur:w(t,0,1),colors:F,direction:+(d===`down`),grain:R,intensity:w(f,0,1),speed:Math.max(x,0)}),n.render())},[e,t,d,R,f,F,x]),(0,a.useEffect)(()=>{let e=A.current;if(!e)return;let t=N&&!m&&!S;e.setRunning(t),t||e.render()},[N,m,S]);let z=c.map((e,t)=>`radial-gradient(58% 96% at ${14+t*(72/Math.max(c.length,1))}% ${d===`up`?108:-8}%, ${T(e)} 0%, transparent 68%)`).join(`, `);return(0,o.jsxs)(`div`,{className:r(`relative isolate overflow-hidden`,s),ref:C,children:[j?(0,o.jsx)(`div`,{"aria-hidden":`true`,className:`pointer-events-none absolute inset-0`,children:(0,o.jsx)(`canvas`,{className:`h-full w-full`,ref:O})}):(0,o.jsx)(`div`,{"aria-hidden":`true`,className:`pointer-events-none absolute inset-0 opacity-70 blur-2xl`,style:{backgroundImage:z}}),(0,o.jsx)(`div`,{className:`relative z-10`,children:n})]})};function j(){let[e,t]=(0,a.useState)(!1);return(0,o.jsxs)(`div`,{className:`smooth-scope flex w-[340px] flex-col items-center gap-3`,children:[(0,o.jsx)(A,{bands:4,blur:.34,className:`aspect-[16/10] w-full rounded-xl bg-neutral-900 [&_canvas]:brightness-150`,colors:[`#22c55e`,`#3b82f6`,`#ec4899`],paused:e,speed:2.2}),(0,o.jsx)(`button`,{className:`rounded-full border border-border px-3 py-1 text-xs text-foreground hover:bg-muted`,onClick:()=>t(e=>!e),type:`button`,children:e?`Resume`:`Pause`})]})}export{j as default};