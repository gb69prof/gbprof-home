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
def svg(c):
    return '<svg viewBox="0 0 160 140" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="80" cy="70" r="66" stroke-dasharray="2 8" opacity=".35"/>' + c['art'] + '</svg>'
def fill(t, m):
    return re.sub(r'%%([A-Z]+)%%', lambda x: m[x[1]], t)
def tile(c):
    search = esc(' '.join([c['name'], c['tagline'], c['intro'], *c['titles']]))
    count = str(len(c['titles'])) + (' progetto' if len(c['titles']) == 1 else ' progetti')
    return f'<a class="area-card" style="--tone:{c["accent"]}" href="{href(c)}" data-search="{search}"><div class="area-art"><span class="area-number">{c["number"]} /</span><img class="area-photo" src="/Spazi/sezioni/foto/{c["slug"]}.webp" width="400" height="304" alt="" loading="lazy" decoding="async"></div><div class="area-copy"><h3>{esc(c["name"])}</h3><p>{esc(c["tagline"])}</p><span class="area-end"><span>{count}</span><span aria-hidden="true">↗</span></span></div></a>'
def write(path, html):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(html, encoding='utf-8')
hub = (tools / 'spazi-hub.template.html').read_text(encoding='utf-8')
section = (tools / 'spazi-section.template.html').read_text(encoding='utf-8')
write(root / 'Spazi/index.html', fill(hub, {'CARDS': '\n'.join(tile(c) for c in cats)}))
for c in cats:
    nav = ''.join(f'<li><a href="{href(x)}">{esc(x["name"])}</a></li>' for x in cats if x['slug'] != c['slug'])
    note = '<p class="planned">' + esc(data['planned']) + '</p>' if c['slug'] == 'sperimentazione' else ''
    page = fill(section, {'DESC':esc(c['intro']), 'TITLE':esc(c['name']), 'TONE':c['accent'], 'NUMBER':c['number'], 'ART':svg(c), 'PROJECTS':'\n'.join(c['cards']), 'SPECIAL':c['special'], 'NOTE':note, 'NAV':nav})
    write(root / 'Spazi/sezioni' / c['slug'] / 'index.html', page)
print('Vetrine statiche:', 1 + len(cats))
