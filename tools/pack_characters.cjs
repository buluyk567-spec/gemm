// Pack the two player-supplied 2172×724 atlases. The original PNGs stay local.
const path = require('node:path');
const fs = require('node:fs/promises');
const sharp = require(require.resolve('sharp', {paths:[__dirname,'C:/GameDev/gemm/npm']}));
const root = path.resolve(__dirname, '..');
const source = path.join(root, 'ASSETS', 'CHARACTER', 'Seven Sins P00');
const target = path.join(root, 'game', 'art');
const width = 224, height = 360, pivot = 352;
const raw = {width, height, channels:4};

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

async function pack(actor){
  const {data,info}=await sharp(path.join(source,actor.file)).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  if(info.width!==2172||info.height!==724)throw Error('Periksa ukuran dan pivot '+actor.file);
  const layers=[];
  let portrait;
  for(let row=0;row<2;row++){
    const steps=actor.centers[row].map((_,i)=>register(data,actor,row,i));
    const idle=rest(steps,actor,row);
    [idle,...steps].forEach((input,i)=>layers.push({input,raw,left:width*i,top:height*row}));
    if(row===0){
      for(const side of [-1,1]){
        [idle,...steps].forEach((frame,i)=>layers.push({input:turn(frame,actor,i,side),raw,left:width*i,top:height*(side<0?2:3)}));
      }
      portrait=await sharp(idle,{raw}).extract({left:48,top:0,width:128,height:144}).png().toBuffer();
    }
  }
  const atlas=await sharp({create:{width:width*7,height:height*4,channels:4,background:'#00000000'}})
    .composite(layers).png({compressionLevel:9}).toBuffer();
  return {atlas,portrait,name:actor.name};
}

async function main(){
  const cast=await Promise.all(actors.map(pack));
  const faces=await sharp({create:{width:256,height:144,channels:4,background:'#00000000'}})
    .composite(cast.map(({portrait},i)=>({input:portrait,left:i*128,top:0}))).png().toBuffer();
  await fs.mkdir(target,{recursive:true});
  for(const {name,atlas} of cast)await fs.writeFile(path.join(target,name+'.png'),atlas);
  await fs.writeFile(path.join(target,'faces.png'),faces);
}
main().catch(error=>{console.error(error);process.exitCode=1;});
