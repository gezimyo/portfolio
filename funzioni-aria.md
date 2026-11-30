# Funzioni e potenzialità di Aria Intelligence Core

Aria è un **motore AI multiagente integrabile nei software aziendali**. Prende un obiettivo, usa le fonti e gli strumenti autorizzati, coordina gli specialisti e restituisce una risposta, un file, una proposta o la ricevuta di un’operazione. Lo stesso contratto può servire la chat Aria, un’interfaccia del cliente o un flusso avviato dal suo software.

[Torna al portfolio](https://github.com/gezimyo/portfolio#readme) · [Architettura del Core](aria-intelligence-core.md#architettura-del-sistema) · [Schermate](schermate-aria.md) · [Prove per capacità](risultati-aria.md#prove-per-capacità) · [Risultati scaricabili](risultati-aria.md) · [Dove si applica](aria-standalone.md#dove-si-applica) · [Demo](demo-aria.md)

- [Modalità di lavoro](#modalità-di-lavoro) · [Provider AI](#provider-ai) · [Specialisti](#coordinamento-e-specialisti)
- [Sessioni e memoria](#sessioni-memoria-e-collaborazione) · [Ricerca](#ricerca-fonti-e-dossier) · [Lettori](#lettura-di-file-e-media) · [Analisi dei dati](#analisi-e-visualizzazione)
- [Documenti e file](#creazione-revisione-e-consegna) · [Immagini, video e voce](#immagini-video-e-voce) · [Codice e sandbox Linux](#codice-e-sandbox-linux)
- [Azioni e automazioni](#azioni-e-automazioni) · [Posta e tempo](#posta-notifiche-e-promemoria) · [Controllo del lavoro](#controllo-del-lavoro-e-delle-autorizzazioni) · [Potenzialità](#potenzialità-di-integrazione)

## Modalità di lavoro

- **Chat.** Risponde a domande aperte, spiega, traduce, riassume e riscrive contenuti. Il testo può arrivare mentre viene elaborato. La persona può correggere la richiesta e chiedere una rielaborazione nella stessa conversazione. [Esempio di conversazione](schermate-aria.md#conversazione)
- **Web Research.** Cerca e apre fonti pubbliche, oppure parte dai riferimenti forniti dall’utente. Organizza il confronto e restituisce citazioni consultabili. [Ricerca completata](schermate-aria.md#web-research-e-fonti)
- **Copilot.** Usa il contesto passato dal software, come un ordine, una pagina, una schermata o un report. Può spiegare un valore e, quando la guida è integrata, portare l’operatore al campo pertinente. [Offerta con calcolo e collegamento al record](schermate-aria.md#copilot-nel-gestionale)
- **Agent.** Prende in carico un obiettivo composto, seleziona strumenti e specialisti, raccoglie i risultati e può preparare azioni da confermare. La consegna conserva i contributi e le operazioni registrate. [Agenti del lavoro](schermate-aria.md#agent-e-specialisti)
- **Automatico.** Sceglie l’approccio in base alla richiesta e agli strumenti ammessi. Se servono dati ulteriori, il lavoro attende la risposta dell’utente. Se serve un’azione soggetta a conferma, presenta la proposta. [Caso verificato dall’ordine alla ricevuta](aria-intelligence-core.md#da-un-ordine-alla-ricevuta)
- **Chiarimenti.** Una scelta mancante può comparire come scheda di domanda nella chat. La risposta viene associata allo stesso incarico, da cui Aria può continuare. [Scheda con le opzioni](schermate-aria.md#chiarimenti-durante-il-lavoro)
- **Allegati e azioni sulla risposta.** La chat accetta documenti, immagini, audio e video nei formati abilitati. Una risposta salvata può alimentare la lettura vocale, un PDF o una bozza email nei percorsi previsti. [Compositore e allegati](schermate-aria.md#allegati-del-turno)

## Provider AI

Aria dispone di adapter per **OpenAI, Anthropic, Google e Mistral**. Chi integra il Core può scegliere quale collegare ai profili abilitati, con account e configurazione per l’installazione. Il provider rende disponibile il modello. L’adapter traduce richieste e risposte nel contratto comune di Aria. Gli agenti possono condividere il provider e avere incarichi, risorse e strumenti diversi.

Il lavoro conserva il riferimento al provider a cui è stato assegnato. La chat può indicare quale servizio riceverà l’allegato quando serve un consenso. Ricerca, sandbox, renderer e connettori aziendali hanno contratti propri. [Scelta del provider e confini degli strumenti](aria-intelligence-core.md#provider-ai-e-strumenti)

## Coordinamento e specialisti

Per un obiettivo composto, il modello coordinatore può creare incarichi figli e indicare che cosa deve risolvere ciascuno. Il Core controlla il profilo, le risorse e i permessi della delega. Gli incarichi indipendenti possono procedere in parallelo. Il coordinatore riceve i risultati, le fonti, i file e gli eventuali impedimenti e li usa per completare il lavoro.

- **Analista del software.** Legge il record o lo stato autorizzato dell’applicazione. Può verificare, per esempio, disponibilità, campi mancanti e prerequisiti dell’ordine.
- **Lettore di documenti.** Estrae dati dai file selezionati con riferimenti disponibili a pagine, sezioni, slide o celle.
- **Ricercatore.** Cerca fonti pubbliche per un soggetto preciso, apre i riferimenti pertinenti e consegna i passaggi usati. [Tre incarichi sullo stesso confronto](schermate-aria.md#delega-in-parallelo)
- **Pianificatore di operazioni.** Prepara una proposta per una funzione esposta dal software, con dati e passaggi da sottoporre all’operatore.
- **Lettore email.** Consulta messaggi, conversazioni e allegati dei canali autorizzati e ne restituisce i riferimenti pertinenti al lavoro.
- **Redattore email.** Compone oggetto, messaggio e riferimenti, a partire dal contesto selezionato. La bozza si può rivedere prima della decisione.
- **Analista del contesto.** Collega gli elementi ammessi e individua vincoli, relazioni e informazioni che servono per decidere.
- **Analista delle opzioni.** Confronta alternative su criteri espliciti, come prezzo, tempi, capacità e disponibilità. [Contributo su due forniture](schermate-aria.md#contributo-di-uno-specialista)
- **Analista dei rischi.** Esplicita assunzioni, incertezze e controlli da fare prima di procedere.
- **Analista della consegna.** Organizza contributi, fonti e materiali affinché il coordinatore possa restituire un risultato apribile e verificabile.

[Contratto di delega e responsabilità](aria-intelligence-core.md#coordinamento-multiagente)

## Sessioni memoria e collaborazione

- **Sessioni e progetti.** Organizza più conversazioni e materiali. Le viste dell’Archivio consentono di cercare, filtrare e riaprire le chat, i risultati e gli allegati ammessi. [Ricerca nella cronologia](schermate-aria.md#ricerca-nelle-conversazioni)
- **Continuità.** Il Core mantiene il collegamento tra la richiesta e il risultato salvato. Una correzione come «usa la seconda proposta» può richiamare il contesto pertinente. Il file consegnato si può ritrovare successivamente dall’Archivio. [Consegna riaperta](schermate-aria.md#riapertura-di-una-consegna)
- **Memoria personale.** Conserva preferenze o informazioni confermate dall’utente, le richiama quando pertinenti e consente aggiornamento o rimozione nell’ambito permesso.
- **Memoria di workspace.** Conserva informazioni con un perimetro di visibilità condiviso. Proprietà, appartenenza e autorizzazioni determinano chi può usarle.
- **Cooperazione tra chat.** Passa un contesto, una fonte o un contributo autorizzato a un altro incarico. La chat destinataria conserva il riferimento all’origine. La revoca si riflette sulla lettura successiva. [Contratti di contesto e memoria](aria-intelligence-core.md#contesto-memoria-e-collaborazione)

## Ricerca fonti e dossier

- **Scoperta delle fonti.** Da una domanda libera, cerca fonti pubbliche rilevanti. Da URL o PDF indicati, lavora sui riferimenti scelti. Un confronto più ampio può distribuire soggetti e fonti a più ricercatori.
- **Lettura e confronto.** Apre le fonti e raccoglie passaggi, cifre e tabelle. Nel confronto espone differenze, condizioni di misura e dati mancanti. [Tabella del confronto fra leghe](schermate-aria.md#tabella-della-risposta)
- **Citazioni riapribili.** Collega le affermazioni alle pagine e ai passaggi consultati. Le citazioni rimangono nella risposta salvata e si aprono secondo i permessi correnti.
- **Fotografie da fonte.** Può includere fotografie originali trovate durante la ricerca, associate alla pagina, al collegamento e al riferimento usato.
- **Dossier.** Unisce fonti pubbliche e materiali interni autorizzati in un confronto, un report o una consegna da riaprire. [Ricerca, riferimenti e Percorso del lavoro](schermate-aria.md#web-research-e-fonti)

## Lettura di file e media

- **PDF e fascicoli.** Estrae testo, sezioni e tabelle leggibili. Può lavorare su pagine indicate. I PDF scansiti richiedono il lettore visivo abilitato. [Lettura del fascicolo Atlas](schermate-aria.md#lettura-di-un-fascicolo)
- **Documenti Word, PowerPoint e testo.** Legge paragrafi, titoli, tabelle o slide secondo il formato. TXT, Markdown e sorgenti possono entrare come testo. I riferimenti alla posizione dipendono dal lettore.
- **Fogli e dataset.** Legge CSV ed Excel, rileva righe, colonne e intervalli e usa valori e formule nei formati supportati. Il lavoro può mantenere il collegamento alle celle o alle righe di origine. [CSV aperto dalla consegna](schermate-aria.md#calcoli-e-dati-strutturati)
- **Immagini e schermate.** Legge elementi visivi e testo rilevabile da allegati o schermata autorizzata. Può associare l’osservazione alla figura o alla regione pertinente. [Scheda originale con la risposta di Aria](schermate-aria.md#lettura-di-unimmagine)
- **Audio.** Trascrive il parlato con il lettore configurato, indica l’intervallo analizzato e può preparare un verbale o un riepilogo dai riferimenti temporali.
- **Video.** Combina fotogrammi e traccia audio nei formati abilitati, cita il momento dell’osservazione e indica quali segmenti sono stati esaminati. [Capacità multimediali](aria-intelligence-core.md#voce-e-media)

## Analisi e visualizzazione

- **Estrazione e abbinamento.** Collega ordini, righe, fonti o versioni per individuare corrispondenze e discrepanze. Un’analisi può riportare le righe da rivedere e il riferimento al dato originale.
- **Calcoli e scenari.** Elabora quantità, differenze, totali, percentuali e scadenze. Per esempio, confronta listini a parità di quantità, espone le ipotesi e mette in evidenza le voci mancanti. [Calcoli e dati strutturati](schermate-aria.md#calcoli-e-dati-strutturati)
- **Tabelle di risposta.** Mostra valori affiancati, consente la ricerca nella tabella e offre export in Excel, CSV o PDF quando il percorso li supporta. [Tabella con i comandi di esportazione](schermate-aria.md#tabella-della-risposta)
- **Grafici, cronologie e diagrammi.** Rappresenta serie, fasi, tempi e dipendenze in grafici, timeline, Gantt o diagrammi supportati. Il risultato può restare collegato al lavoro. [Grafico e diagramma di processo](schermate-aria.md#grafici-e-diagrammi)

## Creazione revisione e consegna

- **Word modificabile.** Costruisce un DOCX con titoli, paragrafi e tabelle native. Il documento può essere aperto e rivisto nell’editor previsto. [Editor del documento](schermate-aria.md#word-modificabile)
- **Excel con formule.** Produce un foglio calcolabile con valori e formule supportate. Una modifica può cambiare le celle di input e salvare una nuova versione del foglio. [Formula e versione 2](schermate-aria.md#excel-con-formule-e-versioni)
- **PowerPoint e Brand.** Genera slide PPTX e, con i servizi abilitati, usa modelli e materiali visivi di riferimento. Può aprire anteprime e miniature, rivedere la presentazione e scaricare la versione salvata. [Presentazione e modelli](schermate-aria.md#powerpoint-e-modelli)
- **PDF e fascicoli.** Crea report, verbali e brief. Può anche assemblare un PDF da pagine selezionate degli originali ammessi. [Brief aperto in chat](schermate-aria.md#pdf-e-fascicoli)
- **Testo, strutturati e sorgenti.** Consegna TXT, Markdown, CSV, JSON e file di codice quando richiesti. Il risultato può contenere sia un’analisi leggibile sia i dati con cui riusarla.
- **ZIP.** Raggruppa più file già consegnati e gli originali autorizzati. Il manifest descrive i membri del pacchetto. La chat apre lo ZIP e i file compatibili che contiene.
- **Meeting Pack.** Raccoglie le analisi autorizzate di un periodo con report, fogli e manifest nel profilo Analytics abilitato. [Meeting Pack originale nell’Archivio](schermate-aria.md#zip-meeting-pack-e-allegati-originali)
- **Account Pack.** Nel profilo previsto, prepara il dossier di un’opportunità autorizzata con report e fonti consultate. La disponibilità dipende dagli strumenti e dal perimetro dell’installazione.
- **Revisione e versioni.** Permette di modificare un documento dalla chat o nell’editor compatibile, creare una revisione e ritrovare la versione precedente. Per alcuni sorgenti si possono vedere le differenze.
- **Riapertura ed export.** Anteprima, file scaricabile, versione, fonti e ricevuta rimangono collegati al lavoro. Alla riapertura il Core ricontrolla permessi e integrità del file già salvato. [Prova con due consumer](prove/aria.json)

## Immagini video e voce

- **Generazione di immagini.** Da una descrizione o da un brief, il servizio configurato può produrre un visual e salvarlo come consegna.
- **Modifica di immagini.** Può recuperare la versione selezionata e applicare istruzioni o riferimenti visivi nei profili abilitati. La versione ottenuta rimane collegata al nuovo lavoro.
- **Clip video.** Il servizio multimediale può creare una breve animazione o clip MP4. La consegna rimane riapribile quando il profilo supporta generazione e riproduzione.
- **Dettatura.** Nelle interfacce abilitate, la persona può dettare il messaggio e rivedere il testo prima di inviarlo.
- **Lettura vocale.** Una risposta salvata può essere ascoltata, messa in pausa e ripresa. La consegna vocale può conservare l’MP3 associato al turno. [Riproduttore vocale nella chat](schermate-aria.md#ascolto-della-risposta)

## Codice e sandbox Linux

La sandbox è lo spazio isolato in cui Aria può eseguire uno script JavaScript oppure usare il renderer Linux quando l’installazione espone quel worker. Serve quando il risultato richiede un calcolo ripetibile, la trasformazione di dati o la produzione di un file. Il modello prepara il sorgente e sceglie lo strumento. Il Core valida il comando, fornisce gli input ammessi e salva l’esito.

### Cosa si può fare

- **Aprire, creare e rivedere sorgenti.** Il codice può essere consultato nell’editor, modificato e scaricato come file. Il lavoro conserva il collegamento tra richiesta e versione del sorgente. [Script aperto nella chat](schermate-aria.md#sorgente-apribile)
- **Eseguire JavaScript.** Agent può passare al worker il sorgente e un input JSON selezionato. Un caso d’uso è calcolare totali e anomalie su ordini sintetici e consegnare dati strutturati verificabili. Il percorso collaudato restituisce un JSON come risultato dell’esecuzione.
- **Renderizzare file in isolamento.** Il renderer Linux è uno strumento con un proprio contratto di input e output. Il Core controlla la ricevuta e salva il file restituito. I renderer utilizzati dipendono dal profilo d’installazione.

### Come è isolata l’esecuzione

1. Il worker avvia un container effimero da un’immagine Linux fissata alla revisione. La rete è disabilitata e il filesystem di base è in sola lettura.
2. Il processo gira con utente non privilegiato, senza capability aggiuntive e con limiti di CPU, memoria, processi e durata. Il socket Docker rimane sull’host.
3. Prima dell’esecuzione il Core verifica permessi, selezione e impronta dell’input. Il processo riceve i file assegnati al lavoro. La computazione può produrre un risultato per il workspace. Le azioni sul gestionale passano dai connettori autorizzati del Core.
4. La ricevuta contiene lo stato di uscita e le impronte di sorgente, input e risultato. Con uscita riuscita e JSON valido, la chat consegna il sorgente eseguito e l’output originale. Stop rimuove il container. Riaprire il lavoro usa i file e la ricevuta conservati.

[Scarica sorgente e JSON del caso Atlas](risultati-aria.md#analisi-atlas-con-word-e-sandbox) · [Schermata della ricevuta Linux](schermate-aria.md#ricevuta-di-esecuzione) · [Controlli del Core alla riapertura](aria-intelligence-core.md#ripetizione-recupero-e-integrità)

## Azioni e automazioni

- **Lettura del sistema collegato.** Cerca e consulta i record e i documenti che il gestionale espone all’identità corrente. Il risultato può riportare il riferimento al record di origine.
- **Preparazione di un’operazione.** Compone una proposta con elemento interessato, valori, destinatario e allegati. Chi opera può verificare l’anteprima, rifiutarla o confermare il contenuto esatto. [Proposta su ordine e CRM](schermate-aria.md#anteprima-e-conferma)
- **Esecuzione autorizzata.** Il connettore esegue l’azione prevista quando il Core ha verificato permessi e conferma. L’esito diventa una ricevuta riapribile nel lavoro.
- **Riconciliazione.** Se un effetto già tentato ha un esito incerto, il Core può rileggere l’esito presso il sistema proprietario e mostrare che cosa è confermato o ancora da verificare.
- **Flussi a più passi.** Lo stesso incarico può unire lettura, calcolo, documento, conferma e operazioni su sistemi diversi. Un evento applicativo può avviare il flusso quando il software collegato espone quel contratto. [Regole del flusso e punto di conferma](schermate-aria.md#regole-di-un-flusso)

## Posta notifiche e promemoria

- **Lettura della posta.** Consulta conversazioni e allegati della casella autorizzata e può estrarre un brief di lavoro.
- **Bozza in testo e HTML.** Prepara o rielabora una risposta con oggetto, corpo e allegati previsti. L’operatore può verificare le rappresentazioni prima della conferma.
- **Coda, invio e stato.** Con il trasporto attivo, accoda l’invio approvato, permette l’annullamento finché il flusso lo consente e registra quale esito ha restituito il servizio. [Ricezione con PDF nella casella sintetica](schermate-aria.md#esito-della-posta-collegata)
- **Notifiche.** Segnala la conclusione del lavoro e collega l’avviso al risultato. Lettura, archivio, suono e preferenze seguono il profilo configurato.
- **Promemoria.** Trasforma una richiesta come «ricordamelo domani alle 9» in una proposta con data e orario. Dopo la conferma, il servizio può consegnare il promemoria anche a browser chiuso. [Promemoria e ricevuta](schermate-aria.md#promemoria-personale)

## Controllo del lavoro e delle autorizzazioni

- **Avanzamento e tempi.** Il Percorso del lavoro mostra attività registrate, strumenti, fonti, file, tempi e contributi degli agenti. [Percorso con PDF consegnato](schermate-aria.md#attività-tempi-e-risultati)
- **Pausa e ripresa.** Pausa conserva il completamento del passo già avviato. Un lavoro riprendibile riusa i passi registrati e continua dal proprio stato.
- **Stop.** Chiede di terminare il lavoro e mantiene visibile lo stato terminale. Le ricevute già registrate restano consultabili. [Stop volontario nella chat](schermate-aria.md#stop-del-lavoro)
- **Concorrenza e coda.** Una nuova richiesta indipendente può essere lavorata mentre una precedente è in corso. Un messaggio destinato allo stesso lavoro può aspettare il proprio turno.
- **Permessi e revoca.** L’host stabilisce identità, ruolo e accesso ai dati. Il Core ricontrolla le autorizzazioni quando usa una risorsa e quando riapre una consegna.
- **Conferma esatta e duplicati.** La decisione è legata alla persona, alla sessione e all’impronta della proposta. Il registro consente di riconoscere ripetizioni, rifiuti ed esiti già salvati. [Un invio e una registrazione anche dopo una conferma ripetuta](aria-intelligence-core.md#da-un-ordine-alla-ricevuta)
- **Integrità e diagnostica.** Le consegne legano byte e impronta alla ricevuta. Il Core offre viste diagnostiche autorizzate con revisione, orari, stato, codici e riferimenti tecnici all’incarico.

## Potenzialità di integrazione

Aria si può incorporare in un gestionale, in una piattaforma SaaS o dietro un flusso aziendale. Il prodotto ospitante espone identità, fonti, azioni e regole. Il Core mette a disposizione lo stesso ciclo di lavoro per i diversi consumer.

- **ERP, produzione e logistica.** Incrociare ordini, disponibilità, fabbisogni e qualità, consegnando un piano o una proposta operativa.
- **CRM, supporto e back office.** Collegare ticket, corrispondenza, documenti e procedure per produrre dossier, risposte e seguiti con fonti consultabili.
- **Amministrazione, ricerca e cataloghi.** Elaborare fascicoli, confronti, report, fogli e presentazioni a partire da dati aziendali e fonti pubbliche autorizzate.
- **Browser operativo.** Il piano comprende pagine dinamiche e portali autenticati, compilazione, download e upload di allegati. Identità, conferma e ricevuta si qualificano sul servizio che li espone.
- **Siti e CMS.** Il piano prevede pagine, temi e storefront con sorgente, anteprima e verifica visiva. WordPress e Shopify rientrano nei casi di collaudo dedicato. La pubblicazione segue il permesso del canale collegato.
- **Uso interno e OEM.** Il piano standalone contempla istanze integrate nel software del cliente, interfacce proprie e gli strumenti operativi previsti per distribuzione, diagnosi e manutenzione.

[Torna al portfolio](https://github.com/gezimyo/portfolio#readme) · [Scenari e proposta standalone](aria-standalone.md#dove-si-applica) · [Architettura e verifiche](aria-intelligence-core.md#verifiche-e-perimetro)
