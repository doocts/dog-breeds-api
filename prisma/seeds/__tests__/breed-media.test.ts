import * as fs from "fs";
import * as path from "path";
import { describe, expect, it } from "vitest";
import { BREED_IMAGE_VIEWS, breedImageMedia } from "../breed-media";

const breed = { slug: "akita", nameJa: "秋田犬", nameEn: "Akita" };

describe("breedImageMedia", () => {
  it("lists the side then front image under the public image host", () => {
    expect(breedImageMedia(breed, () => true)).toEqual([
      {
        breedSlug: "akita",
        type: "IMAGE",
        url: "https://images.iiinu.io/breeds/akita/side.png",
        altJa: "秋田犬",
        altEn: "Akita",
        order: 0,
      },
      {
        breedSlug: "akita",
        type: "IMAGE",
        url: "https://images.iiinu.io/breeds/akita/front.png",
        altJa: "秋田犬",
        altEn: "Akita",
        order: 1,
      },
    ]);
  });

  it("keeps the view order even when one view has no file", () => {
    const rows = breedImageMedia(breed, (view) => view === "front");
    expect(rows.map((r) => [r.url, r.order])).toEqual([
      ["https://images.iiinu.io/breeds/akita/front.png", 1],
    ]);
  });
});

describe("breed image files", () => {
  it("are named after a known view and belong to a breed with data", () => {
    const breedsDir = path.join(__dirname, "..", "breeds");
    const stray = fs
      .readdirSync(breedsDir)
      .filter((d) => fs.existsSync(path.join(breedsDir, d, "images")))
      .flatMap((d) =>
        fs
          .readdirSync(path.join(breedsDir, d, "images"))
          .filter(
            (file) =>
              !fs.existsSync(path.join(breedsDir, d, "index.ts")) ||
              !(BREED_IMAGE_VIEWS as readonly string[]).some((view) => file === `${view}.png`),
          )
          .map((file) => `${d}/images/${file}`),
      );
    expect(stray).toEqual([]);
  }, 60_000);
});
