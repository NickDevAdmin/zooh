// Zusatz (advanced): Programmpunkte für die dynamische Route programm/[id]
export type Programmpunkt = {
  id: string;
  titel: string;
  zeit: string;
  ort: string;
  stufenlos: boolean;
  liveText: boolean;
};

export const programm: Programmpunkt[] = [
  { id: "pinguine", titel: "Pinguin-Fütterung", zeit: "13:30", ort: "Pinguin-Anlage", stufenlos: false, liveText: false },
  { id: "elefanten", titel: "Elefantenbad", zeit: "14:15", ort: "Elefantenpark", stufenlos: true, liveText: true },
  { id: "masoala", titel: "Führung Masoala", zeit: "15:00", ort: "Masoala-Regenwald", stufenlos: true, liveText: true },
];

export function findeProgrammpunkt(id: string | undefined) {
  return programm.find((p) => p.id === id);
}
