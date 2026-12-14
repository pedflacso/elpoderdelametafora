from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import Paragraph
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.colors import HexColor
from pathlib import Path
root=Path(__file__).resolve().parents[2]/'version-1-autoasistida'
for n,f in [('Lora','Lora-normal-400.ttf'),('Source','SourceSans3-normal-400.ttf'),('SourceBold','SourceSans3-normal-700.ttf')]:pdfmetrics.registerFont(TTFont(n,str(root/'fonts'/f)))
c=canvas.Canvas(str(root/'descargas/guia-metafora-tu-propuesta.pdf'),pagesize=A4);c.setTitle('¿Qué podría aportar una metáfora a tu propuesta?');c.setAuthor('El poder de la metáfora')
W,H=A4
style=ParagraphStyle('body',fontName='Source',fontSize=12,leading=17,textColor=HexColor('#315b50'))
def text(s,x,y,w,font='Source',size=12,color='#315b50'):
 st=ParagraphStyle('p',parent=style,fontName=font,fontSize=size,leading=size*1.4,textColor=HexColor(color));p=Paragraph(s,st);_,h=p.wrap(w,H);p.drawOn(c,x,y-h);return y-h
items=[('La relación','¿Qué pondrías en relación?<br/>¿Qué permite comprender esa asociación?','#f1ebd9'),('Su función','¿Ayuda a nombrar, organizar contenidos, hacer visible una relación u orientar lo que hace quien aprende?','#e0ece8'),('Su presencia en la experiencia','¿Cómo se expresaría en las consignas, los recursos, las acciones o la navegación?','#ece0e9'),('Sus límites','¿Qué ayuda a comprender?<br/>¿Qué podría confundir o dejar afuera?','#e7ecdf')]
for page in range(2):
 c.setFillColor(HexColor('#fbfaf3'));c.rect(0,0,W,H,fill=1,stroke=0)
 text('EL PODER DE LA METÁFORA · GUÍA PERSONAL',42,H-30,370,'SourceBold',10)
 c.drawImage(str(Path(__file__).with_name('logos-extraidos-del-kit.png')),W-166,H-47,width=124,height=43,mask='auto')
 y=text('¿Qué podría aportar una metáfora a tu propuesta?',42,H-63,510,'Lora',23,'#6e4665')
 y=text('Elegí un contenido o una experiencia de aprendizaje. Usá estas preguntas para explorar una posibilidad; no hace falta tener respuestas definitivas.',42,y-16,510)
 y-=26
 for i,(title,q,bg) in enumerate(items[page*2:page*2+2]):
  top=y;bottom=y-242;c.setFillColor(HexColor(bg));path=c.beginPath();path.moveTo(42,top)
  for x,dy in [(552,0),(552,-232),(492,-237),(430,-233),(359,-242),(278,-236),(199,-240),(120,-234),(42,-239)]:path.lineTo(x,top+dy)
  path.close();c.drawPath(path,fill=1,stroke=0)
  z=text(str(page*2+i+1)+' · '+title,58,top-17,478,'SourceBold',16)
  z=text(q,58,z-10,478,'Lora',12,'#6e4665')
  c.setStrokeColor(HexColor('#c0c8bd'));c.setLineWidth(.5)
  for line in range(3):c.line(58,bottom+35+line*27,536,bottom+35+line*27)
  y=bottom-20
 text('La potencia de una metáfora está en lo que permite comprender y hacer allí donde se utiliza.',42,62,470,'Source',10,'#6e4665')
 text(f'{page+1} / 2',520,30,50,'Source',9)
 c.showPage()
c.save()
