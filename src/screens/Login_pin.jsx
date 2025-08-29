import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Keyboard
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';
const Login_pin = () => {
    const navigation = useNavigation();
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
    navigation.replace('Bottom');
  }

  return (
     <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Enter your PIN</Text>
      <Text style={styles.subtitle}>Please enter your PIN to Sign in</Text>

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
          <Text style={styles.proceedText}>Proceed</Text>
        </LinearGradient>
      </TouchableOpacity>
    </SafeAreaView>
  )
}

export default Login_pin

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: '50%',
    paddingHorizontal: 24,
    backgroundColor: '#fff',
    alignItems: 'center',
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
});
