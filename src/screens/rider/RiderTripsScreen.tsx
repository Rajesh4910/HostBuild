import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Pressable, Modal, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '../../components/Screen';
import { WrCard } from '../../components/WrCard';
import { WrButton } from '../../components/WrButton';
import { Colors, Radius, Spacing, Typography } from '../../utils/theme';

type TabType = 'Home' | 'Trips' | 'Chat' | 'Account';

type Ride = {
  id: string;
  driver: string;
  from: string;
  to: string;
  time: string;
  seats: number;
  price: string;
  rating: number;
  carType: string;
};

type Trip = {
  id: string;
  driver: string;
  from: string;
  to: string;
  date: string;
  time: string;
  price: string;
  rating: number;
  carType: string;
  status: 'upcoming' | 'completed' | 'cancelled';
  completedTime?: string;
};

const UPCOMING_TRIPS: Trip[] = [
  {
    id: 'up1',
    driver: 'Raj Kumar',
    from: 'Dublin City Centre',
    to: 'Sandyford',
    date: 'Today',
    time: '14:30',
    price: '€12',
    rating: 4.8,
    carType: 'Honda Civic',
    status: 'upcoming',
  },
  {
    id: 'up2',
    driver: 'Aisha Ahmed',
    from: 'Dublin City Centre',
    to: 'Airport',
    date: 'Tomorrow',
    time: '10:00',
    price: '€25',
    rating: 4.9,
    carType: 'Toyota Corolla',
    status: 'upcoming',
  },
];

const TRIP_HISTORY: Trip[] = [
  {
    id: 'hist1',
    driver: 'John Smith',
    from: 'Dublin City Centre',
    to: 'Dun Laoghaire',
    date: 'Dec 28, 2025',
    time: '15:30',
    price: '€15',
    rating: 4.7,
    carType: 'BMW 3 Series',
    status: 'completed',
    completedTime: '16:05',
  },
  {
    id: 'hist2',
    driver: 'Sarah Wilson',
    from: 'Dublin City Centre',
    to: 'Tallaght',
    date: 'Dec 25, 2025',
    time: '09:00',
    price: '€18',
    rating: 5.0,
    carType: 'Mercedes C-Class',
    status: 'completed',
    completedTime: '09:45',
  },
  {
    id: 'hist3',
    driver: 'Mike Johnson',
    from: 'Sandyford',
    to: 'Dublin Airport',
    date: 'Dec 20, 2025',
    time: '12:00',
    price: '€22',
    rating: 4.6,
    carType: 'Audi A4',
    status: 'completed',
    completedTime: '12:40',
  },
];

const DUMMY_RIDES: Ride[] = [
  {
    id: '1',
    driver: 'Raj Kumar',
    from: 'Dublin City Centre',
    to: 'Sandyford',
    time: '14:30',
    seats: 2,
    price: '€12',
    rating: 4.8,
    carType: 'Honda Civic',
  },
  {
    id: '2',
    driver: 'Aisha Ahmed',
    from: 'Dublin City Centre',
    to: 'Dun Laoghaire',
    time: '15:00',
    seats: 3,
    price: '€15',
    rating: 4.9,
    carType: 'Toyota Corolla',
  },
  {
    id: '3',
    driver: 'John Smith',
    from: 'Dublin City Centre',
    to: 'Airport',
    time: '15:30',
    seats: 1,
    price: '€25',
    rating: 4.7,
    carType: 'BMW 3 Series',
  },
  {
    id: '4',
    driver: 'Sarah Wilson',
    from: 'Dublin City Centre',
    to: 'Tallaght',
    time: '16:00',
    seats: 4,
    price: '€18',
    rating: 5.0,
    carType: 'Mercedes C-Class',
  },
];

