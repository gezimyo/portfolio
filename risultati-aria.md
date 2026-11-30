# Risultati scaricabili di Aria Intelligence Core

Questi file sono consegne originali prodotte da Aria durante collaudi con dati sintetici. Ogni caso mostra l’input, il risultato osservato e i file che si possono aprire o scaricare. Le impronte permettono di verificare la corrispondenza con le ricevute conservate. [Ricevute dei download](prove/risultati.json)

[Torna al portfolio](https://github.com/gezimyo/portfolio#readme) · [Indice delle prove per capacità](#prove-per-capacità) · [Funzioni e potenzialità](funzioni-aria.md) · [Schermate](schermate-aria.md) · [Architettura](aria-intelligence-core.md#architettura-del-sistema)

## Analisi Atlas con Word e sandbox

**Richiesta.** Elaborare le giacenze, le riserve, gli arrivi e i prezzi di otto materiali sintetici. Calcolare il fabbisogno e il costo, indicare le priorità con una scadenza di sette giorni e consegnare un Word modificabile e i file del calcolo.

**Risultato.** Lo script eseguito nella sandbox Linux ha trovato **49 pezzi da acquistare su sei codici**, con un costo stimato di **1.146,75 €** su 1.150 € di budget. Il Word include tutte e otto le righe, il metodo, le priorità e le assunzioni da verificare. Il sensore P2 richiede nove giorni a fronte dei sette disponibili, perciò il report segnala il rischio per la scadenza.

[Scarica il piano acquisti Word, versione 2](examples/atlas/Piano-acquisti-Atlas-v2.docx?raw=true) · [Apri il sorgente JavaScript](examples/atlas/Calcolo-Atlas.js) · [Scarica il risultato JSON](examples/atlas/Risultati-Atlas.json?raw=true)

[![Prima pagina del Word rivisto con otto materiali, costi e priorità](assets/atlas-piano-word.png)](assets/atlas-piano-word.png?raw=true)

**Verifica.** Dal primo turno sono stati scaricati il Word, il sorgente e il JSON. La riesecuzione dello script ha prodotto un JSON identico byte per byte. Lo stato della chat era «Risultato parziale» e il testo dichiarava di non poter confermare due file. Il turno successivo, dedicato alla revisione della tabella Word, ha consegnato la versione 2 con stato «Completato». [Word originale, versione 1](examples/atlas/Piano-acquisti-Atlas.docx?raw=true) · [Ricevute e impronte](prove/risultati.json) · [Come funziona la sandbox](funzioni-aria.md#codice-e-sandbox-linux)

## Piano acquisti da ordine e giacenze

**Richiesta.** Calcolare il fabbisogno dell’ordine sintetico LN-418 partendo dal record della commessa, dalle giacenze e dai pezzi riservati. Consegnare un report per produzione e i dati per preparare l’acquisto.

**Risultato.** Il piano distingue le scorte dei due magazzini. Da 24 pezzi richiesti e 11 disponibili al netto delle riserve ricava un fabbisogno di **13 pezzi**. Il PDF di due pagine mostra il calcolo, il rischio di consegna e le verifiche da fare prima dell’acquisto. Il CSV contiene lo stesso fabbisogno, con articolo, commessa e scadenza.

[Scarica il piano acquisti PDF](examples/ln-418/piano-acquisti.pdf?raw=true) · [Scarica il fabbisogno CSV](examples/ln-418/fabbisogno-acquisti.csv?raw=true) · [Dove si applica in produzione e logistica](aria-standalone.md#dove-si-applica)

## Ricerca tecnica con fonti consultabili

**Richiesta.** Confrontare il limite minimo di snervamento di due leghe di alluminio per profili estrusi con uno spessore ipotizzato di 4 mm.

**Risultato.** Il PDF mette a confronto i due valori, esplicita l’ipotesi di spessore e collega le righe alle schede tecniche originali. Nella stessa pagina il lettore ritrova il criterio usato, i risultati in MPa e i punti da verificare prima di scegliere un materiale per la commessa.

[Scarica il confronto con le fonti PDF](examples/ln-418/confronto-materiali.pdf?raw=true) · [Vedi un confronto nell’interfaccia](schermate-aria.md#web-research-e-fonti)

## Analisi di video e audio con copertura dichiarata

**Richiesta.** Ricostruire la variazione di un indicatore e l’istruzione vocale in un filmato sintetico di reparto di otto secondi.

**Risultato.** Il report di due pagine collega le osservazioni ai tempi del filmato. Il fotogramma a cinque secondi e la frase nel tratto successivo sono riportati con l’esito della lettura. La tabella espone a parte i segmenti con lettura fallita e il momento della variazione che resta una stima da verificare.

[Scarica il report di analisi PDF](examples/ln-418/analisi-video-audio.pdf?raw=true) · [Leggi le funzioni di lettura](funzioni-aria.md#lettura-di-file-e-media)

## Esecuzione isolata e ricevute

Nel collaudo della sandbox Aria ha consegnato uno script JavaScript, il risultato JSON e un CSV calcolato. La vista del lavoro mostra l’esecuzione in Linux, l’elaborazione successiva e i file associati. [Vedi ricevuta ed export nella chat](schermate-aria.md#ricevuta-di-esecuzione) · [Leggi il contratto e le garanzie della sandbox](funzioni-aria.md#codice-e-sandbox-linux)

## Prova di integrità del pacchetto

Il banco Core e Host riapre lo stesso file da due consumer e ricontrolla accesso, dimensione e SHA-256. La ricevuta registra zero nuove chiamate a provider, renderer o scrittura dell’archivio durante la riapertura. [Ricevuta Core e Host](prove/aria.json) · [Revisioni e perimetro delle verifiche](aria-intelligence-core.md#verifiche-e-perimetro)

## Prove per capacità

L’indice collega le aree del catalogo alle prove disponibili. Ogni voce indica quale esito si può controllare. I file scaricabili sono originali del collaudo su dati sintetici. [Indice delle funzioni](funzioni-aria.md) · [Impronte dei file](prove/risultati.json)

- **Chat, chiarimenti e modalità automatica.** Si vedono una risposta che ordina le priorità, una scheda di chiarimento e un flusso operativo con conferma umana. [Conversazione e chiarimenti](schermate-aria.md#chat-aria) · [Dall’ordine alla ricevuta](aria-intelligence-core.md#da-un-ordine-alla-ricevuta)
- **Copilot contestuale.** La guida evidenzia il riferimento dell’offerta e il riquadro del totale nel gestionale. [Guarda la guida animata](schermate-aria.md#mostramelo-nella-pagina)
- **Ricerca web e fonti.** Il confronto riporta ipotesi, dati e riferimenti alle schede originali. [PDF con fonti consultabili](#ricerca-tecnica-con-fonti-consultabili) · [Risposta e percorso nella chat](schermate-aria.md#web-research-e-fonti)
- **Coordinamento multiagente.** Si vedono tre ricerche assegnate nello stesso lavoro e il contributo apribile di uno specialista. [Agenti del lavoro e risultati](schermate-aria.md#agent-e-specialisti)
- **Sessioni, archivio e continuità.** Si può seguire la ricerca in cronologia e la riapertura del turno con il pacchetto già consegnato. Per memoria e cooperazione il riferimento pubblico è la scheda tecnica. [Archivio e riapertura](schermate-aria.md#sessioni-e-cronologia) · [Contesto, memoria e collaborazione](aria-intelligence-core.md#contesto-memoria-e-collaborazione)
- **Lettura di allegati e media.** Le schermate mostrano la lettura di un fascicolo e di un’immagine. Il report video riporta fotogrammi, audio, intervalli effettivamente esaminati e limiti osservati. [Allegati in chat](schermate-aria.md#lettura-di-documenti-e-immagini) · [Analisi video scaricabile](#analisi-di-video-e-audio-con-copertura-dichiarata)
- **Analisi dei dati.** Le prove mostrano una tabella esportabile, grafici, diagrammi e calcoli ripetibili sui materiali. [Tabelle e visualizzazioni](schermate-aria.md#analisi-e-visualizzazione-dei-dati) · [Caso Atlas con sorgente e JSON](#analisi-atlas-con-word-e-sandbox)
- **Documenti, versioni e pacchetti.** Si vedono il Word modificabile, le versioni Excel con formule, l’anteprima PowerPoint, il PDF e il Meeting Pack in ZIP. [File e versioni nell’interfaccia](schermate-aria.md#creazione-e-revisione-di-file) · [Word originale Atlas](#analisi-atlas-con-word-e-sandbox) · [Consegna PDF e CSV](#piano-acquisti-da-ordine-e-giacenze)
- **Voce, immagini e video.** Il riproduttore è visibile nella chat e il report permette di esaminare la copertura della lettura multimediale. Le funzioni di produzione multimediale sono descritte nel catalogo. [Riproduttore](schermate-aria.md#voce-e-media) · [Report video](#analisi-di-video-e-audio-con-copertura-dichiarata) · [Funzioni multimediali](funzioni-aria.md#immagini-video-e-voce)
- **Codice e sandbox Linux.** La ricevuta mostra l’esecuzione isolata. Lo script Atlas si può scaricare e rieseguire per confrontare il risultato con il JSON originale. [Esecuzione nella chat](schermate-aria.md#ricevuta-di-esecuzione) · [File del calcolo](#analisi-atlas-con-word-e-sandbox) · [Isolamento e controlli](funzioni-aria.md#come-è-isolata-lesecuzione)
- **Azioni e automazioni.** Si esaminano anteprima e conferma, le regole di un flusso e il caso in cui una conferma ripetuta ha lasciato una sola email e una sola attività CRM. [Interfaccia e regole](schermate-aria.md#azioni-aziendali-e-automazioni) · [Verifica dell’effetto](aria-intelligence-core.md#da-un-ordine-alla-ricevuta)
- **Posta, notifiche e promemoria.** Le prove mostrano la ricezione dell’email con il PDF dell’ordine e la ricevuta del promemoria consegnato a browser chiuso. [Posta e promemoria](schermate-aria.md#posta-notifiche-e-promemoria)
- **Controllo, consenso e integrità.** Si vedono attività, tempi e Stop. Il banco verifica inoltre accesso, integrità e riapertura dello stesso file con due consumer. [Percorso del lavoro](schermate-aria.md#percorso-del-lavoro) · [Ricevuta Core e Host](prove/aria.json)
- **Provider e integrazione.** La scheda tecnica distingue i quattro adapter verificati con trasporto controllato, GPT via API nella demo e il banco Core e Host con provider deterministico. Browser operativo, CMS e OEM seguono il collaudo dedicato descritto nella proposta standalone. [Provider e strumenti](aria-intelligence-core.md#provider-ai-e-strumenti) · [Verifiche](aria-intelligence-core.md#verifiche-e-perimetro) · [Piano standalone](aria-standalone.md#internal-oem-e-operatività)

[Torna al portfolio](https://github.com/gezimyo/portfolio#readme)
