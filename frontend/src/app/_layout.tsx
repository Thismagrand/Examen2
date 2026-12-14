import { styleHeader } from "@/theme/global";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";

function App() {
  return (
    <Stack screenOptions={styleHeader}>
      <Stack.Screen
        name="index"
        options={{ title: "EXAMEN DE VOTRE NOM", headerShown: true }}
      />
      <Stack.Screen
        name="vendre"
        options={{ title: "Un chat pour 2$", headerShown: true }}
      />
      <Stack.Screen
        name="rechercher"
        options={{ title: "Un chien pour 8$", headerShown: true }}
      />
      <Stack.Screen
        name="resultat"
        options={{ title: "Dogo", headerShown: false }}
      />
    </Stack>
  );
}

const queryClient = new QueryClient(); // Pour Tanstack-Query
export default function Main() {
  return (
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  );
}
