import * as T from 'three';
import {createGuideModel} from './guide-model.mjs?v=3';
export function createGuides(scene,y){
 const loader=new T.TextureLoader();
 const guides=[
 {id:'welcome',name:'Atención y seguridad',image:'assets/guide-welcome.png',position:new T.Vector3(-8.5,y,-4.4),intro:'Orientamos a los visitantes y ayudamos a cuidar los accesos. Si ves una caja, avisa al personal responsable; no la muevas.'},
 {id:'operation',name:'Operación y control',image:'assets/guide-welcome.png',position:new T.Vector3(-3.2,7.11,-7),intro:'Seguimos la circulación de los trenes y coordinamos la información de las incidencias.'},
 {id:'culture',name:'Convivencia',image:'assets/guide-culture.jpg',position:new T.Vector3(4.8,7.11,-5.5),intro:'Guiamos a los visitantes. Mantén libres los accesos e informa los obstáculos sin mover material de obra.'},
 {id:'engineering',name:'Ingeniería y mantenimiento',image:'assets/guide-welcome.png',position:new T.Vector3(4.8,10.91,-5.5),intro:'Ingeniería utiliza modelos BIM e información. Mantenimiento revisa los equipos y atiende hallazgos. Trabajamos juntos.'},
 {id:'environment',name:'Supervisión ambiental',image:'assets/guide-culture.jpg',position:new T.Vector3(4.8,14.78,-5.5),intro:'Cuidamos el entorno. Informa los residuos desconocidos y sigue las indicaciones del personal responsable.'}];
 for(const g of guides){g.model=createGuideModel(['culture','environment'].includes(g.id));g.model.root.position.copy(g.position);scene.add(g.model.root);
 const base=new T.Mesh(new T.CylinderGeometry(.45,.5,.08,32),new T.MeshStandardMaterial({color:'#254658',metalness:.5,roughness:.5}));base.position.copy(g.position).add(new T.Vector3(0,.035,0));scene.add(base);
 const c=document.createElement('canvas');c.width=512;c.height=96;const ctx=c.getContext('2d');ctx.fillStyle='#122b3a';ctx.fillRect(0,0,512,96);ctx.fillStyle='#8de4ff';ctx.font='bold 29px Arial';ctx.textAlign='center';ctx.fillText(g.name,256,59);const label=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c)}));label.position.copy(g.position).add(new T.Vector3(0,2.12,0));label.scale.set(1.65,.31,1);scene.add(label);}
 return guides;
}
export const TOPIC_LINES={building:'PT102 es Administración del Patio Taller. La geometría proviene del modelo IFC; los casos son educativos y pendientes de validación técnica.',culture:'Mantén libres los accesos. Informa las obstrucciones al personal responsable y no manipules material de obra.',map:'El triángulo eres tú. El minimapa muestra objetivos y guías de cada nivel. Los premios se guardan en este navegador.'};
