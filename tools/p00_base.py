"""Original artwork for a checkout that has no local asset collection."""
from PIL import Image, ImageDraw


def face(hood):
    image=Image.new('RGBA',(80,80))
    d=ImageDraw.Draw(image)
    if hood:
        d.polygon([(1,54),(13,21),(32,4),(45,4),(65,22),(79,57),(64,74),(15,71)],fill='#372c32',outline='#130f19',width=3)
        d.line([(10,56),(25,25),(40,17),(60,28),(71,60)],fill='#bd8846',width=5)
    d.polygon([(21,27),(58,23),(64,51),(52,70),(37,73),(20,57)],fill='#c87b50',outline='#27191c',width=3)
    d.polygon([(29,37),(52,30),(60,50),(49,66),(36,67),(26,54)],fill='#edab72')
    for x in [30,51]:
        d.line((x-6,40,x+6,42),fill='#3f2320',width=4)
        d.rectangle((x-3,45,x+3,50),fill='#321d21')
        d.point((x-1,45),fill='#fff4b1')
    if hood:
        d.polygon([(18,44),(28,55),(42,51),(56,55),(65,45),(59,68),(45,78),(26,68)],fill='#513c38')
        d.line((33,59,50,59),fill='#271b21',width=2)
    else:
        d.polygon([(5,42),(16,23),(10,20),(38,10),(30,2),(61,12),(76,32),(64,29),(56,46),(51,26),(23,44),(27,33),(9,54)],fill='#6c3420',outline='#231720',width=3)
        d.line([(18,27),(44,14),(60,19)],fill='#ba6a34',width=4)
        d.line((38,59,49,58),fill='#7b3830',width=2)
    return image


def torso():
    image=Image.new('RGBA',(128,128))
    d=ImageDraw.Draw(image)
    d.polygon([(38,28),(80,28),(74,76),(42,76)],fill='#463736',outline='#24191b',width=3)
    for y in range(35,68,8):
        d.line([(39,y),(58,y+7),(80,y)],fill='#aa7140',width=2)
    return image


def robe():
    image=Image.new('RGBA',(128,128))
    d=ImageDraw.Draw(image)
    d.polygon([(45,35),(75,35),(96,118),(18,118)],fill='#362931',outline='#1a141c',width=3)
    for x in [37,79]:
        d.ellipse((x-12,40,x+13,67),fill='#865f43',outline='#281a20',width=3)
        d.rectangle((x-5,61,x+6,83),fill='#67483e')
    d.line((21,111,92,111),fill='#b87a4b',width=3)
    return image


def fixture(im,name,x,y):
    d=ImageDraw.Draw(im)
    if name=='Furnace and Sawmill':
        d.polygon([(x-24,y),(x-23,y-39),(x-13,y-55),(x+13,y-55),(x+23,y-39),(x+26,y)],fill='#403741',outline='#28232d',width=2)
        for k in range(8):
            d.line((x-18,y-5-k*6,x+18,y-5-k*6),fill='#765a50')
        d.ellipse((x-11,y-33,x+11,y-13),fill='#281f22')
    elif name=='Workbench':
        d.rectangle((x-16,y-17,x+16,y-14),fill='#83583e')
        for k in [-13,10]:d.rectangle((x+k,y-14,x+k+3,y),fill='#453331')
    elif name=='Small Tent':
        d.polygon([(x-46,y),(x,y-48),(x+46,y)],fill='#465565',outline='#15252e',width=2)
        d.polygon([(x-20,y),(x,y-38),(x+5,y)],fill='#1c262e')
    elif name in ('Tree1','Large Pine Tree','Birch1'):
        d.rectangle((x-3,y-70,x+3,y),fill='#302b31')
        for i in range(5):
            w=16+6*i;h=y-132+i*20
            d.polygon([(x-w,h+40),(x,h-9),(x+w,h+40)],fill='#263a3a' if i%2 else '#2c4041')
    elif name=='Angel Statue':
        d.rectangle((x-4,y-40,x+4,y),fill='#59605a')
        d.polygon([(x-10,y-38),(x,y-46),(x+10,y-38)],fill='#6e6a62')
