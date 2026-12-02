/* Ajustes editoriales de la reunión de noviembre: una lectura continua y un cuaderno. */
(()=>{
 'use strict';
 const main=document.getElementById('main');if(!main)return;
 const introduction=document.querySelector('.entry-notebook');
 if(introduction){
  const section=document.createElement('section');section.className='notebook-introduction';section.setAttribute('aria-labelledby','cuaderno-presentacion-title');
  const cover=document.createElement('button');cover.type='button';cover.className='notebook-cover-action';cover.dataset.notePage='ideas';cover.setAttribute('aria-haspopup','dialog');cover.setAttribute('aria-controls','my-notes');
  cover.append(...introduction.querySelector('summary').childNodes);
  cover.querySelector('.cover-prompt').textContent='Abrir mi cuaderno';
  const hand=document.createElement('img');hand.src='imagenes/scrap/mano-escritura.png';hand.alt='';hand.className='cover-writing-hand';hand.width=180;hand.height=140;cover.querySelector('.cover-label h2').after(hand);
  const description=introduction.querySelector('.notebook-pages>p');
  section.append(cover);if(description){const sheet=document.createElement('div');sheet.className='notebook-description-sheet';sheet.append(description);section.append(sheet);}introduction.replaceWith(section);
 }
 function flattenNotes(){
  main.querySelectorAll('details.note-dock,details.reflection-note-entry').forEach(detail=>{
   const sheet=document.createElement('section');sheet.className=detail.className+' notebook-prompt-sheet';
   const summary=detail.querySelector(':scope>summary'),heading=document.createElement('h4');
   heading.textContent=summary?.querySelector('strong')?.textContent||'Mi cuaderno de notas';sheet.append(heading);
   const body=detail.querySelector('.note-body,.reflection-body');if(body)sheet.append(...body.childNodes);
   detail.replaceWith(sheet);
  });
  main.querySelectorAll('.reflection-note-entry:not([data-compact-reflection])').forEach(sheet=>{
   sheet.dataset.compactReflection='true';const title=sheet.querySelector(':scope>h4'),actions=sheet.querySelector('.note-linked-actions');if(!title||!actions)return;
   const extra=document.createElement('details');extra.className='reflection-more';extra.dataset.manualDisclosure='true';const summary=document.createElement('summary');summary.textContent='Si necesitás ayuda, desplegá una orientación';extra.append(summary);
   for(const node of [...sheet.childNodes]){if(node===title||node===actions)continue;extra.append(node);}
   const prompt=document.createElement('p');prompt.className='reflection-compact-prompt';prompt.textContent='Volvé a tu primera hipótesis y comparala con lo que comprendiste durante la investigación. Registrá en el cuaderno qué cambió y qué indicios sostienen tu explicación.';
   sheet.replaceChildren(title,prompt,actions,extra);
  });
  main.querySelectorAll('.notebook-entry:not([data-paper-entry])').forEach(button=>{button.dataset.paperEntry='true';});
 }
 flattenNotes();
 main.querySelectorAll('.crisalida-notebook,.curation-notebook').forEach(el=>el.classList.add('notebook-prompt-sheet'));
 function mountDesignQuestions(){
  const box=document.querySelector('.blackbox-core'),map=document.querySelector('.blackbox-map');if(!box||!map)return;
  const layer=box.closest('.layer-blackbox');if(layer)layer.dataset.autoOpened='true';
  box.classList.remove('box-open');box.querySelector('.box-open-button')?.remove();box.querySelector('.box-discovery')?.remove();
  const theatre=box.querySelector('.box-theatre');
  if(theatre){const illustration=document.createElement('div');illustration.className='box-theatre design-question-illustration';illustration.setAttribute('aria-hidden','true');const art=theatre.querySelector('.scrap-box-stage');if(art)illustration.append(art);theatre.replaceWith(illustration);}
  const artwork=box.querySelector('.box-file-art');
  if(artwork){artwork.classList.add('design-box-body');const lid=artwork.cloneNode(false);lid.className='design-box-lid';lid.alt='';lid.setAttribute('aria-hidden','true');artwork.parentElement.append(lid);}
  map.classList.add('design-questions-map','design-question-flight');
  const stack=document.createElement('div');stack.className='design-question-stack';box.append(stack);
  const cards=[...map.querySelectorAll('.blackbox-node')];
  cards.forEach((card,i)=>{card.classList.add('design-question-card');card.dataset.designQuestion=String(i);card.open=true;card.inert=true;card.setAttribute('aria-hidden','true');card.querySelector(':scope>summary>p')?.remove();card.querySelector('.case-question-toggle')?.remove();card.querySelectorAll('.notebook-entry').forEach(button=>button.remove());stack.append(card);});
  map.querySelector('figcaption')?.remove();map.removeAttribute('aria-describedby');document.querySelector('.blackbox-reading')?.remove();
  const controls=document.createElement('nav');controls.className='design-question-controls';controls.setAttribute('aria-label','Preguntas que salen de la caja');
  cards.forEach((card,i)=>{const button=document.createElement('button');button.type='button';button.textContent=String(i+1);button.setAttribute('aria-label','Ver pregunta '+(i+1)+': '+card.querySelector('h4').textContent);button.onclick=()=>go(i);controls.append(button);});
  const status=document.createElement('span');status.className='design-question-status';status.setAttribute('role','status');status.setAttribute('aria-live','polite');controls.append(status);box.append(controls);
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.classList.add('design-question-threads');svg.setAttribute('aria-hidden','true');svg.setAttribute('preserveAspectRatio','none');
  const threads=cards.map(()=>{const path=document.createElementNS(svg.namespaceURI,'path');path.setAttribute('pathLength','1');svg.append(path);return path;});stack.before(svg);
  function drawThreads(){
   if(!artwork)return;const rect=box.getBoundingClientRect(),image=artwork.getBoundingClientRect();if(!rect.width||!image.width)return;
   svg.setAttribute('viewBox','0 0 '+rect.width+' '+rect.height);
   const origins=[[.45,.62],[.51,.6],[.48,.65],[.56,.63]],mobile=innerWidth<=800;
   cards.forEach((card,i)=>{const [x,y]=origins[i],ox=image.left-rect.left+image.width*x,oy=image.top-rect.top+image.height*y;
    const ex=mobile?card.offsetLeft+card.offsetWidth*.5:card.offsetLeft+(i%2?8:card.offsetWidth-8),ey=mobile?card.offsetTop+card.offsetHeight-4:card.offsetTop+card.offsetHeight*.55;
    const bend=mobile?30:(i%2?65:-65);threads[i].setAttribute('d',`M${ox} ${oy} C${ox+bend} ${oy-70} ${ex-bend} ${ey+(mobile?55:0)} ${ex} ${ey}`);
   });
  }
  let queued=false,last=-2;
  const stickyTop=()=>parseFloat(getComputedStyle(box).top)||110;
  function show(index,opening=1){
   const short=innerHeight<650,mobile=innerWidth<=800,reduced=matchMedia('(prefers-reduced-motion:reduce)').matches||document.body.classList.contains('no-motion');
   const lidProgress=short?1:reduced?(opening>=.99?1:0):opening;
   box.style.setProperty('--box-opening',String(lidProgress));box.dataset.boxOpening=opening.toFixed(3);
   cards.forEach((card,i)=>{const revealed=short||i<=index,visible=short||(mobile?i===index:revealed);card.classList.toggle('is-revealed',revealed);card.classList.toggle('is-current',i===index);card.classList.toggle('is-visible',visible);card.inert=!visible;card.setAttribute('aria-hidden',String(!visible));threads[i].classList.toggle('is-visible',visible);});
   controls.querySelectorAll('button').forEach((button,i)=>button.setAttribute('aria-current',i===index?'step':'false'));
   box.classList.toggle('box-open',opening>=.99||short);box.dataset.currentQuestion=String(index+1);
   if(last!==index){status.textContent=index<0?'Primero, abrí la caja con el scroll':(index+1)+' de '+cards.length;last=index;}
  }
  function update(){queued=false;if(!map.getClientRects().length)return;const rect=map.getBoundingClientRect();const distance=Math.max(1,map.offsetHeight-box.offsetHeight);const ratio=Math.max(0,Math.min(1,(stickyTop()-rect.top)/distance));show(Math.min(cards.length-1,Math.floor(ratio*(cards.length+1))-1),Math.min(1,ratio*(cards.length+1)));}
  function schedule(){if(!queued){queued=true;requestAnimationFrame(update);}}
  function resize(){map.style.setProperty('--question-flight-distance',Math.round(innerHeight*1.8)+'px');map.style.setProperty('--question-scene-height',box.offsetHeight+'px');drawThreads();schedule();}
  function go(index){const distance=Math.max(1,map.offsetHeight-box.offsetHeight);const ratio=(index+1+.12)/(cards.length+1);window.scrollTo({top:scrollY+map.getBoundingClientRect().top-stickyTop()+ratio*distance,behavior:'instant'});show(index);}
  const sizes=new ResizeObserver(drawThreads);cards.forEach(card=>sizes.observe(card));artwork?.addEventListener('load',drawThreads);
  addEventListener('scroll',schedule,{passive:true});addEventListener('resize',resize);map.closest('details')?.addEventListener('toggle',()=>{resize();schedule();});new ResizeObserver(resize).observe(box);resize();
 }

 mountDesignQuestions();
 document.querySelectorAll('.larva-connection-question,.larva-metaphor-bridge,.icon-thought,.blackbox-node h4,.research-cycle-node h4,.river-stop-question').forEach(el=>el.classList.add('journey-question'));
 // Las preguntas que articulan el recorrido comparten papel y jerarquía, sin repetir marcos en las tarjetas de la caja.
 document.querySelectorAll('.journey-question,.quote,.closing-question').forEach(el=>{if(el.textContent.trim().startsWith('¿')&&!el.closest('.blackbox-node,.research-cycle-node'))el.classList.add('journey-question','question-paper');});
 document.querySelectorAll('.entrance-enter,.notebook-next').forEach(el=>el.remove());
 document.querySelectorAll('.research-cycle-node').forEach(card=>card.remove());
 function prepareManualDisclosures(){
  const transcripts=main.querySelectorAll('.entrance-listening-card>details,.case-introduction [data-stage="intro"]>details,.curation-audio-reading,.audio-transcript');
  transcripts.forEach(detail=>{if(detail.dataset.manualDisclosure)return;detail.classList.add('audio-transcript');detail.dataset.manualDisclosure='true';detail.open=false;const summary=detail.querySelector(':scope>summary');if(summary&&!detail.closest('.case-introduction'))summary.textContent='Si preferís o necesitás leer, desplegá el texto del audio';});
  main.querySelectorAll('details.help,details.help details,.reflection-more').forEach(detail=>{if(detail.dataset.manualDisclosure)return;detail.dataset.manualDisclosure='true';detail.open=false;});
 }
 prepareManualDisclosures();
 const openOnScroll=new IntersectionObserver(entries=>{for(const entry of entries){if(!entry.isIntersecting)continue;entry.target.open=true;openOnScroll.unobserve(entry.target);}},{rootMargin:'0px 0px -12% 0px',threshold:0});
 function observeReadings(){main.querySelectorAll('details:not([data-scroll-reading]):not(.design-question-card):not([data-manual-disclosure])').forEach(detail=>{detail.dataset.scrollReading='true';openOnScroll.observe(detail);});}
 observeReadings();
 new MutationObserver(()=>{flattenNotes();prepareManualDisclosures();observeReadings();}).observe(main,{childList:true,subtree:true});
 // Una activación conserva un cambio visible sin alterar los textos ni sus valores guardados.
 document.addEventListener('click',event=>{const element=event.target.closest('.meta-labels li,.ink-node,.pair-options button,.relation-choice');if(element)element.classList.add('is-connected');});
 function mountRelationColors(){
  const root=document.getElementById('mariposa'),group=root?.querySelector('.connection-buttons');if(!group)return;
  const palettes=[['#ecdfa6','#75591b','#fbf7e8'],['#c9dfed','#2c5d7b','#eff6fa'],['#bdded5','#285e52','#eef7f3'],['#e6c9dd','#79446a','#faf0f6']];
  group.querySelectorAll('[data-connection]').forEach((button,i)=>{const [paper,accent]=palettes[i];button.style.setProperty('--link-paper',paper);button.style.setProperty('--link-accent',accent);});
  function sync(){
   const selected=group.querySelector('[aria-pressed="true"]');if(!selected)return;
   const index=Number(selected.dataset.connection),[paper,accent,panel]=palettes[index];
   root.style.setProperty('--relation-paper',paper);root.style.setProperty('--relation-accent',accent);root.style.setProperty('--relation-panel',panel);root.dataset.relationColor=String(index);
  }
  new MutationObserver(sync).observe(group,{attributes:true,subtree:true,attributeFilter:['aria-pressed']});sync();
 }
 mountRelationColors();

 function mountRiverComponentCarousel(){
  const original=document.querySelector('.expedition-components');if(!original)return;
  const entries=[...original.querySelectorAll('dl>div')].map(el=>({title:el.querySelector('dt').textContent,body:el.querySelector('dd').textContent}));
  const outer=document.createElement('section');outer.className='river-component-carousel';outer.setAttribute('aria-labelledby','river-components-title');
  outer.innerHTML='<div class="river-carousel-scene"><h5 id="river-components-title">Qué componentes organiza esta metáfora</h5><p class="river-carousel-help">Seguí bajando para recorrer los seis componentes. También podés usar las flechas.</p><div id="river-component-slides" class="river-component-slides" role="region" aria-roledescription="carrusel" aria-label="Componentes de la metáfora del río" tabindex="0"></div><div class="river-carousel-controls"><button type="button" data-river-component-prev aria-label="Componente anterior" aria-controls="river-component-slides">← Anterior</button><p class="river-carousel-status" role="status" aria-live="polite"></p><button type="button" data-river-component-next aria-label="Componente siguiente" aria-controls="river-component-slides">Siguiente →</button></div><div class="river-carousel-progress" aria-hidden="true"><span></span></div></div>';
  const viewport=outer.querySelector('.river-component-slides'),scene=outer.firstElementChild,prev=outer.querySelector('[data-river-component-prev]'),next=outer.querySelector('[data-river-component-next]'),status=outer.querySelector('.river-carousel-status'),progress=outer.querySelector('.river-carousel-progress>span');
  const slides=entries.map((entry,i)=>{const slide=document.createElement('article');slide.className='river-component-slide';slide.setAttribute('role','group');slide.setAttribute('aria-roledescription','diapositiva');slide.setAttribute('aria-label',(i+1)+' de '+entries.length+': '+entry.title);const heading=document.createElement('h6'),body=document.createElement('p');heading.textContent=entry.title;body.textContent=entry.body;slide.append(heading,body);slide.hidden=i!==0;viewport.append(slide);return slide;});
  original.replaceWith(outer);let current=-1,queued=false;
  const stickyTop=()=>parseFloat(getComputedStyle(scene).top)||150;
  function show(index){index=Math.max(0,Math.min(entries.length-1,index));if(index===current)return;current=index;slides.forEach((slide,i)=>slide.hidden=i!==index);prev.disabled=index===0;next.disabled=index===entries.length-1;status.textContent=(index+1)+' de '+entries.length;progress.style.width=((index+1)/entries.length*100)+'%';outer.dataset.carouselIndex=String(index);}
  function update(){queued=false;const distance=Math.max(1,outer.offsetHeight-scene.offsetHeight);const ratio=Math.max(0,Math.min(1,(stickyTop()-outer.getBoundingClientRect().top)/distance));show(Math.round(ratio*(entries.length-1)));}
  function schedule(){if(!queued){queued=true;requestAnimationFrame(update);}}
  function resize(){outer.style.setProperty('--carousel-scene-height',scene.offsetHeight+'px');outer.style.setProperty('--carousel-distance',Math.round(innerHeight*1.35)+'px');schedule();}
  function go(index){index=Math.max(0,Math.min(entries.length-1,index));show(index);const top=scrollY+outer.getBoundingClientRect().top-stickyTop()+index/(entries.length-1)*Math.max(1,outer.offsetHeight-scene.offsetHeight);window.scrollTo({top,behavior:'instant'});}
  prev.onclick=()=>go(current-1);next.onclick=()=>go(current+1);
  viewport.addEventListener('keydown',event=>{const targets={ArrowLeft:current-1,ArrowRight:current+1,Home:0,End:entries.length-1};if(!(event.key in targets))return;event.preventDefault();go(targets[event.key]);});
  let pointer=null;viewport.addEventListener('pointerdown',event=>{pointer={x:event.clientX,y:event.clientY};});viewport.addEventListener('pointerup',event=>{if(!pointer)return;const dx=event.clientX-pointer.x,dy=event.clientY-pointer.y;pointer=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5)go(current+(dx<0?1:-1));});viewport.addEventListener('pointercancel',()=>pointer=null);
  addEventListener('scroll',schedule,{passive:true});addEventListener('resize',resize);new ResizeObserver(resize).observe(scene);show(0);resize();
 }
 mountRiverComponentCarousel();

 function mountButterflySequence(){
  const root=document.getElementById('mariposa'),grid=root?.querySelector(':scope>.story-grid');if(!grid)return;
  const intro=document.createElement('section');intro.className='butterfly-introduction';intro.setAttribute('aria-labelledby','butterfly-title');
  intro.append(root.querySelector(':scope>h2'),root.querySelector(':scope>.lead'));root.prepend(intro);
  const interaction=document.createElement('section');interaction.className='butterfly-interaction';interaction.setAttribute('aria-labelledby','butterfly-invitation-title');
  const invitation=document.createElement('div');invitation.className='butterfly-invitation';const title=document.createElement('h3');title.id='butterfly-invitation-title';title.textContent='Te invitamos a jugar con esta mariposa';invitation.append(title);const lead=grid.querySelector(':scope>div>p');if(lead)invitation.append(lead);
  grid.before(interaction);interaction.append(invitation,grid);
  const functions=grid.querySelector('.reading-block');if(functions){functions.classList.add('butterfly-contributions');functions.querySelector('h3').id='butterfly-contributions-title';functions.setAttribute('aria-labelledby','butterfly-contributions-title');interaction.after(functions);}
 }
 mountButterflySequence();
 function mountMetaphorMemory(){
  const section=document.querySelector('.module-metaphor'),oldMap=document.querySelector('#mariposa .journey-map');if(!section||!oldMap)return;
  const images=[...oldMap.querySelectorAll('.journey-ink')],links=[...oldMap.querySelectorAll('figcaption a')];
  const headings=['Reconocer las partes','Explorar las relaciones','Poner las relaciones a prueba','Revisar la forma construida'];
  const paragraphs=['Larva permitió reconocer las partes de un OA. Los componentes estaban disponibles; el recorrido invitó a distinguir qué aporta cada uno.','En Crisálida exploramos cómo una metáfora permite nombrar, organizar y dar forma a una experiencia de aprendizaje. Las partes empiezan a relacionarse de otra manera.','En Eclosión investigamos un caso para reconocer cómo las decisiones de diseño toman forma en una experiencia. Las voces y la ubicación de los materiales aportaron indicios para revisar una hipótesis.','Mariposa permitió volver sobre las conexiones entre los componentes y reconocer qué cambió al organizarlos de otra manera. Esa revisión abre el paso al propio diseño.'];
  const title=section.querySelector('h3'),caseParagraph=section.querySelectorAll(':scope>p')[1],question=section.querySelector('.quote');
  const lead=document.createElement('p');lead.className='memory-lead';lead.textContent='La metamorfosis organizó el recorrido. Al volver sobre cada figura, podemos reconocer qué nos permitió comprender y hacer.';
  const layout=document.createElement('div');layout.className='memory-layout';const canvas=document.createElement('aside');canvas.className='memory-canvas';canvas.setAttribute('aria-label','Figuras del recorrido');const steps=document.createElement('div');steps.className='memory-steps';
  const articles=images.map((image,i)=>{const inline=image.cloneNode();inline.className='memory-inline-art';image.className='memory-art';image.setAttribute('aria-hidden',String(i!==0));canvas.append(image);const article=document.createElement('article');article.className='memory-step';article.dataset.memoryStage=String(i);article.id='memory-stage-'+i;const label=document.createElement('p');label.className='eyebrow';label.textContent=(i+1)+' · '+links[i].textContent;const heading=document.createElement('h4');heading.textContent=headings[i];const body=document.createElement('p');body.textContent=paragraphs[i];const link=links[i];link.textContent='Volver a '+link.textContent;article.append(inline,label,heading,body,link);steps.append(article);return article;});
  layout.append(canvas,steps);const caseReading=document.createElement('section');caseReading.className='memory-case-reading';const caseTitle=document.createElement('h4');caseTitle.textContent='La investigación también organizó una experiencia';caseReading.append(caseTitle);if(caseParagraph)caseReading.append(caseParagraph);if(question)caseReading.append(question);
  section.classList.add('memory-sequence');section.replaceChildren(title,lead,layout,caseReading);oldMap.remove();
  let queued=false;function update(){queued=false;let active=0;articles.forEach((article,i)=>{if(article.getBoundingClientRect().top<=innerHeight*.48)active=i;});images.forEach((image,i)=>{image.classList.toggle('is-current',i===active);image.setAttribute('aria-hidden',String(i!==active));});articles.forEach((article,i)=>article.classList.toggle('is-current',i===active));section.dataset.memoryStage=String(active);}
  function schedule(){if(!queued){queued=true;requestAnimationFrame(update);}}addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);schedule();
 }
 mountMetaphorMemory();

})();

