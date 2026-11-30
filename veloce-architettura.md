# Architettura di Veloce

Veloce condivide le regole del gestionale tra il pannello riservato, la vetrina e i canali cliente. Il server coordina i comandi e conserva lo stato. Il Core AI usa il contesto e gli strumenti che Veloce gli espone per l’attività corrente.

[Torna al portfolio](https://github.com/gezimyo/portfolio#readme) · [Veloce](veloce.md) · [Funzioni](veloce-funzioni.md) · [Schermate](veloce-schermate.md) · [Prove e download](veloce-risultati.md)

## Componenti e responsabilità

```mermaid
flowchart TD
    WA["WhatsApp Business · cliente"] <--> CAN["Ricevitore Meta · coda e consegna"]
    WEB["Vetrina · menù, ordini, prenotazioni"] <--> APP["Server Veloce · sessione e comandi"]
    UI["Pannello React · titolare e personale"] <--> APP
    CAN <--> APP
    APP <--> DB[("SQLite · attività, pratiche e ricevute")]
    APP <--> AI["Aria Intelligence Core · contesto e strumenti"]
    APP <--> EXT["Collegamenti · Stripe, posta e cassa"]
```

- **Pannello operatore.** L’interfaccia React presenta le viste abilitate per attività e ruolo. Apre conversazioni, documenti e pratiche collegate. Nelle schede con Aria mostra la proposta prima di applicarla.
- **Vetrina cliente.** Il sito presenta solo informazioni pubblicate, menù e catalogo, opzioni disponibili e i flussi di prenotazione o acquisto. Le pagine d’esito consultano il record associato.
- **Server.** Un processo HTTP Node.js instrada sessioni, file, comandi e integrazioni. I moduli di dominio governano richieste e preventivi, catalogo, sala, ordini, consegne, pagamenti e report. La vista legge lo stato tramite lo stesso servizio che lo aggiorna.
- **Persistenza.** SQLite usa chiavi esterne e modalità WAL. Le attività hanno uno stato versionato. Un comando confronta la revisione attesa e salva in transazione. Sessioni, appartenenze, allegati, code, storico e ricevute hanno registri dedicati dove il flusso li richiede.
- **Adattatori.** Meta gestisce il trasporto WhatsApp. Stripe gestisce il Checkout e i riscontri di pagamento. La posta ha composizione e ricevuta in Richieste. Il connettore cassa ha un perimetro di pilota e trasforma ordini nel formato della sede.

## Dal messaggio di WhatsApp alla pratica

```mermaid
sequenceDiagram
    actor C as Cliente
    participant M as WhatsApp Business
    participant V as Veloce
    participant D as Stato e code
    participant A as Aria o dialogo del locale
    C->>M: Domanda o richiesta
    M->>V: Notifica firmata
    V->>D: Verifica il canale e registra l’evento una volta
    V->>A: Fornisce contesto e dati autorizzati
    A->>V: Risposta, chiarimento o proposta
    V->>D: Salva la conversazione e accoda il riscontro
    V->>M: Invia messaggio o allegato
    M-->>V: Comunica lo stato di consegna
    V->>D: Aggiorna la ricevuta
```

Nel canale di prova il ricevitore controlla la firma del corpo e i riferimenti dell’account, del numero e del destinatario configurato. L’identificativo evento impedisce di registrare due volte lo stesso ingresso. La coda conserva la risposta da inviare, i tentativi e il riscontro. Nel ponte Core un rifiuto esplicito recuperabile può essere riprovato. Una consegna dall’esito incerto passa in verifica per evitare un secondo invio.

Nel pannello la chat mantiene storico, non letti e collegamenti alla pratica. Quando il personale prende in carico la conversazione, l’automazione cede il turno. Alla riattivazione può riusare il contesto salvato nel profilo collaudato. Archiviazione e riapertura conservano la cronologia.

[Casella operatore e presa in carico](veloce-funzioni.md#presa-in-carico-e-assistenza) · [Menu e consegna di prova](veloce-risultati.md#menù-e-presa-in-carico)

## Come si confermano tavoli, ordini e incassi

- **Sala.** Agenda, vetrina e dialogo del locale consultano giorno, fascia, durata, capacità, zona e stato dei tavoli. La conferma ricontrolla quei dati prima di assegnare un tavolo. Occupazione, fuori servizio e disdetta cambiano la disponibilità visibile sugli altri ingressi.
- **Ordini.** Il catalogo pubblicato fornisce le voci, il prezzo e le varianti. Il server applica disponibilità e modalità di ritiro o consegna. La scheda segue l’ordine fino a preparazione, consegna o ritiro e conserva il collegamento alla conversazione.
- **Preventivi.** Il calcolo usa le voci di listino e le regole del profilo. Il PDF tiene l’istantanea emessa. La stessa richiesta collega documento, accettazione e incassi. Un assenso a un preventivo diverso non apre il Checkout.
- **Pagamenti.** Veloce registra gli importi in centesimi e associa al record la sessione Stripe. Nel percorso di prova, prima di registrare l’incasso verifica sessione, modalità, importo, valuta e riferimento. I ritentativi riusano l’operazione. Caparra, acconto, saldo e rimborso restano movimenti collegati alla pratica.

[Concorrenza sull’ultimo tavolo](veloce-risultati.md#ultimo-tavolo-e-avvisi) · [Ritrasmissione, preventivo e acconto](veloce-risultati.md#preventivi-e-acconti)

## Il confine con Aria

Veloce prepara il contesto dalla sessione, dall’attività e dalla scheda aperta. All’integrazione passa gli strumenti autorizzati per leggere, formulare una proposta o eseguire un comando quando la conferma lo consente. Il Core mantiene il lavoro, gli esiti e gli allegati. Veloce applica di nuovo permessi, stato e vincoli di dominio quando l’azione arriva al server.

**Chat** risponde nella conversazione interna. **Research** cerca fonti pubbliche quando configurata. **Copilot** legge la vista corrente e prepara bozze. **Agent** usa i comandi collegati e mostra l’anteprima delle azioni che richiedono conferma. La stessa sessione conserva attività, storico e stato dei turni. Pausa, ripresa e Stop passano dal contratto del Core.

**Addestra agente** porta materiali e informazioni in revisione. Le fonti approvate diventano conoscenza dell’attività. Prezzi e disponibilità applicati ai comandi continuano a provenire dal listino e dallo stato operativo di Veloce.

[Architettura del Core](aria-intelligence-core.md#architettura-del-sistema) · [Funzioni di Aria in Veloce](veloce-aria.md)

## Linguaggi e tecnologie

- **JavaScript**, con moduli ECMAScript su Node.js, per il server HTTP, la logica di dominio, i connettori, le code, la vetrina e i test.
- **TypeScript e TSX**, con React e Vite, per il pannello, la chat operatore, i componenti della vetrina e le interfacce tipizzate.
- **SQL** per schema, transazioni, registri e query su SQLite.
- **HTML e CSS** per le strutture delle pagine, i temi e le viste responsive.
- **YAML** per i workflow GitHub Actions e **Bash** nei relativi passi di collaudo. Il ciclo di verifica comprende controllo della documentazione, tipi, build e test. I PDF sono documenti generati dal prodotto.

## Installazione e collaudo

Il progetto prevede un’installazione standard per azienda. Il cliente mantiene dati, infrastruttura e account dei servizi. Licenza, connettori attivi, accessi di assistenza, aggiornamenti e collaudo della sede entrano nell’accordo di consegna. La configurazione dei moduli dipende dall’attività.

Il banco locale e lo staging sintetico sono i target di verifica del progetto. I collegamenti con il numero Meta del cliente, con gli incassi del suo account e con la cassa o il servizio fiscale si qualificano sulla singola installazione. I risultati qui mostrati si riferiscono ai casi e agli ambienti indicati nella ricevuta.

[Perimetro delle prove](veloce-risultati.md#come-leggere-le-prove)

[Torna al portfolio](https://github.com/gezimyo/portfolio#readme)
