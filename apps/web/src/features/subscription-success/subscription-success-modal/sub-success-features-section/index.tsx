'use client';

import type { SubscriptionSuccessConfig } from '@repo/types/remote-config';
import type { FC } from 'react';
import { clientEnv } from '@repo/env/client';
import { ArrowUpRightIcon } from '@repo/icons/arrow-up-right';
import { ChevronDownIcon } from '@repo/icons/chevron-down';
import { ImagineLogoWithText } from '@repo/icons/imagine-logo-with-text';
import { LogoWithText } from '@repo/icons/logo-with-text';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  AccordionTriggerIcon,
} from '@repo/ui/accordion';
import { cn } from '@repo/ui/cn';

import { Separator } from '@repo/ui/separator';
import { TooltipProvider } from '@repo/ui/tooltip';
import Link from 'next/link';
import { SubSuccessFeatureGrid } from './sub-success-feature-grid';

interface SubSuccessFeaturesSectionProps {
  subscriptionSuccessConfig: SubscriptionSuccessConfig;
}

export const SubSuccessFeaturesSection: FC<SubSuccessFeaturesSectionProps> = ({
  subscriptionSuccessConfig,
}) => {
  return (
    <div
      className={cn(
        'flex w-full flex-col gap-6 overflow-hidden rounded-[40px] border border-primary bg-surface-variant px-4 pt-4 pb-8'
      )}
    >
      <div className="flex items-center gap-6 text-secondary">
        <div className="flex size-[46px] items-center justify-center rounded-full border border-primary p-2 text-secondary">
          <div
            // eslint-disable-next-line react-dom/no-dangerously-set-innerhtml
            dangerouslySetInnerHTML={{
              __html: subscriptionSuccessConfig.features.icon,
            }}
            className="text-secondary [&>svg]:size-6 [&>svg]:stroke-[1.5px]"
          />
        </div>
        <span className="text-label-lg font-medium text-secondary">
          Our features
        </span>
      </div>

      <TooltipProvider>
        <Accordion type="multiple" defaultValue={[]}>
          <AccordionItem
            value="chatly"
            className="my-0 rounded-none border-none bg-transparent px-0"
          >
            <AccordionTrigger className="px-2 py-0 hover:no-underline">
              <div className="flex items-center gap-1">
                <LogoWithText className="h-4 w-[79px] text-primary" />
              </div>
              <AccordionTriggerIcon>
                <ChevronDownIcon className="transition-transform duration-200 group-data-[state=open]:rotate-180" />
              </AccordionTriggerIcon>
            </AccordionTrigger>
            <AccordionContent className="pt-4 pb-0">
              <SubSuccessFeatureGrid
                features={subscriptionSuccessConfig.features.chatly}
              />
            </AccordionContent>
          </AccordionItem>

          <Separator className="my-6" />

          <AccordionItem
            value="imagineart"
            className="my-0 rounded-none border-none bg-transparent px-0"
          >
            <AccordionTrigger className="px-2 py-0 hover:no-underline">
              <Link href={clientEnv.NEXT_PUBLIC_IMAGINE_BASE_URL}>
                <div className="flex items-center gap-1">
                  <ImagineLogoWithText className="h-[16px] w-[101px] text-primary" />
                  <ArrowUpRightIcon />
                </div>
              </Link>
              <AccordionTriggerIcon>
                <ChevronDownIcon className="transition-transform duration-200 group-data-[state=open]:rotate-180" />
              </AccordionTriggerIcon>
            </AccordionTrigger>
            <AccordionContent className="pt-4 pb-0">
              <SubSuccessFeatureGrid
                features={subscriptionSuccessConfig.features.imagineart}
              />
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </TooltipProvider>
    </div>
  );
};
