import { router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useBesuch } from "@/components/besuch-context";
import { Knopf } from "@/components/knopf";
import { ticketArten } from "@/daten";
import { abstand, farben } from "@/theme";

export default function Tickets() {
  const { anzahl, setAnzahl } = useBesuch();
  const total = ticketArten.reduce((s, t) => s + (anzahl[t.id] ?? 0) * t.preis, 0);
  const stueck = ticketArten.reduce((s, t) => s + (anzahl[t.id] ?? 0), 0);

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={styles.inhalt}
    >
      <Text style={styles.titel}>Tickets für heute</Text>

      {ticketArten.map((t) => {
        const n = anzahl[t.id] ?? 0;
        return (
          <View key={t.id} style={styles.zeile}>
            <View style={styles.zeileText}>
              <Text style={styles.text}>{t.label}</Text>
              <Text style={styles.klein}>{t.preis === 0 ? "gratis" : `CHF ${t.preis}.–`}</Text>
            </View>
            <Zaehler
              label={t.label}
              wert={n}
              minus={() => setAnzahl(t.id, n - 1)}
              plus={() => setAnzahl(t.id, n + 1)}
            />
          </View>
        );
      })}

      <View style={styles.total}>
        <Text style={styles.text}>Total</Text>
        <Text style={styles.fett}>CHF {total}.–</Text>
      </View>

      <Knopf
        label="Weiter"
        haupt
        deaktiviert={stueck === 0}
        onPress={() => router.push("/zahlung")}
      />
    </ScrollView>
  );
}

function Zaehler(props: { label: string; wert: number; minus: () => void; plus: () => void }) {
  return (
    <View style={styles.zaehler}>
      <Pressable
        onPress={props.minus}
        accessibilityRole="button"
        accessibilityLabel={`${props.label} weniger`}
        style={styles.rund}
      >
        <Text style={styles.fett}>−</Text>
      </Pressable>
      <Text style={styles.zahl} accessibilityLabel={`${props.wert} ${props.label}`}>
        {props.wert}
      </Text>
      <Pressable
        onPress={props.plus}
        accessibilityRole="button"
        accessibilityLabel={`${props.label} mehr`}
        style={styles.rund}
      >
        <Text style={styles.fett}>+</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  inhalt: { padding: abstand.m, gap: abstand.m },
  titel: { fontSize: 20, fontWeight: "700", color: farben.text },
  zeile: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderColor: farben.flaeche,
    paddingVertical: abstand.s,
  },
  zeileText: { flex: 1 },
  text: { fontSize: 16, color: farben.text },
  klein: { fontSize: 14, color: farben.textSekundaer },
  fett: { fontSize: 18, fontWeight: "700", color: farben.text },
  zaehler: { flexDirection: "row", alignItems: "center", gap: abstand.s },
  rund: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: farben.rahmen,
    alignItems: "center",
    justifyContent: "center",
  },
  zahl: { fontSize: 18, minWidth: 24, textAlign: "center", color: farben.text },
  total: { flexDirection: "row", justifyContent: "space-between" },
});
