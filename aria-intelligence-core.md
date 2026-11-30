# Aria Intelligence Core

Aria è un motore di esecuzione per assistenti AI integrati. Serve a far lavorare un assistente sui processi di un software aziendale mantenendo identità, permessi, conferme, artefatti e storico nello stesso flusso. Un host può usarlo per preparare report, consultare dati approvati, delegare un controllo o proporre una modifica che l'operatore decide se confermare.

## Architettura

~~~mermaid
flowchart LR
  U["Operatore nel software aziendale"] --> H["Host · identità, permessi, dati"]
  H --> C["Aria · orchestrazione e stato del lavoro"]
  C <--> M["Modello · decisioni e deleghe"]
  C --> T["Strumenti autorizzati e renderer"]
  C <--> J["Journal SQLite del singolo host"]
  T --> A["Archivio controllato dall'host"]
  A --> H
~~~

Il pacchetto espone interfacce per host, client e strumenti. L'host determina identità e permessi. Il modello sceglie tra risposta, chiarimento, azione e delega. Il Core governa l'esecuzione, vincola la conferma di una scrittura alla sessione e all'impronta dell'input, conserva le ricevute e rivalida i byte di un file quando l'utente lo apre. I dati e le credenziali dell'applicazione restano sotto la responsabilità dell'host.

La persistenza del lavoro distingue un passo già completato da un effetto il cui esito resta incerto dopo un'interruzione. La ripresa riusa i risultati registrati. Il journal separato per host delimita stato, accesso e responsabilità operativa.

## Cosa si può verificare

1. **Contratto riusabile.** Il CSV sintetico viene elaborato attraverso il client della chat Aria e attraverso un host cliente. Entrambi producono lo stesso DOCX con una tabella modificabile. Una suite legge il Word anche con un parser ZIP/XML indipendente.
2. **Ripresa e integrità.** Dopo chiusura e riapertura del journal SQLite, il file restituisce la stessa impronta. Il nuovo invio dello stesso turno aggiunge zero chiamate a provider e renderer e zero salvataggi. Un file alterato e l'accesso da un altro tenant vengono respinti.
3. **Conferma e idempotenza.** Una conferma con sessione estranea o digest modificato viene respinta. Prima della conferma valida si osservano zero scritture. Conferme ripetute e ripetizione dopo la riapertura lasciano una sola scrittura.
4. **Controllo dell'esecuzione.** Le suite coprono anche Pausa, Stop e un'interruzione durante una scrittura. I casi controllano la ripresa dalla ricevuta, l'annullamento del lavoro e la gestione di un esito incerto.

Il caso è stato eseguito con Node.js 24 sul codice della revisione riportata nella ricevuta, usando un provider deterministico, un attore sintetico e un archivio di test. Le suite Core e Host hanno superato 30 test.

[CSV di partenza](examples/incassi.csv) · [Word prodotto](examples/incassi.docx?raw=true) · [Risultati e impronte](prove/aria.json) · [Codice di riproduzione per un checkout autorizzato](examples/genera-prova-aria.mjs)
