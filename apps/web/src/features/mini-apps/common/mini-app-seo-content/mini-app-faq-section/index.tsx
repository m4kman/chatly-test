import type { FC } from 'react';

import { useMiniAppContext } from '@/contexts/mini-apps/mini-app-provider';
import { FAQSection } from '@/features/cluster-pages/common/faq-section';

export const MiniAppFaqSection: FC = () => {
  const { appFaqsSection } = useMiniAppContext();

  if (!appFaqsSection) return null;

  return (
    <FAQSection
      id={appFaqsSection.id}
      title={appFaqsSection.title}
      subtitle={appFaqsSection.subtitle}
      faqs={appFaqsSection.faqs}
      variant="miniApp"
    />
  );
};
