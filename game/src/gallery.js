"use strict";
P00.Gallery = class {
 constructor(ui,art,back,quiet){
   this.art=art;this.time=1;this.gait=0;this.flow=1;this.mode=1;this.face=art.traveller.width===2464?2:0;this.paused=quiet;
   const page=ui.page;
   const showcase=ui.text("div","",page,"showcase");
   const canvas=document.createElement("canvas");
   canvas.width=880;canvas.height=436;
   canvas.setAttribute("aria-label","Aether dengan zirah perunggu dan Oren dengan jubah bersulam");
   showcase.append(canvas);this.c=canvas.getContext("2d");
   const names=ui.text("div","",showcase,"cast-names");
   for(const name of ["Aether","Oren"])ui.text("span",name,names);
   const bar=ui.text("div","",page,"cast-bar");
   const select=(labels,values,key)=>{
     const group=ui.text("div","",bar,"cast-group");
     const choices=labels.map((label,i)=>ui.button(label,()=>{
       this[key]=values[i];sync();
     },group));
     const sync=()=>choices.forEach((button,i)=>button.setAttribute("aria-pressed",this[key]===values[i]));
     sync();
   };
   select(["Diam","Jalan","Lari"],[0,1,2],"mode");
   select(["Depan","Belakang","Kiri","Kanan"],[0,4,6,2],"face");
   const transport=ui.text("div","",bar,"cast-group");
   const play=ui.button("",()=>{this.paused=!this.paused;sync();},transport);
   const sync=()=>{play.textContent=this.paused?"Putar":"Jeda";play.setAttribute("aria-label",play.textContent);};
   sync();
   ui.button("Satu frame",()=>{
     this.paused=true;sync();
     this.time+=.1;this.gait=(Math.floor(this.gait*3)+1.001)/3%2;
   },transport);
   const footer=ui.text("div","",page,"cast-footer");
   ui.button("‹  Kembali",back,footer);
   this.progress=ui.text("span","",footer);
   bar.querySelectorAll("button")[1].focus({preventScroll:true});
   this.draw(0);
 }
 draw(dt){
   if(!this.paused){
     this.time+=dt;
     const run=this.mode===2,side=this.art.traveller.width===2464&&P00.castRow(this.face)>1;
     this.flow=P00.flow(this.flow,this.mode>0,run,dt);
     this.gait=(this.gait+dt*P00.config.walk*(run?1.65:1)/P00.stride(run,side))%2;
   }
   const c=this.c;
   c.clearRect(0,0,880,436);
   const h={face:this.face,moving:this.mode>0,running:this.mode===2,gait:this.gait,y:393,flow:this.flow};
   const frame=P00.castFrame(h);
   const label=frame?"Pose  "+String(frame).padStart(2,"0")+"  /  06":"Napas";
   if(this.progress.textContent!==label)this.progress.textContent=label;
   for(let n=0;n<2;n++){
     const x=h.x=n?646:234;
     c.save();c.translate(x,h.y);
     const glow=c.createRadialGradient(0,-165,18,0,-165,212);
     glow.addColorStop(0,n?"#acb7bd35":"#ef9a5735");glow.addColorStop(1,"#99969a00");
     c.fillStyle=glow;c.fillRect(-215,-397,430,434);
     c.strokeStyle="#cba16a8c";
     for(const r of [134,145]){
       c.beginPath();c.ellipse(0,0,r,r*.169,0,0,7);c.stroke();
     }
     for(let i=0;i<32;i++){
       const a=i*Math.PI/16;
       c.beginPath();c.moveTo(135*Math.cos(a),22.8*Math.sin(a));c.lineTo(144*Math.cos(a),24.3*Math.sin(a));c.stroke();
       c.fillStyle="#f4be78";c.globalAlpha=.3+.28*Math.sin(i+this.time*1.4);
       const y=(i*97+this.time*(6+i%4))%368;
       c.fillRect(Math.round(Math.sin(i*19)*180+8*Math.sin(y*.02)),Math.round(-y),2,2);
       c.globalAlpha=1;
     }
     c.restore();
     P00.drawCast(c,n?this.art.keeper:this.art.traveller,h,this.time,{height:352,oren:!!n});
   }
 }
};
