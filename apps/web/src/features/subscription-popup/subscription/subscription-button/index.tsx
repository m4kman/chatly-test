import type { PropsWithClassName } from '@repo/types/common';
import type { SubscriptionPlanItemLabel } from '@repo/types/subscription';
import type { ButtonVariantProps } from '@repo/ui/button/';
import type { ComponentProps, FC } from 'react';
import { Button } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';

import { WithTooltip } from '@repo/ui/tooltip';
import { Spinner } from '@/components/spinner';

interface SubscriptionButtonProps
  extends PropsWithClassName, ButtonVariantProps {
  handleButtonClick: () => Promise<void>;
  isDisabled: boolean;
  isLoading: boolean;
  btnTextModifier: (btnText: SubscriptionPlanItemLabel) => string;
  hasExistingRevenueCatSubscription: boolean | undefined;
  btnText: SubscriptionPlanItemLabel;
  isOrganizationOwner?: boolean;
  organizationOwnerTooltipProps?: Omit<
    ComponentProps<typeof WithTooltip>,
    'children'
  >;
  organizationOwnerButtonText?: string;
}

export const SubscriptionButton: FC<SubscriptionButtonProps> = ({
  handleButtonClick,
  isDisabled,
  isLoading,
  btnTextModifier,
  btnText,
  hasExistingRevenueCatSubscription,
  shape = 'pill',
  className,
  size = 'lg',
  isOrganizationOwner,
  organizationOwnerTooltipProps,
  organizationOwnerButtonText,
}) => {
  return (
    <WithTooltip
      content={organizationOwnerTooltipProps?.content}
      {...organizationOwnerTooltipProps}
    >
      <Button
        variant="primary"
        shape={shape}
        size={size}
        onClick={handleButtonClick}
        disabled={
          isDisabled ||
          isLoading ||
          hasExistingRevenueCatSubscription ||
          !isOrganizationOwner
        }
        className={cn('w-full', className)}
      >
        {isLoading ? (
          <Spinner className="size-5" />
        ) : !isOrganizationOwner ? (
          organizationOwnerButtonText
        ) : (
          btnTextModifier(btnText)
        )}
      </Button>
    </WithTooltip>
  );
};
