import type { FC } from 'react';
import type { ZFoldSectionVariantProps } from './z-fold-section.utils';
import type { Feature } from '@/types/strapi/cluster-pages/cluster-page-components';
import { Button } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';

import Image from 'next/image';

import Link from 'next/link';
import {
  headerContainerVariants,
  itemContentHeaderVariants,
  itemContentVariants,
  itemDescriptionVariants,
  itemMediaVariants,
  itemsContainerVariants,
  itemTitleVariants,
  itemVariants,
  mainContainerVariants,
  subtitleVariants,
  titleVariants,
  zFoldVariants,
} from './z-fold-section.utils';

interface ZFoldSectionProps {
  title: string;
  subtitle: string;
  items: Feature[];
  variant: ZFoldSectionVariantProps['variant'];
}

export const ZFoldSection: FC<ZFoldSectionProps> = ({
  title,
  subtitle,
  items,
  variant,
}) => {
  return (
    <div className={cn(mainContainerVariants({ variant }))}>
      <div className={cn(headerContainerVariants({ variant }))}>
        <h2 className={cn(titleVariants({ variant }))}>{title}</h2>
        <p className={cn(subtitleVariants({ variant }))}>{subtitle}</p>
      </div>
      <div className={cn(itemsContainerVariants({ variant }))}>
        {items?.map((item, index) => {
          const isEven = index % 2 === 0;
          return (
            <div
              className={cn(cn(itemVariants({ variant })), {
                [zFoldVariants({ variant })]: isEven,
              })}
              key={item.id}
            >
              <div className={cn(itemContentVariants({ variant }))}>
                <div className={cn(itemContentHeaderVariants({ variant }))}>
                  <h3 className={cn(itemTitleVariants({ variant }))}>
                    {item.title}
                  </h3>
                  <p className={cn(itemDescriptionVariants({ variant }))}>
                    {item.subtitle}
                  </p>
                </div>
                <Button
                  variant="primary"
                  size="lg"
                  shape="pill"
                  className="w-fit"
                  asChild
                >
                  <Link href={item.buttonUrl}>{item.buttonText}</Link>
                </Button>
              </div>
              <div className={cn(itemMediaVariants({ variant }))}>
                <Image
                  src={item.image.url}
                  alt={item.title}
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
