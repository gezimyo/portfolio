# Flusso · Risultati della conversione

[Torna al progetto Flusso](README.md) · [Torna al portfolio](https://github.com/gezimyo/portfolio#readme)

## Dall’XML al file CBI

Il 30 novembre 2026 ho eseguito il motore di Flusso in locale su un estratto CAMT.053 sintetico. Nell’XML sono presenti un saldo iniziale di **10.000,00 €**, un accredito di **1.840,75 €**, un addebito di **290,25 €** e un saldo finale di **11.550,50 €**. Il motore ha letto i valori dal documento, verificato la quadratura e generato tre file.

- **File di partenza.** L’estratto CAMT.053 contiene i movimenti e i saldi fittizi. [Apri l’XML](prove/estratto-sintetico/estratto-sintetico.xml)
- **Tracciato CBI.** Otto record ASCII di 120 byte ciascuno, chiusi da CRLF, per un totale di 976 byte. [Apri il CBI](prove/estratto-sintetico/movimenti-cbi.txt)
- **Movimenti esportati.** Il CSV permette di confrontare date, importi e riferimenti con il file iniziale. [Apri il CSV](prove/estratto-sintetico/movimenti.csv)
- **Rapporto di controllo.** Il PDF raccoglie i movimenti, i saldi e i controlli contabili. [Apri il PDF](prove/estratto-sintetico/rapporto-controlli.pdf)
- **Riscontro tecnico.** Il JSON riporta versione e impronta del motore, esiti, dimensioni e hash SHA-256 dei file. [Apri il JSON](prove/estratto-sintetico/esito.json)

Per salvare un file da GitHub, aprilo e usa **Download raw file**.

## Verifiche eseguite

Il CBI conserva il segno e l’importo di entrambi i movimenti e il saldo finale. Ripetendo la conversione a parità di input, profilo e metadati, il CBI è risultato identico byte per byte. Alterando il saldo finale di 1,00 €, il motore ha bloccato l’esportazione con l’errore `BALANCE_MISMATCH`.

Nella stessa sessione sono passati **16 test automatici** del motore e dei controlli associati. Coprono, tra gli altri casi, l’esattezza degli importi, i requisiti dei formati, i CSV con colonne personalizzate e il rifiuto dei dati incoerenti. Il CBI di questa prova usa un profilo fittizio. La verifica di importazione su un’installazione Fluentis richiede il profilo effettivo di banca e azienda.

## Anteprima su telefono

La schermata mostra la demo pubblica mentre prepara il CBI preimpostato. [Apri la demo pubblica](https://flusso-fluentis-demo-20261108.plaidspool1.chatgpt.site)

![Flusso su telefono, schermata di conversione in corso](assets/demo-mobile.jpg)

[Torna al progetto Flusso](README.md) · [Torna al portfolio](https://github.com/gezimyo/portfolio#readme)
