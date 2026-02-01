export function isExpiryAtLeastMonths(expiry: Date, months = 6) {
  const now = new Date();
  const min = new Date();
  min.setMonth(now.getMonth() + months);
  return expiry >= min;
}
