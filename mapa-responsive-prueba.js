/* El mapa abierto ocupa su propio espacio; nunca tapa el recorrido. */
(()=>{
 const rail=document.querySelector('.reading-map'),main=document.getElementById('main');if(!rail||!main)return;
 const details=rail.querySelector(':scope>details');if(!details)return;
 const layout=document.createElement('div');layout.className='reading-layout';main.before(layout);layout.append(main,rail);
 let placement='',savedScroll=0,navigationTarget=null,pending=false;
 function headerHeight(){return document.querySelector('body>header')?.getBoundingClientRect().height||document.querySelector('.header-inner')?.parentElement.getBoundingClientRect().height||80;}
 function anchor(){const x=Math.min(innerWidth*.43,600),y=headerHeight()+80,node=document.elementFromPoint(x,y);const target=node?.closest('p,h2,h3,h4,h5,article,section,figure');return target&&main.contains(target)?{node:target,top:target.getBoundingClientRect().top}:null;}
 function sync(initial=false){
  pending=false;const next=details.open?(innerWidth>=1280?'sidebar':'inline'):'compact',changed=next!==placement,previous=placement,point=!initial&&changed?anchor():null;
  if(changed&&next==='inline')savedScroll=scrollY;
  placement=next;rail.dataset.mapLayout=next;
  document.body.classList.toggle('reading-map-aside-open',next==='sidebar');document.body.classList.toggle('reading-map-inline-open',next==='inline');
  document.documentElement.style.setProperty('--reading-content-width',Math.max(0,document.documentElement.clientWidth-(next==='sidebar'?(parseFloat(getComputedStyle(layout).gridTemplateColumns.split(/\s+/).at(-1))||0):0))+'px');
  document.documentElement.style.setProperty('--reading-header-height',Math.round(headerHeight())+'px');
  if(!changed)return;
  requestAnimationFrame(()=>{
   dispatchEvent(new Event('resize'));
   requestAnimationFrame(()=>{
    if(next==='inline'){rail.scrollIntoView({block:'start',behavior:'instant'});}
    else if(navigationTarget){const target=document.querySelector(navigationTarget);navigationTarget=null;target?.scrollIntoView({block:'start',behavior:'instant'});}
    else if(previous==='inline'){scrollTo({top:savedScroll,behavior:'instant'});}
    else if(point?.node.isConnected){const delta=point.node.getBoundingClientRect().top-point.top;if(Math.abs(delta)>1)scrollBy({top:delta,behavior:'instant'});}
   });
  });
 }
 function schedule(){if(!pending){pending=true;requestAnimationFrame(()=>sync(false));}}
 rail.addEventListener('click',e=>{const link=e.target.closest('a[href^="#"]');if(link){navigationTarget=link.getAttribute('href');if(placement==='sidebar'){requestAnimationFrame(()=>{navigationTarget=null;});}}},true);
 details.addEventListener('toggle',schedule);addEventListener('resize',schedule);document.fonts?.ready.then(schedule);sync(true);
})();
