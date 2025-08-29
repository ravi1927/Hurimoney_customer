import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  Linking,
  View,
  Alert,
} from 'react-native';
import QRCodeScanner from 'react-native-qrcode-scanner';
import { RNCamera } from 'react-native-camera';

const CodeView = () => {
  const onSuccess = (e) => {
    const data = e.data;
    if (data.startsWith('http')) {
      Linking.openURL(data).catch((err) =>
        Alert.alert('Error', 'Failed to open the link.',err)
      );
    } else {
      Alert.alert('Scanned Data', data);
    }
  };

  return (
    <View style={styles.container}>
      <QRCodeScanner
        onRead={onSuccess}
        flashMode={RNCamera.Constants.FlashMode.auto}
        reactivate={true}
        reactivateTimeout={1000}
        showMarker={true}
        topContent={
          <Text style={styles.centerText}>
            Scan a QR code to proceed.
          </Text>
        }
        bottomContent={
          <TouchableOpacity style={styles.buttonTouchable}>
            <Text style={styles.buttonText}>OK. Got it!</Text>
          </TouchableOpacity>
        }
      />
    </View>
  )
}

export default CodeView

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centerText: {
    fontSize: 18,
    padding: 16,
    color: '#333',
    textAlign: 'center',
  },
  buttonText: {
    fontSize: 18,
    color: '#007AFF',
  },
  buttonTouchable: {
    padding: 16,
    alignItems: 'center',
  },
});
