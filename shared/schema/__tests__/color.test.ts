import { describe, expect, it } from "vitest";
import { executeQuery } from "./executeQuery";

type Row = { id: number; slug: string; nameEn: string; nameJa: string; hexCodes: string | null };

const rows: Row[] = [
  { id: 1, slug: "two-tone", nameEn: "", nameJa: "", hexCodes: "#1f1c1b #b9814d" },
  { id: 2, slug: "unknown", nameEn: "", nameJa: "", hexCodes: null },
];
const find = ({ where }: { where: { slug?: unknown } }) =>
  Promise.resolve(rows.find((r) => r.slug === where.slug) ?? null);
const prisma = { color: { findUnique: find, findFirst: find } };

const swatch = async (slug: string) =>
  (await executeQuery(prisma, `{ color(slug: "${slug}") { hexCode hexCodes } }`)).color;

describe("color swatch", () => {
  it("lists every color the value carries, in order", async () => {
    expect(await swatch("two-tone")).toEqual({
      hexCode: "#1f1c1b",
      hexCodes: ["#1f1c1b", "#b9814d"],
    });
  });

  it("has no code when the name stands for no single color", async () => {
    expect(await swatch("unknown")).toEqual({ hexCode: null, hexCodes: [] });
  });
});
