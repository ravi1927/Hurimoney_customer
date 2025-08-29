import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Image, View, StyleSheet, TouchableOpacity } from 'react-native';
import HomeStack from '../Homestack';
import WalletStack from '../Walletstack';
// import CardScreen from '../../screens/CardScreen';
// import ProfileScreen from '../../screens/ProfileScreen';
// import SettingScreen from '../../screens/SettingScreen';
import SearchScreen from '../../screens/SearchScreen';
import Merchant from '../../screens/Merchant';
import International from '../../screens/International';
// import Wallet from '../../screens/Wallet';
import Cardlist from '../../screens/Cardlist';

const Tab = createBottomTabNavigator();

const getIconSource = (routeName) => {
  switch (routeName) {
    case 'Home':
      return require('../../assets/qr.png'); 
    case 'Wallet':
      return require('../../assets/mywallet.png');
    case 'Search':
      return require('../../assets/globe.png');
    case 'International':
      return require('../../assets/globe.png');
    case 'Merchant':
      return require('../../assets/merchant.png');
    default:
      return null;
  }
};

const Index = ({ navigation }) => {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={({ route, navigation }) => ({
        headerShown: false,
        tabBarStyle: {
          height: 60,
          paddingBottom: 10,
          backgroundColor: '#fff',
        },
        tabBarLabel: () => null,
        tabBarIcon: ({ focused }) => {
          const icon = getIconSource(route.name);
          const isHome = route.name === 'Home';

          if (isHome) {
            return (
              <TouchableOpacity
                onPress={() => navigation.navigate('CodeView')}
                style={styles.qrIconContainer}
              >
                <Image source={icon} resizeMode="contain" style={styles.qrIcon} />
              </TouchableOpacity>
            );
          }

          return (
            <View style={styles.iconContainer}>
              <Image source={icon} resizeMode="contain" style={styles.icon} />
            </View>
          );
        },
      })}
    >
      {/* <Tab.Screen name="Card" component={CardScreen} /> */}
      <Tab.Screen name="Wallet" component={WalletStack} />
      <Tab.Screen name="Search" component={SearchScreen} />
      <Tab.Screen name="Home" component={HomeStack} />
      {/* <Tab.Screen name="Setting" component={SettingScreen} /> */}
      <Tab.Screen name="International" component={International} />
      {/* <Tab.Screen name="Profile" component={ProfileScreen} /> */}
      <Tab.Screen name="Merchant" component={Merchant} />
      {/* <Tab.Screen name="Cardlist" component={Cardlist} /> */}
      
     
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  qrIconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -30,
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#B00000',
    borderRadius: 40,
    padding: 12,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3.84,
  },
  icon: {
    width: 30,
    height: 26,
  },
  qrIcon: {
    width: 40,
    height: 50,
  },
});

export default Index;
