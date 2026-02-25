import type { DocsTemplate } from '@/types/strapi/docs-template';
import { DialogName } from '@repo/constants/dialogs';
import { useDialogStore } from '@repo/stores/dialog-store';

import { useCallback, useMemo, useState } from 'react';
import { useDocsChatContext } from '@/contexts/ai-docs/docs-chat-context';
import { useDocsChatFormContext } from '@/contexts/docs-chat-form-context';
import {
  useIsDesktop,
  useIsDesktopExtraLarge,
  useIsLaptop,
} from '@/hooks/media-query';

const COLS_DESKTOP_EXTRA_LARGE = 7;
const COLS_DESKTOP = 5;
const COLS_LAPTOP = 4;
const COLS_TABLET = 3;

export const useDocsInspirationsGrid = () => {
  const isLaptop = useIsLaptop();
  const isDesktop = useIsDesktop();
  const isDesktopExtraLarge = useIsDesktopExtraLarge();
  const { createRevisionHandler } = useDocsChatContext();
  const formHook = useDocsChatFormContext();
  const [selectedTemplate, setSelectedTemplate] = useState<DocsTemplate | null>(
    null
  );
  const setDialogOpen = useDialogStore((state) => state.setDialogOpen);

  const setIsFullViewOpen = useCallback(
    () => setDialogOpen(DialogName.DOCS_INSPIRATION_FULL_VIEW, true),
    [setDialogOpen]
  );

  const handleOpenFullView = (template: DocsTemplate) => {
    setSelectedTemplate(template);
    setIsFullViewOpen();
  };

  const cols = useMemo(() => {
    if (isDesktopExtraLarge) return COLS_DESKTOP_EXTRA_LARGE;
    if (isDesktop) return COLS_DESKTOP;
    if (isLaptop) return COLS_LAPTOP;
    return COLS_TABLET;
  }, [isDesktop, isLaptop, isDesktopExtraLarge]);

  const handleCreateBlankDocument = async () => {
    formHook.reset();
    await createRevisionHandler();
  };

  return {
    cols,
    createRevisionHandler: handleCreateBlankDocument,
    handleOpenFullView,
    selectedTemplate,
    setSelectedTemplate,
  };
};
