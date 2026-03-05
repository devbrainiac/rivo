import React from 'react';
import { StyleSheet, useColorScheme } from 'react-native';

import { colors, FocusAwareStatusBar, Text, View } from '@/components/ui';
import { typography } from '@/lib';

export default function Transactions() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const modeColors = isDark ? colors.dark : colors.light;

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: modeColors.neutral.background.white },
      ]}
    >
      <FocusAwareStatusBar />
      <View style={styles.content}>
        <Text
          style={[
            typography.labelLargeSemiBold,
            { color: modeColors.neutral.text.muted },
          ]}
        >
          Transactions
        </Text>

        <View style={styles.filterRow}>
          <View
            style={[
              styles.filterChip,
              styles.filterChipActive,
              { backgroundColor: modeColors.secondary[500] },
            ]}
          >
            <Text
              style={[
                typography.bodySmallSemiBold,
                { color: modeColors.primary[500] },
              ]}
            >
              All
            </Text>
          </View>
          <View
            style={[
              styles.filterChip,
              {
                backgroundColor: modeColors.neutral.background.normal,
                borderColor: modeColors.neutral.border.normal,
              },
            ]}
          >
            <Text
              style={[
                typography.bodySmallRegular,
                { color: modeColors.neutral.text.normal },
              ]}
            >
              Income
            </Text>
          </View>
          <View
            style={[
              styles.filterChip,
              {
                backgroundColor: modeColors.neutral.background.normal,
                borderColor: modeColors.neutral.border.normal,
              },
            ]}
          >
            <Text
              style={[
                typography.bodySmallRegular,
                { color: modeColors.neutral.text.normal },
              ]}
            >
              Expense
            </Text>
          </View>
        </View>

        <View
          style={[
            styles.emptyState,
            {
              backgroundColor: modeColors.neutral.background.normal,
              borderColor: modeColors.neutral.border.normal,
            },
          ]}
        >
          <Text
            style={[
              typography.bodyMediumSemiBold,
              { color: modeColors.neutral.text.muted },
            ]}
          >
            No transactions yet
          </Text>
          <Text
            style={[
              typography.bodySmallRegular,
              { color: modeColors.neutral.text.subdued, textAlign: 'center' },
            ]}
          >
            Your transaction history will appear here
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 16,
    gap: 16,
  },
  filterRow: {
    flexDirection: 'row',
    gap: 8,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  filterChipActive: {
    borderWidth: 0,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 16,
    borderWidth: 1,
    gap: 8,
    padding: 24,
  },
});
