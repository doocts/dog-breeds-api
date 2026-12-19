import { createExecutionContext, env, SELF, waitOnExecutionContext } from "cloudflare:test";
import { describe, expect, it } from "vitest";
import { app } from "../src/index";

async function query(body: string): Promise<Response> {
  return SELF.fetch("http://localhost/graphql", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Origin: "https://iiinu.io",
    },
    body: JSON.stringify({ query: body }),
  });
}

describe("response cache", () => {
  it("answers a repeated identical query from the cache with the same body", async () => {
    const send = async () => {
      const context = createExecutionContext();
      const request = new Request("http://localhost/graphql", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: "{ breeds { slug nameEn } }" }),
      });
      const res = await app.fetch(request, env, context);
      const body = await res.text();
      // The entry is stored after the response is sent; SELF would not wait for that.
      await waitOnExecutionContext(context);
      return { cacheStatus: res.headers.get("X-Cache"), body };
    };

    const first = await send();
    const second = await send();

    expect(first.cacheStatus).toBe("MISS");
    expect(first.body).toContain("shiba-inu");
    expect(second).toEqual({ cacheStatus: "HIT", body: first.body });
  });
});

describe("breeds", () => {
  it("resolves colors many-to-many on a breed", async () => {
    const res = await query(
      '{ breed(id: "1") { id colors { edges { node { slug } } totalCount } } }',
    );
    expect(res.status).toBe(200);
    const json = await res.json<{
      data: {
        breed: {
          colors: { edges: { node: { slug: string } }[]; totalCount: number };
        };
      };
    }>();
    const slugs = json.data.breed.colors.edges.map((e) => e.node.slug).sort();
    expect(slugs).toEqual(["black", "white"]);
    expect(json.data.breed.colors.totalCount).toBe(2);
  });
});

describe("breedsDiscoveryIndex", () => {
  it("returns every seeded breed with the breedIds of each attribute", async () => {
    const res = await query(`{
      breedsDiscoveryIndex(locale: "en") {
        breeds { slug }
        attributes {
          colors { slug breedIds }
          countries { slug breedIds }
        }
        kennelClubs { americanKennelClubs { nameEn breedIds } }
      }
    }`);
    expect(res.status).toBe(200);
    const json = await res.json<{
      data: {
        breedsDiscoveryIndex: {
          breeds: { slug: string }[];
          attributes: {
            colors: { slug: string; breedIds: number[] }[];
            countries: { slug: string; breedIds: number[] }[];
          };
          kennelClubs: {
            americanKennelClubs: { nameEn: string; breedIds: number[] }[];
          };
        };
      };
    }>();
    const index = json.data.breedsDiscoveryIndex;
    const breedIdsBySlug = (rows: { slug: string; breedIds: number[] }[]) =>
      Object.fromEntries(rows.map((r) => [r.slug, [...r.breedIds].sort((a, b) => a - b)]));

    expect(index.breeds.map((b) => b.slug).sort()).toEqual([
      "german-shepherd",
      "poodle",
      "shiba-inu",
    ]);
    expect(breedIdsBySlug(index.attributes.colors)).toEqual({
      black: [1, 2],
      white: [1],
    });
    expect(breedIdsBySlug(index.attributes.countries)).toEqual({
      germany: [2],
      japan: [1],
    });
    expect(index.kennelClubs.americanKennelClubs).toEqual([]);
  });
});

describe("countries", () => {
  it("resolves breedIds for a country", async () => {
    const res = await query("{ countries { slug breedIds } }");
    expect(res.status).toBe(200);
    const json = await res.json<{
      data: { countries: { slug: string; breedIds: number[] }[] };
    }>();
    const japan = json.data.countries.find((c) => c.slug === "japan");
    expect(japan?.breedIds).toEqual([1]);
    const germany = json.data.countries.find((c) => c.slug === "germany");
    expect(germany?.breedIds).toEqual([2]);
  });
});

describe("colors", () => {
  it("resolves breedIds via many-to-many for a color", async () => {
    const res = await query("{ colors { slug breedIds } }");
    expect(res.status).toBe(200);
    const json = await res.json<{
      data: { colors: { slug: string; breedIds: number[] }[] };
    }>();
    const black = json.data.colors.find((c) => c.slug === "black");
    expect(black?.breedIds?.sort()).toEqual([1, 2]);
    const white = json.data.colors.find((c) => c.slug === "white");
    expect(white?.breedIds).toEqual([1]);
  });
});
