import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { RootStackParamList } from './types';

import OnboardingScreen from '../screens/OnboardingScreen';
import ChooseSmileScreen from '../screens/ChooseSmileScreen';
import CategoryScreen from '../screens/CategoryScreen';
import MainTabs from './MainTabs';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="ChooseSmile" component={ChooseSmileScreen} />
      <Stack.Screen name="Category" component={CategoryScreen} />
      <Stack.Screen name="Tabs" component={MainTabs} />
    </Stack.Navigator>
  );
}
