import type { FC } from 'react';
import { LinkIcon2 } from '@repo/icons/link-icon-2';
import { Button } from '@repo/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@repo/ui/popover';
import { useCallback, useEffect, useState } from 'react';

import { Input } from '@/components/input';
import { useDocsChatContext } from '@/contexts/ai-docs/docs-chat-context';
import { SessionAction } from '@/contexts/ai-docs/docs-chat-context/docs-chat-context.constants';
import { useDocsEditorContext } from '@/contexts/ai-docs/docs-editor-context';

export const LinkMenu: FC = () => {
  const { editor, editorStateVersion } = useDocsEditorContext();
  const { trackAction } = useDocsChatContext();
  const [url, setUrl] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!editor || !isOpen) return;
    const linkAttributes = editor.getAttributes('link');
    setUrl(linkAttributes.href || '');
  }, [editor, isOpen, editorStateVersion]);

  const handleApply = useCallback(() => {
    if (!editor) return;

    if (url.trim()) {
      editor.chain().focus().setLink({ href: url }).run();
      trackAction(SessionAction.HYPERLINK_USED);
    } else {
      editor.chain().focus().unsetLink().run();
    }
    setIsOpen(false);
  }, [editor, url, trackAction]);

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="icon-ghost"
          size="icon-xs"
          className="size-7.5 [&>svg]:size-4.5 [&>svg]:stroke-[1.2px]"
        >
          <LinkIcon2 />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="flex w-76 items-start justify-center gap-2 bg-surface-elevated p-2">
        <Input
          placeholder="Add link"
          startSlot={<LinkIcon2 className="text-tertiary" />}
          size="md"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              handleApply();
            }
          }}
        />
        <Button variant="ghost" shape="pill" size="sm" onClick={handleApply}>
          Apply
        </Button>
      </PopoverContent>
    </Popover>
  );
};
