'use client';

import type { FC } from 'react';
import type { SettingsProps } from '../settings.types';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { QuestionChatIcon } from '@repo/icons/question-chat-icon';
import { Button } from '@repo/ui/button';
import { Sheet, SheetContent } from '@repo/ui/sheet';
import { Tabs, TabsList, TabsTrigger } from '@repo/ui/tabs';

import Link from 'next/link';
import { VisuallyHiddenItems } from '@/components/visually-hidden-items';
import { VisuallyHiddenItemVariant } from '@/components/visually-hidden-items/visually-hidden-items.types';
import { SettingsContent } from '../common/settings-content';
import { SETTINGS_SIDEBAR_TABS } from '../settings.constants';

export const SettingsSheet: FC<SettingsProps> = ({
  isOpen,
  setIsOpen,
  settingsTab,
}) => {
  const handleClose = () => setIsOpen(false);

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetContent
        side="bottom"
        className="flex h-[90dvh] w-full flex-col rounded-t-3xl p-0"
      >
        <VisuallyHiddenItems
          variant={VisuallyHiddenItemVariant.Dialog}
          title="Settings"
          description="Settings"
        />
        <Tabs defaultValue={settingsTab} className="flex size-full flex-col">
          <div className="flex flex-1 flex-col overflow-y-auto">
            <SettingsContent onClose={handleClose} />
          </div>

          <div className="flex w-full justify-center bg-surface">
            <div className="flex w-fit items-center justify-center gap-4 border-t border-primary px-4 py-3">
              <TabsList className="flex h-fit w-fit items-center justify-center gap-4 border-none">
                {SETTINGS_SIDEBAR_TABS.map((tab) => (
                  <TabsTrigger
                    key={tab.value}
                    value={tab.value}
                    className="flex size-10 items-center justify-center rounded-[10px] p-0 text-primary data-[state=active]:bg-fill-tertiary"
                    disabled={tab.isComingSoon}
                    startSlot={tab.icon}
                  />
                ))}
              </TabsList>

              <div className="h-4 w-0.5 bg-[rgb(var(--border-tertiary))]" />
              <Link href={ABSOLUTE_ROUTES.SUPPORT}>
                <Button
                  variant="icon-ghost-secondary"
                  size="md"
                  shape="rect"
                  onClick={handleClose}
                >
                  <QuestionChatIcon className="size-4 shrink-0 stroke-[1.5]" />
                </Button>
              </Link>
            </div>
          </div>
        </Tabs>
      </SheetContent>
    </Sheet>
  );
};
