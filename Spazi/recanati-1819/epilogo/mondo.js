// Dal vago al vero. La linea dello sguardo rimane la stessa in tutte le età.
import * as T from '../islandese/three.module.min.js'

const {sin,cos,PI,min,max,abs}=Math
const sat=x=>min(1,max(0,x))
const smooth=x=>sat(x)**2*(3-2*sat(x))

// La tappa centrale usa il modello di Giacomo trentenne, l'ultima quello
// di Torre del Greco. Da giovane ha gli occhi chiari e la redingote più azzurra.
function ritratto(actor,maturo){
 const riccio=`
      float arco=smoothstep(.053,.115,position.y);
      float volume=(1.-eta)*arco;
      transformed.y+=volume*.01*arco;
      transformed.xz*=1.+volume*.082;`
 const eta={value:maturo?1:0},chiari=new Set(),tessuti=new Set(),geometrie=new Set()
 const tag=maturo?'vesuvio17':'colle17'
 actor.root.traverse(obj=>{
  if(!obj.isMesh)return
  const mat=obj.material
  if(obj.name.includes('volto')&&!geometrie.has(mat)){
   geometrie.add(mat)
   const base=mat.onBeforeCompile
   mat.customProgramCacheKey=()=>tag
   mat.onBeforeCompile=function(shader){
    base.call(this,shader)
    shader.uniforms.eta=eta
    shader.vertexShader='uniform float eta;\n'+shader.vertexShader.replace('#include <morphtarget_vertex>','#include <morphtarget_vertex>\n'+riccio)
    // Attenua le pieghe del volto nel ricordo, senza modificare l'articolazione
    // delle labbra e il moto delle palpebre e delle pupille.
    shader.fragmentShader='uniform float eta;\n'+shader.fragmentShader
      .replace('vec3 q=lineamenti;', 'vec3 primeLuci=skin; vec3 q=lineamenti;')
      .replace('float dint=',`
        float lit=clamp(dot(normalize(vNormal),normalize(vec3(.55,.48,-.5))),0.,1.);
        vec3 prima=primeLuci*mix(vec3(1.),vec3(.68,.93,1.13),iris);
        skin=mix(prima,skin,eta);
        skin+=vec3(.19,.09,.027)*(1.-eta)*lit*lit*lit;
        skin-=vec3(.017,.013,.008)*eta*eta*deep*orbital*exp(-.019*under*under);
        skin=max(skin,vec3(.001));
        float dint=`)
      .replace('outgoingLight = temporal+',`
        float piega=clamp(dot(normal,normalize(vec3(-.54,.82,.19))),-.9,.95);
        temporal*=mix(vec3(1.,.978,.96),vec3(.82,.87,.905)*(1.+.38*piega),eta);
        outgoingLight = temporal+`)
   }
  }
  if(obj.name==='Riccioli'&&!geometrie.has(mat)){
   geometrie.add(mat)
   const base=mat.onBeforeCompile
   mat.customProgramCacheKey=()=>tag+'c'
   mat.onBeforeCompile=function(shader){
    base.call(this,shader)
    shader.uniforms.eta=eta
    const param='uniform float eta; varying vec3 ciocca;\n'
    shader.vertexShader=param+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      ciocca=position;
      `+riccio)
    shader.fragmentShader=param+shader.fragmentShader.replace('#include <opaque_fragment>',`
      float lato=smoothstep(.052,.082,abs(ciocca.x))*(1.-smoothstep(.05,.107,ciocca.y));
      float riflesso=pow(clamp(.5+.5*dot(normal,normalize(vec3(.9,.55,-.3))),.0,1.),6.);
      float fili=pow(.5+.5*sin(2860.*ciocca.y+421.*ciocca.z),5.);
      outgoingLight+=vec3(.235,.124,.039)*(.23+.77*fili)*riflesso*(1.-eta);
      outgoingLight+=vec3(.14,.132,.122)*fili*lato*eta*eta;
      #include <opaque_fragment>`)
   }
  }
  if(!maturo){
   if(mat.color.getHex()===0x49403b)chiari.add(mat)
   if(mat.color.getHex()===0x1e2b37)tessuti.add(mat)
  }
 })
 const giovane=new T.Color(0xe5c690).multiplyScalar(.91),adulto=new T.Color(0x49403b)
 const blu=new T.Color(0x243b5b),lana=new T.Color(0x1e2b37)
 let scorso=-1
 return (s,t,lip,yaw,pitch)=>{
  const a=s<3?.04:s<5?.71:1
  if(a!==scorso){
   scorso=eta.value=a
   const est=smooth(a/.73)
   for(const m of chiari)m.color.lerpColors(giovane,adulto,est)
   for(const m of tessuti)m.color.lerpColors(blu,lana,est)
   actor.face.scale.set(1.068-.068*a,1,1.01-.01*a)
  }
  actor.pose(t,0,lip,{yaw,pitch})
  actor.torso.rotation.x-=.078*(1.-a)
  actor.head.rotation.x+=.035*(1.-a)
  actor.head.rotation.z+=.009*cos(.94*t+.2)
 }
}

