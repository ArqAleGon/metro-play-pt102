import * as T from 'three';

// Probe a volume around the camera boom, including the near-plane corners.
// Retract immediately; ease only the return to the player's preferred zoom.
export function createAdaptiveCamera(camera,colliders){
 const ray=new T.Raycaster(),up=new T.Vector3(0,1,0);
 let distance=0,automatic=false,initialized=false,state={};
 function limit(focus,direction,length){
  const right=new T.Vector3().crossVectors(direction,up).normalize();
  const vertical=new T.Vector3().crossVectors(right,direction).normalize();
  const radius=Math.max(.23,Math.tan(T.MathUtils.degToRad(camera.fov/2))*camera.near*Math.max(1,camera.aspect)+.10);
  let allowed=length;ray.firstHitOnly=true;ray.near=.001;ray.far=length+.12;
  for(let i=-1;i<8;i++){
   const origin=focus.clone();
   if(i>=0){const angle=i*Math.PI/4;origin.addScaledVector(right,Math.cos(angle)*radius).addScaledVector(vertical,Math.sin(angle)*radius);}
   ray.set(origin,direction);
   const hit=ray.intersectObjects(colliders,false)[0];
   if(hit)allowed=Math.min(allowed,Math.max(0,hit.distance-.14));
  }
  return allowed;
 }
 return {update({position,yaw,pitch,zoom,firstPerson,avatar,dt}){
  const focus=position.clone().add(new T.Vector3(0,1.52,0));
  const offset=new T.Vector3(Math.sin(yaw)*zoom,Math.sin(pitch)*zoom+.25,Math.cos(yaw)*zoom);
  const requested=offset.length(),direction=offset.normalize(),allowed=limit(focus,direction,requested);
  if(!initialized){distance=allowed;initialized=true;}
  distance=allowed<distance?allowed:T.MathUtils.damp(distance,allowed,4,dt);
  if(automatic){if(allowed>1.45)automatic=false;}else if(allowed<1.05)automatic=true;
  const eyeView=firstPerson||automatic;
  if(eyeView){camera.position.copy(focus);camera.lookAt(focus.clone().add(new T.Vector3(-Math.sin(yaw),-Math.sin(pitch),-Math.cos(yaw))));}
  else{camera.position.copy(focus).addScaledVector(direction,Math.min(distance,allowed));camera.lookAt(focus);}
  if(avatar)avatar.visible=!eyeView&&distance>1.2;
  state={mode:firstPerson?'manual-first-person':automatic?'automatic-first-person':'third-person',requestedDistance:requested,allowedDistance:allowed,distance:camera.position.distanceTo(focus),colliders:colliders.length,position:camera.position.toArray()};
 },diagnostics(){return {...state};}};
}
