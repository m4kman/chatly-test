import type { Dispatch, FC, SetStateAction } from 'react';
import { Button } from '@repo/ui/button';

export interface ModalNavigationProps {
  currentItemIndex: number;
  setCurrentItemIndex: Dispatch<SetStateAction<number>>;
  totalItems: number;
  closeOnboardingModal: () => void;
  handleFinalBtnClick: () => void;
}

export const ModalNavigation: FC<ModalNavigationProps> = ({
  currentItemIndex,
  setCurrentItemIndex,
  closeOnboardingModal,
  handleFinalBtnClick,
  totalItems,
}) => {
  const shouldShowBackBtn = currentItemIndex > 0;
  const shouldShowNextBtn = currentItemIndex < totalItems - 1;
  const handleNext = () => {
    setCurrentItemIndex((prev) => prev + 1);
  };
  const handlePrev = () => {
    setCurrentItemIndex((prev) => prev - 1);
  };

  return (
    <div className="flex items-center justify-between gap-2">
      <Button
        shape="pill"
        onClick={closeOnboardingModal}
        variant="ghost"
        size="sm"
        className="p-0 hover:bg-transparent hover:text-secondary"
      >
        Skip
      </Button>
      <div className="flex items-center gap-2">
        <Button
          shape="pill"
          onClick={handlePrev}
          variant="secondary"
          size="md"
          className="w-[112px]"
          disabled={!shouldShowBackBtn}
        >
          Back
        </Button>
        {shouldShowNextBtn ? (
          <Button
            shape="pill"
            variant="primary"
            size="md"
            className="w-[112px]"
            onClick={handleNext}
          >
            Next
          </Button>
        ) : (
          <Button
            onClick={handleFinalBtnClick}
            shape="pill"
            variant="primary"
            className="w-[112px]"
            size="md"
          >
            Try Now
          </Button>
        )}
      </div>
    </div>
  );
};
