import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { Colors } from '../theme/colors';
import { Typography } from '../theme/metrics';

export default function SplashScreen({ navigation }: any) {
  useEffect(() => {
    const t = setTimeout(() => {
      navigation.replace('Welcome');
    }, 900);
    return () => clearTimeout(t);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Image source={require('../../assets/icon.png')} style={styles.icon} />
      <Text style={[Typography.h1, { marginTop: 16 }]}>WorkRide</Text>
      <Text style={styles.tagline}>Carpool smarter. Drive greener.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  icon: { width: 84, height: 84, resizeMode: 'contain' },
  tagline: { marginTop: 10, fontSize: 14, color: Colors.textMuted, fontWeight: '600' },
});
