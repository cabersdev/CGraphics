import { prisma } from '../prisma.js';

import type {
    CreateItemInput,
    ListItemsInput,
    ListItemsOutput,
    CreateItemOutput,
    GetItemInput,
    GetItemOutput,
    UpdateItemInput,
    UpdateItemOutput,
    DeleteItemInput,
    DeleteItemOutput,
    Item,
} from '../schemas/item.schema.js';

export class ItemService {
    async list(input: ListItemsInput): Promise<ListItemsOutput> {
        const items = await prisma.item.findMany({
            where: { sessionId: input.sessionId, status: 'ACTIVE' },
            orderBy: { createdAt: 'desc' },
        });
        return { items: items as Item[] };
    }

    async get(input: GetItemInput): Promise<GetItemOutput> {
        const item = await prisma.item.findUnique({
            where: { id: input.id, sessionId: input.sessionId, status: 'ACTIVE' },
        });
        if (!item) {
            throw new Error('Item not found');
        }
        return { item };
    }

    async create(input: CreateItemInput): Promise<CreateItemOutput> {
        const { sessionId, content } = input;
        const item = await prisma.item.create({
            data: {
                sessionId: sessionId,
                content: content,
                status: 'ACTIVE',
            },
        });
        return { item };
    }

    async update(input: UpdateItemInput): Promise<UpdateItemOutput> {
        const { id, sessionId, content } = input;
        const item = await prisma.item.update({
            where: { id: id, sessionId: sessionId, status: 'ACTIVE' },
            data: {
                content: content,
            },
        });
        return { item };
    }

    async delete(input: DeleteItemInput): Promise<DeleteItemOutput> {
        const { id, sessionId } = input;
        const item = await prisma.item.delete({
            where: { id: id, sessionId: sessionId, status: 'ACTIVE' },
        });
        return { success: true };
    }
}