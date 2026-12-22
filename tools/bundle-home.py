from pathlib import Path
import base64,re
r=Path(__file__).resolve().parents[1]
s=(r/'home-source.html').read_text()
hub=r/'Spazi/libro-aperto'
css=(hub/'indici.css').read_text().split('/* Indici illustrati */',1)[1]
# The three indexes reuse the same image as the homepage.
css=css.replace('url("/Spazi/libro-aperto/biblioteca.webp")','var(--gi-library)')
js=(r/'assets/home.js').read_text()+'\n'+(hub/'indici.js').read_text()
s=re.sub(r'<link rel="preload"[^>]+>','',s)
s=s.replace('<link rel="stylesheet" href="assets/style.css">','<style>'+css+'''
.directory-view{display:none}
.directory-view:target{display:block}
.directory-view:has(:target){display:block}
body:has(>.directory-view:target,>.directory-view :target)>#home-view{display:none}
</style>''')
s=s.replace('<script src="assets/home.js" defer></script>','')
s=s.replace('<body>','<body><div id="home-view">')
s=s.replace('href="lezioni.html"','href="#lezioni"').replace('href="strumenti.html"','href="#strumenti"').replace('href="/Spazi/"','href="#spazi"')
book_css=(r/'assets/libro.css').read_text()
# Embed the approved artwork in the self-contained public entrypoint.
home_art=base64.b64encode((r/'assets/home-illustrata.webp').read_bytes()).decode()
book_css=':root{--gi-library:url("data:image/webp;base64,'+home_art+'")}\n'+book_css.replace('url("/assets/home-illustrata.webp")','var(--gi-library)')
s=s.replace('<link rel="stylesheet" href="assets/libro.css">','<style>'+book_css+'</style>')
art=base64.b64encode((r/'assets/libro-incisione.webp').read_bytes()).decode()
s=s.replace('assets/libro-incisione.webp','data:image/webp;base64,'+art)
panes=''
for name in ['lezioni','strumenti','spazi']:
 page=(r/'Spazi/index.html' if name=='spazi' else r/f'{name}.html').read_text()
 body=re.search(r'<body>(.*?)</body>',page,re.S)[1]
 body=body.replace('<script src="/Spazi/libro-aperto/indici.js?v=1" defer></script>','')
 body=body.replace('href="index.html#porte"','href="#porte"').replace('href="index.html"','href="#top"')
 body=body.replace('href="/#','href="#')
 body=body.replace('href="/"','href="#top"')
 body=body.replace('id="contenuto"',f'id="contenuto-{name}"').replace('href="#contenuto"',f'href="#contenuto-{name}"')
 panes+=f'<section id="{name}" class="directory-view" aria-label="{name.capitalize()}">{body}</section>'
# Publish one self-contained entrypoint. No changes to server routing or other projects.
s=s.replace('</body>', '</div>'+panes+'<script>'+js+'</script></body>')
(r/'index.html').write_text(s)
print('Self-contained page:',len(s.encode()),'bytes')
