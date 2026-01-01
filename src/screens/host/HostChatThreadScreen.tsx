import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Screen } from '../../components/Screen';
import { Colors, Radius, Spacing, Typography } from '../../utils/theme';
import type { RootStackParamList } from '../../navigation/RootNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'HostChatThread'>;

type Msg = {
  id: string;
  from: 'HOST' | 'RIDER';
  text: string;
  ts: string;
};

type Rider = {
  id: string;
  name: string;
  status: string;
};

const RIDERS: Rider[] = [
  { id: '1', name: 'John Smith', status: 'Active ride in progress' },
  { id: '2', name: 'Sarah Johnson', status: 'Waiting for pickup' },
  { id: '3', name: 'Michael Brown', status: 'Ride completed' },
  { id: '4', name: 'Emma Wilson', status: 'Scheduled for tomorrow' },
  { id: '5', name: 'David Lee', status: 'Ride in progress' },
];

function seedMessages(name: string): Msg[] {
  return [
    { id: 'm1', from: 'RIDER', text: `Hi! This is ${name}. I've requested the ride.`, ts: '09:12' },
    { id: 'm2', from: 'HOST', text: 'Thanks! Please confirm your pickup point.', ts: '09:13' },
    { id: 'm3', from: 'RIDER', text: 'Pickup at Connolly Station main entrance works for me.', ts: '09:14' },
  ];
}

export default function HostChatThreadScreen({ navigation, route }: Props) {
  const [selectedRider, setSelectedRider] = useState<Rider | null>(null);
  const [composer, setComposer] = useState('');
  const [messages, setMessages] = useState<Msg[]>([]);

  // Initialize selectedRider from route params if coming from HostInboxScreen
  useEffect(() => {
    if (route.params?.id && route.params?.name) {
      const rider = RIDERS.find((r) => r.id === route.params.id);
      if (rider) {
        setSelectedRider(rider);
        setMessages(seedMessages(rider.name));
      }
    }
  }, [route.params?.id]);

  const onSelectRider = (rider: Rider) => {
    setSelectedRider(rider);
    setMessages(seedMessages(rider.name));
  };

  const onSend = () => {
    const text = composer.trim();
    if (!text) return;
    setMessages((prev) => [
      ...prev,
      { id: `m${prev.length + 1}`, from: 'HOST', text, ts: 'Now' },
    ]);
    setComposer('');
  };

  const onBackPress = () => {
    if (selectedRider) {
      setSelectedRider(null);
    } else {
      navigation.navigate('Dashboard');
    }
  };

  // Rider List View
  if (!selectedRider) {
    return (
      <Screen>
        <View style={styles.header}>
          <Pressable
            onPress={() => navigation.navigate('Dashboard')}
            style={({ pressed }) => [styles.backButton, pressed && styles.backButtonPressed]}
          >
            <Ionicons name="chevron-back" size={24} color={Colors.brand} />
          </Pressable>
          <Text style={[styles.title, { flex: 1, marginLeft: Spacing.sm }]}>Messages</Text>
        </View>

        <FlatList
          data={RIDERS}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingHorizontal: Spacing.xs, paddingVertical: Spacing.sm }}
          scrollEnabled
          renderItem={({ item }) => (
            <Pressable
              onPress={() => onSelectRider(item)}
              style={({ pressed }) => [styles.riderCard, pressed && { opacity: 0.7 }]}
            >
              <View style={styles.riderAvatar}>
                <Text style={styles.avatarText}>{item.name.charAt(0)}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.riderName}>{item.name}</Text>
                <Text style={styles.riderStatus}>{item.status}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={Colors.textMuted} />
            </Pressable>
          )}
        />
      </Screen>
    );
  }

  // Chat View
  return (
    <View style={styles.root}>
      {/* Header */}
      <View style={styles.chatHeader}>
        <Pressable
          onPress={onBackPress}
          style={({ pressed }) => [styles.backButtonChat, pressed && styles.backButtonChatPressed]}
        >
          <Ionicons name="chevron-back" size={24} color={Colors.brand} />
        </Pressable>

        <View style={{ flex: 1, marginLeft: Spacing.sm }}>
          <Text style={styles.headerTitle} numberOfLines={1}>
            {selectedRider.name}
          </Text>
          <Text style={Typography.caption}>Typically replies in minutes</Text>
        </View>
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 10 : 0}
      >
        {/* Messages */}
        <FlatList
          data={messages}
          keyExtractor={(m) => m.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => {
            const isHost = item.from === 'HOST';
            return (
              <View style={[styles.msgRow, isHost ? { justifyContent: 'flex-end' } : { justifyContent: 'flex-start' }]}>
                <View
                  style={[
                    styles.bubble,
                    isHost ? styles.bubbleHost : styles.bubbleRider,
                  ]}
                >
                  <Text style={[styles.msgText, isHost ? { color: '#fff' } : { color: Colors.text }]}>
                    {item.text}
                  </Text>
                  <Text style={[styles.msgTime, isHost ? { color: 'rgba(255,255,255,0.75)' } : null]}>
                    {item.ts}
                  </Text>
                </View>
              </View>
            );
          }}
        />

        {/* Composer */}
        <View style={styles.composerWrap}>
          <TextInput
            value={composer}
            onChangeText={setComposer}
            placeholder="Message"
            placeholderTextColor={Colors.textMuted}
            style={styles.composerInput}
            multiline
          />
          <Pressable
            onPress={onSend}
            style={({ pressed }) => [
              styles.sendBtn,
              pressed ? { opacity: 0.9 } : null,
              composer.trim().length === 0 ? { opacity: 0.5 } : null,
            ]}
            disabled={composer.trim().length === 0}
          >
            <Ionicons name="send" size={18} color="#fff" />
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.bg },
  
  // Header styles for rider list
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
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

  // Rider list card styles
  riderCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: Radius.lg,
    padding: Spacing.sm,
    marginBottom: Spacing.xs,
    marginHorizontal: Spacing.xs,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  riderAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.brand,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  avatarText: {
    fontSize: 18,
    fontWeight: '900',
    color: '#fff',
  },
  riderName: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.text,
    marginBottom: 4,
  },
  riderStatus: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textMuted,
  },

  // Chat header styles
  chatHeader: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    paddingTop: Spacing.xl,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButtonChat: {
    padding: Spacing.xs,
    borderRadius: 8,
    backgroundColor: 'rgba(14,124,102,0.1)',
  },
  backButtonChatPressed: {
    backgroundColor: 'rgba(14,124,102,0.2)',
  },
  headerTitle: { fontSize: 16, fontWeight: '900', color: Colors.text },
  
  // Message styles
  list: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.lg,
    gap: 10,
  },
  msgRow: { flexDirection: 'row' },
  bubble: {
    maxWidth: '82%',
    borderRadius: Radius.lg,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  bubbleHost: { backgroundColor: Colors.brand, borderTopRightRadius: 6 },
  bubbleRider: { backgroundColor: '#fff', borderWidth: 1, borderColor: Colors.border, borderTopLeftRadius: 6 },
  msgText: { fontSize: 15, fontWeight: '500', lineHeight: 20 },
  msgTime: { marginTop: 6, fontSize: 11, fontWeight: '700', color: Colors.textMuted, alignSelf: 'flex-end' },
  
  // Composer styles
  composerWrap: {
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: Spacing.md,
  },
  composerInput: {
    flex: 1,
    minHeight: 44,
    maxHeight: 120,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.lg,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: Colors.text,
    backgroundColor: Colors.bg,
  },
  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
