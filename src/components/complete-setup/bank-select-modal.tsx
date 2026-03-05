import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, useColorScheme, View } from 'react-native';

import {
  BottomSheetList,
  colors,
  Image,
  Modal,
  SearchBar,
  Text,
  useModal,
} from '@/components/ui';
import { typography } from '@/lib/typography-helpers';

const INITIAL_LOAD_COUNT = 10;

export interface BankOption {
  name: string;
  code: string;
  logo?: string;
  /** Unique identifier - use for keys when present (code can be duplicated) */
  slug?: string;
}

interface BankSelectModalProps {
  visible: boolean;
  banks: BankOption[];
  selectedBank: BankOption | null;
  onSelect: (bank: BankOption) => void;
  onClose: () => void;
}

export function BankSelectModal({
  visible,
  banks,
  selectedBank: _selectedBank,
  onSelect,
  onClose,
}: BankSelectModalProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const modeColors = isDark ? colors.dark : colors.light;
  const { ref, present, dismiss } = useModal();
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (visible) {
      present();
      setSearchQuery('');
    }
  }, [visible, present]);

  const displayedBanks = useMemo(() => {
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      return banks.filter((b) => b.name.toLowerCase().includes(query));
    }
    return banks.slice(0, INITIAL_LOAD_COUNT);
  }, [banks, searchQuery]);

  const handleSelect = useCallback(
    (bank: BankOption) => {
      onSelect(bank);
      dismiss();
      onClose();
    },
    [onSelect, dismiss, onClose]
  );

  const renderHandleComponent = useCallback(
    () => (
      <View style={styles.handleContainer}>
        <View
          style={[
            styles.handle,
            { backgroundColor: isDark ? '#6b7280' : '#9ca3af' },
          ]}
        />
        <View style={styles.headerContent}>
          <Text
            style={[
              typography.h5Medium,
              { color: modeColors.neutral.text.loud },
            ]}
          >
            Select Bank
          </Text>
        </View>
      </View>
    ),
    [isDark, modeColors.neutral.text.loud]
  );

  const renderItem = useCallback(
    ({ item }: { item: BankOption }) => (
      <Pressable
        style={({ pressed }) => [
          styles.bankItem,
          {
            backgroundColor: pressed
              ? modeColors.neutral.background.hover
              : undefined,
          },
        ]}
        onPress={() => handleSelect(item)}
      >
        <Text
          style={[
            typography.labelMediumRegular,
            styles.bankName,
            { color: modeColors.neutral.text.muted },
          ]}
        >
          {item.name}
        </Text>
        <Image
          source={{ uri: item.logo }}
          style={styles.bankLogo}
          contentFit="contain"
        />
      </Pressable>
    ),
    [handleSelect, modeColors]
  );

  return (
    <Modal
      ref={ref}
      title=""
      snapPoints={['70%']}
      onDismiss={onClose}
      handleComponent={renderHandleComponent}
      backgroundStyle={{
        backgroundColor: modeColors.neutral.background.white,
      }}
    >
      <View style={styles.content}>
        <View style={styles.searchWrapper}>
          <SearchBar
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search"
            variant="inset"
          />
        </View>

        <BottomSheetList>
          {displayedBanks.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Text
                style={[
                  typography.bodyMediumRegular,
                  { color: modeColors.neutral.text.subdued },
                ]}
              >
                No banks found
              </Text>
            </View>
          ) : (
            displayedBanks.map((item, index) => (
              <React.Fragment key={item.slug ?? `${item.code}-${index}`}>
                {renderItem({ item })}
              </React.Fragment>
            ))
          )}
        </BottomSheetList>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  handleContainer: {
    paddingTop: 8,
    paddingBottom: 0,
  },
  handle: {
    width: 48,
    height: 4,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 20,
  },
  headerContent: {
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  searchWrapper: {
    marginBottom: 16,
  },
  listContent: {
    paddingBottom: 24,
    width: '100%',
  },
  bankItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 18,
    borderBottomWidth: 0.5,
    borderColor: '#eee',
  },
  bankName: {
    fontSize: 16,
    fontWeight: '500',
  },
  bankLogo: {
    height: 30,
    width: 90,
  },

  emptyContainer: {
    paddingVertical: 48,
    alignItems: 'center',
  },
});
