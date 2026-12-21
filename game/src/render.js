"use strict";
P00.drawRelic = function(c,kind) {
 const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h);};
 const poly=(pts,color)=>{c.fillStyle=color;c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill();};
 const line=(x,y,xx,yy,col)=>{c.strokeStyle=col;c.lineWidth=1;c.beginPath();c.moveTo(x+.5,y+.5);c.lineTo(xx+.5,yy+.5);c.stroke();};
 if(["plate","aria","eldoria"].includes(kind)){
   poly([[-17,-8],[13,-10],[18,-6],[17,7],[-15,10],[-18,6]],"#6c4237");
   poly([[-16,-7],[12,-9],[16,-6],[15,5],[-14,8],[-16,5]],"#b17e52");
   line(-14,-6,12,-8,"#e4b57a");rect(-13,-3,2,2,"#392d2e");
   if(kind==="plate"){for(let j=0;j<3;j++)line(-8,-3+j*3,10-j*2,-4+j*3,"#705044");}
   else {c.fillStyle="#30252a";c.font="bold 7px Georgia";c.textAlign="center";c.fillText(kind==="aria"?"ARIA":"ELDORIA",1,3);}
 }else if(["letter","sigil"].includes(kind)){
   poly([[-18,-11],[-3,-13],[0,-11],[12,-13],[17,-10],[16,11],[2,10],[-2,12],[-18,10]],"#8c6953");
   poly([[-17,-12],[-4,-14],[0,-12],[12,-14],[16,-11],[14,8],[1,9],[-3,10],[-17,8]],"#ddbd87");
   line(-1,-11,-1,8,"#967353");
   for(let i=0;i<5;i++)line(-14,-8+i*3,-5+i%2,-9+i*3,"#9d7854");
   if(kind==="sigil"){c.strokeStyle="#694c41";c.beginPath();c.arc(8,-2,5,0,7);c.stroke();line(5,4,10,-9,"#62433c");}
   else for(let i=0;i<4;i++)line(3,-7+i*3,12,-8+i*3,"#9d7854");
 }else if(kind==="coins"){
   poly([[-12,6],[-9,-5],[-4,-8],[-6,-13],[4,-12],[2,-8],[8,-5],[10,5],[6,8],[-7,9]],"#854e37");
   line(-5,-7,4,-8,"#d3aa71");for(const [x,y] of [[9,6],[14,7],[11,3]]){rect(x,y,5,2,"#e2bd72");rect(x,y+2,5,1,"#936c46");}
 }else if(kind==="soup"){
   poly([[-15,-4],[14,-4],[12,5],[7,9],[-8,9],[-13,4]],"#262a31");
   rect(-14,-5,28,3,"#8e9187");rect(-11,-4,23,2,"#a46542");line(-9,4,-5,6,"#6d7169");
   line(-16,-7,-9,-15,"#888a7c");line(-9,-15,8,-15,"#888a7c");line(8,-15,15,-7,"#888a7c");line(4,-4,14,-14,"#c0a17a");
 }else if(kind==="bell"){
   poly([[-15,7],[-11,1],[-9,-11],[-4,-15],[3,-15],[8,-11],[11,0],[15,5],[15,8],[-14,11]],"#a16e44");
   rect(-3,-18,5,4,"#897155");line(-12,7,13,5,"#f4c781");line(-8,-7,-8,0,"#dab076");rect(-2,10,5,3,"#6b5142");
 }else{
   line(-14,8,12,2,"#a88969");line(-11,2,12,9,"#967354");
   poly([[-9,4],[-10,-5],[-5,-2],[-3,-16],[2,-8],[7,-13],[8,-4],[11,1],[5,6],[-5,7]],"#de7845");
   poly([[-4,3],[-3,-5],[0,-2],[3,-8],[5,2],[2,6]],"#ffcf73");
 }
};
P00.Renderer=class{
 constructor(canvas,art){
  this.canvas=canvas;this.c=canvas.getContext("2d",{alpha:false});this.camera=new P00.Camera();this.art=art;this.fx=new P00.Effects();
  this.hd=P00.hasCast(art);
  art.litTraveller=P00.litSheet(art.traveller);
  if(this.hd)art.litKeeper=P00.litSheet(art.keeper);
  this.resize();
 }
 resize(){
  const aspect=this.canvas.clientWidth/Math.max(1,this.canvas.clientHeight);
  this.camera.width=Math.max(106,Math.min(752,Math.round(P00.config.height*aspect)));
  this.canvas.width=this.camera.width*3;this.canvas.height=P00.config.height*3;this.c.setTransform(3,0,0,3,0,0);this.c.imageSmoothingEnabled=false;
 }
 icon(c,kind,x,y,scale){c.save();c.translate(Math.round(x),Math.round(y));c.scale(scale,scale);P00.drawRelic(c,kind);c.restore();}
 portrait(kind,el){
  const c=el.getContext("2d");c.clearRect(0,0,128,144);c.imageSmoothingEnabled=false;
  if(kind==="aether"||kind==="oren")c.drawImage(this.art.faces,kind==="oren"?128:0,0,128,144,0,0,128,144);
  else this.icon(c,kind,64,75,3.1);
 }
 // Cache the stone causeway once per location. One world tile projects to 64 × 32.
 terrain(room,night){
  if(this.room===room)return;
  this.room=room;
  const n=room.size,layer=document.createElement("canvas");
  layer.width=2*n+2;layer.height=n+24;
  const c=layer.getContext("2d");c.translate(n+1,1);
  let seed=703;
  const roll=max=>{seed=seed*16807%2147483647;return seed%max;};
  for(let x=16;x<n;x+=32)for(let y=16;y<n;y+=32){
    const p=P00.iso(x,y),edge=x===16||y===16||x===n-16||y===n-16;
    const path=Math.abs(x+y-(night?256:416))<70;
    const colors=night?["#333846","#353b49","#393d49"]:path?["#625951","#675e55","#5e5853"]:["#42494a","#474c4a","#424747"];
    c.save();c.translate(p.x,p.y);
    const face=colors[roll(3)];
    for(let j=-16;j<16;j++){
      const w=32-Math.abs(2*j+1);
      c.fillStyle="#191d27";c.fillRect(-w,j,2*w,19);
      c.fillStyle=j<0?(edge?"#9d8971":"#77716a"):"#252833";c.fillRect(-w,j,2*w,1);
      c.fillStyle=face;c.fillRect(1-w,j,2*w-2,1);
    }
    for(let i=0;i<46;i++){
      const u=roll(28)-14,v=roll(28)-14;
      c.fillStyle=i%3?"#100e182b":"#ffe3bc20";c.fillRect(u-v,Math.floor((u+v)/2),roll(5)+1,1);
    }
    if(!path&&roll(3))for(let i=0;i<18;i++){
      const a=roll(26)-13,b=roll(8),h=roll(6)+1;
      c.fillStyle=i%3?"#293834":"#73744e";c.fillRect(a,b-h,1,h);
    }
    c.restore();
  }
  this.floor=layer;
 }
 prop(c,o,s,t,quiet){
  const box=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h);};
  c.fillStyle="#100f1966";c.beginPath();c.ellipse(0,0,16,5,0,0,7);c.fill();
  if(o.id==="forge"){
    box(-12,-67,24,50,"#262732");box(-15,-68,30,5,"#766258");
    for(let j=0;j<7;j++){
      const w=30-Math.max(0,j-3)*4;
      box(-w,-j*7-7,2*w,7,"#211e27");
      for(let i=-w;i<w;i+=11){
        box(i,-j*7-7,Math.min(10,w-i),6,(i+j)%3?"#59464a":"#70524a");
        box(i,-j*7-7,Math.min(10,w-i),1,"#97715a");
      }
    }
    box(-15,-24,30,22,"#281d23");box(-10,-29,20,8,"#281d23");
    this.fx.fire(c,0,-4,t,1.65,quiet);this.icon(c,"bell",24,-7,.76);
  }else if(o.id==="fire"){
    for(let i=0;i<12;i++)box(Math.round(17*Math.cos(i*.524))-3,Math.round(8*Math.sin(i*.524))-3,6,4,i%2?"#867566":"#514e52");
    if(!s.extinguished)this.fx.fire(c,0,0,t,1.35,quiet);
  }else if(o.id==="route"){
    box(-2,-36,4,36,"#593c30");box(-13,-33,29,9,"#ad7750");box(16,-31,4,5,"#dfb774");
  }else if(o.id==="book"){
    for(const x of [-15,11])box(x,-14,4,15,"#33252a");
    box(-19,-21,38,9,"#694537");box(-19,-21,38,2,"#bf885a");this.icon(c,"sigil",0,-22,.65);
  }else this.icon(c,({notes:"sigil",knock:"plate"})[o.id]||o.id,0,-5,.65);
 }
 draw(s,t,dt,{title,quiet,snap,speaker,dialog,reading}){
  const c=this.c,cam=this.camera,room=P00.areas[s.area],night=s.area==="camp",h=s.hero;
  const oren=room.objects.find(o=>o.id==="oren");
  cam.follow(title?oren:h,dt,snap,dialog);
  this.terrain(room,night);
  c.fillStyle=night?"#101424":"#19232b";c.fillRect(0,0,cam.width,240);
  c.drawImage(this.floor,-room.size-1-cam.x,-1-cam.top);
  const hero=cam.screen(h),goal=cam.screen(P00.goal(s));
  if(s.guide&&!dialog){
    const dx=goal.x-hero.x,dy=goal.y-hero.y,d=Math.hypot(dx,dy);
    c.fillStyle="#8dfdeb";
    for(let k=quiet?8:(t*32)%10;k<d;k+=10)c.fillRect(Math.round(hero.x+k*dx/d),Math.round(hero.y+k*dy/d),3,2);
    c.strokeStyle="#8dfdeb";c.beginPath();c.ellipse(hero.x,hero.y,23,11.5,0,0,7);c.stroke();
  }
  const list=room.objects.filter(o=>o.id!=="plate"||s.phase==="plate");
  if(!title)list.push(h);
  for(const o of list.sort((a,b)=>a.x+a.y-b.x-b.y)){
    const p=cam.screen(o),x=Math.round(p.x),y=Math.round(p.y);
    c.save();c.translate(x,y);
    if(o===h){
      const actor={...h,x:0,y:0},source=night?"fire":"forge",lightAt=room.objects.find(v=>v.id===source);
      const light=s.extinguished?0:Math.max(0,1-Math.hypot(h.x-lightAt.x,h.y-lightAt.y)/110);
      if(this.hd)P00.drawCast(c,this.art.traveller,actor,t,{quiet,speaking:speaker==="Aether",lit:this.art.litTraveller,light});
      else P00.drawAether(c,this.art,actor,t,quiet,speaker==="Aether",light);
      const side=h.face>4?16:-16,bob=quiet?0:Math.round(2*Math.sin(3*t));
      c.fillStyle="#48bfbf";c.fillRect(side-3,bob-37,6,6);c.fillStyle="#cefff4";c.fillRect(side-1,bob-39,2,10);
    }else{
      if(y>hero.y&&y-hero.y<80&&Math.abs(x-hero.x)<32&&!title)c.globalAlpha=.46;
      if(o===oren){
        if(this.hd)P00.drawCast(c,this.art.keeper,{x:0,y:0,face:title?0:P00.facing(h.x-o.x,h.y-o.y),moving:false,gait:0},t,
          {height:63,oren:true,quiet,speaking:speaker==="Oren",lit:this.art.litKeeper,light:.54});
        else P00.drawOren(c,this.art,t,{x:hero.x-x,y:hero.y-y},quiet,reading,speaker);
      }else this.prop(c,o,s,t,quiet);
    }
    c.restore();
  }
  if(!dialog&&!title){
    const x=Math.max(10,Math.min(cam.width-10,Math.round(goal.x))),y=Math.max(43,Math.min(228,Math.round(goal.y)-(s.phase==="oren"?73:40)));
    c.fillStyle=s.guide?"#93fff2":"#ffe299";
    for(let i=-4;i<=4;i++)c.fillRect(x-4+Math.abs(i),y+i,9-2*Math.abs(i),1);
  }
  this.fx.air(c,cam.width,t,night,quiet,cam.x);
 }
};
