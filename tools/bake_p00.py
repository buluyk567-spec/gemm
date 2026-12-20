"""Bake the finished P00 scenery and in-game character animation. Requires local source packs and Pillow."""
from pathlib import Path
from p00_detail import road_details
from p00_cast import build_cast
import sys
import p00_base
import math
import random
from PIL import Image, ImageDraw, ImageOps

ROOT = Path(__file__).resolve().parents[1]
ART = ROOT / 'ASSETS'
ENV = ART / 'ENVIRONTMENT' / 'GandalfHardcore FREE Platformer Assets'
BASE = '--base' in sys.argv
DEST = ROOT / 'game' / ('base' if BASE else 'art')
DEST.mkdir(parents=True, exist_ok=True)
HEIGHT = 288


def mix(a, b, t):
    return tuple(round(x*(1-t)+y*t) for x,y in zip(a,b))


def toned(image, colors):
    luma = ImageOps.grayscale(image)
    stops = [0, 50, 103, 164, 213, 255]
    lut = []
    for v in range(256):
        i = next((j for j in range(5) if v <= stops[j+1]), 4)
        lut.extend(mix(colors[i], colors[i+1], (v-stops[i])/(stops[i+1]-stops[i])))
    pal = luma.convert('P')
    pal.putpalette(lut)
    result = pal.convert('RGBA')
    result.putalpha(image.getchannel('A'))
    return result


WOOD = [(16,21,29),(33,40,46),(62,65,61),(103,95,75),(153,133,93),(197,171,119)]
PINE = [(14,28,32),(29,47,45),(50,69,56),(81,92,62),(122,128,78),(155,155,96)]
EMBER = [(22,22,30),(56,43,46),(96,65,57),(148,89,63),(202,131,76),(242,182,109)]
NIGHT = [(11,20,33),(19,36,48),(33,53,62),(58,74,80),(85,98,93),(137,140,114)]


def sprite(canvas, name, x, foot, scale=1, crop=None, palette=WOOD):
    if BASE:
        p00_base.fixture(canvas,name,x,foot)
        return
    img=Image.open(ENV/(name+'.png')).convert('RGBA')
    if crop: img=img.crop(crop)
    img=img.crop(img.getbbox())
    styled=toned(img,palette)
    img=Image.blend(styled,img,.17 if palette==PINE else .09) if palette in (PINE,WOOD) else styled
    img=img.resize((max(1,round(img.width*scale)),max(1,round(img.height*scale))),Image.Resampling.NEAREST)
    canvas.paste(img,(round(x-img.width/2),round(foot-img.height)),img)


