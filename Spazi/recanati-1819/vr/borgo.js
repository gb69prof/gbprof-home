// Recanati • Piazza, botteghe e casa. Distanze in metri.
// Una sola pianta in tutte le soste della piazza. Si sposta il punto di visita.
import {build as marche,atlas} from './colle.js'
export function build(ctx){
 const {T,root,i,ep,tex,shadow,npc,block}=ctx
 const {PI,sin,cos,abs,min,max,sqrt,hypot}=Math,P=PI/2
 let state=1938
 const r=()=>((state=Math.imul(1664525,state)+1013904223)>>>0)/4294967296
 const pick=a=>a[Math.floor(r()*a.length)]
 const inside=[5,7,8,9].includes(i)
 const [ox,oz,rot]=[[-1.156,1.24,0],[4.15,-.15,0],[-6.2,-4.2,0],[7.5,-7.25,0],[-6,2,PI],[],[5.05,-.73,P],[],[],[],[],[-2.5,4.1,PI],[.15,9,PI]][i]
 const turn=rot||0,X=ox||0,Z=oz||0
 const coord=(x,z)=>[(x-X)*cos(turn)+(z-Z)*sin(turn),(z-Z)*cos(turn)-(x-X)*sin(turn)]
 const obstacles=(x,z,w,d)=>{const [a,b]=coord(x,z);if(hypot(a,b)<16+max(w,d))block(a,b,...(abs(turn)===P?[d,w]:[w,d]))}
 function actor(type,x,y,z,a=0,scale=1){
  const [xx,zz]=coord(x,z),g=npc(type,xx,y,zz,a+turn,scale)
  if(y<.12){
   const sh=shadow(xx,.001,zz,1.05*scale,.782*scale,.82)
   sh.userData.dynamic=true
   move.push(()=>{sh.position.x=g.position.x;sh.position.z=g.position.z+.025})
   if(!['boy','girl'].includes(type)&&i!==4&&i!==11)obstacles(x,z,.541,.559)
  }
  return g
 }
 const shade=(x,z,w,d,k=.55,y=0)=>{const [xx,zz]=coord(x,z);return shadow(xx,y,zz,...(abs(turn)===P?[d,w]:[w,d]),k)}
 const move=[],greenery={p:[],uv:[],c:[],ix:[]}
 // Sezioni statiche riunite per materiale. Le ombre di contatto e l'usura della muratura
 // sono impresse nei vertici. Per entrambi gli occhi si disegna la stessa geometria.
 const unit=new T.BoxGeometry(),ball=new T.IcosahedronGeometry(.5,0),geo=new Map(),batch=new Map()
 const matNames={
  brick:['townBrick.webp',2.6],base:['townBase.webp',3],stone:['townStone.webp',2.3],plaster:['townStucco.webp',3.4],
  tile:['townRoof.webp',1.95],wood:['townWood.webp',.9],green:['townLouvre.webp',.75],bark:['treeBark.jpg',1.4],
  grass:['grass_ground.jpg',2.6],path:['rocky_trail_02.jpg',3]
 }
 const M=new T.Matrix4(),N=new T.Matrix3(),q=new T.Quaternion(),e=new T.Euler(),v=new T.Vector3(),V=new T.Vector3(),up=new T.Vector3(0,1,0),clr=new T.Color()
 let frame=new T.Matrix4().makeRotationY(turn).multiply(new T.Matrix4().makeTranslation(-X,0,-Z))
 function at(x,y,z,a,fn){
  const last=frame;frame=frame.clone().multiply(new T.Matrix4().makeTranslation(x,y,z)).multiply(new T.Matrix4().makeRotationY(a));fn();frame=last
 }
 function shape(g,m,c,x,y,z,w,h,d,a=0,b=0,t=0,ambient=1,lum=1){
  if(!batch.has(m))batch.set(m,{p:[],n:[],uv:[],c:[],ix:[]})
  const dst=batch.get(m),base=dst.p.length/3
  if(a instanceof T.Quaternion)q.copy(a);else q.setFromEuler(e.set(b,a,t,'YXZ'))
  M.compose(v.set(x,y,z),q,V.set(w,h,d)).premultiply(frame)
  N.getNormalMatrix(M)
  const {position,normal,uv}=g.attributes
  clr.set(c).multiplyScalar(lum)
  const k=matNames[m]?.[1]||1
  for(let j=0;j<position.count;j++){
   v.fromBufferAttribute(position,j)
   const ku=abs(normal.getX(j))>.75?d:w,kv=abs(normal.getY(j))>.75?d:h
   dst.uv.push(uv.getX(j)*ku/k,uv.getY(j)*kv/k)
   const ao=(ambient+(1-ambient)*(v.y+.5))*(m==='stone'?1.4:m==='wood'?1.13:1)
   dst.c.push(clr.r*ao,clr.g*ao,clr.b*ao)
   v.applyMatrix4(M);dst.p.push(v.x,v.y,v.z)
   v.fromBufferAttribute(normal,j).applyNormalMatrix(N);dst.n.push(v.x,v.y,v.z)
  }
  if(g.index)for(const j of g.index.array)dst.ix.push(base+j)
  else for(let j=0;j<position.count;j++)dst.ix.push(base+j)
 }
 function box(...args){shape(unit,...args)}
 function dot(c,x,y,z,w,h=w,d=w,a=0,b=0,t=0){shape(ball,'',c,x,y,z,w,h,d,a,b,t,.58)}
 function cylinder(k,n){
  const key=k*1000+n
  if(!geo.has(key))geo.set(key,new T.CylinderGeometry(.5,.5*k,1,n))
  return geo.get(key)
 }
 function cyl(m,c,x,y,z,w,h,k=1,n=12){shape(cylinder(k,n),m,c,x,y,z,w,h,w,0,0,0,.75)}
 function beam(m,c,x,y,z,xx,yy,zz,w,d=w,round=false){
  const a=V.set(xx-x,yy-y,zz-z),h=a.length()
  q.setFromUnitVectors(up,a.normalize())
  shape(round?cylinder(1,7):unit,m,c,(xx+x)/2,(yy+y)/2,(zz+z)/2,w,h,d,q)
 }
 function spray(x,y,z,angle,width,height,lean,tile=0){
  const {p,uv,c,ix}=greenery
  const j=p.length/3
  const ux=tile===5?.25:0,uy=tile>=4?0:tile===2?.25:.5,w=tile>=4?.25:.5,h=tile>=2?.25:.5
  for(let k=0;k<4;k++){
   const top=k>>1,l=((k&1)-.5)*width,a=angle
   v.set(x+l*cos(a)+sin(a)*lean*top,y+height*top,z-l*sin(a)+cos(a)*lean*top).applyMatrix4(frame)
   p.push(v.x,v.y,v.z)
   const f=(top?1.16:.51)*(.9+.22*sin(x*8+z*3))
   c.push(f*1.03,f,f*.88);uv.push(ux+.003+(k&1)*(w-.006),uy+.003+top*(h-.006))
  }
  ix.push(j,j+1,j+2,j+1,j+3,j+2)
 }
 function finish(){
  if(greenery.p.length){
   const g=new T.BufferGeometry()
   for(const [key,values,n] of [['position',greenery.p,3],['uv',greenery.uv,2],['color',greenery.c,3]])g.setAttribute(key,new T.Float32BufferAttribute(values,n))
   g.setIndex(greenery.ix)
   const m=new T.MeshBasicMaterial({map:atlas(T),alphaTest:.394,vertexColors:true,side:T.DoubleSide})
   const o=new T.Mesh(g,m)
   o.userData.dynamic=true;root.add(o)
   greenery.c.length=greenery.p.length=greenery.uv.length=greenery.ix.length=0
  }
  for(const [name,o] of batch){
   const g=new T.BufferGeometry()
   for(const [key,values,n] of [['position',o.p,3],['normal',o.n,3],['uv',o.uv,2],['color',o.c,3]])g.setAttribute(key,new T.Float32BufferAttribute(values,n))
   g.setIndex(o.ix)
   const cfg={vertexColors:true}
   if(matNames[name])cfg.map=tex(matNames[name][0])
   const material=name==='glow'?new T.MeshBasicMaterial(cfg):new T.MeshLambertMaterial(cfg)
   if(name==='stone'&&inside)material.color.set(0xffe7c8)
   const mesh=new T.Mesh(g,material)
   mesh.name='Recanati · '+(name||'dettagli');root.add(mesh)
  }
  batch.clear()
  geo.clear()
 }
 const stone=0xffe6b3,wood=0xb68463,walnut=0x865846,iron=0x312c27,linen=0xe7d7b6,brass=0xbd8b4f
 function pot(x,y,z,s=.32,flowers=true){
  cyl('',0x9c4f33,x,y+s*.43,z,s,s*.86,.65)
  cyl('',0xbd6640,x,y+s*.8,z,s*1.12,s*.18)
  cyl('',0x513825,x,y+s*.905,z,s*.94,.045)
  for(let j=0;j<12;j++){
   const a=j*2.4,u=x+sin(a)*s*.45,w=z+cos(a)*s*.45,v=y+s*(1.05+r()*.5)
   spray(x,y+s*.815,z,a,s*.91,s*(.69+.264*cos(j*5.434)),s*.528)
   if(j%3===0)dot(pick([0x5b712b,0x71843f,0x3e562c]),u,v,w,s*.266,s*.522,s*.236,a,.85)
   if(flowers&&j%2===0){
    const cc=pick([0xdf4430,0xe68069,0xb83329])
    for(let j=0;j<4;j++)dot(cc,u+.077*s*sin(j*1.57),v+s*(.398+.067*cos(j*1.57)),w,s*.156,s*.146,s*.189)
    dot(0xf4be54,u,v+s*.393,w+s*.048,s*.075)
   }
  }
 }
 function table(x,z,w=1.8,d=.76,h=.83){
  box('wood',0xf4c58c,x,h-.05,z,w,.1,d,0,0,0,.5)
  box('wood',wood,x,h-.15,z,w-.15,.18,d-.17)
  for(const a of [-1,1])for(const b of [-1,1]){
   const u=x+a*(w*.5-.105),v=z+b*(d*.5-.105)
   cyl('wood',wood,u,(h-.16)*.5,v,.093,h-.16,.8,8)
   cyl('wood',walnut,u,h-.26,v,.122,.07)
   cyl('wood',walnut,u,.1,v,.119,.1)
  }
 }
 function chair(x,z){
  table(x,z,.55,.5,.435)
  for(const u of [-.2,.2])box('wood',wood,x+u,.67,z-.21,.046,.76,.046)
  for(const y of [.82,.93,1.03])box('wood',wood,x,y,z-.21,.43,.084,.04)
 }
 function vase(x,y,z,s,c){
  cyl('',c,x,y+s*.26,z,s*.76,.52*s,.52)
  cyl('',c,x,y+s*.66,z,s*.39,.31*s,1.95)
  cyl('',c,x,y+s*.87,z,s*.39,.16*s)
  cyl('',c,x,y+s*.971,z,s*.47,.08*s,.83)
  cyl('',0x332218,x,y+s*1.014,z,s*.385,.003)
  if(s>.25)for(const side of [-1,1]){
   beam('',c,x+side*s*.18,y+s*.82,z,x+side*s*.54,y+s*.68,z,.042,.042,true)
   beam('',c,x+side*s*.54,y+s*.68,z,x+side*s*.33,y+s*.34,z,.042,.042,true)
  }
 }
 function arch(x,y,z,radius,t,d,c,steps=15){
  for(let j=0;j<steps;j++){
   const a=(j+.5)*PI/steps,keystone=2*j===steps-1
   box('stone',c,x+radius*cos(a),y+radius*sin(a),z,t+(keystone?.11:0),(radius+t*.47)*PI/steps,d+(keystone?.055:0),0,0,a,.9,.91+.19*r())
  }
 }
 function pavement(){
  // Ombre proiettate delle case sulla pavimentazione e dei solchi fra i ciottoli.
  const g=new T.PlaneGeometry(30,30,73,73);g.rotateX(-P)
  const pos=g.attributes.position,colors=[]
  for(let j=0;j<pos.count;j++){
   const x=pos.getX(j),z=pos.getZ(j),[u,v]=coord(x,z)
   const left=u+12.2-(5.2+.64*Math.floor(sin(v*.4)+.2))
   const front=12.25-v-3.15-.76*Math.floor(cos(u*.41)+.5)
   const edge=min(12-abs(x),12-abs(z))
   const f=(.51+.49*min(1,max(0,left*2.3,0))*min(1,max(0,front*2.2)))*(.48+.52*min(1,max(0,edge*.77))) * (.93+r()*.13)
   colors.push(f*1.37,f*1.23,f*1.09)
   pos.setXYZ(j,u,0,v)
  }
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  root.add(new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,map:tex('cobblestone_floor_03.jpg',12,12),normalMap:tex('cobblestone_floor_03N.jpg',12,12),normalScale:new T.Vector2(.44,.44),roughness:.91})))
 }
 function well(x,z){
  at(x,0,z,0,()=>{
   for(let j=0;j<64;j++){
    const a=j*PI/32
    box('stone',0xdfb888,2.34*sin(a),.005,2.34*cos(a),.237,.013,.133,a,0,0,.9,.83+r()*.37)
   }
   cyl('stone',stone,0,.076,0,2.24,.16,1.08,20)
   cyl('stone',0xe3c695,0,.212,0,2.04,.14,1.1,20)
   cyl('',0x191b19,0,.3,0,1.52,.08,1,20)
   for(let row=0;row<4;row++)for(let j=0;j<16;j++){
    const a=(j+row%2*.5)*PI/8,k=row===3
    box('stone',k?0xffedc8:0xfbd09c,.862*sin(a),.38+row*.203,.862*cos(a),k?.403:.377,.201,k?.332:.226,a,0,0,.75,.86+.22*r())
   }
   for(const side of [-1,1]){
    const a=side*.83
    cyl('',iron,a,1.942,0,.063,1.93,1.3)
    cyl('',brass,a,1.136,0,.135,.065)
    dot(iron,a,2.95,0,.111,.17)
    for(let k=0;k<24;k++){
     const u=k*PI/12,vv=u+PI/12
     beam('',iron,a-side*.31+.28*cos(u),2.436+.28*sin(u),0,a-side*.31+.28*cos(vv),2.436+.28*sin(vv),0,.027,.027)
    }
   }
   box('',iron,0,2.755,0,1.936,.079,.075)
   for(let k=0;k<16;k++){
    const a=k*PI/16,b=(k+1)*PI/16
    beam('',iron,.834*cos(a),2.75+.494*sin(a),0,.834*cos(b),2.75+.494*sin(b),0,.031)
   }
   beam('',wood,0,2.7,0,0,1.274,0,.025)
   cyl('wood',0xd6ad80,0,1.219,0,.35,.32,.79)
   for(const y of [1.11,1.325])cyl('',iron,0,y,0,y>1.2?.343:.305,.023)
   cyl('',0x271c14,0,1.38,0,.30,.009)
   for(const u of [-.154,.154])beam('',iron,0,1.58,0,u,1.33,0,.018)
  })
  shade(x,z,3.7,3.7,.67)
  shade(x+.56,z-.49,3.7,3.5,.46)
  obstacles(x,z,2.38,2.38)
 }
 function windowFrame(x,y,special=false){
  const w=special?1.58:.96,h=special?2.13:1.55
  box('',0x49352b,x+.039,y+.021,.016,w+.37,h+.29,.05)
  box('',special?0x271e18:pick([0x2f3635,0x1a2426,0x222322,0x49372a]),x,y,.049,w,h,.048)
  for(const s of [-1,1]){
   box('stone',stone,x+s*(w/2+.069),y,.099,.127,h+.125,.15,0,0,0,.69)
   const a=(.21+r()*.46)*s
   box('green',pick([0xacc6b5,0xb39b78,0x85b69d]),x+s*(w*.5+.119+.235*w*cos(a)),y,.145+.235*w*abs(sin(a)),w*.46,h,.058,-a)
   for(const j of [-1,1])box('',iron,x+s*(w*.5+.172),y+j*h*.36,.18,.11,.054,.092)
  }
  box('stone',stone,x,y+h*.5+.079,.075,w+.38,.139,.205)
  box('stone',stone,x,y-h*.5-.05,.112,w+.52,.106,.33)
  if(!special){
   box('',0x151912,x,y,.092,.042,h,.06)
   for(const y0 of [-.24,.25])box('',0x121311,x,y+y0,.091,w,.033,.05)
   if(r()<.19)pot(x+.16,y-h*.5,.265,.225)
  }else{
   for(const s of [-1,1])for(let k=0;k<6;k++){
    const u=x+s*(w*.5-k*.066)
    beam('',linen,u,y+h*.5,.18,u+s*.079*k,y-.21,.226,.088,.083)
    beam('',linen,u+s*.079*k,y-.21,.226,u,y-h*.5,.27,.083,.083)
   }
   pot(x-.62,y-h*.5,.37,.315)
  }
 }
 function door(x){
  box('stone',stone,x,1.52,.055,1.93,2.95,.16,0,0,0,.7)
  box('wood',0x835f4c,x,1.406,.145,1.575,2.72,.11)
  box('',0x31271f,x,1.407,.21,.018,2.72,.023)
  for(const s of [-1,1]){
   for(const y of [1,2.018]){
    box('wood',0xb09473,x+s*.398,y,.21,.632,.952,.067)
    box('wood',0x886d53,x+s*.398,y,.24,.528,.858,.065)
   }
   dot(brass,x+.142*s,1.39,.302,.111)
  }
  box('stone',stone,x,3.037,.191,2.19,.135,.426)
  for(let j=0;j<2;j++)box('stone',0xf4e1bd,x,.071+j*.142,.581-j*.194,2.48-j*.18,.142,.942-j*.352)
 }
 function house(x,z,a,w,h,facade,focus=false){
  at(x,0,z,a,()=>{
   const m=facade%2===0?'plaster':'brick',c=[0xfcd797,0xffcfaf,0xe9a378,0xffecce,0xffe9b9,0xd7c1a7][facade%6]
   box(m,c,0,h/2,-2.318,w,h,4.641,0,0,0,.48)
   box('base',0xe5c6a7,0,.54,.037,w,1.08,.054)
   box('stone',stone,0,1.111,.065,w,.097,.117)
   box('wood',walnut,0,h-.19,.06,w+.12,.331,.16)
   for(const x of [-1,1])box('stone',0xe8c18a,x*(w*.5-.17),h/2,.035,.28,h,.161,0,0,0,.53)
   for(let u=-w*.5+.15;u<w*.5;u+=.54)box('wood',wood,u,h-.127,.2,.102,.17,.558)
   box('tile',0xdfaa86,0,h+.383,-1.44,w+.43,.149,3.96,0,.257)
   box('brick',0xc4a382,w*.29,h+.702,-1.01,.55,1.43,.58)
   box('stone',stone,w*.29,h+1.48,-1.01,.683,.16,.726)
   box('stone',0xd4b789,0,3.401,.04,w,.108,.21)
   const wide=w>=8.5,edge=w*.326
   door(focus?-edge:0)
   for(const k of [-1,1]){
    if(!focus||k>0)windowFrame(edge*k,2.108)
    windowFrame(edge*k,4.965)
   }
   if(wide||focus)windowFrame(0,focus?4.536:4.965,focus)
   if(h>9)for(const k of [-1,0,1])windowFrame(k*edge,7.932)
   if(focus){
    const bottom=4.536-2.13*.5
    box('plaster',c,0,bottom-.574,.46,2.13,1.093,.958)
    box('stone',stone,0,bottom-1.13,.43,2.332,.147,1.07)
    for(const s of [-1,1])beam('stone',stone,s*.751,bottom-1.234,.76,s*.751,bottom-1.972,.1,.18,.18)
    box('stone',stone,0,bottom-.084,.443,2.54,.122,1.038)
    for(let k=-7;k<=7;k++)box('',iron,.159*k,bottom+.345,.932,.022,.73,.026)
    for(const y of [.72,.109])box('',iron,0,bottom+y,.934,2.35,.047,.066)
   }
   box('',iron,1.31,3.101,.29,.059,.042,.48)
   box('glow',0xf4c88a,1.31,2.88,.479,.177,.331,.16)
   for(const y of [3.035,2.701])box('',iron,1.31,y,.479,.254,.05,.256)
   for(const k of [-1,1])box('',iron,1.31+.089*k,2.871,.567,.017,.322,.018)
   if(!focus)pot(-1.7,.02,.513,.476)
   else{
    pot(-.816,0,.391,.531)
    pot(.971,0,.546,.415)
    for(const side of [-1,1])for(let j=0;j<7;j++){
     const x=side*(1.54-.076*j+.251*sin(j*1.21)),y=3.43+j*.213
     spray(x,y,.481,j*.52,.72,.538,.165)
    }
    for(const s of [-1,1])for(let k=0;k<5;k++){
     const x=s*(.48+.112*k),y=3.293-.089*k
     spray(x,y,1.043,PI,.388,.219,.067)
     dot(0xc43932,x+.07,y+.038,1.077,.086)
    }
   }
  })
  obstacles(x,z,a===P||a===-P?.51:w,a===P||a===-P?w:.51)
 }
 function church(){
  at(0,0,-12,0,()=>{
   box('brick',0xd7b191,0,4.43,-2.31,10.09,8.86,4.62,0,0,0,.64)
   box('plaster',0xf7dca5,0,5.83,-1.24,5.18,11.66,2.57,0,0,0,.6)
   for(const y of [1,7.52,7.737])box('stone',stone,0,y,.11,10.28,.171,.42)
   for(const s of [-1,1]){
    for(const a of [2.44,4.83]){
     box('stone',stone,s*a,3.92,.146,.369,7.54,.553,0,0,0,.56)
     for(const y of [.46,.89,7.19,7.39])box('stone',stone,s*a,y,.149,.55,.18,.62)
    }
    windowFrame(3.63*s,4.93)
    beam('tile',stone,2.43*s,10.6,0,5.32*s,8.63,0,.242,.672)
    beam('stone',stone,0,12.18,0,2.92*s,11.293,0,.226,.642)
    box('stone',stone,1.593*s,2.214,.249,.319,3.61,.586)
    for(const y of [.59,3.794,4.139])box('stone',stone,1.59*s,y,.31,.561,.292,.687)
   }
   box('stone',stone,0,10.961,.25,5.5,.212,.437)
   for(let k=0;k<11;k++){
    const a=(k+.5)*PI/11
    beam('',brass,0,4.03,.319,1.44*cos(a),4.08+1.44*sin(a),.319,.033,.028)
   }
   for(const s of [-1,1]){
    box('',iron,s*2.411,4,.782,.044,.042,.717)
    box('glow',0xffe7ae,s*2.411,3.603,1.063,.235,.506,.233)
    for(const y of [3.338,3.863])box('',iron,s*2.411,y,1.063,.302,.056,.294)
    for(const b of [-1,1])box('',iron,s*2.411+.123*b,3.615,1.189,.025,.547,.028)
   }
   box('',iron,0,12.618,0,.073,1.64,.091);box('',iron,0,12.81,0,1.059,.083,.084)
   box('wood',0x744830,0,2.05,.12,2.735,3.97,.173)
   for(let k=-1;k<=1;k++)box('wood',walnut,1.32*k,2.1,.227,.114,3.62,.131)
   for(let k=0;k<5;k++)box('wood',wood,0,.61+k*.784,.23,2.621,.111,.096)
   for(let j=0;j<15;j++){
    const a=j*PI/15
    beam('',0x38291d,0,4.03,.109,1.43*cos(a),4.1+1.37*sin(a),.109,.327,.11)
   }
   arch(0,4.04,.176,1.627,.371,.624,stone)
   for(let k=0;k<3;k++)box('stone',stone,0,.072+.146*k,1.02-.26*k,4.733-k*.53,.146,1.92-k*.527)
   for(let j=0;j<12;j++){
    const a=j*PI/12
    box('',0x2e2b24,0,8.922,.127,.39,2.43,.033,0,0,a)
   }
   arch(0,8.922,.211,1.34,.281,.32,stone)
   for(let k=0;k<16;k++){
    const a=PI*k/16
    box('stone',stone,1.34*cos(a),8.922-1.34*sin(a),.211,.281,.286,.32,0,0,-a)
    box('stone',stone,0,8.922,.197,.046,2.5,.063,0,0,a*2)
   }
   dot(stone,0,8.922,.357,.441)
   // Campanile
   at(-3.36,0,-3.56,0,()=>{
    box('brick',0xf6dfbd,0,7.15,0,2.82,14.34,2.82)
    for(const h of [9.54,14.295,14.481,17.341,17.56])box('stone',stone,0,h,0,3.216,.144,3.216)
    for(const a of [-1,1])for(const b of [-1,1])box('brick',0xffe7b4,1.117*a,15.903,1.117*b,.549,2.94,.549)
    cyl('',0x51483c,0,15.927,0,.585,1.03,1.81)
    shape(new T.ConeGeometry(2.33,3.1,4),'tile',0xe6bb82,0,19.177,0,1,1,1,PI/4)
    box('',iron,0,20.997,0,.058,.996,.062)
   })
  })
  obstacles(0,-11,10.32,2.12)
 }
 function archway(){
  at(0,0,12,PI,()=>{
   for(const s of [-1,1]){
    box('brick',0xe6b58e,s*2.833,3.6,-1,1.461,7.2,2,0,0,0,.52)
    box('stone',stone,s*2.373,1.702,-.862,.36,3.404,2.07)
    for(const y of [.315,3.34])box('stone',stone,s*2.39,y,-.823,.654,.282,2.31)
    obstacles(s*2.8,13,1.6,2.75)
   }
   box('brick',0xf8c392,0,6.31,-1,4.21,1.781,2,0,0,0,.64)
   box('stone',stone,0,7.259,-1.01,7.512,.247,2.55)
   box('tile',0xd28f68,0,7.691,-1,7.76,.229,2.93,0,.212)
   for(let k=0;k<27;k++){
    const x=(k-13)*.156,h=sqrt(4.68-x*x)
    box('brick',0xd9aa82,x,4.41+h*.5,-1,.159,2.2-h,1.936)
   }
   arch(0,3.356,-.927,2.3,.413,2.256,stone,25)
   arch(0,3.356,.129,2.605,.099,.186,stone,29)
   for(let k=0;k<2;k++)box('stone',stone,0,5.963+k*.656,.11,1.106,.075,.37)
   box('stone',stone,0,6.281,.199,.9,.594,.146)
   box('',0xa57855,0,6.29,.284,.607,.331,.05)
  })
 }
 function garland(){
  for(const u of [-8.34,-4.06]){
   cyl('wood',wood,u,1.48,-8.61,.086,2.96)
   shade(u,-8.6,.61,.52)
  }
  const p=x=>2.64+.069*(x+6.2)**2
  for(let j=0;j<28;j++){
   let x=-8.36+.154*j,y=p(x)
   beam('',0xab9965,x,y,-8.61,x+.16,p(x+.16),-8.61,.029)
   dot(0x49612a,x,y,-8.61,.28,.154,.153,0,0,r())
   if(j%2===0){
    dot(pick([0xe8b56d,0xe56453,0xfdf3c4]),x,y-.056,-8.526,.13)
    if(j%4!==0)box('',pick([0xbc5141,0xe5cd99]),x,y-.195,-8.52,.074,.321,.018,0,.03,.29*sin(j))
   }
  }
  for(let j=0;j<22;j++)spray(-8.349+j*.206,p(-8.349+j*.206)-.19,-8.642,j*2.4,.445,.33,.151)
  table(-7.45,-8.311,1.307,.63,.794)
  for(let k=0;k<3;k++)pot(-7.85+k*.405,.794,-8.28,k===1?.318:.235)
  obstacles(-7.45,-8.311,1.307,.63);shade(-7.45,-8.31,2.53,1.536)
 }
 function market(){
  at(10.42,0,-6.588,-P,()=>{
   for(const u of [-1.965,1.965]){
    box('wood',wood,u,1.432,1.06,.092,2.864,.093)
    beam('wood',wood,u,2.841,1.124,u,3.63,-1.56,.088)
    beam('wood',wood,u,2.145,1.05,u,2.912,.415,.063)
   }
   for(let k=0;k<12;k++){
    const x=k*.365-2.01,c=k%2?0x9f432d:0xf9dda3
    box('',c,x,3.221,-.096,.367,.048,2.959,0,.286)
    box('',c,x,2.693,1.311,.367,.266,.044,0,.135)
   }
   table(0,.392,3.872,.929,.89)
   for(let j=0;j<6;j++){
    const x=j*.596-1.47
    if(j===0||j===5)vase(x,.89,.49,j===5?.537:.46,0xb26439)
    else{
     cyl('wood',wood,x,.979,.461,.528,.177,.76)
     const color=pick([0xa12d20,0x819041,0xcb8033,0xebb741])
     for(let k=0;k<14;k++)dot(color,x+.154*sin(k*2.4),1.095+r()*.088,.461+.155*cos(k*2.4),.121)
    }
   }
   pot(-2.314,0,1.01,.606)
  })
  obstacles(9.97,-6.61,1.6,4.68);shade(9.827,-6.59,4.312,5.43)
 }
 function village(){
  pavement();well(.1,-4.708);church();archway()
  for(const a of [-1,1]){
   house(a*8.55,-12,0,7.06,a===1?9.316:7.15,a===1?1:2)
   house(a*7.87,12,PI,8.691,a===1?6.84:9.18,a===1?4:1)
   house(a*12,-8,-a*P,8.018,a===1?7.2:9.57,a===1?3:5)
   house(a*12,0,-a*P,8.018,9.96,a===1?0:3,a===1)
   house(a*12,8,-a*P,8.018,a===1?9:6.914,a===1?5:2)
  }
  countryside();market();garland()
  // Recanati, il gioco della campana.
  const stroke=(u,v,x,z)=>beam('',0xe8ddd2,4.33+u,.012,-1.82-v,4.33+x,.012,-1.82-z,.03,.007)
  const chalk=[[0,0,1,1],[0,.56,1,2],[0,1.12,2,3],[0,1.69,1,5],[0,2.25,2,6],[0,2.82,1,8]]
  const digit=[[0,1,2,3,4,5],[1,2],[0,1,6,4,3],[0,1,6,2,3],[5,6,1,2],[0,5,6,2,3],[0,5,6,2,3,4],[0,1,2],[0,1,2,3,4,5,6]]
  for(const [,z,n,k] of chalk){
   for(let h=0;h<n;h++){
    const x=(h-(n-1)*.5)*.55
    stroke(x-.275,z,x-.275,z+.551);stroke(x+.275,z,x+.275,z+.551)
    stroke(x-.275,z,x+.275,z);stroke(x-.275,z+.55,x+.275,z+.55)
    for(const d of digit[k+h]){
     const [p,q,a,b]=[[-1,1,1,1],[1,1,1,0],[1,0,1,-1],[-1,-1,1,-1],[-1,-1,-1,0],[-1,0,-1,1],[-1,0,1,0]][d]
     stroke(x+p*.072,z+.276+q*.11,x+a*.072,z+.276+b*.11)
    }
   }
  }
  // Soste popolate nella direzione del racconto.
  if([0,1,2,3,4,6,11].includes(i)){
   if([0,1,2,3].includes(i)){
    const girl=actor('girl',4.33,0,-2.14,PI)
    const boy=actor('boy',5.251,0,-3.01,-1.67)
    const girl2=actor('girl',3.089,0,-4.82,.71,.93)
    move.push(t=>{
     const step=t*1.42%12,h=step%1,b=step<6?step:12-step
     girl.position.z=coord(4.33,-2.121-.437*(b-.085*sin(b*2*PI)))[1]
     girl.position.y=.138*sin(h*PI)
     girl.rotation.y=turn+PI*min(1,step/.46,max(0,(6.46-step)/.46))
     girl.userData.walk=.36;boy.userData.talk=+.5+.44*sin(t*7);girl2.userData.talk=.4
    })
   }
   if([2,0,1].includes(i)){
    const lady=actor('woman',-6.711,0,-7.851,1.08)
    const man=actor('young',-5.52,0,-8.16,-.98)
    move.push(t=>{
     lady.userData.talk=sin(t*1.13)>0?.73:0;man.userData.talk=sin(t*1.13)<0?.79:0
     lady.userData.reachL=(.5+.5*cos(t*.887))**3
     man.userData.reachR=(.5+.5*sin(t*.971))**3
    })
   }
   if([3,0,1].includes(i)){
    for(const j of [-1,1]){
     const xx=8.011+j*.449
     chair(xx,-10.555)
     const old=actor('old',xx,0,-10.52,-j*.417,1+j*.037)
     move.push(t=>{old.userData.talk=sin(t*1.016)*j>0?.86:0})
    }
    pot(9.384,.016,-10.309,.514);obstacles(8.11,-10.467,2.54,1.367)
   }
   if([6,11,0].includes(i)){
    const syl=actor('silvia',11.529,2.687,.074,-P)
    move.push((t,s)=>{syl.userData.talk=s>4.85&&s<18.88?.9:0})
   }
   if([4,11,12].includes(i)){
    for(const j of [-1,1])for(let k=0;k<2;k++){
     const lady=j===1
     const person=actor(lady?'woman':'young',-6,0,5,0,k?1:.945)
     const zz=5.581+j*(.696+.782*k)
     move.push(t=>{
      const p=t*.206+.52+(k?.065:0),a=-5.756+4.301*sin(p)*j
      const [x,z]=coord(a,zz+.235*sin(.67*t))
      person.position.x=x;person.position.z=z
      person.rotation.y=turn+P*j*Math.tanh(14*cos(p))
      person.userData.walk=.76*abs(cos(p))
     })
    }
   }
  }
  // Rondini sopra i tetti. Tre sagome articolate condividono una sola geometria.
  const flock=new T.BufferGeometry(),fPos=new T.Float32BufferAttribute(new Float32Array(3*12*3),3)
  flock.setAttribute('position',fPos)
  const birds=new T.Mesh(flock,new T.MeshBasicMaterial({color:0x302920,side:T.DoubleSide}))
  birds.userData.dynamic=true;birds.frustumCulled=false;root.add(birds)
  move.push(t=>{
   for(let j=0;j<3;j++){
    const a=.657*t+j*.348,k=j*12
    const x=(8+j*.68)*sin(a),z=(8+j*.68)*cos(a),y=5.012+j*.613+.981*cos(2.712*a)
    const flap=.103*sin(22*t+j)*max(0,sin(t*1.9+j))
    for(const side of [-1,1]){
     const b=k+(side+1)*3
     fPos.setXYZ(b,x+.106*cos(a),y,z-.106*sin(a))
     fPos.setXYZ(b+1,x-.102*cos(a),y,z+.102*sin(a))
     fPos.setXYZ(b+2,x-.094*cos(a)+side*.241*sin(a),y+.047+flap,z+.094*sin(a)+side*.241*cos(a))
     fPos.setXYZ(b+3,x,y,z)
     fPos.setXYZ(b+4,x-.116*cos(a),y,z+.116*sin(a))
     fPos.setXYZ(b+5,x-.184*cos(a)+side*.065*sin(a),y+.042,z+.184*sin(a)+side*.065*cos(a))
    }
   }
   fPos.needsUpdate=true
  })
  // Tra i tetti, il bucato.
  for(let j=0;j<15;j++){
   const x=-11.31+j*.533,y=5.676+(x+7.3)**2*.037,z=.318*x+6
   beam('',wood,x,y,z,x+.536,5.676+(x+7.836)**2*.037,z+.17,.024)
   if(j>2&&!(j%2)){
    const h=.65+r()*.69
    box('',pick([linen,0xc3d1c8,0xbf9276]),x,y-.5*h,z,.834,h,.026,-.317,.094*r(),.049*r())
   }
  }
 }
 function tree(x,z,h){
  const y=h*.47
  cyl('bark',0xac9165,x,y/2,z,.26,y,1.57)
  for(let j=0;j<6;j++){
   const a=2.4*j,xx=x+h*.212*sin(a),zz=z+h*.212*cos(a),yy=h*(.63+.2*r())
   beam('bark',0xbca988,x,y*.67,z,xx,yy,zz,.096,.109,true)
   for(let k=0;k<11;k++){
    const lean=k*2.4
    const vx=xx+.68*sin(lean),vz=zz+.68*cos(lean)
    spray(vx,yy-.54,vz,lean,h*.411,h*(.194+r()*.192),h*.12)
    if(k%3===0)beam('bark',0x927050,xx,yy,zz,vx,yy+.438,vz,.037)
   }
  }
  shade(x,z,h,h,.43)
 }
 function countryside(){
  box('grass',0xdeb76e,0,-.139,23,72,.246,23)
  const g=new T.PlaneGeometry(78,49,32,30).rotateX(-P)
  const v=g.attributes.position,co=[]
  for(let k=0;k<v.count;k++){
   const x=v.getX(k),z=v.getZ(k)+42.5
   const y=Math.min(1,(z-27)*.098)*(.76*sin(z*.24-x*.461)+2.9*cos(x*.19+z*.082)+.132*(z-27))
   const [u,w]=coord(x,z)
   v.setXYZ(k,u,z<27?-.132:y-.089,w)
   const f=.7+.15*sin(2*x-7*z)
   co.push(f*1.28,f*1.27,f*.75)
  }
  g.computeVertexNormals();g.setAttribute('color',new T.Float32BufferAttribute(co,3))
  root.add(new T.Mesh(g,new T.MeshLambertMaterial({vertexColors:true,map:tex('grass_ground.jpg',15,11)})))
  for(let k=0;k<21;k++){
   const z=k+12.4,x=max(0,z-18)*.425*sin(z*.212)
   box('path',0xf6dfb8,x,-.066,z,3.21-.064*k,.124,1.164,0,0,0,1,1-.01*k)
   for(const sign of [-1,1])for(let j=0;j<17;j++){
    const d=1.457-.024*k+r()*2
    spray(x+sign*d,-.021,z+r()-.5,r()*PI,.536,.203+r()*.34,.148,r()<.074?5:4)
   }
  }
  for(let k=0;k<8;k++){
   const sign=k%2?1:-1
   tree(sign*(2.753+r()*2.21),(k>>1)*4.152+16,4.462+r()*1.7)
  }
  for(let j=0;j<27;j++){
   const angle=j*1.68
   for(const sign of [-1,1])spray(sign*(3.8+j*.535),-.35,29+sin(angle)*2,angle,1.89,2.524+2.8*r(),.051,2)
  }
 }
 function room(){
  const lib=i===8,loom=i===7,bread=i===9,shop=i===5
  const tone=loom?0x9aab99:lib?0xe8cc9f:bread?0xffd4a6:0xdcaa77
  // Pavimenti in assi sfalsate o cotto. Le chiazze di sole seguono i vetri della finestra.
  const sun=(x,z)=>{
   const a=x+z*.332-.49,b=z+1.15
   return abs(a)<1.17&&abs(b)<1.382&&abs(a%.59)>.059&&abs(b%.69)>.065?1.98:.89
  }
  if(bread||loom){
   for(let j=-10;j<=10;j++)for(let k=-10;k<=10;k++){
    const x=.408*j,z=.408*k
    box('stone',0xf29b66,x,-.073,z,.403,.144,.403,0,0,0,1,sun(x,z)*(.86+.31*r()))
   }
   box('',0x604133,0,-.032,0,8.42,.04,8.42)
  }else{
   for(let j=-14;j<=14;j++)for(let k=-7;k<=7;k++){
    const x=j*.302,z=k*.645
    box('wood',lib?0xc89f78:0xd9ba8b,x,-.048,z,.299,.096,.645,0,0,0,1,(.93+.18*cos(j*2)+r()*.07)*sun(x,z))
   }
   box('',0x301e16,0,-.034,0,8.62,.058,8.62)
  }
  // Finestra sull'orto. Le aperture sono reali, il paesaggio lontano rimane visibile.
  const win=bread?1.98:1.89
  for(const a of [0,P,-P,PI]){
   at(4.08*sin(-a),0,-4.08*cos(a),a,()=>{
    if(a!==0)box('plaster',tone,0,2.04,0,8.45,4.08,.22,0,0,0,.73)
    else{
     box('plaster',tone,-1.701,2.04,0,4.968,4.08,.218,0,0,0,.58)
     box('plaster',tone,3.53,2.04,0,1.207,4.08,.218,0,0,0,.58)
     box('plaster',tone,1.873,.473,0,2.281,.979,.218)
     box('plaster',tone,1.873,3.803,0,2.281,.766,.218)
     for(const y of [.971,3.433])box('stone',stone,1.86,y,.096,2.514,.143,.419)
     for(let k=0;k<5;k++){
      const thick=k===0||k===4?.088:.034
      box('wood',wood,.796+k*.533,2.23,.038,thick,2.395,.146)
      box('wood',wood,1.861,1.032+k*.594,.014,2.17,thick,.106)
     }
     if(loom||lib){
      box('wood',wood,win,3.614,.268,2.99,.047,.068)
      for(let s of [-1,1])for(let j=0;j<8;j++){
       const x=win+(1.416-.098*j)*s,u=win+(1.397-.051*j)*s,v=.257+.09*(j%2)
       beam('',linen,x,3.54,v,u,1.654,.31,.169,.136)
       beam('',linen,u,1.654,.31,x-.181*s,.303,v,.167,.135)
      }
     }
    }
    box('wood',wood,0,.147,.153,8.041,.298,.144)
    if(!bread){
     box('wood',walnut,0,.55,.112,8.04,.727,.089)
     box('wood',wood,0,.911,.168,8.04,.083,.146)
     for(let k=-5;k<=5;k++)box('wood',wood,k*.71,.53,.162,.046,.726,.068)
    }
    box('wood',wood,0,3.851,.173,8.32,.248,.242)
    if(a===PI)door(-1.91)
   })
  }
  box('wood',wood,0,4.101,0,8.41,.121,8.41)
  for(let j=-4;j<=4;j++)box('wood',0x906143,.919*j,3.91,0,.153,.268,8.241)
  box('grass',0xefdfb5,0,-.286,-12,34,.39,16)
  tree(-1.447,-10.854,6.11)
  tree(6.71,-13.333,8.212)
  for(let j=0;j<7;j++)dot(pick([0x888548,0x959654,0xadb063]),-26+j*10,-2.716,-26,21,11+r()*6,24,r())
  pot(2.379,1.047,-3.906,.245)
  if(lib){
   shelf(-1.576,-3.821,0,4.56,7)
   shelf(-3.815,.216,P,6.75,7)
   shelf(3.815,1.024,-P,4.886,7)
   shelf(-1.674,3.809,PI,3.955,7)
   table(.822,-1.982,2.04,1.069,.87)
   shade(.824,-1.99,3.18,2.13,.69)
   obstacles(.822,-1.982,2.04,1.069)
   chair(.846,-2.848)
   obstacles(.846,-2.848,.6,.73)
   at(.615,.88,-1.916,-.13,()=>{
    for(const s of [-1,1]){
     box('wood',0x5d3020,.194*s,.035,0,.411,.057,.548)
     box('',0xd7ba89,.185*s,.086,0,.372,.064,.508,0,0,-.064*s)
     box('',0xffefc7,.185*s,.127,0,.371,.011,.51,0,0,-.073*s)
     // La riga è interrotta alle parole, la filigrana rimane visibile tra le note.
     for(let k=0;k<16;k++){
      const z=k*.023-.175
      for(let t=0;t<7;t++){
       const u=.183*s-.121+t*.039
       box('',0x67523e,u,.135-.073*(u-.185*s)*s,z+.001*r(),.018+r()*.016,.001,.0026,0,0,-.074*s)
      }
     }
    }
    box('',0x8d231c,.052,.129,.197,.018,.005,.259)
   })
   cyl('',0x35271c,1.293,.941,-1.829,.129,.123,.974)
   beam('',0xbf9155,1.296,.997,-1.827,1.499,1.38,-1.829,.011)
   dot(linen,1.468,1.322,-1.83,.084,.272,.018,0,0,-.503)
   for(let j=0;j<4;j++)at(.126,.924+.081*j,-2.221,r()*.28-.14,()=>{
    box('',pick([0x92482f,0x37534d,0x6c4333]),0,0,0,.467,.079,.333)
    box('',0xdec397,0,0,.019,.431,.055,.316)
   })
   cyl('',brass,1.519,.886,-2.237,.261,.028)
   cyl('',brass,1.519,1.054,-2.237,.073,.322,2)
   cyl('',brass,1.519,1.23,-2.237,.153,.045)
   cyl('',0xffdab1,1.519,1.393,-2.237,.081,.306)
   flame(1.519,1.58,-2.237,.082,1.6)
  }
  if(loom)loomFrame()
  if(shop)bench()
  if(bread)kitchen()
 }
 function shelf(x,z,a,w,rows){
  at(x,0,z,a,()=>{
   box('wood',walnut,0,1.845,-.065,w,3.674,.172)
   box('wood',wood,0,.391,.101,w,.683,.433)
   box('wood',wood,0,3.523,.131,w+.124,.179,.611)
   const cols=Math.ceil(w/1.67)
   for(let col=0;col<=cols;col++)box('wood',wood,-w/2+col*w/cols,1.78,.147,.096,3.446,.468)
   for(let j=0;j<rows;j++){
    const h=.725+.384*j
    box('wood',0xbf8b58,0,h,.127,w,.052,.499)
    for(let col=0;col<cols;col++){
     const start=-w/2+col*w/cols+.051,end=-w/2+(col+1)*w/cols-.051
     const c=pick([0x523f2e,0x3e4a3b,0x824733,0x543326,0x2a3d40,0x694c35]),b=.22+r()*.073
     for(let u=start;u<end-.108;){
      const d=.069+.064*r(),z=.183+.023*r(),h1=b+r()*.062,y=h+.027+h1*.5
      box('',r()>.84?pick([0xad6d45,0x682c23,0x916237]):c,u+d*.5,y,z,d-.004,h1,.26,0,0,0,.57,.81+r()*.42)
      for(const a of [-1,1])box('',0xcf974d,u+d*.5,y+h1*.294*a,z+.131,d-.005,.007,.003)
      if((j%3)!==0)box('',0xbd9060,u+d*.5,y+h1*.1,z+.131,d*.608,.027,.004)
      u+=d
     }
    }
   }
  })
  obstacles(x,z,a===0||a===PI?w:.995,a===0||a===PI?.992:w)
 }
 function flame(x,y,z,h,k){
  const light=new T.PointLight(0xffa54e,k,5.5,1.7)
  light.position.set(x,y+.142,z+.251);root.add(light)
  const mesh=new T.Mesh(new T.SphereGeometry(.5,7,6),new T.MeshBasicMaterial({color:0xffef9e}))
  mesh.userData.dynamic=true;mesh.position.set(x,y,z)
  root.add(mesh)
  move.push(t=>{
   const f=1+.13*sin(t*13)+.16*sin(t*18)
   light.intensity=k*f;mesh.scale.set(h*.48,h*f,h*.475);mesh.rotation.z=.103*sin(t*13)
  })
 }
 function kitchen(){
  box('brick',0xe8aa76,-1.659,1.385,-3.786,3.124,2.832,.301)
  box('plaster',stone,-1.659,3.157,-3.454,2.995,1.871,.837)
  box('stone',stone,-1.659,2.136,-3.18,3.356,.199,1.764)
  box('stone',0xba8363,-1.659,.191,-3.166,3.271,.371,1.761)
  box('',0x482419,-1.659,1.213,-3.621,2.316,1.689,.126)
  for(const s of [-1,1])box('brick',0xecbd86,-1.659+s*1.401,1.037,-3.13,.385,2.152,1.287)
  for(const s of [-1,1]){
   const x=-1.66+s*.56
   for(let j=0;j<6;j++){
    const z=-3.34+j*.137
    beam('bark',0x995539,x-.422,.548,z,x+.426,.441,z-.142,.144,.132,true)
    dot(0xff6010,x+.26*sin(j*2),.529,z,.192,.118,.173)
   }
   beam('',iron,x,2.036,-3.11,x,1.354,-3.113,.022)
   cyl('',0x94462a,x,1.118,-3.084,.519,.445,.762)
   cyl('',0xd28645,x,1.352,-3.084,.576,.043)
  }
  flame(-1.664,.555,-2.922,.202,6.5)
  const pos=[],uv=[],ix=[]
  for(let j=0;j<40;j++){
   const x=-1.664+(r()-.5)*1.983,z=-3.29+r()*.724,h=.214+r()*.529,w=.044+r()*.105
   const offset=pos.length/3
   for(let l=0;l<=6;l++){
    const v=l/6,rr=w*(1-v)**.79
    for(let k=0;k<6;k++){
     const a=k*PI/3
     pos.push(x+rr*cos(a),.456+v*h,z+rr*sin(a));uv.push(j,v)
     if(l>0){
      const u=offset+l*6+k,b=offset+l*6+(k+1)%6
      ix.push(u-6,u,b,u-6,b,b-6)
     }
    }
   }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix)
  const clock={value:0}
  const m=new T.ShaderMaterial({uniforms:{clock},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
   vertexShader:`uniform float clock;varying float f;void main(){
    float t=clock*8.+uv.x*73.;f=uv.y;
    vec3 p=position;
    p.x+=f*.087*sin(6.*f+t);p.y+=f*.178*sin(1.1*t+sin(t));p.z+=f*.063*cos(.9*t);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   }`,
   fragmentShader:`varying float f;void main(){
    gl_FragColor=vec4(mix(vec3(1.,.72,.19),vec3(.98,.103,.01),f),.83*(1.-f*f));
    #include <colorspace_fragment>
   }`
  })
  const fuoco=new T.Mesh(g,m);fuoco.userData.dynamic=true;root.add(fuoco)
  move.push(t=>{clock.value=t})
  obstacles(-1.659,-3.171,3.241,1.8)
  vase(-1.512,2.246,-2.78,.467,0xb66035)
  vase(-2.835,2.246,-2.78,.348,0xcda579)
  table(1.326,-1.91,2.289,.872,.813)
  shade(1.326,-1.91,3.11,1.772)
  obstacles(1.326,-1.91,2.289,.872)
  chair(1.636,-2.652)
  box('wood',0xffd495,1.184,.845,-1.891,.77,.047,.509)
  const loaf=new T.SphereGeometry(.5,56,34),p=loaf.attributes.position,colors=[]
  for(let j=0;j<p.count;j++){
   const x=p.getX(j),y=p.getY(j),z=p.getZ(j),side=sin((x+z*.234)*29.6)
   const crust=(.5+.5*side)**8*max(0,y)*2,noise=r()*.024
   p.setY(j,max(-.206,y+noise-.117*crust))
   colors.push(.56+.153*r()+.25*crust,.189+.08*r()+.274*crust,.028+r()*.037+.197*crust)
  }
  loaf.computeVertexNormals()
  loaf.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  const pane=new T.Mesh(loaf,new T.MeshLambertMaterial({vertexColors:true}))
  pane.scale.set(.62,.302,.424);pane.position.set(1.19,.93,-1.878);root.add(pane)
  vase(.499,.815,-2.108,.452,0xc7794e)
  vase(1.979,.815,-1.731,.22,0xf7e5bb)
  for(let k=0;k<4;k++)at(-3.59,1.34+k*.514,-.004,P,()=>{
   box('wood',wood,0,0,0,2.96,.064,.497)
   for(let j=0;j<5;j++)vase(-1.14+.559*j,.031,0,.164+r()*.257,pick([0xce9865,0xb76a45,linen]))
  })
 }
 function loomFrame(){
  at(.817,0,-2.419,0,()=>{
   for(const s of [-1,1]){
    for(const z of [-.646,.646]){
     box('wood',wood,s*.922,1.075,z,.124,2.149,.123)
     box('wood',0xca9666,s*.922,1.934,z,.171,.175,.169)
    }
    for(const y of [.22,.67,1.955])box('wood',wood,s*.925,y,0,.155,.141,1.723)
    box('wood',wood,0,1.941,s*.576,2.073,.119,.123)
    for(const h of [.624,1.23])beam('wood',wood,-1.12,h,s*.647,1.118,h,s*.647,.165,.165,true)
   }
   for(let j=-31;j<=31;j++){
    beam('',linen,.024*j,1.19,-.618,j*.024,1.101,.641,.009)
    beam('',0xdec390,.024*j,1.894,-.129,j*.024,1.056,-.129,.009)
   }
   box('',linen,0,.92,.736,1.502,.656,.041)
   for(let j=0;j<8;j++)box('',pick([0x70261c,0xb96137,0x285357,0x294447]),0,.699+.033*j,.759,1.502,.026,.011)
   for(let j=0;j<5;j++)cyl('',pick([linen,0x8a362d,0xba5b30]),-.567+j*.272,2.124,-.522,.138,.214)
  })
  table(.817,-1.22,1.408,.363,.466)
  obstacles(.817,-2.117,2.231,2.256)
  shade(.817,-2.117,2.974,2.791)
  actor('silvia',-.439,0,-2.591,.549)
  for(let j=0;j<4;j++){
   box('wood',wood,-3.57,1.075+.56*j,-1.168,.51,.075,3.114)
   for(let k=0;k<9;k++){
    const c=pick([0x9d662e,0x3b6c63,0x993927,0xccc194,0x925445])
    cyl('',c,-3.569,1.305+.56*j,-2.491+.33*k,.221,.305)
   }
  }
 }
 function bench(){
  table(1.144,-2.056,2.172,1.063,.871);shade(1.144,-2.056,3.235,2.046)
  obstacles(1.144,-2.056,2.239,1.134)
  actor('craft',.816,0,-2.955,.113)
  for(let j=0;j<3;j++)box('wood',0xeecfa3,1.23,.933+j*.06,-1.813,1.715,.057,.22,.037*j)
  box('wood',wood,1.698,.974,-2.213,.313,.18,.165)
  box('',iron,1.698,1.102,-2.203,.063,.186,.133,0,0,-.41)
  for(let k=0;k<6;k++){
   box('wood',wood,-1.664,1.17+k*.424,-3.771,3.01,.061,.333)
   for(let j=0;j<7;j++)box('wood',pick([stone,wood,walnut]),-2.873+.399*j,1.29+k*.424,-3.775,.347,.165,.371)
  }
  for(let j=0;j<14;j++){
   const x=-3.423+.017*j
   beam('wood',pick([0xd6b288,0xc6a770,0xf1ddac]),x,0,.488-j*.229,-3.917,1.69+r(),.372-j*.229,.168,.161)
  }
 }
 if(i===10){
  const opt=marche(ctx)
  for(const sign of [-1,1])for(let k=0;k<4;k++){
   const x=sign*(2.38+k*1.21)
   for(let j=0;j<22;j++){
    const z=-6.52+j*.521,y=opt.ground(x,z)
    if(j%4===0)box('wood',0xcaa37b,x,y+.614,z,.067,1.298,.065)
    if(j>0){
     const yy=opt.ground(x,z-.521)
     beam('',0x886c48,x,y+1.13,z,x,yy+1.13,z-.521,.016,.016)
    }
    beam('bark',wood,x,y,z,x+.076*sign,y+1.145,z-.137,.069)
    for(let p=0;p<7;p++){
     const xx=x+.258*sin(p*2.4),zz=z+.255*cos(p*2.4),a=p*.58
     spray(x,y+.41+r()*.173,z,a,.612,.61+r()*.2,.338)
     if(p%3===0)dot(pick([0x7a912d,0x577943,0x5a802a]),xx,y+.69+r()*.52,zz,.195,.033,.169,a,.461,a*.154)
     if(p%2===0)dot(pick([0xc34121,0xde7229,0xada936]),xx,y+.58+r()*.369,zz,.124,.107,.122)
    }
   }
   block(x,-1.032,.361,11.39)
  }
  finish();return opt
 }
 if(inside)room()
 else village()
 finish()
 return {leo:i===9?[-1.08,-1.558,.43]:i===1||i===2||i===4||i===6||i===7?[-1.274,-1.784,.62]:[-1.118,-1.937,.451],
  range:inside?3.45:9.5,sky:inside?'room':'gold',fog:ep>=0?.041:inside?.019:.014,light:inside?.88:ep>=0?1.107:1,
  update:(t,s)=>{for(const tick of move)tick(t,s)}
 }
}
