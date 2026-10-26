// H2: QR-Ticket ohne Hilfe finden und vorzeigen
import { router } from "expo-router";
import { ScrollView, StyleSheet, Text } from "react-native";
import { Knopf } from "@/components/knopf";
import { Platzhalter } from "@/components/platzhalter";
import { abstand, farben } from "@/theme";

export default function TicketQr() {
  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={styles.inhalt}
    >
      <Text style={styles.titel}>Dein Ticket ist bereit</Text>
      <Text style={styles.text}>
        Zeig diesen Code am Eingang. Der breite Seiteneingang links öffnet sich automatisch.
      </Text>
      <Platzhalter label="QR-Code" hoehe={260} />
      <Text style={styles.klein}>Gültig heute · alle Personen auf einem Code</Text>

      <Knopf label="Zur Routenkarte" haupt onPress={() => router.replace("/routenkarte")} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  inhalt: { padding: abstand.m, gap: abstand.m },
  titel: { fontSize: 20, fontWeight: "700", color: farben.text },
  text: { fontSize: 16, color: farben.text },
  klein: { fontSize: 14, color: farben.textSekundaer, textAlign: "center" },
});
