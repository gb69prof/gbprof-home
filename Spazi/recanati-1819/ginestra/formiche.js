// La ginestra. Il formicaio visto alla scala di un chicco di grano.
export function creaFormiche(T) {
  const scene = new T.Scene(), camera = new T.PerspectiveCamera(34, 1, .035, 64)
  const {sin,cos,hypot,PI,max,min,abs,exp,sqrt} = Math
  const clamp = t => max(0,min(1,t)), smooth=t=>clamp(t)**2*(3-2*clamp(t))
  const mix=(a,b,u)=>a+(b-a)*u, tau=2*PI, V=T.Vector3
  let state = 156823
  const R=()=>((state=Math.imul(state,1664525)+1013904223|0)>>>0)/4294967296
  scene.background = new T.Color(0x916032)
  const sun=new T.DirectionalLight(0xffdfb2,3.5), fill=new T.DirectionalLight(0xcedfff,.72)
  sun.position.set(-6,7,-4)
  fill.position.set(5,3,6)
  scene.add(sun,fill,new T.HemisphereLight(0xffefd7,0xac7450,1.25))

  // L’ombra proiettata dal pomo cade anche sulle formiche e sulle foglie.
  const pomoPos={value:new V(0,40,0)}, focus={value:4}
  function luce(material,ground=false) {
    material.onBeforeCompile=shader=>{
      shader.uniforms.pomo=pomoPos
      shader.uniforms.fuoco=focus
      shader.vertexShader='varying vec3 luogo;\n'+shader.vertexShader.replace('#include <project_vertex>',`
        vec4 posto=vec4(transformed,1.);
        #ifdef USE_INSTANCING
          posto=instanceMatrix*posto;
        #endif
        luogo=(modelMatrix*posto).xyz;
        #include <project_vertex>`)
      shader.fragmentShader='varying vec3 luogo; uniform vec3 pomo; uniform float fuoco;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
        vec2 s=luogo.xz+luogo.y*vec2(.86,.57);
        float s1=sin(s.x*2.1+s.y*.63+sin(s.y*3.))+cos(s.y*2.83-s.x*.76+sin(s.x));
        float sole=mix(.45,1.06,smoothstep(-1.65,-.44,s1+.63*sin(5.*s.x+4.*s.y)+.7));
        vec3 d=pomo-luogo;
        vec3 r=normalize(vec3(-6.,7.,-4.));
        float pace=max(dot(d,r),0.);
        float penombra=.08+.086*pace;
        float ombra=smoothstep(1.27-penombra,1.27+penombra,length(d-pace*r));
        sole*=mix(1.,mix(.28,1.,ombra),1.-smoothstep(6.,13.,pace));
        sole*=.23+.77*smoothstep(1.07,2.21,length(d));
        sole*=.16+.84*smoothstep(.55,1.19,length(d.xz)+1.4*max(0.,d.y-1.21));
        float velatura=smoothstep(.92,7.,vViewPosition.z-fuoco);
        outgoingLight=mix(outgoingLight*sole,vec3(.19,.102,.043),velatura*.56);
        #include <opaque_fragment>`)
      if(ground) shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
        #ifdef USE_MAP
          float blur=smoothstep(.5,3.2,abs(vViewPosition.z-fuoco));
          vec3 a=texture2D(map,vMapUv,blur*3.1).rgb;
          vec3 b=texture2D(map,vMapUv*2.8+vec2(.33,.27),blur*3.1).rgb;
          diffuseColor.rgb*=mix(a,b,.34)*1.62;
        #endif`)
    }
    material.customProgramCacheKey=()=>ground?'terra': 'colonia'
    return material
  }
  // In lontananza si intravedono le fronde dell'albero, illuminate di taglio.
  const tree=new T.Mesh(new T.SphereGeometry(38,32,20),new T.ShaderMaterial({
    side:T.BackSide,depthWrite:false,
    vertexShader:`
      varying vec3 dir;
      void main(){
        dir=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      varying vec3 dir;
      float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
      float foglie(vec2 a){
        vec2 n=floor(a),f=fract(a);
        float r=hash(n);
        vec2 p=f-.5-vec2(hash(n+11.),hash(n+14.))*.42+.21;
        float d=length(p);
        return r*(1.-smoothstep(.18,.53,d));
      }
      void main(){
        vec3 v=normalize(dir);
        vec2 p=vec2(v.x,v.y);
        float t=sin(7.*p.x+cos(p.y*8.1))*cos(p.y*9.-.4);
        float g=foglie(p*5.)+.75*foglie(1.4+p*12.3)+.35*foglie(p*24.3);
        vec3 c=mix(vec3(.063,.052,.023),vec3(.28,.15,.045),.4+.38*t);
        c+=vec3(.56,.395,.11)*g*g;
        c+=vec3(.46,.29,.078)*smoothstep(.14,.62,p.y);
        c+=vec3(.83,.57,.26)*exp(-9.*dot(p+vec2(.31,-.141),p+vec2(.31,-.141)));
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`
  }))
  tree.renderOrder=12;scene.add(tree)
  const h=(x,z)=>{
    const r=hypot(x,z), q=r+.026*cos(8*x-11*z)+.013*sin(19*z+4*x)
    const base=.018*sin(6*x+3*z)*cos(5*z)+.012*sin(9*z+7*x)+.006*sin(24*x-7*z)*sin(17*z)
    return base+.77*exp(-.72*q*q)-.93*(1-smooth((q-.18)/.23))
      +.032*sin(8*x-5*z)*sin(5*x+2*z)+.14*smooth((r-2.5)/3.)*sin(1.5*x)*sin(1.1*z)
  }
  const g=new T.PlaneGeometry(2,2,148,148).rotateX(-PI/2)
  const pos=g.attributes.position,uv=g.attributes.uv,cols=[]
  const axis=x=>x*(2.35+3*x*x+10*x**10)
  const tint = new T.Color(), ashes = new T.Color(0x70675e)
  for(let i=0;i<pos.count;i++){
    const x=axis(pos.getX(i)), z=axis(pos.getZ(i)), y=h(x,z), r=hypot(x,z)
    pos.setXYZ(i,x,y+smooth((r-7.5)/6.)*(.55+.51*sin(x*.72+.31*z)+.39*cos(x*1.4-z)),z);uv.setXY(i,x*.29,z*.29)
    const v=(.01+.97*smooth((r-.23)/.21))*(.75+.24*sin(x*2.1+z*3.)+.21*R())
    tint.setHex(0xaeada4).lerp(ashes,smooth((r-1.9)/1.7)).multiplyScalar(v)
    cols.push(tint.r,tint.g,tint.b)
  }
  g.setAttribute('color',new T.Float32BufferAttribute(cols,3));g.computeVertexNormals()
  const earth=luce(new T.MeshLambertMaterial({color:0xb69674,vertexColors:true}),true)
  new T.TextureLoader().load(new URL('../islandese/scene/sabbia.webp',import.meta.url).href,tex=>{
    tex.wrapS=tex.wrapT=T.MirroredRepeatWrapping;tex.colorSpace=T.SRGBColorSpace
    tex.anisotropy=2;earth.color.setHex(0xffffff);earth.map=earth.bumpMap=tex;earth.bumpScale=.025;earth.needsUpdate=true
  })
  // Prima dell’urto lo scavo scopre l’orlo della galleria. Solo il terreno
  // attorno al foro cede. Lontano, pietre e foglie rimangono al loro posto.
  const points=[]
  for(let i=0;i<pos.count;i++){
    const r=hypot(pos.getX(i),pos.getZ(i))
    if(r<2.24)points.push([i,pos.getY(i),1-smooth((r-1.44)/.8),1-smooth((r-.17)/.22)])
  }
  function scavo(t,crush) {
    const k=.16*(1-smooth((t-1.6)/7.8))
    if(previousCrush!==crush||previousDig!==k){
      for(const [index,y,r,dig] of points)pos.setY(index,(y+k*dig)*(1-r*(1-crush)))
      pos.needsUpdate=true
      previousCrush=crush;previousDig=k
    }
  }
  let previousCrush,previousDig
  const terrain=new T.Mesh(g,earth)
  scene.add(terrain)
  const dummy=new T.Object3D()
  function batch(geom,mat,capacity,animate=true) {
    const mesh=new T.InstancedMesh(geom,mat,capacity)
    mesh.frustumCulled=false
    if(animate) mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
    mesh.count=0;scene.add(mesh)
    return mesh
  }
  const put=(mesh,c,basis)=>{
    dummy.updateMatrix()
    if(basis) dummy.matrix.premultiply(basis)
    if(c!==undefined) mesh.setColorAt(mesh.count,tint.set(c))
    mesh.setMatrixAt(mesh.count++,dummy.matrix)
  }
  function gradient(stops){
    const c=document.createElement('canvas');c.width=c.height=96
    const ctx=c.getContext('2d'), f=ctx.createRadialGradient(48,48,0,48,48,48)
    for(const [k,a] of stops)f.addColorStop(k,'rgba(255,255,255,'+a+')')
    ctx.fillStyle=f;ctx.fillRect(0,0,96,96)
    return new T.CanvasTexture(c)
  }
  const soft=gradient([[0,1],[.3,.76],[.68,.21],[1,0]])
  const shade=new T.MeshBasicMaterial({color:0x1d0e06,map:soft,opacity:.75,transparent:true,depthWrite:false})
  const flat=new T.PlaneGeometry(1,1).rotateX(-PI/2)
  const crumbs=batch(new T.IcosahedronGeometry(1,0),luce(new T.MeshLambertMaterial({flatShading:true})),2170,false)
  const marks=batch(flat,shade,2170,false)
  const bedrock=[]
  for(let j=0;j<2170;j++){
    const a=tau*R(), r=j<900?.30+1.48*R():1.+5*R(), x=r*cos(a), z=r*sin(a)
    const f=(.006+.031*R()**3)*(1+smooth((r-1.8)/2.5)*3.6)
    const c=R(), base=h(x,z)
    if(r<2.24)bedrock.push([j,base,1-smooth((r-1.44)/.8)])
    dummy.position.set(x,base+.2*f,z);dummy.scale.set(f*(.7+R()),f*.86,f)
    dummy.rotation.set(R(),a,R())
    put(crumbs,c<.15?0x5a3e2b:c<.42?0x977056:c<.8?0xae7a4a:0xd6a16d)
    dummy.position.set(x+.36*f,base+.004,z+.28*f);dummy.scale.set(4.5*f,1,3.5*f)
    dummy.rotation.set(0,0,0);put(marks)
  }
  // Steli d’erba secca e fili ancora verdi ai margini.
  const pts=[], colors=[], idx=[]
  for(let i=0;i<250;i++){
    const a=tau*R(),r=3.45+6.6*R(),x=r*cos(a),z=r*sin(a)
    if(z>1.8 && abs(x)<3.9)continue
    const y=h(x,z)-.18, l=(.82+1.38*R()+smooth((r-4.)/4.)*(1.2+4*R()))*(1-.9*smooth((z-1.2)/1.3))
    for(let j=0;j<8;j++){
      const b=a+tau*R(),f=R(),height=l*(.07+f*f),dx=cos(b),dz=sin(b),width=.025+.072*R()
      const color=new T.Color(R()<.54?0xc9963c:0x838039).multiplyScalar(.55+R()*.8)
      let k=pts.length/3
      for(let s=0;s<=5;s++){
        const u=s/5, widthAtU=width*(1-u*u), out=.12+u*u*height*.76
        for(const sign of [-1,1]){
          pts.push(x+dx*out+sign*dz*widthAtU,y+height*u*(1.3-.52*u),z+dz*out-sign*dx*widthAtU)
          const light=.12+.84*u+.1*sign
          colors.push(color.r*light,color.g*light,color.b*light)
        }
        if(s>0){idx.push(k,k+1,k+2,k+2,k+1,k+3);k+=2}
      }
    }
  }
  const blades=new T.BufferGeometry()
  blades.setAttribute('position',new T.Float32BufferAttribute(pts,3));blades.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  blades.setIndex(idx);blades.computeVertexNormals()
  scene.add(new T.Mesh(blades,luce(new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true}))))

  // Ogni operaia si muove lungo il pendio, con due tripodi alternati e antenne mobili.
  const ants=Array.from({length:30},(_,i)=>{
    // Cinque file a distanza regolare. Chi trasporta il seme rientra,
    // chi esce dalla galleria porta il terriccio scavato.
    const lane=i%5
    return {
      theta:[2.56,1.5,.36,5.31,3.84][lane],
      off:(2.62+[0,1.16,2.11,.86,1.27][lane]+Math.floor(i/5)*1.04)%6.24,
      speed:[.455,.529,.614,.436,.515][lane],
      scale:i?.78+.21*R():1.14,
      inward:lane%2===0, cargo:!i||R()<.78,
      spin:tau*R(), lane, period:6.24,
      jump:.14+R()*.28, escape:R()*.66
    }
  })
  const shiny=luce(new T.MeshPhongMaterial({shininess:46,specular:0x78584c}))
  const body=batch(new T.SphereGeometry(1,12,8),shiny,ants.length*9)
  const legs=batch(new T.CylinderGeometry(.77,1,1,6,1,true),shiny,ants.length*29)
  const seeds=batch(new T.SphereGeometry(1,12,7),luce(new T.MeshPhongMaterial({specular:0x835737,shininess:23})),ants.length*3)
  // La proiezione segue le gobbe del terreno, anche sull'orlo della galleria.
  const shadowGeo=new T.BufferGeometry(),sp=new Float32Array(ants.length*3*9*5),su=[],si=[]
  for(let a=0;a<ants.length;a++)for(let j=0;j<=4;j++)for(let i=0;i<=8;i++) {
    const v=su.length/2
    su.push(i/8,j/4)
    if(i&&j)si.push(v-10,v-1,v,v-10,v,v-9)
  }
  shadowGeo.setAttribute('position',new T.BufferAttribute(sp,3).setUsage(T.DynamicDrawUsage))
  shadowGeo.setAttribute('uv',new T.Float32BufferAttribute(su,2));shadowGeo.setIndex(si)
  const darken=shade.clone()
  darken.opacity=.93;darken.side=T.DoubleSide;darken.forceSinglePass=true
  darken.polygonOffset=true;darken.polygonOffsetFactor=-1.6
  const shadeMesh=new T.Mesh(shadowGeo,darken)
  shadeMesh.frustumCulled=false;shadeMesh.renderOrder=1
  scene.add(shadeMesh)
  let ns=0
  function impronta(x,z,crush) {
    for(let j=-2;j<=2;j++)for(let i=-4;i<=4;i++){
      const X=x+i*.101*velocity.x+j*.087*out.x+.052
      const Z=z+i*.101*velocity.z+j*.087*out.z+.035
      const d=ns*135+((j+2)*9+i+4)*3
      sp[d]=X;sp[d+1]=h(X,Z)*crush+.003;sp[d+2]=Z
    }
    ns++
  }
  const up=new V(0,1,0),from=new V(),velocity=new V(),normal=new V(),out=new V()
  const root=new T.Matrix4()
  function blob(pool,color,x,y,z,a,b,c,bend=0) {
    dummy.position.set(x,y,z);dummy.rotation.set(0,0,bend);dummy.scale.set(a,b,c);put(pool,color,root)
  }
  function limb(color,x,y,z,X,Y,Z,w) {
    dummy.position.set((x+X)/2,(y+Y)/2,(z+Z)/2)
    from.set(X-x,Y-y,Z-z)
    dummy.scale.set(w,from.length()+w,w)
    dummy.quaternion.setFromUnitVectors(up,from.normalize())
    put(legs,color,root)
  }
  function path(a,t) {
    const s=t*a.speed+.026*sin(t*5.6+a.spin)
    const r=a.inward?(a.off-s%a.period+a.period)%a.period:(a.off+s+a.period)%a.period
    const angle=a.theta+.13*sin(r*1.4+a.lane)+.038*sin(r*1.9+a.spin)
    return {r,x:r*cos(angle),z:r*sin(angle)}
  }
  const dyn=[body,legs,seeds]
  function colonia(t,dt,compression) {
    ns=0
    for(const mesh of dyn)mesh.count=0
    for(const a of ants) {
      const tt=min(t,12.5),p=path(a,tt),n=path(a,tt+.003)
      const flight=max(0,dt-a.escape)
      const run=flight*1.16+.045*sin(12*flight)
      const lift=dt>0 && p.r<1.72?a.jump*max(0,1-((dt-.2)/.2)**2):0
      if(p.r<.135 || p.r>4.8 || (dt>.07 && p.r<1.31)) continue
      const rot=smooth(flight/.22),d=1+run/p.r
      const x=p.x*d+.13*sin(5*flight)*rot,z=p.z*d+.16*cos(7*flight)*rot
      const crush=mix(compression,1,smooth((hypot(x,z)-1.44)/.8))
      const y=h(x,z)*crush
      if(hypot(x,z)>5.3)continue
      // Base tangente al suolo e normale in corrispondenza delle zampe.
      normal.set((h(x-.09,z)-h(x+.09,z))*crush,.18,(h(x,z-.09)-h(x,z+.09))*crush).normalize()
      velocity.set((n.x-p.x)*670,0,(n.z-p.z)*670).normalize()
      velocity.lerp(from.set(p.x/p.r+.43*cos(flight*5),0,p.z/p.r-.42*sin(flight*7)),rot)
      velocity.y=-(velocity.x*normal.x+velocity.z*normal.z)/normal.y
      velocity.normalize()
      out.crossVectors(velocity,normal).normalize()
      const q=a.scale*(.3+.7*smooth((p.r-.13)/.22))
      root.makeBasis(velocity.multiplyScalar(q),normal.multiplyScalar(q),out.multiplyScalar(q))
      root.setPosition(x,y+.012+lift,z)
      const wave=(a.spin+t*(a.speed*47+4)+19*flight)
      const b=.124+.006*sin(2*wave)
      const dark=0x281813,black=0x1c1314,red=0x4c2115
      // Gastro, peziolo, torace, collo e capo.
      impronta(x,z,crush)
      blob(body,black,-.18,b+.023,0,.107,.077,.073,.17*sin(t*5+a.spin)-.14)
      blob(body,red,-.073,b-.012,0,.048,.027,.025,-.22)
      blob(body,dark,-.09,b+.004,0,.022,.028,.028)
      blob(body,red,.002,b,0,.073,.047,.044,.14)
      blob(body,red,.071,b+.021,0,.044,.048,.046)
      const nod=.008*sin(wave*.55)
      blob(body,dark,.158,b+.018+nod,0,.078,.071,.074,-.27)
      for(const j of [-1,1]){
        blob(body,0x090711,.176,b+.045+nod,j*.066,.016,.017,.012)
        const sway=.042*sin(1.4*a.spin+t*7.2+j)
        limb(dark,.195,b+.041+nod,j*.042,.28,b+.137+sway,j*.081,.0066)
        limb(dark,.28,b+.137+sway,j*.081,.393,b+.102+sway,j*(.161+.048*cos(t*6+j)),.005)
        limb(black,.211,b-.009+nod,j*.034,.262,b-.042+nod,j*.026,.011)
        limb(black,.262,b-.042+nod,j*.026,.28,b-.032+nod,j*.006,.008)
        for(let k=-1;k<=1;k++){
          const step=wave+PI*((k===0?1:0)+(j>0?1:0))
          const move=.052*sin(step),liftFoot=.046*max(0,cos(step))
          const footX=.028+.208*k+move, footZ=j*(.19+.033*(k===0))
          // Correzione dell'altezza di ciascun tarso sul pendio irregolare.
          const px=x+velocity.x*footX+out.x*footZ
          const pz=z+velocity.z*footX+out.z*footZ
          const py=y+velocity.y*footX+out.y*footZ
          const tip=liftFoot+max(-.077,min(.056,(h(px,pz)*crush-py)*normal.y/(q*q)))-.012
          const kneeX=.022+.115*k+move*.52, kneeY=b+.048+tip*.51, kneeZ=j*(.118+.021*(k===0))
          limb(red,.012+.048*k,b-.012,j*.022,kneeX,kneeY,kneeZ,.0116)
          limb(dark,kneeX,kneeY,kneeZ,footX,tip+.016,footZ,.0093)
          limb(black,footX,tip+.016,footZ,footX+k*.036+.023,tip-.006,footZ+j*.031,.0065)
        }
      }
      if(a.cargo&&(dt<.08||p.r>3.25)){
        if(a.inward){
          const s=.052*sin(wave*.57)
          blob(seeds,0xe4a842,.31,b+.024+nod,0,.121,.048,.052,.81+s)
          blob(seeds,0xffd67b,.306,b+.033+nod,.026,.118,.035,.031,.81+s)
          blob(seeds,0xf9c863,.306,b+.033+nod,-.026,.118,.035,.031,.81+s)
        } else if(p.r<1.52) {
          blob(seeds,0x996747,.29,b-.019+nod,0,.055,.048,.061,.13)
        }
      }
    }
    shadowGeo.setDrawRange(0,ns*32*6)
    shadowGeo.attributes.position.needsUpdate=true
    for(const mesh of dyn) {
      mesh.instanceMatrix.needsUpdate=true
      if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true
    }
  }

  // La terra sollevata all'urto segue traiettorie balistiche. Al suolo rimangono
  // i frammenti e la provvista di grano che il formicaio non ha più accolto.
  const dirt=Array.from({length:280},(_,i)=>{
    const angle=tau*R(),r=.28+R()*.84
    const dx=cos(angle),dz=sin(angle),x=r*dx,z=r*dz
    return {r,dx,dz,x,z,f:i<18?.068:.018+.072*R()**2,angle,initial:h(x,z),speed:2+R()*3.6,
      vy:.6+R()*4.1,delay:.072*R(),color:i<18?0xf4c576:R()<.65?0x97653e:0x694425}
  })
  const chips=batch(new T.IcosahedronGeometry(1,0),crumbs.material,dirt.length)
  const cloud=batch(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:soft,color:0xf6c789,depthWrite:false,transparent:true}),72)
  cloud.material.onBeforeCompile=s=>{
    s.vertexShader='varying float quota;\n'+s.vertexShader.replace('#include <project_vertex>',`
      quota=(modelMatrix*instanceMatrix*vec4(transformed,1.)).y;
      #include <project_vertex>`)
    s.fragmentShader='varying float quota;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
      diffuseColor.a*=smoothstep(.01,.19,quota);
      #include <opaque_fragment>`)
  }
  function crollo(dt) {
    cloud.visible=chips.visible=dt>0
    if(dt<=0)return
    chips.count=cloud.count=0
    for(const [i,o] of dirt.entries()){
      const u=max(0,dt-o.delay)
      const fall=(o.vy+sqrt(o.vy*o.vy+29*max(0,o.initial)))/14.5
      const t=min(u,fall),tr=t*o.speed
      const x=o.x+o.dx*tr,z=o.z+o.dz*tr,y=o.initial+o.vy*t-7.25*t*t
      const ground=h(x,z)*(.15+.85*smooth((hypot(x,z)-1.44)/.8))
      dummy.position.set(x,max(0,y)+o.f*.39+ground,z)
      const spin=i<18?1-smooth((t-.72*fall)/(.28*fall)):1
      dummy.rotation.set((o.angle+t*9)*spin,o.angle,t*11*spin)
      dummy.scale.set(o.f*1.27,o.f*(i<18?.5:.87),o.f*(i<18?.54:1.04))
      put(chips,o.color)
      if(i<72&&u<2.5){
        const e=o.speed*(1-exp(-u*3))*.52
        dummy.position.set(o.x+e*o.dx+u*.32,.22+o.vy*u*.14,o.z+e*o.dz)
        dummy.quaternion.copy(camera.quaternion)
        dummy.scale.setScalar(.44+o.f*6+u*1.14)
        put(cloud)
      }
    }
    cloud.material.opacity=.32*(1-smooth(dt/2.35))
    chips.instanceMatrix.needsUpdate=cloud.instanceMatrix.needsUpdate=true
    chips.instanceColor.needsUpdate=true
  }
  // Foglie cadute. La lamina ripiegata segue il terreno lungo la nervatura.
  const aPos=[],aCol=[],aInd=[],vein=new T.Color(0xfcc761)
  for (let i=0;i<43;i++) {
    const angle=tau*R(),r=2.7+R()*3.8
    const [x,z,len,dir,hue]=[
      [-2.65,-.32,1.52,.33,0xac5d23],
      [2.59,-.12,1.36,1.13,0xd29832],
      [2.08,1.38,1.07,.44,0x8d4113],
      [-3.05,.46,1.3,2.28,0xb36616],
      [-.25,-2.4,1.9,.52,0xc55b1a]
    ][i]||[r*cos(angle),r*sin(angle),.6+R()*.88,tau*R(),[0xc48823,0x954e16,0x693410][i%3]]
    if(z>1.98&&abs(x)<2.85)continue
    const nx=cos(dir),nz=sin(dir),base=aPos.length/3
    for(let j=0;j<=28;j++){
      let u=j/28
      for(let k=-3;k<=3;k++){
        const side=[-1,-.52,-.037,0,.037,.52,1][k+3]
        const width=.002+.212*max(0,sin(u*PI))**.82*(j%2?.93:1)
        let along=(u-.5)*len,across=(side*width+.072*sin(4*u))*len
        const X=x+nx*along-nz*across,Z=z+nz*along+nx*across
        const edge=abs(side),orig=h(X,Z)
        const Y=.004+max(0,orig)+(.04+.042*cos(5*u)+.11*edge**2*(.51+.42*cos(6*u+dir))+.009*R())*len
        aPos.push(X,Y,Z)
        tint.setHex(hue).lerp(vein,k===0?.64:.04+R()*.091)
        tint.multiplyScalar((.42+R()*.74)*(.7+.45*edge))
        aCol.push(tint.r,tint.g,tint.b)
        if(k>-3&&j){const b=base+j*7+k+3;aInd.push(b-8,b-7,b,b-8,b,b-1)}
      }
    }
  }
  const litter=new T.BufferGeometry()
  litter.setAttribute('position',new T.Float32BufferAttribute(aPos,3));litter.setAttribute('color',new T.Float32BufferAttribute(aCol,3))
  litter.setIndex(aInd);litter.computeVertexNormals()
  scene.add(new T.Mesh(litter,luce(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}))))
  const fruit=creaPomo(T)
  fruit.scale.setScalar(1.39)
  scene.add(fruit)
  function pose(t,aspect) {
    const dt=t-12.5,u=max(dt,0)
    const hero=path(ants[0],min(t,4.3)),pull=smooth((t-1.85)/4.95),wide=smooth((t-8.1)/4)
    const settle=smooth(u/5.9)
    const shake=.055*exp(-u*5)*smooth(u/.04)
    const x=mix(hero.x,0,pull)+.11*settle
    const y=mix(.77*exp(-.72*hero.r**2)+.088,.36,pull)+.52*wide+.17*smooth(u/.87)
    const z=mix(hero.z,0,pull)
    const pitch=.32+.38*pull-.27*wide-.16*settle
    const yaw=.95-.83*smooth(t/4.9)+.18*smooth(t/12.)-.37*settle
    const D=(2.22+.45*min(t,3)/3+2.48*pull+2.54*wide-.27*settle)*max(1,1.03/aspect)
    focus.value=D
    camera.aspect=aspect
    camera.position.set(x+D*cos(pitch)*sin(yaw)+shake*sin(89*u),y+D*sin(pitch)+shake*cos(57*u),z+D*cos(pitch)*cos(yaw))
    camera.lookAt(x,y,z);camera.updateProjectionMatrix()

    const squash=1-(1-clamp(u/.116))**2,crush=1-.85*squash
    if(previousCrush!==crush){
      for(const [i,base,k] of bedrock){
        const y=base*(1-k*(1-crush))
        crumbs.instanceMatrix.array[i*16+13]=y
        marks.instanceMatrix.array[i*16+13]=y+.004
      }
      crumbs.instanceMatrix.needsUpdate=marks.instanceMatrix.needsUpdate=true
    }
    scavo(t,crush)
    colonia(t,dt,crush)
    const bounce=.31*max(0,1-((u-.285)/.18)**2)+.056*max(0,1-((u-.551)/.085)**2)
    const roll=1-exp(-u*2.81)*cos(4.33*u)
    // Nel tratto visibile la caduta accelera verso il suolo. All’urto
    // la terra cede di 0,751 unità e assorbe quasi tutta la velocità.
    const fall=max(-1.14,min(dt,0))
    fruit.position.set(-.15+.43*roll+fall*.37,1.803-.751*squash+bounce-12.95*fall-5*fall*fall,.04+.12*roll)
    fruit.rotation.set(.21+min(dt,0)*.83+.1*roll,-.27+min(dt,0)*.66,.22-.42*roll-min(dt,0)*.74)
    fruit.visible=dt>-1.14
    pomoPos.value.copy(fruit.position)
    crollo(dt)
  }
  // Una lente macro con fuoco sul piano di lavoro. Un solo passaggio sul
  // fotogramma, senza cambiare la configurazione del renderer del viaggio.
  const frame=new T.Scene()
  const size=new T.Vector2()
  const plate=new T.WebGLRenderTarget(1,1,{
    colorSpace:T.SRGBColorSpace,minFilter:T.LinearMipmapLinearFilter,generateMipmaps:true,
    depthTexture:new T.DepthTexture(1,1,T.UnsignedIntType),samples:2
  })
  const uniforms={
    pixels:{value:1},photo:{value:plate.texture},depth:{value:plate.depthTexture},
    focus, ratio:{value:1}, closeUp:{value:0}, inizio:{value:camera.near}, fine:{value:camera.far}
  }
  const lens=new T.ShaderMaterial({
    uniforms,depthWrite:false,depthTest:false,
    vertexShader:`
      varying vec2 st;
      void main(){ st=uv; gl_Position=vec4(position.xy,0.,1.); }`,
    fragmentShader:`
      varying vec2 st;
      uniform sampler2D photo,depth;
      uniform float focus,ratio,closeUp,inizio,fine,pixels;
      void main(){
        float z=texture2D(depth,st).x;
        z=inizio*fine/(fine-z*(fine-inizio));
        float d=z-focus, radius=0.;
        if(d>0.) radius=.016*smoothstep(.6-.45*closeUp,4.8-2.9*closeUp,d);
        else radius=.010*smoothstep(1.82-1.61*closeUp,3.2-2.34*closeUp,-d);
        float level=max(0.,log2(max(1.,radius*pixels*.66)));
        vec3 color=textureLod(photo,st,level).rgb;
        if(radius*pixels>.42){
          vec2 b=radius*vec2(1./ratio,1.);
          vec2 v=vec2(.39,.66);
          for(int i=0;i<6;i++){
            v=mat2(.5,.866,-.866,.5)*v;
            color+=textureLod(photo,st+b*v,level).rgb;
          }
          color*=1./7.;
        }
        float g=dot(color,vec3(.24,.68,.08));
        color=mix(vec3(g),color,1.025);
        color*=vec3(1.045,1.012,.995);
        color+=vec3(.002,.0026,.0045);
        vec2 p=st-.5;
        color*=1.-.64*dot(p,p);
        gl_FragColor=vec4(color,1.);
        #include <colorspace_fragment>
      }`
  })
  const quad=new T.Mesh(new T.PlaneGeometry(2,2),lens)
  quad.frustumCulled=false;frame.add(quad)
  frame.onBeforeRender=renderer=>{
    const previous=renderer.getRenderTarget()
    renderer.getDrawingBufferSize(size)
    const factor=min(1,sqrt(1460000/(size.x*size.y)))
    const w=max(1,Math.floor(size.x*factor)),h=max(1,Math.floor(size.y*factor))
    if(plate.width!==w||plate.height!==h)plate.setSize(w,h)
    uniforms.pixels.value=h
    uniforms.ratio.value=camera.aspect
    uniforms.closeUp.value=1-smooth((focus.value*min(1,camera.aspect/1.03)-2.65)/3)
    renderer.setRenderTarget(plate)
    try {renderer.render(scene,camera)} finally {renderer.setRenderTarget(previous)}
  }
  return {scene:frame,camera,pose}
}

