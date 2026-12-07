import{t as e}from"./utils-Bf1by-XQ.js";import{At as t,It as n,Nt as r}from"./index-DlHoi3o8.js";var i=n(r(),1),a=t(),o={aberration:.8,balance:.5,blobScale:3,chroma:1,colors:[`#ff5aab`,`#ffd4e9`,`#d93088`],contrast:1,duration:7,flow:.6,glow:0,grain:.6,inner:.38,iridescence:0,lightX:-.6,lightY:-1,refraction:.25,rim:1.3,shading:.05,shift:.23,softness:.005,specular:.2,turbulence:.4,wobble:0},s=4,c=2,l=255,u=.04045,d=Math.PI*2,f=1e3/60,p=.65,m=5,h=`120px`,g=`#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,_=`#version 300 es
precision highp float;
precision highp int;   // the hash needs full 32-bit ints

uniform vec2  uRes;
uniform float uPhase;
uniform vec3  uLab[4];
uniform float uCount;
uniform float uScaleN;
uniform float uFlow;
uniform float uTurb;
uniform float uShift;
uniform float uBalance;
uniform float uChroma;
uniform float uContrast;
uniform float uRim;
uniform float uSpec;
uniform float uInner;
uniform float uShading;
uniform float uRefract;
uniform float uIrid;
uniform float uAberr;
uniform float uGrain;
uniform float uSoft;
uniform float uWobble;
uniform float uGlow;
uniform vec3  uLight;

out vec4 fragColor;

const float TAU = 6.28318530718;
const float RAD = 0.86;         // sphere radius in uv units; the rest is glow room
const float RMAX = 1.0 / RAD;   // radius reached at the nearest canvas edge

/* MurmurHash3 finalizer, Austin Appleby, public domain. Exact at any lattice
   coordinate, so unlike a fract(sin(...)) hash it never bands as the input
   grows — which matters for the grain, whose input runs into the thousands. */
uint hashU(uint x) {
  x ^= x >> 16; x *= 0x85EBCA6Bu;
  x ^= x >> 13; x *= 0xC2B2AE35u;
  x ^= x >> 16;
  return x;
}
uint hashU2(uvec2 p) { return hashU(p.x * 0x9E3779B9u ^ hashU(p.y)); }
uint hashU3(uvec3 p) { return hashU(p.x * 0x9E3779B9u ^ hashU(p.y) ^ hashU(p.z) * 0x27D4EB2Fu); }
float rand2(ivec2 p) { return float(hashU2(uvec2(p + 4096)) >> 8) / 16777216.0; }
float rand3(ivec3 p) { return float(hashU3(uvec3(p + 4096)) >> 8) / 16777216.0; }

float vnoise(vec2 p) {
  ivec2 i = ivec2(floor(p));
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(rand2(i),               rand2(i + ivec2(1, 0)), u.x),
             mix(rand2(i + ivec2(0, 1)), rand2(i + ivec2(1, 1)), u.x), u.y);
}

float fbm(vec2 p) {
  float s = 0.0, a = 0.5;
  for (int k = 0; k < 3; k++) { s += a * vnoise(p); p *= 2.03; a *= 0.5; }
  return s / 0.875;
}

/* Each point walks its own circle, completing exactly one turn per loop. */
vec2 flowField(vec2 p) {
  float ang = TAU * vnoise(p + 11.3) + uPhase;
  float mag = 0.35 + 0.65 * vnoise(p + 27.9);
  return vec2(cos(ang), sin(ang)) * mag;
}

/* Fresnel-driven hue rotation in the a/b plane — thin-film sheen. */
vec3 iridesce(vec3 lab, float f) {
  float a = uIrid * f * -2.2;
  float c = cos(a), s = sin(a);
  return vec3(lab.x, c * lab.y - s * lab.z, s * lab.y + c * lab.z);
}

vec3 labRamp(float x) {
  float xx = clamp(x, 0.0, 1.0) * (uCount - 1.0);
  vec3 c = mix(uLab[0], uLab[1], clamp(xx, 0.0, 1.0));
  c = mix(c, uLab[2], clamp(xx - 1.0, 0.0, 1.0));
  c = mix(c, uLab[3], clamp(xx - 2.0, 0.0, 1.0));
  return c;
}

