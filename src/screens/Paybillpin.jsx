import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Keyboard,
  Modal
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';
import { Image } from 'react-native-elements';

const Paybillpin = () => {

    const navigation = useNavigation();
         const [modalVisible, setModalVisible] = useState(false);
    
            const [pin, setPin] = useState(['', '', '', '']);
          const inputs = useRef([]);
          const handleChange = (text, index) => {
            if (text.length > 1) return;
            const newPin = [...pin];
            newPin[index] = text;
            setPin(newPin);
        
            if (text) {
            if (index < 3) {
              inputs.current[index + 1].focus(); 
            } else {
              Keyboard.dismiss(); 
            }
          }
          };
        
          const handleBackspace = (key, index) => {
            if (key === 'Backspace' && pin[index] === '' && index > 0) {
              inputs.current[index - 1].focus();
            }
          };
        
          const Handleproceed = () =>{
            //navigation.replace('Bottom');
            setModalVisible(true)
          }
    
          const Modalproceed = () =>{
            setModalVisible(false)
            navigation.navigate('HomeMain')
          }
  return (
    <SafeAreaView style={styles.container}>

        {/* Top card details */}
      <View style={styles.cardInfo}>
        <Text style={styles.cardNumber}>VISA **** **** **** 4422</Text>
        <Text style={styles.cardBalance}>Available balance : 32,469.52 KMF</Text>
      </View>

              <Text style={styles.title}>Enter your PIN</Text>
              <Text style={styles.subtitle}>Please enter your PIN to confirm payment</Text>
        
              <View style={styles.pinContainer}>
                {pin.map((digit, index) => (
                  <TextInput
                    key={index}
                    ref={(ref) => (inputs.current[index] = ref)}
                    style={[
                      styles.pinInput,
                      digit !== '' && styles.filled,
                      index === pin.findIndex((d) => d === '') && styles.activeInput,
                    ]}
                    keyboardType="number-pad"
                    maxLength={1}
                    value={digit}
                    secureTextEntry={true}
                    onChangeText={(text) => handleChange(text, index)}
                    onKeyPress={({ nativeEvent }) => handleBackspace(nativeEvent.key, index)}
                  />
                ))}
              </View>
        
              <TouchableOpacity style={styles.proceedBtn} onPress={Handleproceed}>
                <LinearGradient
                  colors={['#730101', '#A20101']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.gradientBtn}
                >
                  <Text style={styles.proceedText}>Make Payment</Text>
                </LinearGradient>
              </TouchableOpacity>
    
    
    
    
    
    
    
    
    
    
              <Modal
      animationType="fade"
      transparent={true}
      visible={modalVisible}
      onRequestClose={() => setModalVisible(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalCard}>
          {/* Blue circle with check icon */}
          <Image
            source={require('../assets/sucess.png')}
            style={styles.successIcon}
            resizeMode="contain"
          />
    
          {/* Title */}
          <Text style={styles.modalTitle}>Payment Successful</Text>
    
          {/* Description */}
          <Text style={styles.modalDescription}>
            Your payment is made{'\n'}
            Ref: 0000000000,{'\n'}
            Amount: 128 KMF, on 2024-11-09 11:28,{'\n'}
            Beneficiary ID: 5555555
          </Text>
          <TouchableOpacity onPress={()=>navigation.navigate('PaybillReceipt')}>
          <Text style={{color:'#A20101',marginBottom:'10%'}}>View Receipt</Text>
          </TouchableOpacity>
          {/* Close Button */}
          <TouchableOpacity
            style={styles.closeButton}
            activeOpacity={0.8}
            onPress={Modalproceed}
          >
            <Text style={styles.closeButtonText}>Close</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
            </SafeAreaView>
  )
}

export default Paybillpin



const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: '20%',
    paddingHorizontal: 24,
    backgroundColor: '#fff',
    alignItems: 'center',
  },

  cardInfo: {
    alignItems: 'center',
    marginBottom: '30%',
  },
  cardNumber: {
    fontSize: 14,
    color: '#000',
    fontFamily: 'Montserrat',
  },
  cardBalance: {
    fontSize: 13,
    color: '#A20101',
    fontWeight: '500',
    fontFamily: 'Montserrat',
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#03224C',
    marginBottom: 6,
    fontFamily:'Montserrat',
    fontStyle:'normal'
  },
  subtitle: {
    fontSize: 14,
    color: '#212121',
    fontFamily:'Montserrat',
    fontStyle:'normal',
    marginBottom: 40,
  },
  pinContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '80%',
    marginBottom: 40,
  },
  pinInput: {
    width: 55,
    height: 55,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    textAlign: 'center',
    fontSize: 20,
    color: '#000',
    backgroundColor: '#F9F9F9',
  },
  activeInput: {
    borderColor: '#3B82F6',
    borderWidth: 2,
  },
  filled: {
    backgroundColor: '#E5E5E5',
  },
  proceedBtn: {
    width: '90%',
    borderRadius: 12,
    elevation: 5,
    
  },
  gradientBtn: {
    paddingVertical: 18,
    borderRadius: 12,
    alignItems: 'center',
  },
  proceedText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '400',
    fontFamily:'Montserrat',
    fontStyle:'normal'
  },


 modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)', // dark translucent background behind modal
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalCard: {
    backgroundColor: '#fff',
    width: '75%',
    borderRadius: 20,
    paddingVertical: 30,
    paddingHorizontal: 25,
    alignItems: 'center',
    elevation: 10, // shadow for Android
    shadowColor: '#000', // shadow for iOS
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  successIcon: {
    width: 250,
    height: 200,
    marginBottom: 20,
  },
  modalTitle: {
    color: '#A20101',
    fontWeight: '700',
    fontSize: 18,
    marginBottom: 10,
    textAlign: 'center',
    fontFamily: 'Montserrat',
  },
  modalDescription: {
    color: '#828181',
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: 30,
    fontFamily: 'Montserrat',
  },
  closeButton: {
    backgroundColor: '#A20101',
    width: '100%',
    borderRadius: 10,
    paddingVertical: 14,
    elevation: 3,
    shadowColor: '#A20101',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.6,
    shadowRadius: 6,
  },
  closeButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
    textAlign: 'center',
    fontFamily: 'Montserrat',
  },
});
