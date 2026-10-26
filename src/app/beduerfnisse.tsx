// H1: Profil ohne Hilfe einrichten
import { router } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useBesuch } from "@/components/besuch-context";
import { Auswahl, Knopf } from "@/components/knopf";
import { beduerfnisListe } from "@/daten";
import { abstand, farben } from "@/theme";

export default function Beduerfnisse() {
  const { beduerfnisse, toggleBeduerfnis } = useBesuch();

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={styles.inhalt}
    >
      <Text style={styles.titel}>Was brauchst du für deinen Besuch?</Text>
      <Text style={styles.text}>Mehrfachauswahl möglich. Später im Profil änderbar.</Text>

      <View style={styles.raster}>
        {beduerfnisListe.map((b) => (
          <View key={b.id} style={styles.zelle}>
            <Auswahl
              label={b.label}
              hinweis={b.hinweis}
              aktiv={beduerfnisse.includes(b.id)}
              onPress={() => toggleBeduerfnis(b.id)}
            />
          </View>
        ))}
      </View>

      <Knopf
        label="Weiter"
        haupt
        deaktiviert={beduerfnisse.length === 0}
        onPress={() => router.push("/tickets")}
      />
      <Knopf label="Überspringen" onPress={() => router.push("/tickets")} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  inhalt: { padding: abstand.m, gap: abstand.m },
  titel: { fontSize: 20, fontWeight: "700", color: farben.text },
  text: { fontSize: 16, color: farben.textSekundaer },
  raster: { flexDirection: "row", flexWrap: "wrap", marginHorizontal: -abstand.s / 2 },
  zelle: { width: "50%", padding: abstand.s / 2 },
});
