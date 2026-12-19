import { describe, expect, it } from "vitest";
import { breedUpsertArgs } from "../breed";

const breed = { slug: "akita", nameJa: "秋田犬", nameEn: "Akita" };

describe("breedUpsertArgs", () => {
  // Breed files are partly written by a model, so a key the loader does not know must stop
  // the seed rather than reach Prisma as an id or a nested write into another table.
  it("rejects a breed file that sets id or writes media, naming the file", () => {
    expect(() =>
      breedUpsertArgs("akita", {
        ...breed,
        id: 99999,
        media: { create: [{ type: "VIDEO", url: "https://example.invalid/x", order: 0 }] },
      }),
    ).toThrow(/akita.*\bid\b.*\bmedia\b/);
  });

  it("rejects an alias that carries anything but its names", () => {
    expect(() =>
      breedUpsertArgs("akita", { ...breed, aliases: [{ nameJa: "秋田", id: 1 }] }),
    ).toThrow(/akita/);
  });
});
