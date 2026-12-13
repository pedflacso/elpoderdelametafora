/* Prueba aislada del 13/12. Solo se carga desde prueba-diseno.html. */
(async()=>{
 const assets=await fetch('diseno-prueba/manifest.json').then(r=>r.json());const dimensions=await fetch('diseno-prueba/sizes.json').then(r=>r.json());const base='diseno-prueba/';const find=(folder,part)=>base+assets[Object.keys(assets).find(k=>k.startsWith(folder+'/')&&k.includes(part))];
 document.body.classList.add('trial-design-system');
 function image(src,alt='',cls=''){const im=document.createElement('img');im.src=src;im.alt=alt;im.className=cls;im.loading='eager';im.decoding='async';const size=dimensions[src.split('/').pop()];if(size){im.width=size[0];im.height=size[1];}return im;}
 function plate(src,text){const fig=document.createElement('figure');fig.className='trial-design-plate';fig.append(image(src,text,'trial-design'));const caption=document.createElement('figcaption');caption.textContent=text;fig.append(caption);return fig;}
 const icons={'door':'Entrada','book':'Libro abierto','download':'Documento','phase-0':'Nombre','phase-1':'Conexión','phase-2':'Diseño'};
 function setIcon(el,name,paper=false){if(!el||el.dataset.trialIcon)return;el.dataset.trialIcon=name;const path=find(paper?'iconos-con-fondo':'iconos-sin-fondo',name);el.style.setProperty('--trial-icon',`url("${path}")`);el.classList.add('trial-icon');el.setAttribute('aria-hidden','true');}
 Object.entries(icons).forEach(([cls,name])=>document.querySelectorAll('.editorial-icon-'+cls+',.crisalida-phase-icon.'+cls).forEach(el=>setIcon(el,name,cls==='door')));
 document.querySelectorAll('details.help>summary,details.reflection-more>summary').forEach(el=>{const span=document.createElement('span');span.className='trial-help-icon';setIcon(span,'Lamparita',true);el.prepend(span);});
 document.querySelectorAll('.activity-interaction-icon').forEach(el=>setIcon(el,'Cursor'));
 document.querySelectorAll('.comparison-fact-icon,.learning-action-icon').forEach((el,i)=>setIcon(el,['Audifono','Documento','Conexión','Diseño'][i%4]));
 document.querySelectorAll('.proposal-relation-icon,.proposal-icon').forEach((el,i)=>setIcon(el,['Conexión','Objetivo','Diseño','Lamparita'][i%4]));
 // La mano sigue identificando las notas personales; todos los demás usos comparten los nuevos trazos.
 function question(selector,folder,part){document.querySelectorAll(selector).forEach(q=>{if(q.dataset.trialQuestion||q.closest('.expedition-example,.river-scroll-journey'))return;if(part==='DISEÑAR -'&&!q.textContent.trim().startsWith('¿Cómo podría esta metáfora'))return;if(part==='RELACIONAR Además'&&!q.textContent.trim().startsWith('Además de una imagen'))return;q.dataset.trialQuestion='true';const fig=plate(find(folder,part),q.textContent.trim());fig.classList.add('trial-question-plate');q.classList.add('trial-question-source');q.after(fig);});}
 question('#crisalida-title','crisalida','Qué cambia');question('.naming-guiding-question','crisalida','NOMBRAR -');
 question('#organizar .concept-card-stack .design-question','crisalida','RELACIONAR Además');question('#dar-forma .concept-card-stack .design-question','crisalida','DISEÑAR -');
 const larvaQuestion=document.querySelector('.larva-connection-question');if(larvaQuestion){const fig=plate(find('larva','FONDO TRANSPARENTE'),'¿Cómo podríamos conectar estas partes para que funcionen juntas dentro de un objeto de aprendizaje? Propósitos, actividad, contenidos, recursos, orientaciones y retroalimentación se articulan en un vínculo posible. ¿Y si una metáfora nos ayudara a encontrar un modo de conectarlas?');fig.id='trial-larva-connection';larvaQuestion.before(fig);larvaQuestion.parentElement.classList.add('trial-larva-closing');}
 const functions=document.querySelector('.butterfly-contributions');if(functions){const alt=functions.innerText;[...functions.children].forEach(el=>el.classList.add('trial-original-art'));functions.append(plate(find('mariposa','MARIPOSA'),alt));}
 const scheme=document.querySelector('.curation-scheme');if(scheme){scheme.classList.add('trial-curation-readable');const instruction=document.createElement('p');instruction.className='trial-curation-instruction';instruction.textContent='Volvé a mirar el caso desde su diseño. Avanzá con el scroll para reconocer tres decisiones: seleccionar los materiales, ponerlos en relación y proponer un recorrido. Fijate qué aporta cada una a la investigación.';scheme.querySelector('h4')?.after(instruction);const art=scheme.querySelector('.layer-curation-visual');if(art){art.classList.add('trial-curation-art');art.append(image(base+'eclosion-crisalida-detalle.webp','La crisálida reúne las piezas en una forma.','trial-design'));}const ending=plate(find('eclosion','parte b'),'Una experiencia con pistas y relaciones por construir. La curaduría se reconoce en las relaciones y en la experiencia que propone. ¿Qué decisiones tomamos y qué espacio dejamos para que quien aprende construya sentido?');ending.classList.add('trial-eclosion-closing');scheme.append(ending);}
 // Apertura preparada para la futura animación de larva: el fallback es el original del módulo.
 const entrance=document.querySelector('#entrada-hilos figure');if(entrance){entrance.dataset.animationSlot='larva-inicio';entrance.classList.add('trial-larva-slot');}
 const transition=document.createElement('section');transition.className='trial-metamorphosis';transition.id='transicion-crisalida';transition.setAttribute('aria-label','De Larva a Crisálida: las partes empiezan a relacionarse');
 document.getElementById('crisalida')?.before(transition);
 const atlasInfo=await fetch(base+'animation-atlas.json').then(r=>r.json());
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 async function animation(name,host,loop=false){
  const info=atlasInfo[name],atlas=new Image();atlas.src=base+info.src;await atlas.decode();
  const canvas=document.createElement('canvas');canvas.width=info.width;canvas.height=info.height;canvas.setAttribute('aria-hidden','true');canvas.dataset.animation=name;host.append(canvas);const ctx=canvas.getContext('2d',{alpha:true});let raf=0,start=0,visible=false,used=false,renderedFrame=-1;
  function draw(frame){frame=Math.max(0,Math.min(info.frames-1,frame));if(frame===renderedFrame)return;renderedFrame=frame;ctx.clearRect(0,0,canvas.width,canvas.height);ctx.drawImage(atlas,(frame%info.columns)*info.width,Math.floor(frame/info.columns)*info.height,info.width,info.height,0,0,info.width,info.height);canvas.dataset.frame=String(frame);}
  function stop(){cancelAnimationFrame(raf);raf=0;canvas.dataset.playing='false';}
  function tick(now){if(!visible||reduced.matches||used){stop();return;}if(!start)start=now;const duration=loop?info.frames/info.fps*1000:4000,progress=(now-start)/duration;if(!loop&&progress>=1){draw(info.frames-1);stop();return;}draw(Math.floor((progress%1)*info.frames));raf=requestAnimationFrame(tick);if(canvas.dataset.playing!=='true')canvas.dataset.playing='true';}
  function play(){stop();start=0;if(!reduced.matches&&visible&&!used)raf=requestAnimationFrame(tick);}
  new IntersectionObserver(es=>es.forEach(e=>{const wasVisible=visible;visible=e.isIntersecting&&e.intersectionRatio>=(loop?.45:.55);if(visible&&!wasVisible){used=false;host.classList.remove('is-used');play();}else if(!visible)stop();}),{threshold:[0,.45,.55,.8]}).observe(host);
  reduced.addEventListener('change',()=>{stop();if(reduced.matches)draw(loop?0:info.frames-1);else play();});draw(reduced.matches&&!loop?info.frames-1:0);
  return {canvas,stop,use(){used=true;host.classList.add('is-used');stop();}};
 }
 await animation('metamorfosis',transition);
 async function scrollCue(host){if(!host)return;const cue=document.createElement('span');cue.className='trial-scroll-cue';cue.setAttribute('aria-hidden','true');host.append(cue);const controller=await animation('scroll',cue,true);let initial=scrollY;new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)initial=scrollY;}),{threshold:.5}).observe(cue);addEventListener('scroll',()=>{if(Math.abs(scrollY-initial)>85)controller.use();},{passive:true});}
 await Promise.all([scrollCue(document.querySelector('#entrada-hilos .entrance-scene')),scrollCue(document.querySelector('.crisalida-layer-instruction'))]);
 const badge=document.createElement('a');badge.className='trial-version-badge';badge.href='revision-diseno.html';badge.textContent='Versión de prueba · ver cambios';document.body.append(badge);
 await Promise.race([Promise.all([...document.querySelectorAll('img.trial-design')].map(im=>im.decode().catch(()=>{}))),new Promise(resolve=>setTimeout(resolve,4000))]);
 document.body.dataset.trialReady='true';dispatchEvent(new Event('resize'));
})().catch(error=>{console.error('No se pudo montar la prueba de diseño',error);document.body.dataset.trialError=error.message;});
