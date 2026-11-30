# Architettura di Flusso

L’applicazione separa l’operatività del personale, il motore di conversione e l’assistenza AI. Le API controllano chi può eseguire i lavori e consultare i file.

[Torna al portfolio](https://github.com/gezimyo/portfolio#readme) · [Flusso](README.md) · [Catalogo delle funzioni](funzioni.md) · [Schermate](schermate.md) · [Prove e download](risultati.md)

## Architettura del sistema

```mermaid
flowchart TD
    UI["Interfaccia · file, profili e risultati"] <--> API["API Node.js · accesso e lavori"]
    API <--> DB[("PostgreSQL · profili, stato ed esiti")]
    API <--> FILES[("Storage privato · originali e risultati")]
    API --> READ["Lettura del tracciato"]
    READ --> MODEL["Modello comune · conto, movimenti e saldi"]
    MODEL --> CHECK["Controlli e quadratura"]
    CHECK --> OUT["Esportazione nel formato scelto"]
    OUT --> API
    API <--> AI["Assistenza AI · colonne CSV e guida"]
```

- **Interfaccia.** Gestisce caricamento, associazione delle colonne, stato della conversione e download.
- **API e persistenza.** Supabase Auth gestisce l’identità. Il backend Node.js controlla accesso e profilo, registra lo stato su PostgreSQL e autorizza l’accesso ai file nello Storage privato.
- **Motore.** I lettori portano i dati al modello comune. I controlli verificano struttura, importi e saldi. I moduli di esportazione applicano le regole specifiche del formato scelto.
- **Assistente.** Propone mappature e chiarisce le impostazioni. L’operatore conferma i suggerimenti prima di applicarli.

## Dal file al risultato

1. L’API verifica la sessione e registra il lavoro, l’impronta SHA-256 dell’originale e le impostazioni.
2. Il lettore riconosce il formato e costruisce il documento intermedio. Date, valute, segni e riferimenti accompagnano i movimenti.
3. Il motore valida i campi e calcola la quadratura con importi interi nelle unità minime della valuta. Il profilo controlla i campi obbligatori per l’esportazione.
4. Il modulo di esportazione produce il file. Il backend associa al lavoro originale, risultato e rapporto dei controlli, disponibili agli utenti autorizzati.

[Input, output e ricevuta del collaudo](risultati.md#dallxml-al-file-cbi)

## Archivio e recupero

L’archivio mantiene lo stato del lavoro insieme ai riferimenti ai file. Ripresentare la stessa richiesta con lo stesso identificativo permette di rileggere il risultato già registrato o lo stato in corso. Se l’esito della scrittura è incerto, il server legge lo stato conservato prima di intervenire sugli artefatti.

## Assistente AI

La mappatura usa le intestazioni CSV necessarie alla proposta. La guida riceve il contesto delle impostazioni e del formato. Il backend valida la risposta strutturata. La mappatura si può applicare anche manualmente. Lettori, controlli contabili e moduli di esportazione fanno parte del motore deterministico.

[Funzioni dell’assistente](funzioni.md#assistenza-ai-alla-conversione)

## Linguaggi e tecnologie

- **TypeScript e TSX**, con React e Tailwind CSS, per le schermate di conversione e archivio.
- **TypeScript su Node.js** per API, lettori, controlli e moduli di esportazione. **JavaScript** per i test.
- **SQL e PostgreSQL**, con Supabase Auth e Storage privato, per identità, stato dei lavori e accesso agli artefatti.
- **Ollama** per il collaudo locale della mappatura assistita e della guida alla conversione.

## Integrazione e collaudo

Per l’importazione in un gestionale si verifica il formato richiesto a valle. Nel caso Fluentis si configurano i dati del profilo CBI e si collauda il file con i tracciati e l’installazione dell’azienda. La prova pubblicata documenta l’estratto sintetico, il file generato dal motore e le verifiche eseguite in locale.

[Perimetro delle prove e file scaricabili](risultati.md#verifiche-eseguite)

[Torna a Flusso](README.md) · [Torna al portfolio](https://github.com/gezimyo/portfolio#readme)
