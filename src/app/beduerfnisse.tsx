// H1: Profil ohne Hilfe einrichten
import { ScrollView, StyleSheet, Text } from "react-native";
import { Platzhalter } from "@/components/platzhalter";
import { abstand, farben } from "@/theme";

export default function Beduerfnisse() {
  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={styles.inhalt}
    >
      <Text style={styles.titel}>Was brauchst du für deinen Besuch?</Text>
      <Platzhalter
        label="Kacheln: Rollstuhl, Kinderwagen, Sehbehinderung, Gehörlos, Ruhige Route, Nichts davon"
        hoehe={240}
      />
      <Text style={styles.text}>Zweck: Profil einmalig setzen</Text>
      <Text style={styles.text}>Hauptaktion: Kacheln antippen, «Weiter»</Text>
      <Text style={styles.text}>Weg zurück: «Überspringen»</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  inhalt: { padding: abstand.m, gap: abstand.m },
  titel: { fontSize: 20, fontWeight: "700", color: farben.text },
  text: { fontSize: 16, color: farben.text },
});
