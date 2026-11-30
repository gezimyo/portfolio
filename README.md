# Gezim Vrioni | Portfolio di sviluppo software

Realizzo software per processi aziendali. Questi due progetti mostrano il mio lavoro su architettura, integrazioni, interfacce operative e collaudo dei flussi completi. Sono disponibile per ruoli e collaborazioni da remoto.

## Aria Intelligence Core

Motore installabile per portare assistenti AI dentro software aziendali. L'host, per esempio un gestionale o un CRM, fornisce identità, dati e permessi. Aria esegue il lavoro attraverso strumenti autorizzati e conserva gli esiti. Un operatore può verificare che cosa è stato eseguito, aprire il file consegnato e recuperare un lavoro dopo un'interruzione.

**Esempio verificato.** Due integrazioni elaborano lo stesso CSV, delegano una verifica e consegnano un Word modificabile con la stessa impronta SHA-256. Dopo la riapertura del journal si rilegge il file senza ripetere il lavoro. Una conferma ripetuta produce una sola scrittura.

[Architettura e casi di prova](aria-intelligence-core.md) · [Ricevuta dell'esecuzione](prove/aria.json) · [Scarica il Word generato](examples/incassi.docx?raw=true)

## Veloce

Gestionale per attività di prodotti, servizi e ristorazione, collegato a WhatsApp. Da una conversazione il personale può ritrovare la richiesta, seguire un preventivo o un ordine e gestire prenotazioni e assistenza nel pannello.

**Esempio verificato.** Una richiesta WhatsApp diventa un solo preventivo PDF anche quando il webhook arriva due volte. La conferma apre un solo acconto e il saldo cambia dopo il riscontro del pagamento simulato. Lo stesso flusso è stato verificato per tre profili di attività.

[Flusso cliente e scelte tecniche](veloce.md) · [Ricevuta dell'esecuzione](prove/veloce.json)

## Verifica locale

Dopo aver scaricato il repository, esegui con Node.js 24.

~~~sh
node --test prove/portfolio.test.mjs
~~~

Il comando verifica integrità dei file e coerenza delle ricevute con i risultati dichiarati. Le schede riportano i test eseguiti sui prodotti, la revisione collaudata e i dati sintetici usati.
