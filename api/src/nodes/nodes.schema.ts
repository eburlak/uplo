import z from 'zod';

export const createNodeSchema = z.object({
  title: z.string().trim().min(1).max(100),
  content: z.string().trim().max(5000).optional(),
});

export const updateNodeSchema = createNodeSchema.partial().extend({
  content: createNodeSchema.shape.content.nullable(),
});

export type TCreateNode = z.infer<typeof createNodeSchema>;

export type TUpdateNode = z.infer<typeof updateNodeSchema>;

export type TNode = TCreateNode & { id: string };
