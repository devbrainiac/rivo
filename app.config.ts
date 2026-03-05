import type { ConfigContext, ExpoConfig } from '@expo/config';
import type { AppIconBadgeConfig } from 'app-icon-badge/types';

import { ClientEnv, Env } from './env';

const appIconBadgeConfig: AppIconBadgeConfig = {
  enabled: Env.APP_ENV !== 'production',
  badges: [
    {
      text: Env.APP_ENV,
      type: 'banner',
      color: 'white',
    },
    {
      text: Env.VERSION.toString(),
      type: 'ribbon',
      color: 'white',
    },
  ],
};

export default function appConfig({ config }: ConfigContext): ExpoConfig {
  return {
    ...config,
    name: Env.NAME,
    description: `${Env.NAME} Mobile App`,
    owner: Env.EXPO_ACCOUNT_OWNER,
    scheme: Env.SCHEME,
    slug: 'matx',
    version: Env.VERSION.toString(),
    orientation: 'portrait',
    icon: './assets/icon.png',
    userInterfaceStyle: 'automatic',
    newArchEnabled: true,
    updates: {
      fallbackToCacheTimeout: 0,
    },
    assetBundlePatterns: ['**/*'],
    ios: {
      supportsTablet: true,
      bundleIdentifier: Env.BUNDLE_ID,
      infoPlist: {
        ITSAppUsesNonExemptEncryption: false,
      },
      icon: {
        dark: './assets/images/ios-dark.png',
        light: './assets/images/ios-light.png',
        tinted: './assets/images/ios-tinted.png',
      },
    },
    experiments: {
      typedRoutes: true,
    },
    android: {
      adaptiveIcon: {
        foregroundImage: './assets/adaptive-icon.png',
        backgroundColor: '#A0E9F0',
      },
      package: Env.PACKAGE,
      edgeToEdgeEnabled: true,
    },
    web: {
      favicon: './assets/favicon.png',
      bundler: 'metro',
    },
    plugins: [
      [
        'expo-splash-screen',
        {
          ios: {
            backgroundColor: '#ffffff',
            image: './assets/images/splash-icon.png',
            dark: {
              image: './assets/images/splash-icon-dark.png',
              backgroundColor: '#074146',
            },
            resizeMode: 'contain',
          },
          android: {
            backgroundColor: '#ffffff',
            image: './assets/images/splash-icon.png',
            dark: {
              image: './assets/images/splash-icon-dark.png',
              backgroundColor: '#074146',
            },
            imageWidth: 200,
          },
        },
      ],
      [
        'expo-font',
        {
          fonts: [
            // Inter fonts
            './assets/fonts/Inter.ttf',
            './assets/fonts/InterDisplay-Regular.otf',
            './assets/fonts/InterDisplay-Medium.otf',
            './assets/fonts/InterDisplay-SemiBold.otf',
            './assets/fonts/InterDisplay-Bold.otf',
            './assets/fonts/Inter-Regular.otf',
            './assets/fonts/Inter-Medium.otf',
            './assets/fonts/Inter-SemiBold.otf',
            './assets/fonts/Inter-Bold.otf',
          ],
        },
      ],
      'expo-localization',
      'expo-router',
      ['./plugins/withAndroidEdgeToEdgeNavBar.js'],
      ['app-icon-badge', appIconBadgeConfig],
    ],
    extra: {
      ...ClientEnv,
      eas: {
        projectId: Env.EAS_PROJECT_ID,
      },
    },
  };
}
