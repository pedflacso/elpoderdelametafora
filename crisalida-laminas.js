/* Láminas de ancho completo: se conservan todos los textos y los vínculos originales. */
(()=>{
 'use strict';
 function mount(){
  const root=document.getElementById('crisalida');
  if(!root?.classList.contains('concept-full-width-layers'))return;
  const first=root.querySelector('#traslado .concept-stack-card'),question=root.querySelector('.naming-guiding-question');
  if(!first||!question)return;
  root.classList.add('laminas-crisalida');
  if(!root.querySelector('.lamina-naming-question')){
   const closing=first.cloneNode(true);closing.classList.add('lamina-naming-question');
   closing.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'));
   closing.querySelector('.concept-stack-body').replaceChildren(question);
   const write=document.createElement('button');write.type='button';write.className='notebook-entry';write.dataset.notePage='ideas';write.dataset.noteEntry='personal:association-note';write.setAttribute('aria-haspopup','dialog');write.setAttribute('aria-controls','my-notes');write.textContent='Escribir en mi cuaderno';closing.querySelector('.concept-stack-body').append(write);
   closing.querySelector('.concept-layer-copy>.naming-guiding-question')?.remove();
   closing.querySelector('.concept-stack-title').textContent='Una pregunta para seguir pensando';
   closing.dataset.layerSide='left';first.closest('.concept-card-stack').append(closing);
  }
  ['traslado','organizar','dar-forma'].forEach((id,phase)=>{
   const stack=root.querySelector('#'+id+' .concept-card-stack');if(!stack)return;
   const cards=[...stack.querySelectorAll(':scope>.concept-stack-card')];
   cards.forEach((card,i)=>{
    const content=card.querySelector('.concept-layer-copy');if(card.firstElementChild!==content)card.prepend(content);
    card.classList.add('crisalida-lamina');card.dataset.laminaIndex=String(i);card.dataset.layerSide=i%2?'right':'left';
    card.style.setProperty('--lamina-order',String(i+1));
    const label=card.querySelector('.concept-stack-label'),copy=['Nombrar','Relacionar','Diseñar'][phase]+' · '+(i+1)+' de '+cards.length;
    if(label.textContent!==copy)label.textContent=copy;
    const question=card.querySelector('.design-question');
    card.classList.toggle('lamina-question',!!question);
    if(question){question.setAttribute('role','heading');question.setAttribute('aria-level','4');}
   });
  });
  resize();
 }
 function resize(){document.querySelectorAll('#crisalida.laminas-crisalida .crisalida-lamina').forEach(card=>card.classList.toggle('stack-card-tall',card.scrollHeight>innerHeight-95));}
 addEventListener('resize',resize);document.fonts?.ready.then(resize);
 let queued=false;const observer=new MutationObserver(()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;observer.disconnect();mount();observe();});});
 function observe(){observer.observe(document.getElementById('main')||document.body,{childList:true,subtree:true});}
 mount();observe();
})();
