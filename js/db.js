const DB_NAME = "ChiesaEventiDB";
const DB_VERSION = 1;
const STORE_NAME = "eventi";

const EVENTI_INIZIALI = [
  {
    titolo: "Culto Domenicale",
    data: "2026-06-21",
    ora: "10:00",
    luogo: "Chiesa Cristiana Evangelica Friulana",
    descrizione: "Culto di adorazione e predicazione",
    immagine: ""
  }
];

function apriDatabase() {
  return new Promise((resolve, reject) => {
    const richiesta = indexedDB.open(DB_NAME, DB_VERSION);

    richiesta.onupgradeneeded = (evento) => {
      const db = evento.target.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, {
          keyPath: "id",
          autoIncrement: true
        });
        store.createIndex("data", "data", { unique: false });
        EVENTI_INIZIALI.forEach((e) => store.add(e));
      }
    };

    richiesta.onsuccess = (evento) => resolve(evento.target.result);
    richiesta.onerror = (evento) => reject(evento.target.error);
  });
}

async function getStore(modalita) {
  const db = await apriDatabase();
  const transazione = db.transaction(STORE_NAME, modalita);
  return transazione.objectStore(STORE_NAME);
}

async function elencaEventi() {
  const store = await getStore("readonly");
  return new Promise((resolve, reject) => {
    const richiesta = store.getAll();
    richiesta.onsuccess = () => resolve(richiesta.result);
    richiesta.onerror = () => reject(richiesta.error);
  });
}

async function aggiungiEvento(evento) {
  const store = await getStore("readwrite");
  return new Promise((resolve, reject) => {
    const richiesta = store.add(evento);
    richiesta.onsuccess = () => resolve(richiesta.result);
    richiesta.onerror = () => reject(richiesta.error);
  });
}

async function aggiornaEvento(evento) {
  const store = await getStore("readwrite");
  return new Promise((resolve, reject) => {
    const richiesta = store.put(evento);
    richiesta.onsuccess = () => resolve(richiesta.result);
    richiesta.onerror = () => reject(richiesta.error);
  });
}

async function eliminaEvento(id) {
  const store = await getStore("readwrite");
  return new Promise((resolve, reject) => {
    const richiesta = store.delete(id);
    richiesta.onsuccess = () => resolve();
    richiesta.onerror = () => reject(richiesta.error);
  });
}
