import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Index from './tabs/Index'; // your bottom tab navigator
import CodeView from '../screens/CodeView'; // QR screen

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  return (
    
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Bottom" component={Index} />
        <Stack.Screen name="CodeView" component={CodeView} />
      </Stack.Navigator>
    
  );
};

export default AppNavigator;
