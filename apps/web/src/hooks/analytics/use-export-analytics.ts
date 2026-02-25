import type { FeatureList } from '@repo/constants/features';
import type { UserMessage as AiDocsUserMessage } from '@/types/ai-docs';
import type { UserMessage as ChatUserMessage } from '@/types/chat';
import type { ImageGenUserMessageType } from '@/types/image-generation';

import { useAnalyticsContext } from '@repo/contexts/analytics';
import { extractUtmParamsFromCookies } from '@repo/utils/utm-params';
import { useCallback } from 'react';
import { ANALYTIC_EVENTS } from '@/constants/analytic-events';
import { useHistoryContext } from '@/contexts/history-context';
import { usePromptLimits } from '@/hooks/use-prompt-limits';
import { useUserAnalyticsInfo } from '@/hooks/use-user-analytics-info';

import {
  DEFAULT_PROMPT_TEXT,
  DEFAULT_UPLOAD_FILE_TYPES,
} from './use-export-analytics.constants';
import {
  getUploadFileTypesFromImageUrls,
  getUploadFileTypesFromUserMessage,
} from './use-export-analytics.utils';

export interface TrackExportParams {
  feature: FeatureList;
  trigger: string;
  prompt_text?: string;
  upload_file_type?: string[];
}

export const useExportAnalytics = () => {
  const { aggregator } = useAnalyticsContext();
  const { getCreditsLeft } = usePromptLimits();
  const {
    email,
    userId,
    userAccountStatus,
    userPlanPeriod,
    userPlan,
    page,
    source,
  } = useUserAnalyticsInfo();
  const { deviceType } = useHistoryContext();

  const trackExport = useCallback(
    ({
      feature,
      trigger,
      prompt_text = DEFAULT_PROMPT_TEXT,
      upload_file_type = DEFAULT_UPLOAD_FILE_TYPES,
    }: TrackExportParams) => {
      const credits = getCreditsLeft();

      aggregator.log(
        ANALYTIC_EVENTS.export.withProperties({
          feature,
          trigger,
          prompt_text,
          upload_file_type,
          page_name: page,
          source,
          ai_chat_generations_remaining: credits,
          ai_doc_queries_remaining: credits,
          image_credits_remaining: credits,
          email,
          user_id: userId,
          user_account_status: userAccountStatus,
          user_plan_period: userPlanPeriod,
          user_plan: userPlan,

          device: deviceType,
          ...extractUtmParamsFromCookies(),
        })
      );
    },
    [
      aggregator,
      getCreditsLeft,
      email,
      userId,
      userAccountStatus,
      userPlanPeriod,
      userPlan,
      page,
      source,
      deviceType,
    ]
  );

  const getPromptAndFileTypes = useCallback(
    (
      userMessage: AiDocsUserMessage | ChatUserMessage | ImageGenUserMessageType
    ) => {
      const isImageGenMessage = 'input_images' in userMessage;

      const promptText = isImageGenMessage
        ? userMessage.content || DEFAULT_PROMPT_TEXT
        : (userMessage.content.find((c) => c.type === 'text')?.text ??
          DEFAULT_PROMPT_TEXT);

      const uploadFileTypes = isImageGenMessage
        ? getUploadFileTypesFromImageUrls(userMessage.input_images)
        : getUploadFileTypesFromUserMessage(userMessage);

      return { promptText, uploadFileTypes };
    },
    []
  );

  return { trackExport, getPromptAndFileTypes };
};