vec3 paletteLab(float t) {
  float x = pow(clamp(0.5 + 0.5 * cos(TAU * t), 0.0, 1.0), uBalance);
  vec3 lab = labRamp(x);
  float ang = TAU * (t * 2.0 + 0.123);
  lab.yz += 0.17 * uChroma * length(lab.yz) * vec2(sin(ang), cos(ang * 1.37 + 1.1));
  /* Cap to roughly the sRGB chroma ceiling. Scaling a/b keeps the hue angle;
     overshooting and clamping RGB later posterises into flat patches. */
  float ch = length(lab.yz);
  if (ch > 0.33) { lab.yz *= 0.33 / ch; }
  lab.x = clamp(0.5 + (lab.x - 0.5) * uContrast, 0.0, 1.0);
  return lab;
}

/* OkLab transform, Björn Ottosson, public domain. */
vec3 oklabToLinear(vec3 c) {
  float l_ = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m_ = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s_ = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  vec3 lms = vec3(l_ * l_ * l_, m_ * m_ * m_, s_ * s_ * s_);
  return mat3( 4.0767416621, -1.2684380046, -0.0041960863,
              -3.3077115913,  2.6097574011, -0.7034186147,
               0.2309699292, -0.3413193965,  1.7076147010) * lms;
}

vec3 linearToSrgb(vec3 c) {
  c = clamp(c, 0.0, 1.0);
  vec3 lo = c * 12.92;
  vec3 hi = 1.055 * pow(max(c, 1e-5), vec3(1.0 / 2.4)) - 0.055;
  return mix(lo, hi, step(0.0031308, c));
}

