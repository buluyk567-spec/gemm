"use strict";
// Sample narrow columns at native resolution. Their endpoints meet exactly,
// keeping the clasp, wrists, belt and boots still as the ripple travels outward.
P00.clothPose=(()=>{
 const cache=new WeakMap();
 const smooth=v=>{const u=Math.max(0,Math.min(1,v));return u*u*(3-2*u);};
 return function(sheet,left,top,row,h,t,oren){
   let pose=cache.get(sheet);
   if(!pose){
     pose=document.createElement("canvas");pose.width=352;pose.height=360;
     cache.set(sheet,pose);
   }
   const p=pose.getContext("2d");
   p.imageSmoothingEnabled=false;p.clearRect(0,0,352,360);
   const flow=h.flow??(h.moving?(h.running?1.3:1):0);
   const side=row>=2,back=row===1,dir=row===2?-1:1;
   const center=176,head=center+(side?dir*(oren?13:24):0);
   const clock=t+(oren?1.7:0);
   const gust=clock*8.4,flutter=clock*14.3;
   const sample=(x,w,y0,y1,d0=0,d1=0)=>{
     const size=y1-y0;
     p.drawImage(sheet,left+x,top+y0,w,size,x,y0+d0,w,size+d1-d0);
   };
   // Sweep the loose hair at the crown, tapering to zero above the eyes.
   const radius=oren?35:46;
   sample(0,head-radius,0,77);
   sample(head+radius,352-head-radius,0,77);
   for(let x=head-radius;x<head+radius;x+=2){
     const u=(x-head)/radius;
     const loose=side?smooth(.55-dir*u*.68):.45+.55*Math.abs(u);
     const dy=Math.max(-4,Math.round((oren?.56:1)*loose*((1.65+2.3*flow)*Math.sin(gust*.72+u*2.7)
       +.95*Math.sin(flutter+u*5)-flow*1.45)));
     sample(x,2,0,24,dy,dy);
     sample(x,2,24,47,dy,0);
     sample(x,2,47,77);
   }
   const start=oren?208:side?105:145,hem=oren?265:side?215:227,end=oren?315:side?296:285;
   sample(0,352,77,start);
   sample(0,352,end,360);
   const span=side?(oren?108:164):98;
   const a=center-(side&&dir<0?0:span),b=center+(side&&dir>0?0:span);
   sample(0,a,start,end);sample(b,352-b,start,end);
   for(let x=a;x<b;x+=2){
     const d=Math.abs(x+1-center);
     const u=side?(d-(oren?10:34))/(oren?70:99):d/87;
     const weight=side?smooth(u):back?.35+.65*smooth(u):smooth((d-37)/45);
     const phase=side?u*3.9:(x-center)*.032;
     const wave=Math.sin(gust-phase)+.4*Math.sin(flutter-phase*1.68+.6);
     const amplitude=(oren?2.5+3.6*flow:4+8*flow)*(side?1:.63);
     // Gravity draws the mantle down at rest. A sprint lifts it in the wake.
     const drop=side?(oren?3:15)*(1-flow):0;
     const dy=Math.round(weight*(drop+wave*amplitude));
     if(!dy){sample(x,2,start,end);continue;}
     const shoulder=Math.round(weight*.36*(drop+amplitude*Math.sin(gust-phase+.88)));
     const mid=Math.round((start+hem)/2);
     sample(x,2,start,mid,0,shoulder);
     sample(x,2,mid,hem,shoulder,dy);
     sample(x,2,hem,end,dy,0);
   }
   return pose;
 };
})();
