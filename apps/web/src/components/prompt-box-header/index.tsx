'use client';

import type { PropsWithClassName } from '@repo/types/common';
import type { FC } from 'react';
import { FeatureList } from '@repo/constants/features';

import { cn } from '@repo/ui/cn';
import { getCurrentFeature } from '@repo/utils/url';
import { motion } from 'motion/react';
import { usePathname } from 'next/navigation';

import { useRef, useSyncExternalStore } from 'react';
import { ToolsTouchpoint } from '@/components/prompt-box-header/tools-touchpoint';
import { useUserStoreContext } from '@/stores/user-store';
import { LogoAnimation } from './logo-animation';

const emptySubscribe = () => () => {};

interface PromptBoxHeaderProps extends PropsWithClassName {
  greetings: string[];
  showModelDashboard?: boolean;
}

export const PromptBoxHeader: FC<PromptBoxHeaderProps> = ({
  greetings,
  className,
  showModelDashboard = false,
}) => {
  const user = useUserStoreContext((state) => state.user);

  const greetRef = useRef<string | null>(null);

  const greet = useSyncExternalStore(
    emptySubscribe,
    () => {
      if (greetRef.current === null) {
        greetRef.current =
          greetings[Math.floor(Math.random() * greetings.length)];
      }
      return greetRef.current;
    },
    () => null
  );

  const pathname = usePathname();
  const feature = getCurrentFeature(pathname);

  return (
    <div
      className={cn(
        'flex w-full max-w-[768px] flex-col items-start justify-center gap-2 px-3',
        { 'h-full': !showModelDashboard },
        className
      )}
    >
      <div className="flex flex-col gap-0.5">
        {user && (
          <motion.div
            className="flex items-center gap-1"
            layout
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <div className="p-1">
              <LogoAnimation className="size-6" />
            </div>
            <motion.h1
              className="text-center text-heading-xs text-primary tablet:text-heading-sm"
              initial={{ opacity: 0, filter: 'blur(4px)' }}
              animate={{ opacity: 1, filter: 'blur(0px)' }}
              transition={{
                duration: 0.6,
                delay: 1.6,
                ease: [0.25, 0.1, 0.25, 1],
              }}
            >
              Hi <span className="capitalize">{user.name.split(' ')[0]}</span>,
            </motion.h1>
          </motion.div>
        )}
        <motion.h1
          className="pl-2 text-left text-heading-md text-primary tablet:text-heading-lg"
          initial={{ opacity: 0, height: 0, filter: 'blur(6px)' }}
          animate={{ opacity: 1, height: 'auto', filter: 'blur(0px)' }}
          transition={{
            layout: {
              type: 'spring',
              stiffness: 500,
              damping: 35,
            },
            duration: 0.7,
            delay: user ? 2.0 : 0,
            ease: [0.25, 0.1, 0.25, 1],
          }}
        >
          {greet}
        </motion.h1>
      </div>
      {feature === FeatureList.AI_CHAT && (
        <ToolsTouchpoint className="mt-5 flex tablet:hidden" />
      )}
    </div>
  );
};
