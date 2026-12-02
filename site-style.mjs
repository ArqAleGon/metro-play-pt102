// Original illustrated atlas, sampled as textures and scenery at the native site coordinates.
export function createSiteStyle(atlas){
 const sx=atlas.width/1200,sy=atlas.height/800;
 const stamp=(g,box,x,y,w=box[2],h=box[3])=>g.drawImage(atlas,box[0]*sx,box[1]*sy,box[2]*sx,box[3]*sy,x,y,w,h);
 function tile(box){const c=document.createElement('canvas');c.width=box[2];c.height=box[3];const g=c.getContext('2d');g.imageSmoothingEnabled=false;stamp(g,box,0,0);return c;}
 const asphalt=tile([821,516,64,38]),pavers=tile([298,490,20,14]),ballast=tile([565,234,32,12]);
 function ground(g,W,H){g.imageSmoothingEnabled=false;g.fillStyle='#506239';g.fillRect(0,0,W,H);
  let seed=104;const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
  for(let i=0;i<70000;i++){g.fillStyle=['#6c7f45','#849151','#3e542f','#a1a35b'][i%4];g.fillRect(random()*W,random()*H,1+random()*2,1);}
  g.fillStyle=g.createPattern(asphalt,'repeat');g.fillRect(28,46,W-56,H-92);
  g.strokeStyle='#ded2b1';g.lineWidth=3;g.strokeRect(28,46,W-56,H-92);
  g.strokeStyle='#d7b94e';g.lineWidth=1;g.setLineDash([9,7]);g.strokeRect(39,58,W-78,H-116);g.setLineDash([]);
 }
 function sidewalks(g,paths){const line=(p,color,w)=>{g.strokeStyle=color;g.lineWidth=w;g.lineJoin='round';g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke();};
  for(const p of paths)line(p,'#303431',28);
  for(const p of paths)line(p,'#b0a890',26);
  for(const p of paths)line(p,g.createPattern(pavers,'repeat'),23);
  for(const p of paths){g.setLineDash([1,17]);line(p,'#b6a88a',22);g.setLineDash([]);}
 }
 function tree(g,x,y,size=1){g.save();g.translate(x,y);g.scale(size,size);g.fillStyle='#202b2455';g.beginPath();g.ellipse(6,1,21,7,0,0,Math.PI*2);g.fill();
  g.beginPath();[[-5,-61],[10,-58],[19,-48],[24,-37],[22,-21],[13,-14],[7,-12],[7,-4],[25,-4],[25,7],[-25,7],[-25,-4],[-6,-4],[-6,-12],[-21,-18],[-27,-31],[-22,-46],[-15,-53]].forEach(([a,b],i)=>i?g.lineTo(a,b):g.moveTo(a,b));g.closePath();g.clip();stamp(g,[397,8,51,64],-26,-57,51,64);g.restore();}
 const bench=(g,x,y)=>stamp(g,[110,202,29,16],x-14,y-10);
 const lamp=(g,x,y)=>stamp(g,[80,182,13,39],x-6,y-32);
 const flowers=(g,x,y)=>stamp(g,[225,199,55,20],x-27,y-12);
 function garden(g,x,y,w=70){g.fillStyle='#c7bea1';g.fillRect(x-w/2,y-10,w,16);g.fillStyle='#536d30';g.fillRect(x-w/2+2,y-8,w-4,12);flowers(g,x,y);}
 return {ground,sidewalks,tree,bench,lamp,flowers,garden,ballast};
}
