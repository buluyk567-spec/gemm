"use strict";
P00.drawAether=function(c,art,h,t,quiet,speaking,light){
 const frame=P00.heroFrame(h);
 const breath=quiet||h.moving?0:Math.round(Math.sin(t*(speaking?4.2:2.35))*(speaking?3:2))/3;
 const x=Math.round(h.x*3)/3,y=Math.round(h.y*3)/3;
 const fast=h.moving&&h.running;
 const lean=fast?Math.round(Math.sin(h.face*Math.PI/4)*5)/3:0;
 c.save();c.translate(x,y);
 c.fillStyle="#0b101759";c.beginPath();c.ellipse(-4,1,19,4.3,-.1,0,7);c.fill();
 c.fillStyle="#0b0d13a0";c.beginPath();c.ellipse(0,0,10.5,2.5,0,0,7);c.fill();
 const top=-56+breath;
 const drawPose=sheet=>{
   c.drawImage(sheet,frame*144,h.face*144,144,84,-30+lean,top,60,35-breath);
   c.drawImage(sheet,frame*144,h.face*144+84,144,60,-30,-21,60,25);
 };
 drawPose(art.traveller);
 if(light>.08){
   c.globalCompositeOperation="screen";
   c.globalAlpha=Math.min(.45,light*(quiet ? .65 : .7+.11*Math.sin(t*4)));
   drawPose(art.litTraveller);
 }
 c.restore();
};
P00.drawOren=function(c,art,t,h,quiet,reading,speaker){
 const near=Math.hypot(h.x-598,h.y-190)<68;
 const working=!near&&!reading,cycle=quiet?0:(t%7.5),adjust=working&&cycle<4.6;
 const pose=working?(cycle>5.7?2:0):(h.x<598?1:0);
 const work=adjust&&!quiet?Math.sin(t*3.1)*1.2:0;
 const nod=quiet?0:Math.sin(t*(speaker==="Oren"?4:1.8))*.38;
 c.save();c.translate(598,190);
 c.fillStyle="#11161d85";c.beginPath();c.ellipse(0,0,10,2.6,0,0,7);c.fill();
 const tilt=Math.round((nod+work*.52)*3)/3;
 c.drawImage(art.keeper,pose*144,0,144,144,-29,-53+tilt,58,58-tilt);
 if(working){
   c.strokeStyle="#a89b82";c.lineWidth=1;c.beginPath();c.moveTo(5,-17+work);c.lineTo(14,-16+work);c.lineTo(24,-23+work*1.8);c.stroke();
   c.strokeStyle="#6f706b";c.beginPath();c.moveTo(6,-15+work);c.lineTo(15,-18+work);c.lineTo(23,-20+work*1.8);c.stroke();
 }
 c.restore();
};
P00.litSheet=function(img){
 const surf=document.createElement("canvas");surf.width=img.width;surf.height=img.height;const c=surf.getContext("2d");
 c.drawImage(img,0,0);c.globalCompositeOperation="source-in";const g=c.createLinearGradient(0,0,0,img.height);g.addColorStop(0,"#dd9151");g.addColorStop(1,"#93552b");
 c.fillStyle=g;c.fillRect(0,0,surf.width,surf.height);return surf;
};
