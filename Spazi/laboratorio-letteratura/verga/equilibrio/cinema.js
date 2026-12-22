const notes=["Una casa, tre risposte diverse.", "La stessa costa, due libertà di partire.", "Il formicaio riprende vita. Una formica manca.", "Una lettura documentata e un confronto aperto.", "Il nonno conta cinque dita. In casa sono otto.", "Maruzza prepara la barca e impegna un diritto.", "La giornata intera di Menico.", "Il nonno ricorda le rimesse dei Cipolla.", "Mena ha già cominciato ad aiutarlo.", "La cucina cambia prima del ritorno.", "Mazzarò sa quando una schiena si raddrizza.", "Per riparare un torto gli serve una figlia libera.", "Un confetto comprato non porta un invito.", "Sul legno è rimasta la mano del padre.", "Il pane prima, il furto per curarlo poi.", "La sfida resta. Cambia il debito di Turiddu.", "Pina decide. Maricchia deve obbedire.", "L’ultima parola è un balbettio di Nanni.", "Il letto c’è. Manca il latte.", "Le venti onze arrivano troppo tardi.", "Mara non sapeva di quel progetto.", "Si torna a lavorare. Il carbonaio aspetta ancora.", "La precedenza è un diritto. L’offesa arriva lo stesso.", "Il posto vuoto testimonia un’attesa."]
export function cinema(audio){
 const $=id=>document.getElementById(id),shots=[...document.querySelectorAll('.shot')],lens=document.querySelector('.lens'),diary=$('diary')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let idx=-1,scene=0,side=0,sequence=[],current=null,ready=false
 let pending=0,lastTime=-1000
 const stars=Array.from({length:200},()=>[Math.random(),Math.random(),Math.random(),Math.random()*6.28])
 const canvases=[$('dust'),$('stage')]
 function resize(){for(const canvas of canvases){
  canvas.width=Math.min(1880,innerWidth)
  canvas.height=Math.round(canvas.width*innerHeight/innerWidth)
 }}
 resize()
 addEventListener('resize',resize)
 function effects(canvas,t,frame){
  const ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height
  if(!ctx)return
  ctx.clearRect(0,0,w,h)
  const rain=frame===10||frame===16||frame===41
  if(!rain&&frame>4&&![6,29,31,34,36,37,38,49,54,56,60,61,64,70].includes(frame))return
  ctx.fillStyle='#ffdc95'
  if(rain){ctx.lineWidth=1;ctx.strokeStyle='#d2e7ff51';ctx.beginPath()}
  for(let n=0;n<(rain?200:75);n++){
   let [x,y,s,p]=stars[n]
   if(rain){
    let yy=(y+t*(.82+s*.52))%1*h
    let xx=((x+t*(.82+s*.52)*.2)%1)*w
    ctx.moveTo(xx,yy);ctx.lineTo(xx+(4+s*12)*.33,yy+4+s*12)
   }else{
    let xx=(x*w+t*(2+6*s)+Math.sin(t*.37+p)*9)%w
    let yy=(h+y*h-t*(1+4*s)%h+Math.cos(t*.44+p)*8)%h
    ctx.globalAlpha=(.12+.1*Math.sin(p+t*.82))*(frame>4?.45:1)
    ctx.beginPath();ctx.arc(xx,yy,.38+s*1.36,0,6.284);ctx.fill()
   }
  }
  if(rain)ctx.stroke()
  ctx.globalAlpha=1
 }
 function animate(ms){
  requestAnimationFrame(animate)
  if(document.hidden||ms-lastTime<42||reduced.matches)return
  lastTime=ms
  if(!$('home').hidden)effects(canvases[0],ms/1000,0)
  if(ready&&current&&!audio.paused){if(audio.currentTime<13)sync(audio.currentTime);effects(canvases[1],audio.currentTime,current.im);move(audio.currentTime)}
 }
 requestAnimationFrame(animate)
 function move(time){
  if(!current)return
  let pct=Math.min(1,Math.max(0,(time-current.a)/(current.b-current.a)))
  const dir=(scene+idx)%2?1:-1
  const size=1.023+.073*(dir===1?pct:1-pct)
  shots[side].style.transform=reduced.matches?'none':'scale('+size+') translate('+(dir*(pct-.5)*1.62)+'%,'+(.62-pct*1.18)+'%)'
 }
 function show(part,time){
  const wrap=shots[1-side],token=++pending
  const frame=part.im, src='scene/'+frame+'.jpg'
  let next=new Image()
  function onload(){
   if(token!==pending||!ready)return
   const cross=!!current&&((frame<5||frame>=81)!==(current.im<5||current.im>=81))
   const old=shots[side]
   wrap.getAnimations?.().forEach(a=>a.cancel())
   old.getAnimations?.().forEach(a=>a.cancel())
   wrap.style.backgroundImage='url('+src+')'
   wrap.style.zIndex=2;old.style.zIndex=1
   wrap.style.opacity=1;old.style.opacity=current?1:0
   side=1-side
   const oldFrame=current
   current=part
   move(audio.currentTime)
   if(!reduced.matches&&wrap.animate&&oldFrame){
    if(cross){
     wrap.animate([{clipPath:'circle(0% at 50% 50%)',filter:'blur(6px)'},{clipPath:'circle(31% at 50% 50%)',filter:'blur(.5px)',offset:.58},{clipPath:'circle(76% at 50% 50%)',filter:'blur(0)'}],{duration:1430,easing:'cubic-bezier(.3,.2,.32,1)'})
     lens.animate([{transform:'scale(.1)',opacity:0},{transform:'scale(.67)',opacity:.58,offset:.38},{transform:'scale(2.2)',opacity:0}],{duration:1410,easing:'ease-out'})
    }else wrap.animate([{opacity:0},{opacity:1}],{duration:920})
   }
   diary.hidden=frame!==4
   if(frame===4){
    let note=notes[scene-1]
    diary.lastElementChild.textContent=note
    if(!reduced.matches)diary.animate?.([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:1100})
   }
   if(sequence[idx+1]){let im=new Image();im.src='scene/'+sequence[idx+1].im+'.jpg'}
  }
  next.onload=onload
  next.onerror=()=>{if(token===pending)diary.hidden=true}
  next.src=src
 }
 const film=$('gesto')
 let slot=[-1,-1],held=false
 function sync(t){
  const [a,b]=slot,visible=ready&&t>=a&&t<b
  if(!visible){
   if(!film.paused)film.pause()
   if(held){film.style.opacity='0';held=false}
   return
  }
  const position=Math.min(2.28,Math.max(.001,(t-a)/1.26))
  if(film.readyState<1)return
  held=true
  if(Math.abs(film.currentTime-position)>.17||audio.paused&&Math.abs(film.currentTime-position)>.04){
   try{film.currentTime=position}catch{}
  }
  film.style.opacity=film.readyState>=2?'1':'0'
  const r=audio.playbackRate/1.26
  if(Math.abs(film.playbackRate-r)>.002)film.playbackRate=r
  if(!audio.paused&&audio.readyState>1&&position<2.26&&film.paused){
   film.play().catch(()=>{if(held)try{film.currentTime=position}catch{}})
  }else if(audio.paused||position>=2.26){if(!film.paused)film.pause()}
 }
 audio.addEventListener('pause',()=>film.pause())
 audio.addEventListener('waiting',()=>film.pause())
 audio.addEventListener('seeking',()=>sync(audio.currentTime))
 function paint(t){
  if(!ready)return
  sync(t)
  let i=0
  while(i<sequence.length-1&&sequence[i+1].a<=t)i++
  if(idx!==i){idx=i;show(sequence[i],t)}
  else if(audio.paused)move(t)
 }
 function play(num,d){
  film.pause();held=false;film.style.opacity='0'
  film.muted=true;film.playsInline=true;slot=d.g
  film.src='gesti/'+num+'.mp4'
  ++pending;ready=true;idx=-1;sequence=[];scene=num
  d.lines.forEach(([im],i)=>{
   const last=sequence[sequence.length-1]
   if(last?.im===im)return
   const a=i?d.c.find(c=>c[4]===i)[0]-.23:0
   if(last)last.b=a
   sequence.push({a,b:d.d,im})
  })
  paint(Math.min(d.d,0))
 }
 function stop(){pending++;ready=false;sync(0);current=null;diary.hidden=true;shots.forEach(x=>x.style.opacity=0)}
 return {play,paint,stop}
}
