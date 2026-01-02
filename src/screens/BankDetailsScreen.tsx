import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Alert, Pressable, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '../components/Screen';
import { useAuth } from '../state/AuthContext';
import { Spacing, Radius } from '../theme/metrics';
import { Colors } from '../theme/colors';

export default function BankDetailsScreen({ navigation, route }: any) {
  const { role } = useAuth();
  const isOnboarding = route?.params?.isOnboarding ?? false;
  const [accountHolderName, setAccountHolderName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [iban, setIban] = useState('');
  const [ifscCode, setIfscCode] = useState('');
  const [bicSwift, setBicSwift] = useState('');
  const [bankName, setBankName] = useState('');
  const [additionalDetails, setAdditionalDetails] = useState('');

  const handleSave = () => {
    // Save bank details (optional - user can skip)
    if (accountHolderName || accountNumber || ifscCode || bankName) {
      Alert.alert('Success', 'Bank details saved!');
    }
    
    // If onboarding, go to RiderHome, otherwise go back
    if (isOnboarding && role === 'RIDER') {
      navigation.reset({
        index: 0,
        routes: [{ name: 'RiderHome' }],
      });
    } else {
      navigation.goBack();
    }
  };

  const handleSkip = () => {
    // Skip bank details - if onboarding go to RiderHome, otherwise go back
    if (isOnboarding && role === 'RIDER') {
      navigation.reset({
        index: 0,
        routes: [{ name: 'RiderHome' }],
      });
    } else {
      navigation.goBack();
    }
  };

  return (
    <Screen>
      <View style={styles.header}>
        <Pressable
          onPress={() => navigation.goBack()}
          style={({ pressed }) => [styles.backButton, pressed && styles.backButtonPressed]}
        >
          <Ionicons name="chevron-back" size={24} color={Colors.brand} />
        </Pressable>
        <Text style={[styles.headerTitle, { flex: 1, marginLeft: Spacing.sm }]}>Bank Details</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
        <View style={styles.content}>
          <Text style={styles.subtitle}>Add your bank information for payments (Optional)</Text>

        <View style={styles.section}>
          {/* Account Holder Name */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>Account Holder Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter full name"
              value={accountHolderName}
              onChangeText={setAccountHolderName}
              placeholderTextColor="#999"
            />
          </View>

          {/* Bank Name */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>Bank Name</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., HDFC Bank"
              value={bankName}
              onChangeText={setBankName}
              placeholderTextColor="#999"
            />
          </View>

          {/* Account Number */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>Account Number</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter account number"
              value={accountNumber}
              onChangeText={setAccountNumber}
              placeholderTextColor="#999"
            />
          </View>

          {/* IBAN */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>IBAN (International Bank Account Number)</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., DE89370400440532013000"
              value={iban}
              onChangeText={setIban}
              placeholderTextColor="#999"
            />
          </View>

          {/* IFSC Code */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>IFSC Code</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., HDFC0001234"
              value={ifscCode}
              onChangeText={setIfscCode}
              placeholderTextColor="#999"
            />
          </View>

          {/* BIC/SWIFT Code */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>BIC/SWIFT Code</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., DEUTDEDBBER"
              value={bicSwift}
              onChangeText={setBicSwift}
              placeholderTextColor="#999"
            />
          </View>

          {/* Additional Details */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>Additional Details</Text>
            <TextInput
              style={[styles.input, styles.textAreaInput]}
              placeholder="e.g., Branch name, location, etc."
              value={additionalDetails}
              onChangeText={setAdditionalDetails}
              placeholderTextColor="#999"
              multiline
              numberOfLines={3}
            />
          </View>
        </View>

        {/* Skip Link */}
        <Pressable style={styles.skipContainer} onPress={handleSkip}>
          <Text style={styles.skipText}>Skip for now</Text>
        </Pressable>
        </View>
      </ScrollView>

      {/* Bottom Buttons */}
      <View style={styles.bottomButtonGroup}>
        <Pressable
          style={styles.saveButtonStyled}
          onPress={handleSave}
        >
          <Text style={styles.saveButtonStyledText}>Save</Text>
        </Pressable>
      </View>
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
    borderBottomColor: '#f0f0f0',
  },
  backButton: {
    padding: Spacing.xs,
    borderRadius: 8,
    backgroundColor: 'rgba(14,124,102,0.1)',
  },
  backButtonPressed: {
    backgroundColor: 'rgba(14,124,102,0.2)',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: Colors.text,
  },
  content: {
    paddingHorizontal: Spacing.lg,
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
    marginTop: Spacing.lg,
  },
  section: {
    marginBottom: Spacing.xl,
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
  textAreaInput: {
    paddingVertical: Spacing.md,
    textAlignVertical: 'top',
  },
  skipContainer: {
    alignItems: 'center',
    marginVertical: Spacing.lg,
  },
  skipText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.brand,
    textDecorationLine: 'underline',
  },
  bottomButtonGroup: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    backgroundColor: '#fff',
    alignItems: 'center',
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
    width: '100%',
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
