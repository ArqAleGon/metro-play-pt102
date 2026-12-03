// Simulated trains follow surveyed polylines, reversing at endpoints without wrapping.
export function createTrains(data){
 let elapsed=0,sprite=null;
 const cuts=[0,81,180,268,357],scale=.6,half=357*scale/2;
 const length=p=>p.slice(1).reduce((sum,b,i)=>sum+Math.hypot(b[0]-p[i][0],b[1]-p[i][1]),0);
 const routes=data.trainRoutes.map((r,i)=>({...r,moving:i<10,length:length(r.path),speed:12+(i%5)*1.3,phase:Math.max(0,r.homeDistance-(half+8))/(12+(i%5)*1.3)}));

 function sample(r,d){let remaining=Math.max(0,Math.min(r.length,d));for(let i=1;i<r.path.length;i++){const a=r.path[i-1],b=r.path[i],n=Math.hypot(b[0]-a[0],b[1]-a[1]);if(remaining<=n||i===r.path.length-1){const t=n?remaining/n:0;return {x:a[0]+(b[0]-a[0])*t,y:a[1]+(b[1]-a[1])*t,angle:Math.atan2(b[1]-a[1],b[0]-a[0])};}remaining-=n;}}
 function position(r){const span=Math.max(1,r.length-2*(half+8)),v=(((r.moving?elapsed:0)+r.phase)*r.speed)%(span*2),forward=v<span;return {d:half+8+(forward?v:span*2-v),forward};}
 function cars(r){const pos=position(r),flipped=Math.cos(sample(r,pos.d).angle)<0;return cuts.slice(1).map((end,i)=>{
  const start=cuts[i],a=sample(r,pos.d-half+start*scale+.5),b=sample(r,pos.d-half+end*scale-.5);
  const raw=Math.atan2(b.y-a.y,b.x-a.x);
  return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,angle:flipped?raw+Math.PI:raw,flipped,start,end,width:Math.hypot(b.x-a.x,b.y-a.y),a,b};
 });}
 // Reuse the detailed pixel-art rolling stock from the original v7/v8 map.
 function draw(ctx,dt,paused,player,bg){
  if(!paused)elapsed+=dt;
  if(!sprite&&bg){sprite=document.createElement('canvas');sprite.width=357;sprite.height=30;const c=sprite.getContext('2d');c.imageSmoothingEnabled=false;c.beginPath();[[0,15],[10,4],[20,1],[330,1],[343,6],[353,17],[355,25],[3,25]].forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.clip();c.drawImage(bg,101/1200*bg.width,232/800*bg.height,357/1200*bg.width,30/800*bg.height,0,0,357,30);}
  if(!sprite)return;
  for(const r of routes){const coaches=cars(r);
   // Bogie-to-bogie chords orient each rigid car; bellows join the real car ends.
   ctx.save();ctx.strokeStyle='#202a29';ctx.lineWidth=10*scale;ctx.lineCap='round';
   for(let i=1;i<coaches.length;i++){const a=coaches[i-1].b,b=coaches[i].a;ctx.beginPath();ctx.moveTo(a.x,a.y-7.5*scale);ctx.lineTo(b.x,b.y-7.5*scale);ctx.stroke();}ctx.restore();
   for(const p of coaches){ctx.save();ctx.imageSmoothingEnabled=false;ctx.translate(p.x,p.y-10*scale);ctx.rotate(p.angle);
    if(p.flipped)ctx.scale(-1,1);
    ctx.drawImage(sprite,p.start,0,p.end-p.start,30,-p.width/2,-20*scale,p.width,30*scale);ctx.restore();}
  }
 }
 return {draw,diagnostics:()=>({elapsed,source:data.source,style:"original-v7-pixel-sprite",count:routes.length,movingCount:routes.filter(r=>r.moving).length,parkedCount:routes.filter(r=>!r.moving).length,articulatedCars:4,spriteScale:scale,trainLength:half*2,trainHeight:30*scale,positions:routes.map(r=>({id:r.id,moving:r.moving,...sample(r,position(r).d),distance:position(r).d,length:r.length,cars:cars(r)}))})};
}
