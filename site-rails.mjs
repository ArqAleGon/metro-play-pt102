// Survey coordinates remain in rail-layout.json with page and point identifiers.
export function createRails(data,ballast){
 const rendered=[...data.tracks,...(data.junctions||[]).map(j=>({id:j.id,paths:[j.path]}))];
 const segments=rendered.flatMap(t=>t.paths.flatMap(p=>p.slice(1).map((b,i)=>[p[i],b])));
 const distance=(x,y,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],n=dx*dx+dy*dy,t=n?Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/n)):0;return Math.hypot(x-a[0]-t*dx,y-a[1]-t*dy);};
 function draw(g){
  const stroke=(path,color,width,dash=[])=>{g.strokeStyle=color;g.lineWidth=width;g.setLineDash(dash);g.beginPath();path.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke();};
  g.save();g.lineJoin='round';g.lineCap='butt';
  for(const t of rendered)for(const path of t.paths)stroke(path,'#353632',12);
  for(const t of rendered)for(const path of t.paths){stroke(path,ballast?g.createPattern(ballast,'repeat'):'#787268',10);stroke(path,'#2c2622',8,[2,3]);stroke(path,'#b29b70',8,[1,4]);stroke(path,'#343332',5.8);stroke(path,'#e4dbbc',4.8);stroke(path,'#5b5042',3);}
  g.setLineDash([]);
  for(const t of data.terminals||[]){const [x,y]=t.point;g.save();g.translate(x,y);g.rotate(Math.atan2(t.direction[1],t.direction[0]));g.fillStyle='#303d37';g.fillRect(-2,-7,4,14);g.fillStyle='#f0c96d';g.fillRect(-2,-6,4,3);g.fillRect(-2,3,4,3);g.restore();}
  const label=(text,x,y,color='#e6e6c9')=>{g.font='bold 12px monospace';g.textAlign='center';const w=g.measureText(text).width+14;g.fillStyle='#1c332de8';g.fillRect(x-w/2,y-17,w,20);g.fillStyle=color;g.fillText(text,x,y-3);};
  for(const id of ['VP','VC','LI','E10','E8','MP4','ML1','AI1']){const t=data.tracks.find(t=>t.id===id);if(!t)continue;const pts=t.points.map(p=>p.map).sort((a,b)=>a[0]-b[0]);const p=pts[id==='VP'?Math.floor(pts.length*.4):0];label(id==='VP'?'VP · VÍA DE PRUEBAS':id,p[0]+(id==='VP'?0:35),p[1]+(id==='VP'?30:-8),id==='VP'?'#ffdf8e':undefined);}
  g.restore();
 }
 return {draw,near:(x,y,r=25)=>segments.some(([a,b])=>distance(x,y,a,b)<r)};
}
