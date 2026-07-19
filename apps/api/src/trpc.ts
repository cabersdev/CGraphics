import { initTRPC } from '@trpc/server';
import type { prisma } from './prisma.js';

const t = initTRPC.context<{ prisma: typeof prisma }>().create();

export const router = t.router;
export const publicProcedure = t.procedure;