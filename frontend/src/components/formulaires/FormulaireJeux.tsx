import { useState } from "react";
import { KeyboardAvoidingView, Platform, TouchableOpacity, View, StyleSheet, Text } from "react-native";
import { TextInputAvecIcone } from "./TextInputAvecIcone";

export type FormulaireJeuxValeurs = {
  nom: string;
  quantite: number;
};

interface FormulaireJeuxProps {
  soumettreFormulaire: (data: FormulaireJeuxValeurs) => void;
  mode: 'Rechercher' | 'Publier';
  desactiver?: boolean;
}

export default function FormulaireJeux({ mode, soumettreFormulaire, desactiver = false }: FormulaireJeuxProps) {
  const [nom, setNom] = useState<string>('');
  const [quantite, setQuantite] = useState<string>('');

  function gererOnPress() {
    if(nom && mode=='Rechercher'){
      soumettreFormulaire({ nom, quantite: Number(quantite) });
    }
    if(nom && mode=='Publier'&& quantite){
      soumettreFormulaire({ nom, quantite: Number(quantite) });
    }
    
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>

      {mode == 'Rechercher' && (
        <View style={styles.rowContainer}>
          <TextInputAvecIcone icone={"controller"}
            onChangeText={setNom}></TextInputAvecIcone>
          <TouchableOpacity style={styles.bouton} onPress={gererOnPress}>
            <Text style={styles.text}>Rechercher</Text>
          </TouchableOpacity>
        </View>)}

      {mode == 'Publier' && (
        <View style={styles.rowContainer}>
          <TextInputAvecIcone
            icone={"controller"}
            onChangeText={setNom}></TextInputAvecIcone>
          <TextInputAvecIcone
            icone={"numeric"}
            onChangeText={setQuantite}
            keyboardType='numeric'></TextInputAvecIcone>
          <TouchableOpacity style={styles.bouton} onPress={gererOnPress}>
            <Text style={styles.text}>Vendre</Text>
          </TouchableOpacity>
        </View>)}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  rowContainer: {
    // Par défaut en React Native, les containeurs flex sont en direction 'column' (un en dessous de l'autre).
    flexDirection: 'column', // flexDirection: 'row' => l'un à côté de l'autre
    // Espace entre les enfants du conteneur (TextInput)
    gap: 12,
  },
  rowInput: {
    // Occupe tout l'espace disponible de ton parent.
    // S'il y a 2 TextInput, chacun prendra 50% de la largeur du parent. Si 3, chacun prendra 33%, etc.
    flex: 1,
  }, text: {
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
  }
});