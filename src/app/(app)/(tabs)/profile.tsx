import * as Application from 'expo-application';
import * as LocalAuthentication from 'expo-local-authentication';
import { router } from 'expo-router';
import React, { useCallback, useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  useColorScheme,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import ScreenContainer from '@/components/layout/container';
import AlertModal from '@/components/modals/alert-modal';
import {
  Button,
  colors,
  FocusAwareStatusBar,
  Icon,
  type IconName,
  Text,
  View,
} from '@/components/ui';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/components/ui/toast-context';
import { typography, useAuth } from '@/lib';

const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 12, // 👈 universal horizontal padding
  xl: 20,
  xxl: 24,
};

const getAppVersion = () => {
  return Application.nativeApplicationVersion;
};

type ProfileMenuItem = {
  title: string;
  description: string;
  icon: IconName;
  route: string;
};

const PROFILE_MENU_ITEMS: ProfileMenuItem[] = [
  {
    title: 'Refer & Earn',
    description: 'Make some extra cash',
    icon: 'refer',
    route: '/referral',
  },

  {
    title: 'Settings',
    description: 'Manage & modify your account',
    icon: 'settings',
    route: '/settings',
  },

  {
    title: 'Security & Privacy',
    description: 'Change your password and transaction pin',
    icon: 'shield',
    route: '/security-privacy',
  },
  {
    title: 'Support',
    description: 'Get help and support',
    icon: 'chat-line',
    route: '/support',
  },
];

