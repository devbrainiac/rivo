import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, useColorScheme, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import ScreenContainer from '@/components/layout/container';
import {
  colors,
  FocusAwareStatusBar,
  Icon,
  Text,
  TopBanner,
} from '@/components/ui';
import { typography } from '@/lib/typography-helpers';

export default function IdVerificationScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const modeColors = isDark ? colors.dark : colors.light;

  return (
    <ScreenContainer edges={['top']}>
      <FocusAwareStatusBar />
      <TopBanner height={780} style={{ top: 0 }} />
      <View
        style={[
          styles.card,
          {
            backgroundColor: modeColors.neutral.background.white,
            marginTop: insets.top,
          },
        ]}
      >
        <View style={styles.header}>
          <Text
            style={[
              typography.labelMediumSemiBold,
              { color: modeColors.neutral.text.muted },
            ]}
          >
            Complete Setup
          </Text>
        </View>
        <View style={styles.titleSection}>
          <Icon
            name="shield"
            size={48}
            color={modeColors.neutral.icon.subdued}
          />
          <Text
            style={[
              typography.h2,
              { color: modeColors.neutral.text.muted, textAlign: 'center' },
            ]}
          >
            KYC / ID Verification
          </Text>
          <Text
            style={[
              typography.bodySmallRegular,
              {
                color: modeColors.neutral.text.subdued,
                textAlign: 'center',
                marginTop: 8,
              },
            ]}
          >
            Verify your identity to unlock all features. This screen is a
            placeholder for frontend-only build.
          </Text>
        </View>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
  },
  header: {
    padding: 16,
    alignItems: 'center',
  },
  titleSection: {
    paddingHorizontal: 16,
    paddingVertical: 24,
    alignItems: 'center',
  },
});
