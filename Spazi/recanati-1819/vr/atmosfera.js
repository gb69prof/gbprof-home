// La volta è sferica, senza cuciture. Il disco del sole illumina gli strati di nubi.
import * as T from '../islandese/three.module.min.js'
const {sin,cos,PI}=Math
const clima={
 gold:   [0x4f84ae,0xffe0b8,0xfffbf4,0xe8cead,0xffe3bc,2.15,.41],
 room:   [0x6386ad,0xffdfb7,0xfff6ea,0xd0ac8c,0xffdda3,1.73,.42],
 clear:  [0x245f98,0xc5deed,0xf5faff,0xd2c1a4,0xfff1db,2.20,.33],
 storm:  [0x283746,0x9dabad,0xd4e2f1,0xa7a9a4,0xe6f3ff,.95,.85],
 ice:    [0x365581,0xcde3ed,0xebf4ff,0xb8d2ed,0xfff4eb,1.73,.55],
 night:  [0x030718,0x354b64,0x97b8e0,0x71637c,0xc2d9ff,.94,.12],
 dusk:   [0x1e304f,0xf2ac88,0xcdd7fa,0xd09577,0xffb180,1.71,.49],
 ash:    [0x535e72,0xd3bca3,0xe5e9f4,0xb5997b,0xffdfbb,2.05,.63],
 dawn:   [0x54678a,0xf8b487,0xf7dcd6,0xc39688,0xffbe84,2.27,.45],
 desert: [0x347999,0xf5dfb9,0xfffcf0,0xf2c082,0xffe2bd,2.48,.28]
}
export function atmosphere(scene){
 const dir=new T.DirectionalLight(),hemi=new T.HemisphereLight(),bounce=new T.DirectionalLight(0xfff1e1,.32)
 dir.castShadow=true
 dir.shadow.mapSize.set(1024,1024)
 Object.assign(dir.shadow.camera,{left:-11,right:11,bottom:-11,top:11,near:.2,far:52})
 dir.shadow.camera.updateProjectionMatrix()
 dir.shadow.normalBias=.032;dir.shadow.bias=-.00045
 dir.shadow.intensity=.72
 bounce.position.set(4,3,5)
 scene.add(dir,hemi,bounce)
 const n=256,raw=new Uint8Array(n*n)
 for(let i=0;i<raw.length;i++)raw[i]=Math.floor(256*Math.random())
 const noise=new T.DataTexture(raw,n,n,T.RedFormat)
 noise.wrapS=noise.wrapT=T.RepeatWrapping;noise.minFilter=noise.magFilter=T.LinearFilter;noise.needsUpdate=true
 const u={topC:{value:new T.Color()},bottomC:{value:new T.Color()},sun:{value:new T.Vector3()},amount:{value:.42},moon:{value:0},clock:{value:0},grain:{value:noise}}
 const mat=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:u,
 vertexShader:`varying vec3 vD;
 void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec3 vD;uniform vec3 topC,bottomC,sun;uniform float amount,moon,clock;uniform sampler2D grain;
 float cloud(vec2 p){
   vec2 w=vec2(clock*.00009,0.);
   return .54*texture2D(grain,p+w).r+.25*texture2D(grain,p*2.23+w).r+.14*texture2D(grain,p*4.3+w*1.8).r+.07*texture2D(grain,p*10.8+w*2.43).r;
 }
 void main(){
  vec3 v=normalize(vD);
  float high=smoothstep(-.05,.84,sqrt(max(0.,v.y)));
  vec3 col=mix(bottomC,topC,high);
  if(v.y>0.){
    vec2 p=v.xz/(.034+v.y)*vec2(.034,.022);
    float n=cloud(p), c=smoothstep(.73-amount*.57,.98-amount*.57,n)*smoothstep(.01,.19,v.y);
    vec3 white=mix(topC,bottomC,.62);
    white=mix(white,vec3(1.,.975,.94),(.86-.55*amount)*step(.0,moon)*step(moon,.8));
    col=mix(col,white*(1.03-.55*c),c);
  }
  float d=distance(v,sun);
  if(moon==1. || moon==.5){
    vec3 m=normalize(vec3(.48,.37,-1.));
    float rad=distance(m,v);
    float mask=1.-smoothstep(.025,.026,rad);
    col+=vec3(.38,.55,.84)*.09*exp(-rad*13.);
    col=mix(col,vec3(.96,.913,.78)*(.61+.39*texture2D(grain,v.xy*2.).r),mask);
  }
  if(moon<1.){
    col+=vec3(1.,.73,.45)*(.46*exp(-d*5.)+.8*exp(-d*40.)+2.1*(1.-smoothstep(.013,.015,d)));
  }
  gl_FragColor=vec4(col,1.);
  #include <colorspace_fragment>
 }`})
 const dome=new T.Mesh(new T.SphereGeometry(215,48,28),mat);dome.frustumCulled=false;dome.renderOrder=30
 scene.add(dome)
 const points=[],colors=[]
 for(let i=0;i<3900;i++){
  const a=Math.random()*2*PI,b=Math.acos(Math.random()*.978),k=.07+.91*Math.random()**6
  points.push(170*sin(a)*sin(b),170*cos(b),170*cos(a)*sin(b))
  colors.push(k*.92,k*.97,k)
 }
 const starGeo=new T.BufferGeometry()
 starGeo.setAttribute('position',new T.Float32BufferAttribute(points,3));starGeo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 const stars=new T.Points(starGeo,new T.PointsMaterial({vertexColors:true,size:1.62,fog:false,sizeAttenuation:false,depthWrite:false}))
 stars.renderOrder=31;scene.add(stars)
 const ridges=[]
 for(let j=0;j<3;j++){
   const g=new T.PlaneGeometry(1,1,420,6),p=g.attributes.position,co=[]
   for(let k=0;k<p.count;k++){
    const a=(p.getX(k)+.5)*PI*2, elev=p.getY(k)+.5, r=(74+j*23)*(1-.33*(1-elev))
    const peak=3+2.85*j+1.8*sin(a*7+j)+2.9*sin(a*4-j*2)+sin(a*11)+.66*sin(23*a+j)+.43*cos(a*39)+.15*cos(a*108)
    const h=peak*elev-14*(1-elev),v=.68+.2*elev+.065*sin(31*a+j+3*elev)+.05*sin(15*a-4*elev)
    p.setXYZ(k,r*sin(a),h,r*cos(a));co.push(v,v,v)
   }
   g.setAttribute('color',new T.Float32BufferAttribute(co,3))
   const m=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,fog:false}))
   scene.add(m);ridges.push(m)
 }
 return {
  set(opt){
   const key=opt.sky||'gold',dark=key==='night',s=opt.light??1
   const [top,bottom,sky,soil,warm,intensity,cloud]=clima[key]||clima.gold
   hemi.color.set(sky);hemi.groundColor.set(soil);hemi.intensity=(dark?1.53:1.82)*s
   dir.color.set(warm);dir.intensity=intensity*s
   bounce.intensity=(dark?.09:.31)*s
   const sun=opt.sun||(['dawn','dusk'].includes(key)?[-.62,.17,-.89]:dark?[.48,.37,-1]:[-.7,1,.4])
   u.sun.value.set(...sun).normalize();dir.position.copy(u.sun.value).multiplyScalar(27)
   u.topC.value.set(top);u.bottomC.value.set(bottom);u.amount.value=cloud;u.moon.value=dark?1:key==='dusk'?.5:0
   scene.fog=new T.FogExp2(bottom,opt.fog??.015)
   stars.visible=dark
   ridges.forEach((m,k)=>{m.visible=opt.horizon!==false;m.material.color.set(dark?0x111622:0x35434b).lerp(u.bottomC.value,dark?.14+k*.12:.31+.23*k)})
  },
  update(p,t){dome.position.copy(p);stars.position.copy(p);u.clock.value=t}
 }
}
