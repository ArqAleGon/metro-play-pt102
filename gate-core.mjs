export const GATE_KEY='metro-porteria-v1';
export const CHECKS=[
 {title:'Identifica tu visita',icons:'🪪 + 📋 + 👮',question:'¿Qué debes presentar en el control de ingreso?',answers:['Credencial y autorización de visita','Solo una fotografía del edificio','Una captura de cualquier carné'],correct:0,why:'El personal de Portería verifica la identificación y la autorización antes de permitir la visita.'},
 {title:'Prepárate para el recorrido',icons:'🦺 + 🪖 + 🥾',question:'Vas a una zona de obra. ¿Cómo preparas el ingreso?',answers:['Entro con cualquier ropa','Confirmo con el responsable la protección y las instrucciones requeridas','Me pongo un casco y entro sin avisar'],correct:1,why:'El responsable indica la protección y las condiciones de la zona. Los símbolos son orientativos; el juego no sustituye la inducción real.'},
 {title:'Elige el acceso autorizado',icons:'🚧 + 🚶 + ✅',question:'Una barrera cierra el atajo. ¿Por dónde continúas?',answers:['Salto la barrera','Camino por la vía del tren','Uso el sendero habilitado y sigo al guía'],correct:2,why:'Respeta los cerramientos y las indicaciones del personal. Una vía ferroviaria no es un paso peatonal.'},
 {title:'Cuida el paso peatonal',icons:'🚶 + 🚦 + 🚆',question:'El tren está circulando. ¿Cómo cruzas?',answers:['Sigo por el cruce autorizado cuando el personal lo indique','Cruzo entre los coches','Corro delante del tren'],correct:0,why:'Los cruces y las indicaciones del personal protegen la circulación peatonal.'},
 {title:'Reporta lo que encuentras',icons:'📦 + ⚠️ + 👷',question:'Una caja bloquea el acceso. ¿Qué haces?',answers:['La empujo hacia las vías','La salto','Aviso al responsable y uso una ruta habilitada'],correct:2,why:'Reportar una obstrucción permite coordinar su atención sin manipular material desconocido.'}
];
export const ROUND_SECONDS=60;
export const ROUND_CONFIG=[{obstacles:17,rewards:10},{obstacles:21,rewards:14},{obstacles:25,rewards:18},{obstacles:29,rewards:22},{obstacles:33,rewards:26}];
const tracks=ROUND_CONFIG.map((c,r)=>Array.from({length:c.obstacles},(_,i)=>({at:5+i*(r===0?3.2:53/(c.obstacles-1)),lane:([1,0,2,1,2,0][i%6]+r)%3,wide:i%4===3,moving:r>=3&&i%4===1,double:r>=1&&i%4===2})));
const prizes=ROUND_CONFIG.map((c,r)=>Array.from({length:c.rewards},(_,i)=>({at:3+i*54/(c.rewards-1),lane:([0,2,1,0,1,2,0,2,1,0][i%10]+r)%3,kind:i%5,name:['Rueda ferroviaria','Riel','Coche de metro','Modelo BIM','Casco de obra'][i%5],xp:20})));
export const obstaclesFor=r=>tracks[Math.min(r,4)];
export const collectiblesFor=r=>prizes[Math.min(r,4)];
export const OBSTACLES=tracks[0],COLLECTIBLES=prizes[0];
export function obstaclePosition(o,distance){return o.moving?1+Math.sin(Math.min(distance,o.at-.8)*2.1+o.at):o.lane;}
export function blockedLanes(o,distance){if(o.wide)return [0,1,2];if(o.double)return [o.lane,(o.lane+1)%3];const x=obstaclePosition(o,distance);return [0,1,2].filter(l=>Math.abs(l-x)<.7);}
export const gateSpeed=s=>12+s.round*3;
export const jumpHeight=s=>s.jumpTime>=0?Math.sin(Math.PI*Math.min(1,s.jumpTime/1.25))*1.85:0;
export function freshGate(){return {round:0,distance:0,activeTime:0,lane:1,phase:'intro',countdown:3,hits:0,wrong:0,handled:[],finished:false,jumpTime:-1,jumps:0,cleared:0,failed:null,collected:[],lastPickup:null};}
export function jumpGate(s){if(s.phase!=='run'||s.jumpTime>=0)return false;s.jumpTime=0;s.jumps++;return true;}
export function resumeGate(s){if(s.phase!=='obstacle')return false;const o=obstaclesFor(s.round)[s.failed];if(!o.wide&&blockedLanes(o,s.distance).includes(s.lane))return false;s.phase='countdown';s.countdown=3;return true;}
export function advanceGate(s,dt){dt=Math.max(0,Math.min(dt,.1));if(s.phase==='countdown'){s.countdown=Math.max(0,s.countdown-dt);if(s.countdown===0)s.phase='run';return [];}if(s.phase!=='run')return [];s.activeTime+=dt;if(s.jumpTime>=0){s.jumpTime+=dt;if(s.jumpTime>=1.25)s.jumpTime=-1;}const before=s.distance;s.distance=Math.min(ROUND_SECONDS,before+dt);const events=[],obstacles=obstaclesFor(s.round),prizes=collectiblesFor(s.round);for(let i=0;i<obstacles.length;i++){const o=obstacles[i];if(!s.handled.includes(i)&&before<o.at&&s.distance>=o.at){const collision=o.wide?jumpHeight(s)<.9:blockedLanes(o,o.at).includes(s.lane);if(collision){s.hits++;s.failed=i;s.distance=Math.max(0,o.at-2.4);s.jumpTime=-1;s.phase='obstacle';events.push('obstacle');break;}s.handled.push(i);s.cleared++;events.push(o.wide?'jump-clear':'clear');}}for(let i=0;i<prizes.length;i++){const o=prizes[i],id=s.round+':'+i;if(s.phase==='run'&&before<o.at&&s.distance>=o.at&&!s.collected.includes(id)&&s.lane===o.lane){s.collected.push(id);s.lastPickup={...o,id};events.push('pickup');}}if(s.distance>=ROUND_SECONDS&&s.activeTime>=ROUND_SECONDS){s.phase='quiz';events.push('quiz');}return events;}
export function answerGate(s,index){if(s.phase!=='quiz')return false;if(index!==CHECKS[s.round].correct){s.wrong++;return false;}s.phase='correct';return true;}
export function nextGate(s){if(s.phase!=='correct')return;s.round++;s.distance=0;s.activeTime=0;s.jumpTime=-1;s.failed=null;s.handled=[];s.lane=1;s.phase=s.round===CHECKS.length?'complete':'countdown';s.countdown=3;s.finished=s.phase==='complete';}
export function readGate(){try{return JSON.parse(localStorage.getItem(GATE_KEY)||sessionStorage.getItem(GATE_KEY)||'null');}catch{return null;}}
export function claimGate(){if(readGate()?.checks===5)return false;const value=JSON.stringify({...readGate(),claimed:true,checks:5,points:150,badge:'Visitante responsable',at:new Date().toISOString()});try{localStorage.setItem(GATE_KEY,value);}catch{sessionStorage.setItem(GATE_KEY,value);}return true;}

export function collectGateReward(id){const saved=readGate()||{};const ids=saved.collectibles||[];if(ids.includes(id))return false;const value=JSON.stringify({...saved,collectibles:[...ids,id],collectionXP:(saved.collectionXP||0)+20});try{localStorage.setItem(GATE_KEY,value);}catch{sessionStorage.setItem(GATE_KEY,value);}return true;}

export function skipGate(){const value=JSON.stringify({...readGate(),skipped:true});try{localStorage.setItem(GATE_KEY,value);}catch{sessionStorage.setItem(GATE_KEY,value);}}
