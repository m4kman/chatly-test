import { Button } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';
import { ScrollArea } from '@repo/ui/scroll-area';
import { Fragment } from 'react';

interface TableOfContentsProps {
  headings: string[];
  currentHeading: string;
  handleHeadingClick: (heading: string) => void;
  className?: string;
}
export const TableOfContents: React.FC<TableOfContentsProps> = ({
  headings,
  currentHeading,
  handleHeadingClick,
  className,
}) => {
  return (
    <div
      className={cn(
        'sticky top-(--landing-page-navbar-height) hidden shrink-0 tablet:block',
        className
      )}
    >
      <ScrollArea
        className="h-[480px] overflow-hidden rounded-[18px]"
        scrollHideDelay={0}
        type="always"
      >
        <div
          className="h-full flex-col items-center justify-start gap-1 bg-fill px-3 py-2 tablet:flex tablet:w-[180px] laptop:w-[240px] desktop:w-[257px]"
          data-lenis-prevent
        >
          {headings.map((heading) => (
            <Fragment key={heading}>
              <Button
                variant="ghost"
                className={cn(
                  'flex w-full flex-1 shrink-0 items-start justify-start rounded-lg px-3 py-[14px] text-left text-body-sm',
                  {
                    'font-medium text-brand': heading === currentHeading,
                  }
                )}
                onClick={() => handleHeadingClick(heading)}
              >
                {heading}
              </Button>
              <div
                className={cn('h-px w-full border-b border-primary', {
                  'border-b-tertiary': heading === currentHeading,
                })}
              />
            </Fragment>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
};
