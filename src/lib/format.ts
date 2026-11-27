/** Change this one value to switch the whole site's currency symbol. */
export const CURRENCY = "₱";

const number = new Intl.NumberFormat("en-US");

export const formatPrice = (amount: number) => `${CURRENCY}${number.format(amount)}`;

/** 308000 → "308K", 1500 → "1.5K", 860 → "860". */
export function formatCount(n: number) {
  if (n >= 1_000_000) return `${+(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${+(n / 1_000).toFixed(1)}K`;
  return String(n);
}
