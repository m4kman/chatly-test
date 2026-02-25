import type { Level } from '@tiptap/extension-heading';
import type { FC } from 'react';
import { cn } from '@repo/ui/cn';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuIcon,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@repo/ui/dropdown-menu';
import { useCallback, useMemo, useRef } from 'react';

import { useDocsEditorContext } from '@/contexts/ai-docs/docs-editor-context';

import { FONT_STYLE_OPTIONS } from './font-style.constants';

export const FontStyleDropdown: FC = () => {
  const { editor, editorStateVersion } = useDocsEditorContext();
  const savedSelectionRef = useRef<{ from: number; to: number } | null>(null);

  const currentStyle = useMemo(() => {
    if (!editor) return FONT_STYLE_OPTIONS[0].label;

    for (let level = 1; level <= 3; level++) {
      if (editor.isActive('heading', { level })) {
        const option = FONT_STYLE_OPTIONS.find((opt) => opt.level === level);
        return option?.label ?? FONT_STYLE_OPTIONS[0].label;
      }
    }

    return FONT_STYLE_OPTIONS[0].label;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editor, editorStateVersion]);

  const handleOpenChange = useCallback(
    (open: boolean) => {
      if (open && editor) {
        const { from, to } = editor.state.selection;
        savedSelectionRef.current = { from, to };
      }
    },
    [editor]
  );

  const handleFontStyleChange = useCallback(
    (level: Level) => {
      if (!editor) return;

      if (savedSelectionRef.current) {
        const { from, to } = savedSelectionRef.current;
        const chain = editor.chain().focus().setTextSelection({ from, to });

        if (level === (0 as Level)) {
          chain.setParagraph().run();
        } else {
          chain.setHeading({ level }).run();
        }
      } else if (level === (0 as Level)) {
        editor.chain().focus().setParagraph().run();
      } else {
        editor.chain().focus().setHeading({ level }).run();
      }
    },
    [editor]
  );

  return (
    <DropdownMenu onOpenChange={handleOpenChange}>
      <DropdownMenuTrigger className="flex h-0.75 w-33 items-center gap-1.5 rounded-xl border border-primary px-3 py-2 text-label-sm text-tertiary ring-0 hover:bg-fill data-[state=open]:bg-fill-secondary data-[state=open]:ring-0 data-[state=open]:hover:bg-fill">
        {currentStyle}
        <DropdownMenuIcon animate={false} className="size-2 text-secondary" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" side="bottom" className="gap-2.5 p-2">
        {FONT_STYLE_OPTIONS.map((fontStyleOption) => (
          <DropdownMenuItem
            key={fontStyleOption.value}
            className={cn('flex w-full items-center gap-2 px-2 py-1.5', {
              'bg-fill-variant-active': fontStyleOption.label === currentStyle,
            })}
            onClick={() => handleFontStyleChange(fontStyleOption.level)}
          >
            {fontStyleOption.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
