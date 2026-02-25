import { ChatPresetEnum } from '@repo/constants/chat-presets';
import { AdvicePresetIcon } from '@repo/icons/chat-presets/advice-preset';
import { AnalyzeDataPresetIcon } from '@repo/icons/chat-presets/analyze-data-preset';
import { AnalyzeImagePresetIcon } from '@repo/icons/chat-presets/analyze-images-preset';
import { BrainstormPresetIcon } from '@repo/icons/chat-presets/brainstorm-preset';
import { CodePresetIcon } from '@repo/icons/chat-presets/code-preset';
import { ComparePresetIcon } from '@repo/icons/chat-presets/compare';
import { DebatePresetIcon } from '@repo/icons/chat-presets/debate';
import { DebugPresetIcon } from '@repo/icons/chat-presets/debug';
import { EthicsReviewPresetIcon } from '@repo/icons/chat-presets/ethics-review';
import { ExplainPolicyPresetIcon } from '@repo/icons/chat-presets/explain-policy';
import { ExtractDataPresetIcon } from '@repo/icons/chat-presets/extract-data';
import { FilePresetIcon } from '@repo/icons/chat-presets/file-preset';
import { HumorizePresetIcon } from '@repo/icons/chat-presets/humorize';
import { ImagePresetIcon } from '@repo/icons/chat-presets/image-preset';
import { LinkPresetIcon } from '@repo/icons/chat-presets/link-preset';
import { LongMemoPresetIcon } from '@repo/icons/chat-presets/long-memo';
import { LongReadQAPresetIcon } from '@repo/icons/chat-presets/long-read-qa';
import { MathTutorPresetIcon } from '@repo/icons/chat-presets/math-tutor';
import { MultimodalPresetIcon } from '@repo/icons/chat-presets/multimodal';
import { PlanPresetIcon } from '@repo/icons/chat-presets/plan';
import { QuickFactsPresetIcon } from '@repo/icons/chat-presets/quick-facts';
import { RapidSummaryPresetIcon } from '@repo/icons/chat-presets/rapid-summary';
import { ReviewPresetIcon } from '@repo/icons/chat-presets/review';
import { StorytellingPresetIcon } from '@repo/icons/chat-presets/storytelling';
import { StudyPresetIcon } from '@repo/icons/chat-presets/study';
import { TimelinePresetIcon } from '@repo/icons/chat-presets/timeline';
import { WebSearchPresetIcon } from '@repo/icons/chat-presets/web-search-preset';
import { WritePresetIcon } from '@repo/icons/chat-presets/write-preset';

// TODO move preset icons to remote config
export const CHAT_PRESET_ICONS = {
  [ChatPresetEnum.HELP_ME_WRITE]: <WritePresetIcon className="size-5" />,
  [ChatPresetEnum.CREATE_IMAGES]: <ImagePresetIcon className="size-5" />,
  [ChatPresetEnum.CODE]: <CodePresetIcon className="size-5" />,
  [ChatPresetEnum.ANALYZE_IMAGE]: <AnalyzeImagePresetIcon className="size-5" />,
  [ChatPresetEnum.SUMMARIZE_LINK]: <LinkPresetIcon className="size-5" />,
  [ChatPresetEnum.GET_ADVICE]: <AdvicePresetIcon className="size-5" />,
  [ChatPresetEnum.PROCESS_DOC]: <FilePresetIcon className="size-5" />,
  [ChatPresetEnum.ANALYZE_DATA]: <AnalyzeDataPresetIcon className="size-5" />,
  [ChatPresetEnum.BRAINSTORM]: <BrainstormPresetIcon className="size-5" />,
  [ChatPresetEnum.WEB_SEARCH]: <WebSearchPresetIcon className="size-5" />,
  [ChatPresetEnum.QUICK_FACTS]: <QuickFactsPresetIcon className="size-5" />,
  [ChatPresetEnum.RAPID_SUMMARY]: <RapidSummaryPresetIcon className="size-5" />,
  [ChatPresetEnum.EXTRACT_DATA]: <ExtractDataPresetIcon className="size-5" />,
  [ChatPresetEnum.COMPARE]: <ComparePresetIcon className="size-5" />,
  [ChatPresetEnum.DEBATE]: <DebatePresetIcon className="size-5" />,
  [ChatPresetEnum.LONG_READ_QA]: <LongReadQAPresetIcon className="size-5" />,
  [ChatPresetEnum.STORYTELLING]: <StorytellingPresetIcon className="size-5" />,
  [ChatPresetEnum.HUMORIZE]: <HumorizePresetIcon className="size-5" />,
  [ChatPresetEnum.DEBUG]: <DebugPresetIcon className="size-5" />,
  [ChatPresetEnum.REVIEW]: <ReviewPresetIcon className="size-5" />,
  [ChatPresetEnum.TIMELINE]: <TimelinePresetIcon className="size-5" />,
  [ChatPresetEnum.PLAN]: <PlanPresetIcon className="size-5" />,
  [ChatPresetEnum.LONG_MEMO]: <LongMemoPresetIcon className="size-5" />,
  [ChatPresetEnum.EXPLAIN_POLICY]: (
    <ExplainPolicyPresetIcon className="size-5" />
  ),
  [ChatPresetEnum.MULTIMODAL]: <MultimodalPresetIcon className="size-5" />,
  [ChatPresetEnum.ETHICS_REVIEW]: <EthicsReviewPresetIcon className="size-5" />,
  [ChatPresetEnum.MATH_TUTOR]: <MathTutorPresetIcon className="size-5" />,
  [ChatPresetEnum.RESEARCH_AND_ACTION]: (
    <BrainstormPresetIcon className="size-5" />
  ),
  [ChatPresetEnum.DOCS_AND_SUMMARIES]: <FilePresetIcon className="size-5" />,
  [ChatPresetEnum.CODE_DEBUG]: <CodePresetIcon className="size-5" />,
  [ChatPresetEnum.EVERYDAY_ASSISTANT]: <AdvicePresetIcon className="size-5" />,
  [ChatPresetEnum.STUDY]: <StudyPresetIcon className="size-5" />,
};
