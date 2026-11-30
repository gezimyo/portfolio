# Aria Intelligence Core

Aria Intelligence Core è il motore AI che ho sviluppato per integrare assistenti nei software aziendali. Riceve un obiettivo, consulta il contesto a cui l’utente ha accesso e porta il lavoro fino a una risposta, un’analisi con fonti, un file modificabile o un’operazione registrata. La chat Aria è una delle interfacce da cui si può assegnare e seguire quel lavoro.

Un operatore può partire da una pagina del gestionale, da un allegato oppure da una domanda aperta. Lo stesso Core può servire l’interfaccia Aria e l’interfaccia di un’applicazione cliente. Il software che lo ospita fornisce identità, dati, permessi e operazioni di dominio. Il modello decide il prossimo passo. Il Core applica i permessi, esegue il passo e ne conserva l’esito.

[Torna al portfolio](https://github.com/gezimyo/portfolio#readme) · [Funzioni](funzioni-aria.md) · [Architettura](#architettura-del-sistema) · [Multiagente](#coordinamento-multiagente) · [Provider AI](#provider-ai-e-strumenti) · [Sandbox Linux](funzioni-aria.md#codice-e-sandbox-linux) · [Prove e download](risultati-aria.md) · [Integrazione](aria-standalone.md)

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

Aria può distribuire soggetti o fonti a incarichi indipendenti, leggere i loro contributi e integrare il risultato. Nel collaudo funzionale, due specialisti hanno consegnato contributi separati e i lavori figli sono stati riaperti. [Come funziona la delega](#coordinamento-multiagente)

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

Aria può leggere, creare e revisionare sorgenti. Il percorso JavaScript di Agent usa un ambiente Linux isolato, riceve gli input ammessi e restituisce sorgente, risultato e ricevuta. Nell’esercizio R80 il lavoro ha consegnato una coppia JS e JSON, scaricabile da una nuova sessione, e il Core ha gestito l’interruzione e la ripresa attraverso il registro. [Sandbox, isolamento, Stop e ricevute](funzioni-aria.md#codice-e-sandbox-linux)

### Operazioni, posta e promemoria

Gli strumenti del software ospitante permettono di leggere record, preparare bozze e proporre operazioni. Quando l’identità e il profilo lo consentono, il Core esegue dopo la conferma richiesta, registra l’esito e lo rende consultabile. La demo usa dati sintetici per posta, ordini, CRM e altri flussi gestionali.

Notifiche e promemoria hanno un percorso proprio. È stato verificato un promemoria consegnato a browser chiuso e riaperto dalla chat. Durante un lavoro lungo, una richiesta indipendente può concludersi mentre un messaggio destinato allo stesso lavoro attende il proprio turno.

## Come è costruito

Il pacchetto Node.js espone contratti tipizzati per il motore, il server ospitante, il browser e la chat Aria. Il progetto comprende anche lettori, strumenti di esecuzione e un runtime di collaudo che esercita questi contratti attraverso il gestionale sintetico.

### Contratti del pacchetto

- **Core.** `createCore` riceve profili, provider, strumenti e regole di autorizzazione. L’unità persistente è il *lavoro*, con identità, modalità, risorse selezionate, passi, conferme e riferimenti alle consegne.
- **Host.** `createHost` e il gestore HTTP collegano i comandi all’autenticatore server dell’applicazione. Il contratto copre l’invio e la consultazione di un lavoro, la risposta a un chiarimento, la conferma, i comandi di Pausa, Ripresa e Stop, il download e la diagnostica.
- **Client e Aria.** Il client trasporta i comandi del browser. Il controller Aria traduce testo, riferimenti agli allegati e stato del lavoro per la chat. Lo stesso contratto serve una UI sviluppata dal cliente.
- **Strumenti, documenti e Linux.** Porte dedicate collegano i lettori, la preparazione dei file, il renderer e la sandbox. Il bundle della UI originale ha un ingresso dedicato e può essere montato dall’host.

Queste porte permettono di provare lo stesso risultato attraverso la chat Aria e attraverso un consumer cliente, come nel test da CSV a file consegnato e riaperto.

## Architettura del sistema

La persona affida il lavoro ad Aria. Il modello sceglie se rispondere, chiedere un chiarimento, usare uno strumento o delegare. Il Core valida ed esegue i passi concessi dal profilo, mentre il software ospitante conserva l’autorità su identità, dati e operazioni aziendali.

~~~mermaid
flowchart TB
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

[Vedi nella chat il Percorso del lavoro e le ricevute delle operazioni](schermate-aria.md#percorso-del-lavoro)

### Coordinamento multiagente

Un obiettivo apre un lavoro principale. Il modello che lo coordina decide quali parti svolgere direttamente e quali delegare. Per ogni incarico figlio indica un obiettivo, un profilo specialistico e le risorse necessarie. Il Core verifica la delega e limita gli strumenti ai permessi del profilo e del lavoro di origine.

Gli incarichi indipendenti possono procedere in parallelo. Ogni specialista produce un proprio esito con fonti, file o impedimenti registrati. Il Core restituisce questi contributi al lavoro principale. Il modello li usa per proseguire, chiedere un chiarimento o consegnare il risultato. L’utente può aprire il contributo e risalire alle fonti conservate.

Il catalogo di riferimento comprende dieci profili. Ricercatore, lettore di documenti e analista del software raccolgono evidenze. Lettore e redattore email lavorano sulla posta autorizzata. Pianificatore di operazioni e analisti di contesto, opzioni, rischi e consegna contribuiscono alle decisioni e al risultato. L’installazione stabilisce quali profili e strumenti sono disponibili.

Nella prova illustrata, il coordinatore ha assegnato una fonte a ciascuno dei tre ricercatori. Le guide di WordPress, Shopify e W3C sono confluite in un confronto con riferimenti consultabili. Lo stesso schema può servire, per esempio, a ricostruire il ritardo di una commessa attraverso lettura dell’ordine, analisi dei materiali e confronto delle alternative di acquisto. [Tre incarichi e contributo di uno specialista](schermate-aria.md#agent-e-specialisti) · [Altri ambiti applicativi](aria-standalone.md#dove-si-applica)

### Provider AI e strumenti

Il provider AI è il servizio attraverso cui Aria usa un modello. Il Core dispone di quattro adapter per **OpenAI, Anthropic, Google e Mistral**. L’installazione può scegliere il provider per i profili abilitati e associare l’account e il trasporto previsti. L’adapter traduce il contesto e il catalogo degli strumenti nel formato del provider e riconduce la risposta al contratto del Core, che distingue risposta, chiarimento, azione e delega.

Ogni profilo di esecuzione è associato a un provider configurato. Il Core fissa la revisione della connessione all’apertura del lavoro e la controlla prima di inviare altre informazioni. Lo stesso provider può servire più specialisti, ciascuno con obiettivo e strumenti propri. I quattro adapter sono stati verificati per compilazione e normalizzazione con trasporto controllato. L’attivazione di un account e le chiamate reali si verificano sul profilo che le usa. Il profilo operativo della demo usa GPT via API OpenAI.

Ricerca web, lettura dei dati gestionali, generazione dei file e sandbox sono strumenti con contratti propri. Il modello ne propone l’uso, il Core verifica i permessi e il connettore esegue l’operazione. L’esito tecnico torna al modello e viene registrato nel lavoro. Voce, immagini e video usano i servizi multimediali configurati per quella funzione. [Ambienti e provider effettivamente provati](#verifiche-e-perimetro)

### Dove vivono dati e responsabilità

- **Software ospitante.** È la fonte autorevole di utenti, ruoli e record operativi. Fornisce autenticazione, permessi, archivio dei file e connettori. Un host dispone del proprio journal e del proprio spazio per i file. Il server ricostruisce identità e sessione a partire dall’autenticatore dell’host.
- **Core, worker e registro.** All’ammissione il Core salva identità e risorse selezionate, come il record aperto e gli allegati. Il worker acquisisce l’incarico per un intervallo limitato e registra i passi che diventano disponibili alla ripresa. Nel pacchetto un solo responsabile scrive sul journal SQLite con transazioni brevi. Chiamate esterne e rendering si svolgono fuori dalla transazione.
- **Dati ammessi e isolamento.** Prima della lettura di un allegato si verificano la selezione registrata e il permesso corrente. Quando il percorso richiede il consenso, la chat mostra il file e il provider a cui è destinato. Gli strumenti di calcolo o rendering che richiedono isolamento vengono eseguiti nella sandbox Linux.
- **File e diagnostica.** L’archivio dell’host conserva i byte. La ricevuta del lavoro lega il file alla consegna e ne registra formato, dimensione e SHA-256. Il report diagnostico autorizzato usa ambiente, revisione, codici, orari e riferimenti all’incarico e al passo.

### Pacchetto integrabile e runtime della demo

Il pacchetto server Node.js riunisce motore, contratti, porte host e client e strumenti collegabili. L’host sceglie l’interfaccia e integra autenticazione e storage. I due consumer del banco usano lo stesso pacchetto e gli ingressi destinati all’integrazione.

Lo staging R80 è un’installazione completa di collaudo. Il gateway HTTPS serve la chat riusabile e il gestionale sintetico. API, worker e lettore eseguono e rileggono i turni registrati sul database PostgreSQL del banco. Gli adapter collegano gestionale, servizi documentali e provider GPT secondo il profilo provato. La proposta commerciale dettaglia il passaggio da questo collaudo a un’installazione cliente. [Piano standalone](aria-standalone.md)

### Dal turno all’effetto, passo per passo

1. Il browser invia il testo e gli allegati selezionati. L’ingresso verifica persona, sessione e riferimenti del contesto e registra l’incarico.
2. Il worker prende in carico l’incarico e invia il contesto ammesso al provider attraverso un adapter. Il modello restituisce una decisione nel contratto comune.
3. Se il modello chiede un chiarimento, il lavoro attende la risposta dell’utente. Se sceglie fonti, strumenti o incarichi figli, il Core esegue le operazioni autorizzate e torna al modello con le relative osservazioni.
4. Una proposta di scrittura passa dalla conferma prevista per quella operazione. Il Core lega la decisione a contenuto, destinatario, sessione e permessi applicabili. La rilettura dell’esito conferma ciò che è avvenuto nel sistema collegato.
5. Il lettore espone avanzamento, fonti, file, contributi e stato. Alla riapertura restituisce i risultati già conservati e rivalida gli accessi correnti. Lo stato del lavoro permette di distinguere un effetto concluso da uno che richiede riconciliazione.

Per esempio, la risposta alla richiesta può arrivare mentre viene elaborata. L’esito di una scrittura compare nel registro quando l’operazione è stata eseguita e il suo risultato è stato registrato. Il Percorso del lavoro rende visibili questi passaggi nella stessa chat.

### Sequenza di una scrittura approvata

~~~mermaid
sequenceDiagram
  autonumber
  actor U as Operatore
  participant C as Core
  participant M as Modello
  participant H as Host
  U->>C: Assegna il lavoro dal gestionale
  Note over C: La porta host autentica la sessione e ammette il lavoro
  C->>M: Invia contesto e strumenti consentiti
  M-->>C: Richiede un'operazione sull'ordine
  C->>H: Richiede l'anteprima autorizzata
  H-->>C: Restituisce piano e riferimenti
  C-->>U: Mostra dati, destinazione e allegato
  U->>C: Conferma la proposta
  Note over C: Registra il tentativo prima della chiamata
  C->>H: Invoca l'operazione approvata
  H-->>C: Restituisce l'esito verificabile
  C-->>U: Mostra ricevuta e consegna salvata
~~~

### Ripetizione, recupero e integrità

- **Richiesta ripetuta.** L’identificativo del lavoro è legato all’input. La stessa richiesta ritrova il lavoro già registrato. Un input modificato con lo stesso ID produce un conflitto.
- **Conferma e rete incerta.** La conferma vincola persona, sessione, destinazione e impronta della proposta. Quando un tentativo è già registrato, il recupero rilegge la ricevuta del sistema proprietario. Se la ricevuta manca, la chat espone lo stato incerto e l’effetto resta da riconciliare.
- **Pausa e Stop.** Pausa conserva il risultato del passo già in esecuzione. La ripresa riusa ciò che è stato registrato. Stop ha esito terminale e chiude la possibilità di consegne tardive per quel lavoro.
- **Riapertura.** Il download richiede che il file appartenga alla consegna salvata e che l’accesso sia ancora valido. I byte vengono verificati contro dimensione e SHA-256. La prova pubblica rileva zero nuove chiamate a provider, renderer e scrittura dell’archivio durante la riapertura.

[Ricevute verificate su due consumer](prove/aria.json) · [Anteprima e conferma nell’interfaccia](schermate-aria.md#anteprima-e-conferma)

## Linguaggi e tecnologie

- **JavaScript**, anche ESM e JSX. Motore e servizi Node.js 24, adapter, worker, integrazioni del gestionale e test automatici.
- **TypeScript e TSX.** Contratti tipizzati e componenti della chat React. Next.js è presente nel runtime R80 di riferimento e nell’editor web integrato.
- **SQL.** Journal SQLite del pacchetto Core e migrazioni PostgreSQL del runtime R80. L’installazione web di riferimento usa servizi Supabase per le proprie porte di identità e dati.
- **Python.** Script per preparare build, conservare e verificare sorgenti e gestire passaggi di integrazione del runtime.
- **HTML e CSS.** Interfacce e pagine dimostrative. XML/OOXML viene usato dai generatori e lettori di documenti Office.
- **Configurazione e infrastruttura.** JSON, YAML e TOML per manifest, contratti di configurazione e workflow. Docker per la sandbox Linux, Caddy e systemd per il profilo web di collaudo. Diagrammi e documentazione usano Markdown e Mermaid.

## Verifiche e perimetro

- **Verifica del sorgente.** Sulla revisione `0e09c70` sono passati 75 test e il controllo dei 274 file del manifest della UI. Il manifest verifica la corrispondenza dei file archiviati.
- **Banco Core e Host.** Sulla revisione `18dec5e2` sono passati 30 test con provider deterministico, dati sintetici e journal SQLite. La chat Aria e il consumer cliente producono lo stesso Word a partire dallo stesso CSV e riaprono i byte già salvati. Le prove esercitano autorizzazioni, file alterato, conferma ripetuta, Stop e ripresa. [Ricevuta Core e Host](prove/aria.json)
- **Flussi della demo con GPT.** Il collaudo del 29 novembre 2026 raccorda 20 famiglie di capacità operative e controlli su dati sintetici, in Dev e staging. I singoli casi riportano le proprie revisioni. Sul caso ordine, email e CRM, la ripetizione della conferma lascia un solo effetto per destinazione e il PDF ricevuto coincide con quello in anteprima. [Esempio verificato](#da-un-ordine-alla-ricevuta) · [Schermate del collaudo](schermate-aria.md)

La navigazione operativa in portali autenticati, i flussi CMS e le installazioni cliente hanno criteri di accettazione per singolo servizio o ambiente. Il [piano standalone](aria-standalone.md) descrive come si passa dalle capacità provate a un’integrazione con responsabilità, accessi e collaudo concordati.

[Consegne originali dei casi di collaudo](risultati-aria.md)

### Provenienza tecnica

Descrizione ricostruita dall’architettura, dai contratti, dalla mappa del codice, dagli export e dalle prove del repository Core alla revisione 0e09c70. La campagna funzionale e il banco Core e Host riportano le revisioni effettivamente collaudate. Il piano d’integrazione si basa anche sul piano standalone v1 del progetto di origine.

[Torna al portfolio](https://github.com/gezimyo/portfolio#readme)
