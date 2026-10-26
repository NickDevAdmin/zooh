import { Link, router } from "expo-router";
import { ScrollView, StyleSheet, Text } from "react-native";
import { Knopf } from "@/components/knopf";
import { Platzhalter } from "@/components/platzhalter";
import { abstand, farben } from "@/theme";

export default function Start() {
  return (
    <ScrollView contentContainerStyle={styles.inhalt}>
      <Text style={styles.titel}>Zooh!</Text>
      <Text style={styles.untertitel}>Dein Zoobesuch, so wie du ihn brauchst.</Text>
      <Platzhalter label="Bild: Zooeingang" hoehe={140} />

      <Knopf label="Besuch planen" haupt onPress={() => router.push("/beduerfnisse")} />

      <Text style={styles.abschnitt}>Alle Key Screens (für Tests)</Text>
      <Link href="/beduerfnisse" style={styles.link}>1 Bedürfnisse wählen</Link>
      <Link href="/tickets" style={styles.link}>2 Ticketauswahl</Link>
      <Link href="/zahlung" style={styles.link}>3 Zahlung</Link>
      <Link href="/ticket-qr" style={styles.link}>4 Ticket mit QR-Code</Link>
      <Link href="/routenkarte" style={styles.link}>5 Routenkarte</Link>
      <Link href="/gehege-detail" style={styles.link}>6 Gehege-Detail</Link>
      <Link href="/hilfe" style={styles.link}>7 Hilfe rufen</Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  inhalt: { padding: abstand.m, gap: abstand.m },
  titel: { fontSize: 28, fontWeight: "700", color: farben.text },
  untertitel: { fontSize: 16, color: farben.textSekundaer },
  abschnitt: { fontSize: 14, color: farben.textSekundaer, marginTop: abstand.l },
  link: { fontSize: 18, color: farben.text, paddingVertical: abstand.s, textDecorationLine: "underline" },
});
