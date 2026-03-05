/**
 * Helper functions for complete-setup flow (frontend only).
 * Simulates bank verification; replace with real API when integrating backend.
 */

export interface VerifyBankAccountResult {
  data: {
    account_name: string;
  };
}

export async function verifyBankAccount(
  bankCode: string,
  accountNumber: string
): Promise<VerifyBankAccountResult> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 1200));

  // Mock: return a deterministic name based on account number for demo
  const mockNames: Record<string, string> = {
    '1234567890': 'John Doe',
    '0987654321': 'Jane Smith',
    '5555555555': 'Test User',
  };
  const accountName =
    mockNames[accountNumber] ?? `Account ${accountNumber.slice(-4)}`;

  return {
    data: {
      account_name: accountName,
    },
  };
}
