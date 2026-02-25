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

import { useDocsChatContext } from '@/contexts/ai-docs/docs-chat-context';
import { SessionDetailKey } from '@/contexts/ai-docs/docs-chat-context/docs-chat-context.constants';
import { useDocsEditorContext } from '@/contexts/ai-docs/docs-editor-context';

import { FONT_FAMILY_OPTIONS } from './font-family.constants';
import {
  findFontFamilyFromPosition,
  findFontFamilyInNode,
  parseFontFamily,
} from './font-family.utils';

export const FontFamilyDropdown: FC = () => {
  const { editor, editorStateVersion } = useDocsEditorContext();
  const { trackDetail } = useDocsChatContext();
  const savedSelectionRef = useRef<{ from: number; to: number } | null>(null);

  const fontFamily = useMemo(() => {
    if (!editor) return FONT_FAMILY_OPTIONS[0];

    const textStyleFontFamily = editor.getAttributes('textStyle')?.fontFamily;
    if (textStyleFontFamily) return parseFontFamily(textStyleFontFamily);

    const { selection } = editor.state;
    const $pos = selection.$from;
    const marks = $pos.marks();
    const fontFamilyFromMarks = marks.reduce<string | null>((found, mark) => {
      if (found) return found;
      if (mark.type.name === 'textStyle' && mark.attrs.fontFamily) {
        return mark.attrs.fontFamily;
      }
      return null;
    }, null);

    if (fontFamilyFromMarks) return parseFontFamily(fontFamilyFromMarks);

    const contentNode = selection.content().content.content[0];
    let rawFontFamily = findFontFamilyInNode(contentNode?.toJSON());

    if (!rawFontFamily) {
      rawFontFamily = findFontFamilyFromPosition(selection.$from);
    }

    return parseFontFamily(rawFontFamily);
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

  const handleFontFamilyChange = useCallback(
    (value: string) => {
      if (!editor) return;

      if (savedSelectionRef.current) {
        const { from, to } = savedSelectionRef.current;
        editor
          .chain()
          .focus()
          .setTextSelection({ from, to })
          .setFontFamily(value)
          .run();
        editor.chain().focus().setFontFamily(value).run();
      }
      trackDetail(SessionDetailKey.FONT_FAMILY_USED, value);
    },
    [editor, trackDetail]
  );

  return (
    <DropdownMenu onOpenChange={handleOpenChange}>
      <DropdownMenuTrigger className="flex h-[30px] w-[102px] items-center gap-1.5 truncate rounded-xl border border-primary px-3 py-2 text-label-sm text-tertiary ring-0 hover:bg-fill data-[state=open]:bg-fill-secondary data-[state=open]:ring-0 data-[state=open]:hover:bg-fill">
        <div className="truncate">{fontFamily}</div>
        <DropdownMenuIcon animate={false} className="size-2 text-secondary" />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        side="bottom"
        className="h-55 gap-2.5 overflow-y-auto p-2"
      >
        {FONT_FAMILY_OPTIONS.sort((a, b) => a.localeCompare(b)).map(
          (fontFamilyOption) => (
            <DropdownMenuItem
              key={fontFamilyOption}
              className={cn('flex w-full items-center gap-2 px-2 py-1.5', {
                'bg-fill-variant-active': fontFamilyOption === fontFamily,
              })}
              onClick={() => handleFontFamilyChange(fontFamilyOption)}
            >
              {fontFamilyOption}
            </DropdownMenuItem>
          )
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
