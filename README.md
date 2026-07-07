# Eventi Chiesa

Applicazione web statica per gestire gli eventi della chiesa, senza bisogno di un server o di un database esterno.

## Come funziona il database locale

I dati vengono salvati direttamente nel browser dell'utente usando **IndexedDB**, l'API nativa dei browser moderni per lo storage locale strutturato:

- Non serve installare nulla ne configurare un backend.
- I dati restano sul dispositivo/browser con cui e' stata usata l'app (non sono condivisi tra browser o dispositivi diversi).
- Al primo avvio il database viene creato automaticamente e precaricato con un evento di esempio.
- Aggiunte, modifiche ed eliminazioni sono salvate immediatamente e restano disponibili anche chiudendo e riaprendo la pagina.

La logica del database si trova in `js/db.js` (apertura/creazione del database, CRUD sugli eventi); l'interfaccia e la gestione del form sono in `js/app.js`.

## Come usarla

Basta aprire `index.html` in un browser (doppio click, o con un piccolo server statico tipo `python3 -m http.server`).

## Struttura

```
index.html        pagina principale
css/style.css      stile
js/db.js           accesso a IndexedDB (database locale nel browser)
js/app.js           logica dell'interfaccia (lista, form, modifica, eliminazione)
```
