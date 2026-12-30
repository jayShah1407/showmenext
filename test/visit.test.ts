// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from "vitest";
import { cloudHeaders, VISIT_HEADER, visitId } from "../src/visit";

describe("visit id", () => {
  beforeEach(() => sessionStorage.clear());

  it("stays the same across page loads in a tab, and starts again after 30 idle minutes", () => {
    const t = 1_800_000_000_000;
    const a = visitId(t);
    expect(a).toMatch(/^[0-9a-f]{32}$/);
    expect(visitId(t + 29 * 60_000)).toBe(a); // still active
    expect(visitId(t + 58 * 60_000)).toBe(a); // 29 minutes after the last use
    expect(visitId(t + 89 * 60_000)).not.toBe(a);
  });

  it("goes only to the Cloud: no project key, no extra headers", () => {
    expect(cloudHeaders(undefined)).toEqual({});
    const h = cloudHeaders("cd_pub_abc");
    expect(h.authorization).toBe("Bearer cd_pub_abc");
    expect(h[VISIT_HEADER]).toMatch(/^[0-9a-f]{32}$/);
  });
});
