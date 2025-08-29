
import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Modal,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Image } from 'react-native-elements';
import LinearGradient from 'react-native-linear-gradient';
import { useTranslation } from 'react-i18next';

export default function CreateaccountOtp() {
   const [otp, setOtp] = useState(['', '', '', '']);
  const inputRefs = useRef([]);
  const navigation = useNavigation();
  const [modalVisible, setModalVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(null);
  const { t } = useTranslation();

  const handleChange = (text, index) => {
    if (text.length > 1) return;

    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    if (text && index < 3) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleVerify = () => {
    setModalVisible(true);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.instruction}>
        {t('Please enter the OTP received to')}
        {'\n'}
        {t('validate Mobile number')}
      </Text>
      <Text style={styles.phone}>{t('OTP')}</Text>

      <View style={styles.otpContainer}>
        {otp.map((digit, index) => (
          <TextInput
            key={index}
            ref={ref => (inputRefs.current[index] = ref)}
            style={[
              styles.otpInput,
              activeIndex === index && styles.activeOtpInput,
            ]}
            keyboardType="number-pad"
            maxLength={1}
            value={digit}
            onChangeText={text => handleChange(text, index)}
            onFocus={() => setActiveIndex(index)}
            onBlur={() => setActiveIndex(null)}
          />
        ))}
      </View>

      {!modalVisible && (
        <TouchableOpacity onPress={handleVerify}>
          <LinearGradient
            colors={['#730101', '#A20101']}
            style={styles.button}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Text style={styles.buttonText}>{t('Proceed')}</Text>
          </LinearGradient>
        </TouchableOpacity>
      )}

      {/* Success Modal */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Image
              source={require('../assets/sucess.png')}
              style={styles.successImage}
            />
            <Text style={styles.modalTitle}>{t('Success')}</Text>
            <Text style={styles.modalSubtitle}>
              {t('OTP has been successfully verified')}
            </Text>

            <TouchableOpacity
              onPress={() => {
                setModalVisible(false);
                navigation.navigate('Createaccountdocuments');
              }}
              style={styles.modalButtonWrapper}
            >
              <LinearGradient
                colors={['#730101', '#A20101']}
                style={styles.modalGradientButton}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <Text style={styles.modalButtonText}>{t('Proceed')}</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 24,
    alignItems: 'center',
    paddingTop: 60,
  },
  instruction: {
    fontSize: 16,
    color: '#818181',
    textAlign: 'center',
    lineHeight: 24,
    fontFamily: 'Montserrat',
    fontWeight: '500',
    fontStyle: 'normal',
    paddingHorizontal: 20,
    paddingTop: '30%',
    paddingBottom: 20,
  },
  phone: {
    fontSize: 30,
    fontFamily: 'Montserrat',
    fontWeight: '600',
    color: '#A20101',
    marginVertical: 10,
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 30,
    width: '80%',
  },
  otpInput: {
    width: 60,
    height: 60,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    textAlign: 'center',
    fontSize: 24,
    color: '#000',
  },
  activeOtpInput: {
    borderColor: '#3B82F6', // blue border on focus
    borderWidth: 2,
  },
  button: {
    height: 60,
  width: 280,
  borderRadius: 8,
  marginTop: 40,
  justifyContent: 'center',  
  alignItems: 'center', 
  shadowOpacity: 0.2,
  shadowRadius: 5,
  shadowOffset: { width: 0, height: 3 },
  boxShadow:'0 4px 8px 0 rgba(0, 0, 0, 0.25)'
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'Montserrat',
    fontStyle:'normal',
    textAlign:'center',
    justifyContent:'center',
    alignItems:'cenetr'
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(7, 5, 5, 0.7);',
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
    fontWeight: '600',
    color: '#A20101',
    marginBottom: 8,
    fontFamily:'Montserrat',
    fontStyle:'normal'
  },
  modalSubtitle: {
    fontSize: 12,
    color: '#828181',
    textAlign: 'center',
    marginBottom: 20,
    fontFamily:'Montserrat',
    fontStyle:'normal'
  },
  modalButtonWrapper: {
    width: '97%',
    borderRadius: 8,
    overflow: 'hidden',
    alignSelf: 'center',
    marginTop: 20,

    shadowOpacity: 0.2,
  shadowRadius: 5,
  shadowOffset: { width: 0, height: 3 },
  boxShadow:'0 4px 8px 0 rgba(0, 0, 0, 0.25)'
    
  },
  modalGradientButton: {
    paddingVertical: 16,
    alignItems: 'center',
    borderRadius: 8,
  },
  modalButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '400',
    fontFamily: 'Montserrat',
    fontStyle:'normal'
  },
  successImage: {
    width: 190,
    height: 150,
    resizeMode: 'contain',
    marginBottom: 20,
  },
});

