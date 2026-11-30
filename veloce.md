# Veloce

**Veloce è un gestionale collegato a WhatsApp Business per ristoranti, negozi e attività di servizi.** Il cliente scrive in chat o usa la vetrina del locale. Chi lavora nell’attività ritrova nel pannello la conversazione, la prenotazione, l’ordine o il preventivo. Veloce tiene insieme i dati operativi, le risposte e le conferme.

[Torna al portfolio](https://github.com/gezimyo/portfolio#readme) · [Funzioni](veloce-funzioni.md) · [Core AI installato](veloce-aria.md) · [Schermate](veloce-schermate.md) · [Prove e download](veloce-risultati.md) · [Architettura](veloce-architettura.md)

[![Vetrina Veloce con menù, prenotazioni e chat Aria per l’osteria dimostrativa](assets/veloce/vetrina.jpg)](veloce-schermate.md#menù-e-vetrina)

## Come si usa in un ristorante

1. **Prima di arrivare.** Il cliente chiede il menù, il prezzo o gli ingredienti di un piatto. Può chiedere la disponibilità per una data e una zona, scegliere come proseguire e ricevere il riepilogo della prenotazione.
2. **Durante il servizio.** Il personale vede i tavoli e i coperti in Agenda, distingue riservati e occupati e riceve gli avvisi sulla sala. Se un cliente ha bisogno di una verifica, può prendere in carico la sua conversazione e rispondere dal gestionale.
3. **Per gli ordini.** La vetrina e la chat accompagnano il cliente nella scelta. Il locale segue i passaggi di preparazione, asporto e consegna, vede da incassare e può riaprire la scheda collegata alla conversazione.
4. **Dopo il servizio.** Il titolare consulta clienti, incassi, rimborsi e report per periodo. Può aggiornare il menù, gli orari e le informazioni pubblicate per Aria.

[Guarda il pannello Ristorazione](veloce-schermate.md) · [Leggi le funzioni del locale](veloce-funzioni.md#ristorazione)

## Oltre la ristorazione

Il pannello attiva i moduli adatti all’attività. Un negozio segue il catalogo, le varianti, le disponibilità, il ritiro e la spedizione. Uno studio riceve le richieste, chiarisce cosa serve e prepara il preventivo dal listino. Il profilo misto combina prodotti e servizi nella stessa pratica. I preventivi conservano le voci emesse, il PDF e i riferimenti a eventuali acconti e saldi.

[Prodotti, servizi e preventivi](veloce-funzioni.md#prodotti-servizi-e-preventivi)

## Perché integra Aria Intelligence Core

Aria interpreta la richiesta e può cercare dati, chiedere chiarimenti o preparare una proposta. Veloce conosce il listino, gli orari, la disponibilità, gli incassi e i permessi dell’operatore. I comandi del gestionale verificano queste condizioni al momento della conferma. Lo stesso modello di integrazione permette di usare Aria nella chat interna, nel contesto di una scheda o nei canali cliente collaudati.

[Capacità AI dentro Veloce](veloce-aria.md) · [Come dialogano i componenti](veloce-architettura.md#il-confine-con-aria) · [Aria Intelligence Core nel portfolio](aria-intelligence-core.md)

## Cosa puoi verificare

- **Ristorazione.** Il banco esercita la consegna del menù PDF, la scheda piatto e il passaggio al personale. La prova su Agenda fa contendere l’ultimo tavolo a due richieste e controlla cosa risulta nel pannello.
- **Prodotti e servizi.** Nei tre profili di prova l’evento ripetuto genera una sola richiesta, un solo preventivo e un solo acconto registrato dopo il riscontro.
- **Canale reale di test.** Sono documentate consegne sul numero WhatsApp di prova. Le ricevute specificano dove sono stati usati Meta e Stripe Sandbox e dove opera un trasporto simulato.

[Esiti, file originali e condizioni di prova](veloce-risultati.md)

Progetto di Gezim Vrioni. Il modello di consegna previsto è un’installazione su infrastruttura dell’azienda, con licenza e collegamenti concordati. [Modello d’installazione e perimetro](veloce-architettura.md#installazione-e-collaudo)

[Torna al portfolio](https://github.com/gezimyo/portfolio#readme)
