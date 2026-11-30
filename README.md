# Portfolio software di Gezim Vrioni

Disponibile per ruoli e collaborazioni da remoto nello sviluppo software.

- **Aria Intelligence Core** è un motore AI multiagente che si integra nei software aziendali. [Presentazione e demo](#aria-intelligence-core) · [Architettura](aria-intelligence-core.md#architettura-del-sistema) · [Risultati](risultati-aria.md)
- **Veloce** è un gestionale con WhatsApp Business. Per la ristorazione collega menù, prenotazioni, tavoli, ordini e consegne. [Presentazione di Veloce](veloce.md) · [Core AI installato](veloce-aria.md) · [Schermate](veloce-schermate.md) · [Prove e download](veloce-risultati.md)

## Aria Intelligence Core

**Aria è un motore AI multiagente integrabile nei software aziendali.** Chi lavora in un gestionale può chiedere ad Aria di capire un dato, analizzare un fascicolo o preparare un’operazione. Il Core coordina gli specialisti e gli strumenti autorizzati e consegna un risultato che si può verificare e riaprire.

[Demo](#apri-la-demo-aria) · [Schermate](schermate-aria.md) · [Prove e download](risultati-aria.md) · [Catalogo delle funzioni](funzioni-aria.md) · [Architettura](aria-intelligence-core.md#architettura-del-sistema) · [Integrazione](aria-standalone.md)

### Cosa sa fare Aria

- **Spiega il lavoro sulla pagina aperta.** Copilot legge il record autorizzato e può evidenziare dove trovare un dato, per esempio il totale di un’offerta. [Guarda Copilot nel gestionale](schermate-aria.md#mostramelo-nella-pagina)
- **Cerca, analizza e coordina specialisti.** Aria può dividere una ricerca tra più agenti, confrontare fonti e incrociare dati e allegati. [Ricerca con fonti](schermate-aria.md#web-research-e-fonti) · [Agenti del lavoro](schermate-aria.md#agent-e-specialisti)
- **Consegna file utilizzabili.** Può produrre Word, Excel con formule, PowerPoint, PDF e dati strutturati. Per i calcoli può eseguire JavaScript in sandbox Linux e consegnare anche il sorgente. [Documenti e versioni](schermate-aria.md#creazione-e-revisione-di-file) · [Sandbox Linux](funzioni-aria.md#codice-e-sandbox-linux)
- **Prepara operazioni da verificare.** L’utente controlla e conferma la proposta. Il Core salva tempi, attività e ricevute e consente di ritrovare il lavoro in cronologia. [Azioni e conferme](schermate-aria.md#azioni-aziendali-e-automazioni)

Il catalogo completo comprende anche voce, media, memoria, posta e promemoria. [Tutte le funzioni](funzioni-aria.md)

### Risultati scaricabili

Nel caso Atlas, Aria ha analizzato otto materiali e calcolato **49 pezzi da acquistare**. La consegna comprende il piano Word, il sorgente JavaScript e il JSON ottenuto in sandbox. Si possono scaricare anche i risultati degli altri collaudi con dati sintetici. [Casi e file originali](risultati-aria.md) · [Indice delle prove per capacità](risultati-aria.md#prove-per-capacità)

### Un ordine, una conferma, due ricevute

Nel collaudo, Aria ha preparato l’invio del PDF di un ordine e la registrazione dell’attività nel CRM. Anche ripetendo la conferma, il risultato è stato **una sola email e una sola attività CRM**. [Flusso e verifiche](aria-intelligence-core.md#da-un-ordine-alla-ricevuta)

### Architettura, integrazione e prove

Il software aziendale fornisce identità, dati e permessi. Il modello pianifica i passi e il Core li esegue entro le autorizzazioni, coordina gli agenti e conserva le ricevute. Il provider AI è configurabile tra **OpenAI, Anthropic, Google e Mistral**. [Architettura e provider](aria-intelligence-core.md#architettura-del-sistema)

Il Core si integra in software per produzione, acquisti, logistica, vendite, assistenza e amministrazione. Una software house può integrarlo nel proprio prodotto. [Scenari e integrazione standalone](aria-standalone.md#dove-si-applica)

### Apri la demo Aria

[Apri la demo riservata](https://staging-aria.aria-software.com/aria/?pmi=emec), accedi all’ambiente di collaudo e seleziona **Parla con Aria** in basso a destra. [Guida alla demo e scenari da provare](demo-aria.md)

### Linguaggi e tecnologie

JavaScript su Node.js per il motore, TypeScript e React per la chat, SQL per i dati, Python per build e verifiche, HTML e CSS per le interfacce. [Stack e formati nel dettaglio](aria-intelligence-core.md#linguaggi-e-tecnologie)
