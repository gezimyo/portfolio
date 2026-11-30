# Aria Intelligence Core

Progetto di Gezim Vrioni. Qui presento il motore che ho sviluppato, le sue capacità, l’architettura e i risultati che ho verificato. Sono disponibile per ruoli e collaborazioni da remoto.

**Aria porta un assistente AI dentro un ERP, un CRM o un altro software.** L’operatore gli assegna un obiettivo. Il Core gli consente di consultare dati e fonti autorizzati, coordinare specialisti, creare documenti modificabili e proporre operazioni sui sistemi collegati. Chi usa il software può seguire il lavoro, dare o negare una conferma e ritrovare il risultato in seguito.

**Un caso verificato.** Da un ordine del gestionale, Aria prepara l’invio del riepilogo al cliente e la registrazione dell’attività nel CRM. L’operatore controlla la proposta e decide. Nel collaudo con dati sintetici, la conferma ripetuta ha lasciato una sola email con il PDF e una sola attività CRM. Il risultato si è riaperto dalla cronologia.

**Cosa ho realizzato.** Un runtime che coordina modello, strumenti e lavori in background, un contratto per integrare sistemi aziendali, una chat che mostra avanzamento e fonti, e un registro che conserva conferme, risultati e file. La campagna di collaudo sintetica raccorda 20 famiglie tra capacità operative e controlli.

- [Capacità, architettura e casi collaudati](aria-intelligence-core.md)
- [Proposta standalone per aziende e software house](aria-standalone.md)
- [Schermate dell’interfaccia Aria](schermate-aria.md)
- [Demo di valutazione e scenari della chat](demo-aria.md)

## Una ricerca verificata nella chat

![Chat Aria con il risultato di una ricerca e il pannello Percorso del lavoro](assets/aria-lavoro.jpg)

Nel collaudo, Aria ha confrontato le proprietà di due leghe e ha consegnato il risultato con nove riferimenti. Il pannello mostra le ricerche, le letture delle fonti e i tempi osservati. [Vedi la chat, la tabella e il Percorso del lavoro](schermate-aria.md)

## Linguaggi e tecnologie

JavaScript su Node.js per il motore e i servizi, TypeScript e React per la chat, SQL per i dati, Python per build e verifiche, HTML e CSS per le interfacce. La scheda tecnica riporta dove sono usati e comprende i formati di configurazione e gli strumenti infrastrutturali.
