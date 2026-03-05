export interface Crypto {
  id: string;
  name: string;
  symbol: string;
  networks: CryptoNetwork[];
}

export interface CryptoNetwork {
  id: string;
  label: string;
}

export interface DepositDetails {
  crypto: Crypto;
  network: CryptoNetwork;
  walletAddress: string;
  minimumDeposit: number;
  rate: number;
}
