'use client';

import type { PropsWithClassName } from '@repo/types/common';
import {
  darkLogoAnimation,
  lightLogoAnimation,
} from '@repo/ui/lottie/logo-animations';

import { useTheme } from 'next-themes';
import dynamic from 'next/dynamic';
import { useMemo } from 'react';

const Lottie = dynamic(() => import('lottie-react'), { ssr: false });

export const LogoAnimation = ({ className }: PropsWithClassName) => {
  const { theme, systemTheme } = useTheme();

  const animationData = useMemo(() => {
    const isDark =
      (theme === 'system' && systemTheme === 'dark') ||
      (theme !== 'system' && theme === 'dark');
    return isDark ? lightLogoAnimation : darkLogoAnimation;
  }, [theme, systemTheme]);

  return (
    <Lottie
      animationData={animationData}
      autoplay
      loop={false}
      className={className}
      preload="auto"
      rendererSettings={{
        preserveAspectRatio: 'xMidYMid slice',
      }}
    />
  );
};
