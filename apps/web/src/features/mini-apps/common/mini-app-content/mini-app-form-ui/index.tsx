import type { FC } from 'react';

import { Button } from '@repo/ui/button';
import { useMiniAppContext } from '@/contexts/mini-apps/mini-app-provider';

import { MiniAppFormField } from './mini-app-form-field';

export const MiniAppFormUI: FC = () => {
  const {
    formUIConfig: formFields,
    outputActionButtonText,
    generatingResponse,
  } = useMiniAppContext();

  return (
    <div className="flex flex-1 flex-col gap-6 desktop-sm:min-h-[calc(100dvh-375px)]">
      <div className="flex min-h-full w-full flex-1 grid-cols-12 grid-rows-[auto_1fr] flex-col gap-x-3 gap-y-4 tablet:grid tablet:gap-y-6">
        {formFields.map((formField, index) => (
          <MiniAppFormField
            // eslint-disable-next-line react/no-array-index-key
            key={`${formField.id}-form-field-${index}`}
            formField={formField}
          />
        ))}
      </div>
      <Button
        variant="brand"
        size="xl"
        shape="pill"
        disabled={generatingResponse}
      >
        {outputActionButtonText}
      </Button>
    </div>
  );
};
