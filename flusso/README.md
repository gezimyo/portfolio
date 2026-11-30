# Flusso

**Flusso converte gli estratti conto bancari in file utilizzabili nei gestionali.** Chi lavora in amministrazione può caricare un estratto, verificare movimenti e saldi e scaricare il risultato. Il profilo CBI è pensato per l’importazione in Fluentis ERP.

[Torna al portfolio](https://github.com/gezimyo/portfolio#readme) · [Demo](#demo-interattiva) · [Schermate](schermate.md) · [Prove e download](risultati.md) · [Catalogo delle funzioni](funzioni.md) · [Architettura](architettura.md#architettura-del-sistema) · [Integrazione](architettura.md#integrazione-e-collaudo)

## Cosa sa fare Flusso

- **Legge diversi formati bancari.** Riconosce CAMT.053, CAMT.054, MT940 e CSV. Chi riceve un CSV con intestazioni particolari può associare i campi e riutilizzare il profilo. [Lettura e mappatura](funzioni.md#lettura-e-mappatura-dei-file)
- **Verifica movimenti e saldi.** Controlla struttura, segni, date e valute, segnala possibili duplicati e confronta i saldi con la somma dei movimenti quando ha entrambi i valori. [Esito dei controlli](risultati.md#verifiche-eseguite)
- **Consegna file e report.** Genera nove formati, tra cui il CBI per il gestionale e CSV, Excel e PDF per consultazione e controllo. Il personale autorizzato può riaprire originale, risultato e rapporto dall’archivio. [Formati e archivio](funzioni.md#esportazioni-e-rapporti)
- **Assiste nella configurazione.** L’AI suggerisce le associazioni delle colonne CSV e spiega formati e impostazioni. L’operatore conferma la proposta. Il motore applica i controlli contabili e genera il file. [Assistenza AI](funzioni.md#assistenza-ai-alla-conversione)

## Risultati scaricabili

Nel collaudo locale, Flusso ha letto due movimenti dall’XML, verificato un saldo finale di **11.550,50 €** e generato un CBI di **976 byte**, un CSV e il rapporto PDF. Sono disponibili anche l’estratto sintetico di partenza e gli hash dei file. [Prova e file originali](risultati.md#dallxml-al-file-cbi) · [Indice delle prove per capacità](risultati.md#prove-per-capacità)

## Da un estratto conto al tracciato CBI

Il motore riconosce il formato, porta i movimenti in un modello comune e verifica le regole del profilo prima di scrivere il file. Ripetendo il caso con gli stessi dati e metadati, il CBI è risultato identico byte per byte. Alterando il saldo finale di un euro, Flusso ha bloccato l’esportazione. [Percorso della conversione](architettura.md#dal-file-al-risultato) · [Prova di quadratura](risultati.md#verifiche-eseguite)

## Architettura, integrazione e prove

Il backend gestisce accesso, profili, stato dei lavori e archivio privato. Il motore TypeScript esegue lettura, controlli ed esportazione. Per l’importazione in Fluentis si verificano sul cliente il profilo della banca e il tracciato richiesto dal gestionale. [Architettura e responsabilità](architettura.md#architettura-del-sistema) · [Integrazione e collaudo](architettura.md#integrazione-e-collaudo)

## Demo interattiva

Prova il flusso dal caricamento al download di un CBI di esempio. L’interfaccia pubblica usa due movimenti preimpostati. La prova scaricabile mostra i risultati generati dal motore locale leggendo un estratto sintetico. [Guida alla demo](demo.md) · [Apri la demo pubblica](https://flusso-fluentis-demo-20261108.plaidspool1.chatgpt.site)

## Linguaggi e tecnologie

TypeScript e React per l’interfaccia, TypeScript su Node.js per le API e il motore, JavaScript per i test, SQL su PostgreSQL per i dati e CSS con Tailwind per le viste. [Stack e infrastruttura](architettura.md#linguaggi-e-tecnologie)

[Torna al portfolio](https://github.com/gezimyo/portfolio#readme)
