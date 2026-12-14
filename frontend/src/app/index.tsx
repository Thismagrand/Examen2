import { boutonStyles } from "@/theme/boutons";
import { globalStyles } from "@/theme/global";
import { Link } from "expo-router";
import { StyleSheet, Text, View, Image, TouchableOpacity, Button } from "react-native";

export default function PageAccueil() {
  return (
    <View style={globalStyles.container}>
      <Image source={require('../../assets/images/gamer.png')} style={styles.image}></Image>
      <Link href={"/vendre"} style={styles.bouton} asChild>
        <TouchableOpacity style={styles.bouton} >
          <Text style={styles.text}>Vendre un jeux</Text>
        </TouchableOpacity>
      </Link>
      <Link href={"/rechercher"} style={styles.bouton} asChild>
        <TouchableOpacity style={styles.bouton} >
          <Text style={styles.text}>Rechercher un jeu</Text>
        </TouchableOpacity>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  text: {
    color: "#ffffff",
    fontSize:20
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

