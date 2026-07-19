import { prisma } from '../prisma.js';

import type { 
    CreateSessionInput, 
    ListSessionsInput,
    ListSessionsOutput, 
    CreateSessionOutput,
    GetSessionInput,
    GetSessionOutput,
    UpdateSessionInput,
    UpdateSessionOutput,
    DeleteSessionInput,
    DeleteSessionOutput,
    Session,
} from '../schemas/session.schema.js';

export class SessionService {
    async list(input: ListSessionsInput): Promise<ListSessionsOutput> {
        const sessions = await prisma.session.findMany({
            where: { status: 'ACTIVE' },
            take: input.limit ?? 10,
            orderBy: { createdAt: 'desc' },
            include: { items: { where: { status: 'ACTIVE' }, orderBy: { createdAt: 'asc' } } },
        });
        return { sessions: sessions as Session[] };
    }

    async get(input: GetSessionInput): Promise<GetSessionOutput> {
        const session = await prisma.session.findUnique({
            where: { id: input.id, status: 'ACTIVE' },
            include: { items: { orderBy: { createdAt: 'asc' } } },
        });
        if (!session) {
            throw new Error('Session not found');
        }
        return { session };
    }

    async create(input: CreateSessionInput): Promise<CreateSessionOutput> {
        const { name, items } = input;

        const session = await prisma.session.create({
            data: { 
                name: name,
                status: 'ACTIVE', 
                items: items 
                    ? {
                        create: items.map((item) => ({
                            content: item.content,
                            status: 'ACTIVE',
                        })),
                    } : {
                        create: [],
                    },
            }, 
            include: { items: { where: { status: 'ACTIVE' }, orderBy: { createdAt: 'asc' } } },
        })

        if (!session) {
            throw new Error('Failed to create session');
        }
        return { session };
    }
    
    async update(input: UpdateSessionInput): Promise<UpdateSessionOutput> {
        const { id, name } = input;

        const existingSession = await prisma.session.findUnique({
            where: { id: id, status: 'ACTIVE' },
        });

        if (!existingSession) {
            throw new Error('Session not found');
        }
    
        const session = await prisma.session.update({
            where: { id: id, status: 'ACTIVE' },
            data: {
                name: name ?? existingSession.name,
                status: 'ACTIVE',
            },
            include: { items: { where: { status: 'ACTIVE' }, orderBy: { createdAt: 'asc' } } },
        });

        if (!session) {
            throw new Error('Failed to update session');
        }
        return { session };
    }

    async delete(input: DeleteSessionInput): Promise<DeleteSessionOutput> {
        const { id } = input;

        const existingSession = await prisma.session.findUnique({
            where: { id: id, status: 'ACTIVE' },
        });

        if (!existingSession) {
            throw new Error('Session not found');
        }

        const session = await prisma.session.update({
            where: { id: id, status: 'ACTIVE' },
            data: {
                status: 'INACTIVE',
            },
        });

        if (!session) {
            throw new Error('Failed to delete session');
        }
        return { success: true };
    }
}
