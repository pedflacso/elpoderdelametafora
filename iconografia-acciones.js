/* Íconos ilustrados para acciones; la mano del cuaderno y las etapas se conservan. */
(()=>{
 function icon(name){const span=document.createElement('span');span.className='editorial-action-icon editorial-icon-'+name;span.setAttribute('aria-hidden','true');return span;}
 function mount(){
  document.querySelectorAll('#main p').forEach(p=>{if(p.textContent.includes('«Leer el caso completo»'))p.textContent=p.textContent.replace('«Leer el caso completo»','«Leé el caso completo»');});
  document.querySelectorAll('#caso h3,#caso h4').forEach(h=>{if(h.textContent.trim()==='Escuchar el caso')h.textContent='Escuchá el caso';});
  const nav=document.querySelector('#crisalida .concept-progress-nav');
  if(nav&&!document.querySelector('.crisalida-layer-instruction')){const hint=document.createElement('p');hint.className='crisalida-layer-instruction';hint.textContent='Avanzá con el scroll: cada idea abre una nueva capa.';nav.after(hint);}
  const phases=['traslado','organizar','dar-forma'];
  document.querySelectorAll('[data-meta-step]').forEach(button=>{
   if(!button.querySelector('.crisalida-phase-icon')){const span=icon('phase');span.className='crisalida-phase-icon phase-'+button.dataset.metaStep;button.prepend(span);}
  });
  phases.forEach((id,i)=>document.querySelectorAll('#'+id+' .concept-sequence-heading>h3,#'+id+' .concept-stack-label').forEach(label=>{
   if(!label.querySelector('.crisalida-phase-icon')){const span=icon('phase');span.className='crisalida-phase-icon phase-'+i;label.prepend(span);}
  }));
  document.querySelectorAll('.audio-transcript>summary').forEach(summary=>{
   if(!/caso completo/.test(summary.textContent)||summary.querySelector('.editorial-icon-book'))return;
   summary.classList.add('editorial-case-reading');const label=document.createElement('span');label.className='editorial-case-label';label.textContent='Leé el caso completo';const chevron=document.createElement('span');chevron.className='editorial-case-chevron';chevron.setAttribute('aria-hidden','true');summary.replaceChildren(icon('book'),label,chevron);
  });
  document.querySelectorAll('.case-scenario-preview').forEach(button=>{
   if(button.querySelector('.editorial-icon-door'))return;
button.querySelector('.case-preview-art')?.remove();button.prepend(icon('door'));button.classList.add('editorial-scenario-action');
  });
  document.querySelectorAll('.proposal-pdf-download a[href$=".pdf"]').forEach(link=>{
   if(link.querySelector('.editorial-icon-download'))return;link.prepend(icon('download'));link.classList.add('editorial-download-action');
  });
 }
 let queued=false;const observer=new MutationObserver(()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;observer.disconnect();mount();observe();});});
 function observe(){observer.observe(document.getElementById('main')||document.body,{childList:true,subtree:true});}
 mount();observe();
})();
