import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TextInput, Pressable, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

import { Screen } from '../../components/Screen';
import { WrCard } from '../../components/WrCard';
import { Colors, Radius, Spacing, Typography } from '../../utils/theme';

type TabType = 'Home' | 'Trips' | 'Chat' | 'Account';

const SAMPLE = [
  { id: 'h1', name: 'Raj (Host)', last: "I've accepted your request ✅", unread: 1 },
  { id: 'h2', name: 'Aisha (Host)', last: "Pickup is at 8:30 AM.", unread: 0 },
];

export default function RiderInboxScreen() {
  const navigation = useNavigation<any>();
  const [activeTab, setActiveTab] = useState<TabType>('Chat');

  return (
    <Screen>
      <View style={{ flex: 1 }}>
        <View style={styles.header}>
          <Pressable
            onPress={() => navigation.navigate('RiderHome')}
            style={({ pressed }) => [styles.backButton, pressed && styles.backButtonPressed]}
          >
            <Ionicons name="chevron-back" size={24} color={Colors.brand} />
          </Pressable>
          <Text style={[styles.title, { flex: 1, marginLeft: Spacing.sm }]}>Messages</Text>
        </View>

        <ScrollView contentContainerStyle={{ paddingBottom: 96, paddingHorizontal: Spacing.lg }} showsVerticalScrollIndicator={false}>
          <Text style={[Typography.bodyMuted, { marginTop: 6, marginBottom: Spacing.md }]}>Chat with hosts to confirm pickup and details.</Text>

          <View style={styles.searchWrap}>
            <Ionicons name="search-outline" size={20} color={Colors.textMuted} />
            <TextInput placeholder="Search chats" placeholderTextColor={Colors.textMuted} style={styles.searchInput} />
          </View>

          <View style={{ marginTop: Spacing.md, gap: Spacing.md }}>
            {SAMPLE.map((c) => (
              <Pressable
                key={c.id}
                onPress={() => navigation.navigate('RiderChatThread', { id: c.id, name: c.name })}
                style={({ pressed }) => [pressed && { opacity: 0.96 }]}
              >
                <WrCard>
                  <View style={styles.row}>
                    <View style={styles.avatar}>
                      <Text style={styles.avatarText}>{(c.name?.[0] ?? '?').toUpperCase()}</Text>
                    </View>

                    <View style={{ flex: 1 }}>
                      <View style={styles.topRow}>
                        <Text style={styles.name} numberOfLines={1}>
                          {c.name}
                        </Text>

                        {c.unread > 0 ? (
                          <View style={styles.badge}>
                            <Text style={styles.badgeText}>{c.unread > 99 ? '99+' : c.unread}</Text>
                          </View>
                        ) : null}
                      </View>

                      <Text style={styles.last} numberOfLines={1}>
                        {c.last}
                      </Text>
                    </View>

                    <Ionicons name="chevron-forward" size={18} color={Colors.textMuted} />
                  </View>
                </WrCard>
              </Pressable>
            ))}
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
            onPress={() => navigation.navigate('RiderTrips')}
          />
          <BottomTab
            icon="chatbubble-ellipses-outline"
            label="Chat"
            active={activeTab === 'Chat'}
            onPress={() => setActiveTab('Chat')}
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
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    paddingTop: Spacing.xl,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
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
    height: 48,
  },
  searchInput: { flex: 1, fontSize: 15, color: Colors.text },

  row: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(14,124,102,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: Colors.brand, fontWeight: '900', fontSize: 16 },

  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  name: { fontSize: 15, fontWeight: '800', color: Colors.text, flex: 1, paddingRight: Spacing.sm },
  last: { marginTop: 6, fontSize: 13, fontWeight: '600', color: Colors.textMuted },

  badge: {
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: Colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: { fontSize: 10, fontWeight: '900', color: '#fff' },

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
