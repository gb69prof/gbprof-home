from pathlib import Path
import base64,re
r=Path(__file__).resolve().parents[1]
s=(r/'home-source.html').read_text()
css=(r/'assets/style.css').read_text()
js=(r/'assets/home.js').read_text()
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
s=s.replace('<link rel="stylesheet" href="assets/libro.css">','<style>'+book_css+'</style>')
art=base64.b64encode((r/'assets/libro-incisione.webp').read_bytes()).decode()
s=s.replace('assets/libro-incisione.webp','data:image/webp;base64,'+art)
panes=''
for name in ['lezioni','strumenti','spazi']:
 page=(r/'Spazi/index.html' if name=='spazi' else r/f'{name}.html').read_text()
 body=re.search(r'<body>(.*?)</body>',page,re.S)[1]
 body=body.replace('href="index.html#porte"','href="#porte"').replace('href="index.html"','href="#top"')
 body=body.replace('← Le quattro porte','← Torna all’indice')
 if name=='spazi':
  body=body.replace('href="/#porte"','href="#porte"').replace('href="/"','href="#top"')
  style=re.search(r'<style>(.*?)</style>',page,re.S)[1]
  panes+=f'<style>{style}</style>'
 body=body.replace('id="contenuto"',f'id="contenuto-{name}"').replace('href="#contenuto"',f'href="#contenuto-{name}"')
 # Legacy strumenti ID would collide with the new page anchor.
 body=body.replace('id="strumenti"','id="strumenti-progetti"')
 panes+=f'<section id="{name}" class="directory-view" aria-label="{name.capitalize()}">{body}</section>'
# Publish one self-contained entrypoint. No changes to server routing or other projects.
s=s.replace('</body>', '</div>'+panes+'<script>'+js+'</script></body>')
(r/'index.html').write_text(s)
print('Self-contained page:',len(s.encode()),'bytes')
