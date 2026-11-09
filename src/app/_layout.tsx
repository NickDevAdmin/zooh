import { Stack } from "expo-router";
import { BesuchProvider } from "@/components/besuch-context";

// Hauptflow: Start → 1 Bedürfnisse → 2 Tickets → 3 Zahlung → 4 Ticket → 5 Routenkarte → 6 Gehege
// Von 5 und 6 jederzeit: 7 Hilfe rufen. Zurück immer über den Pfeil in der Kopfzeile.
export default function RootLayout() {
  return (
    <BesuchProvider>
      {/* 7.1 Befund 2: Zurück-Pfeil zusätzlich mit Text, wo das System es erlaubt */}
      <Stack screenOptions={{ headerBackTitle: "Zurück", headerBackButtonDisplayMode: "default" }}>
        <Stack.Screen name="index" options={{ title: "Zooh!" }} />
        <Stack.Screen name="beduerfnisse" options={{ title: "1 Bedürfnisse wählen" }} />
        <Stack.Screen name="tickets" options={{ title: "2 Ticketauswahl" }} />
        <Stack.Screen name="zahlung" options={{ title: "3 Zahlung" }} />
        <Stack.Screen name="ticket-qr" options={{ title: "4 Ticket mit QR-Code" }} />
        <Stack.Screen name="routenkarte" options={{ title: "5 Routenkarte" }} />
        <Stack.Screen name="gehege-detail" options={{ title: "6 Gehege-Detail" }} />
        <Stack.Screen name="hilfe" options={{ title: "7 Hilfe rufen" }} />
        <Stack.Screen name="programm/[id]" options={{ title: "Programm" }} />
      </Stack>
    </BesuchProvider>
  );
}
