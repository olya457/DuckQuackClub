import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import type { TabParamList } from './types';
import { Image, StyleSheet, View } from 'react-native';

import HomeScreen from '../screens/HomeScreen';
import NicknamesScreen from '../screens/NicknamesScreen';
import SavedScreen from '../screens/SavedScreen';
import InfoScreen from '../screens/InfoScreen';

const Tab = createBottomTabNavigator<TabParamList>();

const TAB_BG = '#3A3D51';

const ASSETS = {
  home_active: require('../assets/home_active.png'),
  home_inactive: require('../assets/home_inactive.png'),
  nick_active: require('../assets/nick_active.png'),
  nick_inactive: require('../assets/nick_inactive.png'),
  saved_active: require('../assets/saved_active.png'),
  saved_inactive: require('../assets/saved_inactive.png'),
  info_active: require('../assets/info_active.png'),
  info_inactive: require('../assets/info_inactive.png'),
};

function TabIcon({ focused, active, inactive }: { focused: boolean; active: any; inactive: any }) {
  return (
    <View style={styles.iconSlot}>
      <Image source={focused ? active : inactive} style={styles.icon} resizeMode="contain" />
    </View>
  );
}

export default function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: styles.tabBar,
        tabBarItemStyle: styles.tabBarItem, 
      }}
    >
      <Tab.Screen
        name="HOME"
        component={HomeScreen}
        options={{ tabBarIcon: ({ focused }) => <TabIcon focused={focused} active={ASSETS.home_active} inactive={ASSETS.home_inactive} /> }}
      />
      <Tab.Screen
        name="NICKNAMES"
        component={NicknamesScreen}
        options={{ tabBarIcon: ({ focused }) => <TabIcon focused={focused} active={ASSETS.nick_active} inactive={ASSETS.nick_inactive} /> }}
      />
      <Tab.Screen
        name="SAVED"
        component={SavedScreen}
        options={{ tabBarIcon: ({ focused }) => <TabIcon focused={focused} active={ASSETS.saved_active} inactive={ASSETS.saved_inactive} /> }}
      />
      <Tab.Screen
        name="INFO"
        component={InfoScreen}
        options={{ tabBarIcon: ({ focused }) => <TabIcon focused={focused} active={ASSETS.info_active} inactive={ASSETS.info_inactive} /> }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: TAB_BG,
    borderTopWidth: 0,
    height: 139,
    paddingTop: 12,   
    paddingBottom: 34,  
  },
  tabBarItem: {
    justifyContent: 'flex-end',
    paddingBottom: 6,
    paddingTop: 22,       
  },
  iconSlot: {
    width: 55,
    height: 55,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: { width: 55, height: 55 },
});
