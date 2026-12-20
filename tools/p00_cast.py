"""Compose the world actors and dialogue busts from the same source faces."""
from PIL import Image, ImageDraw, ImageOps, ImageEnhance
import math
import p00_base

INK = '#211a20'
METAL = ['#171720','#28232a','#413337','#594338','#855c3b','#b6854b','#e3b97b','#ffe2a9']
COAT = ['#19161e','#2a2026','#43272a','#633333','#8c4b3c','#b06346','#cb8350','#e8b277']
STEEL = ['#1e1e27','#31313b','#464650','#5c5d65','#77787a','#99968c','#bcb6a2','#d4cfb9']
HAIR = ['#1d151b','#311b1a','#49251c','#693520','#904c2b','#b0673c','#d88c55','#e8a870']


def metal(img):
    result=img.copy()
    for x in range(img.width):
        for y in range(img.height):
            r,g,b,a=img.getpixel((x,y))
            if not a:continue
            colors = COAT if b>g*1.24 and b>r*1.25 and y>40 else METAL
            if g>r*1.45 and g>b*.93 and y>48:colors=STEEL
            level=min(7,round((r*.28+g*.42+b*.30)**.8/10))
            value=bytes.fromhex(colors[level][1:])
            result.putpixel((x,y),(*value,a))
    return result


def head(source,kind):
    # Remove the background, halo, ears and weapon from the two illustrated faces.
    is_hero=kind=='hero'
    if is_hero:
        im=source.crop((129,107,207,185)).convert('RGBA')
        outline=[(0,32),(12,20),(26,14),(27,3),(41,10),(51,7),(60,15),(70,22),
                 (70,32),(77,40),(68,44),(66,52),(60,54),(57,67),(44,76),(32,73),
                 (23,65),(16,59),(10,50),(4,49),(10,42),(0,44)]
        for y in range(im.height):
            for x in range(im.width):
                r,g,b,a=im.getpixel((x,y))
                if y<41 or (r<b*1.48 and y<54):
                    im.putpixel((x,y),(min(255,int(r*1.32+6)),int(g*.88),int(b*.60),a))
    else:
        im=source.crop((139,82,223,166)).convert('RGBA')
        outline=[(1,56),(12,27),(19,15),(31,5),(43,3),(58,10),(68,26),(79,52),
                 (76,67),(60,77),(44,82),(24,79),(5,69)]
    mask=Image.new('L',im.size);ImageDraw.Draw(mask).polygon(outline,fill=255)
    im.putalpha(mask)
    return ImageEnhance.Contrast(im).enhance(1.08)


def shoulder(draw,x,y,side):
    coords=[(-9,2),(-6,-3),(2,-8),(10,-4),(13,6),(12,11),(1,10),(-9,7)]
    draw.polygon([(x+side*a,y+b) for a,b in coords],fill='#453339',outline=INK,width=2)
    draw.line([(x-7*side,y+2),(x+2*side,y-6),(x+9*side,y-3),(x+11*side,y+4)],fill='#dca160',width=2)
    draw.line([(x-6*side,y+6),(x+2*side,y+4),(x+9*side,y+7)],fill='#95623e',width=2)
    draw.line((x+2*side,y-4,x+2*side,y+3),fill='#a7744a',width=2)
    draw.point((x+7*side,y),fill='#ffe5ae')


def boot(draw,hip,knee,ankle,heading,back,far):
    hx,hy=hip;kx,ky=knee;ax,ay=ankle
    # Three separately articulated volumes let the heel leave the road on the return stroke.
    thigh='#39292b' if far else '#51383a'
    draw.line([hip,knee,ankle],fill=INK,width=15)
    draw.line([hip,knee],fill=thigh,width=11)
    draw.line([(hx-3,hy),(kx-3,ky)],fill='#796051' if not far else '#56403a',width=2)
    draw.line([knee,ankle],fill='#3e3031',width=11)
    draw.line([(kx+3,ky+2),(ax+3,ay-2)],fill='#8d6241',width=2)
    draw.polygon([(kx-7,ky-5),(kx,ky-7),(kx+7,ky-4),(kx+5,ky+4),(kx,ky+7),(kx-6,ky+3)],fill='#493639' if back else '#68504a',outline=INK)
    draw.line([(kx-5,ky-4),(kx,ky-6),(kx+5,ky-4)],fill='#bb8b55',width=2)
    for factor in (.55,.76):
        x=round(kx+(ax-kx)*factor);y=round(ky+(ay-ky)*factor)
        draw.line((x-5,y,x+5,y),fill='#8f6b49',width=2)
    toe=ax+round(heading*8)
    draw.polygon([(ax-6,ay-4),(ax+5,ay-4),(toe+7,ay+3),(toe+6,ay+6),(min(ax,toe)-7,ay+6),(min(ax,toe)-7,ay+2)],fill='#37282a',outline='#17141c',width=2)
    draw.line((toe-4,ay+1,toe+4,ay+1),fill='#91634a',width=2)
    draw.line((toe-4,ay+3,toe+5,ay+3),fill='#594037')
    draw.line((ax-3,ay-5,ax-2,ay-2),fill='#ae8159')
    draw.line((kx-4,ky-2,kx-1,ky+3),fill='#9c7257',width=2)
    draw.line((kx+4,ky-2,kx+2,ky+3),fill='#39292c',width=2)


