"use strict";
(async function boot(){
 const canvas=document.querySelector("#world"),loading=document.querySelector("#loading");
 let art;
 try{art=await P00.loadArt();}catch(error){loading.textContent=error.message+". Buka game dari folder proyek yang lengkap.";return;}
 const ui=new P00.UI(),renderer=new P00.Renderer(canvas,art),sound=new P00.Sound();
 let showcase=null;
 function gallery(back){
   origin=back;freeze();ui.menuName="gallery";ui.overlay.hidden=false;ui.page.replaceChildren();
   ui.text("div","Seven Sins   ◆   Prolog",ui.page,"eyebrow");
   ui.text("h2","Galeri karakter",ui.page);
   showcase=new P00.Gallery(ui,art,back,quiet);
 }
 const galleryLink=back=>P00.hasCast(art)?[["Galeri karakter",()=>gallery(back)]]:[];
 let s=P00.newState(),scene=null,target=null,quiet=matchMedia("(prefers-reduced-motion: reduce)").matches,large=false;
 let origin=null,previousTime=performance.now(),clock=0,snap=true,endTimer=0;
 const keys=new Set(),buttons=(...items)=>items;
 const freeze=()=>{keys.clear();target=null;s.hero.moving=false;s.hero.settle=0;s.hero.gait=0;s.hero.flow=0;};
 const audioState=()=>sound.update(!document.hidden&&!ui.menuName);
 function show(name,details){showcase=null;freeze();ui.showMenu(name,details);audioState();}
 function title(){
   scene=null;s=P00.newState();endTimer=0;snap=true;
   show("title",{eyebrow:"Prolog  /  Eldoria",title:"Seven Sins",text:"Lonceng yang dicuri",buttons:buttons(
     ["Mulai perjalanan",start],...galleryLink(title),["Pengaturan",()=>settings(title)],["Kredit",()=>credits(title)]),
     hint:"WASD / Panah  ·  Bergerak       Shift  ·  Lari       E  ·  Periksa       Esc  ·  Jeda"});
 }
 function start(){s=P00.newState();renderer.fx.resetSteps();scene=null;endTimer=0;clock=0;snap=true;freeze();scene={id:"intro",index:0,nodes:P00.story.intro.slice(),retry:false};present(true);audioState();}
 function resume(){ui.hideMenu();freeze();if(scene)present(false);else ui.exploration(s,P00.nearest(s),renderer.camera);audioState();}
 function pause(){show("pause",{eyebrow:"Seven Sins",title:"Perjalanan dijeda",buttons:buttons(
   ["Lanjutkan",resume],...galleryLink(pause),["Pengaturan",()=>settings(pause)],["Riwayat",()=>history(pause)],["Kredit",()=>credits(pause)],["Ulang dari awal",()=>confirmRestart(pause)])});}
 function confirmRestart(back){origin=back;show("confirm",{eyebrow:"Prolog",title:"Ulang perjalanan?",text:"Pilihan dan riwayat perjalanan ini akan dimulai kembali.",buttons:buttons(["Kembali",back],["Mulai lagi",start])});}
 function settings(back){origin=back;show("settings",{eyebrow:"Perjalanan",title:"Pengaturan",buttons:buttons(
   ["Ukuran teks · "+(large?"24 px":"20 px"),()=>{large=!large;document.documentElement.style.setProperty("--read",large?"24px":"20px");settings(back);}],
   ["Suara · "+(sound.on?"Aktif":"Mati"),()=>{sound.toggle();settings(back);ui.page.querySelectorAll("button")[1].focus();}],
   ["Gerak efek · "+(quiet?"Ringan":"Normal"),()=>{quiet=!quiet;settings(back);ui.page.querySelectorAll("button")[2].focus();}],
   ["Kembali",back])});}
 function credits(back){origin=back;show("credits",{eyebrow:"The Requiem of Heaven",title:"Kredit",entries:[
   ["GandalfHardcore","Pepohonan, batu, jalan makam, bangunan, tungku, tenda dan properti lingkungan dari FREE Platformer Assets."],
   ...(P00.hasCast(art)?[["Aether dan Oren","Atlas karakter dari pemilik proyek Seven Sins. Potret dan pose diam diadaptasi dari ilustrasi yang sama."]]:[
   ["GegX","Six Kingdoms — Free Knight Sampler. Zirah Thorn Knight diolah untuk Aether."],
   ["elie automata","Dark Fantasy Static Bundle. Pilgrim Priest untuk Oren. Wajah Elven Axe Scout dan Pilgrim Priest untuk sprite dan potret dialog."]]),
   ["Seven Sins","Naskah, komposisi lokasi, properti cerita, ilustrasi lempeng, efek, bunyi sintetis dan permainan P00."]],
   buttons:buttons(["Kembali",back])});}
 function history(back){origin=back;show("history",{eyebrow:"Perjalanan",title:"Riwayat percakapan",text:s.history.length?"":"Belum ada percakapan.",entries:s.history,buttons:buttons(["Kembali",back])});
   const el=ui.page.querySelector(".page-scroll");el.scrollTop=el.scrollHeight;}
 function end(){show("end",{eyebrow:"Akhir prolog",title:"Satu mangkuk",text:"Sebelum fajar, Aether berangkat ke penjara Valtheria. Di sel tujuh, seseorang mungkin masih ingat ketukan terakhir.",buttons:buttons(["Ulang prolog",start],["Kredit",()=>credits(end)],["Menu utama",title])});}
 function finish(){
   const id=scene.id;scene=null;P00.advanceQuest(s,id);if(id==="route")snap=true;
   if(id==="fire"){ui.reader.hidden=true;ui.hud.hidden=true;ui.prompt.hidden=true;freeze();endTimer=.85;return;}
   resume();
 }
 function advance(){if(!scene)return;scene.index++;
   if(scene.index===scene.nodes.length)finish();else present(true);
 }
 function present(record){
   const node=scene.nodes[scene.index];
   if(["oren","plate","book"].includes(scene.id)&&["Oren","Aether"].includes(node.who))s.hero.face=s.hero.x<598?2:6;
   if(record){s.history.push([node.who,node.text]);if(node.text==="Sepuluh.")sound.tone(680,.8);if(node.who==="Sandi pada logam")sound.tone(390,.6);}
   let actions;
   if(node.choices)actions=node.choices.map(option=>[option.label,()=>{
      s.choice=option.value;s.history.push(["Aether",option.label]);scene.nodes.splice(scene.index+1,0,...option.reply);advance();}]);
   else if(node.match)actions=[["Lingkaran utuh",()=>{scene.retry=true;present(false);}],["Lingkaran terbelah",()=>{s.history.push(["Manuskrip","Tanda cocok dengan lingkaran terbelah."]);advance();}]];
   else if(node.confirmFire)actions=[["Tetap di camp",()=>{scene=null;resume();}],["Padamkan api",finish]];
   else actions=[[node.next||"Lanjut",advance]];
   const reading=node.match&&scene.retry?{...node,text:"Guratannya melintasi tepi lingkaran. Coba cocokkan sekali lagi."}:node;
   ui.dialogue(reading,actions,renderer,!!(node.choices||node.match||node.confirmFire));
 }
 function interact(){if(ui.menuName||scene||endTimer)return;const o=P00.nearest(s);if(!o)return;
   freeze();s.hero.face=o.x>=s.hero.x?2:6;scene={id:o.id,index:0,nodes:P00.story[o.id].slice(),retry:false};present(true);}
 ui.prompt.onclick=interact;document.querySelector("#pause").onclick=pause;document.querySelector("#openLog").onclick=()=>history(resume);
 const isMove=k=>["arrowleft","arrowright","arrowup","arrowdown","w","a","s","d"].includes(k);
 document.addEventListener("keydown",e=>{
   const k=e.key.toLowerCase(),menu=ui.menuName;
   if(e.ctrlKey||e.metaKey||e.altKey)return;
   if(endTimer){e.preventDefault();return;}
   if(e.repeat&&(k==="enter"||k===" "||k==="e"||k==="escape"||k==="h")){e.preventDefault();return;}
   if(k==="escape"){
     e.preventDefault();if(menu==="pause")resume();else if(["history","credits","settings","confirm","gallery"].includes(menu))origin?.();else if(!menu)pause();return;}
   if(k==="h"&&!menu){e.preventDefault();history(resume);return;}
   if(menu||scene){
     const container=menu?ui.page:ui.answers,items=[...container.querySelectorAll("button")],idx=items.indexOf(document.activeElement);
     if(["arrowup","arrowdown","arrowleft","arrowright"].includes(k)){
       if(menu==="history"&&document.activeElement.classList.contains("page-scroll"))return;
       e.preventDefault();const dir=k==="arrowup"||k==="arrowleft"?-1:1;items[idx<0?0:(idx+dir+items.length)%items.length]?.focus();}
     else if((k==="enter"||k===" ")&&idx<0&&document.activeElement.tagName!=="BUTTON"){e.preventDefault();items[0]?.focus();}
     return;
   }
   if(k==="shift")keys.add(k);
   if(isMove(k)){e.preventDefault();keys.add(k);target=null;}
   if(k==="e"){e.preventDefault();interact();}
 });
 document.addEventListener("keyup",e=>keys.delete(e.key.toLowerCase()));
 window.addEventListener("blur",()=>{freeze();if(!ui.menuName&&!endTimer)pause();});
 document.addEventListener("visibilitychange",()=>{freeze();previousTime=performance.now();audioState();});
 canvas.addEventListener("pointerdown",e=>{
   if(ui.menuName||scene||endTimer)return;
   const r=canvas.getBoundingClientRect(),room=P00.areas[s.area];
   const x=renderer.camera.x+(e.clientX-r.left)/r.width*renderer.camera.width,y=(e.clientY-r.top)/r.height*P00.config.height+(renderer.camera.top??28);
   const dest=room.objects.find(o=>P00.available(s,o)&&Math.abs(o.x-x)<17&&y>=o.y-(o.id==="oren"?63:38)&&y<o.y+10);
   if(dest?.id==="oren"&&P00.nearest(s)===dest){interact();return;}
   const standOff=dest?.id==="oren"?(s.hero.x<dest.x?-22:22):0;
   target={x:dest?dest.x+standOff:Math.max(15,Math.min(room.width-15,x)),y:dest?Math.max(205,dest.y+12):Math.max(room.minY+1,Math.min(room.maxY-1,y)),id:dest?.id};
 });
 function update(dt){
   const down=(a,b)=>keys.has(a)||keys.has(b);
   let dx=Number(down("d","arrowright"))-Number(down("a","arrowleft")),dy=Number(down("s","arrowdown"))-Number(down("w","arrowup"));
   if(target){
     const h=s.hero,dist=target.x-h.x;
     // Cross the open middle of the road before approaching the object's footing.
     if(Math.abs(dist)>6 && h.y<207){dx=0;dy=1;}
     else if(Math.abs(dist)>2){dx=Math.sign(dist);dy=0;}
     else if(Math.abs(target.y-h.y)>2){dx=0;dy=Math.sign(target.y-h.y);}
     else{const id=target.id;target=null;if(id&&P00.nearest(s)?.id===id)interact();return;}
   }
   s.hero.profiles=art.traveller.width===2464;
   P00.walk(s,dx,dy,dt,keys.has("shift"));
 }
 function frame(now){
   const dt=Math.min(.045,Math.max(0,(now-previousTime)/1000));previousTime=now;
   if(ui.menuName==="gallery"){if(!document.hidden)showcase.draw(dt);requestAnimationFrame(frame);return;}
   if(!document.hidden){
     if(!ui.menuName||ui.menuName==="title")clock+=dt;
     if(endTimer){endTimer-=dt;if(endTimer<=0){endTimer=0;end();}}
     else if(!ui.menuName&&!scene)update(dt);
     const titleView=ui.menuName==="title"||(s.phase==="oren"&&s.history.length===0&&["settings","credits"].includes(ui.menuName)&&origin===title);
     renderer.draw(s,clock,dt,{title:titleView,reading:!!scene&&["oren","plate","book"].includes(scene.id),quiet,snap,dialog:!!scene,speaker:scene?.nodes[scene.index]?.who||""});snap=false;
     if(!ui.menuName&&!scene&&!endTimer)ui.exploration(s,P00.nearest(s),renderer.camera);
   }
   requestAnimationFrame(frame);
 }
 window.addEventListener("resize",()=>{renderer.resize();snap=true;});loading.hidden=true;title();
 if(location.hash==="#galeri"&&P00.hasCast(art))gallery(title);
 requestAnimationFrame(frame);
})();
