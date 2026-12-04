/* ============================================================================
   GOLDING EVENTI — UNICA FONTE DI VERITÀ
   ----------------------------------------------------------------------------
   Modifica SOLO questo file per aggiornare il sito: contatti, orari, proposte,
   gallery, social. Non serve toccare HTML, CSS o JS.

   >> DA SOSTITUIRE SUBITO (segnati con "SOSTITUIRE"):
      - CONTACT.phoneDisplay  e  CONTACT.whatsapp   (stesso numero)
      - SOCIAL.instagram / SOCIAL.facebook
      - CONTACT.geo (lat/lng esatti dalla scheda Google)
      - HOURS.office (orari reali ufficio/visite)
   Tutto il resto è pronto. Le voci con VERIFICARE sono ipotesi plausibili.
   ========================================================================== */

const DATA = {

  /* --- BRAND ------------------------------------------------------------- */
  brand: {
    name: "Golding",
    full: "Golding Eventi",
    tagline: "Ville & Ricevimenti",
    // frase guida (hero)
    hook: "La magia del bordo piscina, sotto le luci della sera.",
    group: "Gruppo Crispino",
    foundedNote: "Dal 1996 nel ricevimento di lusso in Campania",
  },

  /* --- CONTATTI ---------------------------------------------------------- */
  contact: {
    // SOSTITUIRE con il numero reale. phoneDisplay = come appare,
    // whatsapp = SOLO cifre con prefisso internazionale, senza + né spazi.
    phoneDisplay: "+39 000 000 0000",   // SOSTITUIRE
    whatsapp: "390000000000",           // SOSTITUIRE (stesso numero, formato wa.me)

    email: "info@goldingeventi.it",     // VERIFICARE
    address: "Via Appia Sud Km 18.350",
    city: "Sant'Antimo",
    province: "NA",
    cap: "80029",                       // VERIFICARE
    areaNote: "al confine con Aversa (CE)",

    // Coordinate indicative di Sant'Antimo — SOSTITUIRE con quelle esatte
    geo: { lat: 40.9430, lng: 14.2350 }, // VERIFICARE

    // Query usata per la mappa Google (keyless embed). Lascia così o affina.
    mapQuery: "Golding Eventi, Via Appia Sud, Sant'Antimo NA",
  },

  /* --- SOCIAL (lascia vuoto "" per nascondere l'icona) ------------------- */
  social: {
    instagram: "goldingeventi",   // SOSTITUIRE con l'handle reale (senza @)
    facebook: "",                 // SOSTITUIRE o lascia vuoto
    tiktok: "",
  },

  /* --- ORARI UFFICIO / VISITE -------------------------------------------
     Usati per l'indicatore "Ufficio aperto ora / Su appuntamento".
     Formato 24h "HH:MM". Più fasce nello stesso giorno = più coppie.
     Giorno chiuso = array vuoto [].  (0 = Domenica ... 6 = Sabato)         */
  hours: {
    office: {
      0: [],                         // Domenica — su appuntamento
      1: [["10:00", "13:00"], ["16:00", "20:00"]], // Lun  VERIFICARE
      2: [["10:00", "13:00"], ["16:00", "20:00"]], // Mar
      3: [["10:00", "13:00"], ["16:00", "20:00"]], // Mer
      4: [["10:00", "13:00"], ["16:00", "20:00"]], // Gio
      5: [["10:00", "13:00"], ["16:00", "20:00"]], // Ven
      6: [["10:00", "13:00"], ["16:00", "20:00"]], // Sab
    },
    appointmentNote: "Visite alla villa su appuntamento, anche in orario serale.",
  },

  /* --- TIPOLOGIE DI EVENTO (guidano hero + form preventivo) -------------- */
  eventTypes: [
    { id: "matrimonio", label: "Matrimoni",
      desc: "Il sì a bordo piscina, cena sotto la pergola luminosa e taglio torta nella notte." },
    { id: "comunione", label: "Comunioni",
      desc: "Una festa luminosa e serena per il giorno più importante dei più piccoli." },
    { id: "battesimo", label: "Battesimi",
      desc: "Accoglienza dolce e scenografica, tra fiori, luci e il blu dell'acqua." },
    { id: "diciottesimo", label: "18esimi & Compleanni",
      desc: "Party serale a bordo piscina: musica, spettacoli e un'entrata da protagonista." },
    { id: "festa", label: "Feste private",
      desc: "Anniversari, lauree e ricorrenze in una cornice esclusiva tutta per voi." },
    { id: "aziendale", label: "Eventi aziendali",
      desc: "Cene di gala e serate corporate di grande impatto visivo." },
  ],

  /* --- PROPOSTA GASTRONOMICA & BANQUETING --------------------------------
     Location per ricevimenti: il prezzo è sempre su PREVENTIVO personalizzato
     (varia per menù, stagione e numero di invitati). Nessun prezzo fisso.   */
  banquetingIntro:
    "Cucina espressa e banqueting interno, curati dalla nostra brigata. " +
    "Ogni menù è costruito su misura: queste sono le portate che compongono " +
    "un ricevimento Golding. Il preventivo è personalizzato per tipologia di evento.",

  banqueting: [
    { category: "Aperitivo di benvenuto",
      note: "a bordo piscina",
      items: [
        "Isole gastronomiche salate e dolci",
        "Fritti napoletani della tradizione",
        "Taglieri di salumi e caciocavallo impiccato",
        "Angolo bollicine e cocktail di benvenuto",
      ] },
    { category: "Il ricevimento",
      note: "al tavolo o a buffet",
      items: [
        "Antipasti di mare e di terra",
        "Primi piatti dello chef, mantecati al momento",
        "Secondi di pesce fresco o carni selezionate",
        "Contorni di stagione e guarnizioni",
      ] },
    { category: "Dolce & confetti",
      note: "il momento del taglio torta",
      items: [
        "Torta scenografica a bordo piscina",
        "Buffet di dolci e piccola pasticceria",
        "Frutta di stagione e sorbetti",
        "Confettata personalizzata",
      ] },
    { category: "Open bar & dopo cena",
      note: "fino a notte",
      items: [
        "Open bar con cocktail d'autore",
        "Spaghettata di mezzanotte",
        "Angolo caffè e distillati",
        "Spettacoli e intrattenimento su richiesta",
      ] },
  ],

  /* --- SPAZI / PUNTI DI FORZA -------------------------------------------- */
  spaces: [
    { icon: "pool", title: "Piscina scenografica",
      text: "Il cuore della villa: taglio torta, spettacoli d'acqua e foto indimenticabili." },
    { icon: "lights", title: "Pergola luminosa",
      text: "Migliaia di luci calde sospese sopra tavoli imperiali e lounge esterni." },
    { icon: "night", title: "Illuminazione notturna",
      text: "Giochi di luce blu acqua e oro champagne che trasformano la sera in spettacolo." },
    { icon: "chef", title: "Banqueting interno",
      text: "Cucina espressa e servizio curato, senza affidarsi a catering esterni." },
  ],

  /* --- GALLERY (w/h reali per evitare layout shift) --------------------- */
  gallery: [
    { src: "assets/img/facciata-oro.webp",      alt: "Villa Golding illuminata di luci oro con piscina, di sera", w: 415, h: 414, feat: true },
    { src: "assets/img/tramonto-piscina.webp",  alt: "Tavoli del ricevimento a bordo piscina al tramonto",        w: 425, h: 424, feat: true },
    { src: "assets/img/festa-piscina.webp",     alt: "Festa serale con proiezioni luminose sul fondo piscina",    w: 425, h: 425 },
    { src: "assets/img/pergola-luci.webp",      alt: "Pergola con luci calde sospese sopra la piscina",           w: 425, h: 425 },
    { src: "assets/img/facciata-notte.webp",    alt: "Facciata della villa illuminata di sera con monogramma G",  w: 425, h: 425 },
    { src: "assets/img/banqueting-drappi.webp", alt: "Allestimento con drappi, tavoli e albero luminoso",         w: 425, h: 424 },
    { src: "assets/img/veranda-blu.webp",       alt: "Veranda allestita con luci blu e tavoli eleganti",          w: 413, h: 410 },
    { src: "assets/img/villa-giorno.webp",      alt: "La villa Golding e la piscina di giorno",                   w: 413, h: 411 },
  ],

  /* --- SEO --------------------------------------------------------------- */
  seo: {
    title: "Golding Eventi — Villa con piscina per matrimoni e ricevimenti | Sant'Antimo (NA)",
    description:
      "Golding Eventi: villa per ricevimenti con piscina scenografica a Sant'Antimo, al confine con Aversa. " +
      "Matrimoni, comunioni, battesimi, 18esimi e feste a bordo piscina. Richiedi un preventivo.",
    url: "https://goldingeventi.it/",     // VERIFICARE dominio finale
    priceRange: "€€€",
    cuisine: "Banqueting, Cucina italiana, Eventi",
  },
};

window.DATA = DATA;
