// Pack the player-supplied 2172×724 atlases. The original PNGs stay local.
const path = require('node:path');
const fs = require('node:fs/promises');
const sharp = require(require.resolve('sharp', {paths:[__dirname,'C:/GameDev/gemm/npm']}));
const root = path.resolve(__dirname, '..');
const source = path.join(root, 'ASSETS', 'CHARACTER', 'Seven Sins P00');
const target = path.join(root, 'game', 'art');
const width = 224, height = 360, pivot = 352;
const raw = {width, height, channels:4};
const sideWidth=352;
const profiles={
  traveller:{
    file:'Aether’s six-step side-profile sprite sheet-2.png',
    centers:[[214,577,938,1303,1664,2027],[169,533,895,1257,1619,1982]],
    soles:[[343,345,345,345,345,345],[346,347,347,346,347,347]],
    stand:[2,5]
  },
  keeper:{
    file:'Oren’s Side-View Walking Sprite Sheet-1.png',
    centers:[[203,566,927,1289,1652,2015],[202,566,931,1289,1653,2014]],
    soles:[[348,349,349,348,349,349],[347,348,348,347,348,348]],
    stand:[2,2]
  }
};

function profile(pixels,meta,row,i,standing){
  const buffer=Buffer.alloc(sideWidth*height*4);
  const foot=meta.soles[row][i],center=meta.centers[row][i];
  // Give the planted foot a fixed baseline. The head rises at each passing pose.
  const rise=standing?0:[0,2,5,0,2,5][i];
  for(let y=0;y<=pivot;y++){
    const sy=Math.round(y*foot/pivot+rise*(1-Math.max(0,y-150)/(pivot-150)));
    for(let x=0;x<sideWidth;x++){
      const sx=center+x-sideWidth/2;
      if(sx<0||sx>=2172)continue;
      const src=4*((row*362+sy)*2172+sx),alpha=pixels[src+3];
      if(alpha<88)continue;
      const dst=4*(y*sideWidth+x);
      buffer.writeUInt32LE(pixels.readUInt32LE(src),dst);
      buffer[dst+3]=alpha>=187?255:Math.round(255*(alpha-88)/99);
    }
  }
  return standing&&meta===profiles.traveller?plantBoot(buffer,row===0):buffer;
}

// The passing poses have a raised rear heel. Retain the near leg, then place
// another copy of its greave behind it in shadow for a relaxed stance.
function plantBoot(buffer,right){
  const out=Buffer.from(buffer);
  const edge=(points,y)=>{
    for(let i=1;i<points.length;i++){
      const [a,b]=points[i-1],[c,d]=points[i];
      if(y<=c)return Math.round(b+(d-b)*(y-a)/(c-a));
    }
    return points.at(-1)[1];
  };
  const line=right?[[257,150],[273,155],[288,149],[312,146],[330,148],[352,144]]:
    [[261,126],[273,139],[284,157],[304,171],[328,167],[341,146]];
  // Extend the far knee underneath the tunic, before the upper rim of
  // the greave. Never use the transparent heel of the raised boot as a seam.
  const ankle=right?[[238,172],[249,163],[258,162],[268,159],[278,153],[300,149],[321,147],[339,148],[349,152]]:
    [[259,155],[271,158],[284,165],[300,172],[324,169],[333,165],[337,150],[347,146],[349,150]];
  for(let y=ankle[0][0];y<=pivot;y++){
    const cut=edge(line,y),far=right?245:Math.round(Math.min(210,201+(y-251)*.23));
    const shift=right?edge([[238,-24],[256,-25],[276,-27],[300,-29]],y):-27;
    for(let x=70;x<226;x++){
      const dst=4*(y*sideWidth+x);
      if(y>=line[0][0]&&(x<cut||(!right&&y>=277&&x>=far)))out.writeUInt32LE(0,dst);
      if(y>349||out[dst+3]===255)continue;
      const sample=x-shift;
      if(sample<edge(ankle,y)||sample>far)continue;
      const src=4*((y+3)*sideWidth+sample);
      const top=out[dst+3]/255,under=(1-top)*buffer[src+3]/255;
      if(!under)continue;
      for(let k=0;k<3;k++)out[dst+k]=Math.round((out[dst+k]*top+buffer[src+k]*.68*under)/(top+under));
      out[dst+3]=Math.round((top+under)*255);
    }
  }
  // Straighten the shin beneath the knee and bring the shoulders back over
  // the grounded boots. Keep the toes and the sword at their original angle.
  const stand=Buffer.alloc(out.length);
  for(let y=0;y<=pivot;y++){
    const shift=right?edge([[0,-10],[70,-10],[152,-3],[256,-4],[300,15],[352,15]],y)
       :edge([[0,9],[65,9],[175,0],[265,0],[308,-14],[352,-14]],y);
    const start=y*sideWidth*4;
    out.copy(stand,start+4*(25+shift),start+4*25,start+4*(sideWidth-25));
  }
  return stand;
}

