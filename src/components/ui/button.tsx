import { useState } from 'react';
import {
  ActivityIndicator,
  Image,
  type ImageSourcePropType,
  Pressable,
  type PressableProps,
  StyleSheet,
  type TextStyle,
  useColorScheme,
  View,
  type ViewStyle,
} from 'react-native';

import { typography } from '@/lib';

import colors from './colors';
import { Text } from './text';

const DISABLED_LOADING_OPACITY = 0.5;

/** Preset color keys */
type PresetColor = 'primary' | 'secondary' | 'tertiary' | 'link';

type ButtonProps = {
  title?: string;
  onPress?: () => void | Promise<void>;
  icon?: React.ReactNode;
  /** Custom React node rendered to the right of title */
  rightIcon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  loading?: boolean;
  loadingText?: string;
  color?: PresetColor | (string & {});
  outline?: boolean;
  disabled?: boolean;
  variant?: 'default' | 'icon-only';
  size?: 'default' | 'compact';
  iconSize?: number;
  backgroundColor?: string;
  textColor?: string;
  style?: ViewStyle;
  textStyle?: TextStyle;
  backgroundImage?: ImageSourcePropType;
  backgroundImageStyle?: ViewStyle;
  borderWidth?: number;
  borderColor?: string;
  borderStyle?: 'solid' | 'dashed' | 'dotted';
  borderRadius?: number;
} & Omit<PressableProps, 'style' | 'children'>;

const BUTTON_HEIGHT = 56;
const BUTTON_HEIGHT_COMPACT = 40;
const BORDER_RADIUS = 16;

function isPresetColor(color: string): color is PresetColor {
  return ['primary', 'secondary', 'tertiary', 'link'].includes(color);
}

export function Button({
  title,
  onPress,
  icon,
  rightIcon,
  iconPosition = 'right',
  loading: controlledLoading,
  loadingText = 'Processing...',
  color = 'primary',
  outline = false,
  disabled = false,
  variant = 'default',
  size = 'default',
  iconSize = 24,
  backgroundColor: customBackgroundColor,
  textColor: customTextColor,
  style: customStyle,
  textStyle: customTextStyle,
  backgroundImage,
  backgroundImageStyle,
  borderWidth: customBorderWidth,
  borderColor: customBorderColor,
  borderStyle: customBorderStyle,
  borderRadius: customBorderRadius,
  ...props
}: ButtonProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const modeColors = isDark ? colors.dark : colors.light;

  const [internalLoading, setInternalLoading] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const loading = controlledLoading ?? internalLoading;

  const isIconOnly = variant === 'icon-only';
  const isPreset = isPresetColor(color);

  const handlePress = async () => {
    if (!onPress || loading || disabled) return;

    try {
      const result = onPress();
      if (result instanceof Promise) {
        setInternalLoading(true);
        await result;
      }
    } finally {
      setInternalLoading(false);
    }
  };

  // ─── Resolve colors ────────────────────────────────────────────
  const backgroundMap: Record<PresetColor, string> = {
    primary: modeColors.primary[500],
    secondary: modeColors.secondary[500],
    tertiary: modeColors.neutral.background.normal,
    link: 'transparent',
  };

  const textColorMap: Record<PresetColor, string> = {
    primary: '#ffffff',
    secondary: modeColors.primary[500],
    tertiary: modeColors.neutral.text.loud,
    link: modeColors.secondary[500],
  };

  const textStyleMap: Record<PresetColor, TextStyle> = {
    primary: typography.labelMediumSemiBold,
    secondary: typography.labelMediumSemiBold,
    tertiary: typography.labelMediumSemiBold,
    link: typography.labelMediumMedium,
  };

  const resolvedBackground =
    customBackgroundColor ?? (isPreset ? backgroundMap[color] : color);

  const resolvedTextColor =
    customTextColor ?? (isPreset ? textColorMap[color] : '#ffffff');

  const resolvedTextStyle = isPreset
    ? textStyleMap[color]
    : typography.labelMediumSemiBold;

  // ─── Border ────────────────────────────────────────────────────
  const resolvedBorderWidth = customBorderWidth ?? (outline ? 1 : 0);

  const resolvedBorderColor =
    customBorderColor ??
    (outline ? modeColors.neutral.border.normal : undefined);

  const resolvedBorderRadius = customBorderRadius ?? BORDER_RADIUS;

  const isDimmed = disabled || loading;
  const height = size === 'compact' ? BUTTON_HEIGHT_COMPACT : BUTTON_HEIGHT;

  const displayIcon = rightIcon ?? icon;
  const displayIconPosition = rightIcon ? 'right' : iconPosition;

  const resolvedOpacity = isDimmed
    ? DISABLED_LOADING_OPACITY
    : isPressed
      ? 0.8
      : 1;

  return (
    <Pressable
      onPress={handlePress}
      onPressIn={() => setIsPressed(true)}
      onPressOut={() => setIsPressed(false)}
      disabled={disabled || loading}
      {...props}
    >
      <View
        style={StyleSheet.flatten([
          {
            flexDirection: 'row',
            backgroundColor: resolvedBackground,
            borderColor: resolvedBorderColor,
            borderWidth: resolvedBorderWidth,
            borderRadius: resolvedBorderRadius,
            height,
            opacity: resolvedOpacity,
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
            position: 'relative',
            paddingHorizontal: isIconOnly ? 0 : size === 'compact' ? 16 : 24,
          },
          customBorderStyle ? { borderStyle: customBorderStyle } : undefined,
          isIconOnly ? { width: height } : undefined,
          customStyle,
        ])}
      >
        {/* Background Image Overlay */}
        {backgroundImage && (
          <Image
            source={backgroundImage}
            style={[
              {
                position: 'absolute',
                width: '100%',
                height: '100%',
                top: 0,
                left: 0,
              },
              backgroundImageStyle,
            ]}
            resizeMode="cover"
          />
        )}

        {/* Button Content */}
        {loading ? (
          <ActivityIndicator color={resolvedTextColor} size="small" />
        ) : isIconOnly ? (
          displayIcon
        ) : (
          <>
            {displayIcon && displayIconPosition === 'left' && (
              <View style={{ marginRight: 10 }}>{displayIcon}</View>
            )}
            {title && (
              <Text
                style={[
                  resolvedTextStyle,
                  { color: resolvedTextColor },
                  customTextStyle,
                ]}
              >
                {title}
              </Text>
            )}
            {displayIcon && displayIconPosition === 'right' && (
              <View style={{ marginLeft: 10 }}>{displayIcon}</View>
            )}
          </>
        )}
      </View>
    </Pressable>
  );
}
