// H1: Profil ohne Hilfe einrichten
import { useRouter } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useBesuch } from "@/components/besuch-context";
import { Auswahl, Knopf } from "@/components/knopf";
import { PrimaerButton } from "@/components/primaer-button";
import { beduerfnisListe } from "@/daten/zoo";
import { abstand, farben } from "@/theme";

export default function Beduerfnisse() {
  const router = useRouter();
  const { beduerfnisse, toggleBeduerfnis } = useBesuch();
  const anzahl = beduerfnisse.length;

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={styles.inhalt}
    >
      <Text style={styles.titel}>Was brauchst du für deinen Besuch?</Text>
      {/* 7.4 F3: Reihenfolge sichtbar machen – zuerst wählen, dann bestätigen */}
      <View style={styles.schritte}>
        <Text style={[styles.schritt, anzahl === 0 ? styles.schrittAktiv : null]}>
          ① Tippe an, was auf dich zutrifft
        </Text>
        <Text style={[styles.schritt, anzahl > 0 ? styles.schrittAktiv : null]}>
          ② Tippe unten auf «Weiter»
        </Text>
      </View>

      <View style={styles.raster}>
        {beduerfnisListe.map((b) => (
          <View key={b.id} style={styles.zelle}>
            <Auswahl
              label={b.label}
              hinweis={b.hinweis}
              aktiv={beduerfnisse.includes(b.id)}
              onPress={() => toggleBeduerfnis(b.id)}
              gross
            />
          </View>
        ))}
      </View>

      <Text style={styles.feedback} accessibilityLiveRegion="polite">
        {anzahl > 0
          ? `✓ ${anzahl} ausgewählt – jetzt auf «Weiter» tippen`
          : "Noch nichts ausgewählt. Du kannst das später im Profil ändern."}
      </Text>

      <PrimaerButton
        titel="Weiter"
        deaktiviert={anzahl === 0}
        onPress={() => router.push("/tickets")}
      />
      <Knopf label="Überspringen" onPress={() => router.push("/tickets")} />
      {/* 7.1 Befund 2: sichtbarer Weg zurück zusätzlich zum Pfeil oben */}
      <Knopf label="← Zurück zum Start" onPress={() => router.back()} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  inhalt: { padding: abstand.m, gap: abstand.m },
  titel: { fontSize: 20, fontWeight: "700", color: farben.text },
  schritte: { gap: 4 },
  schritt: { fontSize: 15, color: farben.textSekundaer },
  schrittAktiv: { color: farben.text, fontWeight: "700" },
  feedback: { fontSize: 14, color: farben.text },
  // 7.1 Befund 1: Kacheln untereinander statt nebeneinander
  raster: { gap: abstand.s },
  zelle: { width: "100%" },
});
