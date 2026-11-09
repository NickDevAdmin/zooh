// H2: QR-Ticket ohne Hilfe finden und vorzeigen
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Knopf } from "@/components/knopf";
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
  const [gespeichert, setGespeichert] = useState(false);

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

      <Platzhalter label="QR-Code" hoehe={220} />
      <Text style={styles.klein}>Gültig heute · alle Personen auf einem Code</Text>

      {/* 7.1 Befund 5: klar machen, wie man das Ticket verwendet und aufbewahrt */}
      <View style={styles.anleitung}>
        <Text style={styles.anleitungTitel}>So verwendest du dein Ticket</Text>
        <Text style={styles.text}>1. Am Eingang den QR-Code an den Scanner halten.</Text>
        <Text style={styles.text}>2. Der breite Seiteneingang links öffnet sich automatisch.</Text>
        <Text style={styles.text}>3. Das Ticket findest du jederzeit in der E-Mail oder in deinem Wallet.</Text>
      </View>

      <Knopf
        label={gespeichert ? "✓ Im Wallet gespeichert" : "Im Wallet speichern"}
        deaktiviert={gespeichert}
        onPress={() => setGespeichert(true)}
      />

      <PrimaerButton titel="Weiter zur Routenkarte" onPress={() => router.push("/routenkarte")} />
      {/* 7.1 Befund 2: klarer Weg hinaus */}
      <Knopf label="Zur Startseite" onPress={() => router.dismissAll()} />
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
  anleitung: {
    backgroundColor: farben.flaeche,
    borderRadius: 8,
    padding: abstand.m,
    gap: abstand.s,
  },
  anleitungTitel: { fontSize: 16, fontWeight: "700", color: farben.text },
  text: { fontSize: 16, color: farben.text },
  klein: { fontSize: 14, color: farben.textSekundaer, textAlign: "center" },
});
