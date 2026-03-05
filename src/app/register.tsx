import { useRouter } from 'expo-router';
import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  useColorScheme,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { RegisterFormProps } from '@/components/auth';
import { RegisterForm } from '@/components/auth';
import ScreenContainer from '@/components/layout/container';
import { colors, FocusAwareStatusBar, Text } from '@/components/ui';
import { typography } from '@/lib';
import { Env } from '@/lib/env';

/* -------------------------------------------------------------------------- */
/*                               UI Constants                                 */
/* -------------------------------------------------------------------------- */

const TOP_BAR_HEIGHT = 23;

/* -------------------------------------------------------------------------- */
/*                                   Screen                                   */
/* -------------------------------------------------------------------------- */

export default function Register() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const modeColors = isDark ? colors.dark : colors.light;

  const onSubmit: RegisterFormProps['onSubmit'] = (data) => {
    router.push({
      pathname: '/verify-email',
      params: { email: data.email },
    });
  };

  return (
    <ScreenContainer edges={['top']}>
      <FocusAwareStatusBar />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={{ flex: 1 }}>
          {/* Title */}
          <View style={styles.titleSection}>
            <Text
              style={[
                typography.labelLargeSemiBold,
                { color: modeColors.neutral.text.muted },
              ]}
            >
              Create Your {Env.APP_NAME} Account
            </Text>
            <Text
              style={[
                typography.bodySmallRegular,
                { color: modeColors.neutral.text.normal },
              ]}
            >
              Get started in minutes. Create your account to explore the world
              of crypto with us.
            </Text>
          </View>

          {/* Form */}
          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{
              paddingHorizontal: 16,
              paddingTop: 16,
              paddingBottom: insets.bottom + 32,
            }}
          >
            <RegisterForm onSubmit={onSubmit} />
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}

/* -------------------------------------------------------------------------- */
/*                                   Styles                                   */
/* -------------------------------------------------------------------------- */

export const styles = StyleSheet.create({
  titleSection: {
    paddingHorizontal: 16,
    paddingBottom: 12,
    marginTop: 16,
  },
});
