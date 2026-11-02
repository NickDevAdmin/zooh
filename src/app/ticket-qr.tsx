// H2: QR-Ticket ohne Hilfe finden und vorzeigen
import { useLocalSearchParams, useRouter } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Platzhalter } from "@/components/platzhalter";
import { PrimaerButton } from "@/components/primaer-button";
import { abstand, farben } from "@/theme";

export default function TicketQr() {
  const router = useRouter();
  const { email, total, personen, art } = useLocalSearchParams<{
    email?: string;
    total?: string;
    personen?: string;
    art?: string;
  }>();

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={styles.inhalt}
    >
      <View style={styles.erfolg} accessibilityLiveRegion="polite">
        <Text style={styles.erfolgTitel}>✓ Bezahlt – dein Ticket ist bereit</Text>
        {email ? <Text style={styles.text}>Eine Kopie geht an {email}.</Text> : null}
        {total ? (
          <Text style={styles.text}>
            {personen} {personen === "1" ? "Person" : "Personen"} · CHF {total}.– · {art}
          </Text>
        ) : null}
      </View>

      <Text style={styles.text}>
        Zeig diesen Code am Eingang. Der breite Seiteneingang links öffnet sich automatisch.
      </Text>
      <Platzhalter label="QR-Code" hoehe={240} />
      <Text style={styles.klein}>Gültig heute · alle Personen auf einem Code</Text>

      <PrimaerButton titel="Weiter zur Routenkarte" onPress={() => router.push("/routenkarte")} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  inhalt: { padding: abstand.m, gap: abstand.m },
  erfolg: {
    borderWidth: 2,
    borderColor: farben.primaer,
    borderRadius: 8,
    padding: abstand.m,
    gap: abstand.s,
  },
  erfolgTitel: { fontSize: 18, fontWeight: "700", color: farben.primaer },
  text: { fontSize: 16, color: farben.text },
  klein: { fontSize: 14, color: farben.textSekundaer, textAlign: "center" },
});
