import assert from 'node:assert/strict';
import { test } from 'node:test';
import { priceText } from './planPrice.ts';

test('a plan price reads from cents in the page\'s language', () => {
  assert.equal(priceText({ amount: 2000, currency: 'USD' }, 'en'), '$20.00');
  assert.equal(priceText({ amount: 500, currency: 'USD' }, 'fr').replace(/\s/g, ' '), '5,00 $US');
  assert.equal(priceText({ amount: 500, currency: 'JPY' }, 'en'), '¥500');
});

test('a plan price reads its amount in the minor unit of ISO 4217, also where the page shows no decimals', () => {
  // Rp 300.000 is 30,000,000 sen: ISO 4217 and Stripe give IDR two decimals, while Intl shows it with none.
  assert.equal(priceText({ amount: 30000000, currency: 'IDR' }, 'en').replace(/\s/g, ' '), 'IDR 300,000');
  // 20 Iraqi dinars is 20,000 fils: three decimals in ISO 4217, none in Intl.
  assert.equal(priceText({ amount: 20000, currency: 'IQD' }, 'en').replace(/\s/g, ' '), 'IQD 20');
  assert.equal(priceText({ amount: 20000, currency: 'KWD' }, 'en').replace(/\s/g, ' '), 'KWD 20.000');
  // Stripe charges MGA in whole ariary, though ISO 4217 gives it two decimals.
  assert.equal(priceText({ amount: 50000, currency: 'MGA' }, 'en').replace(/\s/g, ' '), 'MGA 50,000');
});

test('a currency code in lower case, as Stripe writes it, reads the same minor unit', () => {
  assert.equal(priceText({ amount: 500, currency: 'jpy' }, 'en'), '¥500');
  assert.equal(priceText({ amount: 30000000, currency: 'idr' }, 'en').replace(/\s/g, ' '), 'IDR 300,000');
});
