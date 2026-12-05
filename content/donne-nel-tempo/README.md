# Libera — Donne nel tempo

Archivio storico di gbprof curato con Libera. La redazione parte da una fonte, individua chi parla, verifica la data e il contesto, quindi esplicita il limite dell’inferenza. Le 100 figure fondative precedono le 395 aggiuntive dell’edizione iniziale. Le 8 tradizioni di storicità da verificare e i 4 dossier anonimi mantengono un indice separato.

[Apri l’archivio](https://gbprof.it/Spazi/donne-nel-tempo/) · [Ingresso Lezioni](https://gbprof.it/#lezioni) · [Mandato quotidiano](MANDATO-QUOTIDIANO.md)

Il lavoro quotidiano parte alle 05:00 (Europe/Rome) dal 6 dicembre 2026. Ogni biografia pubblicata comprende una testimonianza iconografica identificata e i suoi crediti.

## Registro e ritrovamento del lavoro

| Dove | Che cosa conserva |
|---|---|
| [Documento fondativo](REPERTORIO-FONDATIVO.md) | Originale affidato da gbprof, anche per controllare trascrizioni, ordine e criteri. |
| [Database](repertorio.json) | Una riga per identità con ID permanente, nome, gruppo editoriale, tema, priorità e stato. I dossier C e D restano distinti. |
| [Schede e fonti](schede/) | Testo strutturato, attribuzioni, riferimenti per paragrafo, data di consultazione e revisione, crediti dei reperti. |
| [Registro giornaliero](registro/) | Lotti per data di Roma. Comprende nuove schede, revisioni, attività, errori, verifiche e compiti aperti. Il formato ammette giornate senza pubblicazioni. |
| [Ricevute di produzione](https://github.com/gb69prof/gbprof-home/tree/registro-donne-nel-tempo/content/donne-nel-tempo/verifiche) | Esito online per commit di rilascio, impronte SHA-256 e passaggio da Lezioni. Il ramo di ricevute evita di rilanciare il deploy quando si registra una verifica. |
| [Guida di ampliamento](GUIDA-AMPLIAMENTO.md) | Procedura, collaudi, ripresa, rettifica e rollback. |
| [Report di avvio](REPORT.md) | Decisioni, verifiche e condizioni dell’autonomia. |

## Uso dalla radice del repository

Con Python 3.9 o successivo e database dei fusi orari.

```sh
python3 content/donne-nel-tempo/archivio.py coda
python3 content/donne-nel-tempo/archivio.py build
python3 content/donne-nel-tempo/archivio.py check
python3 content/donne-nel-tempo/archivio.py verifica-online --data 2026-12-05
```

Il sito e la ricerca sono statici. Il database sorgente è JSON versionato in Git, leggibile e confrontabile anche senza un’applicazione. L’HTML delle schede, la cronologia, i percorsi tematici, le pagine dell’indice e l’indice di ricerca si rigenerano con la libreria standard. Il catalogo conserva una paginazione HTML utilizzabile anche senza JavaScript. Le date nel repertorio orientano la ricerca. Per le date a.C. la chiave numerica serve esclusivamente a ordinare le schede.

La cartella pubblica è `Spazi/donne-nel-tempo/`. La scheda d’accesso si modifica in `lezioni.html`. Il deploy esistente genera la homepage sul server da quel sorgente. Non occorrono chiavi del server nell’ambiente editoriale.
