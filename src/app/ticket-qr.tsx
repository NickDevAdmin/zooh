// H2: QR-Ticket ohne Hilfe finden und vorzeigen
import { ScrollView, StyleSheet, Text } from "react-native";
import { Platzhalter } from "@/components/platzhalter";
import { abstand, farben } from "@/theme";

export default function TicketQr() {
  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={styles.inhalt}
    >
      <Text style={styles.titel}>Dein Ticket</Text>
      <Platzhalter label="QR-Code fürs Drehkreuz / Seiteneingang" hoehe={240} />
      <Text style={styles.text}>Zweck: Zwischenziel – Eintritt gesichert</Text>
      <Text style={styles.text}>Hauptaktion: QR-Code am Eingang zeigen</Text>
      <Text style={styles.text}>Weg zurück: «Fertig» zu Start</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  inhalt: { padding: abstand.m, gap: abstand.m },
  titel: { fontSize: 20, fontWeight: "700", color: farben.text },
  text: { fontSize: 16, color: farben.text },
});
