(()=>{
'use strict';
const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const video=q('video'),cover=q('.cover'),rows=all('.chapter'),problem=q('.problem');
const times=window.capitoli||[0];
let pendingSeek=null,active=-1;
const clock=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
function time(node,s){
 if(!Number.isFinite(s))return;
 node.textContent=clock(s);
 node.dateTime='PT'+Math.floor(s)+'S';
}
function mark(i){
 if(active===i)return;
 active=i;
 rows.forEach((b,j)=>{if(j===i)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')});
 q('#count').textContent=String(i+1).padStart(2,'0')+' / 09';
}
function sync(){
 const t=video.currentTime+.04;
 let i=0;
 while(i+1<times.length&&t>=times[i+1])i++;
 mark(i);
}
const reveal=()=>{cover.hidden=true};
let prepared=false,hls=null;
const url='v/Film.m3u8';
function prepare(target){
 if(prepared)return;
 prepared=true;
 if(video.canPlayType('application/vnd.apple.mpegurl') && (!window.Hls || !Hls.isSupported() || /^((?!chrome|android|crios|edg).)*safari/i.test(navigator.userAgent))){
  video.src=url;
 }else if(window.Hls && Hls.isSupported()){
  hls=new Hls({startPosition:target,maxBufferLength:38,maxMaxBufferLength:82,maxBufferSize:8500000,backBufferLength:40,capLevelToPlayerSize:true});
  hls.on(Hls.Events.ERROR,(e,d)=>{if(d.fatal){problem.hidden=false}});
  hls.loadSource(url);hls.attachMedia(video)
 }else{loadFull(target)}
}
let whole;
async function loadFull(target){
 const el=q('.fallback');el.disabled=true; problem.hidden=false;
 try{
  if(hls){hls.destroy();hls=null}
  if(!whole){
   const parts=['init.mp4',...Array.from({length:35},(_,i)=>'p'+String(i).padStart(2,'0')+'.m4s')],data=[];
   for(let i=0;i<parts.length;i+=4){
    el.textContent='Caricamento '+Math.round(i/parts.length*100)+'%';
    data.push(...await Promise.all(parts.slice(i,i+4).map(async p=>{let f=await fetch('v/'+p);if(!f.ok)throw Error();return f.blob()})))
   }
   whole=URL.createObjectURL(new Blob(data,{type:'video/mp4'}))
  }
  video.src=whole;pendingSeek=target;problem.hidden=true;video.play().catch(()=>{});
 }catch{problem.hidden=false}
 finally{el.disabled=false;el.textContent='caricare tutto il video'}
}
q('.fallback').addEventListener('click',()=>loadFull(video.currentTime||times[Math.max(active,0)]));
function launch(i,jump){
 prepare(times[i]||0);

 reveal();problem.hidden=true;
 if(i!==null){
   mark(i);
   const target=times[i];
   if(video.readyState>=1)video.currentTime=target;
   else pendingSeek=target;
 }
 const p=video.play();
 if(p)p.catch(e=>{if(e.name!=='AbortError')problem.hidden=false});
 video.focus({preventScroll:true});
 if(jump||video.getBoundingClientRect().top<-10)
  q('#film').scrollIntoView({block:'start'});
}
video.addEventListener('loadedmetadata',()=>{
 if(pendingSeek!==null){video.currentTime=pendingSeek;pendingSeek=null}
 time(q('.start time'),video.duration)
});
video.addEventListener('timeupdate',sync);
video.addEventListener('seeking',sync);
video.addEventListener('play',reveal);
video.addEventListener('playing',()=>{problem.hidden=true});
video.addEventListener('error',()=>{problem.hidden=false});
time(q('.start time'),window.durata);
mark(0);
cover.hidden=false;
cover.addEventListener('click',()=>launch(0,false));
all('[data-ch]').forEach(btn=>{
 const i=Number(btn.dataset.ch);
 if(!Number.isFinite(times[i])){btn.disabled=true;return}
 time(btn.querySelector('time'),times[i]);
 btn.addEventListener('click',()=>launch(i,btn.classList.contains('jump')));
});
all('.copy-btn').forEach(btn=>{
 let timer;
 btn.addEventListener('click',async()=>{
   const p=btn.previousElementSibling,label=btn.querySelector('span');
   const select=()=>{
    const r=document.createRange(),s=window.getSelection();
    r.selectNodeContents(p);s.removeAllRanges();s.addRange(r);
   };
   try{
    await navigator.clipboard.writeText(p.textContent);
    label.textContent='Richiesta copiata';
   }catch{
    select();
    let ok=false;
    try{ok=document.execCommand('copy')}catch{}
    if(ok){label.textContent='Richiesta copiata';window.getSelection().removeAllRanges()}
    else label.textContent='Testo selezionato. Usa Copia.';
   }
   clearTimeout(timer);
   timer=setTimeout(()=>label.textContent='Copia la richiesta',3600);
 });
});
})();
