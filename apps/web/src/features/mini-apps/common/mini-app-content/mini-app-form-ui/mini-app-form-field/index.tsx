import type { FC } from 'react';

import type { MiniAppFormFieldType } from '@/types/strapi/mini-apps';
import { MiniAppFormUIComponent } from '@/constants/mini-apps';

import { MiniAppDropdownInput } from './mini-app-dropdown-input';
import { MiniAppFormInputsConnector } from './mini-app-form-inputs-connector';
import { MiniAppTextareaInput } from './mini-app-textarea-input';

interface MiniAppFormFieldProps {
  formField: MiniAppFormFieldType;
}

export const MiniAppFormField: FC<MiniAppFormFieldProps> = ({ formField }) => {
  switch (formField.__component) {
    case MiniAppFormUIComponent.DROPDOWN_INPUT:
      return <MiniAppDropdownInput formField={formField} />;
    case MiniAppFormUIComponent.TEXT_AREA_INPUT:
      return <MiniAppTextareaInput formField={formField} />;
    case MiniAppFormUIComponent.FORM_INPUTS_CONNECTOR:
      return <MiniAppFormInputsConnector formField={formField} />;
    default:
      return null;
  }
};
