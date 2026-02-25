import type {
  MiniAppDropdownInput,
  MiniAppFormFieldType,
  MiniAppFormUIConfig,
  MiniAppTextAreaInput,
} from '@/types/strapi/mini-apps';

import z from 'zod';
import { MiniAppFormUIComponent } from '@/constants/mini-apps';

const generateMiniAppFormFieldSchema = (
  field: MiniAppFormFieldType
): z.ZodTypeAny => {
  switch (field.__component) {
    case MiniAppFormUIComponent.DROPDOWN_INPUT: {
      const f = field as MiniAppDropdownInput;
      return z.enum([...f.options] as [string, ...string[]]);
    }
    case MiniAppFormUIComponent.TEXT_AREA_INPUT: {
      const f = field as MiniAppTextAreaInput;
      return z
        .string()
        .min(f.minLength ?? 0)
        .max(f.maxLength ?? Infinity)
        .optional();
    }
    case MiniAppFormUIComponent.FORM_INPUTS_CONNECTOR: {
      return z.any();
    }
    default:
      return z.any();
  }
};

export const generateMiniAppFormSchema = (
  formFields: MiniAppFormFieldType[]
) => {
  const fieldSchemas = formFields.reduce<Record<string, z.ZodTypeAny>>(
    (acc, field) => {
      if (field.__component !== MiniAppFormUIComponent.FORM_INPUTS_CONNECTOR) {
        acc[field.name] = generateMiniAppFormFieldSchema(field);
      }
      return acc;
    },
    {}
  );

  return z.object(fieldSchemas);
};

interface GenerateDefaultValuesParams {
  formUIConfig: MiniAppFormUIConfig;
}

export const generateMiniAppFormDefaultValues = ({
  formUIConfig,
}: GenerateDefaultValuesParams) => {
  const defaultValues: Record<string, unknown> = {};

  formUIConfig.forEach((field) => {
    switch (field.__component) {
      case MiniAppFormUIComponent.TEXT_AREA_INPUT: {
        const f = field as MiniAppTextAreaInput;
        defaultValues[f.name] = f.defaultValue ?? '';
        break;
      }
      case MiniAppFormUIComponent.DROPDOWN_INPUT: {
        const f = field as MiniAppDropdownInput;
        defaultValues[f.name] = f.defaultValue ?? f.options[0] ?? '';
        break;
      }
      case MiniAppFormUIComponent.FORM_INPUTS_CONNECTOR: {
        break;
      }
      default: {
        break;
      }
    }
  });

  return defaultValues;
};