// The rows on these boards are drawn by eye. Track the head and the planted boot independently.
const actors = [
  {file:'Aether’s six-step front-and-back walk cycle-2.png', name:'traveller',
   centers:[[220,569,918,1268,1616,1966],[215,564,915,1266,1614,1964]],
   soles:[[350,348,342,350,348,336],[349,348,334,349,339,331]]},
  {file:'Oren’s Twelve-Pose Walking Sprite Atlas.png', name:'keeper',
   centers:[[218,566,915,1268,1617,1971],[211,563,912,1265,1616,1969]],
   soles:[[354,354,353,353,353,347],[354,354,344,353,351,341]]}
];

function register(pixels, actor, row, frame) {
  const data = Buffer.alloc(width*height*4);
  const center = actor.centers[row][frame], foot = actor.soles[row][frame];
  const bob = [0,-2,-4,0,-2,-4][frame];
  const waist = 163;
  for (let y=0; y<=pivot; y++) {
    const sy = Math.round(y<waist? y-bob : waist-bob+(y-waist)*(foot-waist+bob)/(pivot-waist));
    if(sy<3 || sy>=362) continue;
    for(let x=0; x<width; x++){
      const sample = 4*((sy+row*362)*2172+center+x-width/2);
      const alpha = pixels[sample+3];
      if(alpha<88) continue;
      const pos=4*(y*width+x);
      data.writeUInt32LE(pixels.readUInt32LE(sample),pos);
      data[pos+3]=alpha>=187?255:Math.round(255*(alpha-88)/99);
    }
  }
  return data;
}

function rest(frames,actor,row){
  // Mirror the planted greave underneath the continuous original cloak.
  const stance = Buffer.from(frames[0]), aether=actor.name==='traveller';
  const seam = row ? (aether?117:115) : 111;
  const start = row ? (aether?251:273) : (aether?249:268);
  for(let y=start;y<=pivot;y++){
    const t=Math.min(1,(y-start)/12);
    for(let x=seam; x<=seam+48; x++){
      const dst=(y*width+x)*4;
      const src=(y*width+2*seam-x-1)*4;
      if(y<start+26 && x>seam+40)continue;
      const a=frames[0][src+3]*t,b=stance[dst+3]*(1-t);
      if(a+b)for(let c=0;c<3;c++)
        stance[dst+c]=Math.round((frames[0][src+c]*a*.87+stance[dst+c]*b)/(a+b));
      stance[dst+3]=Math.round(a+b);
    }
  }
  if(!row)return stance;
  const back=Buffer.from(stance);
  for(let y=290;y<=pivot;y++){
    const shift=Math.round((y-290)*.085);
    for(let x=50;x<180;x++){
      const sample=x+(x<seam?shift:-shift);
      back.writeUInt32LE((sample<seam)!==(x<seam)?0:stance.readUInt32LE((y*width+sample)*4),(y*width+x)*4);
    }
  }
  return back;
}

