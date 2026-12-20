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
 camp(c){
  const oval=(x,y,w,h,col)=>{c.fillStyle=col;c.beginPath();c.ellipse(x,y,w,h,0,0,7);c.fill();};
  oval(342,196,18,5,"#21272b");for(let i=0;i<10;i++){const a=i*.63;oval(Math.round(341+14*Math.cos(a)),Math.round(194+3*Math.sin(a)),3,2,i%2?"#686760":"#565856");}
  c.fillStyle="#855f44";c.fillRect(332,191,18,3);c.fillStyle="#c39465";c.fillRect(337,194,12,1);
  this.icon(c,"coins",234,187,.57);this.icon(c,"sigil",274,193,.63);this.icon(c,"soup",381,190,.66);
  oval(399,198,5,2,"#b2997b");oval(399,197,4,1,"#624a41");this.icon(c,"plate",431,198,.62);
  // An empty blanket across the fire makes the second helping visible in the world.
  c.fillStyle="#544748";c.fillRect(404,209,28,5);c.fillStyle="#846e5e";c.fillRect(404,209,28,1);
 }
 draw(s,t,dt,{title=false,quiet=false,reading=false,snap=false,speaker="",dialog=false}={}){
  const c=this.c,cam=this.camera,room=P00.areas[s.area],night=s.area==="camp";
  // Stage the exchange beside the forge without moving the player's collision point.
  const actor=reading?{...s.hero,x:550,y:198,face:2}:s.hero;
  const interest=title?604:(reading?584:s.hero.x);
  cam.follow(interest,room.width,dt,snap||title);
  const shift=dialog?48:28;
  cam.top=snap||quiet?shift:(cam.top??shift)+(shift-(cam.top??shift))*(1-Math.exp(-dt*11));
  c.setTransform(3,0,0,3,0,-Math.round(cam.top)*3);
  const left=Math.round(cam.x);c.fillStyle="#1d2732";c.fillRect(0,0,cam.width,288);
  c.save();c.translate(-left,0);c.drawImage(night?this.art.camp:this.art.road,0,0);
  if(night){this.camp(c);if(!s.extinguished)this.fx.fire(c,341,193,t,1.05,quiet);}
  else{
   c.save();c.translate(618,169);
   if(!quiet&&!reading&&Math.abs(s.hero.x-598)>68)c.rotate(Math.sin(t*2.9)*.085);
   this.icon(c,"bell",0,0,.54);c.restore();
   this.fx.fire(c,633,163,t,.86,quiet);
   const gap=actor.x-598;
   // Make room on approach without crossing in front of the visitor.
   const clearance=!reading&&!title?Math.max(0,35-Math.abs(gap)):0;
   const shiftOren=gap<0?clearance:-clearance;
   const before=this.orenOffset||0;
   const step=Math.max(-dt*80,Math.min(dt*80,shiftOren-before));
   this.orenOffset=quiet||snap||reading?shiftOren:before+step;
   const walking=!quiet&&!reading&&!snap&&Math.abs(step)>.01;
   this.orenGait=walking?(this.orenGait||0)+Math.abs(step)/16:0;
   c.save();
   c.translate(Math.round(this.orenOffset*3)/3,0);
   if(this.hd){
     const work=!reading&&Math.abs(actor.x-598)>68;
     const face=walking?(step<0?6:2):work?(quiet||t%8<5?4:2):actor.x<598+this.orenOffset?6:2;
     P00.drawCast(c,this.art.keeper,{x:598,y:190,face,moving:walking,gait:this.orenGait},t,
       {height:63,oren:true,quiet,speaking:speaker==="Oren",lit:this.art.litKeeper,light:.54});
   }else P00.drawOren(c,this.art,t,{...actor,x:actor.x-this.orenOffset},quiet,reading,speaker);
   c.restore();
   // Small oil torch near the letter, with a metal bracket and a local amber pool.
   c.fillStyle="#4f3930";c.fillRect(97,169,3,16);c.fillStyle="#a58256";c.fillRect(95,169,7,2);this.fx.fire(c,98,169,t,.42,quiet);
   if(s.phase==="plate")this.icon(c,"plate",624,200,.54);
   if(s.phase==="book")this.icon(c,"sigil",695,164,.56);
  }
  if(!title){
   const sourceX=night?341:633;
   const light=s.extinguished?0:Math.max(0,1-Math.hypot(actor.x-sourceX,actor.y-(night?193:164))/95);
   this.fx.steps(c,s,t,quiet);
   if(this.hd)P00.drawCast(c,this.art.traveller,actor,t,{quiet,speaking:speaker==="Aether",lit:this.art.litTraveller,light});
   else P00.drawAether(c,this.art,actor,t,quiet,speaker==="Aether",light);

  }
  c.restore();this.fx.haze(c,cam.width,t,night,quiet,left);this.fx.air(c,cam.width,t,night,quiet,left);
  c.save();c.translate(0,Math.round(cam.top)-48);this.fx.foreground(c,cam.width,left,t,quiet,night);c.restore();
 }
};
