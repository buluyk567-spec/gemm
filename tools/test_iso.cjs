"use strict";
// Offline checks. No browser, HD files or development server required.
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const read=name=>fs.readFileSync(path.join(__dirname,"../game/src/"+name+".js"),"utf8");
const P=new Function(["config","world","story","movement","dialogue-data"].map(read).join("\n")+"\nreturn P00;")();
assert.deepEqual(P.story,JSON.parse(fs.readFileSync(path.join(__dirname,"../dialog/P00.id.json"))));
for(const fps of [30,60]){
 for(let face=0;face<8;face++){
   const s=P.newState(),v=P.inverse(Math.sin(face*Math.PI/4),Math.cos(face*Math.PI/4));
   for(let i=0;i<fps;i++)P.walk(s,v.x,v.y,1/fps);
   assert.equal(s.hero.face,face);
   assert(Math.abs(s.hero.distance-P.config.walk)<1e-6);
 }
 for(const optional of [false,true]){
   const s=P.newState(),cam=new P.Camera();
   cam.width=427;
   for(const id of [...(optional?["letter"]:[]),"oren","plate","book","route",...(optional?["soup","coins","knock","notes"]:[]),"fire"]){
     const room=P.areas[s.area],o=room.objects.find(e=>e.id===id);
     assert(P.available(s,o));
     const h=s.hero;
     cam.follow(h,0,true,false);
     const point=cam.screen(o);
     assert.deepEqual(cam.world(point.x,point.y),{x:o.x,y:o.y});
     const {path}=P.routeTo(s,o);
     for(const n of path.reverse()){
       for(let i=0;i<30;i++){
         const dx=n.x-h.x,dy=n.y-h.y,d=Math.hypot(dx,dy);
         if(d<1e-6)break;
         P.walk(s,dx,dy,Math.min(1/fps,d/P.config.walk));
         assert(P.clear(room,h.x,h.y));
       }
       assert(Math.hypot(n.x-h.x,n.y-h.y)<1e-6);
     }
     assert.equal(P.nearest(s)?.id,id);
     P.advanceQuest(s,id);
   }
   assert(s.extinguished);
 }
}
console.log("OK • 8 directions, 30/60 FPS, projection, dialogue data, both routes to camp");
