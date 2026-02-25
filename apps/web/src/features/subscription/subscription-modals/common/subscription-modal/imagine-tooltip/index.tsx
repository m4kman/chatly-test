import type { FC } from "react";

interface ImagineTooltipProps {
  title: string;
  description: string;
}

export const ImagineTooltip: FC<ImagineTooltipProps> = ({ title, description }) => {
  return (
    <div className="flex max-w-[250px] flex-col">
      <p className="text-label-md font-medium text-inverse">{title}</p>
      <p className="text-body-xs font-normal text-inverse">{description}</p>
    </div>
  );
};
