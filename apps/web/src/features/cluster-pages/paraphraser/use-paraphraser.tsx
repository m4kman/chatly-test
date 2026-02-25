import type { AiToolTemplateProps } from '@/types/ai-tool-templates';
import { zodResolver } from '@hookform/resolvers/zod';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { clientEnv } from '@repo/env/client';
import { useCaptchaStore } from '@repo/stores/captcha-store';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { generateId } from '@repo/utils/generate-id';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { useShallow } from 'zustand/shallow';
import { getLandingPageMarkdownComponents } from '@/components/chat-messages-list/system-message/landing-page-system-message.utils';
import { CHAT_API_URLS } from '@/constants/chat-endpoints';
import { CHAT_ERROR_MESSAGES } from '@/constants/chat-errors';
import { ModelMap } from '@/contexts/chat-config-context/chat-config.classes';
import { useChat } from '@/hooks/use-chat';
import { ParaphraserSchema } from '@/schemas/paraphraser';
import { SystemMessageTypeEnum } from '@/types/chat';

interface UseParaphraserProps {
  dynamicTemplateProps: AiToolTemplateProps;
  staticTemplateProps: AiToolTemplateProps;
}

export interface InputConfig {
  input: string;
  language: string;
  mode: string;
  tone: string;
  outputLength: number;
}
export const useParaphraser = ({
  dynamicTemplateProps,
  staticTemplateProps,
}: UseParaphraserProps) => {
  const formHook = useForm<InputConfig>({
    resolver: zodResolver(ParaphraserSchema),
    defaultValues: {
      input: '',
      language:
        dynamicTemplateProps?.languages?.[0] ??
        staticTemplateProps?.languages?.[0] ??
        '',
      mode:
        dynamicTemplateProps?.modes?.[0] ??
        staticTemplateProps?.modes?.[0] ??
        '',
      tone:
        dynamicTemplateProps?.tones?.[0] ??
        staticTemplateProps?.tones?.[0] ??
        '',
      outputLength:
        dynamicTemplateProps?.outputLength?.[0] ??
        staticTemplateProps?.outputLength?.[0] ??
        0,
    },
    mode: 'onChange',
  });

  const router = useRouter();

  const [toggleGrammarChecker, setToggleGrammarChecker] = useState(false);

  const { models, toolCalls } = useRemoteConfigStoreContext(
    useShallow((state) => ({
      models: state.models,
      toolCalls: state.toolCalls,
    }))
  );

  const modelMap = useMemo(() => new ModelMap(models), [models]);

  const { captchaAction } = useCaptchaStore();
  const getUseChatHeaders = useCallback(() => {
    const token = useCaptchaStore.getState().token;
    return {
      'X-Cft-Token': clientEnv.NEXT_PUBLIC_IS_PRODUCTION_DEPLOYMENT
        ? token
        : '',
      Authorization: '',
    };
  }, []);

  const id = useMemo(() => generateId(), []);

  const {
    messages,
    loading,
    sendMessage: sendMessageForStream,
    error,
    appendMessages,
  } = useChat({
    id,
    temperature: 0.5,
    contextWindow: 4,
    getHeaders: getUseChatHeaders,
    url: CHAT_API_URLS.FREE_CHAT_COMPLETION_URL,
    ltmCount: 0,
    tools: toolCalls,
  });

  const userInput = useWatch({
    control: formHook.control,
    name: 'input',
    defaultValue: '',
  });

  const formValues = useWatch({
    control: formHook.control,
  });

  const sanitizePrompt = (prompt: string) => {
    return prompt
      .replaceAll('{language}', formValues?.language ?? '')
      .replaceAll('{mode}', formValues?.mode ?? '')
      .replaceAll('{tone}', formValues?.tone ?? '')
      .replaceAll('{wordLimit}', formValues?.outputLength?.toString() ?? '');
  };

  const sendMessage = async (message: string) => {
    const markdownPrompt = `${dynamicTemplateProps.systemPrompt ?? staticTemplateProps.systemPrompt} \n\n----\n\n ${message}`;
    const sanitizedPrompt = sanitizePrompt(markdownPrompt);
    const userMessage = {
      id: generateId(),
      role: 'user' as const,
      model: modelMap.getDefaultModel().model,

      content: [
        {
          type: 'text' as const,
          text: sanitizedPrompt,
        },
      ],
    };

    await sendMessageForStream({
      message: userMessage,
      model: modelMap.getDefaultModel().model,
    });
  };

  const handleGenerate = async () => {
    if (clientEnv.NEXT_PUBLIC_IS_PRODUCTION_DEPLOYMENT) {
      captchaAction(async () => {
        await sendMessage(userInput);
      });
      return;
    }

    await sendMessage(userInput);
  };

  const markdownComponents = useMemo(() => {
    return getLandingPageMarkdownComponents({
      messageId: generateId(),
      userId: '',
      isLast: false,
      isDark: false,
    });
  }, []);

  const { messageContent, correctedText } = useMemo(() => {
    if (loading) {
      return { messageContent: '', correctedText: '' };
    }

    const assistantMessage = messages.findLast(
      (message) => message.role === 'assistant'
    );

    if (!assistantMessage?.content[SystemMessageTypeEnum.TOKEN]) {
      return { messageContent: '', correctedText: '' };
    }

    const parsedMessage = assistantMessage?.content.token;

    if (
      !(
        parsedMessage?.includes('Given Text') ||
        parsedMessage?.includes('Corrected Text')
      )
    ) {
      return {
        messageContent: parsedMessage ?? '',
        correctedText: '',
      };
    }

    // for grammar checker, we need to have 2 text messages on toggle
    const givenText = parsedMessage
      .split('Given Text')[1]
      .trim()
      .split('Corrected Text')[0];
    const correctedTextValue = parsedMessage.split('Corrected Text')[1].trim();

    return {
      messageContent: givenText,
      correctedText: correctedTextValue,
    };

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loading]);

  useEffect(() => {
    if (error === CHAT_ERROR_MESSAGES.FREE_CHAT_LIMIT) {
      router.push(ABSOLUTE_ROUTES.AUTH);
    }
  }, [error, router]);

  return {
    formHook,
    messages,
    loading,
    sendMessage,
    error,
    appendMessages,
    modelMap,
    markdownComponents,
    messageContent,
    captchaAction,
    handleGenerate,
    toggleGrammarChecker,
    setToggleGrammarChecker,
    correctedText,
    userInput,
  };
};
