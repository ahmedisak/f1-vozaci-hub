async function prikaziObjave() {
  const url = "https://gffqhqvawcssqfawisvl.supabase.co";
  const key = "sb_publishable_aBL8O2lYDB1DW7MuKdbGwA_obxuevbx";

  const info = document.getElementById("objave-status");
  const lista = document.getElementById("objave-lista");
  lista.replaceChildren();

  try {
    const api = new URL("/rest/v1/posts", url);
    api.searchParams.set("select", "title,body");
    api.searchParams.set("order", "id.desc");

    const odgovor = await fetch(api, {
      headers: { apikey: key }
    });

    if (!odgovor.ok) {
      throw new Error("HTTP " + odgovor.status);
    }

    const objave = await odgovor.json();

    for (const red of objave) {
      const kartica = document.createElement("article");
      const naslov = document.createElement("h3");
      const opis = document.createElement("p");

      naslov.textContent = red.title;
      opis.textContent = red.body;

      kartica.append(naslov, opis);
      lista.append(kartica);
    }

    info.textContent = "Broj objava: " + objave.length;
  } catch (greska) {
    info.textContent = "Greška: " + greska.message;
  }
}

prikaziObjave();
