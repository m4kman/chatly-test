'use client';

import type { FC } from 'react';
import { cn } from '@repo/ui/cn';

import { useIsPageScrolled } from '@/hooks/use-is-page-scrolled';

import { Navbar } from './navbar';

interface HeaderProps {
  hasTransparentBg?: boolean;
}

export const Header: FC<HeaderProps> = ({ hasTransparentBg = false }) => {
  const { isScrolled } = useIsPageScrolled({ threshold: 0.2 });

  const showBackground = !hasTransparentBg || isScrolled;

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-20 transition-colors duration-300',
        {
          'bg-primary desktop-sm:bg-white/65 desktop-sm:backdrop-blur-3xl':
            showBackground,
          dark: !showBackground,
        }
      )}
    >
      <div
        className={cn(
          'flex h-[72px] w-full items-center justify-between border-b tablet:px-8 desktop-sm:px-16 desktop:px-[164px]',
          {
            'border-b-transparent': !showBackground,
          }
        )}
      >
        <Navbar />
      </div>
    </header>
  );
};
