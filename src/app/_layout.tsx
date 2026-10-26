import { Stack } from "expo-router";
import { BesuchProvider } from "@/components/besuch-context";

export default function RootLayout() {
  return (
    <BesuchProvider>
      <Stack>
        <Stack.Screen name="index" options={{ title: "Zooh!" }} />
        <Stack.Screen name="beduerfnisse" options={{ title: "1 Bedürfnisse wählen" }} />
        <Stack.Screen name="tickets" options={{ title: "2 Ticketauswahl" }} />
        <Stack.Screen name="zahlung" options={{ title: "3 Zahlung" }} />
        <Stack.Screen name="ticket-qr" options={{ title: "4 Ticket mit QR-Code" }} />
        <Stack.Screen name="routenkarte" options={{ title: "5 Routenkarte" }} />
        <Stack.Screen name="gehege-detail" options={{ title: "6 Gehege-Detail" }} />
        <Stack.Screen name="hilfe" options={{ title: "7 Hilfe rufen" }} />
      </Stack>
    </BesuchProvider>
  );
}
