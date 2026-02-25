import type { KeyboardEvent } from 'react';
import type { UsePromptBoxTipTapParams } from './prompt-box-tiptap.types';
import { DialogName } from '@repo/constants/dialogs';
import { FeatureList } from '@repo/constants/features';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { SEARCH_PARAM_KEYS } from '@repo/constants/search-param-keys';
import { SESSION_STORAGE_KEYS } from '@repo/constants/session-storage';
import { useDialogStore } from '@repo/stores/dialog-store';
import { cn } from '@repo/ui/cn';
import { getCurrentFeature } from '@repo/utils/url';
import { useCurrentEditor } from '@tiptap/react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useQueryState } from 'nuqs';
import { useEffect, useMemo, useRef, useState } from 'react';

import { useWatch } from 'react-hook-form';
import { IMAGE_GEN_SEARCH_PARAMS } from '@/constants/image-generation';
import { useChatConfigContext } from '@/contexts/chat-config-context';
import { useIsLaptop, useIsTablet } from '@/hooks/media-query';

import { useCarryForward } from '@/hooks/use-carry-forward';
import { PromptBoxSchemaKeys } from '@/schemas/prompt-box';

export const usePromptBoxTipTap = ({
  formHook,
  onSubmit,
  currentPromptPreset,
  onFilePaste,
  allowFilesUpload,
  autoExpand,
  className,
}: UsePromptBoxTipTapParams) => {
  const [isComposing, setIsComposing] = useState(false);
  const isEditorUpdateRef = useRef(false);
  const [isFocused, setIsFocused] = useQueryState(
    IMAGE_GEN_SEARCH_PARAMS.IS_FOCUSED
  );
  const [reuseInputs, setReuseInputs] = useQueryState(
    IMAGE_GEN_SEARCH_PARAMS.REUSE_INPUTS
  );

  const searchParams = useSearchParams();

  const router = useRouter();

  const isDialogOpen = useDialogStore((state) => state.isDialogOpen);
  const isImageInspirationFullViewOpen = useMemo(() => {
    return isDialogOpen(DialogName.IMAGE_INSPIRATION_FULL_VIEW);
  }, [isDialogOpen]);

  const pathname = usePathname();
  const isTablet = useIsTablet();
  const isLaptop = useIsLaptop();
  const isOnlyMobile = !isTablet;

  const watchValue = useWatch({
    control: formHook.control,
    name: PromptBoxSchemaKeys.PROMPT,
  });

  const { isLandingPageChat } = useChatConfigContext();

  const shouldSetFocus =
    (isTablet && !isLandingPageChat) ||
    isLaptop ||
    pathname !== ABSOLUTE_ROUTES.AUTH;

  const { editor } = useCurrentEditor();
  const { readCarryForward, clearCarryForward } = useCarryForward();

  const isSearchEngine = pathname?.includes(ABSOLUTE_ROUTES.SEARCH_ENGINE);

  const currentFeature = useMemo(() => getCurrentFeature(pathname), [pathname]);

  const isImageGeneration = pathname?.includes(ABSOLUTE_ROUTES.IMAGE);

  const isAiChat =
    pathname?.includes(ABSOLUTE_ROUTES.CHAT) ||
    pathname === ABSOLUTE_ROUTES.ROOT;

  const onKeyDown = ({ event }: { event: KeyboardEvent }) => {
    if (event.key === 'Enter' && isTablet) {
      event.preventDefault();

      if (!isComposing && editor != null) {
        if (event.shiftKey) return false;

        editor.commands.focus('end');
        formHook.handleSubmit(onSubmit)();
      }
    }

    return true;
  };

  useEffect(() => {
    if (!editor) return;

    const handlePaste = ({ event }: { event: ClipboardEvent }) => {
      if (
        event.clipboardData &&
        Array.from(event.clipboardData.items).some(
          (item) => item.kind === 'file'
        )
      ) {
        onFilePaste(event);
        event.preventDefault(); // prevent duplicate paste
      }
    };

    const handleUpdate = () => {
      const markdown = editor.getMarkdown();
      isEditorUpdateRef.current = true;
      formHook.setValue(PromptBoxSchemaKeys.PROMPT, markdown, {
        shouldValidate: true,
      });
    };

    const handleFocus = () => {
      editor.view.dom.scrollTop = editor.view.dom.scrollHeight;
    };

    const handleBlur = () => {
      editor.view.dom.scrollTop = 0;
    };

    editor.on('paste', handlePaste);
    editor.on('update', handleUpdate);
    editor.on('focus', handleFocus);
    editor.on('blur', handleBlur);

    return () => {
      editor.off('paste', handlePaste);
      editor.off('update', handleUpdate);
      editor.off('focus', handleFocus);
      editor.off('blur', handleBlur);
    };
  }, [editor, formHook, onFilePaste]);

  useEffect(() => {
    if (!editor) return;

    editor.setOptions({
      editorProps: {
        attributes: {
          class: cn(
            'max-h-48 w-full cursor-text overflow-auto bg-inherit p-0 text-markdown-body font-normal text-primary opacity-100 placeholder:text-tertiary border-none outline-hidden ring-0 transition-[max-height] duration-700 ease-in-out scrollbar-minimal',
            {
              'pl-4':
                !allowFilesUpload &&
                !isImageGeneration &&
                !isSearchEngine &&
                isAiChat,
              'max-h-6 overflow-hidden whitespace-nowrap focus:whitespace-normal focus:overflow-y-auto focus:max-h-48':
                autoExpand && watchValue.trim() !== '',
              'max-h-16': isImageInspirationFullViewOpen,
            },
            className
          ),
        },
      },
    });
  }, [
    editor,
    allowFilesUpload,
    autoExpand,
    watchValue,
    className,
    isImageGeneration,
    isSearchEngine,
    isAiChat,
    isImageInspirationFullViewOpen,
  ]);

  // when we submit a message, the form is cleared, so we also need to clear the editor
  useEffect(() => {
    if (editor && pathname && watchValue.trim() === '') {
      editor.commands.clearContent();
    }
  }, [pathname, editor, watchValue]);

  useEffect(() => {
    const shouldSetPromptBoxPreset =
      editor && currentPromptPreset && currentPromptPreset !== editor.getText();
    if (shouldSetPromptBoxPreset) {
      editor.commands.setContent(currentPromptPreset);
    } else {
      editor?.commands.clearContent();
    }
  }, [editor, currentPromptPreset]);

  useEffect(() => {
    if (shouldSetFocus) {
      if (isOnlyMobile) {
        editor?.commands.blur();
      } else {
        editor?.commands.focus();
      }

      formHook.setFocus(PromptBoxSchemaKeys.PROMPT);
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, shouldSetFocus, currentPromptPreset]);

  useEffect(() => {
    const shouldFocus = isLaptop || currentPromptPreset;
    if (!shouldFocus) return;

    if (!isOnlyMobile) {
      editor?.commands.focus();
    }

    formHook.setFocus(PromptBoxSchemaKeys.PROMPT);

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, currentPromptPreset, isLaptop]);

  // INFO: This is a hack to set the content of the editor when we reuse inputs in inpirations because we don't have editor access there
  useEffect(() => {
    if (reuseInputs === 'true' && editor && watchValue !== editor.getText()) {
      editor.commands.setContent(watchValue);
      setReuseInputs(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editor, reuseInputs, setReuseInputs]);

  // INFO: This is used when we click on try now in custom dashboards, we need to focus on editor
  useEffect(() => {
    if (isFocused === 'true') {
      editor?.commands.focus('start', { scrollIntoView: false });
      setIsFocused(null);
    }
  }, [isFocused, editor, watchValue, setIsFocused]);

  // effect to maintain editor state when non-signedin user submits a message and without sigining in, closes the auth modal
  // TODO Need to consolidate both these effects into one
  useEffect(() => {
    const carryForwardData = readCarryForward();
    const shouldCarryForward =
      searchParams.get(SEARCH_PARAM_KEYS.SHOULD_CARRY_FORWARD) === 'true';

    if (
      (pathname === ABSOLUTE_ROUTES.AUTH || shouldCarryForward) &&
      editor &&
      carryForwardData?.prompt
    ) {
      formHook.setValue(PromptBoxSchemaKeys.PROMPT, carryForwardData.prompt);
      formHook.setValue(PromptBoxSchemaKeys.FILES, carryForwardData.files);
      editor.commands.setContent(carryForwardData.prompt);

      if (shouldCarryForward) {
        const params = new URLSearchParams(searchParams.toString());
        params.delete(SEARCH_PARAM_KEYS.SHOULD_CARRY_FORWARD);
        const newUrl = params.toString() ? `${pathname}?${params}` : pathname;
        router.replace(newUrl, { scroll: false });
      }
    }
  }, [pathname, editor, formHook, readCarryForward, searchParams, router]);

  useEffect(() => {
    // TODO: @Hassam to fix this when he gets time
    if (!editor || currentFeature !== FeatureList.AI_CHAT) return;
    if (isEditorUpdateRef.current) {
      isEditorUpdateRef.current = false;
      return;
    }

    const target = watchValue ?? '';
    const currentMarkdown = editor.getMarkdown();

    if (currentMarkdown !== target) {
      editor.commands.setContent(target);
    }
  }, [editor, watchValue, currentFeature]);

  /**
   * This effect captures images and prompt passed from
   * AI Chat page when user clicks on "Take it further" CTA
   * after generating an image.
   *
   * Review `use-image-gen-touchpoint.ts` for more information.
   */
  useEffect(() => {
    const carryForwardData = readCarryForward(
      SESSION_STORAGE_KEYS.IMAGE_GEN_CARRY_FORWARD
    );

    if (
      pathname === ABSOLUTE_ROUTES.IMAGE &&
      editor &&
      carryForwardData?.prompt &&
      carryForwardData.files
    ) {
      formHook.setValue(PromptBoxSchemaKeys.PROMPT, carryForwardData.prompt);
      formHook.setValue(PromptBoxSchemaKeys.FILES, carryForwardData.files);
      editor.commands.setContent(carryForwardData.prompt);

      clearCarryForward(SESSION_STORAGE_KEYS.IMAGE_GEN_CARRY_FORWARD);
    }
  }, [pathname, editor, formHook, readCarryForward, clearCarryForward]);

  return {
    editor,
    watchValue,
    onKeyDown,
    handleCompositionStart: () => setIsComposing(true),
    handleCompositionEnd: () => setIsComposing(false),
  };
};
