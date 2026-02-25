export interface HandleAuthRedirectArgs {
  slug: string;
  redirect?: string;
  isCompleteRedirectUrl?: boolean;
  open?: 'facebook' | 'google' | 'discord';
  email?: string;
}

export interface NavigateToSignInWithStripeRedirectArgs {
  priceId: string;
  quantity: number;
  couponCode?: string;
}
