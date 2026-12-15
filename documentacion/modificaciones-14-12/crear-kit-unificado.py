from pathlib import Path
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4
from reportlab.lib.colors import HexColor, Color
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import Paragraph
from reportlab.lib.styles import ParagraphStyle
ROOT=Path(__file__).resolve().parents[2]
SITE=ROOT/'version-1-autoasistida'
for name,file in [('Source','SourceSans3-normal-400.ttf'),('SourceBold','SourceSans3-normal-700.ttf'),('Lora','Lora-normal-400.ttf')]:
 pdfmetrics.registerFont(TTFont(name,str(SITE/'fonts'/file)))
OUT=SITE/'descargas/kit-de-herramientas-editable.pdf'
c=canvas.Canvas(str(OUT),pagesize=A4)
c.setTitle('Kit de Herramientas · De una idea a una decisión de diseño')
c.setAuthor('El poder de la metáfora')
c.setSubject('Guía unificada con campos de escritura rellenables')
W,H=A4
INK='#315b50';PLUM='#6e4665';CREAM='#fbfaf3'
colors=['#eee7d4','#dde8e4','#eadfe8','#e5eadc']
fields=[]
def text(s,x,y,w,font='Source',size=11,color=INK):
 st=ParagraphStyle('text',fontName=font,fontSize=size,leading=size*1.38,textColor=HexColor(color))
 p=Paragraph(s,st);_,h=p.wrap(w,H);p.drawOn(c,x,y-h);return y-h

def header(page,kicker,title,description=None):
 c.setFillColor(HexColor(CREAM));c.rect(0,0,W,H,fill=1,stroke=0)
 text('KIT DE HERRAMIENTAS',40,H-28,360,'SourceBold',11,PLUM)
 text('EL PODER DE LA METÁFORA',40,H-47,330,'Source',8.5)
 c.drawImage(str(Path(__file__).with_name('logos-extraidos-del-kit.png')),W-156,H-61,width=116,height=40,mask='auto')
 c.setStrokeColor(HexColor('#c9cebf'));c.setLineWidth(.6);c.line(40,H-78,W-40,H-78)
 y=text(kicker,40,H-94,W-80,'SourceBold',9,INK)
 y=text(title,40,y-9,W-80,'Lora',23,PLUM)
 if description:y=text(description,40,y-12,W-80,'Source',11)
 text('Podés escribir en los papeles y guardar tus respuestas en este PDF.',40,34,W-120,'Source',8,PLUM)
 text(f'{page} / 3',W-72,34,40,'SourceBold',9)
 return y-20

def paper(top,height,title,prompt,name,index):
 x=40;width=W-80;bg=colors[index%4];bottom=top-height
 # Sombra suave y borde de papel recortado: sin pinches.
 points=[(x,top),(x+width-2,top+1),(x+width,bottom+8),(x+width*.88,bottom+4),(x+width*.76,bottom+7),(x+width*.63,bottom+1),(x+width*.51,bottom+6),(x+width*.39,bottom+2),(x+width*.25,bottom+7),(x+width*.13,bottom+3),(x+1,bottom+7)]
 for offset,color in [(2,'#deddd3'),(0,bg)]:
  p=c.beginPath();p.moveTo(points[0][0]+offset,points[0][1]-offset)
  for a,b in points[1:]:p.lineTo(a+offset,b-offset)
  p.close();c.setFillColor(HexColor(color));c.drawPath(p,fill=1,stroke=0)
 y=text(title,x+16,top-13,width-32,'SourceBold',13,INK)
 y=text(prompt,x+16,y-5,width-32,'Lora',10.5,PLUM)
 field_top=y-10;field_bottom=bottom+20;field_height=field_top-field_bottom
 assert field_height>=33,(name,field_height)
 # Las líneas sutiles ayudan también si se imprime.
 c.setStrokeColor(HexColor('#aebbaa'));c.setLineWidth(.35)
 line=field_bottom+15
 while line<field_top-2:c.line(x+17,line,x+width-17,line);line+=19
 c.acroForm.textfield(name=name,tooltip=title+' — '+prompt,x=x+16,y=field_bottom,width=width-32,height=field_height,borderWidth=0,fillColor=HexColor(bg),textColor=HexColor('#263c30'),fontName='Helvetica',fontSize=11,fieldFlags='multiline',maxlen=0,forceBorder=False)
 fields.append(name)
 return bottom-15

intro='Esta guía es de uso personal y opcional. Elegí un contenido o una experiencia de aprendizaje que te interese explorar; no hace falta que ya estés diseñando un objeto de aprendizaje. Las preguntas te ayudarán a pensar qué necesitás organizar y qué podría aportar una metáfora. Completá los apartados que te resulten útiles para elaborarlo.'
y=header(1,'01 · EL PUNTO DE PARTIDA','De una idea a una decisión de diseño',intro)
y=paper(y,137,'El contenido o la experiencia','¿Qué te interesa abordar en un posible objeto de aprendizaje?','contenido_experiencia',0)
y=paper(y,137,'El aprendizaje que querés favorecer','¿Qué esperás que quien lo recorra comprenda o pueda hacer?','aprendizaje',1)
y=paper(y,137,'La necesidad de diseño','Para favorecer ese aprendizaje, ¿qué necesitás organizar, relacionar o hacer visible?','necesidad_diseno',2)
assert y>47,y
c.showPage()
y=header(2,'02 · EXPLORAR UNA POSIBILIDAD','¿Qué podría aportar una metáfora?','Pensá en una metáfora que pueda ayudarte con la necesidad que identificaste. Explorá estas preguntas; no hace falta tener respuestas definitivas.')
for i,(title,q,name) in enumerate([
 ('La relación','¿Qué pondrías en relación? ¿Qué te ayudaría a comprender esa relación?','metafora_relacion'),
 ('Su función','¿Ayudaría a nombrar, conectar contenidos, organizar un recorrido u orientar acciones?','metafora_funcion'),
 ('Su presencia en la experiencia','¿Cómo se expresaría en las consignas, los recursos, las acciones o la navegación?','metafora_presencia'),
 ('Sus límites','¿Qué ayudaría a comprender? ¿Qué podría confundir o dejar afuera?','metafora_limites')]):
 y=paper(y,128,title,q,name,i)
assert y>47,y
c.showPage()
y=header(3,'03 · ELEGIR Y REVISAR','Una decisión para ensayar','Volvé al aprendizaje que querés favorecer. Podés probar una metáfora o elegir otra organización si resulta más adecuada para tu propuesta.')
y=paper(y,155,'La decisión que querés ensayar','¿Qué metáfora u otra organización elegirías? ¿Por qué podría aportar a tu propuesta?','decision',0)
y=paper(y,155,'Dónde la pondrías a trabajar','¿Qué organizaría o conectaría? ¿Qué cambiaría en la experiencia de quien aprende?','puesta_en_practica',1)
y=paper(y,155,'Cómo revisarías su aporte','¿Qué observarías al probar la propuesta para reconocer si ayuda a comprender o a actuar?','revision_aporte',2)
text('La potencia de una metáfora está en lo que permite comprender y hacer allí donde se utiliza.',40,y-3,W-80,'Lora',10.5,PLUM)
c.showPage();c.save()
print(OUT)
print('Campos:',len(fields),fields)
