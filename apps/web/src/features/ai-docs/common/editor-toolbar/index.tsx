import type { FC } from 'react';
import { BucketColorIcon } from '@repo/icons/bucket-color-icon';
import { DecreaseIndentIcon } from '@repo/icons/decrease-indent-icon';
import { IncreaseIndentIcon } from '@repo/icons/increase-indent-icon';
import { RedoIcon } from '@repo/icons/redo-icon';
import { TextColorIcon } from '@repo/icons/text-color-icon';
import { UndoIcon } from '@repo/icons/undo-icon';
import { Button } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuIcon,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@repo/ui/dropdown-menu';
import { WithTooltip } from '@repo/ui/tooltip';

import { DOCS_WIDTHS } from '@/constants/docs';

import { AlignmentDropdown } from './alignment-dropdown';
import { ColorPicker } from './common/color-picker';
import { FontFamilyDropdown } from './font-family-dropdown';
import { FontSizeDropdown } from './font-size-dropdown';
import { FontStyleDropdown } from './font-style-dropdown';
import { ImageUpload } from './image-upload';
import { LineHeightMenu } from './line-height-menu';
import { LinkMenu } from './link-menu';
import { ListDropdown } from './list-dropdown';
import { MarginMenu } from './margin-menu';
import { TableMenu } from './table-menu';
import { useEditorToolbar } from './use-editor-toolbar';
import { UtilityTools } from './utility-tools';

export const EditorToolbar: FC = () => {
  const {
    isToolbarExpanded,
    setIsToolbarExpanded,
    shouldshowExpandButton,
    toolbarRef,
    handleUndo,
    handleRedo,
    disabledUndo,
    disabledRedo,
    handleDecreaseIndent,
    handleIncreaseIndent,
    handleBackgroundColorChange,
    activeBackroundColor,
    handleTextColorChange,
    activeTextColor,
    handleDocWidthChange,
    docsWidth,
  } = useEditorToolbar();

  return (
    <div
      className={cn(
        'flex h-11 w-full items-start justify-between gap-2 rounded-3xl border border-primary bg-surface-variant px-3 py-1 shadow-sm transition-all duration-300 dark:bg-surface-tertiary',
        { 'h-auto': isToolbarExpanded }
      )}
      ref={toolbarRef}
    >
      <div
        className={cn(
          'flex h-8 w-full flex-wrap items-center justify-start gap-2 overflow-hidden transition-all duration-300',
          { 'h-auto': isToolbarExpanded }
        )}
      >
        <div className="flex h-full gap-1">
          <WithTooltip content="Undo">
            <Button
              variant="icon-ghost"
              size="icon-xs"
              onClick={handleUndo}
              disabled={disabledUndo}
              className="size-7.5 [&>svg]:size-4.5 [&>svg]:stroke-[1.2px]"
            >
              <UndoIcon />
            </Button>
          </WithTooltip>
          <WithTooltip content="Redo">
            <Button
              variant="icon-ghost"
              size="icon-xs"
              className="size-7.5 [&>svg]:size-4.5 [&>svg]:stroke-[1.2px]"
              onClick={handleRedo}
              disabled={disabledRedo}
            >
              <RedoIcon />
            </Button>
          </WithTooltip>
        </div>
        <div className="h-3 w-[1.5px] rounded-full border-r border-primary" />
        <div className="flex h-full items-center gap-1">
          <DropdownMenu>
            <DropdownMenuTrigger className="hidden h-7.5 w-fit items-center gap-1.5 rounded-xl border border-primary px-3 py-1 text-label-sm text-tertiary ring-0 hover:bg-fill data-[state=open]:bg-fill-secondary data-[state=open]:ring-0 data-[state=open]:hover:bg-fill desktop-sm:flex">
              {docsWidth === 0
                ? 'Fit'
                : `${DOCS_WIDTHS.find((width) => width.value === docsWidth)?.label}`}
              <DropdownMenuIcon
                animate={false}
                className="size-2 text-secondary"
              />
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="start"
              side="bottom"
              className="gap-2.5 p-2"
            >
              {DOCS_WIDTHS.map((width) => (
                <DropdownMenuItem
                  key={width.value}
                  className="py1.5 flex w-full items-center gap-2 px-2"
                  onClick={() => handleDocWidthChange(width.value)}
                >
                  {width.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <FontStyleDropdown />
          <FontFamilyDropdown />
        </div>
        <div className="h-3 w-[1.5px] rounded-full border-r border-primary" />
        <FontSizeDropdown />
        <div className="h-3 w-[1.5px] rounded-full border-r border-primary" />
        <div className="flex h-full gap-1">
          <UtilityTools />
          <WithTooltip content="Text color">
            <ColorPicker
              heading="Text color"
              icon={<TextColorIcon underlineColor={activeTextColor} />}
              activeColor={activeTextColor}
              onColorChange={handleTextColorChange}
            />
          </WithTooltip>
        </div>

        <div className="h-3 w-[1.5px] rounded-full border-r border-primary" />
        <div className="flex h-full gap-1">
          <WithTooltip content="Link">
            <LinkMenu />
          </WithTooltip>
          <WithTooltip content="Image upload">
            <ImageUpload />
          </WithTooltip>
        </div>
        <div className="h-3 w-[1.5px] rounded-full border-r border-primary" />
        <div className="flex h-full gap-1">
          <WithTooltip content="Alignment">
            <AlignmentDropdown />
          </WithTooltip>
          <WithTooltip content="List">
            <ListDropdown />
          </WithTooltip>
        </div>
        <div className="h-3 w-[1.5px] rounded-full border-r border-primary" />
        <WithTooltip content="Increase indent">
          <Button
            variant="icon-ghost"
            size="icon-xs"
            className="size-7.5 [&>svg]:size-4.5 [&>svg]:stroke-[1.2px]"
            onClick={handleIncreaseIndent}
          >
            <IncreaseIndentIcon />
          </Button>
        </WithTooltip>
        <WithTooltip content="Decrease indent">
          <Button
            variant="icon-ghost"
            size="icon-xs"
            className="size-7.5 [&>svg]:size-4.5 [&>svg]:stroke-[1.2px]"
            onClick={handleDecreaseIndent}
          >
            <DecreaseIndentIcon />
          </Button>
        </WithTooltip>
        <div className="h-3 w-[1.5px] rounded-full border-r border-primary" />
        <WithTooltip content="Line height">
          <LineHeightMenu />
        </WithTooltip>
        <WithTooltip content="Margin">
          <MarginMenu />
        </WithTooltip>
        <div className="h-3 w-[1.5px] rounded-full border-r border-primary" />
        <WithTooltip content="Highlight color">
          <ColorPicker
            heading="Highlight color"
            icon={<BucketColorIcon underlineColor={activeBackroundColor} />}
            activeColor={activeBackroundColor}
            onColorChange={handleBackgroundColorChange}
          />
        </WithTooltip>
        <div className="h-3 w-[1.5px] rounded-full border-r border-primary" />
        <WithTooltip content="Table">
          <TableMenu />
        </WithTooltip>
      </div>
      {shouldshowExpandButton && (
        <WithTooltip
          content={isToolbarExpanded ? 'Collapse toolbar' : 'Expand toolbar'}
        >
          <Button
            variant="icon-ghost"
            shape="pill"
            size="xs"
            onClick={() => setIsToolbarExpanded(!isToolbarExpanded)}
          >
            <DropdownMenuIcon
              className={cn(
                'transition-transform duration-300',
                isToolbarExpanded ? 'rotate-180' : 'rotate-0'
              )}
            />
          </Button>
        </WithTooltip>
      )}
    </div>
  );
};
