import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Pressable, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '../../components/Screen';
import { WrCard } from '../../components/WrCard';
import { WrButton } from '../../components/WrButton';
import { Colors, Radius, Spacing, Typography } from '../../utils/theme';

type TabType = 'Home' | 'Trips' | 'Chat' | 'Account';

export default function RiderHomeScreen({ navigation }: any) {
  const [activeTab, setActiveTab] = useState<TabType>('Home');

  return (
    <Screen>
      <View style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ paddingBottom: 96, paddingTop: Spacing.xl, paddingHorizontal: Spacing.lg }} showsVerticalScrollIndicator={false}>
          <Text style={Typography.h1}>Find a ride</Text>
          <Text style={[Typography.bodyMuted, { marginTop: 6 }]}>Search destination and request a seat.</Text>

          <View style={styles.searchWrap}>
            <Ionicons name="search-outline" size={20} color={Colors.textMuted} />
            <TextInput
              placeholder="Search destination (e.g., Dublin City Centre)"
              placeholderTextColor={Colors.textMuted}
              style={styles.searchInput}
            />
          </View>

          <View style={{ flexDirection: 'row', gap: Spacing.md, marginTop: Spacing.md }}>
            <View style={{ flex: 1 }}>
              <WrButton title="Search" onPress={() => navigation?.navigate?.('RiderTrips')} />
            </View>
            <View style={{ flex: 1 }}>
              <WrButton title="Saved places" variant="secondary" onPress={() => {}} />
            </View>
          </View>

          <View style={{ marginTop: Spacing.lg, gap: Spacing.md }}>
            <WrCard>
              <Text style={Typography.h3}>Recommended rides</Text>
              <Text style={[Typography.bodyMuted, { marginTop: 6 }]}>Results will appear here once backend is connected.</Text>
            </WrCard>
          </View>
        </ScrollView>

        {/* 🔽 Bottom Navigation */}
        <View style={styles.bottomNav}>
          <BottomTab
            icon="compass-outline"
            label="Home"
            active={activeTab === 'Home'}
            onPress={() => setActiveTab('Home')}
          />
          <BottomTab
            icon="list-outline"
            label="Trips"
            active={activeTab === 'Trips'}
            onPress={() => navigation.navigate('RiderTrips')}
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
  searchWrap: {
    marginTop: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.lg,
    paddingHorizontal: Spacing.md,
    height: 52,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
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
