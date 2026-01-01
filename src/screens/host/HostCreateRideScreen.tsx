import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  Pressable,
  Alert,
  Platform,
  Modal,
} from 'react-native';
import { Screen } from '../../components/Screen';
import { Colors } from '../../theme/colors';
import { Spacing, Radius } from '../../theme/metrics';
import { useNavigation } from '@react-navigation/native';
import DateTimePicker from '@react-native-community/datetimepicker';

type RideType = 'FREE' | 'PAID';

const CAR_MAKES = ['Audi', 'BMW', 'Tesla', 'VW', 'Seat', 'Ford', 'Toyota', 'Honda', 'Mercedes'];
const CAR_COLORS = [
  { name: 'White', hex: '#FFFFFF' },
  { name: 'Black', hex: '#000000' },
  { name: 'Silver', hex: '#C0C0C0' },
  { name: 'Gray', hex: '#808080' },
  { name: 'Blue', hex: '#0066CC' },
  { name: 'Red', hex: '#FF0000' },
  { name: 'Green', hex: '#00AA00' },
  { name: 'Brown', hex: '#8B4513' },
  { name: 'Orange', hex: '#FF6600' },
];

export default function HostCreateRideScreen() {
  const navigation = useNavigation<any>();

  // Route Details
  const [pickupLocation, setPickupLocation] = useState('');
  const [dropLocation, setDropLocation] = useState('');

  // Date & Time
  const [rideDate, setRideDate] = useState<Date | null>(null);
  const [rideTime, setRideTime] = useState<Date | null>(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);

  // Car Details
  const [carMake, setCarMake] = useState('');
  const [showCarMakeModal, setShowCarMakeModal] = useState(false);
  const [carReg, setCarReg] = useState('');
  const [carColor, setCarColor] = useState('');
  const [showColorModal, setShowColorModal] = useState(false);

  // Seats & Vehicle
  const [availableSeats, setAvailableSeats] = useState(1);

  // Pricing
  const [rideType, setRideType] = useState<RideType>('FREE');
  const [pricePerSeat, setPricePerSeat] = useState('');

  // Notes & Safety
  const [additionalNotes, setAdditionalNotes] = useState('');
  const [seatbeltRequired, setSeatbeltRequired] = useState(true);

  const [loading, setLoading] = useState(false);

  const handleDateChange = (event: any, selectedDate: Date | undefined) => {
    if (Platform.OS === 'android') {
      setShowDatePicker(false);
    }
    if (selectedDate) {
      setRideDate(selectedDate);
    }
  };

  const handleTimeChange = (event: any, selectedTime: Date | undefined) => {
    if (Platform.OS === 'android') {
      setShowTimePicker(false);
    }
    if (selectedTime) {
      setRideTime(selectedTime);
    }
  };

  const formatDate = (date: Date | null): string => {
    if (!date) return 'Select date';
    return date.toLocaleDateString('en-IE', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
  };

  const formatTime = (date: Date | null): string => {
    if (!date) return 'Select time';
    return date.toLocaleTimeString('en-IE', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  };

  function validate() {
    const errors: string[] = [];
    if (!pickupLocation.trim()) errors.push('Pickup location required');
    if (!dropLocation.trim()) errors.push('Drop location required');
    if (!rideDate) errors.push('Ride date required');
    if (!rideTime) errors.push('Ride time required');
    if (!carMake) errors.push('Car make required');
    if (!carReg.trim()) errors.push('Registration required');
    if (!carColor) errors.push('Car color required');
    if (availableSeats < 1 || availableSeats > 4) errors.push('Seats must be 1-4');
    if (rideType === 'PAID' && !pricePerSeat.trim())
      errors.push('Price required for paid rides');
    return { valid: errors.length === 0, errors };
  }

  async function onPublishRide() {
    const { valid, errors } = validate();
    if (!valid) {
      Alert.alert('Error', errors.join('\n'));
      return;
    }

    setLoading(true);
    const ride = {
      id: `ride_${Date.now()}`,
      pickupLocation: pickupLocation.trim(),
      dropLocation: dropLocation.trim(),
      rideDate: rideDate?.toISOString(),
      rideTime: rideTime?.toISOString(),
      carMake,
      carReg: carReg.trim(),
      carColor,
      availableSeats,
      rideType,
      pricePerSeat: rideType === 'PAID' ? parseFloat(pricePerSeat) : 0,
      additionalNotes: additionalNotes.trim(),
      seatbeltRequired,
      createdAt: new Date().toISOString(),
    };

    try {
      console.log('Publishing ride:', ride);
      await new Promise(res => setTimeout(res, 800));
      Alert.alert('Success', 'Ride published!');
      navigation.navigate('Dashboard');
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'Failed to publish. Try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Screen>
      <ScrollView
        contentContainerStyle={{ paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.headerSection}>
          <Text style={styles.title}>Create a Ride</Text>
          <Text style={styles.subtitle}>Share your journey</Text>
        </View>

        {/* 1️⃣ Route Details */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>📍 Route</Text>

          <TextInput
            placeholder="Pickup location"
            placeholderTextColor="#999"
            style={styles.input}
            value={pickupLocation}
            onChangeText={setPickupLocation}
          />

          <TextInput
            placeholder="Drop-off location"
            placeholderTextColor="#999"
            style={[styles.input, { marginTop: Spacing.sm }]}
            value={dropLocation}
            onChangeText={setDropLocation}
          />
        </View>

        {/* 2️⃣ Date & Time */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>📅 When</Text>

          <View style={styles.rowButtons}>
            <Pressable style={styles.halfButton} onPress={() => setShowDatePicker(true)}>
              <Text style={styles.buttonText}>{formatDate(rideDate)}</Text>
            </Pressable>

            <Pressable style={styles.halfButton} onPress={() => setShowTimePicker(true)}>
              <Text style={styles.buttonText}>{formatTime(rideTime)}</Text>
            </Pressable>
          </View>
        </View>

        {/* 3️⃣ Car Details */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>🚗 Car Details</Text>

          <Pressable
            style={styles.dropdownButton}
            onPress={() => setShowCarMakeModal(true)}
          >
            <Text style={[styles.buttonText, !carMake && { color: '#999' }]}>
              {carMake || 'Select car make'}
            </Text>
          </Pressable>

          <TextInput
            placeholder="Registration (e.g., 22-D-1234)"
            placeholderTextColor="#999"
            style={[styles.input, { marginTop: Spacing.sm }]}
            value={carReg}
            onChangeText={setCarReg}
          />

          <Pressable
            style={[styles.colorButton, { marginTop: Spacing.sm }]}
            onPress={() => setShowColorModal(true)}
          >
            <View
              style={[
                styles.colorBox,
                { backgroundColor: carColor || '#ddd' },
              ]}
            />
            <Text style={[styles.buttonText, !carColor && { color: '#999' }]}>
              {carColor ? CAR_COLORS.find(c => c.hex === carColor)?.name : 'Select color'}
            </Text>
          </Pressable>
        </View>

        {/* 4️⃣ Seats */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>💺 Seats</Text>

          <View style={styles.stepperContainer}>
            <Pressable
              style={styles.stepperButton}
              onPress={() => setAvailableSeats(Math.max(1, availableSeats - 1))}
            >
              <Text style={styles.stepperText}>−</Text>
            </Pressable>
            <Text style={styles.stepperValue}>{availableSeats}</Text>
            <Pressable
              style={styles.stepperButton}
              onPress={() => setAvailableSeats(Math.min(4, availableSeats + 1))}
            >
              <Text style={styles.stepperText}>+</Text>
            </Pressable>
          </View>
        </View>

        {/* 5️⃣ Pricing */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>💰 Price</Text>

          <View style={styles.toggleGroup}>
            <Pressable
              style={[styles.toggleOption, rideType === 'FREE' && styles.toggleActive]}
              onPress={() => setRideType('FREE')}
            >
              <Text
                style={[styles.toggleText, rideType === 'FREE' && styles.toggleTextActive]}
              >
                Free
              </Text>
            </Pressable>
            <Pressable
              style={[styles.toggleOption, rideType === 'PAID' && styles.toggleActive]}
              onPress={() => setRideType('PAID')}
            >
              <Text
                style={[styles.toggleText, rideType === 'PAID' && styles.toggleTextActive]}
              >
                Paid
              </Text>
            </Pressable>
          </View>

          {rideType === 'PAID' && (
            <TextInput
              placeholder="€ per seat"
              placeholderTextColor="#999"
              style={[styles.input, { marginTop: Spacing.sm }]}
              keyboardType="decimal-pad"
              value={pricePerSeat}
              onChangeText={setPricePerSeat}
            />
          )}
        </View>

        {/* 6️⃣ Notes */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>📝 Notes</Text>
          <TextInput
            placeholder="Additional instructions (optional)"
            placeholderTextColor="#999"
            style={[styles.input, { height: 80, textAlignVertical: 'top' }]}
            multiline
            value={additionalNotes}
            onChangeText={setAdditionalNotes}
          />
        </View>

        {/* 7️⃣ Safety */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>☑️ Safety</Text>

          <Pressable
            style={styles.checkboxTouchable}
            onPress={() => setSeatbeltRequired(!seatbeltRequired)}
          >
            <View style={[styles.checkbox, seatbeltRequired && styles.checkboxChecked]}>
              {seatbeltRequired && <Text style={styles.checkmark}>✓</Text>}
            </View>
            <Text style={styles.checkboxLabel}>Seatbelt required</Text>
          </Pressable>
        </View>
      </ScrollView>

      {/* Bottom Buttons */}
      <View style={styles.bottomButtonGroup}>
        <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backButtonText}>← Back</Text>
        </Pressable>
        <Pressable
          style={[styles.publishButton, loading && { opacity: 0.6 }]}
          onPress={onPublishRide}
          disabled={loading}
        >
          <Text style={styles.publishButtonText}>
            {loading ? 'Publishing...' : 'Publish'}
          </Text>
        </Pressable>
      </View>

      {/* Date Picker */}
      {showDatePicker && (
        <DateTimePicker
          value={rideDate || new Date()}
          mode="date"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={handleDateChange}
          minimumDate={new Date()}
        />
      )}

      {/* Time Picker */}
      {showTimePicker && (
        <DateTimePicker
          value={rideTime || new Date()}
          mode="time"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={handleTimeChange}
          is24Hour={false}
        />
      )}

      {/* Car Make Modal */}
      <Modal
        visible={showCarMakeModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowCarMakeModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Select Car Make</Text>
            <ScrollView style={{ maxHeight: 300 }}>
              {CAR_MAKES.map(make => (
                <Pressable
                  key={make}
                  style={styles.modalOption}
                  onPress={() => {
                    setCarMake(make);
                    setShowCarMakeModal(false);
                  }}
                >
                  <Text style={styles.modalOptionText}>{make}</Text>
                </Pressable>
              ))}
            </ScrollView>
            <Pressable
              style={styles.modalClose}
              onPress={() => setShowCarMakeModal(false)}
            >
              <Text style={styles.modalCloseText}>Close</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      {/* Color Modal */}
      <Modal
        visible={showColorModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowColorModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Select Color</Text>
            <View style={styles.colorGrid}>
              {CAR_COLORS.map(color => (
                <Pressable
                  key={color.hex}
                  style={[
                    styles.colorOption,
                    { borderColor: carColor === color.hex ? Colors.brand : '#ddd' },
                  ]}
                  onPress={() => {
                    setCarColor(color.hex);
                    setShowColorModal(false);
                  }}
                >
                  <View
                    style={[
                      styles.colorCircle,
                      { backgroundColor: color.hex },
                    ]}
                  />
                  <Text style={styles.colorName}>{color.name}</Text>
                </Pressable>
              ))}
            </View>
            <Pressable
              style={styles.modalClose}
              onPress={() => setShowColorModal(false)}
            >
              <Text style={styles.modalCloseText}>Close</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </Screen>
  );
}

const styles = StyleSheet.create({
  headerSection: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    backgroundColor: '#f9f9f9',
  },
  title: {
    fontSize: 24,
    fontWeight: '900',
    color: Colors.text,
  },
  subtitle: {
    fontSize: 13,
    color: '#666',
    fontWeight: '500',
    marginTop: 2,
  },
  section: {
    marginHorizontal: Spacing.lg,
    marginTop: Spacing.md,
  },
  sectionLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  input: {
    height: 44,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.sm,
    fontSize: 14,
    color: Colors.text,
    backgroundColor: '#fff',
  },
  rowButtons: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  halfButton: {
    flex: 1,
    height: 44,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.sm,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  dropdownButton: {
    height: 44,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.sm,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  colorButton: {
    height: 44,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.sm,
    justifyContent: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    gap: Spacing.sm,
  },
  colorBox: {
    width: 28,
    height: 28,
    borderRadius: Radius.sm,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  buttonText: {
    fontSize: 14,
    color: Colors.text,
    fontWeight: '500',
  },
  stepperContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    paddingVertical: Spacing.sm,
  },
  stepperButton: {
    width: 44,
    height: 44,
    borderRadius: Radius.md,
    backgroundColor: Colors.brand,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepperText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  stepperValue: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
    minWidth: 36,
    textAlign: 'center',
  },
  toggleGroup: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  toggleOption: {
    flex: 1,
    paddingVertical: Spacing.sm,
    borderWidth: 2,
    borderColor: '#e0e0e0',
    borderRadius: Radius.md,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  toggleActive: {
    borderColor: Colors.brand,
    backgroundColor: 'rgba(30, 124, 102, 0.08)',
  },
  toggleText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#999',
  },
  toggleTextActive: {
    color: Colors.brand,
  },
  checkboxTouchable: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderWidth: 2,
    borderColor: '#e0e0e0',
    borderRadius: Radius.sm,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  checkboxChecked: {
    backgroundColor: Colors.brand,
    borderColor: Colors.brand,
  },
  checkmark: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
  },
  checkboxLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.text,
    flex: 1,
  },
  bottomButtonGroup: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'stretch',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    backgroundColor: '#fff',
    gap: Spacing.sm,
  },
  backButton: {
    flex: 1,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.brand,
    borderRadius: Radius.md,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 48,
  },
  backButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },
  publishButton: {
    flex: 1,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.brand,
    borderRadius: Radius.md,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 48,
  },
  publishButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: Radius.lg,
    borderTopRightRadius: Radius.lg,
    padding: Spacing.lg,
    maxHeight: '80%',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  modalOption: {
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  modalOptionText: {
    fontSize: 16,
    color: Colors.text,
    fontWeight: '500',
  },
  modalClose: {
    marginTop: Spacing.md,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.brand,
    borderRadius: Radius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalCloseText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },
  colorGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  colorOption: {
    width: '48%',
    paddingVertical: Spacing.md,
    borderWidth: 2,
    borderColor: '#ddd',
    borderRadius: Radius.md,
    alignItems: 'center',
    gap: Spacing.sm,
  },
  colorCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  colorName: {
    fontSize: 12,
    color: Colors.text,
    fontWeight: '500',
  },
});
