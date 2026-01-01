import React from 'react';
import { View, Text, StyleSheet, Pressable, ImageBackground, ScrollView, Dimensions } from 'react-native';
import { Spacing, Radius } from '../theme/metrics';

const BG_IMAGE = require('../../assets/login-bg.png');
const { width, height } = Dimensions.get('window');

export default function LoginScreen({ navigation }: any) {
  function handleProviderLogin(provider: 'google' | 'apple') {
    console.log('Simulated login with', provider);
    navigation.replace('RoleSelection');
  }

  return (
    <ImageBackground source={BG_IMAGE} resizeMode="contain" style={styles.background}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.overlay} />
        
        <View style={styles.headerTop}>
          <Text style={styles.appName}>WorkRide</Text>
          <Text style={styles.tagline}>Carpool smarter. Drive greener</Text>
        </View>
        
        <View style={styles.spacer} />
        
        <View style={styles.container}>

        <View style={styles.actions}>
          <Pressable 
            style={({ pressed }) => [styles.googleBtn, pressed && styles.buttonPressed]}
            onPress={() => handleProviderLogin('google')}
          >
            <Text style={styles.googleText}>Continue with Google</Text>
          </Pressable>

          <Pressable 
            style={({ pressed }) => [styles.appleBtn, pressed && styles.buttonPressed]}
            onPress={() => handleProviderLogin('apple')}
          >
            <Text style={styles.appleText}>Continue with Apple</Text>
          </Pressable>

          <View style={styles.termsWrap}>
            <Text style={styles.termsText}>By continuing you agree to our Terms and Privacy Policy.</Text>
          </View>
        </View>
        </View>
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'space-between',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.15)',
  },
  headerTop: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xl + 20,
    alignItems: 'center',
  },
  appName: {
    fontSize: 36,
    fontWeight: '900',
    color: '#1E7C66',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
    letterSpacing: 1,
  },
  tagline: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginTop: Spacing.sm,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
    letterSpacing: 0.5,
  },
  spacer: {
    flex: 1,
  },
  container: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: -20,
  },
  header: {
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#fff',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  actions: {
    gap: Spacing.md,
    paddingHorizontal: Spacing.lg,
  },
  googleBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1E7C66',
    borderRadius: Radius.lg,
    height: 44,
    paddingHorizontal: Spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  appleBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#000',
    borderRadius: Radius.lg,
    height: 44,
    paddingHorizontal: Spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
  googleText: {
    fontWeight: '700',
    fontSize: 14,
    color: '#fff',
  },
  appleText: {
    fontWeight: '700',
    fontSize: 14,
    color: '#fff',
  },
  termsWrap: {
    marginTop: Spacing.md,
  },
  termsText: {
    fontSize: 12,
    color: '#fff',
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
});
