let vita = 10;
let xp = 0;
let scenaAttuale = null;

function vai(nomeScena, indiceScelta) {
  if (scenaAttuale !== null && indiceScelta !== undefined) {
    const sceltaFatta = scene[scenaAttuale].scelte[indiceScelta];
    vita += sceltaFatta.vita || 0;
    xp += sceltaFatta.xp || 0;
  }
  scenaAttuale = nomeScena;
  document.getElementById("stato").innerHTML = "❤️ Vita: " + vita + " &nbsp; ⭐ XP: " + xp;

  const scena = scene[nomeScena];
  let html = "<p>" + scena.testo + "</p>";
  scena.scelte.forEach(function(scelta, i) {
    html += `<button onclick="scegli(${i})">${scelta.testo}</button>`;
  });

  const box = document.getElementById("storia");
  box.innerHTML = html;
  box.classList.remove("anima");
  void box.offsetWidth;
  box.classList.add("anima");
    animaPalco(scena.animazione);
  if (typeof sincronizzaStato === "function") sincronizzaStato();
}
function scegli(indiceScelta) {
      if (codiceStanza) { vota(indiceScelta); return; }
  const scelta = scene[scenaAttuale].scelte[indiceScelta];
  if (!scelta.prova) {
    vai(scelta.vaiA, indiceScelta);
    return;
  }
  tiraProva(scelta);
}

function tiraProva(scelta) {
  const prova = scelta.prova;
  let giri = 0;
  const box = document.getElementById("storia");
  const intervallo = setInterval(function() {
    const faccia = Math.floor(Math.random() * 20) + 1;
    box.innerHTML = "<p style='font-size:64px'>🎲 " + faccia + "</p><p>" + prova.nome + " (CD " + prova.cd + ")</p>";
    giri++;
    if (giri < 12) return;
    clearInterval(intervallo);
    const dado = Math.floor(Math.random() * 20) + 1;
    const totale = dado + prova.bonus;
    const riuscito = dado === 20 || (dado !== 1 && totale >= prova.cd);
    const destinazione = riuscito ? prova.successo : prova.fallimento;
        if (!riuscito && prova.vitaFallimento) {
      vita += prova.vitaFallimento;
      document.getElementById("stato").innerHTML = "❤️ Vita: " + vita + " &nbsp; ⭐ XP: " + xp;
    }
    let esito = "";
    if (dado === 20) esito = "🌟 20 NATURALE! Successo critico!";
    else if (dado === 1) esito = "💀 1 NATURALE! Disastro!";
    else esito = riuscito ? "✅ Prova superata!" : "❌ Prova fallita!";
        if (codiceStanza && sonoHost) {
      db.ref("stanze/" + codiceStanza + "/eventoDado").set({
        dado: dado,
        totale: totale,
        cd: prova.cd,
        nome: prova.nome,
        esito: esito,
        momento: Date.now()
      });
    }
    box.innerHTML =
      "<p style='font-size:64px'>🎲 " + dado + "</p>" +
      "<p>" + prova.nome + ": " + dado + " + " + prova.bonus + " = <b>" + totale + "</b> contro CD " + prova.cd + "</p>" +
      "<p><b>" + esito + "</b></p>" +
      `<button onclick="vai('${destinazione}')">Continua</button>`;
  }, 80);
}
function ricomincia() {
      if (codiceStanza && !sonoHost) {
    alert("Solo l'host può ricominciare la partita.");
    return;
  }
  if (codiceStanza && sonoHost) {
    db.ref("stanze/" + codiceStanza).update({ voti: null, eventoDado: null });
  }
  vita = 10;
  xp = 0;
  scenaAttuale = null;
  localStorage.removeItem("circleStory");
  document.getElementById("stato").innerHTML = "❤️ Vita: 10 &nbsp; ⭐ XP: 0";
    if (codiceStanza && sonoHost) {
    vai("inizio");
    return;
  }
  document.getElementById("storia").innerHTML =
    "<p>Tre eroi. Un nemico. Una storia che solo voi conoscete.</p>" +
    "<button onclick=\"vai('inizio')\">Inizia avventura</button>";
}
function animaPalco(nome) {
  const attori = {
    "toro-trema": ["attore-toro", "trema"],
    "magocaz-salta": ["attore-magocaz", "salta"],
    "itachi-salta": ["attore-itachi", "salta"]
  };
  if (!attori[nome]) return;
  const elemento = document.getElementById(attori[nome][0]);
  const classe = attori[nome][1];
  elemento.classList.remove(classe);
  void elemento.offsetWidth;
  elemento.classList.add(classe);
}