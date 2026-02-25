import type {
  ChatTitleSyncResponse,
  FlushChatHistoryResponse,
  GetMessagesResponse,
  GetRevisionsResponse,
  UpdateRevisionResponse,
} from './docs-services.types';

import type { Message } from '@/types/ai-docs';
import { clientEnv } from '@repo/env/client';

import { generateRequestBody } from '@/hooks/use-docs-agent/use-doc-agent.utils';
import { baseAPIClient } from '@/libs/api-clients/base-client';

const DOCS_PATH = clientEnv.NEXT_PUBLIC_DOC_API_PATH;

export const getRevisions = async (id: string) => {
  const { data } = await baseAPIClient.get<GetRevisionsResponse>(
    `${DOCS_PATH}/${id}/revisions`,
    {},
    {
      throwOnError: true,
    }
  );
  return data;
};

export const updateRevision = async (id: string, htmlSnapshot: string) => {
  const body = new FormData();
  body.append('html_snapshot', htmlSnapshot);

  const { data } = await baseAPIClient.put<UpdateRevisionResponse>(
    `${DOCS_PATH}/revisions/${id}`,
    {
      body,
    },
    {
      throwOnError: true,
    }
  );

  return data;
};

export const updateRevisionName = async (id: string, name: string) => {
  const body = new FormData();
  body.append('title', name);

  const { data } = await baseAPIClient.patch<UpdateRevisionResponse>(
    `${DOCS_PATH}/revisions/${id}`,
    {
      body,
      headers: {},
    },
    {
      throwOnError: true,
    }
  );
  return data;
};

export const getMessages = async (id: string) => {
  const { data } = await baseAPIClient.get<GetMessagesResponse>(
    `${DOCS_PATH}/${id}/messages`,
    {},
    {
      throwOnError: true,
    }
  );

  return data;
};

export const createBlankRevision = async (
  id: string,
  htmlSnapshot: string,
  summary: string
) => {
  const body = new FormData();
  body.append('chat_id', id);
  body.append('html_snapshot', htmlSnapshot);
  body.append('summary', summary);

  const { data } = await baseAPIClient.post<UpdateRevisionResponse>(
    `${DOCS_PATH}/revisions`,
    {
      body,
    },
    {
      throwOnError: true,
    }
  );
  return data;
};

export const saveChatTitle = async ({
  id,
  messages,
  htmlDocument,
}: {
  id: string;
  messages: Message[];
  htmlDocument: string;
}) => {
  const body = generateRequestBody({
    id,
    messages,
    htmlDocument,
    isChatTitleGeneneration: true,
    isChatMode: false,
  });
  const response = await baseAPIClient.post<ChatTitleSyncResponse>(
    `${clientEnv.NEXT_PUBLIC_CHAT_API_PATH}/titles`,
    {
      body,
    },
    {
      throwOnError: true,
    }
  );

  return response;
};

export const flushChatHistory = async (id: string) => {
  const { data } = await baseAPIClient.delete<FlushChatHistoryResponse>(
    `${DOCS_PATH}/${id}/messages`,
    {},
    {
      throwOnError: true,
    }
  );

  return data;
};
