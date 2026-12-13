// A plan's monthly price in the page's language, read from the currency's smallest unit as TensorPass
// sends it, such as 2000 cents for US$20.

import type { PlanPrice } from '@tensorpass/aiconnect';

// The minor unit of each currency whose ISO 4217 exponent is not 2, and MGA in whole ariary as Stripe charges it.
// Intl's digits only say how a price is shown, and they drop the decimals of IDR, COP, HUF, PKR and others.
const MINOR_UNIT_DIGITS = new Map<string, number>([
  ...['BIF', 'CLP', 'DJF', 'GNF', 'ISK', 'JPY', 'KMF', 'KRW', 'MGA', 'PYG', 'RWF', 'UGX', 'UYI', 'VND', 'VUV', 'XAF',
    'XOF', 'XPF'].map((code) => [code, 0] as const),
  ...['BHD', 'IQD', 'JOD', 'KWD', 'LYD', 'OMR', 'TND'].map((code) => [code, 3] as const),
  ...['CLF', 'UYW'].map((code) => [code, 4] as const),
]);

export function priceText(price: PlanPrice, locale: string): string {
  const format = new Intl.NumberFormat(locale, { style: 'currency', currency: price.currency });
  const digits = MINOR_UNIT_DIGITS.get(price.currency.toUpperCase()) ?? 2;
  return format.format(price.amount / 10 ** digits);
}
