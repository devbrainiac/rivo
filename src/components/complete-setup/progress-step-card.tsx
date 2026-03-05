import React from 'react';
import {
  Image,
  Pressable,
  StyleSheet,
  useColorScheme,
  View,
} from 'react-native';

import { colors, Icon, Text } from '@/components/ui';
import type { IconName } from '@/components/ui/icon';
import { typography } from '@/lib/typography-helpers';

const STATUS_IMAGES = {
  completed: require('../../../assets/images/src_assets_icons_verified.png'),
  failed: require('../../../assets/images/src_assets_icons_failed.png'),
  pending: require('../../../assets/images/src_assets_icons_pending1.png'),
};

interface ProgressStepCardProps {
  icon: IconName;
  title: string;
  description: string;
  status: 'completed' | 'pending' | 'failed';
  isFirst?: boolean;
  isLast?: boolean;
  onPress?: () => void;
  disabled?: boolean;
}

export function ProgressStepCard({
  icon,
  title,
  description,
  status,
  isFirst = false,
  isLast = false,
  onPress,
  disabled = false,
}: ProgressStepCardProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const modeColors = isDark ? colors.dark : colors.light;

  const isCompleted = status === 'completed';
  const isFailed = status === 'failed';

  const connectorColor = isCompleted
    ? modeColors.success[500]
    : modeColors.neutral.border.normal;

  const getStatusIcon = () => {
    const source =
      status === 'completed'
        ? STATUS_IMAGES.completed
        : status === 'failed'
          ? STATUS_IMAGES.failed
          : STATUS_IMAGES.pending;
    return (
      <Image source={source} style={styles.statusImage} resizeMode="contain" />
    );
  };

  return (
    <View style={styles.wrapper}>
      {/* Top Connector */}
      {!isFirst && (
        <View
          style={[styles.topConnector, { backgroundColor: connectorColor }]}
        />
      )}

      {/* Bottom Connector */}
      {!isLast && (
        <View
          style={[styles.bottomConnector, { backgroundColor: connectorColor }]}
        />
      )}

      <Pressable
        style={[
          styles.card,
          {
            backgroundColor: isCompleted
              ? modeColors.neutral.background.disabled
              : 'transparent',
          },
        ]}
        onPress={onPress}
        disabled={disabled}
      >
        <View
          style={[
            styles.iconContainer,
            isCompleted && {
              backgroundColor: modeColors.neutral.background.white,
            },
          ]}
        >
          <Icon
            name={icon}
            size={24}
            color={isCompleted ? modeColors.neutral.icon.disabled : '#136C74'}
          />
        </View>

        <View style={styles.content}>
          <Text
            style={[
              typography.labelMediumSemiBold,
              { color: modeColors.neutral.text.muted },
            ]}
          >
            {title}
          </Text>

          <Text
            style={[
              typography.bodySmallRegular,
              { color: modeColors.neutral.text.subdued },
            ]}
          >
            {description}
          </Text>
        </View>

        <View style={styles.statusContainer}>{getStatusIcon()}</View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'relative',
  },

  topConnector: {
    position: 'absolute',
    left: 35,
    top: 0,
    height: 24,
    width: 2,
  },

  bottomConnector: {
    position: 'absolute',
    left: 35,
    top: 64,
    bottom: -12,
    width: 2,
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },

  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 100,
    backgroundColor: '#DAFCFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  content: {
    flex: 1,
  },

  statusContainer: {
    marginLeft: 12,
  },

  statusImage: {
    width: 24,
    height: 24,
  },
});
