const scene = {
  inizio: {
    testo: "La notte cala sul Cerchio. Una voce lontana pronuncia i vostri nomi dal bosco...",
    scelte: [
      { testo: "🌲 Seguite la voce", vaiA: "bosco" },
      { testo: "⚔️ Restate e preparate le armi", vaiA: "campo", xp: 1 }
    ]
  },
  bosco: {
    testo: "Nel bosco trovate impronte enormi e una lanterna ancora accesa. Qualcuno è passato da poco.",
    scelte: [
      { testo: "🔦 Itachi segue le impronte", vaiA: "impronte", xp: 2 },
         { testo: "🧙 MagoCaz lancia un incantesimo 🎲", prova: { nome: "Intelligenza di MagoCaz", bonus: 4, cd: 13, successo: "incantesimoBene", fallimento: "incantesimo", vitaFallimento: -2 } },
    ]
  },
  campo: {
    testo: "Preparate le armi in silenzio. Toro affila la sua ascia. Siete pronti, ma la voce si allontana...",
    scelte: [
      { testo: "🏃 Correte nel bosco", vaiA: "bosco" },
      { testo: "🔥 Accendete un fuoco e aspettate", vaiA: "fuoco", vita: 2 }
    ]
  },
  impronte: {
    testo: "Le impronte portano a un bivio. A sinistra una strada luminosa, a destra un sentiero buio pieno di rovi. Toro guarda il sentiero buio, sorride e dice: «Fidatevi di me.»",
    scelte: [
            { testo: "🐂 Fidarsi di Toro 🎲", prova: { nome: "Destrezza del gruppo", bonus: 2, cd: 12, successo: "fidarsiBene", fallimento: "fidarsi", vitaFallimento: -3} },
      { testo: "🌞 Prendere la strada luminosa", vaiA: "luminosa", xp: 2 }
    ]
  },
  fidarsiBene: {
    testo: "Incredibile: la scorciatoia di Toro era davvero una scorciatoia. Arrivate alla porta in metà tempo, senza un graffio. Toro, gonfio d'orgoglio: «Fidatevi di me, ve l'avevo detto.» Non diteglielo mai più.",
    scelte: [
      { testo: "🚪 Arrivate alla porta di pietra", vaiA: "porta", xp: 2 }
    ]
  },
  fidarsi: {
    testo: "Ovviamente era la strada sbagliata. Rovi, fango e qualcosa che vi ha morso. Toro: «Era una scorciatoia.» -3 Vita.",
    scelte: [
      { testo: "🚪 Arrivate comunque alla porta di pietra", vaiA: "porta" }
    ]
  },
  luminosa: {
    testo: "Strada tranquilla, niente mostri. Toro borbotta che la sua era più avventurosa. +2 XP.",
    scelte: [
      { testo: "🚪 Arrivate alla porta di pietra", vaiA: "porta" }
    ]
  },
    porta: {
    testo: "Davanti a voi, una porta di pietra con un cerchio inciso. Tre simboli: un'ombra, un toro e una stella. Una voce di pietra dice: «Tre parole vi apriranno. La prima: MURA___» Toro sorride già.",
    animazione: "toro-trema",
    scelte: [
      { testo: "🧱 Muratore", vaiA: "enigmaSbagliato", vita: -1 },
      { testo: "🐂 Muratoro", vaiA: "enigma2", xp: 2 },
      { testo: "🏰 Muraglia", vaiA: "enigmaSbagliato", vita: -1 }
    ]
  },
  enigmaSbagliato: {
    testo: "La porta trema. «Parola sbagliata.» Una pietra vi cade in testa. -1 Vita. Toro: «Ve l'avevo detto io.»",
    scelte: [
      { testo: "↩️ Riprova l'enigma", vaiA: "porta" }
    ]
  },
  enigma2: {
    testo: "Il simbolo del toro si illumina. «Seconda parola. Chi attraversa la porta?» Itachi fa un passo avanti: «Vi carrio io, vado da solo.»",
    animazione: "itachi-salta",
    scelte: [
      { testo: "🥷 Itachi da solo, vi carria lui", vaiA: "enigma2Sbagliato", vita: -2 },
      { testo: "⭕ Tutti insieme, è un Cerchio", vaiA: "enigma3", xp: 2 }
    ]
  },
  enigma2Sbagliato: {
    testo: "Itachi parte da solo, scatta una trappola e torna indietro tutto bruciacchiato. «...Vi carrio dopo.» -2 Vita.",
    scelte: [
      { testo: "↩️ Riprova", vaiA: "enigma2" }
    ]
  },
   enigma3: {
    testo: "Il simbolo dell'ombra si illumina. «Ultima parola. Pronunciate la parola magica.» Tutti guardano MagoCaz. Lui si gratta la barba: «La parola magica... certo... iniziava con VENTI...» Toro si illumina: «VENTILATORO!»",
    animazione: "magocaz-salta",
    scelte: [
      { testo: "🐂 Ventilatoro, fidatevi di Toro", vaiA: "enigma3Sbagliato", vita: -1 },
      { testo: "🌬️ Ventus, la parola antica del vento", vaiA: "portaAperta", xp: 3 },
      { testo: "🍹 Ventuno, come il gioco di carte", vaiA: "enigma3Sbagliato", vita: -1 }
    ]
  },
  enigma3Sbagliato: {
    testo: "La porta sospira. Letteralmente, una folata vi spettina tutti. MagoCaz: «VENTI... VENTI... ce l'ho sulla punta della lingua...» -1 Vita.",
    scelte: [
      { testo: "↩️ Riprova", vaiA: "enigma3" }
    ]
  },
  portaAperta: {
    testo: "Il cerchio si illumina tutto. La porta di pietra si apre lenta, un passo alla volta. Oltre, una luce e qualcosa che luccica... Toro ha già gli occhi a cuore: c'è da lootare.",
    scelte: [
            { testo: "✨ Entrate nella porta", vaiA: "loot" }
    ]
  },
    loot: {
    testo: "Oltre la porta, una sala piena di casse, barili e roba luccicante. Toro è già dentro una cassa fino alla vita. «Un attimo, controllo tutto.» Passano dieci minuti. Venti. Toro sta lootando anche le ragnatele.",
    animazione: "toro-trema",
    scelte: [
      { testo: "⏳ Aspettarlo, magari trova qualcosa di utile", vaiA: "lootAspetta", xp: 1 },
      { testo: "🥷 Itachi va avanti da solo a esplorare", vaiA: "lootItachi", vita: -2 },
      { testo: "🧙 MagoCaz prova a ricordarsi la mappa", vaiA: "lootMago", xp: 2 }
    ]
  },
  lootAspetta: {
    testo: "Dopo un'eternità Toro emerge trionfante con... una chiave arrugginita e tre cucchiai. «La chiave è importante, fidatevi di me.» Per una volta, potrebbe avere ragione.",
    scelte: [
      { testo: "🔑 Prendete la chiave e proseguite", vaiA: "oggetto" }
    ]
  },
  lootItachi: {
    testo: "Itachi sparisce nel buio. Rumori di trappola. Itachi riappare con le frecce piantate nello scudo. «Vi carrio io... dopo che mi curo.» -2 Vita.",
    scelte: [
      { testo: "↩️ Tornate da Toro", vaiA: "loot" }
    ]
  },
  lootMago: {
    testo: "MagoCaz chiude gli occhi: «Questa sala... la conosco... c'era un passaggio segreto dietro... dietro...» Si addormenta in piedi per tre secondi, poi: «DIETRO LA CASCATA!» Non c'è nessuna cascata. Però dietro un barile c'è davvero una leva.",
    animazione: "magocaz-salta",
    scelte: [
      { testo: "🎚️ Tirate la leva", vaiA: "oggetto", xp: 1 }
    ]
  },
    oggetto: {
    testo: "La sala si apre su una stanza rotonda. Al centro, su un piedistallo di pietra, galleggia un libro nero con un cerchio inciso sulla copertina. Tre foglie sul cerchio. Una quarta foglia, a metà, sta nascendo. Il Grimorio del Cerchio.",
    scelte: [
      { testo: "🥷 Itachi lo afferra subito, vi carria lui", vaiA: "grimorioItachi", vita: -3 },
      { testo: "🧙 MagoCaz legge le rune intorno", vaiA: "grimorioMago", xp: 2 },
      { testo: "🐂 Toro controlla se sotto c'è altro loot", vaiA: "grimorioToro", xp: 1 }
    ]
  },
  grimorioItachi: {
    testo: "Itachi afferra il grimorio. Il libro si apre da solo, le pagine urlano, un'onda nera lo sbatte contro il muro. «...Ok. Non si afferra.» -3 Vita. Ma il grimorio ora è aperto.",
    animazione: "itachi-salta",
    scelte: [
      { testo: "📖 Guardate le pagine", vaiA: "demone" }
    ]
  },
  grimorioMago: {
    testo: "MagoCaz legge piano, un passo alla volta: «Chi apre il Cerchio... chiama chi lo ha chiuso.» Si ferma. «Aspettate, questa la conosco. È una cosa brutta.»",
    animazione: "magocaz-salta",
    scelte: [
      { testo: "📖 Il grimorio si apre da solo", vaiA: "demone" }
    ]
  },
  grimorioToro: {
    testo: "Toro sposta il piedistallo cercando loot sotto. Niente loot. Però trova incisa una frase: «La quarta foglia è la sfortuna.» Toro: «Quattro foglie, quadrifoglio, fortuna. Fidatemi.» Non è così.",
    animazione: "toro-trema",
    scelte: [
      { testo: "📖 Il grimorio si apre da solo", vaiA: "demone" }
    ]
  },
  demoneChi: {
    testo: "La voce ride. «CHI SONO? IO VI CONOSCO DA PRIMA DEL CERCHIO.» Le pagine mostrano disegni di voi tre. «ITACHI, CHE VUOLE CARRIARVI TUTTI. TORO, CHE DICE FIDATEVI DI ME. MAGOCAZ, CHE DIMENTICA TUTTO... TRANNE L'IMPORTANTE.»",
    scelte: [
      { testo: "😨 «Come fai a saperlo?»", vaiA: "demonePatto" },
      { testo: "🐂 Toro: «Fidatevi di me, è un trucco»", vaiA: "demonePatto", xp: 1 }
    ]
  },
  demoneScappa: {
    testo: "Chiudete il grimorio e correte. La voce vi segue, divertita, da dentro il libro chiuso: «SCAPPATE PURE. TANTO SO DOVE ANDATE. CI SIETE GIÀ STATI.» Vi fermate. Quella frase non vi piace per niente.",
    scelte: [
      { testo: "📖 Riaprite il grimorio", vaiA: "demoneChi" }
    ]
  },
  demonePatto: {
    testo: "«FACCIAMO UN PATTO» dice il demone. «IO VI DO IL POTERE DEL GRIMORIO. VOI MI DATE... UNA COSA SOLA. LA COSA CHE AVETE PERSO E NON AVETE MAI RITROVATO.» Silenzio. Voi tre vi guardate. Sapete esattamente di cosa parla.",
        scelte: [
      { testo: "🤝 Accettate il patto", vaiA: "pattoSi" },
      { testo: "🚫 Rifiutate", vaiA: "pattoNo" },
      { testo: "❓ «Cosa abbiamo perso?»", vaiA: "pattoCosa" }
    ]
  },
    pattoCosa: {
    testo: "Kuro ride piano. «LA CHIAVE. QUELLA VERA. NON QUELLA RUGGINE CHE TORO SI È MESSO IN TASCA LOOTANDO.» Toro si fruga in tasca, colpevole. «QUELLA CHE AVETE PERSO TUTTI E TRE. INSIEME. E NESSUNO DI VOI RICORDA DOVE.»",
    animazione: "toro-trema",
    scelte: [
      { testo: "🤝 «Va bene, patto»", vaiA: "pattoSi" },
      { testo: "🚫 «Non ci fidiamo»", vaiA: "pattoNo" }
    ]
  },
  pattoSi: {
    testo: "«AFFARE FATTO» dice Kuro. Il grimorio si illumina, la quarta foglia si completa e diventa nera. Nelle vostre mani compaiono tre segni uguali: un cerchio. «ORA AVETE IL MIO POTERE. E IO HO UNA PROMESSA. TROVATE LA CHIAVE.»",
    scelte: [
      { testo: "🔥 Capitolo 2: Cercare la chiave", vaiA: "capitolo2", xp: 5 }
    ]
  },
  pattoNo: {
    testo: "«NO?» Kuro sorride più largo. «CHE CARINI. ALLORA VE LA PRENDO LO STESSO, UN PEZZO ALLA VOLTA. PARTIAMO DAI RICORDI.» MagoCaz si tocca la testa: «Aspettate... io mi stavo dimenticando qualcosa...» Non è una novità. Ma questa volta fa paura.",
    animazione: "magocaz-salta",
    scelte: [
      { testo: "🔥 Capitolo 2: Cercare la chiave prima di Kuro", vaiA: "capitolo2", xp: 5 }
    ]
  },
    demone: {
    testo: "Le pagine si sfogliano da sole e si fermano su un disegno: corna, ali nere, un sorriso troppo largo. Una voce esce dal libro, allegra e terribile: «OH. FINALMENTE QUALCUNO HA APERTO. E SIETE IN TRE, CHE CARINI.»",
    scelte: [
      { testo: "⚔️ «Chi sei?»", vaiA: "demoneChi" },
  { testo: "🏃 Chiudete il libro e scappate", vaiA: "demoneScappa" }
]
  },
  incantesimo: {
    testo: "L'incantesimo esplode in faccia a MagoCaz. Classico. Ma nella luce vedete la porta di pietra!",
    scelte: [
      { testo: "🚪 Andate alla porta", vaiA: "porta" }
          ]
  },
        incantesimoBene: {
    testo: "MagoCaz pronuncia la parola giusta al primo colpo. Miracolo. Una luce dorata rivela la porta di pietra tra gli alberi e, per un attimo, anche un simbolo che nessuno aveva visto: un cerchio con una chiave dentro. MagoCaz: «Visto? Un passo alla volta.»",
    animazione: "magocaz-salta",
    scelte: [
      { testo: "🚪 Andate alla porta", vaiA: "porta", xp: 2 }
  
    ]
  },
    capitolo2: {
    testo: "Capitolo 2: La chiave. Tornate dove tutto è iniziato: la taverna del Cerchio Storto. Lallo, il locandiere, vi guarda da dietro il bancone e sospira: «Voi tre. L'ultima volta avete bevuto per tre giorni e avete scommesso una chiave. E l'avete persa.»",
    scelte: [
      { testo: "🍺 «Chi l'ha vinta, Lallo?»", vaiA: "lalloChi" },
      { testo: "🐂 Toro: «Rivincita. Fidatemi»", vaiA: "gara" }
    ]
  },
  lalloChi: {
    testo: "Lallo tira fuori un registro unto. «Gara di bevute, finale: voi tre contro un forestiero col cappuccio. Lui ha bevuto dodici boccali e ha firmato così.» Sul registro, invece di un nome, c'è disegnato un cerchio. MagoCaz impallidisce: «Io... quel cerchio l'ho già visto.»",
    animazione: "magocaz-salta",
    scelte: [
      { testo: "🍺 «Rivincita, Lallo. Se vinciamo ci dici tutto»", vaiA: "gara" },
      { testo: "📖 Mostrate il grimorio a Lallo", vaiA: "lalloGrimorio" }
    ]
  },
  lalloGrimorio: {
    testo: "Appena Lallo vede il grimorio, fa un passo indietro e si fa il segno del cerchio. «Quel libro era del forestiero. Lo ha lasciato qui quella notte, dicendo: torneranno a prenderlo.» Vi guarda: «E infatti eccovi.»",
    scelte: [
      { testo: "🍺 «Rivincita. Ora»", vaiA: "gara" }
    ]
  },
  gara: {
    testo: "Lallo allinea i boccali e si rimbocca le maniche. «Regole di sempre: chi crolla, perde. Chi vince, parla.» La taverna intera fa cerchio intorno a voi. Chi beve per il gruppo?",
    scelte: [
      { testo: "🐂 Toro, Costituzione da tank 🎲", prova: { nome: "Costituzione di Toro", bonus: 5, cd: 14, successo: "garaVinta", fallimento: "garaPersa", vitaFallimento: -2 } },
      { testo: "🥷 Itachi, vi carria anche a bere 🎲", prova: { nome: "Costituzione di Itachi", bonus: 2, cd: 14, successo: "garaVinta", fallimento: "garaPersa", vitaFallimento: -2 } },
      { testo: "🧙 MagoCaz, 100 anni di esperienza 🎲", prova: { nome: "Costituzione di MagoCaz", bonus: -1, cd: 14, successo: "garaVinta", fallimento: "garaPersa", vitaFallimento: -3 } }
    ]
  },
  garaVinta: {
    testo: "Lallo crolla sul bancone ridendo. «Ok... ok. Il forestiero non ha tenuto la chiave. L'ha data in custodia a una persona in città, dicendo che solo voi tre insieme potevate riprenderla.» Si addormenta. Ma sul registro, sotto il cerchio, c'è un indirizzo.",
    scelte: [
      { testo: "🏙️ Andate a quell'indirizzo", vaiA: "nikita", xp: 5 }
    ]
  },
  garaPersa: {
    testo: "Crollate. Di nuovo. Vi svegliate all'alba sotto il tavolo, con Lallo che vi versa acqua in faccia: «Come quella notte. Identici.» Ma mentre dormivate, MagoCaz ha parlato nel sonno. Ha detto un nome e un indirizzo. Lui non se lo ricorda. Voi sì.",
    animazione: "magocaz-salta",
    scelte: [
      { testo: "🏙️ Andate a quell'indirizzo", vaiA: "nikita", xp: 3 }
    ]
  },
  nikita: {
  testo: "L'indirizzo è un vicolo dietro il mercato. E lì, seduto su una cassa a mangiare una mela, c'è Nikita. Vi vede, sorride, tira fuori la chiave e la fa dondolare: «Questa? No. Questa è mia ora. L'ho vinta io.» Poi si alza. È grassottello. Non è un atleta. Ma parte a correre lo stesso.",
  scelte: [
    { testo: "🥷 Itachi lo insegue sui tetti 🎲", prova: { nome: "Destrezza di Itachi", bonus: 4, cd: 13, successo: "nikitaPreso", fallimento: "nikitaScappa", vitaFallimento: -2 } },
    { testo: "🐂 Toro lo carica di petto 🎲", prova: { nome: "Forza di Toro", bonus: 4, cd: 15, successo: "nikitaPreso", fallimento: "nikitaScappa", vitaFallimento: -2 } },
    { testo: "🧙 MagoCaz gli lancia un incantesimo 🎲", prova: { nome: "Intelligenza di MagoCaz", bonus: 4, cd: 12, successo: "nikitaPreso", fallimento: "nikitaScappa", vitaFallimento: -1 } }
  ]
},
nikitaPreso: {
  testo: "Nikita inciampa sui suoi stessi piedi, rotola in un mucchio di sacchi e resta incastrato. «Ok ok ok! La chiave è vostra! Però ascoltatemi: io non l'ho vinta quella notte. Me l'ha data il forestiero, pagandomi. E mi ha detto una cosa: se tornano in tre, scappa. Se tornano in due...» Si ferma. «...se tornano in due, è già troppo tardi.»",
  scelte: [
    { testo: "🔑 Prendete la chiave", vaiA: "chiavePresa", xp: 5 }
  ]
},
nikitaScappa: {
  testo: "Nikita, contro ogni legge della fisica, vi semina. Ma è abbastanza stupido da lasciare una scia: mela morsicata, una scarpa, e alla fine un biglietto caduto dalla tasca con scritto, in russo storto: «NASCONDIGLIO SEGRETO - NON DIRE A NESSUNO» con l'indirizzo sotto.",
  scelte: [
    { testo: "🕵️ Andate al nascondiglio segreto", vaiA: "nikitaPreso", xp: 2 }
  ]
},
chiavePresa: {
  testo: "La chiave è fredda, pesante, con un cerchio inciso sulla testa. Appena la toccate tutti e tre, il grimorio si apre da solo all'ultima pagina. C'è disegnata una porta. E sotto, una frase: «La chiave non apre la porta. La chiave decide chi la attraversa.»",
  scelte: [
    { testo: "🚪 Capitolo 3: La porta", vaiA: "inizio" }
  ]
},
  fuoco: {
    testo: "Intorno al fuoco, una figura incappucciata si avvicina. Non sapete se è amica o nemica...",
    scelte: [
      { testo: "↩️ Ricomincia", vaiA: "inizio" }
    ]
  }
};