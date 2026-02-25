import type { FC, HTMLAttributes, ReactNode } from 'react';
import { cn } from '@repo/ui/cn';
import { DialogCloseButton } from '@repo/ui/dialog';

interface SettingsHeaderRootProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

const SettingsHeaderRoot: FC<SettingsHeaderRootProps> = ({
  className,
  children,
  ...props
}) => {
  return (
    <div className={cn('flex justify-between', className)} {...props}>
      {children}
    </div>
  );
};

interface SettingsHeaderContentProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

const SettingsHeaderContent: FC<SettingsHeaderContentProps> = ({
  className,
  children,
  ...props
}) => {
  return (
    <div className={cn('flex flex-col gap-1', className)} {...props}>
      {children}
    </div>
  );
};

interface SettingsHeaderTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  children: ReactNode;
}

const SettingsHeaderTitle: FC<SettingsHeaderTitleProps> = ({
  className,
  children,
  ...props
}) => {
  return (
    <h1
      className={cn('text-heading-sm font-medium text-primary', className)}
      {...props}
    >
      {children}
    </h1>
  );
};

interface SettingsHeaderDescriptionProps extends HTMLAttributes<HTMLParagraphElement> {
  children: ReactNode;
}

const SettingsHeaderDescription: FC<SettingsHeaderDescriptionProps> = ({
  className,
  children,
  ...props
}) => {
  return (
    <p className={cn('text-body-sm text-secondary', className)} {...props}>
      {children}
    </p>
  );
};

const SettingsHeaderCloseButton = DialogCloseButton;

export const SettingsHeader = {
  Root: SettingsHeaderRoot,
  Content: SettingsHeaderContent,
  Title: SettingsHeaderTitle,
  Description: SettingsHeaderDescription,
  CloseButton: SettingsHeaderCloseButton,
};
