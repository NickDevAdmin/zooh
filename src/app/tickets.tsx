import { ScrollView, StyleSheet, Text } from "react-native";
import { Platzhalter } from "@/components/platzhalter";
import { abstand, farben } from "@/theme";

export default function Tickets() {
  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={styles.inhalt}
    >
      <Text style={styles.titel}>Tickets für heute</Text>
      <Platzhalter label="Liste: Erwachsen, Kind, Begleitperson gratis – je mit Anzahl" hoehe={200} />
      <Platzhalter label="Total und Button «Weiter»" hoehe={80} />
      <Text style={styles.text}>Zweck: Tickets für den Tag wählen</Text>
      <Text style={styles.text}>Hauptaktion: Anzahl wählen, «Weiter»</Text>
      <Text style={styles.text}>Weg zurück: Zurück-Pfeil zu Start</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  inhalt: { padding: abstand.m, gap: abstand.m },
  titel: { fontSize: 20, fontWeight: "700", color: farben.text },
  text: { fontSize: 16, color: farben.text },
});
