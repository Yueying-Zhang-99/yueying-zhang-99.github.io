(() => {
 const toc = document.querySelector('.thesis-toc');
 if (!toc) return;
 const groups = [...toc.querySelectorAll('.toc-group')];
 function setOpen(group, open) {
  group.querySelector('.toc-group-toggle').setAttribute('aria-expanded', String(open));
  group.querySelector('.toc-group-links').hidden = !open;
 }
 groups.forEach(group => {
  const button = group.querySelector('.toc-group-toggle');
  button.addEventListener('click', () => setOpen(group, button.getAttribute('aria-expanded') !== 'true'));
 });
 function syncCurrent() {
  groups.forEach(group => {
   const button = group.querySelector('.toc-group-toggle');
   const current = !!group.querySelector('a[aria-current="location"]');
   button.classList.toggle('is-current', current);
   if (current) button.setAttribute('aria-current', 'location');
   else button.removeAttribute('aria-current');
  });
 }
 function revealHash() {
  if (!location.hash) return;
  const link = [...toc.querySelectorAll('a')].find(a => a.hash === location.hash);
  const group = link?.closest('.toc-group');
  if (group) setOpen(group, true);
 }
 new MutationObserver(records => {
  if (records.some(record => record.target.tagName === 'A')) syncCurrent();
 }).observe(toc, {subtree:true, attributes:true, attributeFilter:['aria-current']});
 addEventListener('hashchange', revealHash);
 revealHash();
 syncCurrent();
})();
