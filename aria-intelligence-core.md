# Aria Intelligence Core

Aria Intelligence Core è il motore AI che ho sviluppato per integrare assistenti nei software aziendali. Riceve un obiettivo, consulta il contesto a cui l’utente ha accesso e porta il lavoro fino a una risposta, un’analisi con fonti, un file modificabile o un’operazione registrata. La chat Aria è una delle interfacce da cui si può assegnare e seguire quel lavoro.

Un operatore può partire da una pagina del gestionale, da un allegato oppure da una domanda aperta. Lo stesso Core può servire l’interfaccia Aria e l’interfaccia di un’applicazione cliente. Il software che lo ospita fornisce identità, dati, permessi e operazioni di dominio. Il modello decide il prossimo passo. Il Core applica i permessi, esegue il passo e ne conserva l’esito.

[Capacità illustrate con schermate di collaudo](schermate-aria.md) · [Come provare la chat](demo-aria.md) · [Proposta e integrazione standalone](aria-standalone.md)

## Da un ordine alla ricevuta

Un commerciale apre un ordine e chiede di inviarne il riepilogo e di registrare il contatto con il cliente.

1. Il gestionale passa il fascicolo autorizzato a Aria. Il modello usa il PDF associato all’ordine e prepara la proposta.
2. L’operatore vede il destinatario e l’allegato nella conferma. Può approvare o rifiutare.
3. Dopo l’approvazione, il Core esegue l’invio e la registrazione nel CRM. Conserva le due ricevute e le mostra nel lavoro riapribile.

In Dev e staging, con dati sintetici e un provider reale, i conteggi sono passati da **0 a 1 email e da 0 a 1 attività CRM**. Ripetere la conferma ha lasciato entrambi i conteggi a uno. Il PDF ricevuto coincideva con quello in anteprima. Il rifiuto provato in Dev ha lasciato zero operazioni. È un caso di integrazione che coinvolge gestionale, posta, CRM, stato del lavoro e controllo umano.

## Cinque modalità dalla stessa chat

- **Chat.** Risponde, scrive, traduce, confronta e sintetizza. Mostra il testo man mano che viene elaborato e usa le correzioni nel seguito.
- **Web Research.** Cerca fonti pubbliche o parte da URL e PDF indicati. Apre e confronta i riferimenti e consegna risultati con citazioni riapribili.
- **Copilot.** Lavora sulla pagina, sulla scheda, sul report o sulla schermata che il software gli mette a disposizione. Nelle integrazioni che hanno la guida contestuale può portare l’operatore al punto verificato dell’interfaccia.
- **Agent.** Prende in carico un obiettivo composto. Può leggere fonti, chiamare strumenti, delegare singoli incarichi, chiedere una scelta o preparare un’azione da confermare.
- **Automatico.** Sceglie la modalità dalla richiesta. Se manca una scelta, conserva il lavoro in attesa della risposta e riprende dallo stesso punto.

## Capacità del Core e delle integrazioni

### Contesto, memoria e collaborazione

Una persona può seguire più chat, ritrovare fonti e lavori dall’archivio e riaprire le consegne da una nuova sessione. Le informazioni esplicitamente memorizzate hanno un proprietario e un ambito di visibilità. La revoca si riflette sulla lettura successiva. Un dossier o contesto condiviso può passare a un’altra chat autorizzata mantenendo il riferimento alla fonte.

### Ricerca con fonti e specialisti

Aria può distribuire soggetti o fonti a incarichi indipendenti, leggere i loro contributi e integrare il risultato. Il catalogo di riferimento R80 comprende dieci profili, tra cui ricercatore, lettore di documenti, analista del software, pianificatore di operazioni, lettore e redattore email e specialisti per contesto, opzioni, rischi e consegna. Il profilo installato stabilisce quali sono disponibili. Nel collaudo funzionale, due specialisti hanno consegnato contributi separati e i lavori figli sono stati riaperti.

