import type { FC } from 'react';
import { PlusIcon } from '@repo/icons/plus';

interface CreateBlankCardProps {
  position: {
    top: number;
    left: number;
    width: number;
    height: number;
  } | null;
  createRevisionHandler: () => void;
}

export const CreateBlankCard: FC<CreateBlankCardProps> = ({
  position,
  createRevisionHandler,
}) => {
  return (
    // eslint-disable-next-line jsx-a11y/interactive-supports-focus, jsx-a11y/click-events-have-key-events
    <div
      key="create-blank"
      role="button"
      className="flex aspect-square w-full flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl border border-primary bg-fill transition-all duration-200 hover:bg-fill-hover"
      style={{
        position: 'absolute',
        ...position,
      }}
      onClick={createRevisionHandler}
    >
      <PlusIcon className="size-8 text-tertiary" />
      <p className="text-body-md text-tertiary">Create Blank</p>
    </div>
  );
};
