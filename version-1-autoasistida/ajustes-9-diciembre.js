/* Pedidos del documento MODIFICAR 9-12: legibilidad, orientación y escenas por scroll. */
(()=>{
 'use strict';
 const reduced=()=>matchMedia('(prefers-reduced-motion:reduce)').matches||document.body.classList.contains('no-motion');
 const phases=[['larva','larva'],['crisalida','crisalida'],['elegir','caso'],['mariposa','mariposa']];
 function cue(){const span=document.createElement('span');span.className='journey-instruction-icon';span.setAttribute('aria-hidden','true');return span;}
 function researchMark(){
  const source=document.querySelector('.investigation-lens-art');if(!source)return null;
  const mark=document.createElement('span');mark.className='investigation-mark';mark.setAttribute('aria-hidden','true');
  [...source.children].filter(el=>!el.classList.contains('investigation-evidence-label')).forEach(el=>mark.append(el.cloneNode(true)));
  return mark;
 }
 function mount(){
  document.body.classList.add('editorial-december');
  // Las etapas se anuncian en la navegación y en las láminas, sin un tercer encabezado.
  document.querySelectorAll('#crisalida .concept-sequence-heading').forEach(h=>h.classList.add('redundant-phase-heading'));
  const title=document.getElementById('metaphor-case-title');if(title&&title.textContent!=='La expedición: una metáfora en acción')title.textContent='La expedición: una metáfora en acción';
  document.querySelectorAll('#main p').forEach(p=>{
   if(!/Avanzá con el scroll|Deslizá hacia abajo|Seguí bajando para recorrer/.test(p.textContent))return;
   [...p.childNodes].filter(n=>n.nodeType===Node.TEXT_NODE&&/↓\s*$/.test(n.textContent)).forEach(n=>n.textContent=n.textContent.replace(/\s*↓\s*$/,''));
   p.classList.add('journey-instruction');if(!p.querySelector(':scope>.journey-instruction-icon'))p.prepend(cue());
  });
  document.querySelectorAll('.design-question-controls button').forEach((button,i)=>{
   if(!button.querySelector('.question-number')){
    [...button.childNodes].filter(n=>n.nodeType===Node.TEXT_NODE).forEach(n=>n.remove());
    const number=document.createElement('span');number.className='question-number';number.textContent=String(i+1);button.append(number);
   }
  });
  // Las conexiones ya se reconocen por su texto, color y selección.
  document.querySelectorAll('[data-connection]').forEach(b=>b.classList.add('connection-without-pointer'));
  document.querySelector('.proposal-relations-disclosure')?.remove();
  // Recuperar la ilustración de la estudiante y asegurar contraste en toda la etiqueta.
  document.querySelectorAll('.case-scenario-preview').forEach(button=>{
   if(!button.querySelector('.case-preview-art')){const girl=document.createElement('span');girl.className='case-preview-art restored-student';girl.setAttribute('aria-hidden','true');button.prepend(girl);}
  });
  const intro=document.querySelector('.investigation-lens-opening'),narrative=intro?.querySelector('.investigation-lens-narrative'),list=document.querySelector('.investigation-three-moments');
  if(intro&&narrative&&list&&!intro.dataset.scrollTour){
   intro.dataset.scrollTour='true';intro.classList.add('investigation-scroll-tour');
   const heading=document.querySelector('#investigar>h3');if(heading)narrative.append(heading);
   narrative.append(list);
   [...list.children].forEach((li,i)=>{
    const icon=document.createElement('span');icon.className='investigation-moment-icon investigation-moment-'+i;icon.setAttribute('aria-hidden','true');
    if(i===2)icon.textContent='↶';li.prepend(icon);
   });
  }
  const researchStep=document.querySelector('.investigation-moment-1');
  if(researchStep&&!researchStep.querySelector('.investigation-mark')){const mark=researchMark();if(mark)researchStep.append(mark);}
 }
 let queued=false;
 function update(){
  queued=false;
  // Una etapa larga no necesita cruzar el umbral de IntersectionObserver para seguir activa.
  let active='larva';const cut=Math.min(innerHeight*.32,250);
  phases.forEach(([id,phase])=>{const node=document.getElementById(id);if(node&&node.getBoundingClientRect().top<=cut)active=phase;});
  document.querySelectorAll('.phase a').forEach(link=>{if(link.getAttribute('href')==='#'+active)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});
  const rail=document.querySelector('.reading-map-art'),current=document.querySelector('.reading-map [data-map-target][aria-current="location"]');
  if(rail){if(!rail.querySelector('.investigation-mark')){const mark=researchMark();if(mark)rail.append(mark);}rail.classList.toggle('research-composite',['elegir','caso','path-workspace'].includes(current?.dataset.mapTarget));}
  const tour=document.querySelector('.investigation-scroll-tour');if(!tour)return;
  const art=tour.querySelector('.investigation-lens-art'),beats=[...tour.querySelectorAll('.investigation-lens-narrative>p,.investigation-three-moments>li')];
  let step=0;beats.forEach((node,i)=>{if(node.getBoundingClientRect().top<innerHeight*.52)step=i;});
  const positions=[[0,0,1],[24,-12,1.08],[-18,5,1.12],[14,10,1.17],[-8,-8,1.08]],point=positions[Math.min(4,step)],still=reduced();
  art.style.setProperty('--tour-x',still?'0px':point[0]+'px');art.style.setProperty('--tour-y',still?'0px':point[1]+'px');art.style.setProperty('--tour-scale',still?'1':String(point[2]));
  art.dataset.focus=String(step);
 }
 function schedule(){if(!queued){queued=true;requestAnimationFrame(update);}}
 let mounting=false;const observer=new MutationObserver(()=>{if(mounting)return;mounting=true;requestAnimationFrame(()=>{observer.disconnect();mount();observe();mounting=false;schedule();});});
 function observe(){observer.observe(document.getElementById('main')||document.body,{childList:true,subtree:true});}
 mount();observe();addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);matchMedia('(prefers-reduced-motion:reduce)').addEventListener('change',schedule);document.fonts?.ready.then(schedule);schedule();
})();
