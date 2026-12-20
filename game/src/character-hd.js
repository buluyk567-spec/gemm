"use strict";
// Cell [0] is a two-footed stance. The animation phase is measured in footsteps.
P00.hasCast = art => [art.traveller,art.keeper].every(img=>img.width===1568 && img.height===1440);
P00.castFrame = h => h.moving ? 1+Math.floor(h.gait*3)%6 :
  h.settle>0 ? (h.gait%2<1?2:5) : 0;
P00.castRow = face => [0,3,3,1,1,1,2,2][face];
P00.drawCast = function(c,sheet,h,t,{height=66,quiet=false,speaking=false,lit,light=0,oren=false,shadow=true}={}){
 const row=P00.castRow(h.face),frame=P00.castFrame(h);
 const fast=h.moving&&h.running, dir=Math.sign(Math.sin(h.face*Math.PI/4));
 const idle=!frame&&!quiet, cycle=t*(oren?1.94:2.27)+(oren?1.4:0);
 const nod=idle&&speaking?Math.sin(6*t)*2.2+1.4:0;
 const rise=idle?Math.round(Math.sin(cycle)*3+nod):0;
 const sway=idle?Math.round(Math.cos(cycle*.5)*2):0;
 const lift=fast&&!quiet?Math.round(Math.abs(Math.sin(h.gait*Math.PI))*7):0;
 const left=frame*224,top=row*360;
 const scale=height/352;
 c.save();
 c.translate(Math.round(h.x*3)/3,Math.round(h.y*3)/3);
 c.scale(scale,scale);
 if(shadow){
   for(const [x,y,w,r,color] of [[-14,2,100,21,"#0a0b1544"],[0,1,63,14,"#0d0c1677"],[0,0,43,8,"#08081299"]]){
     c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,r,-.035,0,7);c.fill();
   }
 }
 c.translate(0,-352-lift);
 if(fast&&row>1)c.transform(1,0,-dir*.043,1,dir*15,0);
 // Keep the planted soles fixed while the chest takes a breath.
 c.imageSmoothingEnabled=scale<.95;
 c.imageSmoothingQuality="low";
 function paint(img){
   if(!idle){c.drawImage(img,left,top,224,360,-112,0,224,360);return;}
   const joint=175;
   c.drawImage(img,left,top+joint,224,360-joint,-112,joint,224,360-joint);
   c.save();
   c.transform(1,0,-sway/joint,1-rise/joint,sway,rise);
   c.drawImage(img,left,top,224,joint,-112,0,224,joint);
   if(img===sheet&&row===0&&(t+(oren?2.27:0))%4.63<.115){
     const y=oren?46:55;
     for(const x of (oren?[-5,11]:[-7,10])){
       c.fillStyle=oren?"#bd7953":"#d29376";c.fillRect(x-4,y-2,8,4);
       c.fillStyle="#4b2422";c.fillRect(x-4,y+1,8,1);
     }
   }
   c.restore();
 }
 paint(sheet);
 if(light>.05&&lit){
   c.globalCompositeOperation="screen";
   c.globalAlpha=light*(quiet?.23:.23+.035*Math.sin(t*4.4));
   paint(lit);
 }
 c.restore();
};
