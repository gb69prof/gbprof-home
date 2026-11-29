# Restyling Lezioni — 29 novembre 2026

Obiettivo: riprodurre il primo bozzetto approvato su https://gbprof.it/#lezioni mantenendo ogni percorso esistente.

- Sorgente: lezioni.html; CSS circoscritto in assets/style.css.
- Due emblemi PNG originali generati nella conversazione, conservati senza modifiche; elementi decorativi vettoriali separati (interpretazione del bozzetto, non screenshot usato come pagina).
- Due collegamenti richiesti; nove link originali verificati identici. Griglia 3/2/1 colonne e timeline responsive; focus visibile, contrasto e riduzione movimento.
- Asset in Spazi/lezioni-assets, già all'interno della struttura pubblica; nessun intervento a Caddy, permessi, routing, altre sezioni.
- Il workflow esistente ricostruisce index.html sul server. La conferma live richiede esecuzione deploy e controllo HTTP; la verifica visuale su browser reale non è ancora attestata.
