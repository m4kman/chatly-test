import type { PropsWithChildren } from '@repo/types/common';
import type { FC } from 'react';

import { PromptLayout } from '@/layouts/prompt-layout';

const Layout: FC<PropsWithChildren> = ({ children }) => {
  return <PromptLayout>{children}</PromptLayout>;
};

export default Layout;
