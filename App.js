import React, { useState } from 'react';
import { View, Button, Image, StyleSheet } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';

export default function App() {
  const [permission, requestPermission] = useCameraPermissions();
  const [foto, setFoto] = useState(null);
  const [cameraRef, setCameraRef] = useState(null);

  if (!permission) {
    return <View />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Button
          title="Permitir acesso à câmera"
          onPress={requestPermission}
        />
      </View>
    );
  }

  async function tirarFoto() {
    if (cameraRef) {
      const resultado = await cameraRef.takePictureAsync();
      setFoto(resultado.uri);
    }
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        ref={(ref) => setCameraRef(ref)}
      />

      <Button
        title="Tirar Foto"
        onPress={tirarFoto}
      />

      {foto && (
        <Image
          source={{ uri: foto }}
          style={styles.imagem}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
  },
  camera: {
    flex: 1,
  },
  imagem: {
    width: 250,
    height: 250,
    alignSelf: 'center',
    marginTop: 10,
  },
});