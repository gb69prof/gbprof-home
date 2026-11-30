import { chapters, media, places, sources } from './history.js';
import { AtlasMap } from './map.js';

const $ = id => document.getElementById(id);
const periods = new Map(chapters.map(chapter => [chapter.id, chapter]));
const years = [1975, 1990, 2000, 2020];
const yearPeriods = new Map(years.map(year => [String(year), {
  id: String(year), title: `Edificato nel ${year}`, date: String(year), built: year,
}]));
const fromUrl = new URLSearchParams(location.search).get('epoca');
let active = periods.get(fromUrl) ?? chapters[0];
let comparing = false;
let extent = active.view;
let builtData;
let baseData;
let baseFailure = false;
let builtFailure = false;
let left;
let right;
let synchronizing = false;

function el(tag, text, className) {
  const element = document.createElement(tag);
  if (text) element.textContent = text;
  if (className) element.className = className;
  return element;
}

function link(text, url, external = true) {
  const element = el('a', text);
  element.href = url;
  if (external) {
    element.target = '_blank';
    element.rel = 'noopener noreferrer';
  }
  return element;
}

function option(value, title) {
  const item = el('option', title);
  item.value = value;
  return item;
}

function getPeriod(id) {
  return periods.get(id) ?? yearPeriods.get(id);
}

function followMap(panel, other) {
  if (!comparing || !other || synchronizing) return;
  const position = panel.map.getCenter();
  const zoom = panel.map.getZoom();
  if (position.equals(other.map.getCenter()) && zoom === other.map.getZoom()) return;
  synchronizing = true;
  other.map.setView(position, zoom, { animate: false });
  synchronizing = false;
}

function buildMap() {
  if (!window.L) return;
  left = new AtlasMap($('map-a'), showPlace);
  left.map.on('moveend', () => followMap(left, right));
  left.fit(extent);
  $('extent-land').addEventListener('click', () => setExtent('land'));
  $('extent-city').addEventListener('click', () => setExtent('city'));
}

function setExtent(view) {
  extent = view;
  $('extent-land').setAttribute('aria-pressed', String(view === 'land'));
  $('extent-city').setAttribute('aria-pressed', String(view === 'city'));
  if (left) {
    left.map.closePopup();
    right?.map.closePopup();
    left.fit(view);
    followMap(left, right);
  }
}

function buildTimeline() {
  const book = $('chapter-select');
  const comparisonHistory = el('optgroup');
  comparisonHistory.label = 'Epoche storiche';
  const comparisonBuilt = el('optgroup');
  comparisonBuilt.label = 'Edificato da satellite · JRC';

  for (const chapter of chapters) {
    const button = el('button');
    button.type = 'button';
    button.dataset.chapter = chapter.id;
    button.setAttribute('aria-pressed', 'false');
    button.append(el('small', chapter.shortDate), document.createTextNode(chapter.tab));
    button.addEventListener('click', () => selectChapter(chapter, true));
    $('timeline').append(button);
    book.append(option(chapter.id, chapter.title));
    comparisonHistory.append(option(chapter.id, chapter.title));
  }
  for (const year of years) comparisonBuilt.append(option(String(year), `Edificato ${year}`));

  for (const id of ['compare-a', 'compare-b']) {
    $(id).append(comparisonHistory.cloneNode(true), comparisonBuilt.cloneNode(true));
    $(id).addEventListener('change', () => {
      const earlier = getPeriod($('compare-a').value);
      if (id === 'compare-a' && periods.has(earlier.id)) {
        selectChapter(earlier, false);
      } else {
        renderMap();
      }
    });
  }
  book.addEventListener('change', () => selectChapter(periods.get(book.value), true));
}

function clearPlace() {
  $('place-detail').hidden = true;
  left?.selectPlace(null);
  right?.selectPlace(null);
  for (const button of $('map-places').children) button.setAttribute('aria-pressed', 'false');
}

function showPlace(id, panel) {
  const [name, , description, sourceId] = places[id];
  const detail = $('place-detail');
  detail.replaceChildren(el('strong', name), el('p', description), link('Consulta la fonte ↗', sources[sourceId].url));
  detail.hidden = false;
  for (const button of $('map-places').children) button.setAttribute('aria-pressed', String(button.dataset.place === id));
  left?.selectPlace(id);
  right?.selectPlace(id);
  panel?.openPlace(id);
}

