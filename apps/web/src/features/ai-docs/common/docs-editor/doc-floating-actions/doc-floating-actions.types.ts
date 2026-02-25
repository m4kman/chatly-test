import z from 'zod';

const PromptSchema = z.string().trim().min(1, 'Prompt is required');

export const FormSchema = z.object({
  prompt: PromptSchema,
});
