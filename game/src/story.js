"use strict";
P00.advanceQuest=function(s,id){
 const next={oren:"plate",plate:"book",book:"route",route:"camp"};
 if(next[id])s.phase=next[id];
 if(id==="route"){s.area="camp";Object.assign(s.hero,{x:306,y:217,face:2,distance:0,gait:0,moving:false});}
 if(id==="fire")s.extinguished=true;
 if(["letter","notes","coins","soup","knock"].includes(id))s.inspected.add(id);
};
