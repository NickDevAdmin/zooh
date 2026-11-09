import { useRouter } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useBesuch } from "@/components/besuch-context";
import { Knopf } from "@/components/knopf";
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
  // 7.1 Befund 4: Begleitpersonen (gratis) nur zusammen mit mind. einem bezahlten Ticket
  const zahlende = ticketArten.reduce((s, t) => s + (t.preis > 0 ? (anzahl[t.id] ?? 0) : 0), 0);
  const nurBegleitung = personen > 0 && zahlende === 0;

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

      {nurBegleitung ? (
        <Text style={styles.fehler} accessibilityLiveRegion="polite">
          Begleitpersonen sind gratis, aber nur zusammen mit mindestens einem Erwachsenen- oder
          Kinderticket. Bitte wähle noch ein Ticket dazu.
        </Text>
      ) : null}

      <PrimaerButton
        titel="Weiter zur Zahlung"
        deaktiviert={personen === 0 || nurBegleitung}
        onPress={() =>
          router.push({
            pathname: "/zahlung",
            params: { total: String(total), personen: String(personen) },
          })
        }
      />
      {/* 7.1 Befund 2: Abbrechen sichtbar */}
      <Knopf label="Abbrechen" onPress={() => router.back()} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  inhalt: { padding: abstand.m, gap: abstand.m },
  titel: { fontSize: 20, fontWeight: "700", color: farben.text },
  text: { fontSize: 16, color: farben.textSekundaer },
  total: { gap: abstand.s, marginTop: abstand.s },
  betrag: { fontSize: 20, fontWeight: "700", color: farben.text },
  fehler: { fontSize: 14, color: farben.fehler },
});
