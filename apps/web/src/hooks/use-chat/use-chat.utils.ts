import type {
  GenerateRequestBodyParams,
  GenerateStreamParams,
  ParseChatCompletionResponseParams,
  ParseResponseParams,
} from './use-chat.utils.types';

import type {
  CitationMessage,
  SystemMessage,
  SystemMessageContent,
  SystemSearchToolResult,
} from '@/types/chat';
import { parse } from 'tldts';
import { readDataStream } from '@/hooks/use-chat/streams';
import { AI_AGENT_KEY } from '@/hooks/use-chat/use-chat.constants';

import { SystemMessageTypeEnum } from '@/types/chat';

export const parseChatCompletionResponse = async ({
  response,
  content,
  setSourcesMap,
  tools,
}: ParseChatCompletionResponseParams) => {
  switch (response.type) {
    case SystemMessageTypeEnum.REASONING:
      content[SystemMessageTypeEnum.REASONING] += response.content;
      break;
    case SystemMessageTypeEnum.TOKEN:
      content[SystemMessageTypeEnum.TOKEN] += response.content;
      break;
    case SystemMessageTypeEnum.CITATION: {
      const parsedCitation: CitationMessage = JSON.parse(response.content);
      content[SystemMessageTypeEnum.TOKEN] +=
        `[${parsedCitation.title}](cite://${parsedCitation.url})`;
      if (
        content[SystemMessageTypeEnum.CITATION].every(
          (cite) => cite.url !== parsedCitation.url
        )
      )
        content[SystemMessageTypeEnum.CITATION].push(parsedCitation);
      break;
    }
    case SystemMessageTypeEnum.CITATION_IMAGE: {
      const parsedCitation: CitationMessage = JSON.parse(response.content);
      content[SystemMessageTypeEnum.TOKEN] +=
        `![cite-image://${parsedCitation.title}](${parsedCitation.url})`;
      break;
    }
    case SystemMessageTypeEnum.CITATION_VIDEO: {
      const parsedCitation: CitationMessage = JSON.parse(response.content);
      const parsedDomain = parse(parsedCitation.url).domainWithoutSuffix;
      const isYoutubeLink =
        parsedDomain === 'youtube' || parsedDomain === 'youtu';
      if (!isYoutubeLink) return;
      content[SystemMessageTypeEnum.CITATION_VIDEO].push(parsedCitation);
      break;
    }
    case SystemMessageTypeEnum.TOOL_CALL:
      if (response.tool! in content[SystemMessageTypeEnum.TOOL_CALL]) {
        content[SystemMessageTypeEnum.TOOL_CALL][response.tool!].push(
          response.content
        );
      } else {
        content[SystemMessageTypeEnum.TOOL_CALL][response.tool!] = [
          response.content,
        ];
      }
      break;
    case SystemMessageTypeEnum.TOOL_RESULT: {
      if (response.tool !== tools.webSearch) return;
      const parsedToolResult: SystemSearchToolResult = JSON.parse(
        response.content
      );
      const existing = content[SystemMessageTypeEnum.TOOL_RESULT];
      content[SystemMessageTypeEnum.TOOL_RESULT] = {
        web_results: [...existing.web_results, ...parsedToolResult.web_results],
        image_results: [
          ...existing.image_results,
          ...parsedToolResult.image_results,
        ],
        video_results: [
          ...existing.video_results,
          ...parsedToolResult.video_results,
        ],
        related_searches: [
          ...existing.related_searches,
          ...parsedToolResult.related_searches,
        ],
      };
      setSourcesMap((prev) => {
        const existingSources = prev[response.id] ?? {
          web_results: [],
          image_results: [],
          video_results: [],
          related_searches: [],
        };

        return {
          ...prev,
          [response.id]: {
            web_results: [
              ...existingSources.web_results,
              ...parsedToolResult.web_results,
            ],
            image_results: [
              ...existingSources.image_results,
              ...parsedToolResult.image_results,
            ],
            video_results: [
              ...existingSources.video_results,
              ...parsedToolResult.video_results,
            ],
            related_searches: [
              ...existingSources.related_searches,
              ...parsedToolResult.related_searches,
            ],
          },
        };
      });
      break;
    }
    case SystemMessageTypeEnum.EMAIL_BLOCK:
      content[SystemMessageTypeEnum.EMAIL_BLOCK] += response.content;
      break;
    default:
      break;
  }
};

