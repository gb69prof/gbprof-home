import * as T from '../islandese/three.module.min.js'
import {atmosphere} from './atmosfera.js'
import {ritratto} from './ritratto.js'

const {sin,cos,PI,min,max,hypot}=Math
const clamp=(x,l=0,h=1)=>min(h,max(x,l))
const smooth=x=>clamp(x)**2*(3-2*clamp(x))
const seed=n=>()=>((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296
const loader=new T.TextureLoader(),textures=new Map(),sources=new Map()
function tex(name,u=1,v=1){
 const key=name+'|'+u+'|'+v
 if(!textures.has(key)){
  const path=name.includes('/')?name:'../assets/'+name
  if(!sources.has(name)){
   const src=loader.load(path,()=>{for(const t of textures.values())if(t.source===src.source)t.needsUpdate=true})
   src.colorSpace=/N\.(webp|jpg)$/i.test(name)?T.NoColorSpace:T.SRGBColorSpace;src.anisotropy=4
   src.wrapS=src.wrapT=T.RepeatWrapping;sources.set(name,src)
  }
  const t=sources.get(name).clone();if(!t.image)t.version=0;t.repeat.set(u,v);t.userData.cached=true
  textures.set(key,t)
 }
 return textures.get(key)
}
function oval(){
 const c=document.createElement('canvas');c.width=c.height=96
 const g=c.getContext('2d'),p=g.createRadialGradient(48,48,0,48,48,48)
 for(const [k,a] of [[0,1],[.32,.8],[.74,.16],[1,0]])p.addColorStop(k,'rgba(255,255,255,'+a+')')
 g.fillStyle=p;g.fillRect(0,0,96,96)
 const t=new T.CanvasTexture(c);t.userData.cached=true;return t
}
const soft=oval()
function release(root){
 const materials=new Set(),geometry=new Set()
 root.traverse(o=>{
  if(o.isInstancedMesh)o.dispose()
  if(o.skeleton)o.skeleton.dispose()
  if(o.geometry)geometry.add(o.geometry)
  if(o.material)for(const m of [].concat(o.material))materials.add(m)
 })
 for(const g of geometry)g.dispose()
 for(const m of materials){
  for(const k of ['map','normalMap','alphaMap','bumpMap','roughnessMap'])if(m[k]&&!m[k].userData.cached)m[k].dispose()
  m.dispose()
 }
 root.removeFromParent()
}
// Batch static meshes in local coordinates. The headset draws the resulting geometry twice per frame.
function batch(root){
 root.updateMatrixWorld(true)
 const batches=new Map()
 function visit(o){
  if(o.userData.dynamic||!o.visible||o.isLOD||o.isSkinnedMesh)return
  if(o.isMesh&&!Array.isArray(o.material)){
   const m=o.material
   o.receiveShadow=!m.isMeshBasicMaterial
   o.castShadow=!m.transparent||m.alphaTest>.25
   const attrs=o.geometry.attributes
   if(!o.isInstancedMesh&&!m.isShaderMaterial&&!o.children.length&&o.matrixWorld.determinant()>0&&Object.keys(attrs).every(k=>['position','color','uv','normal'].includes(k))){
    const key=m.id+'_'+Object.keys(attrs).join(',')+'_'+(attrs.color?.itemSize||'')
    if(!batches.has(key))batches.set(key,[])
    batches.get(key).push(o)
   }
  }
  o.children.forEach(visit)
 }
 visit(root)
 for(const items of batches.values()){
  if(items.length<3)continue
  const first=items[0],attr=first.geometry.attributes
  let verts=0,inds=0
  for(const m of items){
   const g=m.geometry
   verts+=g.attributes.position.count;inds+=g.index?.count??g.attributes.position.count
  }
  const merged=new T.BufferGeometry(),index=verts>65534?new Uint32Array(inds):new Uint16Array(inds)
  for(const k in attr)merged.setAttribute(k,new T.BufferAttribute(new Float32Array(verts*attr[k].itemSize),attr[k].itemSize))
  let a=0,b=0
  const p=new T.Vector3(),normal=new T.Matrix3()
  for(const o of items){
   const g=o.geometry,n=g.attributes.position.count,mat=o.matrixWorld
   normal.getNormalMatrix(mat)
   for(const k in attr){
    const old=g.attributes[k],res=merged.attributes[k]
    if(k==='position'||k==='normal'){
     for(let j=0;j<n;j++){
      p.fromBufferAttribute(old,j)
      if(k==='normal')p.applyNormalMatrix(normal);else p.applyMatrix4(mat)
      res.setXYZ(a+j,p.x,p.y,p.z)
     }
    }else if(old.normalized){
     for(let j=0;j<n;j++)for(let f=0;f<old.itemSize;f++)res.setComponent(a+j,f,old.getComponent(j,f))
    }else res.array.set(old.array,a*old.itemSize)
   }
   if(g.index){for(let j=0;j<g.index.count;j++)index[b++]=a+g.index.array[j]}
   else for(let j=0;j<n;j++)index[b++]=a+j
   a+=n;o.removeFromParent()
  }
  merged.setIndex(new T.BufferAttribute(index,1))
  const obj=new T.Mesh(merged,first.material)
  obj.castShadow=first.castShadow;obj.receiveShadow=first.receiveShadow;obj.renderOrder=first.renderOrder
  root.add(obj)
 }
}
const echo=[6,0,23,25,7,8,10,13]
export async function prepare(scene,renderer){
 const env=atmosphere(scene)
 const [{cast},young,old]=await Promise.all([import('./figure.js'),window.creaGiovane(T),window.creaMaturo(T)])
 const ages=[ritratto(young,false),ritratto(old,true)]
 let gaze=0,tilt=0,isl,layer=null,now=null,stop,hero,pose,extras=[],bounds=[],version=0,age,elapsed=0,gs,islandShadow
 function prep(a){
  a.root.traverse(o=>{if(o.isMesh){o.receiveShadow=true;o.castShadow=false} if(o.isLOD&&o.levels.length>1)o.levels[1].distance=o.levels[0].object.name.includes('volto')?1.88:1.24})
  scene.add(a.root);a.root.visible=false
 }
 prep(young);prep(old)
 const figure=cast(T)
 const ground=(x,z)=>now?.ground?.(x,z)??0
 async function load(s){
  const thisTime=++version,ep=s.part===5?s.i:-1
  const i=ep<0?s.i:echo[ep],p=ep<0?s.part:[1,1,1,2,3,4,4,4][ep]
  const mod=p===3?'natura':p===4?'vesuvio':i<13?'borgo':'colle'
  const {build}=await import('./'+mod+'.js')
  if(p===3&&i>=7&&i<=13&&!isl){isl=await window.creaIslandese(T);prep(isl)}
  if(thisTime!==version)return
  const root=new T.Group(),actors=[],walls=[],rnd=seed(6381+i+100*p)
  const shadow=(x,y,z,w,d,opacity=.48)=>{
   const sh=new T.Mesh(new T.PlaneGeometry(1,1).rotateX(-PI/2),new T.MeshBasicMaterial({map:soft,transparent:true,depthWrite:false,opacity,color:0x140d08}))
   sh.scale.set(w,1,d);sh.position.set(x,y+.008,z);sh.renderOrder=1;root.add(sh)
   return sh
  }
  const npc=(type,x,y,z,yaw=0,scale=1)=>{
    const o=figure(type,hypot(x,z)>4&&!['bruto','saffo','silvia'].includes(type));o.userData.dynamic=true;o.userData.role=type
    actors.push(o);root.add(o);o.position.set(x,y,z);o.rotation.y=yaw;o.scale.setScalar(scale);return o
  }
  const block=(x,z,w,d)=>walls.push([x,z,w*.5,d*.5])
  const opts=build({T,root,i,id:s.id,ep,tex,rnd,shadow,npc,block})||{}
  const [x,z,yaw=.35]=opts.leo||[-1.05,-2.05,.35]
  const y=opts.ground?.(x,z)||0
  shadow(x,y+.008,z,.77,.54,.79)
  shadow(x+.18,y+.002,z-.14,1.1,1.34,.35)
  const other=opts.islander
  if(other&&isl){islandShadow=shadow(other[0],opts.ground?.(other[0],other[1])||0,other[1],1.08,.92,.76)}
  batch(root)
  if(layer)release(layer)
  layer=root;scene.add(layer);now=opts;extras=actors;bounds=walls;elapsed=0
  stop={p,i,ep};env.set(now)
  age=p===1?0:p===4?6:4
  young.root.visible=p!==4;old.root.visible=p===4
  hero=p===4?old:young;pose=ages[p===4?1:0]
  gaze=tilt=0;gs=yaw
  hero.root.position.set(x,y,z);hero.root.rotation.y=PI+yaw
  if(isl){
   isl.root.visible=!!other
   if(other){
    isl.root.position.set(other[0],ground(other[0],other[1]),other[1]);isl.root.rotation.set(0,PI+(other[2]||0),0)
   }
  }
  renderer.shadowMap.needsUpdate=true
 }
 function update(t,dt,speaker,lip,viewer){
  if(!now)return
  elapsed+=dt
  const {i,p}=stop,heroPos=hero.root.position
  env.update(viewer,elapsed)
  const direction=Math.atan2(viewer.x-heroPos.x,viewer.z-heroPos.z)
  const delta=Math.atan2(sin(direction-gs),cos(direction-gs))
  const attention=clamp(1-hypot(viewer.x-heroPos.x,viewer.z-heroPos.z)/8,.28,.9)
  const glancing=p===3&&i>=7&&i<=12&&speaker!=='Giacomo'
  const pitch=clamp((viewer.y-1.52)*.4,-.16,.11)-.055+.016*sin(1.04*elapsed)
  const sourceActor=extras.find(o=>o.userData.role===speaker?.toLowerCase())
  let look=clamp(delta,-.67,.67)*attention,lean=pitch
  if(glancing||sourceActor){
    const a=glancing?(isl?.root.position||{x:0,z:-4.5}):sourceActor.position
    const turn=Math.atan2(a.x-heroPos.x,a.z-heroPos.z)-gs
    look=clamp(Math.atan2(sin(turn),cos(turn)),-1.18,1.18)
    lean=glancing?-.24:speaker==='Silvia'?-.32:-.075
  }
  const k=1-Math.exp(-dt*3.4)
  gaze+=(look-gaze)*k;tilt+=(lean-tilt)*k
  hero.root.rotation.y=PI+gs+gaze*.46+.013*sin(elapsed*.9)
  pose(age,elapsed,speaker==='Giacomo'?lip:0,gaze*.54+.045*sin(elapsed*.72),tilt)
  if(isl?.root.visible){
   const fall=i===12?smooth((t-11.49)/.73):0
   isl.pose(elapsed,0,speaker==='Islandese'?lip:0,{pitch:i===12?-.23+.41*fall:-.32})
   if(i===13){
    const f=smooth((t-1.85)/.74)
    isl.root.position.set(.15,.12*f-.75*smooth((t-3)/3),-4.6)
    isl.root.rotation.set(.08*f,-.24*(1-f),-1.55*f,'ZXY')
   }
   if(i===12){
    isl.root.position.set(.04*fall,.12*fall,-4.45)
    isl.root.rotation.set(.08*fall,-.24*(1-fall),-1.55*fall,'ZXY')
   }
  }
  now.update?.(elapsed,t,dt,speaker)
  for(const o of extras){
   const role=o.userData.role
   if(['saffo','bruto','silvia'].includes(role))o.userData.talk=speaker?.toLowerCase()===role?lip:0
   o.userData.update?.(elapsed,dt)
  }
 }
 function accessible(x,z){
  if(hypot(x,z)>(now?.range||4))return false
  if(bounds.some(([a,b,w,h])=>Math.abs(a-x)<w+.16&&Math.abs(b-z)<h+.16))return false
  for(const p of [hero?.root.position,isl?.root.visible?isl.root.position:null]){
   if(p&&hypot(p.x-x,p.z-z)<.62)return false
  }
  return true
 }
 function source(name){
   if(name==='Islandese'&&isl?.root.visible)return isl.root.position
   if(name==='Natura')return {x:0,z:-12,y:6}
   const o=extras.find(a=>a.userData.role===name.toLowerCase())
   return o?.position||hero?.root.position
 }
 return {load,update,accessible,ground,source,get layer(){return layer},get opt(){return now}}
}
