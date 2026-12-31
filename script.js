const button = document.querySelector('.menu-button');
const menu = document.getElementById('menu');
button.addEventListener('click', () => {
  const open = button.getAttribute('aria-expanded') !== 'true';
  button.setAttribute('aria-expanded', String(open));
  menu.classList.toggle('open', open);
});
menu.addEventListener('click', event => {
  if (event.target.closest('a')) {
    button.setAttribute('aria-expanded', 'false');
    menu.classList.remove('open');
  }
});
const photoDialog = document.getElementById('photo-lightbox');
if (photoDialog) {
  const photoButtons = [...document.querySelectorAll('.photo-trigger')];
  const lightboxImage = document.getElementById('lightbox-image');
  const lightboxCaption = document.getElementById('lightbox-caption');
  let photoIndex = 0;
  const showPhoto = index => {
    photoIndex = (index + photoButtons.length) % photoButtons.length;
    const button = photoButtons[photoIndex];
    lightboxImage.src = button.dataset.full;
    lightboxImage.alt = button.querySelector('img').alt;
    lightboxCaption.textContent = button.dataset.caption;
  };
  photoButtons.forEach((button, index) => button.addEventListener('click', () => {
    showPhoto(index);
    photoDialog.showModal();
  }));
  photoDialog.querySelector('.lightbox-close').addEventListener('click', () => photoDialog.close());
  photoDialog.querySelectorAll('[data-step]').forEach(button => button.addEventListener('click', () => showPhoto(photoIndex + Number(button.dataset.step))));
  photoDialog.addEventListener('click', event => { if (event.target === photoDialog) photoDialog.close(); });
  document.addEventListener('keydown', event => {
    if (!photoDialog.open) return;
    if (event.key === 'ArrowRight') showPhoto(photoIndex + 1);
    if (event.key === 'ArrowLeft') showPhoto(photoIndex - 1);
  });
}
