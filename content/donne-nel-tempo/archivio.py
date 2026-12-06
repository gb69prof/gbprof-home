"""Gestione riproducibile dell'archivio. Python 3.9+ senza dipendenze esterne."""
import argparse
import hashlib
import json
import re
import sys
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor
from datetime import date, datetime
from html import escape
from pathlib import Path
from urllib.parse import urlsplit, quote
from urllib.request import Request, urlopen
from zoneinfo import ZoneInfo

ROOT = Path(__file__).resolve().parent
SITE = ROOT.parents[1] / 'Spazi' / 'donne-nel-tempo'
SITE_URL = 'https://gbprof.it/Spazi/donne-nel-tempo/'
STATES = ('da studiare', 'in lavorazione', 'in revisione', 'controversa', 'pubblicata')
SECTIONS = ('Identità', 'Biografia', 'Contesto storico', 'Testimonianze', 'La sua voce',
            'Problemi storiografici', 'Iconografia', 'Eredità')
TYPES = {'Documentaria', 'Letteraria', 'Studio', 'Controversa'}
SLUG = re.compile(r'[a-z0-9]+(?:-[a-z0-9]+)*')
def verify(condition, message):
    if not condition:
        raise ValueError(message)
def read(path):
    return json.loads(path.read_text(encoding='utf-8'))
def e(value):
    return escape(str(value), quote=True)
def js(value):
    return json.dumps(value, ensure_ascii=False, separators=(',', ':')) + '\n'
def valid_date(value):
    return date.fromisoformat(value).isoformat() == value
def unique(values, message):
    values = list(values)
    verify(len(set(values)) == len(values), message)

def check_iconography(icon, sources, ident):
    error = f'{ident}: iconografia'
    verify(isinstance(icon, dict), error)
    for key in ('tipo', 'titolo', 'provenienza', 'lettura', 'credito', 'licenza'):
        verify(isinstance(icon.get(key), str) and icon[key].strip(), f'{error}: {key}')
    verify(icon.get('fonte') in sources and valid_date(icon['verificata']), error)
    for key in ('originale', 'licenza_url', 'credito_url'):
        if key == 'credito_url' and key not in icon:
            continue
        url = urlsplit(icon.get(key, ''))
        verify(url.scheme == 'https' and url.hostname, f'{error}: {key}')
    if icon['tipo'] == 'Consultabile presso la fonte':
        verify(icon.get('motivo') and not any(k in icon for k in ('file', 'miniatura')), error)
        return
    for key in ('alt', 'modifiche'):
        verify(isinstance(icon.get(key), str) and icon[key].strip(), f'{error}: {key}')
    for key in ('file', 'miniatura'):
        filename = icon.get(key, '')
        verify(re.fullmatch(r'[a-z0-9-]+\.webp', filename) and (SITE/filename).is_file(), f'{error}: {key}')

