// ============================================================================
// OPPGAVEOPPSETT PER TRINN (4.–7. TRINN)
// ============================================================================
// Slik velger du oppgaver:
//   { exam: "26", number: 4 }  -> Oppgave 4 fra NP5-ENG-26 (2026)
//   { exam: "25", number: 4 }  -> Oppgave 4 fra NP5-ENG-25 (2025)
//
// Oversikt over oppgavenumre i begge prøvene:
//   - LYTTEOPPGAVER (Listening): oppgave 1 t.o.m. 15
//   - LESEOPPGAVER  (Reading):   oppgave 16 t.o.m. 32
//
// Elevene får automatisk fortløpende oppgavenummer (1, 2, 3, 4...)
// uansett hvilke oppgaver og årstall du velger her!
// ============================================================================

const GRADE_TASK_PLANS = {
  "4. trinn": [
    // --- LYTTEOPPGAVER (1–15) ---
    { exam: "26", number: 1 },
    { exam: "25", number: 1 },
    { exam: "25", number: 4 },
    { exam: "26", number: 4 },
    { exam: "26", number: 7 },
    { exam: "25", number: 8 },
    { exam: "26", number: 13 },
    { exam: "26", number: 14 },

    // --- LESEOPPGAVER (16–32) ---
    { exam: "25", number: 17 },
    { exam: "26", number: 17 },
    { exam: "26", number: 19 },
    { exam: "25", number: 19 },
    { exam: "26", number: 20 },
    { exam: "25", number: 23 },
    { exam: "25", number: 32 }
  ],

  "5. trinn": [
    // --- LYTTEOPPGAVER (1–15) ---
    { exam: "26", number: 1 },
    { exam: "25", number: 1 },
    { exam: "25", number: 4 },
    { exam: "26", number: 4 },
    { exam: "26", number: 7 },
    { exam: "25", number: 8 },
    { exam: "26", number: 13 },
    { exam: "26", number: 14 },

    // --- LESEOPPGAVER (16–32) ---
    { exam: "25", number: 17 },
    { exam: "26", number: 17 },
    { exam: "26", number: 19 },
    { exam: "25", number: 19 },
    { exam: "26", number: 20 },
    { exam: "25", number: 23 },
    { exam: "25", number: 32 }
  ],

  "6. trinn": [
    // --- LYTTEOPPGAVER (1–15) ---
    { exam: "26", number: 2 },
    { exam: "25", number: 2 },
    { exam: "26", number: 5 },
    { exam: "25", number: 5 },
    { exam: "26", number: 6 },
    { exam: "25", number: 6 },
    { exam: "25", number: 13 },
    { exam: "25", number: 14 },
    { exam: "25", number: 15 },

    // --- LESEOPPGAVER (16–32) ---
    { exam: "26", number: 16 },
    { exam: "25", number: 16 },
    { exam: "26", number: 18 },
    { exam: "25", number: 20 },
    { exam: "26", number: 22 },
    { exam: "25", number: 22 },
    { exam: "25", number: 25 },
    { exam: "25", number: 27 },
    { exam: "26", number: 32 }
  ],

  "7. trinn": [
    // --- LYTTEOPPGAVER (1–15) ---
    { exam: "26", number: 3 },
    { exam: "25", number: 3 },
    { exam: "25", number: 4 },
    { exam: "25", number: 5 },
    { exam: "26", number: 8 },
    { exam: "25", number: 9 },
    { exam: "26", number: 10 },
    { exam: "25", number: 11 },
    { exam: "25", number: 14 },
    { exam: "26", number: 15 },


    // --- LESEOPPGAVER (16–32) ---
    { exam: "25", number: 18 },
    { exam: "26", number: 17 },
    { exam: "26", number: 20 },
    { exam: "25", number: 21 },
    { exam: "26", number: 23 },
    { exam: "26", number: 25 },
    { exam: "26", number: 26 },
    { exam: "26", number: 28 },
    { exam: "25", number: 28 },
    { exam: "25", number: 32 }
  ]
};