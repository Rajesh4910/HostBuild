import React, { useMemo, useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { Screen } from '../../components/Screen';
import { WrCard } from '../../components/WrCard';
import { Colors, Spacing, Radius, Typography } from '../../utils/theme';

type ReqStatus = 'PENDING' | 'ACCEPTED' | 'DECLINED';

type RiderRequest = {
  id: string;
  name: string;
  pickup: string;
  drop: string;
  time: string;
  status: ReqStatus;
};

const REQUESTS: RiderRequest[] = [
  { id: 'r1', name: 'Aisha', pickup: 'Docklands', drop: 'Sandyford', time: 'Tomorrow • 08:15', status: 'PENDING' },
  { id: 'r2', name: 'John', pickup: 'City Centre', drop: 'Leopardstown', time: 'Today • 18:10', status: 'ACCEPTED' },
  { id: 'r3', name: 'Mariam', pickup: 'Tallaght', drop: 'Dundrum', time: 'Fri • 09:00', status: 'DECLINED' },
];

type UpcomingRide = {
  id: string;
  title: string;
  when: string;
  seats: string;
};

const UPCOMING: UpcomingRide[] = [
  { id: 'u1', title: 'Docklands → Sandyford', when: 'Tomorrow • 08:15', seats: 'Seats: 2' },
  { id: 'u2', title: 'Sandyford → Docklands', when: 'Tomorrow • 18:20', seats: 'Seats: 1' },
];

type Message = {
  id: string;
  name: string;
  last: string;
  unread: number;
};

const MESSAGES: Message[] = [
  { id: '1', name: 'John Smith', last: "Thanks! I'll be there in 5 mins.", unread: 2 },
  { id: '2', name: 'Sarah Johnson', last: 'Can we change pickup to the station?', unread: 1 },
  { id: '3', name: 'Michael Brown', last: 'See you at the pickup point!', unread: 0 },
  { id: '4', name: 'Emma Wilson', last: 'On my way now', unread: 3 },
  { id: '5', name: 'David Lee', last: 'Thanks for the ride!', unread: 0 },
];

export default function HostDashboardScreen({ navigation }: any) {
  const [activeTab, setActiveTab] = useState<'Dashboard' | 'Chat' | 'Earnings' | 'Profile'>('Dashboard');
  const [requestFilter, setRequestFilter] = useState<ReqStatus>('PENDING');

  const filtered = useMemo(
    () => REQUESTS.filter((r) => r.status === requestFilter),
    [requestFilter]
  );

  const counts = useMemo(() => {
    const pending = REQUESTS.filter((r) => r.status === 'PENDING').length;
    const accepted = REQUESTS.filter((r) => r.status === 'ACCEPTED').length;
    const declined = REQUESTS.filter((r) => r.status === 'DECLINED').length;
    const unreadMessages = MESSAGES.reduce((sum, msg) => sum + msg.unread, 0);
    return { pending, accepted, declined, unreadMessages };
  }, []);

  return (
    <Screen>
      <View style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ paddingBottom: 96, paddingTop: Spacing.xl }} showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.headerRow}>
            <View style={{ flex: 1 }}>
              <Text style={Typography.h1}>Dashboard</Text>
              <Text style={[Typography.bodyMuted, { marginTop: 6 }]}>Manage requests, rides and create new trips.</Text>
            </View>

            <Pressable onPress={() => navigation.navigate('Create')} style={styles.primaryPill} hitSlop={10}>
              <Ionicons name="add" size={18} color="#fff" />
              <Text style={styles.primaryPillText}>Create ride</Text>
            </Pressable>
          </View>

          {/* Compact Stats */}
          <View style={styles.statsRow}>
            <MiniStat icon="time-outline" label="Pending" value={String(counts.pending)} />
            <MiniStat icon="checkmark-circle-outline" label="Accepted" value={String(counts.accepted)} />
            <MiniStat icon="close-circle-outline" label="Declined" value={String(counts.declined)} />
          </View>

          {/* Quick Actions (NO button/grid layout) */}
          <Text style={[Typography.h3, { marginTop: Spacing.lg, marginBottom: Spacing.sm }]}>Quick actions</Text>

          <WrCard>
            <Pressable
              onPress={() => navigation.navigate('Create')}
              style={({ pressed }) => [styles.actionRow, pressed && { opacity: 0.95 }]}
            >
              <Ionicons name="add-circle-outline" size={20} color={Colors.brand} />
              <View style={{ flex: 1 }}>
                <Text style={styles.actionTitle}>Create ride</Text>
                <Text style={styles.actionSub}>Post a new trip for riders</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={Colors.textMuted} />
            </Pressable>

            <View style={styles.divider} />

            <Pressable
              onPress={() => navigation.navigate('UpcomingRides')}
              style={({ pressed }) => [styles.actionRow, pressed && { opacity: 0.95 }]}
            >
              <Ionicons name="calendar-outline" size={20} color={Colors.brand} />
              <View style={{ flex: 1 }}>
                <Text style={styles.actionTitle}>Upcoming rides</Text>
                <Text style={styles.actionSub}>View your scheduled rides</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={Colors.textMuted} />
            </Pressable>

            <View style={styles.divider} />

            <Pressable
              onPress={() => navigation.navigate('Requests')}
              style={({ pressed }) => [styles.actionRow, pressed && { opacity: 0.95 }]}
            >
              <Ionicons name="list-outline" size={20} color={Colors.brand} />
              <View style={{ flex: 1 }}>
                <Text style={styles.actionTitle}>Requests</Text>
                <Text style={styles.actionSub}>Pending, accepted and declined</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={Colors.textMuted} />
            </Pressable>
          </WrCard>

          {/* Requests (inline preview with tabs + rider list) */}
          <View style={{ marginTop: Spacing.lg }}>
            <View style={styles.sectionHeaderRow}>
              <Text style={Typography.h3}>Requests</Text>
              <Pressable onPress={() => navigation.navigate('Requests')} hitSlop={10}>
                <Text style={styles.linkText}>View all</Text>
              </Pressable>
            </View>

            {/* Tabs */}
            <View style={styles.tabs}>
              <TabPill
                label={`Pending (${counts.pending})`}
                active={requestFilter === 'PENDING'}
                onPress={() => setRequestFilter('PENDING')}
              />
              <TabPill
                label={`Accepted (${counts.accepted})`}
                active={requestFilter === 'ACCEPTED'}
                onPress={() => setRequestFilter('ACCEPTED')}
              />
              <TabPill
                label={`Declined (${counts.declined})`}
                active={requestFilter === 'DECLINED'}
                onPress={() => setRequestFilter('DECLINED')}
              />
            </View>

            <WrCard style={{ marginTop: Spacing.md }}>
              {filtered.length === 0 ? (
                <View style={{ padding: Spacing.md }}>
                  <Text style={Typography.h3}>No {requestFilter.toLowerCase()} requests</Text>
                  <Text style={[Typography.bodyMuted, { marginTop: 6 }]}>New rider requests will appear here.</Text>
                </View>
              ) : (
                filtered.map((r, idx) => (
                  <View key={r.id}>
                    <Pressable
                      onPress={() => navigation.navigate('HostRequestDetails', { id: r.id })}
                      style={({ pressed }) => [styles.requestRow, pressed && { opacity: 0.95 }]}
                    >
                      <View style={styles.avatar}>
                        <Text style={styles.avatarText}>{r.name[0]}</Text>
                      </View>

                      <View style={{ flex: 1 }}>
                        <View style={styles.reqTopRow}>
                          <Text style={styles.reqName} numberOfLines={1}>{r.name}</Text>
                          <StatusPill status={r.status} />
                        </View>

                        <Text style={styles.reqMeta} numberOfLines={1}>
                          {r.pickup} → {r.drop} • {r.time}
                        </Text>
                      </View>

                      <Ionicons name="chevron-forward" size={18} color={Colors.textMuted} />
                    </Pressable>

                    {idx !== filtered.length - 1 ? <View style={styles.rowDivider} /> : null}
                  </View>
                ))
              )}
            </WrCard>
          </View>

          {/* Upcoming rides preview */}
          <View style={{ marginTop: Spacing.lg }}>
            <View style={styles.sectionHeaderRow}>
              <Text style={Typography.h3}>Upcoming rides</Text>
              <Pressable onPress={() => navigation.navigate('UpcomingRides')} hitSlop={10}>
                <Text style={styles.linkText}>View all</Text>
              </Pressable>
            </View>

            <WrCard style={{ marginTop: Spacing.md }}>
              {UPCOMING.slice(0, 2).map((u, idx) => (
                <View key={u.id}>
                  <Pressable
                    onPress={() => navigation.navigate('UpcomingRides')}
                    style={({ pressed }) => [styles.upRow, pressed && { opacity: 0.95 }]}
                  >
                    <Ionicons name="car-outline" size={18} color={Colors.brand} />
                    <View style={{ flex: 1 }}>
                      <Text style={styles.upTitle} numberOfLines={1}>{u.title}</Text>
                      <Text style={styles.upSub}>{u.when} • {u.seats}</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={18} color={Colors.textMuted} />
                  </Pressable>
                  {idx !== Math.min(UPCOMING.length, 2) - 1 ? <View style={styles.rowDivider} /> : null}
                </View>
              ))}
            </WrCard>
          </View>
        </ScrollView>

        {/* 🔽 Bottom Navigation (DO NOT CHANGE ICONS) */}
        <View style={styles.bottomNav}>
          <BottomTab
            icon="grid-outline"
            label="Dashboard"
            active={activeTab === 'Dashboard'}
            onPress={() => setActiveTab('Dashboard')}
          />
          <BottomTab
            icon="chatbubble-ellipses-outline"
            label="Chat"
            active={activeTab === 'Chat'}
            onPress={() => navigation.navigate('Inbox')}
            badge={counts.unreadMessages > 0 ? counts.unreadMessages : 0}
          />
          <BottomTab
            icon="cash-outline"
            label="Earnings"
            active={activeTab === 'Earnings'}
            onPress={() => navigation.navigate('Earnings')}
          />
          <BottomTab
            icon="person-outline"
            label="Profile"
            active={activeTab === 'Profile'}
            onPress={() => navigation.navigate('HostAccountSettings')}
          />
        </View>
      </View>
    </Screen>
  );
}

