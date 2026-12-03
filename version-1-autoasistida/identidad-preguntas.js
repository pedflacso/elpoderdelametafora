/* Preguntas integradas al recorrido. Conserva contenidos, notas y animaciones. */
(()=>{
 'use strict';
 document.body.classList.add('question-led-journey');
 function mount(){
 // Entrada a la expedición: un título, una indicación y el mapa antes del desglose.
 const expedition=document.querySelector('.expedition-example');
 const journey=expedition?.querySelector('.river-scroll-journey'),sourceMap=journey?.querySelector('.audiovisual-river-map');
 if(sourceMap&&!expedition.dataset.mapFirst){
  expedition.dataset.mapFirst='true';expedition.classList.add('expedition-map-first');
  const header=journey.querySelector(':scope>header'),title=expedition.querySelector(':scope>h4');
  const cue=header.querySelector('.activity-interaction-cue')||document.createElement('p');
  cue.className='activity-interaction-cue expedition-scroll-instruction';
  const icon=cue.querySelector('.activity-interaction-icon');
  cue.replaceChildren();if(icon)cue.append(icon);
  cue.append(document.createTextNode('Avanzá con el scroll: el mapa acompaña las cuatro paradas y sus conexiones.'));
  header.replaceChildren(title,cue);journey.setAttribute('aria-labelledby',title.id);
  expedition.querySelectorAll(':scope>p').forEach(p=>p.remove());
  const overview=document.createElement('div');overview.className='expedition-opening-map';
  overview.setAttribute('aria-label','Vista completa del recorrido');
  const map=sourceMap.cloneNode(true);map.removeAttribute('data-current-stop');
  map.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));
  map.querySelectorAll('[data-river-stop]').forEach(link=>{link.removeAttribute('data-river-stop');link.removeAttribute('aria-current');});
  map.querySelector('img').loading='eager';overview.append(map);
  const context=document.createElement('p');context.className='expedition-brief-context';
  context.textContent='En este ejemplo ficticio, una profesora de Geografía propone una expedición para relacionar el relieve y los aportes de agua con los cambios del río. El mapa conecta los lugares; las paradas invitan a observar, comparar y revisar una explicación.';
  header.after(overview,context);
 }
 const marks=[
  ['.larva-connection-question','funcionen juntas'],
  ['.larva-metaphor-bridge','conectarlas'],
  ['#crisalida-title','se relacionan de otra manera'],
  ['#organizar .concept-stack-body p','organizar'],
  ['#dar-forma .concept-stack-body p','organizar el contenido'],
  ['.river-stop-question',''],
  ['.blackbox-node h4',''],
  ['.reflection-note-entry>h4','hipótesis inicial'],
  ['#reencuentro>.quote','construir una explicación'],
  ['.memory-case-reading>.quote','comprender o hacer'],
  ['#proposal-relation-title','a tu propuesta'],
  ['#butterfly-contributions-title','a un OA']
 ];
 function highlight(el,phrase){
  if(el.classList.contains('design-question'))return;
  el.classList.add('design-question');
  if(phrase){const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let node;while((node=walker.nextNode())){const at=node.textContent.indexOf(phrase);if(at<0)continue;const span=document.createElement('em');span.textContent=phrase;const text=node.textContent;node.replaceWith(document.createTextNode(text.slice(0,at)),span,document.createTextNode(text.slice(at+phrase.length)));break;}}
 }
 marks.forEach(([selector,phrase])=>document.querySelectorAll(selector).forEach(el=>{if(el.textContent.includes('¿'))highlight(el,phrase);}));
 // La pregunta de Nombrar ocupa su propia capa; la consigna completa permanece en el cuaderno.
 const first=document.querySelector('#traslado .concept-stack-card');
 if(first&&!first.querySelector('.naming-guiding-question')){const p=document.createElement('p');p.className='naming-guiding-question';p.textContent='Pensá en una metáfora que conozcas. ¿Qué pone en relación? ¿Qué te ayuda a ver?';highlight(p,'¿Qué te ayuda a ver?');first.querySelector('.concept-layer-copy').append(p);}
 document.querySelectorAll('#crisalida .design-question').forEach(q=>q.closest('.concept-stack-card')?.classList.add('question-visual-layer'));
 const hypothesis=document.querySelector('.investigation-first-hypothesis');
 if(hypothesis&&!hypothesis.querySelector('.question-moment-label')){const title=hypothesis.querySelector(':scope>h3');const label=document.createElement('p');label.className='question-moment-label';label.textContent=title.textContent;title.before(label);title.textContent='Antes de investigar, ¿qué te parece que podría estar pasando?';highlight(title,'¿qué te parece que podría estar pasando?');}
 // Misma invitación y mismo video: solamente jerarquía tipográfica y controles.
 const invitation=document.querySelector('.butterfly-invitation');
 if(invitation&&!invitation.querySelector('.butterfly-guiding-question')){const q=document.createElement('p');q.className='butterfly-guiding-question';q.textContent='¿Qué pasaría si esa conexión no existiera?';highlight(q,'esa conexión');invitation.append(q);}
 const primary='[data-case-open],#main button:not([class]):not(.bibliography-trigger),#case-lab-dialog [data-case-close]';
 function markControls(){
  document.querySelectorAll(primary).forEach(el=>{if(el.closest('.design-question-controls,.wave-player,.audio-player,.case-moodle,.case-oa'))return;if(!el.textContent.trim())return;el.classList.add('journey-primary-action');if(!el.querySelector('.activity-interaction-icon')){const icon=document.querySelector('.activity-interaction-icon')?.cloneNode(true);if(icon)el.prepend(icon);}});
  document.querySelectorAll('[data-connection],[data-meta-step],.design-question-controls button,[data-river-component-prev],[data-river-component-next]').forEach(el=>el.classList.add('journey-explore-action'));
 }
 markControls();
 // El aula mantiene su propia identidad y los textos permanecen cerrados.
 document.querySelectorAll('.reflection-more,details.help').forEach(el=>{if(!el.dataset.identityHelp){el.dataset.identityHelp='true';el.open=false;}});
 }
 let pending=false;const observer=new MutationObserver(()=>{if(pending)return;pending=true;requestAnimationFrame(()=>{pending=false;observer.disconnect();mount();observe();});});
 function observe(){observer.observe(document.getElementById('main')||document.body,{childList:true,subtree:true});}
 mount();observe();
})();
