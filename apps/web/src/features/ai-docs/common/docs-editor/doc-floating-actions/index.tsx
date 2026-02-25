import type { Editor } from '@tiptap/react';
import type { FC } from 'react';
import { Button } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';
import { BubbleMenu } from '@tiptap/react/menus';

import { Fragment } from 'react';
import { DOC_FLOATING_ACTIONS } from './doc-floating-actions.constants';
import { FloatingPromptInput } from './floating-prompt-input';
import { useDocFloatingActions } from './use-doc-floating-actions';

interface DocFloatingActionsProps {
  editor: Editor;
}

export const DocFloatingActions: FC<DocFloatingActionsProps> = ({ editor }) => {
  const {
    handleAction,
    shouldShow,
    shouldShowFloatingActions,
    getReferencedVirtualElement,
    formHook,
    handleSubmitPrompt,
    hasPrompt,
  } = useDocFloatingActions(editor);

  if (!shouldShow) return null;

  return (
    <BubbleMenu
      editor={editor}
      shouldShow={(props) =>
        shouldShowFloatingActions({ editorBubbleMenu: props.editor })
      }
      getReferencedVirtualElement={getReferencedVirtualElement}
      options={{ strategy: 'fixed', placement: 'bottom', offset: 8 }}
    >
      <div
        className={cn(
          'flex min-w-86.25 flex-col items-center justify-center gap-2 rounded-3xl border border-primary bg-surface-elevated p-2 shadow-sm',
          hasPrompt && 'gap-0'
        )}
      >
        <FloatingPromptInput
          formHook={formHook}
          onSubmit={handleSubmitPrompt}
          hasPrompt={hasPrompt}
        />
        <div className="flex items-center justify-center gap-2 rounded-xl">
          {!hasPrompt &&
            DOC_FLOATING_ACTIONS.map((action, index) => (
              // eslint-disable-next-line react/no-array-index-key
              <Fragment key={index}>
                {index !== 0 && (
                  <div className="h-3 w-[1.5px] rounded-full border-r border-primary" />
                )}
                <Button
                  key={action.prompt}
                  variant="ghost"
                  size="xs"
                  shape="rect"
                  onClick={() => handleAction(action.prompt, action.label)}
                >
                  <action.icon /> {action.label}
                </Button>
              </Fragment>
            ))}
        </div>
      </div>
    </BubbleMenu>
  );
};
