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

/* Tarjetones que se superponen dentro de cada etapa, sin mover la expedición. */
(()=>{
 const root=document.getElementById('crisalida'),visual=document.getElementById('concept-visual');if(!root||!visual)return;
 const phases=['Nombrar','Relacionar','Diseñar'],allCards=[];
 const meanings=[
  'Los trazos de la larva siguen siendo los mismos. La metáfora permite leerlos desde una relación nueva.',
  'La crisálida conserva las seis partes, pero las reúne de otra manera. La transformación está en las relaciones, no en agregar piezas.',
  'La forma reunida anticipa una experiencia. En la expedición, el río dará a las partes un recorrido y una tarea.'
 ];
 function card(stack,phase,title,nodes,meaning){const el=document.createElement('section');el.className='concept-stack-card concept-reading-plate';el.dataset.stackPhase=phase;el.dataset.drawingMeaning=meaning||meanings[phase];const label=document.createElement('p');label.className='concept-stack-label';label.textContent=phases[phase];const heading=document.createElement('h4');heading.className='concept-stack-title';heading.textContent=title;const body=document.createElement('div');body.className='concept-stack-body';body.append(...nodes);const reading=document.createElement('p');reading.className='concept-stack-drawing-reading';reading.textContent=meaning||meanings[phase];el.append(label,heading,body,reading);stack.append(el);allCards.push(el);return el;}
 const article=document.getElementById('traslado');if(article){const stack=document.createElement('div');stack.className='concept-card-stack';article.querySelector('.concept-sequence-heading').after(stack);
  const thinker=article.querySelector('.thinker-reading'),body=thinker?.querySelector('.thinker-reading-body'),paragraphs=body?[...body.querySelectorAll(':scope>p')]:[];
  if(paragraphs.length)card(stack,0,'Mirar una cosa a través de otra',paragraphs.slice(0,2));
  const example=body?.querySelector('.aristotle-example');if(example){const intro=example.querySelector(':scope>p'),pairs=example.querySelector('ul');card(stack,0,'Una semejanza entre relaciones',[intro,pairs].filter(Boolean),'Las etiquetas conservan la identidad de cada parte. La analogía invita a reconocer cómo se relacionan, además de mirar cada pieza por separado.');const rest=[...example.querySelectorAll(':scope>p')];if(rest.length)card(stack,0,'Qué permite ver esa asociación',rest.slice(0,2));const references=rest.slice(2).concat(paragraphs.slice(2));if(references.length)card(stack,0,'La referencia de esta analogía',references);}
  else if(paragraphs.length>2)card(stack,0,'Una relación con historia',paragraphs.slice(2));
  article.querySelectorAll('.metaphor-drawer').forEach((drawer,index)=>{const title=drawer.querySelector('.concept-plate-title')?.textContent||'Una metáfora puede ser…',texts=[...drawer.querySelectorAll('.drawer-content>p')],examples=[...drawer.querySelectorAll('.drawer-examples>div')];if(examples.length){const first=document.createElement('dl');first.className='drawer-examples';first.append(examples[0]);card(stack,0,title,texts.concat(first));examples.slice(1).forEach(example=>{const dl=document.createElement('dl');dl.className='drawer-examples';dl.append(example);card(stack,0,'Una imagen conocida, otra lectura',[dl],'La forma de la larva no se reemplaza por otra pieza: una asociación permite reconocer un aspecto que antes no habíamos destacado.');});}else if(texts.length)card(stack,0,title,texts);drawer.classList.remove('concept-reading-plate');drawer.classList.add('concept-stack-source');});
  thinker?.classList.remove('concept-reading-plate');thinker?.classList.add('concept-stack-source');article.querySelector('.metaphor-drawers')?.classList.add('concept-stack-source');
 }
 ['organizar','dar-forma'].forEach((id,j)=>{const article=document.getElementById(id),phase=j+1;if(!article)return;const stack=document.createElement('div');stack.className='concept-card-stack';article.querySelector('.concept-sequence-heading').after(stack);let paragraphs=[...article.querySelectorAll(':scope>p:not(.eyebrow)')];if(!paragraphs.length&&id==='dar-forma'){paragraphs=C.concepts[2].paragraphs.map(text=>{const p=document.createElement('p');p.textContent=text;return p;});const question=document.createElement('p');question.textContent=C.concepts[2].question;paragraphs.push(question);}
  const titles=phase===1?['Pensar desde otra experiencia','Hacer visibles las relaciones','Una pregunta para organizar']:['Darle un trabajo a la metáfora','Poner una posibilidad a prueba','Del diseño a la experiencia'];paragraphs.forEach((p,i)=>card(stack,phase,titles[i]||phases[phase],[p]));article.querySelector(':scope>.concept-title')?.classList.add('concept-stack-source');});
 root.querySelectorAll('.concept-stack-source .concept-reading-plate').forEach(el=>el.classList.remove('concept-reading-plate'));
 document.querySelectorAll('.concept-card-stack').forEach(stack=>{const cards=[...stack.children];cards.forEach((el,i)=>{el.style.setProperty('--phase-card-index',String(i));el.querySelector('.concept-stack-label').textContent=phases[Number(el.dataset.stackPhase)]+' · '+(i+1)+' de '+cards.length;});});
 const companion=document.createElement('aside');companion.className='concept-stack-meaning';companion.setAttribute('aria-label','Qué añade el dibujo');const planner=document.createElement('span');planner.className='concept-stack-planner';planner.setAttribute('aria-hidden','true');const copy=document.createElement('div'),label=document.createElement('strong'),text=document.createElement('p');label.textContent='Qué cuenta el dibujo';copy.append(label,text);companion.append(planner,copy);visual.append(companion);
 let current=null,queued=false;
 function update(){queued=false;const middle=Math.min(innerHeight*.48,450),candidates=allCards.filter(c=>{const r=c.getBoundingClientRect();return r.bottom>155&&r.top<innerHeight*.8});const active=[...candidates].reverse().find(c=>c.getBoundingClientRect().top<=middle)||candidates[0];if(!active)return;const phase=Number(active.dataset.stackPhase);if(active!==current){current=active;allCards.forEach(c=>c.classList.toggle('stack-active',c===active));root.dataset.stackPhase=String(phase);text.textContent=active.dataset.drawingMeaning;planner.style.backgroundPosition=[0,50,100][phase]+'% 0';companion.dataset.phase=phase;}
  const r=active.getBoundingClientRect(),amount=Math.max(-1,Math.min(1,(middle-r.top)/Math.max(1,r.height)));visual.style.setProperty('--stack-drift',(amount*7).toFixed(2)+'px');}
 function schedule(){if(!queued){queued=true;requestAnimationFrame(update);}}
 function resize(){allCards.forEach((c,i)=>{c.style.setProperty('--stack-order',String(i));if(!root.classList.contains('laminas-crisalida'))c.classList.toggle('stack-card-tall',c.scrollHeight>innerHeight-235);});schedule();}
 addEventListener('scroll',schedule,{passive:true});addEventListener('resize',resize);new ResizeObserver(resize).observe(root);resize();
})();

