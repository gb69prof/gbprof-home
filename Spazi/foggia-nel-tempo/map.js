import { places } from './history.js';

const L = window.L;
const limits = [[41.28, 15.23], [41.65, 15.87]];
const territory = [[41.378, 15.427], [41.564, 15.678]];
const centre = [[41.439, 15.517], [41.485, 15.581]];

const styles = {
  urban: { color: '#c4c5b2', weight: 1, fillColor: '#d4d5c4', fillOpacity: 0.54 },
  highway: { color: '#aa9d7e', weight: 2, opacity: 0.78 },
  road: { color: '#a6a48b', weight: 1.2, opacity: 0.56 },
  railway: { color: '#777969', weight: 1.35, opacity: 0.78, dashArray: '3 4' },
  water: { color: '#688d94', weight: 1.6, opacity: 0.78 },
};

const boundaries = {
  medioevo: {
    name: 'Nucleo storico · perimetro indicativo',
    points: [[41.4649, 15.5428], [41.4663, 15.5451], [41.4654, 15.5472], [41.4627, 15.5478], [41.4605, 15.5457], [41.4617, 15.5428]],
  },
};

function textElement(tag, text, className) {
  const element = document.createElement(tag);
  element.textContent = text;
  if (className) element.className = className;
  return element;
}

export class AtlasMap {
  constructor(element, onPlace) {
    this.map = L.map(element, {
      zoomControl: false, scrollWheelZoom: false, minZoom: 9, maxZoom: 17,
      maxBounds: limits, maxBoundsViscosity: 0.8, attributionControl: false,
      zoomSnap: 0.25, zoomDelta: 0.75, preferCanvas: true, zoomAnimation: false,
    });
    L.control.zoom({ position: 'bottomright', zoomInTitle: 'Ingrandisci', zoomOutTitle: 'Riduci' }).addTo(this.map);
    L.control.scale({ imperial: false, position: 'bottomleft', maxWidth: 72 }).addTo(this.map);
    const attribution = L.control.attribution({ position: 'bottomright', prefix: false }).addTo(this.map);
    attribution.addAttribution('<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap</a>');
    this.onPlace = onPlace;
    this.base = L.layerGroup().addTo(this.map);
    this.thematic = L.layerGroup().addTo(this.map);
    this.sites = L.layerGroup().addTo(this.map);
    this.markers = new Map();
    this.attribution = attribution;
    this.fit('land');
  }

  addBase(data) {
    L.geoJSON(data, {
      interactive: false,
      filter: feature => feature.geometry.type !== 'Point',
      style: feature => styles[feature.properties.kind] ?? styles.road,
    }).addTo(this.base);

    for (const feature of data.features.filter(feature => feature.geometry.type === 'Point')) {
      const [lon, lat] = feature.geometry.coordinates;
      const { name, kind } = feature.properties;
      const city = kind === 'city';
      L.tooltip({ permanent: true, direction: 'center', className: `map-label${city ? ' basemap-city' : ''}` })
        .setContent(textElement('span', name)).setLatLng([lat, lon]).addTo(this.base);
    }
  }

  fit(area) {
    const bounds = area === 'city' ? centre : territory;
    this.map.fitBounds(bounds, { animate: false, padding: [18, 28], maxZoom: area === 'city' ? 14 : 12 });
  }

  render(chapter, builtData) {
    this.thematic.clearLayers();
    this.sites.clearLayers();
    this.markers.clear();
    this.attribution.removeAttribution('JRC · GHSL');
    const epoch = builtData?.epochs.find(item => item.year === chapter.built);
    if (epoch) {
      const overlay = L.imageOverlay(epoch.file, builtData.bounds, { opacity: 0.84, interactive: false });
      overlay.addTo(this.thematic);
      L.rectangle(builtData.window ?? builtData.bounds, {
        color: '#8d644d', weight: 1, opacity: 0.62, fill: false, dashArray: '4 5', interactive: false,
      }).addTo(this.thematic);
      this.attribution.addAttribution('JRC · GHSL');
    }
    const boundary = boundaries[chapter.id];
    if (boundary) {
      L.polygon(boundary.points, { color: '#944c32', weight: 2, fillOpacity: 0.15, dashArray: '5 6' })
        .bindTooltip(boundary.name, { sticky: true }).addTo(this.thematic);
    }

    for (const id of chapter.places ?? []) {
      const [name, coordinates] = places[id];
      const icon = L.divIcon({ className: 'settlement-marker', html: '<span aria-hidden="true"></span>', iconSize: [20, 20], iconAnchor: [10, 10] });
      const marker = L.marker(coordinates, { icon, title: name, alt: name, riseOnHover: true })
        .bindTooltip(textElement('span', name), { className: 'settlement', direction: 'top', offset: [0, -9] })
        .on('click', () => this.onPlace(id, this));
      marker.addTo(this.sites);
      marker.getElement()?.setAttribute('aria-label', name);
      this.markers.set(id, marker);
    }
    return Boolean(boundary);
  }

  selectPlace(id) {
    for (const [place, marker] of this.markers) marker.getElement()?.classList.toggle('is-selected', place === id);
  }

  openPlace(id) {
    const marker = this.markers.get(id);
    if (!marker) return;
    const [name, coordinates, description] = places[id];
    const content = document.createElement('div');
    content.append(textElement('strong', name), textElement('p', description));
    L.popup({ closeButton: true, maxWidth: 265, autoPanPaddingTopLeft: [15, 62], autoPanPaddingBottomRight: [20, 35] })
      .setLatLng(coordinates).setContent(content).openOn(this.map);
  }
}
