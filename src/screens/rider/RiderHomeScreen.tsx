import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '../../components/Screen';
import { WrCard } from '../../components/WrCard';
import { WrButton } from '../../components/WrButton';
import { Colors, Radius, Spacing, Typography } from '../../utils/theme';

export default function RiderHomeScreen({ navigation }: any) {
  return (
    <Screen>
      <Text style={Typography.h2}>Find a ride</Text>
      <Text style={[Typography.bodyMuted, { marginTop: 6 }]}>Search destination and request a seat.</Text>

      <View style={styles.searchWrap}>
        <Ionicons name="search-outline" size={20} color={Colors.textMuted} />
        <TextInput
          placeholder="Search destination (e.g., Dublin City Centre)"
          placeholderTextColor={Colors.textMuted}
          style={styles.searchInput}
        />
      </View>

      <View style={{ flexDirection: 'row', gap: Spacing.md, marginTop: Spacing.md }}>
        <View style={{ flex: 1 }}>
          <WrButton title="Search" onPress={() => navigation?.navigate?.('Trips')} />
        </View>
        <View style={{ flex: 1 }}>
          <WrButton title="Saved places" variant="secondary" onPress={() => {}} />
        </View>
      </View>

      <View style={{ marginTop: Spacing.lg, gap: Spacing.md }}>
        <WrCard>
          <Text style={Typography.h3}>Recommended rides</Text>
          <Text style={[Typography.bodyMuted, { marginTop: 6 }]}>Results will appear here once backend is connected.</Text>
        </WrCard>
      </View>
    </Screen>
  );
}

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
});
