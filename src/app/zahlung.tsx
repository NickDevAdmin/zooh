import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, Text } from "react-native";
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

  // Fehler erst zeigen, wenn etwas eingegeben wurde
  const emailGueltig = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const fehler =
    email.length > 0 && !emailGueltig
      ? "Bitte eine E-Mail-Adresse mit @ und Endung eingeben, z. B. name@beispiel.ch."
      : undefined;
  const bereit = emailGueltig && art !== null;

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

      <Feld
        label="E-Mail für das Ticket"
        placeholder="name@beispiel.ch"
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="email"
        value={email}
        onChangeText={setEmail}
        fehler={fehler}
      />

      <Text style={styles.label}>Bezahlart</Text>
      {bezahlArten.map((b) => (
        <Auswahl key={b} label={b} aktiv={art === b} onPress={() => setArt(b)} />
      ))}

      <Text style={styles.hinweis}>
        {bereit
          ? "Alles bereit."
          : !emailGueltig
            ? "Gib zuerst deine E-Mail ein."
            : "Wähle noch eine Bezahlart."}
      </Text>

      <PrimaerButton
        titel={`CHF ${total}.– bezahlen`}
        deaktiviert={!bereit}
        onPress={() =>
          router.replace({
            pathname: "/ticket-qr",
            params: { email: email.trim(), total, personen, art: art ?? "" },
          })
        }
      />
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
});
