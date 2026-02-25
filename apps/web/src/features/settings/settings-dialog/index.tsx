import type { FC } from 'react';
import type { SettingsProps } from '../settings.types';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { ArrowUpRightIcon } from '@repo/icons/arrow-up-right';
import { ChatlyLogo } from '@repo/icons/chatly-icon';
import { PuzzleIcon } from '@repo/icons/puzzle-icon';
import { QuestionChatIcon } from '@repo/icons/question-chat-icon';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { Badge } from '@repo/ui/badge';

import { Dialog, DialogContent } from '@repo/ui/dialog';
import { Tabs, TabsList, TabsTrigger } from '@repo/ui/tabs';
import Link from 'next/link';
import { VisuallyHiddenItems } from '@/components/visually-hidden-items';
import { VisuallyHiddenItemVariant } from '@/components/visually-hidden-items/visually-hidden-items.types';
import { SettingsContent } from '../common/settings-content';
import { SETTINGS_SIDEBAR_TABS } from '../settings.constants';

export const SettingsDialog: FC<SettingsProps> = ({
  isOpen,
  setIsOpen,
  settingsTab,
}) => {
  const handleClose = () => setIsOpen(false);
  const externalLinks = useRemoteConfigStoreContext(
    (state) => state.externalLinks
  );
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent
        className="flex h-[800px] max-h-[85dvh] w-full max-w-[720px] overflow-clip rounded-2xl border-none bg-transparent p-0 ring-0 outline-none desktop-sm:max-w-[1000px]"
        onOpenAutoFocus={(e) => e.preventDefault()}
      >
        <VisuallyHiddenItems
          variant={VisuallyHiddenItemVariant.Dialog}
          title="Settings"
          description="Settings"
        />
        <Tabs
          orientation="vertical"
          defaultValue={settingsTab}
          className="flex size-full"
        >
          <div className="flex min-w-[234px] flex-col justify-between bg-surface px-3 pt-6 pb-3">
            <div className="flex flex-col">
              <div className="mb-3 w-full py-1 pl-2">
                <ChatlyLogo className="text-primary" />
              </div>
              <TabsList className="flex h-fit w-full flex-col items-start gap-1 border-none">
                {SETTINGS_SIDEBAR_TABS.map((item) => (
                  <TabsTrigger
                    key={item.value}
                    value={item.value}
                    className="h-8 w-full flex-row justify-start rounded-xl border-transparent py-1.5 pr-1.5 pl-2 text-secondary hover:bg-fill-secondary-hover disabled:border-transparent data-[state=active]:bg-fill-secondary-hover data-[state=active]:text-primary"
                    disabled={item.isComingSoon}
                    startSlot={item.icon}
                  >
                    <div className="flex w-[164px] flex-1 items-center justify-between gap-2">
                      {item.label}
                      {item.isComingSoon && (
                        <Badge variant="brand-on-surface" className="ml-auto">
                          Soon
                        </Badge>
                      )}
                    </div>
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>
            <div>
              <Link
                href={externalLinks.CHATLY_EXTENSION}
                onClick={(e) => {
                  e.stopPropagation();
                  setIsOpen(false);
                }}
                target="_blank"
                className="flex w-full items-center justify-between rounded-xl p-2 hover:bg-fill-secondary-hover"
              >
                <div className="flex items-center gap-1 text-label-md font-medium text-secondary">
                  <PuzzleIcon className="size-4 shrink-0 stroke-[1.5]" />
                  Extension
                </div>
                <ArrowUpRightIcon />
              </Link>
              <Link
                href={ABSOLUTE_ROUTES.SUPPORT}
                onClick={() => setIsOpen(false)}
                className="flex w-full items-center justify-between rounded-xl p-2 hover:bg-fill-secondary-hover"
              >
                <div className="flex items-center gap-1 text-label-md font-medium text-secondary">
                  <QuestionChatIcon className="size-4 shrink-0 stroke-[1.5]" />
                  Get help
                </div>
                <ArrowUpRightIcon />
              </Link>
            </div>
          </div>
          <SettingsContent onClose={handleClose} />
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};
