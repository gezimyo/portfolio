# Prova Aria nel gestionale Demos

Demos è un gestionale con Aria Intelligence Core integrato. Puoi provare la chat come Ospite con ordini, scorte e documenti sintetici.

[Apri Demos](https://staging-aria.aria-software.com/?source=portfolio) · [Casi da provare](#casi-da-provare) · [Prove e download](#risultati-di-collaudo) · [Torna al portfolio](https://github.com/gezimyo/portfolio#readme)

## Accesso alla chat reale

1. [Apri Demos](https://staging-aria.aria-software.com/?source=portfolio).
2. Seleziona **Parla con Aria** in basso a destra. Per avere più spazio, seleziona **Espandi la chat**.
3. Copia una domanda dalla scaletta in **Scrivi ad Aria…**. Aria sceglie quali strumenti usare in base alla richiesta.

## Casi da provare

Per un primo giro, parti da Copilot e dalla conversazione di seguito. Usa **Nuova chat** per iniziare gli altri casi. Se un servizio è indisponibile, apri la prova collegata alla tappa.

### 1. Copilot · trova un dato nel gestionale

```text
Nel fascicolo dimostrativo EM-D24, quanti attuatori sono richiesti?
Indicami dove trovare questo dato in Demos.
```

Il dato atteso è **24 attuatori**. Apri il link al gestionale, ingrandisci la schermata nella risposta e usa **Mostramelo nella pagina** per raggiungere la sezione citata. Per vedere la guida su un campo preciso, guarda il percorso dell’offerta **OF-DEMO-024**, con 24 pezzi a 480 € e un totale netto di **11.520 €**. [Guida sull’offerta](schermate.md#mostramelo-nella-pagina)

### 2. Chat · segui una conversazione e riaprila

Usa questa domanda nella stessa conversazione.

```text
Riassumi la risposta precedente in una frase per un nuovo collega.
Mantieni il numero e il riferimento alla commessa.
```

Verifica che la risposta conservi **EM-D24** e **24 attuatori**. Dall’**Archivio chat**, riapri la conversazione e ritrova entrambi i turni. Per provare un chiarimento, scrivi «Prima di preparare il riepilogo di EM-D24, chiedimi se mi serve per Produzione o Acquisti». [Chiarimento e cronologia](schermate.md#chiarimenti-durante-il-lavoro) · [Memoria e collaborazione](architettura.md#contesto-memoria-e-collaborazione)

### 3. Research · verifica le fonti

```text
Confronta CSV e JSON per archiviare righe d’ordine. Usa come fonti
RFC 4180 e RFC 8259. Confronta intestazioni, tipi di valore e gestione
delle virgole. Per ciascun formato collega la sezione che hai consultato.
```

Apri le citazioni dalla risposta e controlla che sostengano le affermazioni. Per esempio, verifica come si racchiude tra virgolette un campo CSV contenente una virgola. [Esempio completo con fonti](risultati.md#ricerca-tecnica-con-fonti-consultabili)

### 4. Agent · segui un lavoro con più verifiche

```text
Per EM-D24, verifica separatamente l’ordine cliente, le giacenze dei
supporti e i prerequisiti per avviare la produzione. Usa solo dati
di Demos. Per ciascun punto indica la fonte e quello che resta da verificare.
```

Controlla quali dati vengono dall’ordine e quali dalle voci di magazzino o produzione. Apri **Percorso del lavoro** per vedere le letture registrate. Se Aria delega dei controlli, apri **Agenti del lavoro** e leggi i singoli contributi. [Esempio di delega in parallelo](schermate.md#delega-in-parallelo)

### 5. Allegati · confronta un PDF e un’immagine

Scarica il [piano acquisti PDF](examples/ln-418/piano-acquisti.pdf?raw=true) e la [scheda Atlas PNG](examples/scheda-atlas.png?raw=true), poi allegali nella chat.

```text
Nel PDF LN-418 trova i pezzi richiesti, quelli disponibili al netto
delle riserve e quelli da acquistare. Indica dove li hai letti.
Nella scheda Atlas descrivi la figura colorata e le scritte leggibili.
Tieni separate le osservazioni dei due allegati.
```

Nel PDF verifica **24 richiesti, 11 disponibili e 13 da acquistare**. Nell’immagine cerca il **rettangolo blu** e la scritta **6 campioni da verificare**. [Prova di lettura degli allegati](schermate.md#lettura-di-documenti-e-immagini)

### 6. Dati e documenti · genera un file e ritrovalo

```text
Crea un file CSV scaricabile con le colonne ricevuti, verificati e
rimanenti. Nel laboratorio Atlas ci sono 42 campioni ricevuti e
36 verificati. Calcola i rimanenti e metti i valori in una sola riga.
```

Seleziona **Scarica** sul CSV e salva il file se il browser apre la finestra di salvataggio. Aprilo e controlla **42, 36 e 6**. Riapri il turno dall’Archivio e apri di nuovo il file. Per esplorare formule e versioni, chiedi un Excel con la formula dei rimanenti e poi fai correggere il numero dei verificati a **37**. La nuova versione deve mostrare **5 rimanenti**. [Excel con formule e versioni](schermate.md#excel-con-formule-e-versioni)

Con gli stessi dati puoi chiedere un grafico a barre, un Word modificabile, tre slide PowerPoint o un riepilogo PDF. Apri il file consegnato per controllare i valori. [Grafici e diagrammi](schermate.md#grafici-e-diagrammi) · [Word, Excel, PowerPoint, PDF e ZIP](schermate.md#creazione-e-revisione-di-file)

### 7. Voce e media · ascolta, detta o analizza una clip

Apri una risposta testuale, per esempio il riepilogo della tappa 2. Seleziona **Leggi risposta** e prova i comandi del player. Se il browser ha accesso al microfono, detta «Riassumi in una frase il dato appena verificato» e controlla il testo nel compositore.

Per una prova di lettura multimediale, usa una breve clip di esempio dove puoi verificare di persona una frase e un cambio visibile.

```text
Trascrivi la frase udibile e indica in quale intervallo si sente.
Se il file contiene video, descrivi anche il cambio visibile e cita
il momento che hai esaminato. Indica le parti che restano incerte.
```

Confronta frase e tempi con l’originale. Formati, lettori e strumenti di generazione multimediale dipendono dai servizi attivi. [Riproduttore della chat](schermate.md#ascolto-della-risposta) · [Report video con copertura dichiarata](risultati.md#analisi-di-video-e-audio-con-copertura-dichiarata) · [Funzioni multimediali](funzioni.md#immagini-video-e-voce)

### 8. Codice · controlla un calcolo ripetibile

```text
Per EM-D24 calcola con JavaScript l’imponibile di 24 pezzi
a 480 euro l’uno. Se hai accesso all’esecuzione isolata, esegui
il calcolo e consegna lo script e il risultato JSON.
```

Il risultato atteso è **11.520 €**. Quando la sessione mette a disposizione la sandbox Linux, apri il passaggio di esecuzione nel Percorso del lavoro e confronta il risultato con il JSON consegnato. Per vedere un’esecuzione di collaudo con ricevuta e ripetere il calcolo in autonomia, usa lo script e il risultato originale del caso Atlas. [Ricevuta Linux](schermate.md#ricevuta-di-esecuzione) · [File del caso Atlas](risultati.md#analisi-atlas-con-word-e-sandbox)

### 9. Azioni · esamina una proposta prima di confermare

In una visita nuova, apri **Offerte e preventivi**, seleziona **Prepara offerta** e poi **Conferma offerta** per ottenere l’offerta sintetica **OF-DEMO-024**. Vai in **Ordini clienti**, seleziona **Prepara acquisizione** e poi **Acquisisci ordine**.

Dalla scheda registrata **ORD-DEMO-024**, scegli **Scarica riepilogo PDF** e allega il file alla chat. Se Aria mostra la scheda delle fonti, controlla il nome del PDF selezionato e conferma l’uso del file.

```text
Usa il PDF originale che ho allegato per preparare l’invio dell’ordine
ORD-DEMO-024 a collaudo@demos.example.test e la registrazione nel CRM.
Fammi vedere l’anteprima e chiedimi conferma prima di eseguire.
```

Fermati all’anteprima e verifica l’ordine, l’indirizzo sintetico, il PDF e i dati proposti per l’attività CRM. La prova registrata mostra l’esecuzione con permessi di collaudo, l’email nella casella sintetica e una sola registrazione CRM anche dopo una conferma ripetuta. [Anteprima e conferma](schermate.md#anteprima-e-conferma) · [Email e ricevute](architettura.md#da-un-ordine-alla-ricevuta) · [Regole di automazione](schermate.md#regole-di-un-flusso)

### 10. Controllo del lavoro · verifica avanzamento ed esiti

Durante una nuova ricerca o un’analisi di allegati, apri il **Percorso del lavoro**. Controlla cosa è stato letto, i tempi e il risultato. Se compaiono **Pausa** e **Riprendi**, verifica quali passi ritrovi alla ripresa. Su un altro lavoro ancora in corso usa **Stop** e controlla che lo stato registrato sia **Stop volontario**. [Avanzamento, tempi e Stop](schermate.md#percorso-del-lavoro)

Quando un lavoro termina, apri la notifica se compare e verifica dove ti porta. Per i promemoria chiedi «Prepara un promemoria per rivedere la quantità di EM-D24 domani alle 9. Mostrami l’orario e chiedimi conferma». Se il profilo abilita la proposta, controlla il giorno e l’orario presentati. [Prova del promemoria consegnato](schermate.md#promemoria-personale) · [Pausa, ripresa e permessi](funzioni.md#controllo-del-lavoro-e-delle-autorizzazioni)

## Risultati di collaudo

Le prove pubblicate indicano l’ambiente usato e i risultati osservati per ogni capacità. Per provider intercambiabili, modelli locali, identità dell’host e integrità dei file, consulta anche la scheda tecnica e la ricevuta Core e Host. [Indice delle prove](risultati.md#prove-per-capacità) · [Catalogo completo](funzioni.md) · [Scheda tecnica](architettura.md#verifiche-e-perimetro) · [Ricevuta Core e Host](prove/aria.json)

[Torna al portfolio](https://github.com/gezimyo/portfolio#readme)