Una ricerca può restituire passaggi, dati e fotografie originali con collegamento alla fonte. Le citazioni appartengono al risultato salvato e si riaprono entro i permessi correnti.

### Allegati, dati e analisi

I lettori supportano PDF, Word, PowerPoint, CSV, Excel, testo e sorgenti nei formati installati. L’utente può selezionare gli originali da cui partire. I risultati conservano riferimenti a pagine, slide, celle o intervalli quando il lettore li espone. L’OCR e la lettura visiva trattano le scansioni con il relativo lettore attivo. La lettura multimediale indica quali segmenti di audio o video sono stati analizzati.

Aria può incrociare file e dati autorizzati per ricavare confronti, totali, scadenze, diagrammi e report. Un esempio applicativo è confrontare due listini a parità di quantità e consegnare sia il foglio di calcolo sia una sintesi con le voci mancanti.

### Documenti modificabili e versioni

La consegna può contenere Word, Excel con formule supportate, PowerPoint, PDF, ZIP, immagini, video e file di testo o codice. Brief, presentazioni Brand e pack possono riunire risultati e materiali di origine. Editor e modelli dipendono dai servizi dell’installazione. Il lavoro conserva il collegamento tra file, versione e ricevuta, così è possibile riaprire il documento esatto.

Fra i casi verificati ci sono la riapertura di una seconda versione Excel con formule, il download dell’originale conservato, l’apertura di un PowerPoint nell’editor e il recupero del PDF della versione salvata.

### Voce e media

Con i trasporti configurati, Aria può leggere immagini e schermate, trascrivere materiale audio, creare immagini o clip e rendere ascoltabile una risposta salvata. Nel collaudo R80 sono stati verificati un MP4 riapribile e la lettura di una risposta in MP3, con pausa, ripresa e rilettura dello stesso file.

### Sorgenti ed esecuzione isolata

Aria può leggere, creare e revisionare sorgenti. Il percorso JavaScript di Agent usa un ambiente Linux isolato, riceve gli input ammessi e restituisce sorgente, risultato e ricevuta. Nell’esercizio R80 il lavoro ha consegnato una coppia JS e JSON, scaricabile da una nuova sessione, e il Core ha gestito l’interruzione e la ripresa attraverso il registro.

### Operazioni, posta e promemoria

Gli strumenti del software ospitante permettono di leggere record, preparare bozze e proporre operazioni. Quando l’identità e il profilo lo consentono, il Core esegue dopo la conferma richiesta, registra l’esito e lo rende consultabile. La demo usa dati sintetici per posta, ordini, CRM e altri flussi gestionali.

Notifiche e promemoria hanno un percorso proprio. È stato verificato un promemoria consegnato a browser chiuso e riaperto dalla chat. Durante un lavoro lungo, una richiesta indipendente può concludersi mentre un messaggio destinato allo stesso lavoro attende il proprio turno.

## Come è costruito

Il progetto include il pacchetto del Core, le porte per integrarlo, la chat e i lettori riusabili, gli strumenti di esecuzione, il runtime di collaudo e i test che collegano questi componenti al risultato. I componenti evolvono con contratti propri.

- Il pacchetto Node.js offre interfacce tipizzate per Core, host, client e integrazione Aria. L’interfaccia browser comunica attraverso il client e il server conserva la responsabilità su identità e permessi.
- Il motore coordina l’incarico, applica le policy, conserva conferme e viste del lavoro e gestisce le deleghe. Nel pacchetto il registro SQLite ha un solo responsabile delle scritture.
- L’host possiede l’archivio dei file e l’autorità sui dati aziendali. Gli strumenti forniscono lettori, renderizzazione, esecuzione isolata o chiamate alle integrazioni secondo il profilo.
- La distribuzione web R80 riunisce il gateway HTTPS, la UI della chat, API, lettore, worker e database del banco. Il gestionale di prova è un’applicazione collegata tramite adapter. Il renderer è isolato.

### Contratti del pacchetto

