import type { FC } from 'react';
import type { ModelUsecase } from '@/types/strapi/cluster-pages/cluster-page-components';
import { Button } from '@repo/ui/button';
import Image from 'next/image';

import Link from 'next/link';

interface UsecaseItemProps {
  activeTabContent: ModelUsecase;
}

export const UsecaseItem: FC<UsecaseItemProps> = ({ activeTabContent }) => {
  return (
    <div className="mx-auto flex max-w-[1346px] flex-col-reverse items-center justify-center gap-8 tablet:flex-row tablet:gap-10 laptop:gap-[92px]">
      <div className="flex flex-col items-start gap-6 tablet:w-1/2 desktop-sm:gap-8">
        <div className="flex flex-col gap-3 desktop-sm:gap-5">
          <h3 className="text-body-lg font-semibold text-primary tablet:text-heading-sm desktop-sm:text-heading-lg">
            {activeTabContent.heading}
          </h3>
          <p className="text-body-xs text-secondary tablet:text-body-sm desktop-sm:text-body-lg">
            {activeTabContent.description}
          </p>
        </div>
        <Button asChild shape="pill" size="lg" variant="primary">
          <Link href={activeTabContent.buttonUrl}>
            {activeTabContent.buttonText}
          </Link>
        </Button>
      </div>
      <div className="relative h-[285px] w-full overflow-hidden rounded-xl tablet:h-[285px] tablet:w-1/2 laptop:h-[236px] desktop-sm:h-[308px] desktop:h-[340px] xl:h-[430px]">
        <Image
          src={activeTabContent.image.url}
          alt={activeTabContent.heading}
          fill
          className="object-cover object-center"
        />
      </div>
    </div>
  );
};
