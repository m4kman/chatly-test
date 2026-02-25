import type { FC } from 'react';
import type { MiniAppFormInputsConnector as MiniAppFormInputsConnectorType } from '@/types/strapi/mini-apps';

import { SwitchLanguagesIcon } from '@repo/icons/switch-languages-icon';
import { Button } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';
import { useCallback } from 'react';
import { MiniAppFormInputsConnectorConnectionType } from '@/constants/mini-apps';
import { useMiniAppFormContext } from '@/contexts/mini-apps/mini-app-form-provider';

import { COLUMN_SPAN_CLASSES } from '../mini-app-form-field.constants';

interface MiniAppFormInputsConnectorProps {
  formField: MiniAppFormInputsConnectorType;
}

export const MiniAppFormInputsConnector: FC<
  MiniAppFormInputsConnectorProps
> = ({ formField }) => {
  const { formHook } = useMiniAppFormContext();

  const handleClick = useCallback(() => {
    if (
      formField.connectionType ===
      MiniAppFormInputsConnectorConnectionType.TRANSLATION
    ) {
      const firstInputValue = formHook.getValues(
        formField.firstConnectionInputName
      );
      const secondInputValue = formHook.getValues(
        formField.secondConnectionInputName
      );
      formHook.setValue(formField.firstConnectionInputName, secondInputValue);
      formHook.setValue(formField.secondConnectionInputName, firstInputValue);
    }
  }, [
    formField.connectionType,
    formField.firstConnectionInputName,
    formField.secondConnectionInputName,
    formHook,
  ]);

  return (
    <div
      className={cn(
        `col-span-12 flex items-end justify-center`,
        COLUMN_SPAN_CLASSES[formField.colSpan]
      )}
    >
      <Button
        onClick={handleClick}
        variant="icon-ghost"
        size="icon-lg"
        shape="rect"
        type="button"
      >
        {formField.connectionType === 'translation' && (
          <SwitchLanguagesIcon
            className={cn('siz-5 text-primary', {
              'rotate-90 tablet:rotate-0':
                formField.connectionType ===
                MiniAppFormInputsConnectorConnectionType.TRANSLATION,
            })}
          />
        )}
      </Button>
    </div>
  );
};
