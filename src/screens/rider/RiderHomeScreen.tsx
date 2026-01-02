import React, { useState, useMemo, useCallback } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Pressable, ScrollView, Modal, Alert, Keyboard } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '../../components/Screen';
import { WrCard } from '../../components/WrCard';
import { WrButton } from '../../components/WrButton';
import { Colors, Radius, Spacing, Typography } from '../../utils/theme';

type TabType = 'Home' | 'Trips' | 'Chat' | 'Account';

type Message = {
  id: string;
  name: string;
  unread: number;
};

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

const AVAILABLE_RIDES: Ride[] = [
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
  {
    id: '5',
    driver: 'Mike Johnson',
    from: 'Temple Bar',
    to: 'Sandyford',
    time: '14:15',
    seats: 2,
    price: '€10',
    rating: 4.6,
    carType: 'Toyota Prius',
  },
  {
    id: '6',
    driver: 'Emma Wilson',
    from: 'Phoenix Park',
    to: 'Dun Laoghaire',
    time: '15:45',
    seats: 3,
    price: '€16',
    rating: 4.8,
    carType: 'Nissan Leaf',
  },
  {
    id: '7',
    driver: 'David Chen',
    from: 'Dublin City Centre',
    to: 'Cork',
    time: '16:30',
    seats: 4,
    price: '€35',
    rating: 4.9,
    carType: 'VW Passat',
  },
  {
    id: '8',
    driver: 'Lisa Murphy',
    from: 'Ballymun',
    to: 'Airport',
    time: '14:50',
    seats: 2,
    price: '€20',
    rating: 4.7,
    carType: 'Ford Focus',
  },
  {
    id: '9',
    driver: 'James Ryan',
    from: 'Ranelagh',
    to: 'Sandyford',
    time: '15:15',
    seats: 3,
    price: '€11',
    rating: 4.9,
    carType: 'Hyundai i30',
  },
  {
    id: '10',
    driver: 'Sofia Santos',
    from: 'Dublin City Centre',
    to: 'Galway',
    time: '17:00',
    seats: 4,
    price: '€45',
    rating: 5.0,
    carType: 'Audi A4',
  },
];

type SavedPlace = {
  id: string;
  label: string;
  address: string;
  icon: 'home' | 'briefcase' | 'location';
};

const SAVED_PLACES: SavedPlace[] = [
  { id: 'sp1', label: 'Home', address: 'Dublin City Centre', icon: 'home' },
  { id: 'sp2', label: 'Work', address: 'Sandyford', icon: 'briefcase' },
  { id: 'sp3', label: 'Gym', address: 'Dun Laoghaire', icon: 'location' },
];

const RECOMMENDED_RIDES: Ride[] = [
  {
    id: 'rec1',
    driver: 'Mike Johnson',
    from: 'Dublin City Centre',
    to: 'Sandyford',
    time: '16:30',
    seats: 2,
    price: '€12',
    rating: 4.9,
    carType: 'Toyota Prius',
  },
  {
    id: 'rec2',
    driver: 'Emma Wilson',
    from: 'Dublin City Centre',
    to: 'Dun Laoghaire',
    time: '17:00',
    seats: 3,
    price: '€16',
    rating: 4.8,
    carType: 'Nissan Leaf',
  },
];

const MESSAGES: Message[] = [
  { id: 'h1', name: 'Raj (Host)', unread: 1 },
  { id: 'h2', name: 'Aisha (Host)', unread: 0 },
];

