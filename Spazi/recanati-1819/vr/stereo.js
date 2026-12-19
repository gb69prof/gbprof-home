// Per visori passivi a due lenti. L'orientamento del telefono dà le tre
// rotazioni, mentre la traslazione resta riservata al tracciamento WebXR.
import * as T from '../islandese/three.module.min.js'
export function phone(renderer,scene,camera,rig){
 const stereo=new T.StereoCamera(),vec=new T.Vector3(),size=new T.Vector2()
 const Z=new T.Vector3(0,0,1),X=new T.Vector3(1,0,0),e=new T.Euler()
 const fix=new T.Quaternion().setFromAxisAngle(X,-Math.PI/2),screenQ=new T.Quaternion(),gyro=new T.Quaternion()
 const rad=Math.PI/180
 let seen=false,align=true,enabled=false,angle=null
 stereo.eyeSep=.063;stereo.aspect=.5
 function rotate(ev){
  if(ev.beta==null||ev.gamma==null||ev.alpha==null)return
  const next=window.screen.orientation?.angle??window.orientation??0
  if(next!==angle){align=true;angle=next}
  e.set(ev.beta*rad,ev.alpha*rad,-ev.gamma*rad,'YXZ')
  gyro.setFromEuler(e).multiply(fix).multiply(screenQ.setFromAxisAngle(Z,-angle*rad));seen=true
 }
 async function enter(){
  seen=false;align=true
  if(window.DeviceOrientationEvent?.requestPermission){
   try{await DeviceOrientationEvent.requestPermission()}catch{}
  }
  window.addEventListener('deviceorientation',rotate)
  enabled=true;camera.fov=78;camera.focus=3.2;camera.updateProjectionMatrix()
  try{await document.documentElement.requestFullscreen()}catch{}
  try{await window.screen.orientation.lock('landscape')}catch{}
 }
 function exit(){
  enabled=seen=false;window.removeEventListener('deviceorientation',rotate)
  try{window.screen.orientation.unlock()}catch{}
  if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})
  camera.fov=68;camera.focus=10;camera.updateProjectionMatrix()
 }
 function update(){
  if(!seen)return
  camera.quaternion.copy(gyro)
  if(align){
   vec.set(0,0,-1).applyQuaternion(gyro)
   if(Math.hypot(vec.x,vec.z)>.2){rig.rotation.y=-Math.atan2(-vec.x,-vec.z);align=false}
  }
  rig.updateMatrixWorld(true)
 }
 function render(){
  rig.updateMatrixWorld(true)
  stereo.update(camera)
  for(const eye of [stereo.cameraL,stereo.cameraR]){
    eye.matrix.copy(eye.matrixWorld)
    eye.matrixWorld.decompose(eye.position,eye.quaternion,eye.scale)
    eye.matrixWorldInverse.copy(eye.matrixWorld).invert()
    eye.projectionMatrixInverse.copy(eye.projectionMatrix).invert()
  }
  renderer.getSize(size);const w=Math.floor(size.x/2),h=size.y
  renderer.setScissorTest(true)
  for(let i=0;i<2;i++){
   renderer.setViewport(i*w,0,w,h);renderer.setScissor(i*w,0,w,h)
   renderer.render(scene,i?stereo.cameraR:stereo.cameraL)
  }
  renderer.setScissorTest(false);renderer.setViewport(0,0,size.x,h)
 }
 return {enter,exit,update,render,center(){align=true},get seen(){return seen},get active(){return enabled}}
}
