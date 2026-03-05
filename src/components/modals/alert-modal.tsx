import { BlurView } from 'expo-blur';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import {
  Dimensions,
  Image,
  type ImageSourcePropType,
  Pressable,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from 'react-native';
import { Modal } from 'react-native-reanimated-modal';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button, colors } from '@/components/ui';
import { typography } from '@/lib/typography-helpers';

const SUCCESS_ICON = require('../../../assets/images/success_bs_icon.png');
const WARNING_ICON = require('../../../assets/images/warning_bs_icon.png');

export type AlertModalVariant = 'success' | 'error' | 'custom';

export interface AlertModalProps {
  visible: boolean;
  setVisible: (visible: boolean) => void;
  variant?: AlertModalVariant;
  title: string;
  description: string;
  customImage?: ImageSourcePropType | React.ReactNode;
  primaryButton?: React.ReactNode;
  /** Text-based secondary action; shares space 50/50 with primary. */
  secondaryButton?: React.ReactNode;
  /** Icon-only secondary action (fixed square size). Use this OR secondaryButton, not both. */
  iconButton?: React.ReactNode;
  primaryButtonText?: string;
  onPrimaryPress?: () => void;
  secondaryButtonText?: string;
  onSecondaryPress?: () => void;
}

function getVariantIcon(
  variant: AlertModalVariant,
  customImage?: ImageSourcePropType | React.ReactNode
): ImageSourcePropType | React.ReactNode | null {
  if (variant === 'custom' && customImage) return customImage;
  if (variant === 'success') return SUCCESS_ICON;
  if (variant === 'error') return WARNING_ICON;
  return null;
}

const BASE_WIDTH = 375;
const { width: SCREEN_WIDTH } = Dimensions.get('window');

function scale(size: number, factor = 0.5): number {
  const ratio = SCREEN_WIDTH / BASE_WIDTH;
  const scaled = size + (ratio - 1) * size * factor;
  return Math.round(Math.max(size * 0.8, Math.min(size * 1.3, scaled)));
}

/** Fixed height for buttons — must match BUTTON_HEIGHT in your Button component */
const BUTTON_HEIGHT = 56;

