import type { ProductSection } from '@repo/types/remote-config';
import type { FC } from 'react';
import { getCDNUrl } from '@repo/utils/cdn';
import Image from 'next/image';
import Link from 'next/link';

import { CustomLink } from '@/components/custom-link';

interface ProductDropdownProps {
  productSections: ProductSection[];
}

export const ProductDropdown: FC<ProductDropdownProps> = ({
  productSections,
}) => {
  const descriptionFeatures = productSections.flatMap((ps) =>
    ps.features.filter((feature) => 'description' in feature)
  );
  const noDescriptionFeatures = productSections.flatMap((ps) =>
    ps.features.filter((feature) => !('description' in feature))
  );

  const [featureHeading, aiModelsHeading] = productSections.map(
    (ps) => ps.title
  );

  return (
    <div className="flex flex-col flex-wrap gap-2 rounded-2xl px-0 py-2 desktop-sm:flex-row desktop-sm:gap-6 desktop-sm:p-8">
      <div className="flex flex-col gap-2 desktop-sm:gap-4">
        <p className="text-body-md font-semibold text-primary desktop-sm:px-3">
          {featureHeading}
        </p>
        {descriptionFeatures.length > 0 && (
          <div className="flex flex-col gap-2 desktop-sm:px-3">
            {descriptionFeatures.map((feature) => {
              return (
                <CustomLink
                  key={feature.heading}
                  href={feature.href ?? ''}
                  target={feature.target}
                  className="w-[256px]"
                >
                  <div className="flex gap-3 py-2">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-surface-secondary">
                      <Image
                        src={getCDNUrl(feature.image)}
                        alt={feature.heading}
                        width={24}
                        height={24}
                      />
                    </div>
                    <div className="flex flex-col">
                      <p className="text-sm font-medium">{feature.heading}</p>
                      <p className="text-body-sm text-secondary">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </CustomLink>
              );
            })}
          </div>
        )}
      </div>
      <div className="my-2 h-px w-full bg-surface-secondary desktop-sm:my-0 desktop-sm:h-auto desktop-sm:w-px desktop-sm:border" />
      <div className="flex flex-col gap-2 px-3 desktop-sm:gap-4 desktop-sm:px-0">
        <p className="text-body-md font-semibold text-primary">
          {aiModelsHeading}
        </p>
        <div className="flex flex-col gap-2">
          {noDescriptionFeatures.map((feature) => {
            return (
              <Link
                key={feature.heading}
                href={feature.href ?? ''}
                target={feature.target}
                className="w-[228px]"
              >
                <div className="flex items-center gap-3 py-2">
                  <Image
                    src={getCDNUrl(feature.image)}
                    alt={feature.heading}
                    width={24}
                    height={24}
                  />
                  <p className="text-sm font-medium">{feature.heading}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
      <div className="mt-2 h-px w-full bg-surface-secondary desktop-sm:hidden" />
    </div>
  );
};
