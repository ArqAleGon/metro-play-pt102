// The railway band is drawn separately so trains move without shifting the BIM illustration.
export function createTrains(){
 let elapsed=0,sprite=null;
 const lanes=[{y:247,x:100,speed:24},{y:275,x:790,speed:-19},{y:302,x:220,speed:29}];
 function draw(ctx,dt,paused,player,bg){
  if(!sprite){
   sprite=document.createElement('canvas');sprite.width=357;sprite.height=30;
   const c=sprite.getContext('2d');c.beginPath();
   [[0,15],[10,4],[20,1],[330,1],[343,6],[353,17],[355,25],[3,25]].forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.clip();
   c.drawImage(bg,101/1200*bg.width,232/800*bg.height,357/1200*bg.width,30/800*bg.height,0,0,357,30);
  }
  const crossing=player.x/1.28>605&&player.x/1.28<675&&player.y/1.28>225&&player.y/1.28<325;
  if(!paused&&!crossing)elapsed+=dt;
  ctx.save();ctx.scale(1.28,1.28);ctx.beginPath();ctx.rect(10,229,1180,90);ctx.clip();
  for(let x=10;x<1190;x+=40)ctx.drawImage(bg,565/1200*bg.width,229/800*bg.height,40/1200*bg.width,90/800*bg.height,x,229,40,90);
  ctx.fillStyle='#aaa995';ctx.fillRect(625,229,30,90);
  for(let y=231;y<319;y+=7){ctx.fillStyle='#f3eddb';ctx.fillRect(627,y,26,3);}
  for(const lane of lanes){
   const x=((lane.x+lane.speed*elapsed+380)%1560+1560)%1560-380;
   ctx.save();ctx.translate(x,lane.y-14);
   if(lane.speed<0){ctx.translate(335,0);ctx.scale(-1,1);}
   ctx.drawImage(sprite,0,0,335,28);ctx.restore();
  }
  ctx.restore();
 }
 return {draw,diagnostics:()=>({elapsed,positions:lanes.map(l=>((l.x+l.speed*elapsed+380)%1560+1560)%1560-380)})};
}