def land(night):
    rng=random.Random(91 if night else 51)
    width=752 if night else 1160
    im=Image.new('RGB',(width,HEIGHT))
    d=ImageDraw.Draw(im)
    top=(13,24,47) if night else (53,60,78)
    horizon=(77,92,104) if night else (225,161,118)
    for y in range(HEIGHT):
        d.line((0,y,width,y),fill=mix(top,horizon,min(1,(y//2)*2/160)))
    for _ in range(150 if night else 45):
        x=rng.randrange(width);y=rng.randrange(5,90)
        d.point((x,y),fill=mix(top,(235,215,173),rng.uniform(.22,.85)))
    sunx,suny=(465,57) if night else (359,64)
    rad=15 if night else 26
    for r in (rad+10,rad+5,rad+1):
        d.ellipse((sunx-r,suny-r,sunx+r,suny+r),outline=mix(top,horizon,.75))
    d.ellipse((sunx-rad,suny-rad,sunx+rad,suny+rad),fill=(208,210,189) if night else (255,218,155))
    for _ in range(100):
        x=rng.randrange(width);y=rng.randrange(18,110);length=rng.randrange(12,110)
        c=mix(mix(top,horizon,y/160),horizon,.13)
        d.polygon([(x,y+2),(x+length//4,y),(x+length,y),(x+length-10,y+2)],fill=c)
    for level,(base,amp) in enumerate([(117,45),(133,39),(144,31)]):
        color=([(63,75,91),(45,63,78),(33,53,65)] if night else [(150,124,129),(117,109,123),(83,89,104)])[level]
        x=-50;points=[]
        while x<width+70:
            points.append((x,base-rng.randrange(amp)));x+=rng.randrange(12,52)
        d.polygon([(-60,170),*points,(width+80,170)],fill=color)
        for (x,y),(xx,yy) in zip(points,points[1:]):
            if yy>y:
                d.polygon([(x,y),(xx,yy),(x+4,y+6),(x-9,y+17)],fill=mix(color,horizon,.12))
    # A ruined viaduct across the valley, with broken crenellations and distant spires.
    silhouette=(46,58,71) if night else (97,93,105)
    for x in range(-20,width,222):
        for shift,h in [(0,19),(10,33),(22,23),(99,13)]:
            a=x+shift;y=125-h
            d.rectangle((a,y,a+8,137),fill=silhouette)
            d.polygon([(a-2,y),(a+4,y-9),(a+10,y)],fill=silhouette)
            d.line((a+4,y-12,a+4,y-8),fill=silhouette)
        d.rectangle((x+24,122,x+100,125),fill=silhouette)
        for a in range(x+26,x+96,16):d.polygon([(a,125),(a+11,125),(a+7,129),(a+6,140),(a+3,140),(a+3,129)],fill=silhouette)
    for row in range(3):
        color=([(40,60,72),(30,48,62),(24,41,52)] if night else [(77,87,98),(61,77,84),(43,62,66)])[row]
        for x in range(-8,width+10,5+row):
            y=146+row*6+round(4*math.sin(x/51))
            h=rng.randint(9,23+row*5);w=h//4
            for j in range(3):
                a=y-h+int(j*h*.22)
                d.polygon([(x,a),(x-w*(j+1)//3,a+h//2),(x+w*(j+1)//3,a+h//2)],fill=color)
            d.rectangle((x-1,y-6,x+1,y+3),fill=color)
    # Genuine conifer silhouettes break up the procedural ridge with fine branches.
    if not BASE:
        forest_path=next(ENV.rglob('Background Castle Autumn.png')).parent/'GandalfHardcore Background layers_layer 1.png'
        forest=Image.open(forest_path).convert('RGBA')
        forest=toned(forest,NIGHT if night else PINE).resize((480,140),Image.Resampling.NEAREST)
        for x in range(-94,width,480):
            im.paste(forest,(x,103),forest)
    terrain=(38,49,53) if not night else (27,39,48)
    d.rectangle((0,162,width,HEIGHT),fill=terrain)
    for y in range(167,HEIGHT):
        c=mix(terrain,(81,75,70) if not night else (47,48,56),max(0,1-abs(202-y)/46))
        d.line((0,y,width,y),fill=c)
    # The old funerary road: hand-laid stone rows, eroded edges, missing slabs and moss.
    for row,y in enumerate(range(175,236,5)):
        x=rng.randrange(-12,0)
        while x<width:
            w=rng.randint(7,23);off=round(2*math.sin(x/64+row*.11))
            if rng.random()>(.28 if row in (0,11) else .075):
                c=mix(terrain,(145,127,108) if not night else (98,107,112),rng.uniform(.12,.40))
                d.polygon([(x,y+off+1),(x+2,y+off),(x+w-2,y+off),(x+w,y+off+2),(x+w-2,y+off+4),(x+1,y+off+3)],fill=c)
                d.line((x+2,y+off,x+w-3,y+off),fill=mix(c,(175,155,129),.08))
            x+=w+1
    for i in range(width*3):
        x=rng.randrange(width);y=rng.choice([rng.randrange(159,179),rng.randrange(233,287)])
        c=rng.choice([(34,48,47),(57,64,54),(72,75,60)]) if not night else rng.choice([(22,35,43),(36,51,53),(51,61,62)])
        d.line((x,y,x+rng.randint(-2,3),y-rng.randint(1,4)),fill=c)
    # Distant trees frame landmarks, leaving the walking band clear.
    clusters = [(10,1.1),(68,.45),(221,.48),(421,.55),(820,.6),(1030,.95),(1142,1.05)] if not night else [(8,1),(125,.5),(561,.62),(700,1.1)]
    for j,(x,scale) in enumerate(clusters):
        sprite(im,'Tree1' if j%3==0 else 'Large Pine Tree',x,174,scale,palette=NIGHT if night else PINE)
    for x in [62,171,204,350,463,477,551,739,836,1008,1104]:
        if x>width-10:continue
        crop=rng.choice([(0,230,96,260),(30,172,63,193),(128,228,189,259)])
        sprite(im,'Decor',x+rng.randrange(12),rng.randrange(170,178),rng.uniform(.58,.94),crop,NIGHT if night else WOOD)
    if night:
        sprite(im,'Small Tent',200,183,1.15,palette=NIGHT)
        sprite(im,'Decor',241,186,.65,(0,0,32,32))
        sprite(im,'Decor',484,176,.8,(196,62,257,97),NIGHT)
    else:
        for x in (100,146,191,278):
            sprite(im,'Decor',x,172+rng.randrange(4),.8,(198,97,224,128))
        sprite(im,'Angel Statue',255,177,.86,palette=WOOD)
        for x in (543,764):sprite(im,'Birch1',x,174,.78,palette=PINE)
        # Rebuild an enclosed timber frame from the wall and roof kit.
        d.rectangle((620,88,734,178),fill='#53504d')
        for y in range(91,178,5):
            for x in range(620-(y%2)*5,734,11):
                d.rectangle((max(620,x),y,min(734,x+9),y+3),fill=rng.choice(['#5f5952','#5b554e','#686057','#615a51']))
        d.polygon([(609,96),(678,28),(748,96)],fill='#584e47')
        for y in range(35,95,3):
            half=y-29;d.line((678-half,y,678+half,y),fill='#6a5d50' if y%2 else '#453e3b')
        for x in (623,653,704,732):
            d.rectangle((x,92,x+3,178),fill='#36383b');d.line((x,94,x,177),fill='#897054')
        for x in (632,708):
            d.rectangle((x-2,108,x+14,135),fill='#373838')
            for j in range(3):
                for k in range(4):
                    col=['#c29562','#c18050','#976442','#7d5842'][k]
                    d.rectangle((x+j*4,110+k*5,x+j*4+2,113+k*5),fill=col)
            d.rectangle((x-3,135,x+15,137),fill='#91806a')
        d.line((618,96,738,96),fill='#37363a',width=5)
        d.line((621,100,653,127),fill='#49413c',width=3)
        d.line((702,127,733,101),fill='#49413c',width=3)
        d.line((674,36,674,94),fill='#393a3c',width=4)
        d.line((622,91,674,55),fill='#443d39',width=3)
        d.line((682,55,730,91),fill='#443d39',width=3)
        for x,y,xx,yy in [(605,98,678,25),(678,25,751,98)]:
            d.line((x,y,xx,yy),fill='#38373b',width=7)
            d.line((x,y-3,xx,yy-3),fill='#966d55',width=2)
            for j in range(0,70,5):
                k=j/73;px=int(x+(xx-x)*k);py=int(y+(yy-y)*k)
                d.line((px,py-2,px+2,py+1),fill='#b17f5f')
        sprite(im,'House Tiles',678,96,.42,(94,0,131,20),WOOD)
        # Timber lean-to shares the furnace roof line. Frayed awning and stacks of fuel.
        for x in (577,641):
            d.rectangle((x,132,x+4,183),fill=(51,42,41));d.line((x+1,135,x+1,180),fill=(116,84,62))
        d.polygon([(565,137),(572,127),(643,112),(651,121),(593,137)],fill=(77,58,54))
        d.line((570,128,644,113),fill=(177,121,79),width=2)
        for x in range(574,645,6):
            y=127-(x-572)//5;d.line((x,y+1,x+4,y+6),fill=(113,78,63))
        sprite(im,'Furnace and Sawmill',633,184,1.08,(0,0,64,64),EMBER)
        sprite(im,'Workbench',696,187,.73)
        sprite(im,'Decor',570,181,.8,(196,59,251,96))
        sprite(im,'Decor',738,181,.7,(0,0,61,32))
        # A bell with a torn hanger and exposed copper lip at the mouth of the kiln.
        d.line((618,129,618,163),fill=(82,66,53),width=2)
        for x,y in [(118,191),(892,188)]:
            d.rectangle((x-2,y-22,x+1,y),fill=(59,44,40))
            d.polygon([(x-10,y-28),(x+13,y-28),(x+17,y-24),(x+12,y-20),(x-10,y-20)],fill=(98,71,53))
            d.line((x-9,y-27,x+12,y-27),fill=(174,128,80))
        d.rectangle((114,164,122,173),fill=(204,173,121))
        for y in [167,169,171]:d.line((116,y,120,y),fill=(115,86,64))
    road_details(im,night,rng,sprite,WOOD)
    for x in range(10,width,29):
        if rng.random()<.58:sprite(im,'Tall Grass',x+rng.randrange(18),rng.randint(249,276),rng.uniform(.32,.58),palette=NIGHT if night else PINE)
    for x in (24,width-48):
        sprite(im,'Large Pine Tree',x,HEIGHT+42,.83,palette=[(a//2,b//2,c//2) for a,b,c in NIGHT])
    im.save(DEST/('camp.png' if night else 'road.png'),optimize=True)


if __name__=='__main__':
    land(False)
    land(True)
    if not BASE and (ART/'CHARACTER'/'Seven Sins P00').is_dir():
        import subprocess
        subprocess.run(['node',str(ROOT/'tools'/'pack_characters.cjs')],check=True)
    else:
        build_cast(ART,DEST,BASE)
