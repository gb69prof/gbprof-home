import * as T from './three.module.min.js'
const {sin,cos,abs,max,min,PI,pow}=Math, clamp=x=>max(0,min(x,1)), smooth=x=>clamp(x)**2*(3-2*clamp(x))
const colors=[
 ['lava',0xb1c9ed,0x767788,0xdbe6ff,1.36,1.2,0xafa58e,0x50473c],
 ['lava',0xbebede,0xa76b47,0xff9861,1.1,2.2,0x695649,0x3e3639],
 ['sabbia',0xfffaff,0xdd9754,0xffebc6,1.7,2.18,0xffde80,0x7b4c23],
 ['neve',0xe8f7ff,0xcbd9fb,0xfffdfb,1.84,1.68,0xe7f5ff,0x95b1d5],
 ['terra',0xb7c6dc,0x776255,0xcdd1c6,1.67,1.56,0x7d985c,0x4d5a27],
 ['terra',0xd8e2b9,0x705c36,0xffde89,1.1,1.57,0x99b853,0x31411e],
 ['sabbia',0xffe2c3,0xb46e47,0xffcb8b,1.19,2.09,0xf2c06a,0x623522]]
function texture(radial){
 const c=document.createElement('canvas');c.width=c.height=128
 const g=c.getContext('2d'),gr=g.createRadialGradient(64,64,0,64,64,64)
 for(const [t,a] of radial)gr.addColorStop(t,'rgba(255,255,255,'+a+')')
 g.fillStyle=gr;g.fillRect(0,0,128,128)
 return new T.CanvasTexture(c)
}
function seed(n){return ()=>((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296}
const h=(x,z)=> (.035*sin(z*.8+x)+.055*sin(.76*x+.17*z)+.05*cos(x*.81-z*.56)+.045*sin(z*.49-x*.13)+.013*sin(z*3.9)*cos(x*3.2))*smooth((abs(x)-.35)/4)+.006*sin(x*1.4)*cos(z*2.2)
function fade(mat,begin=6.4,end=12,extra=()=>{}){
 mat.transparent=true
 mat.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>','#include <opaque_fragment>\ngl_FragColor.a *= 1.0-smoothstep('+begin.toFixed(2)+','+end.toFixed(2)+',vViewPosition.z);')
  extra(shader)
 }
 mat.customProgramCacheKey=()=>begin+' '+end+String(extra)
 return mat
}
export async function mondo(canvas){
 const rend=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance',premultipliedAlpha:true})
 rend.setClearColor(0x000000,0)
 const world=new T.Scene(),cam=new T.PerspectiveCamera(42,1,.08,95)
 const hemi=new T.HemisphereLight(),sun=new T.DirectionalLight(),fill=new T.DirectionalLight(0xffefdb,.58)
 fill.position.set(-2,4,6)
 world.add(hemi,sun,fill)
 const layer=new T.Group()
 world.add(layer)
 const loader=new T.TextureLoader()
 const maps={}
 function map(n){
   if(maps[n])return maps[n]
   const m=loader.load('scene/'+n+'.webp')
   m.wrapS=m.wrapT=T.MirroredRepeatWrapping;m.anisotropy=4;m.colorSpace=T.SRGBColorSpace
   return maps[n]=m
 }
 const soft=texture([[0,1],[.27,.69],[.6,.29],[1,0]])
 let giacomo,isl,beasts,loading=false,land=-1
 const ready=window.creaGiacomo(T).then(x=>{giacomo=x;world.add(x.root)})
 function loadActors(){
  if(loading)return
  loading=true
  window.creaIslandese(T).then(a=>{isl=a;isl.root.visible=false;world.add(isl.root)}).catch(e=>console.warn(e))
  window.creaLeoni(T).then(a=>{beasts=a;beasts.root.visible=false;world.add(beasts.root)}).catch(e=>console.warn(e))
 }
 const occlusion=new T.Group(); world.add(occlusion)
 const penumbra=new T.PlaneGeometry(1,1).rotateX(-PI/2)
 for(let i=0;i<3;i++){
   const m=new T.Mesh(penumbra,new T.MeshBasicMaterial({transparent:true,color:0x100a08,depthWrite:false,map:soft,opacity:[.66,.8,.32][i]}))
   m.scale.set([.94,.55,1.05][i],1,[1.55,.69,2.45][i]);m.position.set(i===2?.48:0,.026,i===2?.57:0);m.rotation.y=.63;m.renderOrder=4;occlusion.add(m)
 }
 const tick={value:0}
 const geom=new T.PlaneGeometry(38,70,156,265).rotateX(-PI/2)
 const pos=geom.attributes.position,uv=geom.attributes.uv
 for(let i=0;i<pos.count;i++){
   let x=pos.getX(i),z=pos.getZ(i)-19
   pos.setXYZ(i,x,h(x,z),z);uv.setXY(i,x/2.8,z/2.8)
 }
 geom.computeVertexNormals()
 const soil=new T.Mesh(geom,new T.MeshLambertMaterial());world.add(soil);soil.renderOrder=-4
 function habitat(i){
  const ix=min(i,6)
  if(land===ix)return
  land=ix
  const [key,sky,ground,light,ah,ad,tip,base]=colors[ix],R=seed(784+ix)
  hemi.color.setHex(sky);hemi.groundColor.setHex(ground);hemi.intensity=ah
  sun.color.setHex(light);sun.intensity=ad;sun.position.set(ix===2?7:-5,ix===2?9:5,-4)
  const wet=ix===4||ix===5,ice=ix===3,forest=ix===5
  const tex=map(key),start=ix===6?5.1:5.6,far=ix===6?8.3:10
  soil.material.dispose()
  soil.material=fade(new T.MeshLambertMaterial({map:tex,color:[0x949cb2,0x857582,0xffeccc,0xf9fdff,0xc2c4bc,0xbfa781,0xffd69c][ix]}),start,far,s=>{
   s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`
     vec2 p=vMapUv;
     vec3 a=texture2D(map,p).rgb;
     vec3 b=texture2D(map,mat2(0.32,0.45,-0.45,0.32)*p+0.53).rgb;
     float k=sin(p.x*3.7+p.y*3.3)*cos(p.y*5.6+p.x*1.75);
     vec3 bed=mix(a,b,.32+.24*k);
     bed*=0.90+.1*cos(4.7*p.y+p.x*2.3)+.06*sin(6.7*p.x+p.y*5.2);
     ${ix===0?'float frost=smoothstep(0.46,0.87,k*.18+cos(p.y*17.+p.x*8.1)*.071+a.r*2.6+b.r*2.5+0.08);bed=mix(bed,vec3(0.36,.42,.59),frost);':''}
     diffuseColor.rgb*=bed;
   `)
  })
  for(const o of layer.children){o.geometry.dispose();o.material.dispose()}
  layer.clear()
  const geo=new T.IcosahedronGeometry(1,1),a=geo.attributes.position
  const verts=[]
  for(let j=0;j<a.count;j++){
    const x=a.getX(j),y=a.getY(j),z=a.getZ(j),w=1+.16*sin(11*x+y*3)*cos(6*z-x)+.09*sin(16*y-z)
    a.setXYZ(j,x*w,y*w,z*w);verts.push(x*.6,y*.66+z*.34)
  }
  geo.setAttribute('uv',new T.Float32BufferAttribute(verts,2));geo.computeVertexNormals()
  const rockMat=fade(new T.MeshLambertMaterial({map:map(ice?'neve':'lava'),flatShading:true}),start+.25,far+1)
  const count=ice?270:1630
  const rocks=new T.InstancedMesh(geo,rockMat,count),helper=new T.Object3D(),shade=new T.Color()
  rocks.renderOrder=1
  for(let j=0;j<count;j++){
   let z=6-R()*48,x=(R()-.5)*22
   let r=.02+pow(R(),5)*(.065+smooth((abs(x)-1)/2.8)*(ice?.48:1.24))
   if(abs(x)<1.4)r*=.46
   helper.position.set(x,h(x,z)-.16*r,z);helper.scale.set((.65+.76*R())*r,r*(.54+R()*.6),r)
   helper.rotation.set(.16-R()*.4,R()*PI,.24-R()*.48);helper.updateMatrix();rocks.setMatrixAt(j,helper.matrix)
   shade.setHex(ice?0xc1deff:ix===2||ix===6?0xffab70:ix===0?0x9ba9c3:0x817773)
   shade.multiplyScalar((ice?.82:1.12)+R()*(ice?.32:2.15));rocks.setColorAt(j,shade)
  }
  layer.add(rocks)
  if(ice)return
  const grassPos=[],col=[],ind=[],coeff=[]
  function point(x,y,z,c,k){grassPos.push(x,y,z);col.push(c.r,c.g,c.b);coeff.push(k)}
  const c0=new T.Color(base).multiplyScalar(.52),c1=new T.Color(tip),c2=new T.Color()
  for(let j=0;j<(ix===1?260:forest?1850:1450);j++){
    const bx=R()*20-10,bz=R()*48-42
    if(abs(bx)<1.06||R()<.16+.19*sin(bx*1.08+bz*.64))continue
    let by=h(bx,bz),tall=(.075+R()*(forest?.66:wet?.45:.37))*smooth((abs(bx)-.82)/1.2)*(ix===1?.5:1)
    for(let b=0;b<(forest?11:16);b++){
      const x=bx+(R()-.5)*.22,z=bz+(R()-.5)*.22,y=by-.027
      const s=R()*2*PI,bend=.14+R()*.85,l=tall*(.68+R()*.62),w=(forest?.075:.012)*(.5+R())
      const dx=cos(s)*l*bend,dz=sin(s)*l*bend,wx=sin(s)*w,wz=-cos(s)*w
      let m=grassPos.length/3;c2.copy(c1).multiplyScalar(.4+.99*R())
      point(x-wx*.36,y,z-wz*.36,c0,0);point(x+wx*.36,y,z+wz*.36,c0,0)
      point(x+.36*dx-wx,y+l*.66,z+.36*dz-wz,c2,l*.43);point(x+.36*dx+wx,y+l*.66,z+.36*dz+wz,c2,l*.43)
      point(x+dx,y+l*(1.02-.34*bend),z+dz,c2,l)
      ind.push(m,m+1,m+2,m+2,m+1,m+3,m+2,m+3,m+4)
    }
  }
  const blades=new T.BufferGeometry()
  blades.setAttribute('position',new T.Float32BufferAttribute(grassPos,3));blades.setAttribute('color',new T.Float32BufferAttribute(col,3));blades.setAttribute('k',new T.Float32BufferAttribute(coeff,1));blades.setIndex(ind);blades.computeVertexNormals()
  const material=fade(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),start+.3,far+1.1,s=>{
    s.uniforms.uTime=tick;s.vertexShader='uniform float uTime; attribute float k;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed.x+=k*(.14+.14*sin(uTime*2.3+position.z*2.+position.x*3.1));')
  })
  material.forceSinglePass=true
  const grass=new T.Mesh(blades,material);grass.renderOrder=2;layer.add(grass)
 }
 let W=0,H=0
 function size(){
   const w=innerWidth,b=canvas.clientHeight||innerHeight
   if(w===W&&b===H)return
   W=w;H=b
   rend.setPixelRatio(min(devicePixelRatio,1.65,Math.sqrt(1780000/(w*b))))
   rend.setSize(w,b,false);cam.aspect=w/b;cam.updateProjectionMatrix()
 }
 const aim=new T.Vector3()
 const set=(a,x,y,z,angle)=>{a.root.position.set(x,y,z);a.root.rotation.set(0,angle,0);a.root.visible=true;occlusion.position.set(x,y,z);occlusion.visible=true}
 function frame(s,t,view,actor,level){
  if(s>=5)loadActors()
  if(s>6&&!isl||s===12&&!beasts)return false
  size();habitat(s)
  const portrait=W/H<1.17
  tick.value=view.clock;giacomo.root.visible=occlusion.visible=false
  if(isl)isl.root.visible=false
  if(beasts)beasts.root.visible=false
  const {x,z,walk,phase,yaw,clock}=view
  let focus=0
  if(s<=6){
    const y=h(x,z),wave=sin(clock*.24)
    set(giacomo,x,y,z,yaw)
    giacomo.pose(clock,walk,level,{phase,yaw:.16*sin(clock*.53),pitch:s===6?-.18:0})
    const shoulder=portrait?.25:.76
    cam.position.set(x+shoulder+.24*wave,1.54+.085*cos(clock*.41)+.017*walk*sin(phase*2),z+4.8+.38*sin(.2*clock))
    aim.set(x+shoulder*.96,1.07+.12*sin(.24*clock),z-.2)
    if(s===1){cam.position.y+=.013*sin(t*24);cam.position.x+=.008*sin(29*t)}
    focus=39
  }else if(s===12){
    const at=t-4,fall=smooth((at-7.49)/.73)
    set(isl,.04*fall,.12*fall,0,0)
    isl.root.rotation.set(.08*fall,-.24*(1-fall),-1.55*fall,'ZXY')
    isl.pose(clock,0,0,{yaw:-.45*smooth((at-2.7)/2.6),pitch:-.23+.41*fall})
    beasts.pose(at)
    cam.position.set(.14*sin(t),1.13-.25*fall,(portrait?8.1:6.3)-.5*smooth(at/8))
    aim.set(.24*fall,.91-.41*fall,0);focus=portrait?41:35
  }else if(s===14){
    const turn=smooth(t/7)
    set(giacomo,.48,0,0,PI+.6*(1-turn))
    giacomo.pose(clock,0,level,{pitch:.07-.1*turn,yaw:.14*sin(clock*.46)})
    cam.position.set(.38+.48*sin(.16*t),1.45,3.85-1.76*smooth(t/12))
    aim.set(portrait?.40:.12,1.18+.16*turn,0)
    focus=portrait?34:31
  }else{
    const a=actor==='Giacomo'?giacomo:isl
    const over=actor==='spalle'
    set(a,portrait?-.15:-.85,0,0,over?-.29:PI+.43)
    a.pose(clock,0,level,{pitch:-.32,yaw:.1*sin(.5*clock)})
    cam.position.set(.25+.38*sin(.19*clock),over?1.03:1.45,over?5.15:2.35+.28*cos(.29*t))
    aim.set(portrait?-.08:over?.08:-.38,over?1.26:1.34,0)
    focus=over?37:32
  }
  if(giacomo.root.visible&&s!==14||s===12||s>6&&s!==14&&actor==='spalle'){
   soil.visible=layer.visible=true
  }else soil.visible=layer.visible=false
  cam.fov=focus;cam.updateProjectionMatrix();cam.lookAt(aim);rend.render(world,cam)
  return true
 }
 await ready;return {frame,loadActors}
}
