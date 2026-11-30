# Cosa sa fare Aria Intelligence Core

**Aria è un motore AI multiagente integrabile in un gestionale, un CRM o un altro software aziendale.** Riceve un obiettivo, consulta dati e documenti autorizzati, coordina specialisti e consegna analisi, file modificabili o proposte di operazioni da confermare.

Schermate di Aria durante prove con dati sintetici. Ogni esempio racconta la richiesta, il risultato o il controllo che si vede nell’interfaccia. Su telefono, tocca una schermata per aprirla alle dimensioni originali.

[Torna al portfolio](https://github.com/gezimyo/portfolio#readme) · [Catalogo delle funzioni](funzioni-aria.md) · [Risultati scaricabili](risultati-aria.md) · [Architettura](aria-intelligence-core.md#architettura-del-sistema) · [Apri la demo riservata](https://staging-aria.aria-software.com/aria/?pmi=emec)

- [Chat e chiarimenti](#chat-aria) · [Web Research e fonti](#web-research-e-fonti) · [Copilot](#copilot-nel-gestionale) · [Agent e specialisti](#agent-e-specialisti)
- [Sessioni e cronologia](#sessioni-e-cronologia) · [Allegati e immagini](#lettura-di-documenti-e-immagini) · [Analisi dei dati](#analisi-e-visualizzazione-dei-dati) · [File e versioni](#creazione-e-revisione-di-file)
- [Voce e media](#voce-e-media) · [Codice e sandbox Linux](#codice-e-sandbox-linux) · [Azioni e automazioni](#azioni-aziendali-e-automazioni) · [Posta e promemoria](#posta-notifiche-e-promemoria) · [Controllo del lavoro](#percorso-del-lavoro)

## Chat Aria

### Conversazione

L’utente chiede come ordinare tre priorità. Aria parte dalla scadenza, spiega il criterio e propone l’ordine delle attività. Nella stessa chat si può correggere o rielaborare la risposta.

[![Chat Aria con la domanda, le tre priorità ordinate e la motivazione](assets/capacita/conversazione.jpg)](assets/capacita/conversazione.jpg?raw=true)

### Chiarimenti durante il lavoro

Quando manca una scelta, Aria la può chiedere nel turno aperto. In questa prova compare una scheda con alternative e un campo per rispondere. Automatico è la modalità che sceglie l’approccio in funzione della richiesta.

[![Scheda di chiarimento con opzioni selezionabili dentro la chat Aria](assets/capacita/chiarimento.jpg)](assets/capacita/chiarimento.jpg?raw=true)

## Web Research e fonti

Aria confronta due leghe di alluminio e consegna il risultato con nove riferimenti consultabili. Il Percorso del lavoro mostra la ricerca sul web, la lettura delle fonti e i tempi osservati.

[![Risposta con il confronto tra leghe, riferimenti e Percorso del lavoro](assets/aria-lavoro.jpg)](assets/aria-lavoro.jpg?raw=true)

## Copilot nel gestionale

Aria legge il report dell’offerta e spiega il totale netto di **11.520 €** partendo da 24 pezzi a 480 €. [Apri la schermata della risposta](assets/capacita/copilot.jpg?raw=true)

### Mostramelo nella pagina

Dal pulsante nella risposta, Copilot evidenzia prima il riferimento dell’offerta. Con **Avanti** sposta l’evidenziazione sul riquadro **Totale netto**. La clip è registrata nell’ambiente di collaudo locale con dati sintetici.

[![Registrazione della guida Copilot. Mostramelo nella pagina evidenzia prima l’offerta OF-DEMO-024 e poi il totale netto di 11.520 euro](assets/capacita/copilot-guida.gif)](assets/capacita/copilot-guida.gif?raw=true)

## Agent e specialisti

### Delega in parallelo

Un unico lavoro confronta le guide di WordPress, Shopify e W3C. Aria assegna un ricercatore separato per ciascun soggetto. La vista Agenti del lavoro mostra i tre incarichi e permette di aprirne i contributi.

[![Pannello Agenti del lavoro con tre incarichi di ricerca distinti](assets/capacita/ricercatori.jpg)](assets/capacita/ricercatori.jpg?raw=true)

### Contributo di uno specialista

In una seconda prova, lo specialista delle opzioni confronta due forniture sintetiche usando costo, tempi e vincoli. Il contributo è apribile accanto alla consegna del coordinatore. Il catalogo comprende dieci profili, con disponibilità stabilita dall’installazione. [Ruoli e contratto di delega](aria-intelligence-core.md#ricerca-con-fonti-e-specialisti)

[![Contributo dell’analista delle opzioni affiancato alla risposta del coordinatore](assets/capacita/specialista-opzioni.jpg)](assets/capacita/specialista-opzioni.jpg?raw=true)

## Sessioni e cronologia

### Ricerca nelle conversazioni

La chat si consulta accanto al pannello di cronologia. La vista di ricerca inquadra la conversazione aperta e le sessioni trovate, con ingressi distinti per recenti, archiviate e allegati.

[![Archivio di Aria con ricerca, elenco delle conversazioni e turno aperto](assets/capacita/sessioni.jpg)](assets/capacita/sessioni.jpg?raw=true)

### Riapertura di una consegna

Dall’Archivio si torna al turno originale. Qui il Meeting Pack salvato riappare come ZIP con i suoi comandi. Memoria personale, contesto di workspace e cooperazione tra chat seguono l’ambito di visibilità del dato. [Dettaglio su memoria e collaborazione](aria-intelligence-core.md#contesto-memoria-e-collaborazione)

[![Turno riaperto dalla cronologia con il pacchetto ZIP ancora disponibile](assets/capacita/consegna-riaperta.jpg)](assets/capacita/consegna-riaperta.jpg?raw=true)

## Lettura di documenti e immagini

### Allegati del turno

Il compositore offre ingressi per foto e schermate, file, audio e video. L’utente seleziona gli originali da associare alla richiesta. Lettori e formati disponibili dipendono dall’installazione.

[![Menu degli allegati aperto nella chat con gli ingressi per immagini, documenti, audio e video](assets/capacita/allegati.jpg)](assets/capacita/allegati.jpg?raw=true)

### Lettura di un fascicolo

Nel fascicolo sintetico Atlas, il Percorso del lavoro registra la lettura del PDF fornito con la richiesta. Documenti e fogli supportati possono essere letti per pagina, slide o intervallo.

[![Fascicolo Atlas allegato e operazioni di lettura registrate nel turno](assets/capacita/lettura-documenti.jpg)](assets/capacita/lettura-documenti.jpg?raw=true)

### Lettura di un’immagine

Aria identifica un rettangolo blu nella scheda allegata e segnala che il testo nel riquadro non è stato riconosciuto. La schermata mostra la miniatura nella chat. Tocca l’allegato per aprire l’immagine intera. [Apri la scheda Atlas originale](examples/scheda-atlas.png?raw=true)

[![Chat in formato verticale con la scheda allegata e il risultato della lettura visiva](assets/capacita/lettura-immagine.jpg)](assets/capacita/lettura-immagine.jpg?raw=true)

## Analisi e visualizzazione dei dati

### Tabella della risposta

Nella ricerca sulle leghe, la tabella raccoglie i valori fianco a fianco. L’utente può aprirla, cercare una voce ed esportare il risultato in Excel, CSV o PDF.

[![Tabella del confronto con valori, ricerca e menu di esportazione](assets/aria-ricerca.jpg)](assets/aria-ricerca.jpg?raw=true)

### Calcoli e dati strutturati

Tre serie di costi sintetici vengono elaborate nello stesso incarico. La chat consegna il CSV e apre il foglio con le righe originali e i totali mensili.

[![CSV della consegna aperto accanto alla chat con serie di costo e totali](assets/capacita/calcolo-e-csv.jpg)](assets/capacita/calcolo-e-csv.jpg?raw=true)

### Grafici e diagrammi

Il grafico Atlas rende confrontabili 42 campioni ricevuti, 36 verificati e 6 rimanenti. Il diagramma della stessa prova rende visibili le fasi di ricezione, verifica ed esito.

[![Grafico a barre dei campioni ricevuti, verificati e rimanenti](assets/capacita/grafico.jpg)](assets/capacita/grafico.jpg?raw=true)

[![Diagramma di processo aperto nella chat con le tre fasi collegate](assets/capacita/diagramma.jpg)](assets/capacita/diagramma.jpg?raw=true)

## Creazione e revisione di file

### Word modificabile

Dai dati del laboratorio Atlas, Aria genera un DOCX con una tabella nativa. Nell’editor si vede il testo strutturato della tabella. Un’altra prova Atlas mostra un piano acquisti modificabile con otto materiali, costi, tempi e priorità. [Apri il caso Atlas e scarica il Word](risultati-aria.md#analisi-atlas-con-word-e-sandbox)

[![Editor Aria con il testo strutturato della tabella nel documento Tracciamento Atlas](assets/capacita/word.jpg)](assets/capacita/word.jpg?raw=true)

### Excel con formule e versioni

Una correzione porta da 36 a 37 i campioni verificati. La versione successiva conserva la formula che calcola i rimanenti e il menu permette di ritrovare le versioni del foglio.

[![Foglio Excel nell’editor con formula e seconda versione della consegna](assets/capacita/excel-versioni.jpg)](assets/capacita/excel-versioni.jpg?raw=true)

### PowerPoint e modelli

Una presentazione sui dati Atlas si apre con anteprima delle slide. Dove è installato l’editor, i modelli Brand sono selezionabili dall’interfaccia di lavoro.

[![Presentazione PowerPoint Atlas con slide visibili nell’anteprima della chat](assets/capacita/powerpoint.jpg)](assets/capacita/powerpoint.jpg?raw=true)

[![Galleria dei modelli Brand nell’editor delle presentazioni](assets/capacita/modelli.jpg)](assets/capacita/modelli.jpg?raw=true)

### PDF e fascicoli

La chat apre il brief PDF generato a partire dalla richiesta. I percorsi di produzione PDF ammettono anche la composizione di fascicoli da pagine selezionate degli originali.

[![Anteprima del brief PDF Atlas aperta accanto alle altre consegne del turno](assets/capacita/pdf.jpg)](assets/capacita/pdf.jpg?raw=true)

### ZIP, Meeting Pack e allegati originali

L’utente apre lo ZIP del Meeting Pack dall’interno della chat. La vista elenca PDF, CSV e manifest del pacchetto. Le installazioni con il profilo previsto possono produrre anche dossier di opportunità con report e fonti. [Piano standalone e profili d’uso](aria-standalone.md)

[![Meeting Pack aperto con i file PDF, CSV e manifest elencati nello ZIP](assets/capacita/meeting-pack.jpg)](assets/capacita/meeting-pack.jpg?raw=true)

## Voce e media

### Ascolto della risposta

Aria apre il riproduttore della risposta selezionata. La voce è collegata al turno salvato. Lettura di audio e video e generazione di immagini o clip dipendono dai servizi attivi. [Capacità multimediali e risultati di collaudo](aria-intelligence-core.md#voce-e-media)

[![Riproduttore vocale di Aria aperto nella chat della demo](assets/capacita/voce.png)](assets/capacita/voce.png?raw=true)

## Codice e sandbox Linux

### Sorgente apribile

Aria produce uno script JavaScript per sommare le serie di costo del caso sintetico. L’editor apre il sorgente accanto alla richiesta e ai file prodotti.

[![Editor del sorgente JavaScript con il calcolo dei costi e i risultati nella chat](assets/capacita/codice.jpg)](assets/capacita/codice.jpg?raw=true)

### Ricevuta di esecuzione

Il lavoro registra l’esecuzione isolata e associa al risultato i file prodotti. Nel Percorso del lavoro si vedono il passaggio della sandbox e la consegna dello script con JSON e CSV.

[![Percorso di un lavoro Agent con passaggio sandbox e file JS, JSON e CSV](assets/capacita/esecuzione-linux.jpg)](assets/capacita/esecuzione-linux.jpg?raw=true)

[Come funziona l’isolamento Linux](funzioni-aria.md#codice-e-sandbox-linux)

## Azioni aziendali e automazioni

### Anteprima e conferma

Aria prepara l’invio del PDF di un ordine sintetico e la registrazione nel CRM. L’anteprima mostra l’ordine, il destinatario di prova e l’allegato prima della decisione. [Riscontro del collaudo sulla conferma ripetuta](aria-intelligence-core.md#da-un-ordine-alla-ricevuta)

[![Proposta di invio del PDF dell’ordine e registrazione CRM accanto al record di prova](assets/capacita/conferma-ordine.png)](assets/capacita/conferma-ordine.png?raw=true)

### Regole di un flusso

Nell’integrazione di prova, la vista Agenti espone le regole di Spedizioni e fatture. L’operatore vede la guardia iniziale, le azioni configurate e il passaggio che richiede conferma.

[![Vista Agenti con regole del flusso Spedizioni e fatture e passaggio di conferma](assets/capacita/automazione.jpg)](assets/capacita/automazione.jpg?raw=true)

## Posta, notifiche e promemoria

### Esito della posta collegata

Il gestionale di prova registra la ricezione dell’email con il PDF dell’ordine. La ricevuta di consegna mostra oggetto, indirizzi sintetici e nome dell’allegato.

[![Email ricevuta nella casella sintetica con il PDF dell’ordine allegato](assets/capacita/posta-consegnata.png)](assets/capacita/posta-consegnata.png?raw=true)

### Promemoria personale

La chat mostra la richiesta, l’orario previsto e la ricevuta «Promemoria consegnato». La prova ha verificato la consegna a browser chiuso e la riapertura del risultato.

[![Richiesta di promemoria e ricevuta di consegna nella chat Aria](assets/capacita/promemoria.png)](assets/capacita/promemoria.png?raw=true)

## Percorso del lavoro

### Attività, tempi e risultati

Il pannello registra fonti, strumenti, contributi e file. Nella prova del piano acquisti, la richiesta porta dal calcolo al PDF. Il pannello associa il file al lavoro che l’ha prodotto.

[![Percorso di lavoro del piano acquisti con operazioni registrate e PDF consegnato](assets/capacita/percorso.jpg)](assets/capacita/percorso.jpg?raw=true)

### Stop del lavoro

Nel test di lettura del fascicolo Atlas, l’utente ferma l’incarico. Aria mostra «Stop volontario» e conserva nel Percorso del lavoro l’operazione già registrata. [Pausa, ripresa, autorizzazioni e conferme](aria-intelligence-core.md#architettura-del-sistema)

[![Chat con esito Stop volontario e operazione conservata nel Percorso del lavoro](assets/capacita/stop.jpg)](assets/capacita/stop.jpg?raw=true)

[Torna al portfolio](https://github.com/gezimyo/portfolio#readme) · [Scenari da provare nella demo](demo-aria.md#casi-da-provare) · [Leggi il piano d’integrazione](aria-standalone.md)
