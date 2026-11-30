# Veloce

**Veloce è un gestionale per ristoranti, negozi e attività di servizi, con WhatsApp Business e un assistente AI integrato.** Il cliente scrive in chat o usa la vetrina. Il personale segue conversazioni, prenotazioni, ordini e preventivi dallo stesso pannello.

[Torna al portfolio](https://github.com/gezimyo/portfolio#readme) · [Funzioni](funzioni.md) · [Funzioni AI Veloce (Aria)](funzioni-ai.md) · [Schermate](schermate.md) · [Prove e download](risultati.md) · [Architettura](architettura.md)

[![Agenda di Veloce con orari, coperti e tavoli delle prenotazioni dimostrative](assets/agenda-demo.jpg)](schermate.md#agenda-e-tavoli)

## Come si usa in un ristorante

1. **Il cliente scrive su WhatsApp.** Chiede il menù o la disponibilità per una data, un orario e un numero di coperti. Riceve il riepilogo prima di confermare.
2. **Il locale segue la prenotazione in Agenda.** Il personale vede orario, coperti e tavolo assegnato. Da Tavoli controlla posti liberi, prenotati e occupati.
3. **Il personale prende in carico la chat.** Se serve assistenza, apre la conversazione collegata alla pratica e risponde dal gestionale.
4. **Il locale gestisce ordini e servizio.** Segue preparazione, asporto e consegne. A fine servizio consulta incassi, clienti e report del periodo.

[Guarda il pannello Ristorazione](schermate.md) · [Leggi le funzioni del locale](funzioni.md#ristorazione)

## Cosa fa l’AI di Veloce

Si può usare come chat generalista per fare domande, discutere idee e approfondire le risposte. Su WhatsApp fa anche da **assistente alla vendita**. Capisce cosa cerca il cliente, consiglia dal catalogo, verifica prezzi e disponibilità e lo accompagna fino all’ordine o al preventivo. Dal pannello aiuta il personale a preparare risposte e leggere i dati del servizio.

[Scopri le funzioni AI di Veloce](funzioni-ai.md)

## Oltre la ristorazione

Il pannello attiva i moduli adatti all’attività. Un negozio segue il catalogo, le varianti, le disponibilità, il ritiro e la spedizione. Uno studio riceve le richieste, chiarisce cosa serve e prepara il preventivo dal listino. Il profilo misto combina prodotti e servizi nella stessa pratica. I preventivi conservano le voci emesse, il PDF e i riferimenti a eventuali acconti e saldi.

[Prodotti, servizi e preventivi](funzioni.md#prodotti-servizi-e-preventivi)

## Cosa puoi verificare

- **Ristorazione.** Il banco esercita la consegna del menù PDF, la scheda piatto e il passaggio al personale. La prova su Agenda fa contendere l’ultimo tavolo a due richieste e controlla cosa risulta nel pannello.
- **Prodotti e servizi.** Nei tre profili di prova l’evento ripetuto genera una sola richiesta, un solo preventivo e un solo acconto registrato dopo il riscontro.
- **Canale reale di test.** Sono documentate consegne sul numero WhatsApp di prova. Le ricevute specificano dove sono stati usati Meta e Stripe Sandbox e dove opera un trasporto simulato.

[Esiti, file originali e condizioni di prova](risultati.md)

Progetto di Gezim Vrioni. Il modello di consegna previsto è un’installazione su infrastruttura dell’azienda, con licenza e collegamenti concordati. [Modello d’installazione e perimetro](architettura.md#installazione-e-collaudo)

[Torna al portfolio](https://github.com/gezimyo/portfolio#readme)
