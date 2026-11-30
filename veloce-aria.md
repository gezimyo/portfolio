# Aria Intelligence Core dentro Veloce

**Veloce è un caso d’uso reale del Core installato in un gestionale.** Il pacchetto di Aria Intelligence Core si compila separatamente. Veloce lo collega ai propri dati, account, strumenti e comandi. Nel profilo Ristorazione, titolare e personale possono usare Aria mentre lavorano su Agenda, Tavoli, Menù, Ordini o Conversazioni.

[Torna al portfolio](https://github.com/gezimyo/portfolio#readme) · [Veloce](veloce.md) · [Funzioni del gestionale](veloce-funzioni.md) · [Schermate](veloce-schermate.md#conoscenza-e-aria) · [Prove del Core in Veloce](veloce-risultati.md#aria-nel-gestionale) · [Architettura](veloce-architettura.md#il-confine-con-aria)

## I quattro modi nel pannello

- **Chat.** Risponde in linguaggio naturale, spiega i dati accessibili, recupera un passaggio precedente e può chiedere un chiarimento. Gli spunti iniziali seguono la sezione aperta. La cronologia si può riaprire, ricercare e organizzare. Con **Automatica** il sistema sceglie il percorso della richiesta.
- **Research.** Cerca fonti pubbliche, permette di aprire citazioni e schede, e conserva query, esito e fonti nel lavoro riapribile dove disponibili. Per un confronto su prodotti e prezzi può affiancare fonti pubbliche al listino autorizzato. Se mancano fonti verificabili, il turno rende visibile l’esito della ricerca.
- **Copilot.** Conosce la schermata o il modulo aperto e sa spiegare cosa mostrano gli indicatori, dove trovare un dato o come compilare una scheda. Può proporre valori e chiedere il campo mancante. **Inserisci nei campi** applica la bozza al modulo. **Salva** passa dai controlli del gestionale.
- **Agent.** Può leggere dati, preparare un lavoro, delegarlo e proporre il comando da eseguire. L’operatore vede la scheda con le modifiche previste. Alla conferma, Veloce rilegge permessi e stato, esegue il comando autorizzato e conserva esito e autore.

[Copilot aperto accanto all’Agenda](veloce-schermate.md#conoscenza-e-aria)

## Azioni che il Core può proporre

Il registro dei comandi è del gestionale. Ogni profilo espone le azioni consentite per il ruolo e i moduli dell’attività. Le conferme mantengono il riferimento alla pratica e al valore approvato.

- **Agenda e sala.** Preparare una nuova prenotazione, aggiornare o spostare un tavolo per una pratica, annullare una prenotazione compatibile, gestire occupazione, liberazione e fuori servizio. Può proporre orari, zone e modifiche agli elementi della piantina.
- **Menù, catalogo e vetrina.** Creare o aggiornare una voce, proporre prezzo e disponibilità, configurare ingredienti e personalizzazioni, aggiornare le informazioni del menù e i collegamenti della vetrina.
- **Ordini, corriere e incasso.** Proporre aggiornamenti di stato, assegnare o revocare il corriere, registrare tracking e tappe, preparare un incasso manuale o un link di pagamento compatibile. I rimborsi collegati a Stripe hanno un percorso di conferma e riscontro in Sandbox.
- **Richieste e preventivi.** Preparare una nuova pratica o un preventivo con le voci autorizzate, rivedere un testo, preparare una bozza email o un link di offerta. L’invio confermato usa la coda della pratica. Il riferimento fiscale può essere registrato sul documento collegato.
- **Conversazioni.** Preparare presa in carico, risposta o riattivazione per i profili collegati. Una richiesta in corso conserva il suo contesto. Lo stato della conversazione viene ricontrollato prima dell’effetto.
- **Impostazioni e conoscenza.** Proporre testo per Addestra agente, rispondere a un chiarimento, definire il tono, pubblicare il profilo per il ruolo abilitato o cambiare un modulo, un modello o una regola di invio.

[Verifiche sul cambio di prenotazione, conferma e ripetizione](veloce-risultati.md#aria-nel-gestionale)

## Conoscenza, allegati e voce

- **Materiali dell’attività.** Il titolare può fornire pagine pubbliche, testi, PDF, immagini, presentazioni, audio e video supportati. Aria estrae informazioni, propone chiarimenti e le rende consultabili dopo la revisione e la pubblicazione. Il listino e la disponibilità continuano a venire dai record correnti.
- **Documenti e dati.** Il Core può leggere PDF, Word, fogli Excel, CSV, PowerPoint e testo supportato. Veloce conserva l’allegato e la sua impronta. Per SVG legge i dati descrittivi. Foto, audio e video usano trascrizione, immagini e fotogrammi quando i lettori del profilo sono disponibili.
- **Voce.** Nella chat operatore è previsto il dettato locale con pausa, ripresa e testo rivedibile nel compositore. La lettura della risposta dipende dalla voce disponibile sul dispositivo.
- **Ricerca nella cronologia.** Il modello può rileggere passi e allegati pertinenti della conversazione autorizzata. Le domande già risolte restano riapribili. La libreria allegati permette di tornare alla conversazione e di aprire o scaricare il file.

- **Immagini illustrative.** Il locale può chiedere una foto illustrativa per una voce di menù dalla ricetta, se il generatore è collegato. Il pilota di catalogo ha provato la generazione da una descrizione e il recupero delle immagini predisposte per la chat.

## Analisi, documenti e risultati

- **Analizza con Aria.** Apre un report operativo da una vista del gestionale. I dati della sezione mostrano conteggi, controlli e collegamenti alle pratiche. La lettura del modello, dove collegata, spiega il risultato e le priorità. Il confronto per periodo può riguardare ordini, prenotazioni, vendite, incassi o rimborsi.
- **Risposte strutturate.** La chat può mostrare tabelle interattive, grafici, indicatori, timeline, diagrammi, checklist e fasi di avanzamento. Le tabelle supportate si possono filtrare, ordinare ed esportare in Excel, CSV o PDF.
- **File.** Il flusso di creazione e revisione dei documenti conserva originale, anteprima, sorgente e versioni salvate dove previste. Il banco esercita documenti Word e PDF, dati tabellari ed elaborati scaricabili. Le prove di Dev comprendono il passaggio CSV → Word → PowerPoint.
- **Editor Office.** Veloce può aprire un PowerPoint, modificare gli oggetti supportati ed esportare una copia. Nel foglio Excel si possono consultare fogli e celle, modificare valori e formule semplici e salvare una copia. L’originale resta disponibile. Le bozze di testo o codice si possono aprire, rivedere e copiare.

[Prove di allegati, editor e report](veloce-risultati.md#aria-nel-gestionale)

## Multiagente, chiarimenti e recupero

Il modello può dividere un lavoro tra specialisti per **contesto**, **opzioni**, **rischi** e **preparazione della consegna**. Veloce integra questi quattro profili nella chat operatore. La coda conserva incarichi, dipendenze e contributi. Il lavoro principale raccoglie i risultati e mantiene le conferme del gestionale.

**Percorso del lavoro** mostra fonti, operazioni, agenti e consegne collegati al turno. **Pausa** sospende il lavoro, **Riprendi** riusa le ricevute già salvate e **Stop** ferma l’avvio dei passaggi rimanenti e la pubblicazione tardiva. Quando mancano dati, la scheda **Domanda** conserva il punto di ripresa. Una conferma ripetuta rilegge la ricevuta già registrata.

[Ruoli e capacità del Core](funzioni-aria.md#coordinamento-e-specialisti) · [Esiti di delega, Stop e ripresa in Veloce](veloce-risultati.md#aria-nel-gestionale)

## Configurazione AI e lavoro sui file

In **Piano AI**, il titolare può scegliere API OpenAI o il collegamento al Piano ChatGPT nel Dev previsto. Il cambio vale per i nuovi invii e conserva la conversazione, gli allegati e le proposte già preparate. Le prove distinguono collegamenti reali e risposte simulate. Il Core dispone di più adattatori, documentati nella sua scheda.

Il progetto ha collaudato anche la produzione di PDF, Word, PowerPoint e testo con un worker documentale separato su Docker Linux. Il file torna al lavoro e si scarica dal gestionale. L’esecuzione di codice nella sandbox del Core e le integrazioni cliente hanno prove dedicate.

[Provider del Core](aria-intelligence-core.md#provider-ai-e-strumenti) · [Sandbox Linux del Core](funzioni-aria.md#codice-e-sandbox-linux)

## Cosa vede il cliente su WhatsApp

Il cliente usa il canale dell’attività. Nel profilo **Ristorazione**, menù, disponibilità, prenotazioni e assistenza seguono il dialogo e le regole del locale. Nei profili di prova **Servizi** e **Passo Studio**, l’integrazione del Core aiuta anche a raccogliere chiarimenti, consultare catalogo e fonti e preparare la risposta o la pratica. Le disponibilità di invio, allegati e pagamenti dipendono dal profilo collegato. Il personale ritrova i passaggi nel pannello.

Il [catalogo completo del Core](funzioni-aria.md) descrive anche provider, specialisti e sandbox Linux del motore. La [pagina delle prove Veloce](veloce-risultati.md) indica le capacità esercitate in questa installazione e il trasporto usato in ogni caso.

[Torna al portfolio](https://github.com/gezimyo/portfolio#readme)
