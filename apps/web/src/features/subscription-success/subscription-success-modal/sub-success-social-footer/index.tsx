import type { SubscriptionSuccessConfig } from '@repo/types/remote-config';
import type { FC } from 'react';
import Link from 'next/link';
import { CustomLink } from '@/components/custom-link';

interface SubSuccessSocialFooterProps {
  subscriptionSuccessConfig: SubscriptionSuccessConfig;
}
export const SubSuccessSocialFooter: FC<SubSuccessSocialFooterProps> = ({
  subscriptionSuccessConfig,
}) => {
  return (
    <div className="flex flex-col items-center gap-[18px] pb-6">
      <CustomLink
        href="mailto:support@vyro.ai"
        className="text-label-lg font-medium text-primary hover:underline"
      >
        support@vyro.ai
      </CustomLink>
      <div className="flex items-center gap-2">
        {subscriptionSuccessConfig.socials.map((social) => (
          <Link
            key={social.href}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary transition-opacity hover:opacity-70"
          >
            <div
              // eslint-disable-next-line react-dom/no-dangerously-set-innerhtml
              dangerouslySetInnerHTML={{ __html: social.icon }}
              className="text-primary [&>svg]:size-5"
            />
          </Link>
        ))}
      </div>
    </div>
  );
};
