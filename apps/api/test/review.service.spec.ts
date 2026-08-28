import { ReviewService } from "../src/review.service";

describe("ReviewService", () => {
  const service = new ReviewService();
  it("returns missing release checks", () => {
    const result = service.review({
      name: "Synthetic release",
      checks: {
        testsPassing: true,
        rollbackDocumented: false,
        ownerAssigned: true,
      },
    });
    expect(result.ready).toBe(false);
    expect(result.missingChecks).toEqual(["rollbackDocumented"]);
  });
  it("marks a complete release ready", () => {
    const result = service.review({
      name: "Synthetic release",
      checks: {
        testsPassing: true,
        rollbackDocumented: true,
        ownerAssigned: true,
      },
    });
    expect(result.ready).toBe(true);
  });
});
