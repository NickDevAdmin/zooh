import { StyleSheet, Text, TextInput, View } from "react-native";
import type { TextInputProps } from "react-native";
import { abstand, farben } from "@/theme";

type Props = TextInputProps & { label: string; fehler?: string };

// Label bleibt sichtbar, Platzhalter ist nur ein Beispiel, Fehler steht am Feld.
export function Feld({ label, fehler, ...rest }: Props) {
  return (
    <View style={styles.gruppe}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[styles.eingabe, fehler ? styles.eingabeFehler : null]}
        placeholderTextColor={farben.textSekundaer}
        accessibilityLabel={label}
        accessibilityHint={fehler}
        {...rest}
      />
      {fehler ? (
        <Text style={styles.fehler} accessibilityLiveRegion="polite">
          {fehler}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  gruppe: { gap: abstand.s },
  label: { fontSize: 14, color: farben.text, fontWeight: "700" },
  eingabe: {
    borderWidth: 1,
    borderColor: farben.rahmen,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: farben.text,
    minHeight: 48,
  },
  eingabeFehler: { borderColor: farben.fehler, borderWidth: 2 },
  fehler: { color: farben.fehler, fontSize: 14 },
});
