import React from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Text } from '@/components/ui';
import { Bell, QrCode } from '@/components/ui/icons';
import { typography } from '@/lib';

interface HomeHeaderProps {
  userName?: string;
  avatarUrl?: string;
  onQrPress?: () => void;
  onNotificationPress?: () => void;
}

export function HomeHeader({
  userName = 'Joshua',
  avatarUrl,
  onQrPress,
  onNotificationPress,
}: HomeHeaderProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top + 12 }]}>
      {/* Left: Avatar and Greeting */}
      <View style={styles.leftSection}>
        <View style={styles.avatarContainer}>
          {avatarUrl ? (
            <Image source={{ uri: avatarUrl }} style={styles.avatar} />
          ) : (
            <View style={styles.avatarPlaceholder}>
              <Text style={styles.avatarInitial}>
                {userName.charAt(0).toUpperCase()}
              </Text>
            </View>
          )}
        </View>
        <Text style={[typography.bodyLargeSemiBold, styles.greeting]}>
          Hi, {userName}
        </Text>
      </View>

      {/* Right: Action Icons */}
      <View style={styles.rightSection}>
        <Pressable style={styles.iconButton} onPress={onQrPress} hitSlop={8}>
          <QrCode color="#FFFFFF" width={22} height={22} />
        </Pressable>
        <Pressable
          style={styles.iconButton}
          onPress={onNotificationPress}
          hitSlop={8}
        >
          <Bell color="#FFFFFF" width={22} height={22} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 16,
    backgroundColor: '#E85A2C',
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatarContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  avatarPlaceholder: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarInitial: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  greeting: {
    color: '#FFFFFF',
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  iconButton: {
    padding: 4,
  },
});
