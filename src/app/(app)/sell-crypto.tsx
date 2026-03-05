import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  FlatList,
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { type Crypto, type CryptoNetwork, MOCK_CRYPTOS } from '@/api/crypto';
import ScreenContainer from '@/components/layout/container';
import FixedPageHeader, {
  DEFAULT_FIXED_PAGE_HEADER_HEIGHT,
} from '@/components/layout/fixed-page-header';
import {
  AlertBanner,
  Button,
  FocusAwareStatusBar,
  Icon,
  Loader,
  Text,
  View,
} from '@/components/ui';
import { useAppTheme } from '@/hooks/use-app-theme';
import { typography } from '@/lib';

const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 12,
  xl: 20,
  xxl: 24,
};

type FiatCurrency = 'NGN' | 'ZAR' | 'GHS';

const FIAT_META: Record<
  FiatCurrency,
  { symbol: string; name: string; code: string; flag: any }
> = {
  NGN: {
    symbol: 'N',
    name: 'Naira',
    code: 'NGN',
    flag: require('../../../assets/images/flag-nigeria.png'),
  },
  ZAR: {
    symbol: 'R',
    name: 'Rand',
    code: 'ZAR',
    flag: require('../../../assets/images/flag-south-africa.png'),
  },
  GHS: {
    symbol: 'GH₵',
    name: 'Cedi',
    code: 'GHS',
    flag: require('../../../assets/images/flag-ghana.png'),
  },
};

const USD_TO_FIAT: Record<FiatCurrency, number> = {
  NGN: 1620.5,
  ZAR: 18.6,
  GHS: 15.2,
};

const CRYPTO_USD_PRICE: Record<string, number> = {
  BTC: 96_000,
  ETH: 4_900,
  SOL: 210,
  USDT: 1,
  TRX: 0.24,
  USDC: 1,
  BNB: 640,
};

const COIN_IMAGES: Record<string, any> = {
  BTC: require('../../../assets/images/coin/bitcoin-btc-coin.webp'),
  ETH: require('../../../assets/images/coin/ethereum-eth-coin.webp'),
  SOL: require('../../../assets/images/coin/solana-sol-coin.webp'),
  USDT: require('../../../assets/images/coin/tether-usdt-coin.webp'),
  TRX: require('../../../assets/images/coin/tron-trx-coin.webp'),
  USDC: require('../../../assets/images/coin/usdc-coin.webp'),
  BNB: require('../../../assets/images/coin/binance-smart-chain-bnb.png'),
};

const DEFAULT_CRYPTO_ID = 'usdt';
const DEFAULT_NETWORK_ID = 'trc20';

const getSessionFiatCurrency = (): FiatCurrency => {
  // TODO: Replace with actual user/session fiat currency from your auth/profile store.
  return 'NGN';
};

const formatNumber = (value: number, maxFractionDigits = 8) =>
  value.toLocaleString(undefined, {
    minimumFractionDigits: 0,
    maximumFractionDigits: maxFractionDigits,
  });

const getNumericInput = (value: string) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
};

type SelectorStep = 'crypto' | 'network';

