'use client';

import { LOCAL_STORAGE_KEYS } from '@repo/constants/local-storage';
import { ABSOLUTE_ROUTES, IMAGINE_ROUTES } from '@repo/constants/routes';
import { ArrowUpRightIcon } from '@repo/icons/arrow-up-right';
import { ImagineColoredIcon } from '@repo/icons/imagine-colored-icon';
import { XIcon } from '@repo/icons/x';
import { Button } from '@repo/ui/button';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useGenerateImagineHash } from '@/hooks/auth/use-generate-imagine-hash';
import { useUserSubscriptionInfo } from '@/hooks/subscription/use-user-subscription-info';
import { useUserStoreContext } from '@/stores/user-store';
import { Spinner } from '../spinner';
import { toast } from '../toast';

export const ImagineTouchpoint = () => {
  const [isClosed, setIsClosed] = useState(true);
  const { isSubscriptionActive } = useUserSubscriptionInfo();
  const pathname = usePathname();
  const user = useUserStoreContext((state) => state.user);

  const {
    mutateAsync: generateImagineHashMutation,
    isPending: isGenerateImagineHashPending,
  } = useGenerateImagineHash();

  useEffect(() => {
    if (
      !isSubscriptionActive ||
      !user ||
      (pathname !== ABSOLUTE_ROUTES.ROOT && pathname !== ABSOLUTE_ROUTES.CHAT)
    ) {
      setIsClosed(true);
      return;
    }

    const storedValue = localStorage.getItem(
      LOCAL_STORAGE_KEYS.IMAGINE_TOUCHPOINT_CLOSED
    );
    if (storedValue === 'true') {
      setIsClosed(true);
      return;
    }

    setIsClosed(false);
  }, [isSubscriptionActive, pathname, user]);

  if (isClosed) return null;

  return (
    <div className="absolute right-auto bottom-0 left-auto z-100 hidden size-fit items-center justify-center tablet:flex">
      <div className="pointer-events-none absolute -top-10 left-1/4 h-36 w-80 -rotate-6 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(182,148,234,0.14)_0%,rgba(204,152,248,0.07)_40%,transparent_70%)] blur-2xl" />
      <div className="pointer-events-none absolute -top-2 left-1/3 h-28 w-72 rotate-3 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(190,160,240,0.08)_0%,transparent_60%)] blur-xl" />
      <div className="relative max-w-[343px] overflow-hidden rounded-t-2xl border border-primary bg-surface-variant tablet:max-w-[544px]">
        <div className="pointer-events-none absolute -top-10 left-1/4 h-36 w-80 -rotate-6 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(182,148,234,0.14)_0%,rgba(204,152,248,0.07)_40%,transparent_70%)] blur-2xl" />
        <div className="pointer-events-none absolute -top-2 left-1/3 h-28 w-72 rotate-3 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(190,160,240,0.08)_0%,transparent_60%)] blur-xl" />
        <div className="flex">
          <div className="w-0" />
          <div className="mt-3.5 flex h-[30px] w-[200px]">
            <div className="relative w-[20px]">
              <div className="absolute -right-px bottom-0 z-100 size-3 rotate-45 rounded-r-full border border-t-transparent border-r-secondary border-b-transparent border-l-transparent" />
              <div className="absolute right-[-6px] bottom-0 z-99 h-[5px] w-1.5 bg-surface-variant" />
              <div className="absolute right-[4px] bottom-0 h-full w-[16px] border-b border-b-secondary" />
            </div>
            <div className="h-full w-[160px] rounded-t-lg border border-secondary border-b-transparent" />
            <div className="relative w-[20px]">
              <div className="absolute bottom-0 -left-px z-100 size-3 -rotate-45 rounded-l-full border border-t-transparent border-r-transparent border-b-transparent border-l-secondary"></div>
              <div className="absolute bottom-0 left-[-6px] z-99 h-[5px] w-1.5 bg-surface-variant dark:bg-[#1b1a1c]"></div>
              <div className="absolute bottom-0 left-[5px] h-full w-[15px] border-b border-b-secondary"></div>
            </div>
          </div>
          <div className="w-full border-b border-b-secondary" />
        </div>

        <Button
          variant="icon-ghost"
          size="icon-xs"
          shape="pill"
          onClick={() => {
            localStorage.setItem(
              LOCAL_STORAGE_KEYS.IMAGINE_TOUCHPOINT_CLOSED,
              'true'
            );
            setIsClosed(true);
          }}
          className="absolute top-2 right-2 z-10"
          aria-label="Close"
        >
          <XIcon className="size-3" />
        </Button>
        <div className="relative z-1 bg-surface-variant">
          <div className="relative z-1 flex flex-col items-center gap-3 px-2 pt-2 pb-3 tablet:flex-row">
            <div className="flex shrink-0 items-center justify-center p-2">
              <ImagineColoredIcon className="size-[60px]" />
            </div>

            <div className="flex min-w-0 flex-col gap-1 text-center tablet:flex-1 tablet:text-left">
              <p className="text-label-md text-primary">
                Your subscription plan includes access to Imagine Art!
              </p>
              <p className="truncate text-label-sm text-tertiary">
                Use your credits seamlessly across both products.
              </p>
            </div>

            <button
              className="hover:bg-secondary pointer-events-auto flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-secondary px-2.5 py-1.5 text-label-md leading-0 font-medium text-primary"
              onClick={() => {
                generateImagineHashMutation(undefined, {
                  onSuccess: (response) => {
                    if (response.code === 'error') {
                      toast.error('Failed to redirect. Try again later.');
                      return;
                    }

                    window.open(
                      `${IMAGINE_ROUTES.ROOT}?hash=${response.data?.result.hash}`,
                      '_blank'
                    );
                  },
                });
              }}
            >
              Try Now
              {isGenerateImagineHashPending ? (
                <Spinner />
              ) : (
                <ArrowUpRightIcon className="size-[18px]" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
