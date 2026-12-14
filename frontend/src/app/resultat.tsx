import { globalStyles } from "@/theme/global";
import { useLocalSearchParams, useRouter } from "expo-router";
import { ActivityIndicator, StyleSheet, Text, View, Image, FlatList, RefreshControl } from "react-native";
import { Recherche } from "./rechercher";
import { couleurs } from "@/theme/couleurs";
import { useQuery } from "@tanstack/react-query";
import apiClient from "@/lib/api-client";
import { Jeu } from "@/types/interfaces";
import JeuxItem from "@/components/JeuxItem";

export default function PageResultat() {
  const criteres = useLocalSearchParams<Recherche>();

  const { data: Jeux, isLoading, isError, refetch } = useQuery<Jeu>({
    queryKey: ['voyages', criteres],
    queryFn: () => { return apiClient.get(`/jeux`, { params: criteres }); },
  });

  return (
    <View style={globalStyles.container}>
      <Image source={require('../../assets/images/gamer.png')} style={styles.image}></Image>
      <Text style={styles.Textedereponse}>Nous avons {Jeux?.quantite} copies de {Jeux?.nom} en stock.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  Textedereponse:{
    color:"#10B981",
    fontSize:50
  },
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
});
