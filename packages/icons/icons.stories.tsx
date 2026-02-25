import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';

import { AiEditIcon } from './src/ai-edit-icon';
import { AlertIcon } from './src/alert';
import { AlertCircleIcon } from './src/alert-circle';
import { AlertTriangleIcon } from './src/alert-triangle';
import { AndroidIcon } from './src/android-icon';
import { AnthropicIcon } from './src/anthropic';
import { ArrowBoxIcon } from './src/arrow-box';
import { ArrowLeftIcon } from './src/arrow-left';
import { ArrowRight as ArrowRightIcon } from './src/arrow-right';
import { ArrowRightBendDownIcon } from './src/arrow-right-bend-down';
import { ArrowUpIcon } from './src/arrow-up';
import { ArrowUpRightIcon } from './src/arrow-up-right';
import { ArrowUpToLineIcon } from './src/arrow-up-to-line';
import { AsteriskIcon } from './src/asterisk';
import { BoldIcon } from './src/bold-icon';
import { BookmarkIcon } from './src/bookmark';
import { BookmarkFilledIcon } from './src/bookmark-filled';
import { BorderIcon } from './src/border-icon';
import { ChromeBrowserIcon } from './src/browsers/chrome-browser';
import { EdgeBrowserIcon } from './src/browsers/edge-browser';
import { FirefoxBrowserIcon } from './src/browsers/firefox-browser';
import { OperaBrowserIcon } from './src/browsers/opera-browser';
import { SafariBrowserIcon } from './src/browsers/safari-browser';
import { BucketColorIcon } from './src/bucket-color-icon';
import { BulletListIcon } from './src/bullet-list-icon';
import { ButtonLinesIcon } from './src/button-lines';
import { CenterAlignIcon } from './src/center-align-icon';
import { CharacterIcon } from './src/character';
import { AdvicePresetIcon } from './src/chat-presets/advice-preset';
import { AnalyzeDataPresetIcon } from './src/chat-presets/analyze-data-preset';
import { AnalyzeImagePresetIcon } from './src/chat-presets/analyze-images-preset';
import { BrainstormPresetIcon } from './src/chat-presets/brainstorm-preset';
import { CodePresetIcon } from './src/chat-presets/code-preset';
import { ComparePresetIcon } from './src/chat-presets/compare';
import { DebatePresetIcon } from './src/chat-presets/debate';
import { DebugPresetIcon } from './src/chat-presets/debug';
import { EthicsReviewPresetIcon } from './src/chat-presets/ethics-review';
import { ExplainPolicyPresetIcon } from './src/chat-presets/explain-policy';
import { ExtractDataPresetIcon } from './src/chat-presets/extract-data';
import { FilePresetIcon } from './src/chat-presets/file-preset';
import { HumorizePresetIcon } from './src/chat-presets/humorize';
import { ImagePresetIcon } from './src/chat-presets/image-preset';
import { LinkPresetIcon } from './src/chat-presets/link-preset';
import { LongMemoPresetIcon } from './src/chat-presets/long-memo';
import { LongReadQAPresetIcon } from './src/chat-presets/long-read-qa';
import { MathTutorPresetIcon } from './src/chat-presets/math-tutor';
import { MultimodalPresetIcon } from './src/chat-presets/multimodal';
import { PlanPresetIcon } from './src/chat-presets/plan';
import { QuickFactsPresetIcon } from './src/chat-presets/quick-facts';
import { RapidSummaryPresetIcon } from './src/chat-presets/rapid-summary';
import { ReviewPresetIcon } from './src/chat-presets/review';
import { StorytellingPresetIcon } from './src/chat-presets/storytelling';
import { StudyPresetIcon } from './src/chat-presets/study';
import { TimelinePresetIcon } from './src/chat-presets/timeline';
import { WebSearchPresetIcon } from './src/chat-presets/web-search-preset';
import { WritePresetIcon } from './src/chat-presets/write-preset';
import { CheckIcon } from './src/check';
import { CheckCircleIcon } from './src/check-circle';
import { CheckListIcon } from './src/check-list-icon';
import { ChevronDownIcon } from './src/chevron-down';
import { ChevronLeftIcon } from './src/chevron-left';
import { ChevronRightIcon } from './src/chevron-right';
import { CircleIcon } from './src/circle';
import { ClockIcon } from './src/clock';
import { CloudIcon } from './src/cloud-icon';
import { CollapseIcon } from './src/collapse-icon';
import { ColorModeIcon } from './src/color-mode';
import { CopyIcon } from './src/copy';
import { CopyDeckIcon } from './src/copy-deck';
import { CreditIcon } from './src/credit';
import { CrossIcon } from './src/cross';
import { CrossCircleIcon } from './src/cross-circle';
import { CrownIcon } from './src/crown';
import { CutIcon } from './src/cut-icon';
import { DecreaseIndentIcon } from './src/decrease-indent-icon';
import { DiscordIcon } from './src/discord';
import { DocIcon } from './src/doc-icon';
import { DropdownIcon } from './src/dorpdown-icon';
import { DotIcon } from './src/dot-icon';
import { DownloadIcon } from './src/download';
import { DragHandleIcon } from './src/drag-handle-icon';
import { EditIcon } from './src/edit';
import { EmailIcon } from './src/email';
import { ExtendIcon } from './src/extend-icon';
import { FacebookIcon } from './src/facebook';
import { FacebookWithBgIcon } from './src/facebook-with-bg';
import { FileIcon } from './src/file';
import { FileBlueIcon } from './src/file-blue';
import { FileTextIcon } from './src/file-text';
import { GlobeIcon } from './src/globe-icon';
import { GlobeSearchIcon } from './src/globe-search-icon';
import { GoogleIcon } from './src/google';
import { HelpIcon } from './src/help-icon';
import { ImageBlueIcon } from './src/image-blue-icon';
import { ImageErrorIcon } from './src/image-error-icon';
import { ImageIcon } from './src/image-icon';
import { ImageUploadIcon } from './src/image-upload-icon';
import { IncreaseIndentIcon } from './src/increase-indent-icon';
import { InfoIcon } from './src/info';
import { InsertColIcon } from './src/insert-col-icon';
import { ItalicIcon } from './src/italic-icon';
import { JustifyAlignIcon } from './src/justify-align-icon';
import { LeftAlignIcon } from './src/left-align-icon';
import { LeftFeatherIcon } from './src/left-feather';
import { LeftWallIcon } from './src/left-wall-arrow';
import { LineHeightIcon } from './src/line-height-icon';
import { LinkIcon } from './src/link-icon';
import { LoaderIcon } from './src/loader';
import { LogoIcon } from './src/logo';
import { LogoWithText } from './src/logo-with-text';
import { LogoutIcon } from './src/logout';
import { MailIcon } from './src/mail';
import { MarginIcon } from './src/margin-icon';
import { MenuIcon } from './src/menu';
import { MergeIcon } from './src/merge-icon';
import { MessageCircleIcon } from './src/message-circle';
import { MessageIcon } from './src/message-icon';
import { MinusIcon } from './src/minus';
import { MoonIcon } from './src/moon-icon';
import { MoreHorizontalIcon } from './src/more-horizontal';
import { MusicIcon } from './src/music';
import { MuteIcon } from './src/muted';
import { NumberListIcon } from './src/number-list-icon';
import { OpenAiIcon } from './src/open-ai';
import { PanelLeft as PanelLeftIcon } from './src/panel-left';
import { PaperClipIcon } from './src/paper-clip';
import { PaperIcon } from './src/paper-icon';
import { PasteIcon } from './src/paste-icon';
import { PauseIcon } from './src/pause';
import { PaymentGuardIcon } from './src/payment-guard';
import { PencilIcon } from './src/pencil';
import { PhoneIcon } from './src/phone';
import { PinIcon } from './src/pin';
import { AppStoreIcon } from './src/platforms/app-store';
import { PlayStoreIcon } from './src/platforms/play-store';
import { PlayCircleIcon } from './src/play-circle';
import { PlusIcon } from './src/plus';
import { PlusBoxIcon } from './src/plus-box';
import { PolygonIcon } from './src/polygon';
import { QuotationIcon } from './src/quotation';
import { QuoteIcon } from './src/quote-icon';
import { RatingStarIcon } from './src/rating-star';
import { RedoIcon } from './src/redo-icon';
import { RefreshIcon } from './src/refresh';
import { RightAlignIcon } from './src/right-align-icon';
import { RightFeatherIcon } from './src/right-feather';
import { RightWallArrowIcon } from './src/right-wall-arrow';
import { RocketIcon } from './src/rocket';
import { SearchIcon } from './src/search';
import { SecurePersonIcon } from './src/secure-person';
import { SettingsIcon } from './src/settings';
import { SettingsSliderIcon } from './src/settings-slider';
import { ShieldCheckIcon } from './src/shield-check';
import { SmartPhoneIcon } from './src/smart-phone-icon';
import { SparklesIcon } from './src/sparkles';
import { SplitIcon } from './src/split-icon';
import { StackIcon } from './src/stack-icon';
import { StarsIcon as StarIcon } from './src/stars';
import { StartNewIcon } from './src/start-new-icon';
import { StoreIcon } from './src/store';
import { StrikeThroughIcon } from './src/strike-through-icon';
import { SunIcon } from './src/sun-icon';
import { SystemIcon } from './src/system-icon';
import { TableHeaderIcon } from './src/table-header-icon';
import { TableIcon } from './src/table-icon';
import { TeamIcon } from './src/team';
import { TextColorIcon } from './src/text-color-icon';
import { ThumbsDownIcon } from './src/thumbs-down';
import { ThumbsDownFilledIcon } from './src/thumbs-down-filled';
import { ThumbsUpIcon } from './src/thumbs-up';
import { ThumbsUpFilledIcon } from './src/thumbs-up-filled';
import { TimerIcon } from './src/timer';
import { ToggleSettingsIcon } from './src/toggle-settings';
import { ToolsIcon } from './src/tools';
import { TrashIcon } from './src/trash';
import { UnderlineIcon } from './src/underline-icon';
import { UndoIcon } from './src/undo-icon';
import { UserIcon } from './src/user';
import { VideoErrorIcon } from './src/video-error';
import { VolumeIcon } from './src/volume';
import { XIcon } from './src/x';
import { YoutubePlayIcon } from './src/youtube-play';
import { ZapIcon } from './src/zap';

