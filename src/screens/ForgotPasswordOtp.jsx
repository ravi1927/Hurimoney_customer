import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function ForgotpasswordOtp() {
  const [otp, setOtp] = useState(['', '', '', '']);
  const [timer, setTimer] = useState(60);
  const inputRefs = useRef([]);
  const navigation = useNavigation();

  useEffect(() => {
    const countdown = setInterval(() => {
      setTimer(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(countdown);
  }, []);

  const handleChange = (text, index) => {
    if (text.length > 1) return;

    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    if (text && index < 3) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleResend = () => {
    setTimer(60);
    // Trigger resend logic
  };

   const handleVerify = () => {
    
    navigation.navigate('Resetpassword'); 
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Forgot password</Text>

      <Text style={styles.instruction}>
        Please enter the 4 digit code that has{'\n'}been sent to
      </Text>
      <Text style={styles.phone}>+269 32 26258</Text>

      <View style={styles.otpContainer}>
        {otp.map((digit, index) => (
          <TextInput
            key={index}
            ref={ref => (inputRefs.current[index] = ref)}
            style={styles.otpInput}
            keyboardType="number-pad"
            maxLength={1}
            value={digit}
            onChangeText={text => handleChange(text, index)}
          />
        ))}
      </View>

      <Text style={styles.resendText}>
        Resend code in{' '}
        <Text style={styles.resendTimer}>{timer}s</Text>
      </Text>

      {/* Optional Continue Button */}
      <TouchableOpacity style={styles.button} onPress={handleVerify}>
        <Text style={styles.buttonText}>Verify</Text>
      </TouchableOpacity>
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
  header: {
    color: '#A30000',
    fontSize: 20,
    fontWeight: '700',
    alignSelf: 'flex-start',
   
  },
  instruction: {
    fontSize: 15,
    color: '#333',
    textAlign: 'center',
    lineHeight: 22,
    padding:60
  },
  phone: {
    fontSize: 16,
    fontWeight: '600',
    color: '#A30000',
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
  resendText: {
    fontSize: 14,
    color: '#333',
  },
  resendTimer: {
    color: '#A30000',
    fontWeight: '600',
  },
  button: {
    backgroundColor: '#A30000',
    paddingVertical: 14,
    paddingHorizontal: 60,
    borderRadius: 8,
    marginTop: 40,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

