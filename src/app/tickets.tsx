import { useRouter } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useBesuch } from "@/components/besuch-context";
import { PrimaerButton } from "@/components/primaer-button";
import { Zaehler } from "@/components/zaehler";
import { ticketArten } from "@/daten/zoo";
import { abstand, farben } from "@/theme";

export default function Tickets() {
  const router = useRouter();
  // Gespeichert wird nur, was die Person eingibt: die Anzahl pro Ticketart.
  const { anzahl, setAnzahl } = useBesuch();

  // Total und Anzahl Personen werden bei jedem Rendern abgeleitet – kein eigener State.
  const total = ticketArten.reduce((s, t) => s + (anzahl[t.id] ?? 0) * t.preis, 0);
  const personen = ticketArten.reduce((s, t) => s + (anzahl[t.id] ?? 0), 0);

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={styles.inhalt}
    >
      <Text style={styles.titel}>Wie viele Tickets brauchst du heute?</Text>

      {ticketArten.map((t) => (
        <Zaehler
          key={t.id}
          label={t.label}
          hinweis={t.preis === 0 ? "gratis" : `CHF ${t.preis}.– pro Person`}
          wert={anzahl[t.id] ?? 0}
          onChange={(neu) => setAnzahl(t.id, neu)}
        />
      ))}

      <View style={styles.total} accessibilityLiveRegion="polite">
        <Text style={styles.text}>
          {personen > 0 ? `${personen} ${personen === 1 ? "Person" : "Personen"}` : "Noch keine Tickets"}
        </Text>
        <Text style={styles.betrag}>Total: CHF {total}.–</Text>
      </View>

      <PrimaerButton
        titel="Weiter zur Zahlung"
        deaktiviert={personen === 0}
        onPress={() =>
          router.push({
            pathname: "/zahlung",
            params: { total: String(total), personen: String(personen) },
          })
        }
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  inhalt: { padding: abstand.m, gap: abstand.m },
  titel: { fontSize: 20, fontWeight: "700", color: farben.text },
  text: { fontSize: 16, color: farben.textSekundaer },
  total: { gap: abstand.s, marginTop: abstand.s },
  betrag: { fontSize: 20, fontWeight: "700", color: farben.text },
});