const allIcons = [
  { name: 'Bold', component: BoldIcon },
  { name: 'Italic', component: ItalicIcon },
  { name: 'Underline', component: UnderlineIcon },
  { name: 'StrikeThrough', component: StrikeThroughIcon },
  { name: 'TextColor', component: TextColorIcon },
  { name: 'LeftAlign', component: LeftAlignIcon },
  { name: 'AdvicePreset', component: AdvicePresetIcon },
  { name: 'Alert', component: AlertIcon },
  { name: 'AlertCircle', component: AlertCircleIcon },
  { name: 'AlertTriangle', component: AlertTriangleIcon },
  { name: 'AnalyzeDataPreset', component: AnalyzeDataPresetIcon },
  { name: 'AnalyzeImagesPreset', component: AnalyzeImagePresetIcon },
  { name: 'Android', component: AndroidIcon },
  { name: 'Anthropic', component: AnthropicIcon },
  { name: 'AppStore', component: AppStoreIcon },
  { name: 'ArrowBox', component: ArrowBoxIcon },
  { name: 'ArrowLeft', component: ArrowLeftIcon },
  { name: 'ArrowRight', component: ArrowRightIcon },
  { name: 'ArrowRightBendDown', component: ArrowRightBendDownIcon },
  { name: 'ArrowUp', component: ArrowUpIcon },
  { name: 'ArrowUpRight', component: ArrowUpRightIcon },
  { name: 'ArrowUpToLine', component: ArrowUpToLineIcon },
  { name: 'Asterisk', component: AsteriskIcon },
  { name: 'Bookmark', component: BookmarkIcon },
  { name: 'BookmarkFilled', component: BookmarkFilledIcon },
  { name: 'BrainstormPreset', component: BrainstormPresetIcon },
  { name: 'ButtonLines', component: ButtonLinesIcon },
  { name: 'CenterAlign', component: CenterAlignIcon },
  { name: 'Character', component: CharacterIcon },
  { name: 'Check', component: CheckIcon },
  { name: 'CheckCircle', component: CheckCircleIcon },
  { name: 'CheckList', component: CheckListIcon },
  { name: 'ChevronDown', component: ChevronDownIcon },
  { name: 'ChevronLeft', component: ChevronLeftIcon },
  { name: 'ChevronRight', component: ChevronRightIcon },
  { name: 'ChromeBrowser', component: ChromeBrowserIcon },
  { name: 'Circle', component: CircleIcon },
  { name: 'Clock', component: ClockIcon },
  { name: 'Cloud', component: CloudIcon },
  { name: 'CodePreset', component: CodePresetIcon },
  { name: 'Collapse', component: CollapseIcon },
  { name: 'ColorMode', component: ColorModeIcon },
  { name: 'Compare', component: ComparePresetIcon },
  { name: 'Copy', component: CopyIcon },
  { name: 'CopyDeck', component: CopyDeckIcon },
  { name: 'Credit', component: CreditIcon },
  { name: 'Cross', component: CrossIcon },
  { name: 'CrossCircle', component: CrossCircleIcon },
  { name: 'Crown', component: CrownIcon },
  { name: 'Cut', component: CutIcon },
  { name: 'Debate', component: DebatePresetIcon },
  { name: 'Debug', component: DebugPresetIcon },
  { name: 'Discord', component: DiscordIcon },
  { name: 'Doc', component: DocIcon },
  { name: 'Dot', component: DotIcon },
  { name: 'DragHandle', component: DragHandleIcon },
  { name: 'Dropdown', component: DropdownIcon },
  { name: 'Download', component: DownloadIcon },
  { name: 'Edit', component: EditIcon },
  { name: 'EdgeBrowser', component: EdgeBrowserIcon },
  { name: 'Email', component: EmailIcon },
  { name: 'EthicsReview', component: EthicsReviewPresetIcon },
  { name: 'ExplainPolicy', component: ExplainPolicyPresetIcon },
  { name: 'ExtractData', component: ExtractDataPresetIcon },
  { name: 'Facebook', component: FacebookIcon },
  { name: 'FacebookWithBg', component: FacebookWithBgIcon },
  { name: 'File', component: FileIcon },
  { name: 'FileBlue', component: FileBlueIcon },
  { name: 'FilePreset', component: FilePresetIcon },
  { name: 'FileText', component: FileTextIcon },
  { name: 'FirefoxBrowser', component: FirefoxBrowserIcon },
  { name: 'Globe', component: GlobeIcon },
  { name: 'GlobeSearch', component: GlobeSearchIcon },
  { name: 'Google', component: GoogleIcon },
  { name: 'Help', component: HelpIcon },
  { name: 'Humorize', component: HumorizePresetIcon },
  { name: 'ImageBlue', component: ImageBlueIcon },
  { name: 'ImageError', component: ImageErrorIcon },
  { name: 'Image', component: ImageIcon },
  { name: 'ImagePreset', component: ImagePresetIcon },
  { name: 'Info', component: InfoIcon },
  { name: 'InsertCol', component: InsertColIcon },
  { name: 'JustifyAlign', component: JustifyAlignIcon },
  { name: 'LeftFeather', component: LeftFeatherIcon },
  { name: 'LeftWallArrow', component: LeftWallIcon },
  { name: 'LinkPreset', component: LinkPresetIcon },
  { name: 'Loader', component: LoaderIcon },
  { name: 'Logo', component: LogoIcon },
  { name: 'LogoWithText', component: LogoWithText },
  { name: 'Logout', component: LogoutIcon },
  { name: 'LongMemo', component: LongMemoPresetIcon },
  { name: 'LongReadQa', component: LongReadQAPresetIcon },
  { name: 'Mail', component: MailIcon },
  { name: 'MathTutor', component: MathTutorPresetIcon },
  { name: 'Menu', component: MenuIcon },
  { name: 'Merge', component: MergeIcon },
  { name: 'Message', component: MessageIcon },
  { name: 'MessageCircle', component: MessageCircleIcon },
  { name: 'Minus', component: MinusIcon },
  { name: 'Moon', component: MoonIcon },
  { name: 'MoreHorizontal', component: MoreHorizontalIcon },
  { name: 'Multimodal', component: MultimodalPresetIcon },
  { name: 'Music', component: MusicIcon },
  { name: 'Muted', component: MuteIcon },
  { name: 'NumberList', component: NumberListIcon },
  { name: 'OpenAi', component: OpenAiIcon },
  { name: 'OperaBrowser', component: OperaBrowserIcon },
  { name: 'PanelLeft', component: PanelLeftIcon },
  { name: 'PaperClip', component: PaperClipIcon },
  { name: 'Paper', component: PaperIcon },
  { name: 'Pause', component: PauseIcon },
  { name: 'Paste', component: PasteIcon },
  { name: 'PaymentGuard', component: PaymentGuardIcon },
  { name: 'Pencil', component: PencilIcon },
  { name: 'Phone', component: PhoneIcon },
  { name: 'Pin', component: PinIcon },
  { name: 'Plan', component: PlanPresetIcon },
  { name: 'PlayCircle', component: PlayCircleIcon },
  { name: 'PlayStore', component: PlayStoreIcon },
  { name: 'Plus', component: PlusIcon },
  { name: 'PlusBox', component: PlusBoxIcon },
  { name: 'Polygon', component: PolygonIcon },
  { name: 'QuickFacts', component: QuickFactsPresetIcon },
  { name: 'Quotation', component: QuotationIcon },
  { name: 'RapidSummary', component: RapidSummaryPresetIcon },
  { name: 'RatingStar', component: RatingStarIcon },
  { name: 'Refresh', component: RefreshIcon },
  { name: 'Review', component: ReviewPresetIcon },
  { name: 'RightAlign', component: RightAlignIcon },
  { name: 'RightFeather', component: RightFeatherIcon },
  { name: 'RightWallArrow', component: RightWallArrowIcon },
  { name: 'Rocket', component: RocketIcon },
  { name: 'SafariBrowser', component: SafariBrowserIcon },
  { name: 'Search', component: SearchIcon },
  { name: 'SecurePerson', component: SecurePersonIcon },
  { name: 'Settings', component: SettingsIcon },
  { name: 'SettingsSlider', component: SettingsSliderIcon },
  { name: 'ShieldCheck', component: ShieldCheckIcon },
  { name: 'Sparkles', component: SparklesIcon },
  { name: 'Split', component: SplitIcon },
  { name: 'SmartPhone', component: SmartPhoneIcon },
  { name: 'Sun', component: SunIcon },
  { name: 'Stack', component: StackIcon },
  { name: 'Star', component: StarIcon },
  { name: 'StartNew', component: StartNewIcon },
  { name: 'Store', component: StoreIcon },
  { name: 'Storytelling', component: StorytellingPresetIcon },
  { name: 'Study', component: StudyPresetIcon },
  { name: 'System', component: SystemIcon },
  { name: 'Table', component: TableIcon },
  { name: 'TableHeader', component: TableHeaderIcon },
  { name: 'Team', component: TeamIcon },
  { name: 'ThumbsDown', component: ThumbsDownIcon },
  { name: 'ThumbsDownFilled', component: ThumbsDownFilledIcon },
  { name: 'ThumbsUp', component: ThumbsUpIcon },
  { name: 'ThumbsUpFilled', component: ThumbsUpFilledIcon },
  { name: 'Timeline', component: TimelinePresetIcon },
  { name: 'Timer', component: TimerIcon },
  { name: 'ToggleSettings', component: ToggleSettingsIcon },
  { name: 'Tools', component: ToolsIcon },
  { name: 'Trash', component: TrashIcon },
  { name: 'Redo', component: RedoIcon },
  { name: 'Undo', component: UndoIcon },
  { name: 'User', component: UserIcon },
  { name: 'VideoError', component: VideoErrorIcon },
  { name: 'Volume', component: VolumeIcon },
  { name: 'WebSearchPreset', component: WebSearchPresetIcon },
  { name: 'WritePreset', component: WritePresetIcon },
  { name: 'X', component: XIcon },
  { name: 'YoutubePlay', component: YoutubePlayIcon },
  { name: 'Zap', component: ZapIcon },
  { name: 'Border', component: BorderIcon },
  { name: 'BucketColor', component: BucketColorIcon },
  { name: 'BulletList', component: BulletListIcon },
  { name: 'DecreaseIndent', component: DecreaseIndentIcon },
  { name: 'IncreaseIndent', component: IncreaseIndentIcon },
  { name: 'LineHeight', component: LineHeightIcon },
  { name: 'Link', component: LinkIcon },
  { name: 'Margin', component: MarginIcon },
  { name: 'ImageUpload', component: ImageUploadIcon },
  { name: 'Extend', component: ExtendIcon },
  { name: 'AiEdit', component: AiEditIcon },
  { name: 'Quote', component: QuoteIcon },
];

