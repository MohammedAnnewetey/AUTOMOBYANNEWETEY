/* Shared navigation + vehicle photo gallery. No dependencies or build tools. */
document.documentElement.classList.add('js');

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');
const cars = document.querySelector('.cars-dropdown');
const desktop = matchMedia('(min-width: 901px)');

function closeMenu() {
  navigation?.classList.remove('is-open');
  menuButton?.setAttribute('aria-expanded', 'false');
  if (cars) cars.open = false;
}
menuButton?.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  if (!isOpen && cars) cars.open = false;
});
navigation?.addEventListener('click', (event) => {
  if (event.target.closest('a') && !desktop.matches) closeMenu();
});
document.addEventListener('click', (event) => {
  if (cars && !cars.contains(event.target)) cars.open = false;
  if (!desktop.matches && !event.target.closest('.site-header')) closeMenu();
});
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  if (cars?.open) {
    cars.open = false;
    cars.querySelector('summary')?.focus();
  } else if (!desktop.matches && navigation?.classList.contains('is-open')) {
    closeMenu();
    menuButton?.focus();
  }
});
desktop.addEventListener('change', closeMenu);

/* Every vehicle gallery is detected automatically.
   Add or remove image tags in the HTML: no need to edit this JavaScript. */
const galleries = document.querySelectorAll('.vehicle-gallery');
if (galleries.length && typeof HTMLDialogElement !== 'undefined') {
  const dialog = document.createElement('dialog');
  dialog.className = 'photo-dialog';
  dialog.setAttribute('aria-label', 'Vehicle photo viewer');
  dialog.innerHTML = `
    <div class="photo-dialog-inner">
      <div class="photo-top"><p class="photo-caption"></p><button type="button" class="photo-action photo-close" aria-label="Close image viewer">Close ×</button></div>
      <img class="photo-full" alt="">
      <div class="photo-controls">
        <button type="button" class="photo-action photo-prev" aria-label="Previous photo">← Previous</button>
        <p class="photo-count" aria-live="polite"></p>
        <button type="button" class="photo-action photo-next" aria-label="Next photo">Next →</button>
      </div>
    </div>`;
  document.body.append(dialog);
  const full = dialog.querySelector('.photo-full');
  const caption = dialog.querySelector('.photo-caption');
  const count = dialog.querySelector('.photo-count');
  const previous = dialog.querySelector('.photo-prev');
  const next = dialog.querySelector('.photo-next');
  const close = dialog.querySelector('.photo-close');
  let photos = [];
  let current = 0;
  let opener;
  function show(index) {
    if (!photos.length) return;
    current = (index + photos.length) % photos.length;
    full.src = photos[current].currentSrc || photos[current].src;
    full.alt = photos[current].alt;
    caption.textContent = photos[current].alt || 'Vehicle photo';
    count.textContent = `${current + 1} / ${photos.length}`;
    previous.disabled = next.disabled = photos.length < 2;
  }
  function openPhoto(images, index, image) {
    photos = images; opener = image;
    show(index);
    dialog.showModal();
    close.focus();
  }
  galleries.forEach((gallery) => {
    const images = [...gallery.querySelectorAll('img')];
    images.forEach((image, i) => {
      image.tabIndex = 0;
      image.setAttribute('role', 'button');
      image.setAttribute('aria-label', `Enlarge photo: ${image.alt}`);
      image.addEventListener('click', () => openPhoto(images, i, image));
      image.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          openPhoto(images, i, image);
        }
      });
    });
  });
  close.addEventListener('click', () => dialog.close());
  previous.addEventListener('click', () => show(current - 1));
  next.addEventListener('click', () => show(current + 1));
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => opener?.focus());
}

/* The count is calculated from the actual cards, including newly copied ones. */
document.querySelectorAll('.inventory').forEach((inventory) => {
  const count = inventory.querySelector('.section-heading > span');
  const total = inventory.querySelectorAll('.vehicle-card').length;
  if (count) count.textContent = `${total} ${total === 1 ? 'vehicle' : 'vehicles'}`;
});
