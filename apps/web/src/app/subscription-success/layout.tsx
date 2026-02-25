import type { PropsWithChildren } from '@repo/types/common';
import type { FC } from 'react';

import { SubscriptionSuccessLayout } from '@/layouts/subscription-success';

const Layout: FC<PropsWithChildren> = ({ children }) => {
  return <SubscriptionSuccessLayout>{children}</SubscriptionSuccessLayout>;
};

export default Layout;
