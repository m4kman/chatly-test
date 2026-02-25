import type { FC } from 'react';

interface AuthShowcaseContentProps {
  titleLine1: string;
  titleLine2: string;
  description: string;
  displayText: string;
}
export const AuthShowcaseContent: FC<AuthShowcaseContentProps> = ({
  titleLine1,
  titleLine2,
  description,
  displayText,
}) => {
  return (
    <div className="flex flex-col gap-2 text-inverse dark:text-primary">
      <div className="text-heading-sm xl:text-heading-md">
        <p>{titleLine1}</p>
        <p>
          {titleLine2}{' '}
          <span>
            {displayText}
            <span className="animate-blink">|</span>
          </span>
        </p>
      </div>
      <p className="text-body-xs text-white/50 xl:text-body-sm">
        {description}
      </p>
    </div>
  );
};
