
import {
  IsIn,
  IsString,
  Length,
  IsMongoId,
} from 'class-validator';

export class CreateCommunityDto {
  @IsString()
  @Length(3, 100)
  name: string;

  @IsString()
  @Length(10, 500)
  description: string;

  @IsString()
  @IsIn(['education', 'technology', 'business', 'social'])
  type: string;

  @IsMongoId()
  userId: string;
}
