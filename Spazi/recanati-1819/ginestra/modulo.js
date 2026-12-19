// Spartium junceum. Unità in metri, ceppo all'origine, Y verticale.
const {sin,cos,PI,sqrt,max,min,abs,pow} = Math
const sat = x=>min(1,max(0,x))
const ease = x=>sat(x)**2*(3-2*sat(x))
const essenze = new WeakMap()

function costruisci(T, lontano){
  const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
  let seme=17413
  function rnd(){seme=(Math.imul(seme,1664525)+1013904223)>>>0;return seme/4294967296}
  const tra=(a,b)=>a+rnd()*(b-a)
  const raggio=(a,r=1,h=0)=>v(r*sin(a),h,r*cos(a))
  const colore=h=>new T.Color(h)
  const verde=colore(0x568f63),oro=colore(0xffcf12),ocra=colore(0xb86a06),giallo=colore(0xffec5b)
  const corteccia=colore(0x6c4f39),germoglio=colore(0x98bd5e)
  const getto=()=>({xyz:[],fine:[],arco:[],rgb:[],ind:[],fase:[],uv:[]})
  const fusto=getto(),corolla=getto()
  // Ogni sezione del ramo porta con sé gemme, foglie e fiori durante la flessione.
  function punto(g,q,offset,c,k=1,u=-1,s=0){
    const p=q.p.clone().add(offset)
    const m=offset.clone().applyAxisAngle(q.asse,.5*q.angolo).add(q.m)
    const b=offset.applyAxisAngle(q.asse,q.angolo).add(q.b)
    const scala=.929
    g.xyz.push(scala*p.x,scala*p.y,scala*p.z)
    g.fine.push(scala*b.x,scala*b.y,scala*b.z)
    m.addScaledVector(p,-.5).addScaledVector(b,-.5).multiplyScalar(4*scala)
    g.arco.push(m.x,m.y,m.z)
    g.rgb.push(c.r*k,c.g*k,c.b*k)
    g.fase.push(q.fase)
    if(g===corolla)g.uv.push(u,s)
  }
  function griglia(g,n,m,giro,funzione){
    let start=g.xyz.length/3, passo=giro?n:n+1
    for(let j=0;j<=m;j++)for(let i=0;i<passo;i++){
      funzione(i/n,j/m,i,j)
      if(j<m && i<n){
        const a=start+j*passo+i,b=start+j*passo+(i+1)%passo
        g.ind.push(a,b,a+passo,b,b+passo,a+passo)
      }
    }
  }
  function foglia(q,a,dimensione){
    const dir=raggio(a,dimensione),lato=raggio(a+PI/2,dimensione*.081)
    const h=tra(.32,1.06), curva=tra(.12,.28)
    griglia(fusto,lontano?1:2,lontano?2:4,false,(u,s)=>{
      const w=2*u-1, arco=pow(sin(PI*s),.76)
      const d=dir.clone().multiplyScalar(s).addScaledVector(lato,w*(arco+.015))
      d.y=dimensione*(s*h+arco*(curva+.04*abs(w)))
      punto(fusto,q,d,verde.clone().lerp(germoglio,.08+.5*s),(.62+.57*s)*(1-.16*w))
    })
  }
  function fiore(q,a,scala,apertura,bocciolo){
    // Lascio spazio al vessillo tra pedicello e ramo inclinato.
    if(!bocciolo){
      const stelo=Math.atan2(raggio(a).dot(q.dir),q.dir.y)
      apertura=min(apertura,(.043+.06*sin(3*a))-stelo)
    }
    const dx=raggio(a+PI/2,scala)
    const dy=raggio(a,-sin(apertura)*scala,cos(apertura)*scala)
    const dz=raggio(a,cos(apertura)*scala,sin(apertura)*scala)
    const loc=(x,y,z)=>dx.clone().multiplyScalar(x).addScaledVector(dy,y).addScaledVector(dz,z)
    const dondolo=tra(-.21,.21),luce=tra(.79,1.16)*(.71+.29*ease(q.p.y+.3*q.p.z+.14))
    const base=.19
    // Tubo calicino con il pedicello, ancora aderente alla corolla.
    griglia(fusto,lontano?3:6,lontano?1:3,true,(u,s)=>{
      const r=.035+.108*s*s
      punto(fusto,q,loc(r*cos(2*PI*u),r*sin(2*PI*u),s*.36),verde.clone().lerp(germoglio,.72*s),luce)
    })
    if(bocciolo){
      griglia(corolla,lontano?4:6,lontano?2:5,true,(u,s)=>{
        const r=.024*(1-s)+.185*pow(sin(PI*s),.82)*(1.24-.64*s)
        const w=2*PI*u
        punto(corolla,q,loc(r*cos(w)+.04*s*s,r*sin(w)+.15*s*s,.18+s*.76),germoglio.clone().lerp(oro,ease(s*1.7)),luce*(1.05+.18*cos(w*3)))
      })
      return
    }
    // Vessillo bilobato, ripiegato ai margini e solcato alla gola.
    const velluto=oro.clone().lerp(giallo,tra(.1,.61))
    griglia(corolla,lontano?4:12,lontano?2:6,false,(u,s,i)=>{
      s=sin(s*PI*.5)
      const w=2*u-1,d=abs(w),f=sin(PI*s)
      const x=w*(.046+.49*sin(s*2.08))*pow(.078+f,.18)+dondolo*s*.58
      const y=s*(.96-.12*pow(d,4)-.095*Math.exp(-w*w*42)+.24*dondolo*w)-.08*d*f
      const z=base+.12+.26*s-.31*s*s+.17*w*w*f+.08*d*s-.037*cos(2*PI*w)*s+.006*cos(6*PI*w)*s
      const k=luce*(.78+.32*s+.065*(i%2))*(1-.24*(1-s)*(1-d))
      punto(corolla,q,loc(x,y,z),ocra.clone().lerp(velluto,ease(.12+s*1.4+.19*d)),k,u,s)
    })
    // Ali laterali incavate, con margini rialzati.
    for(const segno of [-1,1]){
      griglia(corolla,lontano?1:3,lontano?2:5,false,(u,s)=>{
        const w=2*u-1,f=sin(PI*s)
        const x=segno*(.055+.153*f+.048*s+.118*w*f+.058*(1-w*w)*f)
        const y=.07*s+.18*s*s+.064*f-.112*w*(.22+f)+.032*segno
        const z=base+.66*s+.037*f*w
        const c=ocra.clone().lerp(oro,ease(.08+.92*s+.34*f-.23*w))
        punto(corolla,q,loc(x,y,z),c,luce*(.93-.16*w))
      })
    }
    // Carena stretta, arcuata e unita a prua.
    griglia(corolla,lontano?3:6,lontano?2:5,true,(u,s)=>{
      const w=u*PI*2,f=sin(PI*s),r=.02+.105*f
      const x=r*cos(w)+.056*dondolo*s
      const y=.026-.125*f+.26*s**3+r*sin(w)*1.3
      const z=base+.89*s-.038*f*sin(w)
      const c=ocra.clone().lerp(oro,ease(s+.35)).lerp(giallo,.50*s)
      punto(corolla,q,loc(x,y,z),c,luce*(1.01+.12*sin(w)))
    })
  }
  // I rami si curvano a partire dalla biforcazione, integrando le tangenti.
  // Il lato sopravvento cede meno del lato sottovento.
  function ramo(inizio,lunghezza,a,pendenza,r,tipo){
    const legno=tipo===0,sterile=tipo===2
    const n=lontano?(legno?5:7):(legno?11:17)
    const fianco=tra(-.39,.36), fase=tra(-3,3)
    const asse=v(.42,0,-.9075).normalize(),verso=raggio(a).dot(v(.9075,0,.42))
    const massimo=(legno?.42:1.91)*tra(.88,1.1)-verso*(legno?.17:.49)
    const rami=[inizio],lat=raggio(a+PI/2)
    for(let i=1;i<=n;i++){
      const s=i/n,angolo=inizio.angolo+(massimo-inizio.angolo)*pow(s,1.32)
      const incl=pendenza*(legno?.37+1.1*s:1.23-.67*s)+.104*sin(s*5+fase)
      const dir=raggio(a+fianco*sin(s*4),sin(incl),cos(incl)).multiplyScalar(lunghezza/n)
      dir.z*=.81
      const prec=rami[i-1],p=prec.p.clone().add(dir)
      const m=prec.m.clone().add(dir.clone().applyAxisAngle(asse,(angolo+prec.angolo)*.25))
      const b=prec.b.clone().add(dir.applyAxisAngle(asse,(angolo+prec.angolo)*.5))
      rami.push({p,m,b,angolo,asse,fase:inizio.fase+(fase-inizio.fase)*s})
    }
    function sezione(s){
      const t=min(n-.00001,n*s),i=Math.floor(t),k=t-i,A=rami[i],B=rami[i+1]
      return {p:A.p.clone().lerp(B.p,k),m:A.m.clone().lerp(B.m,k),b:A.b.clone().lerp(B.b,k),asse,
        dir:B.p.clone().sub(A.p),
        angolo:A.angolo+k*(B.angolo-A.angolo),fase:A.fase+k*(B.fase-A.fase)}
    }
    const c=verde.clone().lerp(germoglio,tra(.04,.44))
    griglia(fusto,lontano?3:legno?7:5,n,true,(u,s,i,j)=>{
      const q=rami[j],d=rami[min(n,j+1)].p.clone().sub(rami[max(0,j-1)].p).normalize()
      const spessore=r*(1-(legno?.67:.81)*s)*(1+.07*sin(j*4+fase))
      const radial=lat.clone().cross(d).normalize().applyAxisAngle(d,PI*2*u).multiplyScalar(spessore)
      const tono=legno?corteccia.clone().lerp(c,ease((s-.12)*1.02)):c.clone().lerp(germoglio,.42*s)
      punto(fusto,q,radial,tono,(.50+.77*ease(q.p.y*1.8))*(.89+.16*(i%2)))
    })
    if(legno)return sezione
    const m=lontano?2:Math.floor(tra(4,9))
    for(let i=0;i<m;i++)foglia(sezione(.06+((i+rnd())/m)*(sterile?.83:.47)),a+2.40*i,tra(.023,.057))
    if(sterile)return
    const infiorescenza=tra(.51,.74)
    const quanti=lontano?5:Math.floor(tra(5,10))
    const direzione=a+tra(-1.55,1.55)
    const lung=tra(.029,.042)*(lontano?1.25:1)
    for(let i=0;i<quanti;i++){
      const s=infiorescenza+(.91-infiorescenza)*(i+tra(-.14,.14))/quanti
      const az=direzione+2.4*i+tra(-.35,.35)
      const coseno=cos(az)
      fiore(sezione(s),az,lung*tra(.89,1.12)*(1+.11*coseno),tra(-.14,.55),false)
    }
    const nb=lontano?2:Math.floor(tra(3,6))
    for(let i=0;i<nb;i++)
      fiore(sezione(.91+.09*(i+1)/nb),a+2.4*i,lung*(.63-.38*i/nb),tra(.62,1.15)+.46*i/nb,true)
  }
  const num=lontano?11:18
  for(let i=0;i<num;i++){
    const a=i*2.39996+.32, corona=sqrt((i+.35)/num)
    const p=raggio(a,.058*corona,-.026)
    const radice={p,m:p,b:p,angolo:0,asse:v(0,0,-1),fase:0}
    const legno=ramo(radice,tra(.21,.36),a,.72*corona,tra(.009,.016),0)
    const fronte=cos(a)*corona
    const L=tra(.705,.827)-.144*max(0,fronte)
    const n=lontano?2:i%3===1?3:2
    for(let j=0;j<n;j++){
      const t=j/(n-1)
      ramo(legno(1-.32*t),L*(1-.17*t),a+tra(-.49,.49),.84*corona+.16*t,tra(.0039,.0056),1)
    }
    if(!lontano || i%2===0){
      ramo(legno(tra(.19,.62)),tra(.27,.63),a+tra(-.7,.7),.39+.79*corona,.0039,2)
      if(!lontano)ramo(legno(.89),tra(.34,.58),a+tra(-.84,.84),tra(.2,.95),.0024,2)
    }
  }
  function geometria(g){
    const mesh=new T.BufferGeometry()
    const attr=(d,n=3)=>new T.Float32BufferAttribute(d,n)
    mesh.setAttribute('arcoRamo',attr(g.arco))
    if(g.uv.length)mesh.setAttribute('uv',attr(g.uv,2))
    mesh.setIndex(g.ind)
    mesh.setAttribute('position',attr(g.fine))
    mesh.computeVertexNormals()
    mesh.setAttribute('nChinata',mesh.attributes.normal)
    mesh.deleteAttribute('normal')
    mesh.setAttribute('posChinata',mesh.attributes.position)
    mesh.setAttribute('position',attr(g.xyz))
    mesh.setAttribute('color',attr(g.rgb))
    mesh.setAttribute('faseRamo',attr(g.fase,1))
    mesh.computeVertexNormals()
    mesh.boundingSphere=new T.Sphere(v(.14,.40,.05),1.2)
    return mesh
  }
  return [geometria(fusto),geometria(corolla)]
}

