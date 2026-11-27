export class GuideVoice{
 constructor(audio,onStatus){this.audio=audio;this.onStatus=onStatus;this.element=new Audio();this.element.preload='none';this.enabled=true;this.playing=false;this.played=0;this.id=null;try{this.enabled=localStorage.getItem('pt102-voice-v3')!=='off';}catch{}this.element.onended=()=>this.stop();this.element.onerror=()=>{this.stop();onStatus('No se pudo cargar la voz. Puedes leer el diálogo o reintentar.');};}
 async say(id){this.stop();this.id=id;if(!this.enabled||this.audio.settings.volume===0)return;this.element.src=`assets/voices/${id}.wav?v=5`;this.element.volume=this.audio.settings.volume;try{await this.element.play();this.playing=true;this.played++;this.audio.duck(true);this.onStatus('Voz en reproducción');}catch{this.onStatus('Toca Escuchar para reproducir la voz.');}}
 stop(){this.element.pause();this.element.currentTime=0;this.playing=false;this.audio.duck(false);this.onStatus('');}
 setEnabled(value){this.enabled=value;try{localStorage.setItem('pt102-voice-v3',value?'on':'off');}catch{}if(!value)this.stop();}
 diagnostics(){return {enabled:this.enabled,playing:this.playing,played:this.played,id:this.id,time:this.element.currentTime,duration:Number.isFinite(this.element.duration)?this.element.duration:0};}
}
