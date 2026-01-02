import React from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable, TouchableOpacity, Modal, TextInput, Alert, FlatList, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '../../components/Screen';
import { WrButton } from '../../components/WrButton';
import { Colors, Spacing, Radius, Typography } from '../../utils/theme';
import { useAuth } from '../../state/AuthContext';

type TabType = 'Home' | 'Trips' | 'Chat' | 'Account';

type SavedPlace = {
  id: string;
  label: string;
  address: string;
  icon: 'home' | 'briefcase' | 'location';
};

type LocationOption = {
  id: string;
  name: string;
  category: string;
};

const LOCATION_OPTIONS: LocationOption[] = [
  { id: 'loc1', name: 'Dublin City Centre', category: 'City Centre' },
  { id: 'loc2', name: 'Sandyford', category: 'Tech Hub' },
  { id: 'loc3', name: 'Dun Laoghaire', category: 'Seaside' },
  { id: 'loc4', name: 'Cork City', category: 'City Centre' },
  { id: 'loc5', name: 'Galway City', category: 'City Centre' },
  { id: 'loc6', name: 'Airport (Dublin)', category: 'Airport' },
  { id: 'loc7', name: 'Tallaght', category: 'South Dublin' },
  { id: 'loc8', name: 'Ballymun', category: 'North Dublin' },
  { id: 'loc9', name: 'Temple Bar', category: 'City Centre' },
  { id: 'loc10', name: 'Phoenix Park', category: 'Parks' },
  { id: 'loc11', name: 'Ranelagh', category: 'South Dublin' },
  { id: 'loc12', name: 'Limerick City', category: 'City Centre' },
  { id: 'loc13', name: 'Waterford City', category: 'City Centre' },
  { id: 'loc14', name: 'Droichead Átha', category: 'North Dublin' },
  { id: 'loc15', name: 'Swords', category: 'North Dublin' },
];

type RowProps = {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle?: string;
  danger?: boolean;
  right?: React.ReactNode;
  onPress?: () => void;
};

function Row({ icon, title, subtitle, danger, right, onPress }: RowProps) {
  return (
    <Pressable onPress={onPress} disabled={!onPress} style={({ pressed }: { pressed: boolean }) => [styles.row, pressed && { opacity: 0.96 }]}>
      <View style={[styles.iconWrap, danger && { backgroundColor: 'rgba(239,68,68,0.10)' }]}>
        <Ionicons name={icon} size={18} color={danger ? '#EF4444' : Colors.brand} />
      </View>

      <View style={{ flex: 1 }}>
        <Text style={[styles.rowTitle, danger && { color: '#EF4444' }]}>{title}</Text>
        {subtitle ? <Text style={styles.rowSub}>{subtitle}</Text> : null}
      </View>

      {right ?? <Ionicons name="chevron-forward" size={18} color={Colors.textMuted} />}
    </Pressable>
  );
}

function BottomTab({ icon, label, active, onPress }: any) {
  return (
    <TouchableOpacity style={styles.tabItem} onPress={onPress}>
      <Ionicons name={icon} size={22} color={active ? Colors.brand : Colors.textMuted} />
      <Text style={[styles.tabLabel, active && { color: Colors.brand }]}>{label}</Text>
    </TouchableOpacity>
  );
}

