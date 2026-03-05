import * as Clipboard from 'expo-clipboard';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useMemo, useState } from 'react';
import {
  Image,
  Platform,
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  View as RNView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  type DepositDetails,
  fetchDepositDetails,
  MOCK_CRYPTOS,
} from '@/api/crypto';
import ScreenContainer from '@/components/layout/container';
import {
  AlertBanner,
  FocusAwareStatusBar,
  Icon,
  Text,
  View,
} from '@/components/ui';
import { useAppTheme } from '@/hooks/use-app-theme';
import { typography } from '@/lib';

type FiatCurrency = 'NGN' | 'ZAR' | 'GHS';

const COIN_IMAGES: Record<string, any> = {
  BTC: require('../../../assets/images/coin/bitcoin-btc-coin.webp'),
  ETH: require('../../../assets/images/coin/ethereum-eth-coin.webp'),
  SOL: require('../../../assets/images/coin/solana-sol-coin.webp'),
  USDT: require('../../../assets/images/coin/tether-usdt-coin.webp'),
  TRX: require('../../../assets/images/coin/tron-trx-coin.webp'),
  USDC: require('../../../assets/images/coin/usdc-coin.webp'),
  BNB: require('../../../assets/images/coin/binance-smart-chain-bnb.png'),
};

const FIAT_INFO: Record<
  FiatCurrency,
  { code: string; name: string; flag: any; symbol: string }
> = {
  NGN: {
    code: 'NGN',
    name: 'Naira',
    symbol: 'N',
    flag: require('../../../assets/images/flag-nigeria.png'),
  },
  ZAR: {
    code: 'ZAR',
    name: 'Rand',
    symbol: 'R',
    flag: require('../../../assets/images/flag-south-africa.png'),
  },
  GHS: {
    code: 'GHS',
    name: 'Cedi',
    symbol: 'GH₵',
    flag: require('../../../assets/images/flag-ghana.png'),
  },
};

const USD_TO_FIAT: Record<FiatCurrency, number> = {
  NGN: 1620.5,
  ZAR: 18.6,
  GHS: 15.2,
};

const getParam = (value?: string | string[], fallback = '') =>
  Array.isArray(value) ? (value[0] ?? fallback) : (value ?? fallback);

const formatNumber = (value: number, maxFractionDigits = 2) =>
  value.toLocaleString(undefined, {
    minimumFractionDigits: 0,
    maximumFractionDigits: maxFractionDigits,
  });

