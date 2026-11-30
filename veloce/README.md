# Veloce

**Veloce è un gestionale con WhatsApp Business per ristoranti, negozi e attività di servizi.** Il cliente scrive in chat o usa la vetrina. Il personale segue prenotazioni, ordini, preventivi e assistenza dallo stesso pannello, con le conversazioni collegate alle pratiche.

[Torna al portfolio](https://github.com/gezimyo/portfolio#readme) · [Demo](#apri-il-percorso-demo-di-veloce) · [Schermate](schermate.md) · [Prove e download](risultati.md) · [Catalogo delle funzioni](funzioni.md) · [Architettura](architettura.md#componenti-e-responsabilità) · [Integrazione](architettura.md#installazione-e-collaudo)

## Cosa sa fare Veloce

- **Gestisce il locale dalla prenotazione alla consegna.** Il cliente consulta il menù, prenota un tavolo o ordina. Il personale segue disponibilità, coperti, preparazione, asporto e consegne dal pannello. [Agenda e tavoli](schermate.md#agenda-e-tavoli) · [Ordini e consegne](schermate.md#ordini-e-consegne)
- **Collega la chat al lavoro del personale.** La conversazione conserva domande, risposte e pratica collegata. Il personale può subentrare, rispondere e ritrovare lo storico. [Conversazioni](schermate.md#whatsapp-e-conversazioni) · [Prova della presa in carico](risultati.md#menù-e-presa-in-carico)
- **Gestisce vendite e preventivi.** Nei profili Prodotti, Servizi e Misto la pratica tiene insieme listino, PDF, conferma, acconti e saldo. [Funzioni per negozi e servizi](funzioni.md#prodotti-servizi-e-preventivi) · [Preventivi scaricabili](risultati.md#preventivi-e-acconti)
- **Assiste i clienti e il personale.** L’AI di Veloce permette di conversare anche su domande aperte. Su WhatsApp fa da assistente alla vendita e accompagna il cliente alla scelta. Nel pannello aiuta a preparare risposte e leggere i dati del servizio. [Funzioni AI Veloce (Aria)](funzioni-ai.md)

## Risultati scaricabili

Nel collaudo dell’ultimo tavolo, due conversazioni sono arrivate alla conferma per la stessa fascia. Veloce ha registrato **una sola prenotazione** e ha restituito lo stesso esito al reinvio della prima conferma. Si possono consultare la ricevuta del test e scaricare il menù PDF e i tre preventivi prodotti nei collaudi. [Prove e file originali](risultati.md) · [Indice delle prove per capacità](risultati.md#prove-per-capacità)

## Da WhatsApp all’Agenda

Il cliente indica data, ora e coperti. Veloce verifica la disponibilità, propone il riepilogo e ricontrolla il tavolo alla conferma. In **Agenda** il personale segue la prenotazione. In **Conversazioni** può prendere in carico la chat e rispondere dalla stessa pratica. [Percorso guidato](demo.md#dalla-richiesta-su-whatsapp-allagenda) · [Regole di conferma](architettura.md#come-si-confermano-tavoli-ordini-e-incassi)

## Architettura, integrazione e prove

Il pannello, la vetrina e WhatsApp Business usano le stesse regole per disponibilità, pratiche e conferme. Il server controlla permessi e stato, registra ordini e pagamenti e collega alle pratiche le ricevute del canale. L’installazione per azienda comprende i moduli abilitati, gli account dei servizi e il collaudo della sede. [Architettura del gestionale](architettura.md#componenti-e-responsabilità) · [Installazione e collaudo](architettura.md#installazione-e-collaudo)

## Apri il percorso demo di Veloce

Segui il servizio al ristorante attraverso le schermate del prodotto e i risultati di collaudo. Il percorso copre la conversazione, l’Agenda, la presa in carico e l’analisi del servizio. [Apri la demo guidata](demo.md)

## Linguaggi e tecnologie

JavaScript su Node.js per server, comandi e integrazioni. TypeScript, TSX, React e Vite per il pannello. SQL e SQLite per la persistenza, HTML e CSS per le interfacce. [Stack e verifiche nel dettaglio](architettura.md#linguaggi-e-tecnologie)

[Torna al portfolio](https://github.com/gezimyo/portfolio#readme)
