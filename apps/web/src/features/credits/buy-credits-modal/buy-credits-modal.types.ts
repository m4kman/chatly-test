import type { TopupsDetailsFeatureItem } from '@repo/types/remote-config';

export interface CreditPlan {
  id: string;
  credits: string;
  rate: string;
  price: string;
  originalPrice?: string;
  discountPercent?: string;
  tokens: string;
  validity: string;
  features: TopupsDetailsFeatureItem[];
  variant: 'blue' | 'pink' | 'default';
}
