import type { FC } from 'react';
import { getCDNUrl } from '@repo/utils/cdn';

import { CTAButton } from './cta-button';

interface GradientFooterSectionProps {
  title: string;
  subtitle: string;
  buttonText: string;
}

export const GradientFooterSection: FC<GradientFooterSectionProps> = ({
  title,
  subtitle,
  buttonText,
}) => {
  return (
    <div
      className="dark flex flex-col items-center justify-center gap-10 bg-cover bg-center px-12 py-16 laptop:px-[120px] desktop-sm:min-h-[500px]"
      style={{
        backgroundImage: `url(${getCDNUrl(
          'images/models-landing-page/models-gradient-footer.svg'
        )})`,
      }}
    >
      <div className="flex max-w-[880px] flex-col items-center gap-5 text-center">
        <h2 className="text-heading-lg font-bold text-primary tablet:text-heading-xl laptop:text-heading-2xl laptop:font-semibold">
          {title}
        </h2>
        <p className="text-body-lg text-primary">{subtitle}</p>
      </div>
      <CTAButton buttonText={buttonText} />
    </div>
  );
};
