const Dropzone = (() => {
  const MAX_MO = 50;

  function _accept(el, file) {
    if (!file || el.classList.contains('dropzone--closed')) return;
    if (file.size > MAX_MO * 1024 * 1024) return Toast.error(`Fichier trop lourd (max ${MAX_MO} Mo)`);
    _setFile(el, file.name);
    if (el._onFile) el._onFile(file);
  }

  function bind(el, onFile) {
    if (!el) return;
    el._onFile = onFile;
    if (el._bound) return; // évite d'empiler les écouteurs à chaque affichage
    el._bound = true;
    el.addEventListener('dragover', e => { e.preventDefault(); el.classList.add('dropzone--hover'); });
    el.addEventListener('dragleave', () => el.classList.remove('dropzone--hover'));
    el.addEventListener('drop', e => {
      e.preventDefault(); el.classList.remove('dropzone--hover');
      _accept(el, e.dataTransfer.files[0]);
    });
    el.addEventListener('click', () => {
      if (el.classList.contains('dropzone--closed')) return;
      const input = document.createElement('input');
      input.type = 'file'; input.accept = '.mp3,.mp4';
      input.onchange = () => _accept(el, input.files[0]);
      input.click();
    });
  }

  function _setFile(el, name) {
    el.innerHTML = `<div class="dropzone__icon" style="color:var(--green)">✓</div><div class="dropzone__text">${name}</div><div class="dropzone__hint dropzone__hint--green">Fichier prêt à être envoyé</div>`;
  }

  function reset(el, placeholder = 'Glissez ou cliquez pour choisir') {
    if (!el) return;
    el.innerHTML = `<div class="dropzone__icon">🎵</div><div class="dropzone__text">${placeholder}</div><div class="dropzone__hint dropzone__hint--gold">MP3 · MP4 · Max ${MAX_MO} Mo</div>`;
  }

  return { bind, reset };
})();
