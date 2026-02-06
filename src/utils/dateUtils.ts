
/**
 * Check if expiration date is at least X months from now
 * @param expirationDate - The expiration date to check
 * @param months - Minimum number of months (default: 6)
 * @returns true if expiration date is at least X months away
 */
export const isExpiryAtLeastMonths = (
  expirationDate: Date,
  months: number = 6
): boolean => {
  const now = new Date();
  const minExpiryDate = new Date(now);
  minExpiryDate.setMonth(minExpiryDate.getMonth() + months);

  return expirationDate >= minExpiryDate;
};

/**
 * Calculate months until expiration
 * @param expirationDate - The expiration date
 * @returns number of months until expiration
 */
export const getMonthsUntilExpiry = (expirationDate: Date): number => {
  const now = new Date();
  const diffTime = expirationDate.getTime() - now.getTime();
  const diffMonths = diffTime / (1000 * 60 * 60 * 24 * 30); // Approximate
  return Math.floor(diffMonths);
};

/**
 * Format date to YYYY-MM-DD
 */
export const formatDate = (date: Date): string => {
  return date.toISOString().split("T")[0];
};