export default function RiderTripsScreen({ navigation, route }: any) {
  const [activeTab, setActiveTab] = useState<TabType>('Trips');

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
          <Text style={[styles.title, { flex: 1, marginLeft: Spacing.sm }]}>Trips</Text>
        </View>

        <ScrollView contentContainerStyle={{ paddingBottom: 96, paddingHorizontal: Spacing.lg }} showsVerticalScrollIndicator={false}>
          {UPCOMING_TRIPS.length > 0 && (
            <View style={{ marginTop: Spacing.lg, gap: Spacing.md }}>
              <Text style={Typography.h3}>Upcoming Trips</Text>
              {UPCOMING_TRIPS.map((trip) => (
                <WrCard key={trip.id} style={styles.tripCard}>
                  <View style={styles.tripHeader}>
                    <View style={styles.tripLeft}>
                      <View style={styles.tripAvatar}>
                        <Text style={styles.tripAvatarText}>{trip.driver[0]}</Text>
                      </View>
                      <View style={{ flex: 1 }}>
                        <View style={styles.tripTopRow}>
                          <Text style={styles.tripDriverName}>{trip.driver}</Text>
                        </View>
                        <View style={styles.tripMeta}>
                          <Ionicons name="star" size={12} color="#FFB800" />
                          <Text style={[Typography.caption, { color: Colors.textMuted }]}>{trip.rating}</Text>
                          <Text style={styles.metaSeparator}>•</Text>
                          <Ionicons name="car-outline" size={12} color={Colors.textMuted} />
                          <Text style={[Typography.caption, { color: Colors.textMuted }]}>{trip.carType}</Text>
                        </View>
                      </View>
                    </View>
                    <View style={styles.upcomingBadge}>
                      <Ionicons name="time" size={12} color={Colors.brand} />
                      <Text style={styles.upcomingBadgeText}>Upcoming</Text>
                    </View>
                  </View>

                  <View style={styles.tripDivider} />

                  <View style={styles.tripRoute}>
                    <View style={styles.routePoint}>
                      <Ionicons name="location" size={14} color={Colors.brand} />
                      <View>
                        <Text style={[Typography.caption, { color: Colors.textMuted }]}>From</Text>
                        <Text style={styles.tripRouteText}>{trip.from}</Text>
                      </View>
                    </View>
                    <View style={styles.routePoint}>
                      <Ionicons name="location" size={14} color={Colors.brand} />
                      <View>
                        <Text style={[Typography.caption, { color: Colors.textMuted }]}>To</Text>
                        <Text style={styles.tripRouteText}>{trip.to}</Text>
                      </View>
                    </View>
                  </View>

                  <View style={styles.tripDivider} />

                  <View style={styles.tripFooter}>
                    <View style={styles.tripDateTime}>
                      <Ionicons name="calendar" size={14} color={Colors.textMuted} />
                      <Text style={[Typography.caption, { color: Colors.text, marginLeft: Spacing.xs }]}>{trip.date}</Text>
                    </View>
                    <View style={styles.tripDateTime}>
                      <Ionicons name="time-outline" size={14} color={Colors.textMuted} />
                      <Text style={[Typography.caption, { color: Colors.text, marginLeft: Spacing.xs }]}>{trip.time}</Text>
                    </View>
                    <Text style={styles.tripPrice}>{trip.price}</Text>
                  </View>
                </WrCard>
              ))}
            </View>
          )}

          {TRIP_HISTORY.length > 0 && (
            <View style={{ marginTop: Spacing.lg, gap: Spacing.md }}>
              <Text style={Typography.h3}>Trip History</Text>
              {TRIP_HISTORY.map((trip) => (
                <WrCard key={trip.id} style={styles.historyTripCard}>
                  <View style={styles.tripHeader}>
                    <View style={styles.tripLeft}>
                      <View style={[styles.tripAvatar, { backgroundColor: Colors.border }]}>
                        <Text style={[styles.tripAvatarText, { color: Colors.textMuted }]}>{trip.driver[0]}</Text>
                      </View>
                      <View style={{ flex: 1 }}>
                        <View style={styles.tripTopRow}>
                          <Text style={styles.tripDriverName}>{trip.driver}</Text>
                        </View>
                        <View style={styles.tripMeta}>
                          <Ionicons name="star" size={12} color="#FFB800" />
                          <Text style={[Typography.caption, { color: Colors.textMuted }]}>{trip.rating}</Text>
                          <Text style={styles.metaSeparator}>•</Text>
                          <Ionicons name="car-outline" size={12} color={Colors.textMuted} />
                          <Text style={[Typography.caption, { color: Colors.textMuted }]}>{trip.carType}</Text>
                        </View>
                      </View>
                    </View>
                    <View style={styles.completedBadge}>
                      <Ionicons name="checkmark-circle" size={12} color="#10B981" />
                      <Text style={styles.completedBadgeText}>Completed</Text>
                    </View>
                  </View>

                  <View style={styles.tripDivider} />

                  <View style={styles.tripRoute}>
                    <View style={styles.routePoint}>
                      <Ionicons name="location" size={14} color={Colors.textMuted} />
                      <View>
                        <Text style={[Typography.caption, { color: Colors.textMuted }]}>From</Text>
                        <Text style={styles.tripRouteText}>{trip.from}</Text>
                      </View>
                    </View>
                    <View style={styles.routePoint}>
                      <Ionicons name="location" size={14} color={Colors.textMuted} />
                      <View>
                        <Text style={[Typography.caption, { color: Colors.textMuted }]}>To</Text>
                        <Text style={styles.tripRouteText}>{trip.to}</Text>
                      </View>
                    </View>
                  </View>

                  <View style={styles.tripDivider} />

                  <View style={styles.tripFooter}>
                    <View style={styles.tripDateTime}>
                      <Ionicons name="calendar-outline" size={14} color={Colors.textMuted} />
                      <Text style={[Typography.caption, { color: Colors.textMuted, marginLeft: Spacing.xs }]}>{trip.date}</Text>
                    </View>
                    <View style={styles.tripDateTime}>
                      <Ionicons name="time-outline" size={14} color={Colors.textMuted} />
                      <Text style={[Typography.caption, { color: Colors.textMuted, marginLeft: Spacing.xs }]}>
                        {trip.time} - {trip.completedTime}
                      </Text>
                    </View>
                    <Text style={[styles.tripPrice, { opacity: 0.6 }]}>{trip.price}</Text>
                  </View>
                </WrCard>
              ))}
            </View>
          )}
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
  searchResultsInfo: {
    marginTop: Spacing.md,
    padding: Spacing.md,
    backgroundColor: 'rgba(14,124,102,0.08)',
    borderRadius: Radius.lg,
  },
  destinationText: {
    fontSize: 14,
    fontWeight: '800',
    color: Colors.brand,
    marginTop: Spacing.xs,
  },
  rideCard: {},
  compactRideRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  compactRideLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: Spacing.md,
  },
  smallAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  smallAvatarText: {
    color: '#fff',
    fontWeight: '900',
    fontSize: 16,
  },
  compactTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
    marginBottom: Spacing.xs,
  },
  driverNameCompact: {
    fontSize: 13,
    fontWeight: '800',
    color: Colors.text,
  },
  ratingCompact: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  ratingCompactText: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.textMuted,
  },
  routeCompact: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textMuted,
    marginBottom: Spacing.xs,
  },
  rideMetaCompact: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaCompactText: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.textMuted,
  },
  metaSeparator: {
    fontSize: 10,
    color: Colors.border,
  },
  priceRatingWrapper: {
    alignItems: 'center',
    gap: Spacing.xs,
    flexDirection: 'row',
  },
  priceRatingContent: {
    alignItems: 'flex-end',
    gap: Spacing.xs,
  },
  priceCompact: {
    fontSize: 14,
    fontWeight: '900',
    color: Colors.brand,
  },
  tripCard: {
    borderLeftWidth: 4,
    borderLeftColor: Colors.brand,
  },
  historyTripCard: {
    borderLeftWidth: 4,
    borderLeftColor: Colors.border,
    opacity: 0.8,
  },
  tripHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  tripLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    flex: 1,
  },
  tripAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tripAvatarText: {
    color: '#fff',
    fontWeight: '900',
    fontSize: 16,
  },
  tripTopRow: {
    marginBottom: Spacing.xs,
  },
  tripDriverName: {
    fontSize: 13,
    fontWeight: '800',
    color: Colors.text,
  },
  tripMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  upcomingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    backgroundColor: 'rgba(14, 124, 102, 0.1)',
    borderRadius: 6,
  },
  upcomingBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.brand,
  },
  completedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    borderRadius: 6,
  },
  completedBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#10B981',
  },
  tripDivider: {
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: Spacing.md,
  },
  tripRoute: {
    gap: Spacing.md,
  },
  routePoint: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.sm,
  },
  tripRouteText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.text,
    marginTop: 2,
  },
  tripFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: Spacing.sm,
  },
  tripDateTime: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tripPrice: {
    fontSize: 13,
    fontWeight: '900',
    color: Colors.brand,
  },
  rideHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  driverInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#fff',
    fontWeight: '900',
    fontSize: 18,
  },
  driverName: {
    fontSize: 14,
    fontWeight: '800',
    color: Colors.text,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: Spacing.xs,
  },
  rating: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.textMuted,
  },
  price: {
    fontSize: 16,
    fontWeight: '900',
    color: Colors.brand,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: Spacing.md,
  },
  routeInfo: {
    gap: Spacing.sm,
  },
  routeConnector: {
    height: 20,
    width: 2,
    backgroundColor: Colors.border,
    marginLeft: 7,
  },
  routeText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.text,
  },
  rideDetails: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  detailItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  detailText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textMuted,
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

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: Radius.xl,
    borderTopRightRadius: Radius.xl,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg,
    maxHeight: '80%',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: Colors.text,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginTop: Spacing.lg,
  },
  cancelBtn: {
    flex: 1,
    paddingVertical: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.lg,
    alignItems: 'center',
  },
  cancelBtnText: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.text,
  },
  submitBtn: {
    flex: 1,
    paddingVertical: Spacing.lg,
    backgroundColor: Colors.brand,
    borderRadius: Radius.lg,
    alignItems: 'center',
  },
  submitBtnText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#fff',
  },
});
