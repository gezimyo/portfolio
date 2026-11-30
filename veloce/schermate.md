# Veloce nelle schermate

Schermate del profilo **Osteria della Riva** in Veloce Dev, con dati dimostrativi. Apri un’immagine per vederla alla risoluzione originale. I risultati dei collaudi e i documenti da scaricare sono collegati sotto le viste.

[Torna al portfolio](https://github.com/gezimyo/portfolio#readme) · [Veloce](README.md) · [Demo](demo.md) · [Funzioni](funzioni.md) · [Prove e download](risultati.md) · [Architettura](architettura.md)

[WhatsApp](#whatsapp-e-conversazioni) · [Menù](#menù-e-vetrina) · [Agenda e Tavoli](#agenda-e-tavoli) · [Ordini e Consegne](#ordini-e-consegne) · [Pagamenti e Analisi](#pagamenti-e-analisi) · [Configurazione](#informazioni-del-locale)

## Il percorso in un ristorante

### WhatsApp, ordine e caparra

La stessa conversazione mostra la conferma di ORD-001 da 17,00 € e la caparra da 20,00 € per quattro persone in Terrazza. Gli importi sono di prova.

<img alt="WhatsApp con conferma dell’ordine ORD-001 e ricevuta di prova da 17 euro" src="assets/ristorazione/whatsapp-ordine.jpg" width="580">

<img alt="WhatsApp con conferma di tavolo per quattro in Terrazza e ricevuta della caparra da 20 euro" src="assets/ristorazione/whatsapp-caparra.jpg" width="580">

### Tavolo 15 in Agenda

La scheda mostra la prenotazione WhatsApp confermata, i coperti, la fascia e la caparra ricevuta.

![Prenotazione confermata in Agenda per quattro persone al Tavolo 15](assets/ristorazione/agenda-tavolo-15.jpg)

### Conversazione in carico e report

Veloce collega ordine e prenotazione alla chat. Quando il personale subentra, l’automazione va in pausa e l’operatore può rispondere. Nel report si vedono quattro coperti e zero caparre in attesa.

![Veloce con la chat assegnata a Elena, l’automazione in pausa e la risposta sul Tavolo 15](assets/ristorazione/risposta-nel-pannello.jpg)

![Report operativo di Agenda sul Tavolo 15 con quattro coperti confermati](assets/ristorazione/report-agenda.jpg)

Il collaudo del 30 novembre mostra la conferma su WhatsApp, la stessa prenotazione al **Tavolo 15** in Agenda, la risposta dello staff e il report del servizio. Le immagini della demo si aprono alla risoluzione originale. [Video e schermate del collaudo](demo.md)

Il cliente chiede il menù o verifica un tavolo su WhatsApp. Il personale segue le prenotazioni da Agenda, prende in carico le richieste da Conversazioni e consulta il report del servizio nel pannello.

[Quali prove attraversano il canale reale](risultati.md#prove-con-il-canale-reale-di-test) · [Prova di presa in carico](risultati.md#menù-e-presa-in-carico)

## WhatsApp e Conversazioni

### La domanda del cliente e il menù

Nella casella operatore si vedono le conversazioni distinte del banco WhatsApp. Aprendo **Test WA 06**, si ritrovano la domanda del cliente e la risposta con il menù PDF e il collegamento alla vetrina. Questa schermata usa il trasporto simulato del banco a più conversazioni.

[![Conversazioni di Veloce con la domanda del cliente di prova e la risposta con il menù PDF](assets/conversazioni.jpg)](assets/conversazioni.jpg?raw=true)

[Scarica un menù prodotto nel collaudo](examples/Menu-Osteria-della-Riva.pdf?raw=true) · [Presa in carico e ricevuta](risultati.md#menù-e-presa-in-carico)

## Menù e vetrina

### Cosa vede il cliente

La vetrina dell’osteria offre sezioni del menù, schede illustrate, il PDF, il collegamento alla chat e l’ingresso alle prenotazioni. La scheda del piatto riprende prezzi e opzioni pubblicati dall’attività.

[![Vetrina dell’Osteria della Riva con piatti, categorie, menù PDF, chat e prenotazione](assets/vetrina.jpg)](assets/vetrina.jpg?raw=true)

### Cosa configura l’attività

Nel pannello Menù si distinguono voci pubbliche, configurabili e solo interne. Il titolare può modificare i piatti o avviare un’importazione da PDF con revisione prima della pubblicazione.

[![Pannello Menù con Margherita, Marinara, prezzi, tipi di voce e comando Importa menù](assets/menu.jpg)](assets/menu.jpg?raw=true)

## Agenda e Tavoli

### Fasce, coperti e tavoli

Due prenotazioni dimostrative per nove coperti appaiono sul calendario del giorno. Si leggono orario, numero di persone e tavolo. Il test di concorrenza nelle prove verifica chi riesce a confermare l’ultimo posto e quale avviso compare dopo l’esito.

[![Agenda Veloce con due prenotazioni dimostrative, nove coperti e i tavoli assegnati](assets/agenda-demo.jpg)](assets/agenda-demo.jpg?raw=true)

### Piantina e occupazione

La mappa collega le posizioni ai tavoli e mostra lo stato della sala. Nell’acquisizione il tavolo **T2** è occupato e gli altri tavoli rappresentati in verde sono liberi.

[![Piantina di Veloce con zone, 16 tavoli, filtri e un tavolo occupato in sala](assets/piantina.jpg)](assets/piantina.jpg?raw=true)

[Verifica sull’ultimo tavolo](risultati.md#ultimo-tavolo-e-avvisi)

## Ordini e Consegne

La bacheca separa **A domicilio** da **Asporto**. Gli stati in testata permettono di seguire da gestire, preparazione, pronto e in consegna. Lo storico resta consultabile a parte. L’acquisizione mostra com’è organizzata la bacheca quando la coda corrente è vuota. Il collaudo descrive l’ordine e gli aggiornamenti di consegna.

[![Bacheca Consegne di Veloce con domicilio, asporto e filtri per stato operativo](assets/consegne.jpg)](assets/consegne.jpg?raw=true)

[Esiti su ordini e corriere](risultati.md#altre-verifiche-di-ristorazione)

## Pagamenti e Analisi

**Pagamenti** organizza incassi, rimborsi, fatture e ricevute, accrediti e link di pagamento. Nella schermata del profilo sintetico il registro corrente è vuoto. I casi con movimenti e residui sono nella pagina delle prove.

[![Sezioni Incassi, Rimborsi, Fatture e ricevute, Accrediti e Link di pagamento in Veloce](assets/pagamenti.jpg)](assets/pagamenti.jpg?raw=true)

**Analisi** mostra il periodo selezionato, le visualizzazioni, le interazioni, le prenotazioni, gli incassi e l’andamento. I conteggi provengono dal profilo dimostrativo.

[![Cruscotto Analisi di Veloce con metriche, intervallo e grafico dei dati di prova](assets/analisi.jpg)](assets/analisi.jpg?raw=true)

[Verifiche su documenti e incassi](risultati.md#altre-verifiche-di-ristorazione) · [PDF e acconti dei tre profili](risultati.md#preventivi-e-acconti)

## Informazioni del locale

**Addestra agente** permette di aggiungere materiali, chiarire le informazioni mancanti, scegliere il tono e pubblicare il profilo. Qui si vedono le fonti lette per l’osteria dimostrativa.

[![Addestra agente con caricamento di fonti, siti, testo, vocale e materiali dimostrativi del locale](assets/addestra-agente.jpg)](assets/addestra-agente.jpg?raw=true)

[Torna al portfolio](https://github.com/gezimyo/portfolio#readme)
