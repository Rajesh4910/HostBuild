import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  Pressable,
  Alert,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '../../components/Screen';
import { Colors } from '../../theme/colors';
import { Spacing, Radius } from '../../theme/metrics';
import { useNavigation } from '@react-navigation/native';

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

export default function CarDetailsScreen() {
  const navigation = useNavigation<any>();

  // Car Details
  const [carMake, setCarMake] = useState('');
  const [showCarMakeModal, setShowCarMakeModal] = useState(false);
  const [carReg, setCarReg] = useState('');
  const [carColor, setCarColor] = useState('');
  const [showColorModal, setShowColorModal] = useState(false);
  const [carSeats, setCarSeats] = useState(1);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const errors: string[] = [];
    if (!carMake) errors.push('Car make required');
    if (!carReg.trim()) errors.push('Registration required');
    if (!carColor) errors.push('Car color required');
    if (carSeats < 1 || carSeats > 4) errors.push('Seats must be 1-4');
    return { valid: errors.length === 0, errors };
  };

  const handleSave = async () => {
    const { valid, errors } = validate();
    if (!valid) {
      Alert.alert('Error', errors.join('\n'));
      return;
    }

    setLoading(true);
    const carDetails = {
      make: carMake,
      registration: carReg.trim(),
      color: carColor,
      seats: carSeats,
      updatedAt: new Date().toISOString(),
    };

    try {
      console.log('Saving car details:', carDetails);
      // TODO: Save to Firestore or backend
      await new Promise(res => setTimeout(res, 800));
      Alert.alert('Success', 'Car details updated!');
      navigation.navigate('HostAccountSettings');
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'Failed to save. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen>
      <View style={styles.header}>
        <Pressable
          onPress={() => navigation.navigate('HostAccountSettings')}
          style={({ pressed }) => [styles.backButton, pressed && styles.backButtonPressed]}
        >
          <Ionicons name="chevron-back" size={24} color={Colors.brand} />
        </Pressable>
        <Text style={[styles.title, { flex: 1, marginLeft: Spacing.sm }]}>Car Details</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 100 }}>
        <Text style={[styles.subtitle, { marginHorizontal: Spacing.lg, marginBottom: Spacing.lg, marginTop: Spacing.md }]}>
          Update your vehicle information
        </Text>

        {/* Car Make */}
        <View style={styles.section}>
          <Text style={styles.label}>Car Make</Text>
          <Pressable
            style={styles.dropdownButton}
            onPress={() => setShowCarMakeModal(true)}
          >
            <Text style={[styles.buttonText, !carMake && { color: '#999' }]}>
              {carMake || 'Select car make'}
            </Text>
          </Pressable>
        </View>

        {/* Registration */}
        <View style={styles.section}>
          <Text style={styles.label}>Registration</Text>
          <TextInput
            placeholder="e.g., 22-D-1234"
            placeholderTextColor="#999"
            style={styles.input}
            value={carReg}
            onChangeText={setCarReg}
          />
        </View>

        {/* Car Color */}
        <View style={styles.section}>
          <Text style={styles.label}>Car Color</Text>
          <Pressable
            style={styles.colorButton}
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

        {/* Seats */}
        <View style={styles.section}>
          <Text style={styles.label}>Number of Seats</Text>
          <View style={styles.stepperContainer}>
            <Pressable
              style={styles.stepperButton}
              onPress={() => setCarSeats(Math.max(1, carSeats - 1))}
            >
              <Text style={styles.stepperText}>−</Text>
            </Pressable>
            <Text style={styles.stepperValue}>{carSeats}</Text>
            <Pressable
              style={styles.stepperButton}
              onPress={() => setCarSeats(Math.min(4, carSeats + 1))}
            >
              <Text style={styles.stepperText}>+</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Buttons */}
      <View style={styles.bottomButtonGroup}>
        <Pressable
          style={[styles.saveButton, loading && { opacity: 0.6 }]}
          onPress={handleSave}
          disabled={loading}
        >
          <Text style={styles.saveButtonText}>
            {loading ? 'Saving...' : 'Save'}
          </Text>
        </Pressable>
      </View>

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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.lg,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.lg,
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
  subtitle: {
    fontSize: 13,
    color: '#666',
    fontWeight: '500',
  },
  section: {
    marginHorizontal: Spacing.lg,
    marginTop: Spacing.md,
  },
  label: {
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
  backButtonBottom: {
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
  saveButton: {
    flex: 1,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.brand,
    borderRadius: Radius.md,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 48,
  },
  saveButtonText: {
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
