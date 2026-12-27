(() => {
  const book = document.getElementById('libro');
  if (!book) return;

  const home = document.getElementById('home-view') || book;
  const bookTitle = document.title;
  const pages = [...document.querySelectorAll('body > .directory-view')];
  const dialog = book.querySelector('#searchBox');
  const entry = dialog.querySelector('#filter');
  const counter = dialog.querySelector('#count');
  const finder = book.querySelector('.finder');
  const norm = text => text.toLowerCase().normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '').replace(/[°º]/g, '').trim();
  const items = [...dialog.querySelectorAll('li')].map(row => ({
    row,
    text: norm([row.querySelector('a').firstChild.textContent, row.querySelector('small').textContent, row.dataset.keys].join(' '))
  }));

  function search() {
    const keys = norm(entry.value).replace(/^(i|ii|iii|iv|v)(?= anno|$)/,
      roman => ['', 'i', 'ii', 'iii', 'iv', 'v'].indexOf(roman)).split(/\s+/);
    let hits = 0;
    for (const {row, text} of items) {
      row.hidden = !keys.every(key => text.includes(key));
      if (!row.hidden) hits++;
    }
    counter.textContent = hits === 0 ? 'Nessun risultato. Prova con un anno o una materia.'
      : hits === items.length ? hits + ' collegamenti nell’indice'
      : hits === 1 ? '1 risultato' : hits + ' risultati';
    dialog.scrollTop = 0;
  }
  if (typeof dialog.showModal === 'function') finder.hidden = false;
  finder.addEventListener('click', () => {
    entry.value = '';
    search();
    dialog.showModal();
    entry.focus();
  });
  dialog.querySelector('#close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog || event.target.closest('a')) dialog.close();
  });
  entry.addEventListener('input', search);
  entry.addEventListener('keydown', event => {
    if (event.key === 'Enter' && !event.isComposing && entry.value.trim()) {
      event.preventDefault();
      dialog.querySelector('li:not([hidden]) a')?.click();
    }
  });

  const aliases = new Map([
    ['didattica', '#lezioni'], ['laboratorio', '#laboratori'],
    ['archivio', '/Conversazioni-con-Libera/']
  ]);
  function displayPage() {
    if (dialog.open) dialog.close();
    const key = location.hash.slice(1);
    if (aliases.has(key)) {
      location.replace(aliases.get(key));
      return;
    }
    // A skip link targets the main element inside its directory.
    const target = document.getElementById(key);
    const active = pages.find(page => page.contains(target));
    home.hidden = Boolean(active);
    document.title = active ? active.getAttribute('aria-label') + ' — gbprof' : bookTitle;
    for (const page of pages) page.style.display = page === active ? 'block' : 'none';
    if (active) {
      window.scrollTo(0, 0);
      const destination = target === active ? active.querySelector('h1') : target;
      if (destination) {
        destination.tabIndex = -1;
        destination.focus({preventScroll:true});
        if (target !== active) destination.scrollIntoView({block:'start'});
      }
    } else if (key === 'laboratori') {
      target.focus({preventScroll:true});
      target.scrollIntoView({block:'start'});
    } else if (key === 'sapere-dialogo') {
      window.scrollTo(0, 0);
      document.getElementById(key).focus({preventScroll:true});
    } else if (['porte', 'contenuto', 'top', 'come-lavoro', ''].includes(key)) {
      const index = document.getElementById('porte');
      if (key === 'porte' || key === 'contenuto') index.focus({preventScroll:true});
      if (key === 'come-lavoro') document.getElementById(key).scrollIntoView({block:'center'});
      else if ((key === 'porte' || key === 'contenuto') && matchMedia('(max-width:800px)').matches) index.scrollIntoView();
      else window.scrollTo(0, 0);
    }
  }
  window.addEventListener('hashchange', displayPage);
  displayPage();
})();
