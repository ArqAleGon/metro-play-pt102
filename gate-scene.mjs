import * as T from './vendor/three.module.js';
import {createMetroRobot} from './robot.mjs';
import {OBSTACLES} from './gate-core.mjs?v=20';
export function createGateScene(canvas){
 const renderer=new T.WebGLRenderer({canvas,antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.setSize(800,520,false);renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;
 const scene=new T.Scene();scene.background=new T.Color('#b7d4dc');scene.fog=new T.Fog('#b7d4dc',35,90);const camera=new T.PerspectiveCamera(48,800/520,.1,120);camera.position.set(0,5,9);camera.lookAt(0,1,-10);
 scene.add(new T.HemisphereLight(0xe7f5ff,0x6d7251,2));const sun=new T.DirectionalLight(0xffe4b6,3);sun.position.set(-10,20,8);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-25,right:25,top:30,bottom:-30});scene.add(sun);
 const mat=c=>new T.MeshStandardMaterial({color:c,roughness:.7});const gray=mat('#617078'),white=mat('#e9e6d9'),yellow=mat('#edc84b'),orange=mat('#ef7131'),black=mat('#25353c');
 function box(w,h,d,m,x,y,z){const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;scene.add(o);return o;}
 box(100,.2,100,mat('#819976'),0,-.2,-30);box(9,.12,90,gray,0,-.05,-30);
 const marks=[];for(let z=4;z>-75;z-=3){for(const x of [-1.5,1.5])marks.push(box(.07,.015,1.2,yellow,x,.03,z));for(const x of [-5,5]){box(1,.25,2.9,white,x,.04,z);if(z%9===4){box(.08,4,.08,black,x,2,z);box(.6,.12,.3,white,x,4,z);}}}
 for(let z=-8;z>-70;z-=9)for(const x of [-8,8]){box(.25,2.5,.25,mat('#78604a'),x,1.2,z);const tree=new T.Mesh(new T.IcosahedronGeometry(1.8,2),mat('#36764e'));tree.position.set(x,3.4,z);tree.castShadow=true;scene.add(tree);}
 box(9,3,4,white,8,1.5,-25);box(7,1.7,.1,new T.MeshStandardMaterial({color:'#427582',metalness:.5,roughness:.2}),8,1.8,-22.9);box(10,.25,5,white,8,3.1,-25);box(.3,4,.3,black,-4.5,2,-28);box(.3,4,.3,black,4.5,2,-28);box(9.3,.35,.4,yellow,0,4,-28);
 const obstacles=OBSTACLES.map((o,i)=>{const group=new T.Group();scene.add(group);const mesh=(g,m,x,y,z)=>{const a=new T.Mesh(g,m);a.position.set(x,y,z);a.castShadow=true;group.add(a);};if(i%2){mesh(new T.BoxGeometry(2,.65,.25),orange,0,.85,0);for(let x=-.8;x<=.8;x+=.4)mesh(new T.BoxGeometry(.16,.65,.27),white,x,.85,0);for(const x of [-.8,.8])mesh(new T.BoxGeometry(.15,1,.4),black,x,.5,0);}else{mesh(new T.ConeGeometry(.48,1.3,24),orange,0,.7,0);mesh(new T.CylinderGeometry(.22,.32,.25,24),white,0,.65,0);mesh(new T.BoxGeometry(1,.1,1),black,0,.05,0);}return group;});
 const backdrop=new T.TextureLoader().load('./assets/gate-art-v21.png');backdrop.colorSpace=T.SRGBColorSpace;const vista=new T.Mesh(new T.PlaneGeometry(100,56),new T.MeshBasicMaterial({map:backdrop}));vista.position.set(0,16,-78);scene.add(vista);
 const robot=createMetroRobot();scene.add(robot.root);robot.root.rotation.y=Math.PI;
 return {draw(s,t,dt){robot.root.position.x=T.MathUtils.damp(robot.root.position.x,(s.lane-1)*3,14,dt);robot.update(dt,s.phase==='run',true,t);obstacles.forEach((g,i)=>{g.position.set((((OBSTACLES[i].lane+s.round)%3)-1)*3,0,-(OBSTACLES[i].at-s.distance)*1.2);g.visible=s.phase!=='countdown'&&s.phase!=='intro'&&!s.finished&&g.position.z<2&&!s.handled.includes(i);});marks.forEach(m=>{if(s.phase==='run'){m.position.z+=dt*(12+s.round*3)*1.2;if(m.position.z>7)m.position.z-=81;}});renderer.render(scene,camera);}};
}
