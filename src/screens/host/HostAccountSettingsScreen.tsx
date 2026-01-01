import React from 'react';
import { View, Text, StyleSheet, Pressable, Alert, Switch, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { Screen } from '../../components/Screen';
import { WrCard } from '../../components/WrCard';
import { Colors, Radius, Spacing, Typography } from '../../utils/theme';
import { useAuth } from '../../state/AuthContext';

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
    <Pressable onPress={onPress} disabled={!onPress} style={({ pressed }) => [styles.row, pressed && { opacity: 0.96 }]}>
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

export default function HostAccountSettingsScreen({ navigation }: any) {
  const { signOut } = useAuth();

  // TODO: replace with Firestore value later
  const [isDeactivated, setIsDeactivated] = React.useState(false);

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
            // TODO: call backend / Firebase delete
            Alert.alert('Not wired yet', 'Hook this to Firebase delete user + data cleanup.');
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
          onPress={() => navigation.navigate('Dashboard')}
          style={({ pressed }) => [styles.backButton, pressed && styles.backButtonPressed]}
        >
          <Ionicons name="chevron-back" size={24} color={Colors.brand} />
        </Pressable>
        <Text style={[styles.title, { flex: 1, marginLeft: Spacing.sm }]}>Profile</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: Spacing.xl }}>
        <Text style={[Typography.bodyMuted, { marginBottom: Spacing.lg }]}>Manage your profile, vehicle, and settings.</Text>

        <WrCard style={{ marginTop: Spacing.lg }}>
          <Row
            icon="person-outline"
            title="Profile Update"
            subtitle="Name, photo, phone number"
            onPress={() => navigation.navigate('Profile')}
          />
          <View style={styles.divider} />
          <Row
            icon="card-outline"
            title="Bank Details Update"
            subtitle="IBAN / payout details"
            onPress={() => navigation.navigate('BankDetails')}
          />
          <View style={styles.divider} />
          <Row
            icon="car-outline"
            title="Car Details Update"
            subtitle="Make, model, color, seats"
            onPress={() => navigation.navigate('CarDetails')}
          />
        </WrCard>

        <WrCard style={{ marginTop: Spacing.md }}>
          <Row
            icon="power-outline"
            title={isDeactivated ? 'Activate Account' : 'Deactivate Account'}
            subtitle={isDeactivated ? 'Your account is currently inactive' : 'Temporarily hide your profile'}
            right={
              <Switch
                value={isDeactivated}
                onValueChange={(v) => confirmDeactivationToggle(v)}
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
        </WrCard>

        <WrCard style={{ marginTop: Spacing.md }}>
          <Row
            icon="help-circle-outline"
            title="Help"
            subtitle="FAQs and support"
            onPress={() => Alert.alert('Help & Support', 'Contact us at support@workride.com or visit workride.com/help')}
          />
          <View style={styles.divider} />
          <Row icon="log-out-outline" title="Sign Out" subtitle="Log out of WorkRide" danger onPress={confirmSignOut} />
        </WrCard>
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
    marginLeft: Spacing.sm + 36 + Spacing.sm, // aligns after icon
  },
});
