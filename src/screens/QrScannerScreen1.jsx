import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, PermissionsAndroid, Platform } from 'react-native';
import { CameraKitCameraScreen } from 'react-native-camera-kit';

const QrScannerScreen = () => {
    const [cameraPermission, setCameraPermission] = useState(false);
  const [qrCodeValue, setQrCodeValue] = useState('');

  const requestPermission = async () => {
    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.CAMERA,
        {
          title: 'Camera Permission',
          message: 'App needs permission for camera access',
          buttonPositive: 'OK',
        }
      );
      setCameraPermission(granted === PermissionsAndroid.RESULTS.GRANTED);
    } else {
      setCameraPermission(true);
    }
  };

  useEffect(() => {
    requestPermission();
  }, []);

  if (!cameraPermission) {
    return <Text style={styles.text}>Requesting Camera Permission...</Text>;
  }


  return (
    <View style={styles.container}>
      <CameraKitCameraScreen
        showFrame={true}
        scanBarcode={true}
        laserColor={'blue'}
        frameColor={'yellow'}
        colorForScannerFrame={'black'}
        onReadCode={(event) => setQrCodeValue(event.nativeEvent.codeStringValue)}
      />
      <Text style={styles.result}>QR Code: {qrCodeValue}</Text>
    </View>
  );
}

export default QrScannerScreen

const styles = StyleSheet.create({
  container: { flex: 1 },
  text: { flex: 1, textAlign: 'center', marginTop: 50 },
  result: {
    position: 'absolute',
    bottom: 50,
    left: 20,
    right: 20,
    color: '#fff',
    fontSize: 18,
    backgroundColor: 'black',
    padding: 10,
    borderRadius: 8,
  },
});

