import { styleHeader } from "@/theme/global";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";

function App() {
  return (
    <Stack screenOptions={styleHeader}>
      <Stack.Screen
        name="index"
        options={{ title: "EXAMEN DE MATHIS GRAND", headerShown: true }}
      />
      <Stack.Screen
        name="vendre"
        options={{ title: "Vendre un jeux", headerShown: true }}
      />
      <Stack.Screen
        name="rechercher"
        options={{ title: "Rechercher un jeux", headerShown: true }}
      />
      <Stack.Screen
        name="resultat"
        options={{ title: "Resultats", headerShown: true }}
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
