"use strict";
P00.UI=class{
 constructor(){this.overlay=document.querySelector("#overlay");this.page=document.querySelector("#page");
   this.hud=document.querySelector("#hud");this.reader=document.querySelector("#reader");this.answers=document.querySelector("#answers");
   this.prompt=document.querySelector("#prompt");this.objective=document.querySelector("#objective");this.location=document.querySelector("#location");
   this.menuName=null;this.currentPrompt=null;}
 button(label,run,host){
   const b=document.createElement("button");b.type="button";b.textContent=label;b.setAttribute("aria-label",label);b.onclick=run;host.append(b);return b;
 }
 text(tag,content,host,cls){
   const el=document.createElement(tag);el.textContent=content;if(cls)el.className=cls;host.append(el);return el;
 }
 showMenu(name,{eyebrow,title,text,buttons,hint,entries}){
   this.menuName=name;this.page.replaceChildren();this.overlay.hidden=false;this.reader.hidden=true;this.hud.hidden=true;this.prompt.hidden=true;
   if(name==="title"||name==="end"){
     const stamp=document.createElement("div");
     stamp.innerHTML='<svg class="emblem" viewBox="0 0 80 72" aria-hidden="true" fill="none" stroke="currentColor"><circle cx="40" cy="32" r="21"/><path d="M40 1v10m0 42v15M9 32h10m42 0h10M17 9l8 8m30 30 8 8M17 55l8-8M55 17l8-8M40 4l26 28-26 30-26-30z"/><path d="M27 40c6-5 4-12 7-17 3-5 9-5 12 0 3 5 1 12 7 17zM34 44h12m-8 3h4M38 17v-3h4v3" stroke-width="2"/></svg>';
     this.page.append(stamp);
   }
   this.text("div",eyebrow,this.page,"eyebrow");
   this.text(name==="title"?"h1":"h2",title,this.page);
   if(name==="title")this.text("div","The Requiem of Heaven",this.page);
   if(text)this.text("p",text,this.page);
   if(entries){const list=document.createElement("div");list.className="page-scroll";list.tabIndex=0;
     for(const [head,body] of entries){const p=document.createElement("p");this.text("b",head,p);p.append(document.createTextNode(body));list.append(p);}this.page.append(list);}
   const menu=document.createElement("div");menu.className="menu";this.page.append(menu);
   for(const [label,run] of buttons)this.button(label,run,menu);
   if(hint)this.text("div",hint,this.page,"ctrl");
   menu.firstElementChild.focus({preventScroll:true});
 }
 hideMenu(){this.overlay.hidden=true;this.menuName=null;}
 dialogue(node,actions,render,choose){
   this.hideMenu();this.reader.hidden=false;this.hud.hidden=true;this.prompt.hidden=true;
   document.querySelector("#speaker").textContent=node.who;document.querySelector("#line").textContent=node.text;
   render.portrait(node.art,document.querySelector("#illustration"));
   this.answers.replaceChildren();
   for(const [label,run] of actions)this.button(label,run,this.answers);
   if(choose){this.answers.tabIndex=-1;this.answers.focus({preventScroll:true});}
   else this.answers.firstChild.focus({preventScroll:true});
 }
 exploration(s,o,cam){
   this.reader.hidden=true;this.hud.hidden=false;
   const location=s.area==="camp"?"P00  /  Camp Perbatasan":"P00  /  Jalan Makam";
   if(this.location.textContent!==location)this.location.textContent=location;
   if(this.objective.textContent!==P00.objectives[s.phase])this.objective.textContent=P00.objectives[s.phase];
   this.prompt.hidden=!o;
   if(o){if(this.currentPrompt!==o){this.prompt.replaceChildren();this.text("kbd","E",this.prompt);this.prompt.append(o.label);}
     const half=this.prompt.offsetWidth/2+4,p=cam.screen(o),pos=p.x/cam.width*innerWidth;
     this.prompt.style.left=Math.max(half,Math.min(innerWidth-half,pos))+"px";this.prompt.style.top=Math.max(38,p.y-74)/P00.config.height*100+"%";
   }this.currentPrompt=o;
 }
};
