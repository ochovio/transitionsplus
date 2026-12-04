import os, base64, subprocess, json, shutil
from icons import A,B,C,IND,COR,AMB,INK,PAP
D=os.environ.get("DIR","B"); ICON={"A":A,"B":B,"C":C}[D]()
OUT="out"; shutil.rmtree(OUT,ignore_errors=True)
for d in ["icono","logo","ficha/es","ficha/en","guia"]: os.makedirs(f"{OUT}/{d}")
def render(html,png,w,h,scale=1):
    open("_t.html","w").write(html); subprocess.run(["node","render.js","_t.html",png,str(w),str(h),str(scale)],check=True)
FONT="font-family:Inter;"
def page(body,css="",bg="transparent"):
    return f'<!DOCTYPE html><html><head><meta charset="utf-8"><style>*{{box-sizing:border-box}}html,body{{margin:0;background:{bg};{FONT}color:{INK}}}svg{{display:block;width:100%;height:100%}}{css}</style></head><body>{body}</body></html>'
square_icon=ICON.replace('rx="34"','rx="0"',1)
# ---- icons
open(f"{OUT}/icono/icono.svg","w").write(ICON)
for z in (36,64,144,512):
    render(page(f'<div style="width:{z}px;height:{z}px">{ICON}</div>'),f"{OUT}/icono/icono-{z}.png",z,z)
    render(page(f'<div style="width:{z}px;height:{z}px">{square_icon}</div>'),f"{OUT}/icono/icono-cuadrado-{z}.png",z,z)
