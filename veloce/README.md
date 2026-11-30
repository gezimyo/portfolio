# Veloce

**Veloce è un gestionale per ristoranti, negozi e attività di servizi.** Dal telefono il cliente scrive su WhatsApp per chiedere informazioni, ordinare, prenotare o parlare con il locale. Il personale segue la stessa conversazione e le pratiche collegate nel pannello.

[Video e schermate](#da-whatsapp-allagenda) · [Versione per smartphone](#versione-per-smartphone) · [Capacità](#cosa-sa-fare-veloce) · [AI e agenti](#ai-nel-gestionale) · [Architettura](#architettura-integrazione-e-prove) · [Torna al portfolio](https://github.com/gezimyo/portfolio#readme)

## Cosa sa fare Veloce

- **Gestisce ristorazione, sala e consegne.** Il cliente consulta il menù, ordina o prenota. Il personale segue tavoli, coperti, preparazione, ritiro e consegna dal pannello.
- **Collega la chat alle pratiche.** Conversazioni, ordini, prenotazioni e assistenza restano collegati. Lo staff può prendere in carico la richiesta e rispondere nella stessa chat.
- **Gestisce vendite e preventivi.** I profili Prodotti, Servizi e Misto usano catalogo e listino per preparare il preventivo. La pratica conserva il PDF, la conferma, gli acconti e il saldo.
- **Assiste i clienti e il personale.** Su WhatsApp consiglia dal catalogo e segue la scelta. Nel pannello offre chat libera, ricerca, report, proposte da confermare e incarichi agli specialisti.

## Risultati scaricabili

Nel collaudo illustrato qui sotto, la stessa conversazione WhatsApp mostra il pagamento di prova dell’**ordine ORD-001 da 17,00 €** e la **caparra da 20,00 €** del Tavolo 15. L’Agenda e il report riportano **una prenotazione confermata, quattro coperti e zero caparre in attesa**. [Documenti originali e ricevute dei test](risultati.md)

## Da WhatsApp all’Agenda

### La conversazione su WhatsApp

Il cliente guarda il menù, ordina due Margherite e riceve conferma e ricevuta di prova. Nella stessa chat prenota per quattro in Terrazza. Il video da 49 secondi monta le schermate originali della conversazione di test.

> **Prova interattiva.** Nella demo locale si usa **Chatta con Aria** nella vetrina, direttamente nel browser. Il collaudo diretto su WhatsApp richiede un numero di test abilitato e un dispositivo con WhatsApp configurato.

https://github.com/user-attachments/assets/d50509e2-6ee2-47bd-941c-7abbefa5663f

<details>
<summary>Schermate dell’ordine e della caparra in WhatsApp</summary>

**Ordine ORD-001.** Il carrello porta al pagamento di prova da 17,00 € e alla ricevuta nella stessa chat.

<img alt="WhatsApp con il riepilogo di due Margherite, la conferma dell’ordine ORD-001 e la ricevuta di 17 euro" src="assets/ristorazione/whatsapp-ordine.jpg" width="580">

**Prenotazione.** Dopo la caparra di prova da 20,00 €, la chat conferma quattro persone in Terrazza il 30 novembre alle 20:00.

<img alt="WhatsApp con la caparra, la conferma per quattro persone in Terrazza e la relativa ricevuta" src="assets/ristorazione/whatsapp-caparra.jpg" width="580">

</details>

### La stessa prenotazione in Agenda

In Agenda la prenotazione **Tavolo 15 · Terrazza** è confermata dalle **20:00 alle 21:30** per **quattro persone**. La scheda riporta il canale WhatsApp e la caparra da 20,00 € ricevuta.

![Scheda di Agenda Veloce con Tavolo 15, quattro persone, provenienza WhatsApp e caparra ricevuta](assets/ristorazione/agenda-tavolo-15.jpg)

### La risposta dello staff e il report

Quando il cliente chiede una persona, Veloce mostra **Prendi in carico**. L’automazione va in pausa ed Elena risponde dal pannello. La risposta con il Tavolo 15 arriva nella stessa chat. Il video da 30 secondi mostra Agenda, presa in carico, risposta e report.

https://github.com/user-attachments/assets/ae2c7d32-b3ff-49d8-a6bb-9d7fe7e77527

Il report di Agenda conferma **quattro coperti** e **zero caparre in attesa**.

![Report operativo di Veloce con una prenotazione confermata, quattro coperti e il riferimento al Tavolo 15](assets/ristorazione/report-agenda.jpg)

<details>
<summary>Schermate della presa in carico e della risposta</summary>

La risposta viene inviata da Veloce nella conversazione collegata alla prenotazione e all’ordine.

![Conversazioni di Veloce con l’operatrice assegnata, l’automazione in pausa e la risposta sul Tavolo 15](assets/ristorazione/risposta-nel-pannello.jpg)

Su WhatsApp il cliente riceve la risposta nella stessa chat.

<img alt="WhatsApp con la risposta dello staff che conferma il Tavolo 15 alle 20 per quattro persone" src="assets/ristorazione/whatsapp-risposta.jpg" width="580">

</details>

## Architettura, integrazione e prove

Il pannello, la vetrina e WhatsApp Business usano le regole di Veloce per disponibilità, pratiche e conferme. Il server verifica l’accesso, registra le operazioni e collega le ricevute del canale alle pratiche. Il gestionale si può adattare a piattaforme con API ufficiali, come **Telegram** e **Messenger**, tramite connettori dedicati da configurare e collaudare. [Dettagli architetturali e integrazioni](architettura.md)

### AI nel gestionale

**Chiedi ad Aria** apre la chat interna di Veloce. Il personale può discutere una domanda in **Chat**, consultare fonti autorizzate in **Research**, farsi guidare sulla schermata in **Copilot** e preparare un’operazione in **Agent**. **Analizza con Aria** legge il contesto della sezione aperta, come prenotazioni e caparre in Agenda.

Per un lavoro articolato, l’assistente può assegnare incarichi a specialisti in parallelo, per esempio ricostruire il contesto, confrontare opzioni e verificare rischi. Riunisce i contributi nella risposta. Per modifiche al gestionale, l’operatore conferma e Veloce ricontrolla dati e permessi. Un collaudo controllato ha completato **20 incarichi** con un picco di **tre simultanei**. [Funzioni AI Veloce](funzioni-ai.md) · [Esito del collaudo](risultati.md#chat-interna-e-deleghe)

## Versione per smartphone

L’animazione verticale da 1 minuto e 20 mostra il percorso del cliente sul telefono, dal menù in chat alla conferma del tavolo e al passaggio al personale.

https://github.com/user-attachments/assets/5d960198-cc59-4a50-bbc5-b72e7d4fd611

## Linguaggi e tecnologie

JavaScript su Node.js per il server e le integrazioni. TypeScript, TSX, React e Vite per il pannello. SQL e SQLite per la persistenza, HTML e CSS per le interfacce. [Stack nel dettaglio](architettura.md#linguaggi-e-tecnologie) · [Torna al portfolio](https://github.com/gezimyo/portfolio#readme)
