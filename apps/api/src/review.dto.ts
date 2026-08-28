import { Type } from "class-transformer";
import { IsBoolean, IsString, Length, ValidateNested } from "class-validator";

class ReleaseChecksDto {
  @IsBoolean() testsPassing!: boolean;
  @IsBoolean() rollbackDocumented!: boolean;
  @IsBoolean() ownerAssigned!: boolean;
}

export class CreateReviewDto {
  @IsString() @Length(3, 120) name!: string;
  @ValidateNested() @Type(() => ReleaseChecksDto) checks!: ReleaseChecksDto;
}
