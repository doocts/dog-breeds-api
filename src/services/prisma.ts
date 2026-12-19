import { env } from "../config/env";
import { createSqlitePrisma } from "./sqlitePrisma";

export const prisma = createSqlitePrisma(env.DATABASE_URL);
