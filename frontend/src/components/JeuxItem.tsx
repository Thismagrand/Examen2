import { couleurs } from "@/theme/couleurs";
import { Text, TouchableOpacity, View } from "react-native";
import { StyleSheet } from "react-native";
import { Jeu } from "@/types/interfaces";
import dayjs from "dayjs";
import "dayjs/locale/fr"

/*[{
  "arrivee": "Saint-Félicien",
  "conducteurId": "mPjlX7whzsaWquJOL5cLrNUCKo7NtLP9",
  "date": "2026-10-21T00:00:00.000Z",
  "depart": "Normandin",
  "id": 10, "placesDisponibles": 4,
  "placesTotales": 4,
  "prix": "15.00"
}]*/

interface JeuItemProps {
  quantite:number,
  nom:string
}

export default function JeuxItem(quantite:number, nom:string) {
  return (
    <View style={styles.VoyageItem}>
      <Text style={styles.details}>Nous avons {quantite} de {nom} en stock.</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  VoyageItem: {
    backgroundColor: couleurs.surface,
    padding: 16,
    marginVertical: 8,
    color: couleurs.texte,
    borderRadius: 8
  }, titre:
  {
    fontSize: 18,
    fontWeight: "bold",
    color: couleurs.texte,
    marginBottom: 8
  },
  details: {
    fontSize: 14,
    color: "#10B981"
  },
  actionButton: {
    marginTop: 12,
    alignSelf: "flex-start",
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: couleurs.primaire,
    borderRadius: 8
  }
})