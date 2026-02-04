import { describe, it, expect } from "vitest";
import { stats } from "../page-data";

describe("page data", () => {
  it("exposes non-empty stats", () => {
    expect(stats.length).toBeGreaterThan(0);
  });
});
