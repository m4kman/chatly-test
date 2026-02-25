import type { FC, PropsWithChildren } from 'react';

import { ChatFormProvider } from '@/contexts/chat-form-context';

const Layout: FC<PropsWithChildren> = ({ children }) => {
  return <ChatFormProvider>{children}</ChatFormProvider>;
};

export default Layout;
