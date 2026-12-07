import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";var r=t(n(),1);function i(){if(typeof document>`u`)return`light`;let e=document.documentElement.getAttribute(`data-theme`);return e===`light`||e===`dark`?e:window.matchMedia?.(`(prefers-color-scheme: dark)`).matches?`dark`:`light`}function a(){let[e,t]=(0,r.useState)(i);return(0,r.useEffect)(()=>{let e=()=>t(i()),n=new MutationObserver(e);n.observe(document.documentElement,{attributes:!0,attributeFilter:[`data-theme`]});let r=window.matchMedia?.(`(prefers-color-scheme: dark)`);return r?.addEventListener(`change`,e),()=>{n.disconnect(),r?.removeEventListener(`change`,e)}},[]),{theme:e,resolvedTheme:e}}var o=e(),s={Checks:0,Stripes:1,Edge:2},c={Prism:{color1:`#050505`,color2:`#66B3FF`,color3:`#FFFFFF`,lightColors:{color1:`#FAFAFA`,color2:`#66B3FF`,color3:`#050505`},rotation:-50,proportion:1,scale:.01,speed:30,distortion:0,swirl:50,swirlIterations:16,softness:47,offset:-299,shape:`Checks`,shapeSize:45},Lava:{color1:`#FF9F21`,color2:`#FF0303`,color3:`#000000`,lightColors:{color1:`#FF9F21`,color2:`#FF0303`,color3:`#FAFAFA`},rotation:114,proportion:100,scale:.52,speed:30,distortion:7,swirl:18,swirlIterations:20,softness:100,offset:717,shape:`Edge`,shapeSize:12},Plasma:{color1:`#B566FF`,color2:`#000000`,color3:`#000000`,lightColors:{color1:`#B566FF`,color2:`#FAFAFA`,color3:`#FAFAFA`},rotation:0,proportion:63,scale:.75,speed:30,distortion:5,swirl:61,swirlIterations:5,softness:100,offset:-168,shape:`Checks`,shapeSize:28},Pulse:{color1:`#66FF85`,color2:`#000000`,color3:`#000000`,lightColors:{color1:`#66FF85`,color2:`#FAFAFA`,color3:`#FAFAFA`},rotation:-167,proportion:92,scale:0,speed:20,distortion:54,swirl:75,swirlIterations:3,softness:28,offset:-813,shape:`Checks`,shapeSize:79},Vortex:{color1:`#000000`,color2:`#FFFFFF`,color3:`#000000`,lightColors:{color1:`#FAFAFA`,color2:`#000000`,color3:`#FAFAFA`},rotation:50,proportion:41,scale:.4,speed:20,distortion:0,swirl:100,swirlIterations:3,softness:5,offset:-744,shape:`Stripes`,shapeSize:80},Mist:{color1:`#050505`,color2:`#FF66B8`,color3:`#050505`,lightColors:{color1:`#FAFAFA`,color2:`#FF66B8`,color3:`#FAFAFA`},rotation:0,proportion:33,scale:.48,speed:39,distortion:4,swirl:65,swirlIterations:5,softness:100,offset:-235,shape:`Edge`,shapeSize:48}};function l({config:e={preset:`Prism`},noise:t,radius:n=`0px`,style:i,className:l}){let d=(0,r.useRef)(null),p=(0,r.useRef)(null),m=(0,r.useRef)(void 0),h=(0,r.useRef)(0),[g,_]=(0,r.useState)(!1),{resolvedTheme:v}=a();(0,r.useEffect)(()=>(_(!0),()=>_(!1)),[]);let y=(0,r.useMemo)(()=>{if(e.preset===`custom`)return{color1:e.color1,color2:e.color2,color3:e.color3,rotation:e.rotation??0,proportion:e.proportion??35,scale:e.scale??1,speed:e.speed??25,distortion:e.distortion??12,swirl:e.swirl??80,swirlIterations:e.swirlIterations??10,softness:e.softness??100,offset:e.offset??0,shape:e.shape??`Checks`,shapeSize:e.shapeSize??10};let t=c[e.preset]||c.Prism,n=g&&v===`light`&&t.lightColors;return{...t,...n?t.lightColors:null,speed:e.speed??t.speed}},[e,g,v]);return(0,r.useEffect)(()=>{let e=d.current,t=p.current;if(!e||!t||!g)return;let n=e.getContext(`webgl2`,{premultipliedAlpha:!0,alpha:!0,antialias:!0});if(!n)return;let r=n.createShader(n.VERTEX_SHADER);n.shaderSource(r,`#version 300 es
    in vec4 a_position;
    void main() {
      gl_Position = a_position;
    }`),n.compileShader(r);let i=n.createShader(n.FRAGMENT_SHADER);n.shaderSource(i,f),n.compileShader(i);let a=n.createProgram();n.attachShader(a,r),n.attachShader(a,i),n.linkProgram(a),n.useProgram(a);let o=n.createBuffer();n.bindBuffer(n.ARRAY_BUFFER,o),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),n.STATIC_DRAW);let c=n.getAttribLocation(a,`a_position`);n.enableVertexAttribArray(c),n.vertexAttribPointer(c,2,n.FLOAT,!1,0,0);let l={u_time:n.getUniformLocation(a,`u_time`),u_resolution:n.getUniformLocation(a,`u_resolution`),u_pixelRatio:n.getUniformLocation(a,`u_pixelRatio`),u_scale:n.getUniformLocation(a,`u_scale`),u_rotation:n.getUniformLocation(a,`u_rotation`),u_color1:n.getUniformLocation(a,`u_color1`),u_color2:n.getUniformLocation(a,`u_color2`),u_color3:n.getUniformLocation(a,`u_color3`),u_proportion:n.getUniformLocation(a,`u_proportion`),u_softness:n.getUniformLocation(a,`u_softness`),u_shape:n.getUniformLocation(a,`u_shape`),u_shapeScale:n.getUniformLocation(a,`u_shapeScale`),u_distortion:n.getUniformLocation(a,`u_distortion`),u_swirl:n.getUniformLocation(a,`u_swirl`),u_swirlIterations:n.getUniformLocation(a,`u_swirlIterations`)},_=()=>{let r=t.clientWidth,i=t.clientHeight,a=window.devicePixelRatio||1;e.width=r*a,e.height=i*a,e.style.width=`${r}px`,e.style.height=`${i}px`,n.viewport(0,0,e.width,e.height)};_();let v=new ResizeObserver(_);v.observe(t),h.current=performance.now();let b=t=>{let r=(t-h.current)/1e3,i=y.speed/100*5;n.uniform1f(l.u_time,r*i+y.offset*.01),n.uniform2f(l.u_resolution,e.width,e.height),n.uniform1f(l.u_pixelRatio,window.devicePixelRatio||1),n.uniform1f(l.u_scale,y.scale),n.uniform1f(l.u_rotation,y.rotation*Math.PI/180);let a=u(y.color1),o=u(y.color2),c=u(y.color3);n.uniform4f(l.u_color1,a[0],a[1],a[2],a[3]),n.uniform4f(l.u_color2,o[0],o[1],o[2],o[3]),n.uniform4f(l.u_color3,c[0],c[1],c[2],c[3]),n.uniform1f(l.u_proportion,y.proportion/100),n.uniform1f(l.u_softness,y.softness/100),n.uniform1f(l.u_shape,s[y.shape]),n.uniform1f(l.u_shapeScale,y.shapeSize/100),n.uniform1f(l.u_distortion,y.distortion/50),n.uniform1f(l.u_swirl,y.swirl/100),n.uniform1f(l.u_swirlIterations,y.swirl===0?0:y.swirlIterations),n.drawArrays(n.TRIANGLES,0,6),m.current=requestAnimationFrame(b)};return m.current=requestAnimationFrame(b),()=>{m.current!==void 0&&cancelAnimationFrame(m.current),v.disconnect(),n.deleteProgram(a),n.deleteShader(r),n.deleteShader(i),n.deleteBuffer(o)}},[g,y]),(0,o.jsxs)(`div`,{ref:p,className:l,style:{position:`absolute`,inset:0,zIndex:-1,borderRadius:n,overflow:`hidden`,...i},children:[(0,o.jsx)(`canvas`,{ref:d,style:{display:`block`,width:`100%`,height:`100%`}}),t&&t.opacity>0&&(0,o.jsx)(`div`,{style:{position:`absolute`,inset:0,backgroundImage:`url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwBAMAAAClLOS0AAAAElBMVEUAAAAAAAAAAAAAAAAAAAAAAADgKxmiAAAABnRSTlMCCgkGBAVJOAVJAAAASklEQVQ4y2NgGAWjYBSMglEwCgY/YGRgZBQUYmJiZGQEkYwMjIyMgoKCjIyMIJKBgRFIMjIyAklGRkYGRkFBYEcwMDIyMjAOUQAA1I4HwVwZAkYAAAAASUVORK5CYII=")`,backgroundSize:(t.scale??1)*200,backgroundRepeat:`repeat`,opacity:t.opacity/2,pointerEvents:`none`}})]})}function u(e){let t=0,n=0,r=0,i=1;if(e.startsWith(`rgba(`)){let a=e.slice(5,-1).split(`,`);t=parseInt(a[0])/255,n=parseInt(a[1])/255,r=parseInt(a[2])/255,i=parseFloat(a[3])}else if(e.startsWith(`rgb(`)){let i=e.slice(4,-1).split(`,`);t=parseInt(i[0])/255,n=parseInt(i[1])/255,r=parseInt(i[2])/255}else if(e.startsWith(`hsla(`)||e.startsWith(`hsl(`)){let a=e.startsWith(`hsla(`),o=e.slice(a?5:4,-1).split(`,`),s=parseFloat(o[0])/360,c=parseFloat(o[1])/100,l=parseFloat(o[2])/100;i=a?parseFloat(o[3]):1,[t,n,r]=d(s,c,l)}else if(e.startsWith(`#`)){let a=e.slice(1);a.length===3?(t=parseInt(a[0]+a[0],16)/255,n=parseInt(a[1]+a[1],16)/255,r=parseInt(a[2]+a[2],16)/255):a.length>=6&&(t=parseInt(a.slice(0,2),16)/255,n=parseInt(a.slice(2,4),16)/255,r=parseInt(a.slice(4,6),16)/255,a.length===8&&(i=parseInt(a.slice(6,8),16)/255))}return[t,n,r,i]}function d(e,t,n){let r,i,a;if(t===0)r=i=a=n;else{let o=(e,t,n)=>(n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*(2/3-n)*6:e),s=n<.5?n*(1+t):n+t-n*t,c=2*n-s;r=o(c,s,e+1/3),i=o(c,s,e),a=o(c,s,e-1/3)}return[r,i,a]}var f=`#version 300 es
