import type { FC } from 'react';
import type { ClaimDiscountButtonProps } from './claim-discount-button.types';
import { CheckIcon } from '@repo/icons/check';

import { Button } from '@repo/ui/button';

import { Spinner } from '@/components/spinner';
import { useClaimDiscountButton } from './use-claim-discount-button';

export const ClaimDiscountButton: FC<ClaimDiscountButtonProps> = ({
  coupon,
  couponCode,
  handleButtonAnalyticsClick,
  discountPercentage,
}) => {
  const { isCopied, loading, handleButtonClick } = useClaimDiscountButton({
    coupon,
    couponCode,
    handleButtonAnalyticsClick,
    discountPercentage,
  });
  const buttonText = isCopied ? (
    <>
      <CheckIcon className="size-5" />
      Promo code copied
    </>
  ) : (
    'Claim this offer'
  );

  return (
    <Button
      shape="pill"
      size="lg"
      className="w-full gap-2"
      variant="brand"
      onClick={handleButtonClick}
      disabled={loading}
    >
      {loading ? <Spinner className="size-5 text-white" /> : buttonText}
    </Button>
  );
};
