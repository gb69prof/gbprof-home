(()=>{
'use strict'
const $=id=>document.getElementById(id),on=(id,fn)=>$(id).addEventListener('click',fn),hide=(id,x)=>$(id).hidden=x
const write=(id,v)=>{if($(id).textContent!==v)$(id).textContent=v}
const q=new URLSearchParams(location.search),data=window.tappe,canvas=$('world'),voice=$('voice'),seek=$('seek'),panel=$('panel'),fx=$('air'),ctx=fx.getContext('2d')
const {sin,cos,PI,max,min,abs,hypot,floor}=Math,clamp=(n,a=0,b=1)=>max(a,min(b,n)),pad=n=>String(n).padStart(2,'0')
const ease=x=>clamp(x)**2*(3-2*clamp(x)),clock=t=>floor(t/60)+':'+pad(floor(t%60))
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
let lite=q.has('visita')||reduced,muted=['1','true',''].includes(q.get('muted')),subs=true,active=false,paused=false
let chapter=0,scene=data[0],engine=null,promise=null,backup=false,restore=false,token=0,task=0,prevTime=0,stamp=0,lastT=-1
let silent=false,offset=0,origin=0,drag=false,noteTimer,shown=$('sky').firstElementChild,current='soglia',msg='',resumeLater=false
let future=null,cache=[],problem='',anchor=null,retries=0
const track=(n,solo=false)=>(solo?'voci/':'audio/')+pad(n+1)+'.mp3'
const icon=(id,k)=>$(id).querySelector('use').setAttribute('href','#'+k)
const mode=m=>{document.body.dataset.page=m;for(const key of ['cover','game','end'])hide(key,key!==m)}
const guida=$('lettura')
const inserts=[['telaio','silvia'],[],[],['vuota'],['tempesta','incontro'],[],['fuga'],['mano']]
const risorse={
 bruto:'discesa/bruto1',saffo:'discesa/saffo1',volto:'discesa/saffo2',
 gelo:'islandese/scene/islanda',tropici:'islandese/scene/tropici',tempesta:'islandese/scene/fiume',
 incontro:'islandese/scene/incontro',natura:'islandese/scene/natura',africa:'islandese/scene/africa',
 leoni:'islandese/scene/assalto',rovine:'ginestra/scene/foro',formiche:'ginestra/scene/formiche',
 pomo:'ginestra/scene/pomo',pozzo:'ginestra/scene/pozzo',veglia:'ginestra/scene/tetto',
 fuga:'ginestra/scene/fuga',aiuto:'ginestra/scene/braccia'
}
const picture=k=>(risorse[k]?'../'+risorse[k]:'scene/'+k)+'.webp'
const voci={silvia:['A Silvia','A_Silvia'],sabato:['Il sabato del villaggio','Il_sabato_del_villaggio'],infinito:['L’infinito',"L'infinito"],bruto:['Bruto minore','Bruto_minore'],saffo:['Ultimo canto di Saffo','Ultimo_canto_di_Saffo'],islandese:['Dialogo della Natura e di un Islandese','Dialogo_della_Natura_e_di_un_Islandese'],plotino:['Dialogo di Plotino e di Porfirio','Dialogo_di_Plotino_e_di_Porfirio'],ginestra:['La ginestra','La_ginestra']}
const primoPiano=$('fermo')
function notice(s,delay=3800){
 clearTimeout(noteTimer);write('message',s);hide('message',!s);if(s&&delay)noteTimer=setTimeout(()=>hide('message',true),delay)
}
function poster(name){
 if(current===name)return
 current=name
 const pic=shown===$('sky').firstElementChild?$('sky').lastElementChild:$('sky').firstElementChild
 const show=()=>{
  if(current!==name||!pic.naturalWidth||shown===pic)return
  pic.dataset.scena=name
  pic.style.objectPosition=({soglia:'64% 45%',silvia:'69% 49%',vuota:'69% 48%',bruto:'66% 44%',saffo:'41% 40%',festa:'59% 32%',volto:'53% 40%',luna:'50% 35%',aiuto:'51% 57%',incontro:'51% 30%',natura:'59% 30%',pozzo:'48% 55%',imposta:'66% 40%',mano:'48% 47%',pompei:'50% 48%'})[name]||'50% 45%'
  pic.style.zIndex=1;shown.style.zIndex=0;shown.classList.remove('visible');pic.classList.add('visible');shown=pic
 }
 const url=picture(name)
 $('sky').style.setProperty('--env','url("'+new URL(url,document.baseURI).href+'")')
 pic.onload=show;pic.src=url;if(pic.complete)show()
}
function init3D(){
 if(lite||promise)return
 promise=import('./mondo.js').then(m=>m.mondo(canvas)).then(e=>{engine=e;if(active&&chapter>=4)prepareNest();if(active&&paused)render(0,true)}).catch(e=>{console.warn(e);fallback()})
}
function prepareNest(){
 const gameToken=token
 engine?.loadActors().then(()=>{if(token===gameToken&&active&&paused&&chapter>=5)render(0,true)})
}
function fallback(){
 lite=true;engine=null;hide('world',true);controls()
 if(active)notice('3D non disponibile. Il tour continua con immagini, voci e sottotitoli.')
}
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fallback()})
function controls(){
 $('prev').disabled=!chapter
 const p=paused?'Riprendi':'Pausa'
 $('toggle').title=p+' (spazio)';$('toggle').setAttribute('aria-label',p)
 icon('toggle',paused?'play':'pause')
 const off=muted||silent||!!problem
 const label=off?'Attiva la voce':'Disattiva audio'
 $('volume').setAttribute('aria-pressed',String(!off));$('volume').setAttribute('aria-label',label);$('volume').title=label+' (V)'
 icon('volume',off?'mute':'sound')
 hide('riattiva',!active||!!problem||(!silent&&!muted))
 $('text').setAttribute('aria-pressed',String(subs));hide('words',!subs)
 voice.muted=muted;hide('full',!document.fullscreenEnabled)
 $('quality').setAttribute('aria-pressed',String(!lite))
 write('qname',lite?'Immagini · 3D disattivato':'Scena 3D')

}
function preload(){
 const images=[...new Set([scene.image,...scene.lines.map(r=>r.image),...(inserts[chapter]||[]),data[chapter+1]?.lines[0].image].filter(Boolean))]
 cache=images.map(key=>{const im=new Image();im.src=picture(key);return im})
 if(chapter<data.length-1){future=new Audio();future.preload='auto';future.src=track(chapter+1)}
}
// Una traccia stereo per scena contiene voce ed effetti. La lettura senza
// effetti rimane disponibile su un percorso indipendente per il recupero.
function now(){
 const pos=silent?offset+(paused?0:(performance.now()-origin)*.001):(anchor??voice.currentTime)
 return clamp(pos||0,0,scene.duration)
}
function warning(reason=''){
 problem=reason
 hide('ascolto',!reason);hide('continue',!reason);hide('leggiSolo',reason!=='load')
 if(!reason)return
 notice('')
 const failed=reason==='load'
 write('avvisoAudio',failed?'La voce non si è caricata. Ho fermato la scena.':'Per sentire la voce di Giacomo, avvia l’audio qui.')
 write('azioneAudio',failed?'Riprova con la voce':'Ascolta Giacomo')
}
function waitForClick(reason){
 pause();warning(reason);controls();render(0,true)
}
function position(t){
 anchor=t
 // Alcuni browser consentono il posizionamento solo dopo loadedmetadata.
 if(voice.readyState>=1&&!voice.error){
  try{voice.currentTime=t;anchor=null}catch{}
 }
}
voice.addEventListener('loadedmetadata',()=>{
 if(active&&!silent&&anchor!==null)position(anchor)
})
function loadTrack(t,solo=false,force=false){
 token++;backup=solo;silent=false
 const url=track(chapter,solo)
 if(force||voice.error||voice.getAttribute('src')!==url){
   voice.src=force?url+'?ripresa='+(++retries):url
   voice.load()
 }
 position(t);lastT=-1;stamp=performance.now()
}
function recover(){
 if(!active||silent||paused)return
 const t=Math.max(now(),lastT,0)
 if(backup){
  anchor=t
  waitForClick('load')
  return
 }
 loadTrack(t,true)
 notice('Riprendo con la sola voce di Giacomo.',2300)
 play()
}
function play(){
 if(!active)return
 if(problem){resumeVoice();return}
 paused=false;stamp=origin=prevTime=performance.now();controls()
 const k=++token
 if(!silent){
   if(voice.error){recover();return}
   voice.play().catch(e=>{
    if(k!==token||paused||!active||e.name==='AbortError')return
    if(e.name==='NotAllowedError'){waitForClick('gesture');return}
    recover()
   })
 }
 cancelAnimationFrame(task);task=requestAnimationFrame(loop)
}
function pause(){
 if(paused||!active)return
 if(silent)offset=now()
 paused=true;token++;voice.pause();cancelAnimationFrame(task);controls()
}
function resumeVoice(){
 if(!active)return
 const reload=silent||problem==='load'||voice.error
 const at=now()
 muted=false;warning();notice('')
 if(reload)loadTrack(at,false,true)
 controls()
 play()
}
function setVolume(){
 if(problem||silent){resumeVoice();return}
 muted=!muted;controls()
 if(!muted&&!paused)play()
}
function captionsOnly(){
 offset=now();voice.pause();token++;silent=true;subs=true;warning();notice('');play()
}
function select(n,t=0,stopped=false){
 if(n>=data.length){finish();return}
 if(n<0)return
 cancelAnimationFrame(task);voice.pause();warning()
 chapter=n;scene=data[n];token++;active=true;paused=stopped;silent=false
 lastT=-1;drag=false;hide('continue',true);notice('');mode('game')
 document.body.dataset.luz=chapter<3?'ricordo':chapter===3?'frattura':'vero'
 $('game').dataset.step=String(chapter+1)
 write('where',pad(chapter+1)+' / 08  ·  '+scene.where);write('title',scene.title)
 $('next').title=n===data.length-1?'Concludi':'Scena successiva (→)'
 $('next').setAttribute('aria-label',$('next').title)
 document.querySelectorAll('#stops button').forEach((b,i)=>b.setAttribute('aria-current',String(i===chapter)))
 seek.max=scene.duration;seek.value=t
 loadTrack(t)
 controls();init3D();preload()
 if(chapter>=4)prepareNest()
 if(!stopped)play()
 render(0,true)
}
function begin(step=0,explicit=false){
 if(explicit)muted=false
 select(step);$('toggle').focus({preventScroll:true})
}
function exit(){
 cancelAnimationFrame(task);warning();active=false;paused=true;token++;voice.pause();hide('world',true);hide('continue',true)
 delete document.body.dataset.luz;hide('fermo',true);hide('eco',true);hide('message',true);ctx.clearRect(0,0,fx.width,fx.height)
}
function comparison(){
 const v=+$('sguardo').value
 $('confronto').style.setProperty('--pos',v+'%')
 document.querySelector('.recanati').hidden=v<24;document.querySelector('.vesuvio').hidden=v>76
 $('sguardo').setAttribute('aria-valuetext','Recanati '+v+' per cento, Vesuvio '+(100-v)+' per cento')
}
$('sguardo').addEventListener('input',comparison)
function finish(){
 exit();mode('end');$('sguardo').value=50;comparison()
 $('again').focus({preventScroll:true})
}
function leave(){exit();mode('cover');poster('soglia');controls();$('start').focus({preventScroll:true})}
function setTime(t){
  if(silent){offset=t;origin=performance.now()}else{position(t);if(!paused&&voice.paused)play()}
 stamp=performance.now();lastT=-1;render(0,true)
}
function loop(time){
 if(!active||paused)return
 const t=now(),dt=clamp((time-prevTime)/1000,0,.1);prevTime=time
 {
  if(!silent){
    if(t!==lastT){stamp=time;lastT=t}
    else if(time-stamp>8000&&!drag){recover();return}
  }
  if(!drag&&(t>=scene.duration-.012||(!silent&&voice.ended))){select(chapter+1);return}
 }
 render(dt)
 if(active&&!paused)task=requestAnimationFrame(loop)
}
function linesAt(t){
 let row=scene.lines[0]
 for(const d of scene.lines)if(t>=d.start-.25)row=d
 const local=t-row.start
 let part=''
 if(local>=-.05&&local<row.duration+.11){
   for(const [start,text] of row.cues)if(start<=clamp(local/row.duration))part=text
 }
 let by='Giacomo Leopardi',soundCue=false
 if(!part){
   if(chapter===0&&row.id===1&&local>row.duration+.2&&local<row.duration+5.7){part='Filo di lino, non ti spezzare…';by='Silvia · Canto';soundCue=true}
   if(row.id===31&&local>2.11&&local<4.16){part='[L’acqua gorgoglia]';by='';soundCue=true}
   if(row.id===39&&local>row.duration+.56&&local<row.duration+2.78){part='[Tre colpi sul legno]';by='';soundCue=true}
 }
 $('words').classList.toggle('fx',soundCue)
 write('speaker',part?by:'')
 write('phrase',part)
 return [row,(row.lip?.[floor(local*32)]||0)/100]
}
function render(dt,force=false){
 const t=now(),s=chapter

 if(!drag)seek.value=t
 seek.style.setProperty('--pos',100*t/scene.duration+'%')
 write('clock',clock(t)+' / '+clock(Math.round(scene.duration)))
 write('remaining','Restano '+clock(Math.ceil(data.slice(s).reduce((a,b)=>a+b.duration,0)-t)))
 const [row,lip]=linesAt(t),local=t-row.start,id=row.id
 let bg=row.image,actor=row.actor,tShot=t
 const view={clock:t}
 // Lo stesso davanzale riappare dopo Saffo. La seconda volta la luce è fredda.
 if(id===1&&local>=row.duration-.18){actor='foto';bg='silvia'}
 if(id===2&&local>2)bg='telaio'
 if(id===3&&local<3)bg='soglia'
 if(id===20&&local>=row.cues[1][0]*row.duration)bg='vuota'
 if(id===22&&local>5)bg='tempesta'
 if(id===23&&local<3.5)bg='incontro'
 if(actor==='formiche'){
   tShot=clamp(12.5+t-(scene.lines[2].start-.93),0,19)
   bg=tShot<12.5?'formiche':'pomo'
 }
 if(id===32&&local>row.duration*.53)bg='fuga'
 if(id===36)view.piega=ease((local/row.duration-.15)*1.95)
 if(id===39&&local>row.duration+.25)bg='mano'
 if(id===40&&local<.2)bg='mano'
 let use=false
 if(engine&&!lite&&actor!=='foto'){
   try{use=engine.frame(s,tShot,view,actor,lip)}
   catch(e){console.error('Scena 3D',e);fallback()}
 }
 const still=use?'':actor==='voce'?(s<3?'giovane':s<5?'adulto':'maturo'):actor==='profilo'?(s===2?'colle':'rovine'):actor==='fiore'?(view.piega>.52?'piega':'ramo'):''
 if(still&&primoPiano.dataset.ritratto!==still){
  primoPiano.dataset.ritratto=still
  primoPiano.src='fermi/'+still+'.webp'
  primoPiano.style.objectPosition=still==='adulto'?'32% 38%':actor==='fiore'?'50% 50%':'70% 38%'
 }
 const memoria=id===4?ease((local-1.85)/1.28)*(1-ease((local-4.12)/2.14)):0
 hide('eco',memoria<=0||reduced)
 if(memoria>0&&!reduced)$('eco').style.opacity=.66*memoria
 hide('fermo',!still)
 poster(bg)
 hide('world',!use)
 atmosfera(s,t,bg)

}
function atmosfera(s,t,bg){
 const w=min(innerWidth,1360),h=Math.round(w*fx.clientHeight/innerWidth)
 if(fx.width!==w||fx.height!==h){fx.width=w;fx.height=h}
 ctx.clearRect(0,0,w,h)
 if(reduced||lite)return
 // L’aria illuminata dal sole in principio, polvere pesante alla fine.
 const cenere=['imposta','lava','pompei','rovine','fiore'].includes(bg)
 if(s<3||cenere){
   for(let i=0;i<(cenere?51:89);i++){
    const z=(i*39%29)/29,amp=cenere?.3:1
    const x=((i*.618033+z*t*.017+.02*sin(i*1.13+.52*t)*amp)%1+1)%1
    const y=(i*.381966+z*t*(cenere?.077:.009)+.024*cos(i+.76*t)*amp+3)%1
    const a=cenere?.32*z:(.12+.18*sin(i+.42*t))*Math.min(.95,x*1.7)
    if(a<=0)continue
    const r=(.39+z*z*(cenere?.73:1.44))*clamp(w/900,.68,1.4)
    ctx.beginPath();ctx.arc(x*w,y*h,r,0,PI*2)
    ctx.fillStyle=(cenere?'rgba(206,205,201,':'rgba(255,239,199,')+a+')'
    ctx.fill()
   }
 }
}
function readCanto(){
 restore=active&&!paused
 pause()
 write('riferimento',pad(chapter+1)+' · '+scene.where)
 write('titoloGuida',scene.idea);write('domanda',scene.domanda);write('nota',scene.nota)
 const refs=$('fonti');refs.textContent=''
 for(const key of scene.fonti){
  const b=document.createElement('a'),[title,slug]=voci[key]
  b.href='https://it.wikisource.org/wiki/'+(slug.startsWith('Dialogo')?'Operette_morali/':'Canti_(Leopardi_-_Ginzburg)/')+slug
  b.target='_blank';b.rel='noopener'
  b.innerHTML=title+'<svg><use href="#arrow"/></svg>'
  refs.append(b)
 }
 const list=$('copione');list.textContent=''
 for(const r of scene.lines){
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
 const group=['La memoria e l’attesa','','','Le illusioni alla prova','','Il vero e la solidarietà','',''][j]
 if(group){
  const label=document.createElement('h3')
  label.textContent=group
  $('stops').append(label)
 }
 const b=document.createElement('button')
 b.innerHTML='<span>'+pad(j+1)+'</span><img loading="lazy" src="'+picture(item.image)+'" alt="">'+item.title+'<span>'+clock(Math.round(item.duration))+'</span>'
 b.onclick=()=>{restore=false;panel.close();begin(j)}
 $('stops').append(b)
}
panel.addEventListener('close',()=>{if(active&&restore)play();restore=false})
on('closePanel',()=>panel.close());on('browse',()=>contents());on('chapters',()=>contents());on('credits',()=>contents(true))
on('start',()=>begin(0,true));on('again',()=>begin(0,true));on('endIndex',()=>contents());on('home',leave)
on('quality',()=>{lite=!lite;if(!lite)init3D();controls()})
on('leave',leave);on('continue',resumeVoice);on('riattiva',resumeVoice);on('leggiSolo',captionsOnly);on('toggle',()=>paused?play():pause())
on('next',()=>select(chapter+1));on('prev',()=>select(chapter-1))
on('text',()=>{subs=!subs;controls()});on('volume',setVolume)
on('full',()=>{if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});else document.documentElement.requestFullscreen().catch(()=>{})})
seek.addEventListener('input',()=>setTime(+seek.value))
seek.addEventListener('pointerdown',()=>drag=true)
for(const e of ['pointerup','pointercancel','blur'])window.addEventListener(e,()=>{drag=false})
voice.addEventListener('error',()=>{if(voice.error)recover()})
window.addEventListener('keydown',e=>{
 if(!active||panel.open||guida.open||e.altKey||e.ctrlKey||e.metaKey)return
 if(e.target===seek&&e.key.startsWith('Arrow'))return
 if(e.code==='Space'&&e.target.closest('button')&&e.target!==$('toggle')&&e.target.matches(':focus-visible'))return
 const id={Space:'toggle',ArrowLeft:'prev',ArrowRight:'next',Escape:'leave',KeyF:'full',KeyV:'volume',KeyT:'text',KeyM:'chapters',KeyL:'leggi'}[e.code]
 if(id&&!e.repeat&&!$(id).hidden){e.preventDefault();$(id).click()}
})

window.addEventListener('resize',()=>{if(active&&paused)render(0,true)})
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){resumeLater=active&&!paused&&!panel.open&&!guida.open;if(resumeLater)pause()}
 else if(resumeLater&&active){resumeLater=false;play()}
})
window.addEventListener('pagehide',()=>{if(active)pause()})
$('sky').style.setProperty('--env','url(../epilogo/scene/soglia.webp)')
mode('cover');controls()
const entry=Number(q.get('scena'))
if(Number.isInteger(entry)&&entry>=1&&entry<=data.length)begin(entry-1)
else if(q.get('auto')==='1')begin()
else if(!lite)window.setTimeout(init3D,180)
})()
