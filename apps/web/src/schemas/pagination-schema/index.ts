import { z } from 'zod';

export const PaginationResponseSchema = z.object({
  current_page: z.number(),
  page_size: z.number(),
  item_on_page: z.number(),
  total_items: z.number(),
});

export type PaginationResponse = z.infer<typeof PaginationResponseSchema>;
