import { router, publicProcedure } from '../trpc.js';

import {
    listSessionsInputSchema,
    getSessionInputSchema,
    createSessionInputSchema,
    updateSessionInputSchema,
    deleteSessionInputSchema,
    listSessionsOutputSchema,
    getSessionOutputSchema,
    createSessionOutputSchema,
    updateSessionOutputSchema,
    deleteSessionOutputSchema,
} from '../schemas/session.schema.js';

import { SessionService } from '../services/session.service.js';

const sessionService = new SessionService();

export const sessionRouter = router({
    list: publicProcedure
        .input(listSessionsInputSchema)
        .output(listSessionsOutputSchema)
        .query(async ({ input }) => {
            return await sessionService.list(input);
        }),
    get: publicProcedure
        .input(getSessionInputSchema)
        .output(getSessionOutputSchema)
        .query(async ({ input }) => {
            return await sessionService.get(input);
        }),
    create: publicProcedure
        .input(createSessionInputSchema)
        .output(createSessionOutputSchema)
        .mutation(async ({ input }) => {
            return await sessionService.create(input);
        }),
    update: publicProcedure
        .input(updateSessionInputSchema)
        .output(updateSessionOutputSchema)
        .mutation(async ({ input }) => {
            return await sessionService.update(input);
        }),
    delete: publicProcedure
        .input(deleteSessionInputSchema)
        .output(deleteSessionOutputSchema)
        .mutation(async ({ input }) => {
            return await sessionService.delete(input);
        }),
})