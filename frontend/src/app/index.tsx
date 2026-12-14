import { boutonStyles } from "@/theme/boutons";
import { globalStyles } from "@/theme/global";
import { Link } from "expo-router";
import { StyleSheet, Text, View, Image, TouchableOpacity } from "react-native";

export default function PageAccueil() {
  return (
    <View style={globalStyles.container}>
      <Text>Index</Text>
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
