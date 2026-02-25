import type {
  GenerateRequestBodyParams,
  GenerateStreamParams,
  ParseChatCompletionResponseParams,
  ParseResponseParams,
} from './use-doc-agent.utils.types';
import type {
  CitationMessage,
  SystemMessage,
  SystemMessageContent,
  SystemSearchToolResult,
} from '@/types/ai-docs';

import { HandOffType, SystemMessageTypeEnum } from '@/types/ai-docs';

import { getBearerToken } from '@/utils/auth/token';
import { readDataStream } from '../use-chat/streams';
import { DOCS_AGENT_COMPLETIONS_URL } from './use-docs-agent.constants';

export const parseChatCompletionResponse = async ({
  response,
  content,
  setContent,
  tools,
}: ParseChatCompletionResponseParams) => {
  switch (response.type) {
    case SystemMessageTypeEnum.REASONING:
      content[SystemMessageTypeEnum.REASONING] += response.content;
      break;
    case SystemMessageTypeEnum.TOKEN:
      content[SystemMessageTypeEnum.TOKEN] += response.content;
      break;
    case SystemMessageTypeEnum.CITATION_IMAGE: {
      const parsedCitation: CitationMessage = JSON.parse(
        response.content.toString()
      );
      content[SystemMessageTypeEnum.TOKEN] +=
        `![${parsedCitation.title}](${parsedCitation.url})`;
      break;
    }
    case SystemMessageTypeEnum.CITATION_VIDEO: {
      const parsedCitation: CitationMessage = JSON.parse(
        response.content.toString()
      );
      content[SystemMessageTypeEnum.CITATION_VIDEO].push(parsedCitation);
      break;
    }
    case SystemMessageTypeEnum.TOOL_CALL:
      if (response.tool! in content[SystemMessageTypeEnum.TOOL_CALL]) {
        content[SystemMessageTypeEnum.TOOL_CALL][response.tool!].push(
          response.content.toString()
        );
      } else {
        content[SystemMessageTypeEnum.TOOL_CALL][response.tool!] = [
          response.content.toString(),
        ];
      }
      break;
    case SystemMessageTypeEnum.TOOL_RESULT: {
      const existing = content[SystemMessageTypeEnum.TOOL_RESULT];
      switch (response.tool) {
        case tools.docsWebSearch: {
          const parsedToolResult: SystemSearchToolResult = JSON.parse(
            response.content.toString()
          );
          content[SystemMessageTypeEnum.TOOL_RESULT] = {
            web_results: [
              ...existing.web_results,
              ...parsedToolResult.web_results,
            ],
            image_results: [],
            video_results: [],
            related_searches: [],
            structure: existing.structure,
            plan: existing.plan,
            docsScrapper: existing.docsScrapper,
            docsRag: existing.docsRag,
          };
          break;
        }
        case tools.docsScrapper:
          if (Array.isArray(response.content))
            content[SystemMessageTypeEnum.TOOL_RESULT] = {
              ...existing,
              docsScrapper: response.content,
            };
          break;
        case tools.structure:
          if (Array.isArray(response.content))
            content[SystemMessageTypeEnum.TOOL_RESULT] = {
              ...existing,
              structure: response.content,
            };
          break;
        case tools.plan:
          if (Array.isArray(response.content))
            content[SystemMessageTypeEnum.TOOL_RESULT] = {
              ...existing,
              plan: response.content,
            };
          break;
        case tools.docsRag:
          if (Array.isArray(response.content))
            content[SystemMessageTypeEnum.TOOL_RESULT] = {
              ...existing,
              docsRag: response.content,
            };
          break;
        default:
          break;
      }
      break;
    }
    case SystemMessageTypeEnum.DOC:
      setContent(response.content.toString());
      break;
    case SystemMessageTypeEnum.EMAIL_BLOCK:
      content[SystemMessageTypeEnum.EMAIL_BLOCK] += response.content;
      break;
    case SystemMessageTypeEnum.HAND_OFF:
      if (response.content === HandOffType.OTHER && !!response.finish_reason) {
        content[SystemMessageTypeEnum.TOKEN] += response.finish_reason;
      } else {
        content[SystemMessageTypeEnum.HAND_OFF] = response.content;
      }
      break;
    case SystemMessageTypeEnum.CITATION:
    default:
      break;
  }
};

export const parseResponse = async ({
  setContent,
  reader,
  currentMessage,
  setCurrentMessage,
  setCurrentContentType,
  setHasToolCallAfterToken,
  setCurrentToolName,
  controller,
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
      structure: [],
      plan: [],
      docsScrapper: [],
      docsRag: [],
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
      setContent,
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
  };
};

export const generateRequestBody = ({
  id,
  messages,
  htmlDocument,
  isChatTitleGeneneration,
  isChatMode,
  ephemeral = false,
}: GenerateRequestBodyParams) => {
  const formData = new FormData();

  formData.append(
    'data',
    JSON.stringify({
      id: isChatTitleGeneneration ? id : undefined,
      chat_id: id,
      messages: [
        ...messages.map((message) => {
          if (message.role === 'assistant') {
            return {
              ...message,
              content: message.content[SystemMessageTypeEnum.TOKEN],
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
            role: 'user',
            content,
            selection_info: message.selection_info ?? undefined,
            ephemeral,
          };
        }),
      ],
      html_document: htmlDocument,
      isChatMode,
    })
  );

  return formData;
};

export const generateStream = async ({
  id,
  messages,
  systemMessage,
  controller,
  htmlDocument,
  isChatMode,
  ephemeral,
}: GenerateStreamParams) => {
  const body = generateRequestBody({
    id,
    messages,
    systemMessage,
    htmlDocument,
    isChatMode,
    ephemeral,
  });

  const response = await fetch(DOCS_AGENT_COMPLETIONS_URL, {
    method: 'POST',
    headers: {
      Authorization: getBearerToken(),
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