/** Small components */

const BottomTab = ({ icon, label, active, onPress, badge }: any) => (
  <TouchableOpacity style={styles.tabItem} onPress={onPress}>
    <View>
      <Ionicons name={icon} size={22} color={active ? Colors.brand : Colors.textMuted} />
      {badge > 0 ? (
        <View style={styles.badgeDot}>
          <Text style={styles.badgeText}>{badge > 9 ? '9+' : badge}</Text>
        </View>
      ) : null}
    </View>
    <Text style={[styles.tabLabel, active && { color: Colors.brand }]}>{label}</Text>
  </TouchableOpacity>
);

const MiniStat = ({ icon, label, value }: { icon: any; label: string; value: string }) => (
  <View style={styles.miniStat}>
    <Ionicons name={icon} size={18} color={Colors.textMuted} />
    <Text style={styles.miniValue}>{value}</Text>
    <Text style={styles.miniLabel}>{label}</Text>
  </View>
);

const TabPill = ({ label, active, onPress }: any) => (
  <Pressable onPress={onPress} style={({ pressed }) => [styles.tabPill, active && styles.tabPillActive, pressed && { opacity: 0.96 }]}>
    <Text style={[styles.tabPillText, active && { color: Colors.brand }]} numberOfLines={1}>
      {label}
    </Text>
  </Pressable>
);

