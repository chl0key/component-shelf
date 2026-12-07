import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";var i=t(n(),1),a=`
attribute vec4 aVertexPosition;
void main() {
    gl_Position = aVertexPosition;
}
`,o=`
precision highp float;
uniform vec2 u_resolution;
uniform float u_time;

mat2 rot(float a) {
    float s = sin(a), c = cos(a);
    return mat2(c, -s, s, c);
}

void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    vec2 p = uv * 2.0 - 1.0;
    p.x *= u_resolution.x / u_resolution.y;

    vec2 flow_uv = p;
    float time = u_time * 0.4;

    for(float i = 1.0; i < 4.0; i++) {
        flow_uv *= rot(time * 0.1);
        flow_uv.x += sin(flow_uv.y * 2.0 * i + time) * 0.5;
        flow_uv.y += cos(flow_uv.x * 1.5 * i - time * 0.8) * 0.5;
    }

    float intensity = sin(flow_uv.x * 2.0 + flow_uv.y * 3.0) * 0.5 + 0.5;

    vec3 col_dark = vec3(0.02, 0.0, 0.0);
    vec3 col_red = vec3(0.8, 0.1, 0.05);
    vec3 col_bright = vec3(1.0, 0.6, 0.2);

    vec3 fluid_color = mix(col_dark, col_red, smoothstep(0.2, 0.6, intensity));
    fluid_color = mix(fluid_color, col_bright, smoothstep(0.7, 1.0, intensity));

    float gridSize = 6.0; 
    vec2 grid_uv = gl_FragCoord.xy / gridSize;
    vec2 cell_uv = fract(grid_uv) - 0.5;

    float dist = length(cell_uv);
    float radius = intensity * 0.45; 
    float dot_mask = smoothstep(radius, radius - 0.1, dist);

    vec3 final_color = mix(vec3(0.0), fluid_color, dot_mask);
    final_color += fluid_color * 0.15;

    gl_FragColor = vec4(final_color, 1.0);
}
`;function s(e,t,n){let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null}function c(e){let t=e.getContext(`webgl`,void 0);if(!t)return null;let n=s(t,t.VERTEX_SHADER,a),r=s(t,t.FRAGMENT_SHADER,o),i=t.createProgram();if(!n||!r||!i)return null;t.attachShader(i,n),t.attachShader(i,r),t.linkProgram(i),t.useProgram(i);let c=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,c),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW);let l=t.getAttribLocation(i,`aVertexPosition`);t.enableVertexAttribArray(l),t.vertexAttribPointer(l,2,t.FLOAT,!1,0,0);let u=t.getUniformLocation(i,`u_resolution`),d=t.getUniformLocation(i,`u_time`),f=.5,p=.5,m=.5,h=.5;return{resize(n,r){let i=Math.min(window.devicePixelRatio||1,1);e.width=Math.max(1,Math.round(n*i)),e.height=Math.max(1,Math.round(r*i)),t.viewport(0,0,e.width,e.height)},render(n){m+=(f-m)*1,h+=(p-h)*1,t.uniform2f(u,e.width,e.height),t.uniform1f(d,n),t.drawArrays(t.TRIANGLE_STRIP,0,4)},setPointer(e,t){f=e,p=t},dispose(){t.deleteBuffer(c),t.deleteProgram(i),t.deleteShader(n),t.deleteShader(r),t.getExtension(`WEBGL_lose_context`)?.loseContext()}}}var l=e();function u({className:e=``}){let t=(0,i.useRef)(null),n=(0,i.useRef)(null);return(0,i.useEffect)(()=>{let e=t.current,r=n.current;if(!e||!r)return;let i=c(r);if(!i)return;let a=performance.now(),o=0,s=!0,l=()=>{let t=e.getBoundingClientRect();i.resize(t.width,t.height)},u=e=>{i.render((e-a)/1e3),o=s&&!document.hidden?requestAnimationFrame(u):0},d=()=>{s&&!document.hidden&&!o&&(o=requestAnimationFrame(u))},f=new ResizeObserver(l),p=new IntersectionObserver(([e])=>{s=e?.isIntersecting??!0,!s&&o&&(cancelAnimationFrame(o),o=0),d()});return f.observe(e),p.observe(e),document.addEventListener(`visibilitychange`,d),l(),o=requestAnimationFrame(u),()=>{o&&cancelAnimationFrame(o),f.disconnect(),p.disconnect(),document.removeEventListener(`visibilitychange`,d),i.dispose()}},[]),(0,l.jsx)(`div`,{ref:t,role:`img`,"aria-label":`A red and orange fluid drawn through a halftone dot grid`,className:r(`relative isolate h-full w-full min-h-0 min-w-0 overflow-hidden bg-[#000000]`,e),children:(0,l.jsx)(`canvas`,{ref:n,className:`absolute inset-0 block h-full w-full`})})}function d(){return(0,l.jsx)(`div`,{className:`relative h-[190px] w-[340px] max-w-full overflow-hidden rounded-xl border border-border`,children:(0,l.jsx)(u,{})})}export{d as default};