import React, { useEffect } from 'react';
import { View, Image, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';


const Splashscreen = () => {
    const navigation = useNavigation();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Welcome'); // Change 'Home' to your next screen name
    }, 2500); // 2.5 seconds

    return () => clearTimeout(timer);
  }, [navigation]);
  return (
    <View style={styles.container}>
      <Image
        source={require('../assets/loginlogo.jpg')}
        style={styles.logo}
        resizeMode="contain"
      />
    </View>
  )
}

export default Splashscreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white', // Dark background to match logo theme
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 200,
    height: 200,
  },
});
