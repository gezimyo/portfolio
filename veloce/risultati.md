# Prove e download di Veloce

Questa pagina collega richieste, esiti osservati e file generati dal prodotto. I dati sono sintetici. I documenti scaricabili sono quelli prodotti durante i collaudi. Le ricevute JSON riportano i conteggi e le impronte SHA‑256 dei PDF.

[Torna al portfolio](https://github.com/gezimyo/portfolio#readme) · [Veloce](README.md) · [Demo](demo.md) · [Schermate](schermate.md) · [Funzioni](funzioni.md) · [Architettura](architettura.md)

[Indice delle prove per capacità](#prove-per-capacità) · [Come leggere le prove](#come-leggere-le-prove)

## Collaudo WhatsApp del 30 novembre

Le catture originali della chat **Veloce Demo** e del pannello documentano due operazioni di prova. Nella stessa conversazione si vedono la conferma e la ricevuta di **ORD-001 da 17,00 €**, oltre alla caparra da **20,00 €** per la prenotazione del 30 novembre alle 20:00, quattro persone in Terrazza. [Ordine e ricevuta](demo.md#catalogo-ordine-e-pagamento) · [Caparra e scheda in Agenda](demo.md#dalla-richiesta-su-whatsapp-allagenda)

In Agenda il record riporta il canale WhatsApp e il **Tavolo 15**. Il personale prende in carico la conversazione e la sua risposta torna nella stessa conversazione WhatsApp. Il report del gestionale conta una prenotazione confermata, quattro coperti e zero caparre in attesa. [Presa in carico e risposta](demo.md#presa-in-carico) · [Report del servizio](demo.md#analisi-del-servizio)

## Menù e presa in carico

**Richiesta.** Il cliente chiede il menù PDF, la foto e gli ingredienti della Margherita. Poi chiede di parlare con il locale.

**Esito.** Ripetere l’evento del menù ha lasciato **un solo PDF** in uscita. Il PDF elenca piatti, prezzi, ingredienti, allergeni dichiarati e personalizzazioni del menù sintetico. Per la Margherita la scheda riporta il prezzo di **8,50 €** e gli ingredienti. Alla richiesta di assistenza, il personale ha preso in carico la conversazione. Il messaggio dell’operatore è stato salvato una sola volta e il trasporto di test ha restituito una ricevuta di consegna.

[Apri il menù PDF](examples/Menu-Osteria-della-Riva.pdf) · [Scarica il menù](examples/Menu-Osteria-della-Riva.pdf?raw=true) · [Ricevuta della prova](prove/veloce-ristorazione.json) · [Vista Conversazioni](schermate.md#whatsapp-e-conversazioni)

## Ultimo tavolo e avvisi

**Richiesta.** Due conversazioni chiedono lo stesso ultimo tavolo disponibile per **otto persone in Terrazza alle 20:00**. Entrambe arrivano al riepilogo. La prima conferma viene inviata due volte e la seconda conversazione tenta di confermare a sua volta.

**Esito.** Veloce registra **una sola prenotazione confermata**. Il reinvio ottiene lo stesso riscontro. La seconda conversazione riceve l’avviso che il posto è appena stato occupato, e l’interrogazione pubblica della stessa fascia restituisce indisponibilità. Titolare e personale abilitati vedono un solo avviso ciascuno, collegato alla stessa prenotazione. L’account di assistenza senza permesso riceve **HTTP 403** sugli avvisi.

[Esiti di disponibilità e permessi](prove/veloce-ristorazione.json) · [Agenda e Tavoli](schermate.md#agenda-e-tavoli)

## Altre verifiche di ristorazione

La suite del gestionale include questi esiti per i percorsi su HTTP locale e SQLite di prova.

- **Orari e sala.** Una fascia fuori orario e un tavolo fuori servizio non compaiono come disponibili. L’occupazione registrata dal personale cambia la disponibilità letta in Agenda e dalla vetrina. La piantina conserva il collegamento tra posizione e tavolo.
- **Disdetta e caparra.** Due prenotazioni avevano una caparra di prova da 20 € ciascuna. La disdetta esplicita ha liberato solo la fascia selezionata. L’altra prenotazione è rimasta confermata. Il report osservato ha conservato 40 € di incassi e 20 € di rimborso simulato.
- **Ordine e corriere.** Il banco verifica l’ordine da chat, il riepilogo, la scelta di pagamento, il collegamento al corriere e il passaggio per preparazione, partenza e completamento. Le prove includono accesso al link del corriere, aggiornamenti alla chat e posizione emulata.
- **Rubrica e report.** Analisi distingue canali, incassi e rimborsi. Il report conserva il periodo selezionato e il PDF corrispondente. Le viste riservate verificano ruolo e attività.
- **Importazione e menù.** I controlli coprono anteprima e pubblicazione dei dati rivisti, scheda piatto e varianti del configuratore. L’ordine mantiene le scelte del cliente.

[Esito della verifica del gestionale](prove/veloce-verifica.json) · [Ordini e consegne nel pannello](schermate.md#ordini-e-consegne)

## Preventivi e acconti

I tre profili sono stati provati con il ricevitore HTTP del prodotto, dati sintetici in SQLite e trasporti Meta e Stripe controllati.

- **Prodotti.** Due mozzarelle fiordilatte hanno generato il preventivo da **9,20 €**. Acconto registrato **2,00 €**, residuo **7,20 €**. [Scarica il PDF Prodotti](examples/Preventivo-Prodotti.pdf?raw=true)
- **Servizi.** Una consulenza di progetto è stata quotata **146,40 €**, di cui 26,40 € di IVA nel listino di prova. Acconto **20,00 €**, residuo **126,40 €**. [Scarica il PDF Servizi](examples/Preventivo-Servizi.pdf?raw=true)
- **Misto.** Sneaker in taglia 39 e adattamento plantare sono nello stesso preventivo da **68,00 €**. Acconto **20,00 €**, residuo **48,00 €**. [Scarica il PDF Misto](examples/Preventivo-Misto.pdf?raw=true)

Per ciascun profilo, due notifiche uguali hanno prodotto **una richiesta, un preventivo e un solo checkout** dopo l’assenso valido. Il riferimento a un preventivo diverso ha aperto zero checkout. In attesa del riscontro risultavano zero incassi. Dopo il riscontro simulato, il registro riportava un acconto associato e il saldo corretto. Il ricevitore ha respinto l’evento senza firma con **HTTP 401**. Il recapito fuori perimetro ha prodotto **zero pratiche**.

[Importi in centesimi, conteggi e impronte dei PDF](prove/veloce-preventivi.json)

## Verifiche tra pannello e conversazioni

I test delle integrazioni verificano che lo spostamento di una prenotazione dal pannello ricontrolli la disponibilità e che la conferma ripetuta restituisca lo stesso esito. Sono stati verificati anche allegati e documenti scaricabili, ripresa dopo interruzione e riconciliazione delle ricevute di WhatsApp con la pratica corretta.

[Esito dei 49 test selezionati](prove/veloce-verifica.json)

## Chat interna e deleghe

Nel collaudo Dev con dati sintetici e provider simulato del 19 novembre 2026, un turno ha completato **20 incarichi** su quattro profili, con un massimo di tre chiamate contemporanee. La ripetizione dello stesso turno ha riletto l’esito. In un turno distinto **Stop** ha bloccato 17 incarichi ancora in coda e la pubblicazione dei contributi tardivi. Altri collaudi della chat interna hanno verificato operazioni con conferma, come lo spostamento di una prenotazione, e il confronto degli incassi con report scaricabile. [Estratto tecnico del collaudo deleghe](prove/veloce-deleghe-chat.json) · [Funzioni AI nel gestionale](funzioni-ai.md)

## Prove con il canale reale di test

- **Ristorazione e Servizi, 22 novembre 2026.** Il client WhatsApp di prova ha ricevuto il menù PDF e la risposta di disponibilità per due persone. In Servizi il preventivo PDF per due consulenze da **292,80 €** risultava collegato alla pratica. Il link ha aperto il Checkout Stripe Sandbox dell’acconto da **20 €**, rimasto in attesa in quella sessione.
- **Passo Studio, 21 novembre 2026.** Nella chat reale di prova, Veloce ha chiesto la taglia e mantenuto la risposta 39 nella stessa conversazione. Ha proposto la Sneaker Brera da **79 €** nel budget di 80 €. Meta ha registrato la lettura. Il caso è legato alla revisione `c07be18`.
- **Tre profili, 16 novembre 2026.** Nel collaudo isolato con numero Meta e Stripe Sandbox sono stati consegnati tre preventivi e tre conferme. I rispettivi acconti si sono riflessi nel registro di Veloce.
- **Più conversazioni, 25 novembre 2026.** Un collaudo Dev su modifiche locali ha esercitato da 1 a 200 utenti sintetici con webhook firmati e trasporto Meta simulato. A 200 ingressi ha osservato 200 chat isolate e 200 risposte. Un lotto dimostrativo di dieci conversazioni è visibile nel pannello. La consegna e la tenuta su numeri di clienti richiedono un collaudo dedicato. [Vista delle conversazioni sintetiche](schermate.md#whatsapp-e-conversazioni)

## Prove per capacità

- **WhatsApp e pannello nello stesso caso.** Ordine, caparra, Agenda, passaggio allo staff e report del 30 novembre. [Collaudo WhatsApp](#collaudo-whatsapp-del-30-novembre)
- **Chat interna e agenti.** Incarichi a specialisti, recupero dello stesso turno e arresto con Stop nel banco controllato. [Prova delle deleghe](#chat-interna-e-deleghe)
- **Menù e assistenza in chat.** Menù PDF, scheda piatto, presa in carico e ricevuta della risposta. [Menù e presa in carico](#menù-e-presa-in-carico)
- **Prenotazioni e disponibilità.** Concorrenza sull’ultimo tavolo, reinvio, avvisi e permessi. [Ultimo tavolo e avvisi](#ultimo-tavolo-e-avvisi)
- **Ordini, incassi e report.** Flusso di preparazione e consegna, disdetta e caparra, riepilogo per periodo. [Altre verifiche di ristorazione](#altre-verifiche-di-ristorazione)
- **Vendita e preventivi.** Tre PDF con acconti e saldi, più le prove sul numero WhatsApp di test. [Preventivi e acconti](#preventivi-e-acconti) · [Canale reale di test](#prove-con-il-canale-reale-di-test)

## Come leggere le prove

Il **30 novembre 2026**, sulla revisione di riferimento `7e81655`, sono passati controllo di documentazione, tipi, build e **86 test del gestionale**. Sono passati anche **49 test selezionati** delle integrazioni. Il banco dei preventivi ha rieseguito **17 casi pertinenti** e prodotto i file qui scaricabili. I casi mirati documentano percorsi specifici su dati sintetici.

Le schermate provengono da Veloce Dev. I riscontri storici con canale Meta o Stripe Sandbox riportano data e ambiente. La prova interattiva e le attivazioni cliente seguono il collaudo dell’installazione concordata.

[Ricevuta della verifica e revisione completa](prove/veloce-verifica.json) · [Architettura e installazione](architettura.md#installazione-e-collaudo)

[Torna al portfolio](https://github.com/gezimyo/portfolio#readme)
