import React, { useRef, useState, useEffect } from 'react';
import Icon from 'react-native-vector-icons/FontAwesome';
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
import {useSelector } from 'react-redux';
import i18n from '../i18n';
import axios from 'axios';
const Createaccountpin = () => {
    const [otp, setOtp] = useState(['', '', '', '']);
       const idnumber = useSelector((state) => state.user.idNumber);
      const inputRefs = useRef([]);
      const navigation = useNavigation();
      const [modalVisible, setModalVisible] = useState(false);
    const [focusedIndex, setFocusedIndex] = useState(null);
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
    
      
    
       const handleVerify = async () => {

        const pin = otp.join('');
    if (pin.length !== 4) {
      //Alert.alert('Error', 'Please enter a 4-digit PIN.');
      return;
    }
 
    try {
      const response = await axios.post(
        'https://aptiway.com/hurimoney/customerpin.php',
        { password: pin,
          idnumber: idnumber
         },
        {
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );
 
      console.log('API Response:', response.data);
 
      if (response.status === 200 && response.data.status === 'success') {
        setModalVisible(true);
      } else {
        //Alert.alert('Failed', response.data.message || 'Unable to set PIN. Try again.');
      }
    } catch (error) {
      console.error('API Error:', error);
      //Alert.alert('Error', 'Something went wrong. Please try again later.');
    }


        setModalVisible(true)
        //navigation.navigate('Resetpassword'); 
      };
    
  return (
     <SafeAreaView style={styles.container}>
          <Text style={styles.instruction} numberOfLines={1}>
             {t('Set a secure 4 digit PIN')}
          </Text>
          <Text style={styles.phone}>
  {t('Create a powerful and unique PIN as')}{"\n"}
  {t('this is used for all your future financial')}{"\n"}
  {t('transactions')}
</Text>
    
          <View style={styles.otpContainer}>
            {otp.map((digit, index) => (
              <TextInput
  key={index}
  ref={ref => (inputRefs.current[index] = ref)}
  style={[
    styles.otpInput,
    focusedIndex === index || otp[index] !== '' ? styles.otpInputActive : null
  ]}
  keyboardType="number-pad"
  maxLength={1}
  value={digit}
  onChangeText={text => handleChange(text, index)}
  onFocus={() => setFocusedIndex(index)}
  onBlur={() => setFocusedIndex(null)}
/>
            ))}
          </View>
    
          

{!modalVisible && (
 <TouchableOpacity  onPress={handleVerify}>
                      <LinearGradient
                          colors={['#730101', '#A20101']} 
                          start={{ x: 0, y: 0 }}
                          end={{ x: 1, y: 0 }}
                          style={styles.button}
                        >
                          <Text style={styles.buttonText}>{t('Proceed')}</Text>
                        </LinearGradient>
                        </TouchableOpacity>
)}
         
    
          <Modal
      animationType="fade"
      transparent={true}
      visible={modalVisible}
      onRequestClose={() => setModalVisible(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalCard}>
          <Image source={require('../assets/sucess.png')} style={styles.successImage}/>       
          <Text style={styles.modalTitle}>{t('Success')}</Text>
          <Text style={styles.modalSubtitle}>{t('Secure PIN has been sent successfully')}</Text>
    
         {/* <Image source={require('../assets/sucessmodal.jpg')} style={styles.logo} /> */}
    
          {/* Proceed Button */}
         



           <TouchableOpacity
  onPress={() => {
    setModalVisible(false);
    navigation.navigate('Createaccountverification'); 
  }}
>
  <LinearGradient
    colors={['#730101', '#A20101']} 
    start={{ x: 0, y: 0 }}
    end={{ x: 1, y: 0 }}
    style={styles.modalButton}
  >
    <Text style={styles.modalButtonText}>{t('Proceed')}</Text>
  </LinearGradient>
</TouchableOpacity>
        </View>
      </View>
    </Modal>
    
            
        </SafeAreaView>
  )
}

export default Createaccountpin

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 24,
    alignItems: 'center',
    paddingTop: 10,
  },
  logo: {
    width: 10,
    height: 10,
  },
  header: {
    color: '#A30000',
    fontSize: 20,
    fontWeight: '700',
    alignSelf: 'flex-start',
   
  },
  instruction: {
  color: '#A20101',
  fontSize: 20,
  fontWeight: '700',
  textAlign: 'center',     // Center it
  paddingHorizontal: 10,   // Use horizontal padding instead of full
  paddingTop: '30%',
  paddingBottom: 10,
  fontFamily:'Montserrat'
},
 phone: {
  fontSize: 12,
  color: '#828181', 
  textAlign: 'center',
  lineHeight: 22,
  fontFamily: 'Montserrat', // match design font if available
  marginTop: 8,
  marginBottom: 32,
  paddingHorizontal: 12,
  
},
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 90,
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
  otpInputActive: {
  borderColor: '#3B82F6',
  borderWidth: 2,
},
  resendText: {
    fontSize: 14,
    color: '#333',
  },
  resendTimer: {
    color: '#A30000',
    fontWeight: '600',
  },
  button: {
    
    paddingVertical: '5%',
    paddingHorizontal: '33%',
    borderRadius: 8,

    shadowOpacity: 0.2, shadowRadius: 5, shadowOffset: { width: 0, height: 3 }, boxShadow:'0 4px 8px 0 rgba(0, 0, 0, 0.25)'
    
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '400',
    fontFamily:'Montserrat',
    fontStyle:'normal'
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
iconCircle: {
  width: 80,
  height: 80,
  borderRadius: 40,
  backgroundColor: '#3B82F6', // blue
  justifyContent: 'center',
  alignItems: 'center',
  marginBottom: 20,
},
modalTitle: {
  fontSize: 20,
  fontWeight: '700',
  color: '#A20101', 
  marginBottom: 8,
  textAlign:'center',
  fontFamily:'Montserrat',
  fontStyle:'normal',

},
modalSubtitle: {
  fontSize: 12,
  color: '#828181',
  textAlign: 'center',
  marginBottom: 20,
  fontFamily:'Montserrat',
  fontStyle:'normal',
  fontWeight: '500',
},
modalButton: {
  
  width: 250,            
  height:60,
  borderRadius: 8,
  alignItems: 'center',     // centers the text
  justifyContent: 'center',
  shadowOpacity: 0.2, shadowRadius: 5, shadowOffset: { width: 0, height: 3 }, boxShadow:'0 4px 8px 0 rgba(0, 0, 0, 0.25)'
},
modalButtonText: {
  color: '#fff',
  fontSize: 14,
  fontWeight: '400',
  textAlign: 'center',
  fontFamily: 'Montserrat',
  fontStyle:'normal'
},

successImage: {
  width: 190,
  height: 150,
  resizeMode: 'contain',
  marginBottom: 20,
}
});
