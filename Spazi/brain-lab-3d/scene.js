import * as THREE from 'three';
import {OrbitControls} from '../gravity-lab-3d/vendor/OrbitControls.js';
import {loadAtlas} from './atlas.js';
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
const lobes=['frontal','parietal','temporal','occipital'];
const cortexSites=['motor','somato','broca','language'];
const external=['cerebellum','midbrain','pons','medulla','spinal'];
const regionOf=(y,z)=>{if(z<-1.26+.12*y)return 'occipital';if(y<-.18-.16*z&&z<1.35)return 'temporal';return z>.38-.3*y?'frontal':'parietal'};
function material(c,opts={}){return new THREE.MeshStandardMaterial({color:c,roughness:.67,metalness:.025,...opts})}
function gaussian(x,w){return Math.exp(-Math.pow(x/w,2))}
function hemiGeometry(sign){
 const n=118,m=160,positions=[],indices=[],classes=[],thetaList=[];
 for(let i=0;i<=n;i++){let theta=.001+(Math.PI/2-.001)*i/n,st=Math.sin(theta),ct=Math.cos(theta);
  for(let j=0;j<=m;j++){let p=2*Math.PI*j/m;
   let x=sign*(.045+1.47*ct),y=.24+1.56*st*Math.sin(p),z=2.14*st*Math.cos(p);
   y+=.10*Math.cos(z*.9);x*=1-.10*Math.pow(z/2.3,2);if(y<-.64)y=-.64+(y+.64)*.57;
   let a=Math.atan2(y-.24,z),b=theta;
   let flow=11*a+4.5*Math.sin(2.7*b+2*a)+2.2*Math.sin(5*b-3*a);
   let secondary=15*b+3.0*Math.sin(3*a+2*b)+1.9*Math.cos(7*a-b);
   let grooves=.085*Math.pow(.5+.5*Math.cos(flow),13)+.045*Math.pow(.5+.5*Math.cos(secondary),14);
   let central=.105*gaussian(z-(.38-.3*y),.075)*gaussian(y-.7,.98);
   let lateral=.125*gaussian(y+.18+.16*z,.07)*gaussian(z-.2,1.4);
   let taper=Math.sin(theta*1.4)*Math.min(1,ct*9+.08);
   let depth=(grooves+central+lateral)*taper;
   let normal=V(sign*ct,st*Math.sin(p),st*Math.cos(p)).normalize();
   x-=normal.x*depth;y-=normal.y*depth;z-=normal.z*depth;
   positions.push(x,y,z);classes.push(regionOf(y,z));thetaList.push(depth);
  }}
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){let a=i*(m+1)+j,b=a+m+1;indices.push(a,b,a+1,a+1,b,b+1)}
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));geo.setAttribute('color',new THREE.Float32BufferAttribute(new Float32Array(positions.length),3));geo.setIndex(indices);geo.computeVertexNormals();return {geo,classes,thetaList}
}
function cerebellarGeometry(sign){
 const g=new THREE.SphereGeometry(1,80,64),p=g.attributes.position;
 for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);let fold=.035*Math.pow(.5+.5*Math.cos(34*y+3.4*Math.sin(z*4)),9);let a=1-fold; p.setXYZ(i,sign*.68+.86*x*a,-1.04+.55*y*a,-1.47+.77*z*a)}
 g.computeVertexNormals();return g;
}
export class BrainScene{
 constructor(container,regions,nodes,onPick){
 this.container=container;this.regions=regions;this.nodes=nodes;this.onPick=onPick;this.mode='surface';this.view='lateral';this.selected='frontal';this.active=new Set();this.lesion=null;this.parts=new Map();this.hemi=[];this.pickable=[];this.routeGroup=new THREE.Group();this.route=[];this.routeStep=-1;this.pulseTime=0;this.running=false;this.side=-1;this.rotate=false;this.invalid=true;this.realMeshes=[];this.realAnchors=new Map();this.atlasReady=false;this.colorStyle='natural';this.routeIds=[];this.routeEdges=null;this.routeIntensity=1;this.pulseEdge=null;
 this.scene=new THREE.Scene();this.camera=new THREE.PerspectiveCamera(36,1,.1,100);
 this.renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.6));this.renderer.setClearColor(0x08121d,0);this.renderer.outputColorSpace=THREE.SRGBColorSpace;this.renderer.toneMapping=THREE.ACESFilmicToneMapping;this.renderer.toneMappingExposure=1.22;
 container.append(this.renderer.domElement);this.renderer.domElement.setAttribute('aria-label','Modello 3D del cervello. Trascina per ruotare, usa la rotella o due dita per ingrandire.');this.renderer.domElement.tabIndex=0;
 this.controls=new OrbitControls(this.camera,this.renderer.domElement);this.controls.enableDamping=true;this.controls.dampingFactor=.12;this.controls.minDistance=4;this.controls.maxDistance=22;this.controls.autoRotateSpeed=.75;this.controls.target.set(0,-.23,0);this.controls.enablePan=true;this.controls.addEventListener('change',()=>this.invalid=true);
 this.scene.add(new THREE.HemisphereLight(0xb6dcff,0x534449,2.3));let light=new THREE.DirectionalLight(0xffe4cc,3.5);light.position.set(-5,7,5);this.scene.add(light);let rim=new THREE.DirectionalLight(0x72c9df,2.3);rim.position.set(5,2,-5);this.scene.add(rim);
 let grid=new THREE.GridHelper(12,24,0x3b6275,0x223d50);grid.position.y=-2.83;grid.material.transparent=true;grid.material.opacity=.32;this.scene.add(grid);
 this.anatomy=new THREE.Group();this.scene.add(this.anatomy,this.routeGroup);
 for(let side of [-1,1]){const h=hemiGeometry(side),m=new THREE.Mesh(h.geo,material(0xffffff,{vertexColors:true,side:THREE.DoubleSide}));m.userData={cortex:true,side};this.anatomy.add(m);this.pickable.push(m);this.hemi.push({mesh:m,side,classes:h.classes,grooves:h.thetaList});}
 this.makeStructures();this.marker=new THREE.Mesh(new THREE.SphereGeometry(.085,20,14),new THREE.MeshBasicMaterial({color:0xc4fff3,depthTest:false}));this.marker.renderOrder=9;this.scene.add(this.marker);
 this.routePulse=new THREE.Mesh(new THREE.SphereGeometry(.075,16,12),new THREE.MeshBasicMaterial({color:0xffffff,depthTest:false}));this.routePulse.visible=false;this.routePulse.renderOrder=12;this.scene.add(this.routePulse);
 const canvas=this.renderer.domElement;let start=null;
 canvas.addEventListener('pointerdown',e=>{start={x:e.clientX,y:e.clientY,id:e.pointerId}});canvas.addEventListener('pointerup',e=>{if(!start||start.id!==e.pointerId||Math.hypot(e.clientX-start.x,e.clientY-start.y)>6){start=null;return}start=null;this.pick(e)});
 canvas.addEventListener('keydown',e=>{if(e.key==='+'||e.key==='='){this.zoom(1.14);e.preventDefault()}else if(e.key==='-'){this.zoom(1/1.14);e.preventDefault()}else if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){let off=this.camera.position.clone().sub(this.controls.target),s=new THREE.Spherical().setFromVector3(off);s.theta+=(e.key==='ArrowLeft'?-.15:e.key==='ArrowRight'?.15:0);s.phi=clamp(s.phi+(e.key==='ArrowUp'?-.15:e.key==='ArrowDown'?.15:0),.08,Math.PI-.08);this.camera.position.copy(this.controls.target).add(new THREE.Vector3().setFromSpherical(s));this.controls.update();e.preventDefault()}});
 this.resizeObserver=new ResizeObserver(()=>this.resize());this.resizeObserver.observe(container);this.resize();this.setView('lateral');this.apply();this.frame();this.useAtlas();
 }
 add(id,mesh,side=0){mesh.userData={id,side};this.anatomy.add(mesh);if(!this.parts.has(id))this.parts.set(id,[]);this.parts.get(id).push(mesh);this.pickable.push(mesh);return mesh}
 ellipsoid(id,pos,sc,side=0){let m=new THREE.Mesh(new THREE.SphereGeometry(1,36,24),material(this.regions[id].color));m.position.set(...pos);m.scale.set(...sc);return this.add(id,m,side)}
 tube(id,pts,r,side=0){let curve=new THREE.CatmullRomCurve3(pts.map(p=>V(...p)));return this.add(id,new THREE.Mesh(new THREE.TubeGeometry(curve,52,r,12,false),material(this.regions[id].color)),side)}
 makeStructures(){
 for(let s of [-1,1]){
 this.add('cerebellum',new THREE.Mesh(cerebellarGeometry(s),material(this.regions.cerebellum.color)),s);
 this.ellipsoid('thalamus',[s*.37,-.02,-.28],[.34,.33,.56],s);
 this.ellipsoid('hypothalamus',[s*.15,-.51,.25],[.22,.23,.32],s);
 this.ellipsoid('amygdala',[s*.69,-.53,.49],[.24,.22,.28],s);
 this.tube('hippocampus',[[s*.68,-.61,.25],[s*.82,-.61,-.09],[s*.74,-.63,-.46],[s*.57,-.43,-.91],[s*.38,-.15,-.96]],.14,s);
 this.tube('basal',[[s*.55,.33,.55],[s*.67,.44,.21],[s*.7,.33,-.23],[s*.59,.05,-.55]],.19,s);
 this.ellipsoid('insula',[s*.88,-.16,.13],[.11,.38,.56],s);
 for(let id of ['motor','somato']){let p=this.regions[id].pos.slice();p[0]*=s;this.ellipsoid(id,p,[.09,.24,.11],s)}
 }
 this.ellipsoid('broca',this.regions.broca.pos,[.10,.15,.18],-1);this.ellipsoid('language',this.regions.language.pos,[.11,.16,.20],-1);
 this.tube('callosum',[[0,.11,1.03],[0,.53,.99],[0,.77,.48],[0,.77,-.2],[0,.66,-.85],[0,.27,-1.03]],.125);
 this.ellipsoid('midbrain',[0,-.65,-.35],[.34,.36,.35]);
 this.ellipsoid('pons',[0,-1.10,-.25],[.43,.35,.48]);
 this.ellipsoid('medulla',[0,-1.58,-.44],[.26,.42,.29]);
 this.ellipsoid('spinal',[0,-2.23,-.52],[.17,.47,.18]);
 }
 async useAtlas(){const status=document.getElementById('atlasStatus');
  try{
   if(status)status.textContent='Caricamento atlante MRI…';
   const items=await loadAtlas();let group=new THREE.Group();let anchors=new Map();
   for(const item of items){const meta=item.meta;let color=meta.white?'#e0d1b5':meta.group==='ventricles'?'#8ec9d7':meta.external?'#c69b85':'#c3ada2';
    let mesh=new THREE.Mesh(item.geometry,material(color,{side:THREE.DoubleSide}));mesh.userData={...meta,id:meta.region,real:true};
    group.add(mesh);this.realMeshes.push(mesh);if(meta.region&&this.regions[meta.region])this.pickable.push(mesh);
    let center=item.geometry.boundingBox.getCenter(new THREE.Vector3());for(let id of [meta.region,meta.lobe]){if(!id||!this.regions[id])continue;let key=id+':'+meta.side;let prev=anchors.get(key);if(!prev||prev.vertices<item.vertices)anchors.set(key,{pos:center.clone(),vertices:item.vertices})}
   }
   this.realAnchors=anchors;this.atlasGroup=group;this.scene.add(group);this.atlasReady=true;this.apply();
   this.setRoute(this.routeIds,this.routeStep,this.running,this.routeIntensity,this.routeEdges);
   if(status)status.textContent='Atlante MRI · 252 geometrie';this.invalid=true;
  }catch(e){console.warn('Brain atlas fallback:',e);if(status)status.textContent='Modello didattico di riserva · atlante MRI non caricato';}
 }
 setColorStyle(style){this.colorStyle=style;this.apply()}
 applyReal(){const internal=this.mode==='internal',transparent=this.mode==='transparent',split=this.mode==='split',medial=this.view==='medial';
  for(const h of this.hemi)h.mesh.visible=false;
  for(const [id,list] of this.parts)for(const mesh of list)mesh.visible=id==='spinal';
  for(const mesh of this.realMeshes){const m=mesh.userData,id=m.id;let shown=(m.external&&!internal)||(!m.external&&(internal||transparent||medial||split));
   if(m.white)shown=medial||internal||split; if(m.group==='ventricles')shown=internal||transparent||medial||split;
   if(medial&&m.side===-1)shown=false;if(internal&&m.external&&m.group==='brainstem')shown=true;
   mesh.visible=shown;mesh.position.x=split?m.side*.55:0;
   const mat=mesh.material;let isSurface=m.external&&m.group==='cortex';mat.transparent=transparent&&isSurface;mat.opacity=mat.transparent?.16:1;mat.depthWrite=!mat.transparent;mesh.renderOrder=mat.transparent?2:0;
   let color=new THREE.Color(m.white?'#e0d3bc':m.group==='ventricles'?'#8dc8dc':m.external?(m.group==='brainstem'?'#b98775':'#c9a18c'):'#c8b5aa');
   let region=this.regions[id],parent=this.regions[m.lobe];if(this.colorStyle==='atlas'&&(region||parent))color.set((region||parent).color);
   let isActive=this.active.has(id)||(m.lobe&&this.active.has(m.lobe));let isSelected=id===this.selected||m.lobe===this.selected;
   let isLesion=this.lesion&&(id===this.lesion||m.lobe===this.lesion);
   if(isLesion)color.set('#cd5b64');else if(isActive)color.lerp(new THREE.Color('#60e9c5'),.73);else if(isSelected)color.lerp(new THREE.Color('#ffe4b7'),.24);
   mat.color.copy(color);mat.emissive.set(isActive?'#146754':isLesion?'#671c2b':'#000000');mat.emissiveIntensity=isActive||isLesion?.45:0;
  }
  this.marker.visible=!!this.regions[this.selected];if(this.marker.visible)this.marker.position.copy(this.position(this.selected));this.invalid=true
 }
 resize(){let w=this.container.clientWidth,h=this.container.clientHeight;if(!w||!h)return;this.renderer.setSize(w,h,false);this.camera.aspect=w/h;this.camera.updateProjectionMatrix();this.invalid=true}
 setView(view){this.view=view;let p={lateral:[-8.7,1.6,2.0],right:[8.7,1.6,2],top:[0,9.4,.001],bottom:[0,-9.4,.001],front:[.001,1.4,9.2],medial:[-8.7,.6,0]}[view]||[-8.7,1.6,2];this.side=view==='right'?1:-1;this.camera.position.set(...p);this.controls.target.set(0,-.23,0);this.controls.update();this.apply()}
 setLayer(layer){this.mode=layer;this.apply()}
 select(id){this.selected=id;this.apply()}
 setActive(ids,lesion=null){this.active=new Set(ids);this.lesion=lesion;this.apply()}
 highlightColor(id){let r=this.regions[id];if(id===this.lesion)return new THREE.Color('#cf696b');let c=new THREE.Color(r.color);if(this.active.has(id))c.lerp(new THREE.Color('#8affdb'),.68);else if(id===this.selected)c.lerp(new THREE.Color('#fff0c6'),.35);return c}
 apply(){if(this.atlasReady){this.applyReal();return}const internal=this.mode==='internal',transparent=this.mode==='transparent',split=this.mode==='split',medial=this.view==='medial';
 for(let h of this.hemi){let m=h.mesh;m.visible=!internal&&!(medial&&h.side===-1);m.position.x=split?h.side*.55:0;m.material.transparent=transparent;m.material.opacity=transparent?.19:1;m.material.depthWrite=!transparent;m.renderOrder=transparent?2:0;let color=m.geometry.attributes.color;
 let palette={};for(let id of lobes)palette[id]=this.highlightColor(id);
 for(let i=0;i<color.count;i++){let c=palette[h.classes[i]],shade=1-h.grooves[i]*1.5;color.setXYZ(i,c.r*shade,c.g*shade,c.b*shade)}color.needsUpdate=true}
 for(let [id,list] of this.parts){let outside=external.includes(id)||cortexSites.includes(id);for(let m of list){let side=m.userData.side;
 m.visible=(outside||internal||transparent||medial||split)&&!(medial&&side===-1)&&!(internal&&cortexSites.includes(id));
 m.material.color.copy(this.highlightColor(id));m.material.emissive.copy(this.active.has(id)?new THREE.Color('#1c6252'):new THREE.Color('#000000'));m.material.emissiveIntensity=this.active.has(id)?.55:0;
 if(m.userData.baseX===undefined)m.userData.baseX=m.position.x;m.position.x=m.userData.baseX+(split?side*.55:0);}}
 this.marker.visible=!!this.regions[this.selected];if(this.marker.visible)this.marker.position.copy(this.position(this.selected));this.invalid=true
 }
 position(id){if(this.atlasReady&&this.regions[id]){let desired=this.view==='right'?1:this.view==='medial'?1:this.side;let anchor=this.realAnchors.get(id+':'+desired)||this.realAnchors.get(id+':0')||this.realAnchors.get(id+':'+(-desired));if(anchor){let p=anchor.pos.clone();if(this.mode==='split')p.x+=Math.sign(p.x)*.55;return p}}let data=this.regions[id]||this.nodes[id];if(!data)return V(0,0,0);let p=data.pos.slice();if(this.regions[id]&&p[0]>0&&!['hand'].includes(id)){let s=this.view==='right'?1:this.view==='medial'?1:this.side; p[0]*=s}if(this.mode==='split'&&p[0]!==0&&this.regions[id])p[0]+=Math.sign(p[0])*.55;return V(...p)}
 pick(e){let rect=this.renderer.domElement.getBoundingClientRect(),ray=new THREE.Raycaster();ray.setFromCamera(new THREE.Vector2((e.clientX-rect.left)/rect.width*2-1,-(e.clientY-rect.top)/rect.height*2+1),this.camera);let items=this.pickable.filter(x=>x.visible);let hits=ray.intersectObjects(items,false);if(!hits.length)return;let hit=hits[0],obj=hit.object;if(this.mode==='transparent'){let deep=hits.find(h=>!h.object.userData.cortex);if(deep){hit=deep;obj=deep.object}}if(obj.userData.cortex){this.side=obj.userData.side;this.onPick(regionOf(hit.point.y,hit.point.z))}else if(obj.userData.id){if(obj.userData.side)this.side=obj.userData.side;this.onPick(obj.userData.id)}}
 setRoute(ids,step,running=false,intensity=1,edges=null){this.routeIds=ids.slice();this.routeEdges=edges;this.routeIntensity=intensity;while(this.routeGroup.children.length){let a=this.routeGroup.children[0];this.routeGroup.remove(a);a.geometry?.dispose();a.material?.dispose()}this.route=ids.map(id=>this.position(id));this.routeStep=step;this.running=running;this.pulseTime=performance.now();this.pulseEdge=null;this.routePulse.visible=false;
 for(let i=0;i<this.route.length;i++){let p=this.route[i],isActive=i<=step,blocked=ids[i]===this.lesion,c=blocked?'#ef777f':isActive?'#8fffe0':'#65788f';let m=new THREE.Mesh(new THREE.SphereGeometry(i===step?.115:.075,14,10),new THREE.MeshBasicMaterial({color:c,depthTest:false,transparent:true,opacity:isActive?1:.35}));m.position.copy(p);m.renderOrder=8;this.routeGroup.add(m)}
 let connections=edges||ids.slice(1).map((_,i)=>[i,i+1]);for(let [a,b] of connections){if(!this.route[a]||!this.route[b])continue;let isActive=a<=step&&b<=step,blocked=ids[a]===this.lesion||ids[b]===this.lesion,c=blocked?'#ef777f':isActive?'#8fffe0':'#65788f';let from=this.route[a],to=this.route[b],mid=from.clone().lerp(to,.5);mid.y+=Math.min(.32,from.distanceTo(to)*.13);let curve=new THREE.QuadraticBezierCurve3(from,mid,to);let g=new THREE.BufferGeometry().setFromPoints(curve.getPoints(24));let line=new THREE.Line(g,new THREE.LineBasicMaterial({color:c,depthTest:false,transparent:true,opacity:isActive?(.45+.55*intensity):.15}));line.renderOrder=7;this.routeGroup.add(line);if(running&&!blocked&&isActive&&(b===step||a===step))this.pulseEdge=curve}
 this.routePulse.visible=!!this.pulseEdge;this.invalid=true
 }
 zoom(f){let off=this.camera.position.clone().sub(this.controls.target),length=clamp(off.length()/f,4,22);this.camera.position.copy(this.controls.target).add(off.setLength(length));this.controls.update();this.invalid=true}
 setRotate(on){this.rotate=on;this.controls.autoRotate=on;this.invalid=true}
 frame(){requestAnimationFrame(()=>this.frame());if(document.hidden)return;this.controls.update();if(this.running&&this.pulseEdge){let t=((performance.now()-this.pulseTime)/850)%1;this.routePulse.position.copy(this.pulseEdge.getPoint(t));this.invalid=true}if(!this.invalid&&!this.rotate)return;this.invalid=false;this.renderer.render(this.scene,this.camera);this.updateLabel()}
 updateLabel(){let el=document.getElementById('labelOverlay');if(!this.marker.visible||!this.regions[this.selected]){el.hidden=true;return}let p=this.marker.position.clone().project(this.camera);if(Math.abs(p.x)>.9||Math.abs(p.y)>.88||p.z>1){el.hidden=true;return}el.hidden=false;el.textContent=this.regions[this.selected].name;el.style.left=(p.x*.5+.5)*100+'%';el.style.top=(-p.y*.5+.5)*100+'%'}
}