// Un'ellisse d'ombra e scaglie di lava ancorano il cespuglio al pendio.
async function vegetazione(world){
 const {creaGinestre}=await import('../ginestra/modulo.js')
 const ginestra=creaGinestre(T),suolo=new T.Group()
 world.add(ginestra.root,suolo)
 const lava=new T.TextureLoader().load('../islandese/scene/lava.webp')
 lava.colorSpace=T.SRGBColorSpace;lava.wrapS=lava.wrapT=T.MirroredRepeatWrapping
 const base=new T.PlaneGeometry(9,5.2,62,40).rotateX(-PI/2)
 const pos=base.attributes.position,uv=base.attributes.uv
 function rilievo(x,z){return .018*sin(4*x+2*z)*cos(8*z-x)+.013*cos(16*x-2*z)*sin(z*10)+.003*sin(42*z+17*x)}
 const ombre=[]
 for(let i=0;i<pos.count;i++){
  const x=pos.getX(i),z=pos.getZ(i)
  const occlusione=.19+.81*smooth(Math.hypot(x,z)/.56)
  pos.setY(i,rilievo(x,z));uv.setXY(i,x/2.14,z/2.14)
  ombre.push(occlusione,occlusione,occlusione)
 }
 base.setAttribute('color',new T.Float32BufferAttribute(ombre,3))
 base.computeVertexNormals()
 const m=new T.MeshLambertMaterial({map:lava,color:0x9f9ea1,vertexColors:true,transparent:true})
 m.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
    diffuseColor.a*=1.-smoothstep(2.65,4.30,vViewPosition.z);
    #include <opaque_fragment>`)
 }
 const piano=new T.Mesh(base,m);piano.renderOrder=-4;suolo.add(piano)
 const pietra=new T.IcosahedronGeometry(1,1)
 const p=pietra.attributes.position
 const uvRoccia=[]
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i),r=1+.18*cos(x*4+y*5)*sin(z*6)
  p.setXYZ(i,x*r,y*r,z*r);uvRoccia.push(.49*x+.24*z,.36*z-.21*y)
 }
 pietra.setAttribute('uv',new T.Float32BufferAttribute(uvRoccia,2));pietra.computeVertexNormals()
 const N=230,scaglie=new T.InstancedMesh(pietra,new T.MeshLambertMaterial({map:lava,flatShading:true}),N)
 let seme=1837
 const rnd=()=>((seme=Math.imul(seme,1664525)+1013904223>>>0)/4294967296)
 const helper=new T.Object3D(),c=new T.Color()
 for(let i=0;i<N;i++){
  const x=(rnd()-.5)*5,z=rnd()*1.9-.65,r=(.011+.103*rnd()**4)*(.4+.6*smooth(abs(x)*2.9))
  helper.position.set(x,rilievo(x,z)-.12*r,z)
  helper.scale.set(r*(.6+.75*rnd()),r*(.45+.4*rnd()),r)
  helper.rotation.set(.36*rnd()-.18,rnd()*PI,.52*rnd()-.26)
  helper.updateMatrix()
  scaglie.setMatrixAt(i,helper.matrix)
  scaglie.setColorAt(i,c.setScalar(.18+.52*rnd()))
 }
 suolo.add(scaglie)
 return {ginestra,suolo}
}

