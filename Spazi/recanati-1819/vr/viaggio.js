import * as T from '../islandese/three.module.min.js'
import {prepare} from './mondi.js'
import {headset} from './visore.js'
import {phone} from './stereo.js'
import {player} from './audio.js'
const $=id=>document.getElementById(id),on=(id,f)=>$(id).addEventListener('click',f),hide=(id,b)=>$(id).hidden=b
const {PI,min,max,cos,sin,hypot,atan2}=Math
const clamp=(x,a,b)=>min(b,max(a,x)),pad=k=>String(k).padStart(2,'0')
const clock=t=>Math.floor(t/60)+':'+pad(Math.floor(t%60))
const q=new URLSearchParams(location.search),canvas=$('world'),names=['Recanati','La discesa','L’Islandese','La ginestra','Epilogo']
const pics=['epilogo/scene/piazza','discesa/bruto1','islandese/scene/natura','ginestra/scene/fiore','epilogo/scene/soglia']
const storage='gbprof.recanati.vr.v1'
const s3=new T.Scene(),camera=new T.PerspectiveCamera(68,1,.049,270),rig=new T.Group()
s3.add(rig);rig.add(camera)
let data=[],index=0,choice=0,active=false,loading=false,guide=q.get('libera')!=='1',subs=true,clean=false,canXR=false
let resumeAfterMenu=false,mobile,renderer,preparing,world,vr,session,local=false,reset=false,ticket=0,restore=false,saveAt=0,saved=null,from=0
let prevTime=0,clockTime=0,message='',noteId,mouse=null,stick=null,stickX=0,stickY=0,walking=false,hideAt=0
const keys=new Set(),head=new T.Vector3(),forward=new T.Vector3(),offset=new T.Vector3(),rot=new T.Quaternion(),axis=new T.Vector3(0,1,0)
const audio=player(finish,notice)
const immersed=()=>!!session||!!mobile?.active
const curtain=new T.Mesh(new T.SphereGeometry(.3,16,10),new T.MeshBasicMaterial({side:T.BackSide,transparent:true,color:0x070d10,depthWrite:false,depthTest:false,fog:false}))
curtain.renderOrder=905;curtain.visible=false;curtain.frustumCulled=false;s3.add(curtain)
function notice(text,ms=5100){
 clearTimeout(noteId);message=text;$('toast').textContent=text;hide('toast',!text)
 if(text&&ms)noteId=setTimeout(()=>notice(''),ms)
}
function fail(e){
 console.error(e)
 const text='Non riesco a caricare la scena. Verifica la connessione e riprova.'
 if(active){loading=false;hide('loading',true);notice(text,8000)}
 else $('status').textContent=text
}
function state(){
 return {index,loading,guide,subs,clean,paused:audio.paused,muted:audio.muted,time:audio.time,cue:audio.cue,done:audio.done,message}
}
function describe(){
 $('guided').setAttribute('aria-pressed',guide);$('free').setAttribute('aria-pressed',!guide)
 const start=choice||from?'Tappa '+(choice+1)+'  ·  '+data[choice].title+(from?'  ·  '+clock(from):''):'65 tappe  ·  5 capitoli  ·  50 minuti'
 $('origin').textContent=start
 $('status').textContent=(canXR?'':'Per la VR apri questa pagina nel browser del visore. ')+(guide?'Le tappe avanzano da sole.':'Decidi tu quando passare alla tappa successiva.')
 for(const [i,b] of [...$('parts').children].entries())b.setAttribute('aria-current',data[choice].part===i+1)
}
function select(i,t=0){
 choice=i;from=t;describe()
 const u=new URL(location.href);u.searchParams.set('t',i+1);history.replaceState(null,'',u)
}
function populate(){
 for(const [p,title] of names.entries()){
  const first=data.findIndex(x=>x.part===p+1)
  const b=document.createElement('button')
  b.style.setProperty('--bg','url(../'+pics[p]+'.webp)')
  b.innerHTML='<span><small>'+['I','II','III','IV','V'][p]+' &nbsp; / &nbsp; '+data.filter(x=>x.part===p+1).length+' TAPPE</small>'+title+'</span>'
  b.onclick=()=>select(first);$('parts').append(b)
 }
 for(const [i,s] of data.entries()){
  if(i===0||s.part!==data[i-1].part){
   const h=document.createElement('h3');h.textContent=names[s.part-1];$('stops').append(h)
  }
  const b=document.createElement('button')
  b.innerHTML='<span>'+pad(i+1)+'</span>'+s.title+'<small>'+clock(s.duration)+'</small>'
  b.dataset.i=i
  b.onclick=()=>{restore=false;$('directory').close();if(active)go(i);else select(i)}
  $('stops').append(b)
 }
 try{saved=JSON.parse(localStorage.getItem(storage))}catch{}
 if(saved&&data[saved.index]&&isFinite(saved.time)){
  $('resume').textContent='Riprendi · '+pad(saved.index+1)
  hide('resume',false)
 }
 choice=clamp(Math.trunc(+q.get('t'))||1,1,data.length)-1
}
function save(){
 if(!active||loading||!world||!data[index])return
 saved={index,time:audio.done?0:Math.max(0,audio.time-.45)}
 try{localStorage.setItem(storage,JSON.stringify(saved))}catch{}
 $('resume').textContent='Riprendi · '+pad(index+1);hide('resume',false)
}
function directory(){
 restore=active&&!audio.paused;audio.pause()
 const j=active?index:choice
 for(const b of $('stops').querySelectorAll('button'))b.setAttribute('aria-current',Number(b.dataset.i)===j)
 $('directory').showModal();$('stops').querySelector('[aria-current=true]').scrollIntoView({block:'center'})
}
$('directory').onclose=()=>{if(restore&&active)audio.resume();restore=false}
on('guided',()=>{guide=true;describe()});on('free',()=>{guide=false;describe()})
on('help',()=>$('guide').showModal());on('index',directory);on('browse',directory)
on('resume',()=>{if(saved){select(saved.index,saved.time);notice('');$('status').textContent='Punto di ripresa scelto. Premi '+(canXR?'Entra in VR.':'Esplora in 3D.')}})
function resize(){
 if(!renderer||renderer.xr.isPresenting)return
 const w=innerWidth,h=innerHeight
 renderer.setPixelRatio(min(devicePixelRatio,1.6,Math.sqrt(1850000/(w*h))))
 renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()
}
function init(){
 if(renderer)return
 renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'})
 renderer.xr.enabled=true;renderer.xr.cameraAutoUpdate=false
 renderer.xr.setFramebufferScaleFactor(.92)
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;renderer.shadowMap.autoUpdate=false
 renderer.xr.addEventListener('sessionend',()=>{session=null;leave()})
 mobile=phone(renderer,s3,camera,rig)
 vr=headset({renderer,scene:s3,rig,data,names,state,act,ground:(x,z)=>world?.ground(x,z)||0,can:(x,z)=>!!world&&world.accessible(x,z),move,teleport})
 resize()
}
function pose(){
 camera.getWorldPosition(head);camera.getWorldDirection(forward)
}
function center(){
 if(!world)return
 if(session){
  const f=new T.Vector3(0,0,-1).applyQuaternion(camera.quaternion)
  rig.rotation.y=-atan2(-f.x,-f.z)
  const d=camera.position.clone().applyQuaternion(rig.quaternion)
  rig.position.set(-d.x,world.ground(0,0)+(local?1.6:0),-d.z)
 }else{
  rig.position.set(0,world.ground(0,0),0);rig.rotation.set(0,0,0)
  mobile?.center();camera.position.set(0,1.59,0);camera.rotation.set(-.135,0,0,'YXZ')
 }
 rig.updateMatrixWorld(true);pose();vr.reset()
}
async function go(i,time=0){
 if(!active||!data[i])return
 const id=++ticket;loading=true;resumeAfterMenu=false;audio.pause();notice('');clean=false;vr.reset();keys.clear()
 if(!immersed())hide('loading',false)
 try{
  if(!preparing)preparing=prepare(s3,renderer).catch(e=>{preparing=null;throw e})
  world=await preparing
  if(id!==ticket)return
  if(immersed()&&world.layer)await new Promise(r=>setTimeout(r,155))
  if(id!==ticket)return
  await world.load(data[i])
  if(id!==ticket)return
  index=i;choice=i;from=0;reset=!!session
  if(!session)center()
  const stop=data[i]
  $('where').textContent=pad(i+1)+' / 65  ·  '+stop.where
  $('title').textContent=stop.title;$('seek').max=stop.duration
  $('next').setAttribute('aria-label',i===data.length-1?'Ricomincia':'Tappa successiva');$('prev').disabled=!i
  loading=false;hide('loading',true);hideAt=clockTime+.38
  audio.start(stop,time)
  save();refresh()
 }catch(e){if(id===ticket){fail(e);if(!world?.layer){if(session)session.end().catch(()=>{});else leave();$('status').textContent='Scena non disponibile. Ricarica la pagina per riprovare.'}}}
}
async function launch(immersive,stereo=false){
 if(active)return
 let requested=null
 $('stereo').disabled=$('preview').disabled=$('enterVR').disabled=true
 try{
  init()
  audio.unlock()
  if(immersive)requested=navigator.xr.requestSession('immersive-vr',{optionalFeatures:['local-floor','bounded-floor','hand-tracking']})
  if(stereo){await mobile.enter();hide('endStereo',false)}
  if(requested){
   session=await requested
   local=false
   try{await session.requestReferenceSpace('local-floor')}catch{local=true}
   renderer.xr.setReferenceSpaceType(local?'local':'local-floor')
   await renderer.xr.setSession(session)
   renderer.xr.setFoveation(.55)
   session.addEventListener('visibilitychange',()=>{
    if(session&&session.visibilityState==='hidden'){audio.pause();notice('Premi Riprendi per continuare.')}
   })
  }else resize()
  active=true;hide('cover',true);hide('world',false);hide('screen',immersed())
  renderer.setAnimationLoop(frame)
  await go(choice,from)
  if(!active||audio.failed||message)return
  if(stereo)notice(mobile.seen?'Abbassa lo sguardo e fissa un comando per due secondi.':'Ruota il telefono o trascina per cambiare direzione.',4000)
  else if(!immersive)notice(matchMedia('(pointer:coarse)').matches?'Trascina per guardarti intorno. Usa il cerchio per muoverti.':'Trascina per guardarti intorno. Cammina con W A S D.',3400)
  else notice('Guarda in basso per i comandi. Punta a terra per spostarti.',5100)
 }catch(e){
  console.error(e)
  if(session)try{await session.end()}catch{}
  session=null;leave()
  $('status').textContent=immersive?'La sessione VR non è partita. Consenti l’accesso al visore o apri la vista 3D.':'Il 3D richiede WebGL 2. Prova un browser con accelerazione grafica.'
 }finally{$('stereo').disabled=$('preview').disabled=$('enterVR').disabled=false}
}
function leave(){
 if(mobile?.active){mobile.exit();hide('endStereo',true)}
 save();camera.fov=68;camera.zoom=1;camera.updateProjectionMatrix();active=loading=false;ticket++;keys.clear();audio.pause();notice('')
 renderer?.setAnimationLoop(null);vr?.reset();hide('world',true);hide('screen',true);hide('cover',false);hide('loading',true)
 choice=index;from=0;describe()
}
function finish(){
 if(guide&&index<data.length-1)go(index+1)
 else{
  clean=false;refresh()
  if(!immersed())notice(index===64?'Sei alla fine del viaggio. Puoi tornare all’indice o ricominciare.':'Premi la freccia a destra per proseguire.',0)
 }
}
function follow(dx,dz){
 if(!world||loading)return
 const x=head.x+dx,z=head.z+dz
 if(world.accessible(x,z)&&Math.abs(world.ground(x,z)-world.ground(head.x,head.z))<.44){
  rig.position.x+=dx;rig.position.z+=dz;rig.position.y=world.ground(x,z)+(local&&session?1.6:0)
  rig.updateMatrixWorld(true);pose();walking=true
 }
}
function move(x,y,dt){
 const theta=atan2(-forward.x,-forward.z),dist=1.33*dt/max(1,hypot(x,y))
 follow(dist*(x*cos(theta)-y*sin(theta)),dist*(-x*sin(theta)-y*cos(theta)))
}
function teleport(x,z){
 if(loading||!world?.accessible(x,z))return
 rig.position.x+=x-head.x;rig.position.z+=z-head.z;rig.position.y=world.ground(x,z)+(local&&session?1.6:0)
 rig.updateMatrixWorld(true);pose();hideAt=clockTime+.17
}
function turn(a){
 offset.copy(rig.position).sub(head).applyAxisAngle(axis,a);rig.position.copy(head).add(offset)
 rig.rotation.y+=a;rig.updateMatrixWorld(true);pose()
}
function act(id){
 if(!active||loading)return
 if(/^t\d/.test(id)){go(Number(id.slice(1)));return}
 switch(id){
  case 'openMenu':resumeAfterMenu=!audio.paused;audio.pause();break
  case 'closeMenu':if(resumeAfterMenu)audio.resume();resumeAfterMenu=false;break
  case 'turnR':turn(-PI/6);break
  case 'turnL':turn(PI/6);break
  case 'exit':leave();break
  case 'recenter':center();break
  case 'play':notice('');if(audio.paused)audio.resume();else audio.pause();break
  case 'prev':if(index>0)go(index-1);break
  case 'next':go((index+1)%data.length);break
  case 'mode':guide=!guide;break
  case 'subs':subs=!subs;break
  case 'mute':audio.mute();break
  case 'clean':clean=!clean;break
 }
 refresh()
}
function update(id,t){if($(id).textContent!==t)$(id).textContent=t}
function refresh(){
 if(immersed()||!active)return
 const cue=audio.cue
 hide('caption',!subs||!cue)
 if(cue&&subs){update('phrase',cue.text);update('speaker',cue.speaker)}
 if(!$('seek').matches(':active'))$('seek').value=audio.time
 update('clock',clock(audio.time)+' / '+clock(data[index].duration))
 update('mode',guide?'Guidato':'Libero')
 $('toggle').setAttribute('aria-label',audio.paused?'Riprendi':'Pausa')
 $('toggle').querySelector('use').setAttribute('href',audio.paused?'#play':'#pause')
 $('volume').querySelector('use').setAttribute('href',audio.muted?'#silent':'#sound')
 $('volume').setAttribute('aria-pressed',String(!audio.muted));$('text').setAttribute('aria-pressed',String(subs))
}
function frame(ms,frameXR){
 if(!active)return
 const dt=clamp((ms-prevTime)*.001,0,.08);prevTime=ms;clockTime+=dt
 if(session&&frameXR){
  rig.updateMatrixWorld(true);renderer.xr.updateCamera(camera)
  if(reset&&renderer.xr.getCamera().cameras.length){center();reset=false}
 }
 if(mobile?.active)mobile.update()
 pose();walking=false
 if(world&&!loading){
  if(immersed())walking=vr.aim(head,forward,dt)||walking
  else if(stick||keys.size)move(stickX+(+keys.has('KeyD'))-(+keys.has('KeyA')),stickY+(+keys.has('KeyW'))-(+keys.has('KeyS')),dt)
  const speaker=audio.cue?.speaker||''
  audio.update(dt,world.source(speaker),head,forward,walking)
  world.update(audio.time,dt,speaker,audio.lips(),head)
  if(!immersed()&&renderer.info.render.frame%2===0)refresh()
  if(clockTime>saveAt){saveAt=clockTime+4;save()}
 }
 if(session&&frameXR){rig.updateMatrixWorld(true);renderer.xr.updateCamera(camera)}
 curtain.visible=immersed()&&(loading||clockTime<hideAt)
 if(curtain.visible){curtain.position.copy(head);curtain.material.opacity=loading?1:clamp((hideAt-clockTime)/.34,0,1)}
 if(mobile.active)mobile.render()
 else renderer.render(s3,camera)
}
on('stereo',()=>launch(false,true));on('endStereo',leave);on('enterVR',()=>launch(true));on('preview',()=>launch(false));on('back',leave)
for(const [id,cmd] of Object.entries({prev:'prev',toggle:'play',next:'next',volume:'mute',text:'subs',mode:'mode'}))on(id,()=>act(cmd))
$('seek').oninput=()=>{audio.seek(+$('seek').value);refresh()}
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);mouse=[e.clientX,e.clientY,e.pointerId]}
canvas.onpointermove=e=>{
 if(!mouse||e.pointerId!==mouse[2]||session)return
 camera.rotation.y-=(e.clientX-mouse[0])*.004
 camera.rotation.x=clamp(camera.rotation.x-(e.clientY-mouse[1])*.004,-1.51,1.51)
 mouse[0]=e.clientX;mouse[1]=e.clientY
}
canvas.onlostpointercapture=()=>mouse=null
const stickPad=$('stick')
stickPad.onpointerdown=e=>{stickPad.setPointerCapture(e.pointerId);stick=e.pointerId;stickPad.onpointermove(e)}
stickPad.onpointermove=e=>{
 if(stick!==e.pointerId)return
 const box=stickPad.getBoundingClientRect(),x=e.clientX-box.left-box.width/2,y=box.top+box.height/2-e.clientY
 const r=max(31,hypot(x,y));stickX=x/r;stickY=y/r
 stickPad.firstElementChild.style.transform='translate('+stickX*30+'px,'+(-stickY*30)+'px)'
}
stickPad.onlostpointercapture=()=>{stick=null;stickX=stickY=0;stickPad.firstElementChild.style.transform=''}
addEventListener('keydown',e=>{
 if(!active||session||$('directory').open||e.altKey||e.ctrlKey||e.metaKey)return
 if(['KeyA','KeyW','KeyS','KeyD'].includes(e.code)){keys.add(e.code);return}
 if(e.repeat||e.target===$('seek')&&e.code.startsWith('Arrow'))return
 const cmd={ArrowLeft:'prev',ArrowRight:'next',KeyC:'recenter',Space:'play',KeyV:'mute',KeyT:'subs'}[e.code]
 if(cmd){e.preventDefault();act(cmd)}
 if(e.code==='Escape')leave()
})
addEventListener('keyup',e=>keys.delete(e.code))
addEventListener('resize',resize)
addEventListener('blur',()=>keys.clear())
addEventListener('pagehide',()=>{save();audio.pause()})
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!session&&active){save();audio.pause()}})
window.viaggio={go,debug:()=>({index,xr:!!renderer?.xr.isPresenting,eyes:mobile?.active?2:renderer?.xr.getCamera().cameras.length||0,time:audio.time,x:rig.position.x,z:rig.position.z,paused:audio.paused,draw:renderer?.info.render.calls,tri:renderer?.info.render.triangles,loading})}
async function boot(){
 const request=fetch('tappe.json').then(r=>r.json())
 const support=Promise.resolve().then(()=>navigator.xr?.isSessionSupported?.('immersive-vr')).catch(()=>false)
 data=await request;populate()
 $('preview').disabled=false;describe()
 canXR=!!(await support)
 hide('enterVR',!canXR);$('enterVR').disabled=!canXR
 if(canXR)$('preview').innerHTML='Sullo schermo'
 describe()
 hide('stereo',canXR||!(navigator.maxTouchPoints>0||matchMedia('(pointer:coarse)').matches))
 $('stereo').disabled=false
}
boot().catch(fail)
