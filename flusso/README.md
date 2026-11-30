# Flusso

[Torna al portfolio](https://github.com/gezimyo/portfolio#readme)

Ho sviluppato Flusso per i team amministrativi e contabili che devono portare gli estratti conto bancari nel proprio gestionale. L’applicazione legge il file della banca, ricostruisce i movimenti e i saldi, esegue i controlli e produce un file nel formato di destinazione. Il tracciato CBI è pensato per il flusso di importazione in Fluentis ERP.

[Demo interattiva](#demo-interattiva) · [Conversione verificata e file](risultati.md)

## Cosa fa

- **Legge gli estratti conto** nei formati CAMT.053, CAMT.054, MT940 e CSV. Per i CSV permette di associare le colonne a campi come data contabile, importo, accrediti e addebiti.
- **Controlla i movimenti** verificando date, segni, valute e possibili duplicati. Quando sono disponibili saldo iniziale e finale, li confronta con la somma dei movimenti usando importi interi nelle unità minime della valuta.
- **Genera file e report** in CBI, CAMT.053, MT940, OFX, QIF, CSV, XLSX, PDF e JSON. I formati bancari applicano i propri requisiti. Il CBI, per esempio, richiede saldi, date valuta e dati di profilo compatibili.
- **Gestisce l’operatività del team** con accesso riservato, profili di conversione riutilizzabili e un archivio privato da cui riaprire originali, risultati e controlli.
- **Assiste chi configura una conversione.** L’AI propone associazioni a partire dalle intestazioni del CSV e spiega formati e impostazioni. L’operatore conferma il mapping. Il motore valida i dati, calcola i saldi e genera i file con regole esplicite. L’integrazione AI è stata provata in locale con Ollama.

## Com’è costruito

- **Interfaccia.** React, TypeScript e Tailwind CSS gestiscono selezione del file, impostazioni, stato della conversione e download.
- **Motore.** I lettori TypeScript trasformano i file in un modello comune. I controlli verificano movimenti e saldi. I moduli di esportazione costruiscono il risultato secondo il formato scelto. Il motore è indipendente dal database e dal provider AI.
- **Backend.** Le API Node.js gestiscono sessioni, profili e archivio. Supabase Auth gestisce l’identità, PostgreSQL conserva i dati delle conversioni e Storage custodisce i file in contenitori privati. I test del motore sono scritti in JavaScript.

## Demo interattiva

Salva l’estratto fittizio dal pulsante **Download raw file** su GitHub. Nella demo premi **Scegli file**, seleziona l’XML e poi premi **Converti**. Al termine puoi aprire **Vedi movimenti e controlli**, scaricare il CBI dimostrativo o aprire il rapporto. [Apri l’estratto fittizio](prove/estratto-sintetico/estratto-sintetico.xml) · [Apri la demo pubblica](https://flusso-fluentis-demo-20261108.plaidspool1.chatgpt.site)

La demo pubblica mostra l’interfaccia con due movimenti preimpostati. Nella prova del motore locale i dati vengono letti dall’XML per generare CBI, CSV e PDF. [Vedi il risultato e scarica i file](risultati.md)

![Flusso su desktop, schermata di selezione del file bancario](assets/demo-desktop.png)

[Torna al portfolio](https://github.com/gezimyo/portfolio#readme)
