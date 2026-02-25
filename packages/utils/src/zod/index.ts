import type { ZodType } from 'zod';
import { fromError } from 'zod-validation-error/v4';

export const zodParseSchema = <T>(
  schema: ZodType<T>,
  data: unknown,
  defaultValue?: T
): T => {
  const parsed = schema.safeParse(data);
  if (parsed.success) return parsed.data;

  if (defaultValue) return defaultValue;

  throw fromError(parsed.error);
};
