import type { PropsWithChildren } from '@repo/types/common';
import type { FC } from 'react';
import { COOKIE_KEYS } from '@repo/constants/cookie-keys';
import { cookies } from 'next/headers';

import { ChatLayout } from '@/layouts/chat-layout';
import { getMessages } from '@/services/chat';

interface ChatLayoutProps extends PropsWithChildren {
  params: Promise<{ id?: string }>;
}

const Layout: FC<ChatLayoutProps> = async ({ params }) => {
  const { id: chatIdFromParams } = await params;

  if (!chatIdFromParams) return <ChatLayout initialMessages={null} />;

  const cookieStore = await cookies();
  const token =
    cookieStore.get(COOKIE_KEYS.IMPERSONATE_USER_TOKEN)?.value ??
    cookieStore.get(COOKIE_KEYS.TOKEN)?.value;

  const { data } = await getMessages(chatIdFromParams, token);

  return <ChatLayout initialMessages={data.messages} />;
};

export default Layout;
