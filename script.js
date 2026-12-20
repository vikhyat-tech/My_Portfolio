const filterButtons=[...document.querySelectorAll('.filter')];
const cards=[...document.querySelectorAll('.project-card')];
const scroller=document.getElementById('projectScroller');
const track=scroller?.querySelector('.project-grid');
const status=document.getElementById('projectScrollStatus');
const previous=document.querySelector('[data-scroll="prev"]');
const next=document.querySelector('[data-scroll="next"]');

function visibleCards(){return cards.filter(card=>!card.classList.contains('hidden'))}
function updateScrollControls(){
  if(!scroller||!status)return;
  const visible=visibleCards();
  if(!visible.length){status.textContent='00 / 00';return}
  const edge=scroller.getBoundingClientRect().left+12;
  let index=visible.findIndex(card=>card.getBoundingClientRect().right>edge);
  if(index<0)index=visible.length-1;
  status.textContent=`${String(index+1).padStart(2,'0')} / ${String(visible.length).padStart(2,'0')}`;
  if(previous)previous.disabled=scroller.scrollLeft<=2;
  if(next)next.disabled=scroller.scrollLeft>=scroller.scrollWidth-scroller.clientWidth-2;
}

filterButtons.forEach(button=>button.addEventListener('click',()=>{
  filterButtons.forEach(item=>item.classList.toggle('active',item===button));
  const selected=button.dataset.filter;
  cards.forEach(card=>card.classList.toggle('hidden',selected!=='all'&&card.dataset.category!==selected));
  scroller?.scrollTo({left:0,behavior:'smooth'});
  requestAnimationFrame(updateScrollControls);
}));

document.querySelectorAll('[data-scroll]').forEach(button=>button.addEventListener('click',()=>{
  if(!scroller||!track)return;
  const card=visibleCards()[0];
  const step=(card?.getBoundingClientRect().width||scroller.clientWidth*.8)+(parseFloat(getComputedStyle(track).gap)||0);
  scroller.scrollBy({left:button.dataset.scroll==='next'?step:-step,behavior:'smooth'});
}));

scroller?.addEventListener('scroll',()=>requestAnimationFrame(updateScrollControls),{passive:true});
window.addEventListener('resize',updateScrollControls);
updateScrollControls();
