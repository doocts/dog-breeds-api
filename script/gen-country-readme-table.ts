import { readFileSync, writeFileSync } from "node:fs";
import { countries } from "../prisma/seeds/country";

const START = "<!-- COUNTRY_SLUG_TABLE_START -->";
const END = "<!-- COUNTRY_SLUG_TABLE_END -->";
const README_PATH = "prisma/seeds/breeds/README.md";

const slugById = new Map(countries.map((country) => [country.id, country.slug]));
const escapePipes = (text: string) => text.replace(/\|/g, "\\|");

const rows = [...countries]
  .sort((first, second) => first.id - second.id)
  .map((country) => {
    const parentSlug = country.parentId === null ? undefined : slugById.get(country.parentId);
    if (country.parentId !== null && parentSlug === undefined) {
      throw new Error(`Missing parent id ${country.parentId} for ${country.slug}`);
    }
    const parent = parentSlug === undefined ? "—" : `\`${parentSlug}\``;
    return `| \`${country.slug}\` | ${escapePipes(country.nameEn)} | ${escapePipes(country.nameJa)} | ${parent} |`;
  });
const table = ["| `slug` | nameEn | nameJa | Parent `slug` |", "|---|---|---|---|", ...rows].join(
  "\n",
);

const readme = readFileSync(README_PATH, "utf8");
const start = readme.indexOf(START);
const end = readme.indexOf(END);
if (start === -1 || end <= start) {
  throw new Error(`${README_PATH}: the country table markers are missing or out of order`);
}
writeFileSync(
  README_PATH,
  `${readme.slice(0, start + START.length)}\n\n${table}\n\n${readme.slice(end)}`,
);
console.log(`Updated ${README_PATH}: ${rows.length} rows`);
