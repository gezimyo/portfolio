# Aria Intelligence Core

**Aria è un motore AI multiagente integrabile nei software aziendali.** Chi lavora in un gestionale può chiedere ad Aria di capire un dato, analizzare un fascicolo o preparare un’operazione. Il Core coordina gli specialisti e gli strumenti autorizzati e consegna un risultato che si può verificare e riaprire.

**Provider a scelta e dati in sede.** L’azienda può sostituire il provider AI, collegare modelli a pesi aperti tramite un adattatore e installare il Core nella propria rete. In una configurazione interamente locale, i dati di lavoro possono restare nell’infrastruttura aziendale. [Provider AI](funzioni.md#provider-ai) · [Installazione interna](standalone.md#installazione-interna-e-controllo-dei-dati)

[Torna al portfolio](https://github.com/gezimyo/portfolio#readme) · [Demo](#apri-la-demo-aria) · [Schermate](schermate.md) · [Prove e download](risultati.md) · [Catalogo delle funzioni](funzioni.md) · [Architettura](architettura.md#architettura-del-sistema) · [Integrazione](standalone.md)

## Cosa sa fare Aria

- **Spiega il lavoro sulla pagina aperta.** Copilot legge il record autorizzato e può evidenziare dove trovare un dato, per esempio il totale di un’offerta. [Guarda Copilot nel gestionale](schermate.md#mostramelo-nella-pagina)
- **Cerca, analizza e coordina specialisti.** Aria può dividere una ricerca tra più agenti, confrontare fonti e incrociare dati e allegati. [Ricerca con fonti](schermate.md#web-research-e-fonti) · [Agenti del lavoro](schermate.md#agent-e-specialisti)
- **Consegna file utilizzabili.** Può produrre Word, Excel con formule, PowerPoint, PDF e dati strutturati. Per i calcoli può eseguire JavaScript in sandbox Linux e consegnare anche il sorgente. [Documenti e versioni](schermate.md#creazione-e-revisione-di-file) · [Sandbox Linux](funzioni.md#codice-e-sandbox-linux)
- **Prepara operazioni da verificare.** L’utente controlla e conferma la proposta. Il Core salva tempi, attività e ricevute e consente di ritrovare il lavoro in cronologia. [Azioni e conferme](schermate.md#azioni-aziendali-e-automazioni)

Il catalogo completo comprende anche voce, media, memoria, posta e promemoria. [Tutte le funzioni](funzioni.md)

## Risultati scaricabili

Nel caso Atlas, Aria ha analizzato otto materiali e calcolato **49 pezzi da acquistare**. La consegna comprende il piano Word, il sorgente JavaScript e il JSON ottenuto in sandbox. Si possono scaricare anche i risultati degli altri collaudi con dati sintetici. [Casi e file originali](risultati.md) · [Indice delle prove per capacità](risultati.md#prove-per-capacità)

## Un ordine, una conferma, due ricevute

Nel collaudo, Aria ha preparato l’invio del PDF di un ordine e la registrazione dell’attività nel CRM. Anche ripetendo la conferma, il risultato è stato **una sola email e una sola attività CRM**. [Flusso e verifiche](architettura.md#da-un-ordine-alla-ricevuta)

## Architettura, integrazione e prove

Il software aziendale fornisce identità, dati e permessi. Il modello pianifica i passi e il Core li esegue entro le autorizzazioni, coordina gli agenti e conserva le ricevute. Il provider AI è configurabile tra **OpenAI, Anthropic, Google e Mistral**. [Architettura e provider](architettura.md#architettura-del-sistema)

Il Core si integra in software per produzione, acquisti, logistica, vendite, assistenza e amministrazione. Una software house può integrarlo nel proprio prodotto. [Scenari e integrazione standalone](standalone.md#dove-si-applica)

## Apri la demo Aria

[Apri la demo](https://staging-aria.aria-software.com/?source=portfolio)

Demos è il gestionale dimostrativo in cui Aria è già integrata. La scaletta contiene domande da copiare, risultati attesi e prove da aprire per approfondire. [Segui la scaletta](demo.md)

## Linguaggi e tecnologie

JavaScript su Node.js per il motore, TypeScript e React per la chat, SQL per i dati, Python per build e verifiche, HTML e CSS per le interfacce. [Stack e formati nel dettaglio](architettura.md#linguaggi-e-tecnologie)

[Torna al portfolio](https://github.com/gezimyo/portfolio#readme)