def load():
    catalog = read(ROOT / 'repertorio.json')
    verify(catalog['versione'] == 1, 'Versione del repertorio sconosciuta')
    rows = catalog['figure']
    unique((r['id'] for r in rows), 'ID duplicato')
    unique((r['nome'].strip().casefold() for r in rows), 'Nome duplicato')
    ranks = [r['priorita'] for r in rows if r['priorita'] is not None]
    verify(sorted(ranks) == list(range(1,101)), 'Il nucleo deve coprire le posizioni 1–100')
    ids = {r['id'] for r in rows}
    cards = {}
    for r in rows:
        ident = r['id']
        verify(SLUG.fullmatch(ident) and r['epoca'] and r['nome'] and r['stato'] in STATES, f'Voce non valida: {ident}')
        if r['stato'] != 'pubblicata':
            continue
        c = read(ROOT / 'schede' / (ident+'.json'))
        verify(c['id'] == ident and valid_date(c['revisione']), f'Identità o revisione: {ident}')
        for key in ('ambito','cronologia','luogo','sommario','documento','domanda'):
            verify(isinstance(c[key],str) and c[key].strip(), f'{ident}: {key}')
        verify(isinstance(c['anno_ordinamento'],int) and c['anno_ordinamento'] != 0, f'{ident}: anno per la cronologia')
        sources = {s['id']:s for s in c['fonti']}
        unique((s['id'] for s in c['fonti']), f'{ident}: fonti duplicate')
        unique((s['url'] for s in c['fonti']), f'{ident}: URL ripetuto')
        verify(len(sources)>=2 and any(s['tipo'] in ('Letteraria','Documentaria') for s in sources.values())
               and any(s['tipo']=='Studio' for s in sources.values()), f'{ident}: attestazione e studio richiesti')
        for k,s in sources.items():
            u = urlsplit(s['url'])
            verify(SLUG.fullmatch(k) and u.scheme=='https' and u.hostname and s['tipo'] in TYPES
                   and s['riferimento'].strip() and valid_date(s['consultata']), f'{ident}: fonte {k}')
        verify(tuple(s['titolo'] for s in c['sezioni']) == SECTIONS, f'{ident}: struttura incompleta')
        for s in c['sezioni']:
            verify(s['testo'].strip() and s['fonti'] and set(s['fonti'])<=sources.keys(), f"{ident}: {s['titolo']}")
            if s['titolo'] == 'Biografia':
                paragraphs = s['testo'].split('\n\n')
                notes = s.get('riferimenti_paragrafi', [])
                verify(len(notes) == len(paragraphs) and all(p.strip() for p in paragraphs),
                       f'{ident}: ogni paragrafo biografico richiede le sue fonti')
                verify(all(isinstance(refs, list) and refs and set(refs) <= set(s['fonti']) for refs in notes),
                       f'{ident}: riferimento biografico mancante o sconosciuto')
        check_iconography(c.get('iconografia'), sources, ident)
        for image in c.get('immagini',[]):
            verify(re.fullmatch(r'[a-z0-9-]+\.webp',image['file']) and (SITE/image['file']).is_file()
                   and image['didascalia'] and image['fonte'] in sources, f'{ident}: immagine')
        cards[ident] = c
    for path in (ROOT/'schede').glob('*.json'):
        verify(path.stem in ids, f'Scheda orfana: {path.name}')
    runs = {}
    published = []
    for path in sorted((ROOT/'registro').glob('*.json')):
        run = read(path)
        verify(run['data']==path.stem and valid_date(path.stem), f'Data registro: {path}')
        for k in ('nuove','revisioni','attivita','errori','verifiche','da_fare'):
            verify(isinstance(run[k],list), f'Campo registro: {k}')
        verify(len(run['nuove'])<=5 and set(run['nuove'] + run['revisioni'])<=ids, f'Lotto non valido: {path}')
        published.extend(run['nuove'])
        runs[path.stem]=run
    unique(published,'Prima pubblicazione duplicata nel registro')
    verify(set(cards)<=set(published),'Manca il lotto di prima pubblicazione')
    return rows, catalog['dossier'], cards, runs

def page(title, body, current='', prefix='', script=False):
    nav = []
    for label, path in [('Schede','index.html'),('Repertorio','repertorio.html'),('Percorsi','percorsi.html'),('Metodo','metodo.html')]:
        active = ' aria-current="page"' if label==current else ''
        nav.append(f'<a href="{prefix}{path}"{active}>{label}</a>')
    return f"""<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#103b38"><title>{e(title)} · Donne nel tempo | gbprof</title><link rel="stylesheet" href="{prefix}stile.css">{'<script src="catalogo.js" defer></script>' if script else ''}</head><body><a class="skip" href="#lettura">Vai al contenuto</a><header><div class="wrap mast"><a class="brand" href="{prefix}index.html">Libera <span>/ Donne nel tempo</span></a><nav aria-label="Archivio">{''.join(nav)}</nav></div></header><main id="lettura" class="wrap">{body}</main><footer><div class="wrap foot"><a href="/#lezioni">← Lezioni di gbprof</a><span>Libera · Donne nel tempo</span><a href="{prefix}metodo.html">Metodo e crediti</a></div></footer></body></html>\n"""

def portrait(icon, sources):
    visual = ''
    if icon.get('file'):
        visual = f'<img class="portrait-image" src="../../{e(icon["file"])}" alt="{e(icon["alt"])}">'
    credit = e(icon['credito'])
    if icon.get('credito_url'):
        credit = f'<a href="{e(icon["credito_url"])}">{credit}</a>'
    return f'''<figure class="portrait">{visual}<figcaption><span class="source-type">{e(icon['tipo'])}</span><strong>{e(icon['titolo'])}</strong><span>{e(icon['provenienza'])}</span><p>{e(icon['lettura'])}</p><p class="image-credit">{credit} <a href="{e(icon['licenza_url'])}">{e(icon['licenza'])}</a>. {e(icon['modifiche'] if visual else icon['motivo'])}</p><div class="image-links"><a href="{e(sources[icon['fonte']])}">Scheda dell’opera</a><a href="{e(icon['originale'])}">Immagine originale</a></div></figcaption></figure>'''

