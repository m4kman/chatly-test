import type { PaymentServerResponse } from '@repo/libs/api-clients/payment-client';
import type { SubscriptionResponse } from '@repo/types/subscription';
import { clientEnv } from '@repo/env/client';

import { HTTPClient } from '@repo/libs/http-client';

const paymentClientWithoutInterceptors = new HTTPClient({
  baseURL: clientEnv.NEXT_PUBLIC_PAYMENT_API_URL,
});

export const getUserSubscription = async ({
  orgId,
  headers,
}: {
  orgId: string;
  headers?: HeadersInit;
}) => {
  const {
    data: { result },
  } = await paymentClientWithoutInterceptors.get<
    PaymentServerResponse<SubscriptionResponse>
  >(
    `/subscription/user`,
    {
      params: {
        orgId,
      },
      headers,
      cache: 'no-cache',
    },
    {
      throwOnError: true,
    }
  );
  return result;
};
