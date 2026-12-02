import {createSiteStyle} from './site-style.mjs?v=15';
import {createRails} from './site-rails.mjs?v=15';
// All buildings share this single native BIM projection. No per-building translation.
export async function createSite(){
 const layout=await(await fetch('site-layout.json?v=15')).json(),W=layout.width,H=layout.height;
 const load=src=>new Promise((resolve,reject)=>{const i=new Image();i.onload=()=>resolve(i);i.onerror=reject;i.src=src;});
 const style=createSiteStyle(await load('assets/patio-rpg-v7.png'));
 const railData=await(await fetch('rail-layout.json?v=15')).json(),rails=createRails(railData,style.ballast);
 railData.trainRoutes=(await(await fetch('train-routes.json?v=15')).json()).routes;
 const [ix,iy]=layout.imageOffset;
 const native=await load('assets/site-native-v9.png');
 const layer=document.createElement('canvas');layer.width=W;layer.height=H;const c=layer.getContext('2d',{willReadFrequently:true});c.drawImage(native,ix,iy);
 const alpha=c.getImageData(0,0,W,H).data;
 const blocked=(x,y)=>{if(x<36||y<36||x>W-36||y>H-36)return true;for(const [dx,dy] of [[0,0],[7,0],[-7,0],[0,7],[0,-7]])if(alpha[(Math.floor(y+dy)*W+Math.floor(x+dx))*4+3]>100)return true;return false;};
 // Use the original silhouette as a hard mask: generated paint cannot relocate architecture.
 try{const art=await load('assets/site-pixel-v9.png');c.clearRect(0,0,W,H);c.drawImage(art,ix,iy,native.width,native.height);c.globalCompositeOperation='destination-in';c.drawImage(native,ix,iy);c.globalCompositeOperation='source-over';}catch{/* The native render is a complete, positioned fallback. */}
 const ground=document.createElement('canvas');ground.width=W;ground.height=H;const g=ground.getContext('2d');style.ground(g,W,H);
 // One connected exterior navigation graph; test edges as well as nodes.
 const cols=W/12,key=(x,y)=>Math.floor(y/12)*cols+Math.floor(x/12),point=k=>[(k%cols)*12+6,Math.floor(k/cols)*12+6];
 const clearEdge=(x,y,a,b)=>{const steps=Math.ceil(Math.hypot(a-x,b-y)*2);for(let i=0;i<=steps;i++)if(blocked(x+(a-x)*i/steps,y+(b-y)*i/steps))return false;return true;};
 const reachable=new Map(),queue=[key(42,42)];reachable.set(queue[0],-1);
 for(let n=0;n<queue.length;n++){const k=queue[n],[x,y]=point(k);for(const [dx,dy] of [[12,0],[-12,0],[0,12],[0,-12]]){const a=x+dx,b=y+dy,j=key(a,b);if(!reachable.has(j)&&clearEdge(x,y,a,b)){reachable.set(j,k);queue.push(j);}}}
 const snap=anchor=>{let best=null,distance=Infinity;for(const k of queue){const [x,y]=point(k),d=(x-anchor[0])**2+(y-anchor[1])**2;if(d<distance){best=[x,y];distance=d;}}return best;};
 const placements=layout.buildings.map(b=>({...b,door:snap(b.anchor)}));
 const path=(start,end)=>{const first=key(...start),last=key(...end),q=[first],prev=new Map([[first,-1]]);for(let n=0;n<q.length;n++){const k=q[n];if(k===last)break;const [x,y]=point(k);for(const [dx,dy] of [[12,0],[-12,0],[0,12],[0,-12]]){const a=x+dx,b=y+dy,j=key(a,b);if(!prev.has(j)&&reachable.has(j)&&clearEdge(x,y,a,b)){prev.set(j,k);q.push(j);}}}if(!prev.has(last))return [];const result=[];for(let k=last;k!==first;k=prev.get(k))result.push(point(k));return [start,...result.reverse()];};
 const paths=placements.map(b=>path(placements.find(p=>p.id==='PT102').door,b.door));
 style.sidewalks(g,paths);
 // Survey-derived track geometry replaces the old simulated fan.
 rails.draw(g);
 const scenery=[];const plantTree=(x,y,size)=>{scenery.push([x,y-15]);style.tree(g,x,y,size);};
 // Decorative scenery is fitted to free space and never changes the collision geometry.
 const free=(x,y,r=16)=>!rails.near(x,y,r+6)&&!blocked(x-r,y-r)&&!blocked(x+r,y-r)&&!blocked(x-r,y+r)&&!blocked(x+r,y+r)&&!paths.some(p=>p.some(q=>Math.hypot(q[0]-x,q[1]-y)<r+13));
 for(let x=84;x<W-70;x+=88)for(const y of [30,H-26]){plantTree(x,y,.68);if(x%176===84)style.garden(g,x+40,y,36);}
 const placed=[];
 for(const path of paths)for(let i=1;i<path.length;i++){
  const [x,y]=path[i];if(placed.some(p=>Math.hypot(p[0]-x,p[1]-y)<90))continue;placed.push([x,y]);
  const horizontal=Math.abs(path[i][0]-path[i-1][0])>Math.abs(path[i][1]-path[i-1][1]);
  const candidates=horizontal?[[x,y-36],[x,y+48]]:[[x+36,y],[x-36,y]];
  const bed=candidates.find(([a,b])=>free(a,b,18));
  if(bed){const [a,b]=bed;style.garden(g,a,b+3,36);plantTree(a,b,.65);}
  const bx=horizontal?x+36:x+20,by=horizontal?y-3:y+34;
  if(!blocked(bx-15,by)&&!blocked(bx+15,by)&&!rails.near(bx,by,20)&&!placements.some(p=>Math.hypot(p.door[0]-bx,p.door[1]-by)<36))style.bench(g,bx,by);
 }
 for(let x=1580;x<2520;x+=148)for(const y of [820,956])if(free(x,y,40)){style.garden(g,x,y,72);plantTree(x-21,y,.8);}
 for(const p of placements){const [x,y]=p.door;
  if(!blocked(x+24,y)&&!rails.near(x+24,y,14))style.lamp(g,x+24,y);
  // Yellow safety paint at entries; decorative, not an operational marking.
  g.strokeStyle='#d5ad34';g.lineWidth=1;g.setLineDash([4,3]);g.strokeRect(x-20,y-9,40,18);g.setLineDash([]);
 }
 function draw(ctx){ctx.drawImage(ground,0,0);ctx.save();ctx.shadowColor="#20291b80";ctx.shadowOffsetX=4;ctx.shadowOffsetY=6;ctx.drawImage(layer,0,0);ctx.restore();}
 const collectibleCells=queue.map(point).filter(([x,y])=>x>76&&x<W-76&&y>90&&y<H-90&&!blocked(x-24,y-30)&&!blocked(x+24,y-30)&&!blocked(x-24,y+15)&&!blocked(x+24,y+15)&&!rails.near(x,y,24)&&placements.every(p=>Math.hypot(p.door[0]-x,p.door[1]-y)>65)&&scenery.every(p=>Math.hypot(p[0]-x,p[1]-y)>60));
 return {layout,placements,blocked,clearEdge,draw,railData,collectibleCells};
}
