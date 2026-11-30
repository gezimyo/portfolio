# Funzioni di Veloce

Veloce adatta il pannello al tipo di attività e ai moduli autorizzati. Il profilo Ristorazione copre il lavoro del locale dalla scoperta del menù all’ordine o alla prenotazione. I profili Prodotti, Servizi e Misto condividono richieste, preventivi, catalogo, ordini e pagamenti.

[Torna al portfolio](https://github.com/gezimyo/portfolio#readme) · [Veloce](veloce.md) · [Schermate](veloce-schermate.md) · [Prove e download](veloce-risultati.md) · [Architettura](veloce-architettura.md)

[Ristorazione](#ristorazione) · [Prodotti, servizi e preventivi](#prodotti-servizi-e-preventivi) · [Aria e conoscenza del locale](#aria-e-conoscenza-del-locale) · [Gestione e collegamenti](#gestione-e-collegamenti)

## Ristorazione

### Menù, piatti e vetrina

- Il titolare pubblica piatti e bevande per sezioni, con immagini, descrizione, ingredienti, allergeni dichiarati, prezzi e personalizzazioni. La vetrina rende consultabili menù, schede e documenti pubblicati.
- **Importa menù** legge un PDF e propone voci, sezioni e prezzi. Il titolare risolve dati mancanti o ambigui, modifica la bozza e controlla cosa è pronto da pubblicare. Le correzioni aggiornano le voci gestite dall’importazione.
- Il cliente può chiedere un PDF, una foto o informazioni su un piatto. Il prezzo applicato e gli allergeni dichiarati vengono dal menù del locale. La prova collega la domanda a un PDF e alla scheda della Margherita.
- La vetrina offre un configuratore per varianti come l’impasto e gli ingredienti della pizza. Le scelte percorrono lo stesso ordine fino alla vista del locale.

[Menù originale di collaudo](veloce-risultati.md#menù-e-presa-in-carico) · [Menù e catalogo nel pannello](veloce-schermate.md#menù-e-vetrina)

### Prenotazioni, Agenda e sala

- Il cliente chiede data, ora, coperti e zona. Orari, chiusure, durata, posti e stato della sala determinano la proposta. Il personale può registrare una prenotazione manuale e seguirla nello stesso calendario.
- Il riepilogo precede la conferma. Se prevista, la caparra resta associata alla prenotazione. Un conflitto sull’ultimo tavolo viene risolto al momento della conferma. Le richieste senza posto possono entrare in lista d’attesa, secondo disponibilità e regole del locale.
- **Agenda** offre Griglia, A libro e Calendario. Il personale può filtrare giorno e zona, aprire la scheda, cambiare lo stato e vedere gli avvisi sulle prenotazioni. Una disdetta confermata libera la fascia interessata.
- **Tavoli** presenta elenco e piantina. Il locale associa i tavoli alle zone, marca occupazioni e fuori servizio, e libera il tavolo dalla scheda. L’avviso di sala segnala l’occupazione vicina a una prenotazione. La vista cliente legge la disponibilità aggiornata.
- Il titolare può disegnare o importare la piantina, associare tavoli e controllare misure e riferimenti prima di usarla in servizio.

[Agenda e tavoli](veloce-schermate.md#agenda-e-tavoli) · [Contesa sull’ultimo tavolo](veloce-risultati.md#ultimo-tavolo-e-avvisi)

### Ordini, cucina, asporto e consegne

- Il cliente sceglie piatti e quantità dalla vetrina o dal dialogo. Il riepilogo raccoglie le personalizzazioni e il totale. Le modalità di ritiro e consegna dipendono dal locale.
- Per l’asporto si registra l’orario di ritiro. Per la consegna si raccolgono i recapiti e l’indirizzo necessari. Il cliente sceglie il pagamento tra quelli offerti prima della conferma.
- **Ordini** e **Consegne** mostrano pratica, importi, stato e conversazione. La preparazione e il passaggio al corriere aggiornano le tappe. La consegna a domicilio ha un link operativo per il corriere. La posizione si usa se condivisa e se l’integrazione è attiva.
- Il locale può preparare una comanda dal medesimo ordine. Il banco di cassa usa trasporto simulato. Il collegamento a TeamSystem Cassa in Cloud è un percorso di pilota da qualificare per sede.

[Ordini e consegne](veloce-schermate.md#ordini-e-consegne) · [Prove su ordini, sala e incassi](veloce-risultati.md#altre-verifiche-di-ristorazione)

### Presa in carico e assistenza

- **Conversazioni** tiene insieme WhatsApp, non letti, storico, media disponibili e collegamento a ordine o prenotazione. Il personale può prendere in carico, rispondere, archiviare e riattivare Aria.
- Durante la presa in carico Aria può preparare o rivedere una bozza. L’invio nasce dal comando del personale. Il collaudo mostra il passaggio a una risposta umana e l’aggiornamento della ricevuta.
- Una contestazione, una richiesta di verifica o un problema di consegna può essere portato in **Assistenza clienti**, con la pratica e il relativo contesto. La rubrica riporta conversazioni e operazioni rilevanti per le quali l’attività dispone dei dati.
- Contatti e accesso allo storico seguono il ruolo nell’attività. Il profilo di prova esercita l’isolamento fra attività e i controlli sulle viste riservate.

[Conversazioni e presa in carico](veloce-schermate.md#whatsapp-e-conversazioni) · [Menù e risposta del personale](veloce-risultati.md#menù-e-presa-in-carico)

### Incassi, documenti e analisi

- **Pagamenti** distingue importo richiesto, caparra, incasso, saldo e rimborso. Il locale può registrare l’incasso del proprio flusso o collegare un Checkout nel profilo previsto. Le ricevute rimangono associate al movimento.
- Il cliente può consultare il riepilogo o chiedere la ricevuta. Un documento fiscale richiede il percorso dell’attività e, dove previsto, un connettore fiscale. Il pannello può associare il riferimento o il documento già emesso.
- **Analisi** distingue ordini, prenotazioni, canali, incassi, rimborsi e feedback attribuibili al gestionale. L’esportazione PDF conserva il periodo del riepilogo. I report operativi per singola vista indicano le pratiche da controllare.
- **Oggi** riunisce ordini aperti, importi da incassare, tavoli prenotati e coperti attesi. Gli avvisi portano alla scheda che richiede un intervento.

[Pagamenti, analisi e configurazione](veloce-schermate.md#pagamenti-e-analisi) · [Esiti verificati](veloce-risultati.md#altre-verifiche-di-ristorazione)

## Prodotti, servizi e preventivi

- **Richieste.** Email, modulo web e WhatsApp alimentano le pratiche nei flussi collegati. La scheda tiene insieme richiesta, chiarimenti, cliente, bozza di risposta e PDF. Il flusso Gmail di prova ha conservato la ricevuta sul record.
- **Catalogo e ordini.** Prodotti, varianti e disponibilità alimentano vetrina e consiglio in chat. Il cliente può scegliere ritiro o spedizione secondo l’attività. Il locale segue disponibilità, pagamento, consegna e tracking.
- **Servizi e attività miste.** Il preventivo può combinare voci prodotto e servizio. Il gestionale calcola prezzi, quantità e imposte dal listino. Un PDF emesso rimane riconducibile alla configurazione usata nel preventivo.
- **Acconti.** La conferma esplicita sul preventivo corretto apre un Checkout di prova. Il riscontro aggiorna l’incasso e il saldo residuo. Replay e riferimenti a documenti diversi sono esercitati dal banco.
- **Allegati.** La vetrina e i flussi WhatsApp di prova possono usare foto, vocali e video per chiarire richieste, con lettori configurati nel profilo. Il collaudo car wash comprende una ripresa video integrativa richiesta prima del preventivo.

[Preventivi e acconti dei tre profili](veloce-risultati.md#preventivi-e-acconti) · [Consegne sul numero di prova](veloce-risultati.md#prove-con-il-canale-reale-di-test)

## Aria e conoscenza del locale

- **Addestra agente.** Il titolare organizza materiali, pagine pubbliche, PDF e altri allegati supportati. Aria propone estratti e chiarimenti. Il titolare rivede le informazioni, imposta il tono e pubblica la conoscenza consultabile dall’assistente.
- **Chiedi ad Aria.** La chat interna offre Chat, Research, Copilot e Agent nei profili collaudati. I risultati possono includere tabelle, report, documenti, allegati e cronologia riapribile.
- **Aria nella scheda.** Copilot legge la schermata aperta, spiega i campi o propone i valori. L’operatore può inserirli nel modulo, rivederli e salvare. Agent può preparare un’operazione dal registro dei comandi collegati, come spostare una prenotazione, e seguire il consenso richiesto.
- **Analizza con Aria.** Le letture operative spiegano le metriche e mettono in evidenza dati o pratiche da verificare con rimandi alla sezione.
- **Controllo del lavoro.** L’operatore può seguire attività e fonti, esaminare l’anteprima e usare Pausa, Riprendi e Stop secondo lo stato del turno.

[Tutte le capacità AI collegate](veloce-aria.md) · [Come Veloce usa il Core](veloce-architettura.md#il-confine-con-aria) · [Voci di configurazione nel pannello](veloce-schermate.md#conoscenza-e-aria)

## Gestione e collegamenti

Il titolare sceglie i moduli esposti per il suo profilo. Le sessioni usano l’attività e il ruolo verificati dal server. Gli operatori consultano pratiche, avvisi e ricevute secondo i permessi. Il progetto prevede installazione sulla propria infrastruttura, collegamento degli account dell’azienda e un collaudo della sede.

Il banco qualifica specifici percorsi. Nel pilota WhatsApp i riscontri di consegna sono quelli del numero di prova. Per Meta su numeri dei clienti, cassa, fiscalità, pagamenti e notifiche reali il perimetro si concorda per installazione.

[Installazione e collaudo](veloce-architettura.md#installazione-e-collaudo) · [Perimetro delle evidenze](veloce-risultati.md#come-leggere-le-prove)

[Torna al portfolio](https://github.com/gezimyo/portfolio#readme)
