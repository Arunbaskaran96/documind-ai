import z from 'zod';

export const getDocumentSchema = z.object({
  page: z.coerce
    .number()
    .int()
    .min(1, 'Page should be greater than 0')
    .optional(),

  limit: z.coerce
    .number()
    .int()
    .min(1, 'Limit should be greater than 0')
    .max(100, 'Limit cannot exceed 100')
    .optional(),
});
export type GetDocumentInput = z.infer<typeof getDocumentSchema>;
