import React from 'react';
import { View, Text, ScrollView, StyleSheet, TextInput, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

import { Screen } from '../../components/Screen';
import { WrCard } from '../../components/WrCard';
import { Colors, Radius, Spacing, Typography } from '../../utils/theme';

const SAMPLE = [
  { id: '1', name: 'John Smith', last: "Thanks! I'll be there in 5 mins.", unread: 2 },
  { id: '2', name: 'Sarah Johnson', last: 'Can we change pickup to the station?', unread: 1 },
  { id: '3', name: 'Michael Brown', last: 'See you at the pickup point!', unread: 0 },
  { id: '4', name: 'Emma Wilson', last: 'On my way now', unread: 3 },
  { id: '5', name: 'David Lee', last: 'Thanks for the ride!', unread: 0 },
];

export default function HostInboxScreen() {
  const navigation = useNavigation<any>();

  return (
    <Screen>
      <View style={styles.header}>
        <Pressable
          onPress={() => navigation.navigate('Dashboard')}
          style={({ pressed }) => [styles.backButton, pressed && styles.backButtonPressed]}
        >
          <Ionicons name="chevron-back" size={24} color={Colors.brand} />
        </Pressable>
        <Text style={[styles.title, { flex: 1, marginLeft: Spacing.sm }]}>Messages</Text>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: Spacing.xl, paddingHorizontal: Spacing.lg }} showsVerticalScrollIndicator={false}>

        <View style={styles.searchWrap}>
          <TextInput
            placeholder="Search messages"
            placeholderTextColor={Colors.textMuted}
            style={styles.searchInput}
          />
        </View>

        <View style={{ marginTop: Spacing.md, gap: Spacing.md }}>
          {SAMPLE.map((c) => (
            <Pressable
              key={c.id}
              onPress={() => navigation.navigate('HostChatThread', { id: c.id, name: c.name })}
              style={({ pressed }: { pressed: boolean }) => [pressed && { opacity: 0.96 }]}
            >
              <WrCard>
                <View style={styles.row}>
                  <View style={styles.avatar}>
                    <Text style={styles.avatarText}>{(c.name?.[0] ?? '?').toUpperCase()}</Text>
                  </View>

                  <View style={{ flex: 1 }}>
                    <View style={styles.rowTop}>
                      <Text style={styles.name} numberOfLines={1}>
                        {c.name}
                      </Text>

                      {c.unread > 0 ? (
                        <View style={styles.badge}>
                          <Text style={styles.badgeText}>{c.unread > 99 ? '99+' : c.unread}</Text>
                        </View>
                      ) : null}
                    </View>

                    <Text style={Typography.bodyMuted} numberOfLines={1}>
                      {c.last}
                    </Text>
                  </View>
                </View>
              </WrCard>
            </Pressable>
          ))}

          {SAMPLE.length === 0 ? (
            <WrCard>
              <Text style={Typography.h3}>No messages yet</Text>
              <Text style={[Typography.bodyMuted, { marginTop: 6 }]}> 
                Once a rider requests your ride, you can chat here.
              </Text>
            </WrCard>
          ) : null}
        </View>
      </ScrollView>
    </Screen>
  );
}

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
    marginTop: Spacing.lg,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.lg,
    height: 52,
    paddingHorizontal: Spacing.md,
    justifyContent: 'center',
  },
  searchInput: { fontSize: 15, color: Colors.text },

  row: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  rowTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },

  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(31,41,51,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontWeight: '900', color: Colors.text },

  name: { fontSize: 16, fontWeight: '800', color: Colors.text },

  badge: {
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: Colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  badgeText: { color: '#fff', fontWeight: '900', fontSize: 12 },
});
