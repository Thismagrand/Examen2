import FormulaireJeux, { FormulaireJeuxValeurs } from "@/components/formulaires/FormulaireJeux";
import FormulaireTrajet from "@/components/formulaires/FormulaireJeux";
import { TextInputAvecIcone } from "@/components/formulaires/TextInputAvecIcone";
import { globalStyles } from "@/theme/global";
import { useRouter } from "expo-router";
import { StyleSheet, View, Image, Text, TouchableOpacity } from "react-native";

export type Recherche = {
  nom: string
};

export default function PageRechercher() {
  const router = useRouter();

  function rechercher(data: FormulaireJeuxValeurs) {
    const objRecherche: Recherche = {
      nom: data.nom
    }


    router.push({ pathname: "/resultat", params: objRecherche })
    // alert("Rechercher")
  }

  return (
    <View style={globalStyles.container}>
      <Image source={require('../../assets/images/gamer.png')} style={styles.image}></Image>
      <FormulaireJeux mode="Rechercher" soumettreFormulaire={rechercher}></FormulaireJeux>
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
});

