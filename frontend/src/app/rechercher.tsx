import { globalStyles } from "@/theme/global";
import { useRouter } from "expo-router";
import { StyleSheet, View, Image, Text } from "react-native";

export type Recherche = {
  // Bonnes vacances de Noël à tous! 🎄🎁
};

export default function PageRechercher() {
  const router = useRouter();

  return (
    <View style={globalStyles.container}>
      <Text>Rechercher</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  logo: {
    width: "100%",
    height: 250,

    borderRadius: 30,
  },
});
