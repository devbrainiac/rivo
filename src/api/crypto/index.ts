import type { Crypto, DepositDetails } from './types';

export type { Crypto, CryptoNetwork, DepositDetails } from './types';

/* -------------------------------------------------------------------------- */
/*                              Mock Data                                     */
/* -------------------------------------------------------------------------- */

export const MOCK_CRYPTOS: Crypto[] = [
  {
    id: 'usdt',
    name: 'USD Tether',
    symbol: 'USDT',
    networks: [
      { id: 'trc20', label: 'Tron (TRC-20)' },
      { id: 'erc20', label: 'Ethereum (ERC-20)' },
      { id: 'bep20', label: 'BNB Smart Chain (BEP-20)' },
      { id: 'sol', label: 'Solana' },
      { id: 'polygon', label: 'Polygon' },
      { id: 'avax', label: 'Avalanche' },
    ],
  },
  {
    id: 'usdc',
    name: 'USD Coin',
    symbol: 'USDC',
    networks: [
      { id: 'erc20', label: 'Ethereum (ERC-20)' },
      { id: 'sol', label: 'Solana' },
      { id: 'bep20', label: 'BNB Smart Chain (BEP-20)' },
      { id: 'polygon', label: 'Polygon' },
      { id: 'avax', label: 'Avalanche' },
      { id: 'arbitrum', label: 'Arbitrum' },
      { id: 'base', label: 'Base' },
    ],
  },
  {
    id: 'bnb',
    name: 'Binance Coin',
    symbol: 'BNB',
    networks: [
      { id: 'bep20', label: 'BNB Smart Chain (BEP-20)' },
      { id: 'bep2', label: 'BNB Beacon Chain (BEP-2)' },
      { id: 'erc20', label: 'Ethereum (ERC-20)' },
    ],
  },
  {
    id: 'btc',
    name: 'Bitcoin',
    symbol: 'BTC',
    networks: [
      { id: 'bitcoin', label: 'Bitcoin Network' },
      { id: 'lightning', label: 'Lightning Network' },
      { id: 'bep20', label: 'BNB Smart Chain (BEP-20)' },
      { id: 'wbtc', label: 'Wrapped BTC (ERC-20)' },
    ],
  },
  {
    id: 'eth',
    name: 'Ethereum',
    symbol: 'ETH',
    networks: [
      { id: 'mainnet', label: 'Ethereum Mainnet' },
      { id: 'arbitrum', label: 'Arbitrum' },
      { id: 'optimism', label: 'Optimism' },
      { id: 'base', label: 'Base' },
      { id: 'polygon', label: 'Polygon' },
      { id: 'bep20', label: 'BNB Smart Chain (BEP-20)' },
    ],
  },
  {
    id: 'sol',
    name: 'Solana',
    symbol: 'SOL',
    networks: [
      { id: 'solana', label: 'Solana Mainnet' },
      { id: 'bep20', label: 'BNB Smart Chain (BEP-20)' },
      { id: 'erc20', label: 'Ethereum (ERC-20)' },
    ],
  },
  {
    id: 'trx',
    name: 'Tron',
    symbol: 'TRX',
    networks: [
      { id: 'trc20', label: 'Tron Network (TRC-20)' },
      { id: 'erc20', label: 'Ethereum (ERC-20)' },
      { id: 'bep20', label: 'BNB Smart Chain (BEP-20)' },
    ],
  },
];

/* -------------------------------------------------------------------------- */
/*                         Mock Wallet Addresses                              */
/* Simulates fetching current logged-in user wallet address per crypto        */
/* Replace with real API call later                                           */
/* -------------------------------------------------------------------------- */

const MOCK_WALLET_ADDRESSES: Record<string, string> = {
  usdt: 'TQn9Y2khEsLJW1ChVWFMSMeRDow5KcbLSE',
  usdc: '0x4Bef76b4a8B3A1e9d8F2c7D5E6A9B0C3F1D2E4A7',
  bnb: 'bnb1grpf0955h0ykzq3ar5nmum7y6gdfl6lxfn46h2',
  btc: 'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh',
  eth: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F',
  sol: '7yTvdnP2qSD1LKgeBvfeLxqT92Dw8FPyAi1gM3NHN3mw',
  trx: 'TLa2f6VPqDgRE67v1736s7bJ8Ray5wYjU7',
};

/* -------------------------------------------------------------------------- */
/*                         Mock NGN Rates per Crypto                          */
/* 1 unit of crypto → NGN — replace with real API call later                 */
/* -------------------------------------------------------------------------- */

const MOCK_NGN_RATES: Record<string, number> = {
  usdt: 1_620.5,
  usdc: 1_618.75,
  bnb: 942_300.0,
  btc: 154_820_000.0,
  eth: 8_245_000.0,
  sol: 248_500.0,
  trx: 378.9,
};

const MOCK_MIN_DEPOSITS: Record<string, number> = {
  usdt: 5.0,
  usdc: 5.0,
  bnb: 0.01,
  btc: 0.0001,
  eth: 0.001,
  sol: 0.05,
  trx: 50.0,
};

/* -------------------------------------------------------------------------- */
/*                              Mock API Calls                                */
/* -------------------------------------------------------------------------- */

/** Simulates fetching available cryptos — replace with real API call later */
export async function fetchCryptos(): Promise<Crypto[]> {
  await new Promise((resolve) => setTimeout(resolve, 1200));
  return MOCK_CRYPTOS;
}

/**
 * Simulates fetching deposit details for the logged-in user's wallet address
 * and current NGN rate for the selected crypto + network.
 * Replace with real API call later.
 */
export async function fetchDepositDetails(
  cryptoId: string,
  networkId: string
): Promise<DepositDetails> {
  await new Promise((resolve) => setTimeout(resolve, 800));
  const crypto = MOCK_CRYPTOS.find((c) => c.id === cryptoId);
  const network = crypto?.networks.find((n) => n.id === networkId);
  if (!crypto || !network) throw new Error('Invalid crypto or network');

  return {
    crypto,
    network,
    walletAddress: MOCK_WALLET_ADDRESSES[cryptoId] ?? 'N/A',
    minimumDeposit: MOCK_MIN_DEPOSITS[cryptoId] ?? 1.0,
    rate: MOCK_NGN_RATES[cryptoId] ?? 0,
  };
}
