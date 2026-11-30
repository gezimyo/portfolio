# Veloce

**Veloce è un gestionale con WhatsApp Business per ristoranti, negozi e attività di servizi.** Il cliente può scrivere su WhatsApp dal telefono o usare la vetrina. Il personale segue prenotazioni, ordini, preventivi e assistenza dallo stesso pannello, con le conversazioni collegate alle pratiche.

[Torna al portfolio](https://github.com/gezimyo/portfolio#readme) · [Demo](#apri-il-percorso-demo-di-veloce) · [Schermate](schermate.md) · [Prove e download](risultati.md) · [Catalogo delle funzioni](funzioni.md) · [Architettura](architettura.md#componenti-e-responsabilità) · [Integrazione](architettura.md#installazione-e-collaudo)

## Cosa sa fare Veloce

- **Gestisce il locale dalla prenotazione alla consegna.** Il cliente consulta il menù, prenota un tavolo o ordina. Il personale segue disponibilità, coperti, preparazione, asporto e consegne dal pannello. [Agenda e tavoli](schermate.md#agenda-e-tavoli) · [Ordini e consegne](schermate.md#ordini-e-consegne)
- **Collega la chat al lavoro del personale.** La conversazione conserva domande, risposte e pratica collegata. Il personale può subentrare, rispondere e ritrovare lo storico. [Conversazioni](schermate.md#whatsapp-e-conversazioni) · [Prova della presa in carico](risultati.md#menù-e-presa-in-carico)
- **Gestisce vendite e preventivi.** Nei profili Prodotti, Servizi e Misto la pratica tiene insieme listino, PDF, conferma, acconti e saldo. [Funzioni per negozi e servizi](funzioni.md#prodotti-servizi-e-preventivi) · [Preventivi scaricabili](risultati.md#preventivi-e-acconti)
- **Assiste i clienti e il personale.** Su WhatsApp conversa, consiglia dal catalogo e accompagna alla scelta. Nel gestionale offre chat libera, ricerca, analisi dei dati e operazioni da confermare. Per lavori articolati può coordinare specialisti nella chat interna. [Funzioni AI Veloce (Aria)](funzioni-ai.md) · [Come usa gli agenti](funzioni-ai.md#come-usa-gli-agenti-nella-chat-interna)

## Risultati scaricabili

Nel collaudo Ristorazione, la stessa chat WhatsApp mostra l’ordine **ORD-001 da 17,00 €** e la caparra da **20,00 €** del Tavolo 15, entrambi di prova. Il pannello collega la conversazione alle due pratiche. Sono scaricabili anche il menù PDF, i preventivi e le ricevute dei test. [Vedi il collaudo del 30 novembre](risultati.md#collaudo-whatsapp-del-30-novembre) · [Indice delle prove per capacità](risultati.md#prove-per-capacità)

## Da WhatsApp all’Agenda

Il cliente indica data, ora e coperti. Veloce verifica la disponibilità, propone il riepilogo e ricontrolla il tavolo alla conferma. In **Agenda** il personale segue la prenotazione. In **Conversazioni** può prendere in carico la chat e rispondere dalla stessa pratica. [Percorso guidato](demo.md#dalla-richiesta-su-whatsapp-allagenda) · [Regole di conferma](architettura.md#come-si-confermano-tavoli-ordini-e-incassi)

## Architettura, integrazione e prove

Il pannello, la vetrina e WhatsApp Business usano le stesse regole per disponibilità, pratiche e conferme. Il server controlla permessi e stato, registra ordini e pagamenti e collega alle pratiche le ricevute del canale. L’installazione per azienda comprende i moduli abilitati, gli account dei servizi e il collaudo della sede. [Architettura del gestionale](architettura.md#componenti-e-responsabilità) · [Installazione e collaudo](architettura.md#installazione-e-collaudo)

Veloce si può adattare ad altre app di messaggistica con API ufficiali che consentano la gestione delle conversazioni. **Telegram** e **Messenger** sono esempi per un’integrazione dedicata. [Adattamento ad altri canali](architettura.md#integrazione-con-altri-canali-di-messaggistica)

## Apri il percorso demo di Veloce

Segui lo stesso caso tra WhatsApp e il pannello Veloce, dalla conferma al Tavolo 15, alla risposta del personale e al report dell’Agenda. La pagina contiene l’animazione verticale per smartphone e i video da schermate originali di WhatsApp Desktop e Safari. [Apri i video e le schermate](demo.md#video-della-conversazione-e-del-gestionale)

## Linguaggi e tecnologie

JavaScript su Node.js per server, comandi e integrazioni. TypeScript, TSX, React e Vite per il pannello. SQL e SQLite per la persistenza, HTML e CSS per le interfacce. [Stack e verifiche nel dettaglio](architettura.md#linguaggi-e-tecnologie)

[Torna al portfolio](https://github.com/gezimyo/portfolio#readme)