/* Arte audiovisual del río: la navegación y las fichas conservan sus controles. */
(()=>{
 const journey=document.querySelector('.river-scroll-journey');if(!journey)return;
 const map=journey.querySelector('.expedition-map');if(!map)return;
 map.classList.add('audiovisual-river-map');
 const landscape=map.querySelector('.expedition-landscape');
 const image=document.createElement('img');image.src='imagenes/expedicion/mapa-vertical.webp';image.alt='Mapa ilustrado del río: desde la montaña, por el valle y la confluencia de un afluente, hasta el mar.';image.width=1080;image.height=2064;image.className='audiovisual-river-landscape';image.loading='lazy';landscape.replaceWith(image);
 const ns='http://www.w3.org/2000/svg',overlay=document.createElementNS(ns,'svg');overlay.setAttribute('viewBox','0 0 1080 2064');overlay.setAttribute('aria-hidden','true');overlay.classList.add('audiovisual-river-trace');
 const path=document.createElementNS(ns,'path');path.setAttribute('d','M200 400 Q250 510 390 600 T600 835 Q690 940 650 1110 T650 1380 Q690 1460 790 1530');path.setAttribute('pathLength','1');overlay.append(path);map.append(overlay);
 const current=document.createElement('p');current.className='audiovisual-river-current';current.setAttribute('aria-live','polite');map.after(current);
 const links=[...map.querySelectorAll('[data-river-stop]')];links.forEach(link=>{link.setAttribute('aria-label',link.textContent.trim().replace(/\s+/g,' '));link.title=link.querySelector('strong')?.textContent||link.textContent;});
 const update=()=>{const active=links.findIndex(link=>link.hasAttribute('aria-current'));const i=Math.max(0,active);map.dataset.currentStop=i;map.style.setProperty('--river-trace',String([.02,.22,.43,1][i]));current.textContent=(i+1)+' · '+(links[i]?.querySelector('strong')?.textContent||'');};
 new MutationObserver(update).observe(map,{subtree:true,attributes:true,attributeFilter:['aria-current']});update();
 const assets=['naciente-valle','naciente-valle','confluencia','desembocadura-corregida'];const descriptions=['La naciente en la montaña y el valle permiten comparar la inclinación.','Comparación entre mucha inclinación en la naciente y menor inclinación en el valle.','El afluente aporta agua al río principal en la confluencia.','El río conecta los tramos recorridos y desemboca en el mar.'];
 journey.querySelectorAll('.river-scroll-stop').forEach((stop,i)=>{const old=stop.querySelector('.river-stop-art');const img=document.createElement('img');img.src='imagenes/expedicion/'+assets[i]+'.webp';img.alt=descriptions[i];img.className='river-stop-art audiovisual-river-detail';img.width=i===2?540:1600;img.height=i===2?300:889;img.loading='lazy';old.replaceWith(img);});
})();