# ---- logo lockups
def lockup(dark):
    col="#fff" if dark else INK; plus="#9EA2FF" if dark else IND
    inner=ICON.replace('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 144 144">','').replace('</svg>','')
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 144"><g>{inner}</g>
<text x="176" y="100" font-family="Inter Display, Inter, sans-serif" font-weight="800" font-size="76" letter-spacing="-1.5" fill="{col}">Transitions<tspan fill="{plus}">Plus+</tspan></text></svg>'''
for name,dark in (("claro",False),("oscuro",True)):
    s=lockup(dark); open(f"{OUT}/logo/logo-horizontal-{name}.svg","w").write(s)
    render(page(f'<div style="width:760px;height:144px">{s}</div>'),f"{OUT}/logo/logo-horizontal-{name}.png",760,144,2)
img=lambda p:"data:image/png;base64,"+base64.b64encode(open(p,"rb").read()).decode()

# ---- transition tiles
def tile(kind):
    a=f'<rect width="160" height="90" fill="{IND}"/><text x="80" y="58" text-anchor="middle" font-size="34" font-weight="800" fill="#fff" font-family="Inter">A</text>'
    gb=f'<linearGradient id="g{kind}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{COR}"/><stop offset="1" stop-color="{AMB}"/></linearGradient>'
    b=lambda extra="":f'<g {extra}><rect width="160" height="90" fill="url(#g{kind})"/><text x="80" y="58" text-anchor="middle" font-size="34" font-weight="800" fill="#fff" font-family="Inter">B</text></g>'
    defs=f'<defs>{gb}<clipPath id="c{kind}"><rect width="160" height="90"/></clipPath><filter id="f{kind}"><feGaussianBlur stdDeviation="3.5"/></filter></defs>'
    body={
     "crossfade":a+b('opacity=".5"'),
     "dip":a+'<rect width="160" height="90" fill="#000" opacity=".82"/>',
     "flash":b()+'<rect width="160" height="90" fill="#fff" opacity=".8"/>',
     "wipe":a+f'<g clip-path="url(#w{kind})">'+b()+f'</g><defs><clipPath id="w{kind}"><path d="M70 0H160V90H40Z"/></clipPath></defs><path d="M70 0L40 90" stroke="#fff" stroke-width="3" opacity=".6"/>',
     "push":f'<g transform="translate(-100 0)">{a}</g>'+b('transform="translate(60 0)"'),
     "slide":f'<g transform="translate(0 -40)">{a}</g>'+b('transform="translate(0 50)"'),
     "zoom":a+b('transform="translate(40 22.5) scale(.5)"'),
     "iris":a+f'<g clip-path="url(#i{kind})">'+b()+f'</g><defs><clipPath id="i{kind}"><circle cx="80" cy="45" r="32"/></clipPath></defs>',
     "blur":f'<g filter="url(#f{kind})">'+a+b('opacity=".5"')+'</g>',
     "spin":'<rect width="160" height="90" fill="#000"/>'+b('transform="rotate(-14 80 45) scale(1.05)" transform-origin="80 45"'),
     "blinds":a+"".join(f'<g clip-path="url(#bl{kind}{i})">{b()}</g><defs><clipPath id="bl{kind}{i}"><rect x="{i*20}" width="11" height="90"/></clipPath></defs>' for i in range(8)),
     "glitch":b()+f'<rect y="18" width="160" height="7" fill="{IND}" transform="translate(-14 0)"/><rect y="50" width="160" height="4" fill="#3ff" opacity=".8"/><rect y="64" width="160" height="9" fill="{IND}" transform="translate(18 0)"/><rect y="32" width="160" height="3" fill="#fff" opacity=".7"/>',
    }[kind]
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 90">{defs}<g clip-path="url(#c{kind})">{body}</g></svg>'
KINDS=["crossfade","dip","flash","wipe","push","slide","zoom","iris","blur","spin","blinds","glitch"]
T={"es":dict(tag="Transiciones profesionales entre dos clips, en segundos.",
  b1="12 transiciones", b2="Audio cruzado", b3="Video completo o solo la transición",
  names=["Fundido cruzado","Fundido a negro","Destello blanco","Barrido suave","Empujar","Deslizar arriba","Zoom","Círculo","Desenfoque","Giro rápido","Persianas","Glitch"],
  t2="12 transiciones listas para usar", s2="Elige una, ajusta la duración de 0,2 a 3 s y listo.",
  t3="Así de simple", steps=[("Elige tus clips","Sube el clip A (sale) y el clip B (entra)."),("Escoge la transición","Una de 12 estilos, con la duración que quieras."),("Crea e inserta","El video se genera en tu navegador y se agrega a tu diseño.")]),
 "en":dict(tag="Pro transitions between two clips, in seconds.",
  b1="12 transitions", b2="Audio crossfade", b3="Full video or transition only",
  names=["Crossfade","Dip to black","White flash","Soft wipe","Push","Slide up","Zoom","Iris","Blur","Quick spin","Blinds","Glitch"],
  t2="12 ready-to-use transitions", s2="Pick one, set the duration from 0.2 to 3 s, done.",
  t3="That simple", steps=[("Pick your clips","Upload clip A (out) and clip B (in)."),("Choose a transition","One of 12 styles, at the length you want."),("Create and insert","The video renders in your browser and lands in your design.")])}
W,H=1360,800
base_css=f'''.s{{width:{W}px;height:{H}px;position:relative;overflow:hidden;background:{INK};color:#fff}}
.glow{{position:absolute;border-radius:50%;filter:blur(90px);opacity:.55}}
h1{{font-family:'Inter Display';font-weight:800;letter-spacing:-.02em;margin:0}}
.panel{{position:absolute;background:#fff;border-radius:22px;box-shadow:0 30px 80px #0008;overflow:hidden}}
.panel img{{display:block;width:100%}}.panel{{padding-top:18px}}'''
glows=f'<div class="glow" style="width:520px;height:520px;background:{IND};left:-120px;top:-160px"></div><div class="glow" style="width:460px;height:460px;background:{COR};right:-80px;bottom:-200px"></div>'
for lang,t in T.items():
    PANEL=img(f"panel-crop-{lang}.png")
    logo=lockup(True)
    s1=f'''<div class="s">{glows}<div style="position:absolute;left:90px;top:200px;width:640px">
<div style="width:620px;height:117px">{logo}</div>
<p style="font-size:34px;line-height:1.3;margin:36px 0 40px;color:#E4E5FF;font-weight:500">{t["tag"]}</p>
<div style="display:flex;gap:12px;flex-wrap:wrap">{"".join(f'<span style="padding:10px 18px;border-radius:30px;background:#ffffff14;border:1px solid #ffffff30;font-size:19px;font-weight:600">{x}</span>' for x in (t["b1"],t["b2"],t["b3"]))}</div></div>
<div class="panel" style="left:830px;top:90px;width:420px;transform:rotate(2deg)"><img src="{PANEL}"></div></div>'''
    render(page(s1,base_css),f"{OUT}/ficha/{lang}/1-portada.png",W,H)
    tiles="".join(f'<div style="text-align:center"><div style="border-radius:12px;overflow:hidden;height:135px">{tile(k)}</div><div style="margin-top:10px;font-size:19px;font-weight:600">{n}</div></div>' for k,n in zip(KINDS,t["names"]))
    s2=f'''<div class="s">{glows}<div style="position:absolute;left:0;right:0;top:56px;text-align:center"><h1 style="font-size:52px">{t["t2"]}</h1>
<p style="font-size:24px;color:#C9CBF5;margin:12px 0 0">{t["s2"]}</p></div>
<div style="position:absolute;left:110px;right:110px;top:250px;display:grid;grid-template-columns:repeat(6,1fr);gap:34px 22px">{tiles}</div></div>'''
    render(page(s2,base_css),f"{OUT}/ficha/{lang}/2-transiciones.png",W,H)
    steps="".join(f'<div style="display:flex;gap:22px;margin-bottom:46px"><div style="flex:none;width:58px;height:58px;border-radius:50%;background:linear-gradient(135deg,{COR},{AMB});display:grid;place-items:center;font-size:28px;font-weight:800">{i+1}</div><div><div style="font-size:30px;font-weight:700;margin-bottom:6px">{a}</div><div style="font-size:21px;color:#C9CBF5;line-height:1.35">{b}</div></div></div>' for i,(a,b) in enumerate(t["steps"]))
    s3=f'''<div class="s">{glows}<div style="position:absolute;left:100px;top:110px;width:640px"><h1 style="font-size:56px;margin-bottom:56px">{t["t3"]}</h1>{steps}</div>
<div class="panel" style="left:840px;top:70px;width:420px"><img src="{PANEL}"></div></div>'''
    render(page(s3,base_css),f"{OUT}/ficha/{lang}/3-como-funciona.png",W,H)
print("done")
# ---- brand guide
pal=[("Índigo",IND,"Color principal, botones, acentos","#fff"),("Coral",COR,"Energía, inicio del degradado B","#fff"),("Ámbar",AMB,"Final del degradado, detalles","#14152B"),("Tinta",INK,"Texto y fondos oscuros","#fff"),("Papel",PAP,"Fondos claros","#14152B")]
sw="".join(f'<div style="flex:1;border-radius:16px;overflow:hidden;background:#fff;box-shadow:0 1px 6px #0001"><div style="height:110px;background:{h};color:{tc};padding:14px;font-weight:700">{n}</div><div style="padding:12px 14px;font-size:14px"><b style="font-family:JetBrains Mono">{h}</b><br><span style="color:#666">{u}</span></div></div>' for n,h,u,tc in pal)
g=f'''<div style="width:1400px;padding:56px;background:{PAP}">
<h1 style="font-family:'Inter Display';font-weight:800;font-size:44px;margin:0">Guía de marca · TransitionsPlus+</h1>
<p style="color:#555;font-size:18px;margin:8px 0 40px">Logo, colores y tipografía para la ficha pública y el panel del add-on.</p>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:24px">
<div style="background:#fff;border-radius:20px;padding:44px"><div style="width:520px;height:98px">{lockup(False)}</div></div>
<div style="background:{INK};border-radius:20px;padding:44px"><div style="width:520px;height:98px">{lockup(True)}</div></div></div>
<h2 style="font-size:22px;margin:44px 0 16px">Ícono · 36, 64 y 144 px</h2>
<div style="display:flex;gap:28px;align-items:flex-end">{"".join(f'<div style="width:{z}px;height:{z}px">{ICON}</div>' for z in (144,64,36))}
<div style="margin-left:40px;font-size:16px;color:#444;line-height:1.6;max-width:720px">El barrido diagonal representa la transición: un color (clip A) pasa a otro (clip B). El + blanco es el sello de “Plus+”. Usa siempre el ícono completo; no cambies sus colores, no lo rotes y deja un margen libre de al menos ¼ de su ancho alrededor.</div></div>
<h2 style="font-size:22px;margin:44px 0 16px">Colores</h2><div style="display:flex;gap:18px">{sw}</div>
<p style="font-size:15px;color:#555;margin:14px 0 0">Degradado de marca: Índigo → Coral → Ámbar, en diagonal (arriba izquierda a abajo derecha).</p>
<h2 style="font-size:22px;margin:44px 0 16px">Tipografía</h2>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:24px">
<div style="background:#fff;border-radius:20px;padding:30px"><div style="font-family:'Inter Display';font-weight:800;font-size:46px;letter-spacing:-.02em">Inter Display</div><div style="color:#666;margin-top:8px">ExtraBold 800 · logo, títulos de la ficha</div></div>
<div style="background:#fff;border-radius:20px;padding:30px"><div style="font-family:Inter;font-weight:500;font-size:40px">Inter</div><div style="color:#666;margin-top:8px">Regular 400 a Bold 700 · textos. Gratis (licencia OFL). Dentro del panel se mantiene adobe-clean, la fuente de Express.</div></div></div></div>'''
render(page(g,bg=PAP),f"{OUT}/guia/guia-de-marca.png",1400,1190,1)

# ---- publisher logo 250x250
render(page(f'<div style="width:250px;height:250px;background:{INK};display:grid;place-items:center"><div style="width:150px;height:150px">{ICON}</div></div>'),f"{OUT}/icono/logo-publicador-250.png",250,250)
