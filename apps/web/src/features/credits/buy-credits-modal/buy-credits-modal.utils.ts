import type { TopupsDetails } from '@repo/types/remote-config';
import type { TopUpStripePrice } from '@repo/types/subscription';
import type { CreditPlan } from './buy-credits-modal.types';

const VARIANT_ORDER: CreditPlan['variant'][] = ['blue', 'pink', 'default'];

const formatTokens = (tokens: number, tag?: string): string =>
  tag
    ? `${tokens.toLocaleString('en-US')} Credits | ${tag}`
    : `${tokens.toLocaleString('en-US')} Credits`;

export const mapStripePriceToCreditPlan = (
  stripePrice: TopUpStripePrice,
  index: number,
  details?: TopupsDetails
): CreditPlan => ({
  id: stripePrice.stripePriceId,
  tokens: stripePrice.tokens.toString(),
  credits: formatTokens(stripePrice.tokens, details?.tag),
  rate: details
    ? `$1 = ${details.perDollarCredits} credits`
    : `$1 = 300 credits`,
  price: `$${stripePrice.price}`,
  originalPrice: details?.originalPrice,
  discountPercent: details?.discountPercent,
  validity: 'Valid forever. Instant activation.',
  features: details?.features ?? [],
  variant: VARIANT_ORDER[index] ?? 'default',
});
