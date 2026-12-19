// Torre del Greco, Pompei e il golfo. Ogni posizione è in metri.
import {creaGinestre} from '../ginestra/modulo.js'

const {sin,cos,PI,pow,abs,exp,min,max,hypot,atan2,floor,sqrt}=Math, tau=2*PI
const clamp=x=>min(1,max(0,x)), smooth=x=>clamp(x)**2*(3-2*clamp(x))
const bell=x=>exp(-x*x)
export function build({T,root,i,ep,tex,rnd,shadow,npc,block}){
 const stars=i===5||i===6, ruins=i===1||i===8||i===11, farm=i===9||i===10, window=ep===7
 const eruption=farm||i===8||i===11||window
 const night=stars||farm, ash=i===8
 const sky=['gold','gold','dusk','clear','gold','night','night','clear','ash','night','night','dusk','dawn','dawn'][i]
 const range=stars?3.15:4.3
 const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
 const C=h=>new T.Color(h), rand=(a,b)=>a+rnd()*(b-a)
 const animate=[], go=o=>{o.userData.dynamic=true;return o}
 const mat=(color,file=null,u=1,v=1,opt={})=>new T.MeshLambertMaterial({color,map:file?tex(file,u,v):null,...opt})
 const lit=(color,opt={})=>new T.MeshBasicMaterial({color,...opt})
 function mesh(g,m,x=0,y=0,z=0,parent=root){
  const o=new T.Mesh(g,m);o.position.set(x,y,z);parent.add(o);return o
 }
 const cube=new T.BoxGeometry(),sphere=new T.SphereGeometry(1,10,7),small=new T.IcosahedronGeometry(1,0)
 function box(m,x,y,z,w,h,d,parent=root){const a=mesh(cube,m,x,y,z,parent);a.scale.set(w,h,d);return a}
 function ball(m,x,y,z,w,h,d,parent=root,g=sphere){const a=mesh(g,m,x,y,z,parent);a.scale.set(w,h,d);return a}
 function rod(m,a,b,r,r2=r,n=7,parent=root){
   const dir=b.clone().sub(a),o=mesh(new T.CylinderGeometry(r2,r,dir.length(),n),m,0,0,0,parent)
   o.position.copy(a).lerp(b,.5);o.quaternion.setFromUnitVectors(V(0,1),dir.normalize());return o
 }
 const column=(m,x,y,z,r,h,rr=r,n=12,parent=root)=>rod(m,V(x,y,z),V(x,y+h,z),r,rr,n,parent)
 const lava='../islandese/scene/lava.webp',soil='../islandese/scene/terra.webp'
 const basalt=mat(0xffffff,lava,1,1,{flatShading:true}),soilMat=mat(0xb18865,soil)
 const stone=mat(0xffdfb0,'townStone.webp'),mortar=mat(0xb8a893,'townStone.webp')
 const oak=mat(0xb5a492,'townWood.webp'),dark=mat(0x624d3a,'townWood.webp'),iron=mat(0x281e1b)
 const glow=lit(0xffaf45),flame=lit(0xff5414),leaf=mat(0x738033,null,1,1,{side:T.DoubleSide})
 const fiery=lit(0xff5c1b,{transparent:true,opacity:.42,blending:T.AdditiveBlending,depthWrite:false})
 const rock=new T.IcosahedronGeometry(1,1)
 {
  const p=rock.attributes.position,uv=rock.attributes.uv
  for(let j=0;j<p.count;j++){
   const x=p.getX(j),z=p.getZ(j),y=p.getY(j),r=1+.19*sin(14*x+5*y)*cos(9*z-2*y)+.07*cos(21*z-5*y)
   p.setXYZ(j,x*r,y*r,z*r);uv.setXY(j,.41*x-.26*z,.39*z+.61*y)
  }
  rock.computeVertexNormals()
  // Ogni faccia proietta la roccia sull'asse più adatto, anche sotto i massi.
  const n=rock.attributes.normal
  for(let k=0;k<p.count;k++){
   const x=abs(n.getX(k)),y=abs(n.getY(k)),z=abs(n.getZ(k))
   uv.setXY(k,.39*(x>y&&x>z?p.getZ(k):p.getX(k)),.39*(y>x&&y>z?p.getZ(k):p.getY(k)))
  }
 }
 function boulder(x,z,r,h=r*.77,y=ground(x,z)){
  const o=ball(basalt,x,y,z,r,h,r*.88,root,rock);o.rotation.set(rand(-.21,.2),rnd()*tau,rand(-.13,.14))
  if(hypot(x,z)<4.8){shadow(x,y,z,3.4*r,2.75*r,.75);if(r>.28)block(x,z,r*1.8,r*1.5)}
  return o
 }

 // Il cono e i solchi delle colate si sviluppano sulla stessa superficie
 // del sentiero e della lingua incandescente.
 const az=stars?(i===5?1.8:2.68):farm?-.29:window?-.55:i===11?.045:i===2?-.39:i===0||i>=12?.48:i===8?.36:.225
 const sx=sin(az),cz=cos(az),span=stars?3.5:ruins?22:farm?12:7.8
 function world(x,z){return [x*cz-z*sx,z*cz+x*sx]}
 function height(x,z){
  const d=hypot(x,z),k=smooth((d-span)/14)
  const n=.28*sin(.7*x+.52*z)+.34*sin(.63*z-.38*x)+.24*cos(1.42*z+.56*x)+.15*sin(3*x)*cos(2.63*z)
  const dz=z+51,r=hypot(x,dz),a=atan2(x,dz)
  const slope=r*(1+.075*sin(7*a+.078*r)+.043*sin(14*a-.18*r)+.026*sin(33*a+.25*r))
  const cone=18.68*pow(max(0,1-slope/43),1.64)
  const left=hypot(x+22,z+58)*(.99+.048*cos(x*1.5-z*.43))
  const mountain=max(min(14.93+.34*sin(3.6*a),cone),11.18*max(0,1-pow(left/20,1.38)))
  const shore=stars?z-.35*x+2:z-1.2*x+7
  const cliff=-(stars?6.7:5.48)*smooth(shore/14)
  return k*(mountain+.72*n+cliff-.25+.56*sin(.15*x)*sin(.36*z))+
    smooth((d-(ruins||farm?span:range))/2.2)*(.36*n+.05)
 }
 function ground(x,z){return height(x*cz+z*sx,z*cz-x*sx)}
 const baseMat=mat(0xffffff,lava,1,1,{vertexColors:true})
 baseMat.onBeforeCompile=s=>{
  s.uniforms.dirt={value:tex(ruins?'townStone.webp':farm?'rocky_trail_02.jpg':soil)}
  s.fragmentShader='uniform sampler2D dirt;\n'+s.fragmentShader.replace('#include <map_fragment>',`
    vec2 p=vMapUv;
    vec3 basalt=texture2D(map,p).rgb;
    vec3 grain=texture2D(map,mat2(.34,-.61,.61,.34)*p+.18).rgb;
    vec3 ash=texture2D(dirt,mat2(.91,-.2,.2,.91)*p).rgb;
    float crease=sin(3.47*p.y+p.x)*cos(2.8*p.x-p.y*3.4);
    float path=1.-smoothstep(.12,.67,abs(p.x+.092*sin(4.45*p.y)));
    diffuseColor.rgb*=mix(mix(basalt,grain,.28+.2*crease),ash,${ruins?'.35+.36*path':farm?'.19+.26*path':'.04+.17*path'}+.035*crease);
  `)
 }
 baseMat.customProgramCacheKey=()=>ruins?'forum19':farm?'vines19':'lava19'
 {
  // Centro fitto e anelli lontani. I versanti non si interrompono ruotando la testa.
  const g=new T.BufferGeometry(),pos=[],uv=[],colors=[],ix=[],count=112
  const radii=[0]
  for(let k=1;k<=26;k++)radii.push(.37*k)
  for(let k=1;k<=48;k++)radii.push(9.62+1.32*k)
  radii.push(84,108,150)
  for(let j=0;j<radii.length;j++)for(let a=0;a<count;a++){
   const t=a*tau/count,r=radii[j],X=r*sin(t),Z=-r*cos(t),[x,z]=world(X,Z),y=height(X,Z)
   pos.push(x,y,z);uv.push(x/2.75,z/2.75)
   const v=(.82+.14*cos(1.9*x+.32*z)+.13*cos(.45*x-.34*z)+.044*sin(7.4*x+.55*z))*(1+.22*smooth(y/3))
   const hue=C(ruins?0xc5b7a9:night?0xe3dee5:0xc3b7b0).multiplyScalar(v)
   const summit=smooth((r-14)/21)
   const trough=atan2(X,Z+51)
   hue.multiplyScalar(1+summit*(.35*sin(25*trough+.375*r)+.13*sin(55*trough-.19*r)+.13*cos(85*trough+.37*r)))
   if(eruption)hue.lerp(C(0xff6633),.56*bell((X-5)/8)*bell((Z+43)/12))
   colors.push(hue.r,hue.g,hue.b)
   if(!j)continue
   const k=j*count+a,l=j*count+(a+1)%count
   ix.push(k-count,l,k,l,k-count,l-count)
  }
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  g.setIndex(ix);g.computeVertexNormals()
  mesh(g,baseMat)
 }
 // Il golfo e le case sulla costa viste dall'alto. Le luci si riflettono
 // sulla superficie in funzione dello sguardo dei singoli occhi.
 {
  const tick={value:0},m=lit(stars?0x0b2037:night?0x292542:i===2?0x695f6a:0x6e8790)
  m.onBeforeCompile=s=>{
   s.uniforms.tempo=tick;s.uniforms.onda={value:tex(lava)}
   s.vertexShader='varying vec3 sea;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n sea=(modelMatrix*vec4(transformed,1.)).xyz;')
   s.fragmentShader='varying vec3 sea;uniform float tempo;uniform sampler2D onda;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 eye=normalize(sea-cameraPosition);
    vec2 p=sea.xz;
    vec2 uv1=p*vec2(.038,.147);
    float r=texture2D(onda,uv1+vec2(tempo*.017,.012*tempo)).g;
    float s=texture2D(onda,uv1*vec2(-1.39,.57)-.021*tempo).g;
    float beam=pow(max(0.,dot(normalize(eye.xz),vec2(${stars?'.433,-.901':'-.595,-.804'}))),39.);
    float spec=smoothstep(.138,.309,r+.93*s);
    outgoingLight*=.75+1.7*(r+s);
    outgoingLight+=vec3(${stars?'.45,.66,1.':night?'1.,.35,.15':'1.,.64,.36'})*((.148+.73*beam)*spec+.041*beam+.15*beam*(r+s));
    #include <opaque_fragment>
   `)
  }
  m.customProgramCacheKey=()=>stars?'golfoStars':night?'golfoFire':'golfoDay'
  mesh(new T.PlaneGeometry(226,226).rotateX(-PI/2),m,0,stars?-3.2:-2.4,0)
  animate.push(t=>tick.value=t)
  {
   const hill=mat(night?0x343d4b:0x645e56),port=mat(night?0x202635:0x968873,'townStucco.webp')
   for(let j=0;j<24;j++){
    const a=night?rand(-.14,.84):rand(-.73,.14),r=rand(49,63),[x,z]=world(-r*cos(a),r*sin(a))
    const q=V(x,stars?-4.5:-4.4,z)
    ball(hill,x,q.y,z,rand(5.8,14),rand(3.4,7),rand(6.5,9),root,rock)
   }
   for(let j=0;j<112;j++){
    const a=night?rand(-.13,.75):rand(-.72,.12),r=rand(41,48),[x,z]=world(-cos(a)*r,sin(a)*r)
    const y=stars?-3.22:-2.41,h=rand(.35,1.25)
    box(port,x,y+h*.45,z,rand(.68,1.59),h,rand(.67,1.16))
    if(night&&rnd()<.78){
      box(glow,x,y+h*.62,z+.79,.085,.102,.073)
      box(glow,x+.94,y+h*.69,z,.066,.087,.083)
    }
   }
  }
 }
 // Lapilli e scaglie di lava. Le pietre piccole condividono una sola chiamata.
 {
  const n=ruins?264:610,stones=new T.InstancedMesh(small,basalt,n),q=new T.Object3D()
  for(let k=0;k<n;k++){
   const a=rnd()*tau,r=rand(.52,10),x=r*cos(a),z=r*sin(a)
   const size=(.014+.14*rnd()**3)*(r<4?.52:1)*(ruins?.63:1)
   q.scale.set(size,rand(.33,.89)*size,size*rand(.55,1.15));q.rotation.set(.18,rnd()*tau,rand(-.55,.55))
   q.position.set(x,ground(x,z)-size*.075,z);q.updateMatrix();stones.setMatrixAt(k,q.matrix)
   stones.setColorAt(k,C(rnd()<.54?0xb08c7d:0xb8aec0).multiplyScalar(rand(.62,1.37)))
  }
  root.add(stones)
  for(let j=0;j<(ruins||farm?53:124);j++){
   const a=rnd()*tau,r=rand(4.8,22),x=r*cos(a),z=r*sin(a),w=rand(.19,1.12)
   if(abs(x)<1.4||ground(x,z)<-1.95||ruins&&abs(x)<6||farm&&abs(x)<6.2)continue
   boulder(x,z,w)
  }
  if(!ruins&&!farm){
   for(const [x,z,r] of [[-3.1,-.5,.48],[-2.6,-2.7,.62],[2.78,-.45,.47],[3.24,.24,.37],[-1.7,2.8,.49],[1.3,3.1,.74],[.12,-3.31,.29]]){
    if(window&&x>0)continue;boulder(x,z,r)
   }
  }
 }
 // Pennacchio dell'Èremo. Velocità e allargamento aumentano con la quota.
 const [mx,mz]=world(0,-51)
 {
  const g=new T.IcosahedronGeometry(1,1),m=lit(ash?0x393133:night?0x655755:0x645b59,{transparent:true,opacity:.36,depthWrite:false})
  m.onBeforeCompile=s=>{
   s.vertexShader='varying float trans;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n trans=max(0.,dot(normalize(normalMatrix*mat3(instanceMatrix)*position),normalize(-(modelViewMatrix*instanceMatrix*vec4(position,1.)).xyz)));')
   s.fragmentShader='varying float trans;\n'+s.fragmentShader.replace('#include <opaque_fragment>','diffuseColor.a*=smoothstep(.04,.92,trans);\n#include <opaque_fragment>')
  }
  m.customProgramCacheKey=()=>'fumi19'
  const smoke=go(new T.InstancedMesh(g,m,15)),o=new T.Object3D()
  smoke.frustumCulled=false;root.add(smoke)
  animate.push(t=>{
   for(let k=0;k<15;k++){
   const a=((t*.034+k/15)%1),r=(ash?1.8:1)*(.56+3.51*a)*(.99+.11*sin(t*.53+k))*smooth((1-a)*5)
   o.position.set(mx+14*a*a+sin(14*a)*.54,14.6+(ash?22:13)*a,mz+4*a+sin(10*a)*.78)
   o.rotation.y=2*k+.084*t;o.scale.set(1.53*r,1.11*r,r)
   o.updateMatrix();smoke.setMatrixAt(k,o.matrix)
   }
   smoke.instanceMatrix.needsUpdate=true
  })
  if(eruption){
   const line=[]
   for(let j=0;j<64;j++){
    const q=j/63,x=(1.36+.21*j+1.44*sin(q*15)*q+.61*sin(q*38))*(window?-1:1),z=-49+.58*j
    const [X,Z]=world(x,z),p=V(X,height(x,z)+.19,Z)
    if(j){const last=line[j-1];const r=.038+.069*q+.013*cos(227*q)
      rod(flame,last,p,r,r+.004,5);rod(fiery,last,p,r*2.91,r*2.65,6)}
    line.push(p)
   }
   ball(fiery,mx,14.8,mz,2.55,1.12,2.61)
   animate.push(t=>fiery.opacity=.38+.061*sin(3.22*t)+.094*sin(1.81*t))
  }
 }

 // Il ramo in primo piano e i piccoli arbusti sono la stessa specie del viaggio a schermo.
 function broom(x,z,scale,hero=false){
  const b=creaGinestre(T,true),y=ground(x,z)
  go(b.root);b.root.position.set(x,y-.008,z);b.root.scale.setScalar(scale);b.root.rotation.y=hero?-.24:x*1.23;root.add(b.root)
  shadow(x,y,z,1.36*scale,.92*scale,.74)
  if(hero)block(x,z,.58,.54)
  animate.push((t,s)=>{
   const bend=hero?(i===12?.85*smooth((s-13)/6)*smooth((25-s)/4):window?.72*smooth((s-1)/3)*smooth((10-s)/4):0):0
   b.pose(t+x,bend)
  })
 }
 if(i===0||i===1||i===2||i===12||i===13){
  const x=i===2?1.56:window?.23:.78,z=i===1?-2.46:window?-1.21:-1.51
  boulder(x-.43,z-.08,.27);boulder(x+.39,z+.14,.34)
  broom(x,z,i===12?1.39:1.2,true)
  if(!window){broom(-2.12,-2.85,.93);broom(2.47,-3.72,1.03);broom(-1.7,1.75,.74)}
 }else if(!ruins&&!farm)broom(2.24,-2.76,.94)

 // Pompei. Fusti scanalati di lunghezza irregolare, capitelli a echino,
 // architravi, lacerti di intonaco sulle murature e soglie in pietra chiara.
 if(ruins){
  const brick=mat(0xeac2b1,'townBrick.webp',2,1),red=mat(0xbf775a,'townStucco.webp'),plaster=mat(0xe4cab5,'townStucco.webp')
  const paving=mat(0xcac4bc,'townStone.webp',1,1)
  const forum=i===11
  function fluted(x,z,h,full){
   const y=ground(x,z)
   box(mortar,x,y+.04,z,1.04,.23,1.04)
   column(stone,x,y+.15,z,.46,.15,.42,18)
   column(mortar,x,y+.30,z,.38,.1,.38,18)
   const g=new T.CylinderGeometry(.295,.35,h,36,2)
   const p=g.attributes.position
   for(let k=0;k<p.count;k++){
    const a=atan2(p.getX(k),p.getZ(k)),s=.962+.038*cos(18*a)
    const ragged=full?0:.19*sin(a-.2)+.06*sin(a*7)+.034*cos(a*14)
    p.setXYZ(k,p.getX(k)*s,p.getY(k)+(p.getY(k)>0?ragged:0),p.getZ(k)*s)
    g.attributes.uv.setY(k,g.attributes.uv.getY(k)*h/1.75)
   }
   g.computeVertexNormals()
   mesh(g,stone,x,y+.4+h/2,z)
   if(full){
    column(mortar,x,y+.4+h,z,.33,.08,.33,16)
    column(stone,x,y+.48+h,z,.33,.14,.49,16)
    box(stone,x,y+.71+h,z,.92,.18,.92)
   }
   if(hypot(x,z)<6){block(x,z,1,1);shadow(x,y+.003,z,2.3,2.3,.74)}
  }
  if(forum){
   for(let j=-15;j<=6;j++)for(let k=-4;k<=4;k++){
    const x=k*1.12+(j%2)*.52,z=j*.88
    if(rnd()<.06)continue
    const y=ground(x,z)
    box(paving,x,y-.051,z,1.098,.11,.858).rotation.y=rand(-.009,.009)
   }
  }
  for(const side of [-1,1]){
   const x=side*(forum?4.27:6.24)
   for(let n=-3;n<=5;n++){
    const z=.23-2.92*n,full=n===1||n===2&&side===-1||n===-2||forum&&n===4
    fluted(x,z,full?3.26:rand(.75,2.7),full)
   }
   if(side===-1){
    box(mortar,x,4.29,-4.15,.86,.44,3.9)
    box(stone,x,4.59,-4.15,1.02,.155,4.06)
   }
   if(!forum&&side>0)continue
   for(let j=0;j<12;j++){
    const z=9-j*2.12,y=ground(x+2.3*side,z),h=rand(.75,2.97)
    box(brick,x+side*2.3,y+h/2-.19,z,.74,h,2.1)
    box(red,x+side*1.91,y+.18,z,.058,.65,2.09)
    if(h>1.11)box(plaster,x+side*1.91,y+.86,z,.075,.64,2.09)
   }
  }
  if(!forum){
   const z=-4.75
   box(stone,1.12,.08,z,1.69,.22,.74)
   for(const n of [-1,1]){
    const x=1.12+1.04*n
    box(stone,x,1.18,z,.43,2.52,.5)
    box(mortar,x,2.43,z,.62,.15,.62)
    for(let j=0;j<3;j++){
     const h=rand(.73,1.89),cx=x+n*(.86+1.23*j)
     box(brick,cx,h/2-.14,z,1.24,h,.47)
     box(red,cx,.26,z+.25,1.21,.48,.06)
    }
   }
   box(mortar,1.12,2.65,z,2.85,.34,.53)
   box(mortar,1.12,2.89,z,3.01,.14,.66)
   for(let j=0;j<8;j++){
    const x=-2.63+.77*j,h=rand(.24,.92)
    box(mortar,x,h*.5,3.32,.758,h,.56)
   }
   block(0,3.32,6.4,.63)
  }
  for(let k=0;k<48;k++){
   const x=(rnd()<.5?1:-1)*rand(2.8,5.8),z=rand(-8,4),y=ground(x,z),w=rand(.22,.65)
   box(k%3?mortar:brick,x,y+.04,z,w,rand(.18,.48),w*.8).rotation.set(rand(-.45,.45),rnd()*PI,rand(-.26,.33))
  }
  if(forum){
   for(let k=-2;k<=2;k++)fluted(k*2.24,-18,k===-1||k===2?3.89:2.32,false)
   box(mortar,0,.27,-18,12,1.38,3.8)
   for(let k=0;k<5;k++)box(paving,0,.1*k,-14.6-.36*k,10,.24,.38)
  }
 }
 if(ash||farm){
  const n=ash?224:96,ashMat=lit(ash?0x776b68:0xe09a65),cinders=new T.InstancedMesh(small,ashMat,n)
  const dust=Array.from({length:n},()=>[rand(-10,10),rand(-11,6),rnd()*9,rand(.016,.051)])
  const obj=new T.Object3D()
  go(cinders);cinders.frustumCulled=false;root.add(cinders)
  animate.push((t,s)=>{
   const strength=ash?smooth((s-(ep===5?17:11))/5):.43
   cinders.visible=strength>0
   if(!cinders.visible)return
   for(let n=0;n<dust.length;n++){
    const [x,z,f,r]=dust[n],y=9-((t*(.53+r*31)+f)%9)
    obj.position.set(x+sin(f+t*.94)+y*.31,y,z+.2*cos(t+f));obj.scale.setScalar(strength*r*smooth(y)*smooth(9-y))
    obj.rotation.set(t*.68+f,t*.55,0);obj.updateMatrix();cinders.setMatrixAt(n,obj.matrix)
   }
   cinders.instanceMatrix.needsUpdate=true
  })
 }

 function lantern(x,y,z){
  box(iron,x,y-.155,z,.195,.054,.194);box(iron,x,y+.15,z,.195,.04,.194)
  column(iron,x,y+.17,z,.145,.09,.04,4)
  column(glow,x,y-.13,z,.088,.267,.088,8)
  for(const a of [-1,1])for(const b of [-1,1])box(iron,x+a*.078,y,z+b*.078,.012,.28,.013)
  const lamp=go(new T.PointLight(0xff9342,2.3,4,1.56));lamp.position.set(x,y,z+.21);root.add(lamp)
  animate.push(t=>lamp.intensity=1.97+.15*cos(4.2*t)+.09*sin(11.5*t))
 }
 function well(x,z){
  const r=.64
  for(let j=0;j<4;j++){
   for(let k=0;k<14;k++){
    const a=tau*(k+j*.5)/14
    box(k%3?stone:mortar,x+r*sin(a),.095+.192*j,z+r*cos(a),j===3?.3:.297,.186,j===3?.26:.212).rotation.y=a
   }
  }
  const water=lit(0x242b37),rope=mat(0xae8c53),bucket=mat(0x886445,'townWood.webp')
  column(water,x,.385,z,.565,.045)
  for(const sign of [-1,1])box(oak,x+sign*r,.975,z,.12,2.01,.14)
  box(oak,x,1.97,z,1.56,.12,.15)
  const p=(a)=>V(x+a,1.4,z)
  rod(dark,p(-.8),p(.86),.064,.064,14)
  for(let k=0;k<9;k++)rod(rope,p(k*.026-.08),p(k*.026-.057),.098,.098,12)
  column(rope,x-.078,.37,z+.08,.014,1.07)
  box(iron,x+.875,1.31,z,.044,.24,.045)
  rod(oak,V(x+.87,1.19,z),V(x+1.07,1.19,z),.031)
  lantern(x+.62,1.6,z+.2)
  const bx=x+.54,bz=z+.97
  column(bucket,bx,.015,bz,.15,.36,.195,12)
  column(iron,bx,.34,bz,.201,.032,.2,15);column(iron,bx,.05,bz,.16,.03,.16)
  column(dark,bx,.37,bz,.179,.008,.179,16)
  shadow(x,0,z,2.35,2.28,.86);shadow(bx,0,bz,.63,.58,.77);block(x,z,1.79,1.48);block(bx,bz,.39,.39)
  const foam=lit(0xa8b3b9,{transparent:true,opacity:.61,depthWrite:false})
  const bubbles=go(new T.InstancedMesh(small,foam,21)),b=new T.Object3D()
  bubbles.frustumCulled=false;root.add(bubbles)
  animate.push((t,s)=>{
   const k=i===10?smooth(s/(ep===6?2.4:6.2)):smooth((s-22)/6)
   for(let n=0;n<21;n++){
    const l=(t*1.76+n*.36)%1
    b.position.set(x+.39*sin(2*n),.43+.44*k*l,z+.31*cos(5.7*n));b.scale.setScalar(.02*k*sin(l*PI))
    b.updateMatrix();bubbles.setMatrixAt(n,b.matrix)
   }
   bubbles.instanceMatrix.needsUpdate=true
  })
 }
 function house(x,z,close=false){
  const h=3.04,wall=mat(0xdfcaa9,'townStucco.webp',2.1,1.6),roof=mat(0xa16d51,'townBrick.webp',3,1)
  const tint=lit(0x201811),w=4.72
  box(wall,x,h/2-.08,z-1.91,w,h+.16,3.8)
  box(mortar,x,.2,z-1.91,w+.16,.51,3.93)
  box(roof,x,h+.074,z-1.91,w+.39,.18,4.23)
  box(mortar,x,h+.195,z-1.91,w+.14,.14,4.05)
  box(wall,x+1.64,h+.55,z-2.75,.52,.86,.52)
  box(roof,x+1.64,h+.975,z-2.75,.68,.13,.68)
  for(let k=0;k<9;k++)box(oak,x-2.25+k*.56,h-.124,z+.015,.145,.168,.38)
  const wx=x-.93,wy=1.61,dx=x+1
  box(iron,dx,1.08,z+.055,1.13,2.16,.14)
  const door=go(new T.Group());door.position.set(dx+.52,0,z+.145);root.add(door)
  for(const u of [-1,1])box(stone,dx+u*.64,1.08,z+.06,.175,2.19,.22)
  box(stone,dx,2.23,z+.08,1.48,.2,.28)
  box(stone,dx,.035,z+.14,1.41,.135,.67)
  for(let j=0;j<5;j++)box(oak,-.94+.21*j,1.1,-.02,.192,2.07,.068,door)
  box(iron,-.85,1.08,.032,.085,.16,.044,door)
  box(dark,wx,wy,z+.074,1.43,1.66,.188)
  box(tint,wx,wy,z+.18,1.24,1.46,.046)
  box(dark,wx,wy,z+.208,.051,1.44,.02)
  for(const h of [-.32,.27])box(dark,wx,wy+h,z+.208,1.27,.047,.018)
  box(stone,wx,wy-.818,z+.088,1.61,.14,.57)
  box(stone,wx,wy+.86,z+.06,1.61,.16,.36)
  const shutters=[]
  for(const sign of [-1,1]){
   const hinge=go(new T.Group());hinge.position.set(wx+.62*sign,wy,z+.22);root.add(hinge)
   for(let k=0;k<4;k++){
    box(k===2?dark:oak,-sign*(.078+.153*k),0,0,.148,1.44,.058,hinge)
   }
   for(const a of [-1,1]){
    box(iron,-sign*.281,a*.444,.04,.59,.065,.036,hinge)
    for(let k=0;k<3;k++)ball(iron,-sign*(.098+.197*k),a*.444,.065,.022,.022,.015,hinge,small)
   }
   shutters.push(hinge)
  }
  shadow(x,0,z,6.7,2,.7);block(x,z-1.77,w+.16,4.28)
  if(close)lantern(wx+.958,2.02,z+.37)
  animate.push((t,s)=>{
   const stir=close?smooth((s-35.42)/1.21):i===10?smooth((s-(ep===6?7:12))/1.3):.74
   tint.color.setHex(0x1b1310).lerp(C(0xffc473),stir)
   if(i===10)door.rotation.y=1.68*smooth((s-(ep===6?7.15:11.88))/.78)
   const knocks=close?(.026*exp(-2.1*(s-33.66)**2)*max(0,cos((s-33.66)*12.58))):0
   const turn=close?.27*stir+knocks:1.76*stir
   shutters[0].rotation.y=-turn;shutters[1].rotation.y=turn
  })
  return [dx,z+.43]
 }
 if(farm||window){
  if(window)house(1.93,-2.92,true)
  else {
   const [dx,dz]=house(3.64,-5.93)
   if(i===9)npc('farmer',2.64,3.27,-7.94,-2.42,.97)
   else{
    well(.75,-1.56)
    // La lava avanza alle spalle della casa. La crosta fredda nasconde
    // quasi tutto il rosso, tranne dove il fronte si rompe.
    const crust=mat(0x65352e,lava,3,4,{flatShading:true})
    crust.onBeforeCompile=shader=>{
     shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
       vec2 uvHot=vMapUv;
       vec3 rockHeat=texture2D(map,uvHot).rgb;
       float seam=texture2D(map,mat2(1.27,.95,-.95,1.27)*uvHot).g;
       float glow=pow(clamp(rockHeat.r*2.1+seam*1.1+.07,0.,1.),4.);
       outgoingLight+=vec3(1.38,.193,.008)*glow;
       #include <opaque_fragment>
     `)
    }
    crust.customProgramCacheKey=()=>'colata19'
    const mass=new T.SphereGeometry(1,43,20),pos=mass.attributes.position
    for(let j=0;j<pos.count;j++){
     const xx=pos.getX(j),yy=pos.getY(j),zz=pos.getZ(j)
     const f=.087*sin(17*xx+3*yy)*cos(15*zz)+.044*sin(25*yy-.76*zz)
     pos.setXYZ(j,xx*(1+f),yy*(1+1.2*f),zz*(1+.85*f))
    }
    mass.computeVertexNormals()
    const flow=go(ball(crust,3.9,-.25,-14,6.7,5.43,4.77,root,mass))
    const family=['farmer','boy','girl','woman'].map((k,j)=>npc(k,dx,0,dz,0,1))
    animate.push((t,s)=>{
     const phase=smooth((s-(ep===6?11.48:19.66))/(ep===6?6.21:9.42))
     flow.visible=phase>0
     flow.position.set(5.1-1.36*phase,-2.14+.81*phase,-15.6+7.53*phase)
     for(let j=0;j<family.length;j++){
      const adult=j===0||j===3,person=family[j],u=max(0,s-(ep===6?8.02:12.75)-j*.63),v=u*1.91
      person.visible=u>.01&&v<15
      person.position.x=dx-.991*min(7.34,v)+.081*sin(j*3+v)
      person.position.z=dz+.26*min(v,7.34)+max(0,v-7.34)
      person.position.y=ground(person.position.x,person.position.z)
      person.rotation.y=-1.25*(1-smooth((v-7.05)/.69))
      person.userData.walk=adult?.92:1
     }
    })
   }
  }
  // Tralci sorretti da pali di castagno. Il pigiato resta fra i filari.
  const vine=mat(0x3c5120),grapes=mat(0x472838)
  for(const [x,z] of [[-3.8,3],[-5.25,3],[3.87,5],[5.1,5],[6.31,5]]){
   for(let j=0;j<7;j++){
    const a=z-j*1.76,y=ground(x,a),h=.97+.31*rnd()
    if(x>0&&a<(window?-1.02:-4.02))continue
    shadow(x,y,a,.7,1.6,.6)
    box(oak,x,y+.67,a,.065,1.4,.069).rotation.z=.05
    const ex=V(x-.08,y+h,a)
    rod(dark,V(x+.13,y,a+.09),ex,.063,.029,6)
    for(const n of [-1,1]){
     const end=V(x+.15*n,y+h-.08,a+.82*n)
     rod(oak,ex,end,.022,.009,5)
     for(let k=0;k<11;k++){
      const ox=x+rand(-.23,.23),oz=a+n*.086*k
      ball(k%3?leaf:vine,ox,y+h+rand(-.18,.175),oz,.142,.017,.095,root,small).rotation.set(rand(-1,1),rand(0,2),rand(-1.21,1.21))
      if(k===1&&rnd()<.66)for(let m=0;m<10;m++){
       const l=(1.-m/13)*.057
       ball(grapes,ox+l*sin(m*2.41),y+h-.16-.013*m,oz+l*cos(m*2.41),.032,.034,.032,root,small)
      }
     }
    }
   }
   block(x,z-4,.52,11)
  }
 }
 if(i===13&&!window){house(5.68,-7.2);well(2.86,-3.38)}
 if(i===3){
  shadow(.87,0,-2.09,.98,.83,.78)
  const f=npc('farmer',.87,0,-2.09,-.55,1)
  f.userData.reachR=.71
  animate.push((t,s)=>{f.userData.reachR=.3+smooth((s-8)/3)*smooth((28-s)/4)*(.53+.024*sin(t*37))})
  block(.87,-2.09,.55,.52)
 }
 if(i===4||ep===6){
  const x=ep===6?-1.82:1.14,z=ep===6?.86:-2.9
  shadow(x-.505,0,z,.98,.78,.8);shadow(x+.505,0,z,.93,.76,.73)
  const a=npc('farmer',x-.505,0,z,PI/2,1),b=npc('young',x+.505,0,z,-PI/2,1)
  const start=ep===6?37.56:35.36
  animate.push((t,s)=>{
   const reach=smooth((s-start)/1.75)
   a.userData.reachR=reach;b.userData.reachL=reach
  })
  for(let k=0;k<23;k++){
   const xx=x+rand(-1.3,1.32),zz=z+rand(-1.29,.52)
   if(zz>z-.35&&xx<x+.94)continue
   box(k%4?mortar:stone,xx,rand(.01,.15),zz,rand(.25,.66),.28,.33).rotation.set(rand(-.45,.45),rand(-1.3,1.23),rand(-.45,.45))
  }
  block(x,z-.36,2.2,1.4)
 }

 // Un albero da frutto, il formicaio ai piedi del viaggiatore e il peso del pomo.
 // Il moto è misurato sul tempo della voce, anche dopo un salto di capitolo.
 if(i===7||ep===5){
  const x=.42,z=-1.48,wood=mat(0xe7d6bf,'treeBark.jpg'),buds=mat(0xb2943d)
  const foot=V(2.12,-.04,-1.51),joint=V(2.28,1.46,-1.39),stem=V(x,2.62,z)
  rod(wood,foot,joint,.19,.145,10);shadow(foot.x,0,foot.z,1.32,1.48,.78);block(foot.x,foot.z,.47,.47)
  rod(wood,joint,V(1.74,2.23,-1.54),.13,.081,9)
  rod(wood,V(1.74,2.23,-1.54),V(.91,2.61,-1.48),.081,.044,8)
  rod(wood,V(.91,2.61,-1.48),stem,.044,.018,7)
  rod(wood,stem,V(.26,2.86,-1.36),.019,.009,5)
  const trunk=V(2.45,2.78,-1.49)
  rod(wood,joint,trunk,.108,.073)
  for(let k=0;k<9;k++){
   const a=2.4*k,tip=V(2.26+1.21*cos(a),3.36+rand(-.58,.91),-1.41+1.15*sin(a))
   rod(wood,trunk,tip,.058,.022,7)
   for(let j=0;j<7;j++){
    const end=tip.clone().add(V(rand(-.77,.77),rand(.07,.74),rand(-.65,.68)))
    rod(wood,tip,end,.021,.007,5)
    for(let l=0;l<10;l++){
     const p=end.clone().lerp(tip,rnd()*.62)
     ball(l%3?leaf:buds,p.x+rand(-.18,.18),p.y,p.z+rand(-.1,.1),.135,.019,.075,root,small).rotation.set(rand(-1,1),rand(0,PI),rand(-1,.65))
    }
   }
  }
  const apple=go(new T.Group());root.add(apple)
  const appleSkin=new T.SphereGeometry(.087,26,16),p=appleSkin.attributes.position,colors=[]
  for(let k=0;k<p.count;k++){
   const y=p.getY(k)/.087,a=atan2(p.getX(k),p.getZ(k)),fr=1+.12*y+.038*cos(5*a)
   p.setXYZ(k,p.getX(k)*fr,.091*y*(1-.21*pow(y,8)),p.getZ(k)*fr)
   const c=C(0xc4230f).lerp(C(0xf0bd42),smooth((sin(3*a+1.4*y)+2.2*y+.09*sin(65*a)-.38)/3))
   colors.push(c.r,c.g,c.b)
  }
  appleSkin.setAttribute('color',new T.Float32BufferAttribute(colors,3));appleSkin.computeVertexNormals()
  mesh(appleSkin,mat(0xffffff,null,1,1,{vertexColors:true}),0,0,0,apple)
  rod(dark,V(0,.064,0),V(.015,.118,.012),.005,.004,5,apple)
  ball(leaf,-.028,.098,0,.047,.007,.021,apple).rotation.z=.28
  const mound=go(ball(soilMat,x,0,z,.365,.151,.31,root,new T.SphereGeometry(1,26,12))),opening=go(ball(iron,x,.147,z,.051,.009,.038))
  shadow(x,0,z,.99,.78,.89)
  soilMat.color.setHex(0xddbb98)
  const total=30,ants=new T.InstancedMesh(small,mat(0x170a08),total*9)
  const seeds=go(new T.InstancedMesh(small,mat(0xdcc289),10));root.add(seeds);seeds.frustumCulled=false
  go(ants);ants.frustumCulled=false;root.add(ants)
  const part=new T.Object3D(),at=ep===5?16.76:23.74
  animate.push((t,s)=>{
   const dt=s-at,impact=smooth(dt/.096),drop=max(-.703,min(0,dt))
   const top=.151-.114*impact
   mound.scale.y=top;opening.position.y=top-.004
   const roll=dt>0?1-exp(-dt*2.38)*cos(dt*4.4):0
   apple.position.set(x+.157*roll,.077+top+2.274-4.6*(drop+.703)**2+.11*max(0,1-((dt-.26)/.18)**2),z+.099*roll)
   apple.rotation.z=-.08-1.79*roll
   let idx=0
   for(let k=0;k<total;k++){
    const d=dt>0?.55*(1-exp(-max(0,dt-.26))):0
    const a=k*2.399+.46*sin(.71*s+k),r=.026+.58*(.5+.5*cos(k*2.094+3*k+.87*s))+d
    const xx=x+sin(a)*r,zz=z+cos(a)*r,yy=.011+top*sqrt(max(0,1-r*r*(sin(a)**2/.365**2+cos(a)**2/.31**2)))
    if(k%3===0){
     part.position.set(xx+.02*sin(a),yy+.007,zz+.02*cos(a));part.scale.set(.006,.007,.015)
     part.rotation.set(.3,a,.5);part.updateMatrix();seeds.setMatrixAt(k/3,part.matrix)
    }
    for(let n=0;n<9;n++){
     const leg=n>2,dir=(n%2?1:-1),len=leg?.014:0,offset=((leg?floor((n-3)/2):n)-1)*.014
     part.rotation.set(0,a,leg?dir*(.41+.17*sin(21*t+n)):.02)
     part.scale.set(leg?.011:.007,leg?.0015:.0073,leg?.0018:n===0?.012:.008)
     part.position.set(xx+len*dir*cos(a)+offset*sin(a),yy-(leg?.003:0),zz-len*dir*sin(a)+offset*cos(a))
     part.updateMatrix();ants.setMatrixAt(idx++,part.matrix)
    }
   }
   ants.instanceMatrix.needsUpdate=seeds.instanceMatrix.needsUpdate=true
  })
 }
 if(stars){
  // La via lattea è una nube di stelle a profondità variabile, in aggiunta al cielo.
  const p=[],c=[]
  for(let k=0;k<2350;k++){
   const angle=rand(-1.13,1.47),spread=(rnd()+rnd()+rnd()-1.5)*(.16+.17*rnd())
   const v=V(sin(angle),.31+.36*angle+spread,-cos(angle)).normalize().multiplyScalar(rand(92,144))
   const lum=(.18+.76*rnd()**4)*(.6+.41*cos(angle*3))
   p.push(v.x,v.y,v.z);c.push(lum*.72,lum*.81,lum)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3))
  root.add(go(new T.Points(g,new T.PointsMaterial({size:1.4,fog:false,sizeAttenuation:false,vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))))
 }
 const leo=window?[-.91,-1.84,.43]:stars?[-1.29,-1.91,.65]:i===2||i===9?[1.3,-2.24,-.48]:[-1.12,-1.94,.42]
 return {leo,ground,sky,range,horizon:false,fog:night?.009:ash?.012:.0115,
  sun:!stars&&i===0?[-.76,.25,-.72]:undefined,
  update(t,s,dt){for(const f of animate)f(t,s,dt)}
 }
}