/* Animación audiovisual bajo las mismas conexiones interactivas. */
(()=>{
 const root=document.getElementById('butterfly-visual'),canvas=root?.querySelector('.ink-canvas');if(!canvas)return;
 root.classList.add('has-audiovisual-butterfly');
 const video=document.createElement('video');video.className='audiovisual-butterfly';video.src='videos/mariposa-verde.mp4';video.poster='imagenes/mariposa-animacion-poster.webp';video.muted=true;video.loop=true;video.playsInline=true;video.preload='metadata';video.setAttribute('aria-hidden','true');video.setAttribute('tabindex','-1');canvas.prepend(video);
 const button=document.createElement('button');button.type='button';button.className='butterfly-motion-toggle secondary';root.append(button);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');let paused=reduced.matches||document.body.classList.contains('no-motion'),visible=false;
 function sync(){button.textContent=paused?'Reproducir animación':'Pausar animación';button.setAttribute('aria-label',button.textContent+' de la mariposa');if(visible&&!paused&&!document.hidden)video.play().catch(()=>{paused=true;button.textContent='Reproducir animación';button.setAttribute('aria-label','Reproducir animación de la mariposa');});else video.pause();}
 button.addEventListener('click',()=>{paused=!paused;sync();});reduced.addEventListener('change',()=>{paused=reduced.matches;sync();});document.addEventListener('visibilitychange',sync);
 new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync();},{threshold:.15}).observe(root);sync();
})();

