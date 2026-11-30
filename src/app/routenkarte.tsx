// H3: Stufenlose Route verstehen und ihr folgen
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useBesuch } from "@/components/besuch-context";
import { Auswahl, HilfeKnopf, Knopf } from "@/components/knopf";
import { Platzhalter } from "@/components/platzhalter";
import { PrimaerButton } from "@/components/primaer-button";
import { programm } from "@/daten/programm";
import { filterListe, stationen } from "@/daten/zoo";
import { abstand, farben } from "@/theme";

export default function Routenkarte() {
  const router = useRouter();
  const { route } = useBesuch();
  const [filter, setFilter] = useState<string[]>(["Rampen"]);
  const [gestartet, setGestartet] = useState(false);

  // Abgeleitet aus dem Filter, kein eigener State
  const nurStufenlos = filter.includes("Rampen");
  const sichtbar = stationen.filter((s) => !nurStufenlos || s.stufenlos);
  const ausgeblendet = stationen.length - sichtbar.length;

  // 7.4 F5: Gesamtdauer der eigenen Route, abgeleitet aus den Stationen in der Route
  const inRoute = stationen.filter((s) => route.includes(s.id));
  const gesamtMinuten = inRoute.reduce((summe, s) => summe + s.minuten, 0);
  const routeStufenlos = inRoute.every((s) => s.stufenlos);

  function toggle(f: string) {
    setFilter((alt) => (alt.includes(f) ? alt.filter((x) => x !== f) : [...alt, f]));
  }

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={styles.inhalt}
    >
      <Text style={styles.klein}>Filter</Text>
      <View style={styles.chips}>
        {filterListe.map((f) => (
          <Auswahl key={f} label={f} aktiv={filter.includes(f)} onPress={() => toggle(f)} />
        ))}
      </View>
      <Text style={styles.feedback} accessibilityLiveRegion="polite">
        {ausgeblendet > 0
          ? `${ausgeblendet} Station mit Treppe ausgeblendet`
          : "Alle Stationen sichtbar"}
      </Text>

      <Platzhalter
        label={
          gestartet
            ? "Karte: Navigation läuft – nächster Stopp Elefantenpark"
            : "Karte des Zoos mit stufenloser Route"
        }
        hoehe={200}
      />

      {/* 7.4 F5: Wie lange dauert der ganze Weg? */}
      <View style={styles.dauerBox} accessibilityLiveRegion="polite">
        <Text style={styles.dauerTitel}>Deine Route: ca. {gesamtMinuten} Minuten</Text>
        <Text style={styles.klein}>
          {inRoute.length} {inRoute.length === 1 ? "Station" : "Stationen"}
          {routeStufenlos ? " · ganz stufenlos" : " · mit Treppe"} · Fahrzeit im Rollstuhl
        </Text>
      </View>

      <Text style={styles.klein}>Nächste Stationen – antippen für Details</Text>
      {sichtbar.map((s) => (
        <Pressable
          key={s.id}
          onPress={() => router.push({ pathname: "/gehege-detail", params: { id: s.id } })}
          accessibilityRole="button"
          accessibilityLabel={`${s.name}, ${s.minuten} Minuten, Details öffnen`}
          style={({ pressed }) => [styles.station, pressed ? styles.gedrueckt : null]}
        >
          <View style={styles.stationText}>
            <Text style={styles.text}>
              {route.includes(s.id) ? "● " : ""}
              {s.name}
            </Text>
            <Text style={styles.klein}>
              {s.stufenlos ? "stufenlos" : "Treppe"} · {s.minuten} Min
              {route.includes(s.id) ? " · in deiner Route" : ""}
            </Text>
          </View>
          <Text style={styles.text}>›</Text>
        </Pressable>
      ))}

      <Text style={styles.klein}>Heute im Programm</Text>
      {/* 7.1 Befund 6: Programmpunkte als Buttons mit Pfeil statt Textlinks */}
      {programm.map((p) => (
        <Knopf
          key={p.id}
          label={p.titel}
          hinweis={`${p.zeit} Uhr · ${p.stufenlos ? "stufenlos" : "Treppe"}`}
          pfeil
          onPress={() => router.push({ pathname: "/programm/[id]", params: { id: p.id } })}
        />
      ))}

      <PrimaerButton
        titel={gestartet ? "Route läuft – folge der Karte" : "Route starten"}
        deaktiviert={gestartet}
        onPress={() => setGestartet(true)}
      />
      {/* 7.1 Befund 7: Hilfe rot und gut sichtbar */}
      <HilfeKnopf onPress={() => router.push("/hilfe")} />
      {/* 7.1 Befund 2: klarer Weg hinaus */}
      <Knopf label="Zur Startseite" onPress={() => router.dismissAll()} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  inhalt: { padding: abstand.m, gap: abstand.m },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: abstand.s },
  station: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: 56,
    borderWidth: 1,
    borderColor: farben.rahmen,
    borderRadius: 8,
    padding: abstand.s,
  },
  stationText: { flex: 1 },
  gedrueckt: { opacity: 0.7 },
  text: { fontSize: 16, color: farben.text },
  klein: { fontSize: 14, color: farben.textSekundaer },
  feedback: { fontSize: 14, color: farben.text },
  dauerBox: {
    borderWidth: 2,
    borderColor: farben.text,
    borderRadius: 8,
    padding: abstand.m,
    gap: 4,
  },
  dauerTitel: { fontSize: 18, fontWeight: "700", color: farben.text },
});
