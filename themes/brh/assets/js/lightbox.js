// Lightbox: clicking a thumbnail or an effect GIF opens the frame at its
// native size (pixelated). The image source is copied, so animated GIFs keep
// animating. The overlay closes on the close button, a click on the backdrop,
// or Escape; focus returns to the image that opened it.
//
// The script binds every image with class "img": table previews from the thumb
// shortcode and gallery items both render with that class, so the inventory
// page's `td img.img` selector generalizes to the whole site.
(() => {
  const overlay = document.getElementById('lightbox');
  if (!overlay) return;

  const image = document.getElementById('lightbox-img');
  const caption = document.getElementById('lightbox-caption');
  const closeButton = document.getElementById('lightbox-close');
  // Transparent 1x1 GIF: a valid src for the idle state, never displayed.
  const placeholder = image.getAttribute('src');
  let opener = null;

  const openLightbox = (thumb) => {
    opener = thumb;
    image.src = thumb.currentSrc || thumb.src;
    image.alt = thumb.alt;
    caption.textContent = thumb.alt ? `${thumb.alt} — ${thumb.getAttribute('src')}` : thumb.getAttribute('src');
    overlay.hidden = false;
    document.body.classList.add('lightbox-open');
    closeButton.focus();
  };

  const closeLightbox = () => {
    if (overlay.hidden) return;
    overlay.hidden = true;
    image.src = placeholder;
    image.alt = '';
    caption.textContent = '';
    document.body.classList.remove('lightbox-open');
    if (opener && document.contains(opener)) opener.focus();
    opener = null;
  };

  document.querySelectorAll('img.img').forEach((thumb) => {
    thumb.tabIndex = 0;
    thumb.setAttribute('role', 'button');
    thumb.setAttribute('aria-label', `Open ${thumb.alt} in the lightbox`);
    thumb.addEventListener('click', () => openLightbox(thumb));
    thumb.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openLightbox(thumb);
      }
    });
  });

  closeButton.addEventListener('click', closeLightbox);
  overlay.addEventListener('click', (event) => {
    // Clicks on the backdrop close; clicks on the image or caption do not.
    if (event.target === overlay) closeLightbox();
  });
  document.addEventListener('keydown', (event) => {
    if (overlay.hidden) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closeLightbox();
    } else if (event.key === 'Tab') {
      // The dialog holds a single control, so keep focus on it.
      event.preventDefault();
      closeButton.focus();
    }
  });
})();
