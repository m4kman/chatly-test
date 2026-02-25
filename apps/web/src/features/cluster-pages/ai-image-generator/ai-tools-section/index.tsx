import type { FC } from 'react';
import type { AiToolCard } from '@/types/strapi/cluster-pages/cluster-page-components';
import { Button } from '@repo/ui/button';

import Link from 'next/link';

import { AiToolsList } from './ai-tools-list';

interface AiToolsSectionProps {
  title: string;
  subtitle: string;
  tools: AiToolCard[];
  buttonText: string;
  buttonUrl: string;
}

export const AiToolsSection: FC<AiToolsSectionProps> = ({
  title,
  subtitle,
  tools,
  buttonText,
  buttonUrl,
}) => {
  if (!tools || tools.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-col items-center justify-center gap-6 px-4 py-8 tablet:p-12 desktop-sm:gap-14 desktop-sm:p-20">
      <div className="mx-auto flex max-w-[1408px] flex-col items-center gap-4 text-center">
        <h2 className="text-heading-sm font-semibold tablet:text-heading-lg desktop-sm:text-display-xs">
          {title}
        </h2>
        <p className="text-body-sm text-secondary tablet:text-body-md desktop-sm:text-heading-xs">
          {subtitle}
        </p>
      </div>
      <AiToolsList tools={tools} />
      <Button
        variant="primary"
        size="xl"
        shape="pill"
        asChild
        className="hidden desktop-sm:block"
      >
        <Link href={buttonUrl}>{buttonText}</Link>
      </Button>
    </div>
  );
};
