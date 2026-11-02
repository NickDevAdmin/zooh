import { Pressable, StyleSheet, Text } from "react-native";
import { abstand, farben } from "@/theme";

type Props = { titel: string; onPress: () => void; deaktiviert?: boolean };

// Die eine Hauptaktion pro Screen
export function PrimaerButton(props: Props) {
  const { titel, onPress, deaktiviert = false } = props;
  return (
    <Pressable
      onPress={onPress}
      disabled={deaktiviert}
      accessibilityRole="button"
      accessibilityLabel={titel}
      accessibilityState={{ disabled: deaktiviert }}
      style={({ pressed }) => [
        styles.button,
        deaktiviert ? styles.aus : null,
        pressed ? styles.gedrueckt : null,
      ]}
    >
      <Text style={styles.text}>{titel}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: farben.primaer,
    padding: abstand.m,
    minHeight: 48,
    borderRadius: 8,
    justifyContent: "center",
  },
  aus: { backgroundColor: farben.rahmen },
  gedrueckt: { opacity: 0.7 },
  text: { color: farben.primaerText, fontSize: 16, fontWeight: "700", textAlign: "center" },
});
