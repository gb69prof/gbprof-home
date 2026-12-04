export const sources = {
  urbanistica: {
    title: 'Comune di Foggia · Documento programmatico preliminare',
    detail: 'Relazione del 2019. Quadro archeologico, evoluzione insediativa e bibliografia, pp. 69–83.',
    url: 'https://municipium-images-production.s3-eu-west-1.amazonaws.com/s3/2821/allegati/a2-1-dpp-fg_2019-relazione.pdf#page=71',
  },
  passo: {
    title: 'Catalogo dei beni culturali · Passo di Corvo',
    detail: 'Scheda del villaggio, campagne di scavo, fossati, pozzi e strutture produttive.',
    url: 'https://catalogo.beniculturali.it/detail/ArchaeologicalProperty/1600377069',
  },
  arpi: {
    title: 'École française de Rome · Le ricerche su Arpi',
    detail: 'Estensione dell’aggere e programma archeologico del Centre Jean Bérard.',
    url: 'https://www.efrome.it/it/efr/attualita/le-centre-jean-berard-honore-pour-son-engagement-a-arpi',
  },
  arpiScavi: {
    title: 'Centre Jean Bérard · Campagna di Arpi',
    detail: 'Cronaca delle indagini, studio d’archivio e ricognizioni del paesaggio.',
    url: 'https://journals.openedition.org/cefr/1835',
  },
  medioevo: {
    title: 'Treccani · Foggia nell’Enciclopedia dell’Arte Medievale',
    detail: 'S. Mola. Attestazioni medievali, sviluppo dell’abitato, collegiata e palazzo imperiale.',
    url: 'https://www.treccani.it/enciclopedia/foggia_(Enciclopedia-dell%27-Arte-Medievale)/',
  },
  dogana: {
    title: 'Archivio di Stato di Foggia · Atlante delle locazioni',
    detail: 'Antonio e Nunzio di Michele di Rovere, 1686. Fondo Dogana delle Pecore, serie I, vol. 20.',
    url: 'https://cultura.gov.it/luogo/archivio-di-stato-di-foggia-1',
  },
  tratturi: {
    title: 'Archivio di Stato di Foggia · Locatione di Castiglione (1686)',
    detail: 'Tavola originale di Antonio e Nunzio di Michele di Rovere. Mostra Foggia, Porta Arpi e i tratturi. Fondo Dogana delle Pecore, serie I, vol. 20.',
    url: 'https://archiviodistatofoggia.cultura.gov.it/fileadmin/_processed_/1/e/csm_1_Antonio_e_Nunzio_di_Michele_di_Rovere__Atlante_delle_locazioni_del_Tavoliere_di_Puglia_-_Locatione_di_Castiglione__1686_063af1950e.jpg',
  },
  sisma: {
    title: 'INGV · Il terremoto del 20 marzo 1731',
    detail: 'Catalogo dei forti terremoti in Italia. Documenti sui danni, sui soccorsi e sulla ripresa delle attività a Foggia.',
    url: 'https://storing.ingv.it/cfti/cfti4/quakes/01667.html',
  },
  citta: {
    title: 'Treccani · Foggia',
    detail: 'Ricostruzione settecentesca, perimetro del nucleo antico ed espansione urbana.',
    url: 'https://www.treccani.it/enciclopedia/foggia/',
  },
  stazione: {
    title: 'Treccani · Foggia nell’Enciclopedia Italiana',
    detail: 'Descrizione della città tra le guerre, del viale della stazione e della piazza Cavour.',
    url: 'https://www.treccani.it/enciclopedia/foggia_(Enciclopedia-Italiana)/',
  },
  borgate: {
    title: 'Provincia di Foggia · Borgate e spazi rurali',
    detail: 'Piano operativo integrato, relazione generale. Bonifica, appoderamento e borgate del territorio foggiano.',
    url: 'https://sportellotelematico.provincia.foggia.it/sites/default/files/2022-07/Relazione_Generale_0%20%281%29.pdf',
  },
  guerra: {
    title: 'Fondazione dei Monti Uniti · Foggia 1943–2023',
    detail: 'Catalogo della mostra fotografica sui bombardamenti. Città, stazione e aeroporto.',
    url: 'https://www.fondazionemontiunitifoggia.it/wp-content/uploads/2025/03/Catalogo-1943-2023-Mostra-fotografica-per-gli-80-anni-dai-bombardamenti.pdf',
  },
  piano: {
    title: 'Comune di Foggia · Indirizzi del Piano Urbanistico Generale',
    detail: 'Priorità della pianificazione contemporanea e rapporto tra città e territorio.',
    url: 'https://www.comune.foggia.it/index.php/it/news/1873205',
  },
  jrc: {
    title: 'Commissione europea, JRC · GHS-BUILT-S R2023A',
    detail: 'Griglia di superficie edificata. Superfici calcolate dalle celle da 100 metri, ritagliate sulla stessa area urbana di studio.',
    url: 'https://human-settlement.emergency.copernicus.eu/ghs_buS2023.php',
  },
  osm: {
    title: 'OpenStreetMap · Base geografica',
    detail: 'Riferimenti contemporanei per idrografia, viabilità, ferrovia e toponimi. Dati © OpenStreetMap contributors, licenza ODbL.',
    url: 'https://www.openstreetmap.org/copyright',
  },
};

