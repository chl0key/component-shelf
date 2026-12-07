import{At as e,It as t,Nt as n}from"./index-DlHoi3o8.js";import{$ as r,W as i,kt as a,mt as o,pt as s,r as c,tt as l}from"./three.module-Cgn1SRv3.js";var u=t(n(),1),d=e(),f=-.4,p=-.5;function m({intensity:e=13,rays:t=32,reach:n=16,position:m=50,radius:b=`0px`,backgroundColor:x=`#000`,animation:S={animate:!0,speed:10},raysColor:C={mode:`single`,color:`#639AFF`},style:w,className:T}){let E=(0,u.useRef)(null),D=(0,u.useRef)(null),O=(0,u.useRef)(void 0),k=(0,u.useRef)(S),[A,j]=(0,u.useState)(!1);(0,u.useEffect)(()=>(j(!0),()=>j(!1)),[]),(0,u.useEffect)(()=>{k.current=S},[S]);let[M,N]=(0,u.useMemo)(()=>{if(C.mode===`random`){let e=Math.random()*360,t=60+Math.random()*40;return[g(e,t,50),g(e,t,65)]}return[[1,1,1],[1,1,1]]},[C.mode]),[P,F]=(0,u.useMemo)(()=>{if(C.mode===`random`)return[M,N];let e=`#fff`,t=`#fff`;return C.mode===`single`?(e=C.color,t=C.color):C.mode===`multi`&&(e=C.color1,t=C.color2),[h(e),h(t)]},[C,M,N]);return(0,u.useEffect)(()=>{let u=E.current;if(!u||!A)return;let d=new s,h=new r(75,u.clientWidth/u.clientHeight,.1,1e3);h.position.z=5;let g=new c({preserveDrawingBuffer:!0,premultipliedAlpha:!0,alpha:!0,antialias:!0,precision:`highp`,powerPreference:`high-performance`});g.setSize(u.clientWidth,u.clientHeight),g.setPixelRatio(1),u.appendChild(g.domElement);let b=new l(1024,1024),x=new o({fragmentShader:y,vertexShader:v,uniforms:{u_colors:{value:[new a(P[0],P[1],P[2],1),new a(F[0],F[1],F[2],1)]},u_intensity:{value:_(e,0,100,0,.5)},u_rays:{value:_(t,0,100,0,.3)},u_reach:{value:_(n,0,100,0,.5)},u_time:{value:Math.random()*1e4},u_mouse:{value:[0,0]},u_resolution:{value:[u.clientWidth,u.clientHeight]},u_rayPos1:{value:[m/100*u.clientWidth,f*u.clientHeight]},u_rayPos2:{value:[(m/100+.02)*u.clientWidth,p*u.clientHeight]}},wireframe:!1,dithering:!1,side:2}),S=new i(b,x);d.add(S),D.current=S;let C=0,w=e=>{let t=k.current;t.animate||(C=e);let n=e-C;C=e,S.material instanceof o&&t.animate&&(S.material.uniforms.u_time.value+=n*t.speed/1e3/10),g.render(d,h),O.current=requestAnimationFrame(w)};return O.current=requestAnimationFrame(w),()=>{O.current!==void 0&&cancelAnimationFrame(O.current),g.dispose(),b.dispose(),x.dispose(),u.contains(g.domElement)&&u.removeChild(g.domElement)}},[A]),(0,u.useEffect)(()=>{if(D.current?.material instanceof o){let r=D.current.material,i=E.current;if(!i)return;r.uniforms.u_colors.value=[new a(P[0],P[1],P[2],1),new a(F[0],F[1],F[2],1)],r.uniforms.u_intensity.value=_(e,0,100,0,.5),r.uniforms.u_rays.value=_(t,0,100,0,.3),r.uniforms.u_reach.value=_(n,0,100,0,.5),r.uniforms.u_rayPos1.value=[m/100*i.clientWidth,f*i.clientHeight],r.uniforms.u_rayPos2.value=[(m/100+.02)*i.clientWidth,p*i.clientHeight]}},[e,t,n,m,P,F]),(0,d.jsx)(`div`,{ref:E,className:T,style:{position:`absolute`,inset:0,zIndex:-1,borderRadius:b,overflow:`hidden`,backgroundColor:x,...w}})}function h(e){let t=1,n=1,r=1;if(e.startsWith(`rgba(`)){let i=e.slice(5,-1).split(`,`);t=parseInt(i[0])/255,n=parseInt(i[1])/255,r=parseInt(i[2])/255}else if(e.startsWith(`rgb(`)){let i=e.slice(4,-1).split(`,`);t=parseInt(i[0])/255,n=parseInt(i[1])/255,r=parseInt(i[2])/255}else if(e.startsWith(`#`)){let i=e.slice(1);i.length===3?(t=parseInt(i[0]+i[0],16)/255,n=parseInt(i[1]+i[1],16)/255,r=parseInt(i[2]+i[2],16)/255):i.length>=6&&(t=parseInt(i.slice(0,2),16)/255,n=parseInt(i.slice(2,4),16)/255,r=parseInt(i.slice(4,6),16)/255)}return[t,n,r]}function g(e,t,n){t/=100,n/=100;let r=(1-Math.abs(2*n-1))*t,i=r*(1-Math.abs(e/60%2-1)),a=n-r/2,o=0,s=0,c=0;return e>=0&&e<60?(o=r,s=i,c=0):e>=60&&e<120?(o=i,s=r,c=0):e>=120&&e<180?(o=0,s=r,c=i):e>=180&&e<240?(o=0,s=i,c=r):e>=240&&e<300?(o=i,s=0,c=r):e>=300&&e<360&&(o=r,s=0,c=i),[o+a,s+a,c+a]}function _(e,t,n,r,i){return r+(e-t)/(n-t)*(i-r)}var v=`
void main() {
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,y=`
uniform vec2 u_resolution;
uniform vec2 u_mouse;
uniform float u_time;
uniform vec4 u_colors[2];
uniform float u_intensity;
uniform float u_rays;
uniform float u_reach;
uniform vec2 u_rayPos1;
uniform vec2 u_rayPos2;

