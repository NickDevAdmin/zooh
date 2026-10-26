// H3: Stufenlose Route verstehen und ihr folgen
import { router } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useBesuch } from "@/components/besuch-context";
import { Auswahl, Knopf } from "@/components/knopf";
import { Platzhalter } from "@/components/platzhalter";
import { filterListe, stationen } from "@/daten";
import { abstand, farben } from "@/theme";

export default function Routenkarte() {
  const { route } = useBesuch();
  const [filter, setFilter] = useState<string[]>(["Rampen"]);
  const [gestartet, setGestartet] = useState(false);

  const nurStufenlos = filter.includes("Rampen");
  const sichtbar = stationen.filter((s) => !nurStufenlos || s.stufenlos);

  function toggle(f: string) {
    setFilter((alt) => (alt.includes(f) ? alt.filter((x) => x !== f) : [...alt, f]));
  }

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={styles.inhalt}
    >
      <View style={styles.chips}>
        {filterListe.map((f) => (
          <Auswahl key={f} label={f} aktiv={filter.includes(f)} onPress={() => toggle(f)} />
        ))}
      </View>

      <Platzhalter
        label={gestartet ? "Karte: Navigation läuft – nächster Stopp Elefantenpark" : "Karte des Zoos mit stufenloser Route"}
        hoehe={220}
      />

      <Text style={styles.klein}>Nächste Stationen</Text>
      {sichtbar.map((s) => (
        <Pressable
          key={s.id}
          onPress={() => router.push({ pathname: "/gehege-detail", params: { id: s.id } })}
          accessibilityRole="button"
          accessibilityLabel={`${s.name}, ${s.minuten} Minuten, Details öffnen`}
          style={({ pressed }) => [styles.station, pressed && styles.gedrueckt]}
        >
          <View style={{ flex: 1 }}>
            <Text style={styles.text}>
              {route.includes(s.id) ? "● " : ""}
              {s.name}
            </Text>
            <Text style={styles.klein}>
              {s.stufenlos ? "stufenlos" : "Treppe"} · {s.minuten} Min
            </Text>
          </View>
          <Text style={styles.text}>›</Text>
        </Pressable>
      ))}

      <Knopf
        label={gestartet ? "Route läuft …" : "Route starten"}
        haupt
        onPress={() => setGestartet(true)}
      />
      <Knopf label="Hilfe rufen" onPress={() => router.push("/hilfe")} />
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
  gedrueckt: { opacity: 0.7 },
  text: { fontSize: 16, color: farben.text },
  klein: { fontSize: 14, color: farben.textSekundaer },
});
