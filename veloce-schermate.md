# Veloce nelle schermate

Schermate del profilo **Osteria della Riva** in Veloce Dev, con dati dimostrativi. Apri un’immagine per vederla alla risoluzione originale. I risultati dei collaudi e i documenti da scaricare sono collegati sotto le viste.

[Torna al portfolio](https://github.com/gezimyo/portfolio#readme) · [Veloce](veloce.md) · [Funzioni](veloce-funzioni.md) · [Core AI installato](veloce-aria.md) · [Prove e download](veloce-risultati.md) · [Architettura](veloce-architettura.md)

[WhatsApp](#whatsapp-e-conversazioni) · [Menù](#menù-e-vetrina) · [Agenda e Tavoli](#agenda-e-tavoli) · [Ordini e Consegne](#ordini-e-consegne) · [Pagamenti e Analisi](#pagamenti-e-analisi) · [Aria](#conoscenza-e-aria)

## Il percorso in un ristorante

Il cliente usa WhatsApp per chiedere il menù, verificare la disponibilità, chiedere assistenza o ricevere un riscontro. Il personale può consultare la pratica nelle viste del gestionale, prendere in carico la conversazione e rispondere. Dall’Agenda e dalle altre viste operative può poi chiedere ad Aria di leggere il contesto, spiegare il risultato o preparare un intervento con conferma.

[Quali prove attraversano il canale reale](veloce-risultati.md#prove-con-il-canale-reale-di-test) · [Prova di presa in carico](veloce-risultati.md#menù-e-presa-in-carico)

## WhatsApp e Conversazioni

### La domanda del cliente e il menù

Nella casella operatore si vedono le conversazioni distinte del banco WhatsApp. Aprendo **Test WA 06**, si ritrovano la domanda del cliente e la risposta con il menù PDF e il collegamento alla vetrina. Questa schermata usa il trasporto simulato del banco a più conversazioni.

[![Conversazioni di Veloce con la domanda del cliente di prova e la risposta di Aria con Menù PDF](assets/veloce/conversazioni.jpg)](assets/veloce/conversazioni.jpg?raw=true)

[Scarica un menù prodotto nel collaudo](examples/veloce/Menu-Osteria-della-Riva.pdf?raw=true) · [Presa in carico e ricevuta](veloce-risultati.md#menù-e-presa-in-carico)

## Menù e vetrina

### Cosa vede il cliente

La vetrina dell’osteria offre sezioni del menù, schede illustrate, il PDF, il collegamento alla chat e l’ingresso alle prenotazioni. La scheda del piatto riprende prezzi e opzioni pubblicati dall’attività.

[![Vetrina dell’Osteria della Riva con piatti, categorie, menù PDF, chat Aria e prenotazione](assets/veloce/vetrina.jpg)](assets/veloce/vetrina.jpg?raw=true)

### Cosa configura l’attività

Nel pannello Menù si distinguono voci pubbliche, configurabili e solo interne. Il titolare può modificare i piatti o avviare un’importazione da PDF con revisione prima della pubblicazione.

[![Pannello Menù con Margherita, Marinara, prezzi, tipi di voce e comando Importa menù](assets/veloce/menu.jpg)](assets/veloce/menu.jpg?raw=true)

## Agenda e Tavoli

### Fasce, coperti e tavoli

Due prenotazioni dimostrative per nove coperti appaiono sul calendario del giorno. Si leggono orario, numero di persone e tavolo. Il test di concorrenza nelle prove verifica chi riesce a confermare l’ultimo posto e quale avviso compare dopo l’esito.

[![Agenda Veloce con due prenotazioni dimostrative, nove coperti e i tavoli assegnati](assets/veloce/agenda-demo.jpg)](assets/veloce/agenda-demo.jpg?raw=true)

### Piantina e occupazione

La mappa collega le posizioni ai tavoli e mostra lo stato della sala. Nell’acquisizione il tavolo **T2** è occupato e gli altri tavoli rappresentati in verde sono liberi.

[![Piantina di Veloce con zone, 16 tavoli, filtri e un tavolo occupato in sala](assets/veloce/piantina.jpg)](assets/veloce/piantina.jpg?raw=true)

[Verifica sull’ultimo tavolo](veloce-risultati.md#ultimo-tavolo-e-avvisi)

## Ordini e Consegne

La bacheca separa **A domicilio** da **Asporto**. Gli stati in testata permettono di seguire da gestire, preparazione, pronto e in consegna. Lo storico resta consultabile a parte. L’acquisizione mostra com’è organizzata la bacheca quando la coda corrente è vuota. Il collaudo descrive l’ordine e gli aggiornamenti di consegna.

[![Bacheca Consegne di Veloce con domicilio, asporto e filtri per stato operativo](assets/veloce/consegne.jpg)](assets/veloce/consegne.jpg?raw=true)

[Esiti su ordini e corriere](veloce-risultati.md#altre-verifiche-di-ristorazione)

## Pagamenti e Analisi

**Pagamenti** organizza incassi, rimborsi, fatture e ricevute, accrediti e link di pagamento. Nella schermata del profilo sintetico il registro corrente è vuoto. I casi con movimenti e residui sono nella pagina delle prove.

[![Sezioni Incassi, Rimborsi, Fatture e ricevute, Accrediti e Link di pagamento in Veloce](assets/veloce/pagamenti.jpg)](assets/veloce/pagamenti.jpg?raw=true)

**Analisi** mostra il periodo selezionato, le visualizzazioni, le interazioni, le prenotazioni, gli incassi e l’andamento. I conteggi provengono dal profilo dimostrativo.

[![Cruscotto Analisi di Veloce con metriche, intervallo e grafico dei dati di prova](assets/veloce/analisi.jpg)](assets/veloce/analisi.jpg?raw=true)

[Verifiche su documenti e incassi](veloce-risultati.md#altre-verifiche-di-ristorazione) · [PDF e acconti dei tre profili](veloce-risultati.md#preventivi-e-acconti)

## Conoscenza e Aria

### Materiali pubblicati dal titolare

**Addestra agente** permette di aggiungere materiali, chiarire le informazioni mancanti, scegliere il tono e pubblicare il profilo. Qui si vedono le fonti lette per l’osteria dimostrativa.

[![Addestra agente con caricamento di fonti, siti, testo, vocale e materiali dimostrativi del locale](assets/veloce/addestra-agente.jpg)](assets/veloce/addestra-agente.jpg?raw=true)

### Il Core accanto all’Agenda

**Chiedi ad Aria** si apre dentro il gestionale. Nella schermata è selezionato **Copilot**. Veloce propone spunti pertinenti alla pagina, come aprire una prenotazione o verificare quali richiedono conferma. Il collaudo esercita la proposta e il cambio di prenotazione fino al riscontro nell’Agenda.

[![Chat di Aria con Copilot selezionato e spunti contestuali, aperta accanto all’Agenda di Veloce](assets/veloce/aria-copilot.jpg)](assets/veloce/aria-copilot.jpg?raw=true)

[Capacità AI e comandi collegati](veloce-aria.md) · [Prove del Core installato](veloce-risultati.md#aria-nel-gestionale)

[Torna al portfolio](https://github.com/gezimyo/portfolio#readme)