export const media = {
  passo: {
    file: 'passo-di-corvo.webp', type: 'Ricostruzione ipotetica', title: 'Passo di Corvo, un settore del villaggio',
    alt: 'Capanne basse in una pianura aperta con fossati ricurvi nelle vicinanze',
    credit: 'Scena digitale generata per l’atlante. Gli scavi attestano le strutture e i fossati. La disposizione delle capanne, le coperture e la vegetazione sono ipotizzate.',
    url: sources.passo.url,
  },
  arpi: {
    file: 'arpi.webp', type: 'Ricostruzione ipotetica', title: 'Un settore abitato di Arpi',
    alt: 'Cortile di un’abitazione daunia con pareti chiare, anfore e altri nuclei sullo sfondo',
    credit: 'Scena digitale generata per l’atlante, ispirata alle indagini sui nuclei abitati. Volumi, dettagli e disposizione sono ipotizzati.',
    url: sources.arpiScavi.url,
  },
  romana: {
    file: 'agro-romano.webp', type: 'Ricostruzione ipotetica', title: 'Campi e fattorie nell’agro romano',
    alt: 'Una piccola fattoria dai tetti in terracotta fra campi e percorsi rettilinei della pianura',
    credit: 'Scena digitale generata per l’atlante. La griglia dei campi richiama le tracce studiate con la fotografia aerea. Casa e paesaggio sono ipotizzati.',
    url: sources.urbanistica.url,
  },
  cattedrale: {
    file: 'cattedrale.webp', type: 'Fotografia · 2009', title: 'La cattedrale di Foggia',
    alt: 'Facciata e campanile della Cattedrale di Foggia fotografati da piazza De Sanctis',
    credit: 'Giovanni Paciello, Wikimedia Commons, pubblico dominio. L’edificio conserva elementi medievali, insieme a interventi di epoche diverse.',
    url: 'https://commons.wikimedia.org/wiki/File:Cattedrale_foggia.JPG',
  },
  arco: {
    file: 'arco-federico.webp', type: 'Fotografia · 2020', title: 'L’arco del palazzo di Federico II',
    alt: 'L’arco in pietra attribuito al palazzo imperiale a Foggia',
    credit: 'Morenodl, Wikimedia Commons, CC BY-SA 4.0. Immagine ridimensionata. L’arco è conservato in un assetto successivo alla scomparsa del complesso.',
    url: 'https://commons.wikimedia.org/wiki/File:Arco_di_Federico_II,_Foggia.jpg',
    license: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  tratturo: {
    file: 'tratturo.webp', type: 'Ricostruzione ipotetica', title: 'Un tratturo nel Tavoliere',
    alt: 'Un gregge percorre un largo corridoio erboso nella pianura, dietro al pastore',
    credit: 'Scena digitale generata per l’atlante a partire dalle descrizioni della viabilità pastorale. Persone, gregge e ambientazione sono ipotizzati.',
    url: sources.tratturi.url,
  },
  cartolina: {
    file: 'stazione-cartolina.webp', type: 'Cartolina storica', title: 'La vecchia stazione e la tettoia dei binari',
    alt: 'Stampa in bianco e nero della tettoia e dei binari della stazione ferroviaria di Foggia',
    credit: 'Autore anonimo, prima metà del Novecento (datazione di catalogo 1905–1945). Wikimedia Commons, pubblico dominio.',
    url: 'https://commons.wikimedia.org/wiki/File:Foggia_-_stazione_ferroviaria_-_tettoia.jpg',
  },
  piazza: {
    file: 'piazza-cavour-1936.webp', type: 'Fotografia d’archivio · 1936', title: 'Piazza Cavour prima della guerra',
    alt: 'Piazza Cavour in bianco e nero, con la fontana e il contesto urbano nel 1936',
    credit: 'Autore ignoto, Archivio fotografico del Touring Club Italiano, s.05909-01, tramite Wikimedia Commons, CC BY-SA 4.0. Immagine ridimensionata.',
    url: 'https://commons.wikimedia.org/wiki/File:Photo_View_of_Piazza_Cavour_in_Foggia_1936_-_Touring_Club_Italiano_s.05909-01.jpg',
    license: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  guerra: {
    file: 'stazione-1943.webp', type: 'Fotografia d’archivio · 1943', title: 'La stazione dopo i bombardamenti',
    alt: 'Un aviatore osserva l’edificio danneggiato della stazione di Foggia nel 1943',
    credit: 'Laurence Craddock Le Guay, Australian War Memorial, MEA0862. Pubblico dominio secondo la scheda dell’archivio.',
    url: 'https://www.awm.gov.au/collection/C304372',
  },
  stazioneOggi: {
    file: 'stazione-recente.webp', type: 'Fotografia · 2009', title: 'Il fabbricato viaggiatori nel 2009',
    alt: 'L’accesso della stazione ferroviaria di Foggia fotografato dal piazzale nel 2009',
    credit: 'Francesco interman, Wikimedia Commons, pubblico dominio. Una veduta della stazione ricostruita, da confrontare con lo scatto d’archivio del 1943.',
    url: 'https://commons.wikimedia.org/wiki/File:Stazione_Foggia.JPG',
  },
  piazzaOggi: {
    file: 'piazza-cavour-recente.webp', type: 'Fotografia · 2021', title: 'Piazza Cavour e la Fontana del Sele',
    alt: 'Fontana del Sele in primo piano a piazza Cavour, fotografata a colori',
    credit: 'Giusi Fontana, Wikimedia Commons, CC BY-SA 4.0. Immagine ridimensionata. La piazza è visibile anche nella fotografia del 1936.',
    url: 'https://commons.wikimedia.org/wiki/File:Foggia_-_Fontana_del_Sele_in_Piazza_Cavour.jpg',
    license: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
};

export const places = {
  passo: ['Passo di Corvo', [41.5530, 15.6114], 'Qui gli scavi hanno individuato abitazioni, recinti, pozzi e fossati. Il punto orienta verso il parco archeologico.', 'passo'],
  villa: ['Villa Comunale', [41.4616, 15.5546], 'Lavori e campagne di scavo presso la Villa e via Galliani hanno restituito tracce neolitiche, oggi nel sottosuolo urbano.', 'urbanistica'],
  diomedei: ['Campi Diomedei', [41.4580, 15.5621], 'L’area dell’ex Ippodromo è fra i luoghi in cui sono state indagate testimonianze neolitiche sotto la città attuale.', 'urbanistica'],
  rivolta: ['Posta Rivolta', [41.4300, 15.4700], 'Localizzazione indicativa a ovest di Foggia. Gli scavi legati al raddoppio ferroviario hanno datato un abitato dell’età del Bronzo.', 'urbanistica'],
  arpi: ['Arpi · Arpinova', [41.5159, 15.5882], 'Localizzazione indicativa dell’area dell’antica Arpi, estesa lungo il Celone. L’aggere racchiudeva anche spazi aperti accanto ai nuclei abitati.', 'arpi'],
  celone: ['Valle del Celone', [41.4906, 15.5299], 'La valle costituisce una delle chiavi per leggere i rapporti fra insediamenti e risorse idriche nel paesaggio antico.', 'urbanistica'],
  carmignano: ['San Lorenzo in Carmignano', [41.4225, 15.5802], 'Le attestazioni del casale aiutano a leggere la presenza di nuclei insediativi nel territorio medievale.', 'urbanistica'],
  cattedrale: ['Cattedrale', [41.4639, 15.5451], 'La collegiata di Santa Maria, oggi cattedrale, era uno dei punti attorno a cui si sviluppò la città medievale.', 'medioevo'],
  arco: ['Arco di Federico II', [41.4650, 15.5450], 'Qui si vede l’arco associato al palazzo imperiale, incorporato in un assetto edilizio posteriore. La posizione serve per raggiungere il reperto superstite.', 'medioevo'],
  dogana: ['Palazzo Dogana', [41.4619, 15.5444], 'Sede storica della Dogana in età moderna. Le carte dell’istituzione permettono di seguire la gestione del Tavoliere ben oltre la città.', 'dogana'],
  fosse: ['Piano delle Fosse', [41.4653, 15.5462], 'Una delle aree dei depositi sotterranei di cereali. Dopo il sisma del 1731 le autorità richiamarono in città gli addetti alle fosse per assicurare i rifornimenti.', 'sisma'],
  croci: ['Chiesa delle Croci', [41.4668, 15.5398], 'La chiesa e il suo percorso monumentale si trovano sul margine nord-occidentale del nucleo storico, nell’area connessa alla transumanza.', 'tratturi'],
  stazione: ['Stazione ferroviaria', [41.4659, 15.5558], 'L’arrivo della ferrovia creò un polo distinto dal centro antico. L’asse fra stazione e piazza Cavour racconta il nuovo rapporto fra trasporti e città.', 'stazione'],
  cavour: ['Piazza Cavour', [41.4619, 15.5524], 'La piazza raccorda la Villa Comunale, il viale della stazione e le direttrici verso il centro.', 'stazione'],
  segezia: ['Borgo Segezia', [41.3858, 15.4945], 'Borgata del piano di appoderamento dell’Opera Nazionale Combattenti. La si può leggere insieme alla rete di poderi e strade circostanti.', 'borgate'],
  incoronata: ['Borgo Incoronata', [41.3916, 15.6614], 'Borgata rurale di fondazione novecentesca, legata alla riorganizzazione agraria nella pianura a sud-est della città.', 'borgate'],
  macchia: ['Aeroporto Gino Lisa', [41.4330, 15.5343], 'Il terreno aeroportuale a sud della città aiuta a orientarsi nel sistema di infrastrutture aeree attive in guerra. La rete dei campi dell’epoca copriva un’area più vasta.', 'guerra'],
};

export const chapters = [
  {
    id: 'neolitico', tab: 'Neolitico', shortDate: 'VI–IV mill. a.C.', date: 'VI–IV millennio a.C.', title: 'I primi villaggi',
    intro: 'La preistoria foggiana affiora anche sotto la Villa Comunale.',
    summary: 'Le tracce dei villaggi trincerati affiorano nei campi e sotto le strade della città attuale.',
    paragraphs: [
      'Guardiamo la pianura prima delle strade e dei quartieri. A Passo di Corvo si riconoscono i segni di comunità che si stabilirono nel Tavoliere per coltivare, allevare e conservare le risorse. Gli scavi hanno messo in luce fossati curvi, pozzi, strutture abitative e silos. La vicinanza delle abitazioni alle strutture produttive racconta come il lavoro fosse organizzato intorno ai nuclei domestici.',
      'Anche nell’area della Villa Comunale e dell’ex Ippodromo sono emerse tracce di abitati neolitici. Sono insediamenti diversi, disposti in più punti della pianura. Dall’alto, le fotografie aeree hanno aiutato a riconoscerne le tracce nel suolo. Gli scavi permettono di leggere meglio la successione delle fasi.',
    ],
    question: 'Che cosa ci dicono il fossato, il pozzo e il silo sui problemi quotidiani di chi abitava la pianura?',
    places: ['passo', 'villa', 'diomedei'], sources: ['passo', 'urbanistica'], media: ['passo'], view: 'land',
  },
  {
    id: 'bronzo', tab: 'Età del Bronzo', shortDate: 'III–II mill. a.C.', date: 'Tra III e II millennio a.C.', title: 'Le campagne nell’età del Bronzo',
    intro: 'A Posta Rivolta l’agricoltura si può studiare a partire dalle tracce conservate nel terreno.',
    summary: 'Uno scavo a ovest di Foggia apre una finestra sull’agricoltura e sull’insediamento nell’età del Bronzo.',
    paragraphs: [
      'Fra i villaggi neolitici e la formazione di Arpi, gli insediamenti cambiano e le testimonianze diventano più diseguali. Un caso studiato è Posta Rivolta, emerso durante i lavori per il raddoppio della ferrovia Foggia–Caserta. Lo scavo ha permesso di osservare strutture, spazi di lavoro e resti vegetali.',
      'I resti di colture conservati nel terreno aiutano a ricostruire le attività di chi viveva qui. Una mappa di questa fase può mostrare i luoghi indagati. Le indicazioni sul popolamento derivano da testimonianze concentrate in alcune zone della pianura.',
    ],
    question: 'Come cambierebbe la nostra carta dell’età del Bronzo se gli scavi fossero distribuiti in modo uniforme?',
    places: ['rivolta'], sources: ['urbanistica'], media: [], view: 'land',
  },
  {
    id: 'arpi', tab: 'Arpi', shortDate: 'Età del Ferro–III a.C.', date: 'Dall’età del Ferro al III secolo a.C.', title: 'Arpi, città dei Dauni',
    intro: 'Arpi occupava una grande area a nord-est della Foggia di oggi, lungo il Celone.',
    summary: 'Nuclei abitati, sepolture, campi e spazi aperti componevano una delle grandi città della Daunia.',
    paragraphs: [
      'Le ricerche descrivono un popolamento inizialmente articolato per nuclei, con abitazioni, sepolture e spazi aperti. Un terrapieno difensivo, l’aggere, arrivò a racchiudere circa mille ettari. Per capire l’ampiezza di Arpi conta anche dove, dentro quel vasto perimetro, si concentravano le abitazioni e le attività.',
      'Tra IV e III secolo a.C. le tombe monumentali e le case aristocratiche decorate indicano la presenza di gruppi in grado di organizzare lavoro e risorse. Gli ipogei e gli apparati domestici aprono una finestra sui rapporti di Arpi con il mondo mediterraneo e sulle differenze sociali all’interno della città.',
    ],
    question: 'Che cosa intendiamo per grandezza di Arpi? Il recinto, le case o lo spazio usato dalla comunità?',
    places: ['arpi', 'celone'], sources: ['arpi', 'arpiScavi', 'urbanistica'], media: ['arpi'], view: 'land',
    measure: ['≈ 1.000 ha', 'Area racchiusa dall’aggere di Arpi, compresi gli spazi aperti. Stima archeologica.'],
  },
  {
    id: 'romana', tab: 'Pianura romana', shortDate: 'II a.C.–VI d.C.', date: 'Dal II secolo a.C. alla tarda antichità', title: 'La pianura romana',
    intro: 'I cambiamenti si leggono nelle strade, nelle fattorie e nelle linee dei campi.',
    summary: 'Ad Arpi l’abitato cambia assetto. La fotografia aerea aiuta a riconoscere le tracce dell’organizzazione agraria.',
    paragraphs: [
      'Arpi continua a essere frequentata in età romana. Le indagini segnalano cambiamenti nelle aree abitate rispetto alle fasi precedenti, mentre le attestazioni tardoantiche delineano un centro ridimensionato. Seguendo i singoli luoghi emerge un paesaggio in cui città, fattorie e vie di comunicazione cambiano con tempi diversi.',
      'La fotografia aerea ha aiutato a riconoscere tracce rettilinee interpretate come parti di antiche divisioni agrarie. La centuriazione era un modo di suddividere e ordinare il territorio. Le linee proposte dagli studiosi richiedono confronti con scavi, rilievi e altri indizi per essere attribuite a una fase precisa.',
    ],
    question: 'Quali prove servirebbero per datare un allineamento che oggi vediamo fra due campi?',
    places: ['arpi', 'celone'], sources: ['urbanistica', 'arpiScavi'], media: ['romana'], view: 'land',
  },
  {
    id: 'medioevo', tab: 'Medioevo', shortDate: 'XI–XIV sec.', date: 'XI–XIV secolo', title: 'La città medievale',
    intro: 'Foggia emerge nei documenti medievali in un territorio già abitato e attraversato da percorsi diversi.',
    summary: 'Intorno alla collegiata si addensa l’abitato. Con Federico II la città acquista un nuovo ruolo politico.',
    paragraphs: [
      'Le attestazioni dell’XI secolo raccontano una Foggia legata al mondo normanno e alla diocesi di Troia. La storia del ritrovamento dell’Iconavetere appartiene alla memoria religiosa della comunità. Documenti, edifici e tradizione permettono di interrogare da prospettive diverse la formazione del nucleo urbano intorno a Santa Maria.',
      'Nel Duecento Federico II fece costruire un suo palazzo a Foggia. L’epigrafe del 1223 aiuta a datare il cantiere. L’arco superstite e le parti medievali della cattedrale sono due punti di partenza per leggere la città. L’immagine complessiva dell’abitato richiede il confronto fra tracce materiali e rappresentazioni più tarde.',
    ],
    question: 'Che differenza c’è fra la prima attestazione che riusciamo a leggere e il momento in cui un abitato si forma?',
    places: ['cattedrale', 'arco', 'carmignano'], sources: ['medioevo', 'urbanistica'], media: ['cattedrale', 'arco'], view: 'city',
  },
  {
    id: 'dogana', tab: 'Dogana e tratturi', shortDate: 'XV–XVIII sec.', date: 'Dal XV secolo all’età moderna', title: 'La città della Dogana',
    intro: 'Per capire la Foggia della transumanza bisogna allargare la carta fino alle vie percorse da greggi e pastori.',
    summary: 'La Dogana organizzava il pascolo e la transumanza. A Foggia si amministrava una parte rilevante della vita della pianura.',
    paragraphs: [
      'La Dogana della mena delle pecore, istituita nel 1447, fissò la sua sede a Foggia nel corso del Quattrocento. Regolava l’uso dei pascoli e l’arrivo degli armenti, anche da regioni lontane. I tratturi servivano a spostare il bestiame e collegavano aree di sosta, terreni e centri abitati. Per pastori, agricoltori e proprietari l’accesso alla terra rispondeva a esigenze diverse.',
      'L’Atlante delle locazioni del 1686 consente di osservare la distribuzione di pascoli e terre coltivate. Gli agrimensori rappresentavano soprattutto ciò che serviva a gestire il territorio. Palazzo Dogana e le masserie fanno parte dello stesso sistema, visto dal punto in cui si decide e da quello in cui si lavora.',
    ],
    question: 'Quali luoghi diventano rilevanti in una carta pensata per regolare la transumanza?',
    places: ['dogana', 'croci', 'fosse'], sources: ['citta', 'dogana', 'tratturi'], media: ['tratturo'], view: 'city',
  },
  {
    id: 'ferrovia', tab: 'Sisma e ferrovia', shortDate: '1731–Ottocento', date: '1731–fine Ottocento', title: 'Ricostruire e collegare',
    intro: 'Il terremoto e la ferrovia cambiarono la forma di Foggia attraverso due processi lontani nel tempo.',
    summary: 'Il centro si ridisegna dopo il sisma. Nell’Ottocento la stazione attira strade, attività e nuovi edifici.',
    paragraphs: [
      'Il terremoto del 20 marzo 1731 danneggiò gravemente la città. I documenti registrano l’urgenza dei soccorsi e il bisogno di garantire il pane. Le autorità richiamarono gli addetti alle fosse del grano. Nel tempo la ricostruzione aggiunse tracciati più regolari attorno al vecchio nucleo e modificò l’aspetto di edifici e piazze.',
      'Con la fine della Dogana nel 1806 mutò il quadro che regolava le campagne. Nella seconda metà dell’Ottocento arrivò la ferrovia. Osservando l’asse fra stazione e piazza Cavour si può seguire l’espansione verso un nuovo polo, da cui transitavano persone e merci. La vecchia e la nuova centralità restarono collegate da strade che possiamo percorrere ancora oggi.',
    ],
    question: 'Che cosa resta riconoscibile del centro antico quando il principale punto di arrivo si sposta verso la stazione?',
    places: ['cattedrale', 'fosse', 'cavour', 'stazione'], sources: ['sisma', 'citta', 'stazione'], media: ['cartolina'], view: 'city',
  },
  {
    id: 'novecento', tab: 'Bonifiche e 1943', shortDate: '1900–1945', date: 'Prima metà del Novecento', title: 'Le borgate e la città ferita',
    intro: 'Nella stessa pianura convivono la fondazione delle borgate rurali e la distruzione di parti della città durante la guerra.',
    summary: 'Le bonifiche ridisegnano le campagne. La guerra colpisce le infrastrutture e la popolazione dei quartieri.',
    paragraphs: [
      'I piani di bonifica e appoderamento del Novecento aprirono strade, distribuirono poderi e crearono centri di servizio. Segezia e Incoronata sono esempi della trasformazione del paesaggio agrario. Per capire il progetto si possono osservare insieme la borgata, le case poderali e i collegamenti con la città.',
      'Nel 1943 gli attacchi aerei alleati investirono Foggia. La stazione, gli aeroporti e gli altri obiettivi militari si trovavano in un territorio dove le persone continuavano a vivere, spostarsi e cercare riparo. Le fotografie dei danni, lette con le fonti locali e le testimonianze, aiutano a ricostruire la distanza fra la logica delle operazioni e ciò che accadde agli abitanti.',
    ],
    question: 'Che cosa cambia se osserviamo la guerra dalla carta delle infrastrutture e poi da una fotografia scattata dentro la città?',
    places: ['stazione', 'macchia', 'segezia', 'incoronata'], sources: ['guerra', 'borgate'], media: ['guerra', 'piazza'], view: 'land',
  },
  {
    id: 'oggi', tab: 'Dal dopoguerra', shortDate: 'Dal 1945', date: 'Dal secondo dopoguerra a oggi', title: 'La città contemporanea',
    intro: 'La ricostruzione, i quartieri e le infrastrutture hanno cambiato il confine fra città e campagna.',
    summary: 'Il centro, la ferrovia, le borgate e le periferie si leggono confrontando le superfici edificate a distanza di decenni.',
    paragraphs: [
      'La ricostruzione dopo il 1943 si intrecciò con l’espansione del secondo dopoguerra. Accanto alle aree riabitate crebbero quartieri, servizi e nuove strade. La ferrovia e la viabilità continuarono a orientare le direzioni di crescita. L’edificato si avvicinò a terreni prima agricoli, mentre le borgate mantennero una relazione propria con i campi e con il centro.',
      'Le osservazioni satellitari rendono leggibile una parte di questo cambiamento. Confrontando gli stessi chilometri quadrati in più anni si vede dove si sono concentrate le nuove superfici edificate. Per interpretarle servono anche le carte comunali, perché strade, aree verdi e servizi contribuiscono alla forma della città e all’esperienza di chi la abita.',
    ],
    question: 'Dove è cresciuta Foggia dal 1975? La carta ti fa riconoscere le direttrici che usi per spostarti oggi?',
    places: ['cavour', 'stazione', 'diomedei', 'segezia', 'incoronata'], sources: ['jrc', 'piano', 'borgate'], media: ['piazzaOggi', 'stazioneOggi'], view: 'land', built: 2020,
  },
];