export default function RiderHomeScreen({ navigation, route }: any) {
  const [activeTab, setActiveTab] = useState<TabType>('Home');
  const [searchDest, setSearchDest] = useState('');
  const [searchResults, setSearchResults] = useState<Ride[]>([]);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [selectedRide, setSelectedRide] = useState<Ride | null>(null);
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [pendingRides, setPendingRides] = useState<Ride[]>([]);
  const [confirmedRides, setConfirmedRides] = useState<Ride[]>([]);
  const [showSavedPlaces, setShowSavedPlaces] = useState(false);
  const [savedPlaces, setSavedPlaces] = useState<SavedPlace[]>(SAVED_PLACES);

  // Get pending ride from route params and updated saved places
  React.useEffect(() => {
    if (route?.params?.pendingRide) {
      const newRide = route.params.pendingRide;
      setPendingRides((prev) => [newRide, ...prev]);
      // Clear the param after processing
      navigation.setParams({ pendingRide: null });
    }
    
    // Update saved places if user edited them in preferences
    if (route?.params?.updatedSavedPlaces) {
      setSavedPlaces(route.params.updatedSavedPlaces);
      navigation.setParams({ updatedSavedPlaces: null });
    }
  }, [route?.params?.pendingRide, route?.params?.updatedSavedPlaces]);

  const handleConfirmRide = (rideId: string) => {
    const ride = pendingRides.find((r) => r.id === rideId);
    if (ride) {
      setConfirmedRides((prev) => [ride, ...prev]);
      setPendingRides((prev) => prev.filter((r) => r.id !== rideId));
    }
  };

  const handleSearch = useCallback(() => {
    Keyboard.dismiss();
    const searchTerm = searchDest.trim().toLowerCase();
    
    if (searchTerm) {
      // Filter rides by destination (matching "to" field)
      const results = AVAILABLE_RIDES.filter((ride) => {
        const rideDestination = ride.to.toLowerCase();
        return rideDestination.includes(searchTerm) || rideDestination.startsWith(searchTerm);
      });
      
      console.log('Search term:', searchTerm);
      console.log('Results found:', results.length);
      console.log('Available rides:', AVAILABLE_RIDES.map(r => r.to));
      
      setSearchResults(results);
      setShowSearchResults(true);
      
      if (results.length === 0) {
        Alert.alert('No rides found', `No rides available to ${searchDest}. Try another destination.`);
      }
    } else {
      Alert.alert('Enter destination', 'Please enter a destination to search.');
    }
  }, [searchDest]);

  const handleSelectSavedPlace = useCallback((place: SavedPlace) => {
    Keyboard.dismiss();
    setSearchDest(place.address);
    // Trigger search immediately
    const results = AVAILABLE_RIDES.filter((ride) =>
      ride.to.toLowerCase().includes(place.address.toLowerCase())
    );
    setSearchResults(results);
    setShowSearchResults(true);
    setShowSavedPlaces(false);
  }, []);

  const handleSelectRide = useCallback((ride: Ride) => {
    setSelectedRide(ride);
    setShowRequestModal(true);
  }, []);

  const handleSubmitRequest = useCallback(() => {
    if (selectedRide) {
      Alert.alert('Success', `Request sent to ${selectedRide.driver}! They will respond shortly.`, [
        {
          text: 'OK',
          onPress: () => {
            setPendingRides((prev) => [selectedRide, ...prev]);
            setShowRequestModal(false);
            setSelectedRide(null);
            setShowSearchResults(false);
            setSearchDest('');
            setSearchResults([]);
          },
        },
      ]);
    }
  }, [selectedRide]);

  const unreadMessages = useMemo(() => {
    return MESSAGES.reduce((sum, msg) => sum + msg.unread, 0);
  }, []);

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
              value={searchDest}
              onChangeText={setSearchDest}
            />
          </View>

          <View style={{ flexDirection: 'row', gap: Spacing.md, marginTop: Spacing.md }}>
            <View style={{ flex: 1 }}>
              <WrButton title="Search" onPress={handleSearch} />
            </View>
            <View style={{ flex: 1 }}>
              <WrButton title="Saved places" variant="secondary" onPress={() => setShowSavedPlaces(!showSavedPlaces)} />
            </View>
          </View>

          {!showSearchResults && (
            <>
              {showSavedPlaces && (
                <View style={{ marginTop: Spacing.lg }}>
                  <Text style={Typography.h3}>Saved places</Text>
                  <Text style={[Typography.bodyMuted, { marginTop: Spacing.sm, marginBottom: Spacing.md }]}>Quick access to your frequent locations</Text>
                  <View style={{ flexDirection: 'row', gap: Spacing.md, marginTop: Spacing.md }}>
                    {savedPlaces.map((place) => (
                      <Pressable
                        key={place.id}
                        onPress={() => {
                          handleSelectSavedPlace(place);
                          setShowSavedPlaces(false);
                        }}
                        style={({ pressed }) => [
                          styles.savedPlaceButton,
                          pressed && { backgroundColor: 'rgba(14,124,102,0.15)' },
                        ]}
                      >
                        <View style={styles.savedPlaceIcon}>
                          <Ionicons
                            name={place.icon}
                            size={20}
                            color={Colors.brand}
                          />
                        </View>
                        <Text style={styles.savedPlaceLabel}>{place.label}</Text>
                        <Text style={styles.savedPlaceAddress}>{place.address}</Text>
                      </Pressable>
                    ))}
                  </View>
                </View>
              )}

              <View style={{ marginTop: Spacing.lg, gap: Spacing.md }}>
                <Text style={Typography.h3}>Recommended for you</Text>
                {RECOMMENDED_RIDES.map((ride) => (
                  <Pressable
                    key={ride.id}
                    onPress={() => handleSelectRide(ride)}
                    style={({ pressed }) => [styles.compactRideRow, pressed && { backgroundColor: 'rgba(14,124,102,0.05)' }]}
                  >
                    <View style={styles.compactRideLeft}>
                      <View style={styles.smallAvatar}>
                        <Text style={styles.smallAvatarText}>{ride.driver[0]}</Text>
                      </View>
                      <View style={{ flex: 1 }}>
                        <View style={styles.compactTopRow}>
                          <Text style={styles.driverNameCompact}>{ride.driver}</Text>
                        </View>
                        <Text style={styles.routeCompact}>{ride.from} → {ride.to}</Text>
                        <View style={styles.rideMetaCompact}>
                          <Ionicons name="time-outline" size={12} color={Colors.textMuted} />
                          <Text style={styles.metaCompactText}>{ride.time}</Text>
                          <Text style={styles.metaSeparator}>•</Text>
                          <Ionicons name="people-outline" size={12} color={Colors.textMuted} />
                          <Text style={styles.metaCompactText}>{ride.seats} seats</Text>
                          <Text style={styles.metaSeparator}>•</Text>
                          <Ionicons name="car-outline" size={12} color={Colors.textMuted} />
                          <Text style={styles.metaCompactText}>{ride.carType}</Text>
                        </View>
                      </View>
                    </View>
                    <View style={styles.priceRatingWrapper}>
                      <View style={styles.priceRatingContent}>
                        <Text style={styles.priceCompact}>{ride.price}</Text>
                        <View style={styles.ratingCompact}>
                          <Ionicons name="star" size={12} color="#FFB800" />
                          <Text style={styles.ratingCompactText}>{ride.rating}</Text>
                        </View>
                      </View>
                      <Ionicons name="chevron-forward" size={18} color={Colors.textMuted} />
                    </View>
                  </Pressable>
                ))}
              </View>
            </>
          )}

          {showSearchResults && (
            <View style={{ marginTop: Spacing.lg, gap: Spacing.md }}>
              <View style={styles.searchResultsHeader}>
                <Text style={Typography.h3}>Available Rides</Text>
                <Pressable onPress={() => setShowSearchResults(false)}>
                  <Ionicons name="close" size={20} color={Colors.textMuted} />
                </Pressable>
              </View>
              {searchResults.length > 0 ? (
                searchResults.map((ride) => (
                  <Pressable
                    key={ride.id}
                    onPress={() => handleSelectRide(ride)}
                    style={({ pressed }) => [styles.compactRideRow, pressed && { backgroundColor: 'rgba(14,124,102,0.05)' }]}
                  >
                    <View style={styles.compactRideLeft}>
                      <View style={styles.smallAvatar}>
                        <Text style={styles.smallAvatarText}>{ride.driver[0]}</Text>
                      </View>
                      <View style={{ flex: 1 }}>
                        <View style={styles.compactTopRow}>
                          <Text style={styles.driverNameCompact}>{ride.driver}</Text>
                        </View>
                        <Text style={styles.routeCompact}>{ride.from} → {ride.to}</Text>
                        <View style={styles.rideMetaCompact}>
                          <Ionicons name="time-outline" size={12} color={Colors.textMuted} />
                          <Text style={styles.metaCompactText}>{ride.time}</Text>
                          <Text style={styles.metaSeparator}>•</Text>
                          <Ionicons name="people-outline" size={12} color={Colors.textMuted} />
                          <Text style={styles.metaCompactText}>{ride.seats} seats</Text>
                          <Text style={styles.metaSeparator}>•</Text>
                          <Ionicons name="car-outline" size={12} color={Colors.textMuted} />
                          <Text style={styles.metaCompactText}>{ride.carType}</Text>
                        </View>
                      </View>
                    </View>
                    <View style={styles.priceRatingWrapper}>
                      <View style={styles.priceRatingContent}>
                        <Text style={styles.priceCompact}>{ride.price}</Text>
                        <View style={styles.ratingCompact}>
                          <Ionicons name="star" size={12} color="#FFB800" />
                          <Text style={styles.ratingCompactText}>{ride.rating}</Text>
                        </View>
                      </View>
                      <Ionicons name="chevron-forward" size={18} color={Colors.textMuted} />
                    </View>
                  </Pressable>
                ))
              ) : (
                <WrCard>
                  <Text style={Typography.h3}>No rides found</Text>
                  <Text style={[Typography.bodyMuted, { marginTop: 6 }]}>Try searching for a different destination.</Text>
                </WrCard>
              )}
            </View>
          )}

          {pendingRides.length > 0 && (
            <View style={{ marginTop: Spacing.lg, gap: Spacing.md }}>
              <Text style={Typography.h3}>Pending Requests</Text>
              {pendingRides.map((ride) => (
                <WrCard key={ride.id} style={styles.pendingRideCard}>
                  <View style={styles.pendingRideHeader}>
                    <View style={styles.pendingRideLeft}>
                      <View style={styles.pendingAvatar}>
                        <Text style={styles.pendingAvatarText}>{ride.driver[0]}</Text>
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text style={styles.pendingDriverName}>{ride.driver}</Text>
                        <Text style={[Typography.caption, { color: Colors.textMuted, marginTop: 4 }]}>{ride.from} → {ride.to}</Text>
                      </View>
                    </View>
                    <View style={styles.pendingStatus}>
                      <View style={styles.pendingBadge}>
                        <Ionicons name="time-outline" size={12} color="#F59E0B" />
                        <Text style={styles.pendingBadgeText}>Pending</Text>
                      </View>
                      <Text style={styles.pendingPrice}>{ride.price}</Text>
                    </View>
                  </View>
                  <Text style={[Typography.caption, { color: Colors.textMuted, marginTop: Spacing.md }]}>Waiting for driver to accept...</Text>
                </WrCard>
              ))}
            </View>
          )}

          {confirmedRides.length > 0 && (
            <View style={{ marginTop: Spacing.lg, gap: Spacing.md }}>
              <Text style={Typography.h3}>Confirmed Rides</Text>
              {confirmedRides.map((ride) => (
                <WrCard key={ride.id} style={styles.confirmedRideCard}>
                  <View style={styles.mapPreviewContainer}>
                    <View style={styles.mapPlaceholder}>
                      <Ionicons name="map" size={40} color={Colors.brand} />
                      <Text style={[Typography.caption, { marginTop: Spacing.sm, color: Colors.textMuted }]}>Driver location visible</Text>
                    </View>
                  </View>
                  
                  <View style={styles.confirmedRideDetails}>
                    <View style={styles.confirmedRideHeader}>
                      <View style={styles.confirmedRideLeft}>
                        <View style={styles.confirmedAvatar}>
                          <Text style={styles.confirmedAvatarText}>{ride.driver[0]}</Text>
                        </View>
                        <View style={{ flex: 1 }}>
                          <Text style={styles.confirmedDriverName}>{ride.driver}</Text>
                          <View style={styles.confirmedMeta}>
                            <Ionicons name="star" size={12} color="#FFB800" />
                            <Text style={[Typography.caption, { color: Colors.textMuted }]}>{ride.rating}</Text>
                            <Text style={styles.metaSeparator}>•</Text>
                            <Ionicons name="car-outline" size={12} color={Colors.textMuted} />
                            <Text style={[Typography.caption, { color: Colors.textMuted }]}>{ride.carType}</Text>
                          </View>
                        </View>
                      </View>
                      <View style={styles.confirmedStatus}>
                        <View style={styles.confirmedBadge}>
                          <Ionicons name="checkmark-circle" size={12} color="#10B981" />
                          <Text style={styles.confirmedBadgeText}>Confirmed</Text>
                        </View>
                      </View>
                    </View>

                    <View style={styles.routeRow}>
                      <View style={styles.routeItem}>
                        <Ionicons name="location" size={14} color={Colors.brand} />
                        <View style={{ flex: 1 }}>
                          <Text style={[Typography.caption, { color: Colors.textMuted }]}>Pickup</Text>
                          <Text style={styles.routeLabel}>{ride.from}</Text>
                        </View>
                      </View>
                      <View style={styles.routeItem}>
                        <Ionicons name="location" size={14} color={Colors.brand} />
                        <View style={{ flex: 1 }}>
                          <Text style={[Typography.caption, { color: Colors.textMuted }]}>Dropoff</Text>
                          <Text style={styles.routeLabel}>{ride.to}</Text>
                        </View>
                      </View>
                    </View>

                    <View style={styles.timeAndPrice}>
                      <View style={styles.timeItem}>
                        <Ionicons name="time" size={14} color={Colors.brand} />
                        <View style={{ flex: 1 }}>
                          <Text style={[Typography.caption, { color: Colors.textMuted }]}>Departure</Text>
                          <Text style={styles.routeLabel}>{ride.time}</Text>
                        </View>
                      </View>
                      <Text style={styles.confirmedPrice}>{ride.price}</Text>
                    </View>
                  </View>
                </WrCard>
              ))}
            </View>
          )}

        </ScrollView>

        {/* Request Modal */}
        <Modal visible={showRequestModal} transparent animationType="slide">
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              {selectedRide && (
                <>
                  <Text style={styles.modalTitle}>Request Ride</Text>

                  <WrCard style={{ marginTop: Spacing.md }}>
                    <View style={styles.rideHeader}>
                      <View style={styles.driverInfo}>
                        <View style={styles.avatar}>
                          <Text style={styles.avatarText}>{selectedRide.driver[0]}</Text>
                        </View>
                        <View style={{ flex: 1 }}>
                          <Text style={styles.driverName}>{selectedRide.driver}</Text>
                          <View style={styles.ratingRow}>
                            <Ionicons name="star" size={14} color="#FFB800" />
                            <Text style={styles.rating}>{selectedRide.rating}</Text>
                          </View>
                        </View>
                      </View>
                      <Text style={styles.price}>{selectedRide.price}</Text>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.routeInfo}>
                      <View style={styles.routePoint}>
                        <Ionicons name="location-outline" size={16} color={Colors.brand} />
                        <Text style={styles.routeText}>{selectedRide.from}</Text>
                      </View>
                      <View style={styles.routeConnector} />
                      <View style={styles.routePoint}>
                        <Ionicons name="location-outline" size={16} color={Colors.brand} />
                        <Text style={styles.routeText}>{selectedRide.to}</Text>
                      </View>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.rideDetails}>
                      <View style={styles.detailItem}>
                        <Ionicons name="time-outline" size={16} color={Colors.textMuted} />
                        <Text style={styles.detailText}>{selectedRide.time}</Text>
                      </View>
                      <View style={styles.detailItem}>
                        <Ionicons name="people-outline" size={16} color={Colors.textMuted} />
                        <Text style={styles.detailText}>{selectedRide.seats} seats</Text>
                      </View>
                      <View style={styles.detailItem}>
                        <Ionicons name="car-outline" size={16} color={Colors.textMuted} />
                        <Text style={styles.detailText}>{selectedRide.carType}</Text>
                      </View>
                    </View>
                  </WrCard>

                  <View style={styles.modalButtons}>
                    <Pressable
                      style={styles.cancelBtn}
                      onPress={() => setShowRequestModal(false)}
                    >
                      <Text style={styles.cancelBtnText}>Cancel</Text>
                    </Pressable>
                    <Pressable
                      style={styles.submitBtn}
                      onPress={handleSubmitRequest}
                    >
                      <Text style={styles.submitBtnText}>Request Ride</Text>
                    </Pressable>
                  </View>
                </>
              )}
            </View>
          </View>
        </Modal>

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
            badge={unreadMessages > 0 ? unreadMessages : 0}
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

  searchResultsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  savedPlaceButton: {
    flex: 1,
    backgroundColor: 'rgba(14,124,102,0.08)',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    borderRadius: Radius.lg,
    alignItems: 'center',
  },
  savedPlaceIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(14,124,102,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.xs,
  },
  savedPlaceLabel: {
    fontSize: 12,
    fontWeight: '800',
    color: Colors.text,
  },
  savedPlaceAddress: {
    fontSize: 10,
    fontWeight: '600',
    color: Colors.textMuted,
    marginTop: Spacing.xs,
  },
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
  priceCompact: {
    fontSize: 14,
    fontWeight: '900',
    color: Colors.brand,
  },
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
  routePoint: {
    flexDirection: 'row',
    alignItems: 'center',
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
  pendingRideCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#F59E0B',
  },
  pendingRideHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  pendingRideLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    flex: 1,
  },
  pendingAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F59E0B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pendingAvatarText: {
    color: '#fff',
    fontWeight: '900',
    fontSize: 16,
  },
  pendingDriverName: {
    fontSize: 13,
    fontWeight: '800',
    color: Colors.text,
  },
  pendingStatus: {
    alignItems: 'flex-end',
    gap: Spacing.xs,
  },
  pendingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    backgroundColor: 'rgba(245, 158, 11, 0.1)',
    borderRadius: 6,
  },
  pendingBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#F59E0B',
  },
  pendingPrice: {
    fontSize: 13,
    fontWeight: '900',
    color: Colors.brand,
  },
  confirmedRideCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#10B981',
    overflow: 'hidden',
  },
  mapPreviewContainer: {
    marginHorizontal: -Spacing.md,
    marginTop: -Spacing.md,
    marginBottom: Spacing.md,
  },
  mapPlaceholder: {
    height: 120,
    backgroundColor: 'rgba(14,124,102,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  confirmedRideDetails: {
    gap: Spacing.md,
  },
  confirmedRideHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  confirmedRideLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    flex: 1,
  },
  confirmedAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirmedAvatarText: {
    color: '#fff',
    fontWeight: '900',
    fontSize: 16,
  },
  confirmedDriverName: {
    fontSize: 13,
    fontWeight: '800',
    color: Colors.text,
  },
  confirmedMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  confirmedStatus: {
    alignItems: 'flex-end',
  },
  confirmedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    borderRadius: 6,
  },
  confirmedBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#10B981',
  },
  routeRow: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  routeItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.sm,
  },
  routeLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.text,
    marginTop: 2,
  },
  timeAndPrice: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  timeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    flex: 1,
  },
  confirmedPrice: {
    fontSize: 14,
    fontWeight: '900',
    color: Colors.brand,
  },
});
