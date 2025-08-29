import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';




export default function WelcomeScreen() {

  const navigation = useNavigation();

  const handleGetStarted = () => {
    navigation.navigate('Login');
  };

  return (
   <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.logoContainer}>
         <Image source={require('../assets/welcomelogo.jpg')} style={styles.logo} />
        </View>
                
        <View style={styles.descriptionContainer}>
          <Text style={styles.description}>
            Experience a new wave of {"\n"} Progress, Accessibility, and Speed in {"\n"} financial services
          </Text>
        </View>
        
       <TouchableOpacity onPress={handleGetStarted} activeOpacity={0.8}>
  <LinearGradient
    colors={['#730101', '#A20101']}
    start={{ x: 0, y: 0 }}
    end={{ x: 1, y: 0 }}
    style={styles.button}
  >
    <Text style={styles.buttonText}>Let's get started</Text>
  </LinearGradient>
</TouchableOpacity>


      </View>
      
      <Image
        source={require('../assets/welcomelines.jpg')}
        style={styles.bottomLines}
        resizeMode="contain"
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    position: 'relative',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 250,
    height: 200,
    marginBottom: '20%',
    resizeMode: 'contain',
  },
  description: {
    fontSize: 14,
    textAlign: 'center',
    color: '#3D3C3C',
    lineHeight: 20,
    marginBottom: '40%',
    fontFamily:'Montserrat',
    fontWeight:'400',
    paddingHorizontal: 10,
  },
  button: {
  borderRadius: 8,
  width: 280,
  height: 60,
  alignItems: 'center',
  justifyContent: 'center',   
  shadowColor: '0 4px 8px 0 rgba(0, 0, 0, 0.25)',
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.3,
  shadowRadius: 4.65,
  elevation: 6,               
},
buttonText: {
  color: '#fff',
  fontSize: 14,
  fontWeight: '400',
  fontFamily: 'Montserrat',
  textAlign: 'center',        
},
 bottomLines: {
  width: 300,
  height: 180,
  position: 'absolute',
  bottom: 0,
  right: 0,
  resizeMode: 'contain',
  zIndex: -1,
},
});