import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Alert,
  Dimensions,
  Modal,
  SafeAreaView,
  PermissionsAndroid,
  Platform,
  ActivityIndicator
} from 'react-native';
import { launchCamera } from 'react-native-image-picker';
import { useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import axios from 'axios';

const { width } = Dimensions.get('window');

const Createaccountcapture = () => {
  const [imageUri, setImageUri] = useState(null);
  const [imageBase64, setImageBase64] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [loading, setLoading] = useState(false); // ✅ Loader state

  const idnumber = useSelector((state) => state.user.idNumber);
  const navigation = useNavigation();
  const { t } = useTranslation();

  useEffect(() => {
    const requestCameraPermission = async () => {
      if (Platform.OS === 'android') {
        try {
          const granted = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.CAMERA,
            {
              title: 'Camera Permission',
              message: 'App needs access to your camera',
              buttonNeutral: 'Ask Me Later',
              buttonNegative: 'Cancel',
              buttonPositive: 'OK',
            }
          );
          if (granted === PermissionsAndroid.RESULTS.GRANTED) {
            openCamera();
          } else {
            Alert.alert('Permission Denied', 'Camera access is required to take photos.');
          }
        } catch (err) {
          console.warn(err);
        }
      } else {
        openCamera(); // iOS
      }
    };

    requestCameraPermission();
  }, []);

  const openCamera = () => {
    launchCamera(
      {
        mediaType: 'photo',
        cameraType: 'front',
        includeBase64: true,
        quality: 0.8,
        saveToPhotos: false,
      },
      response => {
        if (response.didCancel) {
          console.log('User cancelled camera');
        } else if (response.errorCode) {
          console.warn('Camera error:', response.errorCode, response.errorMessage);
          Alert.alert('Error', response.errorMessage || 'Camera failed to open');
        } else if (response.assets && response.assets.length > 0) {
          const asset = response.assets[0];

          const fileSizeKB = asset.fileSize / 1024;
          if (fileSizeKB > 1000) {
            Alert.alert('Error', 'Image size should not exceed 1 MB.');
            return;
          }

          setImageUri(asset.uri);
          setImageBase64(asset.base64);
        }
      }
    );
  };

  const Handleproceed = async () => {
    if (!imageBase64) {
      Alert.alert('Error', 'Please capture a photo first!');
      return;
    }

    console.log('image',imageBase64)

    const payload = {
      idnumber: idnumber,
      image: imageBase64,
    };

    try {
      setLoading(true); // ✅ Show loader
      const response = await axios.post(
        'https://aptiway.com/hurimoney/customerimg.php',
        payload,
        {
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );
      setLoading(false); // ✅ Hide loader

      if (response.data.status === 'success' || response.status === 200) {
        setModalVisible(true);
      } else {
        Alert.alert('Upload Failed', response.data.message || 'Please try again');
      }
    } catch (error) {
      setLoading(false); // ✅ Hide loader
      console.error('API Error:', error);
      Alert.alert('Upload Failed', 'Could not upload image. Try again.');
    }
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.container}>
        {imageUri && (
          <View style={styles.imageWrapper}>
            <View style={styles.circleMask}>
              <Image source={{ uri: imageUri }} style={styles.imageInsideCircle} />
            </View>
          </View>
        )}

        {!modalVisible && (
          <View style={styles.footer}>
            <TouchableOpacity onPress={Handleproceed} style={styles.buttonContainer} disabled={loading}>
              <LinearGradient
                colors={['#730101', '#A20101']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.gradientBtn}
              >
                {loading ? (
                  <ActivityIndicator size="small" color="#fff" /> // ✅ Loader inside button
                ) : (
                  <Text style={styles.buttonText}>{t('Capture')}</Text>
                )}
              </LinearGradient>
            </TouchableOpacity>

            {!loading && (
              <TouchableOpacity onPress={openCamera}>
                <Text style={styles.retryText}>{t('Retry')}</Text>
              </TouchableOpacity>
            )}
          </View>
        )}
      </View>

      {/* ✅ Success Modal */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Image source={require('../assets/sucess.png')} />
            <Text style={styles.modalTitle}>{t('Success')}</Text>
            <Text style={styles.modalSubtitle}>{t('Photo has been captured')}</Text>
            <Text style={styles.modalSubtitle}>{t('successfully')}</Text>
            <TouchableOpacity
              style={styles.shadowWrapper}
              onPress={() => {
                setModalVisible(false);
                navigation.navigate('Createaccountpin');
              }}
            >
              <LinearGradient
                colors={['#730101', '#A20101']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.gradientBtnmodal}
              >
                <Text style={styles.modalButtonText}>{t('Proceed')}</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default Createaccountcapture;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 60,
  },
  imageWrapper: {
    flex: 1,
    justifyContent: 'center',
  },
  circleMask: {
    width: 250,
    height: 250,
    borderRadius: 125,
    overflow: 'hidden',
    alignSelf: 'center',
    backgroundColor: '#ccc',
  },
  imageInsideCircle: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  footer: {
    width: '100%',
    paddingVertical: 30,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    alignItems: 'center',
  },
  retryText: {
    color: '#fff',
    fontSize: 14,
    fontFamily: 'Montserrat',
    fontStyle: 'normal',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
    width: 300,
    elevation: 10,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#A20101',
    marginBottom: 8,
    fontFamily: 'Montserrat',
    fontStyle: 'normal',
  },
  modalSubtitle: {
    fontSize: 12,
    color: '#828181',
    textAlign: 'center',
    marginBottom: 5,
    fontFamily: 'Montserrat',
    fontStyle: 'normal',
  },
  shadowWrapper: {
    width: '97%',
    borderRadius: 8,
    marginVertical: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 6,
    overflow: 'visible',
    alignSelf: 'center',
  },
  buttonContainer: {
    borderRadius: 8,
    marginVertical: 8,
    overflow: 'hidden',
  },
  gradientBtn: {
    width: 280,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
  },
  gradientBtnmodal: {
    paddingVertical: 17,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    width: '100%',
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
    fontFamily: 'Montserrat',
  },
  modalButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
    fontFamily: 'Montserrat',
  },
});
