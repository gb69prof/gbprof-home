(()=>{
'use strict'
const $=id=>document.getElementById(id),on=(id,fn)=>$(id).addEventListener('click',fn),hide=(id,x)=>$(id).hidden=x
const write=(id,v)=>{if($(id).textContent!==v)$(id).textContent=v}
const q=new URLSearchParams(location.search),data=window.tappe,canvas=$('world'),voice=$('voice'),seek=$('seek'),panel=$('panel'),fx=$('air'),ctx=fx.getContext('2d')
const {sin,cos,PI,max,min,abs,hypot,floor}=Math,clamp=(n,a=0,b=1)=>max(a,min(b,n)),pad=n=>String(n).padStart(2,'0')
const ease=x=>clamp(x)**2*(3-2*clamp(x)),clock=t=>floor(t/60)+':'+pad(floor(t%60))
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
let lite=q.has('visita')||reduced,muted=q.has('muted'),subs=true,manual=false,active=false,paused=false,hold=false
let chapter=0,scene=data[0],engine=null,promise=null,audio=null,restore=false,token=0,task=0,prevTime=0,stamp=0,lastT=-1
let silent=false,offset=0,origin=0,drag=false,noteTimer,shown=$('sky').firstElementChild,current='fiore',msg='',resumeLater=false
let view={x:0,z:0,phase:0,walk:0,yaw:0,clock:0},dx=0,dy=0,keys={},future=null,cache=[]
const icon=(id,k)=>$(id).querySelector('use').setAttribute('href','#'+k)
const mode=m=>{document.body.dataset.page=m;for(const key of ['cover','game','end'])hide(key,key!==m)}
const guida=$('lettura')
const inserts={0:['petali','giacomo'],2:['penna'],5:['cielo','seduto'],6:['seduto'],9:['porto'],12:['ramo','petali'],13:['pozzo','saluto']}
let walking=false
function notice(s,delay=3800){
 clearTimeout(noteTimer);write('message',s);hide('message',!s);if(s&&delay)noteTimer=setTimeout(()=>hide('message',true),delay)
}
function poster(name){
 if(current===name)return
 current=name
 const pic=shown===$('sky').firstElementChild?$('sky').lastElementChild:$('sky').firstElementChild
 const show=()=>{
  if(current!==name||!pic.naturalWidth||shown===pic)return
  pic.style.objectPosition=({giacomo:'55% 35%',seduto:'37% 35%',ramo:'60% 35%',saluto:'60% 35%',fiore:matchMedia('(max-aspect-ratio:4/5)').matches?'76% 50%':'63% 36%',braccia:'51% 57%',tetto:'44% 50%',notte:'50% 42%',fuga:'40% 55%',pozzo:'48% 55%',soccorso:'47% 55%',galassia:'52% 44%'})[name]||'50% 45%'
  pic.style.zIndex=1;shown.style.zIndex=0;shown.classList.remove('visible');pic.classList.add('visible');shown=pic
 }
 $('sky').style.setProperty('--env','url(../ginestra/scene/'+name+'.webp)');pic.onload=show;pic.src='scene/'+name+'.webp';if(pic.complete)show()
}
function init3D(){
 if(lite||promise)return
 promise=import('./mondo.js').then(m=>m.mondo(canvas)).then(e=>{engine=e;if(active&&chapter>=6)prepareNest();if(active&&paused)render(0,true)}).catch(e=>{console.warn(e);fallback()})
}
function prepareNest(){
 const gameToken=token
 engine?.loadActors().then(()=>{if(token===gameToken&&active&&paused&&chapter===7)render(0,true)})
}
function fallback(){
 lite=true;manual=false;engine=null;hide('world',true);controls()
 if(active)notice('3D non disponibile. Il tour continua con immagini, voci e sottotitoli.')
}
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fallback()})
function controls(){
 hide('mode',lite);hide('joystick',!manual);hide('way',!manual)
 const name=manual?'Tour guidato':'Cammina'
 $('mode').innerHTML='<svg><use href="#'+(manual?'play':'walk')+'"/></svg><span>'+name+'</span>'
 $('mode').title=name;$('mode').setAttribute('aria-label',name)
 $('prev').disabled=!chapter
 const p=paused?'Riprendi':'Pausa'
 $('toggle').title=p+' (spazio)';$('toggle').setAttribute('aria-label',p)
 icon('toggle',paused?'play':'pause');icon('volume',muted?'mute':'sound')
 $('volume').setAttribute('aria-pressed',String(!muted));$('volume').setAttribute('aria-label',muted?'Attiva audio':'Disattiva audio')
 $('text').setAttribute('aria-pressed',String(subs));hide('words',!subs)
 voice.muted=muted;hide('full',!document.fullscreenEnabled)
 $('quality').setAttribute('aria-pressed',String(!lite))
 write('qname',lite?'Immagini · 3D disattivato':'Scena 3D')
 hide('free',lite)
 $('toEpilogue').href=epilogueUrl()
}
function preload(){
 const images=[...new Set([scene.image,...scene.lines.map(r=>r.image),...(inserts[chapter]||[]),data[chapter+1]?.lines[0].image].filter(Boolean))]
 cache=images.map(key=>{const im=new Image();im.src='scene/'+key+'.webp';return im})
 if(chapter<data.length-1){future=new Audio();future.preload='auto';future.src='voci/'+pad(chapter+2)+'.mp3'}
}
function now(){return clamp(silent?offset+(paused?0:(performance.now()-origin)*.001):voice.currentTime||0,0,scene.duration)}
function silentPlay(){
 if(!active||silent)return
 offset=now();origin=performance.now();silent=true;voice.pause();subs=true;controls()
 notice('La traccia non risponde. La visita continua con i sottotitoli.')
}
function sound(){if(!audio&&!muted)try{audio=window.creaSuoni()}catch{}}
function ambience(go){audio?.update(chapter,now(),go&&!muted,walking&&view.walk>.24,view.phase)}
function play(){
 if(!active)return
 paused=false;stamp=origin=prevTime=performance.now();hide('continue',true);controls();sound()
 const k=token
 if(!hold&&!silent)voice.play().catch(e=>{
   if(k!==token||paused||!active||e.name==='AbortError')return
   if(e.name==='NotAllowedError'){pause();hide('continue',false);return}
   silentPlay()
 })
 cancelAnimationFrame(task);task=requestAnimationFrame(loop)
}
function pause(){
 if(paused||!active)return
 if(silent)offset=now()
 paused=true;voice.pause();ambience(false);cancelAnimationFrame(task);controls()
}
function select(n,t=0,stopped=false){
 if(n>=data.length){finish();return}
 if(n<0)return
 cancelAnimationFrame(task);if(active)ambience(false);voice.pause()
 chapter=n;scene=data[n];token++;active=true;paused=stopped;hold=false;silent=false
 keys={};dx=dy=0;lastT=-1;drag=false;hide('continue',true);notice('');mode('game')
 view={x:0,z:0,phase:0,walk:0,yaw:0,clock:0}
 $('game').dataset.step=String(chapter+1)
 write('where',pad(chapter+1)+' / 14  ·  '+scene.where);write('title',scene.title)
 $('next').title=n===data.length-1?'Concludi la parte IV':'Tappa successiva (→)'
 $('next').setAttribute('aria-label',$('next').title)
 document.querySelectorAll('#stops button').forEach((b,i)=>b.setAttribute('aria-current',String(i===chapter)))
 seek.max=scene.duration;seek.value=t
 const url='voci/'+pad(chapter+1)+'.mp3'
 if(voice.getAttribute('src')!==url||voice.error){voice.src=url;voice.load()}
 voice.currentTime=t
 controls();init3D();preload()
 if(chapter>=6)prepareNest()
 if(!stopped)play()
 render(0,true)
}
function begin(walk=false,step=0){pauseBridge();sound();manual=walk&&!lite;select(step);$('toggle').focus({preventScroll:true})}
function exit(){
 pauseBridge()
 cancelAnimationFrame(task);ambience(false);active=false;paused=true;token++;voice.pause();hide('world',true);hide('continue',true)
 keys={};manual=false;hide('message',true);ctx.clearRect(0,0,fx.width,fx.height)
}
let bridgeTimer=null,delayLeft=0
function epilogueUrl(auto=false){
 const url=new URL('../epilogo/?v=18',location.href)
 if(auto)url.searchParams.set('auto','1')
 if(muted)url.searchParams.set('muted','1')
 if(lite)url.searchParams.set('visita','1')
 return url.href
}
function pauseBridge(){
 if(bridgeTimer===null)return
 clearInterval(bridgeTimer);bridgeTimer=null
 write('delay','In pausa');icon('holdBridge','play')
 $('holdBridge').title='Riprendi il conto alla rovescia'
 $('holdBridge').setAttribute('aria-label',$('holdBridge').title)
}
function proceed(){
 pauseBridge()
 location.assign(epilogueUrl(true))
}
function runBridge(){
 const deadline=performance.now()+delayLeft
 icon('holdBridge','pause')
 $('holdBridge').title='Sospendi l’avvio automatico dell’epilogo'
 $('holdBridge').setAttribute('aria-label',$('holdBridge').title)
 const tick=()=>{
  if(document.hidden||$('end').hidden||panel.open||guida.open){pauseBridge();return}
  delayLeft=Math.max(0,deadline-performance.now())
  if(!delayLeft){proceed();return}
  write('delay','Avvio fra '+Math.ceil(delayLeft/1000)+' s')
 }
 bridgeTimer=setInterval(tick,200);tick()
}
on('proceed',proceed)
on('holdBridge',()=>{if(bridgeTimer!==null)pauseBridge();else runBridge()})
function finish(){
 exit();poster('fiore');mode('end')
 delayLeft=15000;runBridge();$('end').scrollTop=0
 $('holdBridge').focus({preventScroll:true})
}
function leave(){exit();poster('fiore');mode('cover');controls();$('start').focus({preventScroll:true})}
function goNext(){
 if(manual&&-view.z<distance()-.12){
  hold=true;view.walk=0;voice.pause();write('phrase','');write('speaker','')
 }else select(chapter+1)
}
function changeMode(){
 const t=now();manual=!manual
 if(!manual&&hold){select(chapter+1);return}
 if(!manual){view.x=0;view.yaw=0}
 controls();if(paused)play()
}
function setTime(t){
 hold=false
 if(silent){offset=t;origin=performance.now()}else{voice.currentTime=t;if(!paused&&voice.paused)play()}
 stamp=performance.now();lastT=-1;render(0,true)
}
function loop(time){
 if(!active||paused)return
 const t=now(),dt=clamp((time-prevTime)/1000,0,.1);prevTime=time
 if(!hold){
  if(!silent){
    if(t!==lastT){stamp=time;lastT=t}
    else if(time-stamp>11000&&!drag)silentPlay()
  }
  if(!drag&&(t>=scene.duration-.012||(!silent&&voice.ended))){goNext();if(!hold)return}
 }
 render(dt)
 if(active&&!paused)task=requestAnimationFrame(loop)
}
function distance(){return min(35,scene.duration*.78)}
function walk(dt,t){
 if(manual){
  const mx=dx+Number(!!(keys.KeyD||keys.ArrowRight))-Number(!!(keys.KeyA||keys.ArrowLeft))
  const my=dy+Number(!!(keys.KeyS||keys.ArrowDown))-Number(!!(keys.KeyW||keys.ArrowUp))
  const d=hypot(mx,my),f=dt*(keys.ShiftLeft?2.55:1.22)/max(1,d)
  const x=clamp(view.x+f*mx,-3.7,3.7),z=clamp(view.z+f*my,-distance(),3)
  const step=hypot(x-view.x,z-view.z),moving=step>.00005
  if(moving){
   const ang=Math.atan2(-mx,-my)
   view.yaw+=Math.atan2(sin(ang-view.yaw),cos(ang-view.yaw))*min(dt*13,1)
  }
  view.clock+=dt;view.phase+=step*2*PI/1.24;view.walk+=(Number(moving)-view.walk)*min(1,dt*14)
  view.x=x;view.z=z
  const left=max(0,Math.ceil(distance()+z-.12))
  hide('arrive',left>0&&!hold)
  hide('wayText',!left)
  if(left)write('wayText',hold?'Continua a camminare o cambia tappa':t<5?'Avanza con le frecce o il cerchio':left+' m  ·  Avanti ↑')
 }else{
  const span=min(45,scene.duration-1.24)
  const p=clamp(t/span),ramp=1.55
  const d=t<ramp?t*t/(2*ramp):t>span-ramp?span-ramp-max(0,span-t)**2/(2*ramp):t-ramp*.5
  view.clock=t;view.z=-.86*d;view.phase=d*.86*2*PI/1.24;view.walk=clamp(min(t,span-t)/ramp)
  view.x=sin(t*.22)*.37;view.yaw=-.085*cos(t*.22)*view.walk
 }
}
function linesAt(t){
 let row=scene.lines[0]
 for(const d of scene.lines)if(t>=d.start-.25)row=d
 const local=t-row.start
 let part=''
 if(local>=-.05&&local<row.duration+.11&&!hold){
   for(const [start,text] of row.cues)if(start<=clamp(local/row.duration))part=text
 }
 write('speaker',part?(row.id>=50?'Giacomo · Interpretazione':row.id===1?'Giacomo · Prologo':'Giacomo Leopardi'):'')
 write('phrase',part)
 return [row,(row.lip?.[floor(local*32)]||0)/100]
}
function render(dt,force=false){
 const t=now(),s=chapter
 walk(dt,t)
 if(!drag)seek.value=t
 seek.style.setProperty('--pos',100*t/scene.duration+'%')
 write('clock',clock(t)+' / '+clock(Math.round(scene.duration)))
 write('remaining','All’epilogo · '+clock(Math.ceil(data.slice(s).reduce((a,b)=>a+b.duration,0)-t+15)))
 const [row,lip]=linesAt(t),local=t-row.start,id=row.id
 let bg=row.image,actor=row.actor,tShot=t
 if(id===4)actor='petali'
 if(id===13&&local>3.5)bg='penna'
 if(id===20&&local<5.3){bg='braccia';actor='fermo'}
 if(id===24&&local>4.4){bg='cielo';actor='fermo'}
 if(id===38&&local<7.4)bg='porto'
 if(id===46&&local>4.2)actor='petali'
 if(id===51&&local<5.9)bg='pozzo'
 if(id===52&&local>row.duration+1.3){bg='fiore';actor='fermo'}
 if(actor==='formiche'){
   tShot=clamp(12.5+t-(scene.lines.find(d=>d.id===32).start-.65),0,19)
   bg=tShot<12.5?'formiche':'pomo'
 }
 if(manual&&(view.walk>.075||hold||actor==='voce')){
   actor='cammino';bg=scene.image
 }
 walking=actor==='cammino'
 view.piega=id===47?ease((local/row.duration-.43)/.47):0
 let use=false
 if(engine&&!lite&&actor!=='fermo'){
   try{use=engine.frame(s,tShot,view,actor,lip)}
   catch(e){console.error('Scena 3D',e);fallback()}
 }
 if(!use){
  if(actor==='petali')bg='petali'
  else if(actor==='fiore')bg=id===47&&view.piega>.25?'ramo':s>=12?'saluto':'fiore'
  else if(actor==='spalle')bg='seduto'
  else if(actor==='voce'&&[1,12,16,20,50].includes(id))bg='giacomo'
 }
 poster(bg)
 hide('world',!use)
 weather(s,t,bg)
 if(!paused)ambience(true)
}
function weather(s,t,bg){
 const w=min(innerWidth,1360),h=Math.round(w*fx.clientHeight/innerWidth)
 if(fx.width!==w||fx.height!==h){fx.width=w;fx.height=h}
 ctx.clearRect(0,0,w,h)
 if(reduced||lite)return
 const ash=bg==='cenere',fire=['rossa','fuoco','fuga'].includes(bg)
 const night=['cielo','notte','galassia'].includes(bg)
 if(night){
  const m=bg==='galassia'?.7:.32
  for(let i=1;i<79;i++){
   const x=(i*.618033989)%1,y=(.18966*i+.025*cos(i))%1
   ctx.fillStyle='rgba(220,232,255,'+(.22+.21*sin(1.3*t+.91*i))+')'
   ctx.beginPath();ctx.arc(w*x,h*y*m,.32+.27*(i%3),0,PI*2);ctx.fill()
  }
 }else if(fire||ash||['alba','giorno','pendio','ruderi','foro'].includes(bg)){
  for(let j=1;j<=3;j++){
   const v=.45+j*.24
   ctx.lineWidth=v*max(1,w/900);ctx.lineCap='round';ctx.beginPath()
   for(let i=1;i<(ash?125:fire?28:12);i++){
    const k=i+j*91,x=((k*.61803+(ash?-.067:.033)*t*v+.024*sin(.7*t+k))%1+1)%1*w
    const y=((k*.1721+v*t*(ash?.15:fire?-.13:.01)+.033*sin(1.27*k+.9*t))%1+1)%1*h
    if(fire&&y<h*.32)continue
    ctx.moveTo(x,y);ctx.lineTo(x+v*.71,y+(ash?-1.9:fire?-1.12:.18)*v)
   }
   ctx.strokeStyle=fire?'rgba(255,158,68,'+.54*v+')':ash?'rgba(222,207,189,'+.44*v+')':'rgba(255,237,178,'+.26*v+')'
   ctx.stroke()
  }
 }
}
function readCanto(){
 restore=active&&!paused
 pause();keys={};reset()
 write('riferimento','Strofa '+scene.strofa+' · vv. '+scene.versi)
 write('titoloGuida',scene.title);write('domanda',scene.domanda);write('nota',scene.nota)
 $('fonte').href=$('fonte').href.split('#')[0]+'#:~:text='+encodeURIComponent(scene.ancora)
 const list=$('copione');list.textContent=''
 for(const r of scene.lines){
  if(r===scene.lines[0]||r.id===2||r.id===50){
    const h=document.createElement('h3')
    h.textContent=r.id===1?'Prologo':r.id===50?'Interpretazione':'Parafrasi libera'
    list.append(h)
  }
  const p=document.createElement('p');p.textContent=r.text;list.append(p)
 }
 guida.querySelector('details').open=false
 guida.showModal();guida.querySelector('article').scrollTop=0
}
on('leggi',readCanto)
on('riprendi',()=>guida.close())
on('chiudiGuida',()=>guida.close())
on('inizio',()=>{restore=false;guida.close();select(chapter)})
guida.addEventListener('close',()=>{if(active&&restore)play();restore=false})
function contents(notes=false){
 restore=active&&!paused
 if(active)pause()
 panel.showModal()
 const item=notes?$('notes'):active?$('stops').querySelector('[aria-current=true]'):$('stops')
 item?.scrollIntoView({block:notes?'start':'center'})
}
for(const [j,item] of data.entries()){
 if(!j||data[j-1].strofa!==item.strofa){
  const label=document.createElement('h3')
  label.textContent='Strofa '+item.strofa+'  ·  '+({0:'La lava e il fiore',2:'La libertà di pensare',3:'La dignità e l’aiuto',5:'Lo sguardo dalle stelle',7:'Il pomo e il vulcano',9:'Il campo e le rovine',12:'La saggezza del fiore'})[j]
  $('stops').append(label)
 }
 const b=document.createElement('button')
 b.innerHTML='<span>'+pad(j+1)+'</span>'+item.title+'<span>'+clock(Math.round(item.duration))+'</span>'
 b.onclick=()=>{restore=false;panel.close();begin(active&&manual,j)}
 $('stops').append(b)
}
panel.addEventListener('close',()=>{if(active&&restore)play();restore=false})
on('closePanel',()=>panel.close());on('browse',()=>contents());on('chapters',()=>contents());on('credits',()=>contents(true))
on('start',()=>begin());on('again',()=>begin(false,4));on('free',()=>begin(true));on('home',leave)
on('quality',()=>{lite=!lite;if(!lite)init3D();controls()})
on('mode',changeMode);on('leave',leave);on('continue',play);on('toggle',()=>paused?play():pause())
on('next',()=>select(chapter+1));on('prev',()=>select(chapter-1));on('arrive',()=>select(chapter+1))
on('text',()=>{subs=!subs;controls()});on('volume',()=>{muted=!muted;sound();controls();ambience(!paused)})
on('full',()=>{if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});else document.documentElement.requestFullscreen().catch(()=>{})})
seek.addEventListener('input',()=>setTime(+seek.value))
seek.addEventListener('pointerdown',()=>drag=true)
for(const e of ['pointerup','pointercancel','blur'])window.addEventListener(e,()=>{drag=false;keys={};reset()})
voice.addEventListener('error',silentPlay)
const padEl=$('joystick')
function joystick(e){
 const b=padEl.getBoundingClientRect(),x=e.clientX-b.left-b.width/2,y=e.clientY-b.top-b.height/2,l=max(26,hypot(x,y))
 dx=x/l;dy=y/l;padEl.firstChild.style.transform='translate('+dx*26+'px,'+dy*26+'px)'
}
function reset(){dx=dy=0;padEl.firstChild.style.transform=''}
padEl.onpointerdown=e=>{padEl.setPointerCapture(e.pointerId);joystick(e)}
padEl.onpointermove=e=>{if(padEl.hasPointerCapture(e.pointerId))joystick(e)}
padEl.onlostpointercapture=reset
window.addEventListener('keydown',e=>{
 if(panel.open||guida.open||e.altKey||e.ctrlKey||e.metaKey)return
 if(!$('end').hidden){
  if(e.key==='Escape'){e.preventDefault();leave()}
  if(e.code==='Space'&&(e.target===$('holdBridge')||!e.target.closest('button,a'))){
   e.preventDefault();if(!e.repeat)$('holdBridge').click()
  }
  return
 }
 if(!active)return
 if(manual&&/^Key[ASWD]$|^Arrow|^Shift/.test(e.code)){e.preventDefault();keys[e.code]=true;return}
 if(e.target===seek&&e.key.startsWith('Arrow'))return
 if(e.code==='Space'&&e.target.closest('button')&&e.target!==$('toggle')&&e.target.matches(':focus-visible'))return
 const id={Space:'toggle',ArrowLeft:'prev',ArrowRight:'next',Escape:'leave',KeyF:'full',KeyV:'volume',KeyT:'text',KeyM:'chapters',KeyL:'leggi'}[e.code]
 if(id&&!e.repeat&&!$(id).hidden){e.preventDefault();$(id).click()}
})
window.addEventListener('keyup',e=>delete keys[e.code])
window.addEventListener('resize',()=>{if(active&&paused)render(0,true)})
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){pauseBridge();resumeLater=active&&!paused&&!panel.open&&!guida.open;if(resumeLater)pause()}
 else if(resumeLater&&active){resumeLater=false;play()}
})
window.addEventListener('pagehide',()=>{pauseBridge();if(active)pause()})
$('sky').style.setProperty('--env','url(../ginestra/scene/fiore.webp)')
mode('cover');controls()
if(q.get('auto')==='1')begin()
else if(!lite)window.setTimeout(init3D,180)
})()
