const godinaSelect = document.getElementById("godina-select");
const pretragaInput = document.getElementById("pretraga-vozaca");
const sezonaRezime = document.getElementById("sezona-rezime");
const vozaciGrid = document.getElementById("vozaci-grid");
const sampioniLista = document.getElementById("sampioni-lista");

function popuniGodine() {
  const sezone = getSezone();
  godinaSelect.replaceChildren();

  for (const s of sezone) {
    const opcija = document.createElement("option");
    opcija.value = String(s.godina);
    opcija.textContent = `Sezona ${s.godina}`;
    godinaSelect.append(opcija);
  }
}

function prikaziSezonu() {
  const sezone = getSezone();
  const odabranaGodina = Number(godinaSelect.value);
  const upit = pretragaInput.value.trim().toLowerCase();

  const sezona = sezone.find((s) => s.godina === odabranaGodina) || sezone[0];
  vozaciGrid.replaceChildren();

  if (!sezona) {
    sezonaRezime.textContent = "Nema dostupnih sezona.";
    return;
  }

  const filtrirani = sezona.vozaci.filter((v) => {
    if (!upit) return true;
    return (
      v.ime.toLowerCase().includes(upit) ||
      v.tim.toLowerCase().includes(upit) ||
      v.drzava.toLowerCase().includes(upit)
    );
  });

  sezonaRezime.textContent = `Sezona ${sezona.godina} • Šampion: ${sezona.sampion} • Prikazano vozača: ${filtrirani.length}`;

  if (filtrirani.length === 0) {
    const prazno = document.createElement("p");
    prazno.className = "muted";
    prazno.textContent = "Nema vozača koji odgovaraju pretrazi.";
    vozaciGrid.append(prazno);
    return;
  }

  for (const v of filtrirani) {
    const kartica = document.createElement("article");
    kartica.className = "driver-card";

    const ime = document.createElement("h3");
    ime.textContent = v.ime;

    const tim = document.createElement("p");
    tim.className = "muted";
    tim.textContent = `${v.tim} • ${v.drzava}`;

    kartica.append(ime, tim);

    if (v.sampionGodine) {
      const oznaka = document.createElement("span");
      oznaka.className = "badge";
      oznaka.textContent = "Šampion sezone";
      kartica.append(oznaka);
    }

    vozaciGrid.append(kartica);
  }
}

function prikaziSampione() {
  const sampioni = getSampioni();
  sampioniLista.replaceChildren();

  for (const s of sampioni) {
    const kartica = document.createElement("article");

    const naslov = document.createElement("h3");
    naslov.textContent = s.ime;

    const oznaka = document.createElement("span");
    oznaka.className = "badge";
    oznaka.textContent = `${s.titule}x prvak`;

    const prica = document.createElement("p");
    prica.textContent = s.prica;

    kartica.append(naslov, oznaka, prica);
    sampioniLista.append(kartica);
  }
}

godinaSelect.addEventListener("change", prikaziSezonu);
pretragaInput.addEventListener("input", prikaziSezonu);

popuniGodine();
prikaziSezonu();
prikaziSampione();
