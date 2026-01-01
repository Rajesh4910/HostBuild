import React from 'react';
import { View, Text, StyleSheet, Dimensions, Pressable, ImageBackground } from 'react-native';
import { Screen } from '../components/Screen';
import { useAuth } from '../state/AuthContext';
import { Spacing, Radius } from '../theme/metrics';
import { Colors } from '../theme/colors';
import type { UserRole } from '../state/AuthContext';

const BG_IMAGE = require('../../assets/role.png');
const { width, height } = Dimensions.get('window');

export default function RoleSelectionScreen({ navigation }: any) {
  const { setRole } = useAuth();

  const pick = async (role: UserRole) => {
    await setRole(role);
  };

  return (
    <ImageBackground source={BG_IMAGE} resizeMode="contain" style={styles.background}>
      <View style={styles.overlay} />
      <View style={styles.container}>
        <View style={styles.taglineWrap}>
          <Text style={styles.tagline}>Ride Smart</Text>
          <Text style={styles.taglineAlt}>Connect Better</Text>
        </View>
        
        <View style={styles.spacer} />

        <View style={styles.buttonContainer}>
          <Pressable 
            onPress={() => pick('HOST')}
            style={({ pressed }) => [styles.button, styles.hostButton, pressed && styles.buttonPressed]}
          >
            <Text style={styles.buttonText}>Continue as Host</Text>
            <Text style={styles.buttonSubtext}>Share your ride & earn</Text>
          </Pressable>

          <Pressable 
            onPress={() => pick('RIDER')}
            style={({ pressed }) => [styles.button, styles.riderButton, pressed && styles.buttonPressed]}
          >
            <Text style={styles.buttonText}>Continue as Rider</Text>
            <Text style={styles.buttonSubtext}>Find safe rides nearby</Text>
          </Pressable>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1, width: '100%', height: '100%' },
  overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.2)' },
  container: { flex: 1, justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 40 },
  taglineWrap: { alignItems: 'center', marginTop: 20 },
  tagline: { fontSize: 32, fontWeight: '900', color: '#fff', textAlign: 'center', lineHeight: 38 },
  taglineAlt: { fontSize: 32, fontWeight: '900', color: '#fff', textAlign: 'center', lineHeight: 38 },
  spacer: { flex: 1 },
  buttonContainer: { gap: 16, marginBottom: 40 },
  button: { paddingVertical: 18, paddingHorizontal: 20, borderRadius: 12, alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOpacity: 0.25, shadowRadius: 12, shadowOffset: { width: 0, height: 6 }, elevation: 10 },
  hostButton: { backgroundColor: '#1E7C66' },
  riderButton: { backgroundColor: '#1E7C66' },
  buttonPressed: { opacity: 0.85, transform: [{ scale: 0.96 }] },
  buttonText: { fontSize: 18, fontWeight: '800', color: '#fff', marginBottom: 4 },
  buttonSubtext: { fontSize: 13, color: 'rgba(255,255,255,0.95)' },
});
