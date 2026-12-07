import{$ as e,At as t,Dt as n,O as r,Ot as i,Q as a,R as o,W as s,_t as c,h as l,j as u,mt as d,pt as f,r as p,st as m,tt as h,wt as g}from"./three.module-Cgn1SRv3.js";var _=34,v=`void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }`,y=`precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uPointer;

vec3 bloom(vec2 uv, vec2 centre, float radius, vec3 tint){
  float aspect = uRes.x / max(uRes.y, 1.0);
  float d = length((uv - centre) * vec2(aspect, 1.0));
  float falloff = smoothstep(radius, 0.0, d);
  return tint * falloff * falloff;
}

void main(){
  vec2 uv = gl_FragCoord.xy / uRes;
  float t = uTime * 0.17;
  /* the base tone matters more than the blooms: refraction samples the whole
     frame, so a backdrop with black regions makes beads read as dark holes */
  vec3 col = vec3(0.085, 0.095, 0.125);
  col += mix(vec3(0.0), vec3(0.05, 0.06, 0.10), uv.y);
  col += bloom(uv, vec2(0.23 + 0.055 * sin(t * 0.9), 0.76 + 0.045 * cos(t * 0.7)), 0.86, vec3(0.24, 0.42, 0.96)) * 0.92;
  col += bloom(uv, vec2(0.82 + 0.05 * cos(t * 0.8), 0.34 + 0.055 * sin(t * 1.1)), 0.80, vec3(0.66, 0.30, 0.88)) * 0.80;
  col += bloom(uv, vec2(0.50 + 0.07 * sin(t * 0.6 + 1.7), 0.10 + 0.04 * cos(t * 0.9)), 0.74, vec3(0.14, 0.68, 0.70)) * 0.60;
  col += bloom(uv, vec2(0.10 + 0.04 * cos(t * 1.2), 0.16 + 0.05 * sin(t * 0.8)), 0.58, vec3(0.98, 0.60, 0.40)) * 0.34;
  col += bloom(uv, vec2(0.5 + uPointer.x * 0.20, 0.56 + uPointer.y * 0.16), 0.46, vec3(0.74, 0.78, 0.96)) * 0.30;
  float vignette = smoothstep(1.34, 0.30, length((uv - 0.5) * vec2(1.05, 1.0)));
  col *= mix(0.62, 1.0, vignette);
  gl_FragColor = vec4(col, 1.0);
}`,b=`varying vec3 vNormalView;
varying vec3 vViewPos;
varying vec4 vScreen;

void main(){
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  vNormalView = normalize(normalMatrix * normal);
  vViewPos = mvPosition.xyz;
  vScreen = projectionMatrix * mvPosition;
  gl_Position = vScreen;
}`,x=`precision highp float;
uniform sampler2D uBackdrop;
uniform float uThickness;
uniform float uDispersion;
uniform float uSpecular;
uniform float uRim;
uniform vec3 uTint;
uniform vec3 uLight;
varying vec3 vNormalView;
varying vec3 vViewPos;
varying vec4 vScreen;

void main(){
  vec2 screenUV = (vScreen.xy / vScreen.w) * 0.5 + 0.5;
  vec3 N = normalize(vNormalView);
  vec3 V = normalize(-vViewPos);
  vec3 I = -V;
  float fresnel = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 3.4);

  vec2 offsetR = refract(I, N, 1.0 / (1.44 - uDispersion)).xy * uThickness;
  vec2 offsetG = refract(I, N, 1.0 / 1.44).xy * uThickness;
  vec2 offsetB = refract(I, N, 1.0 / (1.44 + uDispersion)).xy * uThickness;

  vec3 col;
  col.r = texture2D(uBackdrop, clamp(screenUV + offsetR, 0.002, 0.998)).r;
  col.g = texture2D(uBackdrop, clamp(screenUV + offsetG, 0.002, 0.998)).g;
  col.b = texture2D(uBackdrop, clamp(screenUV + offsetB, 0.002, 0.998)).b;
  col *= uTint;

  vec3 L = normalize(uLight);
  vec3 H = normalize(L + V);
  float ndoth = max(dot(N, H), 0.0);
  col += pow(ndoth, 150.0) * uSpecular;
  col += pow(ndoth, 16.0) * uSpecular * 0.11;
  /* a second, dimmer key from below keeps the underside of every bead alive */
  vec3 H2 = normalize(normalize(vec3(0.55, -0.7, 0.45)) + V);
  col += pow(max(dot(N, H2), 0.0), 44.0) * uSpecular * 0.22;
  col += fresnel * uRim * vec3(0.86, 0.90, 1.0);

  /* aerial perspective: the small far beads dissolve into the plate they float
     over instead of reading as hard specks */
  float haze = smoothstep(7.4, 11.4, -vViewPos.z);
  col = mix(col, texture2D(uBackdrop, screenUV).rgb, haze * 0.7);
  gl_FragColor = vec4(col, 1.0);
}`;function S(e){let t=e;return()=>(t=(t*1664525+0x3c6ef35f)%4294967296,t/4294967296)}function C(C,w){let T=new p({canvas:C,antialias:!0,alpha:!1});T.setPixelRatio(Math.min(window.devicePixelRatio,2)),T.setClearColor(658191,1);let E=new f,D=new a(-1,1,1,-1,0,1),O={uRes:{value:new n(1,1)},uTime:{value:0},uPointer:{value:new n}},k=new d({uniforms:O,vertexShader:v,fragmentShader:y,depthTest:!1,depthWrite:!1}),A=new h(2,2);E.add(new s(A,k));let j=new t(2,2,{minFilter:o,magFilter:o,format:m}),M=new f,N=new e(42,1,.1,100);N.position.set(0,0,7.4);let P=new r;M.add(P);let F=[new c(1,44,30),new u(1,1),new g(.78,.3,22,56)],I=[new l(1.04,1,1.02),new l(.97,1,1.06),new l(1.05,.99,.97)],L=S(20260826),R=[];for(let e=0;e<_;e+=1){let t=e<8,n=t?.4+L()*.34:.09+L()*.18,r=F[t?e===3?1:e===6?2:0:0],a=new d({uniforms:{uBackdrop:{value:j.texture},uThickness:{value:.1},uDispersion:{value:.05},uSpecular:{value:.85},uRim:{value:.5},uTint:{value:I[e%I.length]},uLight:{value:new i(-.45,.86,.62)}},vertexShader:b,fragmentShader:x}),o=new s(r,a);o.scale.setScalar(n);let c=new i;for(let e=0;e<48&&(c.set((L()-.5)*8.4,(L()-.5)*5-.25,t?-1.4+L()*2.6:-3.6+L()*2.4),t&&!R.every(e=>{let t=e.origin.x-c.x,r=e.origin.y-c.y;return Math.hypot(t,r)>(e.radius+n)*1.25+.3}));e+=1);o.position.copy(c),o.rotation.set(L()*6.28,L()*6.28,L()*6.28),P.add(o),R.push({mesh:o,material:a,origin:c,radius:n,bob:.14+L()*.34,phase:L()*6.28,spin:new i((L()-.5)*.28,(L()-.5)*.34,(L()-.5)*.2)})}let z=new n,B=new n,V=1,H=1,U=0,W=performance.now();return{resize:(e,t)=>{let n=Math.max(1,Math.round(e)),r=Math.max(1,Math.round(t));if(n===V&&r===H)return;V=n,H=r;let i=Math.min(window.devicePixelRatio,2);T.setSize(V,H,!1),j.setSize(Math.round(V*i),Math.round(H*i)),O.uRes.value.set(V*i,H*i),N.aspect=V/H,N.fov=N.aspect>1?42:42/Math.max(.62,N.aspect),N.updateProjectionMatrix();for(let e of R)e.material.uniforms.uBackdrop.value=j.texture},render:(e=performance.now())=>{let t=w();U+=Math.min(96,e-W)*.001,W=e,z.lerp(B,.045);let n=Math.max(4,Math.min(_,Math.round(t.count)));for(let e=0;e<R.length;e+=1){let r=R[e];if(r.mesh.visible=e<n,!r.mesh.visible)continue;let i=r.material.uniforms;i.uThickness.value=t.thickness*(.55+r.radius*.9),i.uDispersion.value=t.dispersion,i.uSpecular.value=t.specular,i.uRim.value=t.rim;let a=U*t.drift;r.mesh.position.set(r.origin.x+Math.sin(a*.21+r.phase)*r.bob*.9,r.origin.y+Math.cos(a*.27+r.phase*1.3)*r.bob,r.origin.z+Math.sin(a*.17+r.phase*.7)*r.bob*.5),r.mesh.rotation.x+=r.spin.x*.0075*t.drift,r.mesh.rotation.y+=r.spin.y*.0075*t.drift,r.mesh.rotation.z+=r.spin.z*.0075*t.drift}P.rotation.y=z.x*.14,P.rotation.x=-z.y*.1,P.position.x=z.x*.28,P.position.y=z.y*.2,O.uTime.value=U,O.uPointer.value.set(z.x,z.y),T.setRenderTarget(j),T.render(E,D),T.setRenderTarget(null),T.render(E,D),T.autoClear=!1,T.render(M,N),T.autoClear=!0},setPointer:(e,t)=>B.set(e,t),dispose:()=>{for(let e of R)e.material.dispose();for(let e of F)e.dispose();A.dispose(),k.dispose(),j.dispose(),T.dispose()}}}export{C as createGlassParticleField};