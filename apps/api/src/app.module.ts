import { Module } from "@nestjs/common";

import { AuthGuard } from "./auth.guard";
import { HealthController } from "./health.controller";
import { ReviewController } from "./review.controller";
import { ReviewService } from "./review.service";

@Module({
  controllers: [HealthController, ReviewController],
  providers: [AuthGuard, ReviewService],
})
export class AppModule {}
