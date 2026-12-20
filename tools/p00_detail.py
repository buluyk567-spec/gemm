"""Site-specific pixel details and portrait compositions used by bake_p00."""
import math
from PIL import Image, ImageDraw, ImageOps, ImageEnhance

def road_details(im, night, rng, sprite, palette):
    d=ImageDraw.Draw(im)
    # Irregular verges and patches of earth interrupt the surviving paving stones.
    for i in range(180):
        x=rng.randrange(im.width);y=rng.choice([rng.randint(171,185),rng.randint(221,247)])
        w=rng.randint(4,28);h=rng.randint(1,4)
        col=rng.choice(['#383e3d','#46473d','#48483f','#565042']) if not night else rng.choice(['#293739','#303c3e','#2e3b42'])
        d.polygon([(x,y),(x+4,y-h),(x+w,y-h+1),(x+w-5,y+1),(x+2,y+2)],fill=col)
        for j in range(w//4):d.line((x+j*4,y,x+j*4+1,y-rng.randint(1,4)),fill='#555b49' if not night else '#394b48')
    for i in range(85):
        x=rng.randrange(im.width);y=rng.randrange(184,238);sz=rng.choice([1,2,3,4])
        d.line((x,y,x+sz,y),fill='#353c40' if not night else '#29363c');d.line((x+1,y-1,x+sz,y-1),fill='#736858' if not night else '#4f5759')
    for x in ([64,362,482,799,952] if not night else [80,529]):
        for k in range(9):
            xx=x+rng.randint(-15,15);yy=rng.randint(166,178)
            d.line((xx,yy,xx+1,yy-6),fill='#5d604b')
            d.point((xx+1,yy-6),fill='#a19066' if not night else '#657a7d')
    if night:
        # A tethered tarp, folded packs and loose firewood at the single traveller's camp.
        for x in (168,221):d.line((x,174,x+(-14 if x==168 else 16),190),fill='#7c7565')
        for i in range(8):
            x=310+i%4*4;y=191-i//4*3
            d.line((x,y,x+8,y-3),fill='#715341',width=2);d.point((x+8,y-3),fill='#a18562')
        return
    # Remains of the old toll arch. The broken twin pier still marks the original gate.
    for start,height in [(324,52),(378,23),(801,31)]:
        for row in range(height//5):
            for j in range(3):
                x=start+j*5+(row%2);y=172-row*5
                d.rectangle((x,y-4,x+4,y),fill=rng.choice(['#55575b','#625f60','#51565a','#616362']))
                d.line((x,y-4,x+3,y-4),fill='#818079')
        d.rectangle((start-3,172-height//5*5,start+18,175-height//5*5),fill='#777471')
    for i in range(7):
        x=330+i*3;y=120-i if i<5 else 115
        d.polygon([(x,y),(x+4,y-1),(x+5,y+4),(x+1,y+5)],fill='#6e6b69')
    # A stretched red votive with three frayed tails.
    d.line((331,121,353,124),fill='#967d66');d.polygon([(343,123),(352,124),(351,142),(348,138),(347,146),(344,141)],fill='#894f4b')
    d.line((346,124,346,138),fill='#ae6760')
    # The forge interior is enclosed with smoked plaster, a cross-braced door and hanging tools.
    d.rectangle((665,127,688,176),fill='#2a2a30')
    for x in range(667,688,4):d.line((x,130,x,174),fill='#554741',width=2)
    d.line((667,134,686,151),fill='#72604e',width=2);d.line((667,157,686,172),fill='#72604e',width=2)
    d.rectangle((678,148,682,150),fill='#b39264')
    for x,h in [(574,7),(579,10),(584,6)]:
        d.line((x,143,x,143+h),fill='#aa957a');d.line((x,143+h,x+2,143+h+2),fill='#706d68')
    # Cart wheel tracks curve off the paved road; the empty cart is left at the furnace.
    for k in range(2):
        for j in range(75):
            x=490+j*2;y=216+k*9-int(21*(j/75)**2)
            if rng.random()>.27:d.line((x,y,x+2,y),fill='#4b423d')
    for i in range(2):
        x=517+23*i
        d.ellipse((x-6,181,x+6,193),outline='#312e31',width=2)
        for dx,dy in [(5,0),(3,4),(-3,4),(0,5)]:d.line((x-dx,187-dy,x+dx,187+dy),fill='#8a7354')
    d.polygon([(508,169),(549,172),(545,182),(513,180)],fill='#614c3d')
    for i in range(3):d.line((511,170+i*3,546,173+i*3),fill='#9c7854')
    d.line((544,179,558,185),fill='#997956',width=2)
