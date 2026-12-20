"use strict";
const P00 = {};
P00.config = Object.freeze({height:240, walk:61, animationStride:18, reach:32, playerRadius:4});
P00.loadArt = async function () {
  const images = {};
  const baseOnly = new URLSearchParams(location.search).has("base");
  await Promise.all(["road","camp","traveller","keeper","faces"].map(key => new Promise((resolve,reject) => {
    const img = new Image();
    img.onload = () => { images[key]=img; resolve(); };
    img.onerror = () => {
      img.onerror=()=>reject(new Error("Gagal memuat gambar "+key));
      img.src="base/"+key+".png";
    };
    img.src = baseOnly ? "base/"+key+".png" : "art/"+key+".png";
  })));
  return images;
};
P00.newState = () => ({area:"road",phase:"oren",hero:{x:135,y:205,face:2,distance:0,gait:0,moving:false},
  choice:null, inspected:new Set(), history:[], extinguished:false});
