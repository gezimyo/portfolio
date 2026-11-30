# Prove e download di Veloce

Questa pagina collega richieste, esiti osservati e file generati dal prodotto. I dati sono sintetici. I documenti scaricabili sono quelli prodotti durante i collaudi. Le ricevute JSON riportano i conteggi e le impronte SHA‑256 dei PDF.

[Torna al portfolio](https://github.com/gezimyo/portfolio#readme) · [Veloce](veloce.md) · [Schermate](veloce-schermate.md) · [Funzioni](veloce-funzioni.md) · [Aria nel gestionale](veloce-aria.md) · [Architettura](veloce-architettura.md)

[Ristorazione](#menù-e-presa-in-carico) · [Ultimo tavolo](#ultimo-tavolo-e-avvisi) · [Preventivi](#preventivi-e-acconti) · [Canale reale di test](#prove-con-il-canale-reale-di-test) · [Ambienti](#come-leggere-le-prove)

## Menù e presa in carico

**Richiesta.** Il cliente chiede il menù PDF, la foto e gli ingredienti della Margherita. Poi chiede di parlare con il locale.

**Esito.** Ripetere l’evento del menù ha lasciato **un solo PDF** in uscita. Il PDF elenca piatti, prezzi, ingredienti, allergeni dichiarati e personalizzazioni del menù sintetico. Per la Margherita la scheda riporta il prezzo di **8,50 €** e gli ingredienti. Alla richiesta di assistenza, il personale ha preso in carico la conversazione. Il messaggio dell’operatore è stato salvato una sola volta e il trasporto di test ha restituito una ricevuta di consegna.

[Apri il menù PDF](examples/veloce/Menu-Osteria-della-Riva.pdf) · [Scarica il menù](examples/veloce/Menu-Osteria-della-Riva.pdf?raw=true) · [Ricevuta della prova](prove/veloce-ristorazione.json) · [Vista Conversazioni](veloce-schermate.md#whatsapp-e-conversazioni)

## Ultimo tavolo e avvisi

**Richiesta.** Due conversazioni chiedono lo stesso ultimo tavolo disponibile per **otto persone in Terrazza alle 20:00**. Entrambe arrivano al riepilogo. La prima conferma viene inviata due volte e la seconda conversazione tenta di confermare a sua volta.

**Esito.** Veloce registra **una sola prenotazione confermata**. Il reinvio ottiene lo stesso riscontro. La seconda conversazione riceve l’avviso che il posto è appena stato occupato, e l’interrogazione pubblica della stessa fascia restituisce indisponibilità. Titolare e personale abilitati vedono un solo avviso ciascuno, collegato alla stessa prenotazione. L’account di assistenza senza permesso riceve **HTTP 403** sugli avvisi.

[Esiti di disponibilità e permessi](prove/veloce-ristorazione.json) · [Agenda e Tavoli](veloce-schermate.md#agenda-e-tavoli)

## Altre verifiche di ristorazione

La suite del gestionale include questi esiti per i percorsi su HTTP locale e SQLite di prova.

- **Orari e sala.** Una fascia fuori orario e un tavolo fuori servizio non compaiono come disponibili. L’occupazione registrata dal personale cambia la disponibilità letta in Agenda e dalla vetrina. La piantina conserva il collegamento tra posizione e tavolo.
- **Disdetta e caparra.** Due prenotazioni avevano una caparra di prova da 20 € ciascuna. La disdetta esplicita ha liberato solo la fascia selezionata. L’altra prenotazione è rimasta confermata. Il report osservato ha conservato 40 € di incassi e 20 € di rimborso simulato.
- **Ordine e corriere.** Il banco verifica l’ordine da chat, il riepilogo, la scelta di pagamento, il collegamento al corriere e il passaggio per preparazione, partenza e completamento. Le prove includono accesso al link del corriere, aggiornamenti alla chat e posizione emulata.
- **Rubrica e report.** Analisi distingue canali, incassi e rimborsi. Il report conserva il periodo selezionato e il PDF corrispondente. Le viste riservate verificano ruolo e attività.
- **Importazione e menù.** I controlli coprono anteprima e pubblicazione dei dati rivisti, scheda piatto e varianti del configuratore. L’ordine mantiene le scelte del cliente.

[Esito della verifica del gestionale](prove/veloce-verifica.json) · [Ordini e consegne nel pannello](veloce-schermate.md#ordini-e-consegne)

## Preventivi e acconti

I tre profili sono stati provati con il ricevitore HTTP del prodotto, dati sintetici in SQLite e trasporti Meta e Stripe controllati.

- **Prodotti.** Due mozzarelle fiordilatte hanno generato il preventivo da **9,20 €**. Acconto registrato **2,00 €**, residuo **7,20 €**. [Scarica il PDF Prodotti](examples/veloce/Preventivo-Prodotti.pdf?raw=true)
- **Servizi.** Una consulenza di progetto è stata quotata **146,40 €**, di cui 26,40 € di IVA nel listino di prova. Acconto **20,00 €**, residuo **126,40 €**. [Scarica il PDF Servizi](examples/veloce/Preventivo-Servizi.pdf?raw=true)
- **Misto.** Sneaker in taglia 39 e adattamento plantare sono nello stesso preventivo da **68,00 €**. Acconto **20,00 €**, residuo **48,00 €**. [Scarica il PDF Misto](examples/veloce/Preventivo-Misto.pdf?raw=true)

Per ciascun profilo, due notifiche uguali hanno prodotto **una richiesta, un preventivo e un solo checkout** dopo l’assenso valido. Il riferimento a un preventivo diverso ha aperto zero checkout. In attesa del riscontro risultavano zero incassi. Dopo il riscontro simulato, il registro riportava un acconto associato e il saldo corretto. Il ricevitore ha respinto l’evento senza firma con **HTTP 401**. Il recapito fuori perimetro ha prodotto **zero pratiche**.

[Importi in centesimi, conteggi e impronte dei PDF](prove/veloce-preventivi.json)

## Aria nel gestionale

Le integrazioni selezionate sono state verificate su HTTP locale con trasporti di test. Coprono funzioni dell’operatore e, dove indicato, del canale cliente.

- **Contesto e operazioni.** Copilot e Agent usano la stessa chat per preparare e spostare una prenotazione. Il banco verifica lo stato nel gestionale, il riesame della fascia e la ripetizione senza aggiornamenti duplicati. Le prove coprono anche azioni su ordini, richieste, listino e piantina.
- **Allegati e documenti.** Un CSV attraversa la chat interna fino all’editor versionato e al file scaricabile. Le prove verificano esportazione, contenuto, ricarica della versione e accesso agli allegati.
- **Research.** La query usa il soggetto pubblico. Il risultato conserva le fonti e gli avvisi. La prova interrompe e riprende la ricerca senza inviare di nuovo la stessa query già registrata.
- **Chiarimenti, deleghe e Stop.** Il lavoro riprende dopo un chiarimento conservando i passaggi acquisiti. Il banco mette in coda più di 20 incarichi e verifica che Stop impedisca la consegna dei contributi tardivi.
- **Continuità nei canali.** Le prove di WhatsApp coprono carosello e PDF, ricerca e foto citata, recupero dopo interruzione, presìdio dei duplicati e separazione dai riscontri Stripe. Le integrazioni esercitano anche le azioni sulla conversazione assistita.

[49 test selezionati dell’integrazione](prove/veloce-verifica.json) · [Catalogo delle capacità AI in Veloce](veloce-aria.md)

## Prove con il canale reale di test

- **Ristorazione e Servizi, 22 novembre 2026.** Il client WhatsApp di prova ha ricevuto il menù PDF e la risposta di disponibilità per due persone. In Servizi il preventivo PDF per due consulenze da **292,80 €** risultava collegato alla pratica. Il link ha aperto il Checkout Stripe Sandbox dell’acconto da **20 €**, rimasto in attesa in quella sessione.
- **Passo Studio, 21 novembre 2026.** Nella chat reale di prova, Aria ha chiesto la taglia e applicato la risposta 39 allo stesso lavoro. Ha proposto la Sneaker Brera da **79 €** nel budget di 80 €. Meta ha registrato la lettura. Il caso è legato alla revisione `c07be18`.
- **Tre profili, 16 novembre 2026.** Nel collaudo isolato con numero Meta e Stripe Sandbox sono stati consegnati tre preventivi e tre conferme. I rispettivi acconti si sono riflessi nel registro di Veloce.
- **Più conversazioni, 25 novembre 2026.** Un collaudo Dev su modifiche locali ha esercitato da 1 a 200 utenti sintetici con webhook firmati e trasporto Meta simulato. A 200 ingressi ha osservato 200 chat isolate e 200 risposte. Un lotto dimostrativo di dieci conversazioni è visibile nel pannello. La consegna e la tenuta su numeri di clienti richiedono un collaudo dedicato. [Vista delle conversazioni sintetiche](veloce-schermate.md#whatsapp-e-conversazioni)

## Come leggere le prove

Il **30 novembre 2026**, sulla revisione di riferimento `7e81655`, sono passati controllo di documentazione, tipi, build e **86 test del gestionale**. Sono passati anche **49 test selezionati** dell’integrazione con Aria. Il banco dei preventivi ha rieseguito **17 casi pertinenti** e prodotto i file qui scaricabili. I casi mirati documentano percorsi specifici su dati sintetici.

Le schermate provengono da Veloce Dev. I riscontri storici con canale Meta o Stripe Sandbox riportano data e ambiente. La prova interattiva e le attivazioni cliente seguono il collaudo dell’installazione concordata.

[Ricevuta della verifica e revisione completa](prove/veloce-verifica.json) · [Architettura e installazione](veloce-architettura.md#installazione-e-collaudo)

[Torna al portfolio](https://github.com/gezimyo/portfolio#readme)
