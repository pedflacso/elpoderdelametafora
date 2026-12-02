/* Mejoras editoriales y visuales acordadas el 2 de diciembre. */
(()=>{
 'use strict';
 const main=document.getElementById('main');if(!main)return;
 const reduced=()=>matchMedia('(prefers-reduced-motion:reduce)').matches||document.body.classList.contains('no-motion');
 // Conservar la estructura original de Crisálida y el río; leer en placas sucesivas.
 const root=document.getElementById('crisalida');
 if(root){
  const phases=['Nombrar','Relacionar','Diseñar'];
  ['traslado','organizar','dar-forma'].forEach((id,i)=>{const article=document.getElementById(id);if(!article)return;article.classList.add('concept-visible-sequence');const heading=document.createElement('header');heading.className='concept-sequence-heading';const count=document.createElement('p');count.className='eyebrow';count.textContent=(i+1)+' de 3 · Crisálida';const title=document.createElement('h3');title.textContent=phases[i];const drawing=document.createElement('span');drawing.className='concept-sequence-planner';drawing.setAttribute('aria-hidden','true');drawing.style.backgroundPosition=[0,50,100][i]+'% 0';heading.append(drawing,count,title);article.prepend(heading);
   article.querySelectorAll('details.thinker-reading,details.metaphor-drawer,details.language-examples').forEach(detail=>{const plate=document.createElement('section');plate.className=detail.className+' concept-reading-plate';if(detail.id)plate.id=detail.id;const summary=detail.querySelector(':scope>summary');if(summary){const label=document.createElement('h4');label.className='concept-plate-title';label.textContent=(summary.querySelector('.drawer-label,.thinker-label')||summary).textContent.trim();plate.append(label);summary.remove();}plate.append(...detail.childNodes);detail.replaceWith(plate);});
   article.querySelectorAll(':scope>p:not(.eyebrow),.thinker-reading-body>p,.drawer-content>p').forEach(paragraph=>paragraph.classList.add('concept-text-plate'));
  });
 }
 // Eclosión conserva su nombre y desprende la presentación desde un hilo del ala.
 const chapter=document.getElementById('caso'),oldScene=chapter?.querySelector('.layer-case-scene'),visual=oldScene?.querySelector('.layer-case-visual'),intro=oldScene?.querySelector('.case-introduction [data-stage="intro"]');
 if(chapter){const label=document.createElement('p');label.className='eyebrow eclosion-phase-label';label.textContent='Eclosión';chapter.querySelector('#case-title').before(label);}
 if(oldScene&&visual&&intro){
  const opening=document.createElement('section');opening.className='case-thread-opening';opening.setAttribute('aria-label','El ala abre la presentación del caso');const paper=document.createElement('div');paper.className='case-thread-paper';paper.append(intro);opening.append(visual,paper);oldScene.prepend(opening);
  const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),path=document.createElementNS(ns,'path');svg.classList.add('case-opening-thread');svg.setAttribute('aria-hidden','true');path.setAttribute('pathLength','1');svg.append(path);opening.prepend(svg);
  let queued=false;function update(){queued=false;const r=opening.getBoundingClientRect(),a=visual.getBoundingClientRect(),b=paper.getBoundingClientRect();svg.setAttribute('viewBox','0 0 '+r.width+' '+r.height);const mobile=innerWidth<=800,ox=a.left-r.left+a.width*.64,oy=a.top-r.top+a.height*.62,ex=mobile?b.left-r.left+b.width*.45:b.left-r.left+4,ey=b.top-r.top+(mobile?0:80);path.setAttribute('d',`M${ox} ${oy} C${ox+60} ${oy+70} ${ex-60} ${ey-50} ${ex} ${ey}`);const p=reduced()?1:Math.max(0,Math.min(1,(innerHeight*.85-r.top)/(innerHeight*.6)));path.style.strokeDashoffset=String(1-p);paper.style.setProperty('--case-intro-reveal',String(.55+p*.45));}
  function schedule(){if(!queued){queued=true;requestAnimationFrame(update);}}addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);new ResizeObserver(schedule).observe(opening);update();
 }
 // Dibujo y texto del acceso se seleccionan por clase, no por posición entre íconos.
 const preview=document.querySelector('.case-scenario-preview');if(preview){const text=[...preview.children].find(el=>el.querySelector('strong'));text?.classList.add('case-preview-copy');}
 // Evitar repetir el acceso al caso una vez terminado y reservar el final a las referencias.
 document.querySelectorAll('#reencuentro>button[data-case-open],#cierre>.anchors').forEach(el=>el.remove());
 const comparison=document.getElementById('comparison');const translation=[...document.querySelectorAll('#reencuentro>p')].find(el=>el.textContent.startsWith('Traducir una metáfora'));translation?.classList.add('translation-key-idea');
 const contributions=document.querySelector('.butterfly-contributions');if(contributions){contributions.classList.add('metaphor-contributions-scheme');const title=contributions.querySelector('h3');title.textContent='¿Qué puede aportar una metáfora a un OA?';contributions.querySelector('ul')?.remove();const cards=document.createElement('div');cards.className='metaphor-contribution-cards';const groups=[['Organiza el recorrido','Organizar un recorrido.','Construir una lógica de exploración o progresión.'],['Conecta los componentes','Hacer visible una relación.','Articular contenidos, recursos y actividades.'],['Guía la acción','Orientar acciones.','Dar sentido a orientaciones y retroalimentación.']];groups.forEach(([heading,...texts])=>{const card=document.createElement('article'),h=document.createElement('h4');h.textContent=heading;card.append(h);texts.forEach(text=>{const p=document.createElement('p');p.textContent=text;card.append(p);});cards.append(card);});title.after(cards);contributions.querySelector(':scope>p')?.classList.add('metaphor-contribution-caution');}
})();
