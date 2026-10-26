import { ScrollView, StyleSheet, Text } from "react-native";
import { Platzhalter } from "@/components/platzhalter";
import { abstand, farben } from "@/theme";

export default function GehegeDetail() {
  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={styles.inhalt}
    >
      <Text style={styles.titel}>Elefantenpark</Text>
      <Platzhalter label="Bild des Geheges" hoehe={160} />
      <Platzhalter label="Infos: stufenlos? Sicht im Sitzen? Audio / Text" hoehe={100} />
      <Text style={styles.text}>Zweck: entscheiden, ob sich der Stopp lohnt</Text>
      <Text style={styles.text}>Hauptaktion: «Zu meiner Route hinzufügen»</Text>
      <Text style={styles.text}>Weg zurück: Zurück-Pfeil zur Routenkarte</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  inhalt: { padding: abstand.m, gap: abstand.m },
  titel: { fontSize: 20, fontWeight: "700", color: farben.text },
  text: { fontSize: 16, color: farben.text },
});
