import * as T from 'three';
// Volumetric stylized interpretation of the supplied Metro guides, with articulated gestures.
export function createGuideModel(female=false){
 const root=new T.Group();root.name=female?'Guía 3D · cultura':'Guía 3D · visita';
 const mat=c=>new T.MeshStandardMaterial({color:c,roughness:.7});
 const skin=mat('#efb894'),red=mat('#e82931'),dark=mat('#9d1d28'),blue=mat('#216ca5'),hair=mat(female?'#b12e32':'#704221'),black=mat('#18232d'),silver=mat('#d1d9dc'),white=mat('#fff3df');
 function ell(parent,m,x,y,z,sx,sy,sz){const o=new T.Mesh(new T.SphereGeometry(1,20,16),m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.receiveShadow=true;parent.add(o);return o;}
 function box(parent,m,x,y,z,w,h,d){const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);parent.add(o);return o;}
 for(const x of [-.125,.125]){ell(root,blue,x,.42,0,.115,.37,.13);ell(root,black,x,.085,.075,.13,.085,.22);}
 const body=new T.Group();root.add(body);ell(body,red,0,1.01,0,.33,.40,.20);box(body,dark,0,.76,.005,.56,.09,.36);box(body,silver,0,.85,.199,.51,.035,.014);box(body,dark,0,1.05,.203,.025,.48,.018);
 for(const x of [-.17,.17]){box(body,dark,x,1.0,.19,.19,.17,.035);ell(body,red,x,1.31,.10,.18,.105,.14);}
 const badge=document.createElement('canvas');badge.width=256;badge.height=128;const c=badge.getContext('2d');c.fillStyle='white';c.font='bold 37px sans-serif';c.textAlign='center';c.fillText('Ⓜ METRO',128,52);c.font='24px sans-serif';c.fillText('BOGOTÁ',128,90);const tex=new T.CanvasTexture(badge);tex.colorSpace=T.SRGBColorSpace;const logo=new T.Mesh(new T.PlaneGeometry(.24,.12),new T.MeshBasicMaterial({map:tex,transparent:true}));logo.position.set(.135,1.17,.203);body.add(logo);
 const head=new T.Group();head.position.y=1.58;body.add(head);ell(head,skin,0,0,0,.245,.28,.22);ell(head,hair,0,.17,-.025,.254,.17,.23);ell(head,hair,-.08,.225,.10,.20,.10,.17);if(female)ell(head,hair,0,-.10,-.135,.27,.31,.13);else ell(head,hair,-.215,.06,-.025,.06,.18,.16);
 for(const x of [-.09,.09]){ell(head,black,x,.015,.207,.021,.032,.014);ell(head,skin,Math.sign(x)*.246,-.02,0,.035,.065,.045);ell(head,hair,x,.078,.204,.048,.014,.012);}
 ell(head,skin,0,-.042,.222,.032,.04,.03);const mouth=ell(head,black,0,-.125,.202,.065,.023,.014);ell(head,white,0,-.117,.215,.045,.008,.004);
 const arms=[];for(const side of [-1,1]){const arm=new T.Group();arm.position.set(side*.33,1.28,0);body.add(arm);ell(arm,red,0,-.19,0,.105,.25,.12);box(arm,silver,0,-.33,.007,.19,.035,.20);const hand=ell(arm,skin,0,-.45,.015,.075,.105,.07);ell(arm,skin,-side*.065,-.43,.025,.035,.058,.035);arm.rotation.z=side*.12;arms.push(arm);}
 root.userData.kind='volumetric-articulated-guide';
 return {root,update(time,player,speaking){const t=time/1000,dx=player.x-root.position.x,dz=player.z-root.position.z;if(Math.hypot(dx,dz)<7)root.rotation.y=T.MathUtils.damp(root.rotation.y,Math.atan2(dx,dz),5,.016);body.position.y=Math.sin(t*1.4)*.006;head.rotation.z=Math.sin(t*.7)*.025;mouth.scale.y=speaking?.035+Math.abs(Math.sin(t*14))*.04:.023;arms[1].rotation.x=speaking?-.65+Math.sin(t*3)*.16:Math.sin(t)*.025;arms[1].rotation.z=speaking?-.35:.12;}};
}
