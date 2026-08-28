import { Body, Controller, Post, UseGuards } from "@nestjs/common";

import { AuthGuard } from "./auth.guard";
import { CreateReviewDto } from "./review.dto";
import { ReviewService } from "./review.service";

@Controller("v1/reviews")
@UseGuards(AuthGuard)
export class ReviewController {
  constructor(private readonly reviews: ReviewService) {}
  @Post() create(@Body() input: CreateReviewDto) {
    return this.reviews.review(input);
  }
}
