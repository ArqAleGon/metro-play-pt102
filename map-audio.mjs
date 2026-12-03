import {GameAudio} from './audio.mjs?v=18';
export function createMapAudio(){
 const audio=new GameAudio({musicUrl:new URL('./assets/patio-score-v18.mp3',import.meta.url).href});let nearby=null,lastCue=-Infinity;const counts={arrival:0,collection:0,completion:0};
 const button=document.createElement('button');button.id='map-sound';button.textContent='Sonido ♪';document.querySelector('header nav').append(button);
 const panel=document.createElement('dialog');panel.id='map-sound-settings';panel.innerHTML=`<h2>Sonido del Patio Taller</h2><p>Ambientación musical original y señales de las gemas.</p><p><label><input id="map-music" type="checkbox"> Música de ambientación</label></p><p><label><input id="map-effects" type="checkbox"> Pasos y efectos de las gemas</label></p><p><label>Volumen <input id="map-volume" type="range" min="0" max="100" step="5"></label></p><button id="map-audio-close">Volver al mapa</button>`;document.body.append(panel);
 const music=panel.querySelector('#map-music'),effects=panel.querySelector('#map-effects'),volume=panel.querySelector('#map-volume');music.checked=audio.settings.music;effects.checked=audio.settings.effects;volume.value=audio.settings.volume*100;
 document.addEventListener('gate-audio-focus',e=>audio.visibility(e.detail));
 const unlock=()=>{if(!document.hidden&&!document.querySelector('#gate-activity[open]'))audio.start();};document.addEventListener('pointerdown',unlock);document.addEventListener('keydown',unlock);
 button.onclick=()=>{unlock();panel.showModal();};panel.querySelector('#map-audio-close').onclick=()=>panel.close();
 for(const el of [music,effects,volume])el.oninput=()=>{audio.settings.music=music.checked;audio.settings.effects=effects.checked;audio.settings.volume=Number(volume.value)/100;audio.apply();};
 document.addEventListener('visibilitychange',()=>audio.visibility(document.hidden));window.addEventListener('pagehide',()=>audio.visibility(true));
 function arrival(id){if(id===nearby)return;nearby=id;const now=performance.now();if(!id||now-lastCue<1800||audio.ctx?.state!=='running'||!audio.settings.effects)return;lastCue=now;counts.arrival++;const t=audio.ctx.currentTime;[784,1175].forEach((f,i)=>audio.tone(f,t+i*.16,.35,.12));}
 function collect(done){audio.action(done);if(audio.ctx?.state==='running'&&audio.settings.effects){counts.collection++;if(done)counts.completion++;}}
 return {arrival,collect,movement:(dt,moving,running)=>audio.movement(dt,moving,running),diagnostics:()=>({...audio.diagnostics(),events:{...counts}})};
}
