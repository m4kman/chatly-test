'use client';

import { DesktopCheckIcon } from '@repo/icons/desktop-check-icon';
import { Button } from '@repo/ui/button';
import { PromptBoxHeader } from '@/components/prompt-box-header';
import { DocsChatFormProvider } from '@/contexts/docs-chat-form-context';
import { DocsChatView } from '@/features/ai-docs/docs-chat-view';
import { EditorBottomSheet } from '@/features/ai-docs/editor-bottom-sheet';
import { EditorView } from '@/features/ai-docs/editor-view';
import { useUserStoreContext } from '@/stores/user-store';

import { DocsInspirations } from './docs-inspirations';
import { DocsPromptBox } from './docs-prompt-box';
import { RecentProjects } from './recent-projects';
import { useAiDocsLayout } from './use-ai-docs-layout';

export const AiDocsLayout = () => {
  const {
    username,
    isEditorBottomSheetOpen,
    setIsEditorBottomSheetOpen,
    areMessagesEmpty,
    isDesktopSmall,
    isMobile,
    handleTakeMeHome,
    greetings,
  } = useAiDocsLayout();

  const user = useUserStoreContext((state) => state.user);

  if (isMobile)
    return (
      <div className="flex size-full flex-col items-center justify-center gap-4 bg-primary px-4 py-16">
        <DesktopCheckIcon className="size-28 stroke-[8px] text-tertiary" />
        <div className="flex flex-col items-center justify-center gap-12">
          <div className="flex flex-col items-center justify-center gap-2">
            <p className="text-heading-xs font-medium text-primary">
              Available on Larger Screens
            </p>
            <p className="text-center text-label-lg text-primary">
              To use this feature, open it on a desktop or tablet. You can go
              back home to access other tools in the meantime.
            </p>
          </div>
          <Button
            size="lg"
            variant="primary"
            shape="pill"
            onClick={handleTakeMeHome}
          >
            Take me Home
          </Button>
        </div>
      </div>
    );

  return (
    <DocsChatFormProvider>
      {areMessagesEmpty ? (
        <div className="flex w-full flex-col items-center justify-center gap-16 bg-primary px-4 py-16">
          <div className="flex w-full flex-col items-center justify-center gap-8">
            <PromptBoxHeader
              greetings={greetings}
              className="px-7 tablet:px-3"
            />
            <DocsPromptBox />
          </div>
          <div className="h-px w-full bg-[linear-gradient(90deg,rgb(var(--bg-primary))_0%,rgb(var(--border-primary))_50%,rgb(var(--bg-primary))_100%)]" />
          {user && <RecentProjects />}
          <DocsInspirations />
        </div>
      ) : (
        <div className="flex size-full items-center justify-between bg-primary">
          <DocsChatView
            username={username}
            setIsEditorBottomSheetOpen={setIsEditorBottomSheetOpen}
          />
          <EditorView shouldRenderEditor={isDesktopSmall} />
          <EditorBottomSheet
            isOpen={isEditorBottomSheetOpen}
            setIsOpen={setIsEditorBottomSheetOpen}
            shouldRenderEditor={!isDesktopSmall}
          />
        </div>
      )}
    </DocsChatFormProvider>
  );
};
