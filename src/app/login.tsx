import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'expo-router';
import React from 'react';
import { useForm } from 'react-hook-form';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  useColorScheme,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as z from 'zod';

import type { LoginFormType as FormType } from '@/components/auth';
import { LoginForm } from '@/components/auth';
import ScreenContainer from '@/components/layout/container';
import { Button, colors, FocusAwareStatusBar, Text } from '@/components/ui';
import { typography, useAuth } from '@/lib';

/* -------------------------------------------------------------------------- */
/*                                   Schema                                   */
/* -------------------------------------------------------------------------- */

const schema = z.object({
  email: z.string().min(1, 'Email is required').email('Invalid email format'),
  password: z.string(),
});

/* -------------------------------------------------------------------------- */
/*                               UI Constants                                 */
/* -------------------------------------------------------------------------- */

export const TOP_BAR_HEIGHT = 23;
const FOOTER_HEIGHT = 120;
export const CARD_RADIUS = 28;

/* -------------------------------------------------------------------------- */
/*                                   Screen                                   */
/* -------------------------------------------------------------------------- */

export default function Login() {
  const router = useRouter();
  const signIn = useAuth.use.signIn();
  const insets = useSafeAreaInsets();

  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const modeColors = isDark ? colors.dark : colors.light;

  const { handleSubmit, control } = useForm<FormType>({
    resolver: zodResolver(schema),
    mode: 'onTouched',
  });

  const onSubmit = (data: FormType) => {
    signIn({ access: 'access-token', refresh: 'refresh-token' });
    router.replace('/');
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
              Welcome Back!
            </Text>
            <Text
              style={[
                typography.bodySmallRegular,
                { color: modeColors.neutral.text.normal },
              ]}
            >
              Fill in your details to get back into the app.
            </Text>
          </View>

          {/* Form (scrollable, footer-aware) */}
          <ScrollView
            style={{ flex: 1 }}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{
              paddingHorizontal: 16,
              paddingTop: 16,
              paddingBottom: FOOTER_HEIGHT + insets.bottom + 16,
            }}
          >
            <LoginForm control={control} />

            <Pressable onPress={() => router.push('/forgot-password')}>
              <Text
                style={[
                  typography.bodySmallRegular,
                  {
                    color: modeColors.neutral.text.normal,
                    textAlign: 'right',
                  },
                ]}
              >
                Forgot password?{' '}
                <Text
                  style={[
                    typography.bodySmallSemiBold,
                    { color: modeColors.primary[500] },
                  ]}
                >
                  Reset it here
                </Text>
              </Text>
            </Pressable>
          </ScrollView>

          {/* Footer (PINNED + SAFE AREA AWARE) */}
          <View
            style={[
              styles.footer,
              {
                paddingBottom: insets.bottom + 25,
              },
            ]}
          >
            <Button
              testID="login-button"
              color="primary"
              title="Get Started"
              onPress={handleSubmit(onSubmit)}
            />

            <View style={styles.registerRow}>
              <Text
                style={[
                  typography.bodySmallRegular,
                  { color: modeColors.neutral.text.normal },
                ]}
              >
                You don&apos;t have an account?
              </Text>

              <Pressable onPress={() => router.replace('/register')}>
                <Text
                  style={[
                    typography.bodySmallSemiBold,
                    { color: modeColors.primary[500] },
                  ]}
                >
                  Create Account
                </Text>
              </Pressable>
            </View>
          </View>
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

  /* Footer */
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 16,
    paddingTop: 15,
    gap: 10,
  },

  registerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 4,
  },
});
