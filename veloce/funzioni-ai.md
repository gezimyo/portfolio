# Funzioni AI Veloce (Aria)

**L’AI di Veloce assiste i clienti in chat e aiuta chi lavora nel gestionale.** Nasce dalla tecnologia di Aria e usa il contesto, le regole e gli strumenti di Veloce. Sul canale cliente conversa e accompagna alla scelta. Nel pannello risponde, analizza e prepara operazioni sul lavoro aperto.

[Torna al portfolio](https://github.com/gezimyo/portfolio#readme) · [Veloce](README.md) · [Demo](demo.md) · [Funzioni del gestionale](funzioni.md) · [Prove e download](risultati.md)

## Chat interna e modalità di lavoro

Dal pannello, **Chiedi ad Aria** apre la chat del personale. Si può fare una domanda aperta, discutere un’idea, approfondire una risposta o chiedere aiuto sul gestionale. L’assistente può leggere la sezione aperta, lo storico e gli allegati pertinenti e consultare i record che la sessione è autorizzata a vedere.

- **Chat.** Serve per il dialogo, per spiegare dati e procedure e per proseguire un lavoro nel contesto della stessa conversazione.
- **Research.** Cerca fonti pubbliche quando la funzione è abilitata. Per esempio, può confrontare articoli e prezzi con il catalogo e riportare le fonti usate nel confronto.
- **Copilot.** Legge la schermata e i dati disponibili, spiega i comandi del gestionale e può predisporre proposte da rivedere.
- **Agent.** Porta avanti un lavoro in più passaggi e può preparare un’operazione, per esempio spostare una prenotazione o modificare una voce di listino. Alla conferma Veloce ricontrolla ruolo, stato e disponibilità e registra cosa è stato fatto e da chi.

[Operazioni e prove della chat interna](risultati.md#chat-interna-e-deleghe)

## Come usa gli agenti nella chat interna

Per una richiesta articolata, il modello che conduce la chat può affidare incarichi mirati a specialisti. Può chiedere a uno di ricostruire il contesto, a un altro di confrontare le opzioni e a un altro di verificare rischi o dati mancanti. La disponibilità dei profili dipende dal lavoro e dalle fonti già autorizzate. Gli incarichi indipendenti possono procedere in parallelo.

Gli specialisti ricevono l’obiettivo e il contesto consentito, restituiscono un contributo e segnalano eventuali informazioni mancanti. L’assistente principale riunisce gli esiti nella risposta o nella proposta che vede l’operatore. Le modifiche al gestionale passano dai comandi e dalle conferme di Veloce. La chat conserva l’attività del lavoro e **Stop** interrompe l’avvio degli incarichi rimasti in coda e la consegna del turno interrotto.

Nel collaudo controllato della chat interna sono stati esercitati **20 incarichi** con un picco di **tre in parallelo**. In una prova di interruzione, **17 incarichi in coda** sono rimasti fermi. [Perimetro e risultati della prova](risultati.md#chat-interna-e-deleghe)

## Nel pannello del personale

- **Conversazioni e schede.** L’assistente può preparare una risposta, suggerire come compilare una pratica e proporre i dati da inserire. L’operatore rivede il messaggio prima dell’invio e i valori prima della conferma.
- **Report operativi.** **Analizza con Aria** parte dalla sezione e dal periodo scelti. In Agenda riassume prenotazioni, coperti, caparre e avvisi. Dalla chat interna si possono anche confrontare incassi e rimborsi fra periodi e ottenere un PDF o un Excel.
- **Allegati e documenti.** La chat può lavorare con gli allegati selezionati e produrre documenti da scaricare. I collaudi della chat interna hanno generato report PDF ed Excel e documenti Word e PowerPoint.
- **Informazioni dell’attività.** Con **Addestra agente** il titolare rivede e pubblica menù, catalogo, orari, condizioni e risposte frequenti. Sono le informazioni che Veloce usa nel dialogo con i clienti.

[Report effettivo di Agenda](demo.md#analisi-del-servizio) · [Configurazione del locale](schermate.md#informazioni-del-locale)

## Assistente alla vendita su WhatsApp

1. **Capisce l’esigenza.** Il cliente scrive con le proprie parole e può riprendere un argomento. L’assistente chiede i dettagli utili, come taglia, budget o preferenze, e li conserva nel contesto della conversazione.
2. **Consiglia dal catalogo.** Propone articoli compatibili con la richiesta, presenta alternative e mostra foto, prezzi, varianti e disponibilità pubblicati dall’attività.
3. **Segue la scelta.** Raccoglie articolo, quantità e variante. Secondo il profilo prepara la richiesta di preventivo o accompagna il cliente alla scelta di ritiro, spedizione e pagamento.
4. **Coinvolge il personale.** L’ordine o il preventivo restano collegati alla chat. Il personale può subentrare, mettere in pausa l’automazione e rispondere dalla stessa conversazione.

Nel collaudo WhatsApp di Passo Studio, Veloce ha conservato la taglia **39** e proposto una sneaker da **79 €** entro il budget di **80 €**. In ristorazione legge menù e condizioni del locale, collega l’ordine e la prenotazione alla chat e verifica disponibilità e caparra con le regole del gestionale. [Prova di vendita su WhatsApp](risultati.md#prove-con-il-canale-reale-di-test) · [Demo Ristorazione](demo.md)

[Torna a Veloce](README.md) · [Torna al portfolio](https://github.com/gezimyo/portfolio#readme)
