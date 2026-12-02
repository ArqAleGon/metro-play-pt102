// Simulated trains follow surveyed polylines, reversing at endpoints without wrapping.
export function createTrains(data){
 let elapsed=0;
 const length=p=>p.slice(1).reduce((sum,b,i)=>sum+Math.hypot(b[0]-p[i][0],b[1]-p[i][1]),0);
 const routes=['VP','E8','MP3'].map((id,i)=>{const t=data.tracks.find(t=>t.id===id),path=[...t.paths].sort((a,b)=>length(b)-length(a))[0];return {id,path,length:length(path),speed:22+i*4,phase:i*8};});
 function sample(r,d){let remaining=Math.max(0,Math.min(r.length,d));for(let i=1;i<r.path.length;i++){const a=r.path[i-1],b=r.path[i],n=Math.hypot(b[0]-a[0],b[1]-a[1]);if(remaining<=n||i===r.path.length-1){const t=n?remaining/n:0;return {x:a[0]+(b[0]-a[0])*t,y:a[1]+(b[1]-a[1])*t,angle:Math.atan2(b[1]-a[1],b[0]-a[0])};}remaining-=n;}}
 function position(r){const span=Math.max(1,r.length-100),v=((elapsed+r.phase)*r.speed)%(span*2),forward=v<span;return {d:50+(forward?v:span*2-v),forward};}
 function draw(ctx,dt,paused){if(!paused)elapsed+=dt;for(const r of routes){const pos=position(r);for(let i=0;i<3;i++){const p=sample(r,pos.d+(i-1)*23);ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.angle);ctx.fillStyle='#26383866';ctx.fillRect(-10,1,22,7);ctx.fillStyle='#bc2035';ctx.fillRect(-10,-5,21,9);ctx.fillStyle='#eff1df';ctx.fillRect(-9,-4,19,5);ctx.fillStyle='#527584';for(let j=0;j<3;j++)ctx.fillRect(-7+j*6,-3,4,3);ctx.fillStyle='#e95457';ctx.fillRect(-9,2,19,2);ctx.restore();}}}
 return {draw,diagnostics:()=>({elapsed,source:data.source,positions:routes.map(r=>({id:r.id,...sample(r,position(r).d)}))})};
}
