import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, Switch, Text, View } from "react-native";
import { Platzhalter } from "@/components/platzhalter";
import { PrimaerButton } from "@/components/primaer-button";
import { findeProgrammpunkt } from "@/daten/programm";
import { abstand, farben } from "@/theme";

export default function ProgrammpunktScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const punkt = findeProgrammpunkt(id);
  const [erinnerung, setErinnerung] = useState(false);

  if (!punkt) {
    return (
      <View style={styles.inhalt}>
        <Stack.Screen options={{ title: "Nicht gefunden" }} />
        <Text style={styles.text}>Diesen Programmpunkt gibt es nicht.</Text>
        <PrimaerButton titel="Zurück zur Karte" onPress={() => router.back()} />
      </View>
    );
  }

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={styles.inhalt}
    >
      <Stack.Screen options={{ title: punkt.titel }} />
      <Text style={styles.titel}>{punkt.zeit} Uhr · {punkt.ort}</Text>
      <Platzhalter label={`Bild: ${punkt.titel}`} hoehe={140} />
      <Text style={styles.text}>
        Weg: {punkt.stufenlos ? "stufenlos erreichbar" : "nur über Treppe"}
      </Text>
      <Text style={styles.text}>
        Kommentar: {punkt.liveText ? "mit Live-Text auf dem Handy" : "nur gesprochen"}
      </Text>

      <View style={styles.zeile}>
        <Text style={styles.text}>Erinnerung 10 Min vorher</Text>
        <Switch
          value={erinnerung}
          onValueChange={setErinnerung}
          accessibilityLabel="Erinnerung 10 Minuten vorher"
          trackColor={{ true: farben.primaer, false: farben.rahmen }}
        />
      </View>
      <Text style={styles.feedback} accessibilityLiveRegion="polite">
        {erinnerung ? `Erinnerung aktiv – um ${punkt.zeit} Uhr minus 10 Min` : "Keine Erinnerung"}
      </Text>

      <PrimaerButton titel="Zurück zur Karte" onPress={() => router.back()} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  inhalt: { padding: abstand.m, gap: abstand.m },
  titel: { fontSize: 18, fontWeight: "700", color: farben.text },
  text: { fontSize: 16, color: farben.text, flexShrink: 1 },
  zeile: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", minHeight: 48 },
  feedback: { fontSize: 14, color: farben.textSekundaer },
});
