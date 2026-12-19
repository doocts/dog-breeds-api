import { beforeEach, describe, expect, it, vi } from "vitest";
import { listDiseases } from "../disease";

const mockDisease = { findMany: vi.fn() };
const mockPrisma = {
  disease: mockDisease,
} as unknown as Parameters<typeof listDiseases>[0];

beforeEach(() => vi.clearAllMocks());

describe("listDiseases", () => {
  it("attaches locale to each row", async () => {
    mockDisease.findMany.mockResolvedValue([
      {
        id: 1,
        nameEn: "Hip Dysplasia",
        nameJa: "股関節形成不全",
        slug: "hip-dysplasia",
      },
    ]);
    const result = await listDiseases(mockPrisma, "ja");
    expect(result[0]?.locale).toBe("ja");
  });
});
