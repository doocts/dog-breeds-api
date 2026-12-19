import type { PrismaClient } from "@prisma/client";
import type { SluggedRow } from "../../../types/domain";
import { withLocale } from "../../../utils/locale";
import { findByIdOrSlug, type LookupArgs } from "./delegates";
import { logFailure, lookupLogContext } from "./errorLog";

export const listDiseases = async (
  prisma: PrismaClient,
  locale?: string,
): Promise<SluggedRow[]> => {
  const rows = await logFailure("[graphql][listDiseases] failed", { locale: locale ?? null }, () =>
    prisma.disease.findMany(),
  );
  return withLocale(rows, locale);
};

export const getDisease = (
  prisma: PrismaClient,
  lookup: LookupArgs,
  locale?: string,
): Promise<SluggedRow | null> =>
  findByIdOrSlug(
    (id) => prisma.disease.findUnique({ where: { id } }),
    (slug) => prisma.disease.findUnique({ where: { slug } }),
    lookup,
    locale,
    (error) =>
      console.error("[graphql][getDisease] lookup failed", { ...lookupLogContext(lookup), error }),
  );
