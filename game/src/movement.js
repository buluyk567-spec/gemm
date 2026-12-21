"use strict";
P00.stride=(run,side)=>side?(run?31:26):(run?22:P00.config.animationStride);
P00.flow=(previous,moving,run,dt)=>{
 const target=moving?(run?1.3:1):0;
 return target+((previous??0)-target)*Math.exp(-dt*(moving?8:5));
};
P00.walk = function(s,dx,dy,dt,run=false) {
 const h=s.hero,room=P00.areas[s.area],m=Math.hypot(dx,dy);
 const wasMoving=h.moving;
 h.moving=false;
 if (!m) {
   h.flow=P00.flow(h.flow,false,false,dt);
   if(wasMoving)h.settle=.09;
   h.settle=Math.max(0,(h.settle||0)-dt);
   if(!h.settle)h.gait=0;
   return;
 }
 dx/=m;dy/=m;
 h.running=run;const step=P00.config.walk*(run?1.65:1)*dt;
 const legal=(x,y)=>P00.clear(room,x,y);
 const oldX=h.x,oldY=h.y;
 if(legal(h.x+dx*step,h.y)) h.x+=dx*step;
 if(legal(h.x,h.y+dy*step)) h.y+=dy*step;
 const moved=Math.hypot(h.x-oldX,h.y-oldY);
 h.face=P00.facing(dx,dy);
 h.moving=moved>.01;
 h.flow=P00.flow(h.flow,h.moving,run,dt);
 if(h.moving){
   h.settle=0;
   const stride=P00.stride(run,h.profiles&&[1,2,6,7].includes(h.face));
   h.distance+=moved;
   h.gait+=moved/stride;
 }else{
   h.gait=0;h.settle=0;
 }
};
P00.iso=(x,y)=>({x:x-y,y:(x+y)/2});
P00.inverse=(x,y)=>({x:y+x/2,y:y-x/2});
P00.facing=(dx,dy)=>{
 const v=P00.iso(dx,dy);
 return (Math.round(Math.atan2(v.x,v.y)/(Math.PI/4))+8)%8;
};
P00.Camera=class {
 follow(point,dt,snap,dialog){
   const p=P00.iso(point.x,point.y),f=snap?1:1-Math.exp(-dt*9);
   this.x=Math.round((this.x??0)*(1-f)+(p.x-this.width/2)*f);
   this.top=Math.round((this.top??0)*(1-f)+(p.y-(dialog?92:139))*f);
 }
 screen(o){const p=P00.iso(o.x,o.y);return {x:p.x-this.x,y:p.y-this.top};}
 world(x,y){return P00.inverse(x+this.x,y+this.top);}
};
P00.clear=(room,x,y)=>{
 const r=P00.config.playerRadius;
 return x>=8&&y>=8&&x<=room.size-8&&y<=room.size-8&&
  !room.blockers.some(([l,t,right,b])=>x>l-r&&x<right+r&&y>t-r&&y<b+r);
};
// Search the small room only on click. Stop inside interaction range, outside solid props.
P00.routeTo=(s,point)=>{
 const room=P00.areas[s.area],h=s.hero,step=8;
 const queue=[{x:h.x,y:h.y,i:0,j:0}],seen=new Set(["0,0"]);
 let best=queue[0],min=Infinity;
 for(const n of queue){
   const d=Math.hypot(n.x-point.x,n.y-point.y);
   if(d<min){best=n;min=d;}
   if(d<(point.id?24:6))break;
   for(const [i,j] of [[n.i+1,n.j],[n.i-1,n.j],[n.i,n.j+1],[n.i,n.j-1],[n.i+1,n.j+1],[n.i-1,n.j-1],[n.i-1,n.j+1],[n.i+1,n.j-1]]){
     const key=i+","+j,x=h.x+i*step,y=h.y+j*step;
     if(!seen.has(key)&&P00.clear(room,x,y)&&P00.clear(room,x,n.y)&&P00.clear(room,n.x,y)){
       seen.add(key);queue.push({x,y,i,j,parent:n});
     }
   }
 }
 const path=[];
 for(let n=best;n.parent;n=n.parent)path.push(n);
 return {path,id:point.id};
};
P00.heroFrame = h => {
 if(h.moving)return 1+Math.floor(h.gait*6)%12;
 if(h.settle>0)return h.gait%2<1 ? 3 : 9;
 return 0;
};
