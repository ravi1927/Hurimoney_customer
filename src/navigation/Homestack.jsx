import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import TransferMoneyScreen from '../screens/TransferMoneyScreen';
import TopupScreen from '../screens/Topupscreen';
import TransactionScreen from '../screens/TransactionScreen';
import ProfileScreen from '../screens/ProfileScreen';
import Merchant from '../screens/Merchant';
import International from '../screens/International';
import Wallet from '../screens/Wallet';
import Myqr from '../screens/Myqr';
import TransferDetails from '../screens/TransferDetails';
import Transfermoney from '../screens/Transfermoney';
import TransferPin from '../screens/TransferPin';
import TopupDetails from '../screens/TopupDetails';
import TopupConfirmScreen from '../screens/TopupConfirmScreen';
import TopupPin from '../screens/TopupPin';
import Paybills from '../screens/Paybills';
import ElectricityBillScreen from '../screens/ElectricityBillScreen';
import ElectricityPayment from '../screens/ElectricityPayment';
import Paybillpin from '../screens/Paybillpin';
import PaybillReceipt from '../screens/PaybillReceipt';
const Stack = createNativeStackNavigator();

const Homestack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HomeMain" component={HomeScreen} />
      <Stack.Screen name="TransferMoney" component={TransferMoneyScreen} />
      <Stack.Screen name="TransferDetails" component={TransferDetails} />
      <Stack.Screen name="Transfermoney" component={Transfermoney} />
      <Stack.Screen name="TransferPin" component={TransferPin} />
      <Stack.Screen name="Topup" component={TopupScreen} />
      <Stack.Screen name="TopupDetails" component={TopupDetails} />
      <Stack.Screen name="TopupConfirmScreen" component={TopupConfirmScreen} />
      <Stack.Screen name="TopupPin" component={TopupPin} />
      <Stack.Screen name="Paybills" component={Paybills} />
      <Stack.Screen name="ElectricityBillScreen" component={ElectricityBillScreen} />
      <Stack.Screen name="ElectricityPayment" component={ElectricityPayment} />
      <Stack.Screen name="Paybillpin" component={Paybillpin} />
      <Stack.Screen name="PaybillReceipt" component={PaybillReceipt} />
      <Stack.Screen name="Transactions" component={TransactionScreen} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
      <Stack.Screen name="Merchant" component={Merchant} />
     <Stack.Screen name="International" component={International} />
     <Stack.Screen name="Wallet" component={Wallet} />
     <Stack.Screen name="Myqr" component={Myqr} />
     
    </Stack.Navigator>
  );
};

export default Homestack;