/**
 * Validation helpers for complete-setup flow.
 */

export function validatePin(pin: string): string | undefined {
  if (!pin || pin.length !== 4) {
    return 'PIN must be 4 digits';
  }
  if (!/^\d{4}$/.test(pin)) {
    return 'PIN must contain only numbers';
  }
  return undefined;
}

export function comparePins(pin: string, confirmPin: string): boolean {
  return pin === confirmPin && pin.length === 4;
}

export function validateAccountNumber(
  accountNumber: string
): string | undefined {
  if (!accountNumber || accountNumber.length === 0) {
    return 'Account number is required';
  }
  if (accountNumber.length !== 10) {
    return 'Account number must be 10 digits';
  }
  if (!/^\d{10}$/.test(accountNumber)) {
    return 'Account number must contain only numbers';
  }
  return undefined;
}
