# Funzioni di Flusso

Flusso copre il passaggio dall’estratto bancario al tracciato di importazione o al documento di consultazione. Le impostazioni dipendono dal file di partenza e dal formato scelto.

[Torna al portfolio](https://github.com/gezimyo/portfolio#readme) · [Flusso](README.md) · [Demo](demo.md) · [Schermate](schermate.md) · [Prove e download](risultati.md) · [Architettura](architettura.md)

## Lettura e mappatura dei file

- I lettori estraggono movimenti, valute, date, riferimenti e saldi disponibili da CAMT.053, CAMT.054, MT940 e CSV.
- Per i CSV, un profilo associa le intestazioni ai campi del motore. L’operatore può indicare la convenzione degli importi e mappare una colonna unica o colonne separate per accrediti e addebiti.
- Quando il formato di destinazione richiede dati assenti, Flusso indica i campi da completare. Per esempio, il profilo CBI richiede entrambi i saldi e le date valuta dei movimenti.

[Schermata di selezione](schermate.md#selezione-dellestratto) · [Estratto CAMT.053 della prova](prove/estratto-sintetico/estratto-sintetico.xml)

## Controlli sui movimenti e sui saldi

Il motore valida i dati del conto e dei movimenti. Gli importi sono calcolati in unità minime della valuta, come i centesimi per l’euro. Con i due saldi disponibili, il motore confronta il saldo finale con il saldo iniziale più i movimenti. Una differenza blocca l’esportazione. I possibili duplicati vengono segnalati e conservati per la verifica.

[Esiti verificati e caso di saldo incoerente](risultati.md#verifiche-eseguite)

## Esportazioni e rapporti

- **CBI per Fluentis.** Il primo profilo gestisce conti in euro con saldi, IBAN, codice SIA, causali e date valuta compatibili.
- **Tracciati bancari.** CAMT.053, MT940, OFX e QIF applicano i requisiti del rispettivo formato ai campi disponibili.
- **File di lavoro e consultazione.** CSV e XLSX permettono di rileggere i movimenti, JSON espone dati e controlli in forma strutturata e PDF riepiloga movimenti, saldi, controlli e avvisi.

[Scarica tracciato, CSV e rapporto del collaudo](risultati.md#dallxml-al-file-cbi)

## Profili e archivio privato

Gli utenti autorizzati possono salvare profili di conversione e consultare i lavori completati. Per ogni lavoro l’archivio collega l’originale, il risultato e il rapporto. La sessione e i permessi del backend determinano quali file l’utente può riaprire o scaricare.

[Archivio, accessi e recupero](architettura.md#archivio-e-recupero)

## Assistenza AI alla conversione

Per un CSV nuovo, l’assistente propone quali intestazioni associare a data, importo, descrizione e agli altri campi supportati. L’operatore rivede la proposta e la applica. La guida **Chiedi all’AI** spiega impostazioni, formati e controlli in base al contesto della conversione. L’integrazione è stata esercitata in locale con Ollama. Il parsing dei file, la quadratura e la scrittura dell’output sono compiti del motore.

[Confini tra assistente e motore](architettura.md#assistente-ai)

[Torna a Flusso](README.md) · [Torna al portfolio](https://github.com/gezimyo/portfolio#readme)