precision highp float;

uniform float u_time;
uniform float u_pixelRatio;
uniform vec2 u_resolution;

uniform float u_scale;
uniform float u_rotation;
uniform vec4 u_color1;
uniform vec4 u_color2;
uniform vec4 u_color3;
uniform float u_proportion;
uniform float u_softness;
uniform float u_shape;
uniform float u_shapeScale;
uniform float u_distortion;
uniform float u_swirl;
uniform float u_swirlIterations;

out vec4 fragColor;

#define TWO_PI 6.28318530718
#define PI 3.14159265358979323846

vec2 rotate(vec2 uv, float th) {
  return mat2(cos(th), sin(th), -sin(th), cos(th)) * uv;
}

float random(vec2 st) {
  return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
}

float noise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = random(i);
  float b = random(i + vec2(1.0, 0.0));
  float c = random(i + vec2(0.0, 1.0));
  float d = random(i + vec2(1.0, 1.0));

  vec2 u = f * f * (3.0 - 2.0 * f);

  float x1 = mix(a, b, u.x);
  float x2 = mix(c, d, u.x);
  return mix(x1, x2, u.y);
}

vec4 blend_colors(vec4 c1, vec4 c2, vec4 c3, float mixer, float edgesWidth, float edge_blur) {
    vec3 color1 = c1.rgb * c1.a;
    vec3 color2 = c2.rgb * c2.a;
    vec3 color3 = c3.rgb * c3.a;

    float r1 = smoothstep(.0 + .35 * edgesWidth, .7 - .35 * edgesWidth + .5 * edge_blur, mixer);
    float r2 = smoothstep(.3 + .35 * edgesWidth, 1. - .35 * edgesWidth + edge_blur, mixer);

    vec3 blended_color_2 = mix(color1, color2, r1);
    float blended_opacity_2 = mix(c1.a, c2.a, r1);

    vec3 c = mix(blended_color_2, color3, r2);
    float o = mix(blended_opacity_2, c3.a, r2);
    return vec4(c, o);
}

