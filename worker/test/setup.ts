import { env } from "cloudflare:test";
import { beforeAll } from "vitest";
import initSql from "../migrations/0001_init.sql?raw";

beforeAll(async () => {
  // Create the schema (DROP TABLE, then CREATE TABLE)
  // D1 exec() runs one statement per line: strip comments, collapse each
  // statement to a single line, and drop PRAGMAs D1 does not support
  const statements = initSql
    .split("\n")
    .filter((line) => !line.trim().startsWith("--"))
    .join("\n")
    .split(";")
    .map((stmt) => stmt.replace(/\s+/g, " ").trim())
    .filter((stmt) => stmt !== "" && !stmt.startsWith("PRAGMA"));
  await env.DB.exec(statements.join(";\n") + ";");

  // The smallest data set the tests need
  await env.DB.batch([
    // --- Attribute masters ---
    env.DB.prepare(
      `INSERT INTO "Country" (id, nameEn, nameJa, slug) VALUES (1, 'Japan', '日本', 'japan')`,
    ),
    env.DB.prepare(
      `INSERT INTO "Country" (id, nameEn, nameJa, slug) VALUES (2, 'Germany', 'ドイツ', 'germany')`,
    ),
    env.DB.prepare(
      `INSERT INTO "Color" (id, nameEn, nameJa, slug) VALUES (1, 'Black', '黒', 'black')`,
    ),
    env.DB.prepare(
      `INSERT INTO "Color" (id, nameEn, nameJa, slug) VALUES (2, 'White', '白', 'white')`,
    ),
    env.DB.prepare(
      `INSERT INTO "Size" (id, nameEn, nameJa, slug) VALUES (1, 'Small', '小型', 'small')`,
    ),

    // --- Breeds ---
    env.DB.prepare(
      `INSERT INTO "Breed" (id, nameEn, nameJa, kana, slug, countrySlug, sizeSlug, isHumanReviewed)
       VALUES (1, 'Shiba Inu', '柴犬', 'しばいぬ', 'shiba-inu', 'japan', 'small', 0)`,
    ),
    env.DB.prepare(
      `INSERT INTO "Breed" (id, nameEn, nameJa, kana, slug, countrySlug, isHumanReviewed)
       VALUES (2, 'German Shepherd', 'ジャーマン・シェパード・ドッグ', 'じゃーまんしぇぱーど', 'german-shepherd', 'germany', 0)`,
    ),
    env.DB.prepare(
      `INSERT INTO "Breed" (id, nameEn, nameJa, kana, slug, isHumanReviewed, lifeExpectancy)
       VALUES (3, 'Poodle', 'プードル', 'ぷーどる', 'poodle', 1, 14)`,
    ),

    // --- Many-to-many: Breed ↔ Color (A=Breed.id, B=Color.id) ---
    env.DB.prepare(`INSERT INTO "_BreedToColor" ("A", "B") VALUES (1, 1)`), // Shiba Inu → Black
    env.DB.prepare(`INSERT INTO "_BreedToColor" ("A", "B") VALUES (1, 2)`), // Shiba Inu → White
    env.DB.prepare(`INSERT INTO "_BreedToColor" ("A", "B") VALUES (2, 1)`), // German Shepherd → Black
  ]);
});