float rayStrength(vec2 raySource, vec2 rayRefDirection, vec2 coord, float seedA, float seedB, float speed) {
    vec2 sourceToCoord = coord - raySource;
    float cosAngle = dot(normalize(sourceToCoord), rayRefDirection);
    float diagonal = length(u_resolution);

    return clamp(
        (.45 + 0.15 * sin(cosAngle * seedA + u_time * speed)) +
        (0.3 + 0.2 * cos(-cosAngle * seedB + u_time * speed)),
        u_reach, 1.0) *
        clamp((diagonal - length(sourceToCoord)) / diagonal, u_reach, 1.0);
}

void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    uv.y = 1.0 - uv.y;
    vec2 coord = vec2(gl_FragCoord.x, u_resolution.y - gl_FragCoord.y);
    float speed = u_rays * 10.0;

    vec2 rayPos1 = u_rayPos1;
    vec2 rayRefDir1 = normalize(vec2(1.0, -0.116));
    float raySeedA1 = 36.2214 * speed;
    float raySeedB1 = 21.11349 * speed;
    float raySpeed1 = 1.5 * speed;

    vec2 rayPos2 = u_rayPos2;
    vec2 rayRefDir2 = normalize(vec2(1.0, 0.241));
    float raySeedA2 = 22.39910 * speed;
    float raySeedB2 = 18.0234 * speed;
    float raySpeed2 = 1.1 * speed;

    float strength1 = rayStrength(rayPos1, rayRefDir1, coord, raySeedA1, raySeedB1, raySpeed1);
    float strength2 = rayStrength(rayPos2, rayRefDir2, coord, raySeedA2, raySeedB2, raySpeed2);

    float brightness = 1.0 * u_reach - (coord.y / u_resolution.y);
    float attenuation = clamp(brightness + (0.5 + u_intensity), 0.0, 1.0);

    float alpha1 = strength1 * attenuation * u_colors[0].a;
    float alpha2 = strength2 * attenuation * u_colors[1].a;

    vec3 premultColor1 = u_colors[0].rgb * alpha1;
    vec3 premultColor2 = u_colors[1].rgb * alpha2;

    vec3 blendedColor = premultColor1 + premultColor2;
    float blendedAlpha = alpha1 + alpha2 * (1.0 - alpha1);

    vec3 finalRGB = blendedColor / max(blendedAlpha, 0.0001);

    gl_FragColor = vec4(finalRGB * blendedAlpha, blendedAlpha);
}
`;function b(){return(0,d.jsxs)(`div`,{className:`relative min-h-[500px] w-full md:min-h-[350px] flex items-center justify-center`,children:[(0,d.jsx)(m,{backgroundColor:`var(--background)`,style:{zIndex:0}}),(0,d.jsxs)(`div`,{className:`z-10 flex h-full text-primary gap-2`,children:[(0,d.jsx)(`p`,{className:`text-4xl font-semibold tracking-tighter`,children:`Beautiful`}),(0,d.jsx)(`p`,{className:`text-4xl font-medium italic font-serif`,children:`Light Rays`})]})]})}export{b as default};