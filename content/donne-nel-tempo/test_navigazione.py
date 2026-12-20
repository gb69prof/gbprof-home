from pathlib import Path
from playwright.sync_api import sync_playwright
import threading, os, json
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
srv=ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=str(Path(__file__).resolve().parents[2])))
threading.Thread(target=srv.serve_forever,daemon=True).start()
base='http://127.0.0.1:'+str(srv.server_port)+'/'
db=json.loads((Path(__file__).with_name('repertorio.json')).read_text())['figure']
pub=[r for r in db if r['stato']=='pubblicata']
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('DONNE_CHROME','/usr/bin/google-chrome'),args=['--no-sandbox'])
    for width,height in [(1440,900),(390,844),(768,1024)]:
        ctx=browser.new_context(viewport={'width':width,'height':height})
        page=ctx.new_page()
        errors=[]
        page.on('pageerror',lambda err:errors.append(str(err)))
        page.goto(base+'#lezioni')
        ingresso = page.locator('#lezioni a[href="/Spazi/donne-nel-tempo/"]:visible').first
        assert 'Donne nel tempo' in ingresso.aria_snapshot()
        ingresso.click()
        assert page.get_by_role('heading',name='Donne nel tempo').is_visible()
        assert page.locator('.hero img').evaluate('img=>img.complete && img.naturalWidth>0')
        assert page.locator('.row').count()==min(12,len(pub))
        for thumb in page.locator('.row-identity img').all():
            thumb.scroll_into_view_if_needed()
            assert thumb.evaluate('async img => {await img.decode(); return img.naturalWidth > 0}')
        page.evaluate('window.scrollTo({top:0,behavior:"instant"})')
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        if os.environ.get('DONNE_SCREENSHOT') and width==1440: page.screenshot(path=os.environ['DONNE_SCREENSHOT'])
        page.get_by_role('link',name='Esplora il repertorio').click()
        test=next((r for r in pub if r['id']=='tiy'), pub[0] if pub else None)
        if test:
            card=json.loads((Path(__file__).with_name('schede')/(test['id']+'.json')).read_text())
            page.get_by_label('Cerca un nome o un tema').fill((card.get('varianti') or [test['nome']])[0])
            assert page.get_by_role('link',name=test['nome'],exact=True).is_visible()
            page.get_by_role('link',name=test['nome'],exact=True).click()
            assert page.locator('#fonti li').count()==len(card['fonti'])
            assert page.get_by_role('link',name='Scheda dell’opera').is_visible()
            assert page.get_by_role('link',name='Immagine originale').is_visible()
            assert card['iconografia']['credito'] in page.locator('.portrait').inner_text()
            if card['iconografia'].get('file'):
                assert page.locator('.portrait-image').evaluate('async img => {await img.decode(); return img.naturalWidth > 0 && !!img.alt}')
            page.get_by_role('link',name='Leggi la biografia').click()
            assert page.url.endswith('#s2')
            paragraphs = page.locator('#s2 > p')
            assert paragraphs.count() == len(card['sezioni'][1]['riferimenti_paragrafi'])
            first_note = paragraphs.first.get_by_role('link').first
            target = first_note.get_attribute('href')
            first_note.click()
            assert page.url.endswith(target) and page.locator(target).is_visible()
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
            page.get_by_role('link',name='Repertorio',exact=True).click()
        page.get_by_label('Lavorazione').select_option('pubblicata')
        assert page.locator('tbody tr').count()==min(40,len(pub))
        page.get_by_label('Lavorazione').select_option('da studiare')
        pending=sum(r['stato']=='da studiare' for r in db)
        assert page.locator('tbody tr').count()==min(40,pending)
        if pending:
            assert str(pending) in page.locator('.result-count').inner_text()
        if page.get_by_role('button',name='Successiva').is_visible():
            page.get_by_role('button',name='Successiva').click()
            assert '2 di' in page.locator('.pager').inner_text()
        page.get_by_label('Cerca un nome o un tema').fill('nessunavoceesistente')
        assert page.locator('tbody tr').count()==0
        assert not errors, errors
        print(width,'home, scheda, alias, filtri, paginazione, stato vuoto: OK')
        ctx.close()
    ctx=browser.new_context(java_script_enabled=False,viewport={'width':390,'height':844})
    page=ctx.new_page()
    page.goto(base+'Spazi/donne-nel-tempo/repertorio.html')
    page.locator('.static-pages a').last.click()
    assert db[-1]['nome'] in page.locator('tbody').inner_text()
    print('HTML senza JavaScript: ultima voce raggiungibile')
    browser.close()
srv.shutdown()
