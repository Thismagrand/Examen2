import { Modal, Pressable, StyleSheet } from 'react-native';

interface PopupProps {
  visible: boolean;
  setVisible: (visible: boolean) => void;
  children: React.ReactNode; // Props spécial en React pour passer un autre composant en tant qu'enfant (ex. <Popup><MonComposant /></Popup>)
}

// Documentation officielle : https://reactnative.dev/docs/modal
export function Popup({ visible, setVisible, children }: PopupProps) {

  const fermerModal = () => setVisible(false);

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={fermerModal}>

      {/* Zone de fond cliquable pour fermer la modale */}
      <Pressable style={styles.fond} onPress={fermerModal}>

        {/* 2e Pressable sans onPress : Astuce pour stopper la propagation de l'événement onPress sur le calendrier.
          En React Native, les événements se propagent aux parents. Si on ne fait rien, l'événement onPress se propage au Pressable parent et fermerait le modale. */}
        <Pressable style={styles.contenu}>

          {/* Contenu du popup */}
          {children}
        </Pressable>

      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  fond: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  contenu: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    width: '90%',
    maxWidth: 400,
  },
});
