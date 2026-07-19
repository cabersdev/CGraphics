import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import * as trpcExpress from '@trpc/server/adapters/express';
import { appRouter } from './routers/index.js';
import { prisma } from './prisma.js';

const app = express();
app.use(cors());
app.use(express.json());

app.use('/trpc', trpcExpress.createExpressMiddleware({ 
    router: appRouter,
    createContext: () => ({ prisma }),
})
);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`Server is running on  http://localhost:${PORT}`);
})