def card_page(row,c):
    src = {s['id']:i for i,s in enumerate(c['fonti'],1)}
    aside = ''.join(f'<a href="#s{i}">{e(t)}</a>' for i,t in enumerate(SECTIONS,1))
    text = []
    for i,s in enumerate(c['sezioni'],1):
        refs=''.join(f'<a href="#fonte-{e(k)}">Fonte {src[k]}</a>' for k in s['fonti'])
        prose = f'<p>{e(s["testo"])}</p><div class="refs">{refs}</div>'
        if s['titolo'] == 'Biografia':
            passages = []
            for paragraph, keys in zip(s['testo'].split('\n\n'), s['riferimenti_paragrafi']):
                notes = ' '.join(f'<a href="#fonte-{e(k)}" aria-label="Fonte {src[k]}">[{src[k]}]</a>' for k in keys)
                passages.append(f'<p>{e(paragraph)} <span class="richiami">{notes}</span></p>')
            prose = ''.join(passages)
        art=''
        if s['titolo']=='Iconografia':
            for im in c.get('immagini',[]):
                art+=f'<figure><img src="../../{e(im["file"])}" alt="{e(im["didascalia"].split(". ")[0])}" loading="lazy"><figcaption>{e(im["didascalia"])} <a href="#fonte-{e(im["fonte"])}">Catalogo</a></figcaption></figure>'
        text.append(f'<section id="s{i}"><h2>{e(s["titolo"])}</h2>{prose}'+ (f'<div class="illustrations">{art}</div>' if art else '')+'</section>')
    bib=''.join(f'<li id="fonte-{e(s["id"])}"><span class="source-type">{e(s["tipo"])}</span><a href="{e(s["url"])}">{e(s["riferimento"])}</a> <small>Consultata il {e(s["consultata"])}</small></li>' for s in c['fonti'])
    figure = portrait(c['iconografia'], {s['id']:s['url'] for s in c['fonti']})
    body=f'''<div class="paperhead"><div><p class="eyebrow">{e(c['ambito'])}</p><h1>{e(row['nome'])}</h1><p class="lead">{e(c['sommario'])}</p><dl class="data"><div><dt>Quando</dt><dd>{e(c['cronologia'])}</dd></div><div><dt>Dove</dt><dd>{e(c['luogo'])}</dd></div></dl><p class="salta-biografia"><a href="#s2">Leggi la biografia ↓</a></p></div>{figure}</div><div class="reading"><aside class="contents" aria-label="Indice della scheda"><p class="eyebrow">In questa scheda</p>{aside}<a href="#fonti">Fonti e studi</a></aside><article>{''.join(text)}<section class="note"><h2>Al lavoro con la fonte</h2><p>{e(c['domanda'])}</p></section><section id="fonti"><h2>Fonti e studi</h2><ol class="sources">{bib}</ol><small>Revisione scientifica del {e(c['revisione'])} · Libera per gbprof</small></section><a href="../../repertorio.html">Torna al repertorio →</a></article></div>'''
    return page(row['nome'],body,'Schede','../../')

def row_link(r,c):
    thumb = c['iconografia'].get('miniatura')
    image = f'<img src="{e(thumb)}" alt="" width="72" height="72" loading="lazy">' if thumb else ''
    return f'''<a class="row" href="schede/{e(r['id'])}/"><span class="row-identity">{image}<span><strong>{e(r['nome'])}</strong><small>{e(c['cronologia'])} · {e(c['luogo'])}</small></span></span><em>{e(c['documento'])}</em><span class="arrow" aria-hidden="true">↗</span></a>'''

def intro(tag,title,description):
    return f'<div class="intro"><p class="eyebrow">{e(tag)}</p><h1>{e(title)}</h1><p>{e(description)}</p></div>'

def table_row(r):
    name = e(r['nome'])
    if r['stato']=='pubblicata':
        name=f'<a href="schede/{e(r["id"])}/">{name}</a>'
    group=f'Nucleo {r["priorita"]}' if r['priorita'] else 'Ampliamento'
    return f'<tr><td>{name}</td><td>{e(r["epoca"])}</td><td>{group}</td><td>{e(r["stato"])}</td></tr>'

