// =====================================================================
//  INNSTILLINGER – endre teksten her for å tilpasse siden.
// =====================================================================

// 1) Informasjon om julebordet
const JULEBORD = {
  tittel: "Julebord med tapas",
  dato: "2026-12-27",   // Skriv på formen ÅÅÅÅ-MM-DD, f.eks. "2026-12-12"
  tid: "18:00",         // Skriv på formen TT:MM, f.eks. "18:30"
  sted: "Naufgården",   // F.eks. "Hos Kari, Storgata 1"
  intro: ""   // Valgfri hilsen nederst på invitasjonskortet (tom = ingen)
};

// 2) Firebase-oppsett. Lim inn verdiene fra Firebase-konsollen (se README.md).
//    Disse verdiene er ikke hemmelige – de identifiserer bare prosjektet.
//    Det er sikkerhetsreglene i database.rules.json som beskytter dataene.
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyAk-OWvGDErU14A3qM_4qz_MDOQyVD-Puk",
  authDomain: "julebord-2026.firebaseapp.com",
  databaseURL: "https://julebord-2026-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "julebord-2026",
  storageBucket: "julebord-2026.firebasestorage.app",
  messagingSenderId: "29129849264",
  appId: "1:29129849264:web:cf434a216661a1b2ed3e75"
};

// 3) Kategorier og forslag.
//    Forslagene vises når gjesten velger kategori i skjemaet, og forsvinner
//    når noen har meldt på retten. Skriv ett forslag per linje i
//    anførselstegn, med komma etter.
//    Hvis du endrer en "id", må du også endre den i database.rules.json
//    (linjen med "kategori"). "navn" kan du endre fritt.
const KATEGORIER = [
  {
    id: "kjott", navn: "Kjøtt",
    forslag: [
      "Kjøttboller i tomatsaus",
      "Baconsurrede dadler",
      "Kyllingspyd",
      "Spekeskinke med melon",
      "Medisterkaker",
      "Julepølse",
      "Juleskinke og grov sennep",
    ]
  },
  {
    id: "fisk", navn: "Fisk",
    forslag: [
      "Rakfiskruller",
      "Skagenrøre",
      "Scampi pil pil",
    ]
  },
  {
    id: "brod", navn: "Brød",
    forslag: [
      "Focaccia med aioli",
      "Bruschetta",
      "Grissini",
      "Surdeigsbrød",
    ]
  },
  {
    id: "ost", navn: "Ost",
    forslag: [
      "Ostefat",
      "Manchego med honning",
      "Caprese",
    ]
  },
  {
    id: "sott", navn: "Søtt",
    forslag: [
      "Sjokoladetrøfler",
      "Fruktspyd",
      "Minibrownies",
      "Sjokoladedyppede jordbær",
      "Cookies",
      "Riskrem med karamellkrem og ristede nøtter",
    ]
  },
  {
    id: "dipp", navn: "Dipp og tilbehør",
    forslag: [
      "Patatas bravas",
      "Marinerte oliven",
      "Guacamole med nachos",
      "Vårruller med sweet chili",
      "Gresk salat",
      "Grillet asparges",
      "Pestopasta",
    ]
  },
];