- **Core.** Espone la creazione del motore e le interfacce di lavoro. I moduli interni gestiscono contratti, grant, orchestrazione, persistenza e integrità.
- **Host.** Espone il gestore di richieste e comandi, applica l’autenticazione fornita dal server ospitante e apre gli artefatti conservati dall’host.
- **Client e Aria.** Forniscono il trasporto di richiesta e la traduzione di turni, allegati e stato per i consumer della chat.
- **Strumenti, documenti e Linux.** Separano lettura e preparazione dei file, rendering e processi isolati. Il bundle della UI originale è servito da un entrypoint a parte.

Queste porte permettono di provare lo stesso risultato attraverso la chat Aria e attraverso un consumer cliente, come nel test da CSV a file consegnato e riaperto.

## Architettura del sistema

~~~mermaid
flowchart LR
  U["Chat Aria o UI cliente"] --> H["Ingresso host · utente e contesto autorizzato"]
  H --> C["Core · ammissione, policy e coordinamento"]
  C <--> J["Registro lavori · passi, conferme, esiti"]
  J --> W["Worker · presa in carico, ripresa e delega"]
  W <--> M["Modello tramite adapter provider"]
  W --> T["Strumenti · fonti, documenti e operazioni"]
  T <--> D["Sistemi autorizzati dell’host"]
  T --> S["Linux isolato · codice e rendering"]
  W --> J
  T --> A["Archivio degli artefatti"]
  J --> R["Lettore autorizzato di stato e ricevute"]
  A --> R
  R --> U
~~~

**Ingresso e identità.** L’host autentica l’operatore e passa un contesto esplicito, come il riferimento alla scheda aperta e gli allegati scelti. La porta host controlla le operazioni e i ruoli sul server. Il client browser usa il contratto dell’host per inviare, leggere, confermare o aprire un file.

**Orchestrazione e provider.** Il Core registra il lavoro prima dell’esecuzione. Il provider riceve il contesto ammesso e gli strumenti disponibili. Può restituire una risposta, un chiarimento, una chiamata a strumento o una delega. L’adapter converte il contratto comune nel formato del provider. Gli esiti tecnici rientrano nel lavoro come osservazioni da cui il modello può ripartire.

**Worker e delega.** Il worker acquisisce un lavoro per un intervallo limitato e registra i passi completati. Gli incarichi figli pronti possono procedere in parallelo e consegnano i loro esiti al padre. Alla ripresa si parte dal registro, che distingue i passi completati, gli effetti in attesa e quelli da riconciliare.

**Strumenti e confine di esecuzione.** Lettori, ricerca, renderer e connettori hanno contratti distinti. Il Core verifica la risorsa selezionata e i permessi correnti. Gli strumenti di calcolo o rendering che richiedono isolamento vengono eseguiti nella sandbox Linux. I dati gestionali restano sotto il controllo del software che li espone.

**Conferma e sicurezza delle scritture.** La conferma è legata all’attore e alla sessione, oltre che all’impronta dell’input esatto. Il risultato viene registrato sul passo che ha eseguito l’effetto. Davanti a un esito incerto si può verificare lo stato presso il sistema proprietario prima di decidere come proseguire. Pausa e Stop restano comandi della persona.

**Persistenza e rilettura.** Registro, reader e archivio mantengono distinti lo stato del lavoro, le citazioni e i byte consegnati. Il Core ricontrolla il permesso e l’impronta del file quando l’operatore riapre una consegna. Le prove del pacchetto Node.js 24 usano un journal SQLite per host. Il runtime R80 nella demo HTTPS compone gateway, servizi del Core, worker, lettore, database dedicato e strumenti installati.

La conferma per la lettura di un allegato espone quale file sarà letto e quale provider lo userà. La galleria mostra l’interfaccia della chat, una tabella generata e il Percorso del lavoro. [Apri le schermate di Aria](schermate-aria.md)

### Dal turno all’effetto, passo per passo

