import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Image,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';


const { width } = Dimensions.get('window');

export default function ForgotPasswordScreen() {
  const navigation = useNavigation();
 

  const handleContinue = () => {
    
    navigation.navigate('Forgotpasswordotp'); 
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Forgot password</Text>

      <Image
        source={require('../assets/forgotpassword.jpg')} // replace with your image path
        style={styles.image}
        resizeMode="contain"
      />

      <Text style={styles.description}>
        We would send an SMS{'\n'}on your registered mobile number{'\n'}to reset password
      </Text>

      <Text style={styles.mobileNumber}>+269 32 26258</Text>

      <TouchableOpacity style={styles.button} onPress={handleContinue}>
        <Text style={styles.buttonText}>Continue</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    backgroundColor: '#fff',
    alignItems: 'center',
    paddingTop: 60, // ensure top padding matches Figma
  },
  header: {
    fontSize: 20,
    fontWeight: '700',
    color: '#A30000',
    alignSelf: 'flex-start',
  },
  image: {
    width: 300,
    height: 300,
    //marginBottom: 30,
    padding:30
  },
  description: {
    fontSize: 15,
    textAlign: 'center',
    color: '#333',
    lineHeight: 22,
    // marginBottom: 8,
    padding:30
  },
  mobileNumber: {
    fontSize: 18,
    fontWeight: '600',
    color: '#A30000',
    marginBottom: 50,
  },
  button: {
    backgroundColor: '#A30000',
    borderRadius: 8,
    paddingVertical: 14,
    paddingHorizontal: 100,
    elevation: 5, // gives shadow on Android
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

