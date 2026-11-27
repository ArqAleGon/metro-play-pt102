import * as T from 'three';
import {createGuideModel} from './guide-model.mjs?v=3';
export function createGuides(scene,y){
 const loader=new T.TextureLoader();
 const guides=[{id:'welcome',name:'Guía de visita',image:'assets/guide-welcome.png',position:new T.Vector3(-8.5,y,-4.4),intro:'¡Hola! Soy tu guía de visita. Estás en Administración PT102. Te ayudaré a completar la inspección educativa.'},{id:'culture',name:'Guía de cultura ciudadana',image:'assets/guide-culture.jpg',position:new T.Vector3(3.6,y,-.15),intro:'¡Bienvenido! Cuidar el Metro empieza por cuidar el espacio que compartimos. Conversemos sobre circulación y convivencia.'}];
 for(const g of guides){g.model=createGuideModel(g.id==='culture');g.model.root.position.copy(g.position);scene.add(g.model.root);
 const base=new T.Mesh(new T.CylinderGeometry(.45,.5,.08,32),new T.MeshStandardMaterial({color:'#254658',metalness:.5,roughness:.5}));base.position.copy(g.position).add(new T.Vector3(0,.035,0));scene.add(base);
 const c=document.createElement('canvas');c.width=512;c.height=96;const ctx=c.getContext('2d');ctx.fillStyle='#122b3a';ctx.fillRect(0,0,512,96);ctx.fillStyle='#8de4ff';ctx.font='bold 29px Arial';ctx.textAlign='center';ctx.fillText(g.id==='welcome'?'GUÍA · INFORMACIÓN':'GUÍA · CULTURA',256,59);const label=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c)}));label.position.copy(g.position).add(new T.Vector3(0,2.12,0));label.scale.set(1.65,.31,1);scene.add(label);}
 return guides;
}
export const MISSION_LINES=[
'Abre la puerta acristalada y sigue las flechas azules hasta la tableta del vestíbulo.',
'Acércate a la tableta y recoge el encargo. El holograma te muestra el camino.',
'Sigue las flechas por el corredor que rodea el patio de vidrio. Registra la caja que obstruye el paso.',
'Ya documentaste el hallazgo. Retira la caja de esta simulación y mantén libre el paso.',
'Regresa al control de visita para entregar el informe. Luego podrás iniciar la exploración del segundo nivel.',
'Misión dos: sigue las flechas hasta el inicio de la escalera occidental. Registra el punto de partida antes de subir.',
'Sube caminando por los dos tramos y el descanso de la escalera. Confirma tu llegada al segundo nivel.',
'Explora el corredor del segundo nivel hasta el punto de observación. Identifica la continuidad de la circulación.',
'Misión tres: visita el punto de convivencia del segundo nivel. Responde cómo actuar ante una obstrucción real.',
'Ahora regresa por la escalera al control de visita del nivel uno y entrega tu compromiso de convivencia.',
"Misión cuatro: sube por la escalera occidental hasta el tercer nivel. Sigue las flechas por los tramos y descansos.",
"Explora el corredor del tercer nivel y registra cómo conecta los accesos. Mantén libre la circulación.",
"Llega al punto de observación del tercer nivel y documenta tu recorrido. Esta visita no certifica la obra.",
"Misión cinco: vuelve a la escalera occidental y sube hasta la terraza. Camina por los peldaños y descansos.",
"Recorre el paso de la terraza. Observa la cubierta sin subir a las zonas ajardinadas ni a las barandas.",
"Visita el punto de compromiso ambiental. Cuida las zonas verdes, no dejes residuos y reporta anomalías al personal responsable.",
"Completaste las cinco misiones. Puedes recorrer los tres niveles y la terraza, consultar tus premios y descargar tu registro educativo."
];
export const TOPIC_LINES={building:'PT102 es el edificio de Administración del Patio Taller. Caminas sobre los pisos y peldaños del modelo arquitectónico. Las misiones y sus objetos temporales son una simulación educativa.',culture:'Mantén libres los accesos. Respeta los turnos, cuida el mobiliario y facilita el paso. Ante una obstrucción real, informa al personal responsable y no manipules material de obra sin autorización.',map:'El triángulo blanco eres tú. Los números indican objetivos y los cuadrados azules son guías. Sigue las flechas holográficas. El minimapa cambia con el nivel. Cada premio se obtiene una sola vez.'};
export function guideAnswer(topic,step){return topic==='mission'?MISSION_LINES[Math.min(step,MISSION_LINES.length-1)]:TOPIC_LINES[topic]||TOPIC_LINES.map;}