const StatusPill = ({ status }: { status: ReqStatus }) => {
  const style =
    status === 'PENDING'
      ? styles.pillPending
      : status === 'ACCEPTED'
      ? styles.pillAccepted
      : styles.pillDeclined;

  return (
    <View style={[styles.pill, style]}>
      <Text style={styles.pillText}>{status}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.md,
    marginBottom: Spacing.md,
  },
  primaryPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: Colors.brand,
  },
  primaryPillText: { color: '#fff', fontWeight: '900', fontSize: 13 },

  statsRow: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginTop: Spacing.md,
  },
  miniStat: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: Radius.lg,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'flex-start',
    gap: 6,
  },
  miniValue: { fontSize: 18, fontWeight: '900', color: Colors.text },
  miniLabel: { fontSize: 12, fontWeight: '700', color: Colors.textMuted },

  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
  },
  actionTitle: { fontSize: 15, fontWeight: '800', color: Colors.text },
  actionSub: { marginTop: 2, fontSize: 12, fontWeight: '600', color: Colors.textMuted },
  divider: { height: 1, backgroundColor: Colors.border, marginLeft: Spacing.md },

  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  linkText: { color: Colors.brand, fontWeight: '800', fontSize: 13 },

  tabs: { flexDirection: 'row', gap: 8, marginTop: Spacing.sm },
  tabPill: {
    flex: 1,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 999,
    paddingVertical: 10,
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabPillActive: {
    borderColor: 'rgba(14,124,102,0.35)',
    backgroundColor: 'rgba(14,124,102,0.08)',
  },
  tabPillText: { fontSize: 12, fontWeight: '800', color: Colors.textMuted },

  requestRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
  },
  rowDivider: { height: 1, backgroundColor: Colors.border, marginLeft: Spacing.md + 44 + Spacing.md },

  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(14,124,102,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: Colors.brand, fontWeight: '900', fontSize: 16 },

  reqTopRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  reqName: { fontSize: 15, fontWeight: '900', color: Colors.text, flex: 1 },
  reqMeta: { marginTop: 6, fontSize: 12, fontWeight: '700', color: Colors.textMuted },

  pill: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
  },
  pillPending: { backgroundColor: 'rgba(245,158,11,0.12)', borderColor: 'rgba(245,158,11,0.25)' },
  pillAccepted: { backgroundColor: 'rgba(34,197,94,0.12)', borderColor: 'rgba(34,197,94,0.25)' },
  pillDeclined: { backgroundColor: 'rgba(239,68,68,0.10)', borderColor: 'rgba(239,68,68,0.22)' },
  pillText: { fontSize: 11, fontWeight: '900', color: Colors.textMuted },

  upRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
  },
  upTitle: { fontSize: 14, fontWeight: '900', color: Colors.text },
  upSub: { marginTop: 6, fontSize: 12, fontWeight: '700', color: Colors.textMuted },

  /* Bottom Nav */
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

  badgeDot: {
    position: 'absolute',
    top: -6,
    right: -8,
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#ef4444',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '900',
    color: '#fff',
  },
});
