import { PrismaClient } from '@prisma/client';

// in dev, next reloads files all the time and every reload would open a new
// db connection. stashing the client on globalThis avoids that.
const g = globalThis;
export const prisma = g.prisma || new PrismaClient();
if (process.env.NODE_ENV !== 'production') g.prisma = prisma;
