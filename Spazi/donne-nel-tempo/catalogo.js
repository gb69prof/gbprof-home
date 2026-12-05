'use strict';
async function startCatalog() {
  const form = document.querySelector('.filters');
  const tbody = document.querySelector('.catalog tbody');
  const count = document.querySelector('.result-count');
  const pager = document.querySelector('.pager');
  const response = await fetch('indice.json');
  if (!response.ok) return;
  const rows = await response.json();
  const normalize = value => value.toLocaleLowerCase('it').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/['’‘-]/g,' ').trim();
  const indexed = rows.map(r => normalize([r.nome,r.tema,r.varianti,r.ambito,r.luogo].join(' ')));
  const size = 40;
  let page = 0;
  function apply() {
    const words = normalize(form.elements.cerca.value).split(/\s+/).filter(Boolean);
    const matches = rows.filter((row, index) => words.every(word => indexed[index].includes(word)) &&
      ['epoca','stato','lista'].every(key => !form.elements[key].value || row[key] === form.elements[key].value));
    const pages = Math.max(1, Math.ceil(matches.length / size));
    page = Math.min(Math.max(0,page),pages-1);
    tbody.replaceChildren(...matches.slice(page*size,(page+1)*size).map(row => {
      const tr = document.createElement('tr');
      const name = tr.insertCell();
      if (row.stato === 'pubblicata') {
        const link = document.createElement('a');
        link.href = 'schede/' + encodeURIComponent(row.id) + '/';
        link.textContent = row.nome;
        name.append(link);
      } else { name.textContent = row.nome; }
      [row.epoca,row.priorita ? 'Nucleo '+row.priorita : 'Ampliamento',row.stato].forEach(value => tr.insertCell().textContent = value);
      return tr;
    }));
    count.textContent = matches.length ? 'Voci trovate: ' + matches.length : 'Nessuna voce corrisponde ai filtri scelti.';
    pager.hidden = pages <= 1;
    pager.querySelector('span').textContent = 'Pagina ' + (page+1) + ' di ' + pages;
    pager.children[0].disabled = page === 0;
    pager.children[2].disabled = page >= pages-1;
  }
  form.addEventListener('submit', event => event.preventDefault());
  form.addEventListener('input', () => {page = 0; apply();});
  pager.children[0].addEventListener('click', () => {page--; apply();document.querySelector('.catalog').scrollIntoView();});
  pager.children[2].addEventListener('click', () => {page++; apply();document.querySelector('.catalog').scrollIntoView();});
  document.querySelector('.static-pages').hidden = true;
  form.hidden = false;
  apply();
}
startCatalog().catch(() => { /* Le pagine HTML restano navigabili se l’indice non è disponibile. */ });
