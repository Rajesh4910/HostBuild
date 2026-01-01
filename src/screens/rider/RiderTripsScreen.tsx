import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '../../components/Screen';
import { WrCard } from '../../components/WrCard';
import { Colors, Radius, Spacing, Typography } from '../../utils/theme';

type TabType = 'Home' | 'Trips' | 'Chat' | 'Account';

export default function RiderTripsScreen({ navigation }: any) {
  const [activeTab, setActiveTab] = useState<TabType>('Trips');

  return (
    <Screen>
      <View style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ paddingBottom: 96, paddingTop: Spacing.xl, paddingHorizontal: Spacing.lg }} showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <Pressable
              onPress={() => navigation.navigate('RiderHome')}
              style={({ pressed }) => [styles.backButton, pressed && styles.backButtonPressed]}
            >
              <Ionicons name="chevron-back" size={24} color={Colors.brand} />
            </Pressable>
            <Text style={[styles.title, { flex: 1, marginLeft: Spacing.sm }]}>Trips</Text>
          </View>

          <Text style={[Typography.bodyMuted, { marginTop: 6, marginBottom: Spacing.lg }]}>Your upcoming and past trips.</Text>

          <View style={{ marginTop: Spacing.lg, gap: Spacing.md }}>
            <WrCard>
              <Text style={Typography.h3}>No trips yet</Text>
              <Text style={[Typography.bodyMuted, { marginTop: 6 }]}>When you request or complete rides, they'll show here.</Text>
            </WrCard>
          </View>
        </ScrollView>

        {/* 🔽 Bottom Navigation */}
        <View style={styles.bottomNav}>
          <BottomTab
            icon="compass-outline"
            label="Home"
            active={activeTab === 'Home'}
            onPress={() => navigation.navigate('RiderHome')}
          />
          <BottomTab
            icon="list-outline"
            label="Trips"
            active={activeTab === 'Trips'}
            onPress={() => setActiveTab('Trips')}
          />
          <BottomTab
            icon="chatbubble-ellipses-outline"
            label="Chat"
            active={activeTab === 'Chat'}
            onPress={() => navigation.navigate('RiderInbox')}
          />
          <BottomTab
            icon="person-outline"
            label="Account"
            active={activeTab === 'Account'}
            onPress={() => navigation.navigate('RiderAccount')}
          />
        </View>
      </View>
    </Screen>
  );
}

const BottomTab = ({ icon, label, active, onPress }: any) => (
  <TouchableOpacity style={styles.tabItem} onPress={onPress}>
    <Ionicons name={icon} size={22} color={active ? Colors.brand : Colors.textMuted} />
    <Text style={[styles.tabLabel, active && { color: Colors.brand }]}>{label}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  backButton: {
    padding: Spacing.xs,
    borderRadius: 8,
    backgroundColor: 'rgba(14,124,102,0.1)',
  },
  backButtonPressed: {
    backgroundColor: 'rgba(14,124,102,0.2)',
  },
  title: {
    fontSize: 24,
    fontWeight: '900',
    color: Colors.text,
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 70,
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    backgroundColor: '#fff',
  },
  tabItem: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  tabLabel: { fontSize: 11, marginTop: 4, color: Colors.textMuted, fontWeight: '600' },
});

import { Pressable } from 'react-native';
