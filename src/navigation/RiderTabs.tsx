import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { StyleSheet } from 'react-native';

import { Colors } from '../theme/colors';

// ✅ Existing screen names (as per your project structure)
import RiderHomeScreen from '../screens/rider/RiderHomeScreen';
import RiderTripsScreen from '../screens/rider/RiderTripsScreen';
import RiderAccountScreen from '../screens/rider/RiderAccountScreen';
import ProfileScreen from '../screens/ProfileScreen';

// If you don't have a RiderInboxScreen yet, keep this file (included in this update)
import RiderInboxScreen from '../screens/rider/RiderInboxScreen';

export type RiderTabParamList = {
  Home: undefined;
  Trips: undefined;
  Inbox: undefined;
  Account: undefined;
  Profile: undefined;
};

const Tab = createBottomTabNavigator<RiderTabParamList>();

export default function RiderTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: Colors.brand,
        tabBarInactiveTintColor: '#999',
        tabBarStyle: {
          borderTopColor: '#f0f0f0',
          backgroundColor: '#fff',
          height: 70,
          paddingBottom: 8,
          paddingTop: 12,
          elevation: 8,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.08,
          shadowRadius: 4,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={RiderHomeScreen}
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="star" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Trips"
        component={RiderTripsScreen}
        options={{
          title: 'Trips',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="search" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Inbox"
        component={RiderInboxScreen}
        options={{
          title: 'Chat',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="heart" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Account"
        component={RiderAccountScreen}
        options={{
          title: 'Account',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="settings" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="checkmark" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({});
