// Il sentiero sul Vesuvio · misure in metri, tempo in secondi.
import * as T from '../islandese/three.module.min.js'
import {creaGinestre} from './modulo.js'

const {sin,cos,abs,min,max,PI}=Math
const clamp=x=>max(0,min(1,x))
const smooth=x=>clamp(x)**2*(3-2*clamp(x))
function seed(n){ return ()=>((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296 }

// Cielo, riflesso da terra, luce radente, intensità ambiente e sole,
// luce sul viso, colore della cenere, quota del sole e lato illuminato.
const tramonto=[0xffdfc0,0xb17b63,0xffad64,1.5,2.65,0xffecda,1.55,0xc6b2aa,4,-1]
const sera=[0xc0c7e6,0xab7058,0xff9e4d,1.27,2.74,0xffdbad,1.63,0xa09199,2.6,1]
const notte=[0x98befc,0x6d6783,0x9bcaff,1.37,2.3,0xaac9ff,.78,0x8787b0,5,1]
const fuoco=[0x8a99ca,0xc46436,0xff5a1f,1.13,3.95,0xffba8c,1.15,0xb6a0a5,1.4,1]
const alba=[0xc7e3ff,0xdcac80,0xffbc78,1.65,2.89,0xffe6c8,1.54,0xc1b5a4,3.8,1]
const giorno=[0xe6f6ff,0xbda893,0xffe0ac,1.76,2.64,0xfff7e3,1.29,0xc2bdb7,9,-1]
const foro=[0xb5cef6,0x92779a,0xffb476,1.24,2.36,0xc4ddff,1.03,0xbdb6b8,3.5,-1]
const luce=[tramonto,tramonto,sera,giorno,sera,notte,notte,giorno,fuoco,fuoco,fuoco,foro,alba,alba]

function h(x,z){
 const bank=smooth((abs(x)-.8)/3.3)
 return .013*sin(.9*x+.55*z)+.007*cos(z*1.97-x*.86)
  +bank*(.094+.074*sin(z*.8+x)+.072*sin(.76*x+.17*z)+.061*cos(x*.81-z*.56)+.027*sin(z*3.9)*cos(x*3.2))
}
function ombra(){
 const c=document.createElement('canvas');c.width=c.height=96
 const g=c.getContext('2d'),gr=g.createRadialGradient(48,48,0,48,48,48)
 for(const [t,a] of [[0,1],[.25,.76],[.57,.33],[1,0]])gr.addColorStop(t,'rgba(255,255,255,'+a+')')
 g.fillStyle=gr;g.fillRect(0,0,96,96)
 return new T.CanvasTexture(c)
}
function distanza(material,near=5.9,far=10.4,extra=()=>{}){
 material.transparent=true
 material.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',
   '#include <opaque_fragment>\ngl_FragColor.a *= 1.0 - smoothstep('+near.toFixed(2)+','+far.toFixed(2)+',vViewPosition.z);')
  extra(shader)
 }
 material.customProgramCacheKey=()=>near+'-'+far+String(extra)
 return material
}
function pietra(sedile=false){
 const g=new T.IcosahedronGeometry(1,sedile?3:1),p=g.attributes.position,uv=[]
 for(let j=0;j<p.count;j++){
  const x=p.getX(j),y=p.getY(j),z=p.getZ(j)
  const r=1+.16*sin(11*x+y*3)*cos(6*z-x)+.09*sin(16*y-z)
  const top=sedile?min(.747+.021*sin(9*z+x*2),y*r):y*r
  p.setXYZ(j,x*r,top,z*r);uv.push(.55*x+.39*z,.66*y+.31*z-.26*x)
 }
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals()
 return g
}
// Proiezione dalle tre direzioni per evitare striature sui fianchi del basalto.
function grana(shader){
 const vars='varying vec3 localPoint, localWeight;\n'
 shader.vertexShader=vars+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   localPoint=position*.62;
   localWeight=pow(abs(normal),vec3(4.));
   localWeight/=max(.00001,dot(localWeight,vec3(1.)));
 `)
 shader.fragmentShader=vars+shader.fragmentShader.replace('#include <map_fragment>',`
   vec3 rock=texture2D(map,localPoint.yz).rgb*localWeight.x
    +texture2D(map,localPoint.zx).rgb*localWeight.y
    +texture2D(map,localPoint.xy).rgb*localWeight.z;
   diffuseColor.rgb*=rock;
 `)
}
function suolo(world,roccia,terra){
 // Un solo terreno continuo per tutto il percorso, con le ombre delle pietre
 // impresse sui vertici. Nessuna rigenerazione durante il cammino.
 const rows=384,cols=128,w=25,d=76,ox=-w/2,oz=-63
 const g=new T.PlaneGeometry(w,d,cols,rows).rotateX(-PI/2)
 const p=g.attributes.position,uv=g.attributes.uv,shades=new Float32Array(p.count*3).fill(1)
 for(let j=0;j<p.count;j++){
  const x=p.getX(j),z=p.getZ(j)+d/2+oz
  p.setXYZ(j,x,h(x,z),z);uv.setXY(j,x/2.82,z/2.82)
 }
 g.computeVertexNormals()
 const R=seed(1836),count=2400,helper=new T.Object3D(),color=new T.Color()
 const basalto=distanza(new T.MeshLambertMaterial({map:roccia,flatShading:true}),5.72,9.3,grana)
 const pietre=pietra(),sezioni=Array.from({length:12},()=>[])
 for(let j=0;j<count;j++){
  let x=(R()-.5)*18,z=6-R()*67
  const r=(.019+R()**4*(.052+smooth((abs(x)-1.26)/2.5)*.67))*(abs(x)<1.18?.53:1)
  helper.position.set(x,h(x,z)-.16*r,z);helper.scale.set((.73+.82*R())*r,r*(.47+R()*.5),r)
  helper.rotation.set(.16-R()*.4,R()*PI,.24-R()*.48);helper.updateMatrix()

  color.setHex(R()<.32?0xb7a9a0:0xb8b4bb).multiplyScalar(.62+1.4*R())
  sezioni[Math.floor((6-z)/6)].push([helper.matrix.clone(),color.clone()])
  if(r<.062)continue
  const ix=Math.round((x-ox)*cols/w),iz=Math.round((z-oz)*rows/d),q=Math.ceil(2*r*cols/w)
  for(let b=iz-q;b<=iz+q;b++)for(let a=ix-q;a<=ix+q;a++){
   const k=b*(cols+1)+a
   const f=smooth(Math.hypot(p.getX(k)-x,p.getZ(k)-z)/(r*1.94))
   const c=min(shades[3*k],.21+.79*f)
   shades[k*3]=shades[k*3+1]=shades[k*3+2]=c
  }
 }
 g.setAttribute('color',new T.BufferAttribute(shades,3))
 const ground=distanza(new T.MeshLambertMaterial({map:roccia,vertexColors:true}),5.95,10.8,shader=>{
   shader.uniforms.tDust={value:terra}
   shader.fragmentShader='uniform sampler2D tDust;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
    vec2 p=vMapUv;
    vec3 a=texture2D(map,p).rgb;
    vec3 b=texture2D(map,mat2(.38,.51,-.51,.38)*p+.71).rgb;
    float waves=sin(p.x*3.7+p.y*3.3)*cos(p.y*5.6+p.x*1.75);
    vec3 bed=mix(a,b,.34+.19*waves);
    float edge=1.-smoothstep(.2,.58,abs(p.x+.062*sin(p.y*3.6)));
    vec3 dust=texture2D(tDust,.84*p).rgb;
    bed=mix(bed,dust,.06+.16*edge+.038*waves);
    diffuseColor.rgb*=bed*(.94+.13*cos(4.7*p.y+p.x*2.3)+.07*sin(6.7*p.x+p.y*5.2));
   `)
 })
 const land=new T.Mesh(g,ground)
 land.renderOrder=-5
 const massi=new T.Group()
 for(const blocco of sezioni){
  const gruppo=new T.InstancedMesh(pietre,basalto,blocco.length)
  gruppo.renderOrder=-3
  blocco.forEach(([m,c],j)=>{gruppo.setMatrixAt(j,m);gruppo.setColorAt(j,c)})
  massi.add(gruppo)
 }
 // Disegna solo le fasce che rientrano nella profondità visibile.
 function ritaglio(z){
  const a=max(0,Math.floor((z-16-oz)*rows/d)),b=min(rows,Math.ceil((z+1-oz)*rows/d))
  g.setDrawRange(a*cols*6,(b-a)*cols*6)
  for(let i=0;i<sezioni.length;i++){
   const delta=z+6*i
   massi.children[i].visible=delta>=-2&&delta<=22
  }
 }
 world.add(land,massi)
 return {land,massi,basalto,ritaglio}
}

