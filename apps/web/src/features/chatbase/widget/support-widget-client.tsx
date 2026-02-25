'use client';

import type { SupportWidgetProps } from '@repo/types/chatbase';
import dynamic from 'next/dynamic';

const SupportWidget = dynamic(
  () => import('./index').then((mod) => mod.SupportWidget),
  { ssr: false }
);

export const SupportWidgetClient = (props: SupportWidgetProps) => {
  return <SupportWidget {...props} />;
};