def hero_frame(body,face,direction,index):
    # One walking cycle spans two strides. Frame zero is the grounded rest pose.
    walking=index>0
    phase=(index-1)*math.tau/12 if walking else 0
    angle=direction*math.pi/4
    side=math.sin(angle);depth=math.cos(angle);back=depth<-.2
    rise=round(abs(math.sin(phase))*3) if walking else 0
    frame=Image.new('RGBA',(144,144));d=ImageDraw.Draw(frame)
    hip_y=83-rise
    swing=round(5*math.sin(phase)) if walking else 0
    cx=72
    # Burgundy mantle, with a raised hem that leaves both calves visible from behind.
    half=round(25-side*8)
    end=cx-round(side*25)+swing
    d.polygon([(cx-17,37),(cx+16,36),(end+half,95),(end+half-5,91),(end+4,98),(end-11,94),(end-half,100)],fill='#4f292b',outline=INK,width=2)
    for j in [-1,0,1]:
        d.polygon([(cx+j*10,47),(end+j*12-6,91),(end+j*12,96)],fill='#321e25')
    d.line([(end-half+2,96),(end-11,91),(end+3,94),(end+half-3,89)],fill='#af7242',width=2)
    legs=[]
    for sign in (-1,1):
        progress=((phase/math.tau)+(0 if sign==1 else .5))%1
        z=abs(4*progress-2)-1 if walking else 0
        lift=max(0,-math.sin(phase)*sign) if walking else 0
        off=sign*(12-8*side)
        hip=(cx+round(off*.72),hip_y-5)
        knee=(cx+round(off+side*(z*11+lift*8)),100-rise+round(depth*z*5-lift*6))
        ankle=(cx+round(off+side*z*21),127-round(lift*16)+round(depth*z*6))
        legs.append((ankle[1],hip,knee,ankle))
    for i,(_,hip,knee,ankle) in enumerate(sorted(legs)):
        boot(d,hip,knee,ankle,side,back,i==0)
    # Re-use only the fitted torso of the original armour. Blade, belt and pauldrons share a copper palette.
    torso=body.crop((0,23,128,75))
    box=torso.getbbox()
    center=(box[0]+box[2])//2
    if direction==0:center=58
    if direction==1:center=58
    if direction==2:center=60
    if direction==3:center=63
    torso=torso.crop((center-23,0,center+23,49))
    torso=torso.resize((44-round(10*side),52),0)
    frame.alpha_composite(torso,(cx-torso.width//2,31-rise))
    belt_y=76-rise
    d.rectangle((cx-17,belt_y,cx+15,belt_y+6),fill='#392522',outline=INK)
    d.rectangle((cx-3,belt_y+1,cx+3,belt_y+5),outline='#bc8752',width=2)
    if back:
        d.polygon([(53,39-rise),(88,37-rise),(end+half,94),(end+3,97),(end-half,99)],fill='#552e2e',outline=INK)
        for j in [-1,0,1]:
            d.polygon([(cx+j*9,45),(end+j*11-5,89),(end+j*11,94)],fill='#341e24')
        d.line([(end-half+1,95),(end+3,93),(end+half-2,91)],fill='#a86640',width=2)
    for sign in [1,-1]:
        sx=cx+sign*round(20-14*side)
        if sign==1 and side>.85:continue
        sy=42-rise
        hand=sx+round(sign*3-side*swing*sign*1.7)
        sy+=round(depth*sign*swing*.64)
        d.line((sx,sy,hand,70-rise),fill=INK,width=14)
        d.line((sx,sy,hand,70-rise),fill='#523b36',width=10)
        d.line((sx-3,sy,hand-3,70-rise),fill='#9a6948',width=2)
        for k in (9,14,21,25):
            x=round(sx+(hand-sx)*k/28)
            d.line((x-5,sy+k,x+5,sy+k-1),fill='#b58555' if k!=14 else '#705649',width=2)
        shoulder(d,sx,sy,sign)
        d.ellipse((hand-5,sy+24,hand+5,sy+34),fill='#513834',outline=INK,width=2)
        if sign==-1 and not back:
            x=hand;y=sy+30
            d.line((x-5,y-3,x+5,y+4),fill='#a47a4d',width=3)
            d.polygon([(x+5,y+2),(x+9,y+9),(x+43,y+25),(x+13,y+3)],fill='#605c5b',outline='#22212a')
            d.line((x+9,y+4,x+42,y+24),fill='#b3b0a3',width=2)
            d.line((x+5,y+10,x+12,y-3),fill='#cb9055',width=3)
    d.polygon([(cx-15,32-rise),(cx+14,31-rise),(cx+12,43-rise),(cx+1,47-rise),(cx-12,43-rise)],fill='#823a2a',outline=INK)
    d.line((cx-12,38-rise,cx+10,42-rise),fill='#c77042',width=2)
    if back:
        d.polygon([(cx-16,21-rise),(cx-9,7-rise),(cx+4,5-rise),(cx+15,13-rise),(cx+14,29-rise),(cx+5,41-rise),(cx-10,37-rise)],fill=HAIR[2],outline=INK)
        for j in range(8):
            x=cx-15+j*4
            y=10-rise+(j*7)%6
            d.polygon([(x,y+3),(x+5,y-4),(x+10,y+8),(x+7,y+6),(x+3,y+18)],fill=HAIR[2+j%2])
            d.line([(x,y+6),(x+5,y-2),(x+7,y+3)],fill=HAIR[4+j%2],width=2)
    else:
        frame.alpha_composite(face.resize((36,36),Image.Resampling.NEAREST),(cx-18+round(side*4),3-rise))
    return frame


def build_cast(art,dest,base_only):
    if base_only:
        faces=[p00_base.face(False),p00_base.face(True)]
    else:
        six=next(art.glob('CHARACTER/six-*/03_thorn*/128'))
        elie=next(art.glob('CHARACTER/dark-*/03*/Skill-Art'))
        faces=[head(Image.open(next(elie.glob(prefix+'*.png'))),kind) for prefix,kind in [('101','hero'),('069','keeper')]]
    sheet=Image.new('RGBA',(13*144,8*144))
    for row,dr in enumerate(['south','south-east','east','north-east','north']):
        body=p00_base.torso() if base_only else metal(Image.open(six/(dr+'.png')).convert('RGBA'))
        for index in range(13):
            pose=hero_frame(body,faces[0],row,index)
            sheet.alpha_composite(pose,(index*144,row*144))
            if 0<row<4:sheet.alpha_composite(ImageOps.mirror(pose),(index*144,(8-row)*144))
    sheet.save(dest/'traveller.png',optimize=True)
    if not base_only:base=next(art.glob('CHARACTER/dark-*/03*/Sprites/Pilgrim_Priest'))
    keeper=Image.new('RGBA',(3*144,144))
    for i,dr in enumerate(['south','south','north-east']):
        body=p00_base.robe() if base_only else Image.open(base/(dr+'.png')).convert('RGBA').resize((128,128),0)
        if i!=2:
            # Replace the staff with a smith's hammer and the priestly stole with a working apron.
            body.paste((0,0,0,0),(84,0,128,53))
            body.paste((0,0,0,0),(94,51,128,128))
            ink=ImageDraw.Draw(body)
            ink.polygon([(47,65),(70,67),(76,102),(50,104),(44,93)],fill='#66402f',outline=INK,width=2)
            ink.line((47,69,70,71),fill='#bb8454',width=2)
            ink.line((49,82,68,84),fill='#432c28',width=3)
            ink.line((88,64,95,89),fill='#895637',width=3)
            ink.rectangle((88,84,104,91),fill='#5e5b56',outline=INK,width=2)
            body.alpha_composite(faces[1].resize((49,49),0),(34,6))
        if i==2:body.paste((0,0,0,0),(0,0,38,43))
        if i==1:body=ImageOps.mirror(body)
        keeper.alpha_composite(body,(144*i+8,7))
    keeper.save(dest/'keeper.png',optimize=True)
    busts=Image.new('RGBA',(256,144))
    for i,face in enumerate(faces):
        plate=Image.new('RGBA',(128,144));d=ImageDraw.Draw(plate)
        d.polygon([(1,14),(14,1),(113,1),(126,14),(126,130),(113,142),(14,142),(1,130)],fill='#262027',outline='#b3885c',width=2)
        for radius in (55,48):
            d.ellipse((64-radius,70-radius,64+radius,70+radius),outline='#604036')
        body=(sheet if i==0 else keeper).crop((34,31,110,77)).resize((124,76),0)
        plate.alpha_composite(body,(2,63))
        plate.alpha_composite(face.resize((91,91),0),(18,5))
        busts.alpha_composite(plate,(128*i,0))
    busts.save(dest/'faces.png',optimize=True)
