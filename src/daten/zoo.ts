// Feste Beispieldaten für den Klickprototyp (kein Backend)

export const beduerfnisListe = [
  { id: "rollstuhl", label: "Rollstuhl", hinweis: "Rampen, Shuttle" },
  { id: "kinderwagen", label: "Kinderwagen", hinweis: "Wickeln, Pausen" },
  { id: "sehen", label: "Sehbehinderung", hinweis: "Audio, Grossschrift" },
  { id: "hoeren", label: "Gehörlos", hinweis: "Text, Gebärden" },
  { id: "ruhig", label: "Ruhige Route", hinweis: "Wenig Lärm" },
  { id: "keine", label: "Nichts davon", hinweis: "Standardansicht" },
];

export const ticketArten = [
  { id: "erwachsen", label: "Erwachsen", preis: 26 },
  { id: "kind", label: "Kind (6–15)", preis: 13 },
  { id: "begleitung", label: "Begleitperson", preis: 0 },
];

export const bezahlArten = ["TWINT", "Kreditkarte"];

export const filterListe = ["Rampen", "WC", "Ruhezone"];

export const stationen = [
  {
    id: "elefanten",
    name: "Elefantenpark",
    minuten: 6,
    stufenlos: true,
    sichtImSitzen: "Ja, tiefe Scheiben auf der Westseite",
  },
  {
    id: "masoala",
    name: "Masoala-Regenwald",
    minuten: 9,
    stufenlos: true,
    sichtImSitzen: "Teilweise, Wege mit leichter Steigung",
  },
  {
    id: "pinguine",
    name: "Pinguine",
    minuten: 12,
    stufenlos: false,
    sichtImSitzen: "Nein, Zugang nur über Treppe",
  },
];
