import type { FC } from 'react';
import { useRemoteConfigStoreContext } from '@repo/stores/remote-config-store';
import { Streamdown } from 'streamdown';

import { useShallow } from 'zustand/shallow';
import { CustomLink } from '@/components/custom-link';
import { FAQ_MARKDOWN_COMPONENTS } from '@/features/faqs/faqs.utils';

export const SubscriptionFAQs: FC = () => {
  const { subscriptionFAQs, externalLinks } = useRemoteConfigStoreContext(
    useShallow((state) => ({
      subscriptionFAQs: state.subscriptionFAQs,
      externalLinks: state.externalLinks,
    }))
  );
  return (
    <div className="flex w-full flex-col items-start justify-center gap-8">
      <div className="flex w-full flex-col items-start justify-center gap-1">
        <p className="text-heading-md font-medium text-primary tablet:text-heading-lg">
          Frequently Asked Questions
        </p>
        <div className="flex w-full flex-col text-body-sm font-normal text-secondary tablet:flex-row tablet:items-center tablet:justify-start">
          <span>
            Explore more information about product and its pricing. You can also
            contact us using{' '}
            <CustomLink
              href={externalLinks.HELP_CENTER}
              target="_blank"
              className="text-primary underline"
            >
              Help Center
            </CustomLink>
            .
          </span>
        </div>
      </div>
      <div className="flex w-full flex-col items-start justify-center">
        {subscriptionFAQs.map((faq) => (
          <div
            key={faq.id}
            className="flex w-full flex-col gap-2 border-t border-primary py-4"
          >
            <h3 className="text-body-lg font-medium text-primary">
              {faq.question}
            </h3>
            <Streamdown
              className="text-body-sm font-normal text-secondary"
              components={FAQ_MARKDOWN_COMPONENTS}
            >
              {faq.answer}
            </Streamdown>
          </div>
        ))}
      </div>
    </div>
  );
};