/* Capas de ancho completo: dibujo y lectura alternan dentro de una misma pantalla. */
(()=>{
 const root=document.getElementById('crisalida');if(!root)return;root.classList.add('concept-full-width-layers');
 const cards=[...root.querySelectorAll('.concept-stack-card')],names=C.components.map(item=>item.name);
 cards.forEach((card,i)=>{
  card.classList.add('concept-full-layer');card.dataset.layerSide=i%2?'right':'left';
  const copy=document.createElement('div');copy.className='concept-layer-copy';const label=card.querySelector('.concept-stack-label'),heading=card.querySelector('.concept-stack-title'),body=card.querySelector('.concept-stack-body');copy.append(label,heading,body);
  const drawing=document.createElement('figure');drawing.className='concept-layer-art';drawing.setAttribute('aria-hidden','true');
  const phase=Number(card.dataset.stackPhase),image=document.createElement('img');image.src=C.inkArt[phase===0?'larva':'crisalida'].src;image.alt='';image.className='concept-layer-organism';
  const ns='http://www.w3.org/2000/svg',threads=document.createElementNS(ns,'svg');threads.setAttribute('viewBox','0 0 600 450');threads.setAttribute('preserveAspectRatio','none');threads.classList.add('concept-layer-threads');
  names.forEach((name,n)=>{const right=n%2===1,y=[80,225,365][Math.floor(n/2)],path=document.createElementNS(ns,'path');path.setAttribute('d',`M${right?510:90} ${y} Q${right?410:190} ${y} ${right?365:235} ${180+n*16}`);threads.append(path);const word=document.createElement('span');word.className='concept-layer-part part-'+n;word.textContent=name;drawing.append(word);});drawing.prepend(image,threads);
  const reading=card.querySelector('.concept-stack-drawing-reading');reading.classList.add('concept-layer-caption');card.prepend(drawing,copy);
 });
 let queued=false;const reduced=matchMedia('(prefers-reduced-motion:reduce)');
 function update(){queued=false;cards.forEach(card=>{const r=card.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const progress=Math.max(-1,Math.min(1,(innerHeight*.55-r.top)/Math.max(1,r.height))),direction=card.dataset.layerSide==='left'?1:-1;card.style.setProperty('--layer-shift',reduced.matches?'0px':(progress*direction*18).toFixed(2)+'px');card.style.setProperty('--copy-shift',reduced.matches?'0px':(-progress*direction*5).toFixed(2)+'px');});}
 function schedule(){if(!queued){queued=true;requestAnimationFrame(update);}}addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);reduced.addEventListener('change',schedule);update();
})();