function renderPlaces(first, second) {
  const container = $('map-places');
  container.replaceChildren();
  const ids = [...new Set([...(first.places ?? []), ...(second?.places ?? [])])];
  for (const id of ids) {
    const button = el('button');
    button.type = 'button';
    button.dataset.place = id;
    button.setAttribute('aria-pressed', 'false');
    const arrow = el('span', '↗︎');
    arrow.setAttribute('aria-hidden', 'true');
    button.append(document.createTextNode(places[id][0]), arrow);
    button.addEventListener('click', () => showPlace(id, left?.markers.has(id) ? left : right));
    container.append(button);
  }
}

function measureFor(chapter) {
  if (chapter.measure) return chapter.measure;
  const epoch = builtData?.epochs.find(item => item.year === chapter.built);
  if (!epoch) return null;
  return [`≈ ${new Intl.NumberFormat('it-IT').format(epoch.hectares)} ha`, `${epoch.year} · Superficie occupata da edifici, stimata nella finestra di studio di 100 km².`];
}

function renderMap() {
  const first = comparing ? getPeriod($('compare-a').value) : active;
  const second = comparing ? getPeriod($('compare-b').value) : null;
  for (const button of $('timeline').children) button.setAttribute('aria-pressed', String(button.dataset.chapter === first.id));
  const firstBoundary = left?.render(first, builtData);
  const secondBoundary = second && right?.render(second, builtData);
  left?.map.closePopup();
  right?.map.closePopup();
  clearPlace();

  const isBuiltComparison = Boolean(second && !first.places && !second.places);
  $('map-period-date').textContent = second ? `${first.shortDate ?? first.date} / ${second.shortDate ?? second.date}` : active.date;
  $('map-period-title').textContent = second ? (isBuiltComparison ? 'La crescita dell’edificato' : 'Due epoche a confronto') : active.title;
  $('map-period-desc').textContent = second
    ? (isBuiltComparison ? 'Le due carte misurano lo stesso quadrato di territorio. Sposta o ingrandisci una carta per osservare la stessa area nell’altra.' : 'Le carte sono sincronizzate. Apri un luogo per leggere le tracce che appartengono a ciascuna epoca.')
    : active.summary;
  $('map-read').hidden = isBuiltComparison;
  $('map-caption-a').textContent = first.title;
  $('map-caption-b').textContent = second?.title ?? '';
  $('key-place').hidden = isBuiltComparison;
  $('key-built').hidden = !builtData || (!first.built && !second?.built);
  $('key-uncertain').hidden = !(firstBoundary || secondBoundary) || isBuiltComparison;
  renderPlaces(first, second);
  $('map-places').hidden = isBuiltComparison;

  const measures = [first, ...(second ? [second] : [])].map(measureFor).filter(Boolean);
  $('map-measure').hidden = !measures.length;
  $('map-measure').replaceChildren(...measures.map(([value, caption]) => {
    const row = el('div', '', 'map-measure-content');
    row.append(el('strong', value), el('p', caption));
    return row;
  }));

  const note = 'La base geografica rappresenta il territorio attuale. I livelli storici mostrano ciò che si può localizzare nelle fonti.';
  $('map-note').textContent = baseFailure ? 'La base geografica è temporaneamente indisponibile. I luoghi restano consultabili.'
    : builtFailure && (first.built || second?.built) ? 'Il livello satellitare è temporaneamente indisponibile.' : note;
}

function showComparison(open) {
  comparing = open;
  $('compare-toggle').setAttribute('aria-pressed', String(open));
  $('compare-settings').hidden = !open;
  $('map-caption-a').hidden = !open;
  $('map-pane-b').hidden = !open;
  $('map-columns').classList.toggle('comparing', open);
  if (open && !right && left) {
    right = new AtlasMap($('map-b'), showPlace);
    right.map.on('moveend', () => followMap(right, left));
    if (baseData) right.addBase(baseData);
  }
  left?.map.invalidateSize({ pan: false });
  if (open && right) {
    right.map.invalidateSize({ pan: false });
    followMap(left, right);
  }
  renderMap();
}

function selectChapter(chapter, refit) {
  if (!chapter) return;
  active = chapter;
  $('chapter-select').value = chapter.id;
  $('compare-a').value = chapter.id;
  if (refit) setExtent(chapter.view);
  const url = new URL(location.href);
  url.searchParams.set('epoca', chapter.id);
  window.history.replaceState(null, '', url);
  renderMap();
  renderChapter();
}

const lightbox = $('lightbox');

