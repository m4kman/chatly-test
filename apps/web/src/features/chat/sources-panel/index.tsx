import { CrossIcon } from '@repo/icons/cross';
import { cn } from '@repo/ui/cn';

import {
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRoot,
} from '@/components/sidebar';

import { SourcesTabs } from './sources-tabs';
import { useSourcesPanel } from './use-sources-panel';

export const SourcesPanel = () => {
  const { isOpen, close, isBannerVisible, sources } = useSourcesPanel();

  return (
    <SidebarProvider open={isOpen} defaultOpen={false}>
      <SidebarRoot
        side="right"
        collapsible="offcanvas"
        variant="sidebar"
        className={cn(
          'box-content scrollbar-none border-l border-secondary group-data-[collapsible=offcanvas]:w-(--sources-panel-width-tablet) desktop-sm:w-(--sources-panel-width)',
          {
            'top-0 laptop:top-(--global-banner-height) laptop:block!':
              isBannerVisible && isOpen,
            'h-full tablet:h-[calc(100dvh-var(--global-banner-height))]':
              isBannerVisible,
            'hidden!': !isOpen,
          }
        )}
      >
        <div className="h-full bg-primary">
          <SidebarHeader className="flex flex-row items-center justify-between p-0">
            <SidebarMenu>
              <SidebarMenuItem className="flex w-full flex-row items-center justify-between border-b border-secondary py-2 pr-3 pl-4">
                <p className="text-label-md font-medium">Web Sources</p>
                <SidebarMenuButton
                  className="flex size-9 items-center justify-center rounded-full hover:bg-fill-secondary [&>svg]:size-5"
                  onClick={close}
                >
                  <CrossIcon />
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarHeader>
          <SidebarContent className="scrollbar-none h-[calc(100%-var(--navbar-height))] overflow-y-auto p-4">
            <SourcesTabs sources={sources} />
          </SidebarContent>
        </div>
      </SidebarRoot>
    </SidebarProvider>
  );
};
