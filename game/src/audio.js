"use strict";
P00.Sound=class {
 constructor(){this.on=false;this.ctx=null;this.active=false;}
 toggle(){
   if(!this.ctx){const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;
     this.ctx=new Audio();this.master=this.ctx.createGain();this.master.gain.value=0;this.master.connect(this.ctx.destination);
     const length=this.ctx.sampleRate*2,buf=this.ctx.createBuffer(1,length,this.ctx.sampleRate),d=buf.getChannelData(0);
     let last=0;for(let i=0;i<length;i++){last=(last+Math.random()*.04-.02)/1.02;d[i]=last*2;}
     const wind=this.ctx.createBufferSource();wind.buffer=buf;wind.loop=true;wind.connect(this.master);wind.start();}
   this.on=!this.on;if(this.on)this.ctx.resume().catch(()=>{});this.update(this.active);
 }
 update(active){this.active=active;if(this.ctx)this.master.gain.setTargetAtTime(this.on && active ? .19 : 0,this.ctx.currentTime,.06);}
 tone(freq,duration=.16){
   if(!this.on||!this.ctx||!this.active)return;
   const t=this.ctx.currentTime,osc=this.ctx.createOscillator(),gain=this.ctx.createGain();
   osc.frequency.value=freq;gain.gain.setValueAtTime(.35,t);gain.gain.exponentialRampToValueAtTime(.001,t+duration);
   osc.connect(gain);gain.connect(this.master);osc.start();osc.stop(t+duration);
 }
};
