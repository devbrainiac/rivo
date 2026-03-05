import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'expo-router';
import React from 'react';
import { useForm } from 'react-hook-form';
import {
  Image,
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

import ScreenContainer from '@/components/layout/container';
import {
  Button,
  colors,
  ControlledPasswordInput,
  FocusAwareStatusBar,
  Icon,
  PageBg,
  Text,
} from '@/components/ui';
import { typography, useAuth } from '@/lib';

/* -------------------------------------------------------------------------- */
/*                                   Schema                                   */
/* -------------------------------------------------------------------------- */

const schema = z.object({
  password: z.string().min(1, 'Password is required'),
});

type FormType = z.infer<typeof schema>;

/* -------------------------------------------------------------------------- */
/*                               UI Constants                                 */
/* -------------------------------------------------------------------------- */

const FOOTER_HEIGHT = 140;

/* -------------------------------------------------------------------------- */
/*                                   Screen                                   */
/* -------------------------------------------------------------------------- */

export default function ReturningLogin() {
  const router = useRouter();
  const signIn = useAuth.use.signIn();
  const signOut = useAuth.use.signOut();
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

  const handleLogout = () => {
    signOut();
    router.replace('/login');
  };

  const handleBiometric = () => {
    // TODO: Implement biometric authentication
    signIn({ access: 'access-token', refresh: 'refresh-token' });
    router.replace('/');
  };

  // TODO: Replace with actual username from user profile/store
  const username = 'Devbrainiac';

  return (
    <ScreenContainer edges={['top']}>
      <FocusAwareStatusBar />

      <PageBg height={780} style={{ top: 0 }} />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{
            flexGrow: 1,
            paddingHorizontal: 24,
            paddingTop: 24,
            paddingBottom: FOOTER_HEIGHT + insets.bottom,
          }}
        >
          {/* Welcome Image */}
          <View style={styles.imageWrapper}>
            <Image
              source={require('../../assets/images/welcome-back.png')}
              style={styles.image}
            />
          </View>

          {/* Title */}
          <View style={styles.titleSection}>
            <Text
              style={[
                typography.h4SemiBold,
                { color: modeColors.neutral.text.muted },
              ]}
            >
              Welcome back {username} {'\u270C\uFE0F'}
            </Text>
            <Text
              style={[
                typography.bodySmallRegular,
                { color: modeColors.neutral.text.normal },
              ]}
            >
              Enter your password or use your biometrics to log in
            </Text>
          </View>

          {/* Password Input */}
          <View style={styles.inputSection}>
            <ControlledPasswordInput
              testID="password-input"
              control={control}
              name="password"
              label="Password"
              placeholder="Enter your password..."
            />
          </View>

          {/* Not you? Log Out */}
          <Pressable onPress={handleLogout} style={styles.logoutRow}>
            <Text
              style={[
                typography.bodySmallRegular,
                { color: modeColors.neutral.text.normal },
              ]}
            >
              Not you?{' '}
            </Text>
            <Text
              style={[
                typography.bodySmallSemiBold,
                { color: modeColors.primary[600] },
              ]}
            >
              Log Out
            </Text>
          </Pressable>
        </ScrollView>

        {/* Footer (PINNED + SAFE AREA AWARE) */}
        <View
          style={[
            styles.footer,
            {
              paddingBottom: insets.bottom + 12,
              backgroundColor: modeColors.neutral.background.white,
            },
          ]}
        >
          <View style={styles.actionRow}>
            <View style={{ flex: 1 }}>
              <Button
                testID="login-button"
                color="primary"
                title="Log In"
                onPress={handleSubmit(onSubmit)}
              />
            </View>

            <Button
              testID="biometric-button"
              color="tertiary"
              variant="icon-only"
              outline
              iconSize={44}
              icon={
                <Icon
                  name="fingerprint"
                  color={modeColors.secondary[500]}
                  size={20}
                />
              }
              onPress={handleBiometric}
            />
          </View>

          <View style={styles.forgotRow}>
            <Text
              style={[
                typography.bodySmallRegular,
                { color: modeColors.neutral.text.normal },
              ]}
            >
              Forgot password?{' '}
            </Text>
            <Pressable onPress={() => router.push('/forgot-password')}>
              <Text
                style={[
                  typography.bodySmallSemiBold,
                  { color: modeColors.primary[600] },
                ]}
              >
                Reset it here
              </Text>
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}

/* -------------------------------------------------------------------------- */
/*                                   Styles                                   */
/* -------------------------------------------------------------------------- */

const styles = StyleSheet.create({
  imageWrapper: {
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 24,
  },

  image: {
    width: 180,
    height: 180,
    resizeMode: 'contain',
  },

  titleSection: {
    gap: 4,
    marginBottom: 24,
  },

  inputSection: {
    marginBottom: 12,
  },

  logoutRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },

  /* Footer */
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 24,
    paddingTop: 12,
    gap: 12,
  },

  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  forgotRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