def filters(rows):
    fields='<label>Cerca un nome o un tema<input id="cerca" name="cerca" type="search" placeholder="Es. Enheduanna"></label>'
    for label,key,values in [('Epoca','epoca',dict.fromkeys(r['epoca'] for r in rows)),('Lavorazione','stato',STATES),('Selezione','lista',['Nucleo','Ampliamento'])]:
        opts=''.join(f'<option>{e(v)}</option>' for v in values)
        fields+=f'<label>{label}<select name="{key}"><option value="">Tutte</option>{opts}</select></label>'
    return '<form class="filters" hidden>'+fields+'</form>'

def dossier_html(dossier):
    def listing(group):
        return '<ul>'+''.join('<li>'+e(x['voce'])+'</li>' for x in dossier if x['gruppo']==group)+'</ul>'
    return '<div class="block" id="altri-dossier"><h2>Tra storia e leggenda</h2><p>Storicità e trasmissione da esaminare caso per caso. Queste voci sono escluse dal conteggio biografico.</p>'+listing('C')+'<h2>Le donne senza nome</h2><p>Esistenze sottratte all’oblio. Una sepoltura documenta una persona vissuta. Un’immagine attesta una rappresentazione, la cui identità può restare ignota. Questi dossier hanno un indice proprio.</p>'+listing('D')+'</div>'

