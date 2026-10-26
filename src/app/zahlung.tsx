import { router } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, Text } from "react-native";
import { useBesuch } from "@/components/besuch-context";
import { Auswahl, Knopf } from "@/components/knopf";
import { bezahlArten, ticketArten } from "@/daten";
import { abstand, farben } from "@/theme";

export default function Zahlung() {
  const { anzahl } = useBesuch();
  const [art, setArt] = useState<string | null>(null);
  const gewaehlt = ticketArten.filter((t) => (anzahl[t.id] ?? 0) > 0);
  const total = gewaehlt.reduce((s, t) => s + anzahl[t.id] * t.preis, 0);

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={styles.inhalt}
    >
      <Text style={styles.titel}>Bezahlen</Text>

      {gewaehlt.length === 0 ? (
        <Text style={styles.klein}>Noch keine Tickets gewählt.</Text>
      ) : (
        gewaehlt.map((t) => (
          <Text key={t.id} style={styles.text}>
            {anzahl[t.id]} × {t.label}
          </Text>
        ))
      )}
      <Text style={styles.fett}>Total CHF {total}.–</Text>

      <Text style={styles.klein}>Bezahlart</Text>
      {bezahlArten.map((b) => (
        <Auswahl key={b} label={b} aktiv={art === b} onPress={() => setArt(b)} />
      ))}

      <Knopf
        label="Jetzt bezahlen"
        haupt
        deaktiviert={!art}
        onPress={() => router.replace("/ticket-qr")}
      />
      <Knopf label="Abbrechen" onPress={() => router.back()} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  inhalt: { padding: abstand.m, gap: abstand.m },
  titel: { fontSize: 20, fontWeight: "700", color: farben.text },
  text: { fontSize: 16, color: farben.text },
  klein: { fontSize: 14, color: farben.textSekundaer },
  fett: { fontSize: 18, fontWeight: "700", color: farben.text },
});
