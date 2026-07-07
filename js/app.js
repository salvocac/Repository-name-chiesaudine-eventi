const form = document.getElementById("form-evento");
const listaEventi = document.getElementById("lista-eventi");
const idEventoInput = document.getElementById("evento-id");
const btnAnnulla = document.getElementById("btn-annulla");

async function renderEventi() {
  const eventi = await elencaEventi();
  eventi.sort((a, b) => a.data.localeCompare(b.data));

  listaEventi.innerHTML = "";
  if (eventi.length === 0) {
    listaEventi.innerHTML = "<p class=\"vuoto\">Nessun evento salvato.</p>";
    return;
  }

  eventi.forEach((evento) => {
    const card = document.createElement("article");
    card.className = "evento-card";
    card.innerHTML = `
      ${evento.immagine ? `<img src="${evento.immagine}" alt="${evento.titolo}">` : ""}
      <div class="evento-info">
        <h3>${evento.titolo}</h3>
        <p class="evento-data">${formattaData(evento.data)} - ${evento.ora}</p>
        <p class="evento-luogo">${evento.luogo}</p>
        <p class="evento-descrizione">${evento.descrizione}</p>
        <div class="evento-azioni">
          <button data-azione="modifica" data-id="${evento.id}">Modifica</button>
          <button data-azione="elimina" data-id="${evento.id}">Elimina</button>
        </div>
      </div>
    `;
    listaEventi.appendChild(card);
  });
}

function formattaData(data) {
  const [anno, mese, giorno] = data.split("-");
  return `${giorno}/${mese}/${anno}`;
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const evento = {
    titolo: document.getElementById("titolo").value.trim(),
    data: document.getElementById("data").value,
    ora: document.getElementById("ora").value,
    luogo: document.getElementById("luogo").value.trim(),
    descrizione: document.getElementById("descrizione").value.trim(),
    immagine: document.getElementById("immagine").value.trim()
  };

  const id = idEventoInput.value;
  if (id) {
    evento.id = Number(id);
    await aggiornaEvento(evento);
  } else {
    await aggiungiEvento(evento);
  }

  resetForm();
  await renderEventi();
});

listaEventi.addEventListener("click", async (e) => {
  const bottone = e.target.closest("button");
  if (!bottone) return;

  const id = Number(bottone.dataset.id);
  const azione = bottone.dataset.azione;

  if (azione === "elimina") {
    if (confirm("Eliminare questo evento?")) {
      await eliminaEvento(id);
      await renderEventi();
    }
  } else if (azione === "modifica") {
    const eventi = await elencaEventi();
    const evento = eventi.find((ev) => ev.id === id);
    if (evento) caricaFormPerModifica(evento);
  }
});

function caricaFormPerModifica(evento) {
  idEventoInput.value = evento.id;
  document.getElementById("titolo").value = evento.titolo;
  document.getElementById("data").value = evento.data;
  document.getElementById("ora").value = evento.ora;
  document.getElementById("luogo").value = evento.luogo;
  document.getElementById("descrizione").value = evento.descrizione;
  document.getElementById("immagine").value = evento.immagine;
  document.getElementById("form-titolo").textContent = "Modifica evento";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function resetForm() {
  form.reset();
  idEventoInput.value = "";
  document.getElementById("form-titolo").textContent = "Aggiungi evento";
}

btnAnnulla.addEventListener("click", resetForm);

renderEventi();
