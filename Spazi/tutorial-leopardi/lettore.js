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
 if(pendingSeek!==null)return;
 const t=video.currentTime+.04;
 let i=0;
 while(i+1<times.length&&t>=times[i+1])i++;
 mark(i);
}
const quality=q('.quality');
const mp4=video.getAttribute('src'),hdUrl='v/Film.m3u8';
const nativeHD=video.canPlayType('application/vnd.apple.mpegurl');
let hd=false,hls=null,waitTimer=0,loadId=0,lastPosition=0;
function showQuality(){
 if(nativeHD || (window.Hls && Hls.isSupported()))quality.hidden=false;
}
showQuality();
window.addEventListener('load',showQuality,{once:true});
function clearWait(){
 clearTimeout(waitTimer);
 waitTimer=0;
 problem.hidden=true;
}
function alertUser(error){
 clearWait();
 q('.problem span').textContent=error?'La riproduzione si è interrotta.':'Il video tarda a partire.';
 problem.hidden=false;
}
function watch(){
 if(waitTimer || video.ended)return;
 lastPosition=video.currentTime;
 waitTimer=setTimeout(()=>alertUser(false),8000);
}
function seek(t){
 pendingSeek=t;
 if(video.readyState>=1){
   pendingSeek=null;
   if(Math.abs(video.currentTime-t)>.015)video.currentTime=t;
 }
}
function play(){
 const id=loadId;
 cover.hidden=true;
 clearWait();
 watch();
 const p=video.play();
 if(p)p.catch(e=>{if(id===loadId && e.name!=='AbortError')alertUser(true)});
}
function changeQuality(){
 const t=video.ended?0:(pendingSeek??video.currentTime);
 loadId++;
 if(hls){hls.destroy();hls=null}
 hd=!hd;
 quality.setAttribute('aria-pressed',String(hd));
 quality.innerHTML=hd?'Torna alla versione leggera <span>MP4</span>':'Alta definizione <span>720p</span>';
 pendingSeek=t;
 if(!hd || nativeHD){
  video.src=hd?hdUrl:mp4;
 }else{
  hls=new Hls({startPosition:t,maxBufferLength:38,maxMaxBufferLength:82,maxBufferSize:8500000,backBufferLength:40});
  hls.on(Hls.Events.ERROR,(e,d)=>{if(d.fatal)alertUser(true)});
  hls.loadSource(hdUrl);
  hls.attachMedia(video);
 }
 play();
}
quality.addEventListener('click',changeQuality);
function launch(i,jump){
 if(video.error){
  if(hd){pendingSeek=times[i];changeQuality();return}
  video.load();
 }
 mark(i);
 seek(times[i]);
 play();
 video.focus({preventScroll:true});
 if(jump||video.getBoundingClientRect().top<-10)
  q('#film').scrollIntoView({block:'start'});
}
video.addEventListener('loadedmetadata',()=>{
 if(pendingSeek!==null)seek(pendingSeek);
 time(q('.start time'),video.duration);
});
video.addEventListener('timeupdate',()=>{
 sync();
 if(video.paused || video.seeking || video.error || pendingSeek!==null)return;
 if(video.currentTime>lastPosition+.1)clearWait();
 lastPosition=video.currentTime;
});
video.addEventListener('seeking',()=>{sync();if(!video.paused)watch()});
video.addEventListener('seeked',()=>{lastPosition=video.currentTime;if(video.readyState>=3)clearWait()});
video.addEventListener('play',()=>{cover.hidden=true;watch()});
video.addEventListener('waiting',()=>{if(!video.paused)watch()});
video.addEventListener('playing',clearWait);
video.addEventListener('pause',()=>{if(!video.error)clearWait()});
video.addEventListener('ended',clearWait);
video.addEventListener('error',()=>alertUser(true));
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
