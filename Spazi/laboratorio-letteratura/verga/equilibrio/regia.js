import {render} from './quaderno.js'
import {cinema} from './cinema.js'
const $=s=>document.getElementById(s),audio=$('voice'),home=$('home'),movie=$('movie'),end=$('end'),panel=$('panel'),seek=$('seek'),line=$('sub').firstElementChild
const [data,raw]=await Promise.all(['tempi','materiali'].map(f=>fetch(f+'.json').then(r=>r.json())))
const fmt=n=>Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0')
const duration=Math.round(data.reduce((a,b)=>a+b.d,0))
$('sceneCount').textContent=data.length+' scene'
$('runtime').textContent=Math.floor(duration/60)+' min '+Math.round(duration%60)+' s'
const gallery=cinema(audio)
const titles=data.map(s=>s.meta[0])
let k=0,showCC=true,resume=false,mode='home',speed=1,quiet,loading=0,recovering=false
let state={k:0,time:0}
try{state=JSON.parse(localStorage.getItem('gbprof_laboratorio_03_v2_pos'))||state;showCC=localStorage.getItem('gbprof_laboratorio_03_cc')!=='off'}catch{}
if(!Number.isInteger(state.k)||!data[state.k]||!Number.isFinite(state.time)||state.time<0||state.time>=data[state.k].d)state={k:0,time:0}
const hash=location.hash.match(/^#scena-(\d+)$/)
if(hash&&Number(hash[1])>=1&&Number(hash[1])<=data.length)state={k:Number(hash[1])-1,time:0}
function cc(){document.querySelectorAll('.cc').forEach(b=>b.setAttribute('aria-pressed',showCC));$('sub').hidden=!showCC;try{localStorage.setItem('gbprof_laboratorio_03_cc',showCC?'on':'off')}catch{}}
cc()
function setHome(){
 $('start').querySelector('span').textContent=state.time>1?'Ripresa · Scena '+(state.k+1):state.k?'Riproduci la scena '+(state.k+1):'Riproduci'
 $('restart').hidden=!(state.time>1||state.k);k=state.k
}
setHome()
function message(s){$('message').textContent=s;$('message').hidden=!s}
function memo(){if(mode!=='movie'||recovering)return;state={k,time:audio.currentTime};try{localStorage.setItem('gbprof_laboratorio_03_v2_pos',JSON.stringify(state))}catch{}}
function show(type){
 mode=type;home.hidden=type!=='home';movie.hidden=type!=='movie';end.hidden=type!=='end'
 if(type!=='movie'){audio.pause();gallery?.stop();message('');setHome();if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});history.replaceState(null,'',location.pathname+location.search)}
 window.scrollTo(0,0)
}
function wake(){movie.classList.remove('quiet');clearTimeout(quiet);if(!audio.paused&&!panel.open)quiet=setTimeout(()=>{if(!audio.paused&&!panel.open)movie.classList.add('quiet')},3800)}
function status(){
 const p=audio.paused,b=$('toggle');b.querySelector('use').setAttribute('href',p?'#play':'#pause');b.title=p?'Riproduci':'Pausa';b.setAttribute('aria-label',b.title);wake()
}
function paint(){
 if(mode!=='movie')return
 const t=audio.currentTime,d=data[k].d
 seek.value=t;seek.style.setProperty('--p',100*t/d+'%');$('clock').textContent=fmt(t)+' / '+fmt(d)
 const cue=data[k].c.find(c=>c[0]<=t&&c[1]+.04>t)
 line.textContent=cue?.[3]||''
 line.classList.toggle('original',!!cue&&!!data[k].ch?.[cue[4]])
 gallery.paint(t)
}
async function listen(){
 message('');$('continue').hidden=true
 try{await audio.play()}catch(e){if(mode==='movie'&&e.name!=='AbortError'){$('continue').hidden=false;wake()}}
}
function go(i,time=0){
 if(i>=data.length){if(panel.open){resume=false;panel.close()}state={k:0,time:0};try{localStorage.removeItem('gbprof_laboratorio_03_v2_pos')}catch{}show('end');$('homeBtn').focus({preventScroll:true});return}
 const newId=++loading
 if(i<0)i=0
 if(panel.open){resume=false;panel.close()}
 audio.pause();k=i;recovering=true;show('movie')
 $('chapter').textContent='Scena '+(i+1)+' / '+data.length+'  ·  '+data[i].meta[2];$('title').textContent=titles[i];$('prev').disabled=i===0
 $('nextScene').title=i===data.length-1?'Conclusione':'Scena successiva';$('nextScene').setAttribute('aria-label',$('nextScene').title)
 history.replaceState(null,'','#scena-'+(i+1))
 seek.max=data[i].d;line.textContent=''

 gallery?.play(i+1,data[i])
 if(audio.getAttribute('src')!=='audio/'+(i+1)+'.mp3')audio.src='audio/'+(i+1)+'.mp3'
 const target=Math.min(time,data[i].d-.25)
 audio.onloadedmetadata=()=>{if(loading===newId){if(target>.05&&Math.abs(audio.currentTime-target)>.45)audio.currentTime=target;audio.playbackRate=speed}}
 try{audio.currentTime=target}catch{}
 audio.defaultPlaybackRate=speed;audio.playbackRate=speed
 recovering=false;paint();listen();wake()

 setTimeout(()=>{if(loading===newId&&mode==='movie'&&audio.readyState<2&&!audio.error)message('Caricamento della voce…')},1600)
}
function openPanel(view){
 if(!panel.open){resume=mode==='movie'&&!audio.paused;audio.pause();panel.showModal()}
 render($('inner'),view,k,raw,data,fmt,mode==='movie'?audio.currentTime:-1);panel.scrollTop=0;$('closePanel').focus({preventScroll:true})
}
panel.addEventListener('close',()=>{if(resume&&mode==='movie')listen();resume=false})
$('closePanel').onclick=()=>panel.close()
panel.addEventListener('click',e=>{if(e.target===panel){let r=panel.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close()}})
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return
 if(b.dataset.open)openPanel(b.dataset.open)
 if(b.dataset.scene!==undefined)go(+b.dataset.scene,Number(b.dataset.at||0))
 if(b.classList.contains('cc')){showCC=!showCC;cc();paint();wake()}
})
$('start').onclick=()=>go(state.k,state.time);$('restart').onclick=()=>go(0)
$('homeBtn').onclick=()=>{show('home');$('start').focus({preventScroll:true})}
$('exit').onclick=()=>{memo();show('home')}
$('prev').onclick=()=>go(k-1);$('nextScene').onclick=()=>go(k+1)
$('toggle').onclick=()=>audio.paused?listen():audio.pause()
$('continue').onclick=()=>{if(audio.error)audio.load();listen()}
$('speed').onclick=()=>{let s=[1,1.15,1.25,.85,.95];speed=s[(s.indexOf(speed)+1)%s.length];audio.playbackRate=speed;$('speed').textContent=String(speed).replace('.',',')+'×'}
$('soundBtn').onclick=()=>{audio.muted=!audio.muted;$('soundBtn').querySelector('use').setAttribute('href',audio.muted?'#mute':'#sound');$('soundBtn').setAttribute('aria-label',audio.muted?'Attiva audio':'Disattiva audio')}
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{message('Schermo intero non disponibile');setTimeout(()=>message(''),2000)}}
if(!document.fullscreenEnabled)$('full').hidden=true
audio.onplay=status;audio.onplaying=()=>{message('');$('continue').hidden=true;status()};audio.onpause=status
audio.onerror=()=>{if(mode==='movie'){message('Traccia audio non disponibile.');$('continue').hidden=false}}
audio.onended=()=>{if(mode==='movie'&&!panel.open)go(k+1)}
let saved=0
audio.ontimeupdate=()=>{paint();if(Date.now()-saved>1900){memo();saved=Date.now()}}
addEventListener('pagehide',memo);seek.oninput=()=>{audio.currentTime=+seek.value;paint();wake()}
movie.addEventListener('pointermove',wake);movie.addEventListener('pointerdown',wake);movie.addEventListener('focusin',wake)
addEventListener('keydown',e=>{
 if(mode!=='movie'||panel.open||e.altKey||e.ctrlKey||e.metaKey)return
 if(e.key===' '&&document.activeElement?.tagName!=='BUTTON'){e.preventDefault();$('toggle').click()}
 if(e.key.toLowerCase()==='c')movie.querySelector('.cc').click()
 if(e.key.toLowerCase()==='f')$('full').click()
 if(e.key==='Escape'&&!document.fullscreenElement)$('exit').click()
 if(e.key==='ArrowRight'&&e.target!==seek)audio.currentTime=Math.min(audio.currentTime+10,data[k].d)
 if(e.key==='ArrowLeft'&&e.target!==seek)audio.currentTime=Math.max(audio.currentTime-10,0)
 wake()
})