def outputs(rows, dossier, cards, runs):
    out={}
    lookup={r['id']:r for r in rows}
    order=[ident for run in reversed(list(runs.values())) for ident in run['nuove'] if ident in cards]
    most_recent=''.join(row_link(lookup[k],cards[k]) for k in order[:12])
    hero='<div class="hero"><div class="hero-copy"><p class="eyebrow">Libera · Archivio storico</p><h1>Donne nel tempo</h1><p class="lead">Vite, voci e testimonianze della storia, dalle prime civiltà al presente.</p><a class="button" href="repertorio.html">Esplora il repertorio →</a></div><img src="copertina.webp" width="1200" height="800" alt="Illustrazione editoriale: mani controluce reggono una lastra con un volto femminile."></div>'
    heading='Ultime schede' if len(cards)>12 else 'Le schede pubblicate'
    out['index.html']=page('Archivio storico',hero+f'<div class="sectionhead"><h2>{heading}</h2><p>{len(cards)} pubblicate · {len(rows)} figure in repertorio</p></div>'+most_recent+'<div class="note"><p><a href="percorsi.html">Segui una cronologia o un percorso tematico →</a></p><p><a href="repertorio.html#altri-dossier">Tra storia e leggenda · Le donne senza nome →</a></p></div>','Schede')
    records=[]
    for r in rows:
        c=cards.get(r['id'],{})
        records.append({**r,'lista':'Nucleo' if r['priorita'] else 'Ampliamento','varianti':' '.join(c.get('varianti',[])),'luogo':c.get('luogo',''),'ambito':c.get('ambito','')})
        if c:
            out[f'schede/{r["id"]}/index.html']=card_page(r,c)
    out['indice.json']=js(records)
    top=intro('Indice generale','Il repertorio',f'{len(rows)} figure, di cui 100 nel nucleo fondativo e {len(rows)-100} nel repertorio ampliato. Le voci da studiare seguono le denominazioni del documento di progetto. Ogni biografia pubblicata rimanda alle sue fonti.')
    top+='<p><a href="#altri-dossier">Consulta anche i dossier sulla tradizione e sulle donne senza nome ↓</a></p>'
    parts=[rows[i:i+100] for i in range(0,len(rows),100)]
    def file(i):
        return 'repertorio.html' if i==0 else f'repertorio-{i+1}.html'
    for i,part in enumerate(parts):
        nav=' '.join(f'<a href="{file(j)}">{j*100+1}–{min((j+1)*100,len(rows))}</a>' for j in range(len(parts)) if j in {0,i-1,i,i+1,len(parts)-1})
        table='<table class="catalog"><thead><tr><th>Nome</th><th>Epoca</th><th>Selezione</th><th>Stato</th></tr></thead><tbody>'+''.join(table_row(r) for r in part)+'</tbody></table>'
        pager='<div class="pager" hidden><button>Precedente</button><span></span><button>Successiva</button></div>'
        body=top+(filters(rows) if i==0 else '')+'<p class="result-count" role="status" aria-live="polite"></p>'+table+pager+'<nav class="static-pages" aria-label="Pagine del repertorio">'+nav+'</nav>'+dossier_html(dossier)
        out[file(i)]=page('Il repertorio',body,'Repertorio',script=i==0)
    groups=defaultdict(list)
    themes=defaultdict(list)
    for ident in sorted(cards, key=lambda k: cards[k]['anno_ordinamento']):
        row=lookup[ident]
        groups[row['epoca']].append(ident)
        themes[cards[ident]['ambito']].append(ident)
    def links(identifiers,with_date=False):
        return '<ul>'+''.join(f'<li><a href="schede/{e(k)}/">{e(lookup[k]["nome"])}</a>'+(' · '+e(cards[k]['cronologia']) if with_date else '')+'</li>' for k in identifiers)+'</ul>'
    route=intro('Schede pubblicate','Cronologie e percorsi','Segui le tracce disponibili per epoca o scegli una domanda attraverso il tema della scheda.')
    route+='<div class="block"><h2>Per epoca</h2>'
    for group,identifiers in groups.items():
        route+=f'<h3>{e(group)}</h3>'+links(identifiers,True)
    route+='<h2>Per tema</h2>'
    for theme,identifiers in sorted(themes.items()):
        route+=f'<h3>{e(theme)}</h3>'+links(identifiers)
    out['percorsi.html']=page('Cronologie e percorsi',route+'</div>','Percorsi')
    out['metodo.html']=page('Il metodo',intro('Criteri editoriali','Il metodo','Ogni scheda parte da una traccia. La domanda storica nasce da ciò che quella traccia permette di conoscere della vita di una donna.')+'''<div class="block"><h2>Dal documento alla vita</h2><p>Una lettera può conservare parole proprie oppure quelle di chi scrive a una donna. Un atto di vendita può nominare una lavoratrice che le cronache ignorano. Nella biografia seguiamo la persona attraverso gli episodi che le fonti permettono di datare e mettere in relazione. I numeri tra parentesi quadre alla fine di ciascun paragrafo portano ai documenti e agli studi su cui si fonda il racconto. Dove le tracce si interrompono, indichiamo che cosa rimane sconosciuto.</p><h2>Come leggere le fonti</h2><p><strong>Documentaria.</strong> Iscrizioni, lettere, reperti, atti e testimonianze materiali. Conta il rapporto fra il documento e la persona.</p><p><strong>Letteraria.</strong> Un’opera trasmessa dai manoscritti conserva una voce, un genere, una tradizione di attribuzione.</p><p><strong>Controversa.</strong> L’identificazione o l’interpretazione divide gli studiosi. La scheda spiega su quale punto e perché.</p><p><strong>Studio.</strong> Un’edizione critica, un catalogo scientifico o una ricerca aiutano a confrontare le testimonianze. I riferimenti sono consultabili sotto ogni sezione.</p><h2>Come cresce l’archivio</h2><p>Le prime cento figure aprono un percorso mondiale che comprende il lavoro, la schiavitù, la libertà, la cultura e la vita quotidiana. Per le persone viventi le interpretazioni sono datate e circoscritte ai fatti verificabili. Una scheda incerta resta in revisione. L’indice conserva il suo posto e il registro documenta ogni correzione.</p><h2>Crediti delle immagini</h2><p>La copertina è un’illustrazione editoriale realizzata con IA per questo archivio. Il volto sulla lastra è immaginario. Ogni scheda si apre con una fotografia o una raffigurazione identificata da un museo, un archivio o un’edizione scientifica. La didascalia indica data, provenienza, ragioni dell’identificazione e diritti. Per i ritratti postumi indichiamo la distanza dalla vita della protagonista. Se il volto è sconosciuto, presentiamo una traccia materiale della sua vita e spieghiamo che cosa resta ignoto. Se la riproduzione è riservata, si può consultare l’originale presso l’istituzione.</p><h2>Curatela e correzioni</h2><p>Progetto di Gianfranco (gbprof), ricerca e redazione con Libera. Le segnalazioni possono indicare la scheda, il passo e la fonte da riesaminare.</p><p><a href="mailto:gb.prof.69@gmail.com">Scrivi a gbprof</a></p></div>''','Metodo')
    return out

def build(out, check=False):
    expected=set(out)
    managed={p.relative_to(SITE).as_posix() for p in SITE.glob('schede/*/index.html')}
    managed.update(p.name for p in SITE.glob('repertorio-*.html'))
    obsolete=managed-expected
    differences=[]
    for rel, data in out.items():
        path=SITE/rel
        if path.is_file() and path.read_bytes()==data.encode('utf-8'):
            continue
        differences.append(rel)
        if not check:
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(data.encode('utf-8'))
    if check:
        verify(not differences and not obsolete, 'Uscite da rigenerare: '+', '.join(sorted(set(differences)|obsolete)))
    else:
        for rel in obsolete:
            (SITE/rel).unlink()
    return len(differences)+len(obsolete)

