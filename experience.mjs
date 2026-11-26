import {GameAudio} from './audio.mjs';
import {award,restoreRewards,rewardSummary,REWARDS} from './rewards.mjs';
import {createMinimap} from './minimap.mjs';
import {createGuides,guideAnswer} from './guides.mjs';
export function createExperience({scene,player,steps,y,mapSegments,getStep,notify,keys}){
 const $=s=>document.querySelector(s),audio=new GameAudio(),storage='metro-pt102-rewards-v2';let earned=new Set(),near=null,currentGuide=null;
 try{earned=restoreRewards(JSON.parse(localStorage.getItem(storage)));}catch{}
 const guides=createGuides(scene,y),minimap=createMinimap($('#map-canvas'),mapSegments,steps,guides);
 const persist=()=>{try{localStorage.setItem(storage,JSON.stringify([...earned]));}catch{notify('No se pudieron guardar los premios en este navegador.');}};
 for(let i=0;i<getStep();i++)award(earned,'step-'+(i+1));if(getStep()===5)award(earned,'mission');persist();
 function sync(){const s=rewardSummary(earned);$('#points').textContent=s.points+' XP';$('#rank').textContent=s.level;$('#prize-total').textContent=s.points+' / 650 XP';$('#prizes-list').replaceChildren(...REWARDS.map(r=>{const li=document.createElement('li');li.className=earned.has(r.id)?'earned':'';li.textContent=(earned.has(r.id)?'✓ ':'○ ')+r.label+' · '+r.points+' XP';return li;}));$('#badges').replaceChildren(...s.badges.map(b=>{const d=document.createElement('span');d.textContent=b.icon+' '+b.name;return d;}));$('#finish-rewards').textContent=s.points+' XP · '+s.badges.map(b=>b.name).join(' · ');}
 function grant(id){const r=award(earned,id);if(r){persist();sync();notify('+'+r.points+' XP · '+r.label);}return r;}
 function talk(){if(!near||document.querySelector('dialog[open]'))return;currentGuide=near;keys.clear();$('#guide-portrait').src=near.image;$('#guide-name').textContent=near.name;$('#guide-text').textContent=near.intro;$('#guide-dialog').showModal();grant('guide-'+near.id);audio.dialogue();}
 $('#talk').onclick=talk;window.addEventListener('keydown',e=>{if(e.key.toLowerCase()==='g'&&!e.repeat)talk();});$('#close-guide').onclick=()=>$('#guide-dialog').close();
 for(const b of document.querySelectorAll('[data-topic]'))b.onclick=()=>{$('#guide-text').textContent=guideAnswer(b.dataset.topic,getStep());audio.dialogue();};
 $('#prizes').onclick=()=>{keys.clear();sync();$('#prizes-dialog').showModal();};$('#close-prizes').onclick=()=>$('#prizes-dialog').close();
 $('#map-toggle').onclick=()=>{$('#minimap').classList.toggle('expanded');$('#map-toggle').setAttribute('aria-expanded',String($('#minimap').classList.contains('expanded')));};
 $('#sound').onclick=()=>{keys.clear();$('#sound-dialog').showModal();};$('#close-sound').onclick=()=>$('#sound-dialog').close();
 $('#music-enabled').checked=!!audio.settings.music;$('#effects-enabled').checked=!!audio.settings.effects;$('#volume').value=Math.round(audio.settings.volume*100);
 function audioLabel(){$('#sound').textContent=audio.settings.volume>0&&(audio.settings.music||audio.settings.effects)?'Sonido ♪':'Sonido ✕';$('#volume-value').textContent=Math.round(audio.settings.volume*100)+'%';}
 for(const input of [$('#music-enabled'),$('#effects-enabled'),$('#volume')])input.addEventListener('input',()=>{audio.settings.music=$('#music-enabled').checked;audio.settings.effects=$('#effects-enabled').checked;audio.settings.volume=Number($('#volume').value)/100;audio.apply();audioLabel();audio.start();});
 document.addEventListener('visibilitychange',()=>audio.visibility(document.hidden));audioLabel();sync();
 return {audio,guides,sync,talk,async start(){if(!await audio.start())notify('Sonido no disponible en este navegador; puedes continuar jugando.');},complete(step){grant('step-'+step);if(step===5)grant('mission');audio.action(step===5);sync();},update(dt,time,moving,running){minimap.draw(time,player.position,player.rotation.y,getStep());audio.movement(dt,moving,running);near=guides.filter(g=>g.position.distanceTo(player.position)<2.8).sort((a,b)=>a.position.distanceTo(player.position)-b.position.distanceTo(player.position))[0]||null;$('#talk').hidden=!near;$('#talk').textContent=near?'Hablar · '+near.name:'';},diagnostics(){return {rewards:rewardSummary(earned),earned:[...earned],audio:audio.diagnostics(),minimap:minimap.diagnostics(),nearGuide:near?.id||null,guides:guides.map(g=>({id:g.id,position:g.position.toArray()}))};}};
}
