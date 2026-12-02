// All buildings share this single native BIM projection. No per-building translation.
export async function createSite(){
 const layout=await(await fetch('site-layout.json?v=9')).json(),W=layout.width,H=layout.height;
 const load=src=>new Promise((resolve,reject)=>{const i=new Image();i.onload=()=>resolve(i);i.onerror=reject;i.src=src;});
 const native=await load('assets/site-native-v9.png');
 const layer=document.createElement('canvas');layer.width=W;layer.height=H;const c=layer.getContext('2d',{willReadFrequently:true});c.drawImage(native,0,0);
 const alpha=c.getImageData(0,0,W,H).data;
 const blocked=(x,y)=>{if(x<36||y<36||x>W-36||y>H-36)return true;for(const [dx,dy] of [[0,0],[7,0],[-7,0],[0,7],[0,-7]])if(alpha[(Math.floor(y+dy)*W+Math.floor(x+dx))*4+3]>100)return true;return false;};
 // Use the original silhouette as a hard mask: generated paint cannot relocate architecture.
 try{const art=await load('assets/site-pixel-v9.png');c.clearRect(0,0,W,H);c.drawImage(art,0,0,W,H);c.globalCompositeOperation='destination-in';c.drawImage(native,0,0);c.globalCompositeOperation='source-over';c.globalAlpha=.22;c.drawImage(native,0,0);c.globalAlpha=1;}catch{/* The native render is a complete, positioned fallback. */}
 const ground=document.createElement('canvas');ground.width=W;ground.height=H;const g=ground.getContext('2d');g.fillStyle='#5b7850';g.fillRect(0,0,W,H);
 for(let i=0;i<20000;i++){g.fillStyle=i%2?'#6c8657':'#496844';g.fillRect((i*137)%W,(i*97)%H,3,2);}
 g.fillStyle='#a0a292';g.fillRect(52,72,W-104,H-144);
 for(let i=0;i<35000;i++){const x=54+(i*139)%(W-108),y=74+(i*83)%(H-148);g.fillStyle=i%3?'#a9aa99':'#929789';g.fillRect(x,y,2,1);}
 // Decorative perimeter road, explicitly not an engineering road alignment.
 g.strokeStyle='#5d6862';g.lineWidth=28;g.strokeRect(38,58,W-76,H-116);g.setLineDash([14,20]);g.lineWidth=2;g.strokeStyle='#d8d6b0';g.strokeRect(38,58,W-76,H-116);g.setLineDash([]);
 for(let x=60;x<W-60;x+=48)for(const y of [20,H-25]){g.fillStyle='#3c5738';g.fillRect(x-8,y-5,20,15);g.fillStyle='#739750';g.fillRect(x-6,y-10,14,14);g.fillStyle='#8dac65';g.fillRect(x-3,y-9,7,5);}
 // One connected exterior navigation graph; test edges as well as nodes.
 const cols=W/12,key=(x,y)=>Math.floor(y/12)*cols+Math.floor(x/12),point=k=>[(k%cols)*12+6,Math.floor(k/cols)*12+6];
 const clearEdge=(x,y,a,b)=>{const steps=Math.ceil(Math.hypot(a-x,b-y)*2);for(let i=0;i<=steps;i++)if(blocked(x+(a-x)*i/steps,y+(b-y)*i/steps))return false;return true;};
 const reachable=new Map(),queue=[key(42,42)];reachable.set(queue[0],-1);
 for(let n=0;n<queue.length;n++){const k=queue[n],[x,y]=point(k);for(const [dx,dy] of [[12,0],[-12,0],[0,12],[0,-12]]){const a=x+dx,b=y+dy,j=key(a,b);if(!reachable.has(j)&&clearEdge(x,y,a,b)){reachable.set(j,k);queue.push(j);}}}
 const snap=anchor=>{let best=null,distance=Infinity;for(const k of queue){const [x,y]=point(k),d=(x-anchor[0])**2+(y-anchor[1])**2;if(d<distance){best=[x,y];distance=d;}}return best;};
 const placements=layout.buildings.map(b=>({...b,door:snap(b.anchor)}));
 const path=(start,end)=>{const first=key(...start),last=key(...end),q=[first],prev=new Map([[first,-1]]);for(let n=0;n<q.length;n++){const k=q[n];if(k===last)break;const [x,y]=point(k);for(const [dx,dy] of [[12,0],[-12,0],[0,12],[0,-12]]){const a=x+dx,b=y+dy,j=key(a,b);if(!prev.has(j)&&reachable.has(j)&&clearEdge(x,y,a,b)){prev.set(j,k);q.push(j);}}}if(!prev.has(last))return [];const result=[];for(let k=last;k!==first;k=prev.get(k))result.push(point(k));return [start,...result.reverse()];};
 const paths=placements.map(b=>path(placements.find(p=>p.id==='PT102').door,b.door));
 const line=(points,color,width)=>{g.strokeStyle=color;g.lineWidth=width;g.lineJoin='round';g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke();};
 // Simulated pedestrian sidewalks follow free space, never relocate BIM buildings.
 for(const points of paths)line(points,'#727869',22);
 for(const points of paths)line(points,'#ded5bb',17);
 for(const points of paths){g.setLineDash([1,11]);line(points,'#b6ad97',15);g.setLineDash([]);}
 // Simulated rail yard: ballast, sleepers, paired rails, and a fan of tracks.
 const rail=(points)=>{line(points,'#777970',22);line(points,'#8a887d',18);g.setLineDash([3,7]);line(points,'#544d43',17);g.setLineDash([]);line(points,'#c3c6bc',10);line(points,'#777970',6);};
 for(let n=0;n<6;n++)rail([[1290,175+n*32],[1450,175+n*32],[1670,220+n*52],[2140,220+n*52]]);
 rail([[1840,480],[2000,540],[2180,740],[2208,820]]);
 rail([[1410,175],[1540,207],[1670,272]]);
 // Landscape beds, shrubs, trees and benches are educational scenery only.
 const nearPath=(x,y)=>paths.some(p=>p.some(q=>Math.hypot(q[0]-x,q[1]-y)<35));
 const tree=(x,y)=>{g.fillStyle='#314b3960';g.fillRect(x-8,y+4,29,14);g.fillStyle='#76583b';g.fillRect(x-2,y-4,5,18);g.fillStyle='#365b3b';g.fillRect(x-15,y-24,30,26);g.fillRect(x-21,y-17,42,15);g.fillStyle='#63874d';g.fillRect(x-14,y-27,25,21);g.fillStyle='#87a05c';g.fillRect(x-10,y-25,12,8);};
 for(let x=130;x<W-130;x+=62)for(const y of [1000,1060])if(!blocked(x,y)&&!nearPath(x,y)){g.fillStyle='#698451';g.fillRect(x-24,y-33,48,52);tree(x,y);}
 for(let x=1320;x<2050;x+=75)for(const y of [600,920])if(!nearPath(x,y)){g.fillStyle='#6f8958';g.fillRect(x-28,y-33,56,52);tree(x,y);g.fillStyle='#d4b56f';g.fillRect(x+18,y+18,13,4);}
 for(const p of placements){const [x,y]=p.door;g.fillStyle='#f0e6cb';g.fillRect(x-10,y-6,20,12);if(!blocked(x+22,y)){g.fillStyle='#364c45';g.fillRect(x+22,y-18,3,20);g.fillStyle='#ffe6a4';g.fillRect(x+19,y-21,9,5);}}
 function draw(ctx){ctx.drawImage(ground,0,0);ctx.drawImage(layer,0,0);}
 return {layout,placements,blocked,clearEdge,draw};
}
