import { createSqlitePrisma } from "../../src/services/sqlitePrisma";

export const prisma = createSqlitePrisma(process.env.DATABASE_URL);
