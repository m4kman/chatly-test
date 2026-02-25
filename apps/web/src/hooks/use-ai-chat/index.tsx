import { useQuery } from '@tanstack/react-query';

import { getAiChatTemplatePages } from '@/services/strapi-services/cluster-pages-service';

export const AI_CHAT_TEMPLATE_PAGES_QUERY_KEY = 'ai-chat-template-pages';
export const useGetAiChat = () => {
  const { data: aiChatTemplatePages, isLoading } = useQuery({
    queryKey: [AI_CHAT_TEMPLATE_PAGES_QUERY_KEY],
    queryFn: () => getAiChatTemplatePages(),
  });

  return {
    aiChatTemplatePages,
    isLoading,
  };
};
