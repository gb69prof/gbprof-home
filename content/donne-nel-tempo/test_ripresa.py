"""Collauda una ripresa, una giornata senza nuove uscite e due errori in copie isolate."""
import json
import shutil
import tempfile
import unittest
from datetime import date, timedelta
from pathlib import Path

import archivio


class RipresaTest(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        original = archivio.ROOT
        self.addCleanup(setattr, archivio, 'ROOT', original)
        archivio.ROOT = Path(temp.name) / 'redazione'
        shutil.copytree(original, archivio.ROOT)
        self.rows, _, self.cards, self.runs = archivio.load()
        self.day = max(self.runs)
        self.next = (date.fromisoformat(self.day) + timedelta(days=1)).isoformat()

    def write_run(self, new):
        record = dict(data=self.next, nuove=new, revisioni=[], attivita=['Collaudo in copia temporanea'],
                      verifiche=[], errori=[], da_fare=[])
        (archivio.ROOT/'registro'/f'{self.next}.json').write_text(json.dumps(record))

    def test_resume_and_partial_day(self):
        existing = archivio.queue(self.rows, self.runs, self.day)
        self.assertEqual(existing['esito'], 'lotto già registrato')
        self.assertLessEqual(len(archivio.queue(self.rows,self.runs,self.next)['prossime']), 5)
        self.write_run([])
        rows, _, _, runs = archivio.load()
        self.assertEqual(archivio.queue(rows, runs, self.next)['nuove'], [])

    def test_duplicate_publication(self):
        ident = next(k for run in self.runs.values() for k in run['nuove'])
        self.write_run([ident])
        with self.assertRaisesRegex(ValueError,'duplicata'):
            archivio.load()

    def test_missing_reference(self):
        if not self.cards:
            self.skipTest('Nessuna scheda pubblicata da alterare nella copia')
        ident = next(iter(self.cards))
        card = self.cards[ident]
        card['sezioni'][0]['fonti'] = ['fonte-assente-nel-collaudo']
        (archivio.ROOT/'schede'/f'{ident}.json').write_text(json.dumps(card))
        with self.assertRaisesRegex(ValueError, 'Identità'):
            archivio.load()

    def test_iconography_required_and_restricted_image(self):
        if not self.cards:
            self.skipTest('Nessuna scheda pubblicata')
        ident, card = next(iter(self.cards.items()))
        icon = card['iconografia']
        sources = {s['id'] for s in card['fonti']}
        with self.assertRaisesRegex(ValueError, 'iconografia'):
            archivio.check_iconography(None, sources, ident)
        with self.assertRaisesRegex(ValueError, 'iconografia'):
            archivio.check_iconography(dict(icon, miniatura='inesistente.webp'), sources, ident)
        restricted = {k:v for k,v in icon.items() if k not in ('file', 'miniatura')}
        restricted.update(tipo='Consultabile presso la fonte', motivo='Riproduzione riservata.')
        archivio.check_iconography(restricted, sources, ident)
        rendered = archivio.portrait(restricted, {s['id']:s['url'] for s in card['fonti']})
        self.assertIn(restricted['motivo'], rendered)
        self.assertIn(archivio.e(restricted['originale']), rendered)
        self.assertNotIn('<img', rendered)

    def test_each_biographical_paragraph_has_sources(self):
        ident, card = next(iter(self.cards.items()))
        biography = next(s for s in card['sezioni'] if s['titolo'] == 'Biografia')
        biography['riferimenti_paragrafi'].pop()
        (archivio.ROOT/'schede'/f'{ident}.json').write_text(json.dumps(card))
        with self.assertRaisesRegex(ValueError, 'paragrafo biografico'):
            archivio.load()


if __name__ == '__main__':
    unittest.main()
