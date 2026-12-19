import * as fs from "fs";
import * as path from "path";
import { prisma } from "./client";

// Image files live next to each breed (breeds/<slug>/images/<view>.png) and are served from
// R2 under the same key, so the media rows can be derived from the files alone. Seeding them
// here keeps them in every reset and in the generated D1 seed; uploading only has to put the
// files in R2.
export const IMAGES_PUBLIC_BASE = "https://images.iiinu.io";
export const BREED_IMAGE_VIEWS = ["side", "front"] as const;

type BreedImageView = (typeof BREED_IMAGE_VIEWS)[number];
type BreedNames = {
  slug: string;
  nameJa: string | null;
  nameEn: string | null;
};

export const breedImageKey = (slug: string, view: BreedImageView) => `breeds/${slug}/${view}.png`;

export function breedImageMedia(breed: BreedNames, hasImage: (view: BreedImageView) => boolean) {
  return BREED_IMAGE_VIEWS.flatMap((view, order) =>
    hasImage(view)
      ? [
          {
            breedSlug: breed.slug,
            type: "IMAGE" as const,
            url: `${IMAGES_PUBLIC_BASE}/${breedImageKey(breed.slug, view)}`,
            altJa: breed.nameJa,
            altEn: breed.nameEn,
            order,
          },
        ]
      : [],
  );
}

export async function seedBreedMedia() {
  const breedsDirectory = path.join(__dirname, "breeds");
  const breeds = await prisma.breed.findMany({
    select: { slug: true, nameJa: true, nameEn: true },
    orderBy: { slug: "asc" },
  });
  const rows = breeds.flatMap((breed) =>
    breedImageMedia(breed, (view) =>
      fs.existsSync(path.join(breedsDirectory, breed.slug, "images", `${view}.png`)),
    ),
  );

  console.log(`Seeding breed media (${rows.length} images)...`);
  await prisma.breedMedia.deleteMany({ where: { type: "IMAGE" } });
  await prisma.breedMedia.createMany({ data: rows });
  console.log(`Done: ${rows.length} created.`);
}
