// H3: Stufenlose Route verstehen und ihr folgen
import { ScrollView, StyleSheet, Text } from "react-native";
import { Platzhalter } from "@/components/platzhalter";
import { abstand, farben } from "@/theme";

export default function Routenkarte() {
  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={styles.inhalt}
    >
      <Platzhalter label="Filter: Rampen, WC, Ruhezone" hoehe={56} />
      <Platzhalter label="Karte des Zoos mit stufenloser Route" hoehe={240} />
      <Platzhalter label="Liste: nächste Stationen mit Gehzeit" hoehe={100} />
      <Text style={styles.text}>Zweck: barrierefreien Weg finden und folgen</Text>
      <Text style={styles.text}>Hauptaktion: «Route starten»</Text>
      <Text style={styles.text}>Weg zurück: Zurück-Pfeil zu Start</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  inhalt: { padding: abstand.m, gap: abstand.m },
  text: { fontSize: 16, color: farben.text },
});
