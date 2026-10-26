import { Pressable, StyleSheet, Text } from "react-native";
import { abstand, farben } from "@/theme";

type Props = {
  label: string;
  onPress: () => void;
  haupt?: boolean; // genau eine Hauptaktion pro Screen
  deaktiviert?: boolean;
};

export function Knopf({ label, onPress, haupt = false, deaktiviert = false }: Props) {
  return (
    <Pressable
      onPress={onPress}
      disabled={deaktiviert}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: deaktiviert }}
      style={({ pressed }) => [
        styles.basis,
        haupt ? styles.haupt : styles.neben,
        deaktiviert && styles.deaktiviert,
        pressed && styles.gedrueckt,
      ]}
    >
      <Text style={[styles.text, haupt && styles.hauptText]}>{label}</Text>
    </Pressable>
  );
}

// Antippbare Auswahl (Kachel, Chip, Zeile) mit sichtbarem Zustand
type AuswahlProps = {
  label: string;
  hinweis?: string;
  aktiv: boolean;
  onPress: () => void;
};

export function Auswahl({ label, hinweis, aktiv, onPress }: AuswahlProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="checkbox"
      accessibilityLabel={hinweis ? `${label}, ${hinweis}` : label}
      accessibilityState={{ checked: aktiv }}
      style={({ pressed }) => [
        styles.auswahl,
        aktiv && styles.auswahlAktiv,
        pressed && styles.gedrueckt,
      ]}
    >
      <Text style={[styles.text, aktiv && styles.fett]}>
        {aktiv ? "✓ " : ""}
        {label}
      </Text>
      {hinweis ? <Text style={styles.hinweis}>{hinweis}</Text> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  basis: {
    minHeight: 48,
    borderRadius: 8,
    paddingHorizontal: abstand.m,
    alignItems: "center",
    justifyContent: "center",
  },
  haupt: { backgroundColor: farben.primaer },
  neben: {
    backgroundColor: farben.hintergrund,
    borderWidth: 1,
    borderColor: farben.rahmen,
  },
  deaktiviert: { opacity: 0.4 },
  gedrueckt: { opacity: 0.7 },
  text: { fontSize: 16, color: farben.text },
  hauptText: { color: farben.primaerText, fontWeight: "700" },
  fett: { fontWeight: "700" },
  auswahl: {
    minHeight: 48,
    minWidth: 44,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: farben.rahmen,
    backgroundColor: farben.hintergrund,
    padding: abstand.s,
    justifyContent: "center",
  },
  auswahlAktiv: { borderWidth: 3, borderColor: farben.text, backgroundColor: farben.flaeche },
  hinweis: { fontSize: 13, color: farben.textSekundaer, marginTop: 2 },
});
