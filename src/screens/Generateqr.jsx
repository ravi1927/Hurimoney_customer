import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  TextInput,
  Alert,
  ActivityIndicator,
  Platform,
  PermissionsAndroid,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import QRCode from 'react-native-qrcode-svg';
import ViewShot from 'react-native-view-shot';
import Share from 'react-native-share';
import RNFS from 'react-native-fs';

const Generateqr = () => {
    const navigation = useNavigation();
  const qrRef = useRef(null);
  const [amount, setAmount] = useState('');
  const [message, setMessage] = useState('');
  const [generatedValue, setGeneratedValue] = useState(null);
  const [busy, setBusy] = useState(false);

  const buildPayload = () => {
    return JSON.stringify({
      amount: amount || '0',
      message: message || '',
      timestamp: Date.now(),
    });
  };

  const onGenerate = () => {
    if (!amount.trim()) {
      Alert.alert('Amount required', 'Please enter an amount to generate QR.');
      return;
    }
    setGeneratedValue(buildPayload());
  };

  const requestSavePermissionAndroid = async () => {
    if (Platform.OS !== 'android') return true;
    try {
      // For newer Android versions WRITE_EXTERNAL_STORAGE may be ignored, but request anyway for broad support
      const granted = await PermissionsAndroid.requestMultiple([
        PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
        PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
      ]);
      return (
        granted['android.permission.WRITE_EXTERNAL_STORAGE'] === PermissionsAndroid.RESULTS.GRANTED ||
        granted['android.permission.WRITE_EXTERNAL_STORAGE'] === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN
      );
    } catch (err) {
      console.warn('Permission error', err);
      return false;
    }
  };

  const captureAndShare = async () => {
    if (!generatedValue) {
      Alert.alert('Nothing to share', 'Generate the QR code first.');
      return;
    }
    try {
      setBusy(true);
      const uri = await qrRef.current.capture
        ? await qrRef.current.capture()
        : await ViewShot.captureRef(qrRef, { format: 'png', quality: 1 });

      await Share.open({
        url: uri,
        type: 'image/png',
        failOnCancel: false,
      });
    } catch (e) {
      console.warn(e);
      Alert.alert('Share failed', 'Could not share the QR code.');
    } finally {
      setBusy(false);
    }
  };

  const captureAndSave = async () => {
    if (!generatedValue) {
      Alert.alert('Nothing to save', 'Generate the QR code first.');
      return;
    }
    try {
      if (Platform.OS === 'android') {
        const hasPerm = await requestSavePermissionAndroid();
        if (!hasPerm) {
          Alert.alert('Permission denied', 'Cannot save image without permission.');
          return;
        }
      }
      setBusy(true);
      const uri = await ViewShot.captureRef(qrRef, {
        format: 'png',
        quality: 1,
      }); // returns file:// path

      if (Platform.OS === 'android') {
        const destDir = `${RNFS.ExternalStorageDirectoryPath}/Pictures`;
        // ensure directory exists
        await RNFS.mkdir(destDir).catch(() => { /* ignore if exists */ });
        const destPath = `${destDir}/hurimoney_qr_${Date.now()}.png`;
        await RNFS.copyFile(uri, destPath);
        Alert.alert('Saved', 'QR code saved to Pictures.'); // gallery may index soon
      } else {
        // iOS fallback: share sheet because saving to Photos without native bridge is complex here
        await Share.open({
          url: uri,
          type: 'image/png',
          failOnCancel: false,
          message: 'QR code (save manually to Photos)',
        });
      }
    } catch (e) {
      console.warn(e);
      Alert.alert('Save failed', 'Could not save the QR code.');
    } finally {
      setBusy(false);
    }
  };


  return (
    <View style={styles.root}>
      {/* Header */}
      <View style={styles.headerContainer}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image
            source={require('../assets/backarrow.png')}
            style={styles.backIcon}
          />
        </TouchableOpacity>
        <Text style={styles.title}>Generate Custom QR</Text>
        <Image source={require('../assets/merchant.jpg')} style={styles.logo} />
      </View>

      {/* Form */}
      <View style={styles.form}>
        <Text style={styles.label}>Amount</Text>
        <TextInput
          placeholder="Enter amount"
          value={amount}
          onChangeText={setAmount}
          keyboardType="numeric"
          style={[styles.input, { color: '#222' }]}
        />

        <Text style={[styles.label, { marginTop: 16 }]}>
          Message (optional)
        </Text>
        <TextInput
          placeholder="Add a note"
          value={message}
          onChangeText={setMessage}
          style={[styles.input, { color: '#222' }]}
        />

        <TouchableOpacity style={styles.generateButton} onPress={onGenerate}>
          <Text style={styles.generateText}>Generate QR code</Text>
        </TouchableOpacity>
      </View>

      {/* QR Display */}
      <View style={styles.qrSection}>
        <ViewShot ref={qrRef} style={styles.qrBox} options={{ result: 'tmpfile' }}>
          {generatedValue ? (
            <QRCode
              value={generatedValue}
              size={220}
            //   quietZone={10}
              backgroundColor="white"
            />
          ) : (
            <View style={styles.placeholder}>
              <Text style={styles.placeholderText}>Your QR will appear here</Text>
            </View>
          )}
        </ViewShot>

        <View style={styles.actionRow}>
          <TouchableOpacity onPress={captureAndSave} style={styles.iconButton}>
            <Image
              source={require('../assets/qrcode.png')}
              style={styles.actionIcon}
            />
            <Text style={styles.actionLabel}>Download</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={captureAndShare} style={styles.iconButton}>
            <Image
              source={require('../assets/share.png')}
              style={styles.actionIcon}
            />
            <Text style={styles.actionLabel}>Share</Text>
          </TouchableOpacity>
        </View>

        {busy && (
          <View style={styles.busyOverlay}>
            <ActivityIndicator size="large" />
          </View>
        )}
      </View>

      {/* Close Button */}
      <View style={{ paddingHorizontal: 20, marginTop: 30 }}>
        <TouchableOpacity
          style={styles.closeBtn}
          onPress={() => navigation.goBack()}
          disabled={busy}
        >
          <Text style={styles.closeText}>Close</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

export default Generateqr

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 24,
  },
  headerContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  backIcon: {
    width: 20,
    height: 20,
    tintColor: '#000',
    resizeMode: 'contain',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#A20101',
    flex: 1,
    textAlign: 'center',
    fontFamily: 'Montserrat',
  },
  logo: {
    width: 36,
    height: 36,
    resizeMode: 'contain',
  },
  form: {
    paddingHorizontal: 20,
    marginTop: 10,
  },
  label: {
    fontSize: 12,
    color: '#444',
    marginBottom: 6,
    fontWeight: '500',
    fontFamily: 'Montserrat',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 16,
    fontSize: 14,
    backgroundColor: '#fafafa',
    fontFamily: 'Montserrat',
  },
  generateButton: {
    marginTop: 24,
    backgroundColor: '#A20101',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#A20101',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  generateText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'Montserrat',
  },
  qrSection: {
    marginTop: 30,
    alignItems: 'center',
    paddingHorizontal: 20,
    position: 'relative',
  },
  qrBox: {
    width: 240,
    height: 240,
    borderRadius: 16,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    borderWidth: 1,
    borderColor: '#eee',
  },
  placeholder: {
    width: '100%',
    height: '100%',
    borderRadius: 16,
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: '#ccc',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  placeholderText: {
    color: '#999',
    textAlign: 'center',
  },
  actionRow: {
    flexDirection: 'row',
    marginTop: 16,
    gap: 32,
    justifyContent: 'center',
  },
  iconButton: {
    alignItems: 'center',
    marginHorizontal: 10,
  },
  actionIcon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
    marginBottom: 4,
  },
  actionLabel: {
    fontSize: 12,
    color: '#444',
    fontFamily: 'Montserrat',
  },
  closeBtn: {
    backgroundColor: '#A20101',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  closeText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'Montserrat',
  },
  busyOverlay: {
    position: 'absolute',
    inset: 0,
    backgroundColor: 'rgba(255,255,255,0.7)',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
  },
});