import { z } from 'zod';
import { itemSchema } from './item.schema.js';

const sessionSchema = z.object({
    id: z.string(),
    name: z.string(),
    createdAt: z.date(),
    updatedAt: z.date(),
    items: z.array(itemSchema),
    status: z.enum(['ACTIVE', 'INACTIVE']),
});

export const listSessionsInputSchema = z.object({
    limit: z.number().optional(),
})

export const createSessionInputSchema = z.object({
    name: z.string(),
    items: z.array(itemSchema).optional(),
});

export const updateSessionInputSchema = z.object({
    id: z.string(),
    name: z.string().optional(),
})

export const deleteSessionInputSchema = z.object({
    id: z.string(),
})

export const getSessionInputSchema = z.object({
    id: z.string(),
})

export const listSessionsOutputSchema = z.object({
    sessions: z.array(sessionSchema)
})

export const createSessionOutputSchema = z.object({
    session: sessionSchema
})

export const updateSessionOutputSchema = z.object({
    session: sessionSchema
})

export const deleteSessionOutputSchema = z.object({
    success: z.boolean()
})

export const getSessionOutputSchema = z.object({
    session: sessionSchema
})

export type Session = z.infer<typeof sessionSchema>;
export type ListSessionsInput = z.infer<typeof listSessionsInputSchema>;
export type CreateSessionInput = z.infer<typeof createSessionInputSchema>;
export type UpdateSessionInput = z.infer<typeof updateSessionInputSchema>;
export type DeleteSessionInput = z.infer<typeof deleteSessionInputSchema>;
export type GetSessionInput = z.infer<typeof getSessionInputSchema>;
export type ListSessionsOutput = z.infer<typeof listSessionsOutputSchema>;
export type CreateSessionOutput = z.infer<typeof createSessionOutputSchema>;
export type UpdateSessionOutput = z.infer<typeof updateSessionOutputSchema>;
export type DeleteSessionOutput = z.infer<typeof deleteSessionOutputSchema>;
export type GetSessionOutput = z.infer<typeof getSessionOutputSchema>;