export function creaGinestre(THREE,semplice=false){
  let cache=essenze.get(THREE)
  if(!cache){cache=[];essenze.set(THREE,cache)}
  const indice=semplice?1:0
  const forme=cache[indice]??=costruisci(THREE,semplice)
  const root=new THREE.Group(),tempo={value:0},flessione={value:0}
  root.name='Ginestra odorosa'
  forme.forEach((geo,i)=>{
    const mat=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide})
    mat.onBeforeCompile=shader=>{
      shader.uniforms.tGinestra=tempo
      shader.uniforms.piega=flessione
      shader.vertexShader=shader.vertexShader.replace('#include <common>',`
        #include <common>
        uniform float tGinestra, piega;
        attribute vec3 nChinata, posChinata, arcoRamo;
        attribute float faseRamo;
      `).replace('#include <beginnormal_vertex>',`
        #include <beginnormal_vertex>
        objectNormal=normalize(mix(normal,nChinata,piega));
      `).replace('#include <begin_vertex>',`
        #include <begin_vertex>
        float h=max(0.,position.y);
        float t=tGinestra+modelMatrix[3].x*.68-modelMatrix[3].z*.25;
        float folata=sin(1.65*t+1.8*h)+.37*sin(3.1*t-h*2.1+.6*faseRamo);
        float fruscio=sin(3.35*t+faseRamo*2.+4.*position.x);
        float brezza=h*h*(.026*folata+.011*fruscio)*(1.-piega*.9);
        // Interpolazione quadratica attraverso tre pose del ramo.
        transformed=mix(position,posChinata,piega)+arcoRamo*piega*(1.-piega);
        transformed+=vec3(brezza,-.58*position.x*brezza,.53*brezza+.008*h*h*sin(1.74*t+faseRamo)*(1.-piega));
      `)
      // Trasmissione della luce attraverso il giallo dei petali.
      if(i){
        shader.vertexShader='varying vec2 vPetalo;\n'+shader.vertexShader.replace('#include <uv_vertex>',`
          #include <uv_vertex>
          vPetalo=uv;
        `)
        shader.fragmentShader='varying vec2 vPetalo;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
          // Sottili nervature a ventaglio, attenuate oltre la distanza leggibile.
          vec2 p=vPetalo;
          float f=67.*p.x+.45*sin(48.*p.x+4.*p.y);
          float nitido=1.-smoothstep(.8,2.8,fwidth(f));
          float vena=pow(.5+.5*sin(f),7.)*nitido*smoothstep(.05,.41,p.y)*(1.-p.y);
          outgoingLight+=diffuseColor.rgb*vec3(.31,.30,.092);
          if(p.x>=0.){
            outgoingLight*=1.-vec3(.14,.26,.4)*vena;
            outgoingLight+=vec3(.068,.096,.074)*smoothstep(.87,1.,p.y);
          }
          #include <opaque_fragment>
        `)
      }
    }
    mat.customProgramCacheKey=()=> 'spartium-'+i
    const parte=new THREE.Mesh(geo,mat)
    parte.name=i?'Corolle e boccioli':'Rami e foglie'
    root.add(parte)
  })
  function pose(t,piega=0){tempo.value=t;flessione.value=sat(piega)}
  return {root,pose}
}
