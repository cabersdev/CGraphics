import { z } from 'zod';

export const itemSchema = z.object({
    id: z.string(),
    sessionId: z.string(),
    content: z.any(),
    createdAt: z.date(),
    updatedAt: z.date(),
    status: z.enum(['ACTIVE', 'INACTIVE']),
})

export const listItemsInputSchema = z.object({
    sessionId: z.string(),
})

export const createItemInputSchema = z.object({
    sessionId: z.string(),
    content: z.any(),
})

export const updateItemInputSchema = z.object({
    id: z.string(),
    sessionId: z.string().optional(),
    content: z.any().optional(),
})

export const deleteItemInputSchema = z.object({
    id: z.string(),
    sessionId: z.string().optional(),
})

export const getItemInputSchema = z.object({
    id: z.string(),
    sessionId: z.string().optional(),
})

export const listItemsOutputSchema = z.object({
    items: z.array(itemSchema)
})

export const createItemOutputSchema = z.object({
    item: itemSchema
})

export const updateItemOutputSchema = z.object({
    item: itemSchema
})

export const deleteItemOutputSchema = z.object({
    success: z.boolean()
})

export const getItemOutputSchema = z.object({
    item: itemSchema
})

export type Item = z.infer<typeof itemSchema>;
export type ListItemsInput = z.infer<typeof listItemsInputSchema>;
export type CreateItemInput = z.infer<typeof createItemInputSchema>;
export type UpdateItemInput = z.infer<typeof updateItemInputSchema>;
export type DeleteItemInput = z.infer<typeof deleteItemInputSchema>;
export type GetItemInput = z.infer<typeof getItemInputSchema>;
export type ListItemsOutput = z.infer<typeof listItemsOutputSchema>;
export type CreateItemOutput = z.infer<typeof createItemOutputSchema>;
export type UpdateItemOutput = z.infer<typeof updateItemOutputSchema>;
export type DeleteItemOutput = z.infer<typeof deleteItemOutputSchema>;
export type GetItemOutput = z.infer<typeof getItemOutputSchema>;
