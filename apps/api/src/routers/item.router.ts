import { router, publicProcedure } from '../trpc.js';

import {
    listItemsInputSchema,
    getItemInputSchema,
    createItemInputSchema,
    updateItemInputSchema,
    deleteItemInputSchema,
    listItemsOutputSchema,
    getItemOutputSchema,
    createItemOutputSchema,
    updateItemOutputSchema,
    deleteItemOutputSchema,
} from '../schemas/item.schema.js';

import { ItemService } from '../services/item.service.js';

const itemService = new ItemService();

export const itemRouter = router({
    list: publicProcedure
        .input(listItemsInputSchema)
        .output(listItemsOutputSchema)
        .query(async ({ input }) => {
            return await itemService.list(input);
        }),
    get: publicProcedure
        .input(getItemInputSchema)
        .output(getItemOutputSchema)
        .query(async ({ input }) => {
            return await itemService.get(input);
        }),
    create: publicProcedure
        .input(createItemInputSchema)
        .output(createItemOutputSchema)
        .mutation(async ({ input }) => {
            return await itemService.create(input);
        }),
    update: publicProcedure
        .input(updateItemInputSchema)
        .output(updateItemOutputSchema)
        .mutation(async ({ input }) => {
            return await itemService.update(input);
        }),
    delete: publicProcedure
        .input(deleteItemInputSchema)
        .output(deleteItemOutputSchema)
        .mutation(async ({ input }) => {
            return await itemService.delete(input);
        }),
})