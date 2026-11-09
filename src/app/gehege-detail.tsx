import { useLocalSearchParams, useRouter } from "expo-router";
import { ScrollView, StyleSheet, Text } from "react-native";
import { useBesuch } from "@/components/besuch-context";
import { HilfeKnopf, Knopf } from "@/components/knopf";
import { Platzhalter } from "@/components/platzhalter";
import { PrimaerButton } from "@/components/primaer-button";
import { stationen } from "@/daten/zoo";
import { abstand, farben } from "@/theme";

export default function GehegeDetail() {
  const router = useRouter();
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

      <Text style={styles.text}>
        Weg: {station.stufenlos ? "stufenlos erreichbar" : "nur über Treppe"}
      </Text>
      <Text style={styles.text}>Sicht im Sitzen: {station.sichtImSitzen}</Text>
      <Text style={styles.text}>Entfernung: {station.minuten} Min</Text>
      <Platzhalter label="Tier-Info: Audio / Text / Gebärden-Video" hoehe={80} />

      <Text style={styles.feedback} accessibilityLiveRegion="polite">
        {drin ? "✓ Ist in deiner Route" : "Noch nicht in deiner Route"}
      </Text>

      <PrimaerButton
        titel={drin ? "Bereits hinzugefügt" : "Zu meiner Route hinzufügen"}
        deaktiviert={drin}
        onPress={() => {
          zurRoute(station.id);
          router.back();
        }}
      />
      {/* 7.1 Befund 7: Hilfe rot und gut sichtbar */}
      <HilfeKnopf onPress={() => router.push("/hilfe")} />
      {/* 7.1 Befund 2: sichtbarer Weg zurück */}
      <Knopf label="← Zurück zur Karte" onPress={() => router.back()} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  inhalt: { padding: abstand.m, gap: abstand.m },
  titel: { fontSize: 20, fontWeight: "700", color: farben.text },
  text: { fontSize: 16, color: farben.text },
  feedback: { fontSize: 14, color: farben.text },
});
