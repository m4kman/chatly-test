'use client';

import type { PropsWithChildrenAndClassName } from '@repo/types/common';
import type { ComponentProps, FC } from 'react';
import { cn } from '@repo/ui/cn';
import { motion } from 'motion/react';

const IntermediateTriggersRoot: FC<PropsWithChildrenAndClassName> = ({
  children,
  className,
}) => {
  return <div className={cn('flex flex-col', className)}>{children}</div>;
};

type IntermediateTriggerItemProps = PropsWithChildrenAndClassName &
  ComponentProps<typeof motion.div>;

const IntermediateTriggerItem: FC<IntermediateTriggerItemProps> = ({
  className,
  children,
  ...props
}) => {
  return (
    <motion.div
      initial={{
        y: -5,
        filter: 'blur(4px)',
        opacity: 0,
      }}
      animate={{ y: 0, filter: 'blur(0)', opacity: 1 }}
      transition={{ duration: 0.3 }}
      {...props}
      className={cn(
        'flex items-center gap-2 text-markdown-body text-primary will-change-transform',
        className
      )}
    >
      {children}
    </motion.div>
  );
};

export const IntermediateTriggers = {
  Root: IntermediateTriggersRoot,
  Item: IntermediateTriggerItem,
};
