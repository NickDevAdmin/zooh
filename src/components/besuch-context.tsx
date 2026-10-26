import { createContext, ReactNode, useContext, useState } from "react";

// Einfacher gemeinsamer Zustand für den Klickprototyp (nur im Speicher)
type Besuch = {
  beduerfnisse: string[];
  toggleBeduerfnis: (id: string) => void;
  anzahl: Record<string, number>;
  setAnzahl: (id: string, wert: number) => void;
  route: string[];
  zurRoute: (id: string) => void;
};

const BesuchContext = createContext<Besuch | null>(null);

export function BesuchProvider({ children }: { children: ReactNode }) {
  const [beduerfnisse, setBeduerfnisse] = useState<string[]>([]);
  const [anzahl, setAnzahlState] = useState<Record<string, number>>({});
  const [route, setRoute] = useState<string[]>(["elefanten"]);

  function toggleBeduerfnis(id: string) {
    setBeduerfnisse((alt) => {
      if (id === "keine") return alt.includes("keine") ? [] : ["keine"];
      const ohneKeine = alt.filter((x) => x !== "keine");
      return ohneKeine.includes(id)
        ? ohneKeine.filter((x) => x !== id)
        : [...ohneKeine, id];
    });
  }

  function setAnzahl(id: string, wert: number) {
    setAnzahlState((alt) => ({ ...alt, [id]: Math.max(0, Math.min(10, wert)) }));
  }

  function zurRoute(id: string) {
    setRoute((alt) => (alt.includes(id) ? alt : [...alt, id]));
  }

  return (
    <BesuchContext.Provider
      value={{ beduerfnisse, toggleBeduerfnis, anzahl, setAnzahl, route, zurRoute }}
    >
      {children}
    </BesuchContext.Provider>
  );
}

export function useBesuch() {
  const wert = useContext(BesuchContext);
  if (!wert) throw new Error("useBesuch muss innerhalb von BesuchProvider stehen");
  return wert;
}