export const parseResponse = async ({
  reader,
  currentMessage,
  setCurrentMessage,
  setCurrentContentType,
  setHasToolCallAfterToken,
  setCurrentToolName,
  controller,
  setSourcesMap,
  tools,
}: ParseResponseParams): Promise<SystemMessage> => {
  const content: SystemMessageContent = {
    [SystemMessageTypeEnum.REASONING]: '',
    [SystemMessageTypeEnum.TOKEN]: '',
    [SystemMessageTypeEnum.CITATION]: [],
    [SystemMessageTypeEnum.CITATION_VIDEO]: [],
    [SystemMessageTypeEnum.TOOL_CALL]: {},
    [SystemMessageTypeEnum.TOOL_RESULT]: {
      web_results: [],
      image_results: [],
      video_results: [],
      related_searches: [],
    },
    [SystemMessageTypeEnum.EMAIL_BLOCK]: '',
    [SystemMessageTypeEnum.HAND_OFF]: '',
  };
  let messageId = '';
  let tokenLengthWhenToolCallStarted = -1;

  for await (const streamEvent of readDataStream(reader)) {
    if (!messageId) {
      messageId = streamEvent.id;
    }
    setCurrentContentType(streamEvent.type);

    if (streamEvent.type === SystemMessageTypeEnum.TOOL_CALL) {
      if (streamEvent.tool) {
        setCurrentToolName(streamEvent.tool);
      }
      if (
        content[SystemMessageTypeEnum.TOKEN].length > 0 &&
        tokenLengthWhenToolCallStarted === -1
      ) {
        tokenLengthWhenToolCallStarted =
          content[SystemMessageTypeEnum.TOKEN].length;
        setHasToolCallAfterToken(true);
      }
    } else if (streamEvent.type === SystemMessageTypeEnum.TOKEN) {
      if (tokenLengthWhenToolCallStarted !== -1) {
        setHasToolCallAfterToken(false);
        setCurrentToolName(null);
        tokenLengthWhenToolCallStarted = -1;
      }
    }

    parseChatCompletionResponse({
      response: streamEvent,
      content,
      setSourcesMap,
      tools,
    });

    if (currentMessage && !controller.signal.aborted) {
      setCurrentMessage({
        ...currentMessage,
        id: messageId,
        content: { ...content },
      });
    }
  }

  return {
    id: messageId,
    content,
    role: 'assistant',
    model: currentMessage?.model ?? AI_AGENT_KEY,
  };
};

export const generateRequestBody = ({
  id,
  messages,
  temperature,
  focusMode,
  isWebSearch,
  summary,
  personality,
}: GenerateRequestBodyParams) => {
  const formData = new FormData();

  const lastMessage = messages.at(-1)!;

  const metadata = focusMode ? { focusMode } : undefined;

  formData.append(
    'data',
    JSON.stringify({
      id,
      temperature,
      model: lastMessage.model,
      metadata,
      web_search: isWebSearch,
      ltm_summary: summary ?? '',
      messages: [
        ...messages.map((message) => {
          if (message.role === 'assistant') {
            return {
              ...message,
              content: message.content[SystemMessageTypeEnum.TOKEN],
              model: AI_AGENT_KEY,
            };
          }

          const content = message.content
            .map((item) => {
              if (item.type === 'file') {
                return {
                  type: 'file',
                  mimetype: item.mimetype,
                  file_url: {
                    url: item.file_url.url,
                    meta_data: {
                      name: item.name,
                    },
                  },
                };
              }

              if (item.type === 'image_url') {
                return {
                  type: 'image_url',
                  mimetype: item.mimetype,
                  file_url: {
                    url: item.file_url.url,
                    meta_data: {
                      name: item.name,
                    },
                  },
                };
              }

              return {
                type: 'text',
                text: item.text,
              };
            })
            .filter((item) => item);

          return {
            id: message.id,
            model:
              focusMode && focusMode !== 'writing'
                ? `se-${focusMode}`
                : AI_AGENT_KEY,
            role: 'user',
            content,
          };
        }),
      ],
      preferences: personality,
    })
  );

  return formData;
};

export const generateStream = async ({
  id,
  messages,
  temperature,
  controller,
  getHeaders,
  url,
  focusMode,
  isWebSearch,
  summary,
  personality,
}: GenerateStreamParams) => {
  const body = generateRequestBody({
    id,
    messages,
    temperature,
    focusMode,
    isWebSearch,
    summary,
    personality,
  });

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      ...getHeaders(),
    },
    body,
    signal: controller.signal,
  });

  if (response.status !== 200) {
    const errorData = await response.json();
    throw new Error(errorData.error.toString());
  }

  if (!response.body) throw new Error('Response body does not exist');

  return response.body.getReader();
};
