import type { FC } from 'react';
import Link from 'next/link';

import { DynamicHeightButton } from '../../common/dynamic-height-button';

interface FooterSectionProps {
  title: string;
  subtitle: string;
  buttonText: string;
  buttonUrl: string;
  bgImageUrl: string;
}

export const FooterSection: FC<FooterSectionProps> = ({
  title,
  subtitle,
  buttonText,
  buttonUrl,
  bgImageUrl,
}) => {
  return (
    <div
      className="flex min-h-[550px] flex-col items-center justify-center gap-10 bg-cover bg-center bg-no-repeat px-12 py-8 tablet:min-h-[736px] tablet:py-12 laptop:px-[120px] desktop-sm:min-h-[832px] desktop-sm:py-24"
      style={{
        backgroundImage: `url(${bgImageUrl})`,
      }}
    >
      <div className="flex max-w-[880px] flex-col items-center gap-5 text-center">
        <h2 className="text-heading-lg font-semibold text-primary tablet:text-display-xs desktop-sm:text-display-md">
          {title}
        </h2>
        <p className="text-body-md text-secondary tablet:text-heading-xs">
          {subtitle}
        </p>
      </div>
      <DynamicHeightButton
        normalSize="xl"
        mobileScreenSize="lg"
        shape="pill"
        variant="primary"
      >
        <Link href={buttonUrl}>{buttonText}</Link>
      </DynamicHeightButton>
    </div>
  );
};
