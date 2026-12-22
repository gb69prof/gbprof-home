// Un filtro per ciascun indice, anche quando sono riuniti nella home.
(() => {
  const fold = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('it');
  for (const bar of document.querySelectorAll('.gi-filter')) {
    const root = bar.closest('.gi');
    const input = bar.querySelector('input');
    const clear = bar.querySelector('button');
    const empty = root.querySelector('.gi-empty');
    const cards = [...root.querySelectorAll('a[data-search]')].map(link =>
      [link, fold(link.dataset.search + ' ' + link.textContent)]);
    function find() {
      const keys = fold(input.value).trim().split(/\s+/).filter(Boolean);
      let count = 0;
      for (const [link, text] of cards) {
        link.hidden = !keys.every(key => text.includes(key));
        if (!link.hidden) count++;
      }
      clear.hidden = !input.value;
      empty.hidden = count !== 0;
    }
    input.addEventListener('input', find);
    clear.addEventListener('click', () => { input.value = ''; find(); input.focus(); });
    input.addEventListener('keydown', e => {
      if (e.key === 'Escape') clear.click();
      if (e.key === 'Enter' && !e.isComposing && input.value.trim()) {
        const matches = cards.filter(([link]) => !link.hidden);
        if (matches.length === 1) matches[0][0].click();
      }
    });
    bar.hidden = false;
    find();
  }
})();
