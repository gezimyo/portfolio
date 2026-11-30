# Veloce

Veloce è un gestionale per piccole imprese che gestiscono richieste, preventivi, ordini e prenotazioni. Si collega a WhatsApp Business, così una conversazione con un cliente può proseguire come pratica nel pannello. Un'attività di servizi può preparare un preventivo, un negozio può seguire catalogo e ordini e un ristorante può gestire prenotazioni e consegne.

## Una richiesta, dal messaggio al preventivo

~~~mermaid
flowchart LR
  W["WhatsApp Business"] --> E["Evento firmato e deduplicato"]
  E --> F["Richiesta nel gestionale"]
  F --> Q["Preventivo dal listino e PDF"]
  Q --> A["Assenso del cliente"]
  A --> P["Acconto associato al preventivo"]
  P --> S["Attività e saldo aggiornati"]
~~~

Il gestore legge e risponde dall'applicazione, con accesso legato al ruolo e all'attività. Per le richieste commerciali, il dettaglio del preventivo rimane collegato alla pratica di partenza. L'acconto è associato allo stesso preventivo e modifica il saldo al riscontro dell'incasso. Questa correlazione è essenziale quando messaggi, conferme e notifiche di pagamento possono arrivare più volte.

## Linguaggi e tecnologie

- **TypeScript e TSX.** Interfaccia React per operatori e gestori, con build Vite.
- **JavaScript** su Node.js. Server, logica del gestionale, integrazione WhatsApp, flussi di pagamento e test.
- **SQL e SQLite.** Dati gestionali, richieste, preventivi, ordini e registri del flusso. HTML e CSS compongono e presentano le viste.

## Cosa si può verificare

- **Ingresso del canale.** Il banco usa il ricevitore HTTP e il database di Veloce. Una richiesta priva di firma riceve HTTP 401. Il mittente fuori perimetro crea zero pratiche.
- **Ritrasmissione.** Per prodotti, servizi e attività miste, due consegne dello stesso evento producono una richiesta e un preventivo. Il PDF viene generato e ne viene rilevata l'impronta.
- **Consenso e pagamento.** Un riferimento a un altro preventivo apre zero checkout. Ripetere un assenso valido apre un checkout. I pagamenti restano a zero durante l'attesa e il riscontro simulato registra un solo acconto.
- **Controllo dell'importo.** Le prove rileggono dal gestionale totale, incassato e residuo. Le ricevute riportano i valori in centesimi per tutti e tre i profili.

La prova è stata eseguita sulla revisione riportata nella ricevuta. Il ricevitore e il database sono quelli del prodotto, con Meta e Stripe sostituiti da trasporti di test. Le quattro suite selezionate hanno superato 17 test. L'integrazione WhatsApp ha anche una qualifica controllata su numero di prova documentata nel progetto.

[Risultati per profilo](prove/veloce.json) · [Codice di riproduzione per un checkout autorizzato](examples/genera-prova-veloce.mjs)
