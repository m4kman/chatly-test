import type { ChatPresetEnum } from '@repo/constants/chat-presets';
import type { PropsWithClassName } from '@repo/types/common';
import type { Dispatch, ReactNode, SetStateAction } from 'react';
import type { SubmitHandler, UseFormReturn } from 'react-hook-form';
import type { ImperativeFilePickerReturnTypes } from 'use-file-picker/types';

import type { UploadingFiles } from '@/hooks/use-file-upload/use-file-upload.types';
import type { PromptBoxSchemaType } from '@/schemas/prompt-box';
import type { ChatFileContent } from '@/types/chat';

export type PromptBoxRootProps = Partial<
  Pick<ImperativeFilePickerReturnTypes<string>, 'openFilePicker'>
> &
  PropsWithClassName & {
    children?: ReactNode;
    autoExpand?: boolean;
    setSettingsOpen?: Dispatch<SetStateAction<boolean>>;
    settingsOpen?: boolean;
    collapseOnSubmit?: boolean;
    allowMessageStop?: boolean;
    allowConcurrentPrompts?: boolean;
    allowFilesUpload?: boolean;
    uploadingFiles?: UploadingFiles;
    generatingResponse: boolean;
    prompt: string;
    files?: ChatFileContent[];
    disabled: boolean;
    formHook: UseFormReturn<PromptBoxSchemaType>;
    removeFile?: (id: string) => void;
    onSubmit: SubmitHandler<PromptBoxSchemaType>;
    stopMessage?: () => void;
    onFilePaste?: (e: ClipboardEvent) => void;
    currentPromptPreset?: ChatPresetEnum | null;
    shouldShowTooltipAnimation?: boolean;
    promptBoxPresetTooltipContent?: string;
    settingsButtonClassName?: string;
    clearOnSubmit?: boolean;
    showSingleLinePromptBox?: boolean;
    showSelectionInPromptBox?: boolean;
    promptBoxSelectionText?: string;
    handleCloseReferencing?: () => void;
    showLoader?: boolean;
    dynamicPlaceholder?: string;
    showWebSearchToggle?: boolean;
    showModelDropdown?: boolean;
  };

export type UsePromptBoxParams = Pick<
  PromptBoxRootProps,
  'onSubmit' | 'clearOnSubmit' | 'formHook'
>;
