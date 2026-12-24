(() => {
  const cards = [...document.querySelectorAll('.activity-card')];
  const filters = [...document.querySelectorAll('[data-activity-filter]')];
  filters.forEach(button => button.addEventListener('click', () => {
    filters.forEach(item => {
      item.classList.toggle('active', item === button);
      item.setAttribute('aria-pressed', String(item === button));
    });
    cards.forEach(card => { card.hidden = button.dataset.activityFilter !== 'all' && card.dataset.activityType !== button.dataset.activityFilter; });
    document.querySelectorAll('.activity-year').forEach(year => { year.hidden = !year.querySelector('.activity-card:not([hidden])'); });
    document.getElementById('activity-empty')?.classList.toggle('visible', !cards.some(card => !card.hidden));
  }));
  const viewer = document.getElementById('activity-lightbox');
  if (!viewer) return;
  const viewerImage = viewer.querySelector('img');
  const viewerCaption = viewer.querySelector('figcaption');
  let activeGallery = null;
  let previousOverflow = '';
  const syncViewer = () => {
    const photo = activeGallery.photos[activeGallery.index];
    viewerImage.src = photo.dataset.src;
    viewerImage.alt = photo.querySelector('img').alt;
    viewerCaption.textContent = `${String(activeGallery.index + 1).padStart(2, '0')} / ${String(activeGallery.photos.length).padStart(2, '0')} 路 ${photo.dataset.caption}`;
  };
  document.querySelectorAll('[data-gallery]').forEach(element => {
    const photos = [...element.querySelectorAll('.gallery-photo')];
    if (!photos.length) return;
    const gallery = { photos, index: 0, select };
    function select(next) {
      gallery.index = (next + photos.length) % photos.length;
      if (viewer.open && activeGallery === gallery) syncViewer();
    }
    function open(index) {
      gallery.index = index;
      activeGallery = gallery;
      syncViewer();
      previousOverflow = document.body.style.overflow;
      viewer.showModal();
      document.body.style.overflow = 'hidden';
    }
    photos.forEach((photo, i) => photo.addEventListener('click', () => open(i)));
    element.querySelector('.gallery-open').addEventListener('click', () => open(0));
  });
  viewer.querySelector('.viewer-close').addEventListener('click', () => viewer.close());
  viewer.querySelector('.viewer-prev').addEventListener('click', () => activeGallery.select(activeGallery.index - 1, true));
  viewer.querySelector('.viewer-next').addEventListener('click', () => activeGallery.select(activeGallery.index + 1, true));
  viewer.addEventListener('keydown', event => {
    if (event.key === 'Tab') {
      const controls = [...viewer.querySelectorAll('button')];
      const first = controls[0], last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault(); last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault(); first.focus();
      }
      return;
    }
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    activeGallery.select(activeGallery.index + (event.key === 'ArrowRight' ? 1 : -1), true);
  });
  viewer.addEventListener('click', event => { if (event.target === viewer || event.target.tagName === 'FIGURE') viewer.close(); });
  viewer.addEventListener('close', () => {
    document.body.style.overflow = previousOverflow;
    viewerImage.removeAttribute('src');
  });
})();
