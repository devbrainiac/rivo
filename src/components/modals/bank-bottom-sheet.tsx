import { FlashList } from '@shopify/flash-list';
import React, { memo, useCallback, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Modal,
  Pressable,
  StyleSheet,
  useColorScheme,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, Icon, Text } from '@/components/ui';
import { SearchBar } from '@/components/ui/search-bar'; // adjust import path
import { typography } from '@/lib/typography-helpers';

// ============================================================================
// Types
// ============================================================================

export interface Bank {
  name: string;
  code: string;
  logo: string;
}

interface BankBottomSheetProps {
  visible: boolean;
  onClose: () => void;
  onSelect: (bank: { name: string; code: string }) => void;
  banks: Bank[];
  loading?: boolean;
}

// ============================================================================
// Constants
// ============================================================================

const ITEM_HEIGHT = 30 + 40; // bankLogo height (35) + marginBottom (40)

// ============================================================================
// Memoized List Item (Optimization Step 1)
// ============================================================================

const BankItem = memo(
  ({
    item,
    onPress,
    textColor,
  }: {
    item: Bank;
    onPress: (bank: Bank) => void;
    textColor: string;
  }) => (
    <Pressable onPress={() => onPress(item)}>
      <View style={styles.bankItem}>
        <Text
          style={[
            styles.bankName,
            typography.bodyMediumRegular,
            { color: textColor },
          ]}
          numberOfLines={2}
        >
          {item.name}
        </Text>
        <Image
          source={{ uri: item.logo }}
          style={styles.bankLogo}
          resizeMode="contain"
        />
      </View>
    </Pressable>
  )
);

// ============================================================================
// Memoized Empty State
// ============================================================================

const EmptyState = memo(({ textColor }: { textColor: string }) => (
  <View style={styles.emptyState}>
    <Text
      style={[
        typography.bodyMediumRegular,
        { color: textColor, textAlign: 'center' },
      ]}
    >
      No banks found matching your search.
    </Text>
  </View>
));

// ============================================================================
// BankBottomSheet Component
// ============================================================================

export function BankBottomSheet({
  visible,
  onClose,
  onSelect,
  banks,
  loading = false,
}: BankBottomSheetProps) {
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const modeColors = isDark ? colors.dark : colors.light;

  const [searchQuery, setSearchQuery] = useState('');

  // ---- Filtered data (memoized to avoid recomputing on every render) ----
  const filteredBanks = useMemo(() => {
    if (!searchQuery.trim()) return banks;
    const query = searchQuery.toLowerCase().trim();
    return banks.filter((bank) => bank.name.toLowerCase().includes(query));
  }, [banks, searchQuery]);

  // ---- Stable keyExtractor using unique bank code (Optimization Step 2) ----
  const keyExtractor = useCallback((item: Bank) => item.code, []);

  // ---- Memoized renderItem with useCallback (Optimization Step 1) ----
  const renderItem = useCallback(
    ({ item }: { item: Bank }) => (
      <BankItem
        item={item}
        onPress={onSelect}
        textColor={modeColors.neutral.text.muted}
      />
    ),
    [onSelect, modeColors.neutral.text.muted]
  );

  // ---- Memoized empty component ----
  const renderEmpty = useCallback(
    () => <EmptyState textColor={modeColors.neutral.text.subdued} />,
    [modeColors.neutral.text.subdued]
  );

  // ---- Reset search on close ----
  const handleClose = useCallback(() => {
    setSearchQuery('');
    onClose();
  }, [onClose]);

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      statusBarTranslucent
      onRequestClose={handleClose}
    >
      <View style={styles.overlay}>
        {/* Backdrop */}
        <Pressable style={styles.backdrop} onPress={handleClose} />

        {/* Sheet */}
        <View
          style={[
            styles.sheet,
            {
              backgroundColor: modeColors.neutral.background.white,
              paddingBottom: insets.bottom + 16,
            },
          ]}
        >
          {/* Handle */}
          <View style={styles.handleRow}>
            <View
              style={[
                styles.handle,
                { backgroundColor: modeColors.neutral.border.normal },
              ]}
            />
          </View>

          {/* Header */}
          <View
            style={[
              styles.sheetHeader,
              { borderBottomColor: modeColors.neutral.border.normal },
            ]}
          >
            <Text
              style={[
                typography.h5Medium,
                { color: modeColors.neutral.text.primary },
              ]}
            >
              Select Bank
            </Text>
            <Pressable onPress={handleClose} hitSlop={12}>
              <Icon name="x-close" size={22} color={modeColors.primary[500]} />
            </Pressable>
          </View>

          {/* Search */}
          <View style={styles.searchWrapper}>
            <SearchBar
              variant="inset"
              placeholder="Search banks"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>

          {/* Bank List */}
          {loading ? (
            <View style={styles.loaderContainer}>
              <ActivityIndicator size="large" color={modeColors.primary[500]} />
            </View>
          ) : (
            <FlashList
              data={filteredBanks}
              keyExtractor={keyExtractor}
              renderItem={renderItem}
              estimatedItemSize={ITEM_HEIGHT} // FlashList uses this instead of getItemLayout
              contentContainerStyle={styles.listContent}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
              ListEmptyComponent={renderEmpty}
            />
          )}
        </View>
      </View>
    </Modal>
  );
}

// ============================================================================
// Styles
// ============================================================================

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
  },
  sheet: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '90%',
    minHeight: '87%',
  },
  handleRow: {
    alignItems: 'center',
    paddingTop: 10,
    paddingBottom: 4,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
  },
  sheetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 0.8,
  },
  searchWrapper: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 16,
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyState: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  bankItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 40,
    paddingRight: 0, // ensure no extra right push
  },
  bankName: {
    flex: 1,
    marginRight: 12,
  },
  bankLogo: {
    height: 30,
    width: 80,
    resizeMode: 'contain',
  },
});
