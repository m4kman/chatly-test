import type { Level } from '@tiptap/extension-heading';

export const FONT_STYLE_OPTIONS = [
  {
    value: '',
    label: 'Normal Text',
    level: 0 as Level,
  },
  {
    value: 'heading-1',
    label: 'Heading 1',
    level: 1,
  },
  {
    value: 'heading-2',
    label: 'Heading 2',
    level: 2,
  },
  {
    value: 'heading-3',
    label: 'Heading 3',
    level: 3,
  },
] satisfies { value: string; label: string; level: Level }[];
