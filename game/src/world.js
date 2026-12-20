"use strict";
P00.areas = {
 road:{width:1160, minY:183,maxY:233, blockers:[[510,169,549,192],[586,177,607,191],[610,170,655,185],[677,178,716,189],[113,181,123,192],[886,180,898,190]],
   objects:[
    {id:"letter",x:118,y:191,label:"Baca surat buruan",optional:true},
    {id:"oren",x:598,y:190,label:"Bicara dengan Oren",phase:"oren"},
    {id:"plate",x:624,y:201,label:"Periksa lempeng",phase:"plate"},
    {id:"book",x:695,y:187,label:"Buka manuskrip",phase:"book"},
    {id:"route",x:892,y:188,label:"Dirikan camp",phase:"route"}]},
 camp:{width:752,minY:183,maxY:234,blockers:[[332,185,350,197],[374,191,387,200],[185,172,213,184]],
   objects:[
    {id:"soup",x:381,y:198,label:"Sendok sup",optional:true},
    {id:"notes",x:274,y:197,label:"Baca manuskrip",optional:true},
    {id:"coins",x:234,y:192,label:"Hitung uang jalan",optional:true},
    {id:"knock",x:431,y:201,label:"Ketuk lempeng",optional:true},
    {id:"fire",x:341,y:195,label:"Padamkan api",phase:"camp"}]}
};
P00.objectives={oren:"Ke timur → Temui Oren di tungku",plate:"Balik lempeng yang terjatuh",book:"Periksa manuskrip di meja",route:"Ke timur → Penjara Valtheria",camp:"Padamkan api saat siap berangkat"};
P00.available = (s,o) => o.optional ? !s.inspected.has(o.id) : s.phase===o.phase;
P00.nearest = function(s) {
  let best=null,limit=P00.config.reach;
  for (const o of P00.areas[s.area].objects) {
    const dist=Math.hypot(s.hero.x-o.x,s.hero.y-o.y);
    if (P00.available(s,o) && dist<limit){best=o;limit=dist;}
  }
  return best;
};
