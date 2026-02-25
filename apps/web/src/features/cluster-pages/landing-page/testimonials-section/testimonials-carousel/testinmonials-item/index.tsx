import type { FC } from 'react';
import { QuotationIcon } from '@repo/icons/quotation';
import Image from 'next/image';

interface TestimonialsItemProps {
  name: string;
  title: string;
  quote: string;
  image: string;
}

export const TestimonialsItem: FC<TestimonialsItemProps> = ({
  name,
  title,
  quote,
  image,
}) => {
  return (
    <div className="relative mr-4 w-[242px] flex-[0_0_auto] rounded-2xl border-[1.25px] bg-surface tablet:h-[376px] tablet:w-[340px]">
      <div className="flex size-full flex-col items-center justify-between gap-4 p-6">
        <div className="flex w-full flex-col items-start justify-start gap-4">
          <QuotationIcon className="size-8" />
          <p className="line-clamp-7 text-left text-body-sm text-primary select-none tablet:line-clamp-none tablet:text-body-lg">
            {quote}
          </p>
        </div>
        <div className="flex w-full items-center gap-3">
          <div className="relative size-8 overflow-hidden rounded-full">
            <Image
              src={image}
              alt={name}
              fill
              className="size-full object-cover"
            />
          </div>
          <div className="flex flex-col items-start">
            <p className="text-body-sm text-primary select-none">{name}</p>
            <p className="text-label-sm text-secondary select-none">{title}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
