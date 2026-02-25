import type { FC } from 'react';
import { SecurePersonIcon } from '@repo/icons/secure-person';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { getCDNUrl } from '@repo/utils/cdn';
import Image from 'next/image';

export const PaymentVendorInfo: FC = () => {
  const { paymentCards } = useRemoteConfigStoreContext(
    (state) => state.subscriptionStandardModalFeatures
  );
  return (
    <div className="flex w-full flex-col gap-1">
      <div className="flex w-full items-center justify-center gap-2">
        <SecurePersonIcon className="size-4" />
        <p className="text-center text-body-xs font-normal text-primary">
          Pay safe &amp; secure
        </p>
      </div>
      <div className="flex w-full items-center justify-center gap-3">
        {paymentCards.map((paymentCard) => (
          <Image
            key={paymentCard}
            src={getCDNUrl(paymentCard)}
            alt="card-vendor"
            width={36}
            height={23}
          />
        ))}
      </div>
    </div>
  );
};
