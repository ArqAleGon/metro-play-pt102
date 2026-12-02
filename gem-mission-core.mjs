export const MISSION_KEY='metro-patio-gems-v1';
export const GEMS=[
 {id:'cabina',name:'Cabezote del tren',kind:'Tren',text:'La cabina integra los equipos de conducción y la interfaz del tren.'},
 {id:'ruedas',name:'Eje y ruedas',kind:'Tren',text:'El conjunto de ruedas guía el vehículo sobre los rieles y transmite las cargas.'},
 {id:'articulacion',name:'Articulación',kind:'Tren',text:'La conexión entre coches permite acompañar las curvas y comunicar sus interiores.'},
 {id:'rieles',name:'Rieles y durmientes',kind:'Vía',text:'Los rieles guían las ruedas; sus apoyos transmiten la carga a la infraestructura.'},
 {id:'carroceria',name:'Cuerpo del vagón',kind:'Tren',text:'La estructura del coche aloja pasajeros, puertas y sistemas del vehículo.'},
 {id:'bim',name:'Modelo BIM',kind:'Información',text:'Un modelo BIM relaciona geometría e información para coordinar las disciplinas del proyecto.'},
 {id:'planos',name:'Planos del proyecto',kind:'Información',text:'Los planos documentan dimensiones y detalles. Su revisión debe corresponder con la versión aprobada.'},
 {id:'contrato',name:'Contrato',kind:'Gestión',text:'Un contrato define compromisos, alcance y responsabilidades. Esta gema es una representación educativa.'},
 {id:'viaducto',name:'Segmento de viaducto',kind:'Infraestructura',text:'El viaducto soporta la vía elevada y transmite las cargas a sus apoyos.'},
 {id:'plinto',name:'Plinto ferroviario',kind:'Infraestructura',text:'El plinto sirve de apoyo a los elementos de fijación de la vía.'}
];
export const THEMES={train:{name:'Piezas de tren',color:'#ef767c'},bim:{name:'Modelos BIM',color:'#62cfff'},contract:{name:'Contratos',color:'#ffcf60'},viaduct:{name:'Viaducto',color:'#b89aff'}};
const themes=['train','train','train','viaduct','train','bim','bim','contract','viaduct','viaduct'];
const simple=['La parte delantera del tren reúne equipos para conducirlo.','Las ruedas llevan el peso del tren y ruedan sobre los rieles.','La unión entre coches permite recorrer curvas y pasar de un coche a otro.','Los rieles guían el tren; sus apoyos sostienen el peso.','El cuerpo del coche protege el espacio donde viajan las personas.','Un modelo BIM es una maqueta digital con información de lo que representa.','Los planos muestran medidas y detalles para construir y revisar.','Un contrato deja por escrito qué debe hacer cada participante.','El viaducto es la estructura que sostiene las vías elevadas.','El plinto ayuda a sostener y fijar la vía.'];
GEMS.forEach((g,i)=>Object.assign(g,{theme:themes[i],simple:simple[i]}));
const valid=new Set(GEMS.map(g=>g.id));
export function parseState(raw){try{const s=JSON.parse(raw);if(s?.version!==1||!Number.isInteger(s.seed)||s.seed<1||s.seed>4294967295||!Array.isArray(s.collected))return null;return {version:1,seed:s.seed,collected:[...new Set(s.collected.filter(id=>valid.has(id)))],started:s.started===true,mode:s.mode==='expert'?'expert':'explorer'};}catch{return null;}}
export function freshState(seed){return {version:1,seed:(seed>>>0)||1,collected:[],started:false,mode:'explorer'};}
export function summary(s){const count=new Set(s.collected.filter(id=>valid.has(id))).size;return {count,total:10,xp:count*100+(count===10?250:0),unlocked:count===10};}
export function collect(s,id){if(!valid.has(id)||s.collected.includes(id))return false;s.collected.push(id);return true;}
export function readStored(){let state=null;try{state=parseState(sessionStorage.getItem(MISSION_KEY));}catch{}if(!state)try{state=parseState(localStorage.getItem(MISSION_KEY));}catch{}return state;}
export function mapXP(){const s=readStored();return s?summary(s).xp:0;}
export function administrationUnlocked(){const s=readStored();return !!s&&summary(s).unlocked;}
export function placeGems(cells,width,height,seed){let n=seed>>>0;const rnd=()=>{n=(n*1664525+1013904223)>>>0;return n/4294967296;};const buckets=Array.from({length:10},()=>[]);
 for(const p of cells){const col=Math.min(4,Math.floor(p[0]/width*5)),row=Math.min(1,Math.floor(p[1]/height*2));buckets[row*5+col].push(p);}
 const types=GEMS.map((g,i)=>i);for(let i=9;i>0;i--){const j=Math.floor(rnd()*(i+1));[types[i],types[j]]=[types[j],types[i]];}
 const result=[];for(let i=0;i<10;i++){const options=buckets[i].filter(p=>result.every(q=>Math.hypot(q.x-p[0],q.y-p[1])>150));if(!options.length)throw new Error('La zona '+(i+1)+' no dispone de una ubicación accesible para su gema.');const [x,y]=options[Math.floor(rnd()*options.length)],type=types[i];result.push({...GEMS[type],type,x,y,sector:i});}return result;
}
