export const TRAIN_KEY='metro-cocheras-v1';
export const PARTS=[['plintos','Plintos','Infraestructura: apoyan la vía, no forman parte del vagón.'],['rieles','Rieles','Infraestructura: guían las ruedas y transmiten las cargas.'],['ruedas','Bogies y ruedas','Mantenimiento revisa los conjuntos que soportan y guían el coche.'],['cuerpo','Cuerpo','Ingeniería coordina la estructura, puertas y sistemas del coche.'],['cabezote','Cabezote','Extremo del tren con equipos e interfaces de operación.'],['articulacion','Conexión entre coches','Permite unir los coches y acompañar las curvas.']];
export const freshTrain=()=>({mode:'explorer',parts:0,cars:0,stage:'parts',claimed:false,complete:false,points:0});
export function loadTrain(storage=localStorage){try{const s=JSON.parse(storage.getItem(TRAIN_KEY));if(s&&Number.isInteger(s.parts)&&s.parts>=0&&s.parts<=6&&s.cars>=0&&s.cars<=6&&['parts','cars','ready','quiz','complete'].includes(s.stage))return {...freshTrain(),...s};}catch{}return freshTrain();}
export function addPart(s,id){if(s.stage!=='parts'||PARTS[s.parts]?.[0]!==id)return false;s.parts++;if(s.parts===6){s.cars=1;s.stage='cars';}return true;}
export function addCar(s,type){if(s.stage!=='cars'||type!==(s.cars===5?'head':'middle'))return false;s.cars++;if(s.cars===6)s.stage='ready';return true;}
export function answerNumber(s,index){if(s.stage!=='quiz'||index!==1)return false;s.complete=true;s.stage='complete';return true;}
export function claimTrain(s){if(!s.complete||s.claimed)return false;s.claimed=true;s.points=750;return true;}
