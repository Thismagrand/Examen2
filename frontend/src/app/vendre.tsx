import apiClient from "@/lib/api-client";
import { couleurs } from "@/theme/couleurs";
import { formulaireStyles } from "@/theme/formulaires";
import { globalStyles } from "@/theme/global";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { StyleSheet, Text, View, Image } from "react-native";

export default function PageVendre() {
  const queryClient = useQueryClient();

  return (
    <View style={globalStyles.container}>
      <Text>Vendre</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  messageOK: {
    color: couleurs.succes,
    fontSize: 16,
  },
  logo: {
    width: "100%",
    height: 250,

    borderRadius: 30,
  },
});