const IconGrid = ({
  size = 'size-6',
  color = 'text-primary',
}: {
  size?: string;
  color?: string;
}) => {
  return (
    <div className="grid grid-cols-6 gap-4 p-6">
      {allIcons
        .sort((a, b) => a.name.localeCompare(b.name))
        .map(({ name, component: IconComponent }) => (
          <div
            key={name}
            className="flex flex-col items-center justify-center rounded-lg border border-primary p-4 transition-colors"
          >
            <IconComponent className={`${size} ${color}`} />
            <span className="mt-2 text-center text-body-xs text-primary">
              {name}
            </span>
          </div>
        ))}
    </div>
  );
};

const meta = {
  title: 'Design System/Icons',
  component: IconGrid,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: {
        type: 'select',
      },
      options: ['size-4', 'size-6', 'size-8', 'size-12', 'size-16'],
      description: 'Size of the icons',
    },
    color: {
      control: {
        type: 'select',
      },
      options: [
        'text-primary',
        'text-secondary',
        'text-tertiary',
        'text-brand',
        'text-success',
        'text-warning',
        'text-critical',
        'text-info',
      ],
      description: 'Color of the icons',
    },
  },
} satisfies Meta<typeof IconGrid>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    size: 'size-6',
    color: 'text-primary',
  },
};

export const Small: Story = {
  args: {
    size: 'size-4',
    color: 'text-primary',
  },
};

export const Large: Story = {
  args: {
    size: 'size-12',
    color: 'text-primary',
  },
};

export const Colored: Story = {
  args: {
    size: 'size-6',
    color: 'text-brand',
  },
};

// Individual Icon Stories
export const Alert: Story = {
  render: ({ size, color }) => <AlertIcon className={`${size} ${color}`} />,
  args: {
    size: 'size-6',
    color: 'text-critical',
  },
};

export const Check: Story = {
  render: ({ size, color }) => <CheckIcon className={`${size} ${color}`} />,
  args: {
    size: 'size-6',
    color: 'text-success',
  },
};

export const Search: Story = {
  render: ({ size, color }) => <SearchIcon className={`${size} ${color}`} />,
  args: {
    size: 'size-6',
    color: 'text-primary',
  },
};

export const Settings: Story = {
  render: ({ size, color }) => <SettingsIcon className={`${size} ${color}`} />,
  args: {
    size: 'size-6',
    color: 'text-primary',
  },
};

export const User: Story = {
  render: ({ size, color }) => <UserIcon className={`${size} ${color}`} />,
  args: {
    size: 'size-6',
    color: 'text-primary',
  },
};
