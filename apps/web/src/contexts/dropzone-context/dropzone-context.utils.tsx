'use client';

import type { FC } from 'react';
import { ABSOLUTE_ROUTES } from '@repo/constants/routes';
import { ImagesDropIcon } from '@repo/icons/images-drop-icon';

import { useBannerStore } from '@repo/stores/banner-store';
import { cn } from '@repo/ui/cn';
import { usePathname } from 'next/navigation';
import { useSidebar } from '@/components/sidebar';
import { AiChatDropzone } from '@/features/dropzone/ai-chat';
import { ImageGenerationDropzone } from '@/features/dropzone/image-generation';

export const DropzoneOverlay: FC = () => {
  const pathname = usePathname();
  const isImageGenerationPage = pathname.startsWith(ABSOLUTE_ROUTES.IMAGE);
  const { isSidebarOpen } = useSidebar();
  const { isBannerVisible } = useBannerStore();

  return (
    <div
      className={cn(
        'absolute inset-0 top-[calc(var(--navbar-height)+var(--banner-height)+32px)] left-[calc(var(--sidebar-width)+16px)] z-999999 flex h-[calc(100%-var(--navbar-height)-var(--banner-height)-64px)] w-[calc(100%-var(--sidebar-width)-32px)] items-center justify-center rounded-xl border border-dashed border-brand bg-surface-variant/90 bg-[linear-gradient(0deg,rgb(var(--bg-fill-brand-secondary-disabled))_0%,rgb(var(--bg-fill-brand-secondary-disabled))_100%)] shadow-md',

        {
          'left-[calc(var(--sidebar-collapsed-width)+16px)] w-[calc(100%-var(--sidebar-collapsed-width)-32px)]':
            !isSidebarOpen,
          'top-[calc(var(--navbar-height)+32px)] h-[calc(100%-var(--navbar-height)-32px)]':
            !isBannerVisible,
        }
      )}
    >
      <div className="flex flex-col items-center gap-1 px-2.5 py-1">
        <ImagesDropIcon />

        {isImageGenerationPage ? (
          <ImageGenerationDropzone />
        ) : (
          <AiChatDropzone />
        )}
      </div>
    </div>
  );
};
