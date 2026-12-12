// ─────────────────────────────────────────────────────────────
//  RÉGLAGES DE L'APPLI
// ─────────────────────────────────────────────────────────────

// Colle ici la configuration de TON projet Firebase (voir README.md).
// Tant que c'est `null`, l'appli tourne en « mode démo » : tout reste
// sur l'appareil, rien n'est partagé avec la famille.
export const FIREBASE_CONFIG = {
  apiKey: "AIzaSyDqhEJeBc4NujAovAGBYDYPuGH7TZzruR8",
  authDomain: "miss-france-2027-f8d8b.firebaseapp.com",
  databaseURL: "https://miss-france-2027-f8d8b-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "miss-france-2027-f8d8b",
  storageBucket: "miss-france-2027-f8d8b.firebasestorage.app",
  messagingSenderId: "774976139203",
  appId: "1:774976139203:web:2fe88c444a0c35556a5776",
};

// Format de l'émission
export const NB_DEMI = 12; // demi-finalistes annoncées dans l'émission
export const NB_CHOIX = 15; // miss choisies par chaque joueur pour la demi-finale
export const NB_FINAL = 5; // finalistes (Miss France + 4 dauphines)
export const SHOW_START = '2026-12-12T21:10:00+01:00'; // samedi, TF1

// Barème
export const POINTS = {
  demi: 1, //    par demi-finaliste trouvée parmi tes 15 choix
  finale: 3, //  par finaliste trouvée (sur ton top 5)
  missFrance: 10, // si tu as trouvé Miss France
  dauphine: 2, // par dauphine à la bonne place exacte
};
