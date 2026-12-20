"use strict";
P00.Effects=class{
 constructor(){
   this.resetSteps();
   this.glow=document.createElement("canvas");this.glow.width=this.glow.height=128;
   const c=this.glow.getContext("2d"),g=c.createRadialGradient(64,64,1,64,64,64);
   g.addColorStop(0,"rgba(255,179,77,.64)");g.addColorStop(.28,"rgba(248,120,44,.34)");g.addColorStop(1,"rgba(210,86,44,0)");
   c.fillStyle=g;c.fillRect(0,0,128,128);
 }
 fire(c,x,y,t,scale,quiet){
   c.save();c.translate(Math.round(x),y);c.scale(scale,scale);
   const pulse=quiet?1:.96+.055*Math.sin(t*3.6)+.024*Math.sin(t*7);
   c.globalCompositeOperation="screen";const size=94*pulse;
   c.drawImage(this.glow,-size/2,-size/2-3,size,size);
   c.globalCompositeOperation="source-over";
   for(let i=0;i<6;i++){
     const xx=i-3,phase=quiet?i:t*8+i*2;
     const h=Math.round(4+4*(1+Math.sin(phase))+(3-Math.abs(xx)));
     c.fillStyle=i%2?"#d36737":"#ef9a49";c.fillRect(xx*2,-h,3,h);
     c.fillStyle="#ffdc89";c.fillRect(xx*2,-Math.floor(h*.45),2,Math.floor(h*.45));
   }
   if(!quiet)for(let i=0;i<11;i++){
     const age=(t*.46+i*.347)%1,dx=Math.sin(age*5+i*2)*age*9;
     c.fillStyle=i%3?"#e6a062":"#ffdf99";c.globalAlpha=(1-age)*.9;
     c.fillRect(Math.round(dx+i%5-2),Math.round(-9-age*28),1,1);
   }
   c.restore();
 }
 resetSteps(){this.tracks=[];this.lastStep=-1;this.area=null;}
 steps(c,s,t,quiet){
   const h=s.hero;
   if(this.area!==s.area){this.resetSteps();this.area=s.area;}
   const step=Math.floor(h.gait);
   if(h.moving&&step!==this.lastStep&&!quiet){
     this.tracks.push({x:h.x+(step%2?3:-3),y:h.y+1,time:t});
     if(this.tracks.length>14)this.tracks.shift();
   }
   this.lastStep=step;
   if(quiet)return;
   c.save();
   for(const mark of this.tracks){
     const age=t-mark.time;if(age<0||age>1.1)continue;
     c.globalAlpha=.42*(1-age/1.1);c.fillStyle="#292b2c";c.fillRect(mark.x-2,mark.y,4,1);
     if(age<.4){c.fillStyle="#ac9c81";c.fillRect(mark.x+age*9,mark.y-2-age*8,1.8,1);c.fillRect(mark.x-age*6,mark.y-age*5,1,1);}
   }c.restore();
 }
 haze(c,width,t,night,quiet,offset){
   c.save();
   const drift=quiet?0:t;
   for(let i=0;i<4;i++){
     const x=((i*167+drift*2-offset*.3+1300)%(width+170))-80,y=134+(i%3)*7;
     const g=c.createLinearGradient(0,y-4,0,y+5);
     g.addColorStop(0,"transparent");g.addColorStop(.5,night?"#bec9dc18":"#f7d4ac15");g.addColorStop(1,"transparent");
     c.fillStyle=g;c.beginPath();c.ellipse(x,y,58+i*9,4,0,0,7);c.fill();
   }
   if(!quiet)for(let i=0;i<6;i++){
     const x=((i*131+t*5-offset+4000)%(width+52))-20;
     const y=90+(t*(2+i%2)+i*24)%120;
     c.fillStyle=night?"#47554e":"#a28757";c.fillRect(x+Math.sin(t+i)*5,y,Math.sin(t*2+i)>0?2.6:1,1);
   }c.restore();
 }
 air(c,width,t,night,quiet,offset){
   if(quiet)return;c.save();
   for(let i=0;i<(night?14:21);i++){
     const x=((i*67+t*(i%3+1)*2-offset*.24)%(width+36)+width+36)%(width+36)-12;
     const y=(103+i*37+Math.sin(t*.44+i)*3)%230;
     c.fillStyle=night?"#d4c88b":"#f5cc9d";c.globalAlpha=.16+.23*(1+Math.sin(t+i))/2;c.fillRect(Math.round(x),Math.round(y),1,1);
   }c.restore();
 }
 foreground(c,width,offset,t,quiet,night){
   // A close verge sits below the walkable band. Its stems move faster than the horizon.
   c.save();c.translate(-Math.round(offset*.16)%143,0);
   for(let k=-1;k<=Math.ceil(width/143)+1;k++){
     const x=k*143+21,y=290;
     for(let j=0;j<6;j++){
       const len=9+(j*13+k*3+90)%23,side=j%2?1:-1;
       const bend=side*(3+j*2)+(quiet?0:Math.sin(t*1.3+j+k)*1.3);
       c.fillStyle=night?"#182832":"#202e2e";c.beginPath();c.moveTo(x+j*2,y);c.lineTo(x+j*2+bend,y-len);c.lineTo(x+j*2+2,y);c.fill();
       if(j%3===0){c.fillStyle=night?"#2a3c42":"#445046";c.fillRect(x+j*2+bend-1,y-len,2,4);}
     }
   }c.restore();
 }
};
