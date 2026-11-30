# Aria Intelligence Core

Progetto di Gezim Vrioni. Qui presento il motore che ho sviluppato, le sue capacità, l’architettura e i risultati che ho verificato. Sono disponibile per ruoli e collaborazioni da remoto.

**Aria è un motore AI multiagente progettato per entrare nei software aziendali.** Riceve un obiettivo da una chat o da un flusso applicativo. Può leggere dati e documenti autorizzati, affidare parti del lavoro a specialisti, consegnare file modificabili e proporre operazioni sui sistemi collegati. L’utente segue il lavoro, decide sulle conferme e ritrova i risultati in seguito.

**Coordinamento multiagente.** Il modello sceglie come procedere e il Core applica i permessi, coordina gli specialisti, esegue gli strumenti e salva i risultati. In una ricerca verificata, tre specialisti hanno consultato le guide di WordPress, Shopify e W3C. Ogni contributo si apre dal lavoro che lo ha generato. [Come funziona la delega](aria-intelligence-core.md#coordinamento-multiagente)

**Quattro provider a scelta.** Aria può collegare **OpenAI, Anthropic, Google e Mistral**. Chi integra il Core sceglie il provider per i profili abilitati. Gli adapter mantengono comune il contratto di risposta, strumenti e delega. [Come si collegano i provider](aria-intelligence-core.md#provider-ai-e-strumenti)

**Dove si applica.** Produzione, acquisti, logistica, vendite, assistenza, amministrazione, ricerca e cataloghi digitali. Una software house può usare lo stesso Core per integrare Copilot o automazioni autorizzate nel proprio prodotto. [Scenari per settore](aria-standalone.md#dove-si-applica)

[Funzioni e potenzialità](funzioni-aria.md) · [Architettura del Core](aria-intelligence-core.md#architettura-del-sistema) · [Sandbox Linux](funzioni-aria.md#codice-e-sandbox-linux) · [Schermate](schermate-aria.md) · [Risultati scaricabili](risultati-aria.md)

## Apri la demo Aria

**[Apri la demo riservata](https://staging-aria.aria-software.com/aria/?pmi=emec)**

Accedi all’ambiente di collaudo e seleziona **Parla con Aria** in basso a destra. [Guida alla demo e scenari da provare](demo-aria.md)

## Cosa sa fare Aria

Il catalogo descrive ogni funzione, quando entra nel lavoro e il risultato che può restituire. [Leggi il catalogo delle funzioni](funzioni-aria.md)

- **Conversare e chiedere chiarimenti.** Risponde, scrive, traduce e rielabora contenuti. Quando manca una scelta, la chiede nella chat e riprende lo stesso incarico. [Chat e chiarimenti](schermate-aria.md#chat-aria)
- **Ricercare e documentare.** Cerca, legge e confronta fonti pubbliche o materiali autorizzati. Consegna citazioni consultabili, confronti e dossier. [Ricerca e fonti](schermate-aria.md#web-research-e-fonti)
- **Lavorare dentro il gestionale.** Copilot usa la scheda, il report e gli allegati ammessi. Per esempio, spiega il totale di un’offerta e collega la spiegazione al record. [Copilot in azione](schermate-aria.md#copilot-nel-gestionale)
- **Coordinare specialisti.** Agent scompone un obiettivo, assegna incarichi anche in parallelo e riunisce contributi, fonti e file nel risultato. [Tre ricercatori nello stesso lavoro](schermate-aria.md#agent-e-specialisti)
- **Riprendere sessioni e consegne.** Ricerca in cronologia, riapre file e lavori, richiama preferenze confermate e può trasferire contesto autorizzato tra chat. [Archivio e riapertura](schermate-aria.md#sessioni-e-cronologia)
- **Leggere allegati e analizzare dati.** Lavora con PDF, documenti Office, fogli, immagini e, con i lettori abilitati, audio e video. Incrocia i dati e restituisce tabelle, calcoli, grafici e diagrammi. [Lettura degli allegati](schermate-aria.md#lettura-di-documenti-e-immagini) · [Analisi dei dati](schermate-aria.md#analisi-e-visualizzazione-dei-dati)
- **Consegnare file utilizzabili.** Genera Word, Excel con formule, PowerPoint, PDF, dati strutturati e pacchetti ZIP. Le consegne conservano file, versioni e ricevute. [Documenti, versioni e pacchetti](schermate-aria.md#creazione-e-revisione-di-file)
- **Lavorare con voce e media.** Può leggere ad alta voce una risposta salvata, leggere materiale multimediale e, con i servizi abilitati, generare immagini o brevi video. [Riproduttore di Aria](schermate-aria.md#voce-e-media) · [Perimetro delle prove](aria-intelligence-core.md#voce-e-media)
- **Eseguire codice isolato.** Apre o crea sorgenti, esegue JavaScript in sandbox Linux e consegna sorgente, dati prodotti ed esito dell’esecuzione. [Sorgente e ricevuta Linux](schermate-aria.md#codice-e-sandbox-linux)
- **Proporre azioni sui sistemi collegati.** Prepara un’anteprima con dati, destinatari e allegati. Applica la conferma prevista ed espone l’esito registrato dal sistema. [Conferma e operazioni](schermate-aria.md#azioni-aziendali-e-automazioni)
- **Gestire posta, notifiche e promemoria.** Prepara bozze, mostra l’esito della posta nel canale collegato e può consegnare un promemoria anche a browser chiuso. [Posta e promemoria](schermate-aria.md#posta-notifiche-e-promemoria)
- **Rendere il lavoro controllabile.** Mostra le attività, i tempi e i risultati salvati. L’operatore può mettere in pausa, fermare o riprendere il lavoro secondo lo stato dell’incarico. [Percorso del lavoro e Stop](schermate-aria.md#percorso-del-lavoro)

[Apri le schermate di collaudo](schermate-aria.md)

## Risultati scaricabili

Nel caso Atlas, Aria ha calcolato il fabbisogno di otto materiali in sandbox e ha consegnato un piano Word, il sorgente JavaScript e il JSON. Nel caso LN-418 ha incrociato ordine, giacenze e quantità riservate e ha consegnato un piano acquisti con PDF e CSV coerenti. [Apri i casi e scarica i file originali](risultati-aria.md)

## Un ordine, una conferma, due ricevute

Da un ordine sintetico, Aria ha preparato la proposta di inviare al cliente il riepilogo con il PDF dell’ordine e registrare l’attività nel CRM. L’operatore ha controllato l’anteprima e confermato. La conferma ripetuta ha lasciato una sola email con lo stesso PDF e una sola attività CRM. Il risultato si è riaperto dalla cronologia. [Flusso, risultato e verifiche](aria-intelligence-core.md#da-un-ordine-alla-ricevuta)

## Architettura, integrazione e prove

Ho sviluppato il runtime che coordina modello, worker e strumenti, il contratto d’integrazione, la chat e il registro di conferme, file e risultati. L’host autentica la persona e controlla i dati aziendali. Il modello sceglie i passi. Il Core verifica le autorizzazioni, coordina l’esecuzione e conserva le ricevute in modo che si possano rileggere.

- [Architettura, contratti e casi collaudati](aria-intelligence-core.md#architettura-del-sistema)
- [Proposta standalone per aziende e software house](aria-standalone.md)
- [Verifiche tecniche e perimetro](aria-intelligence-core.md#verifiche-e-perimetro)

## Una ricerca verificata nella chat

[![Chat Aria con il risultato di una ricerca e il pannello Percorso del lavoro](assets/aria-lavoro.jpg)](assets/aria-lavoro.jpg?raw=true)

Nel collaudo, Aria ha confrontato le proprietà di due leghe e ha consegnato il risultato con nove riferimenti. Il pannello mostra le ricerche, le letture delle fonti e i tempi osservati. [Vedi la chat, la tabella e il Percorso del lavoro](schermate-aria.md)

## Linguaggi e tecnologie

JavaScript su Node.js per il motore e i servizi, TypeScript e React per la chat, SQL per i dati, Python per build e verifiche, HTML e CSS per le interfacce. La scheda tecnica riporta dove sono usati e comprende i formati di configurazione e gli strumenti infrastrutturali.
