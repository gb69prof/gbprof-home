// Dal vago al vero. La linea dello sguardo rimane la stessa in tutte le età.
import * as T from '../islandese/three.module.min.js'

const {sin,cos,PI,min,max,abs}=Math
const sat=x=>min(1,max(0,x))
const smooth=x=>sat(x)**2*(3-2*sat(x))

// La tappa centrale usa il modello di Giacomo trentenne, l'ultima quello
// di Torre del Greco. Da giovane ha gli occhi chiari e la redingote più azzurra.
export function ritratto(actor,maturo){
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