// Il pomo. Profilo asimmetrico a cinque lobi e buccia procedurale in coordinate del frutto.
function creaPomo(T) {
  const {sin,cos,PI,exp,pow,max,min}=Math, V=T.Vector3, pomo=new T.Group()
  const mesh=(g,m)=>{const o=new T.Mesh(g,m);pomo.add(o);return o}
  let stato=1871
  const rnd=()=>((stato=Math.imul(stato,1664525)+1013904223|0)>>>0)/4294967296
  const frutto=new T.SphereGeometry(1,96,64)
  const p=frutto.attributes.position,uv=frutto.attributes.uv
  let fondo=0,cima=0
  for(let i=0;i<p.count;i++){
    const a=2*PI*uv.getX(i), t=PI*(1-uv.getY(i)), r=sin(t), h=cos(t)
    const lobi=sin(5*a+.5*h)+.26*cos(3*a)+.22*sin(7*a+2*h)
    const f=.988*(1+.122*h+.062*h*h+.019*sin(2*a+.41*h)+(.012+.057*h*h)*lobi)
    const x=-r*f*cos(a)+.025*h*h,z=r*f*sin(a)
    const y=(h>0?.935*h-.38*exp(-9*r*r):.894*h+.21*exp(-14*r*r))
      +.074*r*h*h*h*lobi+.027*x*h-.017*z
    p.setXYZ(i,x,y,z)
    fondo=min(fondo,y);cima=max(cima,y)
  }
  for(let i=0;i<p.count;i++)p.setY(i,p.getY(i)*.8/(p.getY(i)>0?cima:-fondo))
  frutto.computeVertexNormals()
  // Ricongiunge i normali lungo il meridiano di chiusura e ai due poli.
  const n=frutto.attributes.normal, v=new V(), w=new V()
  for(let j=0;j<=64;j++){
    const a=j*97,b=a+96
    if(j===0||j===64){
      for(let i=a;i<=b;i++)n.setXYZ(i,0,j?-1:1,0)
    }else{
      v.fromBufferAttribute(n,a).add(w.fromBufferAttribute(n,b)).normalize()
      n.setXYZ(a,v.x,v.y,v.z);n.setXYZ(b,v.x,v.y,v.z)
    }
  }
  const dati=new Uint8Array(64*64*4)
  for(let i=0;i<dati.length;i++)dati[i]=rnd()*256
  const noise=new T.DataTexture(dati,64,64)
  noise.wrapS=noise.wrapT=T.RepeatWrapping
  noise.magFilter=T.LinearFilter;noise.minFilter=T.LinearMipmapLinearFilter
  noise.generateMipmaps=true;noise.needsUpdate=true
  const cera=new T.MeshPhongMaterial({specular:0x473d34,shininess:32})
  cera.onBeforeCompile=s=>{
    s.uniforms.uPolpa={value:noise}
    s.vertexShader='varying vec2 vPomo;\n'+s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvPomo=uv;')
    s.fragmentShader=`
      varying vec2 vPomo;
      uniform sampler2D uPolpa;
      vec4 polpa(vec2 p){return texture2D(uPolpa,p/64.0);}
    `+s.fragmentShader.replace('#include <map_fragment>',`
      vec2 q=vPomo;
      float ang=q.x*6.2831853;
      float lat=abs(q.y-.5)*2.;
      vec4 nuvola=polpa(q*vec2(9.,5.));
      vec4 chiazza=polpa(q*vec2(36.,17.));
      vec4 grana=polpa(q*vec2(192.,96.));
      vec4 pori=polpa(q*vec2(640.,320.));
      float giro=q.x+.009*(nuvola.y-.5)+.003*(chiazza.g-.5)+.0008*(grana.x-.5);
      float righe=polpa(vec2(giro*96.,q.y*7.)).z*.57+polpa(vec2(giro*256.,q.y*18.)).g*.43;
      float matura=.61+.14*sin(ang-.45)+.10*cos(ang*3.+q.y*3.)
        -.45*lat*lat+.41*(nuvola.r-.5)+.28*(chiazza.r-.5)
        +.61*(righe-.5)+.14*(grana.y-.5)+.09*(pori.w-.5);
      vec3 giallo=vec3(.92,.51,.064), arancio=vec3(.78,.081,.014), rosso=vec3(.39,.008,.005);
      vec3 buccia=mix(giallo,arancio,smoothstep(.23,.55,matura));
      buccia=mix(buccia,rosso,smoothstep(.50,.88,matura));
      // Lenticelle chiare con un piccolo alone più scuro.
      vec2 celle=q*vec2(112.,53.);
      vec4 difetto=polpa(floor(celle)+.5);
      vec2 d=fract(celle)-(.15+.70*difetto.xy);
      float dist=length(d*vec2(1.,1.31));
      float r=.036+.076*difetto.w;
      float aa=max(.012,.5*fwidth(dist));
      float punto=(1.-smoothstep(r-aa,r+aa,dist))*smoothstep(.44,.74,difetto.z);
      buccia*=1.-.16*smoothstep(.44,.74,difetto.z)*(1.-smoothstep(r,r+.09,dist));
      buccia=mix(buccia,vec3(.98,.64,.19),.68*punto);
      float fossa=smoothstep(.81,.96,lat+.085*(grana.g-.5)+.048*(pori.x-.5));
      buccia=mix(buccia,vec3(.19,.076,.016)*(.41+grana.r),fossa);
      buccia*=(.73+.22*nuvola.a+.19*grana.a+.12*pori.y)*(1.-.72*smoothstep(.81,1.,lat));
      buccia*=.55+.45*smoothstep(.07,.44,q.y);
      diffuseColor.rgb*=buccia;
    `).replace('#include <normal_fragment_maps>',`
      #include <normal_fragment_maps>
      normal=normalize(normal+.037*(pori.xyz-.5)+.047*(grana.xyz-.5)+.058*(chiazza.xyz-.5));
    `).replace('#include <emissivemap_fragment>',`
      #include <emissivemap_fragment>
      float bordo=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
      totalEmissiveRadiance+=buccia*vec3(.10,.075,.05)+bordo*vec3(.079,.040,.016);
    `)
  }
  mesh(frutto,cera)
  // Il picciolo si assottiglia e si piega in due direzioni.
  const ramo=new T.CatmullRomCurve3([
    new V(.025,.49,0),new V(.007,.70,-.014),new V(.043,.90,-.044),
    new V(.125,1.069,-.024),new V(.141,1.165,-.006)
  ])
  const gambo=new T.TubeGeometry(ramo,20,.04,9,false)
  const gp=gambo.attributes.position,tinte=[]
  for(let i=0;i<=20;i++){
    const f=i/20, asse=ramo.getPointAt(f)
    for(let j=0;j<=9;j++){
      const k=i*10+j
      v.fromBufferAttribute(gp,k).sub(asse).multiplyScalar(.99-.39*f+.15*sin(j*4.2)+.18*exp(-100*(1-f)**2)).add(asse)
      gp.setXYZ(k,v.x,v.y,v.z)
      const c=new T.Color(0x634327).multiplyScalar(.58+.48*rnd()+.34*cos(4.2*j))
      tinte.push(c.r,c.g,c.b)
    }
  }
  gambo.setAttribute('color',new T.Float32BufferAttribute(tinte,3))
  const legno=new T.MeshLambertMaterial({vertexColors:true})
  mesh(gambo,legno)
  const taglio=mesh(new T.CircleGeometry(.031,9),new T.MeshLambertMaterial({color:0xcfa878,side:T.DoubleSide}))
  taglio.position.copy(ramo.getPoint(1));taglio.quaternion.setFromUnitVectors(new V(0,0,1),ramo.getTangent(1))
  const calice=mesh(new T.SphereGeometry(.075,9,5),new T.MeshLambertMaterial({color:0x4c2a13}))
  calice.scale.y=.62;calice.position.set(.025,-.701,0)
  // Lamina ripiegata lungo la nervatura, margine seghettato, punta ingiallita.
  const pos=[],col=[],ix=[],larghezze=[-1,-.61,-.045,0,.045,.61,1]
  for(let i=0;i<=44;i++){
    const f=i/44
    const largo=.008+.169*pow(max(0,sin(PI*Math.max(0,(f-.08)/.92))),.78)*(1+.23*f)
    for(let j=0;j<7;j++){
      const u=larghezze[j],l=u*largo*(Math.abs(u)===1&&i%2?.927:1)
      const x=.095+.775*f+.049*sin(3*f)+l*(.1-.24*f)
      const y=1.017+.186*sin(f*PI*.94)-.128*f*f+.41*Math.abs(l)+(.1-.68*f)*l+.014*sin(11*f+u)
      const z=-.033+.13*sin(f*PI)+l+.018*f
      pos.push(x,y,z)
      const tinta=new T.Color(j===3?0xb8a25b:0x646720)
      tinta.lerp(new T.Color(0xb17823),max(0,(f-.64)*2.2)+.18*Math.abs(u))
      tinta.multiplyScalar(.73+.29*rnd()+.11*cos(i*1.1-u)+.08*u)
      col.push(tinta.r,tinta.g,tinta.b)
      if(i&&j){const a=7*i+j;ix.push(a-8,a-7,a,a-8,a,a-1)}
    }
  }
  const foglia=new T.BufferGeometry()
  foglia.setAttribute('position',new T.Float32BufferAttribute(pos,3));foglia.setAttribute('color',new T.Float32BufferAttribute(col,3))
  foglia.setIndex(ix);foglia.computeVertexNormals()
  mesh(foglia,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,emissive:0x211600}))
  return pomo
}
