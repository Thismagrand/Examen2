import FormulaireJeux, { FormulaireJeuxValeurs } from "@/components/formulaires/FormulaireJeux";
import { TextInputAvecIcone } from "@/components/formulaires/TextInputAvecIcone";
import apiClient from "@/lib/api-client";
import { couleurs } from "@/theme/couleurs";
import { formulaireStyles } from "@/theme/formulaires";
import { globalStyles } from "@/theme/global";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { router } from "expo-router";
import { StyleSheet, Text, View, Image, TextInput, TouchableOpacity, Button } from "react-native";


export default function PageVendre() {
  const queryClient = useQueryClient();

  const { mutate: publierJeux, isPending, isSuccess, isError, error } = useMutation({
    mutationFn: (data: FormulaireJeuxValeurs) => apiClient.post('/jeux', {
      nom: data.nom,
      quantite: data.quantite,
    }),
  });

  return (
    <View style={globalStyles.container}>
      <Image source={require('../../assets/images/gamer.png')} style={styles.image}></Image>
      {isSuccess && <Text style={styles.messageOK}>Voyage publié avec succès !</Text>}
      {isError && <Text style={formulaireStyles.messageErreur}>{error.message}</Text>}
      <FormulaireJeux mode="Publier" soumettreFormulaire={publierJeux}></FormulaireJeux>
    </View>
  );
}

const styles = StyleSheet.create({
  text: {
    color: "#ffffff",
    fontSize: 20
  },
  bouton: {
    marginVertical: 10,
    backgroundColor: "#007Aff",
    justifyContent: "center",
    alignContent: "center",
    alignItems: "center",
    alignSelf: "center",
    width: "100%",
    height: 50,
    borderRadius: 10,
    color: "#ffffff"
  },
  image: {
    marginTop: 50,
    width: "100%",
    height: 450,
    resizeMode: "contain",
    borderRadius: 30,
    marginBottom: 50
  },
  logo: {
    width: "100%",
    height: 250,

    borderRadius: 30,
  },
  messageOK: {
    color: '#10B981',
    fontSize: 16,
  }
});
