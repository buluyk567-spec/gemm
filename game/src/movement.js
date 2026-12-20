"use strict";
P00.walk = function(s,dx,dy,dt,run=false) {
 const h=s.hero,room=P00.areas[s.area],m=Math.hypot(dx,dy);
 const wasMoving=h.moving;
 h.moving=false;
 if (!m) {
   if(wasMoving)h.settle=.09;
   h.settle=Math.max(0,(h.settle||0)-dt);
   if(!h.settle)h.gait=0;
   return;
 }
 dx/=m;dy/=m;
 h.running=run;const step=P00.config.walk*(run?1.65:1)*dt;
 const legal=(x,y)=>x>=14&&x<=room.width-14&&y>=room.minY&&y<=room.maxY&&
   !room.blockers.some(([l,t,r,b])=>x>l-4&&x<r+4&&y>t-2&&y<b+2);
 const oldX=h.x,oldY=h.y;
 if(legal(h.x+dx*step,h.y)) h.x+=dx*step;
 if(legal(h.x,h.y+dy*step)) h.y+=dy*step;
 const moved=Math.hypot(h.x-oldX,h.y-oldY);
 h.face=(Math.round(Math.atan2(dx,dy)/(Math.PI/4))+8)%8;
 h.moving=moved>.01;
 if(h.moving){
   h.settle=0;
   const stride=run?22:P00.config.animationStride;
   h.distance+=moved;
   h.gait+=moved/stride;
 }else{
   h.gait=0;h.settle=0;
 }
};
P00.Camera = class {
 constructor(){this.x=0;this.width=512;}
 follow(x,roomWidth,dt,snap=false){
   const target=Math.max(0,Math.min(roomWidth-this.width,x-this.width*.46));
   this.x=snap?target:this.x+(target-this.x)*(1-Math.exp(-dt*7));
 }
 screen(x){return Math.round(x-this.x);}
};
P00.heroFrame = h => {
 if(h.moving)return 1+Math.floor(h.gait*6)%12;
 if(h.settle>0)return h.gait%2<1 ? 3 : 9;
 return 0;
};
