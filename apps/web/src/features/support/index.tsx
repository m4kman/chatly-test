import type { FC } from 'react';
import { ArrowUpRightIcon } from '@repo/icons/arrow-up-right';
import { Button } from '@repo/ui/button';
import { fetchRemoteConfigState } from '@repo/utils/remote-config/remote-config.utils';

import { CustomLink } from '@/components/custom-link';
import { FAQs } from '@/features/faqs';

import { getBlogBySlug } from '@/services/strapi-services/blogs-service';
import { HelpArticles } from './help-articles';
import { SupportResources } from './support-resources';
import { getSupportLinks } from './support.constants';

export const Support: FC = async () => {
  const { server, client } = await fetchRemoteConfigState();
  const supportBlogs = server.supportBlogs;
  const externalLinks = client.externalLinks;

  const supportBlogsData = await Promise.all(
    supportBlogs.map((blog) => getBlogBySlug(blog))
  );
  return (
    <div className="mr-0 w-full space-y-8 px-4 py-6 tablet:mt-6 tablet:space-y-16 tablet:px-6 desktop-sm:mr-125 desktop-sm:w-[calc(100%-500px)]">
      <div className="space-y-1">
        <h1 className="text-heading-sm font-medium text-primary">
          Help and Support
        </h1>

        <p className="text-body-sm text-secondary">
          Find help resources, documentation and system updates
        </p>
      </div>

      <div className="space-y-8">
        <h1 className="text-body-lg font-medium text-primary">Resources</h1>
        <SupportResources />
      </div>

      <div className="space-y-8">
        <h1 className="text-body-lg font-medium text-primary">
          Frequently Asked Questions
        </h1>

        <FAQs />
      </div>
      <div className="space-y-8">
        <h1 className="text-body-lg font-medium text-primary">
          Helpful Articles
        </h1>
        <HelpArticles supportBlogs={supportBlogsData} />
      </div>
      <div className="space-y-8">
        <h1 className="text-body-lg font-medium text-primary">
          Still unsure about something?
        </h1>
        <div className="flex w-full flex-col items-center justify-between gap-2 desktop:flex-row">
          {getSupportLinks(externalLinks).map(
            ({ href, Icon, label, description }) => (
              <CustomLink
                key={label}
                href={href}
                target="_blank"
                className="flex w-full items-center justify-between gap-6 rounded-3xl bg-surface px-4 py-6"
              >
                <div className="flex items-center justify-center gap-3">
                  <Icon className="size-8.5 shrink-0 text-brand" />
                  <div className="flex flex-col items-start justify-center gap-1">
                    <p className="text-body-lg font-medium text-primary">
                      {label}
                    </p>
                    <p className="text-body-sm text-secondary">{description}</p>
                  </div>
                </div>
                <Button variant="icon-secondary" size="icon-lg" shape="rect">
                  <ArrowUpRightIcon />
                </Button>
              </CustomLink>
            )
          )}
        </div>
      </div>
    </div>
  );
};
