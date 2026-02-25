import type { ProductSection } from '@repo/types/remote-config';
import type { FC } from 'react';
import { ArrowRight } from '@repo/icons/arrow-right';

import { CustomLink } from '@/components/custom-link';

interface AiToolsDropdownProps {
  productSections: ProductSection[];
}

export const AiToolsDropdown: FC<AiToolsDropdownProps> = ({
  productSections,
}) => {
  return (
    <div className="flex flex-col flex-wrap gap-5 rounded-2xl px-0 pt-5 pb-0 desktop-sm:flex-row desktop-sm:gap-6 desktop-sm:bg-primary desktop-sm:p-8">
      {productSections.map((section, index) => (
        <div
          className="flex flex-col gap-3 desktop-sm:flex-row desktop-sm:gap-0"
          key={section.title}
        >
          <div
            key={section.title}
            className="flex flex-col gap-4 desktop-sm:px-3"
          >
            <p className="text-body-md font-semibold text-secondary desktop-sm:text-primary">
              {section.title}
            </p>
            <div className="flex flex-col gap-2">
              {section.features.map((feature) => (
                <CustomLink
                  key={feature.heading}
                  href={feature.href ?? ''}
                  target={feature.target}
                  className="w-[180px] py-1.5"
                >
                  <p className="text-body-sm font-medium">{feature.heading}</p>
                </CustomLink>
              ))}
              {section.seeAll && (
                <CustomLink
                  href={section.seeAll.href ?? ''}
                  target={section.seeAll.target}
                  className="w-[180px] py-1.5"
                >
                  <div className="flex items-center gap-1 text-body-sm font-medium text-secondary">
                    <p className="underline">{section.seeAll.label}</p>
                    <ArrowRight className="size-4" />
                  </div>
                </CustomLink>
              )}
            </div>
          </div>
          {index !== productSections.length - 1 && (
            <div className="my-0 h-px w-full bg-surface-secondary desktop-sm:my-0 desktop-sm:h-auto desktop-sm:w-px desktop-sm:border" />
          )}
        </div>
      ))}
      <div className="h-px w-full bg-surface-secondary desktop-sm:hidden" />
    </div>
  );
};
