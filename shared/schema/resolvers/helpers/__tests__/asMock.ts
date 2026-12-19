import type { Mock } from "vitest";

/** Views a vi.fn() stored on a typed mock (e.g. a fake Prisma delegate) as a Mock. */
export const asMock = (fn: unknown): Mock => fn as Mock;
