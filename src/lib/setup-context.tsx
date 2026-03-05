/**
 * Setup progress state (Zustand + persistence).
 * Mirrors useAuth pattern; frontend-only, no backend calls.
 */

import { create } from 'zustand';

import { getItem, setItem } from './storage';
import { createSelectors } from './utils';

const SETUP_STORAGE_KEY = 'setup_progress';

export type KycStatus = 'not_started' | 'pending' | 'approved' | 'rejected';

export interface TransactionPinStep {
  completed: boolean;
  locked: boolean;
}

export interface BankAccountStep {
  completed: boolean;
  locked: boolean;
}

export interface BankAccountData {
  bankName: string;
  bankCode: string;
  accountNumber: string;
  accountName: string;
}

export interface KycVerificationStep {
  completed: boolean;
  locked: boolean;
  status: KycStatus;
}

export interface SetupProgress {
  transactionPin: TransactionPinStep;
  bankAccount: BankAccountStep;
  kycVerification: KycVerificationStep;
}

type StepKey = keyof SetupProgress;

const defaultProgress: SetupProgress = {
  transactionPin: { completed: false, locked: false },
  bankAccount: { completed: false, locked: false },
  kycVerification: { completed: false, locked: false, status: 'not_started' },
};

interface SetupState {
  setupProgress: SetupProgress;
  completeTransactionPin: (pin: string) => Promise<void>;
  completeBankAccount: (data: BankAccountData) => Promise<void>;
  setKycStatus: (status: KycStatus) => void;
  getNextIncompleteStep: () => StepKey | null;
  hydrate: () => void;
}

const _useSetup = create<SetupState>((set, get) => ({
  setupProgress: defaultProgress,

  completeTransactionPin: async (pin: string) => {
    // In real app would call API; here we just persist
    const next = {
      ...get().setupProgress,
      transactionPin: { completed: true, locked: true },
    };
    set({ setupProgress: next });
    await setItem(SETUP_STORAGE_KEY, next);
  },

  completeBankAccount: async (_data: BankAccountData) => {
    const next = {
      ...get().setupProgress,
      bankAccount: { completed: true, locked: true },
    };
    set({ setupProgress: next });
    await setItem(SETUP_STORAGE_KEY, next);
  },

  setKycStatus: (status: KycStatus) => {
    const next = {
      ...get().setupProgress,
      kycVerification: {
        ...get().setupProgress.kycVerification,
        status,
        completed: status === 'approved',
        locked: status === 'approved',
      },
    };
    setItem(SETUP_STORAGE_KEY, next);
    set({ setupProgress: next });
  },

  getNextIncompleteStep: (): StepKey | null => {
    const { setupProgress } = get();
    if (!setupProgress.transactionPin.completed) return 'transactionPin';
    if (!setupProgress.bankAccount.completed) return 'bankAccount';
    if (!setupProgress.kycVerification.completed) return 'kycVerification';
    return null;
  },

  hydrate: () => {
    try {
      const stored = getItem<SetupProgress>(SETUP_STORAGE_KEY);
      if (stored && typeof stored === 'object') {
        set({
          setupProgress: {
            ...defaultProgress,
            ...stored,
            kycVerification: {
              ...defaultProgress.kycVerification,
              ...(stored.kycVerification ?? {}),
            },
          },
        });
      }
    } catch (e) {
      console.error('Setup hydrate error', e);
    }
  },
}));

export const useSetup = createSelectors(_useSetup);
export const hydrateSetup = () => _useSetup.getState().hydrate();
