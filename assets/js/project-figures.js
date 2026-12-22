(() => {
 const viewer=document.querySelector('.project-figure-viewer');
 if(!viewer)return;
 const items=[...document.querySelectorAll('[data-project-figure]')];
 const picture=viewer.querySelector('img');
 let index=0,trigger,overflow;
 function show(i){
  index=(i+items.length)%items.length;
  const item=items[index];picture.src=item.href;picture.alt=item.querySelector('img').alt;
  viewer.querySelector('figcaption').textContent=item.closest('figure').querySelector('figcaption').textContent;
  viewer.querySelector('.count').textContent=`${index+1} / ${items.length}`;
 }
 items.forEach((item,i)=>item.addEventListener('click',event=>{
  if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||!viewer.showModal)return;
  event.preventDefault();trigger=item;overflow=document.body.style.overflow;show(i);viewer.showModal();
  document.body.style.overflow='hidden';viewer.querySelector('.close').focus();
 }));
 viewer.querySelector('.close').addEventListener('click',()=>viewer.close());
 viewer.querySelector('.previous').addEventListener('click',()=>show(index-1));
 viewer.querySelector('.next').addEventListener('click',()=>show(index+1));
 viewer.addEventListener('click',event=>{if(event.target===viewer)viewer.close()});
 viewer.addEventListener('keydown',event=>{
  if(event.key==='ArrowLeft'){event.preventDefault();show(index-1)}
  if(event.key==='ArrowRight'){event.preventDefault();show(index+1)}
 });
 viewer.addEventListener('close',()=>{document.body.style.overflow=overflow;picture.removeAttribute('src');trigger?.focus({preventScroll:true})});
})();