void main() {
  vec2 uv = (gl_FragCoord.xy * 2.0 - uRes) / min(uRes.x, uRes.y);
  uv /= RAD;

  /* Silhouette wobble. Integer harmonics of the angle keep it continuous all
     the way round; integer multiples of the phase keep it periodic in time.
     Faded in with radius so the rim deforms like a drop while the core stays
     put — which also keeps it away from atan()'s singularity at the centre. */
  if (uWobble > 0.0) {
    float r0 = length(uv);
    float th = atan(uv.y, uv.x + 1e-6);
    float wob = 0.60 * sin(3.0 * th + uPhase)
              + 0.40 * sin(5.0 * th - 2.0 * uPhase)
              + 0.25 * sin(7.0 * th + 3.0 * uPhase);
    uv *= 1.0 - uWobble * 0.055 * wob * smoothstep(0.0, 0.5, r0);
  }

  float r = length(uv);
  vec2 pd = uv / max(r, 1.0);
  float z = sqrt(max(1.0 - dot(pd, pd), 0.0));
  vec3 n = vec3(pd, z);

  /* Domain warping. The base fBm is static; all the motion comes from warping
     its input through the looping flow field, and nesting a second warp is
     what turns smooth blobs into marbled, ink-in-water flow. */
  vec2 p0 = (pd - n.xy * uRefract) * uScaleN;
  vec2 p1 = p0 + uFlow * flowField(p0);
  vec2 p2 = p1 + uTurb * flowField(p1 * 1.7 + 5.2);
  float t = mix(0.5, fbm(p2 + 3.7), 1.35) + uShift;

  float fres3 = pow(1.0 - n.z, 3.0);
  vec3 lab = iridesce(paletteLab(t), fres3);

  vec3 base;
  if (uAberr > 0.001) {
    // Dispersion: the palette lookup shifts per channel, strongest at the rim.
    float d = uAberr * 0.05 * r * r;
    base = vec3(oklabToLinear(iridesce(paletteLab(t - d), fres3)).r,
                oklabToLinear(lab).g,
                oklabToLinear(iridesce(paletteLab(t + d), fres3)).b);
  } else {
    base = oklabToLinear(lab);
  }
  base = max(base, 0.0);

  // Lighting is added in linear light, which is where it belongs.
  vec3 L = normalize(uLight);
  vec3 col = mix(base, vec3(clamp(dot(n, L), 0.0, 1.0)), uShading);

  // Internal scatter offset away from the highlight: a translucent body rather
  // than a lit opaque ball.
  vec2 op = pd + L.xy * 0.45;
  col += uInner * exp(-dot(op, op) * 2.2) * base;

  vec3 half_ = normalize(L + vec3(0.0, 0.0, 1.0));
  col += pow(1.0 - n.z, 8.0) * uRim
       + pow(max(dot(n, half_), 0.0), 24.3) * uSpec;

  vec3 lit = linearToSrgb(col);
  vec3 flat_ = linearToSrgb(base);

  // Never thinner than ~1.5 device px, so the rim stays smooth when the
  // character is rendered small.
  float w = max(uSoft, 1.5 * fwidth(r));
  float body = 1.0 - smoothstep(1.0 - w, 1.0, r);

  /* The halo has to reach exactly zero before the canvas boundary. Left alone
     it is still ~1.5/255 at the edge and gets cut off square, which shows the
     canvas box as a faint rectangle around the orb. */
  float glowF = uGlow * exp(-max(r - 1.0, 0.0) * 20.0);
  glowF *= 1.0 - smoothstep(0.45, 1.0, (r - 1.0) / (RMAX - 1.0));
  float alpha = clamp(body + glowF * (1.0 - body), 0.0, 1.0);

  vec3 outCol = mix(flat_, lit, body);

  // Grain plus an always-on deband dither, stepped to 24 frames per loop so it
  // animates without breaking the seam.
  int frame = int(uPhase / TAU * 24.0);
  outCol += (rand3(ivec3(ivec2(gl_FragCoord.xy), frame)) - 0.5)
          * (uGrain * 0.1 + 1.0 / 255.0);

  outCol = clamp(outCol, 0.0, 1.0);
  fragColor = vec4(outCol * alpha, alpha);   // premultiplied
}`,v=e=>{let t=document.createElement(`span`);t.style.color=e,document.body.appendChild(t);let n=getComputedStyle(t).color;t.remove();let r=document.createElement(`canvas`);r.width=1,r.height=1;let i=r.getContext(`2d`,{willReadFrequently:!0});if(!i)return[1,0,0];i.fillStyle=n,i.fillRect(0,0,1,1);let[a,o,s]=i.getImageData(0,0,1,1).data,[c,d,f]=[a,o,s].map(e=>{let t=e/l;return t<=u?t/12.92:((t+.055)/1.055)**2.4}),p=Math.cbrt(.4122214708*c+.5363325363*d+.0514459929*f),m=Math.cbrt(.2119034982*c+.6806995451*d+.1073969566*f),h=Math.cbrt(.0883024619*c+.2817188376*d+.6299787005*f);return[.2104542553*p+.793617785*m-.0040720468*h,1.9779984951*p-2.428592205*m+.4505937099*h,.0259040371*p+.7827717662*m-.808675766*h]},y=(e,t,n)=>{let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null};function b({className:t,size:n=240,...r}){let l=(0,i.useRef)(null),[u,b]=(0,i.useState)(!0),x=(0,i.useRef)(null),S=(0,i.useRef)({...o,...r});S.current={...o,...r},(0,i.useEffect)(()=>{let e=l.current;if(!e)return;let t=e.getContext(`webgl2`,{alpha:!0,antialias:!1,depth:!1,powerPreference:`low-power`,premultipliedAlpha:!0,stencil:!1});if(!t){b(!1);return}let n=y(t,t.VERTEX_SHADER,g),r=y(t,t.FRAGMENT_SHADER,_),i=t.createProgram();if(!(n&&r&&i)||(t.attachShader(i,n),t.attachShader(i,r),t.linkProgram(i),t.deleteShader(n),t.deleteShader(r),!t.getProgramParameter(i,t.LINK_STATUS))){b(!1);return}t.useProgram(i),b(!0),t.disable(t.DEPTH_TEST),t.disable(t.BLEND);let a=e=>t.getUniformLocation(i,e),o={aberr:a(`uAberr`),balance:a(`uBalance`),chroma:a(`uChroma`),contrast:a(`uContrast`),count:a(`uCount`),flow:a(`uFlow`),glow:a(`uGlow`),grain:a(`uGrain`),inner:a(`uInner`),irid:a(`uIrid`),lab:a(`uLab`),light:a(`uLight`),phase:a(`uPhase`),refract:a(`uRefract`),res:a(`uRes`),rim:a(`uRim`),scaleN:a(`uScaleN`),shading:a(`uShading`),shift:a(`uShift`),soft:a(`uSoft`),spec:a(`uSpec`),turb:a(`uTurb`)},u=()=>{let e=S.current,n=e.colors.slice(0,s),r=new Float32Array(12);for(let e=0;e<s;e++){let[t,i,a]=v(n[Math.min(e,n.length-1)]);r[e*3]=t,r[e*3+1]=i,r[e*3+2]=a}t.uniform3fv(o.lab,r),t.uniform1f(o.count,Math.max(2,Math.min(n.length,s))),t.uniform1f(o.scaleN,1.45/Math.max(e.blobScale,.05)),t.uniform1f(o.flow,e.flow),t.uniform1f(o.turb,e.turbulence),t.uniform1f(o.shift,e.shift),t.uniform1f(o.balance,m**((.5-e.balance)*2)),t.uniform1f(o.chroma,e.chroma),t.uniform1f(o.contrast,e.contrast),t.uniform1f(o.rim,e.rim),t.uniform1f(o.spec,e.specular),t.uniform1f(o.inner,e.inner),t.uniform1f(o.shading,e.shading),t.uniform1f(o.refract,e.refraction),t.uniform1f(o.irid,e.iridescence),t.uniform1f(o.aberr,e.aberration),t.uniform1f(o.grain,e.grain),t.uniform1f(o.soft,e.softness),t.uniform1f(a(`uWobble`),e.wobble),t.uniform1f(o.glow,e.glow),t.uniform3f(o.light,e.lightX,e.lightY,p)},C=n=>{let r=n?.devicePixelContentBoxSize,i,a;if(r?.length)i=r[0].inlineSize,a=r[0].blockSize;else{let t=Math.min(window.devicePixelRatio||1,c),n=e.getBoundingClientRect();i=Math.round(n.width*t),a=Math.round(n.height*t)}return i=Math.max(1,i),a=Math.max(1,a),e.width===i&&e.height===a?!1:(e.width=i,e.height=a,t.viewport(0,0,i,a),t.uniform2f(o.res,i,a),!0)},w=()=>{t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.TRIANGLES,0,3)},T=0,E=0,D=0,O=0,k=!1,A=!0,j=window.matchMedia(`(prefers-reduced-motion: reduce)`),M=e=>{O=requestAnimationFrame(M);let n=D?Math.min(e-D,100):f;D=e,E+=n,E<f-n*.5||(T=(T+E/1e3/S.current.duration)%1,E=0,t.uniform1f(o.phase,T*d),w())},N=()=>{k||j.matches||S.current.paused||!A||(k=!0,D=0,E=0,O=requestAnimationFrame(M))},P=()=>{k=!1,O&&cancelAnimationFrame(O),O=0},F=()=>{j.matches||S.current.paused?(P(),j.matches&&t.uniform1f(o.phase,0),w()):N()};x.current=()=>{u(),F(),k||w()},u(),C(),t.uniform1f(o.phase,0),w();let I=new ResizeObserver(e=>{C(e[0])&&!k&&w()});try{I.observe(e,{box:`device-pixel-content-box`})}catch{I.observe(e)}let L=new IntersectionObserver(e=>{A=e.at(-1)?.isIntersecting??!0,A?N():P()},{rootMargin:h});return L.observe(e),j.addEventListener(`change`,F),F(),()=>{x.current=null,P(),I.disconnect(),L.disconnect(),j.removeEventListener(`change`,F),t.deleteProgram(i)}},[]),(0,i.useEffect)(()=>{x.current?.()});let C=typeof n==`number`?`${n}px`:n;if(!u){let n=(r.colors??o.colors).slice(0,s);return(0,a.jsx)(`div`,{"aria-hidden":`true`,className:e(`block rounded-full`,t),style:{backgroundImage:`radial-gradient(circle at 32% 28%, ${n.join(`, `)})`,height:C,width:C}})}return(0,a.jsx)(`canvas`,{"aria-hidden":`true`,className:e(`block`,t),ref:l,style:{height:C,width:C},tabIndex:-1})}var x={bloom:{aberration:.8,blobScale:3,colors:[`#ff5aab`,`#ffedf6`],inner:.38,rim:1.3},drop:{aberration:.2,blobScale:2.4,colors:[`#a92f72`,`#ffa1d0`],glow:.55,grain:.2,rim:1.1,turbulence:.55,wobble:.8},ember:{blobScale:4.2,colors:[`#ed286e`,`#ffc3d9`],flow:.85,inner:.7,rim:.6,shading:0,specular:.1,turbulence:.6},glass:{blobScale:1.7,colors:[`#391129`,`#d13987`,`#ffa1d0`,`#fff4fa`],contrast:1.2,inner:.22,iridescence:.5,rim:2,specular:.7}},S=({preset:e})=>(0,a.jsx)(`div`,{className:`flex items-center justify-center p-8`,children:(0,a.jsx)(b,{...x[e],size:280})}),C=()=>(0,a.jsx)(S,{preset:`bloom`}),w={Bloom:C,Drop:()=>(0,a.jsx)(S,{preset:`drop`}),Ember:()=>(0,a.jsx)(S,{preset:`ember`}),Features:C,Glass:()=>(0,a.jsx)(S,{preset:`glass`})};function T(){return(0,a.jsx)(C,{})}function E(){return(0,a.jsx)(`div`,{className:`smooth-scope flex w-full items-center justify-center`,children:(0,a.jsx)(T,{})})}export{E as default,w as demoScenes};