import {Provider} from 'react-redux';
import { store } from './app/store';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StyleSheet } from 'react-native';
import { SafeAreaProvider } from "react-native-safe-area-context"
import { Toaster } from 'sonner-native';
// import HomeScreen from "./screens/HomeScreen"
import LoginScreen from "./screens/LoginScreen"
import ForgotPasswordScreen from './screens/ForgotPassword';
import ForgotPasswordOtpScreen from './screens/ForgotPasswordOtp';
import ResetPasswordScreen from './screens/ResetPassword';
import CreateAccountScreen from './screens/CreateAccount';
import CreateAccountOtpScreen from './screens/CreateaccountOtp';
import CreateAccountDocumentsScreen from './screens/CreateaccountDocuments';
import Createaccountcapture from './screens/Createaccountcapture';
import CreateAccountPin from './screens/Createaccountpin';
import CreateAccountVerification from './screens/Createaccountverfication';
import Login_pinScreen from './screens/Login_pin';

// import RegisterScreen from "./screens/RegisterScreen"
// import OTPVerificationScreen from "./screens/OTPVerificationScreen"
import WelcomeScreen from "../src/screens/WelcomeScreen"
//import BottomScreens from './navigation/Index';
import AppNavigator from './navigation/Appnavigator';
import TransferMoneyScreen from './screens/TransferMoneyScreen';
import Splashscreen from './screens/Splashscreen';
import ToastManager from 'toastify-react-native';
const Stack = createNativeStackNavigator();

function RootStack() {
  return (

    <NavigationContainer>
        <Stack.Navigator 
      initialRouteName="Splashscreen"
      screenOptions={{
        headerShown: false
      }}
    >
      <Stack.Screen name="Splashscreen" component={Splashscreen} />
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Forgotpassword" component={ForgotPasswordScreen} />
      <Stack.Screen name="Forgotpasswordotp" component={ForgotPasswordOtpScreen} />
      <Stack.Screen name="Resetpassword" component={ResetPasswordScreen} />
      <Stack.Screen name="Createaccount" component={CreateAccountScreen} />
      <Stack.Screen name="Createaccountotp" component={CreateAccountOtpScreen} />
      <Stack.Screen name="Createaccountdocuments" component={CreateAccountDocumentsScreen} />
      <Stack.Screen name="Createaccountcapture" component={Createaccountcapture} />
      <Stack.Screen name="Createaccountpin" component={CreateAccountPin} />
      <Stack.Screen name="Createaccountverification" component={CreateAccountVerification} />
      <Stack.Screen name="Loginpin" component={Login_pinScreen} />
      {/* <Stack.Screen name="Home" component={HomeScreen} /> */}
     
      <Stack.Screen name="Bottom" component={AppNavigator} />
      <Stack.Screen name="TransferMoney" component={TransferMoneyScreen} />
    </Stack.Navigator>
    </NavigationContainer>
    
  );
}

export default function App() {
  return (
    <Provider store={store}>
    <SafeAreaProvider style={styles.container}>
      <ToastManager position="bottom" width={300} height={40} />
      <Toaster />
        <RootStack />
    </SafeAreaProvider>
    </Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    userSelect: "none"
  }
});