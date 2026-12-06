(() => {
  const select = document.querySelector('#pair-select');
  if (!select) return;
  const entries = [...document.querySelectorAll('.compare-entry')];
  function showPair() {
    for (const entry of entries) entry.hidden = entry.id !== select.value;
  }
  const linked = entries.find(entry => '#' + entry.id === location.hash);
  if (linked) select.value = linked.id;
  showPair();
  select.closest('.pair-picker').hidden = false;
  select.addEventListener('change', showPair);
  window.addEventListener('hashchange', () => {
    const selected = entries.find(entry => '#' + entry.id === location.hash);
    if (selected) {
      select.value = selected.id;
      showPair();
      selected.scrollIntoView({block: 'nearest'});
    }
  });
})();

(() => {
  const paper = document.querySelector('.paper-text');
  if (!paper) return;
  const index = document.querySelector('.reader-index');
  const compact = window.matchMedia('(max-width: 859px)');
  function updateIndex() {
    index.open = !compact.matches;
  }
  updateIndex();
  if (compact.addEventListener) compact.addEventListener('change', updateIndex);
  const links = [...index.querySelectorAll('a[href^="#"]')];
  const sections = links.map(link => document.getElementById(link.hash.slice(1)));
  let queued = false;
  function highlight() {
    queued = false;
    let active = 0;
    for (const [i, section] of sections.entries()) {
      if (section && section.getBoundingClientRect().top <= window.innerHeight * .25) active = i;
    }
    links.forEach((link, i) => {
      if (i === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', () => {
    if (!queued) {
      queued = true;
      window.requestAnimationFrame(highlight);
    }
  }, {passive: true});
  highlight();
  for (const link of links) {
    link.addEventListener('click', () => {
      if (compact.matches) index.open = false;
    });
  }

  const type = document.querySelector('.font-ui');
  const buttons = [...type.querySelectorAll('button')];
  const sizes = [1.02, 1.16, 1.31, 1.48];
  const key = 'gbprof.dal-limite-al-legame.corpo';
  let scale = 1;
  try {
    const value = localStorage.getItem(key);
    if (value !== null && /^(0|1|2|3)$/.test(value)) scale = Number(value);
  } catch (_) { /* La lettura funziona anche senza memoria locale. */ }
  function setTypeSize() {
    paper.style.setProperty('--reading-size', sizes[scale] + 'rem');
    buttons[0].disabled = scale === 0;
    buttons[1].disabled = scale === sizes.length - 1;
  }
  setTypeSize();
  type.hidden = false;
  for (const button of buttons) {
    button.addEventListener('click', () => {
      scale = Math.max(0, Math.min(sizes.length - 1, scale + Number(button.dataset.size)));
      setTypeSize();
      try { localStorage.setItem(key, String(scale)); } catch (_) {}
    });
  }

  const dialog = document.querySelector('.note-dialog');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const noteTitle = dialog.querySelector('#note-title');
  const noteBody = dialog.querySelector('.note-body');
  const whole = dialog.querySelector('.endnote-link');
  const close = dialog.querySelector('[data-close-note]');
  paper.addEventListener('click', event => {
    const mark = event.target.closest('a[role="doc-noteref"]');
    if (!mark || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
    const target = document.getElementById(mark.hash.slice(1));
    if (!target || dialog.open) return;
    event.preventDefault();
    const copy = target.cloneNode(true);
    copy.querySelectorAll('a.footnote-back').forEach(back => back.remove());
    noteBody.replaceChildren(...copy.childNodes);
    noteTitle.textContent = 'Nota ' + mark.textContent.trim();
    whole.href = mark.hash;
    dialog.showModal();
    close.focus();
  });
  whole.addEventListener('click', () => dialog.close());
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
})();
