// Simulated trains follow surveyed polylines, reversing at endpoints without wrapping.
export function createTrains(data){
 let elapsed=0,sprite=null;
 const length=p=>p.slice(1).reduce((sum,b,i)=>sum+Math.hypot(b[0]-p[i][0],b[1]-p[i][1]),0);
 const routes=['VP','E8','MP3'].map((id,i)=>{const t=data.tracks.find(t=>t.id===id),path=[...t.paths].sort((a,b)=>length(b)-length(a))[0];return {id,path,length:length(path),speed:22+i*4,phase:i*8};});
 function sample(r,d){let remaining=Math.max(0,Math.min(r.length,d));for(let i=1;i<r.path.length;i++){const a=r.path[i-1],b=r.path[i],n=Math.hypot(b[0]-a[0],b[1]-a[1]);if(remaining<=n||i===r.path.length-1){const t=n?remaining/n:0;return {x:a[0]+(b[0]-a[0])*t,y:a[1]+(b[1]-a[1])*t,angle:Math.atan2(b[1]-a[1],b[0]-a[0])};}remaining-=n;}}
 function position(r){const span=Math.max(1,r.length-240),v=((elapsed+r.phase)*r.speed)%(span*2),forward=v<span;return {d:120+(forward?v:span*2-v),forward};}
 // Reuse the detailed pixel-art rolling stock from the original v7/v8 map.
 function draw(ctx,dt,paused,player,bg){
  if(!paused)elapsed+=dt;
  if(!sprite&&bg){sprite=document.createElement('canvas');sprite.width=357;sprite.height=30;const c=sprite.getContext('2d');c.imageSmoothingEnabled=false;c.beginPath();[[0,15],[10,4],[20,1],[330,1],[343,6],[353,17],[355,25],[3,25]].forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.clip();c.drawImage(bg,101/1200*bg.width,232/800*bg.height,357/1200*bg.width,30/800*bg.height,0,0,357,30);}
  if(!sprite)return;
  for(const r of routes){const pos=position(r),cars=[-73,0,73].map(d=>sample(r,pos.d+d));
   ctx.save();ctx.strokeStyle='#28302d';ctx.lineWidth=3;ctx.beginPath();cars.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.stroke();ctx.restore();
   for(let i=0;i<3;i++){const p=cars[i];ctx.save();ctx.imageSmoothingEnabled=false;ctx.translate(p.x,p.y);ctx.rotate(p.angle);ctx.drawImage(sprite,i*119,0,119,30,-36.5,-15,73,18.4);ctx.restore();}
  }
 }
 return {draw,diagnostics:()=>({elapsed,source:data.source,style:"original-v7-pixel-sprite",positions:routes.map(r=>({id:r.id,...sample(r,position(r).d)}))})};
}