def queue(rows, runs, day):
    today=runs.get(day)
    if today:
        return {'data':day,'esito':'lotto già registrato','nuove':today['nuove'],'da_fare':today['da_fare']}
    unfinished=[r for r in rows if r['stato']!='pubblicata']
    if any(r['priorita'] is not None for r in unfinished):
        unfinished=sorted((r for r in unfinished if r['priorita'] is not None),key=lambda r:r['priorita'])
    active=[r for r in unfinished if r['stato']!='controversa']
    return {'data':day,'esito':'proposta','prossime':[{'id':r['id'],'nome':r['nome'],'stato':r['stato']} for r in active[:5]],
            'sospese':[r['id'] for r in unfinished if r['stato']=='controversa']}

def live(out,cards,runs,batch):
    verify(batch in runs, 'Lotto mancante: '+batch)
    paths={'index.html','repertorio.html','percorsi.html','metodo.html','indice.json','catalogo.js','stile.css','accesso.webp','copertina.webp'}
    for k in runs[batch]['nuove']+runs[batch]['revisioni']:
        if k in cards:
            paths.add(f'schede/{k}/index.html')
            icon = cards[k]['iconografia']
            if icon.get('file'):
                paths.update((icon['file'], icon['miniatura']))
            paths.update(im['file'] for im in cards[k].get('immagini',[]))
    def check_file(path):
        local=(SITE/path).read_bytes()
        digest=hashlib.sha256(local).hexdigest()
        suffix='?revisione='+digest[:16]
        url=SITE_URL+quote(path)+suffix
        with urlopen(Request(url,headers={'User-Agent':'gbprof-verifica/1.0'}),timeout=35) as response:
            verify(response.status==200 and hashlib.sha256(response.read()).hexdigest()==digest,'Hash online diverso: '+path)
        return path,digest
    with ThreadPoolExecutor(max_workers=5) as pool:
        checked=dict(pool.map(check_file,sorted(paths)))
    with urlopen('https://gbprof.it/?archivio='+hashlib.sha256(out['index.html'].encode()).hexdigest()[:12],timeout=35) as response:
        source=response.read().decode()
    from html.parser import HTMLParser
    class Entry(HTMLParser):
        inside=False
        depth=0
        link=False
        image=False
        def handle_starttag(self,tag,attrs):
            a=dict(attrs)
            if tag=='section' and a.get('id')=='lezioni':
                self.inside=True
            if self.inside and tag=='section':
                self.depth+=1
            if self.inside and tag=='a' and a.get('href')=='/Spazi/donne-nel-tempo/':
                self.link=True
            if self.inside and tag=='img' and a.get('src')=='/Spazi/donne-nel-tempo/accesso.webp':
                self.image=True
        def handle_endtag(self,tag):
            if self.inside and tag=='section':
                self.depth-=1
                self.inside=self.depth>0
    entry=Entry()
    entry.feed(source)
    verify(entry.link and entry.image,'Ingresso Lezioni assente dalla homepage pubblica')
    return {'lotto':batch,'verificato_il':datetime.now(ZoneInfo('Europe/Rome')).isoformat(timespec='seconds'),
            'homepage_lezioni':True,'sha256_conformi':checked}

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('azione',choices=('build','check','coda','verifica-online'))
    parser.add_argument('--data',default=datetime.now(ZoneInfo('Europe/Rome')).date().isoformat())
    args=parser.parse_args()
    verify(valid_date(args.data),'Data non valida')
    rows,dossier,cards,runs=load()
    if args.azione=='coda':
        print(json.dumps(queue(rows,runs,args.data),ensure_ascii=False,indent=2))
        return
    out=outputs(rows,dossier,cards,runs)
    changed=build(out,check=args.azione!='build')
    if args.azione=='verifica-online':
        print(json.dumps(live(out,cards,runs,args.data),ensure_ascii=False,indent=2))
    else:
        print(f'{len(rows)} figure, {len(dossier)} dossier separati, {len(cards)} schede, {changed} file da aggiornare.')
if __name__=='__main__':
    try:
        main()
    except (ValueError, OSError, KeyError, TypeError) as exc:
        sys.exit(f'Verifica interrotta: {exc}')
