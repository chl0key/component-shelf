import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{t as r}from"./utils-Bf1by-XQ.js";var i=t(n(),1),a=`
  attribute vec2 position;
  varying vec2 vUv;
  void main() {
    vUv = position * 0.5 + 0.5;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`,o=`
                uniform float u_time;
                uniform vec2 u_resolution;
                uniform float u_interactive_fidelity;
                varying vec2 vUv;

                mat2 rotate2d(float _angle){
                    return mat2(cos(_angle),-sin(_angle),
                                sin(_angle),cos(_angle));
                }

                void main() {
                    vec2 p = vUv * 2.0 - 1.0;
                    p.x *= u_resolution.x / u_resolution.y;
                    p = rotate2d(0.55) * p;

                    vec3 color = vec3(0.0);
                    float spread = 0.06 * (0.3 + u_interactive_fidelity * 0.7);

                    for(int i = 0; i < 3; i++) {
                        float offset = float(1 - i) * spread;
                        float y = p.y + offset + (sin(p.x * 2.5 - u_time * 1.5) * 0.12);
                        float wave = smoothstep(0.85, 0.99, sin(y * 6.0 + u_time * 2.0) * 0.5 + 0.5);
                        
                        // Modulating color mixing logic for the violet-indigo theme
                        if(i == 0) color.r += wave * 1.2; 
                        if(i == 1) color.g += wave * 0.5; 
                        if(i == 2) color.b += wave * 1.8; 
                    }

                    float vignette = exp(-length(vUv * 2.0 - 1.0) * 0.8);
                    color *= vignette;

                    gl_FragColor = vec4(color, 1.0);
                }
            `,s=e(),c={speed:1,fidelity:.5,scale:1,brightness:1,opacity:1,hue:0,saturation:1};function l(e,t,n){let r=e.createShader(t);if(!r)throw Error(`Unable to create Stream Convergence shader`);if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(r)??`Stream Convergence shader compilation failed`);return r}function u({className:e=``,...t}){let n=(0,i.useRef)(null),u=(0,i.useRef)(null),d=(0,i.useRef)({...c,...t});d.current={...c,...t},(0,i.useEffect)(()=>{let e=n.current,t=u.current;if(!e||!t)return;let r=t.getContext(`webgl`,{alpha:!0,antialias:!1});if(!r)return;let i=l(r,r.VERTEX_SHADER,a),s=l(r,r.FRAGMENT_SHADER,`precision highp float;\n${o}`),c=r.createProgram();if(!c)return;if(r.attachShader(c,i),r.attachShader(c,s),r.linkProgram(c),!r.getProgramParameter(c,r.LINK_STATUS))throw Error(r.getProgramInfoLog(c)??`Stream Convergence program link failed`);r.useProgram(c);let f=r.createBuffer();r.bindBuffer(r.ARRAY_BUFFER,f),r.bufferData(r.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),r.STATIC_DRAW);let p=r.getAttribLocation(c,`position`);r.enableVertexAttribArray(p),r.vertexAttribPointer(p,2,r.FLOAT,!1,0,0);let m=r.getUniformLocation(c,`u_time`),h=r.getUniformLocation(c,`u_resolution`),g=r.getUniformLocation(c,`u_interactive_fidelity`),_=0,v=!0,y=()=>{let n=e.getBoundingClientRect(),i=Math.min(window.devicePixelRatio||1,2);t.width=Math.max(1,Math.round(n.width*i)),t.height=Math.max(1,Math.round(n.height*i)),r.viewport(0,0,t.width,t.height),r.uniform2f(h,t.width,t.height)},b=e=>{let t=d.current;r.uniform1f(m,e*3e-4*t.speed),r.uniform1f(g,t.fidelity),r.drawArrays(r.TRIANGLES,0,6),_=v&&!document.hidden?requestAnimationFrame(b):0},x=new ResizeObserver(y),S=new IntersectionObserver(([e])=>{v=e?.isIntersecting??!0,v&&!_&&(_=requestAnimationFrame(b)),!v&&_&&(cancelAnimationFrame(_),_=0)});return x.observe(e),S.observe(e),y(),_=requestAnimationFrame(b),()=>{_&&cancelAnimationFrame(_),x.disconnect(),S.disconnect(),r.deleteBuffer(f),r.deleteShader(i),r.deleteShader(s),r.deleteProgram(c)}},[]);let f=d.current;return(0,s.jsx)(`div`,{ref:n,className:r(`relative isolate h-full w-full min-h-0 min-w-0 overflow-hidden bg-[#030304]`,e),children:(0,s.jsx)(`canvas`,{ref:u,className:`absolute inset-0 block h-full w-full`,style:{opacity:f.opacity,filter:`hue-rotate(${f.hue}deg) saturate(${f.saturation}) brightness(${f.brightness})`,transform:`scale(${f.scale})`}})})}export{u as t};