import { StyleSheet } from 'react-native';
import { couleurs } from "./couleurs";


export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: couleurs.header,
    //paddingTop: 60,
    paddingHorizontal: 20,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

});

export const styleHeader = {
  headerShown: true,
  headerShadowVisible: false,
  headerStyle: {
    backgroundColor: couleurs.header,
  },
  headerTintColor: couleurs.texte,
  headerTitleStyle: {
    fontWeight: 'bold' as const,
  },
  contentStyle: {
    backgroundColor: couleurs.background
  }
};




