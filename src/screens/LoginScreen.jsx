import React, { useState,useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  Image,
  ActivityIndicator,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/FontAwesome';
import LinearGradient from 'react-native-linear-gradient';
import { Dropdown } from 'react-native-element-dropdown';
import axios from 'axios';
import { useTranslation } from 'react-i18next';
import i18n from '../i18n';
import ToastManager, { Toast } from 'toastify-react-native';
import { useDispatch } from 'react-redux';
import { phone, setPhone } from '../features/userSlice';

export default function LoginScreen() {
  const [phoneNumber, setPhoneNumber] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [termsAccepted, setTermsAccepted] = useState(false);
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);
    const [language, setLanguage] = useState(i18n.language || "en");
    const { t } = useTranslation();
    const navigation = useNavigation();
    const dispatch = useDispatch();
  
   const handleLogin = () => {
  if (!phoneNumber.trim()) {
    Toast.error('Please enter your phone number');
    return;
  }

  if (!password.trim()) {
    Toast.error('Please enter your password');
    return;
  }

  if (!termsAccepted) {
    Toast.error('Please accept the Terms & Conditions');
    return;
  }

  // ✅ All checks passed, proceed with API call
  dispatch(setPhone(phoneNumber));

  axios
    .post("https://aptiway.com/hurimoney/login.php", {
      mobile: `+269${phoneNumber}`,
      password: password,
    })
    .then((response) => {
      const data = response?.data;
      console.log('rere', response);

      if (data?.statusCode === 200) {
        // ✅ Successful login
        setPhoneNumber('');
        setPassword('');
        Toast.success('Login Successfully');
        setIsLoading(true);

        navigation.navigate('Loginpin');
      } else {
        // ❌ Wrong login
        Toast.error(data?.message || 'Login failed. Please try again.');
      }
    })
    .catch((error) => {
      Toast.error('Server error. Please try again later.');
      console.error('Login error:', error);
    });
};
  
    useEffect(() => {
      setLanguage(i18n.language); // update picker if i18n language changes
    }, []);
  
  
    const handleLanguageChange = (lang) => {
    setLanguage(lang);
    i18n.changeLanguage(lang); 
  };
  
    const handleForgotPassword = () => {
      navigation.navigate('Forgotpassword');
    };
  
  
  
     const data = [
      { label: 'English', value: 'en' },
      { label: 'French', value: 'fr' },
      // { label: 'Arabic', value: 'ar' },
      
    ];


    const handleRegister = () => {
    // Navigate to registration screen
    navigation.navigate('Createaccount');
  };

  return (
    <SafeAreaView style={styles.container}>
          {/* 🔹 Language Picker always at the top */}
          <View style={styles.languageWrapper}>
            <Dropdown
              style={styles.dropdown}
              data={data}
              labelField="label"
              valueField="value"
              placeholder="Select Language"
              value={language} // ✅ selected language
              onChange={(item) => handleLanguageChange(item.value)}
              selectedTextStyle={styles.selectedTextStyle}
              placeholderStyle={styles.placeholderStyle}
              itemTextStyle={{ color: '#333' }}
            />
          </View>
    
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.keyboardAvoidingView}
          >
            <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
              <View style={styles.inner}>
                
                {/* 🔹 Logo */}
                <View style={styles.logoContainer}>
                  <Image source={require('../assets/hurilogo.png')} style={styles.logo} />
                </View>
    
                {/* 🔹 Title */}
                <View style={styles.titleContainer}>
                  <Text style={styles.titleTop}>{t('Login to your Account')}</Text>
                </View>
    
                {/* 🔹 Phone Number */}
                <View style={styles.inputContainer}>
                  <View style={styles.phoneInputContainer}>
                    <Icon name="mobile" size={25} color="#000000" style={styles.inputIcon} />
                    <Text style={styles.phonePrefix}>+269</Text>
                    <TextInput
                      style={styles.phoneInput}
                      placeholder="773 5258"
                      value={phoneNumber}
                      onChangeText={setPhoneNumber}
                      keyboardType="phone-pad"
                    />
                  </View>
                </View>
    
                {/* 🔹 Password */}
                <View style={styles.inputContainer}>
                  <View style={styles.passwordContainer}>
                    <Icon name="lock" size={20} color="#000000" style={styles.inputIcon} />
                    <TextInput
                      style={styles.passwordInput}
                      placeholder="Password"
                      value={password}
                      onChangeText={setPassword}
                      secureTextEntry={!isPasswordVisible}
                    />
                    <TouchableOpacity
                      style={styles.eyeIcon}
                      onPress={() => setIsPasswordVisible(!isPasswordVisible)}
                    >
                      <Icon
                        name={isPasswordVisible ? 'eye-slash' : 'eye'}
                        size={20}
                        color="#000000"
                      />
                    </TouchableOpacity>
                  </View>
                </View>




                 <View style={styles.termsContainer}>
              <TouchableOpacity 
                style={styles.checkboxContainer} 
                onPress={() => setTermsAccepted(!termsAccepted)}
              >
                <View style={[styles.checkbox, termsAccepted && styles.checkboxChecked]}>
                  {termsAccepted && <Text style={styles.checkmark}>✓</Text>}
                </View>
                <Text style={styles.termsText}>
                  By checking you accept your{' '}
                  <Text style={styles.termsLink}>General conditions of use</Text>
                </Text>
              </TouchableOpacity>
            </View>



    
                {/* 🔹 Login Button */}
                <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
                  <LinearGradient
                      colors={['#730101', '#A20101']}
                      style={styles.button}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                    >
                     
                        <Text style={styles.loginButtonText}>{t('Log in')}</Text>
                     
                    </LinearGradient>
                </TouchableOpacity>
    
                {/* 🔹 Forgot Password */}
                <TouchableOpacity onPress={handleForgotPassword} style={styles.forgotPasswordContainer}>
                  <Text style={styles.forgotPasswordText}>{t('Forgot the password?')}</Text>
                </TouchableOpacity>


                 {/* {Registeration link} */}
            <View style={styles.registerContainer}>
  <Text style={styles.registerText}>Don't have an account? </Text>
  <TouchableOpacity onPress={handleRegister}>
    <Text style={styles.registerLink}>Register</Text>
  </TouchableOpacity>
</View>

              </View>
            </TouchableWithoutFeedback>
                     
          </KeyboardAvoidingView>
        </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  languageWrapper: {
    width: 100,
    alignSelf: 'flex-end',
    marginRight: 15,
    marginTop: 15,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    backgroundColor: '#fff',
  },

  dropdown: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    paddingHorizontal: 10,
    height: 22,
    backgroundColor: '#fff',
  },

  selectedTextStyle: {
    fontSize: 10,
    color: '#828181',
    fontFamily:'Montserrat',
    fontStyle:'normal'
  },
  placeholderStyle: {
    fontSize: 14,
    color: '#999',
  },


  picker: {
    height: 38,
    width: '100%',
    color: '#333',
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  inner: {
    flex: 1,
    padding: 24,
    justifyContent: 'flex-start',
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 30,
    marginTop: 5,
  },
  logo: {
    width: 127,
    height: 121,
  },
  titleContainer: {
    marginBottom: 70,
  },
  titleTop: {
    fontSize: 26,
    fontWeight: '700',
    color: '#03224C',
    textAlign: 'center',
    fontFamily:'Montserrat',
    lineHeight: 36,
  },
  inputContainer: {
    marginBottom: 20,
  },
  inputIcon: {
    paddingHorizontal: 10,
  },
  phoneInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    height: 50,
  },
  phonePrefix: {
    paddingHorizontal: 12,
    fontSize: 16,
    color: '#333',
  },
  phoneInput: {
    flex: 1,
    height: '100%',
    fontSize: 16,
    color: '#333',
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    height: 50,
  },
  passwordInput: {
    flex: 1,
    height: '100%',
    fontSize: 16,
    color: '#333',
    paddingHorizontal: 12,
  },
  eyeIcon: {
    padding: 12,
  },
  loginButton: {
  marginBottom: '10%',
  width: 280,
  alignSelf: 'center',
  },
  button: {
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    elevation: 6,
    shadowOpacity: 0.2,
  shadowRadius: 5,
  shadowOffset: { width: 0, height: 3 },
  boxShadow:'0 4px 8px 0 rgba(0, 0, 0, 0.25)'
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '400',
    fontFamily:'Montserrat',
    fontStyle:'normal'
  },
  forgotPasswordContainer: {
    alignItems: 'center',
    marginBottom:15
  },
  forgotPasswordText: {
    color: '#A20101',
    fontSize: 12,
    lineHeight: 14,
    fontFamily:'Montserrat',
    fontStyle:'normal'
  },





  termsContainer: {
    marginBottom: 20,
    marginTop:'15%'
  },
  termsText: {
    fontSize: 11,
    color: '#3D3C3C',
    flex: 1,
    fontFamily:'Montserrat',
    fontStyle:'normal',
    fontWeight:'400',
    lineHeight:20
  },
  termsLink: {
    color: '#006DCE',
    fontFamily: 'Montserrat',
    fontStyle:'normal'
    
  },

  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent:'center',
    marginBottom: 20,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 1,
    borderColor: '#A5242E',
    borderRadius: 4,
    marginRight: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#A5242E',
  },
  checkmark: {
    color: 'white',
    fontSize: 12,
  },
  checkboxLabel: {
    fontSize: 14,
    color: '#333',
  },

registerContainer: {
  flexDirection: 'row',
  justifyContent: 'center',
  alignItems: 'center',
  marginTop: 12,   // spacing below Forgot Password
  marginBottom: 20 // extra breathing space before next elements
},
registerText: {
  color: '#3D3C3C',
  fontSize: 14,
  fontFamily:'Montserrat',
  fontStyle:'normal',
  fontWeight:'400'
},
registerLink: {
  color: '#A5242E',
  fontSize: 14,
  fontWeight: '500',
  fontFamily:'Montserrat',
  fontStyle:'normal'
},

  
});