export default function SellCryptoDetails() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { modeColors } = useAppTheme();

  const params = useLocalSearchParams<{
    cryptoId?: string;
    networkId?: string;
    amount?: string;
    receiveAmount?: string;
    fiat?: FiatCurrency;
    rate?: string;
  }>();

  const cryptoId = getParam(params.cryptoId, 'usdt');
  const networkId = getParam(params.networkId, 'trc20');
  const payAmount = Number(getParam(params.amount, '0')) || 0;
  const receiveAmount = Number(getParam(params.receiveAmount, '0')) || 0;
  const fiat = (getParam(params.fiat, 'NGN') as FiatCurrency) || 'NGN';
  const passedRate = Number(getParam(params.rate, '0')) || 0;
  const fiatInfo = FIAT_INFO[fiat] ?? FIAT_INFO.NGN;

  const fallbackCrypto =
    MOCK_CRYPTOS.find((item) => item.id === cryptoId) ?? MOCK_CRYPTOS[0];
  const fallbackSymbol = fallbackCrypto?.symbol ?? 'USDT';
  const fallbackNetwork =
    fallbackCrypto?.networks.find((item) => item.id === networkId) ??
    fallbackCrypto?.networks[0];

  const [details, setDetails] = useState<DepositDetails | null>(null);
  const [walletAddress, setWalletAddress] = useState(
    'TV75Xyx3oknA3NVS9w5ZTNVPCGsKS35CCF'
  );

  useEffect(() => {
    let mounted = true;

    const loadDetails = async () => {
      try {
        const result = await fetchDepositDetails(cryptoId, networkId);
        if (!mounted) return;
        setDetails(result);
        setWalletAddress(result.walletAddress);
      } catch {
        if (!mounted) return;
        setDetails(null);
      }
    };

    loadDetails();
    return () => {
      mounted = false;
    };
  }, [cryptoId, networkId]);

  const symbol = details?.crypto.symbol ?? fallbackSymbol;
  const cryptoName = details?.crypto.name ?? fallbackCrypto?.name ?? 'Crypto';
  const networkLabel = details?.network.label ?? fallbackNetwork?.label ?? '';
  const coinImage = COIN_IMAGES[symbol] ?? COIN_IMAGES.USDT;

  const effectiveRate = useMemo(() => {
    if (passedRate > 0) return passedRate;
    if (!details) return 0;
    const ngnRate = details.rate;
    if (fiat === 'NGN') return ngnRate;
    return (ngnRate / USD_TO_FIAT.NGN) * USD_TO_FIAT[fiat];
  }, [details, fiat, passedRate]);

  const handleCopy = async () => {
    await Clipboard.setStringAsync(walletAddress);
  };

  const handleShare = async () => {
    await Share.share({
      message: `Send ${symbol} (${networkLabel}) to this wallet address:\n${walletAddress}`,
    });
  };

  return (
    <ScreenContainer edges={['top', 'bottom']}>
      <FocusAwareStatusBar />

      <View
        style={[
          styles.container,
          {
            paddingTop: insets.top - 30,
            backgroundColor: modeColors.neutral.background.white,
          },
        ]}
      >
        <View style={styles.header}>
          <Pressable
            onPress={() => router.back()}
            hitSlop={12}
            style={styles.backButton}
          >
            <Icon name="back" size={26} color={modeColors.primary[500]} />
          </Pressable>
          <Text
            style={[
              typography.h5SemiBold,
              styles.headerTitle,
              {
                color: modeColors.neutral.text.normal,
                fontSize: 16,
              },
            ]}
            numberOfLines={1}
          >
            {cryptoName} Details
          </Text>
          <RNView style={styles.headerSpacer} />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
        >
          <View
            style={[
              styles.heroCard,
              { backgroundColor: modeColors.primary[500] },
            ]}
          >
            <AlertBanner
              message={`Receive only ${symbol} to this address to get equivalent in ${fiatInfo.name}. Other assets may be lost.`}
              variant="warning"
              icon={
                <Image
                  source={require('../../../assets/images/src_assets_icons_information.png')}
                  style={{ width: 24, height: 24 }}
                />
              }
            />

            <View style={styles.heroInfoRow}>
              <View style={styles.assetCol}>
                <Image source={coinImage} style={styles.assetIcon} />
                <View>
                  <Text
                    style={[
                      typography.bodyLargeMedium,
                      {
                        color: modeColors.neutral.text.white,
                        fontSize: 12,
                        marginBottom: -10,
                      },
                    ]}
                  >
                    {symbol}
                  </Text>
                  <Text
                    style={[
                      typography.h5SemiBold,
                      {
                        color: modeColors.neutral.text.white,
                        fontSize: 14,
                      },
                    ]}
                  >
                    {cryptoName}
                  </Text>
                </View>
              </View>

              <Image
                source={require('../../../assets/images/token-swap.png')}
                style={styles.swapTokenIcon}
              />

              <View style={styles.assetCol}>
                <Image source={fiatInfo.flag} style={styles.assetIcon} />
                <View>
                  <Text
                    style={[
                      typography.bodyLargeMedium,
                      {
                        color: modeColors.neutral.text.white,
                        fontSize: 12,
                        marginBottom: -10,
                      },
                    ]}
                  >
                    {fiatInfo.code}
                  </Text>
                  <Text
                    style={[
                      typography.h5SemiBold,
                      {
                        color: modeColors.neutral.text.white,
                        fontSize: 14,
                      },
                    ]}
                  >
                    {fiatInfo.name}
                  </Text>
                </View>
              </View>
            </View>
          </View>

          <AlertBanner
            message="Do not send below $5. Every crypto received is charged a 1.5%
              transaction fee."
            variant="error"
            icon={<Icon name="mega-line" size={22} color="#c0392b" />}
          />

          <View
            style={[
              styles.qrWrap,
              { backgroundColor: modeColors.neutral.background.normal },
            ]}
          >
            <View style={styles.mockQr}>
              <Text style={[typography.h3SemiBold, { color: '#111111' }]}>
                QR
              </Text>
              <Text
                style={[typography.bodyMediumRegular, { color: '#464646' }]}
              >
                MOCK CODE
              </Text>
            </View>
            <Text
              style={[
                typography.bodySmallSemiBold,
                styles.walletAddress,
                { color: modeColors.neutral.text.subdued },
              ]}
              numberOfLines={2}
            >
              {walletAddress}
            </Text>
          </View>

          <View style={styles.actionsRow}>
            <Pressable
              onPress={handleCopy}
              style={[
                styles.actionBtn,
                { backgroundColor: '#CFFBFF', borderColor: '#B1EFF4' },
              ]}
            >
              <Icon name="copy-duo" size={22} color={modeColors.primary[500]} />
            </Pressable>
            <Pressable
              onPress={handleShare}
              style={[
                styles.actionBtn,
                {
                  backgroundColor: modeColors.neutral.background.normal,
                  borderColor: modeColors.neutral.border.normal,
                },
              ]}
            >
              <Icon
                name={Platform.OS === 'ios' ? 'share-ios' : 'share-android'}
                size={30}
                color={modeColors.primary[500]}
              />
            </Pressable>
          </View>
          <View style={styles.actionsLabelRow}>
            <Text
              style={[
                typography.bodyMediumSemiBold,
                { color: modeColors.neutral.text.muted },
              ]}
            >
              Copy
            </Text>
            <Text
              style={[
                typography.bodyMediumSemiBold,
                { color: modeColors.neutral.text.muted },
              ]}
            >
              Share
            </Text>
          </View>
        </ScrollView>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 8,
  },
  backButton: {
    width: 36,
    height: 36,
    justifyContent: 'center',
  },
  headerTitle: {
    textAlign: 'center',
    flex: 1,
  },
  headerSpacer: {
    width: 36,
    height: 36,
  },
  content: {
    paddingHorizontal: 18,
    paddingBottom: 28,
  },
  heroCard: {
    borderRadius: 16,
    padding: 14,
    marginTop: 12,
  },
  heroWarn: {
    backgroundColor: '#F5F0DF',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  heroInfoRow: {
    marginTop: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  assetCol: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    maxWidth: '36%',
  },
  assetIcon: {
    width: 30,
    height: 30,
  },
  swapTokenIcon: {
    width: 42,
    height: 42,
  },
  warningCard: {
    marginTop: 16,
    borderRadius: 12,
    backgroundColor: '#FFE7EA',
    borderColor: '#FFCED5',
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  qrWrap: {
    marginTop: 16,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 16,
    alignItems: 'center',
  },
  mockQr: {
    width: 260,
    height: 260,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#111111',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  walletAddress: {
    marginTop: 26,
    marginBottom: 6,
    textAlign: 'center',
  },
  actionsRow: {
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 70,
  },
  actionBtn: {
    width: 55,
    height: 55,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  actionsLabelRow: {
    marginTop: 8,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 88,
  },
  infoCard: {
    marginTop: 20,
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  infoRow: {
    marginTop: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
});
