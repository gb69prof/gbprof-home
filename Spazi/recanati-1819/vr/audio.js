// La voce è l'orologio della scena. Un percorso diretto preserva le parole anche
// quando il visitatore dà le spalle a chi sta parlando. Il resto arriva dal luogo.
export function player(onFinish,notify){
 let lastGain=-1,a=new Audio(),ctx,spatial,panVol,direct,level,analyser,samples,bed3,bed4,clip,scene,n=0,stamp=0,prev=0,serial=0,muted=false,paused=true,failure=false,done=false,t=0,plain=false,stalls=0,retried=false,phase=0
 const preload=new Audio()
 preload.preload='auto'
 function unlock(){
  if(ctx){if(ctx.state!=='running')ctx.resume().catch(()=>{});return}
  try{
   ctx=new (window.AudioContext||window.webkitAudioContext)()
   ctx.resume().catch(()=>{})
   spatial=ctx.createPanner();spatial.panningModel='HRTF';spatial.rolloffFactor=.035;spatial.refDistance=2
   direct=ctx.createGain();panVol=ctx.createGain();level=ctx.createGain()
   analyser=ctx.createAnalyser();analyser.fftSize=256;samples=new Uint8Array(analyser.fftSize)
   const source=ctx.createMediaElementSource(a)
   source.connect(analyser);analyser.connect(direct);analyser.connect(spatial)
   spatial.connect(panVol);panVol.connect(level);direct.connect(level);level.connect(ctx.destination)
   direct.gain.value=.55;panVol.gain.value=.56;level.gain.value=muted?0:1
  }catch{plain=true}
  try{bed3=window.sound3();bed4=window.sound4()}catch{}
 }
 function hush(){
  bed3?.update(0,0,false,false,0);bed4?.update(0,0,false,false,0)
 }
 function pause(){paused=true;serial++;a.pause();hush()}
 function problem(){
  pause();failure=true;notify('Audio fermo. Premi Riprendi per riascoltare.')
 }
 function run(){
  if(!clip||done)return
  const ticket=++serial
  paused=false;stalls=0;prev=-1;stamp=performance.now()
  if(ctx?.state==='suspended')ctx.resume().catch(()=>{})
  a.play().catch(e=>{if(ticket===serial&&!paused&&e.name!=='AbortError')problem()})
 }
 function point(time,retry=false){
  serial++;if(!retry)retried=false
  t=Math.min(scene.duration-.05,Math.max(0,time))
  n=scene.clips.findLastIndex(c=>t>=c.start)
  clip=scene.clips[Math.max(n,0)]
  a.pause()
  if(a.error||a.getAttribute('src')!==clip.url||retry){
   a.src=clip.url
   a.load()
  }
  a.onloadedmetadata=null
  const pos=Math.max(0,t-clip.start)
  try{a.currentTime=pos}catch{a.onloadedmetadata=()=>{if(clip)a.currentTime=pos}}
  a.volume=clip.volume
  a.muted=muted
  done=false;failure=false
  const next=scene.clips[n+1]
  if(next&&preload.getAttribute('src')!==next.url)preload.src=next.url
  if(!paused)run()
 }
 function start(s,time=0,hold=false){
  pause();scene=s;paused=hold;point(time)
 }
 function resume(){
  if(!clip)return
  if(failure||done){paused=false;point(done?0:t,failure);return}
  run()
 }
 function mute(){
  muted=!muted;a.muted=muted
  if(level)level.gain.value=muted?0:1
  if(muted)hush()
 }
 function update(dt,source,listener,forward,walking){
  if(!clip||paused||done)return
  if(a.error){if(!retried){retried=true;point(t,true)}else problem();return}
  if(a.ended||a.currentTime>=clip.duration-.018){
   if(n+1<scene.clips.length)point(scene.clips[n+1].start)
   else{pause();t=scene.duration;done=true;onFinish();return}
  }
  if(a.currentTime!==prev){stamp=performance.now();prev=a.currentTime;stalls=0}else stalls++
  if(stalls>8&&performance.now()-stamp>11500){if(!retried){retried=true;point(t,true)}else problem();return}
  t=clip.start+a.currentTime
  if(!plain&&ctx&&spatial&&source){
   const ear=ctx.listener,fwd=forward
   if(ear.positionX){
    ear.positionX.value=listener.x;ear.positionY.value=listener.y;ear.positionZ.value=listener.z
    ear.forwardX.value=fwd.x;ear.forwardY.value=fwd.y;ear.forwardZ.value=fwd.z
    spatial.positionX.value=source.x;spatial.positionY.value=source.y+1.48;spatial.positionZ.value=source.z
   }else{
    ear.setPosition(listener.x,listener.y,listener.z);ear.setOrientation(fwd.x,fwd.y,fwd.z,0,1,0)
    spatial.setPosition(source.x,source.y+1.48,source.z)
   }
   const w=scene.part===5?.30:clip.url.includes('sound-aria')?0:.58
   if(w!==lastGain){
    lastGain=w
    panVol.gain.setTargetAtTime(w,ctx.currentTime,.07)
    direct.gain.setTargetAtTime(1-w*.76,ctx.currentTime,.07)
   }
  }
  if(!muted){
   if(walking)phase+=dt*6.2
   if(scene.part===3)bed3?.update(scene.i,t,true,walking,phase)
   if(scene.part===4)bed4?.update(scene.i,t,true,walking,phase)
  }
 }
 function lips(){
  if(paused||muted)return 0
  if(!samples)return .35+.29*Math.sin(t*21)
  analyser.getByteTimeDomainData(samples)
  let r=0
  for(const k of samples)r+=(k-128)**2
  return Math.min(1,Math.sqrt(r/samples.length)*.053)
 }
 return {start,update,pause,resume,mute,unlock,seek:point,lips,get time(){return t},get done(){return done},get failed(){return failure},get muted(){return muted},get paused(){return paused},get cue(){return scene?.cues.find(c=>t>=c.start&&t<c.end)},get current(){return a}}
}
