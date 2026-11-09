import { useRouter } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, Text } from "react-native";
import { Knopf } from "@/components/knopf";
import { Platzhalter } from "@/components/platzhalter";
import { PrimaerButton } from "@/components/primaer-button";
import { abstand, farben } from "@/theme";

export default function Hilfe() {
  const router = useRouter();
  const [status, setStatus] = useState<"offen" | "shuttle" | "personal">("offen");

  if (status !== "offen") {
    return (
      <ScrollView contentContainerStyle={styles.inhalt}>
        <Text style={styles.titel} accessibilityLiveRegion="polite">
          {status === "shuttle" ? "✓ Shuttle ist unterwegs" : "✓ Personal ist informiert"}
        </Text>
        <Platzhalter label="Dein Standort auf der Karte" hoehe={160} />
        <Text style={styles.text}>Ankunft in ca. 6 Minuten.</Text>
        <Text style={styles.klein}>Du erhältst eine Nachricht, sobald jemand da ist.</Text>
        <PrimaerButton titel="Fertig – zurück" onPress={() => router.back()} />
        <Knopf label="Anfrage zurückziehen" onPress={() => setStatus("offen")} />
      </ScrollView>
    );
  }

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={styles.inhalt}
    >
      <Text style={[styles.titel, styles.rot]}>Wobei brauchst du Hilfe?</Text>
      <Text style={styles.klein}>Aktuelle Wartezeit Shuttle: ca. 6 Min</Text>

      <PrimaerButton titel="Shuttle bestellen" onPress={() => setStatus("shuttle")} />
      <Knopf label="Personal benachrichtigen" onPress={() => setStatus("personal")} />
      <Knopf label="← Abbrechen, zurück" onPress={() => router.back()} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  inhalt: { padding: abstand.m, gap: abstand.m },
  titel: { fontSize: 20, fontWeight: "700", color: farben.text },
  rot: { color: farben.fehler },
  text: { fontSize: 16, color: farben.text },
  klein: { fontSize: 14, color: farben.textSekundaer },
});
