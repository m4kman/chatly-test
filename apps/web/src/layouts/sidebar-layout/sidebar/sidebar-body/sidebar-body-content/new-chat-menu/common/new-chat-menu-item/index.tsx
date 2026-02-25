import type { StartNewMenuOption } from '@repo/types/remote-config';
import type { FC } from 'react';
import { AtcCtaSource } from '@repo/constants/analytic-events/atc-cta-source';
import { ANALYTICS_SESSION_STORAGE_KEYS } from '@repo/constants/analytic-events/session-storage-keys';
import { DialogName } from '@repo/constants/dialogs';
import { useDialogStore } from '@repo/stores/dialog-store';
import { cn } from '@repo/ui/cn';
import { usePathname } from 'next/navigation';
import { useRouter } from 'next/router';
import { useMemo } from 'react';
import { ProBanner } from '@/components/pro-banner';
import { useChatContext } from '@/contexts/chat-context';
import { useProItem } from '@/hooks/use-pro-item';
import { useTriggerAuthIfNoUser } from '@/hooks/use-trigger-auth';

interface ToolsMenuItemProps {
  item: StartNewMenuOption;
}
export const ToolsMenuItem: FC<ToolsMenuItemProps> = ({ item }) => {
  const { checkProAccessRequirement } = useProItem();
  const { triggerIdChange } = useChatContext();
  const triggerAuthIfNoUser = useTriggerAuthIfNoUser();
  const openProModal = useDialogStore((state) => state.openDialog);
  const isProItem = useMemo(() => {
    return item.isPro && checkProAccessRequirement({ isPro: item.isPro });
  }, [item.isPro, checkProAccessRequirement]);

  const router = useRouter();
  const pathname = usePathname();

  const isActive = useMemo(() => {
    return pathname.includes(item.link);
  }, [item.link, pathname]);

  const handleClick = () => {
    if (isProItem) {
      triggerAuthIfNoUser();

      sessionStorage.setItem(
        ANALYTICS_SESSION_STORAGE_KEYS.POPUP_TRIGGER,
        item.title
      );

      sessionStorage.setItem(
        ANALYTICS_SESSION_STORAGE_KEYS.ATC_CTA_SOURCE,
        AtcCtaSource.NEW_CHAT_MENU
      );
      openProModal(DialogName.PRO_MODAL);
      return;
    }
    if (item.target === 'self' || isActive) {
      triggerIdChange();
      router.push(item.link);
    } else {
      window.open(item.link, item.target);
    }
  };

  return (
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events
    <div
      role="button"
      tabIndex={0}
      className={cn(
        'group/tools-menu-item flex h-auto w-full items-center gap-3 overflow-hidden rounded-xl p-2',
        {
          'border border-primary-hover bg-fill-variant-hover': isActive,
        }
      )}
      onClick={handleClick}
    >
      <div
        className={cn(
          'flex items-center gap-2 rounded-xl border border-primary bg-fill-variant p-2 group-hover/tools-menu-item:border-primary-hover group-hover/tools-menu-item:bg-fill-variant-hover',
          {
            'border-primary-hover bg-fill-variant-hover': isActive,
          }
        )}
      >
        <div
          className="[&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:stroke-[1.5px] [&>svg]:text-primary"
          // eslint-disable-next-line react-dom/no-dangerously-set-innerhtml
          dangerouslySetInnerHTML={{ __html: item.icon }}
        />
      </div>
      <div className="flex w-full flex-col">
        <div className="flex w-full items-center justify-between">
          <p className="text-label-md text-primary">{item.title}</p>
          {isProItem && <ProBanner />}
        </div>
        <p className="line-clamp-1 text-body-sm text-tertiary">
          {item.subTitle}
        </p>
      </div>
    </div>
  );
};
