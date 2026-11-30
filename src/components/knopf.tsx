import { Pressable, StyleSheet, Text, View } from "react-native";
import { abstand, farben } from "@/theme";

type Props = {
  label: string;
  onPress: () => void;
  haupt?: boolean; // genau eine Hauptaktion pro Screen
  deaktiviert?: boolean;
  pfeil?: boolean; // 7.1 Befund 6: Links als Button mit Pfeil
  hinweis?: string;
};

export function Knopf({ label, onPress, haupt = false, deaktiviert = false, pfeil = false, hinweis }: Props) {
  return (
    <Pressable
      onPress={onPress}
      disabled={deaktiviert}
      accessibilityRole="button"
      accessibilityLabel={hinweis ? `${label}, ${hinweis}` : label}
      accessibilityState={{ disabled: deaktiviert }}
      style={({ pressed }) => [
        styles.basis,
        haupt ? styles.haupt : styles.neben,
        pfeil ? styles.mitPfeil : null,
        deaktiviert && styles.deaktiviert,
        pressed && styles.gedrueckt,
      ]}
    >
      <View style={pfeil ? styles.pfeilText : null}>
        <Text style={[styles.text, haupt && styles.hauptText]}>{label}</Text>
        {hinweis ? <Text style={styles.hinweis}>{hinweis}</Text> : null}
      </View>
      {pfeil ? <Text style={styles.pfeil}>›</Text> : null}
    </Pressable>
  );
}

// 7.1 Befund 7: Hilfe gut sichtbar in Rot, auf jedem Screen gleich
export function HilfeKnopf({ onPress }: { onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel="Hilfe rufen"
      accessibilityHint="Shuttle oder Personal anfordern"
      style={({ pressed }) => [styles.basis, styles.hilfe, pressed && styles.gedrueckt]}
    >
      <Text style={styles.hilfeText}>! Hilfe rufen</Text>
    </Pressable>
  );
}

// Antippbare Auswahl (Kachel, Chip, Zeile) mit sichtbarem Zustand
type AuswahlProps = {
  label: string;
  hinweis?: string;
  aktiv: boolean;
  onPress: () => void;
  gross?: boolean; // 7.4 F6: grosser Titel, damit man nicht alle Untertexte lesen muss
};

export function Auswahl({ label, hinweis, aktiv, onPress, gross = false }: AuswahlProps) {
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
      <Text style={[styles.text, gross && styles.grossText, aktiv && styles.fett]}>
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
  mitPfeil: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: abstand.s,
  },
  pfeilText: { flex: 1, alignItems: "flex-start" },
  pfeil: { fontSize: 24, color: farben.text, marginLeft: abstand.s },
  hilfe: { backgroundColor: farben.fehler },
  hilfeText: { fontSize: 16, color: farben.primaerText, fontWeight: "700" },
  deaktiviert: { opacity: 0.4 },
  gedrueckt: { opacity: 0.7 },
  text: { fontSize: 16, color: farben.text },
  hauptText: { color: farben.primaerText, fontWeight: "700" },
  fett: { fontWeight: "700" },
  grossText: { fontSize: 19, fontWeight: "700" },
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
