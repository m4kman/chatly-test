import { z } from 'zod';

export const SearchSchema = z.string().trim().optional();

export enum SearchInputSchemaKeys {
  SEARCH = 'search',
}

export const SearchInputSchema = z.object({
  [SearchInputSchemaKeys.SEARCH]: SearchSchema,
});

export type SearchInputSchemaType = z.infer<typeof SearchInputSchema>;
