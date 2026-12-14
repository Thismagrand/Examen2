import { globalStyles } from "@/theme/global";
import { useLocalSearchParams } from "expo-router";
import { ActivityIndicator, StyleSheet, Text, View, Image } from "react-native";
import { Recherche } from "./rechercher";
import { couleurs } from "@/theme/couleurs";
import { useQuery } from "@tanstack/react-query";
import apiClient from "@/lib/api-client";

export default function PageResultat() {
  const criteres = useLocalSearchParams<Recherche>();

  return (
    <View style={globalStyles.container}>
      <Text>Résultat</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  titre: {
    fontSize: 16,
    color: couleurs.succes,
  },
  logo: {
    width: "100%",
    height: 250,

    borderRadius: 30,
  },
});