export async function mondo(canvas){
 const renderer=new T.WebGLRenderer({canvas,alpha:true,premultipliedAlpha:true,antialias:true,powerPreference:'high-performance'})
 renderer.setClearColor(0,0)
 const world=new T.Scene(),cam=new T.PerspectiveCamera(35,1,.035,36),aim=new T.Vector3()
 const hemi=new T.HemisphereLight(),sole=new T.DirectionalLight(),viso=new T.DirectionalLight(),riflesso=new T.DirectionalLight()
 world.add(hemi,sole,viso,riflesso)
 const [primo,ultimo]=await Promise.all([window.creaGiovane(T),window.creaMaturo(T)])
 world.add(primo.root,ultimo.root)
 const poseG=ritratto(primo,false),poseM=ritratto(ultimo,true)
 let ants,rami,loading
 function loadActors(){
  if(!loading)loading=Promise.all([
   import('../ginestra/formiche.js').then(m=>{ants=m.creaFormiche(T)}).catch(e=>console.warn('Formicaio',e)),
   vegetazione(world).then(o=>{rami=o;rami.suolo.visible=rami.ginestra.root.visible=false}).catch(e=>console.warn('Ginestra',e))
  ])
  return loading
 }
 let w=0,h=0
 function size(){
  const larghezza=canvas.clientWidth||innerWidth,altezza=canvas.clientHeight||innerHeight
  if(w===larghezza&&h===altezza)return
  w=larghezza;h=altezza
  renderer.setPixelRatio(min(devicePixelRatio,1.75,Math.sqrt(1810000/(w*h))))
  renderer.setSize(w,h,false)
  cam.aspect=w/h
 }
 function luce(s){
  // La luce radente del ricordo cede il posto al sole meridiano su Pompei.
  const primo=s<3,vigilia=s===3
  hemi.color.setHex(primo?0xffefdb:0xdce9ff)
  hemi.groundColor.setHex(primo?0xd29865:0x675c54)
  hemi.intensity=primo?2.18:vigilia?1.4:1.16
  sole.color.setHex(primo?0xffbb66:vigilia?0xccd9f4:0xfff9ed)
  sole.intensity=primo?4.61:vigilia?2.73:3.26
  sole.position.set(primo?6:-4,primo?3:9,primo?-4:1.4)
  viso.position.set(primo?-4:6,primo?2:4,4)
  viso.color.setHex(primo?0xffebcf:vigilia?0xbfcce4:0xe9f3ff)
  viso.intensity=primo?1.27:vigilia?1.16:.89
  riflesso.color.setHex(primo?0xfffbf5:0xd2e5ff)
  riflesso.position.set(-2,1.8,6)
  riflesso.intensity=primo?.73:.38
 }
 function frame(s,t,view={},actor,lip=0){
  size()
  if(actor==='formiche'){
   if(!ants){loadActors();return false}
   ants.pose(t,cam.aspect);renderer.render(ants.scene,ants.camera);return true
  }
  const clock=view.clock??t,profilo=actor==='profilo',fiore=actor==='fiore',macro=actor==='petali'
  const lato=view.lato??[1,1,1,-1,-1,1,-1,1][s]??1
  const fase=sin(.212*clock),onda=cos(.335*clock),maggiore=s>=5
  const stretto=cam.aspect<1.1
  if((fiore||macro)&&!rami){loadActors();return false}
  cam.clearViewOffset()
  luce(s)
  primo.root.visible=!maggiore&&!fiore&&!macro
  ultimo.root.visible=maggiore&&!fiore&&!macro
  if(rami){
   rami.ginestra.root.visible=fiore||macro
   rami.suolo.visible=fiore
  }
  if(fiore||macro){
   const bend=sat(view.piega||0)
   rami.ginestra.root.position.set(0,fiore?-.01:0,0)
   rami.ginestra.pose(clock,bend)
   if(macro){
    cam.fov=43
    cam.position.set(.033+.016*fase,.61+.008*onda,.536+(stretto?.079:0)+.012*onda)
    aim.set(.02+.005*fase,.599,.22)
   }else{
    const dist=stretto?2.95:2.23
    cam.position.set(.19+.12*fase,.71-.17*bend,dist+.07*onda)
    aim.set(.24*bend,.485-.154*bend,-.025)
    cam.fov=37
   }
  }else if(actor==='voce'||profilo){
   const uomo=maggiore?ultimo:primo,pose=maggiore?poseM:poseG
   const fragilita=1.-s/8
   const latoCorpo=lato*(profilo?2.05:.43+.15*fragilita)
   const respiro=.024+.044*fragilita
   uomo.root.rotation.y=PI-latoCorpo+respiro*fase
   const sguardo=profilo?.22:.12
   const pitch=(profilo?-.142:-.047)+.019*sin(.733*clock)+.012*sin(2.6*clock)*lip
   const yaw=lato*sguardo+respiro*cos(.52*clock)+.012*sin(.96*clock+.2)
   pose(s,clock,profilo?0:lip,yaw,pitch)
   // Un obiettivo progressivamente più vicino, con lo stesso asse degli occhi.
   const d=(profilo?1.63:1.43-.074*s)+(.044*fragilita+.008)*onda
   aim.set(0,.023,profilo?.024:.088)
   uomo.face.localToWorld(aim)
   aim.y=.35*aim.y+.65*1.537
   cam.position.set(aim.x+.028*lato+(.018+.052*fragilita)*fase,1.54+.017*onda,d+aim.z)
   cam.fov=profilo?33:34
   const vettore=(profilo?.225:.14)*smooth((cam.aspect-.54)/.9)+.037
   cam.setViewOffset(w,h,-lato*vettore*w,(profilo?.119:.128)*h,w,h)
  }else return false
  cam.lookAt(aim);cam.updateProjectionMatrix();renderer.render(world,cam)
  return true
 }
 return {frame,loadActors}
}