void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;

    float t = .5 * u_time;

    float noise_scale = .0005 + .006 * u_scale;

    uv -= .5;
    uv *= (noise_scale * u_resolution);
    uv = rotate(uv, u_rotation * .5 * PI);
    uv /= u_pixelRatio;
    uv += .5;

    float n1 = noise(uv * 1. + t);
    float n2 = noise(uv * 2. - t);
    float angle = n1 * TWO_PI;
    uv.x += 4. * u_distortion * n2 * cos(angle);
    uv.y += 4. * u_distortion * n2 * sin(angle);

    float iterations_number = ceil(clamp(u_swirlIterations, 1., 30.));
    for (float i = 1.; i <= iterations_number; i++) {
        uv.x += clamp(u_swirl, 0., 2.) / i * cos(t + i * 1.5 * uv.y);
        uv.y += clamp(u_swirl, 0., 2.) / i * cos(t + i * 1. * uv.x);
    }

    float proportion = clamp(u_proportion, 0., 1.);

    float shape = 0.;
    float mixer = 0.;
    if (u_shape < .5) {
      vec2 checks_shape_uv = uv * (.5 + 3.5 * u_shapeScale);
      shape = .5 + .5 * sin(checks_shape_uv.x) * cos(checks_shape_uv.y);
      mixer = shape + .48 * sign(proportion - .5) * pow(abs(proportion - .5), .5);
    } else if (u_shape < 1.5) {
      vec2 stripes_shape_uv = uv * (.25 + 3. * u_shapeScale);
      float f = fract(stripes_shape_uv.y);
      shape = smoothstep(.0, .55, f) * smoothstep(1., .45, f);
      mixer = shape + .48 * sign(proportion - .5) * pow(abs(proportion - .5), .5);
    } else {
      float sh = 1. - uv.y;
      sh -= .5;
      sh /= (noise_scale * u_resolution.y);
      sh += .5;
      float shape_scaling = .2 * (1. - u_shapeScale);
      shape = smoothstep(.45 - shape_scaling, .55 + shape_scaling, sh + .3 * (proportion - .5));
      mixer = shape;
    }

    vec4 color_mix = blend_colors(u_color1, u_color2, u_color3, mixer, 1. - clamp(u_softness, 0., 1.), .01 + .01 * u_scale);

    fragColor = vec4(color_mix.rgb, color_mix.a);
}
`;function p(){return(0,o.jsxs)(`div`,{className:`relative min-h-[500px] w-full md:min-h-[350px] flex items-center justify-center`,children:[(0,o.jsxs)(`div`,{className:`z-10 flex flex-col items-center text-foreground gap-1`,children:[(0,o.jsx)(`p`,{className:`text-4xl font-semibold tracking-tighter`,children:`Animated`}),(0,o.jsx)(`p`,{className:`text-4xl font-medium italic font-serif`,children:`Gradient`})]}),(0,o.jsx)(l,{style:{zIndex:0},config:{preset:`Prism`}})]})}export{p as default};