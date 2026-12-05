import sys
from PIL import Image, ImageDraw, ImageFont
# usage: make_icon.py out_dir letter bg_hex accent_hex label
out, letter, bg, acc, label = sys.argv[1:6]
def hx(h): h=h.lstrip('#'); return tuple(int(h[i:i+2],16) for i in (0,2,4))
bg, acc = hx(bg), hx(acc)
F="/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
def icon(size, pad=0.0, transparent=False):
    im = Image.new("RGBA",(size,size),(0,0,0,0) if transparent else bg+(255,))
    d = ImageDraw.Draw(im)
    s = size*(1-2*pad)
    c = size/2
    r = s*0.40
    d.ellipse([c-r,c-r,c+r,c+r], outline=acc+(255,), width=max(2,int(s*0.035)))
    f = ImageFont.truetype(F, int(s*0.42))
    bb = d.textbbox((0,0), letter, font=f)
    d.text((c-(bb[0]+bb[2])/2, c-(bb[1]+bb[3])/2), letter, font=f, fill=acc+(255,))
    return im
icon(1024).convert("RGB").save(f"{out}/icon-only.png")
icon(1024, pad=0.18, transparent=True).save(f"{out}/icon-foreground.png")
Image.new("RGB",(1024,1024),bg).save(f"{out}/icon-background.png")
sp = Image.new("RGB",(2732,2732),bg)
lg = icon(900, transparent=True)
sp.paste(lg,((2732-900)//2,(2732-900)//2-120),lg)
d = ImageDraw.Draw(sp); f = ImageFont.truetype(F, 110)
bb = d.textbbox((0,0),label,font=f)
d.text(((2732-(bb[2]-bb[0]))/2, 1366+380), label, font=f, fill=acc)
sp.save(f"{out}/splash.png"); sp.save(f"{out}/splash-dark.png")
# Play feature graphic 1024x500
fg = Image.new("RGB",(1024,500),bg); l2 = icon(360, transparent=True); fg.paste(l2,(60,70),l2)
d = ImageDraw.Draw(fg); d.text((460,190),label,font=ImageFont.truetype(F,64),fill=acc)
fg.save(f"{out}/play-feature-graphic.png")