// The supplied sheets have no profile. Keep sword handedness and project the
// forward poses into two shallow turns, separately planting each boot.
function turn(input,actor,i,side){
  const out=Buffer.alloc(input.length);
  const aether=actor.name==='traveller';
  const lift=[0,1,.15,.58,1,.15,-.58][i];
  const anchor=i<3?0:1;
  const split=(aether?[111,111,118,108,106,111,109]:[111,109,112,110,107,114,110])[i];
  for(let y=0;y<=pivot;y++){
    const head=Math.min(1,Math.max(0,(96-y)/36));
    const leg=Math.max(0,(y-(aether?260:282))/(pivot-(aether?260:282)));
    const half=84-head*44;
    const seam=y>311&&(i===1||i===4)?(anchor?102:118):split;
    for(const foot of [1-anchor,anchor]){
      const from=foot?seam:0,to=foot?width:seam;
      const stride=side*lift*leg*(foot===anchor?25:-22);
      for(let x=from;x<to;x++){
        const src=(y*width+x)*4;
        if(!input[src+3])continue;
        const u=x-112,round=Math.max(0,1-(u/half)**2);
        const offset=side*(Math.min(1,(pivot-y)/170)*5+round*(head*11+4))+stride;
        const destX=Math.round(112+u*(.86+head*.09)+offset);
        const dst=(y*width+destX)*4;
        out.writeUInt32LE(input.readUInt32LE(src),dst);
        // Fill only single-pixel gaps between adjacent, opaque samples.
        if(x>from&&input[src-1]&&out[dst-5]&&!out[dst-1])out.writeUInt32LE(input.readUInt32LE(src),dst-4);
      }
    }
  }
  return out;
}

async function pack(actor,withProfiles){
  const {data,info}=await sharp(path.join(source,actor.file)).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  if(info.width!==2172||info.height!==724)throw Error('Periksa ukuran dan pivot '+actor.file);
  const layers=[],cell=withProfiles?sideWidth:width;
  if(withProfiles){
    const meta=profiles[actor.name];
    const side=await sharp(path.join(source,meta.file)).ensureAlpha().raw().toBuffer({resolveWithObject:true});
    if(side.info.width!==2172||side.info.height!==724)throw Error('Periksa ukuran dan pivot '+meta.file);
    for(let row=0;row<2;row++){
      [meta.stand[row],0,1,2,3,4,5].forEach((i,col)=>{
        const input=profile(side.data,meta,row,i,col===0);
        layers.push({input,raw:{...raw,width:cell},left:col*cell,top:height*(3-row)});
      });
    }
  }
  let portrait;
  for(let row=0;row<2;row++){
    const steps=actor.centers[row].map((_,i)=>register(data,actor,row,i));
    const idle=rest(steps,actor,row);
    [idle,...steps].forEach((input,i)=>layers.push({input,raw,left:cell*i+(cell-width)/2,top:height*row}));
    if(row===0){
      if(!withProfiles)for(const side of [-1,1]){
        [idle,...steps].forEach((frame,i)=>layers.push({input:turn(frame,actor,i,side),raw,left:width*i,top:height*(side<0?2:3)}));
      }
      portrait=await sharp(idle,{raw}).extract({left:48,top:0,width:128,height:144}).png().toBuffer();
    }
  }
  const atlas=await sharp({create:{width:cell*7,height:height*4,channels:4,background:'#00000000'}})
    .composite(layers).png({compressionLevel:9}).toBuffer();
  return {atlas,portrait,name:actor.name};
}

async function main(){
  const files=await fs.readdir(source);
  const found=Object.values(profiles).filter(p=>files.includes(p.file)).length;
  if(found===1)throw Error("Atlas samping belum lengkap. Periksa nama kedua PNG.");
  const cast=await Promise.all(actors.map(actor=>pack(actor,found===2)));
  const faces=await sharp({create:{width:256,height:144,channels:4,background:'#00000000'}})
    .composite(cast.map(({portrait},i)=>({input:portrait,left:i*128,top:0}))).png().toBuffer();
  await fs.mkdir(target,{recursive:true});
  for(const {name,atlas} of cast)await fs.writeFile(path.join(target,name+'.png'),atlas);
  await fs.writeFile(path.join(target,'faces.png'),faces);
}
main().catch(error=>{console.error(error);process.exitCode=1;});
