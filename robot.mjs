import * as T from 'three';
// Articulated game interpretation of the three supplied orthographic references.
export function createMetroRobot(){
 const root=new T.Group();root.name='Robot Metro · referencias frontal, lateral y posterior';
 const red=new T.MeshStandardMaterial({color:'#dc1425',roughness:.32,metalness:.28});
 const black=new T.MeshStandardMaterial({color:'#151d22',roughness:.52,metalness:.35});
 const silver=new T.MeshStandardMaterial({color:'#bac3c8',roughness:.34,metalness:.65});
 const glass=new T.MeshStandardMaterial({color:'#091520',roughness:.18,metalness:.45});
 const blue=new T.MeshStandardMaterial({color:'#36caff',emissive:'#138cff',emissiveIntensity:2.4,roughness:.2});
 function rounded(w,h,d,r=.05){const s=new T.Shape(),x=-w/2,y=-h/2;r=Math.min(r,w/2,h/2);s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);const g=new T.ExtrudeGeometry(s,{depth:d-.025,bevelEnabled:true,bevelSize:.0125,bevelThickness:.0125,bevelSegments:2,steps:1,curveSegments:6});g.translate(0,0,-d/2+.0125);return g;}
 function part(parent,g,m,x=0,y=0,z=0){const mesh=new T.Mesh(g,m);mesh.position.set(x,y,z);mesh.receiveShadow=true;parent.add(mesh);return mesh;}
 const box=(p,w,h,d,m,x,y,z,r)=>part(p,rounded(w,h,d,r),m,x,y,z);
 const orb=(p,r,m,x,y,z,s=[1,1,1])=>{const o=part(p,new T.SphereGeometry(r,20,14),m,x,y,z);o.scale.set(...s);return o;};
 const trunk=new T.Group();root.add(trunk);
 box(trunk,.54,.32,.30,silver,0,1.22,0,.11);box(trunk,.48,.26,.32,red,0,1.26,.012,.09);
 box(trunk,.37,.28,.24,black,0,.98,0,.07);for(let y=.9;y<1.1;y+=.065)box(trunk,.36,.018,.245,silver,0,y,0,.008);
 box(trunk,.40,.15,.28,red,0,.80,0,.06);orb(trunk,.15,red,0,.73,0,[1.4,.8,1]);
 // Train-cab head, red side doors, dark rear equipment hatch and silver belt.
 const head=new T.Group();head.position.y=1.65;trunk.add(head);
 box(head,.63,.56,.46,red,0,0,0,.13);box(head,.56,.52,.035,black,0,.01,-.239,.09);
 box(head,.30,.30,.014,black,0,-.01,-.264,.035);box(head,.50,.035,.48,silver,0,-.23,0,.01);
 box(head,.43,.42,.025,glass,0,.015,.243,.09);
 for(const side of [-1,1]){box(head,.075,.40,.03,red,side*.245,.025,.249,.03);box(head,.018,.23,.17,glass,side*.322,.045,-.025,.025);box(head,.02,.015,.42,new T.MeshStandardMaterial({color:'#e4c547'}),side*.322,-.19,0,.005);orb(head,.04,silver,side*.266,-.125,.246,[.5,1.4,.3]);orb(head,.044,blue,side*.103,.065,.268,[1,1,.25]);orb(head,.012,silver,side*.025,.204,.264);}
 const smile=new T.Shape();smile.moveTo(-.10,-.055);smile.quadraticCurveTo(0,-.105,.10,-.055);smile.quadraticCurveTo(.06,-.16,0,-.16);smile.quadraticCurveTo(-.06,-.16,-.10,-.055);part(head,new T.ShapeGeometry(smile),new T.MeshBasicMaterial({color:'#edf4f5',side:T.DoubleSide}),0,0,.267);
 function emblem(){const c=document.createElement('canvas');c.width=256;c.height=128;const ctx=c.getContext('2d');ctx.strokeStyle='white';ctx.lineWidth=7;ctx.beginPath();ctx.arc(50,55,31,0,Math.PI*2);ctx.stroke();ctx.beginPath();ctx.moveTo(27,65);ctx.lineTo(44,40);ctx.lineTo(56,57);ctx.lineTo(66,43);ctx.lineTo(77,65);ctx.stroke();ctx.fillStyle='white';ctx.font='bold 29px Arial';ctx.fillText('METRO',92,55);ctx.font='18px Arial';ctx.fillText('BOGOTÁ',94,80);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false});}
 part(trunk,new T.PlaneGeometry(.30,.15),emblem(),0,1.26,.184);
 const legs=[],arms=[];
 for(const side of [-1,1]){
  const arm=new T.Group();arm.position.set(side*.35,1.36,0);trunk.add(arm);arms.push(arm);
  orb(arm,.12,black,0,-.02,0);orb(arm,.13,red,side*.025,.02,0,[1,1.05,1]);
  orb(arm,.085,black,side*.015,-.17,0,[.9,1.4,1]);orb(arm,.075,silver,side*.015,-.29,0);
  box(arm,.17,.25,.19,red,side*.015,-.36,0,.06);box(arm,.14,.09,.16,silver,side*.015,-.52,0,.025);box(arm,.11,.07,.18,red,side*.015,-.52,.012,.015);
  orb(arm,.07,black,side*.015,-.61,0,[.8,1,1]);for(let i=0;i<3;i++)box(arm,.025,.09,.04,black,side*.015+(i-1)*.03,-.66,.028,.01);box(arm,.035,.08,.04,black,side*.09,-.615,.035,.014);
  const leg=new T.Group();leg.position.set(side*.13,.73,0);root.add(leg);legs.push(leg);
  orb(leg,.10,black,0,-.02,0);box(leg,.17,.25,.20,black,0,-.14,0,.05);box(leg,.022,.23,.21,silver,side*.088,-.16,0,.008);
  const knee=new T.Group();knee.position.y=-.30;leg.add(knee);leg.userData.knee=knee;
  orb(knee,.09,black,0,0,0);box(knee,.19,.28,.23,red,0,-.13,.015,.06);box(knee,.12,.08,.025,red,0,-.015,.142,.02);orb(knee,.07,black,0,-.31,0);box(knee,.23,.13,.34,red,0,-.36,.067,.035);box(knee,.24,.035,.35,silver,0,-.424,.067,.012);
 }
 let phase=0,blend=0;
 return {root,update(dt,moving,running,time){blend=T.MathUtils.damp(blend,moving?1:0,9,dt);phase+=dt*(running?12:8)*blend;legs.forEach((l,i)=>{const a=Math.sin(phase+i*Math.PI);l.rotation.x=a*.48*blend;l.userData.knee.rotation.x=Math.max(0,-a)*.5*blend;});arms.forEach((a,i)=>a.rotation.x=-Math.sin(phase+i*Math.PI)*.38*blend);trunk.position.y=Math.sin(phase*2)*.018*blend+Math.sin(time*.0018)*.004;head.rotation.y=Math.sin(time*.0007)*.06*(1-blend);},type:'metro-reference-robot',get moving(){return blend>.1;}};
}
