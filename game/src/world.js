"use strict";
P00.areas = {
 road:{size:448, blockers:[[230,166,250,186],[254,94,290,122],[186,106,230,150]],
   objects:[
    {id:"letter",x:56,y:344,label:"Baca surat buruan",optional:true},
    {id:"forge",x:208,y:128,decor:true},
    {id:"oren",x:240,y:176,label:"Bicara dengan Oren",phase:"oren"},
    {id:"plate",x:288,y:192,label:"Periksa lempeng",phase:"plate"},
    {id:"book",x:272,y:112,label:"Buka manuskrip",phase:"book"},
    {id:"route",x:368,y:80,label:"Dirikan camp",phase:"route"}]},
 camp:{size:256,blockers:[[114,114,142,142]],
   objects:[
    {id:"soup",x:176,y:112,label:"Sendok sup",optional:true},
    {id:"notes",x:64,y:80,label:"Baca manuskrip",optional:true},
    {id:"coins",x:48,y:176,label:"Hitung uang jalan",optional:true},
    {id:"knock",x:192,y:192,label:"Ketuk lempeng",optional:true},
    {id:"fire",x:128,y:128,label:"Padamkan api",phase:"camp"}]}
};
P00.objectives={oren:"Ke timur → Temui Oren di tungku",plate:"Balik lempeng yang terjatuh",book:"Periksa manuskrip di meja",route:"Ke timur → Penjara Valtheria",camp:"Padamkan api saat siap berangkat"};
P00.goal=s=>P00.areas[s.area].objects.find(o=>o.phase===s.phase);
P00.available = (s,o) => !o.decor && (o.optional ? !s.inspected.has(o.id) : s.phase===o.phase);
P00.nearest = function(s) {
  let best=null,limit=P00.config.reach;
  for (const o of P00.areas[s.area].objects) {
    const dist=Math.hypot(s.hero.x-o.x,s.hero.y-o.y);
    if (P00.available(s,o) && dist<limit){best=o;limit=dist;}
  }
  return best;
};
