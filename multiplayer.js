const firebaseConfig = {
  apiKey: "AIzaSyAwCsL7Qem6BJ-yd36FrGhT1g3saE60h-U",
  authDomain: "circlestory.firebaseapp.com",
  databaseURL: "https://circlestory-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "circlestory",
  storageBucket: "circlestory.firebasestorage.app",
  messagingSenderId: "965602423671",
  appId: "1:965602423671:web:8135c2d42534421dfde772"
};
firebase.initializeApp(firebaseConfig);
const db = firebase.database();
let accessoPronto = false;
firebase.auth().onAuthStateChanged(function(utente) {
  accessoPronto = !!utente;
});
firebase.auth().signInAnonymously().catch(function(errore) {
  console.error("Accesso anonimo fallito", errore);
});
let codiceStanza = null;
let mioNome = null;
let sonoHost = false;

function creaStanza() {
      if (!accessoPronto) { alert("Connessione in corso, riprova tra un secondo"); return; }
  mioNome = document.getElementById("nomeGiocatore").value.trim();
  if (!mioNome) { alert("Scrivi il tuo nome"); return; }
  codiceStanza = "CERCHIO-" + Math.floor(1000 + Math.random() * 9000);
  sonoHost = true;
  db.ref("stanze/" + codiceStanza).set({
    host: mioNome,
    scena: "inizio",
    vita: 10,
    xp: 0,
    giocatori: { [mioNome]: true },
    voti: {}
  });
  entraInStanza();
}

function uniscitiStanza() {
  if (!accessoPronto) { alert("Connessione in corso, riprova tra un secondo"); return; }
  mioNome = document.getElementById("nomeGiocatore").value.trim();
  codiceStanza = document.getElementById("codiceStanza").value.trim().toUpperCase();
  if (!mioNome || !codiceStanza) { alert("Scrivi nome e codice stanza"); return; }
  if (!/^CERCHIO-[0-9]{4}$/.test(codiceStanza)) {
    alert("Il codice deve essere tipo CERCHIO-1234");
    codiceStanza = null;
    return;
  }
  db.ref("stanze/" + codiceStanza).once("value", function(snap) {
    if (!snap.exists()) {
      alert("Stanza " + codiceStanza + " non trovata. Controlla il codice.");
      codiceStanza = null;
      return;
    }
    sonoHost = false;
    db.ref("stanze/" + codiceStanza + "/giocatori/" + mioNome).set(true);
    entraInStanza();
  });
}
function entraInStanza() {
  document.getElementById("infoStanza").innerHTML =
    "Stanza: <b>" + codiceStanza + "</b>" + (sonoHost ? " (sei l'host)" : "");
  db.ref("stanze/" + codiceStanza + "/giocatori").on("value", function(snap) {
    const giocatori = snap.val() || {};
    document.getElementById("listaGiocatori").innerHTML =
      "Giocatori: " + Object.keys(giocatori).join(", ");
  });
  db.ref("stanze/" + codiceStanza).on("value", function(snap) {
    const dati = snap.val();
    if (!dati) return;
    const voti = dati.voti || {};
    const elenco = Object.keys(voti).map(function(nome) {
      const scelta = scene[dati.scena] && scene[dati.scena].scelte[voti[nome]];
      return nome + " → " + (scelta ? scelta.testo : "?");
    });
    document.getElementById("listaVoti").innerHTML =
      elenco.length ? "Voti: " + elenco.join(" · ") : "";
          if (!sonoHost && dati.eventoDado && dati.eventoDado.momento > ultimoDadoVisto) {
      ultimoDadoVisto = dati.eventoDado.momento;
      const e = dati.eventoDado;
      document.getElementById("storia").innerHTML =
        "<p style='font-size:64px'>🎲 " + e.dado + "</p>" +
        "<p>" + e.nome + ": totale <b>" + e.totale + "</b> contro CD " + e.cd + "</p>" +
        "<p><b>" + e.esito + "</b></p>" +
        "<p><i>In attesa che l'host continui...</i></p>";
    }
        if (!sonoHost && dati.scena &&
        (dati.scena !== scenaAttuale || dati.vita !== vita || dati.xp !== xp)) {
      vita = dati.vita;
      xp = dati.xp;
      vai(dati.scena);
    }
  });
  if (sonoHost) {
    document.getElementById("pulsanteRisolvi").style.display = "inline-block";
  }
}

function vota(indiceScelta) {
  db.ref("stanze/" + codiceStanza + "/voti/" + mioNome).set(indiceScelta);
}



function sincronizzaStato() {
  if (!codiceStanza || !sonoHost) return;
  db.ref("stanze/" + codiceStanza).update({
    scena: scenaAttuale,
    vita: vita,
    xp: xp,
    voti: {}
  });
}

function risolviVotazione() {
  if (!sonoHost) return;
  db.ref("stanze/" + codiceStanza + "/voti").once("value", function(snap) {
    const voti = snap.val() || {};
    const conteggio = {};
    Object.values(voti).forEach(function(v) {
      conteggio[v] = (conteggio[v] || 0) + 1;
    });
        if (Object.keys(conteggio).length === 0) { alert("Nessun voto ancora"); return; }
    const massimo = Math.max.apply(null, Object.values(conteggio));
    const candidati = Object.keys(conteggio).filter(function(k) {
      return conteggio[k] === massimo;
    });
    if (candidati.length > 1) {
      db.ref("stanze/" + codiceStanza + "/voti").set(null);
      alert("Pareggio! I voti sono stati azzerati, votate di nuovo.");
      return;
    }
    const vincitore = Number(candidati[0]);
    const scelta = scene[scenaAttuale].scelte[vincitore];
    if (scelta.prova) {
      tiraProva(scelta);
    } else {
      vai(scelta.vaiA, vincitore);
    }
  });
}
let ultimoDadoVisto = 0;
