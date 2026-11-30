# Gezim Vrioni | Portfolio di sviluppo software

Sono Gezim Vrioni. Ho sviluppato Aria Intelligence Core, un motore AI per software aziendali, e Veloce, un gestionale collegato a WhatsApp Business. In queste schede mostro il problema affrontato, le scelte architetturali e le prove sui flussi completi. Sono disponibile per ruoli e collaborazioni da remoto.

## Aria Intelligence Core

**Aria porta un assistente AI dentro un ERP, un CRM o un altro software.** L’operatore gli assegna un obiettivo. Il Core gli consente di consultare dati e fonti autorizzati, coordinare specialisti, creare documenti modificabili e proporre operazioni sui sistemi collegati. Chi usa il software può seguire il lavoro, dare o negare una conferma e ritrovare il risultato in seguito.

**Un caso verificato.** Da un ordine del gestionale, Aria prepara l’invio del riepilogo al cliente e la registrazione dell’attività nel CRM. L’operatore controlla la proposta e decide. Nel collaudo con dati sintetici, la conferma ripetuta ha lasciato una sola email con il PDF e una sola attività CRM. Il risultato si è riaperto dalla cronologia.

**Cosa ho realizzato.** Un runtime che coordina modello, strumenti e lavori in background, un contratto per integrare sistemi aziendali, una chat che mostra avanzamento e fonti, e un registro che conserva conferme, risultati e file. La campagna di collaudo sintetica raccorda 20 famiglie tra capacità operative e controlli.

- [Capacità, architettura e casi collaudati](aria-intelligence-core.md)
- [Proposta standalone per aziende e software house](aria-standalone.md)
- [Demo di valutazione e scenari della chat](demo-aria.md)

![Aria nel gestionale con un confronto da fonti pubbliche, due ricercatori e il Percorso del lavoro](assets/aria-research.png)

*Schermata del collaudo Research. La chat mostra il confronto e le fonti. Il pannello a destra mostra il lavoro dei due ricercatori e i tempi osservati.*

## Veloce

Gestionale per piccole imprese che segue richieste, preventivi, ordini e prenotazioni. L’integrazione WhatsApp Business collega la conversazione con il cliente alla pratica del gestionale, al preventivo e all’eventuale acconto.

Nel collaudo su prodotti, servizi e attività miste, due consegne dello stesso messaggio hanno prodotto una sola pratica e un solo preventivo PDF per profilo. La ripetizione della conferma ha aperto un solo acconto, contabilizzato dopo il riscontro del pagamento simulato.

[Flusso cliente, integrazione WhatsApp e prove](veloce.md) · [Ricevuta del collaudo](prove/veloce.json)

## Linguaggi e tecnologie

**Aria** usa JavaScript su Node.js per il motore e i servizi, TypeScript e React per la chat, SQL per i dati e Python per build e verifiche. **Veloce** usa JavaScript su Node.js, TypeScript e React, SQL con SQLite e Vite per la build.

Le schede riportano lo stack per componente e collegano i risultati ai casi di prova.
