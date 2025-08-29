import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Wallet from '../screens/Wallet';
import Cardlist from '../screens/Cardlist';
import Generateqr from '../screens/Generateqr';

const Stack = createNativeStackNavigator();

const Walletstack = () => {
    return(
    <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="WalletMain" component={Wallet} />
    <Stack.Screen name="Cardlist" component={Cardlist} />
    <Stack.Screen name="Generateqr" component={Generateqr} />
  </Stack.Navigator>
    )
    
}

export default Walletstack
