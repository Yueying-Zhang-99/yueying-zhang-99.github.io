(() => {
 const toc = document.querySelector('.thesis-toc');
 if (!toc) return;
 const details = toc.querySelector('details');
 const summary = toc.querySelector('summary');
 const links = [...toc.querySelectorAll('a')];
 const targets = links.map(link => document.querySelector(link.getAttribute('href')));
 const navigation = document.querySelector('body > nav');
 const wide = matchMedia('(min-width:1280px)');
 function adapt() {
  details.open = wide.matches;
  summary.tabIndex = wide.matches ? -1 : 0;
 }
 function highlight() {
  const threshold = navigation.getBoundingClientRect().height + 48;
  let current = 0;
  targets.forEach((target, i) => { if (target && target.getBoundingClientRect().top <= threshold) current = i; });
  links.forEach((link, i) => {
   if (i === current) link.setAttribute('aria-current', 'location');
   else link.removeAttribute('aria-current');
  });
 }
 let queued = false;
 addEventListener('scroll', () => {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => { highlight(); queued = false; });
 }, {passive:true});
 new ResizeObserver(() => {
  document.documentElement.style.setProperty('--thesis-nav-height', navigation.getBoundingClientRect().height + 'px');
  highlight();
 }).observe(navigation);
 wide.addEventListener('change', adapt);
 links.forEach(link => link.addEventListener('click', () => { if (!wide.matches) details.open = false; }));
 adapt();
 highlight();
})();
