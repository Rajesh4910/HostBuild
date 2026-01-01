import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Alert, Pressable, ScrollView, Image, ActionSheetIOS } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '../components/Screen';
import { WrButton } from '../components/WrButton';
import { useAuth } from '../state/AuthContext';
import { Spacing, Radius } from '../theme/metrics';
import { Colors } from '../theme/colors';
import * as ImagePicker from 'expo-image-picker';

const COUNTRIES = [
  { code: 'IE', name: 'Ireland', flag: '🇮🇪', dial: '+353' },
  { code: 'IN', name: 'India', flag: '🇮🇳', dial: '+91' },
  { code: 'GB', name: 'UK', flag: '🇬🇧', dial: '+44' },
  { code: 'US', name: 'USA', flag: '🇺🇸', dial: '+1' },
];

export default function ProfileScreen({ navigation }: any) {
  const { role, user, updateProfile } = useAuth();
  const initialMissing = React.useRef(!user?.firstName || !user?.lastName);

  const [fullName, setFullName] = useState(user?.firstName ? `${user.firstName} ${user.lastName || ''}`.trim() : '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [selectedCountry, setSelectedCountry] = useState(COUNTRIES[0]);
  const [phoneNumber, setPhoneNumber] = useState(user?.phone ?? '');
  const [drivingLicense, setDrivingLicense] = useState(false);
  const [termsAgreed, setTermsAgreed] = useState(false);
  const [showCountryPicker, setShowCountryPicker] = useState(false);
  const [avatarUri, setAvatarUri] = useState<string | null>(null);

  const pickImage = async () => {
    Alert.alert('Upload Photo', 'Choose an option', [
      {
        text: 'Camera',
        onPress: async () => {
          const permission = await ImagePicker.requestCameraPermissionsAsync();
          if (permission.granted) {
            const result = await ImagePicker.launchCameraAsync({
              allowsEditing: true,
              aspect: [1, 1],
              quality: 0.8,
            });
            if (!result.canceled) {
              setAvatarUri(result.assets[0].uri);
            }
          }
        },
      },
      {
        text: 'Gallery',
        onPress: async () => {
          const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
          if (permission.granted) {
            const result = await ImagePicker.launchImageLibraryAsync({
              mediaTypes: ImagePicker.MediaTypeOptions.Images,
              allowsEditing: true,
              aspect: [1, 1],
              quality: 0.8,
            });
            if (!result.canceled) {
              setAvatarUri(result.assets[0].uri);
            }
          }
        },
      },
      { text: 'Cancel', onPress: () => {}, style: 'cancel' },
    ]);
  };

  async function onSaveProfile() {
    if (!fullName.trim()) {
      Alert.alert('Validation', 'Full name is required');
      return;
    }
    if (!phoneNumber.trim()) {
      Alert.alert('Validation', 'Phone number is required');
      return;
    }
    // Only require driving license for HOST role
    if (role === 'HOST' && !drivingLicense) {
      Alert.alert('Validation', 'Please confirm you have a valid driving license');
      return;
    }
    if (!termsAgreed) {
      Alert.alert('Validation', 'Please agree to WorkRide Terms & Privacy Policy');
      return;
    }

    const names = fullName.trim().split(' ');
    const firstName = names[0];
    const lastName = names.slice(1).join(' ') || '';

    await updateProfile({
      firstName,
      lastName,
      email,
      phone: `${selectedCountry.dial}${phoneNumber}`,
    });

    Alert.alert('Success', 'Profile saved!');
    // If this is during onboarding, go to BankDetails, otherwise go back to Dashboard
    if (initialMissing.current) {
      navigation.navigate('BankDetails');
    } else {
      navigation.navigate('Dashboard');
    }
  }

  return (
    <Screen>
      <View style={styles.header}>
        <Pressable
          onPress={() => navigation.navigate('Dashboard')}
          style={({ pressed }) => [styles.backButton, pressed && styles.backButtonPressed]}
        >
          <Ionicons name="chevron-back" size={24} color={Colors.brand} />
        </Pressable>
        <Text style={[styles.title, { flex: 1, marginLeft: Spacing.sm, marginTop: 0 }]}>Your Profile</Text>
      </View>
      <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
        <Text style={styles.subtitle}>A few quick details to get started</Text>

        {/* 1️⃣ Profile Identity Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Profile Identity</Text>

          {/* Avatar */}
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              {avatarUri ? (
                <Image source={{ uri: avatarUri }} style={styles.avatarImage} />
              ) : (
                <Text style={styles.avatarIcon}>📸</Text>
              )}
            </View>
            <Pressable style={styles.uploadButton} onPress={pickImage}>
              <Text style={styles.uploadText}>Upload Photo</Text>
            </Pressable>
          </View>

          {/* Full Name */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>Full Name *</Text>
            <TextInput
              style={styles.input}
              placeholder="Raj Kumar"
              value={fullName}
              onChangeText={setFullName}
              placeholderTextColor="#999"
            />
          </View>

          {/* Email */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>Email (Read-only)</Text>
            <TextInput
              style={[styles.input, styles.readOnly]}
              value={email}
              editable={false}
              placeholderTextColor="#999"
            />
          </View>
        </View>

        {/* 2️⃣ Phone Number Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Phone Number</Text>

          {/* Country Selector */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>Country</Text>
            <Pressable
              style={styles.countrySelector}
              onPress={() => setShowCountryPicker(!showCountryPicker)}
            >
              <Text style={styles.countrySelectorText}>
                {selectedCountry.flag} {selectedCountry.name} ({selectedCountry.dial})
              </Text>
              <Text style={styles.dropdownIcon}>▼</Text>
            </Pressable>

            {showCountryPicker && (
              <View style={styles.countryDropdown}>
                {COUNTRIES.map((country) => (
                  <Pressable
                    key={country.code}
                    style={styles.countryOption}
                    onPress={() => {
                      setSelectedCountry(country);
                      setShowCountryPicker(false);
                    }}
                  >
                    <Text style={styles.countryOptionText}>
                      {country.flag} {country.name} ({country.dial})
                    </Text>
                  </Pressable>
                ))}
              </View>
            )}
          </View>

          {/* Phone Number */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>Phone Number *</Text>
            <View style={styles.phoneInputContainer}>
              <Text style={styles.dialCode}>{selectedCountry.dial}</Text>
              <TextInput
                style={styles.phoneInput}
                placeholder="Enter phone number"
                value={phoneNumber}
                onChangeText={setPhoneNumber}
                keyboardType="numeric"
                placeholderTextColor="#999"
              />
            </View>
          </View>
        </View>

        {/* 3️⃣ Terms & Consent Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Terms & Consent</Text>

          {/* Driving License - Only for HOST */}
          {role === 'HOST' && (
            <Pressable
              style={styles.checkbox}
              onPress={() => setDrivingLicense(!drivingLicense)}
            >
              <View style={[styles.checkboxBox, drivingLicense && styles.checkboxChecked]}>
                {drivingLicense && <Text style={styles.checkmark}>✓</Text>}
              </View>
              <Text style={styles.checkboxText}>
                I confirm I have a valid driving license
              </Text>
            </Pressable>
          )}

          {/* Privacy Policy */}
          <Pressable
            style={styles.checkbox}
            onPress={() => setTermsAgreed(!termsAgreed)}
          >
            <View style={[styles.checkboxBox, termsAgreed && styles.checkboxChecked]}>
              {termsAgreed && <Text style={styles.checkmark}>✓</Text>}
            </View>
            <Text style={styles.checkboxText}>
              I agree to WorkRide Terms & Privacy Policy
            </Text>
          </Pressable>
        </View>

        {/* Bottom Buttons */}
        <View style={styles.bottomButtonGroup}>
          <Pressable
            style={styles.saveButtonStyled}
            onPress={onSaveProfile}
          >
            <Text style={styles.saveButtonStyledText}>Save</Text>
          </Pressable>
        </View>
      </ScrollView>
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
    fontSize: 28,
    fontWeight: '900',
    color: Colors.text,
    marginBottom: Spacing.sm,
    marginTop: Spacing.lg,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: Spacing.lg,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  avatarContainer: {
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  avatarIcon: {
    fontSize: 40,
  },
  uploadButton: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    backgroundColor: Colors.brand,
    borderRadius: Radius.md,
  },
  uploadText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  formGroup: {
    marginBottom: Spacing.md,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    fontSize: 14,
    color: Colors.text,
    backgroundColor: '#fff',
  },
  readOnly: {
    backgroundColor: '#f5f5f5',
    color: '#999',
  },
  countrySelector: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  countrySelectorText: {
    fontSize: 14,
    color: Colors.text,
    fontWeight: '500',
  },
  dropdownIcon: {
    fontSize: 12,
    color: '#999',
  },
  countryDropdown: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: Radius.md,
    marginTop: Spacing.sm,
    backgroundColor: '#fff',
    overflow: 'hidden',
  },
  countryOption: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  countryOptionText: {
    fontSize: 14,
    color: Colors.text,
  },
  phoneInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: Radius.md,
    backgroundColor: '#fff',
    paddingHorizontal: Spacing.md,
  },
  dialCode: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
    marginRight: Spacing.sm,
  },
  phoneInput: {
    flex: 1,
    paddingVertical: Spacing.sm,
    fontSize: 14,
    color: Colors.text,
  },
  checkbox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  checkboxBox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: Colors.brand,
    borderRadius: Radius.md,
    marginRight: Spacing.md,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  checkboxChecked: {
    backgroundColor: Colors.brand,
  },
  checkmark: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  checkboxText: {
    fontSize: 14,
    color: Colors.text,
    flex: 1,
  },
  buttonContainer: {
    marginBottom: Spacing.xl + 20,
  },
  bottomButtonGroup: {
    flexDirection: 'row',
    alignItems: 'stretch',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    backgroundColor: '#fff',
  },
  backButtonStyled: {
    flex: 1,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.lg,
    backgroundColor: Colors.brand,
    borderRadius: Radius.md,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 50,
  },
  backButtonStyledText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },
  saveButtonStyled: {
    flex: 1,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.lg,
    backgroundColor: Colors.brand,
    borderRadius: Radius.md,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 50,
  },
  saveButtonStyledText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },
});