export default function RiderAccountScreen({ navigation }: any) {
  const { signOut } = useAuth();
  
  const [activeTab, setActiveTab] = React.useState<TabType>('Account');
  const [isDeactivated, setIsDeactivated] = React.useState(false);
  const [showPreferencesModal, setShowPreferencesModal] = React.useState(false);
  
  const [savedPlaces, setSavedPlaces] = React.useState<SavedPlace[]>([
    { id: 'sp1', label: 'Home', address: 'Dublin City Centre', icon: 'home' },
    { id: 'sp2', label: 'Work', address: 'Sandyford', icon: 'briefcase' },
    { id: 'sp3', label: 'Gym', address: 'Dun Laoghaire', icon: 'location' },
  ]);
  const [editingPlace, setEditingPlace] = React.useState<SavedPlace | null>(null);
  const [tempAddress, setTempAddress] = React.useState('');
  const [searchQuery, setSearchQuery] = React.useState('');
  const [showLocationSearch, setShowLocationSearch] = React.useState(false);

  const filteredLocations = React.useMemo(() => {
    if (!searchQuery.trim()) return [];
    const query = searchQuery.toLowerCase();
    return LOCATION_OPTIONS.filter((loc) =>
      loc.name.toLowerCase().includes(query) || loc.category.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  const handleSelectLocation = (location: LocationOption) => {
    setTempAddress(location.name);
    setSearchQuery('');
    setShowLocationSearch(false);
  };

  const handleEditPlace = (place: SavedPlace) => {
    setEditingPlace(place);
    setTempAddress(place.address);
  };

  const handleSavePlace = () => {
    if (!tempAddress.trim()) {
      Alert.alert('Error', 'Please enter an address');
      return;
    }
    
    if (editingPlace) {
      const updatedPlaces = savedPlaces.map((p: SavedPlace) =>
        p.id === editingPlace.id ? { ...p, address: tempAddress } : p
      );
      setSavedPlaces(updatedPlaces);
      navigation.setParams({ updatedSavedPlaces: updatedPlaces });
      
      setEditingPlace(null);
      setTempAddress('');
      Alert.alert('Success', `${editingPlace.label} address updated!`);
    }
  };

  const handleCancelEdit = () => {
    setEditingPlace(null);
    setTempAddress('');
  };

  const confirmDeactivationToggle = (next: boolean) => {
    if (next) {
      Alert.alert(
        'Deactivate account?',
        'Your account will be temporarily hidden. You can activate it again anytime.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Deactivate', style: 'destructive', onPress: () => setIsDeactivated(true) },
        ]
      );
    } else {
      Alert.alert('Activate account?', 'Your account will become active again.', [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Activate', onPress: () => setIsDeactivated(false) },
      ]);
    }
  };

  const confirmDeleteAccount = () => {
    Alert.alert(
      'Delete account permanently?',
      'This action cannot be undone. Your data and profile will be permanently removed.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            Alert.alert('Account deleted', 'Your account has been permanently deleted.');
          },
        },
      ]
    );
  };

  const confirmSignOut = () => {
    Alert.alert('Sign out?', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Sign out', style: 'destructive', onPress: () => signOut() },
    ]);
  };

  return (
    <Screen>
      <View style={styles.header}>
        <Pressable
          onPress={() => navigation.navigate('RiderHome')}
          style={({ pressed }: { pressed: boolean }) => [styles.backButton, pressed && styles.backButtonPressed]}
        >
          <Ionicons name="chevron-back" size={24} color={Colors.brand} />
        </Pressable>
        <Text style={[styles.title, { flex: 1, marginLeft: Spacing.sm }]}>Account</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: Spacing.lg, paddingBottom: Spacing.xl }}>
        <Text style={[Typography.bodyMuted, { marginTop: 6, marginBottom: Spacing.lg }]}>Manage your profile, payments, and preferences.</Text>

        {/* Profile & Payment Section */}
        <View style={{ marginTop: Spacing.lg, borderTopWidth: 1, borderTopColor: Colors.border }}>
          <Row
            icon="person-outline"
            title="Profile Update"
            subtitle="Name, photo, phone number"
            onPress={() => navigation.navigate('Profile')}
          />
          <View style={styles.divider} />
          <Row
            icon="card-outline"
            title="Payment Details"
            subtitle="Add or update payment method"
            onPress={() => navigation.navigate('BankDetails')}
          />
          <View style={styles.divider} />
          <Row
            icon="cog-outline"
            title="Preferences"
            subtitle="Manage saved places and settings"
            onPress={() => setShowPreferencesModal(true)}
          />
          <View style={styles.divider} />
        </View>

        {/* Account Management Section */}
        <View style={{ marginTop: Spacing.lg, borderTopWidth: 1, borderTopColor: Colors.border }}>
          <Row
            icon="power-outline"
            title={isDeactivated ? 'Activate Account' : 'Deactivate Account'}
            subtitle={isDeactivated ? 'Your account is currently inactive' : 'Temporarily hide your profile'}
            right={
              <Switch
                value={isDeactivated}
                onValueChange={(v: boolean) => confirmDeactivationToggle(v)}
                trackColor={{ false: '#E5E7EB', true: 'rgba(14,124,102,0.35)' }}
                thumbColor={isDeactivated ? Colors.brand : '#f4f4f5'}
              />
            }
          />
          <View style={styles.divider} />
          <Row
            icon="trash-outline"
            title="Delete Account"
            subtitle="Permanent removal (cannot be undone)"
            danger
            onPress={confirmDeleteAccount}
          />
          <View style={styles.divider} />
        </View>

        {/* Sign Out Section */}
        <View style={{ marginTop: Spacing.lg, borderTopWidth: 1, borderBottomWidth: 1, borderTopColor: Colors.border, borderBottomColor: Colors.border }}>
          <Row
            icon="help-circle-outline"
            title="Help & Support"
            subtitle="FAQs and support"
            onPress={() => Alert.alert('Help & Support', 'Contact us at support@workride.com or visit workride.com/help')}
          />
          <View style={styles.divider} />
          <Row
            icon="log-out-outline"
            title="Sign Out"
            subtitle="Log out of WorkRide"
            danger
            onPress={confirmSignOut}
          />
        </View>
      </ScrollView>

      {/* 🔽 Preferences Modal */}
      <Modal visible={showPreferencesModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={Typography.h2}>Saved Places</Text>
              <Pressable onPress={() => setShowPreferencesModal(false)}>
                <Ionicons name="close" size={24} color={Colors.text} />
              </Pressable>
            </View>

            <ScrollView contentContainerStyle={{ paddingBottom: Spacing.xl, gap: Spacing.md }}>
              <Text style={[Typography.bodyMuted, { marginTop: Spacing.md }]}>Update your frequently visited locations</Text>
              
              <View style={{ gap: Spacing.md, marginTop: Spacing.md }}>
                {savedPlaces.map((place: SavedPlace) => (
                  <Pressable
                    key={place.id}
                    onPress={() => handleEditPlace(place)}
                    style={({ pressed }: { pressed: boolean }) => [styles.placeCard, pressed && { backgroundColor: 'rgba(14,124,102,0.05)' }]}
                  >
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.md, flex: 1 }}>
                      <View style={styles.placeIcon}>
                        <Ionicons name={place.icon} size={20} color={Colors.brand} />
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text style={styles.placeLabel}>{place.label}</Text>
                        <Text style={[Typography.bodyMuted, { marginTop: 4 }]}>{place.address}</Text>
                      </View>
                    </View>
                    <Ionicons name="pencil" size={18} color={Colors.brand} />
                  </Pressable>
                ))}
              </View>
            </ScrollView>

            <View style={{ gap: Spacing.md }}>
              <WrButton title="Close" onPress={() => setShowPreferencesModal(false)} />
            </View>
          </View>
        </View>
      </Modal>

      {/* 🔽 Edit Place Modal */}
      <Modal visible={!!editingPlace} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.editModalContent}>
            <Text style={Typography.h2}>Edit {editingPlace?.label}</Text>
            <Text style={[Typography.bodyMuted, { marginTop: 6, marginBottom: Spacing.lg }]}>Update your {editingPlace?.label?.toLowerCase()} address</Text>
            
            <View style={styles.searchInputContainer}>
              <Ionicons name="search-outline" size={18} color={Colors.textMuted} />
              <TextInput
                style={styles.addressInput}
                placeholder="Search location or enter address"
                placeholderTextColor={Colors.textMuted}
                value={searchQuery || tempAddress}
                onChangeText={(text: string) => {
                  setSearchQuery(text);
                  setTempAddress(text);
                  setShowLocationSearch(true);
                }}
              />
            </View>

            {showLocationSearch && searchQuery.trim() && filteredLocations.length > 0 && (
              <View style={styles.searchResultsContainer}>
                <FlatList
                  data={filteredLocations}
                  keyExtractor={(item: LocationOption) => item.id}
                  scrollEnabled={false}
                  renderItem={({ item }: { item: LocationOption }) => (
                    <Pressable
                      onPress={() => handleSelectLocation(item)}
                      style={({ pressed }: { pressed: boolean }) => [
                        styles.locationOption,
                        pressed && { backgroundColor: 'rgba(14,124,102,0.1)' },
                      ]}
                    >
                      <Ionicons name="location-outline" size={16} color={Colors.brand} />
                      <View style={{ flex: 1, marginLeft: Spacing.sm }}>
                        <Text style={styles.locationName}>{item.name}</Text>
                        <Text style={[Typography.caption, { color: Colors.textMuted }]}>{item.category}</Text>
                      </View>
                    </Pressable>
                  )}
                />
              </View>
            )}

            {showLocationSearch && searchQuery.trim() && filteredLocations.length === 0 && (
              <View style={styles.noResultsContainer}>
                <Text style={[Typography.bodyMuted, { textAlign: 'center' }]}>No locations found</Text>
              </View>
            )}

            <View style={{ gap: Spacing.md, marginTop: Spacing.lg, flexDirection: 'row' }}>
              <View style={{ flex: 1 }}>
                <WrButton title="Cancel" onPress={handleCancelEdit} />
              </View>
              <View style={{ flex: 1 }}>
                <WrButton title="Save" onPress={handleSavePlace} />
              </View>
            </View>
          </View>
        </View>
      </Modal>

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
          onPress={() => navigation.navigate('RiderInbox')}
        />
        <BottomTab
          icon="person-outline"
          label="Account"
          active={activeTab === 'Account'}
          onPress={() => setActiveTab('Account')}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.lg,
    paddingVertical: Spacing.sm,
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
  row: {
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: Radius.lg,
    backgroundColor: 'rgba(14,124,102,0.10)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowTitle: { fontSize: 15, fontWeight: '800', color: Colors.text },
  rowSub: { marginTop: 2, fontSize: 12, fontWeight: '600', color: Colors.textMuted },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginLeft: Spacing.sm + 36 + Spacing.sm,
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
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.xl,
    maxHeight: '80%',
  },
  editModalContent: {
    backgroundColor: '#fff',
    borderRadius: 16,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg,
    marginHorizontal: Spacing.lg,
    marginVertical: 'auto',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.lg,
  },
  placeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: '#fff',
  },
  placeIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(14,124,102,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
  },
  addressInput: {
    flex: 1,
    fontSize: 14,
    color: Colors.text,
    paddingLeft: Spacing.sm,
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    backgroundColor: '#fff',
  },
  searchResultsContainer: {
    marginTop: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    overflow: 'hidden',
    maxHeight: 250,
  },
  locationOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  locationName: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
  },
  noResultsContainer: {
    marginTop: Spacing.md,
    paddingVertical: Spacing.lg,
    backgroundColor: 'rgba(14,124,102,0.05)',
    borderRadius: 12,
  },
});
