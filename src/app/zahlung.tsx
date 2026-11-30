import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Feld } from "@/components/feld";
import { Auswahl, Knopf } from "@/components/knopf";
import { PrimaerButton } from "@/components/primaer-button";
import { bezahlArten } from "@/daten/zoo";
import { abstand, farben } from "@/theme";

export default function Zahlung() {
  const router = useRouter();
  // Werte von der vorigen Seite (Parameter sind immer Text)
  const { total = "0", personen = "0" } = useLocalSearchParams<{ total: string; personen: string }>();

  const [email, setEmail] = useState("");
  const [art, setArt] = useState<string | null>(null);
  // 7.4 F2: merkt sich, ob schon einmal auf «bezahlen» getippt wurde
  const [versucht, setVersucht] = useState(false);

  const emailGueltig = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const bereit = emailGueltig && art !== null;

  // Fehler zeigen, sobald etwas falsch eingegeben wurde oder nach dem Tipp auf «bezahlen»
  const fehlerEmail =
    email.length === 0 && versucht
      ? "Bitte gib deine E-Mail ein. Dorthin schicken wir das Ticket."
      : email.length > 0 && !emailGueltig
        ? "Bitte eine E-Mail-Adresse mit @ und Endung eingeben, z. B. name@beispiel.ch."
        : undefined;
  const fehlerArt = art === null && versucht ? "Bitte wähle, wie du bezahlen möchtest." : undefined;

  function bezahlen() {
    if (!bereit) {
      setVersucht(true);
      return;
    }
    router.replace({
      pathname: "/ticket-qr",
      params: { email: email.trim(), total, personen, art: art ?? "" },
    });
  }

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={styles.inhalt}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.text}>
        {personen} {personen === "1" ? "Ticket" : "Tickets"}
      </Text>
      <Text style={styles.betrag}>Zu bezahlen: CHF {total}.–</Text>

      {/* 7.4 F4: Unsicherheit, ob echtes Geld abgebucht wird */}
      <View style={styles.infoBox}>
        <Text style={styles.infoText}>
          Testversion: Es wird kein Geld abgebucht. In der echten App bestätigst du die Zahlung
          danach in TWINT oder bei deiner Karte.
        </Text>
      </View>

      <Text style={styles.hinweis}>* = Pflichtfeld</Text>

      <Feld
        label="E-Mail für das Ticket *"
        placeholder="name@beispiel.ch"
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="email"
        value={email}
        onChangeText={setEmail}
        fehler={fehlerEmail}
      />

      <Text style={styles.label}>Bezahlart *</Text>
      {bezahlArten.map((b) => (
        <Auswahl key={b} label={b} aktiv={art === b} onPress={() => setArt(b)} />
      ))}
      {fehlerArt ? (
        <Text style={styles.fehler} accessibilityLiveRegion="polite">
          {fehlerArt}
        </Text>
      ) : null}

      {/* 7.4 F2: Der Grund steht direkt über dem Button, nicht weiter oben */}
      <Text style={[styles.status, bereit ? styles.bereit : null]} accessibilityLiveRegion="polite">
        {bereit
          ? "✓ Alles bereit zum Bezahlen."
          : !emailGueltig && art === null
            ? "Noch offen: E-Mail und Bezahlart."
            : !emailGueltig
              ? "Noch offen: E-Mail."
              : "Noch offen: Bezahlart."}
      </Text>

      {/* 7.4 F2: Button bleibt antippbar und zeigt beim Tippen, was fehlt */}
      <PrimaerButton titel={`CHF ${total}.– bezahlen`} onPress={bezahlen} />
      <Knopf label="← Abbrechen, zurück zu den Tickets" onPress={() => router.back()} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  inhalt: { padding: abstand.m, gap: abstand.m },
  text: { fontSize: 16, color: farben.textSekundaer },
  betrag: { fontSize: 20, fontWeight: "700", color: farben.text },
  label: { fontSize: 14, fontWeight: "700", color: farben.text },
  hinweis: { fontSize: 14, color: farben.textSekundaer },
  fehler: { fontSize: 14, color: farben.fehler },
  status: { fontSize: 16, fontWeight: "700", color: farben.text },
  bereit: { color: farben.primaer },
  infoBox: { backgroundColor: farben.flaeche, borderRadius: 8, padding: abstand.m },
  infoText: { fontSize: 14, color: farben.text },
});
