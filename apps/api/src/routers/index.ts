import { router } from '../trpc.js';

import { itemRouter } from './item.router.js';
import { sessionRouter } from './session.router.js';

export const appRouter = router({
    item: itemRouter,
    session: sessionRouter,
})

export type AppRouter = typeof appRouter;