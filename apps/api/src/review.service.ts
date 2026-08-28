import { Injectable } from "@nestjs/common";

import { CreateReviewDto } from "./review.dto";

@Injectable()
export class ReviewService {
  review(input: CreateReviewDto) {
    const missing = Object.entries(input.checks)
      .filter(([, complete]) => !complete)
      .map(([check]) => check);
    return {
      name: input.name,
      ready: missing.length === 0,
      missingChecks: missing,
      reviewedAt: new Date().toISOString(),
    };
  }
}
