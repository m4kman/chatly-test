'use client';

import type { FC } from 'react';
import { cn } from '@repo/ui/cn';
import { Dialog, DialogContent } from '@repo/ui/dialog';
import { Skeleton } from '@repo/ui/skeleton';
import Image from 'next/image';
import Link from 'next/link';

import { VisuallyHiddenItems } from '@/components/visually-hidden-items';
import { VisuallyHiddenItemVariant } from '@/components/visually-hidden-items/visually-hidden-items.types';
import { ImageGenPromptBox } from '@/layouts/image-generation-layout/image-gen-prompt-box';
import { ImageGenStatus } from '@/types/image-generation';

import { FullViewAssetsList } from './full-view-assets-list';
import { FullViewTopBar } from './full-view-top-bar';
import { AdjustDropdownContent } from './full-view-top-bar/adjust-dropdown/adjust-dropdown-content';
import { useFullViewModal } from './use-full-view-modal';

export const FullViewModal: FC = () => {
  const {
    open,
    setOpen,
    currentAsset,
    currentAspectRatio,
    canvasRef,
    promptBoxRef,
    adjustmentFormHook,
    isAdjustDropdownOpen,
    createCheckpoint,
    handleUndo,
    canUndo,
    handleAdjustClick,
    isImageLoaded,
    handleOutsideClick,
    externalLinks,
    isOnlyMobile,
  } = useFullViewModal();

  return (
    <Dialog open={open} onOpenChange={setOpen} modal>
      <DialogContent
        showOverlay={false}
        className="flex h-dvh w-screen max-w-screen overflow-hidden rounded-none border-none bg-primary ring-0 duration-100! tablet:px-4"
        onOpenAutoFocus={(e) => e.preventDefault()}
      >
        {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions */}
        <div
          onClick={handleOutsideClick}
          className="relative flex size-full flex-col items-center gap-4 tablet:gap-6"
        >
          <div className="inset-0 top-16 z-50 mr-4 ml-auto hidden size-12 bg-linear-to-b from-[rgb(var(--bg-primary))] via-[rgb(var(--bg-primary))]/75 to-[rgb(var(--bg-primary))]/0 tablet:fixed" />
          <div className="inset-0 bottom-16 z-50 mt-auto mr-4 ml-auto hidden size-12 bg-linear-to-t from-[rgb(var(--bg-primary))] via-[rgb(var(--bg-primary))]/75 to-[rgb(var(--bg-primary))]/0 tablet:fixed" />
          <VisuallyHiddenItems
            title="Full View Image Carousel"
            description="Shows a carousel of different aspect ratio images"
            variant={VisuallyHiddenItemVariant.Dialog}
          />
          <FullViewTopBar
            asset={currentAsset}
            adjustmentFormHook={adjustmentFormHook}
            canvasRef={canvasRef}
            isAdjustDropdownOpen={isAdjustDropdownOpen}
            handleAdjustClick={handleAdjustClick}
            onUndo={handleUndo}
            canUndo={canUndo}
            onCreateCheckpoint={createCheckpoint}
          />
          <div className="flex h-full w-full items-center justify-center overflow-hidden px-4 tablet:px-24 xl:px-32">
            <div className="relative flex size-full items-center justify-center overflow-hidden rounded-lg">
              {currentAsset?.message === ImageGenStatus.FINISHED ? (
                <>
                  <Image
                    fill
                    src={currentAsset.url.thumbnail[0]}
                    alt="Generated Asset"
                    className={cn(
                      '-z-1 mx-auto my-auto max-h-fit max-w-fit rounded-lg object-contain',
                      {
                        hidden: isImageLoaded,
                      }
                    )}
                    loading="eager"
                  />
                  <canvas
                    ref={canvasRef}
                    className="max-h-full max-w-full rounded-lg"
                    style={{ display: 'block' }}
                  />
                </>
              ) : (
                <Skeleton
                  className="h-full w-auto max-w-full rounded-lg bg-surface duration-1000"
                  style={{
                    aspectRatio: currentAspectRatio.value.replace(':', '/'),
                  }}
                />
              )}
            </div>
          </div>
          <div
            ref={promptBoxRef}
            className={cn(
              'flex w-full flex-col items-center gap-2 px-4 tablet:px-0',
              {
                hidden: isAdjustDropdownOpen && isOnlyMobile,
              }
            )}
          >
            <ImageGenPromptBox />
            <div className="flex pb-2 text-label-sm text-secondary">
              <p className="">Design and edit through chat.</p>&nbsp;
              <Link
                target="_blank"
                href={externalLinks.IMAGE_GENERATION_USE_CASES}
                className="underline"
              >
                Learn more
              </Link>
            </div>
          </div>

          <FullViewAssetsList />
          {isOnlyMobile && isAdjustDropdownOpen && (
            <AdjustDropdownContent
              handleAdjustClick={handleAdjustClick}
              formHook={adjustmentFormHook}
              onUndo={handleUndo}
              canUndo={canUndo}
              onCreateCheckpoint={createCheckpoint}
            />
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
