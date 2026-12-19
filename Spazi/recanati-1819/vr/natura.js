// L'Islandese. Tutte le misure di scena sono in metri. Il suolo resta piano
// nel disco in cui si può camminare, compresa la zona del salto dei leoni.
const {PI,sin,cos,abs,sqrt,hypot,exp,pow,max,min,floor}=Math, TAU=2*PI
const sat=t=>max(0,min(1,t)), ease=t=>(t=sat(t),t*t*(3-2*t))
const mix=(a,b,t)=>a+(b-a)*t, bell=(x,w)=>exp(-x*x/(w*w))
function hash(x,z){
 let n=Math.imul(x,198491317)^Math.imul(z,6542989)
 n=Math.imul(n^(n>>>15),2246822519)
 return ((n^(n>>>13))>>>0)/2147483648-1
}
function noise(x,z){
 const a=floor(x),b=floor(z),u=ease(x-a),v=ease(z-b)
 return mix(mix(hash(a,b),hash(a+1,b),u),mix(hash(a,b+1),hash(a+1,b+1),u),v)
}
const fb=(x,z)=>noise(x,z)+.51*noise(2.3*z,2.1*x)+.24*noise(5.1*x,4.6*z)+.11*noise(9.4*z,10.6*x)
export function build({T,root,i,ep,tex,rnd,shadow,block}){
 const ice=i===3,cold=i<2||ice,river=i===4,wood=i===5,dry=i===2||i>=6,trial=i>=6&&i<=12
 const sky=['storm','dusk','desert','ice','storm','clear','gold','gold','gold','gold','gold','gold','gold','desert','dusk'][i]
 const opts={sky,fog:[.024,.013,.016,.013,.033,.044,.011,.009,.009,.009,.009,.009,.011,.05,.015][i],light:wood?.84:dry?1.04:1,
   leo:[-1.25,-2.08,.51],range:i===12?2.5:river?3.6:4.5}
 const map=k=>tex('../islandese/scene/'+k+'.webp')
 const actions=[],PI2=PI*.5, V=(x,y,z)=>new T.Vector3(x,y,z),C=c=>new T.Color(c)
 const m=(color,texture,opts={})=>new T.MeshLambertMaterial({color,...(texture?{map:texture}:{}),...opts})
 const basic=(color,o={})=>new T.MeshBasicMaterial({color,...o})
 function put(geo,mat,x=0,y=0,z=0,parent=root){
  const a=new T.Mesh(geo,mat);a.position.set(x,y,z);parent.add(a);return a
 }
 const dynamic=a=>(a.userData.dynamic=true,a)
 const boxGeo=new T.BoxGeometry(),pole=new T.CylinderGeometry(.46,1,1,6,1,true)
 function box(mat,x,y,z,w,h,d,parent=root){
  const b=put(boxGeo,mat,x,y,z,parent);b.scale.set(w,h,d);return b
 }
 function branch(mat,p,q,width){
  const a=put(pole,mat);a.position.lerpVectors(p,q,.5);a.scale.set(width,p.distanceTo(q)+width*.95,width)
  a.quaternion.setFromUnitVectors(V(0,1,0),q.clone().sub(p).normalize());return a
 }
 function geometry(p,uv,c,idx){
  const g=new T.BufferGeometry()
  for(const [k,a,b] of [['position',p,3],['uv',uv,2],['color',c,3]])if(a&&a.length)g.setAttribute(k,new T.Float32BufferAttribute(a,b))
  if(idx)g.setIndex(idx)
  g.computeVertexNormals();return g
 }
 // j cresce verso il basso o verso l'osservatore.
 function grid(nx,ny,fn){
  const p=[],uv=[],idx=[],c=[]
  for(let j=0;j<=ny;j++)for(let k=0;k<=nx;k++){
   const [x,y,z,s,t,clr]=fn(k/nx,j/ny)
   p.push(x,y,z);uv.push(s,t)
   if(clr)c.push(clr.r,clr.g,clr.b)
   if(j&&k){const a=p.length/3-1,b=a-nx-1;idx.push(b-1,a-1,b,a,b,a-1)}
  }
  return geometry(p,uv,c,idx)
 }
 const terrainTex=map(ice?'neve':dry?'sabbia':cold?'lava':'terra')
 const granite=map('lava'),stoneMap=tex('mossy_rock.jpg'),bark=tex('treeBark.jpg')
 function elevation(x,z){
  const d=hypot(x,z),u=ease((d-4.8)/5),v=ease((d-6)/30)
  const hills=(dry?2.2:wood||river?5:3.5)*v*fb(x*.062,z*.058)+.16*u*fb(x*.52,z*.56)
  if(i===0)return hills-4*ease((x-z*.17-5.3)/6)
  if(river)return hills-3.2*ease((-z-3.9+sin(x*.6)*.39)/2.7)*ease((z+18+sin(x*.33)*1.2)/3)
  if(i===12&&abs(z+4.45)<1.8)return hills*ease((abs(z+4.45)-1.25)/.5)
  if(trial&&z<0)return hills*(.18+.82*ease((abs(x)-10)/15))
  return hills
 }
 opts.ground=elevation
 const beach=ice?0xd9efff:i<2?0xaea7a4:river?0x82766c:wood?0x877958:0xffddb0
 const land=m(beach,terrainTex,{vertexColors:true})
 land.onBeforeCompile=s=>{
  if(i<2)s.uniforms.snow={value:map('neve')}
  s.fragmentShader=(i<2?'uniform sampler2D snow;\n':'')+s.fragmentShader.replace('#include <map_fragment>',`
   vec2 coord=vMapUv;
   vec3 grain=texture2D(map,coord).rgb;
   vec3 bed=texture2D(map,mat2(.44,.37,-.37,.44)*coord).rgb;
   float t=sin(3.3*coord.x+coord.y*.6)*cos(coord.y*3.7-coord.x*1.2);
   vec3 dry=mix(grain,bed,.32+.24*t);
   ${i<2?'dry=mix(dry,texture2D(snow,coord*.65).rgb*vec3(.89,1.,1.5),smoothstep(.48,.94,t*.72+grain.r+sin(coord.x*1.9+coord.y*1.4)*.32));':''}
   diffuseColor.rgb*=dry;`)
 }
 land.customProgramCacheKey=()=>i<2?'basalto19':'suolo19'
 const dist=n=>{const r=2*n-1;return 9.5*r+78*r**5}
 const groundGeo=grid(74,74,(u,v)=>{
  const x=dist(u),z=dist(v),y=elevation(x,z),p=.87+.19*fb(x*.32,z*.26)+.06*noise(x*2,z*2)
  const cover=wood?.53+.22*noise(x*1.84,z*1.74)+.34*bell(x+sin(z*.45),2):dry?.89+.11*noise(x*.43,z*.41):1
  const light=ice?1.04:dry?.93:1.42
  return [x,y,z,x/2.7,z/2.7,C(0xffffff).multiplyScalar(max(.17,p*cover*light))]
 })
 dynamic(put(groundGeo,land)).receiveShadow=true
 // Strati di basalto, terrazzi e morene modellati sul posto.
 const cliffs=m(0xffffff,ice?terrainTex:stoneMap,{vertexColors:true,side:T.DoubleSide})
 // Proiezione della texture sui tre assi, così la pietra mantiene la
 // medesima grana sui versanti verticali e sulle terrazze più inclinate.
 cliffs.onBeforeCompile=s=>{
  const header='varying vec3 rockPos; varying vec3 rockNorm;\n'
  s.vertexShader=header+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   rockPos=(modelMatrix*vec4(position,1.)).xyz*.235;
   rockNorm=normal;`)
  s.fragmentShader=header+s.fragmentShader.replace('#include <map_fragment>',`
    vec3 w=rockNorm*rockNorm; w*=w; w/=max(.001,dot(w,vec3(1.)));
    vec3 rock=texture2D(map,rockPos.zy).rgb*w.x+texture2D(map,rockPos.xz).rgb*w.y+texture2D(map,rockPos.xy).rgb*w.z;
    float layers=sin(rockPos.y*16.+rockPos.x*.7+2.*sin(rockPos.z*.94));
    diffuseColor.rgb*=rock*(.95+.13*layers+.15*sin(rockPos.z*.31+rockPos.y*31.));`)
 }
 function massif(cx,cz,w,h,d,color,kind='cliff',segments=48){
  const a0=rnd()*10,glacier=kind==='ice',cone=kind==='cone',scar=kind==='cliff'
  const g=grid(segments,12,(u,v)=>{
   const a=u*TAU,q=cos(a),p=sin(a),k=1-v
   const f=fb(p*4+a0,q*4+a0),wedge=abs(noise(p*14,q*14))
   const cut=noise(8*p+k*.6+a0,q*8+1)*.12
   const vertical=(.96+.095*fb(p*3+a0+k*.6,q*3-k*.45)+cut-.17*wedge)
   let r=(scar?.22+.58*pow(v,.5)+.63*ease((v-.45)/.55):cone?.095+.88*v:glacier?.58+.46*v:v**.81)*vertical
   if(!v&&!cone)r=0
   let y=h*(k*(1+f*(cone?.035:glacier?.15:.14)+.07*noise(q*9+a0+k,p*10)*k)+.044*noise(17*q+a0,12*p+v*9))-(v**4)*2
   if(!v)y=cone?h*(1+f*.03):h
   if(v>.99)y=-8
   const x=w*r*p,z=d*r*q
   const c=C(color)
   if(ice||i<2)c.lerp(C(ice?0xe9f6ff:0xccdefd),ease((k-.34+f*.24)*2.4)*(glacier?.75:1))
   c.multiplyScalar((glacier?1.17:1.4)*(.75+.28*k+.23*f-.3*wedge+.16*noise(x*.9,y*.8)))
   return [x,y,z,u*max(w,d)*.85,y*.21+r*1.3,c]
  })
  return put(g,cliffs,cx,0,cz)
 }
 const rockGeo=new T.IcosahedronGeometry(1,0),rp=rockGeo.attributes.position
 for(let j=0;j<rp.count;j++){
  const x=rp.getX(j),y=rp.getY(j),z=rp.getZ(j),k=1+.18*sin(13*x+19*z)+.13*cos(11*y)
  rp.setXYZ(j,x*k,y*k,z*k)
  const n=rockGeo.attributes.normal,a=abs(n.getX(j)),b=abs(n.getY(j)),c=abs(n.getZ(j))
  rockGeo.attributes.uv.setXY(j,.52*(a>b&&a>c?z:x),.52*(b>a&&b>c?z:y))
 }
 rockGeo.computeVertexNormals()
 const stones=new T.InstancedMesh(rockGeo,m(0xffffff,ice?terrainTex:granite),760),lo=new T.Object3D()
 let count=0
 function rock(x,y,z,a,b,d,col){
  if(count>=760)return
  lo.position.set(x,y,z);lo.rotation.set(rnd()*.45,rnd()*TAU,rnd()*.18,'XYZ')
  lo.scale.set(a,b,d);lo.updateMatrix();stones.setMatrixAt(count,lo.matrix)
  stones.setColorAt(count++,C(col).multiplyScalar(ice?.96+rnd()*.24:1.15+rnd()*2.75))
 }
 for(let k=0;k<396;k++){
  const a=rnd()*TAU,r=1+rnd()**1.6*21,x=r*cos(a),z=r*sin(a)
  const size=(.02+rnd()**4*(.084+ease((r-3)/7)*(dry?.54:1.2)))*(ice?.54:1)
  if(i===12&&abs(z+4.45)<1.5||r<4&&abs(x)<1.42||hypot(x-opts.leo[0],z-opts.leo[1])<.54)continue
  const y=elevation(x,z);rock(x,y-.105*size,z,1.2*size,.75*size,size,ice?0xd2f2ff:dry?0xfbc298:wood?0x928455:0xaaa6b0)
  if(size>.25&&r<8)shadow(x,y,z,size*3.75,size*3,.57)
 }
 dynamic(stones);stones.castShadow=stones.receiveShadow=true;root.add(stones)
 function radial(){
  const c=document.createElement('canvas');c.height=c.width=96
  const g=c.getContext('2d'),l=g.createRadialGradient(48,48,0,48,48,48)
  for(const [t,a] of [[0,1],[.35,.62],[.7,.13],[1,0]])l.addColorStop(t,'rgba(255,255,255,'+a+')')
  g.fillStyle=l;g.fillRect(0,0,96,96);return new T.CanvasTexture(c)
 }
 let spot
 function mote(x,y,z,size,color,opacity,add=false,vert=1){
  const mat=new T.SpriteMaterial({map:spot??=radial(),color,transparent:true,depthWrite:false,opacity,blending:add?T.AdditiveBlending:T.NormalBlending})
  const p=dynamic(new T.Sprite(mat));p.scale.set(size,size*vert,1);p.position.set(x,y,z);root.add(p);return p
 }
 function drift(kind,n){
  const rain=kind==='rain',snow=kind==='snow',swarm=kind==='bugs',ash=kind==='ash'
  const g=new T.BufferGeometry(),a=[],h=swarm?3:9,w=swarm?5:14
  for(let j=0;j<n;j++){
   const x=(rnd()-.5)*w,y=rnd()*h,z=(rnd()-.5)*w
   a.push(x,y,z)
   if(rain)a.push(x+.034,y-.26,z)
  }
  const pos=new T.Float32BufferAttribute(a,3);g.setAttribute('position',pos)
  const mat=rain?new T.LineBasicMaterial({color:0xe1f7ff,opacity:.34,transparent:true,depthWrite:false}):new T.PointsMaterial({map:spot??=radial(),color:snow?0xeaf6ff:ash?0xff7c19:swarm?0x271812:0xffe6bf,opacity:swarm?.78:.52,transparent:true,depthWrite:false,size:swarm?.021:snow?.048:ash?.034:.032})
  const obj=dynamic(rain?new T.LineSegments(g,mat):new T.Points(g,mat));obj.frustumCulled=false;root.add(obj)
  actions.push(t=>{
   const vel=snow?1.15:ash?-.54:rain?8:.085
   for(let j=0;j<a.length;j+=rain?6:3){
    const x=swarm?a[j]+.25*sin(t*5+j):(a[j]+t*(snow?2.4:rain?1.06:ash?.81:.32)+w*1.5)%w-w*.5
    const y=swarm?a[j+1]+.3*cos(t*3.7+j):(a[j+1]-t*(vel+.1*sin(j))%h+h)%h
    pos.setXYZ(j/3,x,y,a[j+2]);if(rain)pos.setXYZ(j/3+1,x+.034,y-.26,a[j+2])
   }
   pos.needsUpdate=true
  })
 }
 // Lo spostamento verticale delle onde mantiene la schiuma sulle creste.
 function water(){
  const time={value:0},ocean=!river
  const mat=m(ocean?0x748e97:0xab876b,map('neve'),{side:T.DoubleSide})
  mat.onBeforeCompile=s=>{
   s.uniforms.tick=time
   s.vertexShader='uniform float tick;varying float peak;varying vec2 coord;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
    coord=position.xz;
    peak=sin(position.x*1.6-tick*3.2+position.z*.66)*.34+sin(position.z*2.4-tick*2.4)*.36+.30*sin(position.z*1.25+position.x*.68-tick*1.6);
    transformed.y+=peak*.32;`)
   s.fragmentShader='uniform float tick;varying float peak;varying vec2 coord;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    vec2 flow=coord*vec2(.27,.48)-vec2(tick*.47,tick*.029);
    float ripples=texture2D(map,flow).r+texture2D(map,mat2(.64,.13,-.25,.48)*flow).r*.62;
    float w=sin(coord.x*5.+coord.y*1.66-tick*10.+ripples*6.)+sin(21.*coord.y+3.*sin(coord.x*2.2-tick*5.)-tick*6.+ripples*13.);
    diffuseColor.rgb*=ripples*.64+.55;
    float c=peak+.10*w+.48*(ripples-.96);
    diffuseColor.rgb=mix(diffuseColor.rgb*(.97+.42*c+.14*w),vec3(.71,.72,.66),smoothstep(.42,.84,c));`)
  }
  const geo=new T.PlaneGeometry(ocean?60:54,ocean?84:13.8,72,ocean?88:30).rotateX(-PI2)
  dynamic(put(geo,mat,ocean?30:0,-.69,ocean?0:-10.8)).receiveShadow=true
  actions.push(t=>time.value=t)
 }
 if(i===0||river)water()
 if(i<2){
  const x=i===0?-.58:-6.2,z=i===0?-9.2:-6.4
  const hut=new T.Group();root.add(hut);hut.position.set(x,elevation(x,z)-.065,z);hut.rotation.y=i===0?.22:.85
  const plank=m(0x74655d,tex('townWood.webp')),wall=m(0x5c5147,tex('townWood.webp',3,2)),sod=m(0xa29472,tex('grass_ground.jpg',2,2))
  const brick=m(0x908983,tex('townStone.webp',3,1)),lit=basic(0xffb153),dark=m(0x221d19)
  box(wall,0,1.02,0,4.55,2.1,4.47,hut)
  for(let k=-10;k<=10;k++){
   const u=k*.213,h=3.65-abs(u)*.8
   box(plank,u,h/2,2.29,.204,h,.14,hut)
  }
  for(const side of [-1,1]){
   const roof=box(sod,side*1.36,2.64,0,3.62,.34,5.24,hut);roof.rotation.z=-side*.676
   box(brick,side*2.49,.83,0,.94,1.92,4.86,hut)
   box(plank,side*1.36,2.56,2.65,3.63,.16,.18,hut).rotation.z=roof.rotation.z
   box(plank,side*1.07,1,2.42,.2,2.32,.22,hut)
  }
  const log=m(0x514235,bark)
  for(const s of [-1,1]){
    box(log,.95*s,2.15,2.47,.22,.23,.24,hut)
    if(s<0)box(log,0,2.25,2.46,2.95,.19,.17,hut)
    for(let k=0;k<5;k++)box(log,s*2.21,.14+.26*k,2.38,1.09,.27,.23,hut)
    for(let k=0;k<16;k++){
      const beam=box(log,s*1.42,2.71,2.51-.32*k,3.71,.109,.155,hut)
      beam.rotation.z=-s*.676
    }
  }
  box(dark,-.48,1.06,2.38,.91,1.32,.11,hut);box(lit,-.48,1.06,2.444,.71,1.11,.03,hut)
  box(plank,-.48,1.06,2.477,.054,1.14,.06,hut)
  for(let k=0;k<2;k++)box(plank,-.48,.89+.36*k,2.477,.76,.043,.06,hut)
  box(dark,.53,.93,2.38,.88,1.94,.1,hut);box(wall,.54,.92,2.45,.79,1.8,.12,hut)
  box(brick,-1.12,3.28,.1,.72,1.9,.7,hut)
  box(brick,-1.12,4.21,.1,.82,.14,.82,hut)
  const glow=hut.localToWorld(V(-.48,1.08,2.58));mote(glow.x,glow.y,glow.z,2.44,0xff9627,.4,true)
  const f=hut.localToWorld(V(-1.1,4.17,.11))
  for(let j=0;j<9;j++){
   const s=mote(f.x,f.y,f.z,1.1,0x776e6e,.65)
   actions.push(t=>{const k=(j*.11+t*.22)%1;s.position.set(f.x+2.2*k*k,f.y+2.3*k,f.z);s.scale.setScalar(.95+1.65*k);s.material.opacity=.59*(1-k)})
  }
  shadow(x,0,z,8.44,7.66,.88)
  if(i===0){
   massif(-12,-35,18,10,16,0x526277)
   massif(-26,14,15,8,18,0x61758b)
   for(let k=0;k<5;k++)massif(10+rnd()*17,-29+rnd()*10,1+rnd()*2,2+6*rnd(),3,0x526377,'cliff',13)
   drift('snow',520)
  }else{
   massif(6,-39,30,9.42,26,0x544944,'cone',80)
   for(let j=0;j<12;j++){
    const v=j/12,p=mote(6+v*11,9.8+v*17,-38,3+v*15,j<5?0xf66c32:0x392c31,.79,j<5)
    actions.push(t=>{const k=(v+.047*t)%1;p.position.y=9.8+k*15;p.position.x=6+k*k*14+sin(k*17);p.scale.setScalar(5+k*21);p.material.opacity=(1-k)*1.16;p.material.color.set(k<.14?0xff9f38:0x392e34);p.material.blending=k<.14?T.AdditiveBlending:T.NormalBlending})
   }
   mote(6,9.7,-34,8,0xff5510,.89,true);drift('ash',182)
  }
 }
 if(ice){
  massif(-24,-51,32,17,23,0x788ea7,'peak',64);massif(24,-48,32,19,22,0x8197a9,'peak',64)
  massif(7,30,38,13,18,0x7ea7b9,'peak')
  for(let j=-5;j<=5;j++)massif(5.34*j,-22+sin(.52*j)*5,3.78+rnd()*2.2,2.2+3.25*rnd(),6,0x5895be,'ice',17)
  for(let j=0;j<20;j++)rock(-15+rnd()*30,.02,-7-rnd()*4,1,.56*rnd(),1.76,0xe4f1ff)
  drift('snow',350)
 }
 // La fioritura rada dell'acacia lascia sempre trasparire il cielo.
 function foliageMask(){
  const canvas=document.createElement('canvas');canvas.width=canvas.height=256
  const g=canvas.getContext('2d')
  function twig(x,y,X,Y,width,col){
   g.strokeStyle=col;g.lineWidth=width;g.beginPath();g.moveTo(x,y)
   g.quadraticCurveTo(mix(x,X,.52)+rnd()*12-6,mix(y,Y,.46)-3,X,Y);g.stroke()
  }
  for(let j=0;j<12;j++){
   const t=j*2.399,x=128+cos(t)*71,y=136+sin(t)*66
   twig(128,200,x,y,3.5,'#604936')
   for(let k=0;k<8;k++){
    const a=rnd()*TAU,r=rnd()*33,xx=x+r*cos(a),yy=y+r*sin(a)
    twig(x,y,xx,yy,1.5,'#796748')
    for(let l=0;l<14;l++){
     const angle=TAU*rnd(),q=4+rnd()*22,u=xx+cos(angle)*q,v=yy+sin(angle)*q
     const br=floor((.52+rnd()*.57)*(240-v*.4))
     g.fillStyle='rgb('+br+','+br+','+floor(br*.82)+')'
     g.beginPath();g.ellipse(u,v,wood?8.8:5.1,wood?3.73:2.43,angle,0,TAU);g.fill()
    }
   }
  }
  const tx=new T.CanvasTexture(canvas);tx.colorSpace=T.SRGBColorSpace
  return tx
 }
 if(!cold){
  const trunk=m(dry?0x73513b:0x725a41,bark)
  const leafGeo=new T.PlaneGeometry(1,1,2,1)
  for(const j of [1,4])leafGeo.attributes.position.setZ(j,.14)
  leafGeo.computeVertexNormals()
  const crown=m(0xffffff,null,{map:foliageMask(),alphaTest:.28,side:T.DoubleSide})
  const shades=dry?[0x765e33,0x807340,0x8b7334,0xa09b52]:[0x466034,0x57752a,0x7a8531,0x7c983c]
  const leafy=new T.InstancedMesh(leafGeo,crown,wood||river?2420:1310)
  let leaves=0
  function canopy(p,w,h,n){
   for(let j=0;j<n&&leaves<leafy.instanceMatrix.count;j++){
    const a=j*2.39,r=sqrt(j/n),s=(.77+.53*rnd())
    lo.position.set(p.x+w*cos(a)*r,p.y+h*(rnd()-.4)-r*h*.25,p.z+w*sin(a)*r)
    lo.rotation.set(rnd()*.95-.45,j*1.9,(rnd()-.5)*.27,'YXZ')
    lo.scale.set(w*1.48*s,h*2.1*s,1);lo.updateMatrix()
    leafy.setMatrixAt(leaves,lo.matrix)
    leafy.setColorAt(leaves++,C(shades[floor(rnd()*4)]).multiplyScalar((.86+1.4*rnd())*(dry?1.7:1.45)))
   }
  }
  function tree(x,z,h,near){
   const y=elevation(x,z),d=h*(near?.046:.033),a=rnd()*TAU,top=V(x+d*cos(a),y+h*(dry?.37:.57),z+d*sin(a))
   const base=V(x,y-.26,z),knee=V(x+d*.5,y+h*.21,z-d*.38)
   if(near){branch(trunk,base,knee,d*1.56);branch(trunk,knee,top,d*.75)
    if(wood)for(let j=0;j<6;j++){
     const az=(j+rnd())*TAU/6,r=d*(2+2.74*rnd())
     const xx=x+r*cos(az),zz=z+r*sin(az),mid=V(x+r*.44*cos(az),y+.18,z+r*.44*sin(az))
     branch(trunk,V(x,y+1.16,z),mid,d*.57);branch(trunk,mid,V(xx,elevation(xx,zz)-.1,zz),d*.34)
    }
    shadow(x,y,z,d*8,d*7,.82)
    if(hypot(x,z)<5)block(x,z,d*2.8,d*2.8)
   }else branch(trunk,base,top,d)
   const n=near?6:4
   for(let j=0;j<n;j++){
    const az=(j+.36*rnd())*TAU/n+a,wide=h*(dry?.63:.28)*(.54+.59*rnd())
    const t=V(top.x+wide*cos(az),y+h*(.77+.28*rnd()),top.z+wide*sin(az))
    const mid=V(mix(top.x,t.x,.43)+d*cos(a),mix(top.y,t.y,.4+rnd()*.46),mix(top.z,t.z,.45)-d*sin(a))
    if(near){
     branch(trunk,top,mid,d*.63);branch(trunk,mid,t,d*.34)
     for(let k=-1;k<=1;k+=2){
      const q=V(t.x+h*.18*k*cos(az+1.6),t.y+.16,t.z+h*.18*k*sin(az+1.6))
      branch(trunk,mid,q,d*.22);canopy(q,h*(dry?.21:.19),h*(dry?.058:.149),6)
     }
    }else{branch(trunk,top,mid,d*.64);branch(trunk,mid,t,d*.38)}
    canopy(t,h*(dry?.3:.29),h*(dry?.087:.21),near?10:7)
   }
  }
  if(dry){
   if(i===2){
    tree(5.7,-9.3,4.34,true);tree(-7.4,1.7,5.9,true)
    massif(28,-19,15,7,10,0xb08860);massif(-33,-29,22,10,16,0x996e54)
   }else if(i===6||i===14)tree(-7.5,-7.6,5.2,true)
   else if(i<12)tree(7.7,2.8,4.4,true)
   for(let j=0;j<23;j++){
    const a=j*2.4,r=12+rnd()*31,x=r*sin(a),z=r*cos(a)
    if(z<1&&(abs(x)<11||z<-21)||i===12&&abs(z+4.45)<2)continue
    tree(x,z,2.3+rnd()*3.6,false)
   }
  }else{
   if(wood){
    opts.horizon=false
    opts.sun=[-.24,.51,-.95]
    massif(-7.4,-28,20,12,12,0x305024)
    massif(12,27,24,15,17,0x344d25)
    tree(3.25,-3.72,7.4,true);tree(-3.8,-4.65,6,true);tree(-3.95,1.14,7.7,true)
    tree(3.3,1.9,6.75,true);tree(1.24,5.37,8.3,true)
    drift('bugs',93)
    for(let k=0;k<5;k++)mote((rnd()-.5)*10,3.36,-14-1.8*k,6,0xffea91,.19,true,2.4)
   }else{
    tree(-5,-2.41,5.1,true);tree(6.2,2,5.8,true)
    drift('rain',505)
    const planks=m(0x786452,tex('townWood.webp'))
    // La campata centrale è divelta dalla piena.
    const deck=t=>.32-.03*t+.44*sin(t*.39)-.49*ease((t-3)/2)
    for(let k=0;k<21;k++){
     const t=k*.29
     box(planks,3.15-t*.21,deck(t),-4-t,2.2,.12,.268).rotation.set(.18+.03*rnd(),-.16,.05*sin(t))
    }
    for(let s of [-1,1]){
     let prev
     for(let k=0;k<5;k++){
      const t=k*1.38,x=3.15-t*.21+s*.98,z=-4-t,y=deck(t)
      const top=V(x,y+.81,z)
      branch(trunk,V(x,-2.2,z),top,.13);if(prev)branch(trunk,prev,top,.063)
      prev=top
     }
    }
    for(let j=0;j<7;j++){
     const z=-8-rnd()*6,x=(rnd()-.5)*27,dx=1+rnd()*2.1,dz=1.1-rnd()*2.4
     branch(trunk,V(x,-.95,z),V(x+dx,-.36+rnd()*.31,z+dz),.14+rnd()*.16)
     branch(trunk,V(x+dx*.64,-.48,z+dz*.64),V(x+dx*.62,.24+rnd()*.55,z+dz*.58),.076)
    }
    massif(-10,-36,18,18,14,0x426443);massif(19,-32,16,13,9,0x476446)
   }
   for(let j=0;j<41;j++){
    const a=j*2.399,r=wood?7+rnd()*14:18+rnd()*9,x=r*sin(a),z=r*cos(a)
    if(river&&z<-3.4&&z>-17)continue
    tree(x,z,4.7+rnd()*6,false)
   }
   for(let k=0;k<50;k++){
    const a=k*2.39,r=4.2+rnd()*13,x=r*cos(a),z=r*sin(a)
    if(river&&z<-3.5||abs(x)<1.4&&z<0)continue
    canopy(V(x,elevation(x,z)+.4,z),1.4,.58,7)
   }
  }
  leafy.count=leaves;dynamic(leafy);leafy.castShadow=leafy.receiveShadow=true;root.add(leafy)
  if(i!==13){
   const p=[],c=[],idx=[]
   const tip=C(dry?0xd2aa5f:0x607b2b),base=C(dry?0x6e4516:0x252b07)
   function pt(x,y,z,clr){p.push(x,y,z);c.push(clr.r,clr.g,clr.b)}
   for(let j=0;j<(wood?720:1160);j++){
    const a=j*2.399,r=1.05+rnd()**1.2*(wood?12:24),bx=cos(a)*r,bz=sin(a)*r
    if(abs(bx)<1.38&&r<5||hypot(bx-opts.leo[0],bz-opts.leo[1])<.48||i===12&&abs(bz+4.45)<1.68||river&&bz<-4||noise(bx*.58,bz*.68)>.43)continue
    const by=elevation(bx,bz)-.013,h=(.105+rnd()**1.6*.34)*(wood?1.7:1)
    for(let k=0;k<7;k++){
     const t=k*2.39+j,spread=rnd()*.22,x=bx+cos(t)*spread,z=bz+sin(t)*spread
     const len=h*(.6+.42*rnd()),d=.28+.54*rnd(),dx=cos(t)*d*len,dz=sin(t)*d*len
     const w=(wood?.029:.007)*(.68+rnd()),wx=sin(t)*w,wz=-cos(t)*w,n=p.length/3
     const clr=tip.clone().multiplyScalar(.41+.82*rnd())
     pt(x-wx*.39,by,z-wz*.39,base);pt(x+wx*.39,by,z+wz*.39,base)
     pt(x+dx*.32-wx,by+len*.66,z+dz*.32-wz,clr);pt(x+dx*.32+wx,by+len*.66,z+dz*.32+wz,clr)
     pt(x+dx,by+len*(1.07-(wood?.44:.2)*d),z+dz,clr)
     idx.push(n,n+1,n+2,n+2,n+1,n+3,n+2,n+3,n+4)
    }
   }
   const grass=m(0xffffff,null,{vertexColors:true,side:T.DoubleSide}),time={value:0}
   grass.onBeforeCompile=s=>{
    s.uniforms.tick=time
    s.vertexShader='uniform float tick;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed.x+=color.g*.05*sin(2.4*tick+position.z*2.3+position.x*1.42);')
   }
   dynamic(put(geometry(p,null,c,idx),grass)).receiveShadow=true;actions.push(t=>time.value=t)
  }
 }
 // La donna smisurata ha due volumi a sezioni chiuse. La posizione dei
 // rilievi, dal naso al ginocchio, è riferita al dipinto del dialogo.
 // Le sezioni curvate conservano la prospettiva del volto dal punto
 // d'arrivo, mentre lateralmente emerge il rilievo della montagna.
 function natura(){
  const shift=i===6?43:i===7?8.4:i===8?6:i===9?3.2:i===10?7.1:i===11?3.3:i===12?13:28
  const side=i===6?7:i===8?-3.4:i===10?-2.3:i===11?.5:0
  const group=new T.Group();group.position.set(side,0,-shift);root.add(group)
  const main=[
   [9,1022,1046,-.77],[17,998,1084,-.24],[33,976,1114,.15],[58,958,1137,.39],
   [92,947,1160,.77],[125,940,1186,.88],[149,932,1191,.81],[176,924,1198,.64],
   [202,915,1214,.34],[226,906,1223,.35],[246,898,1220,.75],[266,883,1234,1.19],
   [286,878,1248,1.62],[304,865,1261,1.81],[335,843,1268,2.21],[370,832,1276,2.39],
   [410,823,1282,2.45],[448,808,1287,2.28],[471,804,1287,2.39],[489,793,1290,2.7],
   [509,778,1289,2.89],[539,771,1290,3.34],[570,748,1290,3.51],[612,691,1291,3.99],
   [658,661,1293,4.47],[692,613,1308,4.79],[735,568,1323,5.04],[772,509,1347,5.48],
   [810,425,1375,6.05],[853,398,1393,6.8]
  ]
  const skirt=[
   [455,665,709,4.79],[467,628,744,5.42],[485,596,791,6.13],[515,560,868,6.55],
   [535,545,910,6.7],[553,514,960,6.89],[572,472,1016,6.93],[600,441,1088,6.96],
   [632,422,1157,7.04],[655,405,1196,7.08],[682,396,1218,7.26],[713,379,1239,7.69],
   [740,362,1256,8.01],[766,335,1271,8.45],[786,307,1285,8.84],[800,290,1295,9.07],
   [819,245,1319,9.56],[839,195,1339,10.02],[859,180,1364,10.54],[900,157,1374,11.03]
  ]
  const arm=[
   [199,1498,1550,-.44],[202,1468,1574,-.23],[209,1394,1594,.02],[218,1358,1602,.19],
   [230,1307,1607,.53],[242,1241,1605,.66],[251,1218,1588,.84],[264,1213,1544,1.05],
   [283,1222,1508,1.24],[300,1245,1490,1.39],[319,1266,1456,1.51],[333,1283,1448,1.69],
   [343,1368,1437,1.96],[362,1360,1432,2.13],[392,1351,1431,2.39],[415,1349,1431,2.6],
   [450,1352,1435,2.74],[479,1362,1423,2.76],[503,1382,1406,2.68],[513,1390,1399,2.64]
  ]
  const surface=basic(0xffffff,{map:map('natura'),side:T.DoubleSide,vertexColors:true})
  const scale=.022,ref=32.3
  function sample(rows,v){
   const k=min(rows.length-2,floor(v)),d=v-k
   return rows[k].map((a,j)=>mix(a,rows[k+1][j],d))
  }
  function depth(x,y,z,u,v,rows){
   if(rows===arm)return z+.56*bell(x-1400,108)+.36*bell(x-1386,21)*bell(y-393,80)
   if(rows===skirt)return z+(.89*sin(x*.063-y*.009)+.35*cos(x*.137+y*.018))*ease((y-480)/300)*v +.92*bell(x-690,136)
   const gaussian=(a,b,w,h)=>bell(x-a,w)*bell(y-b,h)
   const face=.76*gaussian(1018,99,74,95)+.41*gaussian(1007,106,13,27)+.23*gaussian(1017,163,26,25)+.23*gaussian(1049,97,34,23)-.089*gaussian(1033,79,21,8)
   const locks=.082*sin(x*.18+.67*sin(y*.11))*bell(y-180,170)
   return z+face+locks+.36*gaussian(873,391,47,99)+.24*gaussian(1096,389,77,88)
  }
  function volume(rows,n,radius){
   const geom=grid(n,(rows.length-1)*2,(u,t)=>{
    const a=TAU*(u-.5),p=sin(a),v=cos(a)
    const [y,l,r,z]=sample(rows,t*(rows.length-1)),x=mix(l,r,p*.5+.5)
    const rad=min(radius,(r-l)*.01)
    const d=ref-depth(x,y,z,u,v,rows)+rad*(1-v)
    const unit=scale*d/ref
    const base=ease((y-735)/106),shade=(.42+.58*ease((v+.45)*1.86))*(1-base*.41)
    return [(x-926)*unit,1.6+(742-y)*unit,-d,x/1672,1-y/941,C(0xffffff).multiplyScalar(shade)]
   })
   const piece=put(geom,surface,0,0,0,group)
   piece.name=rows===main?'Natura · busto':rows===arm?'Natura · gomito':'Natura · panneggio'
  }
  volume(main,78,3.1);volume(skirt,56,3.7);volume(arm,30,.76)
  // Parete d'appoggio per il gomito, speroni in primo piano e contrafforti.
  const ridge=(x,z,w,h,d,n=36)=>massif(x+side,z-shift,w,h,d,0x93674a,'cliff',n)
  ridge(8,-43,16,13.85,11.1,52)
  ridge(19.4,-37,8.12,17.14,7.4)
  ridge(24,-33,9.2,18.25,8.82)
  ridge(37,-40,15,13.42,11.32)
  ridge(40,-27,16,5.48,12.51)
  ridge(11.9,-34,4.23,12.42,4.1,40)
  ridge(15.5,-30,5.27,11.43,5.58,31)
  ridge(11.8,-27.1,4.3,6.27,4.4,25)
  ridge(-4.7,-44,10.1,10.32,11.2)
  ridge(-10.46,-42,9.26,7.28,12.24)
  ridge(-14.46,-42,11.4,4.34,12.9)
  ridge(13.7,-37,5.04,14.13,4.28,24)
  for(let j=0;j<70;j++){
   const a=rnd()*PI*.91-.55,x=side+(11.96+2.1*rnd())*cos(a),z=-shift-29+10.4*sin(a)-2*rnd(),w=1.35*rnd()**2+.16
   rock(x,.013,z,w*1.43,w*.79,1.21*w,0xd9a17b)
  }
  shadow(side+2,.075,-shift-25,28,13,.88)
  if(i>=7&&i<=11)opts.islander=i===8||i===10?[2.08,-2.49,-2.76]:[1.32,-3.32,3.11]
  if(ep===4)opts.islander=[1.13,-3.62,3.01]
 }
 if(trial||i===14){
  natura()
  opts.sun=[-.76,.38,-1.05]
  for(let j=0;j<5;j++){
   const s=mote(0,.54,-14-j*3,10+rnd()*4,0xffcf93,.097,false,.164)
   actions.push(t=>s.position.x=sin(t*.094+j*2.16)*16)
  }
 }
 if(i===12){
  opts.islander=[0,-4.45,PI-.24]
  opts.leo=[-1.91,-2.1,.81]
  const pack=dynamic(new T.Group());pack.position.set(0,0,-4.45);root.add(pack)
  let animals
  if(window.creaLeoni)window.creaLeoni(T).then(a=>{
   if(!pack.parent||!root.parent){a.root.traverse(o=>{o.geometry?.dispose();o.material?.map?.dispose();o.material?.dispose();o.skeleton?.dispose()});return}
   animals=a;pack.add(a.root)
  }).catch(e=>console.warn('Leoni',e))
  actions.push((t,time)=>animals?.pose(time-4))
 }
 if(i===13){
  drift('sand',630)
  opts.leo=[-1.57,-1.89,.77]
  opts.islander=[.15,-4.6,PI-.24]
  massif(-26,-25,22,7.57,13,0x9f744f)
  const dune=grid(36,24,(u,v)=>{
   const a=TAU*u,r=v*(.97+.075*sin(5*a))
   const x=3.4*r*cos(a),z=2.34*r*sin(a)
   return [x,1.33*(1-ease(v))*(1+.11*sin(4*a)*r)-.073,z,x*.48,z*.48]
  })
  const tomb=dynamic(put(dune,m(0xeabc91,terrainTex,{side:T.DoubleSide}),.6,.012,-4.6))
  block(.6,-4.6,4,2)
  actions.push((t,time)=>tomb.scale.y=.034+.97*ease((time-1)/8))
  for(let j=0;j<18;j++){
   const d=rnd()*15+3.4,w=8+rnd()*14,p=mote(0,.73+rnd()*3,-d,w,0xe2b082,.28,false,.39)
   actions.push((t,time)=>{p.position.x=((t*4.13+2.12*j)%40)-20;p.material.opacity=.03+.43*(1-ease((time-7)/5))})
  }
 }
 stones.count=count
 opts.update=(elapsed,time,dt,speaker)=>{for(let j=0;j<actions.length;j++)actions[j](elapsed,time,dt,speaker)}
 return opts
}
