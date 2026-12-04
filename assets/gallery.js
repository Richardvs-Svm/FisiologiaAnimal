(() => {
  'use strict';
  const posters = Array.isArray(window.GALLERY_POSTERS) ? window.GALLERY_POSTERS.filter(poster => poster && typeof poster.src === 'string' && poster.src.trim()) : [];
  const gallery = document.getElementById('poster-gallery');
  const count = document.getElementById('poster-count');
  const dialog = document.getElementById('poster-viewer');
  const viewport = document.getElementById('image-viewport');
  const image = document.getElementById('viewer-image');
  const stage = document.getElementById('image-stage');
  const imageError = document.getElementById('image-error');
  const zoomIn = document.getElementById('zoom-in');
  const zoomOut = document.getElementById('zoom-out');
  const resetZoom = document.getElementById('reset-zoom');
  const zoomLevel = document.getElementById('zoom-level');
  const original = document.getElementById('original-image');
  let returnTo = null;
  let zoom = 1;
  let fittedWidth = 0;
  let fittedHeight = 0;
  const minZoom = 0.5;
  const maxZoom = 4;
  const zoomStep = 0.25;

  function clearZoom() {
    zoom = 1;
    fittedWidth = fittedHeight = 0;
    stage.style.width = stage.style.height = '';
    image.style.width = image.style.height = '';
    zoomLevel.textContent = '100 %';
    zoomIn.disabled = zoomOut.disabled = resetZoom.disabled = true;
  }

  function setZoom(nextZoom, preserveCenter = true) {
    if (!fittedWidth || !fittedHeight) return;
    const viewWidth = viewport.clientWidth;
    const viewHeight = viewport.clientHeight;
    const oldWidth = fittedWidth * zoom;
    const oldHeight = fittedHeight * zoom;
    const focusX = preserveCenter ? (viewport.scrollLeft + viewWidth / 2 - (stage.clientWidth - oldWidth) / 2) / oldWidth : 0.5;
    const focusY = preserveCenter ? (viewport.scrollTop + viewHeight / 2 - (stage.clientHeight - oldHeight) / 2) / oldHeight : 0.5;
    zoom = Math.min(maxZoom, Math.max(minZoom, nextZoom));
    const width = fittedWidth * zoom;
    const height = fittedHeight * zoom;
    stage.style.width = `${width}px`;
    stage.style.height = `${height}px`;
    image.style.width = `${width}px`;
    image.style.height = `${height}px`;
    viewport.scrollLeft = (stage.clientWidth - width) / 2 + Math.min(1, Math.max(0, focusX)) * width - viewport.clientWidth / 2;
    viewport.scrollTop = (stage.clientHeight - height) / 2 + Math.min(1, Math.max(0, focusY)) * height - viewport.clientHeight / 2;
    zoomLevel.textContent = `${Math.round(zoom * 100)} %`;
    zoomIn.disabled = zoom >= maxZoom;
    zoomOut.disabled = zoom <= minZoom;
    resetZoom.disabled = zoom === 1;
  }

  function fitImage() {
    clearZoom();
    const fit = Math.min(viewport.clientWidth / image.naturalWidth, viewport.clientHeight / image.naturalHeight);
    fittedWidth = image.naturalWidth * fit;
    fittedHeight = image.naturalHeight * fit;
    setZoom(1, false);
  }

  function openPoster(poster, trigger) {
    returnTo = trigger;
    document.getElementById('poster-title').textContent = poster.title || 'Cartel estudiantil';
    document.getElementById('poster-metadata').textContent = [poster.semester ? `Semestre ${poster.semester}` : '', poster.authors || ''].filter(Boolean).join(' · ');
    imageError.hidden = true;
    image.hidden = true;
    stage.hidden = false;
    clearZoom();
    image.alt = poster.alt || poster.title || 'Cartel estudiantil';
    original.href = poster.src;
    document.body.classList.add('viewer-open');
    dialog.showModal();
    image.src = poster.src;
  }

  image.addEventListener('load', () => { image.hidden = false; fitImage(); });
  image.addEventListener('error', () => { image.hidden = true; stage.hidden = true; imageError.hidden = false; clearZoom(); });
  zoomIn.addEventListener('click', () => setZoom(zoom + zoomStep));
  zoomOut.addEventListener('click', () => setZoom(zoom - zoomStep));
  resetZoom.addEventListener('click', () => fitImage());
  window.addEventListener('resize', () => { if (dialog.open && image.complete && image.naturalWidth && !image.hidden) fitImage(); });
  document.getElementById('close-viewer').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    document.body.classList.remove('viewer-open');
    clearZoom();
    if (returnTo?.isConnected) returnTo.focus({ preventScroll: true });
  });
  dialog.addEventListener('click', event => {
    const bounds = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) dialog.close();
  });

  const fragment = document.createDocumentFragment();
  posters.forEach(poster => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'poster-tile';
    button.setAttribute('aria-label', `Ampliar: ${poster.title || 'cartel estudiantil'}`);
    const thumbnail = document.createElement('img');
    thumbnail.src = poster.thumbnail || poster.src;
    thumbnail.alt = poster.alt || poster.title || 'Cartel estudiantil';
    thumbnail.loading = 'lazy';
    thumbnail.decoding = 'async';
    const failure = document.createElement('span');
    failure.className = 'thumbnail-error';
    failure.textContent = 'No se pudo cargar el cartel';
    failure.hidden = true;
    thumbnail.addEventListener('error', () => { thumbnail.hidden = true; failure.hidden = false; });
    button.append(thumbnail, failure);
    button.addEventListener('click', () => openPoster(poster, button));
    fragment.append(button);
  });
  gallery.replaceChildren(fragment);
  count.textContent = `${posters.length} ${posters.length === 1 ? 'cartel' : 'carteles'}`;
  document.getElementById('empty-gallery').hidden = posters.length > 0;
  document.getElementById('example-notice').hidden = !posters.some(poster => poster.example === true);
})();