1. Il browser invia il testo e gli allegati selezionati. L’ingresso verifica persona, sessione e riferimenti del contesto e registra l’incarico.
2. Il worker prende in carico l’incarico e invia il contesto ammesso al provider attraverso un adapter. Il modello restituisce una decisione nel contratto comune.
3. Se il modello chiede un chiarimento, il lavoro attende la risposta dell’utente. Se sceglie fonti, strumenti o incarichi figli, il Core esegue le operazioni autorizzate e torna al modello con le relative osservazioni.
4. Una proposta di scrittura passa dalla conferma prevista per quella operazione. Il Core lega la decisione a contenuto, destinatario, sessione e permessi applicabili. La rilettura dell’esito conferma ciò che è avvenuto nel sistema collegato.
5. Il lettore espone avanzamento, fonti, file, contributi e stato. Alla riapertura restituisce i risultati già conservati e rivalida gli accessi correnti. Lo stato del lavoro permette di distinguere un effetto concluso da uno che richiede riconciliazione.

Per esempio, la risposta alla richiesta può arrivare mentre viene elaborata. L’esito di una scrittura compare nel registro quando l’operazione è stata eseguita e il suo risultato è stato registrato. Il Percorso del lavoro rende visibili questi passaggi nella stessa chat.

## Linguaggi e tecnologie

- **JavaScript**, anche ESM e JSX. Motore e servizi Node.js 24, adapter, worker, integrazioni del gestionale e test automatici.
- **TypeScript e TSX.** Contratti tipizzati e componenti della chat React. Next.js è presente nel runtime R80 di riferimento e nell’editor web integrato.
- **SQL.** Journal SQLite del pacchetto Core e migrazioni PostgreSQL del runtime R80. L’installazione web di riferimento usa servizi Supabase per le proprie porte di identità e dati.
- **Python.** Script per preparare build, conservare e verificare sorgenti e gestire passaggi di integrazione del runtime.
- **HTML e CSS.** Interfacce e pagine dimostrative. XML/OOXML viene usato dai generatori e lettori di documenti Office.
- **Configurazione e infrastruttura.** JSON, YAML e TOML per manifest, contratti di configurazione e workflow. Docker per la sandbox Linux, Caddy e systemd per il profilo web di collaudo. Diagrammi e documentazione usano Markdown e Mermaid.

## Verifiche e perimetro

Il ledger del 29 novembre 2026 raccorda **20 famiglie tra capacità operative e controlli** nella demo sintetica con ruoli e dati di test. Le prove usano Dev e staging e legano gli esiti alle revisioni dei singoli casi. I nuovi turni funzionali di quella campagna hanno usato GPT tramite API. Il caso ordine, email e CRM dimostra la conferma con un solo effetto per destinazione, la rilettura e l’integrità del PDF.

Sulla revisione sorgente 0e09c70, la verifica del repository ha superato 75 test e ha controllato i 274 file del manifest della UI. Sul banco documentato nelle ricevute pubbliche, 30 test Core e Host coprono due consumer, file e autorizzazioni, conferme, Stop e ripresa. Le ricevute in GitHub mostrano i risultati registrati e le impronte dei campioni.

- [Risultati del banco Core e Host](prove/aria.json)
- [Evidenza CSV del banco](examples/incassi.csv) · [Output Word verificato](examples/incassi.docx?raw=true)

La navigazione operativa in portali autenticati, i flussi CMS e le installazioni cliente hanno criteri di accettazione per singolo servizio o ambiente. Il [piano standalone](aria-standalone.md) descrive come si passa dalle capacità provate a un’integrazione con responsabilità, accessi e collaudo concordati.

### Provenienza tecnica

Descrizione ricostruita dall’architettura, dai contratti, dalla mappa del codice, dagli export e dalle prove del repository Core alla revisione 0e09c70. La campagna funzionale e il banco Core e Host riportano le revisioni effettivamente collaudate. Il piano d’integrazione si basa anche sul piano standalone v1 del progetto di origine.
