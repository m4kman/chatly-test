import type { FC } from 'react';

interface SubSuccessHeaderProps {
  icon: string;
  title: string;
  description: string;
}
export const SubSuccessHeader: FC<SubSuccessHeaderProps> = ({
  icon,
  title,
  description,
}) => {
  return (
    <>
      <div className="relative flex size-15 items-center justify-center overflow-hidden rounded-full">
        <div className="absolute z-[-1] size-15 rounded-full blur-lg [background:conic-gradient(from_90deg_at_50%_50%,#336DFF_0deg,#4DCAFF_131.5384590625763deg,#75BAFF_244.03846979141235deg,#336DFF_360deg)]" />
        <div
          // eslint-disable-next-line react-dom/no-dangerously-set-innerhtml
          dangerouslySetInnerHTML={{
            __html: icon,
          }}
          className="text-inverse [&>svg]:size-6 [&>svg]:stroke-[3px]"
        />
      </div>

      <div className="flex flex-col items-center gap-2 text-center">
        <h2 className="text-heading-md text-primary">{title}</h2>
        <p className="text-body-md text-secondary">{description}</p>
      </div>
    </>
  );
};