export async function mondo(canvas){
 const rend=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance',premultipliedAlpha:true})
 rend.setClearColor(0x000000,0)
 const world=new T.Scene(),cam=new T.PerspectiveCamera(39,1,.065,80),aim=new T.Vector3()
 const hemi=new T.HemisphereLight(),sun=new T.DirectionalLight(),key=new T.DirectionalLight(),fill=new T.DirectionalLight()
 fill.position.set(-2,4,6)
 world.add(hemi,sun,key,fill)
 const loader=new T.TextureLoader()
 async function mappa(name){
  const tex=await loader.loadAsync('../islandese/scene/'+name+'.webp')
  tex.wrapS=tex.wrapT=T.MirroredRepeatWrapping;tex.anisotropy=4;tex.colorSpace=T.SRGBColorSpace
  return tex
 }
 const [giacomo,roccia,terra]=await Promise.all([window.creaGiacomo(T),mappa('lava'),mappa('terra')])
 world.add(giacomo.root)
 const {land,massi,basalto,ritaglio}=suolo(world,roccia,terra)
 const sedile=new T.Mesh(pietra(true),new T.MeshLambertMaterial({map:roccia,color:0xb7b8c3,flatShading:true}))
 sedile.material.onBeforeCompile=grana
 sedile.scale.set(.56,.62,.49);world.add(sedile)

 const penumbra=new T.PlaneGeometry(1,1).rotateX(-PI/2),soft=ombra()
 function shade(parent,w,d,alpha){
  const mesh=new T.Mesh(penumbra,new T.MeshBasicMaterial({map:soft,color:0x100a0e,opacity:alpha,transparent:true,depthWrite:false}))
  mesh.scale.set(w,1,d);mesh.position.y=.024;mesh.renderOrder=3;parent.add(mesh);return mesh
 }
 const shadows=new T.Group()
 world.add(shadows)
 const bodyShadow=shade(shadows,.74,2.85,.4)
 shade(shadows,.98,1.51,.64);shade(shadows,.59,.64,.79)
 const fore=creaGinestre(T)
 world.add(fore.root)
 const under=shade(world,1.35,1,.83)

 // Pochi arbusti isolati. Si riutilizzano le stesse piante nelle diverse
 // sezioni del sentiero, sempre fuori dal centro calpestabile.
 const piccoli=Array.from({length:5},()=>{
  const b=creaGinestre(T,true)
  // La foschia allontana le ginestre senza alterarne la scala durante il passo.
  for(const m of b.root.children){
   m.material.transparent=true;m.material.forceSinglePass=true;m.renderOrder=1
  }
  world.add(b.root);b.shade=shade(world,1,.85,.7)
  return b
 })
 const offsets=[ [1.60,.12,1.04],[-1.6,-2.07,.85],[2.27,-5.82,.72],[-2.21,-9.14,1.07],
   [1.52,-13.42,.9],[2.56,-15.83,.72],[-1.63,-19.4,1],[-2.7,-20.68,.67],
   [1.84,-24.65,1.12],[-1.69,-28.35,.8],[2.38,-31.26,.93],[-1.91,-36,.76],
   [1.67,-41.15,1.04],[-2.6,-43.59,.71],[-1.66,-46.25,.88],[2.11,-49.83,1.1],[-2,-53.65,.86] ]
 function arbusti(s,t,x,z){
  let count=0
  if(s<=6||s>=12)for(const [base,bz,scale] of offsets){
   const bx=base*min(1,.47+.48*cam.aspect)
   const along=z-bz
   if(along< -2.1||along>4.66)continue
   const u=smooth((along+2.1)/1.10)*smooth((4.66-along)/1.85)
   const visibility=u*smooth((Math.hypot(bx-x,bz-z)-.19)/.55)
   if(visibility<.01)continue
   const b=piccoli[count++],y=h(bx,bz)
   for(const m of b.root.children){
    m.material.color.setHex(s===5||s===6?0x8394ac:0xffffff)
    m.material.opacity=visibility
   }
   b.shade.material.opacity=.7*visibility
   b.root.visible=b.shade.visible=true
   b.root.scale.setScalar(scale)
   b.root.position.set(bx,y-.016,bz)
   b.root.rotation.y=bz*2.65
   b.shade.position.set(bx,y+.03,bz);b.shade.scale.set(1.29*scale,1,scale)
   b.pose(t+bz+60,0)
  }
  for(;count<piccoli.length;count++)piccoli[count].root.visible=piccoli[count].shade.visible=false
 }
 let ants=null,pending
 function loadActors(){
  if(!pending)pending=import('./formiche.js').then(m=>m.creaFormiche(T)).then(a=>{ants=a}).catch(e=>{console.warn('Il formicaio non è disponibile',e)})
  return pending
 }

 let width=0,height=0
 function size(){
  const w=canvas.clientWidth||innerWidth,b=canvas.clientHeight||innerHeight
  if(width===w&&height===b)return
  width=w;height=b
  rend.setPixelRatio(min(devicePixelRatio,1.65,Math.sqrt(1850000/(w*b))))
  rend.setSize(w,b,false);cam.aspect=w/b
 }
 function frame(s,t,view,actor,lip=0){
  size()
  if(actor==='formiche'){
   if(!ants){loadActors();return false}
   ants.pose(t,cam.aspect);rend.render(ants.scene,ants.camera);return true
  }
  const profile=luce[s]||tramonto
  const [sky,earth,ray,air,beam,front,level,stone,elevation,side]=profile
  const {x=0,z=0,walk=0,phase=0,yaw=0,clock=t,piega=0}=view
  const portrait=cam.aspect<1.06,night=profile===notte,fire=profile===fuoco
  const macro=actor==='petali'
  const talk=actor==='voce',flower=actor==='fiore',back=actor==='spalle',sitting=back&&night
  const wave=sin(.219*clock),sway=cos(.29*clock),flame=fire?1+.09*sin(3.1*t)+.068*sin(5.85*t):1
  hemi.color.setHex(sky);hemi.groundColor.setHex(earth);hemi.intensity=air
  sun.color.setHex(ray);sun.intensity=beam*flame;sun.position.set(side*6,elevation,-4)
  key.color.setHex(front);key.intensity=level*(talk?1.14:1)*flame;key.position.set(-side*4,3,4)
  fill.color.setHex(night?0x99ade8:0xe3efff);fill.intensity=night?.32:fire?.39:.57
  land.material.color.setHex(stone);basalto.color.setHex(stone)
  sedile.visible=sitting
  land.visible=massi.visible=shadows.visible=!talk&&!macro
  under.visible=flower;fore.root.visible=flower||macro
  arbusti(talk||flower||macro?7:s,clock,back?0:x,back?0:z)
  giacomo.root.visible=!macro
  let focus
  function set(px,pz,angle,extra){
   const y=h(px,pz)
   giacomo.root.position.set(px,y,pz);giacomo.root.rotation.set(0,angle,0)
   giacomo.pose(clock,extra.walk||0,lip,extra)
   shadows.position.set(px,y,pz)
   bodyShadow.position.set(-.53*side,.025,.39);bodyShadow.rotation.y=-.91*side
   bodyShadow.scale.z=sitting?1.9:2.87
   bodyShadow.material.opacity=night?.24:.49
  }
  if(macro){
   fore.root.position.set(0,0,0);fore.root.rotation.y=0
   fore.pose(clock,0)
   const scale=portrait?.082:0
   cam.position.set(.029+.027*wave,.604+.009*sway,.536+scale+.012*sway)
   aim.set(.019+.009*wave,.598,.22)
   focus=42
  }else if(talk){
   // Il primo piano resta leggibile anche sopra le due righe di sottotitoli.
   const right=[0,2,5,7,9,11,13].includes(s)?1:-1
   const close=[3,4,6,13].includes(s)
   const d=(close?1.55:1.86)+.075*sway
   set(0,0,PI-right*(.43+.083*wave),{yaw:right*(.123+.07*sway),pitch:-.064+.022*sin(.58*clock)})
   cam.position.set(right*.028+.105*wave,1.502+.016*sway,d)
   aim.set(-right*(portrait?.062:close?.27:.33),close?1.409:1.365,.075)
   focus=portrait?37:32
  }else if(flower){
   const bend=clamp(piega)
   fore.root.position.set(0,h(0,0)-.008,0);fore.root.rotation.y=-.08+.11*wave
   fore.pose(clock,bend);under.position.set(0,.029,0)
   const dx=portrait?-.46:-1.18
   set(dx,-1.92,PI+.86,{pitch:.36+.09*bend,yaw:.095*sin(.4*clock)})
   cam.position.set(.12+(portrait?.1:.23)*wave,1.00+.033*sway-.30*bend,(portrait?4.25:3.29)+.07*sway+.13*bend)
   aim.set((portrait?.012:-.29)+(portrait?.22:.29)*bend,.598-.159*bend,-.08)
   focus=portrait?37:35.5+1.5*bend
  }else if(back){
   const dx=portrait?-.19:-.69
   const turn=sitting?-.74:-.37
   set(dx,0,turn,{seduto:sitting,yaw:-.089+.06*wave,pitch:sitting?-.52-.072*wave:-.19})
   sedile.position.set(dx-.143,h(dx,0)-.009,.12)
   cam.position.set(.18+.27*wave,sitting?.91+.043*sway:1.24,(sitting?4.11:4.88)+.26*sway)
   aim.set(portrait?0:.08,sitting?1.065+.039*wave:1.18,0)
   focus=s===6?41:37
  }else{
   const shoulder=portrait?.195:.75
   const lateral=[1,1,-1,1,-1,1,1,1,-1,1,-1,-1,1,1][s]||1
   const y=h(x,z)
   set(x,z,yaw,{walk,phase,yaw:.16*sin(.53*clock),pitch:night?-.19:.02})
   cam.position.set(x+shoulder*lateral+.31*wave,1.57+y*.41+.08*cos(.41*clock)+.014*walk*sin(phase*2),z+4.84+.24*sway)
   aim.set(x+.97*shoulder*lateral,1.008+y*.67+.072*wave,z-.2)
   focus=night?41:39
  }
  if(land.visible)ritaglio(cam.position.z)
  cam.fov=focus;cam.updateProjectionMatrix();cam.lookAt(aim)
  rend.render(world,cam)
  return true
 }
 return {frame,loadActors}
}
