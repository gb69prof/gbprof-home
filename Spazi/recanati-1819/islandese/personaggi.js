// Recanati, capitolo III · modelli adattati dal laboratorio del capitolo II
// Origine alla suola. Fronte -Z. Fase espressa in radianti, passo doppio 1,24 m.
(()=>{
'use strict';
const loaded=new WeakMap();
async function create(THREE,viandante){
const {BufferGeometry:nt,Float32BufferAttribute:We,Vector3:xe,Group:Rt,Vector2:Ze,MeshStandardMaterial:ln,DoubleSide:ut,Mesh:et,Color:ke,CanvasTexture:yn,RepeatWrapping:un,SRGBColorSpace:Gt,CatmullRomCurve3:rs,Matrix4:ot,Euler:hn}=THREE;
function Mi(parts){
   const out=new nt(),index=[];
   let start=0;
   for(const part of parts){
     for(const i of part.index.array)index.push(i+start);
     start+=part.getAttribute('position').count;
   }
   out.setIndex(index);
   for(const [name,attr] of Object.entries(parts[0].attributes)){
      const data=new Float32Array(start*attr.itemSize);
      let offset=0;
      for(const part of parts){const a=part.getAttribute(name).array;data.set(a,offset);offset+=a.length}
      out.setAttribute(name,new We(data,attr.itemSize));
   }
   return out;
}
if(!loaded.has(THREE)){
   let maps={};
   const loader=new THREE.TextureLoader();
   loaded.set(THREE, Promise.all(['headFront.webp','headSide.webp'].map(async(file)=>{
     const t=await loader.loadAsync('../assets/'+file);
     t.colorSpace=Gt;t.anisotropy=6;maps[file]=t;
   })).then(()=>maps).catch(e=>{loaded.delete(THREE);throw e}));
}
const maps=await loaded.get(THREE);
var As=[[-104,1147,936,.2,92,92,92,0,0],[-102,1136,931,15,90,104,69,0,0],[-98,1122,921,24,85,110,53,0,0],[-92,1100,900,32,80,114,34,0,0],[-85,1076,878,40,69,114,12,0,0],[-78,1051,853,46,51,112,-12,0,0],[-71,1025,833,50,35,112,-50,0,0],[-65,1004,814,54,24,114,-60,0,0],[-60,987,801,56,18,118,-67,0,0],[-56,972,786,57,15,118,-70,0,0],[-53,960,773,58,13,116,-72,0,0],[-51,952,767,59,12,117,-73,0,0],[-47,938,753,60,10,120,-74,0,0],[-43,923,740,61,8,121,-75,0,0],[-39,909,724,62,7,120,-76,0,0],[-34,891,705,63,6,118,-77,0,0],[-30,875,689,64,6,116,-78,2,0],[-27,864,679,64.5,5,114,-79,14,0],[-23,849,665,65,5,113,-81,21,0],[-19,832,649,65.7,5,112,-82,23,0],[-15,816,632,66,6,111,-84,22,0],[-10,796,611,67,7,110,-86,20,0],[0,758,575,68,7,109,-89,15,0],[10,719,542,68,9,108,-91,9,0],[18,686,522,67,11,107,-92,4,0],[25,659,510,66,12,107,-93,2,0],[32,631,488,65,12,109,-94,1,1],[38,606,464,65,11,113,-94,1,6],[45,578,440,65,10,115,-94,0,12],[53,545,412,65.5,10,114,-93,0,16],[64,500,369,66.2,10,111,-91,0,20],[76,451,326,66,11,108,-88,0,23],[87,406,279,65,13,102,-83,0,25],[97,365,238,64,15,95,-78,0,25],[104,337,215,63,15,90,-74,0,26],[111,300,192,62,16,94,-69,0,25],[119,242,152,61,16,96,-60,0,23],[128,176,112,60,15,92,-51,0,19],[137,121,78,59,14,85,-37,0,10],[146,67,48,42,12,66,-19,0,5],[151,46,33,24,15,44,1,0,0],[154,40,28,.1,21,21,21,0,0]],{sin:xn,cos:gi,exp:f_,abs:wo,max:ti,min:eu,PI:Gr,sqrt:db}=Math,je=(i,e)=>f_(-i*i/(e*e)),ze=(i,e,t)=>{let n=ti(0,eu(1,(t-i)/(e-i)));return n*n*(3-2*n)};function tu(i){let e=0;for(;e<As.length-2&&As[e+1][0]<i;)e++;let t=As[ti(0,e-1)],n=As[e],r=As[e+1],s=As[eu(As.length-1,e+2)],o=r[0]-n[0],a=(i-n[0])/o;return n.map((l,c)=>l+a*a*(3-2*a)*(r[c]-l)+o*a*(1-a)*((1-a)*(r[c]-t[c])/(r[0]-t[0])-a*(s[c]-l)/(s[0]-n[0])))}function nf(i,e){let[t,n,r,s,o,a,l,c,d]=e,u=xn(i),p=gi(i),f=wo(i),m=wo(u),_=ze(-103,-76,t)*ze(146,102,t),g=s+_*(4.3+3.25*je(t+53,24)),h=m*g,w=je(t-44,16),A=je(t+49,12),y=p>0?o+(a-o)*Math.pow(p,.91):o+(o-l)*p,b=ze(-47,-82,t)*ze(-104,-84,t)*ze(.7,1.92,f);y+=b*(36-o)*.34;let M=g*u+b*u*(2.8*je(t+80,17));if(p>0){let K=je(h-31,18)*je(t-24,14),ie=je(h-31,12.6)*je(t-25,6.4),oe=je(h-12,5.2)*je(t+21.6,6.4),ee=je(t+20,8.4),Se=je(h-43,10)*je(t-24,6),Y=je(h,21)*(1.9*je(t+47,3)+1.25*je(t+56,3)-1.5*je(t+51,1.65));y+=ze(0,.42,p)*((c+3*ee)*je(h,7.3+2.4*ee)+5.8*oe-1.5*je(h-10,2.9)*je(t+24,1.7)+7.3*je(h-43,19)*je(t-5,20)+5.2*je(h-47,16)*je(t-25,18)-8.6*K+4.8*ie-1.4*je(h-31,14)*je(t-33,2.4)+1.75*Se+3.6*je(h-34,22)*w+1*je(h-27,9)*je(t-19,1.7)-4.45*je(h-36,24)*je(t+49,30)-3.65*je(h-24,6)*A+Y-1.25*je(h,2.3)*je(t+36,5)+4*je(h-39,24)*je(t-70,31)+3.5*je(h-42,19)*je(t+76,12)+1.8*je(h-18,15)*je(t+70,10)-1.1*je(h-(16-(t+25)*.34),3.5)*je(t+42,14))}let N=ze(97,117,t),B=ze(.72,1.4,f)*ze(27,79,t),E=ze(1.78,2.1,f)*ze(-70,-14,t),x=ti(N,B,E),P=ti(E*(29+24*ze(-39,46,t))*ze(133,43,t),B*(16+1.04*d)*ze(148,78,t)),F=ze(64,123,t)*ze(151,117,t),W=je(t-117,15)*je(f,.85),k=x*ze(154,134,t)*(2.37*xn(i*14+1.75*xn(t*.12))+1.99*gi(i*16-t*.21)+1.45*xn(i*27-t*.22+2.8*xn(i*9+t*.07))+.64*xn(i*41+t*.38+xn(t*.18)*2.8)),X=(34+8*je(t-64,34))*ze(148,78,t)+3*je(f-1.8,.4),D=ze(.9,1.45,f)*ze(2.42,1.98,f)*ze(27,53,t)*ze(146,114,t);P+=D*(X-P),P+=5.7*je(f-1.96,.25)*je(t-41,15),P+=17.8*je(f-1.63,.24)*je(t-37,9),P-=3.55*je(f-1.34,.28)*je(t-67,26),M+=u*(P+k+F*4.3),y+=p*(x*6.2*ze(154,139,t)+k+F*1.42)-3.7*W;let j=534-16.3*je(t+19,30)-12*je(t+64,38)+10*ze(20,104,t)+M*(4.265+.15*je(t-28,26)-.17*ze(18,70,h)),pe=n-26*ze(18,104,t)*ze(148,108,t)+10*je(t+49,31);j+=M*(.27*ze(30,57,t)*ze(126,98,t)+.08*ze(87,123,t)),j-=M*(.33*ze(70,107,t)+.3*ze(108,133,t))*ze(.64,1.18,f);let me=862-3.87*y,Te=r,se=ze(-5,13,t)*ze(58,40,t);me+=se*ze(1.41,1.05,f)*ti(0,581+(f-.7)*196-me);let ge=ze(36,12,y)*ze(-45,-23,y)*ze(58,24,t)*ze(-37,-18,t);me+=(860-3.72*y-me)*ge,Te+=(621-t*3.47-Te)*ge;let _e=ze(31,11,y)*ze(-52,-25,y)*ze(-11,-26,t)*ze(-62,-48,t);Te+=(751-(t+26)*1.76-Te)*_e,me-=15*_e;let J=ze(-16,-52,t),G=ze(.69+.29*se-.24*J,1.26+.07*se-.265*J,f),H=ze(29,57,t)*ze(151,125,t),ae=ze(.58,.94,f);me+=H*ae*(735+282*(f-1)-me),t>33&&(me+=21*ze(35,48,t)*ze(1.73,1.32,f)),G*=1-.94*H*ze(1.38,1.04,f);let ce=ze(40,21,t)*ze(-48,-17,t)*ze(1.94,1.42,f);me-=ce*ti(0,me-780);let te=962+1.28*M+5*gi(.071*t)+8*xn(.061*M+.061*t),ne=305-t*1.35+13*xn(.08*M+.036*t)+11*xn(.052*M-.041*t)+6*gi(.107*M+.039*t)+64*ze(55,104,t),O=ti(ze(2.02,2.55,f)*ze(-87,-54,t),ze(1.4,2.05,f)*ze(68,114,t),ze(126,145,t));O=ti(O,ze(1.68,1.94,f)*ze(-75,-32,t)*ze(45,22,t)),O=ti(O,ze(949,1017,me)*ze(-82,-64,t)*ze(46,13,t)),t<4&&(O*=ze(-90,-66,t)),t<34&&(O=ti(O,ze(1.78,1.98,f)*ze(-72,-42,t)*ze(34,28,t)));let R=ze(18,32,t)*ze(63,47,t)*ze(1.36,1.7,f);return Te-=R*62,me+=ze(18,35,t)*ze(48,37,t)*ze(1.03,1.31,f)*ze(1.78,1.32,f)*71,O=ti(O,ze(1.76,1.95,f)*ze(-62,-26,t)*ze(43,24,t)),{
       x:true?M*(1-.185*ze(34,76,t)*ze(148,117,t)-.095*ze(18,45,t)*ze(60,40,t)*ze(68,99,Math.abs(M))):M,
       y:true?t+3.1*ze(76,112,t)-10.8*ze(110,155,t):t,
       z:true?y-(6.4*ze(82,141,t)*ze(52,104,y)+5.6*ze(51,107,t)*ze(2,-66,y)):y,
       u:j,v:pe,sx:me,sv:Te,bu:te,bv:ne,w:G,w2:O,hair:x,a:f}}function Kp(i,e,t,n){let r=new nt,s=[],o=[],a=[],l=[],c=[];for(let d=0;d<=t;d++)for(let u=0;u<=e;u++){let{x:p,y:f,z:m,u:_,v:g,sx:h,sv:w,bu:A,bv:y,w:b,w2:M}=i(u/e,d/t);if(s.push(.001*p,.001*f,.001*m),o.push(_/1086,1-g/1448),a.push(h/1448,1-w/1086,b),l.push(A/1448,1-y/1086,M),u<e&&d<t){let N=u+d*(e+1);c.push(N,N+1,N+e+1,N+1,N+e+2,N+e+1)}}r.setIndex(c);for(let[d,u,p]of[["position",s,3],["uv",o,2],["sideProj",a,3],["rearProj",l,3]])r.setAttribute(d,new We(u,p));if(r.computeVertexNormals(),n){let d=r.attributes.normal;for(let u=0;u<=t;u++){let p=u*(e+1),f=new xe().fromBufferAttribute(d,p).add(new xe().fromBufferAttribute(d,p+e)).normalize();d.setXYZ(p,f.x,f.y,f.z),d.setXYZ(p+e,f.x,f.y,f.z)}}return r}function jp(i){const maturo=!!true,voce={value:0};let e=new Rt,t=i("headFront.webp"),n=i("headSide.webp");t.anisotropy=n.anisotropy=8;let r={value:new Ze},s=new xe,o=new ln({map:t,roughness:.83,metalness:0,side:ut});o.onBeforeCompile=u=>{u.uniforms.profileMap={value:n},u.uniforms.gaze=r,u.vertexShader=`attribute vec3 sideProj,rearProj; varying vec3 vSideProj,vRearProj;
`+u.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
vSideProj=sideProj;vRearProj=rearProj;`),u.fragmentShader=`uniform sampler2D profileMap;uniform vec2 gaze; varying vec3 vSideProj,vRearProj;
`+u.fragmentShader.replace("#include <map_fragment>",`
     // Distinct limbus, pupil and corneal highlight on each curved eye surface.
     vec2 xy=vec2(vMapUv.x,1.-vMapUv.y)*vec2(1086.,1448.);
     float side=step(530.,xy.x);
     vec2 eye=xy-mix(vec2(399.,657.),vec2(666.,657.),side);
     float recess=eye.x/67.;
     float opening=(1.-smoothstep(44.,65.,abs(eye.x)))*(1.-smoothstep(13.,22.,abs(eye.y-6.*recess*recess)));
     vec2 glint=eye-gaze*vec2(.92,.86)+vec2(8.,8.);
     vec2 moved=vMapUv-gaze*opening/vec2(1086.,-1448.);
     vec3 skinFront=texture2D(map,moved,-.63).rgb,skinSide=texture2D(profileMap,vSideProj.xy,-.47).rgb;
     float iris=(1.-smoothstep(22.,28.,length(eye-gaze)))*opening*(1.-vSideProj.z);
     skinFront=mix(skinFront,skinFront*vec3(.79,.86,.95),iris);
     vec2 whirl=vRearProj.xy;
     vec3 skinBack=texture2D(profileMap,whirl,-.8).rgb;
     // Layer a second sweep to keep the grain of fine ringlets visible at the nape.
     vec2 strand=vec2(.743,.636)+vec2(.59,2.91)*(whirl.xy-vec2(.67,.78));
     strand.y=.55+.276*sin((strand.y-.55)*3.18);
     skinBack=mix(skinBack,texture2D(profileMap,strand,-.81).rgb,.42);
     skinBack*=.59;
     vec3 skin=mix(mix(skinFront,skinSide,vSideProj.z),skinBack,vRearProj.z);
     diffuseColor.rgb*=skin;`).replace("#include <opaque_fragment>",`
       float shade = dot(skin,vec3(.3,.53,.17));
       float dermis = smoothstep(.062,.205,shade);
       vec3 temporal = mix(skin * .325 + outgoingLight * .37, skin * vec3(.345,.282,.249) + outgoingLight * .61, dermis);
       outgoingLight = temporal+vec3(.9,1.,1.14)*.71*exp(-dot(glint,glint)*.123)*iris;
       #include <opaque_fragment>
     `)};if(maturo){
      const base=o.onBeforeCompile
      o.onBeforeCompile=function(shader){
        base(shader)
        shader.uniforms.flessione = voce
        shader.vertexShader='varying vec3 lineamenti;\n'+shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nlineamenti=position*1000.;')
        shader.fragmentShader='uniform float flessione; varying vec3 lineamenti;\n'+shader.fragmentShader.replace('diffuseColor.rgb*=skin;',`
          vec3 q=lineamenti;
          float lat=abs(q.x);
          float xx=lat-30.5;
          float deep=smoothstep(43.,80.,q.z)*(1.-vRearProj.z);
          float orbital=exp(-0.0025*xx*xx);
          float under=q.y-14.-.017*xx*xx;
          float tired=exp(-.009*under*under)*orbital;
          float trough=under+3.8-.105*xx;
          float trace=exp(-.25*trough*trough)*orbital;
          float socket=q.y-31.-.105*xx;
          float upper=exp(-.012*socket*socket)*orbital;
          float valley=lat-17.+.33*(q.y+25.)+.002*(q.y+24.)*(q.y+24.);
          float laugh=exp(-.052*valley*valley-.002*(q.y+39.)*(q.y+39.));
          float cheek=exp(-.005*(lat-42.)*(lat-42.)-.002*(q.y+32.)*(q.y+32.));
          float forehead=q.y-70.-.003*lat*lat-.47*sin(q.x*.34);
          float lines=sin(forehead*.65)*exp(-.0026*forehead*forehead-.0011*lat*lat);
          float brow=exp(-.04*(lat-6.)*(lat-6.)-.009*(q.y-48.)*(q.y-48.));
          float beard=(1.-smoothstep(-54.,-12.,q.y))*smoothstep(20.,32.,lat+max(0.,-.67*(q.y+58.)));
          vec3 patina=vec3(.937,.887,.835)-vec3(.196,.271,.256)*tired-vec3(.245,.275,.245)*upper-vec3(.156,.18,.165)*trace-vec3(.241)*laugh-vec3(.144,.170,.156)*cheek-vec3(.065)*lines-vec3(.177)*brow-vec3(.151,.111,.084)*beard;
          skin*=mix(vec3(1.),patina,deep);
          float templar=smoothstep(50.,71.,lat)*smoothstep(27.,64.,q.y);
          float wave=max(smoothstep(97.,118.,q.y),templar);
          float backHair=(1.-smoothstep(-2.,30.,q.z))*smoothstep(-36.,-6.,q.y);
          float air=max(wave,backHair);
          float mask=air*(1.-smoothstep(.17,.56,dot(skin,vec3(.25,.55,.20))));
          skin*=mix(vec3(1.),vec3(.45,.49,.5),mask);
          skin*=mix(vec3(1.),vec3(.58,.42,.29),iris);
          float expression=exp(-.005*(lat-27.)*(lat-27.)-.045*(q.y-44.+.06*xx)*(q.y-44.+.06*xx));
          skin*=1.-.185*expression*deep;
          float folded=exp(-.23*(q.y-13.-.008*xx*xx)*(q.y-13.-.008*xx*xx))*orbital;
          skin*=1.-.12*folded*deep;
          float corners=length(vec2((lat-49.)*.092,(q.y-24.)*.139));
          skin*=1.-.055*sin((q.y-21.)*2.+lat*.36)*exp(-corners*corners)*deep;
          float lash=exp(-.060*(q.y-28.-.004*xx*xx)*(q.y-28.-.004*xx*xx))*orbital;
          skin*=1.-.17*lash*deep;
          // The mouth is articulated on dedicated rings, including its recessed inner wall.
          float dint=(q.y+50.15)/.80+.5;
          float width=1.-smoothstep(8.,23.4,lat);
          float vowels=flessione*width;
          float aperture=smoothstep(.03,.20,vowels)*smoothstep(.0,.13,dint)*(1.-smoothstep(.87,.999,dint))*deep;
          float incisors=(1.-smoothstep(.27,.34,1.-dint))*smoothstep(.23,.82,vowels)*(1.-smoothstep(13.,18.,lat));
          float edge=.26*smoothstep(.81,.985,cos(q.x*.74));
          float tongue=.024*exp(-40.*(dint-.23)*(dint-.23))*vowels;
          vec3 cavity=vec3(.021+1.6*tongue,.004+.47*tongue,.006+.36*tongue);
          skin=mix(skin,mix(cavity,vec3(.35,.251,.189)*(1.-edge),incisors),aperture);
          diffuseColor.rgb*=skin;`)
      }
    }
    let a=new ln({map:n,roughness:.82,side:ut});a.onBeforeCompile=u=>{u.fragmentShader=u.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=diffuseColor.rgb*.27+outgoingLight*.61;
#include <opaque_fragment>`)};function l(u,p){if(p==="Padiglione"){let{uv:m,sideProj:_}=u.attributes;for(let g=0;g<_.count;g++)m.setXY(g,_.getX(g),_.getY(g))}let f=new et(u,p==="Padiglione"?a:o);f.name=p,f.castShadow=!0,f.receiveShadow=!0,e.add(f)}
    let c=159,d=Array.from({length:c+1},(u,p)=>tu(-104+258*p/c));
    if(maturo){
      const samples=[-53.2,-52.25,-51.5,-50.9,-50.55,-50.35,-50.15,-49.95,-49.75,-49.25,-48.65,-47.87,-46.8]
      d=d.filter(row=>row[0]<-53.8||row[0]>-46.1).concat(samples.map(v=>tu(v))).sort((a,b)=>a[0]-b[0])
      c=d.length-1
    }
    l(Kp((u,p)=>nf(Gr*(2*u-1),d[Math.round(p*c)]),176,c,!0),"Giacomo \xB7 volto"),e.children[0].onBeforeRender=(u,p,f)=>{f.getWorldPosition(s),e.worldToLocal(s);let m=ze(2.1,1.5,s.length())*ze(.21,.88,s.normalize().z);e.userData.reading?r.value.set(...e.userData.reading):r.value.set(ti(-18,eu(18,s.x*43))*m,ti(-3.5,eu(3.5,-s.y*29))*m)};for(let u of[1,-1])l(Kp((p,f)=>{let m=u*2*Gr*p,_=Gr*f-Gr/2,g=xn(_),h=1+31*g,w=-4.5-6.5*g+20*xn(m)*gi(_)*(1+.14*g),A=74-.31*w+12*gi(m)*gi(_)+1.2*g;if(gi(m)>0){let y=Math.hypot((w+5+6*g)/20,g);A+=gi(m)*(3.25*je(y-.8,.15)-3.8*je(y,.4)-2.9*je(w-11,6.5)*je(h,12))}return{x:u*A,y:h,z:w,u:530+u*A*4.6,v:760-4*h,sx:866-3.96*w,sv:613-h*3.68,bu:0,bv:0,w:1,w2:0}},40,28,!0),"Padiglione");if(maturo){
      const geom=e.children[0].geometry,vs=geom.attributes.position
      for(let j=0;j<vs.count;j++){
        const a=vs.getX(j),b=vs.getY(j),c=vs.getZ(j)
        if(b<-.058||b>-.044||Math.abs(a)<.022)continue
        const w=mt((Math.abs(a)-.022)*66)
        const y=b*1e3
        const angle=(j%177/176*2-1)*Gr
        const lo=nf(angle,tu(-59)),hi=nf(angle,tu(-43))
        const f=(y+59)/16
        const weight=w*mt((1-Math.abs(2*f-1))*1.56)
        vs.setXYZ(j,_t(a,.001*_t(lo.x,hi.x,f),weight),b,_t(c,.001*_t(lo.z,hi.z,f),weight))
      }
      for(let j=0;j<vs.count;j++){
        const a=vs.getX(j),b=vs.getY(j),c=vs.getZ(j)
        const x=Math.abs(a)*1e3,y=b*1e3
        const fade=mt((c-.031)*20)
        const hollow=fade*je(x-45,17)*je(y+33,23)
        const naso=fade*je(x-17+.36*(y+25),4.6)*je(y+39,13)
        const orbit=fade*je(x-32,14)*je(y-12,7)
        const nose=fade*je(x,9)*je(y+16,31)
        const chin=fade*je(x,23)*je(y+87,15)
        const temple=fade*je(x-54,18)*je(y-31,12)
        const jawedge=ze(-5,58,c*1000)*je(x-56,20)*je(y+49,25)
        const lowering=fade*je(x-21,23)*je(y-45,9)
        vs.setXYZ(j,a*(1-.065*hollow-.049*jawedge-.03*temple),b+.0014*temple-.0013*lowering-.0016*chin-.0012*nose,c-.00445*hollow-.00165*naso-.00172*orbit+.0031*nose-.0021*temple+.002*chin)
      }
      geom.computeVertexNormals()
      const opened=vs.clone()
      for(let j=0;j<opened.count;j++){
        const a=vs.getX(j),b=vs.getY(j),c=vs.getZ(j)
        const x=Math.abs(a)*1e3,y=b*1e3
        const rise=rf((y+50.55)/.80),lower=1-rise
        const skin=mt((c-.045)*.022*1e3)
        const mouth=1-mt((x-8)/15.4)
        const lip=mouth*skin
        const jaw=mt((-y-49.75)/17)*mt((c+.025)*8)*(1-mt((x-36)/27))
        const cup=4*rise*lower
        const upper=je(y+49.3,8.5)*rise
        const shift=jaw*(1-mouth)*.84+mouth*lower*skin
        const cheek=skin*mt((-y-6)/36)*mt((y+66)*.05)*je(x-27,12)
        const deltaY=.00175*upper*lip-.0084*shift-.00146*cheek
        const deltaZ=-.0025*jaw-.0031*lip*lower-.0056*cup*lip+.0013*lip*je(y+51,10)
        opened.setXYZ(j,a*(1-.025*cheek),b+deltaY,c+deltaZ)
      }
      const moved=geom.clone()
      moved.setAttribute('position',opened)
      moved.computeVertexNormals()
      geom.morphAttributes.position=[opened]
      geom.morphAttributes.normal=[moved.attributes.normal]
      e.children[0].updateMorphTargets()
      moved.dispose()
      const before=e.children[0].onBeforeRender
      e.children[0].onBeforeRender=function(...args){
        before(...args)
        voce.value=rf(Number(e.userData.voce)||0)
        this.morphTargetInfluences[0]=voce.value
      }
    }
    return e.add(d_()),e.add(p_(t)),e}function d_(){let i=217511,e=()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296,t=new nt,n=[],r=[],s=[],o=[],a=12;for(let c=0;c<392;c++){let d=(2*e()-1)*Gr,u=wo(d),p=d>0?1:-1,f=u<1.27?121:u<1.99?44:-57,m=f+e()*(146-f),_=p*(.23+.36*e()),g=e()*6.28;u<1.16&&(_=-.45);let h=u<1.16?18*e()+5:(e()-.63)*46,w=1.88+e()*4.76;c%18===0&&(w+=2.5);let A=e();for(let y=0;y<3;y++){let b=n.length/3,M=m+e()*4,N=g+e()*.45,B=1.3+e()+1.45*ze(1.27,2.2,u),E=(.104+e()*.24)*(y===0?1.6:.78)*(1+.29*ze(1.64,2.28,u)),x=new ke(2693393).lerp(new ke(7820347),.15*e()+.8*A*A),P=e()*.37;for(let F=0;F<=a;F++){let W=F/a,k=d+_*(W-.5)+.03*gi(N+4*W),X=Math.max(-60,Math.min(153.5,M+(h*(W-.5)+B*2.24*xn(N+6.8*W))*ze(155,126,M))),D=nf(k,tu(X)),re=xn(W*Gr)*(w+1.74*xn(W*5+N)+y*.5+1.92)-3,j=new xe(xn(k),.5*(X-60)/82+2.5*ze(128,155,X),gi(k)).normalize(),pe=new xe().crossVectors(j,new xe(gi(k),.33,-xn(k))).normalize().multiplyScalar(E*xn(Gr*W)),me=.55+P+.24*xn(W*6.28+N);for(let se of[-1,1])n.push((D.x+re*j.x+se*pe.x)*.001,(D.y+re*j.y+se*pe.y)*.001,(D.z+re*j.z+se*pe.z)*.001),r.push(j.x,j.y,j.z),s.push(x.r*me,x.g*me,x.b*me);let Te=b+2*F;F<a&&o.push(Te,Te+2,Te+1,Te+1,Te+2,Te+3)}}}t.setIndex(o);for(let[c,d]of[["position",n],["normal",r],["color",s]])t.setAttribute(c,new We(d,3));let l=new et(t,new ln({roughness:.92,vertexColors:!0,side:ut}));return l.name="Riccioli",true&&l.material.color.setHex(0x9d9990),l.material.onBeforeCompile=c=>{c.fragmentShader=c.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=diffuseColor.rgb*.63+outgoingLight*.235;
#include <opaque_fragment>`)},l.receiveShadow=!0,l}function p_(i){let e=new nt,t=[],n=[],r=[],s=[],o=[];function a(f,m){let _=25+(659-m)*.25;for(let A=0;A<2;A++)_+=(tu(_)[1]-m)*.25;let g=tu(_),h=Math.asin((f-534)/275),w;for(let A=0;A<4;A++)w=nf(h,g),h+=(f-w.u)/(240*gi(h));return w}let l=9,c=26;for(let f of[1,-1])for(let m=0;m<=l;m++)for(let _=0;_<=c;_++){let g=_/c*2-1,h=Math.pow(ti(0,1-g*g),.88),w=(f===1?665:395)+73*g,A=667-3*f*g,y=A-35*h-2,b=A+17*h+2,M=m/l,N=a(w,y-8+8*M),B=a(w,y-8+(b-y+8)*M),E=.31+.88*xn(Gr*M)*h;t.push(.001*N.x,.001*N.y,.001*(N.z+E)),n.push(.001*B.x,.001*B.y,.001*(B.z+E)),r.push(w/1086,1-(y-14+15*M)/1448);let x=m===l?.23:m===l-1?.58:.75;o.push(x,x,x);let P=t.length/3-1;m<l&&_<c&&s.push(P,P+c+1,P+1,P+1,P+c+1,P+c+2)}for(let f of[1,-1])for(let m=0;m<46;m++){let _=(m/45*1.83-.88)*f,g=Math.pow(ti(0,1-_*_),.88),h=(f===1?665:395)+73*_,w=667-3*f*_,A=a(h,w-35*g-2),y=a(h,w+17*g+2),b=(.65+.35*xn(m*57.73))*g,M=t.length/3;for(let N=0;N<3;N++){let B=N/2,E=.35+B*(2.4+2.1*b),x=B*(B*3.15-1.86)*b;for(let F of[-1,1]){let W=(1-B)*F*.092+f*B*(1+.8*f*_);t.push((A.x+W)*.001,(A.y+x)*.001,(A.z+E)*.001),n.push((y.x+W)*.001,(y.y+x-2*B)*.001,(y.z+E)*.001),r.push(h/1086,1-631/1448),o.push(.109,.074,.061)}let P=M+N*2;N<2&&s.push(P,P+2,P+1,P+1,P+2,P+3)}}let d=new We(t,3),u=new We(n,3);e.setIndex(s),e.setAttribute("position",u),e.computeVertexNormals(),e.setAttribute("position",d),e.setAttribute("uv",new We(r,2)),e.setAttribute("color",new We(o,3)),e.morphAttributes.position=[u];let p=new et(e,new ln({map:i,roughness:.83,vertexColors:!0,side:ut}));return p.name="Palpebre",p.receiveShadow=!0,p.material.onBeforeCompile=f=>{f.fragmentShader=f.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=min(outgoingLight,diffuseColor.rgb*.76);
#include <opaque_fragment>`)},p.onBeforeRender=()=>{let f=(clockPose+(viandante?1.66:0))%13.71,m=Math.min(wo(f-3.2),wo(f-7.8),wo(f-12.07));p.morphTargetInfluences[0]=1-ze(.017,.125,m)},p}var{sin:Fe,cos:it,abs:ki,PI:rn,sqrt:Qp,pow:To,min:iu,max:jt}=Math,Vi=rn*2,Es=(...i)=>new xe(...i),rf=i=>iu(1,jt(0,i)),mt=i=>(i=rf(i),i*i*(3-2*i)),_t=(i,e,t)=>i+(e-i)*t,La=.843;function nu(i){return e=>{let t=0;for(;t<i.length-2&&e>i[t+1][0];)t++;let n=i[t],r=i[t+1],s=i[jt(0,t-1)],o=i[iu(i.length-1,t+2)],a=r[0]-n[0],l=rf((e-n[0])/a);return n.map((c,d)=>_t(c,r[d],mt(l))+a*l*(1-l)*((1-l)*(r[d]-s[d])/(r[0]-s[0])-l*(o[d]-c)/(o[0]-n[0])))}}function e0(i=!1){let e=document.createElement("canvas"),t=e.width=e.height=512,n=e.getContext("2d"),r=n.createImageData(t,t),s=37,o=()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296;for(let l=0;l<t;l++)for(let c=0;c<t;c++){let d=4*(l*t+c),u=o()-.5,p=212+20*Fe((c+l)*rn*.5)+10*Fe(l*rn*.5)*it(c*rn*.5)+44*u+3*Fe((c*31+l*3)*Vi/t);r.data[d]=r.data[d+1]=r.data[d+2]=p,r.data[d+3]=255}if(!i)for(let l of[4,16,64]){let c=t/l,d=Float32Array.from({length:c*c},()=>o()-.5);for(let u=0;u<t;u++)for(let p=0;p<t;p++){let f=Math.floor(p/l),m=Math.floor(u/l),_=(f+1)%c,g=(m+1)%c,h=mt(p/l-f),w=mt(u/l-m),A=22*_t(_t(d[f+m*c],d[_+m*c],h),_t(d[f+g*c],d[_+g*c],h),w),y=4*(p+t*u);r.data[y]+=A,r.data[y+1]+=A,r.data[y+2]+=A}}if(n.putImageData(r,0,0),!i){n.strokeStyle="rgba(255,255,255,.29)";for(let l=0;l<3200;l++){let c=o()*512,d=o()*512,u=1.5+5*o(),p=o()*Vi;n.lineWidth=.5+o()*.71,n.beginPath(),n.moveTo(c,d),n.lineTo(c+it(p)*u,d+Fe(p)*u),n.stroke()}}if(i){n.globalCompositeOperation="multiply";for(let l=-1;l<=8;l++)for(let c=-1;c<=4;c++){n.save(),n.translate(c*128+(l&1)*64,l*64),n.beginPath(),n.moveTo(0,-62);for(let d=0;d<4;d++)n.bezierCurveTo(4,-33,22,-25,35,-21),n.bezierCurveTo(62,-14,54,0,64,0),n.rotate(rn/2);n.strokeStyle="#ad8455",n.lineWidth=4,n.stroke();for(let d=0;d<8;d++)n.rotate(rn/4),n.fillStyle=d%2?"#b48d65":"#9c7346",n.beginPath(),n.ellipse(0,-17,4,d%2?9:14,.08,0,Vi),n.fill(),n.lineWidth=2,n.beginPath(),n.ellipse(0,-17,7,d%2?12:18,.08,0,Vi),n.stroke();for(let d=0;d<8;d++)n.rotate(rn/4),n.beginPath(),n.moveTo(3,-19),n.bezierCurveTo(12,-35,18,-22,12,-17),n.bezierCurveTo(16,-24,9,-24,6,-14),n.fillStyle=d%2?"#bc9365":"#cfaa80",n.fill(),n.beginPath(),n.arc(0,-39,2.4,0,Vi),n.fill();n.restore()}}let a=new yn(e);return a.wrapS=a.wrapT=un,a.colorSpace=Gt,a.anisotropy=4,a}function t0(i,e){const adulto=!!true;let t=(se,ge=0,_e=0,J=0)=>{let G=new Rt;return se?.add(G),G.position.set(ge,_e,J),G},n=t(),r=t(n,0,La),s=t(r,0,-La),o=e0(),a=e0(!0);function l(se,ge=null,_e=.86,J=0){return new ln({map:ge,color:se,roughness:_e,metalness:J,side:ut,vertexColors:!0,bumpMap:ge,bumpScale:ge?45e-5:0})}let c=l(2043203,o,.78),d=l(3157296,o),u=l(16768935,a,.45,.12),p=l(1315610,null,.435),f=l(14919052,null,.71),m=l(16775402,o),_=l(12950112,null,.29,.56);function g(se,ge,_e,J,G,H=1,ae=1,ce=!1,te=!1){let ne=[],O=[],R=[],K=[];for(let ee=0;ee<=J;ee++)for(let Se=0;Se<=_e;Se++){let Y=Se/_e,le=ee/J,[ve,de,z,S=1,q=S,C=S]=G(Y,le);if(ne.push(ve,de,z),R.push(Y*H,le*ae),O.push(S,q,C),Se&&ee){let v=ee*(_e+1)+Se;te?K.push(v-_e-2,v,v-_e-1,v-_e-2,v-1,v):K.push(v-_e-2,v-_e-1,v,v-_e-2,v,v-1)}}let ie=new nt;ie.setIndex(K);for(let[ee,Se,Y]of[["position",ne,3],["uv",R,2],["color",O,3]])ie.setAttribute(ee,new We(Se,Y));if(ie.computeVertexNormals(),ce){let ee=ie.attributes.normal;for(let Se=0;Se<=J;Se++){let Y=Se*(_e+1),le=Y+_e,ve=Es().fromBufferAttribute(ee,Y).add(Es().fromBufferAttribute(ee,le)).normalize();for(let de of[Y,le])ee.setXYZ(de,ve.x,ve.y,ve.z)}}let oe=new et(ie,ge);return oe.castShadow=oe.receiveShadow=!0,se.add(oe),oe}function h(se,ge,_e,J=32,G=30,H=null,ae=3){let ce=nu(_e);return g(se,ge,J,G,(te,ne)=>{let O=Vi*te,[R,K,ie,oe,ee]=ce(_t(_e[0][0],_e.at(-1)[0],ne));return H?H(O,R,K,ie,oe,ee,ne):[oe+K*Fe(O),R,ee+ie*it(O)]},ae,ae,!0)}function w(se,ge,_e,J,G,H,ae,ce,te=1,ne=0,O=16){return g(se,ge,O,Math.ceil(O*.72),(R,K)=>{let ie=R*Vi,oe=(K-.5)*rn,ee=H*Fe(ie)*it(oe),Se=ae*Fe(oe);return[_e+ee*it(ne)-Se*Fe(ne),J+Se*it(ne)+ee*Fe(ne),G+ce*it(ie)*it(oe),te]},1,1,!0)}function A(se,ge,_e,J,G=.55,H=20){let ae=new rs(_e.map(ne=>Es(...ne))),ce=ae.computeFrenetFrames(H,!1),te=ae.getSpacedPoints(H);g(se,ge,6,H,(ne,O)=>{let R=Math.round(O*H),K=Vi*ne;return[...te[R].clone().addScaledVector(ce.normals[R],J*it(K)).addScaledVector(ce.binormals[R],J*Fe(K)).toArray(),G]},1,3,!0)}function y(se){let ge=new Map;for(let _e of[...se.children])if(_e.isMesh){let J=_e.material;ge.has(J)||ge.set(J,[]),ge.get(J).push(_e.geometry),se.remove(_e)}for(let[_e,J]of ge){let G=new et(Mi(J),_e);G.castShadow=G.receiveShadow=!0,se.add(G),J.forEach(H=>H.dispose())}}let b=e.children[0]?.material?.map,M=b?l(16774635,b,.76):f;b&&(M.bumpMap=null);let N=h(s,M,[[1.32,.076,.069,0,.026],[1.39,.058,.059,0,.043],[1.47,.053,.054,0,.071],[1.537,.055,.054,0,.077]],32,14,(se,ge,_e,J,G,H,ae)=>{let ce=.0015*it(6*se+4*ae)+7e-4*Fe(ae*51+Fe(se*6)),te=1.04-.31*mt((ae-.62)*2.6)-.22*jt(0,it(se))-.035*it(se*6+ae*3)-.2*mt((.45-ae)*8);return[G+(_e+ce)*Fe(se),ge,H+(J+ce)*it(se),te,te*.93,te*.88]});if(b){let{uv:se,position:ge}=N.geometry.attributes;for(let _e=0;_e<ge.count;_e++)se.setXY(_e,(539+3400*ge.getX(_e))/1086,1-(1242+1170*(1.419-ge.getY(_e)))/1448)}let B=nu([[.84,.138,.096,.004],[.89,.15,.098,.005],[.98,.126,.093,.012],[1.045,.128,.088,.011],[1.155,.146,.095,.017],[1.217,.158,.103,.016],[1.28,.164,.101,.015],[1.335,.14,.08,.017],[1.385,.055,.056,.052]]);function E(se,ge){let[,_e,J,G]=B(ge),H=.0025*Fe(102*ge+4*se)*mt((1.19-ge)*8);return[(_e+H)*Fe(se),ge,(J+H)*it(se)+G]}g(s,u,40,45,(se,ge)=>{let _e=_t(-rn,rn,se),[J,G,H]=E(_e,_t(.932,1.35,ge));return G+=(jt(0,.024-.071*ki(_e))+.012*mt((ki(_e)-.29)*4))*(1-ge)**8,H+=.0021*Fe(G*135+Fe(_e*3)*2)*jt(0,it(_e))*mt((1.16-G)*8),[J,G,H,.48+.65*jt(0,it(_e))-.17*mt((ki(_e)-.29)*7)]},4.1,2.05,!0),g(s,m,24,24,(se,ge)=>{let _e=(2*se-1)*(.04+.46*ge),J=_t(1.172,1.368,ge),[G,,H]=E(_e,J);return[G,J,H+.004+Fe(se*rn*10)*8e-4,1.18+.09*Fe(se*rn*10)-.4*ge**3]},.85,1.5);for(let se of[-1,1])g(s,u,6,25,(ge,_e)=>{let J=_t(1.17,1.31,_e),G=se*(.028+.391*_e+.117*ge),[H,,ae]=E(G,J);return[H,J,ae+.007+.005*ge,1.25-.53*ge]},.18,1.32,!1,se<0);A(s,u,[[.008,.944,.106],[.008,.985,.111],[.008,1.04,.104],[.008,1.173,.117]],.0021,.55);for(let se=0;se<6;se++){let ge=.966+se*.037;w(s,_,0,ge,E(0,ge)[2]+.006,.006,.006,.004,1,0,12)}for(let se of[-1,1]){let ge=(_e,J)=>{let G=_t(1.174,1.31,J),H=se*(.029+.376*J+_e),[ae,,ce]=E(H,G);return[ae,G,ce+.008+.005*_e/.117]};A(s,u,Array.from({length:20},(_e,J)=>ge(.012,J/19)),.0015,1.39,24),A(s,u,Array.from({length:20},(_e,J)=>ge(.105,J/19)),.0013,.47,24),g(s,u,12,3,(_e,J)=>{let[G,H,ae]=E(se*(.138+.32*_e),1.009+.009*_e+.007*J);return[G,H,ae+.006,.4+.76*J]},.26,.033,!1,se<0)}h(s,m,[[1.325,.072,.069,0,.044],[1.377,.07,.065,0,.057],[1.398,.065,.069,0,.058]],44,16,(se,ge,_e,J,G,H,ae)=>[_e*Fe(se),ge-.035*it(se)*ae**2,H+J*it(se),.78]);for(let se of[-1,1]){let ge=function(_e,J){let G=_t(.202,rn,_e),H=1-mt(_e*3.6),ae=.068-.005*_e+.008*J+.008*J*H,ce=1.374+.009*_e+(.041+.032*Fe(rn*_e)+.008*_e)*J+.007*_e**2,te=se*(ae*Fe(G)+.01*H*J),ne=.059+ae*it(G)+(.004+.03*J*J)*H;return[te,ce,ne,1.02+.33*J-.25*_e+.16*H]};g(s,m,25,13,ge,1.1,.62,!1,se<0),A(s,m,Array.from({length:25},(_e,J)=>ge(J/24,1).slice(0,3)),85e-5,1.1,24)}let x=l(adulto?0x211f20:2434347,o,adulto?.59:.37);x.bumpScale=19e-5,h(s,x,[[1.31,.069,.063,0,.054],[1.337,.091,.087,0,.052],[1.367,.083,.09,0,.054],[1.398,.084,.095,0,.055]],68,33,(se,ge,_e,J,G,H,ae)=>{let ce=ae*25+2*Fe(se*2+.9*ae)+1.47*Fe(6*se+ae*5),te=(.003*Fe(ce)+.0015*it(5*se-ae))*(1-.6*ae**3);return[(_e+te)*Fe(se),ge-.004*it(se)+8e-4*Fe(se*5+ae*4)-.002*Fe(2*se+.9),H+(J+te)*it(se),.76+.47*Fe(ce)]});for(let se of[-1,1])for(let ge=0;ge<2;ge++)g(s,x,22,20,(_e,J)=>{let G=.006+.013*J+.003*Fe(J*rn*2+ge),H=Vi*_e,ae=it(H)*G+.004*Fe(H*3+ge),ce=Fe(H)*(.007+J*.007+.003*Fe(J*11+ge))+.005*Fe(12*J+3*H);return[se*(.008+J*.049+.005*Fe(H)*J+.006*Fe(1.4*J*rn)),1.331+ae+(.009-ge*.026)*J+.003*se,.155+ce-.009*J-.009*ge,.86+.31*Fe(H*3)]},1,1,!0,se>0);w(s,x,.001,1.33,.157,.017,.019,.014,.86,.2,24);for(let se=0;se<4;se++)A(s,x,[[-.012+se*.006,1.344,.162],[-.008+se*.006,1.329,.17],[-.003+se*.006,1.312,.161]],.0028,1.35,12);let P=nu([[.442,.217,.166,-.033,.54],[.55,.213,.154,-.029,.528],[.72,.199,.152,-.013,.52],[.874,.178,.127,.001,.47],[.97,.151,.11,.008,.433],[1.04,.143,.104,.009,.424],[1.16,.167,.113,.012,.45],[1.255,.188,.113,.012,.437],[1.304,.196,.103,.008,.442],[1.332,.183,.096,.008,.5],[1.365,.136,.089,.018,.64],[1.392,.081,.077,.05,.58]]),F=(se,ge,_e)=>{let[,J,G,H,ae]=P(_e),ce=_t(ae,rn,ge),te=se*ce,ne=mt((.947-_e)*2.55),O=.0058*ne*Fe(ce*19+.6*Fe(_e*15+ce))+.011*ne*Fe(10.45*ce+1.1*_e)+.0015*Fe(ce*7+_e*56)*mt((1.3-_e)*10);O+=.0016*Fe(11*ce+Fe(_e*5))-.006*jt(0,1-ki(ce-2.09)*15)*(1-mt((_e-1.2)*9)),O+=.004*mt((_e-1.11)*9)*Fe(7*ce+3*_e),O+=.0037*Fe(_e*35+16*ce+Fe(ce*7))*mt((_e-.96)*8)*mt((1.31-_e)*12),O+=.0038*Fe((1.1-_e)*42-8*ce+Fe(_e*20))*mt((_e-.9)*8)*mt((1.24-_e)*11),O+=.0016*it(12*ce+6*_e)*mt((1.35-_e)*12),O+=.0025*jt(0,1-ki(ce-2.7)*37)*ne,O+=.0026*it(_e*69+6*ce+Fe(ce*4.7))*mt((_e-1.17)*11)*mt((1.35-_e)*21);let R=_e+(.009*Fe(ce*8)+.005*Fe(ce*3))*mt((.55-_e)*9);return[(J+O)*Fe(te)+se*.0034*ne,R,H+(G+O)*it(te),.91+13*O-.33*mt((_e-1.32)*10)-.25*To(jt(0,Fe(ce)),7)-.16*To(jt(0,-it(ce)),950)]},W=[];for(let se of[-1,1]){let ne=function(R,K,ie,oe){let ee=Array.from({length:28},(Se,Y)=>{let le=Y/27,ve=_t(.965,K,le),[de,z,S]=F(se,R+.065*Fe(le*3.08)+ie,ve);return[de,z,S-83e-5]});A(s,c,ee,oe?.0016:.0011,oe?.31:1.52,36)},ge=g(s,c,62,77,(R,K)=>F(se,R,_t(.442,1.392,K)),3.1,5,!1,se<0);W.push([se,ge]),s.remove(ge);let _e=nu([[1.081,.43,.431],[1.14,.434,.651],[1.235,.446,.882],[1.251,.452,.956],[1.263,.459,.637],[1.27,.463,.89],[1.325,.489,.802],[1.369,.62,.663]]),J=(R,K)=>{let ie=_t(1.081,1.369,K),[,oe,ee]=_e(ie),Se=_t(oe,ee,R),Y=P(ie)[4],[le,,ve]=F(se,(Se-Y)/(rn-Y),ie);return[le,ie,ve+.005+.011*Fe(R*rn*.96),1.41-.58*R]};g(s,c,20,66,J,.54,1.97,!1,se<0);let G=Array.from({length:64},(R,K)=>J(.991,K/63).slice(0,3));A(s,c,G,.0024,.55,64);let H=Array.from({length:64},(R,K)=>J(.949,K/63).slice(0,3));A(s,c,H,.0011,1.53,64);for(let R=0;R<4;R++){let K=.978+R*.051,[ie,,oe]=F(se,.101,K);w(s,p,ie,K,oe+.001,.0109,.011,.004,.54,0,12),w(s,_,ie,K,oe+.004,.009,.0096,.005,.93,0,14)}let ae=(R,K,ie,oe,ee=.0014,Se=.5)=>A(R,c,Array.from({length:18},(Y,le)=>F(se,K,_t(ie,oe,le/17)).slice(0,3)),ee,Se,24);ae(s,.67,.905,1.322,.0014,.5),ae(s,.003,.891,1.35,.0018,1.16);let[ce,,te]=F(se,.675,.966);ne(.677,1.288,0,!0),ne(.677,1.288,.008,!1),ne(.677,1.288,-.008,!1);let O=Array.from({length:25},(R,K)=>{let ie=K/24,[oe,ee,Se]=F(se,.995-.389*ie,1.347-.067*ie-.009*Fe(rn*ie));return[oe,ee,Se-.0012]});A(s,c,O,.0017,.44,28),w(s,_,ce,.966,te-.004,.009,.009,.004,.89),A(s,c,Array.from({length:12},(R,K)=>F(se,.611+.389*K/11,.962).slice(0,3)),.0021,.54),se===1&&ae(s,1,.96,1.348,.0017,.25),ae(s,.989,.96,1.348,.00115,1.57)}h(s,c,[[1.275,.108,.098,0,.022],[1.339,.11,.095,0,.028],[1.445,.095,.098,0,.049]],55,26,(se,ge,_e,J,G,H,ae)=>{let ce=.654+se*(1-.654/rn);return[_e*Fe(ce),ge-(.105*jt(0,it(ce))+.018*jt(0,-it(ce)))*ae,H+J*it(ce),.68+.37*ae]},2),h(s,d,[[.816,.074,.065,0,.003],[.858,.115,.08,0,.004],[.895,.132,.094,0,.004],[.967,.122,.087,0,.012]],42,20,(se,ge,_e,J,G,H,ae)=>[_e*Fe(se),ge,H+(J+.0018*Fe(se*12+3*ge))*it(se),.979-.06*ae+.1*Fe(13*se+ge*.9)-.22*jt(0,it(se))**200]),y(s);
    // Anatomical landmarks follow a bent thoracic spine, measured in metres.
    // Share the map across the coat, waistcoat, seams, shirt, neck and cravat.
    if(adulto){
      c.color.setHex(0x1e2b37);c.roughness=.91
      d.color.setHex(0x282728)
      u.color.setHex(0x49403b);u.roughness=.81;u.metalness=.025
      _.color.setHex(0x88755e);_.roughness=.55
      m.color.setHex(0xefe9dc)
      // Bend from the waist up without adding bulk over the shoulder blades.
      // The centre line gently inclines toward the collar, then straightens at the nape.
      const spine=nu([
        [.95, .95, .012, 0],
        [1.035,1.035,.012,.007],
        [1.128,1.127,.014,.046],
        [1.195,1.193,.018,.088],
        [1.258,1.255,.0245,.125],
        [1.302,1.298,.0305,.152],
        [1.351,1.345,.039,.187],
        [1.397,1.390,.048,.193],
        [1.456,1.447,.058,.150],
        [1.548,1.538,.068,.067],
      ])
      for(const obj of [...s.children,...W.map(row=>row[1])]){
        const geometry=obj.geometry,a=geometry.attributes.position
        for(let vertex=0;vertex<a.count;vertex++){
          const x=a.getX(vertex),y=a.getY(vertex),z=a.getZ(vertex)
          if(y<=.954)continue
          const [,cy,cz,angle]=spine(y),zz=z-.012
          const shoulder=mt((Math.abs(x)-.096)*11)*mt((y-1.159)*6.3)
          const back=mt((.032-z)*8)*mt((y-.99)*7)
          const cloth=back*Math.exp(-(((y-1.24)*8)**2))
          const y2=cy-zz*Math.sin(angle)-.007*shoulder
          const z2=cz+zz*Math.cos(angle)-.005*cloth+.012*shoulder
          a.setXYZ(vertex,x*(1-.016*shoulder),y2,z2)
        }
        geometry.computeVertexNormals()
        geometry.computeBoundingSphere()
      }
    }
    let k=W.map(([se,ge])=>{s.add(ge);let _e=ge.geometry.attributes.position;return[se,_e,_e.array.slice()]}),X=[],D=[];function re(se,ge,_e,J){let G=ge.geometry.attributes.position,H=ge.geometry.attributes.normal,ae=G.array.slice(),ce=H.array.slice(),te=new Float32Array(G.count);for(let ne=0;ne<G.count;ne++)te[ne]=mt((_e+J*.5-ae[3*ne+1])/J);return function(ne,O){let R=ne.elements,K=O.elements;for(let ie=0;ie<G.count;ie++){let oe=ie*3,ee=ae[oe],Se=ae[oe+1],Y=ae[oe+2],le=ce[oe],ve=ce[oe+1],de=ce[oe+2],z=te[ie];for(let S=0;S<3;S++){let q=_t(R[S],K[S],z),C=_t(R[S+4],K[S+4],z),v=_t(R[S+8],K[S+8],z);G.array[oe+S]=q*ee+C*Se+v*Y+_t(R[S+12],K[S+12],z),H.array[oe+S]=q*le+C*ve+v*de}}G.needsUpdate=H.needsUpdate=!0}}for(let se of[-1,1]){let _e=function(O,R,K,ie,oe,ee,Se,Y){let le=Math.sign(Fe(O))*To(ki(Fe(O)),.76);return[oe+K*le*(1+.15*it(O)),R+.006*jt(0,it(O))**8,ee+ie*Math.sign(it(O))*To(ki(it(O)),.84),Y]},ge=t(n);h(ge,p,[[0,.034,.038,0,-.038],[.004,.039,.042,0,-.038],[.021,.039,.042,0,-.037],[.025,.032,.039,0,-.037]],24,8,(...O)=>_e(...O,.42)),h(ge,p,[[.003,.042,.083,0,.103],[.009,.048,.091,0,.103],[.019,.047,.131,0,.059],[.023,.049,.136,0,.059],[.028,.047,.134,0,.059]],36,12,(...O)=>_e(...O,.58)),h(ge,p,[[.025,.046,.134,0,.059],[.04,.045,.13,0,.057],[.064,.041,.101,0,.035],[.09,.038,.073,0,.01],[.115,.032,.039,0,0],[.129,.023,.026,0,.004]],36,21,(...O)=>_e(...O,.92));for(let O=0;O<5;O++){let R=.066+.008*O,K=.134-.013*O;A(ge,p,[[-.02,R-.005,K-.012],[0,R+.002,K],[.02,R+.004,K-.012]],.00145,.83,6)}A(ge,p,Array.from({length:18},(O,R)=>{let K=R/17*rn;return[.044*it(K),.034+.027*Fe(K),.121+.023*Fe(K)]}),.0011,.44,18);for(let O=0;O<4;O++){let R=.067+.008*O,K=.136-.013*O;A(ge,p,[[.021,R-.004,K-.013],[0,R+.006,K-.003],[-.021,R+.011,K-.027]],.0015,1.28,7)}y(ge);let J=t(n),G=h(J,d,[[-.795,.055,.066,0,-.003],[-.752,.058,.069,0,-.002],[-.714,.054,.063,0,-.001],[-.573,.06,.062,0,-.005],[-.488,.061,.066,0,-.006],[-.414,.061,.067,0,.003],[-.365,.063,.067,0,.003],[-.257,.074,.081,0,0],[-.145,.078,.089,0,0],[-.055,.078,.095,0,0],[.014,.073,.09,0,0],[.055,.062,.077,0,0]],28,49,(O,R,K,ie,oe,ee,Se)=>{let Y=.0028*Fe(6*O-4*R)+9e-4*Fe(17*O+6*R);return Y+=(.0019+.0035*jt(mt((-R-.64)*9),mt((.08-ki(R+.397))*14)))*Fe(114*R+4*Fe(O*2-R*8)),Y+=.0015*Fe(R*161+5*Fe(O-R*7)),Y*=.71,[(K+Y)*Fe(O),R+.005*Fe(2*O+R*17),(ie+Y)*it(O),.96+Y*13-.19*jt(0,-it(O))-.21*To(jt(0,se*Fe(O)),70)]},3),H=re(J,G,-.399,.157);D.push({s:se,shoe:ge,pant:H});let ae=t(s),ce=t(s),te=h(ae,c,[[-.551,.045,.052,0,0],[-.548,.047,.054,0,0],[-.537,.048,.055,0,0],[-.45,.048,.057,0,0],[-.369,.051,.062,0,0],[-.294,.051,.059,0,0],[-.249,.051,.057,0,0],[-.184,.053,.063,0,0],[-.111,.059,.071,0,0],[-.039,.065,.077,0,0],[.006,.06,.069,0,0],[.029,.048,.062,0,0],[.043,.024,.037,0,0],[.047,.001,.001,0,0]],32,47,(O,R,K,ie,oe,ee,Se)=>{let Y=mt((.119-ki(R+.281))*10),le=.0015*Fe(9*O+4*R)+.0015*Fe(3*O+24*R)+.0041*Y*Fe(118*R+4*Fe(O*2+R*4))+.0015*Fe(51*R-3*O);return le*=mt((R+.55)*19)*mt((.049-R)*19),[(K+le)*Fe(O),R+.004*(1-se*Fe(O)*mt(K*17))*mt((R+.07)*8),(ie+le)*it(O),.97+16*le-.22*jt(0,-se*Fe(O))-.1*jt(0,-it(O))-.13*To(jt(0,-it(O)),40)]},2.78);te.geometry.scale(.953,.932,.955);let ne=re(ae,te,-.27,.137);h(ce,m,[[-.015,.035,.043,0,0],[-.01,.038,.046,0,0],[.029,.038,.046,0,0]],24,5),h(ce,f,[[-.121,.011,.031,0,-.003],[-.108,.018,.039,0,-.003],[-.085,.021,.043,0,-.001],[-.05,.023,.038,0,.001],[-.031,.02,.029,0,0],[.018,.025,.034,0,0]],22,15,(O,R,K,ie,oe,ee,Se)=>[K*Fe(O),R,ee+ie*it(O),.85-.3*Se**6+.061*se*Fe(O)]);for(let O=0;O<4;O++){let R=-.098+.005*jt(0,1-O),K=[.075,.087,.094,.086][O],ie=.016-O*.0016,oe=-.031+.0194*O,ee=O===0?.008:.0094;h(ce,f,[[-1,ee*.2,ee*.18,-se*.023,oe+.002],[-.95,ee*.82,ee*.86,-se*.021,oe+.001],[-.78,ee*.9,ee*.96,-se*.014,oe+.001],[-.57,ee,ee,-se*.004,oe+.001],[-.41,ee,ee,se*.001,oe],[-.17,ee*1.13,ee*1.06,se*.004,oe],[0,ee*1.1,ee*1.09,se*.004,oe]].map(([le,...ve])=>[R+le*K,...ve]),12,15,(le,ve,de,z,S,q,C)=>[S+de*Fe(le),ve,q+z*it(le),.79-.055*it(2*le)-.08*it(C*rn*8)]),w(ce,f,se*.012,R-.007,oe,.007,.013,ee*.87,.91,0,10);let Y=w(ce,f,-se*.007,R-K*.823,oe,.002,.0065,ee*.634,1.2,se*-.53,10).geometry.attributes.color;for(let le=0;le<Y.count;le++)Y.setXYZ(le,1.01,1.103,1.18);A(ce,f,[[se*.02,-.043,.61*oe],[se*.021,-.063,.815*oe],[se*.016,-.098,oe]],.0018,.955,8)}h(ce,f,[[-.131,.005,.006,-se*.023,.043],[-.121,.011,.01,-se*.021,.046],[-.099,.011,.012,-se*.018,.046],[-.08,.013,.013,-se*.014,.04],[-.059,.017,.017,-se*.01,.027],[-.046,.01,.015,-se*.003,.014]],16,16,(O,R,K,ie,oe,ee,Se)=>[oe+K*Fe(O),R,ee+ie*it(O),.83+.08*Fe(Se*rn*3)]);for(let O=0;O<3;O++)w(ce,_,se*(.041+O*4e-4),.033+.017*O,-.023,.003,.005,.005,.76,0,10);y(ce),X.push({s:se,bend:ne,hand:ce})}let j=adulto?t(s,0,1.508,.128):t(s,0,1.525,.074);j.add(e);let pe=(se,ge,_e,J,G=0)=>new ot().makeRotationFromEuler(new hn(J,0,G,"ZXY")).setPosition(se,ge,_e),me=(se,ge,_e)=>new ot().makeTranslation(se,ge,_e);function Te(se,ge,_e,J,G=0,lib=null){let H=_e*(1-G),ae=it(ge),ce=Fe(ge),te=Fe(se*1.95),ne=.011*H*ce,O=_t(La-.016*H*it(ge*2+.06)-.005*H+.001*te,.548,G);r.position.set(ne,O,0),r.rotation.set(.016+.035*H+.006*te+.119*G,-.075*ae*H+.009*Fe(se*.67),.017*ce*H-.008*Fe(se*.96),"YXZ"),j.rotation.set(-.024+.028*Fe(se*.91)-.008*Fe(2*ge)*H-.108*G,J+.039*Fe(.63*se)+.061*H*ae,-.019+.013*Fe(1.08*se)-.01*H*ce,"YXZ");
    if(adulto){
      j.rotation.x += .063+.023*H+.009*Fe(se*.74)
      j.rotation.y *= .89
      r.rotation.x += .003+.004*H
    }
    let R={};for(let{s:K,pant:ie,shoe:oe}of D){let ee=((ge/Vi+(K===1?0:.5))%1+1)%1,Se=.2976-1.24*ee,Y=.076,le=-.09*(1-mt(ee/.1));if(ee>.482){let fe=mt((ee-.482)/.118);le=.665*fe,Y+=.093*fe,Se+=.085*fe}if(ee>.6){let fe=(ee-.6)/.4;Se=-.3614+.659*mt(fe)-.496*fe*(1-fe)*(1-2*fe),Y=.169+.032*Fe(rn*fe)-.093*mt(fe),le=.665-.755*mt(fe)+.066*Fe(Vi*fe)}Y=jt(Y,.076*it(le)+.167*jt(0,Fe(le))+.075*jt(0,-Fe(le))),Y=_t(.076,Y,H),le*=H,Se=_t(_t(.026*K,Se,H),.41+.027*K,G);let ve=_t(K*(.094-.022*H+.004*H*Fe(se*.62)),K*.129,G);oe.position.set(ve,Y-.076*it(le),Se-.076*Fe(le)),oe.rotation.set(le,K*(.086-.051*H+.102*G),0,"YXZ");let de=K*.073+ne,z=.011*K*H*ae,S=ve-de,q=O-Y,C=Se-z,v=Math.atan2(-C,q),T=Qp(S*S+q*q+C*C),U=Math.acos(iu(.9996,T/_t(.769+.015*H,.805,G))),I=v-U,V=v+U,$=Math.atan2(S,q),Z=.5*T/it(U),ue=pe(de,O,z,I,$).scale(Es(1,Z/.399,1)),be=Es(0,-.399,0).applyMatrix4(ue),Me=pe(be.x,be.y,be.z,V,$).scale(Es(1,Z/.399,1)).multiply(me(0,.399,0));ie(ue,Me),R[K]=[Math.tan(-I),z]}for(let{s:K,bend:ie,hand:oe}of X){let ee=_t((adulto?.060:.071)+K*(.287*ae+.071*ce)*H*(adulto?.84:1)+.017*Fe(se*1.49+K),-.175,G),Se=_t(.084+.056*H+.01*K*ae*H,.119,G),Y=ee-_t(.311+(.038-.084*K*ae)*H,ee+1.091,G),le=pe(K*(adulto?.178:.181),adulto?1.292:1.303,adulto?.043:.015,lib?_t(ee,lib.upper,lib.hold):ee,(lib&&lib.az!=null?_t(Se,lib.az,lib.hold):Se)*K),ve=Es(0,-.27,0).applyMatrix4(le),de=pe(ve.x,ve.y,ve.z,lib?_t(Y,lib.lower,lib.hold):Y,_t(_t(-.027+.043*H,-.99,G),lib?.elbow??0,lib?.elbow!=null?lib.hold:0)*K);de.clone().multiply(me(0,-.256,0)).decompose(oe.position,oe.quaternion,oe.scale),oe.rotateY(-K*_t(.77-.39*H+.075*Fe(se*1.31+K),1.44,G)+(lib?K*(lib.roll??-.54)*lib.hold:0)),oe.rotateX(.093+G*.07+.047*H*K*ce-(lib?(lib.wrist??.535)*lib.hold:0)),oe.scale.set(.95,.914,.954),ie(le,de.multiply(me(0,.27,0)))}for(let[K,ie,oe]of k){let[ee,Se]=R[K],Y=r.rotation.y;for(let le=0;le<oe.length;le+=3){let ve=oe[le],de=oe[le+1],z=oe[le+2];if(de>.954)continue;let S=rf((.937-de)*2),q=mt(S),C=Se+Y*ve+(La-de)*r.rotation.x,v=mt((z+.092)*6),T=mt((.94-de)*9),U=_t(ee,0,mt(G))*jt(0,La-de)*(1-.25*q),I=.008*Fe(se*2.6+13*ve+15*z)+.007*ae,V=z+T*(C+U*(U>0?.38+.78*v:1.05-.81*v))+q*(I*(.21+H)-.029*H),$=ve+K*q*(.006+.009*Fe(ge*K)*H),Z=de+q*ki(U)*.18,ue=($-.075*K)/.104,be=.131-.029*S;if(ki(ue)<1){let Ne=be*Qp(1-ue*ue)+.007,Ge=C+U;V=_t(V,z>-.021?jt(V,Ge+Ne):iu(V,Ge-Ne),T)}if(G===0){ie.array[le]=$,ie.array[le+1]=Z,ie.array[le+2]=V;continue}let Me=mt((.934-de)*8),fe=mt((z+.042)*7),Pe=mt((.795-de)*3.45),Q=-.137-.207*Fe(1.87*Pe)+.012*Fe(24*ve)*Pe+.16*fe,ye=.767-.166*mt((Pe-.582)*2.34)+.007*Fe(44*ve)*Pe,Re=.067+.24*Pe,De=.941-.028*Pe+.007*Fe(4.9*Pe+12*ve),Ie=K*_t(.224+.021*Fe(15*z+6*de),.153,mt((fe-.61)*2.64)),we=_t(ve,Ie,mt((z+.145)*10)*Me),Ue=_t(z,_t(Q,Re,fe),Me),Le=_t(de,_t(ye,De,fe),Me);ie.array[le]=_t($,we,G),ie.array[le+1]=_t(Z,Le,G),ie.array[le+2]=_t(V,Ue,G)}ie.needsUpdate=!0}}return Te(0,0,0,0),{root:n,pose:Te,head:j,torso:r,chest:s,face:e}}
// Il viaggiatore. Sulla medesima struttura articolata vengono ricavati
// un secondo profilo, nuova biancheria, lana grezza, pieghe e ciocche brizzolate.
function traveller(actor){
  const {face,chest}=actor, T=THREE;
  const {abs,sin,cos,max,min,pow,sqrt,PI,exp}=Math;
  let seed=148193;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const tar=(n,a,b)=>Math.min(b,Math.max(a,n));
  actor.root.scale.set(1.118,1.036,1.036);
  face.scale.set(.982,1.032,1.025);
  const mesh=face.children[0],geom=mesh.geometry;
  mesh.name='Il viandante · volto';
  const attrs=[geom.attributes.position,...geom.morphAttributes.position];
  for(const item of attrs)for(let k=0;k<item.count;k++){
     let x=item.getX(k)*1000,y=item.getY(k)*1000,z=item.getZ(k)*1000,h=abs(x);
     const under=ze(28,80,z),lids=je(h-31,17)*je(y-26,10),ridge=je(y-39,10)*je(h-27,28);
     const nose=je(x,13)*je(y+3,28),wide=je(y+17,8)*je(x,17),small=je(x,9)*je(y+21,9);
     const chin=ze(-41,-83,y);
     item.setXYZ(k,
       x*.001*(1+.142*chin+.148*nose+.12*wide-.076*je(y-29,13)*under),
       .001*(y-(lids*2+ridge*4.1+nose*1.6+small*1.3)*under),
       .001*(z+(ridge*4.9-lids*4.1+wide*2.8+chin*5-9*nose+2.7*je(y-4,20)*je(h-42,18))*under));
  }
  geom.computeVertexNormals();
  const compiled=mesh.material.onBeforeCompile;
  mesh.material.customProgramCacheKey=()=>'voltoIslanda.15';
  mesh.material.onBeforeCompile=function(shader){
    compiled(shader);
    shader.fragmentShader=shader.fragmentShader.replace('diffuseColor.rgb*=skin;',`
       float gray=dot(skin,vec3(.23,.62,.15));
       vec3 cold=mix(skin,vec3(gray),.16)*vec3(.79,.733,.64);
       float weather=fract(sin(dot(floor(q.xy*2.+q.zz*.45), vec2(29.91,7.8)))*19127.53);
       cold*=.955+.092*weather;
       float gaunt=exp(-.006*pow(lat-31.,2.)-.014*pow(q.y-13.,2.));
       cold*=1.-.17*gaunt-.08*tired-.09*upper-.13*laugh;
       float folds=q.y-64.-.002*lat*lat+1.05*sin(q.x*.32)+.21*sin(q.x*.62);
       float foreheadMask=exp(-.0033*folds*folds-.0011*lat*lat);
       cold*=1.-.235*pow(.5+.5*sin(.93*folds),4.)*foreheadMask;
       cold*=1.-.19*max(0.,cos((q.y-24.-.32*lat)*1.5+2.75*sin(q.x*.19)))*exp(-.003*(lat-49.)*(lat-49.)-.009*(q.y-24.)*(q.y-24.));
       cold*=1.-.27*exp(-.054*(lat-7.)*(lat-7.)-.0068*(q.y-48.)*(q.y-48.));
       cold*=1.-.135*sin(.85*lat+.175*q.y)*exp(-.017*(q.y-48.)*(q.y-48.)-.006*lat*lat);
       vec3 silver=vec3(.89,.884,.83)*(.026+1.74*pow(gray,.685)+.025*weather);
       silver*=.94+.11*sin(q.x*.66+q.y*.235+q.z*.22);
       skin=mix(cold,silver,max(max(mask,vRearProj.z),smoothstep(118.,131.,q.y)));
       float bristle=max(1.-smoothstep(-80.,-60.,q.y-.55*lat),smoothstep(43.,64.,lat)*(1.-smoothstep(-34.,-18.,q.y)));
       skin=mix(skin,vec3(.054,.041,.036)*(.52+1.1*weather),bristle*smoothstep(-10.,54.,q.z)*.51);
       skin=mix(skin,vec3(.121,.182,.195),.065*iris);
       diffuseColor.rgb*=skin;`.replace('pow(lat-31.,2.)','(lat-31.)*(lat-31.)').replace('pow(q.y-13.,2.)','(q.y-13.)*(q.y-13.)'));
  };
  const hair=face.getObjectByName('Riccioli');
  hair.material.color.setHex(0xffffff);
  const hairs=hair.geometry.attributes.color;
  for(let k=0;k<hairs.count;k++){
     let h=hairs.getX(k);
     hairs.setXYZ(k,.041+h*.97,.04+h*.9,.037+h*.824);
  }
  // Le radici di ciascuna ciocca aderiscono alla vera superficie del volto.
  const pos=[],col=[],idx=[],nor=[],seg=5;
  const verts=geom.attributes.position;
  const lines=verts.count/177;
  let rlng=[];
  for(let i=0;i<lines;i++)rlng.push(verts.getY(177*i+88)*1000);
  function sample(theta,v){
    let j=0;while(j<lines-2&&rlng[j+1]<v)j++;
    const r=rf((v-rlng[j])/(rlng[j+1]-rlng[j]));
    let ix=88+theta*88/PI,iv=Math.floor(ix),d=ix-iv,k=177*j+iv;
    let xyz=[];
    for(let q of ['getX','getY','getZ'])xyz.push(1000*_t(_t(verts[q](k),verts[q](k+1),d),_t(verts[q](k+177),verts[q](k+178),d),r));
    return xyz;
  }
  for(let j=0;j<7900;j++){
    let side=rand()<.5?1:-1,angle=rand()*1.52,y=-99+rand()*95;
    const lip=j<1500;
    if(lip){angle=.497*rand();y=-41+rand()*10-9*angle+2*sin(10*angle);}
    else if(y>-67+37*angle+5*sin(4*angle) && angle<1.16)continue;
    if(!lip && angle<.43&&y>-63-7*rand())continue;
    if(!lip && angle<.75 && y>-57&&y<-40)continue;
    if(!lip && angle>=1.16&&y>-33+60*(angle-1.16))continue;
    const [bx,by,bz]=sample(angle*side,y);
    const l=rand(),w=rand(),phase=rand()*6.28,roll=rand()*1.7;
    let len=lip?5+7*l+13*angle:(17+39*l+13*rand())*(1-.43*angle)+19*ze(-56,-80,y);
    let value=(.028+.31*pow(rand(),2))*(lip?1.045:1);
    const width=.19+rand()*.43;
    let origin=pos.length/3;
    const a=sin(angle)*side,b=cos(angle);
    for(let i=0;i<=seg;i++){
      let s=i/seg;
      let bend=sin(s*5.8+phase)+sin(s*10.8+phase)*.31;
      let away=(lip?4.3+7*l:5+12*w)*(1-exp(-3.8*s))+.8+bend*(lip?.75:1.6)-.71;
      let x=bx+side*(lip?s*(8+5*w-2*angle):angle*away*.84-9*s*s*angle)+sin(phase+s*7)*(lip?.9:1.67);
      let z=bz+b*(away+(lip?-3.6*angle*s:31*s*(1-angle*.6)));
      let yy=by-len*s+.65*sin(roll+s*6.8);
      const widthK=width*(1.06-s*.96),shade=value*(.77+.23*sin(phase+s*6.1))*(.7+.38*s);
      for(let m of [-1,1]){
        pos.push(.001*(x+m*widthK*b),.001*yy,.001*(z-m*widthK*a));
        nor.push(a,-.25,b);
        col.push(shade*1.067,shade*.97,shade*.846);
      }
      const at=origin+i*2;
      if(i<seg)idx.push(at,at+2,at+1,at+1,at+2,at+3);
    }
  }
  let fleece=new nt();
  for(let [key,arr] of Object.entries({position:pos,normal:nor,color:col}))fleece.setAttribute(key,new We(arr,3));
  fleece.setIndex(idx);
  let beard=new et(fleece,new ln({vertexColors:true,side:ut,roughness:.95}));
  beard.name='Barba, ciocche singole';beard.receiveShadow=true;const jaw=new Rt();jaw.add(beard);face.add(jaw);
  const gravity={value:0};
  beard.material.onBeforeCompile=shader=>{
    shader.uniforms.dropBeard=gravity;
    shader.vertexShader='uniform float dropBeard;\n'+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
      float weight=smoothstep(.079,.157,-position.y)*dropBeard;
      transformed.z-=.053*weight;
      transformed.y-=.008*weight;
    `);
  };
  // Tessuto cucito e consumato, mantello aperto con ampie pieghe fino al ginocchio
  const shadeMap={ '1e2b37':0x533422, '282728':0x423a35,'49403b':0x6c5135,'88755e':0x624b30,'efe9dc':0xb19b78,'14131a':0x3e2a1b };
  actor.root.traverse(obj=>{
    const c=obj.material?.color,k=c?.getHexString();
    if(shadeMap[k])c.setHex(shadeMap[k]);
  });
  // Appiattisci il collo inamidato sotto la sciarpa.
  for(const obj of chest.children){
    if(!obj.isMesh || obj.material.map?.image?.width===1086)continue;
    const a=obj.geometry.attributes.position;
    for(let j=0;j<a.count;j++){
       const y=a.getY(j);
       if(y>1.333)a.setY(j,1.333+(y-1.333)*.148);
    }
  }
  for(const mesh of chest.children)if(mesh.isMesh&&[3201,2468,2662,5117,1040,9625,1584].includes(mesh.geometry.attributes.position.count))mesh.visible=false;
  for(const grp of chest.children)if(grp.isGroup&&grp!==actor.head)grp.visible=false;
  const wool=e0();
  function sheet(name,m,n,colr,fn){
    let pos=[],uv=[],inds=[],shades=[];
    for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){
      let u=j/m,v=i/n;
      let [x,y,z,tint=1]=fn(u,v,i,j);
      pos.push(x,y,z);
      shades.push(tint,tint,tint);
      uv.push(u*5,v*1.5);
      let k=(m+1)*i+j;
      if(i&&j)inds.push(k-m-2,k-m-1,k,k-m-2,k,k-1);
    }
    const g=new nt();
    g.setAttribute('position',new We(pos,3));
    g.setAttribute('color',new We(shades,3));g.setAttribute('uv',new We(uv,2));
    g.setIndex(inds);g.computeVertexNormals();
    const mat=new ln({map:wool,color:colr,bumpMap:wool,bumpScale:.002,vertexColors:true,side:ut,roughness:1});
    const mesh=new et(g,mat);
    mesh.castShadow=mesh.receiveShadow=true;mesh.name=name;chest.add(mesh);
    return mesh;
  }
  const fabric=nu([
    [.41,.364,.326,-.043],[.63,.332,.275,-.032],[.84,.306,.209,-.003],
    [1.08,.296,.19,.012],[1.236,.271,.17,.039],[1.31,.257,.158,.052],
    [1.36,.226,.139,.063],[1.391,.149,.124,.088],[1.412,.097,.107,.095]
  ]);
  const coat=sheet('Lana del mantello',124,59,0x74543c,(u,v,i,j)=>{
    const gap=-.048+.49*pow(1-v,2.22);
    const a=gap+u*(2*PI-2*gap)+.027*sin(v*5);
    let y=.41+1.002*v+(.017*sin(a*6)+.011*cos(a*11)+.028*cos(a)+.023*rand())*pow(1-v,10);
    let [,rx,rz,cz]=fabric(y);
    const k=a+.17*cos(v*3.65)+.1*sin(a*5+v*3);
    let waves=.018*cos(k*11)+.009*sin(a*27-v*2.43)+.012*sin(a*5.4+.8*sin(v*3+2*a));
    let w=waves*(1-.72*pow(v,5));
    let color=.84+w*4.8+.1*cos(a*4+v*3)+.03*sin(a*32)+.043*rand()+.16*pow(1-v,12);
    if(j<2||j>122||i<2)color*=.65;
    return [(rx+w)*sin(a),y,(rz+w)*cos(a)+cz,color];
  });
  const collar=sheet('Cappuccio ripiegato',104,41,0x674931,(u,v)=>{
    let a=u*2*PI,c=cos(a),b=sin(a),t=(v-.5)*PI;
    const fold=sin(v*22+2*b+cos(a*3))+.53*cos(v*41+sin(a*5)*2);
    const d=.028*cos(t)+.009*fold+.004*sin(a*7);
    let top=1.442+.013*cos(a*3+.7)-.05*c;
    let bot=1.30-.064*b*b-.13*max(0,-c)-.084*pow(max(0,c),3)+.01*sin(4*a);
    let y=_t(bot,top,v);
    return [(.116+.127*(1-v)+d)*b,y,(.094+.143*(1-v)+d)*c+.066,.71+.16*fold+.12*v];
  });
  // Fibula di bronzo consumato con spillo trasversale.
  const metal=new ln({color:0xa78551,roughness:.58,metalness:.57});
  const clasp=new et(new T.TorusGeometry(.022,.0037,8,34),metal);
  clasp.rotation.set(-.03,.095,.2);clasp.position.set(-.013,1.152,.224);
  const pin=new et(new T.CylinderGeometry(.0021,.0015,.066,9),metal);
  pin.rotation.z=-.93;
  clasp.add(pin);chest.add(clasp);
  const attr=coat.geometry.attributes.position;
  const rest=attr.array.slice();
  return (t,v,speak,phase)=>{
    gravity.value=Math.min(.7,Math.max(-.24,-actor.head.rotation.x));
    jaw.rotation.x=speak*.026;
    jaw.position.y=-.0021*speak;
    const flutter=sin(t*2.1),swing=sin(phase)*v;
    for(let k=0;k<rest.length;k+=3){
      let x=rest[k],y=rest[k+1],z=rest[k+2];
      if(y>1.215)continue;
      let amt=(1.22-y)**2;
      attr.array[k]=x+amt*(.014*flutter+.011*sin(x*27+t*3.5));
      attr.array[k+2]=z+amt*(.017*sin(14*x+2.6*t)+.073*swing*x-.112*v+max(z,0)*1.5*v);
    }
    attr.needsUpdate=true;
  }
}
// Riduce solo gli indici lontani, lasciando condivisi i vertici animati e gli UV.
function levels(actor){
  const parts=[];
  actor.root.traverse(obj=>{if(obj.isMesh&&obj.geometry.index&&obj.geometry.index.count>4400)parts.push(obj)});
  for(const mesh of parts){
    const g=mesh.geometry,arr=g.index.array,tri=[];
    const face=mesh.name.includes('volto'),ear=mesh.name==='Padiglione',hair=mesh.name==='Riccioli',beard=mesh.name.includes('Barba');
    if(!mesh.visible)continue;
    if(face||ear){
      const step=face?3:2,width=arr[2],N=g.attributes.position.count;
      for(let r=0;r<N-width;r+=width*step){
        let low=Math.min(N-width,r+step*width);
        for(let c=0;c<width-1;c+=step){
          let next=Math.min(width-1,c+step);
          tri.push(r+c,r+next,low+c,r+next,low+next,low+c);
        }
      }
    }else if(hair||beard){
      const rings=hair?13:6,skip=hair?3:1,jump=hair?3:4;
      for(let r=0;r<g.attributes.position.count;r+=2*rings*skip){
        for(let j=0;j<rings-1;j+=jump){
          let a=r+2*j,b=r+2*Math.min(rings-1,j+jump);
          tri.push(a,b,a+1,a+1,b,b+1);
        }
      }
    }else{
      // I tessuti riuniti per materiale possono avere più superfici parametriche.
      let k=0;
      while(k<arr.length){
        let base=arr[k],width=arr[k+5]-base,back=arr[k+1]!==base+1;
        if(width<3||width>260)break;
        const row=(width-1)*6;
        let height=0;
        while(k<arr.length&&arr[k]===base+width*height&&arr[k+5]===arr[k]+width){height++;k+=row}
        const dy=height>8?2:1,dx=width>10?2:1;
        for(let r=0;r<height;r+=dy){
          let top=base+r*width,low=base+Math.min(r+dy,height)*width;
          for(let c=0;c<width-1;c+=dx){
             let next=Math.min(width-1,c+dx);
             if(back)tri.push(top+c,low+next,top+next,top+c,low+c,low+next);
             else tri.push(top+c,top+next,low+next,top+c,low+next,low+c);
          }
        }
      }
      if(k!==arr.length)continue;
    }
    const low=new nt();
    for(const [id,data] of Object.entries(g.attributes))low.setAttribute(id,data);
    low.setIndex(tri);low.morphAttributes=g.morphAttributes;
    const proxy=new et(low,mesh.material),lod=new THREE.LOD();
    proxy.castShadow=mesh.castShadow;proxy.receiveShadow=mesh.receiveShadow;
    proxy.onBeforeRender=mesh.onBeforeRender;proxy.name=mesh.name+' · lontano';
    g.computeBoundingSphere();low.boundingSphere=g.boundingSphere.clone();
    lod.position.copy(g.boundingSphere.center);mesh.position.sub(lod.position);proxy.position.copy(mesh.position);
    mesh.parent.add(lod);lod.addLevel(mesh,0);lod.addLevel(proxy,face?1.86:2.1,.13);
  }
}
let clockPose=0;
const atlas=id=>maps[id].clone();
const face=jp(atlas);
const actor=t0(atlas,face);
const root=new THREE.Group();
actor.root.rotation.y=Math.PI;
root.add(actor.root);
root.name=viandante?'Islandese':'Giacomo Leopardi';
const extras=viandante?traveller(actor):null;
levels(actor);
function pose(t,walk=0,speech=0,options={}){
   const {yaw=0,pitch=0,phase=t*5.62}=options||{};
   const v=rf(walk),amp=rf(speech);
   clockPose=t;
   actor.pose(t+(viandante?1.83:0),phase,v,yaw,0,viandante?{upper:.11,lower:-.15,hold:.94,az:.01,elbow:-.023,wrist:.05,roll:.12}:null);
   actor.head.rotation.x+=pitch+.008*amp;
   face.userData.voce=amp;
   if(extras)extras(t,v,amp,phase);
}
pose(0);
return {root,pose,head:actor.head,torso:actor.torso,face};
}
window.creaGiacomo=T=>create(T,false);
window.creaIslandese=T=>create(T,true);
})();
