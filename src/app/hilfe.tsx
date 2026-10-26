import { ScrollView, StyleSheet, Text } from "react-native";
import { Platzhalter } from "@/components/platzhalter";
import { abstand, farben } from "@/theme";

export default function Hilfe() {
  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={styles.inhalt}
    >
      <Text style={styles.titel}>Hilfe rufen</Text>
      <Platzhalter label="Button «Shuttle bestellen» mit Wartezeit" hoehe={100} />
      <Platzhalter label="Personal benachrichtigen / Nachricht schreiben" hoehe={100} />
      <Text style={styles.text}>Zweck: Shuttle oder Personal anfordern</Text>
      <Text style={styles.text}>Hauptaktion: «Shuttle bestellen»</Text>
      <Text style={styles.text}>Weg zurück: «Abbrechen» zum letzten Screen</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  inhalt: { padding: abstand.m, gap: abstand.m },
  titel: { fontSize: 20, fontWeight: "700", color: farben.text },
  text: { fontSize: 16, color: farben.text },
});