function openImage(item) {
  $('lightbox-image').src = `media/${item.file}`;
  $('lightbox-image').alt = item.alt;
  $('lightbox-title').textContent = item.title;
  $('lightbox-caption').textContent = `${item.type}. ${item.credit}`;
  $('lightbox-source').href = item.url;
  $('lightbox-source').target = '_blank';
  $('lightbox-source').rel = 'noopener noreferrer';
  $('lightbox-license').hidden = !item.license;
  if (item.license) $('lightbox-license').href = item.license;
  lightbox.showModal();
}

function figureFor(item) {
  const figure = el('figure', '', 'visual-card');
  const button = el('button', '', 'visual-button');
  button.type = 'button';
  button.setAttribute('aria-label', `Ingrandisci l’immagine ${item.title}`);
  const img = el('img');
  img.src = `media/${item.file}`;
  img.alt = item.alt;
  img.loading = 'lazy';
  img.decoding = 'async';
  const zoom = el('span', '↗︎', 'enlarge');
  zoom.setAttribute('aria-hidden', 'true');
  button.append(img, zoom);
  button.addEventListener('click', () => openImage(item));
  const caption = el('figcaption');
  caption.append(el('span', item.type, 'visual-type'), el('br'), el('strong', item.title), el('p', item.credit));
  figure.append(button, caption);
  return figure;
}

function renderChapter() {
  $('chapter-date').textContent = active.date;
  $('chapter-title').textContent = active.title;
  $('chapter-lead').textContent = active.intro;
  $('chapter-text').replaceChildren(...active.paragraphs.map(text => el('p', text)));
  $('chapter-evidence').replaceChildren(el('strong', 'Una domanda per leggere le tracce'), el('p', active.question));
  $('chapter-sources').replaceChildren(...active.sources.map(id => {
    const li = el('li');
    li.append(link(sources[id].title, sources[id].url));
    return li;
  }));
  const visuals = $('chapter-media');
  visuals.replaceChildren(...active.media.map(key => figureFor(media[key])));
  $('chapter').classList.toggle('text-only', !active.media.length);
  const index = chapters.indexOf(active);
  $('chapter-prev').disabled = index === 0;
  $('chapter-next').disabled = index === chapters.length - 1;
  if (active.id === 'oggi') {
    const compareLink = el('button', 'Confronta l’edificato 1975–2020', 'button outline');
    compareLink.type = 'button';
    compareLink.addEventListener('click', () => {
      compareBuilt();
      location.hash = 'mappa';
    });
    $('chapter-evidence').append(compareLink);
  }
}

function turnChapter(offset) {
  const chapter = chapters[chapters.indexOf(active) + offset];
  if (!chapter) return;
  selectChapter(chapter, true);
  $('chapter-title').focus();
}

function compareBuilt() {
  $('compare-a').value = '1975';
  $('compare-b').value = '2020';
  showComparison(true);
  setExtent('city');
  if (left && builtData) {
    left.map.fitBounds(builtData.bounds, { animate: false, padding: [22, 46] });
    followMap(left, right);
  }
}

function appendSources() {
  for (const source of Object.values(sources)) {
    const line = el('li');
    line.append(link(source.title, source.url), el('span', source.detail));
    $('bibliography').append(line);
  }
  $('gallery').append(...['passo', 'arpi', 'romana', 'arco', 'tratturo', 'cartolina', 'guerra', 'stazioneOggi', 'cattedrale', 'piazza', 'piazzaOggi'].map(key => figureFor(media[key])));
}

async function readData(file) {
  const response = await fetch(file);
  if (!response.ok) throw new Error(`Impossibile leggere la carta: ${file}`);
  return response.json();
}

buildMap();
buildTimeline();
appendSources();
selectChapter(active, true);
$('compare-toggle').addEventListener('click', () => {
  if (!comparing) {
    $('compare-a').value = active.id;
    $('compare-b').value = active.id === 'oggi' ? 'ferrovia' : 'oggi';
  }
  showComparison(!comparing);
});
$('compare-built').addEventListener('click', compareBuilt);
$('chapter-prev').addEventListener('click', () => turnChapter(-1));
$('chapter-next').addEventListener('click', () => turnChapter(1));
$('close-image').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', event => {
  if (event.target !== lightbox) return;
  const box = lightbox.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) lightbox.close();
});

Promise.allSettled([readData('geodata/base.json'), readData('geodata/edificato.json')]).then(([base, built]) => {
  if (base.status === 'fulfilled') {
    baseData = base.value;
    left?.addBase(baseData);
    right?.addBase(baseData);
  } else {
    baseFailure = true;
  }
  if (built.status === 'fulfilled') builtData = built.value;
  else builtFailure = true;
  renderMap();
});
