// La strada del colle e il versante delle due canzoni. Origine al livello dei piedi.
const {sin,cos,sqrt,abs,min,max,PI,hypot,exp}=Math, turn=2*PI
const sat=t=>max(0,min(1,t)), sm=x=>sat(x)**2*(3-2*sat(x))
let folio
// Rami e fili d'erba dipinti in un unico atlante, organizzati in tre file.
export function atlas(T){
 if(folio)return folio
 const c=document.createElement('canvas'),g=c.getContext('2d')
 c.width=c.height=1024
 let seed=291
 const r=()=>((seed=Math.imul(seed,1664525)+1013904223)>>>0)/4294967296
 function line(x,y,u,v,w,hue){
  g.lineWidth=w;g.strokeStyle=hue;g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke()
 }
 function leaf(x,y,a,l,w,color){
  g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(-w,-l*.35,0,-l);g.quadraticCurveTo(w,-l*.6,0,0)
  g.fillStyle=color;g.fill();g.restore()
 }
 function hue(h,s,l){return 'hsl('+h+' '+s+'% '+l+'%)'}
 for(let i=0;i<4;i++){
  g.save();g.translate(i%2*512+256,i>1?764:507);if(i>1)g.scale(1,.49)
  g.beginPath();g.rect(-249,-492,498,486);g.clip()
  let olive=i===1,cy=i===2
  line(0,0,0,-406,6,'#615039')
  for(let k=0;k<21;k++){
   const s=k%2?1:-1,t=k/21,dx=s*(90+r()*114)*(1-.65*t*t),y=-368*t,dy=-75-r()*57
   line(0,y,dx,y+dy,3.6,'#655322')
   for(let m=0;m<11;m++){
    let f=m/11,x=dx*f,b=y+dy*f,u=s*(9+r()*34),v=(m%2||cy?-1:1)*(18+r()*38)
    line(x,b,x+u,b+v,1.75,'#736435')
    for(let j=0;j<6;j++){
     const a=j/6,l=11+r()*25
     leaf(x+u*a,b+v*a,cy?s*r()*1.2:s*(r()*2.95-.59),l,l*(cy?.18:olive?.225:.39),hue(cy?85:olive?73:64+r()*19,cy?31:olive?18:37,(cy?14:olive?27:16)+r()*23+t*6))
    }
   }
  }
  g.restore()
 }
 // La fila in basso comprende erbe, papaveri, spighe mature e paglia.
 for(let i=0;i<4;i++){
  g.save();g.translate(i*256,1024);g.beginPath();g.rect(3,-251,250,248);g.clip()
  for(let k=0;k<91;k++){
   const x=36+r()*184, y=-40-r()*(i===2?154:151),d=(r()-.5)*128
   g.beginPath();g.moveTo(x,0);g.quadraticCurveTo(x+d*.28,y*.8,x+d,y)
   g.quadraticCurveTo(x+d*.3-2.2,y*.75,x-1.5-r()*3.6,0)
   g.fillStyle=hue(i>=2?39+r()*7:59+r()*20,46,i>=2?24+r()*30:19+r()*34);g.fill()
  }
  for(let k=0;k<(i===1?6:i===2?23:0);k++){
   let x=20+r()*216,y=(i===2?-150:-175)-r()*56,a=(r()-.5)*.65
   line(x-sin(a)*75,-3,x,y,2.3,'#9b8642')
   if(i===2){
    for(let j=0;j<13;j++)leaf(x+sin(a)*2.3*j,y-j*2.3,a+(.42*(j%2?1:-1)),13,6,j%2?'#e8c97c':'#c99a50')
    for(let j=0;j<4;j++)line(x+sin(a)*17,y-17,x+sin(a)*42+j*2,y-42,1.2,'#e9d198')
   }else{
    for(let j=0;j<5;j++)leaf(x,y,j*1.257,18,27,j%2?'#da2a0f':'#b91606')
    g.fillStyle='#301911';g.beginPath();g.arc(x,y,4,0,turn);g.fill()
   }
  }
  g.restore()
 }
 folio=new T.CanvasTexture(c);folio.colorSpace=T.SRGBColorSpace;folio.userData.cached=true
 return folio
}
export function build(ctx){
 const {T,root,i,ep,tex,rnd,shadow,npc,block}=ctx
 const sea=i===26, battle=i===25, echo=ep===3, wild=sea||battle,wood=i===18, hedged=i===23||i===24,grain=i===14,olive=i===20,loft=i>=19&&i<=24
 const r=(a=0,b=1)=>a+(b-a)*rnd(),angle=()=>r(0,turn)
 const V=(x,y,z)=>new T.Vector3(x,y,z)
 const path=z=>wild?0:(.65+sm((abs(z)-4)/9)*2)*sin(z*.31)*sm(abs(z)/7)
 const shelf=x=>-5.42+min(1.3,x*.13+.32*sin(x)+.19*sin(x*2.8))-.024*max(0,-x-5)**2
 function h(x,z){
  const l=hypot(x,z),w=sm((l-1.9)/4),d=sm((l-4)/16),a=sin(x*.53+z*.14)*cos(z*.42+x*.38)
  if(sea)return -13.5*sm((shelf(x)-z)/2.8)+w*(.34*a+.067*sin(4*x-z)*cos(5*z))+sm((l-5)/9)*(.16*max(0,z)+.77*sin(x*.27))
  if(battle)return (echo?-6.4*sm((x-.02)/2.1)*sm((-z-4.3)/2.3):0)+w*(.12*a+.036*sin(x*3-z)*cos(z*4))+d*(.34*cos(x*.22+z*.07)+.47*sin(z*.15))
  return w*(.16*a+.038*sin(3*x-z)*cos(3*z)+min(1.2,max(0,abs(x-path(z))-1.6)*.08))+
    d*(.7*sin(z*.17+i)*cos(x*.2+z*.1)+(loft?-min(8,l*.128):-.04*z)+.047*x)
 }
 const uniforms={value:0},changes=[]
 function make(g,m,x=0,y=0,z=0,parent=root){
  const a=new T.Mesh(g,m);a.position.set(x,y,z);parent.add(a);return a
 }
 const mats=new Map()
 function material(color,map='',lit=true){
  const key=color+':'+map+lit
  if(!mats.has(key))mats.set(key,new (lit?T.MeshLambertMaterial:T.MeshBasicMaterial)({color,map:map?tex(map):null}))
  return mats.get(key)
 }
 const boxG=new T.BoxGeometry(1,1,1)
 function box(x,y,z,w,l,d,m,parent=root){
  const a=make(boxG,m,x,y,z,parent);a.scale.set(w,l,d);return a
 }
 function group(x,y,z){
  const a=new T.Group();a.position.set(x,y,z);root.add(a);return a
 }
 const bark=material(0xb39a80,'treeBark.jpg'), plank=material(0xc09764,'townWood.webp'),rock=material(wild?0xc6c3be:0xad9984,'mossy_rock.jpg')
 function beam(a,b,w,m=bark,end=w,seg=6,parent=root){
  const v=b.clone().sub(a),p=make(new T.CylinderGeometry(end,w,v.length(),seg,1,true),m,0,0,0,parent)
  p.position.lerpVectors(a,b,.5);p.quaternion.setFromUnitVectors(V(0,1,0),v.normalize())
  return p
 }
 // Terreno a dettaglio variabile. La transizione tra il sentiero e il prato è continua.
 const stains=[],R=58
 function floor(){
  const n=96,g=new T.PlaneGeometry(1,1,n,n).rotateX(-PI/2),p=g.attributes.position,c=[]
  const skew=k=>k*(12+R*k**4)
  for(let j=0;j<p.count;j++){
   const x=skew(p.getX(j)*2),z=skew(p.getZ(j)*2),y=h(x,z)
   p.setXYZ(j,x,y,z);g.attributes.uv.setXY(j,x*.32,z*.32)
   let dist=abs(x-path(z))+.1*sin(z*3+x)+.075*sin(x*4-z*5)
   let turf=wild?.19:sm((dist-1.13)*1.43)
   let occlusion=1
   for(const [a,b,s] of stains){
    const q=((x-a)**2+(z-b)**2)/(s*s)
    if(q<1)occlusion=min(occlusion,.29+.71*sm(q))
   }
   const shine=.91+.12*sin(x*2.53+z*.37)*sin(z*1.9-x*.53)+.08*cos(x*3-z*2)*cos(x+z*5)
   const shade=(occlusion+.095*(1-occlusion)*shine)*shine*(wood?.85:1)
   c.push(turf,shade,sm((hypot(x,z)-8)/30))
  }
  g.computeVertexNormals();g.setAttribute('color',new T.Float32BufferAttribute(c,3))
  const ground=new T.MeshLambertMaterial({map:tex(sea?'mossy_rock.jpg':'rocky_trail_02.jpg'),vertexColors:true})
  const Grass=tex(wild?'rocky_trail_02.jpg':'grass_ground.jpg')
  ground.customProgramCacheKey=()=>'marche'+(wild?1:0)
  ground.onBeforeCompile=s=>{
   s.uniforms.grassMap={value:Grass}
   s.fragmentShader='uniform sampler2D grassMap;\n'+s.fragmentShader.replace('#include <map_fragment>',`
    vec3 grit=texture2D(map,vMapUv).rgb;
    vec3 turf=texture2D(grassMap,vMapUv).rgb;
    float w=smoothstep(.12,.92,vColor.r+clamp((grit.g-turf.g)*2.,-.22,.22));
    vec3 fields=mix(vec3(.52,.52,.32),vec3(1.92,1.2,.65),.5+.5*sin(vMapUv.y*1.47+vMapUv.x*.38));
    vec3 field=mix(vec3(1.),fields,vColor.b*.92);
    float clump=texture2D(grassMap,vMapUv*.311).g;
    float mottled=clamp(.73+clump*1.44+.16*sin(vMapUv.y*5.44+vMapUv.x*.98),.65,1.28);
    diffuseColor.rgb*=mix(grit*${wild?'vec3(.87,.8,.81)':'vec3(1.4,1.44,1.35)'},turf*vec3(.78,1.22,.66)*field*mottled,w)*vColor.g;
   `).replace('#include <color_fragment>','')
  }
  const dirt=make(g,ground);dirt.receiveShadow=true;dirt.userData.dynamic=true
 }
 const pos=[],cols=[],uv=[],idx=[]
 function fan(x,y,z,a,width,height,tile,tone=1,tilt=.12,twist=0){
  const s=sin(a),c=cos(a),p=pos.length/3,herb=tile>=4
  const u=herb?(tile-4)*.25:tile%2*.5,v=herb?0:tile>1?.25:.5
  const w=herb?.25:.5,d=herb?.25:tile>1?.25:.5
  const bend=sin(tilt)*height,lift=cos(tilt)*height
  for(let k=0;k<4;k++){
   const top=k>>1,f=((k&1)-.5)*width
   pos.push(x+c*f+s*bend*top,y+(lift+twist*f)*top,z-s*f+c*bend*top)
   const light=.6+.34*sin(x*.97+z*1.43)+.12*sin(x*5-z*2.38)
   const b=tone*(top?1.12:herb?.28:.36)*(wild?.54:herb?.71+.49*light:.54+.64*light)
   cols.push(b,b,b);uv.push(u+.003+(k&1)*(w-.006),v+.003+top*(d-.006))
  }
  idx.push(p,p+1,p+2,p+2,p+1,p+3)
 }
 function leaves(){
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('color',new T.Float32BufferAttribute(cols,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx)
  const mat=new T.MeshBasicMaterial({map:atlas(T),alphaTest:.37,vertexColors:true,side:T.DoubleSide})
  mat.onBeforeCompile=s=>{
   s.uniforms.wind=uniforms
   s.vertexShader='uniform float wind;\n'+s.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    float t=wind*1.75+position.x*.85+position.z*.36;
    float a=uv.y<.25?uv.y*4.:fract(uv.y*2.);
    transformed.xz+=a*a*(.016+min(8.,position.y)*.003)*vec2(sin(t)+.6*sin(t*1.33),sin(t*1.43));
   `)
  }
  const twigs=make(g,mat);twigs.userData.dynamic=true;twigs.castShadow=true
 }
 // Tronchi articolati, forcelle e radici. Nei filari lontani i rami secondari si diradano.
 function tree(x,z,H,kind='oak'){
  const y=h(x,z),a=angle(),d=hypot(x,z),close=d<10,cyp=kind==='cy',ol=kind==='olive'
  if(d<5)block(x,z,.66,.66)
  const base=V(x,y-.22,z),fork=V(x+sin(a)*.04*H,y+H*(ol?.23:.345),z+cos(a)*.045*H)
  const radius=H*(ol?.073:cyp?.017:.036)
  stains.push([x,z,radius*4],[x+H*.27,z-H*.19,H*(cyp?.16:.49)])
  if(cyp){
   beam(base,V(x,y+H*.85,z),radius,bark,.035)
   for(let j=0;j<37;j++){
    const u=j/37,b=a+j*2.4,w=H*(.08+.18*sqrt(1-u))
    fan(x+sin(b)*w*.18,y+H*(.046+.76*u),z+cos(b)*w*.18,b,w,H*.27,2,.95+.55*u,r(.14,.36))
   }
   return
  }
  beam(base,fork,radius,bark,.58*radius,close?10:6)
  if(close){
   for(let j=0;j<6;j++){
    const b=a+j*1.04,v=V(x+sin(b)*radius*2.34,y-.09,z+cos(b)*radius*2.34)
    beam(v,base.clone().lerp(fork,.37),.042,bark,radius*.72)
   }
  }
  const arms=close?6:4
  for(let k=0;k<arms;k++){
   const b=a+turn*k/arms,dx=(k===arms-1?.03:ol?.23:.19)*H
   const q=V(x+dx*sin(b),y+H*(k===arms-1?.7:r(.44,.59)),z+dx*cos(b)),u=fork.clone().lerp(q,.48)
   u.add(V(.056*H*sin(b+.49),r(-.047,.009)*H,.044*H*cos(b+.49)))
   beam(fork,u,radius*.51,bark,radius*.3);beam(u,q,radius*.31,bark,radius*.117)
   for(let j=0;j<(close?4:2);j++){
    const b1=b+(j-1.5)*1.04,b2=q.clone().add(V(sin(b1)*.108*H,r(.016,.15)*H,cos(b1)*.108*H))
    beam(q,b2,radius*.16,bark,.012,4)
    const count=close?13:9
    for(let m=0;m<count;m++){
     let v=b1+m*2.4,w=r(.15,.27)*H*(close?1:1.37),rad=r(-.015,.041)*H
     const t=ol?1:0,brightness=(.68+.46*(b2.y-y)/H)*r(.79,1.18)*(wood?.88:1)
     fan(b2.x+sin(v)*rad,b2.y-w*r(.24,.65),b2.z+cos(v)*rad,v,w,w,t,brightness,r(-1.08,1.08),r(-.49,.49))
    }
   }
  }
 }
 function shrub(x,y,z,H,density,n=0){
  for(let j=0;j<density;j++){
   const a=j*2.4,k=r(.12,.49)*H
   fan(x+sin(a)*k,y,z+cos(a)*k,a,H*r(.6,.94),H*r(.63,1.09),n,r(.67,1.3),r(-.24,.53),r(-.26,.26))
  }
 }
 const cragG=new T.DodecahedronGeometry(1,0),pebG=new T.IcosahedronGeometry(1,0)
 const sp=cragG.attributes.position
 for(let j=0;j<sp.count;j++){
  const x=sp.getX(j),y=sp.getY(j),z=sp.getZ(j)
  const b=1+.15*sin(x*7+y*9-z*2)*cos(z*9-y)
  sp.setXYZ(j,x*b,min(.72,y*b),z*b)
  cragG.attributes.uv.setXY(j,x+.19*y,z*.84+y*.55)
 }
 cragG.computeVertexNormals()
 function stone(x,y,z,w,m=rock){
  const obj=make(w>.23?cragG:pebG,m,x,y,z)
  obj.scale.set(w,w*r(.3,.66),w*r(.68,1.18));obj.rotation.y=angle()
  if(w>.15)stains.push([x,z,w*1.42])
  if(w>.46&&hypot(x,z)<5)block(x,z,w*1.52,w*1.45)
  return obj
 }
 function understory(){
  for(let j=0;j<(battle?170:sea?350:1980);j++){
   const a=angle(),d=r(1.1,11),x=sin(a)*d,z=cos(a)*d,dist=abs(x-path(z))
   if(dist<1.21||sea&&z<shelf(x)+.17||grain&&dist>2)continue
   const w=r(.19,.49)*(i===16?.64:1),b=r(.61,1.17)*(wood?.72:wild?.61:1),flower=!wild&&rnd()<.039
   for(let k=0;k<2;k++)
    fan(x+sin(k*2.4)*.09,h(x,z)-.032,z+cos(k*2.4)*.09,a+k*1.6,w,w*r(.57,1.07),flower&&k===1?5:4,b,r(-.37,.33),r(-.35,.35))
  }
  for(let j=0;j<290;j++){
   const a=angle(),d=r(1.22,8),x=sin(a)*d,z=cos(a)*d,small=abs(x-path(z))<1.3
   if(sea&&z<shelf(x)+.2)continue
   const w=r(.013,.057)*(small?.54:sea?r(1,4):1.44)
   stone(x,h(x,z),z,w)
  }
 }
 function village(x,z,count,tall=false){
  const plaster=material(0xe8b98d,'townStucco.webp'),brick=material(0xefd4bd,'townBrick.webp'),roof=material(0xd49478,'townRoof.webp'),win=material(0x272421),cap=material(0xffdda9,'townStone.webp')
  const shutter=material(0x668165,'townLouvre.webp'),fill=material(0x9a805b,'townWood.webp'),arch=material(0xc7a679)
  brick.map=tex('townBrick.webp',2.8,3.8);plaster.map=tex('townStucco.webp',2,2);roof.map=tex('townRoof.webp',2,3)
  function tower(x,z,H){
   const b=h(x,z),y=b+H
   box(x,b+H*.47,z,3.58,H*1.06,3.58,brick)
   for(const w of [-1.62,1.62])for(const side of [-1,1])box(x+w,b+H*.49,z+side*1.63,.39,H*1.02,.39,plaster)
   box(x,b+1.25,z+1.82,1.86,4.65,.12,win)
   box(x,b+1.17,z+1.88,1.61,4.55,.075,fill)
   for(const side of [-1,1])box(x+side*1.04,b+1.19,z+1.86,.26,4.79,.17,cap)
   box(x,b+3.65,z+1.87,2.51,.23,.25,cap)
   for(const side of [-1,1]){
    const zf=z+side*1.86
    make(new T.CylinderGeometry(.84,.84,.08,18),arch,x,y-5,zf).rotation.x=PI*.5
    box(x,y-5,zf+side*.06,.07,1.22,.074,win).rotation.z=.24
    box(x+.24,y-5.12,zf+side*.06,.074,.62,.073,win).rotation.z=1.03
   }
   for(let l of [y-2.84,y+.1]){
    box(x,l,z,4.16,.21,4.16,cap);box(x,l-.21,z,3.91,.29,3.91,plaster)
   }
   for(let w of [-.7,.7])for(let side of [-1,1]){
    box(x+w,y-1.58,z+side*1.8,.75,1.9,.05,win)
    box(x+side*1.8,y-1.58,z+w,.05,1.9,.75,win)
   }
   const top=make(new T.ConeGeometry(2.95,3.2,4),roof,x,y+1.77,z);top.rotation.y=PI*.25
   box(x,y+3.66,z,.09,1.42,.09,win);box(x,y+3.96,z,.59,.09,.09,win)
  }
  tower(x,z,tall?11.7:14)
  for(let k=0;k<count;k++){
   const xx=x+(k%2?-1:1)*(4.41+(k>>1)%4*5.85),zz=z+(k>7?-6:0)+r(-2.41,2.41),m=k%3===1?brick:plaster
   const y=h(xx,zz),H=r(4.73,8.8),w=r(5.2,6.4),d=r(5.44,7.55)
   box(xx,y+H*.5-1,zz,w,H+2,d,m)
   for(let side of [-1,1]){
    box(xx+side*w*.25,y+H+.39,zz,w*.61,.29,d+.54,roof).rotation.z=-side*.35
   }
   box(xx+w*.21,y+H+1,zz,.61,1.38,.53,m);box(xx+w*.21,y+H+1.77,zz,.8,.18,.74,roof)
   const plane=zz>0?-1:1,zf=zz+plane*(d*.5+.018)
   box(xx,y+H-.21,zz,w+.17,.21,d+.23,arch)
   box(xx,y+H-2.69,zz,w+.07,.108,d+.12,cap)
   for(let a=-1;a<=1;a++)for(let j=0;j<2;j++){
    const xp=xx+a*w*.29,yp=y+H-1.45-j*2.35
    if(!a&&j)continue
    box(xp,yp,zf,.73,1.34,.054,win)
    box(xp,yp-.73,zf+plane*.046,1.08,.12,.17,arch)
    box(xp,yp+.71,zf+plane*.046,.9,.11,.13,cap)
    if(k<8)for(let side of [-1,1])box(xp+side*((j+k)%2?.18:.55),yp,zf+plane*.053,.313,1.36,.093,shutter)
   }
   box(xx,y+.72,zf,1.27,3.41,.075,fill)
   box(xx,y+2.47,zf,1.51,.19,.24,arch)
   box(xx,y-.81,zf-1.4*plane,w,2.26,3.11,cap)
   for(let side of [-1,1])box(xx+.7*side,y+.71,zf,.14,3.42,.17,cap)
   stains.push([xx,zf,3.52])
  }
 }
 function vineyard(){
  const grape=material(0x483341),tie=material(0x6e5935)
  for(let side of [-1,1])for(let row=0;row<4;row++){
   const x=side*(2.23+row*2.54),N=row>1?7:9
   let last
   for(let j=0;j<N;j++){
    const z=6-j*2.65,y=h(x,z),a=V(x-.074,y-.055,z),b=V(x+.056,y+1.48,z)
    beam(a,b,.054,plank,.042)
    if(hypot(x,z)<5)block(x,z,.44,2.74);stains.push([x,z-.84,1.63])
    if(last){
     for(let k of [.45,.82]){
      const p=b.clone().lerp(a,k*.72)
      beam(p,V(last.x,last.y-(b.y-p.y),last.z),.012,tie,.012,4)
     }
     const zc=z+1.29,yy=h(x,zc)
     beam(V(x,yy,zc),V(x+.092,yy+.88,zc),.071,bark,.039)
     for(let u=0;u<5;u++)shrub(x,yy+.57,z+.22+u*.55,.85,9)
     if(hypot(x,zc)<5){
      for(let m of [-.47,.22]){
       for(let g=0;g<11;g++){
        const b=make(pebG,grape,x-side*(.235+.043*sin(g*2.4)),yy+.75-g*.0125,zc+m+.042*cos(g*2.4))
        b.scale.setScalar(.032-g*.00094)
       }
      }
     }
    }
    last=b
   }
  }
 }
 function field(){
  const thatch=document.createElement('canvas'),f=thatch.getContext('2d')
  thatch.width=256;thatch.height=512;f.fillStyle='#986733';f.fillRect(0,0,256,512)
  for(let k=0;k<3600;k++){
   const x=r(0,256),y=r(-120,512),l=r(23,170)
   f.beginPath();f.moveTo(x,y);f.lineTo(x+r(-11,11),y+l)
   f.lineWidth=r(.5,2.3);f.strokeStyle='hsl('+r(31,43)+' 52% '+r(25,63)+'%)';f.stroke()
  }
  const image=new T.CanvasTexture(thatch);image.wrapS=image.wrapT=T.RepeatWrapping
  image.repeat.set(4,1);image.colorSpace=T.SRGBColorSpace
  const straw=new T.MeshLambertMaterial({map:image,side:T.DoubleSide}),cord=material(0x3e2a19)
  for(let j=0;j<(grain?2600:670);j++){
   const z=r(-14,8),x=path(z)+(rnd()>.5?1:-1)*r(grain?1.72:4.6,12)
   const l=r(.89,1.25),a=angle(),tone=r(.62,.96)
   for(let k=0;k<2;k++)fan(x,h(x,z)-.04,z,a+1.571*k,l*.94,l,6,tone,.09+.13*sin(2*x+z*3))
  }
  if(grain){
   const farm=npc('farmer',2.58,h(2.58,-6.43),-6.43,-.8)
   farm.userData.walk=0
  }else{
   function bundle(x,z,H,s){
    const y=h(x,z),w=s?H*.39:H*.25
    stains.push([x,z,w*1.15])
    if(hypot(x,z)<6)block(x,z,w*2,w*2)
    const shape=new T.LatheGeometry((s?[[1,0],[.95,.38],[.72,.63],[.039,.95]]:[[1,0],[.48,.51],[.72,.84],[.05,.86]]).map(([a,b])=>new T.Vector2(a*w,b*H)),15)
    make(shape,straw,x,y,z)
    for(let j=0;j<(s?88:34);j++){
     const a=j*2.4,t=r(.85,1.04),u=sin(a)*w*t,v=cos(a)*w*t
     fan(x+u,y,z+v,a,w*.53,H*(s?.48:.65),s?7:6,r(.75,1.1),s?-.15:-.24)
     fan(x+u*(s?.8:.47),y+H*.5,z+v*(s?.8:.47),a,w*.57,H*(s?.6:.47),s?7:6,r(.78,1.14),s?-.54:.21)
    }
    if(s)beam(V(x,y+H*.8,z),V(x,y+H+.266,z),.055,plank)
    else for(let j=0;j<3;j++){
     make(new T.TorusGeometry(.54*w,.014,4,14),cord,x,y+H*.49+j*.019,z).rotation.x=PI*.5
    }
   }
   bundle(3.55,-5.6,4.27,true);bundle(1.83,-2.6,1.35);bundle(2.47,-2.75,1.45);bundle(2.82,-1.72,1.23)
   for(let j=0;j<5;j++)bundle(-r(2.74,4.68),-r(2.82,8.86),r(1.13,1.47))
  }
 }
 function bird(){
  const post=material(0xd3b18b,'townStone.webp'),body=material(0x926847),wing=material(0x533923),dark=material(0x211f1f)
  const x=1.31,z=-2.57,y=h(x,z)
  box(x,y+.601,z,.32,1.28,.32,post);box(x,y+1.25,z,.41,.105,.41,post)
  block(x,z,.5,.5);stains.push([x,z,.6])
  const b=group(x,y+1.335,z);b.userData.dynamic=true;b.rotation.y=-.63
  const g=new T.SphereGeometry(1,10,7)
  const oval=(p,q,w,u,m)=>{const t=make(g,m,p[0],p[1],p[2],b);t.scale.set(q,w,u)}
  oval([0,.044,0],.057,.056,.085,body);oval([0,.105,.061],.043,.045,.046,body)
  for(let k of [-1,1]){
   oval([k*.037,.053,-.024],.028,.033,.091,wing);oval([k*.032,.112,.083],.007,.007,.007,dark)
   box(k*.014,.01,-.105,.022,.013,.116,wing,b).rotation.x=-.24
   box(k*.022,-.012,.013,.005,.046,.005,dark,b)
  }
  beam(V(0,.105,.096),V(0,.102,.143),.017,dark,.001,6,b)
  changes.push(t=>{b.rotation.y=-.56+.45*sin(t*2.74)+.38*sin(t*.83);b.rotation.x=.07*sin(t*3.7)+.51*max(0,sin(t*1.91))**22})
 }
 function wall(){
  for(let j=0;j<29;j++){
   const x=-8.4+j*.6,z=-4.17+.11*sin(x*1.31),y=h(x,z),s=r(1.54,1.82)
   beam(V(x,y,z),V(x+r(-.22,.22),y+s,z),.074,bark,.025)
   for(let side of [-1,1]){
    const top=V(x+.68*side,y+s*.81,z+.17*side)
    beam(V(x,y+.53,z),top,.043,bark,.012)
   }
   shrub(x,y-.095,z,s,11)
   shrub(x,y+.78,z,s*.73,12)
   shrub(x,y+.18,z+.51,s*.71,9)
   stains.push([x,z,1.22])
  }
  block(0,-4.24,17,1.19)
  for(let k=0;k<4;k++)stone(k*.53-.73,h(0,-3.08),-3.08,.55)
 }
 // Siepi tra gli appezzamenti e cipressi lungo i poderi lontani.
 function fondale(){
  const boughs=material(0x49542a),bole=material(0x684129)
  function crown(x,z,l){
   const y=h(x,z)
   if(rnd()<.32){
    const k=l*1.84
    for(let j=0;j<9;j++)fan(x,y-.22,z,j*2.4,k*r(.29,.46),k*r(.87,1.11),2,r(.51,.91),r(-.14,.14))
   }else{
    const b=make(pebG,boughs,x,y+.61*l,z);b.scale.set(l*.31,l*.28,l*.31)
    beam(V(x,y-.34,z),V(x,y+.75*l,z),l*.067,bole,.062,4)
    for(let j=0;j<11;j++){
     const a=2.4*j
     fan(x+sin(a)*.32*l,y+.26*l,z+cos(a)*.32*l,a,l*.81,l*r(.53,.95),0,r(.62,.91),r(-.38,.38))
    }
   }
  }
  for(let k=0;k<108;k++){
   const a=angle(),d=r(16,56),x=d*cos(a),z=d*sin(a)
   if(abs(x-path(z))<1.3)continue
   crown(x,z,r(1.51,4.6))
  }
  for(let k=0;k<14;k++){
   const a=angle(),d=r(14,28),x=d*cos(a),z=d*sin(a)
   for(let j=-6;j<=6;j++){
    const u=x+j*sin(a)*1.2,v=z+j*cos(a)
    if(abs(u-path(v))<1.8)continue
    shrub(u,h(u,v)-.23,v,r(1.13,2.09),5)
   }
  }
  if(wood)for(let k=0;k<14;k++){
   const x=r(-12,12),z=r(-20,-12)
   if(abs(x-path(z))<1.3)continue
   crown(x,z,r(5,7))
  }
 }
 // I due cippi del sentiero portano ancora il bronzo di Filippi e la lira di Leucade.
 function valley(){
  const stone=material(0xffe4bf,'townStone.webp'),top=material(0xc39975,'townStucco.webp'),brass=new T.MeshPhongMaterial({color:0xc6904f,specular:0xd7b98f,shininess:29}),red=material(0x8b1812)
  for(let side of [-1,1]){
   const x=side>0?1.61:-2.65,z=side>0?-3.83:-3.51,y=h(x,z)
   block(x,z,.93,.94);stains.push([x,z,1.15])
   const marker=group(x,y,z);marker.rotation.y=-side*.28
   box(0,.055,0,.86,.22,.84,stone,marker)
   box(0,.44,0,.71,.62,.67,stone,marker)
   box(0,.77,0,.79,.12,.77,top,marker)
   if(side<0){
    make(new T.SphereGeometry(1,18,9,0,turn,0,PI*.51),brass,0,.83,0,marker).scale.set(.175,.21,.21)
    make(new T.TorusGeometry(.171,.025,5,22),brass,0,.85,0,marker).rotation.x=PI*.5
    const plume=make(new T.TorusGeometry(.26,.06,7,21,2.3),red,0,.84,0,marker)
    plume.rotation.set(0,PI*.5,.44)
   }else{
    const head=make(new T.SphereGeometry(1,14,8),brass,0,.93,0,marker);head.scale.set(.203,.092,.071)
    for(const s of [-1,1]){
     beam(V(.114*s,.94,0),V(.217*s,1.395,0),.033,plank,.018,8,marker)
     beam(V(.209*s,1.388,0),V(.25*s,1.472,0),.023,brass,.009,8,marker)
    }
    for(let j=-3;j<=3;j++)beam(V(j*.031,.951,0),V(j*.049,1.35,0),.004,brass,.004,4,marker)
    box(0,1.342,0,.449,.031,.044,brass,marker)
   }
  }
 }
 function marche(){
  if(grain||i===15)field()
  if(i===16)vineyard()
  if(i===17)bird()
  if(hedged)wall()
  if([13,16,17,18,19,20,22].includes(i))village(i===17?6:i===19?8:-4,i===13||wood?20:i===17?-21:olive?-39:i===19?-34:-32,i===17?6:12,i===17)
  if([14,15,21,23,24].includes(i))village(8,i===21?27:-42,10)
  if(i===27)valley()
  if(wood||i===13||olive||i===22){
   const kind=olive||i===22?'olive':'oak'
   for(let k=0;k<(wood?3:2);k++)for(let side of [-1,1])for(let j=0;j<5;j++){
    let z=6-j*(olive?5:4.45)+r(-.64,.64),x=path(z)+side*(r(2.62,3.73)+k*5.63)
    if(i===22&&z<-.7&&x>0||i===13&&z<-5&&x<0||olive&&x<0&&z<-6&&k===0)continue
    tree(x,z,r(.84,1.11)*(olive?4.9:wood?7.7:6.2),kind)
   }
  }else{
   for(let k=0;k<11;k++){
    const a=angle(),d=r(11,22),z=d*sin(a),x=d*cos(a);tree(x+(abs(x-path(z))<2?3.7:0),z,r(4.3,8.5),k%4?'cy':'oak')
   }
  }
  if(i===19||i===21||hedged||i===27){
   tree(3.78,-1.77,6.36,'olive');tree(-4.32,-4.06,8.7,'cy');tree(-3.56,2.32,5.88)
  }
  if(i===19||i===21||i===27){
   for(let k=0;k<18;k++){
    const z=-1.65-k*.58,x=path(z)+2.2+.22*sin(z*.42),y=h(x,z)
    if(i===27){if(abs(z+3.83)>.83)stone(x,y,z,.44)}
    else box(x,y+.2,z,.43,.66,.67,material(0xbda385,'townStone.webp')).rotation.y=-.24*sin(z*.29)
   }
   block(2.25,-3.46,.64,4.25)
  }
  for(let j=0;j<24;j++){
   const d=r(2.64,12.4),a=angle(),x=d*sin(a),z=d*cos(a)
   if(abs(x-path(z))<2.1||grain||i===16||i===27&&abs(x)<2.63||i===15&&z<-1&&x>0)continue
   shrub(x,h(x,z)-.035,z,r(.47,1.28),14)
   if(j%3===0)stone(x,h(x,z),z,r(.24,.67))
  }
 }
 function philippi(){
  const bronze=new T.MeshPhongMaterial({color:0xb28a53,shininess:38,specular:0x6b6059}),iron=new T.MeshPhongMaterial({color:0x818991,shininess:37,specular:0x777777})
  const wood=material(0x613d26),red=material(0x991f0f),leather=material(0x4c2115),line=material(0xdeb575)
  const dome=new T.SphereGeometry(1,14,8,0,turn,0,PI*.51)
  function shield(x,z,k){
   const y=h(x,z)+.09,tilt=k===0?.65:r(.02,.25),grouping=group(x,y+sin(tilt)*.49,z)
   grouping.rotation.set(tilt,angle(),.08)
   make(new T.CylinderGeometry(.475,.475,.06,18),k%2?red:leather,0,0,0,grouping)
   make(new T.TorusGeometry(.47,.028,5,20),bronze,0,.01,0,grouping).rotation.x=PI*.5
   make(dome,bronze,0,.03,0,grouping).scale.set(.145,.113,.145)
   for(let j=0;j<8;j++){
    const a=j*.785
    box(sin(a)*.282,.03,cos(a)*.282,.034,.011,.26,line,grouping).rotation.y=a
   }
   stains.push([x,z,.86])
  }
  function helmet(x,z){
   const o=group(x,h(x,z)+.055,z);o.rotation.set(.31,angle(),-.32)
   make(dome,iron,0,.01,0,o).scale.set(.156,.191,.18)
   make(new T.TorusGeometry(.163,.024,5,14),bronze,0,.013,0,o).rotation.x=PI*.5
   box(0,.047,0,.39,.012,.09,bronze,o)
   for(let s of [-1,1])box(s*.141,-.05,.07,.025,.165,.11,bronze,o)
   stains.push([x,z,.36])
  }
  function gladius(x,z){
   const t=group(x,h(x,z)+.036,z);t.rotation.y=r(-1.2,1.2)
   box(0,0,0,.076,.025,.58,iron,t)
   box(0,.012,0,.021,.009,.58,bronze,t)
   box(0,0,.29,.202,.068,.047,bronze,t)
   box(0,0,.39,.052,.054,.19,leather,t)
   box(0,0,.49,.097,.076,.071,bronze,t)
   const tip=make(new T.ConeGeometry(.053,.14,4),iron,0,0,-.357,t);tip.scale.z=.28;tip.rotation.x=-PI*.5
  }
  for(let j=0;j<30;j++){
   const a=angle(),d=r(3.6,16.1),x=d*sin(a),z=d*cos(a),u=x+r(-1.76,1.57),v=z+r(-1.85,1.85)
   if(echo&&x>-.6&&z<-3)continue
   if(j%2)shield(x+.34,z-.32,j)
   if(j%3===0)helmet(x-.39,z+.44)
   if(j%4===0)gladius(x,z)
   let a1=V(x,h(x,z)+.06,z),a2=V(u,h(u,v)+.19,v)
   if(j%3===0)a2.set(x+r(-.65,.65),a1.y+r(.91,1.68),z+.28)
   beam(a1,a2,.024,wood);beam(a2,a2.clone().add(a2.clone().sub(a1).setLength(.255)),.055,iron,.002)
  }
  // Un carro spezzato. Picche e ruote disegnano la linea del fronte in lontananza.
  function cart(x,z){
   const y=h(x,z),o=group(x,y+.52,z);stains.push([x,z,2.74])
   o.rotation.set(.09,-.56,.25)
   for(let j=-2;j<=2;j++)box(j*.45,0,0,.42,.18,2.71,wood,o)
   for(let side of [-1,1]){
    const u=side*1.12
    for(let j=0;j<3;j++)box(u,.24+j*.29,0,.11,.24,2.7,wood,o)
    for(let w of [-1,0,1])box(u,.48,w*1.15,.18,1.17,.13,leather,o)
    const off=u*1.18
    make(new T.TorusGeometry(.74,.08,5,24),wood,off,-.15,0,o).rotation.y=PI*.5
    make(new T.TorusGeometry(.81,.036,4,24),iron,off,-.15,0,o).rotation.y=PI*.5
    for(let j=0;j<6;j++)box(off,-.15,0,.074,1.44,.074,wood,o).rotation.x=j*PI/6
   }
   beam(V(-1.48,-.15,0),V(1.48,-.15,0),.125,leather,.125,8,o)
  }
  if(!echo)cart(5.16,-7.1);cart(-5.61,7.96)
  for(let k=0;k<37;k++){
   const x=r(-21,echo?0:21),z=r(-18,-10),y=h(x,z)
   beam(V(x,y-.14,z),V(x+r(-.85,1.),y+r(.46,1.82),z+.43),.055,wood,.019,4)
  }
  shield(-1.9,-3.81,0);shield(2.26,-1.33,1);helmet(.27,-3.61);helmet(1.73,-1.26);gladius(echo?-.92:.12,-2.21)
  for(const [x,z,tilt] of [[-3.7,-5.9,.21],[6.7,-10.6,-.26],[-1.5,8.7,.46]]){
   if(echo&&x>0&&z<0)continue
   const y=h(x,z),f=group(x,y,z);f.rotation.z=tilt
   beam(V(0,-.14,0),V(0,3.37,0),.042,wood,.03,8,f)
   box(0,2.88,0,1.38,.05,.052,bronze,f)
   make(new T.ConeGeometry(.076,.346,7),bronze,0,3.53,0,f)
   const flag=new T.PlaneGeometry(1.08,1.22,14,11),pos=flag.attributes.position
   for(let j=0;j<pos.count;j++){
    const u=pos.getX(j),v=pos.getY(j),a=.61-v
    pos.setXYZ(j,u-.127*a,v+(v<-.56?r(0,.20):0),sin(u*19+v*3)*.054*a)
   }
   flag.computeVertexNormals()
   const cloth=red.clone();cloth.side=T.DoubleSide
   make(flag,cloth,0,2.24,.092,f)
   make(new T.TorusGeometry(.183,.026,4,14),bronze,0,2.44,.178,f)
   block(x,z,.34,.34);stains.push([x,z,.46])
  }
  // Resti dei fuochi. Pennacchi di scintille e luce sul suolo.
  const cloud=[],cols=[],spawn=[]
  const tongues=new T.ShaderMaterial({
   uniforms:{time:uniforms},depthWrite:false,transparent:true,side:T.DoubleSide,forceSinglePass:true,
   vertexShader:`varying vec2 vUv;
    void main(){
      vUv=uv;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:`varying vec2 vUv;uniform float time;
    void main(){
      vec2 p=vUv;
      float x=(p.x-.5)*2.;
      float q=sin(9.*p.y+time*4.)+.41*cos(19.*p.y-time*5.);
      float flame=abs(x-.11*q*p.y)+p.y*p.y+.16*p.y*sin(34.*x+time*5.);
      float hot=1.-smoothstep(.05,.65,flame);
      float mask=(1.-smoothstep(.34,.81,flame))*smoothstep(.04,.26,p.y);
      vec3 c=mix(vec3(1.,.085,.002),vec3(1.,.86,.37),hot);
      gl_FragColor=vec4(c,mask);
      #include <colorspace_fragment>
    }`
  })
  const smoke=new T.ShaderMaterial({
   transparent:true,side:T.DoubleSide,depthWrite:false,forceSinglePass:true,uniforms:{clock:uniforms},
   vertexShader:`varying vec2 vUv;
    void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`varying vec2 vUv;uniform float clock;
    void main(){
      float h=vUv.y;
      float wave=.43*sin(clock*.76-h*22.)+.27*sin(h*41.-clock*3.);
      float x=abs((vUv.x-.23-.48*h*h)*3.1+wave*h*.61);
      float a=smoothstep(.0,.12,h)*(1.-smoothstep(.17,.93,h))*(1.-smoothstep(.0,.11+h,x));
      gl_FragColor=vec4(.59,.5,.51,.31*a);
    }`
  })
  const firePlane=new T.PlaneGeometry(1.64,1.2)
  const haze=new T.PlaneGeometry(4.6,5.8)
  for(let [x,z,k] of [[-7,-9,1],[10,-6,.8],[-4,13,1.3],[3,-24,.8],[6,3,.43],[-15,2,.71]]){
   if(echo&&x>0&&z<0)continue
   const y=h(x,z);stains.push([x,z,1.94])
   const pyre=group(x,y,z);pyre.userData.dynamic=true
   for(let j=0;j<7;j++){
    const a=j*.9
    beam(V(x+sin(a)*.67*k,y+.03,z+cos(a)*.67*k),V(x,y+.39*k,z),.085,leather)
    }
   for(let j=0;j<2;j++){
    const f=make(firePlane,tongues,0,.608*k,0,pyre)
    f.rotation.y=j*PI*.5;f.scale.setScalar(k)
   }
   const hazePlane=make(haze,smoke,x+k*1.22,y+2.9*k+.46,z)
   hazePlane.scale.setScalar(k);hazePlane.rotation.y=-Math.atan2(x,-z)
   changes.push(t=>{pyre.scale.y=1+.13*sin(t*13+x)+.14*sin(t*9+z)})
   for(let m=0;m<24;m++){
    spawn.push([x,y,z,r(),k]);cloud.push(x,y,z);cols.push(1,r(.21,.73),.08)
   }
   if(k===1){
    const l=new T.PointLight(0xff6a25,18,8,1.6);l.position.set(x,y+.79,z);root.add(l)
    changes.push(t=>{l.intensity=14+4*sin(t*13)+3.7*cos(t*5.78)})
   }
  }
  const g=new T.BufferGeometry(),attr=new T.Float32BufferAttribute(cloud,3)
  g.setAttribute('position',attr);g.setAttribute('color',new T.Float32BufferAttribute(cols,3))
  const sparks=new T.Points(g,new T.PointsMaterial({size:.047,vertexColors:true,depthWrite:false}))
  sparks.userData.dynamic=true;root.add(sparks)
  changes.push(t=>{
   for(let k=0;k<spawn.length;k++){
    const [x,y,z,u,s]=spawn[k],q=(t*(.41+u*.16)+u)%1
    attr.setXYZ(k,x+q*q*1.36+.24*sin(34*u+t),y+s*(.15+q*1.87),z+.32*cos(t*2.2+33*u))
   }
   attr.needsUpdate=true
  })
  const bx=echo?-1.62:.91
  npc('bruto',bx,h(bx,-2.73),-2.73,echo?.55:-.45);block(bx,-2.73,.71,.53)
  if(echo){
   // Nel ricordo le due figure condividono la stessa luna.
   const sx=1.58,sz=-2.79
   npc('saffo',sx,h(sx,sz),sz,-.57);block(sx,sz,.68,.56)
   stains.push([sx,sz,.67],[bx,-2.73,.71])
   for(let j=0;j<25;j++){
    const x=r(.43,10),z=r(-5.1,-4.74)
    const b=stone(x,-2.81,z,r(.55,1.64));b.scale.y=r(2.96,4.14)
   }
   waves()
  }
 }
 function leucas(){
  const lichen=material(0xc1bcac,'mossy_rock.jpg'),chalk=material(0xffead4,'townStone.webp')
  for(let j=0;j<94;j++){
   const x=r(-22,28),z=shelf(x)-r(.11,2.1),w=r(.41,1.94)
   const b=stone(x,-6.41-r(0,2.2),z,w,j%3?chalk:lichen)
   b.scale.y=r(5.1,8.2)
  }
  for(let j=0;j<64;j++){
   const x=r(-33,-8),z=shelf(x)+r(1,7),b=stone(x,-2.38,z,r(2.4,6.2),j%2?chalk:lichen)
   b.scale.y=r(2,7.88)
  }
  for(let j=0;j<18;j++){
   const x=r(-8.4,9.1),z=r(2.6,10)
   stone(x,h(x,z),z,r(.4,1.88))
  }
  for(let j=0;j<12;j++){
   const x=-5.8-j*2.1,z=shelf(x)+5.8
   tree(x,max(-22,z),r(3.6,6.6),'oak')
  }
  tree(6.81,2,4.7,'olive');tree(2.7,6.72,5.3)
  // Un promontorio calcareo al di là della cala. Il mare passa sotto gli speroni.
  for(let j=0;j<28;j++){
   const x=-13-r(3,9),z=-17-j*1.12,k=3.74-6.9*sm(j/27)+r(-1.84,1.86)
   const ledge=stone(x,-9,z,r(2.64,4.67),j%3?chalk:lichen)
   ledge.scale.y=11.24+k
  }
  waves()
  npc('saffo',.81,h(.81,-2.87),-2.87,-.51);block(.81,-2.87,.64,.53)
 }
 function waves(){
  const n=128,data=new Uint8Array(n*n)
  for(let k=0;k<data.length;k++)data[k]=rnd()*256
  const noise=new T.DataTexture(data,n,n,T.RedFormat);noise.wrapS=noise.wrapT=T.RepeatWrapping
  noise.magFilter=T.LinearFilter;noise.minFilter=T.LinearMipmapLinearFilter;noise.generateMipmaps=true;noise.needsUpdate=true
  const water=new T.ShaderMaterial({
   uniforms:{waves:{value:noise},clock:uniforms},
   vertexShader:`varying vec3 sea;
    void main(){sea=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(sea,1.);}`,
   fragmentShader:`varying vec3 sea; uniform sampler2D waves; uniform float clock;
    void main(){
     vec2 u=sea.xz*vec2(.009,.033);
     vec2 t=clock*vec2(.0012,.0038);
     float swell=.44*texture2D(waves,u+t).r+.30*texture2D(waves,u*vec2(3.2,2.2)-t*1.42).r+.26*texture2D(waves,u*6.8+t*2.35).r;
     float haze=smoothstep(82.,189.,length(sea.xz));
     vec3 v=normalize(sea-cameraPosition);
     float moon=smoothstep(.0,.81,swell)*exp(-abs(v.x-.46+(.5-swell)*.47)*15.);
     float sun=smoothstep(.41,.76,swell)*exp(-abs(v.x+.54+(.5-swell)*.46)*9.);
     float edge=smoothstep(.66,.75,swell);
     vec3 col=mix(vec3(.006,.018,.038),vec3(.071,.168,.185),swell);
     col+=vec3(.99,.81,.71)*(.09*edge+.37*moon)+vec3(1.,.42,.19)*sun;
     col=${echo?'mix(vec3(.007,.022,.046)+moon*vec3(.19,.24,.31),vec3(.036,.057,.094),haze)':'mix(col,vec3(.82,.49,.35),haze*.87)'};
     gl_FragColor=vec4(col,1.);
     #include <colorspace_fragment>
    }`
  })
  water.addEventListener('dispose',()=>noise.dispose())
  make(new T.PlaneGeometry(400,400).rotateX(-PI/2),water,0,echo?-4.8:-10.68,-8).userData.dynamic=true
 }
 stains.push(echo?[0,-2.02,.65]:wild?[-.99,-2.04,.65]:[-.96,-2.11,.65])
 if(wild&&!echo)stains.push([.84,-2.8,.74])
 if(sea)leucas()
 else if(battle)philippi()
 else {marche();fondale()}
 understory();floor();leaves()
 return {
  leo:echo?[0,-2.02,0]:wild?[-.99,-2.04,.54]:i===17?[-.95,-1.89,.53]:[-.96,-2.13,.41],
  range:echo?3.21:sea?3.12:hedged?3.45:4.4,ground:h,
  sky:battle?'night':sea?'dusk':wood?'gold':[16,17,20,21,24].includes(i)?'clear':i===27?'dawn':'gold',
  fog:sea?.018:battle?.043:wood?.029:ep===2?.021:.016,
  horizon:!sea,
  light:sea?1.04:battle?1.19:wood?.95:1,
  update(elapsed,time,dt,speaker){
   uniforms.value=elapsed
   for(const f of changes)f(elapsed,time,dt,speaker)
  }
 }
}