export default function Profile() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const modeColors = isDark ? colors.dark : colors.light;
  const signOut = useAuth.use.signOut();
  const insets = useSafeAreaInsets();

  const appVersion = getAppVersion();

  const [isBiometricsEnabled, setIsBiometricsEnabled] = useState(false);
  const [biometricIcon, setBiometricIcon] = useState('fingerprint');
  const [showBiometricAlert, setShowBiometricAlert] = useState(false);

  const [refreshing, setRefreshing] = useState(false);
  const toast = useToast();

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  }, []);

  const enableBiometrics = useCallback(async () => {
    try {
      const hasHardware = await LocalAuthentication.hasHardwareAsync();
      const isEnrolled = await LocalAuthentication.isEnrolledAsync();

      if (!hasHardware) {
        toast.error(
          'Biometric authentication is not supported on this device.'
        );
        return;
      }

      if (!isEnrolled) {
        toast.error('No biometric credentials are enrolled on this device.');
        return;
      }

      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: 'Authenticate to enable biometrics',
        fallbackLabel: 'Use Passcode',
      });

      if (result.success) {
        setIsBiometricsEnabled(true);

        const supportedTypes =
          await LocalAuthentication.supportedAuthenticationTypesAsync();

        if (
          supportedTypes.includes(
            LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION
          )
        ) {
          setBiometricIcon('scan-outline');
        } else {
          setBiometricIcon('fingerprint');
        }

        toast.success(
          'Biometric authentication has been successfully enabled.'
        );
      } else {
        toast.error('Could not authenticate to enable biometrics.');
      }
    } catch (error) {
      console.error('Biometric enable error:', error);
      toast.error('Failed to enable biometric authentication.');
    }
  }, [toast]);

  const toggleBiometrics = useCallback(
    async (value: boolean) => {
      try {
        if (value) {
          setShowBiometricAlert(true);
          return;
        }

        setIsBiometricsEnabled(false);
        toast.success('Biometric authentication has been disabled.');
      } catch (error) {
        console.error('Biometric toggle error:', error);
        toast.error('Failed to toggle biometric authentication.');
      }
    },
    [toast]
  );

  return (
    <ScreenContainer style={styles.container} edges={['top']}>
      <FocusAwareStatusBar />

      <AlertModal
        visible={showBiometricAlert}
        setVisible={setShowBiometricAlert}
        variant="success"
        title="Activate Biometric Authentication"
        description="Use your biometrics to sign in. You can always set it up later in settings"
        primaryButtonText="Enable"
        onPrimaryPress={enableBiometrics}
        iconButton={
          <Button
            variant="icon-only"
            icon={<Icon name="x-close" size={24} />}
            onPress={() => setShowBiometricAlert(false)}
            color="transparent"
            borderWidth={1}
            borderColor={modeColors.neutral.border.normal}
            borderStyle="solid"
          />
        }
      />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Header */}
        <View
          style={[
            styles.header,
            {
              backgroundColor: modeColors.neutral.background.primary,
              marginTop: -insets.top,
              paddingTop: insets.top + spacing.sm,
            },
          ]}
        >
          <View style={styles.headerContent}>
            <View style={styles.headerLeft}>
              <View style={styles.avatarContainer}>
                <Image
                  source={require('../../../../assets/images/m8.png')}
                  style={styles.avatar}
                />
              </View>

              <View>
                <Text
                  style={[
                    typography.bodyMediumSemiBold,
                    { color: modeColors.neutral.text.primary },
                  ]}
                >
                  John Doe
                </Text>
                <Text
                  style={[
                    typography.labelSmallMedium,
                    { color: modeColors.neutral.text.normal },
                  ]}
                >
                  @username
                </Text>
              </View>
            </View>

            <Pressable onPress={() => router.push('/settings/profile-details')}>
              <Icon
                name="chevron-right"
                size={24}
                color={modeColors.neutral.text.primary}
              />
            </Pressable>
          </View>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.scrollContent,
            { paddingTop: insets.top + 10 },
          ]}
        >
          {/* Info Cards */}
          <View style={styles.infoCardsRow}>
            <View
              style={[
                styles.infoCard,
                {
                  backgroundColor: 'transparent',
                  borderWidth: 0.5,
                  borderColor: modeColors.neutral.blackopacity[10],
                  marginRight: spacing.md,
                },
              ]}
            >
              <View
                style={[
                  styles.iconCircle,
                  {
                    backgroundColor: modeColors.neutral.blackopacity[10],
                  },
                ]}
              >
                <Icon
                  name="download"
                  size={24}
                  color={modeColors.neutral.text.primary}
                />
              </View>

              <Text
                style={[
                  typography.bodyMediumRegular,
                  { color: modeColors.neutral.text.normal },
                ]}
              >
                Version
              </Text>

              <Text
                style={[
                  typography.h3SemiBold,
                  {
                    color: modeColors.neutral.text.primary,
                    marginTop: spacing.sm,
                  },
                ]}
              >
                v{appVersion}
              </Text>
            </View>

            <View
              style={[
                styles.infoCard,
                {
                  backgroundColor: 'transparent',
                  borderWidth: 0.5,
                  borderColor: modeColors.neutral.blackopacity[10],
                },
              ]}
            >
              <View style={styles.biometricsHeader}>
                <View
                  style={[
                    styles.iconCircle,
                    {
                      backgroundColor: modeColors.neutral.blackopacity[10],
                      borderRadius: 12,
                    },
                  ]}
                >
                  <Icon
                    name={biometricIcon}
                    size={24}
                    color={modeColors.neutral.text.primary}
                  />
                </View>

                <Switch
                  value={isBiometricsEnabled}
                  onValueChange={toggleBiometrics}
                />
              </View>

              <Text
                style={[
                  typography.bodyMediumRegular,
                  { color: modeColors.neutral.text.normal },
                ]}
              >
                Biometrics
              </Text>

              <Text
                style={[
                  typography.h3SemiBold,
                  {
                    color: modeColors.neutral.text.primary,
                    marginTop: spacing.sm,
                  },
                ]}
              >
                {isBiometricsEnabled ? 'On' : 'Off'}
              </Text>
            </View>
          </View>

          {/* Menu Items */}
          <View
            style={[
              styles.menuItemCard,
              {
                borderRadius: 20,
              },
            ]}
          >
            {PROFILE_MENU_ITEMS.map((item, index) => {
              const isLast = index === PROFILE_MENU_ITEMS.length - 1;
              return (
                <TouchableOpacity
                  key={item.route}
                  style={[
                    styles.menuItem,
                    !isLast && {
                      borderBottomWidth: 0.5,
                      borderBottomColor: modeColors.neutral.blackopacity[10],
                    },
                  ]}
                  onPress={() =>
                    router.push(item.route as Parameters<typeof router.push>[0])
                  }
                >
                  <View
                    style={[
                      styles.menuIconCircle,
                      {
                        backgroundColor: modeColors.neutral.blackopacity[5],
                        borderRadius: 50,
                      },
                    ]}
                  >
                    <Icon
                      name={item.icon}
                      size={20}
                      color={modeColors.neutral.icon.primary}
                    />
                  </View>

                  <View style={{ flex: 1, marginLeft: spacing.lg }}>
                    <Text
                      style={[
                        typography.bodyMediumSemiBold,
                        { color: modeColors.neutral.text.primary },
                      ]}
                    >
                      {item.title}
                    </Text>
                    <Text
                      style={[
                        typography.labelSmallMedium,
                        { color: modeColors.neutral.text.normal },
                      ]}
                    >
                      {item.description}
                    </Text>
                  </View>

                  <Icon
                    name="chevron-right"
                    size={24}
                    color={modeColors.neutral.icon.normal}
                  />
                </TouchableOpacity>
              );
            })}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  header: {
    position: 'absolute',
    left: 0,
    right: 0,
    zIndex: 10,
  },

  headerContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.sm,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },

  avatarContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    overflow: 'hidden',
  },

  avatar: {
    width: '100%',
    height: '100%',
  },

  scrollContent: {
    flexGrow: 1,
    paddingBottom: 100,
    paddingHorizontal: spacing.lg,
  },

  infoCardsRow: {
    flexDirection: 'row',
    marginTop: spacing.xxl,
  },

  infoCard: {
    flex: 1,
    borderRadius: 16,
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.lg,
  },

  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },

  biometricsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  menuItemCard: {
    marginTop: spacing.xl,
    borderRadius: 20,
  },

  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.lg,
    borderRadius: 20,
  },
  menuIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 50,
    paddingHorizontal: 10,
    paddingVertical: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
