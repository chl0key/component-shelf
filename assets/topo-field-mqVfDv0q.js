import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";var i=t(n(),1),a=`
attribute vec2 a_position;
void main() { gl_Position = vec4(a_position, 0.0, 1.0); }
`;function o(e){return`
precision highp float;
uniform vec2 u_resolution;
uniform float u_time;
uniform float u_dpr;

vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }
float snoise(vec2 v){
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy) );
  vec2 x0 = v -   i + dot(i, C.xx);
  vec2 i1; i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz; x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 )) + i.x + vec3(0.0, i1.x, 1.0 ));
  vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
  m = m*m; m = m*m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5; vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox; m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
  vec3 g; g.x  = a0.x  * x0.x  + h.x  * x0.y; g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  st.x *= u_resolution.x / u_resolution.y;
  float gridSize = 48.0 * u_dpr;
  vec2 gridSt = gl_FragCoord.xy / gridSize;
  vec2 gridFract = fract(gridSt);
  float lineThickness = 1.0 / gridSize;
  float gridLines = step(1.0 - lineThickness, gridFract.x) + step(1.0 - lineThickness, gridFract.y);
  gridLines = clamp(gridLines, 0.0, 1.0) * ${e?`0.55`:`0.12`};
  float noiseScale = 1.4;
  vec2 noisePos = st * noiseScale + vec2(u_time * 0.015, u_time * 0.025);
  float n = snoise(noisePos) * 0.5 + 0.5;
  float numBands = 10.0;
  float bandVal = n * numBands;
  float triangleWave = abs(fract(bandVal) - 0.5) * 2.0;
  ${e?`float topoLines = smoothstep(0.03, 0.00, triangleWave) * 0.95;`:`float topoLines = smoothstep(0.02, 0.00, triangleWave) * 0.45;`}
  ${e?`vec3 paper = vec3(0.933, 0.945, 0.965);
      vec3 ink = vec3(0.12, 0.14, 0.18);
      float lines = clamp(gridLines + topoLines, 0.0, 1.0);
      vec3 color = mix(paper, ink, lines);`:`vec3 color = vec3(0.0);
      color += vec3(1.0) * gridLines;
      color += vec3(1.0) * topoLines;`}
  gl_FragColor = vec4(color, 1.0);
}
`}function s(e,t){let n=e.getContext(`webgl`,{alpha:!1,antialias:!1,depth:!1});if(!n)return{resize(){},frame(){},dispose(){}};let r=(e,t)=>{let r=n.createShader(e);return n.shaderSource(r,t),n.compileShader(r),r},i=r(n.VERTEX_SHADER,a),s=r(n.FRAGMENT_SHADER,o(t.mode===`light`)),c=n.createProgram();n.attachShader(c,i),n.attachShader(c,s),n.linkProgram(c),n.useProgram(c);let l=n.createBuffer();n.bindBuffer(n.ARRAY_BUFFER,l),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),n.STATIC_DRAW);let u=n.getAttribLocation(c,`a_position`);n.enableVertexAttribArray(u),n.vertexAttribPointer(u,2,n.FLOAT,!1,0,0);let d=n.getUniformLocation(c,`u_resolution`),f=n.getUniformLocation(c,`u_time`),p=n.getUniformLocation(c,`u_dpr`);function m(t,r){let i=Math.min(window.devicePixelRatio||1,2);e.width=Math.max(1,Math.floor(t*i)),e.height=Math.max(1,Math.floor(r*i)),n.viewport(0,0,e.width,e.height),n.uniform2f(d,e.width,e.height),n.uniform1f(p,i)}function h(e){n.uniform1f(f,e*.001),n.drawArrays(n.TRIANGLE_STRIP,0,4)}function g(){n.deleteBuffer(l),n.deleteProgram(c),n.deleteShader(i),n.deleteShader(s),n.getExtension(`WEBGL_lose_context`)?.loseContext()}return{resize:m,frame:h,dispose:g}}var c=e(),l={dark:`#000000`,light:`#eef1f6`};function u({mode:e=`dark`,speed:t=1,className:n=``}){let a=(0,i.useRef)(null),o=(0,i.useRef)(null),u=(0,i.useRef)(t);u.current=Math.min(3,Math.max(0,t));let d=e===`light`?`light`:`dark`;return(0,i.useEffect)(()=>{let e=a.current,t=o.current;if(!e||!t)return;let n=s(t,{mode:d}),r=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,i=0,c=!0,l=performance.now(),f=0,p=e=>{f+=(e-l)*u.current,l=e,n.frame(f),i=c&&!document.hidden?requestAnimationFrame(p):0},m=()=>{r||i||!c||document.hidden||(l=performance.now(),i=requestAnimationFrame(p))},h=()=>{i&&cancelAnimationFrame(i),i=0},g=()=>{let t=e.getBoundingClientRect();n.resize(t.width,t.height),(r||!i)&&n.frame(f)},_=new ResizeObserver(g),v=new IntersectionObserver(([e])=>{c=e?.isIntersecting??!0,c?m():h()}),y=()=>document.hidden?h():m();return _.observe(e),v.observe(e),document.addEventListener(`visibilitychange`,y),g(),m(),()=>{h(),_.disconnect(),v.disconnect(),document.removeEventListener(`visibilitychange`,y),n.dispose()}},[d]),(0,c.jsx)(`div`,{ref:a,className:r(`relative isolate h-full w-full min-h-0 min-w-0 overflow-hidden`,n),style:{background:l[d]},role:`img`,"aria-label":`Flowing topographic contour lines over a fine grid`,children:(0,c.jsx)(`canvas`,{ref:o,className:`absolute inset-0 block h-full w-full`})})}export{u as t};