/* La mariposa ocupa la escena; el scroll construye cuatro capas de relaciones. */
(()=>{
 const interaction=document.querySelector('.butterfly-interaction'),visual=document.getElementById('butterfly-visual');if(!interaction||!visual)return;
 const grid=interaction.querySelector('.story-grid'),buttons=[...interaction.querySelectorAll('[data-connection]')],canvas=visual.querySelector('.ink-canvas'),description=document.getElementById('connection-description');
 interaction.classList.add('butterfly-layer-journey');const scene=document.createElement('div');scene.className='butterfly-layer-scene';interaction.prepend(scene);scene.append(interaction.querySelector('.butterfly-invitation'),grid);
 const hint=scene.querySelector('.butterfly-invitation p');if(hint)hint.textContent='Avanzá con el scroll: las conexiones se iluminan y se suman en capas. Podés elegir una para volver a mirarla.';
 const ns='http://www.w3.org/2000/svg',lines=document.createElementNS(ns,'svg');lines.setAttribute('viewBox','0 0 700 500');lines.setAttribute('preserveAspectRatio','none');lines.setAttribute('aria-hidden','true');lines.classList.add('butterfly-relation-layers');
 const paths=['M105 75 C220 85 255 215 105 250','M595 75 C525 170 215 355 105 425','M595 250 C465 180 235 320 105 250','M105 250 C255 310 435 400 595 425'];const pairs=[[0,2],[1,4],[3,2],[2,5]],colors=['#98721f','#326f94','#286d5b','#98517f'];
 paths.forEach((d,i)=>{const p=document.createElementNS(ns,'path');p.setAttribute('d',d);p.setAttribute('pathLength','1');p.style.setProperty('--layer-color',colors[i]);p.dataset.relationLayer=i;lines.append(p);});canvas.append(lines);
 const status=document.createElement('p');status.className='butterfly-layer-status';status.setAttribute('aria-live','polite');scene.querySelector('.butterfly-invitation').append(status);
 let step=-1,lastScrollStep=-1,queued=false;
 function show(value,activate=true){step=value;interaction.dataset.connectionStep=String(value);const revealed=new Set(pairs.slice(0,value+1).flat());lines.querySelectorAll('path').forEach((p,i)=>{p.classList.toggle('is-revealed',i<=value);p.classList.toggle('is-current',i===value);});canvas.querySelectorAll('.ink-node').forEach(node=>{node.classList.toggle('layer-visible',revealed.has(Number(node.dataset.component)));});buttons.forEach((button,i)=>button.classList.toggle('layer-revealed',i<=value));status.textContent=value<0?'Las piezas empiezan a conectarse.':(value+1)+' de 4 · '+buttons[value].textContent;description.hidden=value<0;if(activate&&value>=0)buttons[value].click();}
 buttons.forEach((button,i)=>button.addEventListener('click',event=>{if(event.isTrusted){show(i,false);lastScrollStep=scrollStep();requestAnimationFrame(geometry);}}));
 function scrollStep(){const r=interaction.getBoundingClientRect(),travel=interaction.offsetHeight-scene.offsetHeight;return Math.max(-1,Math.min(3,Math.floor((-r.top+100)/Math.max(1,travel)*5)-1));}
 function geometry(){const r=canvas.getBoundingClientRect();if(!r.width||!r.height)return;const points=[...canvas.querySelectorAll('.ink-node')].map(node=>{const box=node.querySelector('dt').getBoundingClientRect();return {x:((Number(node.dataset.component)%2?box.left:box.right)-r.left)/r.width*700,y:(box.top+box.height/2-r.top)/r.height*500};});lines.querySelectorAll('path').forEach((path,i)=>{const [a,b]=pairs[i].map(n=>points[n]);if(!a||!b)return;const sameSide=Math.abs(a.x-b.x)<100;path.setAttribute('d',sameSide?`M${a.x} ${a.y} C${a.x+220} ${a.y} ${b.x+220} ${b.y} ${b.x} ${b.y}`:`M${a.x} ${a.y} C350 ${a.y} 350 ${b.y} ${b.x} ${b.y}`);});}
 function update(){queued=false;geometry();const value=scrollStep();if(value!==lastScrollStep){lastScrollStep=value;show(value);}}
 function schedule(){if(!queued){queued=true;requestAnimationFrame(update);}}
 addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);show(-1,false);schedule();
})();
