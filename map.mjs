const canvas=document.querySelector('#map'),ctx=canvas.getContext('2d');
const catalog=await(await fetch('map-catalog.json?v=6')).json(),buildings=catalog.buildings;
let selected='PT102',hover=null,animation=!matchMedia('(prefers-reduced-motion: reduce)').matches,last=0;
const $=s=>document.querySelector(s),rect=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),w,h);};
function text(t,x,y,color='#eaf4d4',size=10){ctx.fillStyle=color;ctx.font=`bold ${size}px monospace`;ctx.textAlign='center';ctx.fillText(t,Math.round(x),Math.round(y));}
function tree(x,y){rect(x+1,y+10,4,8,'#77583b');rect(x-7,y-1,19,15,'#305a3e');rect(x-10,y+2,20,10,'#44794c');rect(x-5,y-5,13,15,'#598957');rect(x-4,y-4,8,3,'#79a065');}
function rail(x,y,w){rect(x,y-5,w,12,'#7f8065');for(let a=x;a<x+w;a+=7)rect(a,y-7,2,16,'#5e6151');rect(x,y-3,w,2,'#c0b6a0');rect(x,y+4,w,2,'#c0b6a0');}
function train(x,y,n=4){for(let i=0;i<n;i++){let a=x+i*36;rect(a+3,y+3,34,12,'#3a493f');rect(a,y,32,10,'#a4393f');rect(a+2,y-2,28,10,'#e8665d');rect(a+3,y-2,26,3,'#ffd4a3');rect(a+4,y+2,23,4,'#273b49');for(let k=0;k<4;k++)rect(a+6+k*6,y+2,3,3,'#8dc1c5');rect(a+11,y-1,10,2,'#e8dfbe');rect(a+32,y+3,4,3,'#293c3d');}}
function excavator(x,y){rect(x-2,y+2,22,19,'#4b5248');rect(x-4,y,6,19,'#273e3c');rect(x+15,y,6,19,'#273e3c');rect(x,y,16,15,'#ecb84f');rect(x+2,y+2,8,7,'#49646a');rect(x+11,y-14,5,18,'#f4cc65');rect(x+14,y-16,21,4,'#ebad46');rect(x+32,y-16,5,13,'#d09636');rect(x+29,y-5,13,6,'#79533e');}
function truck(x,y){rect(x,y+2,34,16,'#414e43');rect(x+3,y,22,14,'#d39847');rect(x+5,y+2,18,9,'#9d713f');rect(x+26,y,10,14,'#f5c465');rect(x+29,y+2,6,8,'#325565');for(const a of [4,26]){rect(x+a,y-2,5,3,'#263c39');rect(x+a,y+13,5,3,'#263c39');}}
function building(b,time){const [x,y,w,h]=b.rect,active=b.section===selected,over=b.section===hover;
 rect(x+7,y+10,w,h,'#385744');rect(x,y+7,w,h,'#526f68');rect(x,y,w,h,'#bac1a0');rect(x+3,y+3,w-6,h-8,b.playable?'#d3b783':b.files.length?'#849e96':'#7e856b');
 if(b.section==='PT109'){for(let i=0;i<3;i++){rect(x+8+i*35,y+7,29,33,'#536d70');rect(x+10+i*35,y+5,25,29,'#a6c5bd');rect(x+15+i*35,y+10,15,18,'#749f9e');}}else if(b.section==='PT110'){for(let i=0;i<3;i++)rect(x+8+i*22,y+8,17,h-20,'#4a7168');}else{for(let a=x+8;a<x+w-6;a+=12){rect(a,y+6,2,h-15,'#607f78');rect(a+2,y+6,1,h-15,'#c8d0ad');}for(let a=x+12;a<x+w-15;a+=44){rect(a,y+13,26,9,'#486971');rect(a+2,y+14,22,3,'#84b5b4');}rect(x+5,y+h-8,w-10,4,'#dce0bc');}
 if(b.playable){rect(x+12,y+24,w-24,h-42,'#5b8973');for(let a=x+18;a<x+w-16;a+=18)tree(a,y+35);rect(x+7,y+h-3,w-14,4,'#b14745');}
 rect(x+w/2-7,y+h,14,6,'#293f40');rect(x+w/2-4,y+h,8,3,'#f2d490');
 if(active||over){ctx.strokeStyle=active?'#ffe09b':'#d0efc2';ctx.lineWidth=2;ctx.strokeRect(x-4,y-4,w+8,h+18);}
 const label=b.section+' '+(b.playable?'★':b.files.length?'↗':'·');rect(x+w/2-30,y-17,60,13,active?'#efc581':'#213c36');text(label,x+w/2,y-7,active?'#233f38':'#ecedce',9);
 if(active){const bob=animation?Math.floor(Math.sin(time*.004)*2):0;rect(x+w/2-3,y-29+bob,6,6,'#ffe5a1');rect(x+w/2-1,y-23+bob,2,3,'#ffe5a1');}
}
function draw(time){ctx.imageSmoothingEnabled=false;rect(0,0,960,600,'#62865b');
 for(let i=0;i<1500;i++){const x=(i*157+31)%960,y=(i*89+47)%600;rect(x,y,2,2,i%3?'#719362':'#52784e');}
 rect(22,34,902,520,'#a6aa82');rect(28,40,890,508,'#b5b594');
 rect(28,397,890,27,'#6c7e70');rect(30,403,887,2,'#a9b496');for(let x=42;x<917;x+=21)rect(x,410,10,2,'#d4d4ad');
 rect(552,43,23,352,'#7e8974');for(let y=48;y<392;y+=20)rect(562,y,2,8,'#d3d0a7');
 for(let y=66;y<235;y+=25)rail(505,y,320);
 for(let y=160;y<=235;y+=25)rail(48,y,460);
 // Stylized switches, kept separate from the BIM model positioning.
 ctx.strokeStyle='#5d6554';ctx.lineWidth=3;for(let y=66;y<216;y+=25){ctx.beginPath();ctx.moveTo(825,y);ctx.lineTo(903,235);ctx.lineTo(924,235);ctx.stroke();}
 train(552+(animation?(time*.009)%76:24),62,5);train(650,137,4);train(120,155,5);train(340,230,3);
 rect(610,55,99,12,'#284a3c');text('VÍAS DE ESTACIONAMIENTO',665,49,'#354f3b',9);
 rect(735,440,145,95,'#a9a076');for(let i=0;i<14;i++)rect(740+i*9,531,5,3,'#e5bf6c');excavator(797,551);truck(712,550);truck(762,380);excavator(856,337);
 rect(795,296,92,37,'#9d9470');for(let i=0;i<4;i++){rect(807+i*17,305,12,17,'#cbb58b');rect(809+i*17,306,8,3,'#ede0ad');}
 for(let x=30;x<928;x+=34){tree(x,23);tree(x,578);}for(let y=65;y<547;y+=38){tree(10,y);tree(945,y);}
 for(const [x,y] of [[280,465],[315,465],[350,465],[280,500],[315,500],[350,500],[552,470]])tree(x,y);
 for(let x=245;x<390;x+=17){rect(x,537,12,20,'#788d7b');rect(x+3,541,7,13,'#d9c694');rect(x+4,543,5,4,'#4e7378');}
 buildings.forEach(b=>building(b,time));
 // Metro robot marks the playable entrance.
 rect(171,526,10,11,'#bd3b43');rect(172,519,8,8,'#ea6a5d');rect(173,521,6,3,'#283f47');rect(174,522,1,1,'#a6ffff');rect(177,522,1,1,'#a6ffff');rect(171,537,3,4,'#233f44');rect(178,537,3,4,'#233f44');
 text('ACCESO',66,548,'#334e3d',9);text('PATIO TALLER · L1MB',355,571,'#33543d',10);
 if(time-last>100){last=time;}requestAnimationFrame(draw);
}
function select(id){selected=id;const b=buildings.find(b=>b.section===id);$('#building-code').textContent=id;$('#building-name').textContent=b.label;$('#availability').textContent=b.playable?'● RECORRIDO JUGABLE':b.files.length?'● MODELO 3D DISPONIBLE':'○ SIN GEOMETRÍA DISPONIBLE';$('#building-copy').textContent=b.playable?'Entra con tu robot Metro. Explora tres niveles y la terraza, completa cinco misiones y consigue tus insignias.':b.files.length?'Abre la geometría del proyecto. Gira el modelo, acércate y reconoce esta edificación del Patio Taller.':'Este edificio está en el catálogo. Su modelo 3D todavía no está disponible.';$('#metric-a').textContent=b.playable?'05':String(b.files.length).padStart(2,'0');$('#metric-label').textContent=b.playable?'MISIONES':'PAQUETES 3D';$('#metric-b').textContent=b.playable?'2.500':b.elements?.toLocaleString('es-CO')||'—';$('#metric-label-b').textContent=b.playable?'XP POSIBLES':'ELEMENTOS';$('#enter').hidden=!b.files.length;$('#enter').href=b.playable?'pt102.html?v=6':'building.html?id='+id;$('#enter').textContent=b.playable?'Entrar al recorrido  →':'Abrir modelo 3D  →';$('#inspect').hidden=!b.playable;$('#inspect').href='building.html?id='+id;$('#selection-note').textContent=b.playable?'Tu progreso anterior se conserva en este navegador.':b.files.length?'Visor de exploración. Las misiones interiores se habilitarán por edificio.':'PTAR · pendiente de incorporar geometría.';document.querySelectorAll('[data-building]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.building===id)));try{localStorage.setItem('metro-map-selection',id);}catch{}}
function hit(e){const r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)*960/r.width,y=(e.clientY-r.top)*600/r.height;return buildings.find(b=>{const [a,c,w,h]=b.rect;return x>=a-8&&x<=a+w+8&&y>=c-20&&y<=c+h+16;});}
canvas.addEventListener('click',e=>{const b=hit(e);if(b)select(b.section);});canvas.addEventListener('pointermove',e=>{hover=hit(e)?.section;canvas.style.cursor=hover?'pointer':'default';});canvas.addEventListener('pointerleave',()=>hover=null);
for(const b of buildings){const button=document.createElement('button');button.textContent=b.section+' · '+b.label;button.dataset.building=b.section;button.onclick=()=>select(b.section);$('#buildings').append(button);}
$('#motion').onclick=()=>{animation=!animation;$('#motion').textContent=animation?'Pausar trenes':'Animar trenes';$('#motion').setAttribute('aria-pressed',String(animation));};$('#motion').textContent=animation?'Pausar trenes':'Animar trenes';$('#motion').setAttribute('aria-pressed',String(animation));
let initial='PT102';try{const saved=localStorage.getItem('metro-map-selection');if(buildings.some(b=>b.section===saved))initial=saved;}catch{}select(initial);requestAnimationFrame(draw);document.body.dataset.ready='true';
window.metroMapDiagnostics=()=>({selected,buildings:buildings.length,models:buildings.filter(b=>b.files.length).length,animation});
