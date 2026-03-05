import React from 'react';
import {
  type LayoutChangeEvent,
  StyleSheet,
  type TextStyle,
  type ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Text, View } from '@/components/ui';
import { useAppTheme } from '@/hooks/use-app-theme';
import { typography } from '@/lib';

type FixedPageHeaderProps = {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  leftItem?: React.ReactNode;
  rightItem?: React.ReactNode;
  showLeftItem?: boolean;
  showRightItem?: boolean;
  horizontalPadding?: number;
  topInsetOffset?: number;
  titleSectionMarginBottom?: number;
  rowMarginBottom?: number;
  titleStyle?: TextStyle;
  subtitleStyle?: TextStyle;
  /** Style applied to the controls row (back button / live chat).
   *  Pass backgroundColor here to paint only behind the buttons. */
  controlsRowStyle?: ViewStyle;
  titleSectionStyle?: ViewStyle;
  onHeightChange?: (height: number) => void;
};

export const DEFAULT_FIXED_PAGE_HEADER_HEIGHT = 156;

export default function FixedPageHeader({
  title,
  subtitle,
  leftItem,
  rightItem,
  showLeftItem = true,
  showRightItem = true,
  horizontalPadding = 20,
  topInsetOffset = 14,
  titleSectionMarginBottom = 20,
  rowMarginBottom = 24,
  titleStyle,
  subtitleStyle,
  controlsRowStyle,
  titleSectionStyle,
  onHeightChange,
}: FixedPageHeaderProps) {
  const insets = useSafeAreaInsets();
  const { modeColors } = useAppTheme();
  const [controlsRowHeight, setControlsRowHeight] = React.useState(0);

  const handleLayout = (event: LayoutChangeEvent) => {
    onHeightChange?.(event.nativeEvent.layout.height);
  };

  return (
    <View pointerEvents="box-none" style={styles.overlay}>
      <View onLayout={handleLayout} style={styles.headerContent}>
        {/* Controls row — floats above, transparent by default */}
        {(showLeftItem || showRightItem) && (
          <View
            onLayout={(e) => setControlsRowHeight(e.nativeEvent.layout.height)}
            style={[
              styles.row,
              {
                paddingTop: insets.top + 14,
                paddingBottom: insets.bottom,
                paddingHorizontal: horizontalPadding,
                marginBottom: rowMarginBottom,
              },
              controlsRowStyle,
            ]}
          >
            <View style={styles.side}>{showLeftItem ? leftItem : null}</View>
            <View style={[styles.side, styles.sideEnd]}>
              {showRightItem ? rightItem : null}
            </View>
          </View>
        )}

        {/*
         * Title + subtitle — white bg pulled up behind the controls row via
         * negative marginTop, then paddingTop pushes the text back to its
         * natural position. The white bg visually covers the area under the
         * buttons without shifting any content.
         */}
        <View
          style={[
            styles.titleSection,
            {
              paddingHorizontal: horizontalPadding,
              backgroundColor: modeColors.neutral.background.white,
              marginTop: -controlsRowHeight,
              paddingTop: controlsRowHeight,
            },
            titleSectionStyle,
          ]}
        >
          <View style={{ marginBottom: titleSectionMarginBottom }}>
            {typeof title === 'string' ? (
              <Text
                style={[
                  typography.h3SemiBold,
                  { color: modeColors.neutral.text.normal, marginBottom: 8 },
                  titleStyle,
                ]}
              >
                {title}
              </Text>
            ) : (
              title
            )}

            {subtitle &&
              (typeof subtitle === 'string' ? (
                <Text
                  style={[
                    typography.bodyMediumMedium,
                    { color: modeColors.neutral.text.muted },
                    subtitleStyle,
                  ]}
                >
                  {subtitle}
                </Text>
              ) : (
                subtitle
              ))}
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 20,
  },
  headerContent: {
    alignSelf: 'stretch',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    // sits above the title section in z-order
    zIndex: 1,
  },
  side: {
    minHeight: 40,
    justifyContent: 'center',
  },
  sideEnd: {
    alignItems: 'flex-end',
  },
  titleSection: {
    // pulled up behind controls row via dynamic marginTop/paddingTop
  },
});
