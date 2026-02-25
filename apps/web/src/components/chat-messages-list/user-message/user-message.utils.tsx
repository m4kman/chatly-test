import type { MarkdownComponents } from '@repo/types/markdown';
import type { ReactNode } from 'react';
import { memo } from 'react';
import { Streamdown } from 'streamdown';

const UnorderedList = memo(({ children }: { children?: ReactNode }) => (
  <ul className="mt-0 ml-3 flex list-outside list-disc flex-col pl-3">
    {children}
  </ul>
));
UnorderedList.displayName = 'UnorderedList';

const OrderedList = memo(({ children }: { children?: ReactNode }) => (
  <ol className="mt-0 ml-3 flex list-outside list-decimal flex-col pl-3">
    {children}
  </ol>
));
OrderedList.displayName = 'OrderedList';

const ListItem = memo(({ children }: { children?: ReactNode }) => (
  <li className="m-0 p-0 text-body-sm font-normal">{children}</li>
));
ListItem.displayName = 'ListItem';

const Paragraph = memo(({ children }: { children?: ReactNode }) => (
  <span>{children}</span>
));
Paragraph.displayName = 'Paragraph';

const USER_MESSAGE_MARKDOWN_COMPONENTS: MarkdownComponents = {
  ul: UnorderedList,
  ol: OrderedList,
  li: ListItem,
  p: Paragraph,
};

type ContentBlock =
  | { type: 'text'; content: string; id: string }
  | { type: 'list'; content: string; id: string }
  | { type: 'empty'; count: number; id: string };

// Pre-compiled regexes for better performance (avoid recreation on each call)
const UNORDERED_LIST_REGEX = /^[-*+]\s/;
const ORDERED_LIST_REGEX = /^\d+\.\s/;

// Check if a line is a list item (unordered: -, *, + or ordered: 1., 2., etc.)
const isListLine = (trimmedLine: string): boolean =>
  UNORDERED_LIST_REGEX.test(trimmedLine) ||
  ORDERED_LIST_REGEX.test(trimmedLine);

// Parse text into blocks: list blocks, text blocks, and empty line blocks
// Optimized to use array mutation instead of spread for O(n) instead of O(n²)
const parseContentBlocks = (text: string): ContentBlock[] => {
  const lines = text.split('\n');
  const blocks: ContentBlock[] = [];
  // Use arrays to collect lines, then join at the end (more efficient than repeated string concatenation)
  let currentTextLines: string[] = [];
  let currentListLines: string[] = [];
  let currentEmptyCount = 0;
  let currentBlockType: 'text' | 'list' | 'empty' | null = null;
  let blockStartIndex = 0;

  const flushCurrentBlock = () => {
    if (currentBlockType === 'text' && currentTextLines.length > 0) {
      blocks.push({
        type: 'text',
        content: currentTextLines.join('\n'),
        id: `text-${blockStartIndex}`,
      });
      currentTextLines = [];
    } else if (currentBlockType === 'list' && currentListLines.length > 0) {
      blocks.push({
        type: 'list',
        content: currentListLines.join('\n'),
        id: `list-${blockStartIndex}`,
      });
      currentListLines = [];
    } else if (currentBlockType === 'empty' && currentEmptyCount > 0) {
      blocks.push({
        type: 'empty',
        count: currentEmptyCount,
        id: `empty-${blockStartIndex}`,
      });
      currentEmptyCount = 0;
    }
  };

  lines.forEach((line, lineIndex) => {
    const trimmed = line.trim();
    const isEmpty = trimmed === '';
    const isList = !isEmpty && isListLine(trimmed);

    if (isEmpty) {
      if (currentBlockType !== 'empty') {
        flushCurrentBlock();
        currentBlockType = 'empty';
        blockStartIndex = lineIndex;
      }
      currentEmptyCount += 1;
    } else if (isList) {
      if (currentBlockType !== 'list') {
        flushCurrentBlock();
        currentBlockType = 'list';
        blockStartIndex = lineIndex;
      }
      currentListLines.push(line);
    } else {
      if (currentBlockType !== 'text') {
        flushCurrentBlock();
        currentBlockType = 'text';
        blockStartIndex = lineIndex;
      }
      currentTextLines.push(line);
    }
  });

  // Flush any remaining block
  flushCurrentBlock();

  return blocks;
};

// Pre-generate br elements for common counts to avoid recreation
const BR_ELEMENTS_CACHE: ReactNode[][] = [];
const MAX_CACHED_BR_COUNT = 10;

// Initialize cache with pre-generated br elements
for (let i = 0; i <= MAX_CACHED_BR_COUNT; i += 1) {
  const brs: ReactNode[] = [];
  for (let j = 0; j < i; j += 1) {
    brs.push(<br key={j} />);
  }
  BR_ELEMENTS_CACHE.push(brs);
}

// Get br elements for a given count, using cache when possible
const getBrElements = (count: number): ReactNode[] => {
  if (count <= MAX_CACHED_BR_COUNT) {
    return BR_ELEMENTS_CACHE[count];
  }
  // For larger counts (rare), generate on demand
  const brs: ReactNode[] = [];
  for (let i = 0; i < count; i += 1) {
    brs.push(<br key={i} />);
  }
  return brs;
};

// Memoized block renderers to avoid recreating elements
const renderListBlock = (block: ContentBlock & { type: 'list' }) => (
  <div key={block.id} className="w-full">
    <Streamdown components={USER_MESSAGE_MARKDOWN_COMPONENTS}>
      {block.content}
    </Streamdown>
  </div>
);

const renderEmptyBlock = (block: ContentBlock & { type: 'empty' }) => (
  <span key={block.id} className="block">
    {getBrElements(block.count)}
  </span>
);

const renderTextBlock = (block: ContentBlock & { type: 'text' }) => (
  <span
    key={block.id}
    className="block text-body-sm wrap-break-word whitespace-pre-wrap"
    style={{ overflowWrap: 'anywhere' }}
  >
    {block.content}
  </span>
);

export const renderUserMessageContent = (text: string): ReactNode[] => {
  const blocks = parseContentBlocks(text);

  return blocks.map((block) => {
    switch (block.type) {
      case 'list':
        return renderListBlock(block);
      case 'empty':
        return renderEmptyBlock(block);
      case 'text':
        return renderTextBlock(block);
      default:
        return null;
    }
  });
};
