import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { Colors } from '../theme/colors';

// ✅ Existing screen names (as per your project structure)
import HostDashboardScreen from '../screens/host/HostDashboardScreen';
import HostRequestsScreen from '../screens/host/HostRequestsScreen';
import HostCreateRideScreen from '../screens/host/HostCreateRideScreen';
import HostInboxScreen from '../screens/host/HostInboxScreen';
import HostEarningsScreen from '../screens/host/HostEarningsScreen';
import ProfileScreen from '../screens/ProfileScreen';

export type HostTabParamList = {
  Dashboard: undefined;
  Requests: undefined;
  Create: undefined;
  Inbox: undefined;
  Earnings: undefined;
  Profile: undefined;
};

const Tab = createBottomTabNavigator<HostTabParamList>();

// Test placeholder screens
const TestDashboard = () => {
  console.log('TestDashboard rendering');
  return (
    <View style={{ flex: 1, backgroundColor: '#fff', justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold' }}>Dashboard Test Screen</Text>
      <Text style={{ marginTop: 10 }}>Tab bar should be visible below</Text>
    </View>
  );
};
const TestRequests = () => {
  console.log('TestRequests rendering');
  return (
    <View style={{ flex: 1, backgroundColor: '#f0f0f0', justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold' }}>Requests Test</Text>
    </View>
  );
};
const TestCreate = () => {
  console.log('TestCreate rendering');
  return (
    <View style={{ flex: 1, backgroundColor: '#e0e0e0', justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold' }}>Create Test</Text>
    </View>
  );
};
const TestInbox = () => {
  console.log('TestInbox rendering');
  return (
    <View style={{ flex: 1, backgroundColor: '#d0d0d0', justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold' }}>Inbox Test</Text>
    </View>
  );
};
const TestEarnings = () => {
  console.log('TestEarnings rendering');
  return (
    <View style={{ flex: 1, backgroundColor: '#c0c0c0', justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold' }}>Earnings Test</Text>
    </View>
  );
};
const TestProfile = () => {
  console.log('TestProfile rendering');
  return (
    <View style={{ flex: 1, backgroundColor: '#b0b0b0', justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold' }}>Profile Test</Text>
    </View>
  );
};

export default function HostTabs() {
  console.log('HostTabs component rendering');
  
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
        name="Dashboard"
        component={TestDashboard}
        options={{
          title: 'Dashboard',
          tabBarLabel: 'Dashboard',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="star" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Requests"
        component={TestRequests}
        options={{
          title: 'Requests',
          tabBarLabel: 'Requests',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="search" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Create"
        component={TestCreate}
        options={{
          title: 'Create',
          tabBarLabel: 'Create',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="heart" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Inbox"
        component={TestInbox}
        options={{
          title: 'Chat',
          tabBarLabel: 'Chat',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="settings" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Earnings"
        component={TestEarnings}
        options={{
          title: 'Earnings',
          tabBarLabel: 'Earnings',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="checkmark" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={TestProfile}
        options={{
          title: 'Profile',
          tabBarLabel: 'Profile',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="close" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({});
