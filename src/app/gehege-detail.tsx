import { router, useLocalSearchParams } from "expo-router";
import { ScrollView, StyleSheet, Text } from "react-native";
import { useBesuch } from "@/components/besuch-context";
import { Knopf } from "@/components/knopf";
import { Platzhalter } from "@/components/platzhalter";
import { stationen } from "@/daten";
import { abstand, farben } from "@/theme";

export default function GehegeDetail() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { route, zurRoute } = useBesuch();
  const station = stationen.find((s) => s.id === id) ?? stationen[0];
  const drin = route.includes(station.id);

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={styles.inhalt}
    >
      <Text style={styles.titel}>{station.name}</Text>
      <Platzhalter label="Bild des Geheges" hoehe={160} />

      <Text style={styles.text}>Weg: {station.stufenlos ? "stufenlos erreichbar" : "nur über Treppe"}</Text>
      <Text style={styles.text}>Sicht im Sitzen: {station.sichtImSitzen}</Text>
      <Text style={styles.text}>Entfernung: {station.minuten} Min</Text>
      <Platzhalter label="Tier-Info: Audio abspielen / Text / Gebärden-Video" hoehe={80} />

      <Knopf
        label={drin ? "Ist in deiner Route" : "Zu meiner Route hinzufügen"}
        haupt
        deaktiviert={drin}
        onPress={() => {
          zurRoute(station.id);
          router.back();
        }}
      />
      <Knopf label="Hilfe rufen" onPress={() => router.push("/hilfe")} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  inhalt: { padding: abstand.m, gap: abstand.m },
  titel: { fontSize: 20, fontWeight: "700", color: farben.text },
  text: { fontSize: 16, color: farben.text },
});
