import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";var i=t(n(),1),a=`
attribute vec2 position;
void main() {
    gl_Position = vec4(position, 0.0, 1.0);
}
`,o=`
precision highp float;
uniform vec2 iResolution;
uniform float iTime;
uniform vec2 uMouse;

vec2 barrel(vec2 uv, float amt) {
    vec2 cc = uv - 0.5;
    float r = dot(cc, cc);
    return uv + cc * r * amt;
}

float rand(vec2 co) {
    return fract(sin(dot(co, vec2(12.9898,78.233))) * 43758.5453);
}

void main() {
    vec2 uv = gl_FragCoord.xy / iResolution.xy;

    // Parallax drift based on uMouse
    vec2 mouseOffset = (uMouse - 0.5) * 0.05;
    uv += mouseOffset;

    // Barrel distortion curvature
    uv = barrel(uv, 0.2);

    // Clamp edges
    if(uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) {
        gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0);
        return;
    }

    // Dot matrix resolution
    vec2 gridCount = vec2(100.0, 100.0 * (iResolution.y / iResolution.x));
    vec2 gridUv = fract(uv * gridCount);
    vec2 id = floor(uv * gridCount);

    // Radial symmetry distance
    vec2 cc = id / gridCount - 0.5;
    float dist = length(cc);

    // Slow breathing pulse
    float pulse = sin(iTime * 1.5 - dist * 10.0) * 0.5 + 0.5;

    // Dot formulation
    float dotSize = 0.35 * pulse;
    float d = length(gridUv - 0.5);
    float circle = smoothstep(dotSize, dotSize - 0.05, d);

    // Digital scanlines
    float scanline = sin(uv.y * 800.0) * 0.03;

    // Randomized flicker
    float flicker = rand(vec2(iTime, id.y)) > 0.98 ? 0.4 : 1.0;

    // Base color compilation (Tinted Monotone Purple)
    vec3 col = vec3(circle * pulse * flicker);
    col -= scanline;
    col *= vec3(0.7, 0.3, 1.0); // Purple tint

    // Vignette edge masking
    col *= smoothstep(0.8, 0.2, dist);

    gl_FragColor = vec4(col, 1.0);
}
`;function s(e,t,n){let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null}function c(e){let t=e.getContext(`webgl`,{alpha:!0,antialias:!1});if(!t)return null;let n=s(t,t.VERTEX_SHADER,a),r=s(t,t.FRAGMENT_SHADER,o),i=t.createProgram();if(!n||!r||!i)return null;t.attachShader(i,n),t.attachShader(i,r),t.linkProgram(i),t.useProgram(i);let c=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,c),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW);let l=t.getAttribLocation(i,`position`);t.enableVertexAttribArray(l),t.vertexAttribPointer(l,2,t.FLOAT,!1,0,0);let u=t.getUniformLocation(i,`iResolution`),d=t.getUniformLocation(i,`iTime`),f=t.getUniformLocation(i,`uMouse`),p=.5,m=.5,h=.5,g=.5;return{resize(n,r){let i=Math.min(window.devicePixelRatio||1,1);e.width=Math.max(1,Math.round(n*i)),e.height=Math.max(1,Math.round(r*i)),t.viewport(0,0,e.width,e.height)},render(n){h+=(p-h)*1,g+=(m-g)*1,t.uniform2f(u,e.width,e.height),t.uniform1f(d,n),f&&t.uniform2f(f,h,g),t.drawArrays(t.TRIANGLE_STRIP,0,4)},setPointer(e,t){p=e,m=t},dispose(){t.deleteBuffer(c),t.deleteProgram(i),t.deleteShader(n),t.deleteShader(r),t.getExtension(`WEBGL_lose_context`)?.loseContext()}}}var l=e();function u({className:e=``}){let t=(0,i.useRef)(null),n=(0,i.useRef)(null);return(0,i.useEffect)(()=>{let e=t.current,r=n.current;if(!e||!r)return;let i=c(r);if(!i)return;let a=performance.now(),o=0,s=!0,l=()=>{let t=e.getBoundingClientRect();i.resize(t.width,t.height)},u=e=>{i.render((e-a)/1e3),o=s&&!document.hidden?requestAnimationFrame(u):0},d=()=>{s&&!document.hidden&&!o&&(o=requestAnimationFrame(u))},f=new ResizeObserver(l),p=new IntersectionObserver(([e])=>{s=e?.isIntersecting??!0,!s&&o&&(cancelAnimationFrame(o),o=0),d()}),m=t=>{let n=e.getBoundingClientRect();i.setPointer((t.clientX-n.left)/Math.max(1,n.width),1-(t.clientY-n.top)/Math.max(1,n.height))},h=()=>i.setPointer(.5,.5);return e.addEventListener(`pointermove`,m),e.addEventListener(`pointerleave`,h),f.observe(e),p.observe(e),document.addEventListener(`visibilitychange`,d),l(),o=requestAnimationFrame(u),()=>{o&&cancelAnimationFrame(o),f.disconnect(),p.disconnect(),document.removeEventListener(`visibilitychange`,d),e.removeEventListener(`pointermove`,m),e.removeEventListener(`pointerleave`,h),i.dispose()}},[]),(0,l.jsx)(`div`,{ref:t,role:`img`,"aria-label":`A curved purple dot matrix pulsing out from the centre`,className:r(`relative isolate h-full w-full min-h-0 min-w-0 overflow-hidden bg-[#030305]`,e),children:(0,l.jsx)(`canvas`,{ref:n,className:`absolute inset-0 block h-full w-full mix-blend-screen`})})}function d(){return(0,l.jsx)(`div`,{className:`relative h-[190px] w-[340px] max-w-full overflow-hidden rounded-xl border border-border`,children:(0,l.jsx)(u,{})})}export{d as default};