export default function AlertModal({
  visible,
  setVisible,
  variant = 'success',
  title,
  description,
  customImage,
  primaryButton,
  secondaryButton,
  iconButton,
  primaryButtonText,
  onPrimaryPress,
  secondaryButtonText,
  onSecondaryPress,
}: AlertModalProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const modeColors = isDark ? colors.dark : colors.light;
  const insets = useSafeAreaInsets();

  const handleClose = () => setVisible(false);

  const handlePrimaryPress = () => {
    onPrimaryPress?.();
    handleClose();
  };

  const handleSecondaryPress = () => {
    onSecondaryPress?.();
    handleClose();
  };

  const accentLight =
    variant === 'success'
      ? modeColors.primary[50]
      : variant === 'error'
        ? modeColors.error[50]
        : modeColors.primary[50];

  const iconSource = getVariantIcon(variant, customImage);

  const hasSecondary = Boolean(
    secondaryButton ||
    iconButton ||
    (secondaryButtonText && (onSecondaryPress ?? true))
  );
  const useIconButtonLayout = Boolean(iconButton && !secondaryButton);

  // ─── Responsive values ───────────────────────────────────────────
  const iconWrapperSize = scale(88);
  const iconImageSize = scale(64);
  const horizontalPadding = scale(24);
  const overlayHPadding = Math.max(16, SCREEN_WIDTH * 0.04);
  const bottomPadding = Math.max(24, insets.bottom + 22);
  const buttonGap = scale(12);
  const isNarrow = SCREEN_WIDTH < 340;

  const renderButtons = () => {
    // ─── Layout 1: iconButton + primary ─────────────────────────────
    // Icon button is a FIXED square (BUTTON_HEIGHT × BUTTON_HEIGHT).
    // Primary button fills the remaining space via flex: 1.
    if (
      useIconButtonLayout &&
      iconButton &&
      (primaryButton ?? primaryButtonText ?? onPrimaryPress)
    ) {
      const primaryContent = primaryButton ?? (
        <Button
          title={primaryButtonText ?? 'OK'}
          onPress={handlePrimaryPress}
          color="primary"
          style={styles.fullWidthButton}
        />
      );

      if (isNarrow) {
        // On very narrow screens, stack vertically
        return (
          <View style={[styles.buttonGroup, { gap: buttonGap }]}>
            {primaryContent}
            <View style={styles.iconButtonSlotCentered}>{iconButton}</View>
          </View>
        );
      }

      return (
        <View
          style={[styles.buttonGroup, styles.buttonRow, { gap: buttonGap }]}
        >
          {/* Primary takes ALL remaining space */}
          <View style={styles.flexFill}>{primaryContent}</View>
          {/* Icon button is a fixed square — no flex, just fixed dimensions */}
          <View style={styles.iconButtonSlotFixed}>{iconButton}</View>
        </View>
      );
    }

    // ─── Layout 2: custom ReactNode buttons (50/50) ─────────────────
    if (primaryButton ?? secondaryButton) {
      const hasBoth = Boolean(secondaryButton && primaryButton);
      return (
        <View
          style={[
            styles.buttonGroup,
            hasBoth && !isNarrow && [styles.buttonRow, { gap: buttonGap }],
            hasBoth && isNarrow && { gap: buttonGap },
          ]}
        >
          {secondaryButton && (
            <View style={hasBoth && !isNarrow ? styles.flexFill : undefined}>
              {secondaryButton}
            </View>
          )}
          {primaryButton && (
            <View style={hasBoth && !isNarrow ? styles.flexFill : undefined}>
              {primaryButton}
            </View>
          )}
        </View>
      );
    }

    // ─── Layout 3: text-based two buttons (50/50) ───────────────────
    if (hasSecondary && secondaryButtonText) {
      return (
        <View
          style={[
            styles.buttonGroup,
            isNarrow
              ? { gap: buttonGap }
              : [styles.buttonRow, { gap: buttonGap }],
          ]}
        >
          <Button
            outline
            title={secondaryButtonText}
            onPress={handleSecondaryPress}
            color="primary"
            style={isNarrow ? styles.fullWidthButton : styles.flexFill}
          />
          <Button
            title={primaryButtonText ?? 'OK'}
            onPress={handlePrimaryPress}
            color="primary"
            style={isNarrow ? styles.fullWidthButton : styles.flexFill}
          />
        </View>
      );
    }

    // ─── Layout 4: single primary button ────────────────────────────
    return (
      <View style={styles.buttonGroup}>
        <Button
          title={primaryButtonText ?? 'OK'}
          onPress={handlePrimaryPress}
          color="primary"
          style={styles.fullWidthButton}
        />
      </View>
    );
  };

  return (
    <Modal
      visible={visible}
      statusBarTranslucent
      style={styles.modalRoot}
      contentContainerStyle={styles.modalContent}
      backdrop={
        <BlurView
          tint="systemThickMaterialDark"
          experimentalBlurMethod="dimezisBlurView"
          intensity={30}
          style={StyleSheet.absoluteFillObject}
        />
      }
      animation={{ type: 'slide', direction: 'down' }}
      onHide={handleClose}
    >
      <StatusBar style={colorScheme === 'light' ? 'dark' : 'light'} animated />
      <Pressable
        style={[
          styles.overlay,
          {
            paddingHorizontal: overlayHPadding,
            paddingBottom: bottomPadding,
          },
        ]}
        onPress={handleClose}
      >
        <Pressable
          style={[
            styles.container,
            {
              backgroundColor: modeColors.neutral.background.primary,
              paddingHorizontal: horizontalPadding,
              paddingBottom: Math.max(24, insets.bottom + 8),
              maxWidth: 500,
              alignSelf: 'center',
              width: '100%',
            },
          ]}
          onPress={(e) => e.stopPropagation()}
        >
          <View
            style={[
              styles.handle,
              { backgroundColor: modeColors.neutral.border.normal },
            ]}
          />

          {iconSource && (
            <View
              style={[
                styles.iconWrapper,
                {
                  backgroundColor: accentLight,
                  width: iconWrapperSize,
                  height: iconWrapperSize,
                  borderRadius: iconWrapperSize / 2,
                },
              ]}
            >
              {React.isValidElement(iconSource) ? (
                iconSource
              ) : (
                <Image
                  source={iconSource as ImageSourcePropType}
                  style={{ width: iconImageSize, height: iconImageSize }}
                  resizeMode="contain"
                />
              )}
            </View>
          )}

          <Text
            style={[
              typography.h4SemiBold,
              styles.title,
              { color: modeColors.neutral.text.muted },
            ]}
            adjustsFontSizeToFit
            numberOfLines={2}
            minimumFontScale={0.8}
          >
            {title}
          </Text>

          <Text
            style={[
              typography.bodyMediumRegular,
              styles.description,
              { color: modeColors.neutral.text.subdued },
            ]}
          >
            {description}
          </Text>

          {(primaryButton ||
            secondaryButton ||
            iconButton ||
            primaryButtonText ||
            (secondaryButtonText && hasSecondary)) &&
            renderButtons()}
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalRoot: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  modalContent: {
    flex: 1,
    width: '100%',
  },
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  container: {
    alignItems: 'center',
    alignSelf: 'stretch',
    paddingTop: 8,
    borderRadius: 24,
  },
  handle: {
    width: 36,
    height: 3,
    borderRadius: 2,
    marginBottom: 24,
  },
  iconWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  title: {
    textAlign: 'center',
    marginBottom: 12,
    paddingHorizontal: 4,
  },
  description: {
    textAlign: 'center',
    marginBottom: 24,
    paddingHorizontal: 8,
  },
  // ─── Button layout styles ──────────────────────────────────────
  buttonGroup: {
    alignSelf: 'stretch',
    width: '100%',
  },
  buttonRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  fullWidthButton: {
    width: '100%',
  },
  /** Takes all remaining horizontal space */
  flexFill: {
    flex: 1,
    minWidth: 0,
  },
  /** Fixed square slot for icon-only button — width matches button height */
  iconButtonSlotFixed: {
    width: BUTTON_HEIGHT,
    height: BUTTON_HEIGHT,
    flexShrink: 0,
  },
  /** Centered slot for narrow/stacked icon button fallback */
  iconButtonSlotCentered: {
    alignSelf: 'center',
  },
});
