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
let silent=false,offset=0,origin=0,drag=false,noteTimer,shown=$('sky').firstElementChild,current='natura',msg='',resumeLater=false
let view={x:0,z:0,phase:0,walk:0,yaw:0,clock:0},dx=0,dy=0,keys={},future=null,cache=[]
const icon=(id,k)=>$(id).querySelector('use').setAttribute('href','#'+k)
const mode=m=>{document.body.dataset.page=m;for(const key of ['cover','game','end'])hide(key,key!==m)}
const sources=['camino','incontro','sguardo','mano','villa','museo','volto','fame','africa','natura']
function notice(s,delay=3800){
 clearTimeout(noteTimer);write('message',s);hide('message',!s);if(s&&delay)noteTimer=setTimeout(()=>hide('message',true),delay)
}
function poster(name){
 if(current===name)return
 current=name
 const pic=shown===$('sky').firstElementChild?$('sky').lastElementChild:$('sky').firstElementChild
 const show=()=>{
  if(current!==name||!pic.naturalWidth||shown===pic)return
  pic.style.objectPosition=({natura:'61% 0%',incontro:'50% 0%',islanda:'33% 25%',africa:'58% 26%',volto:'51% 35%',mano:'39% 5%',fame:'50% 20%',museo:'60% 56%',sguardo:'51% 10%',deserto:'39% 35%',ecla:'58% 24%'})[name]||'50% 35%'
  pic.style.zIndex=1;shown.style.zIndex=0;shown.classList.remove('visible');pic.classList.add('visible');shown=pic
 }
 $('sky').style.setProperty('--env','url(scene/'+name+'.webp)');pic.onload=show;pic.src='scene/'+name+'.webp';if(pic.complete)show()
}
function init3D(){
 if(lite||promise)return
 promise=import('./mondo.js').then(m=>m.mondo(canvas)).then(e=>{engine=e;if(active&&paused)render(0,true)}).catch(e=>{console.warn(e);fallback()})
}
function fallback(){
 lite=true;manual=false;engine=null;hide('world',true);controls()
 if(active)notice('3D non disponibile. Il tour continua con immagini, voci e sottotitoli.')
}
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fallback()})
function controls(){
 hide('mode',chapter>=7||lite);hide('joystick',!manual||chapter>=7);hide('way',!manual||chapter>=7)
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
 $('toFourth').href=fourthUrl()
}
function preload(){
 const images=(chapter===0?['camino','ecla']:chapter===1?['camino','tropici']:chapter>5?sources:[]).concat(data[chapter+1]?.image||[])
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
function ambience(go){audio?.update(chapter,now(),go&&!muted,view.walk>.24&&chapter<7,view.phase)}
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
 if(chapter>=7)manual=false
 keys={};dx=dy=0;lastT=-1;drag=false;hide('continue',true);notice('');mode('game')
 view={x:0,z:0,phase:0,walk:0,yaw:0,clock:0}
 $('game').dataset.step=String(chapter+1)
 write('where',pad(chapter+1)+' / 15  ·  '+scene.where);write('title',scene.title)
 $('next').title=n===14?'Concludi la parte III':'Tappa successiva (→)'
 $('next').setAttribute('aria-label',$('next').title)
 document.querySelectorAll('#stops button').forEach((b,i)=>b.setAttribute('aria-current',String(i===chapter)))
 seek.max=scene.duration;seek.value=t
 const url='voci/'+pad(chapter+1)+'.mp3'
 if(voice.getAttribute('src')!==url||voice.error){voice.src=url;voice.load()}
 voice.currentTime=t
 controls();init3D();preload()
 if(chapter>=6)engine?.loadActors()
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
function fourthUrl(auto=false){
 const url=new URL('../ginestra/?v=16',location.href)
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
 location.assign(fourthUrl(true))
}
function runBridge(){
 const deadline=performance.now()+delayLeft
 icon('holdBridge','pause')
 $('holdBridge').title='Sospendi l’avvio automatico della parte IV'
 $('holdBridge').setAttribute('aria-label',$('holdBridge').title)
 const tick=()=>{
  if(document.hidden||$('end').hidden||panel.open){pauseBridge();return}
  delayLeft=Math.max(0,deadline-performance.now())
  if(!delayLeft){proceed();return}
  write('delay','Avvio fra '+Math.ceil(delayLeft/1000)+' s')
 }
 bridgeTimer=setInterval(tick,200);tick()
}
on('proceed',proceed)
on('holdBridge',()=>{if(bridgeTimer!==null)pauseBridge();else runBridge()})
function finish(){
 exit();poster('africa');mode('end')
 delayLeft=15000;runBridge();$('end').scrollTop=0
 $('holdBridge').focus({preventScroll:true})
}
function leave(){exit();poster('natura');mode('cover');controls();$('start').focus({preventScroll:true})}
function goNext(){
 if(manual&&chapter<7&&-view.z<distance()-.12){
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
function distance(){return min(25,scene.duration*.78)}
function walk(dt,t){
 if(chapter>6){view.clock=t;view.walk=0;return}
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
  if(left)write('wayText',t<5?'Avanza con le frecce o il cerchio':left+' m  ·  Avanti ↑')
 }else{
  const span=chapter===6?14:scene.duration-1.24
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
   const cues=row.cues||[]
   if(!cues.length){
     let s='',len=0
     for(const w of row.text.split(' ')){
       if(s&&(s.length+w.length>74||(s.length>26&&/[.?!]$/.test(s))||(s.length>48&&/[,;]$/.test(s)))){
        cues.push([len/row.text.length,s]);len+=s.length+1;s=''
       }
       s+=(s?' ':'')+w
     }
     cues.push([len/row.text.length,s]);row.cues=cues
   }
   for(const [start,text] of cues)if(start<=clamp(local/row.duration))part=text
 }
 write('speaker',part?row.speaker==='Giacomo'?(chapter===14?'Giacomo · Interpretazione':'Giacomo Leopardi'):row.speaker:'')
 write('phrase',part)
 return [row.id,(row.lip[floor(local*32)]||0)/100]
}
function render(dt,force=false){
 const t=now(),s=chapter
 walk(dt,t)
 if(!drag)seek.value=t
 seek.style.setProperty('--pos',100*t/scene.duration+'%')
 write('clock',clock(t)+' / '+clock(Math.round(scene.duration)))
 write('remaining','Alla parte IV · '+clock(Math.ceil(data.slice(s).reduce((a,b)=>a+b.duration,0)-t+15)))
 let [id,lip]=linesAt(t),bg=scene.image,actor=s<7?'Giacomo':''
 if(s===1&&t>4.3&&t<14.9&&!manual){bg='camino';actor=''}
 if(s===6&&t>13.55&&!manual){bg='natura';actor='spalle'}
 if(s===7){
  if(t<10||id===17||id===20){bg='natura';actor='spalle'}
  else if(id===16||id===18||id===22)bg='sguardo'
  else bg='volto'
 }
 if(s===8||s===10||s===11){
  if([23,31,36].includes(id)){actor='Islandese';bg='africa'}
  else if([24,33,35].includes(id)){actor='spalle';bg='natura'}
  else if(id===30)bg='villa'
  else if(id===34)bg='sguardo'
  else if(id===25||id===32)bg='volto'
  else bg='mano'
 }
 if(s===9){if(t>6&&t<17){bg='natura';actor='spalle'}else bg='sguardo'}
 if(s===12&&t>=4){bg='africa';actor='spalle'}
 if(s===13&&id===41)bg='museo'
 if(s===14){actor='Giacomo';if(t>13.55&&t<18.15){actor='';bg='incontro'}}
 let use=false
 if(engine&&!lite&&actor){
   try{use=engine.frame(s,t,view,actor,lip)}
   catch(e){console.error('Scena 3D',e);fallback()}
 }
 if(!use){
  if(s===12&&t>4)bg=t<9?'fame':t<11.45?'caccia':t<14.5?'assalto':'africa'
  else if(actor==='Islandese')bg='volto'
  else if(actor==='spalle'&&s>=7)bg='incontro'
  else if(s===14)bg=t>13.55&&t<18.15?'incontro':'giacomo'
 }
 poster(bg)
 hide('world',!use)
 weather(s,t,bg)
 if(!paused)ambience(true)
}
function weather(s,t,bg){
 const w=min(innerWidth,1380),h=Math.round(w*fx.clientHeight/innerWidth)
 if(fx.width!==w||fx.height!==h){fx.width=w;fx.height=h}
 ctx.clearRect(0,0,w,h)
 const snow=s===0||s===3,ember=s===1,storm=bg==='villa'||s===4
 const dust=s===12&&t>11.57||s===13&&t<10.8
 if(reduced&&!dust)return
 if(storm||snow||ember){
   ctx.lineWidth=max(1,w/1450);ctx.lineCap='round'
   for(let j=0;j<4;j++){
     ctx.beginPath()
     const v=.36+.27*j
     for(let i=1;i<(storm?160:snow?108:35);i++){
      const q=i+13*j
      const x=((q*.61803+(storm?-.21:snow?.25:.045)*t*v+.022*sin(t+q))%1+1)%1*w
      const y=((i*.17173+v*t*(storm?1.58:snow?.156:-.18)+.015*sin(q*1.23+t))%1+1)%1*h
      ctx.moveTo(x,y)
      if(storm)ctx.lineTo(x-3*v,y+19*v)
      else if(snow)ctx.lineTo(x+2.9*v,y+1.47*v)
      else ctx.lineTo(x+.72*v,y-v*1.8)
     }
     ctx.strokeStyle=ember?'rgba(255,167,87,'+.53*v+')':'rgba(229,239,255,'+(storm?.17:.36)*v+')';ctx.stroke()
   }
   if(s===4){
    const k=max(0,1-abs(t-3.11)*20,1-abs(t-3.34)*9,1-abs(t-15.16)*10)
    ctx.fillStyle='rgba(205,225,255,'+.39*k+')';ctx.fillRect(0,0,w,h)
   }
 }else{
   for(let i=0;i<(s===5?72:32);i++){
     const x=(i*.6134+t*.028+.032*cos(i*36+t*.7))%1
     const y=(i*.7812+4+t*.023+.043*sin(i+t*.93))%1
     ctx.fillStyle=s===5?'rgba(28,23,11,.55)':'rgba(255,226,164,.36)'
     ctx.beginPath();ctx.arc(x*w,y*h,.46+i%4*.26,0,PI*2);ctx.fill()
   }
 }
 if(dust){
   const lift=s===12?ease((t-11.57)/1.42)*(1-ease((t-15)/3.8)):ease(t/4)*(1-ease((t-9)/1.8))
   const intensity=s===12?ease((t-11.57)/.83):.24
   for(let j=0;j<25;j++){
    const x=w*(.5+.48*sin(j*3.83+t*.43)*lift),y=h*(.73-.25*lift+.25*cos(j*5.713+t*.54)*lift)
    const r=max(w,h)*(.13+lift*.28)*(.42+(j%6)*.16)
    const g=ctx.createRadialGradient(x,y,0,x,y,r)
    g.addColorStop(0,'rgba(210,151,93,'+(.54*lift*intensity)+')');g.addColorStop(1,'rgba(143,90,49,0)')
    ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r)
   }
 }
}
function contents(notes=false){
 restore=active&&!paused
 if(active)pause()
 panel.showModal()
 const item=notes?$('notes'):active?$('stops').querySelector('[aria-current=true]'):$('stops')
 item?.scrollIntoView({block:notes?'start':'center'})
}
for(const [j,item] of data.entries()){
 if([0,7,12,14].includes(j)){
  const label=document.createElement('h3')
  label.textContent=({0:'Sulle orme dell’Islandese',7:'Ai piedi della montagna',12:'I due finali',14:'Dopo il dialogo'})[j]
  $('stops').append(label)
 }
 const b=document.createElement('button')
 b.innerHTML='<span>'+pad(j+1)+'</span>'+item.title+'<span>'+clock(Math.round(item.duration))+'</span>'
 b.onclick=()=>{restore=false;panel.close();begin(active&&manual,j)}
 $('stops').append(b)
}
panel.addEventListener('close',()=>{if(active&&restore)play();restore=false})
on('closePanel',()=>panel.close());on('browse',()=>contents());on('chapters',()=>contents());on('credits',()=>contents(true))
on('start',()=>begin());on('again',()=>begin(false,7));on('free',()=>begin(true));on('home',leave)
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
 if(panel.open||e.altKey||e.ctrlKey||e.metaKey)return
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
 const id={Space:'toggle',ArrowLeft:'prev',ArrowRight:'next',Escape:'leave',KeyF:'full',KeyV:'volume',KeyT:'text',KeyM:'chapters'}[e.code]
 if(id&&!e.repeat&&!$(id).hidden){e.preventDefault();$(id).click()}
})
window.addEventListener('keyup',e=>delete keys[e.code])
window.addEventListener('resize',()=>{if(active&&paused)render(0,true)})
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){pauseBridge();resumeLater=active&&!paused&&!panel.open;if(resumeLater)pause()}
 else if(resumeLater&&active){resumeLater=false;play()}
})
window.addEventListener('pagehide',()=>{pauseBridge();if(active)pause()})
$('sky').style.setProperty('--env','url(scene/natura.webp)')
mode('cover');controls()
if(q.get('auto')==='1')begin()
else if(!lite)window.setTimeout(init3D,180)
})()
