"""Rigenera le nove vetrine statiche dal catalogo, senza dipendenze."""
import json, re
from html import escape
from pathlib import Path
root = Path(__file__).resolve().parents[1]
tools = root / "tools"
data = json.loads((tools / "spazi-catalogo.json").read_text(encoding="utf-8"))
cats = data["sections"]
def esc(s):
    return escape(str(s), quote=False).replace('"', '&quot;')
def href(c):
    return '/Spazi/sezioni/' + c['slug'] + '/'
def fill(t, m):
    return re.sub(r'%%([A-Z]+)%%', lambda x: m[x[1]], t)
def tile(c):
    search = esc(' '.join([c['name'], c['tagline'], c['intro'], *c['titles']]))
    count = str(len(c['titles'])) + (' progetto' if len(c['titles']) == 1 else ' progetti')
    return f'<a class="area-card" style="--tone:{c["accent"]}" href="{href(c)}" data-search="{search}"><div class="area-art"><span class="area-number">{c["number"]} /</span><img class="area-photo" src="/Spazi/sezioni/foto/{c["slug"]}.webp" width="400" height="304" alt="" loading="lazy" decoding="async"></div><div class="area-copy"><h3>{esc(c["name"])}</h3><p>{esc(c["tagline"])}</p><span class="area-end"><span>{count}</span><span aria-hidden="true">↗</span></span></div></a>'
def entry(c):
    search = esc(' '.join([c['name'], c['tagline'], c['intro'], *c['titles']]))
    roman = ('I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII')[int(c['number']) - 1]
    return f'<a class="entry area-card" href="{href(c)}" data-search="{search}"><span class="entry-line"><b>{esc(c["name"])}</b><i></i><em aria-hidden="true">{roman}</em></span><span class="desc">{esc(c["tagline"])}</span></a>'
def write(path, html):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(html, encoding='utf-8')
hub = (tools / 'spazi-hub.template.html').read_text(encoding='utf-8')
section = (tools / 'spazi-section.template.html').read_text(encoding='utf-8')
write(root / 'Spazi/index.html', fill(hub, {'INDEX':'\n'.join(entry(c) for c in cats), 'CARDS': '\n'.join(tile(c) for c in cats)}))
for c in cats:
    nav = ''.join(f'<li><a href="{href(x)}">{esc(x["name"])}</a></li>' for x in cats if x['slug'] != c['slug'])
    note = '<p class="planned">' + esc(data['planned']) + '</p>' if c['slug'] == 'sperimentazione' else ''
    special, extra = c['special'], ''
    if special:
        if c['slug'] == 'letteratura':
            special = special.replace('class="novel-door nina-door"', 'class="novel-door nina-door" id="nina"')
            extra = '<nav class="extra-nav" aria-label="Romanzi"><a href="#romanzo-libera-title">L’ultima cosa che so ↓</a><a href="#nina">La saga di Nina · Biblioteca privata ↓</a></nav>'
        if c['slug'] == 'arte':
            extra = '<nav class="extra-nav" aria-label="Laboratorio"><a href="#david-goya-title">David e Goya · Il confronto ↓</a></nav>'
        special = '<div class="supplement">' + special + '</div>'
    if note:
        note = '<div class="supplement">' + note + '</div>'
    page = fill(section, {'DESC':esc(c['intro']), 'TITLE':esc(c['name']), 'NUMBER':c['number'], 'SLUG':c['slug'], 'PROJECTS':'\n'.join(c['cards']), 'SPECIAL':special, 'EXTRA':extra, 'NOTE':note, 'NAV':nav})
    write(root / 'Spazi/sezioni' / c['slug'] / 'index.html', page)
print('Vetrine statiche:', 1 + len(cats))
