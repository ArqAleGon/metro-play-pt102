// Animated rolling stock on explicitly simulated tracks.
export function createTrains(){
 let elapsed=0;const lanes=[{y:220,x:0,speed:22},{y:324,x:200,speed:-17},{y:428,x:100,speed:26}];
 const position=l=>1675+((l.x+l.speed*elapsed)%285+285)%285;
 function draw(ctx,dt,paused){if(!paused)elapsed+=dt;for(const l of lanes){const x=position(l);ctx.save();ctx.translate(Math.round(x),l.y);if(l.speed<0){ctx.translate(165,0);ctx.scale(-1,1);}for(let i=0;i<3;i++){const a=i*55;ctx.fillStyle='#303c3966';ctx.fillRect(a+3,3,52,12);ctx.fillStyle='#343d42';ctx.fillRect(a+3,-4,46,14);ctx.fillStyle='#ce263d';ctx.fillRect(a,-11,52,17);ctx.fillStyle='#edeee0';ctx.fillRect(a+2,-9,48,7);ctx.fillStyle='#537580';for(let j=0;j<5;j++)ctx.fillRect(a+5+j*9,-7,6,6);ctx.fillStyle='#f55458';ctx.fillRect(a+2,2,48,3);ctx.fillStyle='#d8d9ca';ctx.fillRect(a+4,-13,44,3);}ctx.restore();}}
 return {draw,diagnostics:()=>({elapsed,positions:lanes.map(position),simulatedTracks:true})};
}