export default function SellCrypto() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { modeColors } = useAppTheme();
  const [headerHeight, setHeaderHeight] = React.useState(
    DEFAULT_FIXED_PAGE_HEADER_HEIGHT
  );

  const sessionFiat = getSessionFiatCurrency();
  const fiatMeta = FIAT_META[sessionFiat];

  const [loading] = useState(false);
  const [cryptos] = useState<Crypto[]>(MOCK_CRYPTOS);
  const [payAmount, setPayAmount] = useState('0.5');
  const [selectorVisible, setSelectorVisible] = useState(false);
  const [selectorStep, setSelectorStep] = useState<SelectorStep>('crypto');

  const [selectedCryptoId, setSelectedCryptoId] = useState(DEFAULT_CRYPTO_ID);
  const [selectedNetworkId, setSelectedNetworkId] =
    useState(DEFAULT_NETWORK_ID);

  const [draftCryptoId, setDraftCryptoId] = useState(DEFAULT_CRYPTO_ID);
  const [draftNetworkId, setDraftNetworkId] = useState(DEFAULT_NETWORK_ID);

  const selectedCrypto =
    cryptos.find((item) => item.id === selectedCryptoId) ?? cryptos[0];
  const selectedNetwork =
    selectedCrypto?.networks.find((item) => item.id === selectedNetworkId) ??
    selectedCrypto?.networks[0];

  const selectedSymbol = selectedCrypto?.symbol ?? 'USDT';
  const selectedCoinImage = COIN_IMAGES[selectedSymbol] ?? COIN_IMAGES.USDT;

  const amount = getNumericInput(payAmount);
  const cryptoUsdPrice = CRYPTO_USD_PRICE[selectedSymbol] ?? 1;
  const fiatRate = cryptoUsdPrice * USD_TO_FIAT[sessionFiat];
  const receiveAmount = amount * fiatRate;

  const openSelector = () => {
    setDraftCryptoId(selectedCryptoId);
    setDraftNetworkId(selectedNetworkId);
    setSelectorVisible(true);
  };

  const draftCrypto = cryptos.find((item) => item.id === draftCryptoId);
  const draftNetworks = draftCrypto?.networks ?? [];

  const handlePickCrypto = (crypto: Crypto) => {
    setDraftCryptoId(crypto.id);
    setDraftNetworkId(crypto.networks[0]?.id ?? '');
    setSelectorStep('network');
  };

  const handlePickNetwork = (network: CryptoNetwork) => {
    setSelectedCryptoId(draftCryptoId);
    setSelectedNetworkId(network.id);
    setDraftNetworkId(network.id);
    setSelectorVisible(false);
    setSelectorStep('crypto');
  };

  const handleAmountChange = (value: string) => {
    const cleaned = value.replace(/[^0-9.]/g, '');
    const parts = cleaned.split('.');
    if (parts.length > 2) return;
    setPayAmount(cleaned);
  };

  const handleConvert = () => {
    if (!selectedCrypto || !selectedNetwork) return;

    router.push({
      pathname: '/sell-crypto-details',
      params: {
        cryptoId: selectedCrypto.id,
        networkId: selectedNetwork.id,
        amount: payAmount || '0',
        receiveAmount: receiveAmount.toFixed(2),
        fiat: sessionFiat,
        rate: fiatRate.toFixed(2),
      },
    } as Parameters<typeof router.push>[0]);
  };

  const closeSelector = () => {
    setSelectorVisible(false);
    setSelectorStep('crypto');
  };

  return (
    <ScreenContainer edges={['top', 'bottom']}>
      <FocusAwareStatusBar />
      <Loader visible={loading} />

      <FixedPageHeader
        onHeightChange={setHeaderHeight}
        horizontalPadding={spacing.xl}
        topInsetOffset={spacing.xxl}
        leftItem={
          <Pressable
            onPress={() => router.back()}
            style={[
              styles.backButton,
              { backgroundColor: modeColors.neutral.blackopacity[5] },
            ]}
            hitSlop={12}
            accessibilityLabel="Go back"
          >
            <Icon
              name="back"
              size={24}
              color={modeColors.neutral.icon.normal}
            />
          </Pressable>
        }
        rightItem={
          <Pressable
            style={[
              styles.liveChatButton,
              { backgroundColor: modeColors.neutral.blackopacity[5] },
            ]}
          >
            <Icon
              name="chat-square-call"
              size={20}
              color={modeColors.neutral.icon.normal}
            />
            <Text
              style={[
                typography.bodyMediumSemiBold,
                {
                  color: modeColors.neutral.text.normal,
                  marginLeft: spacing.sm,
                },
              ]}
            >
              Live Chat
            </Text>
          </Pressable>
        }
        title={`Sell ${selectedCrypto?.symbol}`}
        subtitle={`How much ${selectedCrypto?.symbol} would you like to sell?`}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: headerHeight - 40 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <AlertBanner
          message="Crypto in. Cash out. That's it. Convert for FREE."
          variant="error"
          icon={<Icon name="mega-line" size={22} color="#c0392b" />}
        />

        <View
          style={[
            styles.amountCard,
            {
              borderColor: modeColors.neutral.blackopacity[5],
            },
          ]}
        >
          <Text
            style={[
              typography.bodyMediumMedium,
              { color: modeColors.neutral.text.subdued },
            ]}
          >
            You Pay
          </Text>
          <View style={styles.amountRow}>
            <TextInput
              value={payAmount}
              onChangeText={handleAmountChange}
              keyboardType="decimal-pad"
              placeholder="0.00"
              placeholderTextColor={modeColors.neutral.text.subdued}
              style={[
                styles.amountInput,
                typography.h3SemiBold,
                { color: modeColors.primary[500] },
              ]}
            />

            <Pressable
              onPress={openSelector}
              style={[
                styles.coinPill,
                {
                  borderColor: modeColors.neutral.blackopacity[5],
                  backgroundColor: modeColors.neutral.background.primary,
                },
              ]}
            >
              <Image source={selectedCoinImage} style={styles.coinIcon} />
              <Text
                style={[
                  typography.bodyMediumSemiBold,
                  { color: modeColors.neutral.text.muted },
                ]}
              >
                {selectedSymbol}
              </Text>
              <Icon
                name="chevron-down"
                size={18}
                color={modeColors.neutral.icon.normal}
              />
            </Pressable>
          </View>
        </View>

        <View style={styles.swapIconWrap}>
          <Image
            source={require('../../../assets/images/src_assets_swapping_light.png')}
            style={styles.swapGif}
          />
        </View>

        <View
          style={[
            styles.amountCard,
            {
              marginTop: -8,
              borderColor: modeColors.neutral.blackopacity[5],
            },
          ]}
        >
          <Text
            style={[
              typography.bodyMediumMedium,
              { color: modeColors.neutral.text.subdued },
            ]}
          >
            You Receive
          </Text>
          <View style={styles.amountRow}>
            <Text
              style={[
                typography.h3SemiBold,
                styles.receiveValue,
                { color: modeColors.primary[500] },
              ]}
            >
              {formatNumber(receiveAmount)}
            </Text>

            <View
              style={[
                styles.coinPill,
                {
                  borderColor: modeColors.neutral.border.normal,
                  backgroundColor: modeColors.neutral.background.primary,
                },
              ]}
            >
              <Image source={fiatMeta.flag} style={styles.fiatFlag} />
              <Text
                style={[
                  typography.bodyMediumSemiBold,
                  { color: modeColors.neutral.text.muted },
                ]}
              >
                {fiatMeta.code}
              </Text>
            </View>
          </View>
        </View>

        <View
          style={[
            styles.rateCard,
            {
              borderColor: modeColors.neutral.icon.normal,
              backgroundColor: modeColors.neutral.background.white,
            },
          ]}
        >
          <Text
            style={[
              typography.bodyLargeMedium,
              { color: modeColors.neutral.text.subdued },
            ]}
          >
            1 {selectedSymbol} ={' '}
            <Text
              style={[
                typography.bodyLargeSemiBold,
                { color: modeColors.neutral.text.muted },
              ]}
            >
              {fiatMeta.symbol}
              {formatNumber(fiatRate, 2)} {fiatMeta.code}
            </Text>
          </Text>
        </View>
      </ScrollView>

      {/* Fixed bottom button */}
      <View
        style={[
          styles.bottomBar,
          { paddingBottom: insets.bottom > 0 ? insets.bottom : 16 },
        ]}
      >
        <Button
          title="Convert"
          onPress={handleConvert}
          color="primary"
          style={styles.convertButton}
          textStyle={typography.labelLargeSemiBold}
        />
      </View>

      <Modal
        visible={selectorVisible}
        transparent
        animationType="slide"
        onRequestClose={closeSelector}
      >
        <View style={styles.modalOverlay}>
          <Pressable style={styles.modalBackdrop} onPress={closeSelector} />
          <View
            style={[
              styles.modalSheet,
              { backgroundColor: modeColors.neutral.background.white },
            ]}
          >
            <View style={styles.modalHeader}>
              {selectorStep === 'network' ? (
                <Pressable
                  onPress={() => setSelectorStep('crypto')}
                  style={styles.modalBack}
                  hitSlop={12}
                >
                  <Icon
                    name="arrow-left"
                    size={20}
                    color={modeColors.neutral.icon.loud}
                  />
                </Pressable>
              ) : (
                <View style={styles.modalBackPlaceholder} />
              )}
              <Text
                style={[
                  typography.h5SemiBold,
                  styles.modalTitle,
                  { color: modeColors.neutral.text.muted },
                ]}
              >
                {selectorStep === 'crypto'
                  ? 'Select Cryptocurrency'
                  : `Choose ${draftCrypto?.symbol ?? ''} Network`}
              </Text>
              <Pressable
                onPress={closeSelector}
                style={styles.modalClose}
                hitSlop={12}
              >
                <Icon
                  name="x-close"
                  size={20}
                  color={modeColors.neutral.icon.loud}
                />
              </Pressable>
            </View>

            {selectorStep === 'crypto' ? (
              <FlatList
                data={cryptos}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.cryptoList}
                showsVerticalScrollIndicator={false}
                ItemSeparatorComponent={() => (
                  <View
                    style={[
                      styles.rowSeparator,
                      { backgroundColor: modeColors.neutral.blackopacity[10] },
                    ]}
                  />
                )}
                renderItem={({ item }) => {
                  const optionImage =
                    COIN_IMAGES[item.symbol] ?? COIN_IMAGES.USDT;
                  return (
                    <Pressable
                      onPress={() => handlePickCrypto(item)}
                      style={styles.cryptoRow}
                    >
                      <Image source={optionImage} style={styles.rowIcon} />
                      <View style={styles.rowTextWrap}>
                        <Text
                          style={[
                            typography.bodyLargeSemiBold,
                            { color: modeColors.neutral.text.normal },
                          ]}
                          numberOfLines={1}
                        >
                          {item.name}
                        </Text>
                        <Text
                          style={[
                            typography.bodyLargeRegular,
                            { color: modeColors.neutral.text.subdued },
                          ]}
                          numberOfLines={1}
                        >
                          {item.symbol}
                        </Text>
                      </View>
                    </Pressable>
                  );
                }}
              />
            ) : (
              <View style={styles.networkWrap}>
                <AlertBanner
                  message={`Choose the correct ${draftCrypto?.symbol} network before sending. Wrong network transactions cannot be recovered.`}
                  variant="warning"
                  icon={
                    <Image
                      source={require('../../../assets/images/src_assets_icons_information.png')}
                      style={{ width: 20, height: 20 }}
                    />
                  }
                />

                <ScrollView
                  showsVerticalScrollIndicator={false}
                  contentContainerStyle={styles.networkList}
                >
                  {draftNetworks.map((network) => {
                    const isSelected = draftNetworkId === network.id;
                    return (
                      <Pressable
                        key={network.id}
                        onPress={() => handlePickNetwork(network)}
                        style={[
                          styles.networkCard,
                          {
                            borderColor: isSelected
                              ? modeColors.primary[500]
                              : modeColors.neutral.blackopacity[10],
                            backgroundColor: 'transparent',
                          },
                        ]}
                      >
                        <Text
                          style={[
                            typography.bodyMediumSemiBold,
                            {
                              color: isSelected
                                ? modeColors.primary[500]
                                : modeColors.neutral.text.muted,
                            },
                          ]}
                        >
                          {network.label}
                        </Text>
                      </Pressable>
                    );
                  })}
                </ScrollView>
              </View>
            )}
          </View>
        </View>
      </Modal>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 9999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  liveChatButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 24,
    height: 40,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingVertical: 16,
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  infoBanner: {
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1,
    marginTop: 18,
  },
  amountCard: {
    marginTop: 16,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1,
  },
  amountRow: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  amountInput: {
    flex: 1,
    paddingVertical: 4,
    paddingHorizontal: 0,
  },
  receiveValue: {
    flex: 1,
    paddingVertical: 4,
  },
  coinPill: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    minHeight: 44,
  },
  coinIcon: {
    width: 22,
    height: 22,
    borderRadius: 11,
  },
  fiatFlag: {
    width: 22,
    height: 22,
    borderRadius: 11,
  },
  swapIconWrap: {
    alignItems: 'center',
    zIndex: 20,
    marginTop: -12,
    marginBottom: -12,
  },
  swapGif: {
    width: 54,
    height: 54,
    borderRadius: 16,
  },
  rateCard: {
    marginTop: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderStyle: 'dashed',
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // Fixed bottom button styles
  bottomBar: {
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  convertButton: {
    borderRadius: 40,
    width: '100%',
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  modalBackdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  modalSheet: {
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    paddingHorizontal: 16,
    paddingBottom: 24,
    minHeight: '75%',
  },
  modalHeader: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  modalBack: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalBackPlaceholder: {
    width: 32,
    height: 32,
  },
  modalClose: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalTitle: {
    textAlign: 'center',
    flex: 1,
  },
  cryptoList: {
    paddingBottom: 12,
  },
  cryptoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    gap: 12,
  },
  rowIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  rowTextWrap: {
    flex: 1,
  },
  rowSeparator: {
    height: StyleSheet.hairlineWidth,
    marginLeft: 52,
  },
  networkWrap: {
    marginTop: 10,
  },
  networkWarning: {
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  networkWarningText: {
    flex: 1,
  },
  networkList: {
    marginTop: 14,
    gap: 12,
    paddingBottom: 16,
  },
  networkCard: {
    borderRadius: 12,
    borderWidth: 0.5,
    minHeight: 48,
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
});
