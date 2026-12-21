# Aria Intelligence Core per aziende e software house

Aria si può integrare in un gestionale aziendale o in un prodotto distribuito da una software house. Nell’ambito dell’accordo con il cliente, l’integrazione comprende il motore server, la configurazione e il connettore per il software ospitante. Aria gestisce gli incarichi. Il gestionale resta la fonte dei dati e dei permessi operativi.

Il Core dispone di un pacchetto installabile e di interfacce per collegare server e client. La demo mostra le funzioni esercitate con dati sintetici. Il piano comprende console operativa, licenze commerciali, distribuzione OEM e collaudo presso i singoli clienti.

[Torna al portfolio](https://github.com/gezimyo/portfolio#readme) · [Aria Intelligence Core](README.md) · [Dove si applica](#dove-si-applica) · [Funzioni](funzioni.md) · [Architettura](architettura.md#architettura-del-sistema) · [Prove e download](risultati.md) · [Demo](demo.md)

## A chi serve

- **Aziende che usano un gestionale.** Possono rendere assistiti i flussi ripetitivi che attraversano dati e documenti. In produzione o negli acquisti, un caso tipico è analizzare ordini, materiali, scorte e documenti. In un CRM, è preparare un dossier o un follow-up legato alle fonti del cliente.
- **Software house e fornitori SaaS.** Possono incorporare assistenza contestuale, ricerca, lettura di documenti e operazioni autorizzate nel proprio prodotto. L’utente finale lavora sul record e con i permessi che conosce già.
- **Team con strumenti diversi.** Un’applicazione Java, .NET o su un altro stack si collega attraverso un contratto e un adapter. La compatibilità del sistema, dei connettori e della UI va provata sulla combinazione effettiva.

## Dove si applica

Lo stesso Core si collega a fonti, strumenti e permessi diversi. Ogni integrazione sceglie quale attività deve arrivare a un’analisi, a un file o a un’operazione confermata. La demo esercita il percorso da ordine, preventivo e allegati fino alla proposta, alla posta e alla ricevuta CRM, con dati sintetici. [Caso collaudato dall’ordine alla ricevuta](architettura.md#da-un-ordine-alla-ricevuta)

- **Produzione, qualità e logistica.** Collegare ERP, MRP o WMS per incrociare commessa, fabbisogni, lotti e controlli. Aria può preparare un riepilogo dei materiali mancanti con i record da verificare e una proposta di ripianificazione da sottoporre al responsabile.
- **Acquisti e valutazione dei fornitori.** Partire da offerte, listini e schede tecniche. Gli specialisti possono estrarre condizioni e specifiche, confrontarle a parità di quantità e consegnare un foglio con costi, tempi e dati mancanti.
- **Vendite e customer success.** Incrociare CRM, preventivi e posta autorizzata per preparare il dossier cliente, una risposta o il seguito di un incontro. L’operatore può approvare l’invio e l’aggiornamento del CRM quando i connettori espongono quelle operazioni.
- **Assistenza tecnica e back office.** Collegare ticket, manuali e procedure. Aria può ricostruire la storia di un caso, citare i passaggi pertinenti e preparare una risposta o un intervento per chi lo prende in carico.
- **Amministrazione e servizi professionali.** Leggere PDF, fogli di calcolo e corrispondenza, verificare le corrispondenze tra record e preparare un fascicolo con riferimenti agli originali. Le eventuali scritture seguono il contratto e le approvazioni del software collegato.
- **Ricerca e analisi di mercato.** Distribuire le fonti tra specialisti, affiancare dati interni autorizzati e fonti pubbliche e consegnare un dossier con citazioni consultabili, tabelle ed elementi da verificare.
- **Marketing, cataloghi ed e-commerce.** Partire da schede prodotto, materiali Brand e fonti pubbliche per preparare confronti, report e presentazioni. La modifica o la pubblicazione di pagine e storefront richiede il connettore e il collaudo del servizio interessato.
- **Software house e prodotti SaaS.** Integrare il motore dietro una funzione del proprio prodotto. Per esempio, Copilot può spiegare un report sulla pagina aperta e generare un documento da rivedere nello stesso flusso, usando identità e permessi dell’applicazione.

Lo stesso flusso può partire dalla chat Aria, dall’interfaccia cliente o da un evento applicativo abilitato. La scelta del canale dipende dal processo e dalle operazioni che il software espone.

## Modalità di integrazione

### Chat Aria dentro il software esistente

L’app ospitante mostra la chat e le passa la selezione corrente, per esempio un fascicolo d’ordine. Il connettore rende disponibili le letture e le operazioni per il ruolo dell’utente. La demo gestionale esercita questo ingresso attraverso «Parla con Aria».

### Interfaccia del cliente

Il cliente può costruire la propria interfaccia intorno alle porte del Core. Il contratto di integrazione copre invio, lettura, conferma, pausa, ripresa, arresto e download. Nel piano di productization, la Consumer API e gli SDK espongono il contratto in modo versionato. L’interfaccia resta soggetta agli stessi controlli server-side.

### Motore dietro un flusso applicativo

L’host può inviare un incarico al Core a partire dal proprio processo. Il Core riceve capability, riferimenti e limiti autorizzati e restituisce un risultato o una proposta. Le azioni disponibili, il momento della conferma e la prova dell’esito dipendono dal contratto del connettore.

## Componenti dell’installazione aziendale

~~~mermaid
flowchart LR
  B["Software aziendale · utenti e regole di dominio"] <-->|"Contratto versionato"| X["Adapter del cliente"]
  X <--> C["Release del Core"]
  C <--> K["Configurazione e fonti autorizzate"]
  C <--> P["Provider AI e strumenti"]
  C <--> S["Registri e artefatti dell’installazione"]
  C --> Q["Prove di compatibilità e collaudo"]
~~~

Il piano compone una release del Core, un adapter per il software cliente, configurazione e fonti versionate, pacchetto di deploy e ricevute di qualifica. Lo stesso motore resta il riferimento per consumer diversi. Notus è indicato nel piano di origine come primo consumer di riferimento. Il gestionale sintetico è il consumer delle prove funzionali descritte nel portfolio.

Nel modello *customer-owned* il cliente mantiene identità, dati, storage, rete, credenziali del provider e costi dell’installazione. Il fornitore mantiene il prodotto Core, i contratti e la compatibilità delle release. Il connettore traduce le operazioni tra i due sistemi. Per richieste di scrittura espone effetti e ricevute che permettono la verifica sul sistema proprietario.

## Installazione interna e controllo dei dati

L’azienda può installare Aria Intelligence Core **on-premises**, all’interno della propria infrastruttura. Il software ospitante controlla identità, accessi e permessi. Il modello può essere servito da un server di inferenza locale e collegato ad Aria con un adattatore conforme al contratto del Core. [Esempio di server di inferenza in modalità locale](https://docs.ollama.com/faq#how-do-i-disable-ollamas-cloud-features)

Per un profilo interamente locale, l’azienda **mantiene inferenza, fonti, archivi e strumenti nella propria rete** e blocca le connessioni verso i servizi esterni. Il collaudo nell’ambiente del cliente verifica il percorso di richieste, allegati e risultati con il modello e i connettori scelti.

## Come si propone un’integrazione

1. **Si parte dai processi.** Il cliente indica gli utenti, i dati e le attività che vuole rendere assistite. Si identificano fonte autorevole, permessi, versioni e risultati attesi di ogni operazione.
2. **Si valuta la compatibilità.** Si leggono API, eventi, gestione degli errori e meccanismi di recupero. Una funzione può essere ammessa in lettura, in preparazione di una proposta o in esecuzione nelle condizioni collaudate.
3. **Si integra il perimetro scelto.** Si realizza o riusa l’adapter. Si stabiliscono UI, fonti, provider, profili, azioni e responsabilità operative. Si prova con dati sintetici.
4. **Si qualifica il risultato.** Le prove coprono conformità dell’adapter, qualità dell’AI, processo completo e funzionamento nell’ambiente del cliente. Prima di promuovere la release si verificano autorizzazioni, comportamento in caso di duplicato e recupero.
5. **Si concordano consegna e operazioni.** Il cliente e il fornitore definiscono chi distribuisce, monitora, applica gli aggiornamenti e gestisce un incidente. Le versioni e le prove viaggiano con la release candidata.

### Esempio di adozione

Una software house con un gestionale può partire da Copilot in lettura nella scheda di un ordine, poi aggiungere la preparazione di una bozza per il commerciale. L’invio o la modifica del CRM entrano nel perimetro quando l’adapter restituisce un esito riconciliabile e il collaudo verifica autorizzazioni, conferma, duplicati e ripresa. Lo stesso percorso consente un’adozione graduale su software con API diverse.

## Internal, OEM e operatività

Il piano distingue uso interno e distribuzione OEM/Embedded. Una software house può prevedere installazioni separate per i suoi clienti. La condivisione di una stessa installazione fra aziende richiede una qualifica specifica di tenant, dati, memoria, code e limiti.

Il piano prevede Operations API e una console per salute, configurazione, lavori, conferme, consumi, diagnostica e audit. Prevede anche un kit d’installazione, operazioni tracciate e un pacchetto di supporto sanitizzato. Queste parti descrivono il modello di consegna e manutenzione da qualificare. Le evidenze pubblicate qui riguardano il Core installabile e i percorsi esercitati nei banchi di prova.

### Percorso del piano standalone

Il piano di productization parte da una baseline verificata del consumer, separa Core e adapter, prepara interfacce e pacchetti operativi, quindi qualifica la prima installazione cliente. Il passaggio in produzione richiede un rilascio con ambiente e responsabilità operative verificati. L’estensione OEM ha un passaggio di accettazione proprio. Un’installazione supportata include versioni compatibili, configurazione, prova di recupero e criteri per l’aggiornamento.

Riferimenti della proposta. Piano standalone v1 del progetto di origine, in particolare modello di prodotto, confini, integration playbook, deployment, responsabilità e percorso di productization. Per il pacchetto corrente, contratti d’integrazione e prove Core/Host del repository Intelligence Core.

[Torna al portfolio](https://github.com/gezimyo/portfolio#readme)
