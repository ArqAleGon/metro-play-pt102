import {levelOf,levelName,levelCut} from './levels.mjs?v=5';
export function createMinimap(canvas,segments,steps,npcs){
 const ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height;
 const project=(x,z)=>[12+(x+15)/(50)*(w-24),18+(z+19)/(35)*(h-30)];let last=0,updates=0,playerPixel=project(0,0),level=1;
 return {draw(now,position,heading,step){if(now-last<100)return;last=now;updates++;level=levelOf(position.y);ctx.fillStyle='#101f29';ctx.fillRect(0,0,w,h);ctx.fillStyle='#233947';const [x,y]=project(-3.5,-17),[x2,y2]=project(33,10);ctx.fillRect(x,y,x2-x,y2-y);
 for(const s of segments){const cut=levelCut(level);if(s[5]>cut||s[6]<cut)continue;const [a,b]=project(s[0],s[1]),[c,d]=project(s[2],s[3]);ctx.fillStyle=s[4]?'#527685':'#91a7ad';ctx.fillRect(a,b,Math.max(1,c-a),Math.max(1,d-b));}
 const groups=new Map();steps.forEach((s,i)=>{if(levelOf(s.p[1])!==level)return;const key=s.p[0]+','+s.p[2];if(!groups.has(key))groups.set(key,[]);groups.get(key).push(i);});
 for(const indices of groups.values()){const i=indices[0],s=steps[i],active=indices.includes(step),done=indices.every(j=>j<step);const [a,b]=project(s.p[0],s.p[2]);ctx.beginPath();ctx.arc(a,b,active?9:7,0,Math.PI*2);ctx.fillStyle=active?'#ffd166':done?'#62dbac':'#526675';ctx.fill();ctx.strokeStyle='#10212b';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle=active||done?'#13232d':'#f4f8fa';ctx.font='bold 10px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(indices.map(j=>j+1).join('/'),a,b);}
 for(const n of npcs){if((levelOf(n.position.y))!==level)continue;const [a,b]=project(n.position.x,n.position.z);ctx.fillStyle='#65d8ff';ctx.fillRect(a-3,b-3,6,6);}
 playerPixel=project(position.x,position.z);const [a,b]=playerPixel;ctx.save();ctx.translate(a,b);ctx.rotate(Math.PI-heading);ctx.beginPath();ctx.moveTo(0,-9);ctx.lineTo(6,6);ctx.lineTo(0,3);ctx.lineTo(-6,6);ctx.closePath();ctx.fillStyle='#fff';ctx.fill();ctx.strokeStyle='#e93c48';ctx.lineWidth=2;ctx.stroke();ctx.restore();ctx.textAlign='left';ctx.fillStyle='#bfd1db';ctx.font='10px sans-serif';ctx.fillText('Administración · '+levelName(level),9,9);},diagnostics(){return {updates,level,playerPixel,objectives:steps.map((s,i)=>({step:i+1,x:s.p[0],z:s.p[2]})),segments:segments.length};}};
}

