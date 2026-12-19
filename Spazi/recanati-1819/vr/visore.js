// Interfaccia nel mondo, comune ai due occhi. Coordinate del pavimento in metri.
import * as T from '../islandese/three.module.min.js'
const {min,max,PI,cos,sin,atan2,hypot,abs}=Math
const W=1440,H=900,ink='#0c1919',gold='#f2d19a',white='#fff7e7'
const wrap=x=>atan2(sin(x),cos(x))
export function headset({renderer,scene,rig,data,names,state,act,ground,can,move,teleport}){
 const xr=renderer.xr
 const canvas=document.createElement('canvas');canvas.width=W;canvas.height=H
 const g=canvas.getContext('2d'),map=new T.CanvasTexture(canvas)
 map.colorSpace=T.SRGBColorSpace;map.generateMipmaps=false;map.minFilter=T.LinearFilter
 const mat=new T.MeshBasicMaterial({map,transparent:true,depthTest:false,depthWrite:false,fog:false,toneMapped:false})
 const sheet=new T.Mesh(new T.PlaneGeometry(2.12,2.12*H/W),mat)
 sheet.visible=false;sheet.renderOrder=910;sheet.frustumCulled=false;scene.add(sheet)
 const controllers=[],ray=new T.Raycaster(),tmp=new T.Vector3(),v=new T.Vector3(),q=new T.Quaternion()
 let compact=false,showUntil=0,gaze=false,actions=[],key='',hot='',menu=false,page=0,start=0,yaw=0,turnLock=false,timer=0,dwell='',tracked=false,raise=false
 const face=(size=36,serif=false)=>{g.font=serif?size+'px Libro, Georgia, serif':'500 '+size+'px Arial, sans-serif'}
 function label(text,x,y,color=white,align='center',width=1330){
  g.textAlign=align;g.textBaseline='middle';g.fillStyle=color;g.fillText(text,x,y,width)
 }
 function box(x,y,w,h,bg,r=22){
  g.fillStyle=bg;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()
 }
 function button(id,text,x,y,w,h,focus=false){
  const on=hot===id
  box(x,y,w,h,on?white:focus?gold:'#324340',18)
  face(h>=95?41:36);label(text,x+w/2,y+h*.5+1,on||focus?ink:white,'center',w-22)
  actions.push({id,x,y,w,h})
 }
 function lines(text,y,width){
  const words=text.split(/\s+/),rows=[];let s=''
  for(const w of words){
   if(s&&g.measureText(s+' '+w).width>width){rows.push(s);s=''}
   s+=(s?' ':'')+w
  }
  rows.push(s)
  const spacing=min(56,160/rows.length)
  rows.forEach((row,j)=>label(row,W/2,y+(j-(rows.length-1)*.5)*spacing,white,'center',width))
 }
 function draw(s){
  const c=data[s.index],sub=s.subs?s.cue:null,header=s.message||s.loading&&'Cambio di scena…'
  const id=[s.index,s.paused,s.done,s.muted,s.subs,s.guide,sub?.start,header,menu,page,hot,Math.floor(s.time/2),compact,gaze,s.clean].join('|')
  if(id===key)return
  key=id;actions=[];g.clearRect(0,0,W,H)
  if(menu){
   box(0,0,W,H,'rgba(7,20,20,.97)',32)
   face(40,true);label('Il viaggio di Leopardi',54,64,gold,'left')
   button('close','Chiudi',1188,23,215,81,true)
   names.forEach((name,n)=>{
    const x=36+274*n
    button('p'+n,name,x,126,263,85,data[page]?.part===n+1)
   })
   for(let j=0;j<5;j++){
    const i=page+j,d=data[i]
    if(!d||d.part!==data[page].part)break
    const y=228+92*j
    box(36,y,1368,82,hot==='t'+i?'#536452':s.index===i?'#3a4439':'#1b2d2d')
    face(32);label(String(i+1).padStart(2,'0'),72,y+42,gold,'left')
    face(44,true);label(d.title,157,y+44,white,'left',1195)
    actions.push({id:'t'+i,x:36,y,w:1368,h:82})
   }
   button('left','‹ Prima',36,700,220,78)
   button('right','Dopo ›',269,700,220,78)
   button('mode',s.guide?'Tour guidato':'Visita libera',505,700,342,78,s.guide)
   button('recenter','Ricentra',863,700,298,78)
   button('exit','Esci',1175,700,229,78)
   face(31);label('Punta a terra per spostarti  ·  Seleziona una tappa per ascoltarla',W/2,836,gold)
  }else if(!s.clean||header||s.done){
   const info=header||s.done&&(s.index===data.length-1?'Il viaggio è finito. Puoi riascoltare una tappa o uscire.':'Scegli Avanti per proseguire.')
   if(info||sub){
    box(0,390,W,243,'rgba(7,18,18,.88)')
    face(31);label(info?'CON LEOPARDI':sub.speaker||c.where,W/2,432,gold)
    face(49,true);lines(info||sub.text,534,1350)
   }
   if(compact){map.needsUpdate=true;return}
   box(0,652,W,248,'rgba(7,18,18,.92)')
   face(37,true);label((s.index+1)+' / '+data.length+'    '+c.title,34,707,white,'left',1130)
   face(29);label(s.guide?'Tour guidato':'Visita libera',1400,706,gold,'right',216)
   box(32,747,1376,6,'#41534f',2);box(32,747,max(1,1376*s.time/c.duration),6,gold,2)
   button('prev','‹',30,777,103,101)
   button('play',s.done?'Riascolta':s.paused?'Riprendi':'Pausa',148,777,240,101,s.paused&&!s.done)
   button('next',s.index===64?'Inizio':'Avanti ›',404,777,224,101,s.done)
   button('list','Tappe',644,777,185,101)
   button('mute',s.muted?'Audio off':'Audio',845,777,212,101,!s.muted)
   button('subs',s.subs?'Testo':'Testo off',1073,777,200,101,s.subs)
   if(!gaze)button('clean','–',1289,777,118,101)
  }
  map.needsUpdate=true
 }
 function open(on){
  if(menu!==on)act(on?'openMenu':'closeMenu')
  menu=on;key='';raise=true;showUntil=performance.now()+2600
  if(on){
   const i=state().index,first=data.findIndex(x=>x.part===data[i].part)
   page=first+5*Math.floor((i-first)/5)
  }
 }
 function choose(id){
  if(state().loading)return
  if(!id){if(state().clean)act('clean');else open(!menu);return}
  if(id==='list'||id==='close'){open(id==='list');return}
  if(id==='right'){
   const p=data[page].part,offset=data.slice(page).findIndex(x=>x.part!==p)
   page=offset>0&&offset<5?page+offset:page+5
   if(page>=data.length)page=0
   return
  }
  if(id==='left'){
   const end=page?page-1:data.length-1,first=data.findIndex(x=>x.part===data[end].part)
   page=first+5*Math.floor((end-first)/5);return
  }
  if(/^p\d/.test(id)){page=data.findIndex(x=>x.part===Number(id.slice(1))+1);return}
  if(id==='exit'){if(xr.getSession())xr.getSession().end().catch(()=>{});else act('exit');return}
  if(id!=='mode')open(false)
  act(id)
 }
 const ring=new T.Mesh(new T.RingGeometry(.125,.154,36).rotateX(-PI/2),new T.MeshBasicMaterial({color:0xffdf9d,side:T.DoubleSide,transparent:true,opacity:.95,depthWrite:false,fog:false}))
 ring.visible=false;scene.add(ring)
 const reticle=new T.Mesh(new T.RingGeometry(.009,.013,32),new T.MeshBasicMaterial({color:0xffefc2,transparent:true,depthTest:false,depthWrite:false,side:T.DoubleSide,fog:false}))
 scene.add(reticle);reticle.visible=false;reticle.renderOrder=927
 function target(pos,dir,pointer){
  ray.set(pos,dir)
  const hit=ray.intersectObject(sheet,false)[0]
  if(hit){
   const x=hit.uv.x*W,y=(1-hit.uv.y)*H
   const option=actions.find(o=>x>=o.x&&x<o.x+o.w&&y>=o.y&&y<o.y+o.h)
   if(option)return {id:option.id,d:hit.distance}
   if(menu||(!compact&&!state().clean&&y>=652))return {id:'blank',d:hit.distance}
  }
  if(pointer&&!menu&&dir.y<-.13){
   let distance=-pos.y/dir.y,x=0,z=0
   for(let j=0;j<3;j++){x=pos.x+dir.x*distance;z=pos.z+dir.z*distance;distance=(ground(x,z)-pos.y)/dir.y}
   if(distance>.23&&distance<8&&can(x,z))return {x,z,d:distance}
  }
  return null
 }
 function handle(hit){
  if(hit?.id==='blank')return
  if(hit?.x!=null){teleport(hit.x,hit.z);return}
  choose(hit?.id)
 }
 for(let i=0;i<2;i++){
  const o=xr.getController(i)
  const line=new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(),new T.Vector3(0,0,-1)]),new T.LineBasicMaterial({color:0xfad99b,transparent:true,opacity:.44,depthWrite:false,depthTest:false,fog:false}))
  line.renderOrder=921;o.add(line)
  const dot=new T.Mesh(new T.SphereGeometry(.009,10,8),new T.MeshBasicMaterial({color:0xffe3a6,transparent:true,depthWrite:false,depthTest:false,fog:false}))
  o.add(dot);dot.renderOrder=923
  const source={o,line,dot,input:null,hit:null,tap:false}
  controllers.push(source);rig.add(o)
  o.addEventListener('connected',e=>{source.input=e.data})
  o.addEventListener('disconnected',()=>{source.input=null;source.hit=null})
  o.addEventListener('select',()=>{if(xr.isPresenting)handle(source.hit)})
  o.addEventListener('squeezestart',()=>{if(xr.isPresenting)open(!menu)})
 }
 function aim(head,forward,dt){
  const s=state()
  let theta=atan2(-forward.x,-forward.z)
  if(raise||!tracked){yaw=theta;raise=false;tracked=true}
  // Le etichette restano nel luogo durante i piccoli movimenti del capo.
  if(!menu&&abs(wrap(theta-yaw))>1.02)yaw+=wrap(theta-yaw)*min(1,dt*4)
  const center=menu?.13:.40
  sheet.rotation.set(-center,yaw,0,'YXZ')
  sheet.position.set(0,0,-1.92).applyQuaternion(sheet.quaternion).add(head)
  sheet.visible=true;sheet.updateMatrixWorld()
  let hover='',pointer=false,walking=false,activeRing=false
  for(const ctl of controllers){
   const {o,input,line,dot}=ctl
   if(!o.visible||!input||input.targetRayMode==='gaze'){dot.visible=line.visible=false;continue}
   pointer=true
   o.getWorldPosition(tmp);o.getWorldQuaternion(q)
   v.set(0,0,-1).applyQuaternion(q)
   const hit=target(tmp,v,true)
   ctl.hit=hit;line.visible=!!hit||menu;line.scale.z=hit?.d||1.1
   dot.visible=!!hit;dot.position.z=-line.scale.z
   if(hit?.id&&hit.id!=='blank')hover=hit.id
   if(hit?.x!=null){
    activeRing=true;ring.position.set(hit.x,ground(hit.x,hit.z)+.041,hit.z)
   }
   const pad=input.gamepad
   if(!pad)continue
   const axes=pad.axes,u=axes.length>=4?2:0,x=axes[u]||0,y=axes[u+1]||0
   const right=input.handedness==='right'
   if(!menu&&right){
    if(abs(x)>.69&&!turnLock){turnLock=true;act(x>0?'turnR':'turnL');raise=true}
    if(abs(x)<.34)turnLock=false
   }else if(!menu&&hypot(x,y)>.19){move(x,-y,dt);walking=true}
   const tap=!!pad.buttons[4]?.pressed,alt=!!pad.buttons[5]?.pressed
   if(tap&&!ctl.tap)open(!menu)
   if(alt&&!ctl.alt)act('play')
   ctl.tap=tap;ctl.alt=alt
  }
  ring.visible=activeRing;gaze=!pointer;reticle.visible=gaze
  if(!pointer){
   if(s.clean)act('clean')
   const hit=target(head,forward,false)
   hover=hit?.id||''
   reticle.position.copy(head).addScaledVector(forward,1.54)
   reticle.lookAt(head)
   if(hover!==dwell){timer=0;dwell=hover}
   if(hover&&hover!=='blank'&&timer>=0){
    timer+=dt
    if(timer>2){timer=-1;choose(hover)}
   }
   reticle.scale.setScalar(1+max(0,timer)*.49)
  }
  if(forward.y<-.29||hover&&hover!=='blank')showUntil=performance.now()+1900
  compact=!menu&&!s.paused&&!s.done&&!s.message&&performance.now()>showUntil
  hot=hover;draw(s);return walking
 }
 function reset(){menu=false;open(false);sheet.visible=ring.visible=reticle.visible=false;tracked=false;controllers.forEach(c=>{c.hit=null})}
 return {aim,reset,open}
}
