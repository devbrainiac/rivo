import React, { type ReactElement } from 'react';
import {
  StyleSheet,
  Text,
  type TextStyle,
  View,
  type ViewStyle,
} from 'react-native';

import { typography } from '@/lib';

// ─── Types ────────────────────────────────────────────────────────────────────

type AlertVariant = 'error' | 'warning' | 'info' | 'success';

interface AlertBannerProps {
  /** The message to display inside the banner */
  message: string;
  /** Visual variant controlling colour scheme */
  variant?: AlertVariant;
  /**
   * Custom icon element rendered on the left side.
   * Pass any React element – e.g. an <Image />, an SVG icon component,
   * an emoji wrapped in <Text>, or any custom component.
   *
   * @example
   * icon={<Image source={require('./assets/megaphone.png')} style={{ width: 24, height: 24 }} />}
   * icon={<MyCustomSvgIcon width={24} height={24} color="#c0392b" />}
   * icon={<Text style={{ fontSize: 20 }}>📢</Text>}
   */
  icon?: ReactElement;
  /** Extra styles applied to the outer container */
  containerStyle?: ViewStyle;
  /** Extra styles applied to the message text */
  textStyle?: TextStyle;
}

// ─── Theme tokens per variant ─────────────────────────────────────────────────

const VARIANT_TOKENS: Record<
  AlertVariant,
  { background: string; text: string; iconTint: string }
> = {
  error: {
    background: '#fde8e8',
    text: '#c0392b',
    iconTint: '#c0392b',
  },
  warning: {
    background: '#fef3cd',
    text: '#856404',
    iconTint: '#856404',
  },
  info: {
    background: '#dbeafe',
    text: '#1e40af',
    iconTint: '#1e40af',
  },
  success: {
    background: '#d1fae5',
    text: '#065f46',
    iconTint: '#065f46',
  },
};

// ─── Default megaphone icon (matches the design exactly) ─────────────────────

/**
 * A simple SVG-free fallback icon rendered with Unicode.
 * Replace or override via the `icon` prop.
 */
const DefaultMegaphoneIcon: React.FC<{ color: string }> = ({ color }) => (
  <Text style={{ fontSize: 22, lineHeight: 28, color }}>📢</Text>
);

// ─── Component ────────────────────────────────────────────────────────────────

export const AlertBanner: React.FC<AlertBannerProps> = ({
  message,
  variant = 'error',
  icon,
  containerStyle,
  textStyle,
}) => {
  const tokens = VARIANT_TOKENS[variant];

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: tokens.background },
        containerStyle,
      ]}
    >
      {/* Icon area */}
      <View style={styles.iconWrapper}>
        {icon ?? <DefaultMegaphoneIcon color={tokens.iconTint} />}
      </View>

      {/* Message */}
      <Text
        style={[
          styles.message,
          typography.bodySmallMedium,
          { color: tokens.text },
          textStyle,
        ]}
      >
        {message}
      </Text>
    </View>
  );
};

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderRadius: 10,
    paddingVertical: 16,
    paddingHorizontal: 18,
    marginBottom: 10,
    marginTop: 10,
  },
  iconWrapper: {
    marginRight: 12,
    marginTop: 1,
    // Keeps the icon from shrinking on long messages
    flexShrink: 0,
  },
  message: {
    flex: 1,
  },
});

export default AlertBanner;
