import { ScrollView, StyleSheet, Text } from "react-native";
import { Platzhalter } from "@/components/platzhalter";
import { abstand, farben } from "@/theme";

export default function Zahlung() {
  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={styles.inhalt}
    >
      <Text style={styles.titel}>Bezahlen</Text>
      <Platzhalter label="Zusammenfassung der Tickets" hoehe={100} />
      <Platzhalter label="Auswahl Bezahlart: TWINT, Karte" hoehe={120} />
      <Text style={styles.text}>Zweck: Bezahlart wählen und zahlen</Text>
      <Text style={styles.text}>Hauptaktion: «Jetzt bezahlen»</Text>
      <Text style={styles.text}>Weg zurück: «Abbrechen» zur Ticketauswahl</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  inhalt: { padding: abstand.m, gap: abstand.m },
  titel: { fontSize: 20, fontWeight: "700", color: farben.text },
  text: { fontSize: 16, color: farben.text },
});
