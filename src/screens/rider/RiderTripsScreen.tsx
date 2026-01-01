import React from 'react';
import { View, Text } from 'react-native';
import { Screen } from '../../components/Screen';
import { WrCard } from '../../components/WrCard';
import { Spacing, Typography } from '../../utils/theme';

export default function RiderTripsScreen() {
  return (
    <Screen>
      <Text style={Typography.h2}>Trips</Text>
      <Text style={[Typography.bodyMuted, { marginTop: 6 }]}>Your upcoming and past trips.</Text>

      <View style={{ marginTop: Spacing.lg, gap: Spacing.md }}>
        <WrCard>
          <Text style={Typography.h3}>No trips yet</Text>
          <Text style={[Typography.bodyMuted, { marginTop: 6 }]}>When you request or complete rides, they'll show here.</Text>
        </WrCard>
      </View>
    </Screen>
  );
}
