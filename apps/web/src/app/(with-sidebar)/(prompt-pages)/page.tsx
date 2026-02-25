import type { Metadata } from 'next';
import type { FC } from 'react';

import { AI_CHAT_METADATA } from '@repo/constants/metadata';
import { ChatLayout } from '@/layouts/chat-layout';

export const metadata: Metadata = {
  title: AI_CHAT_METADATA.title,
  description: AI_CHAT_METADATA.description,
  alternates: AI_CHAT_METADATA.alternates,
};

const Page: FC = () => {
  return <ChatLayout initialMessages={null} />;
};

export default Page;
