import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { useAuth } from '../state/AuthContext';

// ✅ Keep your existing screen names
import LoadingScreen from '../screens/LoadingScreen';
import RoleSelectionScreen from '../screens/RoleSelectionScreen';
import LoginScreen from '../screens/LoginScreen';

import ProfileScreen from '../screens/ProfileScreen';
import BankDetailsScreen from '../screens/BankDetailsScreen';

// ✅ Host detail screens
import HostDashboardScreen from '../screens/host/HostDashboardScreen';
import HostRequestsScreen from '../screens/host/HostRequestsScreen';
import HostCreateRideScreen from '../screens/host/HostCreateRideScreen';
import HostInboxScreen from '../screens/host/HostInboxScreen';
import HostEarningsScreen from '../screens/host/HostEarningsScreen';
import HostRequestDetailsScreen from '../screens/host/HostRequestDetailsScreen';
import HostChatThreadScreen from '../screens/host/HostChatThreadScreen';
import HostAccountSettingsScreen from '../screens/host/HostAccountSettingsScreen';
import CarDetailsScreen from '../screens/host/CarDetailsScreen';

// ✅ Rider detail screens
import RiderHomeScreen from '../screens/rider/RiderHomeScreen';
import RiderTripsScreen from '../screens/rider/RiderTripsScreen';
import RiderAccountScreen from '../screens/rider/RiderAccountScreen';
import RiderInboxScreen from '../screens/rider/RiderInboxScreen';
import RiderChatThreadScreen from '../screens/rider/RiderChatThreadScreen';

export type RootStackParamList = {
  Loading: undefined;
  RoleSelection: undefined;
  Login: undefined;

  Profile: undefined;
  BankDetails: undefined;

  // Host screens
  Dashboard: undefined;
  Requests: undefined;
  Create: undefined;
  Inbox: undefined;
  Earnings: undefined;
  HostRequestDetails: { id: string } | undefined;
  HostChatThread: { id: string; name: string };
  HostAccountSettings: undefined;
  CarDetails: undefined;

  // Rider screens
  RiderHome: undefined;
  RiderTrips: undefined;
  RiderInbox: undefined;
  RiderAccount: undefined;
  RiderChatThread: { id: string; name: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  const { isReady, role, user } = useAuth();

  const needsProfile = !user?.firstName || !user?.lastName;

  console.log('RootNavigator rendering - isReady:', isReady, 'role:', role, 'needsProfile:', needsProfile);

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!isReady ? (
        <Stack.Screen name="Loading" component={LoadingScreen} />
      ) : role === 'HOST' ? (
        needsProfile ? (
          <>
            <Stack.Screen name="Profile" component={ProfileScreen} />
            <Stack.Screen name="BankDetails" component={BankDetailsScreen} />
            <Stack.Screen name="Dashboard" component={HostDashboardScreen} />
            <Stack.Screen name="Requests" component={HostRequestsScreen} />
            <Stack.Screen name="Create" component={HostCreateRideScreen} />
            <Stack.Screen name="Inbox" component={HostInboxScreen} />
            <Stack.Screen name="Earnings" component={HostEarningsScreen} />
            <Stack.Screen name="HostAccountSettings" component={HostAccountSettingsScreen} />
            <Stack.Screen name="CarDetails" component={CarDetailsScreen} />
            <Stack.Screen name="HostRequestDetails" component={HostRequestDetailsScreen} />
            <Stack.Screen name="HostChatThread" component={HostChatThreadScreen} />
          </>
        ) : (
          <>
            <Stack.Screen name="Dashboard" component={HostDashboardScreen} />
            <Stack.Screen name="Requests" component={HostRequestsScreen} />
            <Stack.Screen name="Create" component={HostCreateRideScreen} />
            <Stack.Screen name="Inbox" component={HostInboxScreen} />
            <Stack.Screen name="Earnings" component={HostEarningsScreen} />
            <Stack.Screen name="Profile" component={ProfileScreen} />
            <Stack.Screen name="BankDetails" component={BankDetailsScreen} />
            <Stack.Screen name="HostAccountSettings" component={HostAccountSettingsScreen} />
            <Stack.Screen name="CarDetails" component={CarDetailsScreen} />
            <Stack.Screen name="HostRequestDetails" component={HostRequestDetailsScreen} />
            <Stack.Screen name="HostChatThread" component={HostChatThreadScreen} />
          </>
        )
      ) : role === 'RIDER' ? (
        needsProfile ? (
          <>
            <Stack.Screen name="Profile" component={ProfileScreen} />
            <Stack.Screen name="BankDetails" component={BankDetailsScreen} />
            <Stack.Screen name="RiderHome" component={RiderHomeScreen} />
            <Stack.Screen name="RiderTrips" component={RiderTripsScreen} />
            <Stack.Screen name="RiderInbox" component={RiderInboxScreen} />
            <Stack.Screen name="RiderAccount" component={RiderAccountScreen} />
            <Stack.Screen name="RiderChatThread" component={RiderChatThreadScreen} />
          </>
        ) : (
          <>
            <Stack.Screen name="RiderHome" component={RiderHomeScreen} />
            <Stack.Screen name="RiderTrips" component={RiderTripsScreen} />
            <Stack.Screen name="RiderInbox" component={RiderInboxScreen} />
            <Stack.Screen name="RiderAccount" component={RiderAccountScreen} />
            <Stack.Screen name="Profile" component={ProfileScreen} />
            <Stack.Screen name="BankDetails" component={BankDetailsScreen} />
            <Stack.Screen name="RiderChatThread" component={RiderChatThreadScreen} />
          </>
        )
      ) : (
        <>
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="RoleSelection" component={RoleSelectionScreen} />
        </>
      )}
    </Stack.Navigator>
  );
}
