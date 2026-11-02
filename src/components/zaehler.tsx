import { Pressable, StyleSheet, Text, View } from "react-native";
import { abstand, farben } from "@/theme";

type Props = {
  label: string;
  hinweis?: string;
  wert: number;
  onChange: (neu: number) => void;
  max?: number;
};

// Der Zähler kennt seinen Wert nicht selbst – der Screen besitzt ihn.
export function Zaehler({ label, hinweis, wert, onChange, max = 10 }: Props) {
  const knopf = (zeichen: string, name: string, neu: number, aus: boolean) => (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${label}: ${name}`}
      accessibilityState={{ disabled: aus }}
      disabled={aus}
      onPress={() => onChange(neu)}
      style={[styles.knopf, aus ? styles.knopfAus : null]}
    >
      <Text style={styles.zeichen}>{zeichen}</Text>
    </Pressable>
  );

  return (
    <View style={styles.zeile}>
      <View style={styles.beschriftung}>
        <Text style={styles.text}>{label}</Text>
        {hinweis ? <Text style={styles.hinweis}>{hinweis}</Text> : null}
      </View>
      {knopf("−", "eins weniger", Math.max(0, wert - 1), wert <= 0)}
      <Text style={styles.wert} accessibilityLiveRegion="polite">
        {wert}
      </Text>
      {knopf("+", "eins mehr", Math.min(max, wert + 1), wert >= max)}
    </View>
  );
}

const styles = StyleSheet.create({
  zeile: {
    flexDirection: "row",
    alignItems: "center",
    gap: abstand.s,
    paddingVertical: abstand.s,
    borderBottomWidth: 1,
    borderColor: farben.flaeche,
  },
  beschriftung: { flex: 1 },
  text: { fontSize: 16, color: farben.text },
  hinweis: { fontSize: 14, color: farben.textSekundaer },
  knopf: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: farben.rahmen,
    alignItems: "center",
    justifyContent: "center",
  },
  knopfAus: { opacity: 0.35 },
  zeichen: { fontSize: 24, color: farben.text },
  wert: { fontSize: 18, minWidth: 28, textAlign: "center", color: farben.text },
});
